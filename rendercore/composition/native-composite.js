import { COMPOSITE_VERTEX, COMPOSITE_FRAGMENT } from './premium-graph.js';
//#region Exclusive-context native fullscreen pass
export class NativeComposite {
    constructor(gl) {
        this.gl = gl;
        this.phase = 'live';
        const p = gl.createProgram();
        const vao = gl.createVertexArray();
        const shaders = [];
        try {
            if (!p || !vao)
                throw Error('Composite allocation');
            [COMPOSITE_VERTEX, COMPOSITE_FRAGMENT].forEach((code, i) => { const s = gl.createShader(i === 0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER); if (!s)
                throw Error('Shader allocation'); shaders.push(s); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
                throw Error(gl.getShaderInfoLog(s) ?? 'Composite compile'); gl.attachShader(p, s); });
            gl.linkProgram(p);
            if (!gl.getProgramParameter(p, gl.LINK_STATUS))
                throw Error(gl.getProgramInfoLog(p) ?? 'Composite link');
            this.program = p;
            this.vao = vao;
            this.world = gl.getUniformLocation(p, 'uWorld');
            this.ui = gl.getUniformLocation(p, 'uInterface');
        }
        catch (e) {
            gl.deleteProgram(p);
            gl.deleteVertexArray(vao);
            throw e;
        }
        finally {
            shaders.forEach(s => gl.deleteShader(s));
        }
    }
    /** Presents to default framebuffer. Both targets must be linear and UI premultiplied. */
    present(world, ui, width, height) {
        const g = this.gl;
        if (this.phase !== 'live' || g.isContextLost() || world === ui || world.spec.format !== 'rgba16f' || ui.spec.format !== 'rgba16f' || !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1)
            throw Error('Composite contract');
        g.bindFramebuffer(g.FRAMEBUFFER, null);
        g.viewport(0, 0, width, height);
        [g.DEPTH_TEST, g.CULL_FACE, g.BLEND, g.SCISSOR_TEST, g.STENCIL_TEST, g.RASTERIZER_DISCARD].forEach(v => g.disable(v));
        g.colorMask(true, true, true, true);
        g.depthMask(true);
        g.useProgram(this.program);
        g.bindVertexArray(this.vao);
        [world.texture, ui.texture].forEach((t, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.bindSampler(i, null); });
        g.uniform1i(this.world, 0);
        g.uniform1i(this.ui, 1);
        g.drawArrays(g.TRIANGLES, 0, 3);
        g.bindVertexArray(null);
        const error = g.getError();
        if (error !== g.NO_ERROR)
            throw Error(`Composition GL error ${error}`);
    }
    dispose() { if (this.phase === 'disposed')
        return; this.phase = 'disposed'; this.gl.deleteVertexArray(this.vao); this.gl.deleteProgram(this.program); }
}
//#endregion
