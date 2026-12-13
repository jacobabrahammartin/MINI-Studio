import { nat } from './contracts.js';
export class WorldStreaming {
    constructor(registry, factory, capacity) {
        this.registry = registry;
        this.factory = factory;
        this.capacity = capacity;
        this.live = new Map();
        this.phase = 'ready';
        if (!nat(capacity) || capacity < 1)
            throw Error('Chunk capacity');
        this.ns = registry.poolNamespace('world-chunks');
    }
    get size() { return this.live.size; }
    levels() { return new Map([...this.live].map(([id, r]) => [id, r.choice.level.level])); }
    visit(draw) { this.live.forEach(r => draw(r.lease.value, r.choice)); }
    reconcile(desired, maxLoads, maxRetires) {
        if (this.phase !== 'ready' || this.registry.phase !== 'ready' || !nat(maxLoads) || !nat(maxRetires) || desired.length > this.capacity || new Set(desired.map(d => d.chunk.id)).size !== desired.length)
            throw Error('Invalid stream request');
        this.phase = 'active';
        let loaded = 0, retired = 0, blocked = 0;
        const keys = new Set(desired.map(d => d.chunk.id));
        try {
            // Bound retirement separately; keep current LOD if replacement cannot be admitted.
            [...this.live].some(([id, r]) => { if (retired >= maxRetires)
                return true; if (!keys.has(id)) {
                r.lease.release();
                this.live.delete(id);
                retired++;
            } return false; });
            desired.some(choice => {
                if (loaded + blocked >= maxLoads)
                    return true;
                const id = choice.chunk.id, old = this.live.get(id);
                if (old && old.choice.chunk.revision === choice.chunk.revision && old.choice.level.level === choice.level.level)
                    return false;
                if (!old && this.live.size >= this.capacity)
                    return false;
                try {
                    const lease = this.registry.acquire({ key: JSON.stringify([this.ns, id, choice.chunk.revision, choice.level.level]), kind: 'geometry', bytes: choice.level.bytes, create: () => this.factory.create(choice), destroy: v => this.factory.destroy(v) });
                    this.live.set(id, { choice, lease });
                    old?.lease.release();
                    loaded++;
                }
                catch (e) {
                    if (this.registry.phase !== 'ready' || !(e instanceof Error) || !e.message.includes('Resource budget exhausted'))
                        throw e;
                    blocked++;
                }
                return false;
            });
            return { loaded, retired, blocked, resident: this.live.size, pending: desired.filter(d => { const r = this.live.get(d.chunk.id); return !r || r.choice.chunk.revision !== d.chunk.revision || r.choice.level.level !== d.level.level; }).length };
        }
        finally {
            this.phase = 'ready';
        }
    }
    /** Call before registry restoration; lost leases are invalidated by R05. */
    reset() { if (this.phase !== 'ready')
        throw Error('Streaming unavailable'); this.live.forEach(r => r.lease.release()); this.live.clear(); }
    dispose() { if (this.phase === 'disposed')
        return; this.reset(); this.phase = 'disposed'; }
}
export function streamTask(id, stream, desired, loads, retires, after = []) {
    return { id, after, work: 'required', cost: 1, trigger: { kind: 'frame' }, run: ctx => { const r = stream.reconcile(desired(), loads, retires); if (r.loaded || r.retired)
            ctx.invalidate(); } };
}
//#endregion
