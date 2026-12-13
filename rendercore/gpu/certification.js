import { BufferUse, TextureUse } from './contracts.js';
import { COMPOSITE_WGSL } from '../materials/wgsl/premium.js';
//#region Startup numerical readback, never in the interactive rendering loop
export const EXPECTED_COMPOSITE = Object.freeze([182, 186, 210, 255]);
export function validateCompositePixel(pixel) { if (pixel.length !== 4 || EXPECTED_COMPOSITE.some((v, i) => !Number.isFinite(pixel[i]) || Math.abs(pixel[i] - v) > 1))
    throw Error(`HDR composite self-test mismatch: ${Array.from(pixel).join(',')}`); }
export async function verifyComposite(session) {
    const d = session.device, owned = [];
    let read = null;
    let state = 'unmapped';
    try {
        return await session.checked(async () => {
            const texture = (format, usage) => { const t = d.createTexture({ size: { width: 1, height: 1 }, format, usage }); owned.push(t); return t; };
            const world = texture('rgba16float', TextureUse.BINDING | TextureUse.RENDER), ui = texture('rgba16float', TextureUse.BINDING | TextureUse.RENDER), output = texture('rgba8unorm', TextureUse.RENDER | TextureUse.COPY_SRC);
            read = d.createBuffer({ size: 256, usage: BufferUse.MAP_READ | BufferUse.COPY_DST });
            const shader = d.createShaderModule({ code: COMPOSITE_WGSL });
            const errors = (await shader.getCompilationInfo()).messages.filter(m => m.type === 'error');
            if (errors.length)
                throw Error(errors.map(e => e.message).join('; '));
            const pipeline = await d.createRenderPipelineAsync({ layout: 'auto', vertex: { module: shader, entryPoint: 'vs' }, fragment: { module: shader, entryPoint: 'fs', targets: [{ format: 'rgba8unorm' }] } });
            const group = d.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: [{ binding: 0, resource: world.createView() }, { binding: 1, resource: ui.createView() }, { binding: 2, resource: d.createSampler({ minFilter: 'linear', magFilter: 'linear' }) }] });
            const encoder = d.createCommandEncoder();
            const clear = (t, rgba) => encoder.beginRenderPass({ colorAttachments: [{ view: t.createView(), loadOp: 'clear', storeOp: 'store', clearValue: { r: rgba[0], g: rgba[1], b: rgba[2], a: rgba[3] } }] });
            clear(world, [.25, .5, 1, 1]).end();
            clear(ui, [.2, .1, .05, .5]).end();
            const p = clear(output, [0, 0, 0, 1]);
            p.setPipeline(pipeline);
            p.setBindGroup(0, group);
            p.draw(3);
            p.end();
            encoder.copyTextureToBuffer({ texture: output }, { buffer: read, bytesPerRow: 256, rowsPerImage: 1 }, { width: 1, height: 1, depthOrArrayLayers: 1 });
            d.queue.submit([encoder.finish()]);
            await read.mapAsync(1);
            state = 'mapped';
            const pixel = Array.from(new Uint8Array(read.getMappedRange(), 0, 4));
            validateCompositePixel(pixel);
            return pixel;
        });
    }
    finally {
        if (state === 'mapped')
            read?.unmap();
        read?.destroy();
        owned.forEach(t => t.destroy());
    }
}
//#endregion
