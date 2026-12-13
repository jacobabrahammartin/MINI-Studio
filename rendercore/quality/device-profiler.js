import { probeWebGL2 } from '../production/three-host.js';
export function profileDevice(gl) {
    const base = probeWebGL2(gl);
    const extensions = new Set(gl.getSupportedExtensions() ?? []);
    const families = [['astc', 'WEBGL_compressed_texture_astc'], ['etc2', 'WEBGL_compressed_texture_etc'], ['s3tc', 'WEBGL_compressed_texture_s3tc'], ['bptc', 'EXT_texture_compression_bptc'], ['pvrtc', 'WEBGL_compressed_texture_pvrtc']];
    // ETC2 is core in WebGL2. Extension listing is advisory, not proof of a successful upload.
    const compression = Object.freeze(families.filter(([family, ext]) => family === 'etc2' || extensions.has(ext)).map(([family]) => family));
    return Object.freeze({ ...base, compression, floatColor: extensions.has('EXT_color_buffer_float') ? 'advertised' : 'unavailable', maxCombinedTextureUnits: Number(gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS)) });
}
//#endregion
