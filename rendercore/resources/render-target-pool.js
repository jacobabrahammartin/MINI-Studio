import { integer, keyOf } from './resource-contracts.js';
import { ExclusivePool } from './exclusive-pool.js';
/** Estimate resolved color plus multisampled color and depth/stencil. No mipmaps or resolved depth. */
export function targetBytes(d) {
    const pixels = integer(integer(d.width, 1) * integer(d.height, 1));
    const color = integer(d.colorBytesPerPixel, 1) * integer(d.colorAttachments, 1), depth = integer(d.depthStencilBytesPerPixel), samples = integer(d.samples, 1);
    return integer(pixels * (color + depth * samples + color * samples * Number(samples > 1)));
}
/** Actual target construction and clear/reset are host-provided, so Three.js retains state ownership. */
export function renderTargetPool(registry, namespace, d, capacity, create, destroy, reset) {
    const desc = Object.freeze({ ...d });
    const bytes = targetBytes(desc);
    return new ExclusivePool(registry, keyOf(namespace, desc.width, desc.height, desc.colorBytesPerPixel, desc.depthStencilBytesPerPixel, desc.samples, desc.colorAttachments), capacity, () => ({ kind: 'target', bytes, create: () => create(desc), destroy }), reset);
}
//#endregion
