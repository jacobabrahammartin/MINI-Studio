import { align } from '../gpu/arena.js';
import { BufferUse, TextureUse } from '../gpu/contracts.js';
//#region Readback and bounded diagnostic output (never used in interactive frames)
export async function readRgba(session, texture, width, height) {
    if (![width, height].every(n => Number.isSafeInteger(n) && n > 0) || width * height > 4194304 || Math.max(width, height) > session.caps.maxTextureSize)
        throw Error('Readback extent');
    const stride = align(width * 4, 256), d = session.device;
    if (stride * height > session.caps.maxBufferSize)
        throw Error('Readback exceeds device buffer limit');
    return session.checked(async () => {
        const b = d.createBuffer({ size: stride * height, usage: BufferUse.MAP_READ | BufferUse.COPY_DST });
        let mapped = false;
        try {
            const e = d.createCommandEncoder();
            e.copyTextureToBuffer({ texture }, { buffer: b, bytesPerRow: stride, rowsPerImage: height }, { width, height, depthOrArrayLayers: 1 });
            d.queue.submit([e.finish()]);
            await b.mapAsync(1);
            mapped = true;
            const raw = new Uint8Array(b.getMappedRange()), out = new Uint8Array(width * height * 4);
            for (let y = 0; y < height; y++)
                out.set(raw.subarray(y * stride, y * stride + width * 4), y * width * 4);
            return out;
        }
        finally {
            if (mapped)
                b.unmap();
            b.destroy();
        }
    });
}
export function comparePixels(a, b) {
    if (a.length !== b.length || !a.length || a.length % 4)
        throw Error('Mismatched RGBA images');
    let changed = 0, max = 0, sum = 0;
    for (let i = 0; i < a.length; i += 4) {
        let pixel = 0;
        for (let c = 0; c < 4; c++) {
            const d = Math.abs(a[i + c] - b[i + c]);
            pixel = Math.max(pixel, d);
            sum += d;
        }
        changed += Number(pixel > 0);
        max = Math.max(max, pixel);
    }
    return { pixels: a.length / 4, changedPixels: changed, maxChannelDelta: max, meanAbsChannelDelta: sum / a.length };
}
/** Uses a real GPU texture rather than a browser swapchain. Explicitly not canvas certification. */
export class DiagnosticSurface {
    constructor(session, dimensions) {
        this.session = session;
        this.dimensions = dimensions;
        this.texture = null;
        this.extent = '';
        this.phase = 'new';
    }
    configure() { this.session.assert(); if (this.phase !== 'new')
        throw Error('Diagnostic output already configured'); this.phase = 'configured'; }
    getCurrentTexture() { if (this.phase !== 'configured')
        throw Error('Diagnostic output unavailable'); this.session.assert(); const { width, height } = this.dimensions(), key = `${width}x${height}`; if (![width, height].every(n => Number.isSafeInteger(n) && n > 0) || width * height > 4194304 || Math.max(width, height) > this.session.caps.maxTextureSize)
        throw Error('Diagnostic extent'); if (key !== this.extent || !this.texture) {
        const next = this.session.device.createTexture({ size: { width, height }, format: 'rgba8unorm', usage: TextureUse.RENDER | TextureUse.COPY_SRC });
        this.texture?.destroy();
        this.texture = next;
        this.extent = key;
    } return this.texture; }
    unconfigure() { this.texture?.destroy(); this.texture = null; this.phase = 'closed'; }
}
//#endregion
