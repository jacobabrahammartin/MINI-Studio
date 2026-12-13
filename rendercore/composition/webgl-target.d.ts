import type { TargetFactory, TargetSpec } from '../graph/contracts.js';
export interface NativeTarget {
    readonly texture: WebGLTexture;
    readonly framebuffer: WebGLFramebuffer;
    readonly depth: WebGLRenderbuffer | null;
    readonly spec: TargetSpec;
}
export declare function nativeTargetFactory(gl: WebGL2RenderingContext): TargetFactory<NativeTarget>;
