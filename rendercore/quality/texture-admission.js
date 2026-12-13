import { rgba8Bytes } from '../resources/resource-keys.js';
const natural = (n) => { if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError('Byte count'); return n; };
export class TextureAdmission {
    constructor(plan) {
        this.assets = new Map();
        this.variants = new Map();
        if (plan.version !== 1)
            throw new Error('Residency version');
        plan.variants.forEach(v => { if (!v.key || this.variants.has(v.key) || rgba8Bytes(v.width, v.height, v.mipLevels) !== v.bytes)
            throw new Error('Invalid variant'); this.variants.set(v.key, Object.freeze({ ...v })); });
        plan.assets.forEach(a => { const keys = new Set(a.uniqueKeys); if (!a.file || this.assets.has(a.file) || keys.size !== a.uniqueKeys.length || [...keys].some(k => !this.variants.has(k)) || natural([...keys].reduce((sum, k) => sum + this.variants.get(k).bytes, 0)) !== a.estimatedBytes)
            throw new Error('Invalid asset'); this.assets.set(a.file, Object.freeze([...keys])); });
    }
    keys(files) { const keys = new Set(); files.forEach(f => { const asset = this.assets.get(f); if (!asset)
        throw new Error(`Unknown asset ${f}`); asset.forEach(k => keys.add(k)); }); return keys; }
    plan(r) {
        natural(r.budgetBytes);
        natural(r.reservedBytes);
        natural(r.maxTextureSize);
        if (r.maxTextureSize < 1)
            throw new RangeError('Texture dimension');
        const active = this.keys(r.activeFiles), incoming = this.keys(r.nextFiles), all = new Set([...active, ...incoming]);
        const sum = (keys) => natural(Array.from(keys).reduce((acc, k) => acc + this.variants.get(k).bytes, 0));
        const activeBytes = sum(active), finalBytes = sum(incoming), transitionBytes = sum(all), incomingBytes = transitionBytes - activeBytes, overlapBytes = finalBytes - incomingBytes, availableBytes = Math.max(0, r.budgetBytes - r.reservedBytes);
        const oversizedKeys = Object.freeze([...all].filter(k => Math.max(this.variants.get(k).width, this.variants.get(k).height) > r.maxTextureSize));
        return Object.freeze({ status: oversizedKeys.length ? 'dimension-exceeded' : r.reservedBytes > r.budgetBytes || transitionBytes > availableBytes ? 'budget-exceeded' : 'admitted', activeBytes, incomingBytes, overlapBytes, transitionBytes, finalBytes, availableBytes, oversizedKeys });
    }
}
//#endregion
