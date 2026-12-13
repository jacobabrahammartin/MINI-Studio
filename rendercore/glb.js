import { identity, mul, trs, point, determinant } from './math.js';
export function parse(raw) {
    const v = new DataView(raw);
    if (v.getUint32(0, true) !== 0x46546c67 || v.getUint32(4, true) !== 2 || v.getUint32(8, true) !== raw.byteLength || v.getUint32(16, true) !== 0x4e4f534a)
        throw Error('Invalid GLB');
    const len = v.getUint32(12, true), offset = 20 + len;
    const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 20, len)));
    const blen = v.getUint32(offset, true);
    if (v.getUint32(offset + 4, true) !== 0x004e4942 || offset + 8 + blen !== raw.byteLength)
        throw Error('Invalid BIN chunk');
    if (doc.extensionsRequired?.length)
        throw Error('Required extensions not supported by experimental backend');
    return { doc, bin: new Uint8Array(raw, offset + 8, blen) };
}
export const viewBytes = (g, i) => {
    const v = g.doc.bufferViews[i];
    if (v.buffer !== 0 || (v.byteOffset ?? 0) + v.byteLength > g.bin.byteLength)
        throw Error('Invalid bufferView');
    return g.bin.subarray(v.byteOffset ?? 0, (v.byteOffset ?? 0) + v.byteLength);
};
export function uvMatrix(info) {
    const t = info?.extensions?.KHR_texture_transform;
    const [x, y] = t?.scale ?? [1, 1], [u, v] = t?.offset ?? [0, 0], a = t?.rotation ?? 0, c = Math.cos(a), s = Math.sin(a);
    if ((t?.texCoord ?? info?.texCoord ?? 0) !== 0)
        throw Error('Only TEXCOORD_0 supported');
    return new Float32Array([c * x, s * x, 0, -s * y, c * y, 0, u, v, 1]);
}
export function compile(g) {
    const d = g.doc, anchors = new Map(), groups = new Map();
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    let triangles = 0;
    const visit = (i, parent) => {
        const n = d.nodes[i];
        if (!n || anchors.has(i) || n.skin !== undefined)
            throw Error('Invalid or unsupported node');
        const m = mul(parent, n.matrix ? new Float32Array(n.matrix) : trs(n.translation, n.rotation, n.scale));
        anchors.set(i, { name: n.name ?? `node_${i}`, matrix: m, extras: n.extras });
        if (n.mesh !== undefined) {
            d.meshes[n.mesh].primitives.forEach((p, j) => {
                if ((p.mode ?? 4) !== 4)
                    throw Error('Only triangles supported');
                const a = d.accessors[p.attributes.POSITION];
                if (!a.min || !a.max)
                    throw Error('POSITION bounds required');
                const lo = a.min, hi = a.max;
                for (const x of [lo[0], hi[0]])
                    for (const y of [lo[1], hi[1]])
                        for (const z of [lo[2], hi[2]]) {
                            const w = point(m, [x, y, z]);
                            for (let k = 0; k < 3; k++) {
                                min[k] = Math.min(min[k], w[k]);
                                max[k] = Math.max(max[k], w[k]);
                            }
                        }
                const material = d.materials?.[p.material ?? -1] ?? {};
                const transparent = material.alphaMode === 'BLEND' || (material.extensions?.KHR_materials_transmission?.transmissionFactor ?? 0) > 0;
                const sign = determinant(m) < 0 ? -1 : 1;
                const key = `${n.mesh}/${j}/${sign}/${transparent ? i : 'shared'}`;
                const instance = { node: i, name: n.name ?? `node_${i}`, matrix: m, center: point(m, lo.map((v, k) => (v + hi[k]) / 2)) };
                const group = groups.get(key) ?? { key, primitive: p, material, sign, instances: [], transparent };
                group.instances.push(instance);
                groups.set(key, group);
                triangles += d.accessors[p.indices ?? p.attributes.POSITION].count / 3;
            });
        }
        n.children?.forEach(c => visit(c, m));
    };
    d.scenes[d.scene ?? 0].nodes.forEach(i => visit(i, identity()));
    return { groups: [...groups.values()], anchors, min, max, triangles };
}
//#endregion
