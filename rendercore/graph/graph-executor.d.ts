import type { PresentationFrame, RenderBackendContract } from '../production/contracts.js';
import { ResourceRegistry } from '../resources/resource-registry.js';
import type { CompiledGraph, PassHandler, TargetFactory } from './contracts.js';
export declare class GraphExecutor<T> implements RenderBackendContract {
    readonly plan: CompiledGraph;
    private readonly external;
    private phase;
    private readonly leases;
    private readonly caches;
    private readonly handlers;
    private readonly resources;
    private readonly ran;
    private readonly producers;
    private last;
    private epoch;
    readonly metrics: {
        executed: number;
        skipped: number;
        frames: number;
    };
    constructor(plan: CompiledGraph, registry: ResourceRegistry, factory: TargetFactory<T>, handlers: ReadonlyMap<string, PassHandler<T>>, external: (id: string, frame: PresentationFrame) => T);
    invalidate(): void;
    submit(frame: PresentationFrame): void;
    recover(): void;
    dispose(): void;
}
