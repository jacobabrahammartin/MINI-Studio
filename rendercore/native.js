import { compile, parse, uvMatrix, viewBytes } from './glb.js';
import { lookAt, mul, ortho } from './math.js';
import { VERTEX, FRAGMENT } from './shaders.js';
import { PREMIUM_FRAGMENT, uploadStudio } from './materials/index.js';
class Arena {
    constructor(gl) {
        this.gl = gl;
        this.buffers = [];
        this.textures = [];
        this.vaos = [];
    }
    buffer() {
        const b = this.gl.createBuffer();
        if (!b)
            throw Error('buffer allocation');
        this.buffers.push(b);
        return b;
    }
    texture() {
        const t = this.gl.createTexture();
        if (!t)
            throw Error('texture allocation');
        this.textures.push(t);
        return t;
    }
    vao() {
        const v = this.gl.createVertexArray();
        if (!v)
            throw Error('VAO allocation');
        this.vaos.push(v);
        return v;
    }
    dispose() { this.vaos.forEach(v => this.gl.deleteVertexArray(v)); this.buffers.forEach(b => this.gl.deleteBuffer(b)); this.textures.forEach(t => this.gl.deleteTexture(t)); this.vaos.length = this.buffers.length = this.textures.length = 0; }
}
function program(gl, fragment = FRAGMENT) {
    const shaders = [VERTEX, fragment].map((s, i) => {
        const sh = gl.createShader(i === 0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER);
        gl.shaderSource(sh, s);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(sh) ?? 'shader error');
        return sh;
    });
    const p = gl.createProgram();
    shaders.forEach(s => gl.attachShader(p, s));
    gl.linkProgram(p);
    shaders.forEach(s => gl.deleteShader(s));
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
        throw Error(gl.getProgramInfoLog(p) ?? 'link error');
    return p;
}
//#endregion
//#region Static GLB backend, no internal animation clock
export class NativeBackend {
    get anchors() { return this.semanticAnchors; }
    constructor(canvas, premium) {
        this.canvas = canvas;
        this.arena = null;
        this.semanticAnchors = new Map();
        this.opaque = [];
        this.transparent = [];
        this.center = [0, 0, 0];
        this.extent = [1, 1, 1];
        this.radius = 1;
        this.generation = 0;
        this.status = 'ready';
        this.yaw = 0;
        this.pitch = 0;
        this.zoom = 1;
        this.metrics = { draws: 0, triangles: 0, anchors: 0, buffers: 0, textures: 0, vaos: 0, width: 0, height: 0 };
        this.onLost = () => { this.status = 'lost'; this.generation++; };
        const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true, premultipliedAlpha: false });
        if (!gl)
            throw Error('WebGL2 unavailable');
        this.gl = gl;
        this.pipeline = program(gl, premium ? PREMIUM_FRAGMENT : FRAGMENT);
        try {
            this.studio = premium ? uploadStudio(gl, premium.manifest, premium.raw) : null;
        }
        catch (error) {
            gl.deleteProgram(this.pipeline);
            throw error;
        }
        this.uniforms = Object.fromEntries(['uVP', 'uEye', 'uBase', 'uEmissive', 'uSurface', 'uCoat', 'uAlphaMode', 'uHasNormal', 'uUv[0]', 'uBaseMap', 'uMRMap', 'uNormalMap', 'uAOMap', 'uEmissionMap', 'uStudioSpecular', 'uStudioDiffuse', 'uBRDF', 'uLinearOutput'].map(s => [s, gl.getUniformLocation(this.pipeline, s)]));
        gl.useProgram(this.pipeline);
        ['uBaseMap', 'uMRMap', 'uNormalMap', 'uAOMap', 'uEmissionMap'].forEach((s, i) => gl.uniform1i(this.uniforms[s], i));
        canvas.addEventListener('webglcontextlost', this.onLost);
    }
    capabilities() { const g = this.gl; return { backend: 'WebGL2', maxTextureSize: g.getParameter(g.MAX_TEXTURE_SIZE), maxRenderbufferSize: g.getParameter(g.MAX_RENDERBUFFER_SIZE), maxAttributes: g.getParameter(g.MAX_VERTEX_ATTRIBS), timerQuery: g.getExtension('EXT_disjoint_timer_query_webgl2') !== null, antialias: g.getContextAttributes()?.antialias }; }
    async load(raw) {
        if (this.status !== 'ready')
            throw Error('Backend unavailable');
        const generation = ++this.generation, g = this.gl, asset = parse(raw), scene = compile(asset), arena = new Arena(g);
        const cache = new Map(), textureCache = new Map();
        const buffer = (index, target = g.ARRAY_BUFFER) => {
            const a = asset.doc.accessors[index];
            if (a.sparse)
                throw Error('Sparse accessors unsupported');
            const key = `${a.bufferView}/${target}`;
            const old = cache.get(key);
            if (old)
                return old;
            const b = arena.buffer();
            g.bindBuffer(target, b);
            g.bufferData(target, viewBytes(asset, a.bufferView), g.STATIC_DRAW);
            cache.set(key, b);
            return b;
        };
        const texture = (info, srgb) => {
            const key = `${info?.index ?? 'white'}/${srgb}`;
            const old = textureCache.get(key);
            if (old)
                return old;
            const task = (async () => {
                const t = arena.texture();
                const tex = info === undefined ? undefined : asset.doc.textures?.[info.index];
                const img = tex === undefined ? undefined : asset.doc.images?.[tex.source];
                const sampler = tex === undefined ? undefined : asset.doc.samplers?.[tex.sampler ?? -1];
                const bitmap = img ? await createImageBitmap(new Blob([viewBytes(asset, img.bufferView).slice()], { type: img.mimeType }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }) : null;
                try {
                    if (this.generation !== generation || this.status !== 'ready')
                        throw Error('Stale asset load');
                    g.bindTexture(g.TEXTURE_2D, t);
                    const format = srgb ? g.SRGB8_ALPHA8 : g.RGBA8;
                    if (bitmap) {
                        if (Math.max(bitmap.width, bitmap.height) > g.getParameter(g.MAX_TEXTURE_SIZE))
                            throw Error('Texture exceeds device limit');
                        g.texImage2D(g.TEXTURE_2D, 0, format, g.RGBA, g.UNSIGNED_BYTE, bitmap);
                    }
                    else {
                        g.texImage2D(g.TEXTURE_2D, 0, format, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
                    }
                    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, sampler?.minFilter ?? g.LINEAR_MIPMAP_LINEAR);
                    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, sampler?.magFilter ?? g.LINEAR);
                    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, sampler?.wrapS ?? g.REPEAT);
                    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, sampler?.wrapT ?? g.REPEAT);
                    g.generateMipmap(g.TEXTURE_2D);
                    return t;
                }
                finally {
                    bitmap?.close();
                }
            })();
            textureCache.set(key, task);
            return task;
        };
        try {
            const draws = [];
            for (const group of scene.groups) {
                const p = group.primitive, m = group.material, mat = m.pbrMetallicRoughness ?? {}, ext = m.extensions ?? {}, infos = [mat.baseColorTexture, mat.metallicRoughnessTexture, m.normalTexture, m.occlusionTexture, m.emissiveTexture];
                const textures = [];
                for (let i = 0; i < infos.length; i++)
                    textures.push(await texture(infos[i], i === 0 || i === 4));
                if (this.generation !== generation)
                    throw Error('Stale asset load');
                const vao = arena.vao();
                g.bindVertexArray(vao);
                [['POSITION', 0], ['NORMAL', 1], ['TEXCOORD_0', 2]].forEach(([semantic, location]) => {
                    const ai = p.attributes[semantic], loc = location;
                    if (ai === undefined) {
                        g.disableVertexAttribArray(loc);
                        g.vertexAttrib4f(loc, 0, 0, 0, 1);
                        return;
                    }
                    const a = asset.doc.accessors[ai], v = asset.doc.bufferViews[a.bufferView];
                    const size = a.type === 'VEC2' ? 2 : 3;
                    g.bindBuffer(g.ARRAY_BUFFER, buffer(ai));
                    g.enableVertexAttribArray(loc);
                    g.vertexAttribPointer(loc, size, a.componentType, a.normalized ?? false, v.byteStride ?? 0, a.byteOffset ?? 0);
                });
                const transforms = arena.buffer();
                g.bindBuffer(g.ARRAY_BUFFER, transforms);
                const matrices = new Float32Array(group.instances.length * 16);
                group.instances.forEach((inst, i) => matrices.set(inst.matrix, i * 16));
                g.bufferData(g.ARRAY_BUFFER, matrices, g.STATIC_DRAW);
                for (let i = 0; i < 4; i++) {
                    g.enableVertexAttribArray(3 + i);
                    g.vertexAttribPointer(3 + i, 4, g.FLOAT, false, 64, i * 16);
                    g.vertexAttribDivisor(3 + i, 1);
                }
                const indexed = p.indices !== undefined;
                const a = asset.doc.accessors[p.indices ?? p.attributes.POSITION];
                if (indexed) {
                    if (a.byteOffset)
                        throw Error('Index offset unsupported in laboratory');
                    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, buffer(p.indices, g.ELEMENT_ARRAY_BUFFER));
                }
                const uv = new Float32Array(45);
                infos.forEach((t, i) => uv.set(uvMatrix(t), i * 9));
                draws.push({ group, vao, count: a.count, indexType: a.componentType, indexed, textures, uv, surface: new Float32Array([mat.metallicFactor ?? 1, mat.roughnessFactor ?? 1, m.normalTexture?.scale ?? 1, m.occlusionTexture?.strength ?? 1]), coat: new Float32Array([ext.KHR_materials_clearcoat?.clearcoatFactor ?? 0, ext.KHR_materials_clearcoat?.clearcoatRoughnessFactor ?? 0, ext.KHR_materials_transmission?.transmissionFactor ?? 0, m.alphaCutoff ?? .5]), base: new Float32Array(mat.baseColorFactor ?? [1, 1, 1, 1]), emission: new Float32Array((m.emissiveFactor ?? [0, 0, 0]).map(v => v * (ext.KHR_materials_emissive_strength?.emissiveStrength ?? 1))), alpha: m.alphaMode === 'MASK' ? 1 : m.alphaMode === 'BLEND' ? 2 : 0, normal: m.normalTexture ? 1 : 0 });
                g.bindVertexArray(null);
            }
            if (g.getError() !== g.NO_ERROR)
                throw Error('GPU upload error');
            this.arena?.dispose();
            this.arena = arena;
            this.semanticAnchors = scene.anchors;
            this.opaque = draws.filter(d => !d.group.transparent);
            this.transparent = draws.filter(d => d.group.transparent);
            this.center = scene.min.map((v, i) => (v + scene.max[i]) / 2);
            this.extent = scene.min.map((v, i) => scene.max[i] - v);
            this.radius = Math.max(Math.hypot(...this.extent) / 2, .001);
            this.yaw = this.pitch = 0;
            this.zoom = 1;
            this.metrics = { draws: draws.length, triangles: scene.triangles, anchors: scene.anchors.size, buffers: arena.buffers.length, textures: arena.textures.length, vaos: arena.vaos.length, width: 0, height: 0 };
            return scene;
        }
        catch (e) {
            arena.dispose();
            throw e;
        }
    }
    render(frame) {
        if (this.status !== 'ready')
            throw Error(`Backend ${this.status}`);
        const g = this.gl;
        const ratio = Math.min(devicePixelRatio, frame.quality.maxDpr) * frame.quality.scale;
        const limit = Math.min(g.getParameter(g.MAX_RENDERBUFFER_SIZE), g.getParameter(g.MAX_TEXTURE_SIZE));
        const scale = Math.min(ratio, limit / Math.max(frame.width, frame.height));
        const w = Math.max(1, Math.round(frame.width * scale)), h = Math.max(1, Math.round(frame.height * scale));
        if (this.canvas.width !== w || this.canvas.height !== h) {
            this.canvas.width = w;
            this.canvas.height = h;
        }
        g.bindFramebuffer(g.FRAMEBUFFER, null);
        this.drawScene(w, h, 'display');
    }
    /** Opt-in native reference overlay. Exclusive raw GL context; no Three.js state mixing. */
    renderLayer(target) {
        if (!this.studio || this.status !== 'ready' || target.spec.format !== 'rgba16f' || target.spec.depth !== 'depth24-stencil8')
            throw Error('Premium overlay target required');
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, target.framebuffer);
        this.drawScene(target.spec.width, target.spec.height, 'linear-overlay');
    }
    drawScene(w, h, mode) {
        const g = this.gl;
        this.metrics.width = w;
        this.metrics.height = h;
        g.viewport(0, 0, w, h);
        g.disable(g.SCISSOR_TEST);
        g.disable(g.STENCIL_TEST);
        g.colorMask(true, true, true, true);
        g.depthMask(true);
        mode === 'linear-overlay' ? g.clearColor(0, 0, 0, 0) : g.clearColor(.055, .07, .087, 1);
        g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT | (mode === 'linear-overlay' ? g.STENCIL_BUFFER_BIT : 0));
        g.useProgram(this.pipeline);
        if (this.studio) {
            [this.studio.specular, this.studio.diffuse, this.studio.brdf].forEach((t, i) => { g.activeTexture(g.TEXTURE0 + 5 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(this.uniforms[['uStudioSpecular', 'uStudioDiffuse', 'uBRDF'][i]], 5 + i); });
            g.uniform1i(this.uniforms.uLinearOutput, mode === 'linear-overlay' ? 1 : 0);
        }
        g.enable(g.DEPTH_TEST);
        g.depthFunc(g.LEQUAL);
        const distance = this.radius * 4, eye = [this.center[0] + distance * Math.sin(this.yaw) * Math.cos(this.pitch), this.center[1] + distance * Math.sin(this.pitch), this.center[2] + distance * Math.cos(this.yaw) * Math.cos(this.pitch)];
        const aspect = w / h;
        const front = Math.abs(this.yaw) < .001 && Math.abs(this.pitch) < .001;
        const height = (front ? Math.max(this.extent[1], this.extent[0] / aspect) * 1.12 : this.radius * 2.25 * Math.max(1, 1 / aspect)) / this.zoom;
        g.uniformMatrix4fv(this.uniforms.uVP, false, mul(ortho(height * aspect, height, .001, distance + this.radius * 3), lookAt(eye, this.center)));
        g.uniform3fv(this.uniforms.uEye, eye);
        const draw = (d) => { d.group.material.doubleSided ? g.disable(g.CULL_FACE) : g.enable(g.CULL_FACE); g.frontFace(d.group.sign > 0 ? g.CCW : g.CW); g.bindVertexArray(d.vao); g.uniform4fv(this.uniforms.uBase, d.base); g.uniform3fv(this.uniforms.uEmissive, d.emission); g.uniform4fv(this.uniforms.uSurface, d.surface); g.uniform4fv(this.uniforms.uCoat, d.coat); g.uniform1i(this.uniforms.uAlphaMode, d.alpha); g.uniform1i(this.uniforms.uHasNormal, d.normal); g.uniformMatrix3fv(this.uniforms['uUv[0]'], false, d.uv); d.textures.forEach((t, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); }); d.indexed ? g.drawElementsInstanced(g.TRIANGLES, d.count, d.indexType, 0, d.group.instances.length) : g.drawArraysInstanced(g.TRIANGLES, 0, d.count, d.group.instances.length); };
        g.disable(g.BLEND);
        g.depthMask(true);
        this.opaque.forEach(draw);
        g.enable(g.BLEND);
        mode === 'linear-overlay' ? g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE_MINUS_SRC_ALPHA) : g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
        g.depthMask(false);
        const dist = (d) => d.group.instances[0].center.reduce((s, v, i) => s + (v - eye[i]) ** 2, 0);
        this.transparent.sort((a, b) => dist(b) - dist(a)).forEach(draw);
        g.depthMask(true);
        g.disable(g.BLEND);
        g.bindVertexArray(null);
        const err = g.getError();
        if (err !== g.NO_ERROR)
            throw Error(`WebGL draw error ${err}`);
    }
    dispose() {
        if (this.status === 'disposed')
            return;
        this.status = 'disposed';
        this.generation++;
        this.arena?.dispose();
        this.semanticAnchors.clear();
        this.studio?.dispose();
        this.gl.deleteProgram(this.pipeline);
        this.canvas.removeEventListener('webglcontextlost', this.onLost);
    }
}
//#endregion
