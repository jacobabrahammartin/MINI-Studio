export class ThreeHostBackend {
    constructor(options) {
        this.options = options;
        this.phase = 'attached';
    }
    submit(frame) {
        if (this.phase !== 'attached')
            throw new Error('Host adapter detached');
        return this.options.submitExistingFrame(frame);
    }
    capabilities() { return probeWebGL2(this.options.renderer.getContext()); }
    dispose() { this.phase = 'detached'; }
}
/** Read-only capability queries. Run at attach/restore, not per frame. */
export function probeWebGL2(gl) {
    if (gl.isContextLost())
        throw new Error('Cannot profile a lost context');
    const viewport = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
    return Object.freeze({ kind: 'webgl2', maxTextureSize: Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)),
        maxRenderbufferSize: Number(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)),
        maxViewportWidth: Number(viewport[0]), maxViewportHeight: Number(viewport[1]),
        maxSamples: Number(gl.getParameter(gl.MAX_SAMPLES)), maxVertexAttributes: Number(gl.getParameter(gl.MAX_VERTEX_ATTRIBS)),
        gpuTiming: gl.getExtension('EXT_disjoint_timer_query_webgl2') === null ? 'unavailable' : 'available' });
}
/** Loss observation only. Host retains responsibility for preventDefault and restoring all resources. */
export function observeContextLoss(canvas, coordinator) {
    const lost = () => coordinator.contextLost();
    canvas.addEventListener('webglcontextlost', lost);
    // Intentionally do NOT auto-resume on webglcontextrestored: the host must confirm readiness.
    return () => canvas.removeEventListener('webglcontextlost', lost);
}
//#endregion
