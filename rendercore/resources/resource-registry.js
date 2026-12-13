import { integer } from './resource-contracts.js';
/** One registry per graphics context. Factories/disposers are synchronous and non-reentrant. */
export class ResourceRegistry {
    constructor(limits) {
        this.entries = new Map();
        this.phaseValue = 'ready';
        this.epoch = 0;
        this.order = 0;
        this.poolSerial = 0;
        this.residentBytes = 0;
        this.active = 0;
        this.created = 0;
        this.destroyed = 0;
        this.hits = 0;
        this.evicted = 0;
        this.highWater = 0;
        this.limits = Object.freeze({ maxBytes: integer(limits.maxBytes, 1), maxEntries: integer(limits.maxEntries, 1), maxLeases: integer(limits.maxLeases, 1) });
    }
    get phase() { return this.phaseValue; }
    get stats() { return { phase: this.phaseValue, bytes: this.residentBytes, entries: this.entries.size, leases: this.active, idle: [...this.entries.values()].filter(e => e.refs === 0).length, created: this.created, destroyed: this.destroyed, hits: this.hits, evicted: this.evicted, highWaterBytes: this.highWater }; }
    ready() { if (this.phaseValue !== 'ready')
        throw new Error(`Resource registry ${this.phaseValue}`); }
    poolNamespace(label) { this.ready(); if (!label)
        throw new Error('Pool namespace required'); this.poolSerial = integer(this.poolSerial + 1); return JSON.stringify([label, this.poolSerial]); }
    next() { this.order = integer(this.order + 1); return this.order; }
    idle() { return [...this.entries.values()].filter(e => e.refs === 0).sort((a, b) => a.last - b.last); }
    remove(e) {
        // Keep failed disposals tracked; fault rather than undercount potentially resident resources.
        try {
            e.destroy(e.value);
        }
        catch (error) {
            this.phaseValue = 'faulted';
            throw error;
        }
        this.entries.delete(e.key);
        this.residentBytes -= e.bytes;
        this.destroyed++;
    }
    reserve(bytes) {
        if (bytes <= this.limits.maxBytes - this.residentBytes && this.entries.size < this.limits.maxEntries)
            return;
        const candidates = this.idle();
        let reclaim = 0, count = 0;
        while ((this.residentBytes + bytes - reclaim > this.limits.maxBytes || this.entries.size + 1 - count > this.limits.maxEntries) && count < candidates.length) {
            reclaim += candidates[count++].bytes;
        }
        if (this.residentBytes + bytes - reclaim > this.limits.maxBytes || this.entries.size + 1 - count > this.limits.maxEntries)
            throw new Error('Resource budget exhausted; live resources protected');
        candidates.slice(0, count).forEach(e => { this.remove(e); this.evicted++; });
    }
    acquire(spec) {
        this.ready();
        integer(spec.bytes);
        if (!spec.key || this.active >= this.limits.maxLeases)
            throw new Error('Invalid key or lease capacity exhausted');
        const old = this.entries.get(spec.key);
        if (old && (old.kind !== spec.kind || old.bytes !== spec.bytes))
            throw new Error('Resource key collision');
        const stamp = this.next();
        this.phaseValue = 'mutating';
        try {
            const entry = old ?? this.allocate(spec, stamp);
            this.hits += Number(old !== undefined);
            entry.refs++;
            entry.last = stamp;
            this.active++;
            const registry = this, epoch = this.epoch;
            let status = 'live';
            return Object.freeze({ key: entry.key, get value() {
                    if (status !== 'live' || epoch !== registry.epoch || registry.phaseValue !== 'ready')
                        throw new Error('Resource lease unavailable');
                    return entry.value;
                }, release() {
                    if (status === 'released')
                        return;
                    if (epoch !== registry.epoch) {
                        status = 'released';
                        return;
                    }
                    if (registry.phaseValue !== 'ready' && registry.phaseValue !== 'faulted')
                        throw new Error('Resource release during mutation');
                    const stamp = registry.next();
                    status = 'released';
                    entry.refs--;
                    registry.active--;
                    entry.last = stamp;
                } });
        }
        finally {
            if (this.phaseValue === 'mutating')
                this.phaseValue = 'ready';
        }
    }
    allocate(spec, stamp) {
        this.reserve(spec.bytes);
        // Factories must clean up their own partially created resources on failure.
        const value = spec.create();
        if (value === null || value === undefined || typeof value.then === 'function')
            throw new TypeError('Factory must return a synchronous resource');
        const entry = { key: spec.key, kind: spec.kind, bytes: spec.bytes, value, destroy: spec.destroy, refs: 0, last: stamp };
        this.entries.set(entry.key, entry);
        this.residentBytes += entry.bytes;
        this.highWater = Math.max(this.highWater, this.residentBytes);
        this.created++;
        return entry;
    }
    /** Evict oldest idle entries only; host calls this in a scheduled maintenance task. */
    trim(targetBytes, maxRemovals) {
        this.ready();
        integer(targetBytes);
        integer(maxRemovals);
        if (this.residentBytes <= targetBytes || maxRemovals === 0)
            return 0;
        this.phaseValue = 'mutating';
        let count = 0;
        try {
            this.idle().some(e => { if (count >= maxRemovals || this.residentBytes <= targetBytes)
                return true; this.remove(e); this.evicted++; count++; return false; });
            return count;
        }
        finally {
            if (this.phaseValue === 'mutating')
                this.phaseValue = 'ready';
        }
    }
    /** Context loss invalidates all handles. No calls to a dead GPU context. */
    contextLost() {
        if (this.phaseValue === 'mutating' || this.phaseValue === 'disposed')
            throw new Error('Invalid context loss boundary');
        this.epoch = integer(this.epoch + 1);
        this.entries.clear();
        this.residentBytes = 0;
        this.active = 0;
        this.phaseValue = 'lost';
    }
    restore() { if (this.phaseValue !== 'lost')
        throw new Error('Registry not lost'); this.phaseValue = 'ready'; }
    /** Normal shutdown refuses to destroy live resources. Faulted cleanup can be retried explicitly. */
    dispose() {
        if (this.phaseValue === 'disposed')
            return;
        if (this.phaseValue === 'mutating' || this.active !== 0)
            throw new Error('Release all leases before disposal');
        this.phaseValue = 'mutating';
        try {
            [...this.entries.values()].forEach(e => this.remove(e));
            this.epoch = integer(this.epoch + 1);
            this.phaseValue = 'disposed';
        }
        finally {
            if (this.phaseValue === 'mutating')
                this.phaseValue = 'faulted';
        }
    }
}
//#endregion
