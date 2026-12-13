import { TextureUse } from './contracts.js';
import { validateStudio } from '../materials/studio-environment.js';
export async function verifyBytes(raw, expected) { const digest = await crypto.subtle.digest('SHA-256', raw); const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join(''); if (hex !== expected)
    throw Error('Resource checksum mismatch'); }
export function validateImage(r, raw, max) { if (!['rgba8unorm', 'rgba8unorm-srgb'].includes(r.format) || r.bytes !== raw.byteLength || !r.levels.length)
    throw Error('Texture manifest mismatch'); let offset = 0, w = r.levels[0].width, h = r.levels[0].height; if (!Number.isSafeInteger(w) || !Number.isSafeInteger(h) || w < 1 || h < 1 || Math.max(w, h) > max || r.levels.length !== 1 + Math.floor(Math.log2(Math.max(w, h))))
    throw Error('Texture limits or mip count'); r.levels.forEach(l => { if (l.width !== w || l.height !== h || l.offset !== offset || l.length !== w * h * 4)
    throw Error('Texture mip mismatch'); offset += l.length; w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); }); if (offset !== r.bytes)
    throw Error('Texture payload mismatch'); }
export function uploadImage(d, r, raw) { validateImage(r, raw, d.limits.maxTextureDimension2D); const l = r.levels[0], t = d.createTexture({ label: r.file, size: { width: l.width, height: l.height }, format: r.format, mipLevelCount: r.levels.length, usage: TextureUse.COPY_DST | TextureUse.BINDING }); try {
    r.levels.forEach((v, i) => d.queue.writeTexture({ texture: t, mipLevel: i }, new Uint8Array(raw, v.offset, v.length), { bytesPerRow: v.width * 4, rowsPerImage: v.height }, { width: v.width, height: v.height, depthOrArrayLayers: 1 }));
    return t;
}
catch (e) {
    t.destroy();
    throw e;
} }
export function studioTextures(d, m, raw, registry, leases) { validateStudio(m, raw); const result = new Map(); ['specular', 'diffuse', 'brdf'].forEach(name => { const entries = m.entries.filter(e => e.name === name), l = entries[0]; const lease = registry.acquire({ key: `studio/${m.sha256}/${name}`, kind: 'texture', bytes: entries.reduce((a, e) => a + e.length, 0), create: () => { const t = d.createTexture({ size: { width: l.width, height: l.height }, format: 'rgba16float', mipLevelCount: entries.length, usage: TextureUse.COPY_DST | TextureUse.BINDING }); try {
        entries.forEach(e => d.queue.writeTexture({ texture: t, mipLevel: e.level }, new Uint8Array(raw, e.offset, e.length), { bytesPerRow: e.width * 8, rowsPerImage: e.height }, { width: e.width, height: e.height, depthOrArrayLayers: 1 }));
        return t;
    }
    catch (e) {
        t.destroy();
        throw e;
    } }, destroy: t => t.destroy() }); leases.push(lease); result.set(name, lease.value); }); return result; }
export function samplerDescriptor(g, info) { const t = info ? g.doc.textures?.[info.index] : undefined, s = g.doc.samplers?.[t?.sampler ?? -1]; const wrap = (n = 10497) => { const v = { 10497: 'repeat', 33071: 'clamp-to-edge', 33648: 'mirror-repeat' }; if (!v[n])
    throw Error('Unsupported texture wrap'); return v[n]; }; const min = s?.minFilter ?? 9987, mag = s?.magFilter ?? 9729; if (![9728, 9729, 9984, 9985, 9986, 9987].includes(min) || ![9728, 9729].includes(mag))
    throw Error('Unsupported filter'); return { addressModeU: wrap(s?.wrapS), addressModeV: wrap(s?.wrapT), minFilter: [9728, 9984, 9986].includes(min) ? 'nearest' : 'linear', magFilter: mag === 9728 ? 'nearest' : 'linear', mipmapFilter: [9986, 9987].includes(min) ? 'linear' : 'nearest', lodMaxClamp: min === 9728 || min === 9729 ? 0 : 32 }; }
//#endregion
