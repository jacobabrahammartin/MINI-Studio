import { integer } from './resource-contracts.js';
import { DirtyRegionQueue } from '../scheduling/dirty-region-queue.js';
/** Persistent CPU transform storage; backend decides how to upload and cull inactive slots. */
export class InstancePool {
    constructor(id, capacity) {
        this.id = id;
        this.capacity = capacity;
        this.revision = 0;
        this.dirty = new DirtyRegionQueue(1);
        integer(capacity, 1);
        if (!id)
            throw new Error('Instance pool ID');
        this.matrices = new Float32Array(capacity * 16);
        this.occupancy = new Uint8Array(capacity);
        this.generations = new Float64Array(capacity);
        this.free = Array.from({ length: capacity }, (_, i) => capacity - 1 - i);
    }
    get size() { return this.capacity - this.free.length; }
    acquire(matrix) {
        if (!this.free.length)
            throw new Error('Instance pool exhausted');
        this.validate(matrix);
        const slot = this.free[this.free.length - 1];
        const generation = integer(this.generations[slot] + 1);
        this.free.pop();
        this.generations[slot] = generation;
        this.occupancy[slot] = 1;
        this.matrices.set(matrix, slot * 16);
        this.mark(slot);
        return Object.freeze({ slot, generation });
    }
    validate(m) { if (m.length !== 16)
        throw new RangeError('Invalid instance matrix'); for (let i = 0; i < 16; i++) {
        if (!Number.isFinite(m[i]) || !Number.isFinite(Math.fround(m[i])))
            throw new RangeError('Invalid instance matrix');
    } }
    check(h) { integer(h.slot); if (h.slot >= this.capacity || this.occupancy[h.slot] !== 1 || this.generations[h.slot] !== h.generation)
        throw new Error('Stale instance handle'); return h.slot; }
    mark(slot) { this.revision = integer(this.revision + 1); this.dirty.mark(this.id, slot * 16, (slot + 1) * 16, this.revision); }
    write(h, m) { const slot = this.check(h); this.validate(m); this.matrices.set(m, slot * 16); this.mark(slot); }
    release(h) { const slot = this.check(h); this.occupancy[slot] = 0; this.matrices.fill(0, slot * 16, (slot + 1) * 16); this.free.push(slot); this.mark(slot); }
}
//#endregion
