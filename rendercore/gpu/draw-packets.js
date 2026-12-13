import { compile, uvMatrix, viewBytes } from '../glb.js';
import { validateMatrix } from '../scene/spatial.js';
import { align } from './arena.js';
//#region Portable scene preparation; preserve existing scene compiler and Float32 convention
const allowedExtensions = new Set(['KHR_materials_emissive_strength', 'KHR_texture_transform', 'KHR_materials_clearcoat']);
export function admission(g) {
    const reasons = new Set();
    const d = g.doc;
    d.extensionsUsed?.filter(x => !allowedExtensions.has(x)).forEach(x => reasons.add(x));
    d.extensionsRequired?.filter(x => !allowedExtensions.has(x)).forEach(x => reasons.add(x));
    d.materials?.forEach(m => { if (m.alphaMode === 'BLEND')
        reasons.add('ordered transparency'); Object.keys(m.extensions ?? {}).filter(x => !allowedExtensions.has(x)).forEach(x => reasons.add(x)); const c = m.extensions?.KHR_materials_clearcoat; if (c && Object.keys(c).some(k => k !== 'clearcoatFactor' && k !== 'clearcoatRoughnessFactor'))
        reasons.add('textured clearcoat'); });
    d.meshes.forEach(m => m.primitives.forEach(p => { if ((p.mode ?? 4) !== 4 || 'targets' in p || Object.keys(p.attributes).some(k => !['POSITION', 'NORMAL', 'TEXCOORD_0'].includes(k)))
        reasons.add('unsupported vertex semantics or topology'); }));
    if (d.skins?.length || d.nodes.some(n => n.skin !== undefined))
        reasons.add('skinning');
    return [...reasons].sort();
}
export const materialInfos = (m) => [m.pbrMetallicRoughness?.baseColorTexture, m.pbrMetallicRoughness?.metallicRoughnessTexture, m.normalTexture, m.occlusionTexture, m.emissiveTexture];
export const MATERIAL_BYTES = 240;
export function packMaterial(m) {
    const a = new Float32Array(MATERIAL_BYTES / 4), p = m.pbrMetallicRoughness ?? {}, e = m.extensions ?? {};
    a.set(p.baseColorFactor ?? [1, 1, 1, 1], 0);
    a.set([p.metallicFactor ?? 1, p.roughnessFactor ?? 1, m.normalTexture?.scale ?? 1, m.occlusionTexture?.strength ?? 1], 4);
    a.set([e.KHR_materials_clearcoat?.clearcoatFactor ?? 0, e.KHR_materials_clearcoat?.clearcoatRoughnessFactor ?? 0, 0, m.alphaCutoff ?? .5], 8);
    a.set((m.emissiveFactor ?? [0, 0, 0]).map(v => v * (e.KHR_materials_emissive_strength?.emissiveStrength ?? 1)), 12);
    a.set([Number(m.alphaMode === 'MASK'), Number(m.normalTexture !== undefined), 0, 0], 16);
    materialInfos(m).forEach((t, i) => { const u = uvMatrix(t); a.set([u[0], u[3], u[6], 0, u[1], u[4], u[7], 0], 20 + i * 8); });
    if (!a.every(Number.isFinite))
        throw Error('Invalid material');
    return a;
}
function readAccessor(g, index, components, types) { const a = g.doc.accessors[index]; if (!a || a.sparse || a.normalized || !types.includes(a.componentType) || a.type !== (components === 1 ? 'SCALAR' : `VEC${components}`) || !Number.isSafeInteger(a.count) || a.count < 1)
    throw Error('Unsupported accessor'); const view = g.doc.bufferViews[a.bufferView], bytes = viewBytes(g, a.bufferView), width = a.componentType === 5123 ? 2 : a.componentType === 5121 ? 1 : 4, stride = view.byteStride ?? components * width, offset = a.byteOffset ?? 0; if (stride < components * width || offset < 0 || offset + (a.count - 1) * stride + components * width > bytes.byteLength)
    throw Error('Accessor range'); const d = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); return { count: a.count, get: (i, k) => { const at = offset + i * stride + k * width; return a.componentType === 5126 ? d.getFloat32(at, true) : width === 4 ? d.getUint32(at, true) : width === 2 ? d.getUint16(at, true) : d.getUint8(at); } }; }
function geometry(g, p) { const pos = readAccessor(g, p.attributes.POSITION, 3, [5126]), normal = p.attributes.NORMAL === undefined ? null : readAccessor(g, p.attributes.NORMAL, 3, [5126]), uv = p.attributes.TEXCOORD_0 === undefined ? null : readAccessor(g, p.attributes.TEXCOORD_0, 2, [5126]); if ((normal && normal.count !== pos.count) || (uv && uv.count !== pos.count))
    throw Error('Attribute count mismatch'); const vertices = new Float32Array(pos.count * 8); for (let i = 0; i < pos.count; i++) {
    for (let j = 0; j < 3; j++) {
        vertices[i * 8 + j] = pos.get(i, j);
        vertices[i * 8 + 3 + j] = normal?.get(i, j) ?? 0;
    }
    vertices[i * 8 + 6] = uv?.get(i, 0) ?? 0;
    vertices[i * 8 + 7] = uv?.get(i, 1) ?? 0;
} if (!vertices.every(Number.isFinite))
    throw Error('Invalid vertices'); const index = p.indices === undefined ? null : readAccessor(g, p.indices, 1, [5121, 5123, 5125]); const indices = Uint32Array.from({ length: index?.count ?? pos.count }, (_, i) => index?.get(i, 0) ?? i); if (indices.length % 3 || indices.some(i => i >= pos.count))
    throw Error('Invalid index range'); return { vertices, indices }; }
export function prepareScene(g, uniformAlignment) {
    const rejected = admission(g);
    if (rejected.length)
        throw Error(`Native subset rejected: ${rejected.join(', ')}`);
    const scene = compile(g);
    if (!scene.groups.length)
        throw Error('Empty scene');
    const materials = [...(g.doc.materials ?? []), {}];
    const stride = align(MATERIAL_BYTES, uniformAlignment), parameters = new Uint8Array(stride * materials.length);
    materials.forEach((m, i) => parameters.set(new Uint8Array(packMaterial(m).buffer), i * stride));
    const geometries = new Map();
    let vertexFloats = 0, indexCount = 0, instanceCount = 0;
    const draws = scene.groups.map(group => { const p = group.primitive, key = JSON.stringify([p.attributes, p.indices ?? -1]); let geo = geometries.get(key); if (!geo) {
        const data = geometry(g, p);
        geo = { ...data, baseVertex: vertexFloats / 8, firstIndex: indexCount };
        geometries.set(key, geo);
        vertexFloats += data.vertices.length;
        indexCount += data.indices.length;
    } const firstInstance = instanceCount; instanceCount += group.instances.length; group.instances.forEach(i => validateMatrix(i.matrix)); return Object.freeze({ key: group.key, material: p.material ?? materials.length - 1, firstIndex: geo.firstIndex, indexCount: geo.indices.length, baseVertex: geo.baseVertex, firstInstance, instanceCount: group.instances.length, sign: group.sign > 0 ? 1 : -1, cull: group.material.doubleSided ? 'none' : 'back', nodes: Object.freeze(group.instances.map(i => i.node)) }); });
    const vertices = new Float32Array(vertexFloats), indices = new Uint32Array(indexCount), matrices = new Float32Array(instanceCount * 16);
    geometries.forEach(v => { vertices.set(v.vertices, v.baseVertex * 8); indices.set(v.indices, v.firstIndex); });
    scene.groups.forEach((g, i) => g.instances.forEach((v, j) => matrices.set(v.matrix, (draws[i].firstInstance + j) * 16)));
    return { vertices, indices, matrices, parameters, materialStride: stride, materials, draws, scene };
}
/** OpenGL clip z [-w,w] -> WebGPU [0,w]; x/y unchanged. */
export function gpuProjection(gl, out = new Float32Array(16)) { out.set(gl); for (let i = 0; i < 16; i += 4)
    out[i + 2] = .5 * (gl[i + 2] + gl[i + 3]); return out; }
//#endregion
