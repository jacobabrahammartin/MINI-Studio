import { geometryKey } from './resource-keys.js';
//#region Native immutable buffer resource factory
/** Upload only at a host-controlled GL boundary, not during draw submission.
 * COPY_WRITE_BUFFER avoids changing VAO element/attribute state. Caller owns GL error boundary.
 * The hash must describe the supplied immutable bytes, verified by the asset loader.
 */
export function immutableBuffer(gl, contentHash, data, usage) {
    return { key: geometryKey(contentHash, 'raw-buffer', usage), kind: 'geometry', bytes: data.byteLength,
        create: () => {
            if (gl.isContextLost())
                throw new Error('Context lost');
            const previous = gl.getParameter(gl.COPY_WRITE_BUFFER_BINDING);
            const buffer = gl.createBuffer();
            if (!buffer)
                throw new Error('Buffer allocation failed');
            try {
                gl.bindBuffer(gl.COPY_WRITE_BUFFER, buffer);
                gl.bufferData(gl.COPY_WRITE_BUFFER, data, gl.STATIC_DRAW);
                const error = gl.getError();
                if (error !== gl.NO_ERROR)
                    throw new Error(`GL buffer upload failed: ${error}`);
                return buffer;
            }
            catch (error) {
                gl.deleteBuffer(buffer);
                throw error;
            }
            finally {
                gl.bindBuffer(gl.COPY_WRITE_BUFFER, previous);
            }
        }, destroy: buffer => gl.deleteBuffer(buffer) };
}
//#endregion
