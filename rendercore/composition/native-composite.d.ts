import type { NativeTarget } from './webgl-target.js';
export declare class NativeComposite {
    private readonly gl;
    private readonly program;
    private readonly vao;
    private readonly world;
    private readonly ui;
    private phase;
    constructor(gl: WebGL2RenderingContext);
    /** Presents to default framebuffer. Both targets must be linear and UI premultiplied. */
    present(world: NativeTarget, ui: NativeTarget, width: number, height: number): void;
    dispose(): void;
}
