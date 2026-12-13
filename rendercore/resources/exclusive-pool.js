import { integer, keyOf } from './resource-contracts.js';
//#region Exclusive mutable resources (targets, instance storage, material variants)
/** Each pool receives a unique internal namespace per registry. Reset runs on each checkout, not while live. */
export class ExclusivePool {
    constructor(registry, namespace, capacity, factory, reset) {
        this.registry = registry;
        this.capacity = capacity;
        this.factory = factory;
        this.reset = reset;
        this.active = new Set();
        this.epoch = 0;
        this.phase = 'ready';
        integer(capacity, 1);
        if (!namespace)
            throw new Error('Pool namespace required');
        this.poolKey = registry.poolNamespace(namespace);
        this.free = Array.from({ length: capacity }, (_, i) => capacity - 1 - i);
    }
    get inUse() { return this.active.size; }
    acquire() {
        if (this.phase !== 'ready' || this.free.length === 0)
            throw new Error('Pool unavailable or exhausted');
        const slot = this.free.pop();
        this.active.add(slot);
        let lease;
        try {
            lease = this.registry.acquire({ ...this.factory(slot), key: keyOf('exclusive', this.poolKey, slot) });
            this.reset(lease.value);
        }
        catch (error) {
            lease?.release();
            this.active.delete(slot);
            this.free.push(slot);
            throw error;
        }
        const pool = this, epoch = this.epoch, inner = lease;
        let state = 'live';
        return Object.freeze({ key: inner.key, get value() { if (state !== 'live' || epoch !== pool.epoch)
                throw new Error('Pool lease unavailable'); return inner.value; }, release() {
                if (state === 'released')
                    return;
                inner.release();
                state = 'released';
                if (epoch === pool.epoch) {
                    pool.active.delete(slot);
                    pool.free.push(slot);
                }
            } });
    }
    /** Call after registry.contextLost() and before restore. Old handles cannot release new slots. */
    contextLost() { if (this.registry.phase !== 'lost' || this.phase === 'disposed')
        throw new Error('Pool loss order'); this.phase = 'lost'; this.epoch = integer(this.epoch + 1); this.active.clear(); this.free.length = 0; for (let i = this.capacity - 1; i >= 0; i--)
        this.free.push(i); }
    restore() { if (this.phase !== 'lost' || this.registry.phase !== 'ready')
        throw new Error('Pool restoration order'); this.phase = 'ready'; }
    dispose() { if (this.active.size !== 0)
        throw new Error('Pool has live leases'); this.phase = 'disposed'; }
}
//#endregion
