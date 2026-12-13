import type { SceneManifest, AnchorDescriptor, BatchDescriptor } from './contracts.js';
import { DynamicBatch } from './dynamic-batch.js';
export declare class SemanticScene {
    readonly manifest: SceneManifest;
    private readonly anchors;
    private readonly groups;
    private readonly members;
    constructor(manifest: SceneManifest, verifiedSha256: string);
    anchor(id: string): AnchorDescriptor;
    groupFor(member: string): string | undefined;
    /** Caller must explicitly approve candidate after reviewing material mutability, visibility and host render state. */
    admit(groupId: string, approval: (descriptor: BatchDescriptor) => 'approved' | 'fallback'): DynamicBatch | undefined;
}
