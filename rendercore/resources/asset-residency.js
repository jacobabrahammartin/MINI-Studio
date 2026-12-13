import { rgba8Bytes, textureKey } from './resource-keys.js';
import { acquireBundle } from './resource-bundle.js';
export class AssetResidency {
    constructor(plan) {
        if (plan.version !== 1)
            throw new Error('Unsupported residency plan');
        const variants = new Map();
        plan.variants.forEach(v => {
            const [kind, contentHash, samplerSignature, colorSpace, bindingSignature, uploadSignature] = JSON.parse(v.key);
            if (kind !== 'texture' || !['srgb', 'linear'].includes(colorSpace) || uploadSignature !== 'rgba8-full-mips-gltf-v1' || textureKey({ contentHash, samplerSignature, colorSpace, bindingSignature, uploadSignature }) !== v.key || rgba8Bytes(v.width, v.height, v.mipLevels) !== v.bytes || variants.has(v.key))
                throw new Error('Invalid texture variant');
            variants.set(v.key, Object.freeze({ ...v }));
        });
        const assets = new Map();
        plan.assets.forEach(a => {
            const keys = new Set(a.uniqueKeys), bindingKeys = new Set(a.bindings.map(b => b.key));
            if (!a.file || !(/^[a-f0-9]{64}$/.test(a.compiledSha256)) || assets.has(a.file) || keys.size !== a.uniqueKeys.length || keys.size !== bindingKeys.size || [...keys].some(k => !variants.has(k) || !bindingKeys.has(k)) || [...keys].reduce((sum, k) => sum + variants.get(k).bytes, 0) !== a.estimatedBytes)
                throw new Error('Invalid asset residency record');
            assets.set(a.file, Object.freeze({ ...a, uniqueKeys: Object.freeze([...a.uniqueKeys]), bindings: Object.freeze(a.bindings.map(b => Object.freeze({ ...b }))) }));
        });
        this.variants = variants;
        this.assets = assets;
    }
    acquire(registry, file, verifiedSha256, factory) {
        const a = this.assets.get(file);
        if (!a || a.compiledSha256 !== verifiedSha256)
            throw new Error('Asset hash mismatch');
        if (a.estimatedBytes > registry.limits.maxBytes)
            throw new Error('Asset exceeds texture budget at requested quality');
        const bindings = new Map(a.bindings.map(b => [b.key, b]));
        const leases = acquireBundle(registry, a.uniqueKeys.map(k => { const v = this.variants.get(k); return { key: k, kind: 'texture', bytes: v.bytes, create: () => factory.create(v, a, bindings.get(k)), destroy: (value) => factory.destroy(value) }; }));
        const byKey = new Map(leases.map(l => [l.key, l]));
        let state = 'live';
        return Object.freeze({ file, get: (key) => { if (state !== 'live' || !byKey.has(key))
                throw new Error('Texture lease unavailable'); return byKey.get(key).value; }, release: () => { if (state === 'released')
                return; leases.forEach(l => l.release()); state = 'released'; byKey.clear(); } });
    }
}
//#endregion
