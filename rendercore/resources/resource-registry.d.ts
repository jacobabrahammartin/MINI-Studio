import { type Lease, type RegistryLimits, type ResourcePhase, type ResourceSpec, type ResourceStats } from './resource-contracts.js';
/** One registry per graphics context. Factories/disposers are synchronous and non-reentrant. */
export declare class ResourceRegistry {
    private readonly entries;
    private phaseValue;
    private epoch;
    private order;
    private poolSerial;
    private residentBytes;
    private active;
    private created;
    private destroyed;
    private hits;
    private evicted;
    private highWater;
    readonly limits: RegistryLimits;
    constructor(limits: RegistryLimits);
    get phase(): ResourcePhase;
    get stats(): ResourceStats;
    private ready;
    poolNamespace(label: string): string;
    private next;
    private idle;
    private remove;
    private reserve;
    acquire<T>(spec: ResourceSpec<T>): Lease<T>;
    private allocate;
    /** Evict oldest idle entries only; host calls this in a scheduled maintenance task. */
    trim(targetBytes: number, maxRemovals: number): number;
    /** Context loss invalidates all handles. No calls to a dead GPU context. */
    contextLost(): void;
    restore(): void;
    /** Normal shutdown refuses to destroy live resources. Faulted cleanup can be retried explicitly. */
    dispose(): void;
}
