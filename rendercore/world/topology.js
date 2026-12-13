import { finitePosition, nat } from './contracts.js';
//#region Single authoritative topology publication
/** Immutable projection of host roads, not an independent editable road graph. */
export class TopologyProjection {
    constructor(maxRoads = 8192, maxPoints = 262144) {
        this.maxRoads = maxRoads;
        this.maxPoints = maxPoints;
        this.current = null;
        if (!nat(maxRoads) || !nat(maxPoints))
            throw Error('Topology limits');
    }
    get snapshot() { if (!this.current)
        throw Error('No topology'); return this.current; }
    publish(source) {
        if (!nat(source.revision) || source.revision <= (this.current?.revision ?? -1) || source.roads.length > this.maxRoads || new Set(source.roads.map(r => r.id)).size !== source.roads.length)
            throw Error('Invalid topology revision');
        let points = 0;
        const roads = source.roads.map(r => { points += r.points.length; if (!r.id || !Number.isFinite(r.width) || r.width <= 0 || r.points.length < 2 || points > this.maxPoints || !r.points.every(finitePosition))
            throw Error('Invalid road'); r.points.slice(1).forEach((p, i) => { if (Math.hypot(p[0] - r.points[i][0], p[2] - r.points[i][2]) < 1e-6)
            throw Error('Zero-length road segment'); }); return Object.freeze({ ...r, points: Object.freeze(r.points.map(p => Object.freeze([...p]))) }); });
        this.current = Object.freeze({ revision: source.revision, roads: Object.freeze(roads) });
        return this.current;
    }
}
/** Revision-only mesh preparation. Independent segment strips, no junction topology or collision changes. Interleaved XYZ/RGB, six vertices per segment. */
export function roadTriangles(topology, color = [.095, .105, .12], lift = .16) {
    const out = new Float32Array(topology.roads.reduce((n, r) => n + r.points.length - 1, 0) * 36);
    let i = 0;
    topology.roads.forEach(r => r.points.slice(1).forEach((b, j) => { const a = r.points[j], dx = b[0] - a[0], dz = b[2] - a[2], s = r.width * .5 / Math.hypot(dx, dz), x = -dz * s, z = dx * s; const v = (p, k) => [p[0] + k * x, p[1] + lift, p[2] + k * z, ...color]; const A = v(a, 1), B = v(a, -1), C = v(b, 1), D = v(b, -1); out.set([...A, ...B, ...C, ...C, ...B, ...D], i); i += 36; }));
    return out;
}
export class RoadGeometryCache {
    constructor() {
        this.revision = -1;
        this.value = new Float32Array(0);
    }
    read(t) { if (t.revision !== this.revision) {
        this.value = roadTriangles(t);
        this.revision = t.revision;
    } return this.value; }
}
//#endregion
//#region Fixture road coverage, compiled once per topology revision
/** Prepartitioned segments in this district align with chunk edges. A segment crossing
 * multiple chunks must be subdivided by the host before using this coverage policy. */
export class RoadCoverage {
    constructor(t, chunks) { this.owners = t.roads.flatMap(r => r.points.slice(1).map((b, i) => { const a = r.points[i]; return chunks.filter(c => [a, b].every(p => p[0] >= c.bounds[0] - 1e-6 && p[0] <= c.bounds[3] + 1e-6 && p[2] >= c.bounds[2] - 1e-6 && p[2] <= c.bounds[5] + 1e-6)).map(c => c.id); })); }
    /** Coalesce contiguous segments; offsets are vertex units. No geometry is rebuilt. */
    visit(active, draw) { let start = -1; for (let i = 0; i <= this.owners.length; i++) {
        const visible = i < this.owners.length && this.owners[i].some(id => active.has(id));
        if (visible && start < 0)
            start = i;
        if (!visible && start >= 0) {
            draw(start * 6, (i - start) * 6);
            start = -1;
        }
    } }
}
//#endregion
