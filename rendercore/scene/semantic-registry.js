import { DynamicBatch } from './dynamic-batch.js';
//#region Read-only semantic identity and explicit host admission
export class SemanticScene {
    constructor(manifest, verifiedSha256) {
        this.manifest = manifest;
        this.anchors = new Map();
        this.groups = new Map();
        this.members = new Map();
        if (manifest.version !== 1 || !/^[a-f0-9]{64}$/.test(verifiedSha256) || manifest.sha256 !== verifiedSha256)
            throw new Error('Manifest identity mismatch');
        const nodes = new Map();
        manifest.anchors.forEach(a => { if (this.anchors.has(a.id) || nodes.has(a.node))
            throw new Error('Duplicate anchor'); this.anchors.set(a.id, a); nodes.set(a.node, a); });
        let draws = 0, triangles = 0;
        manifest.groups.forEach(g => { if (this.groups.has(g.id) || !g.members.length)
            throw new Error('Invalid group'); this.groups.set(g.id, g); g.members.forEach(m => { if (this.members.has(m.id) || nodes.get(m.node)?.scope !== g.scope)
            throw new Error('Invalid semantic mapping'); this.members.set(m.id, g.id); draws++; triangles += g.trianglesPerInstance; }); });
        if (draws !== manifest.draws || triangles !== manifest.triangles || this.groups.size !== manifest.candidateDraws)
            throw new Error('Manifest count mismatch');
    }
    anchor(id) { const a = this.anchors.get(id); if (!a)
        throw new Error('Unknown anchor'); return a; }
    groupFor(member) { return this.members.get(member); }
    /** Caller must explicitly approve candidate after reviewing material mutability, visibility and host render state. */
    admit(groupId, approval) { const g = this.groups.get(groupId); if (!g)
        throw new Error('Unknown group'); return g.policy === 'candidate' && approval(g) === 'approved' ? new DynamicBatch(g) : undefined; }
}
//#endregion
