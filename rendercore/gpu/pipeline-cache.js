//#region Bounded asynchronous pipeline cache; immutable descriptor identities
export class PipelineCache {
    constructor(capacity = 32) {
        this.capacity = capacity;
        this.entries = new Map();
        this.state = 'live';
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw RangeError('Pipeline capacity');
    }
    acquire(key, compile) { if (this.state !== 'live' || !key)
        throw Error('Cache closed or invalid key'); const found = this.entries.get(key); if (found)
        return found; if (this.entries.size >= this.capacity)
        throw Error('Pipeline cache exhausted'); const task = Promise.resolve().then(compile); this.entries.set(key, task); task.catch(() => { if (this.entries.get(key) === task)
        this.entries.delete(key); }); return task; }
    dispose() { this.state = 'closed'; this.entries.clear(); }
    get size() { return this.entries.size; }
}
export const pipelineKey = (p) => JSON.stringify([p.shader, p.layout, p.format, p.depth, p.samples, p.cull, p.front, p.blend]);
//#endregion
