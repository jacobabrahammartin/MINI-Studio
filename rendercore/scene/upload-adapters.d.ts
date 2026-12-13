import type { MatrixUpload, BatchDescriptor } from './contracts.js';
import type { ResourceRegistry } from '../resources/resource-registry.js';
import type { DynamicBatch } from './dynamic-batch.js';
import type { TaskDescriptor } from '../scheduling/contracts.js';
export interface ThreeInstanceTarget {
    count: number;
    instanceMatrix: {
        array: Float32Array;
        needsUpdate: boolean;
        addUpdateRange?: (start: number, count: number) => void;
    };
    computeBoundingSphere?: () => void;
    computeBoundingBox?: () => void;
    frustumCulled: boolean;
}
/** Host must own this InstancedMesh exclusively, and disable built-in culling or recompute bounds after writes. */
export declare function threeUpload(target: ThreeInstanceTarget, descriptor: BatchDescriptor): MatrixUpload;
export interface NativeInstanceUpload extends MatrixUpload {
    readonly buffer: WebGLBuffer;
    release(): void;
    readonly count: number;
}
/** Borrow a graphics context at a host-approved GL boundary; never bind or alter a VAO. */
export declare function nativeUpload(gl: WebGL2RenderingContext, registry: ResourceRegistry, capacity: number): NativeInstanceUpload;
export declare function batchSyncTask(id: string, batch: DynamicBatch, upload: MatrixUpload, after?: readonly string[]): TaskDescriptor;
