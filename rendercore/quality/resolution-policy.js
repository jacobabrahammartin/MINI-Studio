import { validateExtent } from '../production/resolution.js';
export function planDomains(r, caps) {
    validateExtent(r.viewport);
    if ([r.interfaceRatio, r.worldRatio, r.worldScale, r.interfacePixels, r.worldPixels, caps.maxTextureSize, caps.maxRenderbufferSize, caps.maxViewportWidth, caps.maxViewportHeight].some(v => !Number.isFinite(v) || v <= 0) || r.worldScale > 1)
        throw new RangeError('Domain resolution limits');
    const { width: w, height: h } = r.viewport, maxW = Math.min(caps.maxTextureSize, caps.maxRenderbufferSize, caps.maxViewportWidth), maxH = Math.min(caps.maxTextureSize, caps.maxRenderbufferSize, caps.maxViewportHeight);
    const extent = (ratio) => Object.freeze({ width: Math.max(1, Math.floor(w * ratio)), height: Math.max(1, Math.floor(h * ratio)) });
    const fits = (e, pixels) => e.width <= maxW && e.height <= maxH && e.width * e.height <= pixels;
    const ui = extent(r.interfaceRatio);
    if (!fits(ui, r.interfacePixels))
        return { kind: 'blocked', reason: 'interface-budget' };
    const ratio = Math.min(r.worldRatio * r.worldScale, maxW / w, maxH / h, Math.sqrt(r.worldPixels / w / h));
    const world = extent(ratio);
    if (!fits(world, r.worldPixels))
        return { kind: 'blocked', reason: 'world-budget' };
    return Object.freeze({ kind: 'admitted', interface: ui, world, worldEffectiveRatio: ratio });
}
//#endregion
