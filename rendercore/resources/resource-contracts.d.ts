export type ResourceKind = 'geometry' | 'texture' | 'material' | 'target' | 'instance' | 'image';
export type ResourcePhase = 'ready' | 'mutating' | 'lost' | 'faulted' | 'disposed';
export interface ResourceSpec<T> {
    readonly key: string;
    readonly kind: ResourceKind;
    /** Conservative estimated storage, not a GPU measurement. */
    readonly bytes: number;
    readonly create: () => T;
    readonly destroy: (value: T) => void;
}
export interface Lease<T> {
    readonly key: string;
    readonly value: T;
    release(): void;
}
export interface RegistryLimits {
    readonly maxBytes: number;
    readonly maxEntries: number;
    readonly maxLeases: number;
}
export interface ResourceStats {
    readonly phase: ResourcePhase;
    readonly bytes: number;
    readonly entries: number;
    readonly leases: number;
    readonly idle: number;
    readonly created: number;
    readonly destroyed: number;
    readonly hits: number;
    readonly evicted: number;
    readonly highWaterBytes: number;
}
export declare const integer: (n: number, min?: number) => number;
export declare const keyOf: (...parts: readonly (string | number)[]) => string;
