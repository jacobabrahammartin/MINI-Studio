import { DirtyRegionQueue } from '../scheduling/dirty-region-queue.js';
import { validateMatrix, validateBounds, transformBounds, intersectsPlanes, rayDistance } from './spatial.js';
//#region Retained semantic identities and dense draw rows
/** Opt-in only: host confirms common material, layer, shadow, render order, and per-instance interaction policy. */
export class DynamicBatch {
    constructor(descriptor, initial = 'hidden') {
        this.descriptor = descriptor;
        this.slots = new Map();
        this.dirty = new DirtyRegionQueue(1);
        this.countValue = 0;
        this.revision = 0;
        this.published = -1;
        this.phase = 'idle';
        if (descriptor.policy !== 'candidate' || !descriptor.members.length)
            throw new Error('Batch requires approved opaque candidate');
        validateBounds(descriptor.localBounds);
        this.capacity = descriptor.members.length;
        this.matrices = new Float32Array(this.capacity * 16);
        this.source = new Float32Array(this.capacity * 16);
        this.bounds = new Float64Array(this.capacity * 6);
        this.visible = new Uint8Array(this.capacity);
        this.rowOf = new Int32Array(this.capacity).fill(-1);
        this.memberAt = new Int32Array(this.capacity).fill(-1);
        descriptor.members.forEach((m, i) => { if (this.slots.has(m.id))
            throw new Error('Duplicate semantic member'); validateMatrix(m.matrix, descriptor.sign); this.slots.set(m.id, i); this.source.set(m.matrix, i * 16); transformBounds(this.source, i * 16, descriptor.localBounds, this.bounds, i * 6); this.visible[i] = Number(initial === 'visible'); });
        this.repack();
    }
    get count() { return this.countValue; }
    get pending() { return this.dirty.size; }
    idle() { if (this.phase !== 'idle')
        throw new Error('Mutation during upload'); }
    slot(id) { const i = this.slots.get(id); if (i === undefined)
        throw new Error('Unknown semantic member'); return i; }
    mark(start, end) { if (end <= start)
        return; this.revision++; this.dirty.mark(this.descriptor.id, start, end, this.revision); }
    repack() {
        // Stable source order rather than swap-removal, to preserve deterministic row identity.
        let row = 0;
        this.rowOf.fill(-1);
        this.memberAt.fill(-1);
        for (let i = 0; i < this.capacity; i++) {
            if (this.visible[i] !== 1)
                continue;
            this.rowOf[i] = row;
            this.memberAt[row] = i;
            this.matrices.set(this.source.subarray(i * 16, (i + 1) * 16), row * 16);
            row++;
        }
        this.countValue = row;
        this.mark(0, row * 16);
    }
    setVisibility(id, state) { this.idle(); const i = this.slot(id), v = Number(state === 'visible'); if (this.visible[i] === v)
        return; this.visible[i] = v; this.repack(); }
    /** Replace all visibility in one compaction, instead of per-object repacking. */
    setVisibleMembers(ids) { this.idle(); ids.forEach(id => this.slot(id)); let changed = 0; this.descriptor.members.forEach((m, i) => { const v = Number(ids.has(m.id)); changed |= this.visible[i] ^ v; this.visible[i] = v; }); if (changed)
        this.repack(); }
    write(id, matrix) { this.idle(); const i = this.slot(id); validateMatrix(matrix, this.descriptor.sign); let changed = 0; for (let k = 0; k < 16; k++)
        changed |= Number(this.source[i * 16 + k] !== Math.fround(matrix[k])); if (!changed)
        return; this.source.set(matrix, i * 16); transformBounds(this.source, i * 16, this.descriptor.localBounds, this.bounds, i * 6); const row = this.rowOf[i]; if (row < 0)
        return; this.matrices.set(matrix, row * 16); this.mark(row * 16, (row + 1) * 16); }
    member(row) { if (!Number.isInteger(row) || row < 0 || row >= this.countValue)
        throw new RangeError('Invalid draw instance'); return this.descriptor.members[this.memberAt[row]].id; }
    /** Host performs exact surface raycast on these candidates; do not dispatch commands from AABB alone. */
    hitCandidates(origin, direction) {
        if (origin.length !== 3 || direction.length !== 3 || ![...origin, ...direction].every(Number.isFinite) || Math.abs(Math.hypot(...direction) - 1) > 1e-6)
            throw new RangeError('Expected normalized finite ray');
        const hits = [];
        for (let row = 0; row < this.countValue; row++) {
            const i = this.memberAt[row], d = rayDistance(this.bounds, i * 6, origin, direction);
            if (Number.isFinite(d)) {
                const m = this.descriptor.members[i];
                hits.push({ id: m.id, node: m.node, distance: d });
            }
        }
        return hits.sort((a, b) => a.distance - b.distance || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    }
    /** Query only; host intersects with semantic visibility and applies explicit visibility policy. */
    frustumCandidates(planes) { if (!planes.length || planes.length % 4 !== 0 || !planes.every(Number.isFinite))
        throw new RangeError('Invalid frustum'); return this.descriptor.members.filter((_, i) => intersectsPlanes(this.bounds, i * 6, planes)).map(m => m.id); }
    /** Initial/full sync when a new GPU buffer is attached or restored. */
    invalidateUpload() { this.idle(); this.published = -1; this.mark(0, this.countValue * 16); }
    synchronize(target) {
        this.idle();
        this.phase = 'syncing';
        let floats = 0;
        try {
            this.dirty.drain(1, r => { const end = Math.min(r.end, this.countValue * 16); if (end > r.start) {
                target.write(r.start, end, this.matrices);
                floats += end - r.start;
            } });
            if (this.published !== this.countValue) {
                target.publishCount(this.countValue);
                this.published = this.countValue;
            }
            return floats;
        }
        finally {
            this.phase = 'idle';
        }
    }
}
//#endregion
