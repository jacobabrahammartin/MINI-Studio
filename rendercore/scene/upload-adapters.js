/** Host must own this InstancedMesh exclusively, and disable built-in culling or recompute bounds after writes. */
export function threeUpload(target, descriptor) {
    const capacity = descriptor.members.length;
    if (descriptor.sign !== 1 || descriptor.policy !== 'candidate')
        throw new Error('Three InstancedMesh requires positive winding opaque candidate');
    if (target.instanceMatrix.array.length !== capacity * 16 || target.frustumCulled)
        throw new Error('Require dedicated capacity and host visibility policy');
    return { write(start, end, data) { target.instanceMatrix.array.set(data.subarray(start, end), start); target.instanceMatrix.addUpdateRange?.(start, end - start); target.instanceMatrix.needsUpdate = true; }, publishCount(count) { target.count = count; } };
}
/** Borrow a graphics context at a host-approved GL boundary; never bind or alter a VAO. */
export function nativeUpload(gl, registry, capacity) {
    if (!Number.isSafeInteger(capacity) || capacity < 1 || !Number.isSafeInteger(capacity * 64))
        throw new RangeError('Invalid capacity');
    const key = registry.poolNamespace('r06-instance');
    const target = gl.COPY_WRITE_BUFFER;
    const bind = (buffer, fn) => { if (gl.isContextLost())
        throw new Error('Context lost'); const prior = gl.getParameter(gl.COPY_WRITE_BUFFER_BINDING); try {
        gl.bindBuffer(target, buffer);
        const result = fn();
        const error = gl.getError();
        if (error !== gl.NO_ERROR)
            throw new Error(`GL instance upload: ${error}`);
        return result;
    }
    finally {
        gl.bindBuffer(target, prior);
    } };
    const lease = registry.acquire({ key, kind: 'instance', bytes: capacity * 64, create: () => { const b = gl.createBuffer(); if (!b)
            throw new Error('Allocation failed'); try {
            bind(b, () => gl.bufferData(target, capacity * 64, gl.DYNAMIC_DRAW));
            return b;
        }
        catch (e) {
            gl.deleteBuffer(b);
            throw e;
        } }, destroy: b => gl.deleteBuffer(b) });
    let count = 0;
    return { get buffer() { return lease.value; }, get count() { return count; }, write(start, end, data) { if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > capacity * 16 || end > data.length || end <= start)
            throw new RangeError('Upload range'); bind(lease.value, () => gl.bufferSubData(target, start * 4, data, start, end - start)); }, publishCount(n) { void lease.value; if (!Number.isInteger(n) || n < 0 || n > capacity)
            throw new RangeError('Draw count'); count = n; }, release() { lease.release(); } };
}
//#endregion
//#region Single-clock synchronization
export function batchSyncTask(id, batch, upload, after = []) {
    let previous = -1;
    return { id, after, work: 'required', cost: 1, trigger: { kind: 'frame' }, run: context => { const n = batch.synchronize(upload); if (n || previous !== batch.count)
            context.invalidate(); previous = batch.count; } };
}
//#endregion
