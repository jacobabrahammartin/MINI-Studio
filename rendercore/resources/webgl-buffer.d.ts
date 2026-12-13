import type { ResourceSpec } from './resource-contracts.js';
/** Upload only at a host-controlled GL boundary, not during draw submission.
 * COPY_WRITE_BUFFER avoids changing VAO element/attribute state. Caller owns GL error boundary.
 * The hash must describe the supplied immutable bytes, verified by the asset loader.
 */
export declare function immutableBuffer(gl: WebGL2RenderingContext, contentHash: string, data: ArrayBufferView, usage: 'vertex' | 'index'): ResourceSpec<WebGLBuffer>;
