import { TextureUse } from './contracts.js';
export function targetFactory(d) { return { create(spec) { if (spec.samples !== 1 || Math.max(spec.width, spec.height) > d.limits.maxTextureDimension2D)
        throw Error('Unsupported target extent/sample count'); const size = { width: spec.width, height: spec.height }; const color = d.createTexture({ size, format: spec.format === 'rgba16f' ? 'rgba16float' : 'rgba8unorm', usage: TextureUse.RENDER | TextureUse.BINDING }); let depth = null; try {
        depth = spec.depth === 'none' ? null : d.createTexture({ size, format: 'depth24plus-stencil8', usage: TextureUse.RENDER });
        return { kind: 'target', color, view: color.createView(), depth, depthView: depth?.createView() ?? null, spec };
    }
    catch (e) {
        depth?.destroy();
        color.destroy();
        throw e;
    } }, destroy(t) { if (t.kind !== 'target')
        throw Error('Cannot destroy borrowed output'); t.depth?.destroy(); t.color.destroy(); } }; }
export function target(t) { if (t.kind !== 'target')
    throw Error('Expected internal target'); return t; }
//#endregion
