//#region Allocation-free numeric kernels
export function validateMatrix(m, sign) {
    if (m.length !== 16)
        throw new RangeError('Matrix length');
    for (let i = 0; i < 16; i++)
        if (!Number.isFinite(m[i]) || !Number.isFinite(Math.fround(m[i])))
            throw new RangeError('Invalid transform');
    if (m[3] !== 0 || m[7] !== 0 || m[11] !== 0 || m[15] !== 1)
        throw new RangeError('Expected affine transform');
    const a = Math.fround(m[0]), b = Math.fround(m[4]), c = Math.fround(m[8]), d = Math.fround(m[1]), e = Math.fround(m[5]), f = Math.fround(m[9]), g = Math.fround(m[2]), h = Math.fround(m[6]), i = Math.fround(m[10]);
    const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
    if (!Number.isFinite(det) || det === 0 || (sign !== undefined && Math.sign(det) !== sign))
        throw new RangeError('Singular or changed winding; use host fallback');
}
export function validateBounds(bounds) {
    if (bounds.length !== 2 || bounds[0].length !== 3 || bounds[1].length !== 3)
        throw new RangeError('Bounds shape');
    for (let i = 0; i < 3; i++)
        if (!Number.isFinite(bounds[0][i]) || !Number.isFinite(bounds[1][i]) || bounds[0][i] > bounds[1][i])
            throw new RangeError('Invalid bounds');
}
/** Affine AABB via interval arithmetic, including shear and negative scale. */
export function transformBounds(m, offset, b, out, at) {
    for (let r = 0; r < 3; r++) {
        let lo = m[offset + 12 + r], hi = lo;
        for (let c = 0; c < 3; c++) {
            const a = m[offset + c * 4 + r] * b[0][c], z = m[offset + c * 4 + r] * b[1][c];
            lo += Math.min(a, z);
            hi += Math.max(a, z);
        }
        out[at + r] = lo;
        out[at + 3 + r] = hi;
    }
}
/** Six or more plane equations n·p+d >= 0; conservative AABB test. */
export function intersectsPlanes(bounds, offset, planes) {
    for (let p = 0; p < planes.length; p += 4) {
        let v = planes[p + 3];
        for (let a = 0; a < 3; a++) {
            const n = planes[p + a];
            v += n * bounds[offset + a + (n >= 0 ? 3 : 0)];
        }
        if (v < 0)
            return false;
    }
    return true;
}
/** Broad phase only. Direction must be normalized by caller. */
export function rayDistance(bounds, offset, origin, direction) {
    let near = 0, far = Infinity;
    for (let a = 0; a < 3; a++) {
        const o = origin[a], d = direction[a], lo = bounds[offset + a], hi = bounds[offset + 3 + a];
        if (d === 0) {
            if (o < lo || o > hi)
                return Infinity;
            continue;
        }
        const x = (lo - o) / d, y = (hi - o) / d;
        near = Math.max(near, Math.min(x, y));
        far = Math.min(far, Math.max(x, y));
        if (near > far)
            return Infinity;
    }
    return near;
}
//#endregion
