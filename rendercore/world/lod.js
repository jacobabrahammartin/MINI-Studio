import { finitePosition, validBounds, nat } from './contracts.js';
//#region Conservative screen-space refinement
export function validateChunk(c) {
    if (!c.id || !nat(c.revision) || !validBounds(c.bounds) || !c.levels.length || c.levels.length > 16)
        throw Error('Invalid chunk');
    c.levels.forEach((l, i) => { if (l.level !== i || !Number.isFinite(l.error) || l.error < 0 || !nat(l.bytes) || l.bytes < 1 || !nat(l.triangles) || !l.file || i > 0 && l.error < c.levels[i - 1].error)
        throw Error('Invalid LOD'); });
}
export function distanceToBounds(p, b) { return Math.hypot(Math.max(b[0] - p[0], 0, p[0] - b[3]), Math.max(b[1] - p[1], 0, p[1] - b[4]), Math.max(b[2] - p[2], 0, p[2] - b[5])); }
export function projectedError(error, distance, height, fov) { return error * height / (2 * Math.tan(fov / 2) * Math.max(distance, .01)); }
/** Ordered fine -> coarse. Hysteresis avoids repeated changes near a threshold. */
export function chooseLevel(c, d, v, previous) {
    const error = (i) => projectedError(c.levels[i].error, d, v.heightPixels, v.fovY);
    const ideal = c.levels.reduce((best, l, i) => error(i) <= v.pixelError ? i : best, 0);
    const selected = previous === undefined || !c.levels[previous] ? ideal : ideal > previous && error(ideal) > v.pixelError * .8 ? previous : ideal < previous && error(previous) <= v.pixelError * 1.2 ? previous : ideal;
    return { chunk: c, level: c.levels[selected], distance: d };
}
export class ChunkCatalog {
    constructor(chunks, limit = 8192) { if (chunks.length > limit || new Set(chunks.map(c => c.id)).size !== chunks.length)
        throw Error('Chunk catalog capacity or duplicate ID'); chunks.forEach(validateChunk); this.chunks = Object.freeze(chunks.map(c => Object.freeze({ ...c, bounds: Object.freeze([...c.bounds]), levels: Object.freeze(c.levels.map(l => Object.freeze({ ...l }))) }))); }
    select(v, previous = new Map()) {
        if (!finitePosition(v.position) || ![v.heightPixels, v.fovY, v.radius, v.pixelError, v.maxChunks].every(x => Number.isFinite(x) && x > 0) || v.fovY >= Math.PI || !nat(v.maxChunks))
            throw Error('Invalid world view');
        return this.chunks.map(c => ({ c, d: distanceToBounds(v.position, c.bounds) })).filter(x => x.d <= v.radius).sort((a, b) => a.d - b.d || (a.c.id < b.c.id ? -1 : a.c.id > b.c.id ? 1 : 0)).slice(0, v.maxChunks).map(({ c, d }) => chooseLevel(c, d, v, previous.get(c.id)));
    }
}
//#endregion
