/** One conservative union per resource, in caller-defined units. No upload occurs here. */
export class DirtyRegionQueue {
    constructor(capacity = 256) {
        this.capacity = capacity;
        this.pending = new Map();
        this.phase = 'idle';
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw new RangeError('Dirty capacity');
    }
    get size() { return this.pending.size; }
    mark(id, start, end, revision) {
        if (!id || ![start, end, revision].every(v => Number.isSafeInteger(v) && v >= 0) || end <= start)
            throw new RangeError('Dirty range');
        const old = this.pending.get(id);
        if (!old && this.pending.size >= this.capacity)
            throw new Error('Dirty queue full; host must flush or rebuild');
        // Older work cannot discard a newer region; merge both conservatively.
        this.pending.set(id, Object.freeze({ id, start: Math.min(start, old?.start ?? start), end: Math.max(end, old?.end ?? end), revision: Math.max(revision, old?.revision ?? revision) }));
    }
    drain(maxItems, upload) {
        if (this.phase !== 'idle')
            throw new Error('Reentrant dirty drain');
        if (!Number.isSafeInteger(maxItems) || maxItems < 0)
            throw new RangeError('Upload budget');
        this.phase = 'draining';
        let count = 0;
        try {
            // FIFO by host mark order. New work and re-marked in-flight work wait behind older resources.
            [...this.pending.keys()].slice(0, maxItems).forEach(id => {
                const range = this.pending.get(id);
                if (!range)
                    return;
                const result = upload(range);
                if (result !== undefined)
                    throw new TypeError('Upload callback must return void synchronously');
                // Marks issued during the callback remain queued.
                const latest = this.pending.get(id);
                this.pending.delete(id);
                if (latest && latest !== range)
                    this.pending.set(id, latest);
                count++;
            });
            return count;
        }
        finally {
            this.phase = 'idle';
        }
    }
    clear() { if (this.phase !== 'idle')
        throw new Error('Cannot clear during drain'); this.pending.clear(); }
}
//#endregion
