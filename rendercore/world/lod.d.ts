import { type Chunk, type ChunkChoice, type ViewRequest, type Position, type Bounds } from './contracts.js';
export declare function validateChunk(c: Chunk): void;
export declare function distanceToBounds(p: Position, b: Bounds): number;
export declare function projectedError(error: number, distance: number, height: number, fov: number): number;
/** Ordered fine -> coarse. Hysteresis avoids repeated changes near a threshold. */
export declare function chooseLevel(c: Chunk, d: number, v: ViewRequest, previous?: number): ChunkChoice;
export declare class ChunkCatalog {
    readonly chunks: readonly Chunk[];
    constructor(chunks: readonly Chunk[], limit?: number);
    select(v: ViewRequest, previous?: ReadonlyMap<string, number>): readonly ChunkChoice[];
}
