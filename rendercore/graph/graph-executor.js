export class GraphExecutor {
    constructor(plan, registry, factory, handlers, external) {
        this.plan = plan;
        this.external = external;
        this.phase = 'ready';
        this.leases = [];
        this.last = -1;
        this.epoch = 0;
        this.metrics = { executed: 0, skipped: 0, frames: 0 };
        this.handlers = plan.passes.map(p => { const h = handlers.get(p.id); if (!h)
            throw Error(`Missing handler ${p.id}`); return h; });
        this.caches = plan.passes.map(p => ({ valid: 'cold', revisions: new Float64Array(p.revisions?.length ?? 0) }));
        this.ran = new Uint8Array(plan.passes.length);
        this.resources = new Map(plan.resources.map(r => [r.id, r]));
        this.producers = new Map(plan.passes.flatMap((p, i) => p.writes.map(id => [id, i])));
        const ns = registry.poolNamespace('render-graph');
        try {
            plan.slots.forEach(s => this.leases.push(registry.acquire({ key: JSON.stringify([ns, s.id]), kind: 'target', bytes: s.bytes, create: () => factory.create(s.target), destroy: t => factory.destroy(t) })));
        }
        catch (e) {
            this.leases.forEach(l => l.release());
            throw e;
        }
    }
    invalidate() { this.epoch++; this.caches.forEach(c => { c.valid = 'cold'; }); }
    submit(frame) {
        if (this.phase !== 'ready')
            throw Error(`Graph ${this.phase}`);
        if (!Number.isSafeInteger(frame.sequence) || frame.sequence <= this.last)
            throw Error('Invalid graph frame sequence');
        const epoch = this.epoch;
        this.last = frame.sequence;
        this.phase = 'active';
        this.ran.fill(0);
        this.metrics.executed = 0;
        this.metrics.skipped = 0;
        try {
            this.plan.passes.forEach((p, i) => {
                const c = this.caches[i];
                const domains = p.revisions ?? [];
                const changed = p.reads.some(id => this.resources.get(id).kind === 'external-input' || this.ran[this.producers.get(id)] === 1) || (p.after ?? []).some(id => this.ran[this.plan.passes.findIndex(x => x.id === id)] === 1);
                if (p.policy === 'revision' && c.valid === 'valid' && !changed && domains.every((d, j) => frame.revisions[d] === c.revisions[j])) {
                    this.metrics.skipped++;
                    return;
                }
                let scope = 'open';
                const get = (id, allowed) => { if (scope !== 'open' || !allowed.includes(id))
                    throw Error(`Undeclared or expired graph access ${id}`); const slot = this.plan.allocation[id]; return slot === undefined ? this.external(id, frame) : this.leases[slot].value; };
                const ctx = { frame, read: id => get(id, p.reads), write: id => get(id, p.writes) };
                try {
                    const result = this.handlers[i](ctx);
                    if (result !== undefined)
                        throw Error('Graph pass must return void synchronously');
                }
                finally {
                    scope = 'closed';
                }
                domains.forEach((d, j) => { c.revisions[j] = frame.revisions[d]; });
                c.valid = epoch === this.epoch ? 'valid' : 'cold';
                this.ran[i] = 1;
                this.metrics.executed++;
            });
            this.metrics.frames++;
            this.phase = 'ready';
        }
        catch (e) {
            this.invalidate();
            this.phase = 'faulted';
            throw e;
        }
    }
    recover() { if (this.phase !== 'faulted')
        throw Error('Graph not faulted'); this.invalidate(); this.phase = 'ready'; }
    dispose() { if (this.phase === 'active')
        throw Error('Cannot dispose active graph'); if (this.phase === 'disposed')
        return; this.leases.forEach(l => l.release()); this.phase = 'disposed'; }
}
//#endregion
