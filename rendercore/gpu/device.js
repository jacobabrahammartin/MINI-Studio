//#region Device admission and generation ownership
let serial = 0;
export class DeviceSession {
    constructor(device, format) {
        this.device = device;
        this.format = format;
        this.generation = ++serial;
        this.state = 'ready';
        this.validation = 'idle';
        const l = device.limits;
        this.caps = Object.freeze({ kind: 'native-webgpu', maxTextureSize: l.maxTextureDimension2D, maxBufferSize: l.maxBufferSize, uniformAlignment: l.minUniformBufferOffsetAlignment, maxVertexAttributes: l.maxVertexAttributes, maxStorageBufferBindingSize: l.maxStorageBufferBindingSize, maxComputeWorkgroupsPerDimension: l.maxComputeWorkgroupsPerDimension, features: Object.freeze([...device.features].sort()) });
        device.lost.then(() => { if (this.state === 'ready')
            this.state = 'lost'; });
    }
    get phase() { return this.state; }
    assert(generation = this.generation) { if (this.state !== 'ready' || generation !== this.generation)
        throw Error('Stale or unavailable GPU device'); }
    async checked(operation) {
        this.assert();
        if (this.validation !== 'idle')
            throw Error('Concurrent GPU validation scope');
        this.validation = 'active';
        const d = this.device, errors = [];
        let pushed = 0;
        let result;
        try {
            for (const filter of ['validation', 'out-of-memory', 'internal']) {
                d.pushErrorScope(filter);
                pushed++;
            }
            result = await operation();
        }
        catch (error) {
            errors.push(error);
        }
        finally {
            // Pop every scope that was successfully opened, even if a previous pop fails.
            try {
                const pending = [];
                while (pushed > 0) {
                    pushed--;
                    try {
                        pending.push(d.popErrorScope().then(e => { if (e)
                            errors.push(Error(e.message)); }, e => { errors.push(e); }));
                    }
                    catch (e) {
                        errors.push(e);
                    }
                }
                await Promise.all(pending);
            }
            finally {
                this.validation = 'idle';
            }
        }
        if (errors.length === 1)
            throw errors[0];
        if (errors.length > 1)
            throw Error(errors.map(String).join(' | '));
        this.assert();
        return result;
    }
    dispose() { if (this.state === 'disposed')
        return; this.state = 'disposed'; this.device.destroy(); }
}
export async function openDevice(gpu, outputFormat) {
    if (!gpu)
        throw Error('WebGPU unavailable (secure context and supported adapter required)');
    const a = await gpu.requestAdapter();
    if (!a)
        throw Error('No WebGPU adapter');
    const d = await a.requestDevice();
    try {
        const format = outputFormat ?? gpu.getPreferredCanvasFormat();
        if (!['rgba8unorm', 'bgra8unorm'].includes(format))
            throw Error('Unsupported display encoding format');
        const s = new DeviceSession(d, format);
        const c = s.caps;
        if (c.maxVertexAttributes < 7 || c.maxTextureSize < 128 || d.limits.maxSampledTexturesPerShaderStage < 8 || d.limits.maxSamplersPerShaderStage < 7 || d.limits.maxBindGroups < 2)
            throw Error('GPU limits below reference requirements');
        return s;
    }
    catch (e) {
        d.destroy();
        throw e;
    }
}
export async function selectBackend(candidates) {
    const rejected = [];
    for (const c of candidates) {
        try {
            return { kind: c.kind, value: await c.prepare(), rejected };
        }
        catch (e) {
            rejected.push(`${c.kind}: ${String(e)}`);
        }
    }
    throw Error(`No admitted backend: ${rejected.join(' | ')}`);
}
/** Borrowed Three host: never mixes raw commands into its context or destroys its renderer. */
export class BorrowedGpuHost {
    constructor(kind, submitHost) {
        this.kind = kind;
        this.submitHost = submitHost;
        this.state = 'attached';
    }
    submit(frame) { if (this.state !== 'attached')
        throw Error('Detached host'); this.submitHost(frame); }
    dispose() { this.state = 'detached'; }
}
//#endregion
