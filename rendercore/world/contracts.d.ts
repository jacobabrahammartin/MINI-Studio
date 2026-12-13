export type Position = readonly [number, number, number];
export type Bounds = readonly [number, number, number, number, number, number];
export interface TerrainLevel {
    readonly level: number;
    readonly error: number;
    readonly bytes: number;
    readonly file: string;
    readonly triangles: number;
}
export interface Chunk {
    readonly id: string;
    readonly revision: number;
    readonly bounds: Bounds;
    readonly levels: readonly TerrainLevel[];
}
export interface Road {
    readonly id: string;
    readonly width: number;
    readonly points: readonly Position[];
}
export interface Topology {
    readonly revision: number;
    readonly roads: readonly Road[];
}
export interface Marker {
    readonly id: string;
    readonly position: Position;
    readonly heading: number;
    readonly kind: 'vehicle' | 'traffic' | 'waypoint';
}
export interface WorldCatalog {
    readonly version: 1;
    readonly chunks: readonly Chunk[];
    readonly topology: Topology;
}
export interface ViewRequest {
    readonly position: Position;
    readonly heightPixels: number;
    readonly fovY: number;
    readonly radius: number;
    readonly pixelError: number;
    readonly maxChunks: number;
}
export interface ChunkChoice {
    readonly chunk: Chunk;
    readonly level: TerrainLevel;
    readonly distance: number;
}
export declare const finitePosition: (p: Position) => boolean;
export declare const nat: (n: number) => boolean;
export declare const validBounds: (b: Bounds) => boolean;
