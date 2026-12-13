import type { ResourceRegistry } from '../resources/resource-registry.js';
import type { TaskDescriptor } from '../scheduling/contracts.js';
import { type ChunkChoice } from './contracts.js';
export interface ChunkFactory<T> {
    create(choice: ChunkChoice): T;
    destroy(value: T): void;
}
export declare class WorldStreaming<T> {
    private readonly registry;
    private readonly factory;
    readonly capacity: number;
    private readonly live;
    private readonly ns;
    private phase;
    constructor(registry: ResourceRegistry, factory: ChunkFactory<T>, capacity: number);
    get size(): number;
    levels(): ReadonlyMap<string, number>;
    visit(draw: (value: T, choice: ChunkChoice) => void): void;
    reconcile(desired: readonly ChunkChoice[], maxLoads: number, maxRetires: number): {
        loaded: number;
        retired: number;
        blocked: number;
        resident: number;
        pending: number;
    };
    /** Call before registry restoration; lost leases are invalidated by R05. */
    reset(): void;
    dispose(): void;
}
export declare function streamTask<T>(id: string, stream: WorldStreaming<T>, desired: () => readonly ChunkChoice[], loads: number, retires: number, after?: readonly string[]): TaskDescriptor;
