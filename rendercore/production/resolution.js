//#region Explicit opt-in resolution planning
const positive = (value) => {
    if (!Number.isFinite(value) || value <= 0)
        throw new RangeError('Expected positive finite limit');
    return value;
};
export function validateExtent(size) {
    if (!Number.isSafeInteger(size.width) || !Number.isSafeInteger(size.height) || size.width < 1 || size.height < 1)
        throw new RangeError('Expected positive integer dimensions');
}
/** Pure advisory calculation. Never modifies renderer, camera, composer or CSS. */
export function planResolution(frame, policy, caps) {
    if (policy.kind === 'host-owned')
        return null;
    validateExtent(frame.viewport);
    const { width, height } = frame.viewport;
    const limitW = Math.min(positive(caps.maxViewportWidth), positive(caps.maxRenderbufferSize), positive(caps.maxTextureSize));
    const limitH = Math.min(positive(caps.maxViewportHeight), positive(caps.maxRenderbufferSize), positive(caps.maxTextureSize));
    const pixelBudget = positive(policy.maxPixels);
    const desired = Math.min(positive(frame.devicePixelRatio), positive(policy.maxDpr), positive(frame.quality.maxDpr)) * positive(frame.quality.scale);
    const ratio = Math.min(desired, limitW / width, limitH / height, Math.sqrt(pixelBudget / width / height));
    const target = { width: Math.max(1, Math.floor(width * ratio)), height: Math.max(1, Math.floor(height * ratio)) };
    // Extremely thin surfaces can exceed budget when clamped to one pixel.
    if (target.width * target.height > pixelBudget || target.width > limitW || target.height > limitH)
        throw new RangeError('No feasible uniform resolution under the requested limits');
    return { viewport: frame.viewport, ratio, target };
}
//#endregion
