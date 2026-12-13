import type { MarkerPool } from './navigation.js';
export declare class MarkerGeometry {
    readonly capacity: number;
    readonly data: Float32Array;
    private last;
    private used;
    constructor(capacity: number);
    update(pool: MarkerPool): Float32Array;
}
