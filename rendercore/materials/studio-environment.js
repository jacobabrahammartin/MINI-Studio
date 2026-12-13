export function validateStudio(m, raw) {
    if (m.version !== 1 || m.encoding !== 'rgba16f-le' || m.maxLod !== 7 || m.bytes !== raw.byteLength || m.entries.length !== 10)
        throw Error('Studio manifest mismatch');
    let end = 0;
    const keys = new Set();
    m.entries.forEach(e => {
        const expected = e.name === 'specular' ? [Math.max(1, 128 >> e.level), Math.max(1, 64 >> e.level)] : e.name === 'diffuse' ? [32, 16] : e.name === 'brdf' ? [64, 64] : [];
        const key = `${e.name}/${e.level}`;
        if (keys.has(key) || !Number.isInteger(e.level) || e.level < 0 || e.level > (e.name === 'specular' ? 7 : 0) || e.width !== expected[0] || e.height !== expected[1] || e.channels !== 4 || e.offset !== end || e.length !== e.width * e.height * 8)
            throw Error('Studio entry mismatch');
        keys.add(key);
        end += e.length;
    });
    if (end !== raw.byteLength)
        throw Error('Studio payload mismatch');
}
export async function verifyStudio(m, raw) { validateStudio(m, raw); const hash = await crypto.subtle.digest('SHA-256', raw); const hex = Array.from(new Uint8Array(hash), v => v.toString(16).padStart(2, '0')).join(''); if (hex !== m.sha256)
    throw Error('Studio payload checksum'); }
export function uploadStudio(gl, m, raw) {
    validateStudio(m, raw);
    if (gl.isContextLost())
        throw Error('Graphics context lost');
    const prev = gl.getParameter(gl.TEXTURE_BINDING_2D);
    const unpack = gl.getParameter(gl.PIXEL_UNPACK_BUFFER_BINDING);
    const textures = [];
    try {
        gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
        const upload = (name) => {
            const t = gl.createTexture();
            if (!t)
                throw Error('Studio texture allocation');
            textures.push(t);
            gl.bindTexture(gl.TEXTURE_2D, t);
            const entries = m.entries.filter(e => e.name === name);
            entries.forEach(e => { const words = new Uint16Array(e.length / 2); const view = new DataView(raw, e.offset, e.length); for (let i = 0; i < words.length; i++)
                words[i] = view.getUint16(i * 2, true); gl.texImage2D(gl.TEXTURE_2D, e.level, gl.RGBA16F, e.width, e.height, 0, gl.RGBA, gl.HALF_FLOAT, words); });
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, name === 'specular' ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, name === 'brdf' ? gl.CLAMP_TO_EDGE : gl.REPEAT);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            return t;
        };
        const specular = upload('specular'), diffuse = upload('diffuse'), brdf = upload('brdf');
        if (gl.getError() !== gl.NO_ERROR)
            throw Error('Studio texture upload failed');
        let status = 'live';
        return { specular, diffuse, brdf, dispose() { if (status === 'disposed')
                return; status = 'disposed'; textures.forEach(t => gl.deleteTexture(t)); } };
    }
    catch (e) {
        textures.forEach(t => gl.deleteTexture(t));
        throw e;
    }
    finally {
        gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, unpack);
        gl.bindTexture(gl.TEXTURE_2D, prev);
    }
}
//#endregion
