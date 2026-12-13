import { integer, keyOf } from './resource-contracts.js';
const hash = (s) => { if (!/^[a-f0-9]{64}$/.test(s))
    throw new TypeError('Expected SHA-256'); return s; };
/** Include binding transforms for Three.js texture objects; native backends may use a separate image cache. */
export function textureKey(d) { return keyOf('texture', hash(d.contentHash), hash(d.samplerSignature), d.colorSpace, hash(d.bindingSignature), d.uploadSignature); }
export function geometryKey(contentHash, layoutSignature, usage) { return keyOf('geometry', hash(contentHash), layoutSignature, usage); }
export function materialSlotKey(asset, slot, owner) { return keyOf('material', asset, integer(slot), owner); }
/** Exact RGBA8 full-mip storage estimate, excluding driver padding. */
export function rgba8Bytes(width, height, levels) {
    integer(width, 1);
    integer(height, 1);
    integer(levels, 1);
    if (levels > 1 + Math.floor(Math.log2(Math.max(width, height))))
        throw new RangeError('Invalid mip count');
    let total = 0;
    for (let i = 0; i < levels; i++)
        total = integer(total + Math.max(1, Math.floor(width / 2 ** i)) * Math.max(1, Math.floor(height / 2 ** i)) * 4);
    return total;
}
//#endregion
