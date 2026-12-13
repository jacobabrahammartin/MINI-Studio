import { finitePosition, nat } from '../world/contracts.js';
//#region Stable marker storage and navigation render inputs
export class MarkerPool {
    constructor(capacity) {
        this.capacity = capacity;
        this.countValue = 0;
        this.revisionValue = -1;
        if (!nat(capacity) || capacity < 1)
            throw Error('Marker capacity');
        this.positions = new Float32Array(capacity * 3);
        this.headings = new Float32Array(capacity);
        this.kinds = new Uint8Array(capacity);
        this.ids = Array(capacity).fill('');
    }
    get count() { return this.countValue; }
    get revision() { return this.revisionValue; }
    idAt(i) { if (!nat(i) || i >= this.countValue)
        throw Error('Marker row'); return this.ids[i]; }
    publish(markers, revision) {
        if (!nat(revision) || revision <= this.revisionValue || markers.length > this.capacity || new Set(markers.map(m => m.id)).size !== markers.length || markers.some(m => !m.id || !finitePosition(m.position) || !m.position.every(v => Number.isFinite(Math.fround(v))) || !Number.isFinite(Math.fround(m.heading)) || !['vehicle', 'traffic', 'waypoint'].includes(m.kind)))
            throw Error('Invalid marker snapshot');
        markers.forEach((m, i) => { this.ids[i] = m.id; this.positions.set(m.position, i * 3); this.headings[i] = m.heading; this.kinds[i] = ['vehicle', 'traffic', 'waypoint'].indexOf(m.kind); });
        this.countValue = markers.length;
        this.revisionValue = revision;
    }
}
/** A map topology cache uses exactly the same immutable projection as the road renderer. */
export class MapTopologyCache {
    constructor() {
        this.revision = -1;
        this.lines = new Float32Array(0);
    }
    read(t) { if (t.revision !== this.revision) {
        const lines = new Float32Array(t.roads.reduce((n, r) => n + r.points.length - 1, 0) * 12);
        let k = 0;
        t.roads.forEach(r => r.points.slice(1).forEach((p, i) => { const a = r.points[i]; lines.set([a[0], 0, a[2], .36, .5, .58, p[0], 0, p[2], .36, .5, .58], k); k += 12; }));
        this.lines = lines;
        this.revision = t.revision;
    } return this.lines; }
}
//#endregion
