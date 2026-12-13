import { BufferUse } from './contracts.js';
import { VISIBILITY_WGSL } from '../materials/wgsl/visibility.js';
//#region Deterministic CPU oracle; GPU compute readback is certification only
export function visibleIndices(bounds, planes) { if (bounds.length % 8 || planes.length !== 24 || !bounds.every(Number.isFinite) || !planes.every(Number.isFinite))
    throw Error('Bounds or plane layout'); const n = bounds.length / 8; if (n > 4096)
    throw Error('Diagnostic capacity exceeded'); const out = new Uint32Array(n); let count = 0; for (let i = 0; i < n; i++) {
    const at = i * 8;
    for (let a = 0; a < 3; a++)
        if (bounds[at + a] > bounds[at + a + 4])
            throw Error('Inverted bounds');
    let keep = true;
    for (let p = 0; p < 24; p += 4) {
        let d = planes[p + 3];
        for (let a = 0; a < 3; a++) {
            const k = planes[p + a];
            d += k * bounds[at + a + (k >= 0 ? 4 : 0)];
        }
        if (d < 0) {
            keep = false;
            break;
        }
    }
    if (keep)
        out[count++] = i;
} return out.slice(0, count); }
export function indirectArguments(indexCount, instanceCount) { if (!Number.isInteger(indexCount) || indexCount < 1 || indexCount > 0xffffffff || !Number.isInteger(instanceCount) || instanceCount < 0 || instanceCount > 0xffffffff)
    throw Error('Invalid indirect arguments'); return new Uint32Array([indexCount, instanceCount, 0, 0, 0]); }
/** Experimental: readback verifies visible IDs AND five indexed indirect words. No draw promotion. */
export async function verifyComputeVisibility(session, bounds, planes, indexCount) {
    const expected = visibleIndices(bounds, planes);
    indirectArguments(indexCount, expected.length);
    const n = bounds.length / 8;
    if (n === 0)
        throw Error('Empty diagnostic');
    const d = session.device, buffers = [];
    let mapped = null;
    const allocate = (size, usage) => { const b = d.createBuffer({ size, usage }); buffers.push(b); return b; };
    try {
        return await session.checked(async () => {
            const config = new ArrayBuffer(112);
            new Float32Array(config, 0, 24).set(planes);
            new Uint32Array(config, 96, 4).set([n, indexCount, 0, 0]);
            const uniform = allocate(112, BufferUse.UNIFORM | BufferUse.COPY_DST), boxes = allocate(bounds.byteLength, BufferUse.STORAGE | BufferUse.COPY_DST), marks = allocate(n * 4, BufferUse.STORAGE), ids = allocate(n * 4, BufferUse.STORAGE | BufferUse.COPY_SRC), args = allocate(20, BufferUse.STORAGE | BufferUse.INDIRECT | BufferUse.COPY_SRC), read = allocate(n * 4 + 20, BufferUse.MAP_READ | BufferUse.COPY_DST);
            d.queue.writeBuffer(uniform, 0, new Uint8Array(config));
            d.queue.writeBuffer(boxes, 0, bounds);
            const shader = d.createShaderModule({ code: VISIBILITY_WGSL });
            const errors = (await shader.getCompilationInfo()).messages.filter(m => m.type === 'error');
            if (errors.length)
                throw Error(errors.map(e => e.message).join('; '));
            const layout = d.createBindGroupLayout({ entries: [{ binding: 0, visibility: 4, buffer: { type: 'uniform', minBindingSize: 112 } }, { binding: 1, visibility: 4, buffer: { type: 'read-only-storage' } }, ...[2, 3, 4].map(binding => ({ binding, visibility: 4, buffer: { type: 'storage' } }))] });
            const pl = d.createPipelineLayout({ bindGroupLayouts: [layout] });
            const mark = await d.createComputePipelineAsync({ layout: pl, compute: { module: shader, entryPoint: 'mark' } }), compact = await d.createComputePipelineAsync({ layout: pl, compute: { module: shader, entryPoint: 'compact' } });
            const group = d.createBindGroup({ layout, entries: [uniform, boxes, marks, ids, args].map((buffer, binding) => ({ binding, resource: { buffer } })) });
            const encoder = d.createCommandEncoder();
            const p = encoder.beginComputePass();
            p.setPipeline(mark);
            p.setBindGroup(0, group);
            p.dispatchWorkgroups(Math.ceil(n / 64));
            p.end();
            const q = encoder.beginComputePass();
            q.setPipeline(compact);
            q.setBindGroup(0, group);
            q.dispatchWorkgroups(1);
            q.end();
            encoder.copyBufferToBuffer(ids, 0, read, 0, n * 4);
            encoder.copyBufferToBuffer(args, 0, read, n * 4, 20);
            d.queue.submit([encoder.finish()]);
            await read.mapAsync(1);
            mapped = read;
            const raw = new Uint32Array(read.getMappedRange()), indirect = raw.slice(n, n + 5);
            if (indirect[1] > n)
                throw Error('Invalid GPU visible count');
            const visible = raw.slice(0, indirect[1]);
            const target = indirectArguments(indexCount, expected.length);
            return { visible, indirect, matches: visible.length === expected.length && visible.every((v, i) => v === expected[i]) && indirect.every((v, i) => v === target[i]) };
        });
    }
    finally {
        mapped?.unmap();
        buffers.forEach(b => b.destroy());
    }
}
//#endregion
