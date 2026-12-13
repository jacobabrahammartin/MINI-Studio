import { program, PRESENT_FRAGMENT } from '../world/native-world.js';
import { COMPOSITE_VERTEX } from '../composition/premium-graph.js';
export function layout(width, height) {
    if (![width, height].every(n => Number.isSafeInteger(n) && n >= 4))
        throw Error('Viewport too small');
    const side = Math.min(Math.floor(width * .36), Math.floor(height * .5)), bottom = Math.min(Math.floor(height * .32), Math.floor(width * .5));
    return width >= height ? { world: [0, 0, width - side, height], map: [width - side, height - side, side, side], preview: [width - side, 0, side, height - side] } : { world: [0, bottom, width, height - bottom], map: [0, 0, bottom, bottom], preview: [bottom, 0, width - bottom, bottom] };
}
export class InstrumentPresenter {
    constructor(gl) {
        this.gl = gl;
        this.pipeline = program(gl, COMPOSITE_VERTEX, PRESENT_FRAGMENT);
        const v = gl.createVertexArray();
        if (!v) {
            gl.deleteProgram(this.pipeline);
            throw Error('Presenter VAO');
        }
        this.vao = v;
        this.source = gl.getUniformLocation(this.pipeline, 'uSource');
    }
    present(targets, width, height) { const g = this.gl; g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, width, height); [g.DEPTH_TEST, g.CULL_FACE, g.BLEND, g.SCISSOR_TEST, g.STENCIL_TEST, g.RASTERIZER_DISCARD].forEach(v => g.disable(v)); g.colorMask(true, true, true, true); g.clearColor(.015, .025, .04, 1); g.clear(g.COLOR_BUFFER_BIT); g.useProgram(this.pipeline); g.bindVertexArray(this.vao); g.uniform1i(this.source, 0); g.activeTexture(g.TEXTURE0); g.bindSampler(0, null); targets.forEach(({ target, rect }) => { g.viewport(...rect); g.bindTexture(g.TEXTURE_2D, target.texture); g.drawArrays(g.TRIANGLES, 0, 3); }); g.bindVertexArray(null); const err = g.getError(); if (err !== g.NO_ERROR)
        throw Error(`Present GL ${err}`); }
    dispose() { this.gl.deleteVertexArray(this.vao); this.gl.deleteProgram(this.pipeline); }
}
//#endregion
