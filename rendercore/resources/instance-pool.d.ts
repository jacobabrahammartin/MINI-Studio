import { DirtyRegionQueue } from '../scheduling/dirty-region-queue.js';
export interface InstanceHandle {
    readonly slot: number;
    readonly generation: number;
}
/** Persistent CPU transform storage; backend decides how to upload and cull inactive slots. */
export declare class InstancePool {
    readonly id: string;
    readonly capacity: number;
    readonly matrices: Float32Array;
    readonly occupancy: Uint8Array;
    private readonly generations;
    private readonly free;
    private revision;
    readonly dirty: DirtyRegionQueue;
    constructor(id: string, capacity: number);
    get size(): number;
    acquire(matrix: ArrayLike<number>): InstanceHandle;
    private validate;
    private check;
    private mark;
    write(h: InstanceHandle, m: ArrayLike<number>): void;
    release(h: InstanceHandle): void;
}
