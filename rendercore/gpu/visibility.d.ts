import { DeviceSession } from './device.js';
export declare function visibleIndices(bounds: Float32Array, planes: Float32Array): Uint32Array;
export declare function indirectArguments(indexCount: number, instanceCount: number): Uint32Array;
/** Experimental: readback verifies visible IDs AND five indexed indirect words. No draw promotion. */
export declare function verifyComputeVisibility(session: DeviceSession, bounds: Float32Array, planes: Float32Array, indexCount: number): Promise<{
    matches: boolean;
    visible: Uint32Array;
    indirect: Uint32Array;
}>;
