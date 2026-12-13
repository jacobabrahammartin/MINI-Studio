import type { Bounds } from './contracts.js';
export declare function validateMatrix(m: ArrayLike<number>, sign?: 1 | -1): void;
export declare function validateBounds(bounds: Bounds): void;
/** Affine AABB via interval arithmetic, including shear and negative scale. */
export declare function transformBounds(m: ArrayLike<number>, offset: number, b: Bounds, out: Float64Array, at: number): void;
/** Six or more plane equations n·p+d >= 0; conservative AABB test. */
export declare function intersectsPlanes(bounds: Float64Array, offset: number, planes: readonly number[]): boolean;
/** Broad phase only. Direction must be normalized by caller. */
export declare function rayDistance(bounds: Float64Array, offset: number, origin: readonly number[], direction: readonly number[]): number;
