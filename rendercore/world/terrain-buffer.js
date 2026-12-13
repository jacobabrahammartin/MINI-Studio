import { DirtyRegionQueue } from '../scheduling/dirty-region-queue.js';
//#region Fixed-capacity host-owned terrain edit mirror
/** Host supplies already-resolved vertex data, including seam/normal changes. Never edits physics or topology. */
export class TerrainBuffer {
    constructor(id, initial) {
        this.id = id;
        this.revision = -1;
        this.dirty = new DirtyRegionQueue(1);
        if (!id || !initial.length || !initial.every(Number.isFinite))
            throw Error('Invalid terrain buffer');
        this.data = initial.slice();
    }
    patch(start, values, revision) { if (!Number.isSafeInteger(start) || start < 0 || !values.length || start + values.length > this.data.length || !Number.isSafeInteger(revision) || revision < this.revision || revision < 0 || !values.every(Number.isFinite))
        throw Error('Invalid terrain patch'); this.dirty.mark(this.id, start, start + values.length, revision); this.data.set(values, start); this.revision = revision; }
    flush(upload) { return this.dirty.drain(1, r => { upload(r.start, this.data.subarray(r.start, r.end)); }); }
}
//#endregion
//#region R03 required-work registration
export function terrainSyncTask(id, buffer, upload, after = []) {
    return { id, after, work: 'required', cost: 1, trigger: { kind: 'frame' }, run: ctx => { if (buffer.flush(upload))
            ctx.invalidate(); } };
}
//#endregion
