export function nativeTargetFactory(gl) {
    const hdr = gl.getExtension('EXT_color_buffer_float');
    return { create(spec) {
            if (spec.samples !== 1 || spec.format === 'rgba16f' && !hdr || gl.isContextLost())
                throw Error('Target configuration unsupported');
            const max = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
            if (!Number.isInteger(spec.width) || !Number.isInteger(spec.height) || Math.min(spec.width, spec.height) < 1 || Math.max(spec.width, spec.height) > max)
                throw Error('Target extent unsupported');
            const prevTex = gl.getParameter(gl.TEXTURE_BINDING_2D), prevDraw = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), prevRead = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), prevDepth = gl.getParameter(gl.RENDERBUFFER_BINDING);
            const texture = gl.createTexture(), framebuffer = gl.createFramebuffer(), depth = spec.depth === 'none' ? null : gl.createRenderbuffer();
            try {
                if (!texture || !framebuffer || (spec.depth !== 'none' && !depth))
                    throw Error('Target allocation failed');
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texStorage2D(gl.TEXTURE_2D, 1, spec.format === 'rgba16f' ? gl.RGBA16F : gl.RGBA8, spec.width, spec.height);
                [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR));
                [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
                gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
                gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
                if (depth) {
                    gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
                    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, spec.width, spec.height);
                    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, depth);
                }
                if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
                    throw Error('Incomplete render target');
                return Object.freeze({ texture, framebuffer, depth, spec: Object.freeze({ ...spec }) });
            }
            catch (e) {
                gl.deleteRenderbuffer(depth);
                gl.deleteFramebuffer(framebuffer);
                gl.deleteTexture(texture);
                throw e;
            }
            finally {
                gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, prevDraw);
                gl.bindFramebuffer(gl.READ_FRAMEBUFFER, prevRead);
                gl.bindRenderbuffer(gl.RENDERBUFFER, prevDepth);
                gl.bindTexture(gl.TEXTURE_2D, prevTex);
            }
        }, destroy(target) { gl.deleteRenderbuffer(target.depth); gl.deleteFramebuffer(target.framebuffer); gl.deleteTexture(target.texture); } };
}
//#endregion
