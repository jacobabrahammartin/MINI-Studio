import { BufferUse, TextureUse } from './contracts.js';
import { parse } from '../glb.js';
import { prepareScene, materialInfos, MATERIAL_BYTES, gpuProjection } from './draw-packets.js';
import { PipelineCache, pipelineKey } from './pipeline-cache.js';
import { verifyBytes, uploadImage, studioTextures, samplerDescriptor } from './textures.js';
import { verifyStudio } from '../materials/studio-environment.js';
import { ResourceRegistry } from '../resources/resource-registry.js';
import { GraphExecutor } from '../graph/graph-executor.js';
import { premiumGraph } from '../composition/premium-graph.js';
import { targetFactory, target } from './webgpu-targets.js';
import { PREMIUM_WGSL, COMPOSITE_WGSL } from '../materials/wgsl/premium.js';
import { lookAt, mul, ortho } from '../math.js';
//#region Portable draw executor and R08 graph integration
const bufferBinding = (binding, visibility, minBindingSize) => ({ binding, visibility, buffer: { type: 'uniform', minBindingSize } });
const textureBinding = (binding) => ({ binding, visibility: 2, texture: { sampleType: 'float', viewDimension: '2d' } });
const samplerBinding = (binding) => ({ binding, visibility: 2, sampler: { type: 'filtering' } });
const VERTEX_LAYOUTS = [{ arrayStride: 32, stepMode: 'vertex', attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x3' }, { shaderLocation: 1, offset: 12, format: 'float32x3' }, { shaderLocation: 2, offset: 24, format: 'float32x2' }] }, { arrayStride: 64, stepMode: 'instance', attributes: [0, 1, 2, 3].map(i => ({ shaderLocation: i + 3, offset: i * 16, format: 'float32x4' })) }];
export function encodeDraws(pass, draws) { let previousPipeline = null, previousBinding = null; for (const d of draws) {
    if (previousPipeline !== d.pipeline) {
        pass.setPipeline(d.pipeline);
        previousPipeline = d.pipeline;
    }
    if (previousBinding !== d.binding) {
        pass.setBindGroup(1, d.binding);
        previousBinding = d.binding;
    }
    const p = d.packet;
    pass.drawIndexed(p.indexCount, p.instanceCount, p.firstIndex, p.baseVertex, p.firstInstance);
} }
export class NativeWebGpu {
    constructor(session, canvas, context, maxBytes = 128 * 1024 * 1024) {
        this.session = session;
        this.canvas = canvas;
        this.context = context;
        this.leases = [];
        this.pipelines = new PipelineCache(16);
        this.graph = null;
        this.encoder = null;
        this.compositeBinding = null;
        this.state = 'loading';
        this.reconfiguration = 'idle';
        this.draws = [];
        this.frameData = new Float32Array(20);
        this.projection = new Float32Array(16);
        this.extent = [1, 1, 1];
        this.center = [0, 0, 0];
        this.radius = 1;
        this.yaw = 0;
        this.pitch = 0;
        this.zoom = 1;
        this.metrics = { draws: 0, anchors: 0, triangles: 0, frames: 0, submissions: 0, interfacePasses: 0 };
        this.registry = new ResourceRegistry({ maxBytes, maxEntries: 128, maxLeases: 128 });
    }
    get d() { return this.session.device; }
    get estimatedBytes() { return this.registry.stats.bytes; }
    get anchors() { return this.scene.scene.anchors; }
    buffer(name, data, usage) { const size = Math.max(4, Math.ceil(data.byteLength / 4) * 4); if (size > this.session.caps.maxBufferSize)
        throw Error('Buffer exceeds device limit'); const lease = this.registry.acquire({ key: name, kind: 'geometry', bytes: size, create: () => { const b = this.d.createBuffer({ label: name, size, usage: usage | BufferUse.COPY_DST }); try {
            this.d.queue.writeBuffer(b, 0, data);
            return b;
        }
        catch (e) {
            b.destroy();
            throw e;
        } }, destroy: b => b.destroy() }); this.leases.push(lease); return lease.value; }
    async initialize(input) {
        if (this.state !== 'loading')
            throw Error('One scene publication per native session');
        try {
            await this.session.checked(async () => {
                const record = input.catalog.assets[input.file];
                if (input.catalog.version !== 1 || !record || record.reasons.length)
                    throw Error(`Native subset rejected: ${record?.reasons.join(', ') ?? 'missing asset'}`);
                await verifyBytes(input.raw, record.sha256);
                await verifyStudio(input.studio, input.studioRaw);
                const verifiedGlb = parse(input.raw);
                this.scene = prepareScene(verifiedGlb, this.session.caps.uniformAlignment);
                const s = this.scene;
                this.vertex = this.buffer('vertices', s.vertices, BufferUse.VERTEX);
                this.index = this.buffer('indices', s.indices, BufferUse.INDEX);
                this.instance = this.buffer('instances', s.matrices, BufferUse.VERTEX);
                const parameters = this.buffer('material-parameters', s.parameters, BufferUse.UNIFORM);
                this.frameBuffer = this.buffer('frame', this.frameData, BufferUse.UNIFORM);
                const studio = studioTextures(this.d, input.studio, input.studioRaw, this.registry, this.leases);
                const env = this.d.createSampler({ addressModeU: 'repeat', addressModeV: 'clamp-to-edge', minFilter: 'linear', magFilter: 'linear', mipmapFilter: 'linear' });
                this.linearSampler = this.d.createSampler({ minFilter: 'linear', magFilter: 'linear' });
                const frameLayout = this.d.createBindGroupLayout({ entries: [bufferBinding(0, 3, 80), textureBinding(1), textureBinding(2), textureBinding(3), samplerBinding(4), samplerBinding(5)] });
                const materialLayout = this.d.createBindGroupLayout({ entries: [bufferBinding(0, 2, MATERIAL_BYTES), ...Array.from({ length: 5 }, (_, i) => [textureBinding(2 * i + 1), samplerBinding(2 * i + 2)]).flat()] });
                const layout = this.d.createPipelineLayout({ bindGroupLayouts: [frameLayout, materialLayout] });
                this.frameGroup = this.d.createBindGroup({ layout: frameLayout, entries: [{ binding: 0, resource: { buffer: this.frameBuffer, size: 80 } }, ...['specular', 'diffuse', 'brdf'].map((k, i) => ({ binding: i + 1, resource: studio.get(k).createView() })), { binding: 4, resource: env }, { binding: 5, resource: this.linearSampler }] });
                const shader = await this.shader('premium', PREMIUM_WGSL), comp = await this.shader('composite', COMPOSITE_WGSL);
                this.composite = await this.d.createRenderPipelineAsync({ label: 'linear composite', layout: 'auto', vertex: { module: comp, entryPoint: 'vs' }, fragment: { module: comp, entryPoint: 'fs', targets: [{ format: this.session.format }] }, primitive: { topology: 'triangle-list' } });
                const textureCache = new Map(), samplers = new Map();
                const materialBinding = async (m, i) => {
                    const entries = [{ binding: 0, resource: { buffer: parameters, offset: i * s.materialStride, size: MATERIAL_BYTES } }];
                    const infos = materialInfos(m);
                    for (let j = 0; j < 5; j++) {
                        const info = infos[j], space = j === 0 || j === 4 ? 'srgb' : 'linear', key = info ? record.textures[`${info.index}/${space}`] : `white/${space}`;
                        if (!key)
                            throw Error('Texture binding missing');
                        let t = textureCache.get(key);
                        if (!t) {
                            if (info) {
                                const r = input.catalog.images[key];
                                if (!r)
                                    throw Error('Missing texture variant');
                                const raw = await input.fetchImage(r.file);
                                await verifyBytes(raw, r.sha256);
                                this.session.assert();
                                const lease = this.registry.acquire({ key: `image/${key}`, kind: 'texture', bytes: r.bytes, create: () => uploadImage(this.d, r, raw), destroy: t => t.destroy() });
                                this.leases.push(lease);
                                t = lease.value;
                            }
                            else {
                                const lease = this.registry.acquire({ key, kind: 'texture', bytes: 4, create: () => { const tex = this.d.createTexture({ size: { width: 1, height: 1 }, format: space === 'srgb' ? 'rgba8unorm-srgb' : 'rgba8unorm', usage: TextureUse.BINDING | TextureUse.COPY_DST }); try {
                                        this.d.queue.writeTexture({ texture: tex }, new Uint8Array([255, 255, 255, 255]), { bytesPerRow: 4 }, { width: 1, height: 1, depthOrArrayLayers: 1 });
                                        return tex;
                                    }
                                    catch (e) {
                                        tex.destroy();
                                        throw e;
                                    } }, destroy: t => t.destroy() });
                                this.leases.push(lease);
                                t = lease.value;
                            }
                            textureCache.set(key, t);
                        }
                        const desc = samplerDescriptor(verifiedGlb, info), samplerKey = JSON.stringify(desc);
                        let sampler = samplers.get(samplerKey);
                        if (!sampler) {
                            sampler = this.d.createSampler(desc);
                            samplers.set(samplerKey, sampler);
                        }
                        entries.push({ binding: j * 2 + 1, resource: t.createView() }, { binding: j * 2 + 2, resource: sampler });
                    }
                    return this.d.createBindGroup({ layout: materialLayout, entries });
                };
                const materialCache = new Map();
                for (const packet of s.draws) {
                    let binding = materialCache.get(packet.material);
                    if (!binding) {
                        binding = await materialBinding(s.materials[packet.material], packet.material);
                        materialCache.set(packet.material, binding);
                    }
                    const front = packet.sign > 0 ? 'ccw' : 'cw';
                    const key = pipelineKey({ shader: 'premium-r14-v1', layout: 'v32-i64-m240', format: 'rgba16float', depth: 'depth24plus-stencil8', samples: 1, cull: packet.cull, front, blend: 'opaque' });
                    const pipeline = await this.pipelines.acquire(key, () => this.d.createRenderPipelineAsync({ layout, vertex: { module: shader, entryPoint: 'vs', buffers: VERTEX_LAYOUTS }, fragment: { module: shader, entryPoint: 'fs', targets: [{ format: 'rgba16float' }] }, primitive: { topology: 'triangle-list', frontFace: front, cullMode: packet.cull }, depthStencil: { format: 'depth24plus-stencil8', depthWriteEnabled: true, depthCompare: 'less-equal' } }));
                    this.draws.push({ packet, pipeline, binding });
                }
                this.center = s.scene.min.map((v, i) => (v + s.scene.max[i]) / 2);
                this.extent = s.scene.min.map((v, i) => s.scene.max[i] - v);
                this.radius = Math.max(Math.hypot(...this.extent) / 2, .001);
                this.metrics.draws = s.draws.length;
                this.metrics.anchors = s.scene.anchors.size;
                this.metrics.triangles = s.scene.triangles;
                this.context.configure({ device: this.d, format: this.session.format, alphaMode: 'opaque' });
            });
            this.state = 'ready';
        }
        catch (e) {
            this.state = 'faulted';
            throw e;
        }
    }
    async shader(label, code) { const s = this.d.createShaderModule({ label, code }); const messages = (await s.getCompilationInfo()).messages.filter(m => m.type === 'error'); if (messages.length)
        throw Error(messages.map(m => `${label}:${m.lineNum} ${m.message}`).join('\n')); return s; }
    /** Reconfigure at a host boundary, not during submit. No in-flight allocation retirement. */
    async configure(width, height, worldScale = .5, uiScale = 1) {
        this.session.assert();
        if (this.state !== 'ready' || ![width, height].every(v => Number.isSafeInteger(v) && v > 0) || ![.5, .75, 1].includes(worldScale) || ![1, 2].includes(uiScale) || width * height * uiScale * uiScale > 4194304)
            throw Error('Invalid or excessive protected interface resolution');
        if (this.reconfiguration !== 'idle')
            throw Error('Concurrent GPU reconfiguration');
        this.reconfiguration = 'active';
        try {
            const world = { width: Math.max(1, Math.floor(width * worldScale)), height: Math.max(1, Math.floor(height * worldScale)) }, ui = { width: width * uiScale, height: height * uiScale };
            const plan = premiumGraph(world, ui, 'overlay');
            await this.d.queue.onSubmittedWorkDone();
            this.session.assert();
            let staged = null;
            try {
                await this.session.checked(async () => {
                    staged = new GraphExecutor(plan, this.registry, targetFactory(this.d), new Map([
                        ['world', ctx => { const t = target(ctx.write('world')); const pass = this.encoder.beginRenderPass({ colorAttachments: [{ view: t.view, loadOp: 'clear', storeOp: 'store', clearValue: { r: .055, g: .07, b: .087, a: 1 } }] }); pass.end(); }],
                        ['interface', ctx => { const t = target(ctx.write('interface')); this.drawInterface(t.view, t.depthView, t.spec.width, t.spec.height); this.metrics.interfacePasses++; }],
                        ['composite', ctx => { const w = target(ctx.read('world')), ui = target(ctx.read('interface')), screen = ctx.write('screen'); this.compositeBinding ?? (this.compositeBinding = this.d.createBindGroup({ layout: this.composite.getBindGroupLayout(0), entries: [{ binding: 0, resource: w.view }, { binding: 1, resource: ui.view }, { binding: 2, resource: this.linearSampler }] })); const p = this.encoder.beginRenderPass({ colorAttachments: [{ view: screen.view, loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 1 } }] }); p.setPipeline(this.composite); p.setBindGroup(0, this.compositeBinding); p.draw(3); p.end(); }]
                    ]), id => { if (id !== 'screen')
                        throw Error('Unexpected external target'); return { kind: 'screen', view: this.context.getCurrentTexture().createView() }; });
                });
            }
            catch (error) {
                staged?.dispose();
                this.registry.trim(0, 128);
                throw error;
            }
            this.graph?.dispose();
            this.graph = staged;
            this.compositeBinding = null;
            this.canvas.width = width;
            this.canvas.height = height;
            this.registry.trim(0, 128);
        }
        finally {
            this.reconfiguration = 'idle';
        }
    }
    drawInterface(view, depth, w, h) {
        const distance = this.radius * 4, eye = [this.center[0] + distance * Math.sin(this.yaw) * Math.cos(this.pitch), this.center[1] + distance * Math.sin(this.pitch), this.center[2] + distance * Math.cos(this.yaw) * Math.cos(this.pitch)];
        const aspect = w / h, front = Math.abs(this.yaw) < .001 && Math.abs(this.pitch) < .001;
        const height = (front ? Math.max(this.extent[1], this.extent[0] / aspect) * 1.12 : this.radius * 2.25 * Math.max(1, 1 / aspect)) / this.zoom;
        gpuProjection(mul(ortho(height * aspect, height, .001, distance + this.radius * 3), lookAt(eye, this.center)), this.projection);
        this.frameData.set(this.projection);
        this.frameData.set(eye, 16);
        this.d.queue.writeBuffer(this.frameBuffer, 0, this.frameData);
        const p = this.encoder.beginRenderPass({ colorAttachments: [{ view, clearValue: { r: 0, g: 0, b: 0, a: 0 }, loadOp: 'clear', storeOp: 'store' }], depthStencilAttachment: { view: depth, depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'discard', stencilClearValue: 0, stencilLoadOp: 'clear', stencilStoreOp: 'discard' } });
        p.setBindGroup(0, this.frameGroup);
        p.setVertexBuffer(0, this.vertex);
        p.setVertexBuffer(1, this.instance);
        p.setIndexBuffer(this.index, 'uint32');
        encodeDraws(p, this.draws);
        p.end();
    }
    submit(frame) { this.session.assert(); if (this.state !== 'ready' || this.reconfiguration !== 'idle' || !this.graph || this.encoder)
        throw Error('GPU pipeline unavailable'); this.encoder = this.d.createCommandEncoder({ label: 'RenderCore graph' }); try {
        this.graph.submit(frame);
        this.d.queue.submit([this.encoder.finish()]);
        this.metrics.frames++;
        this.metrics.submissions++;
    }
    catch (e) {
        this.state = 'faulted';
        this.graph.invalidate();
        throw e;
    }
    finally {
        this.encoder = null;
    } }
    dispose() { if (this.state === 'disposed')
        return; if (this.reconfiguration === 'active')
        throw Error('Dispose only after reconfiguration settles'); this.state = 'disposed'; try {
        if (this.session.phase === 'lost')
            this.registry.contextLost();
        this.graph?.dispose();
        this.leases.forEach(l => l.release());
        this.pipelines.dispose();
        this.registry.dispose();
    }
    finally {
        try {
            this.context.unconfigure();
        }
        finally {
            this.session.dispose();
        }
    } }
}
//#endregion
