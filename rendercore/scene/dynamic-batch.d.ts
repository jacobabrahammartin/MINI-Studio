import type { BatchDescriptor, Visibility, MatrixUpload, HitCandidate } from './contracts.js';
/** Opt-in only: host confirms common material, layer, shadow, render order, and per-instance interaction policy. */
export declare class DynamicBatch {
    readonly descriptor: BatchDescriptor;
    readonly capacity: number;
    readonly matrices: Float32Array;
    private readonly source;
    private readonly bounds;
    private readonly visible;
    private readonly rowOf;
    private readonly memberAt;
    private readonly slots;
    private readonly dirty;
    private countValue;
    private revision;
    private published;
    private phase;
    constructor(descriptor: BatchDescriptor, initial?: Visibility);
    get count(): number;
    get pending(): number;
    private idle;
    private slot;
    private mark;
    private repack;
    setVisibility(id: string, state: Visibility): void;
    /** Replace all visibility in one compaction, instead of per-object repacking. */
    setVisibleMembers(ids: ReadonlySet<string>): void;
    write(id: string, matrix: ArrayLike<number>): void;
    member(row: number): string;
    /** Host performs exact surface raycast on these candidates; do not dispatch commands from AABB alone. */
    hitCandidates(origin: readonly number[], direction: readonly number[]): HitCandidate[];
    /** Query only; host intersects with semantic visibility and applies explicit visibility policy. */
    frustumCandidates(planes: readonly number[]): string[];
    /** Initial/full sync when a new GPU buffer is attached or restored. */
    invalidateUpload(): void;
    synchronize(target: MatrixUpload): number;
}
