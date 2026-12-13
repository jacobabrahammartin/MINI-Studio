export class DistrictPayload {
    constructor(manifest, raw) {
        this.manifest = manifest;
        this.raw = raw;
        if (manifest.version !== 1 || manifest.bytes !== raw.byteLength || !manifest.extent.every(Number.isFinite) || manifest.extent[0] >= manifest.extent[1])
            throw Error('District manifest');
        let end = 0;
        Object.values(manifest.blocks).sort((a, b) => a.offset - b.offset).forEach(b => { if (!Number.isSafeInteger(b.offset) || !Number.isSafeInteger(b.bytes) || b.offset !== end || b.bytes <= 0 || b.bytes % 4 !== 0 || b.offset % 4 !== 0 || b.offset + b.bytes > raw.byteLength)
            throw Error('District block'); end += b.bytes; });
        if (end !== raw.byteLength)
            throw Error('District payload coverage');
        manifest.chunks.forEach(c => { const trees = this.view(c.trees); if (trees.length % 4 !== 0)
            throw Error('Tree instances'); c.levels.forEach(l => { const m = this.view(l.file); if (m.length !== l.triangles * 18 || m.byteLength + trees.byteLength !== l.bytes)
            throw Error('LOD payload mismatch'); }); });
        if (this.view(manifest.treeMesh).length % 18 !== 0)
            throw Error('Tree mesh');
    }
    view(key) { const b = Object.prototype.hasOwnProperty.call(this.manifest.blocks, key) ? this.manifest.blocks[key] : undefined; if (!b)
        throw Error(`Missing block ${key}`); return new Float32Array(this.raw, b.offset, b.bytes / 4); }
}
//#endregion
