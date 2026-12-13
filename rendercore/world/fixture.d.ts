import type { WorldCatalog, Chunk } from './contracts.js';
export interface Block {
    readonly offset: number;
    readonly bytes: number;
    readonly sha256: string;
}
export interface District extends WorldCatalog {
    readonly chunks: readonly (Chunk & {
        readonly trees: string;
    })[];
    readonly blocks: Readonly<Record<string, Block>>;
    readonly treeMesh: string;
    readonly bytes: number;
    readonly sha256: string;
    readonly extent: readonly [number, number];
}
export declare class DistrictPayload {
    readonly manifest: District;
    private readonly raw;
    constructor(manifest: District, raw: ArrayBuffer);
    view(key: string): Float32Array;
}
