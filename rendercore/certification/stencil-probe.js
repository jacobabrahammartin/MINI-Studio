import { BufferUse, TextureUse } from '../gpu/contracts.js';
import { readRgba, comparePixels } from './readback.js';
//#region Actual indexed indirect, stencil aperture and depth test readback
export const STENCIL_WGSL = `
struct Out { @builtin(position) p:vec4<f32> };
fn position(i:u32,z:f32)->Out { let p=vec2<f32>(f32((i<<1u)&2u),f32(i&2u));return Out(vec4<f32>(p.x*2.0-1.0,1.0-p.y*2.0,z,1.0)); }
@vertex fn nearVS(@builtin(vertex_index) i:u32)->Out{return position(i,0.3);}
@vertex fn farVS(@builtin(vertex_index) i:u32)->Out{return position(i,0.7);}
@fragment fn mask(input:Out)->@location(0) vec4<f32>{if(input.p.x>=2.0){discard;}return vec4<f32>(0.0);}
@fragment fn green()->@location(0) vec4<f32>{return vec4<f32>(0.0,1.0,0.0,1.0);}
@fragment fn red()->@location(0) vec4<f32>{return vec4<f32>(1.0,0.0,0.0,1.0);}`;
export function expectedStencil() { const out = new Uint8Array(64); for (let i = 0; i < 16; i++) {
    out[i * 4 + 1] = i % 4 < 2 ? 255 : 0;
    out[i * 4 + 3] = 255;
} return out; }
export async function verifyStencilIndirect(session) {
    const d = session.device, ts = [], bs = [];
    let output;
    try {
        await session.checked(async () => {
            const texture = (format, usage) => { const t = d.createTexture({ size: { width: 4, height: 4 }, format, usage }); ts.push(t); return t; };
            output = texture('rgba8unorm', TextureUse.RENDER | TextureUse.COPY_SRC);
            const depth = texture('depth24plus-stencil8', TextureUse.RENDER);
            const buffer = (a, usage) => { const b = d.createBuffer({ size: a.byteLength, usage: usage | BufferUse.COPY_DST }); bs.push(b); d.queue.writeBuffer(b, 0, a); return b; };
            const index = buffer(new Uint32Array([0, 1, 2]), BufferUse.INDEX), args = buffer(new Uint32Array([3, 1, 0, 0, 0]), BufferUse.INDIRECT);
            const shader = d.createShaderModule({ code: STENCIL_WGSL });
            const errors = (await shader.getCompilationInfo()).messages.filter(m => m.type === 'error');
            if (errors.length)
                throw Error(errors.map(m => m.message).join('; '));
            const make = (vertex, fragment, writeMask, writeDepth, compare, passOp) => d.createRenderPipelineAsync({ layout: 'auto', vertex: { module: shader, entryPoint: vertex }, fragment: { module: shader, entryPoint: fragment, targets: [{ format: 'rgba8unorm', writeMask }] }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus-stencil8', depthWriteEnabled: writeDepth, depthCompare: writeDepth ? 'less' : 'always', stencilFront: { compare, passOp }, stencilBack: { compare, passOp }, stencilReadMask: 255, stencilWriteMask: passOp === 'replace' ? 255 : 0 } });
            const mask = await make('nearVS', 'mask', 0, false, 'always', 'replace'), green = await make('nearVS', 'green', 15, true, 'equal', 'keep'), red = await make('farVS', 'red', 15, true, 'equal', 'keep');
            const e = d.createCommandEncoder(), p = e.beginRenderPass({ colorAttachments: [{ view: output.createView(), loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 1 } }], depthStencilAttachment: { view: depth.createView(), depthLoadOp: 'clear', depthClearValue: 1, depthStoreOp: 'discard', stencilLoadOp: 'clear', stencilClearValue: 0, stencilStoreOp: 'discard' } });
            p.setStencilReference(1);
            p.setPipeline(mask);
            p.draw(3);
            p.setPipeline(green);
            p.setIndexBuffer(index, 'uint32');
            p.drawIndexedIndirect(args, 0);
            p.setPipeline(red);
            p.draw(3);
            p.end();
            d.queue.submit([e.finish()]);
        });
        const pixels = await readRgba(session, output, 4, 4), delta = comparePixels(expectedStencil(), pixels);
        if (delta.changedPixels)
            throw Error(`Stencil/depth/indirect mismatch: ${JSON.stringify(delta)}`);
        return delta;
    }
    finally {
        bs.forEach(b => b.destroy());
        ts.forEach(t => t.destroy());
    }
}
//#endregion
