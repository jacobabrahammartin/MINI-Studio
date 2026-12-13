export declare const align: (n: number, a: number) => number;
export interface Slice {
    readonly offset: number;
    readonly size: number;
    readonly generation: number;
    readonly id: number;
}
export declare class BufferArena {
    readonly capacity: number;
    readonly generation: number;
    readonly alignment: number;
    private cursor;
    private serial;
    private live;
    private free;
    constructor(capacity: number, generation: number, alignment?: number);
    allocate(size: number): Slice;
    validate(s: Slice): void;
    release(s: Slice): void;
    get active(): number;
}
/** Coalesce changed writes at publication. Caller must retire only after its queue fence. */
export declare class RetirementQueue {
    readonly capacity: number;
    private entries;
    private completed;
    constructor(capacity?: number);
    defer(sequence: number, release: () => void): void;
    complete(sequence: number): void;
    get pending(): number;
}
