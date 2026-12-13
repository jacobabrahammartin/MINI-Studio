export interface DirtyRange {
    readonly id: string;
    readonly start: number;
    readonly end: number;
    readonly revision: number;
}
/** One conservative union per resource, in caller-defined units. No upload occurs here. */
export declare class DirtyRegionQueue {
    readonly capacity: number;
    private readonly pending;
    private phase;
    constructor(capacity?: number);
    get size(): number;
    mark(id: string, start: number, end: number, revision: number): void;
    drain(maxItems: number, upload: (range: DirtyRange) => void): number;
    clear(): void;
}
