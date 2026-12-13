//#region Persistent marker triangle buffer (north-up map, heading clockwise from north)
export class MarkerGeometry {
    constructor(capacity) {
        this.capacity = capacity;
        this.last = -1;
        this.used = 0;
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw Error('Marker capacity');
        this.data = new Float32Array(capacity * 18);
    }
    update(pool) { if (pool.capacity > this.capacity)
        throw Error('Marker geometry capacity'); if (pool.revision !== this.last) {
        for (let i = 0; i < pool.count; i++) {
            const x = pool.positions[i * 3], z = pool.positions[i * 3 + 2], a = pool.headings[i], s = Math.sin(a), c = Math.cos(a), size = pool.kinds[i] === 0 ? 10 : 7;
            const col = pool.kinds[i] === 0 ? [.1, .8, 1] : pool.kinds[i] === 1 ? [1, .55, .14] : [.5, 1, .32];
            const vertex = (u, v) => [x + (u * c + v * s) * size, 0, z + (u * s - v * c) * size, ...col];
            this.data.set([...vertex(0, 1), ...vertex(-.65, -.7), ...vertex(.65, -.7)], i * 18);
        }
        this.used = pool.count * 18;
        this.last = pool.revision;
    } return this.data.subarray(0, this.used); }
}
//#endregion
