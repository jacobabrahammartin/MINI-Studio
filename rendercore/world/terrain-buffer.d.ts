/** Host supplies already-resolved vertex data, including seam/normal changes. Never edits physics or topology. */
export declare class TerrainBuffer {
    readonly id: string;
    readonly data: Float32Array;
    private revision;
    private readonly dirty;
    constructor(id: string, initial: Float32Array);
    patch(start: number, values: Float32Array, revision: number): void;
    flush(upload: (offset: number, data: Float32Array) => void): number;
}
export declare function terrainSyncTask(id: string, buffer: TerrainBuffer, upload: (offset: number, data: Float32Array) => void, after?: readonly string[]): import('../scheduling/contracts.js').TaskDescriptor;
