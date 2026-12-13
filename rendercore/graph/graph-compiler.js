import { DOMAINS } from '../core.js';
import { targetBytes } from '../resources/render-target-pool.js';
//#region Strict graph compilation (cold path)
const unique = (ids) => ids.length === new Set(ids).size && ids.every(x => typeof x === 'string' && x.length > 0);
export function bytesOf(t) {
    if (!['rgba8', 'rgba16f'].includes(t.format) || !['none', 'depth24-stencil8'].includes(t.depth) || t.samples !== 1)
        throw Error('Unsupported target descriptor');
    return targetBytes({ width: t.width, height: t.height, colorBytesPerPixel: t.format === 'rgba16f' ? 8 : 4, depthStencilBytesPerPixel: t.depth === 'none' ? 0 : 4, samples: 1, colorAttachments: 1 });
}
const compatible = (a, b) => a.width === b.width && a.height === b.height && a.format === b.format && a.depth === b.depth && a.samples === b.samples;
export function compileGraph(spec) {
    if (spec.resources.length > 256 || spec.passes.length > 128 || !unique(spec.resources.map(r => r.id)) || !unique(spec.passes.map(p => p.id)))
        throw Error('Graph capacity or duplicate identity');
    const resources = spec.resources.map(r => Object.freeze({ ...r, ...('target' in r ? { target: Object.freeze({ ...r.target }) } : {}) }));
    const passes = spec.passes.map(p => Object.freeze({ ...p, reads: Object.freeze([...p.reads]), writes: Object.freeze([...p.writes]), after: Object.freeze([...(p.after ?? [])]), revisions: Object.freeze([...(p.revisions ?? [])]) }));
    const byId = new Map(resources.map(r => [r.id, r]));
    const passIds = new Set(passes.map(p => p.id));
    const writers = new Map();
    resources.forEach(r => { if ('target' in r) {
        if (!['transient', 'persistent'].includes(r.kind))
            throw Error('Unknown target lifetime');
        bytesOf(r.target);
    }
    else if (!['external-input', 'external-output'].includes(r.kind))
        throw Error('Unknown resource kind'); });
    passes.forEach(p => {
        if (!unique(p.reads) || !unique(p.writes) || !unique(p.after) || !unique(p.revisions) || !p.writes.length || !['always', 'revision'].includes(p.policy) || p.revisions.some(d => !DOMAINS.includes(d)) || p.after.some(id => !passIds.has(id) || id === p.id))
            throw Error(`Invalid pass ${p.id}`);
        p.writes.forEach(id => { const r = byId.get(id); if (!r || r.kind === 'external-input' || writers.has(id) || p.reads.includes(id))
            throw Error(`Invalid/multiple writer ${id}`); writers.set(id, p.id); });
        p.reads.forEach(id => { const r = byId.get(id); if (!r || r.kind === 'external-output')
            throw Error(`Invalid read ${id}`); });
        if (p.policy === 'revision' && p.writes.some(id => byId.get(id)?.kind !== 'persistent'))
            throw Error('Cached pass requires persistent outputs');
    });
    resources.forEach(r => { if (r.kind !== 'external-input' && !writers.has(r.id))
        throw Error(`No producer for ${r.id}`); });
    const dependencies = new Map(passes.map(p => [p.id, new Set([...p.after, ...p.reads.flatMap(id => writers.has(id) ? [writers.get(id)] : [])])]));
    const ordered = [];
    const done = new Set();
    while (ordered.length < passes.length) {
        const next = passes.find(p => !done.has(p.id) && [...dependencies.get(p.id)].every(d => done.has(d)));
        if (!next)
            throw Error('Render graph cycle');
        ordered.push(next);
        done.add(next.id);
    }
    const positions = new Map(ordered.map((p, i) => [p.id, i]));
    const slots = [];
    const allocation = Object.create(null);
    let naiveBytes = 0;
    const lives = resources.flatMap(r => !('target' in r) ? [] : [{ resource: r, first: positions.get(writers.get(r.id)), last: Math.max(positions.get(writers.get(r.id)), ...ordered.flatMap((p, i) => p.reads.includes(r.id) ? [i] : [])) }]).sort((a, b) => a.first - b.first);
    lives.forEach(({ resource: r, first, last }) => {
        const bytes = bytesOf(r.target);
        naiveBytes += bytes;
        const reusable = r.kind === 'transient' ? slots.find(s => !s.persistent && s.last < first && compatible(s.target, r.target)) : undefined;
        const id = reusable?.id ?? slots.length;
        slots[id] = { id, target: r.target, bytes, last, persistent: r.kind === 'persistent' };
        allocation[r.id] = id;
    });
    return Object.freeze({ resources: Object.freeze(resources), passes: Object.freeze(ordered), slots: Object.freeze(slots.map(s => Object.freeze(s))), allocation: Object.freeze(allocation), naiveBytes, allocatedBytes: slots.reduce((n, s) => n + s.bytes, 0) });
}
//#endregion
