import { type Lease, type ResourceSpec } from './resource-contracts.js';
import { ResourceRegistry } from './resource-registry.js';
/** Each pool receives a unique internal namespace per registry. Reset runs on each checkout, not while live. */
export declare class ExclusivePool<T> {
    private readonly registry;
    readonly capacity: number;
    private readonly factory;
    private readonly reset;
    private readonly free;
    private readonly active;
    private epoch;
    private readonly poolKey;
    private phase;
    constructor(registry: ResourceRegistry, namespace: string, capacity: number, factory: (slot: number) => Omit<ResourceSpec<T>, 'key'>, reset: (resource: T) => void);
    get inUse(): number;
    acquire(): Lease<T>;
    /** Call after registry.contextLost() and before restore. Old handles cannot release new slots. */
    contextLost(): void;
    restore(): void;
    dispose(): void;
}
