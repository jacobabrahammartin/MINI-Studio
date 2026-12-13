import type { TaskDescriptor } from '../scheduling/contracts.js';
import type { ResourceRegistry } from './resource-registry.js';
/** Register with existing R03 scheduler. No independent clock or render submission. */
export declare function residencyTask(registry: ResourceRegistry, options: {
    id: string;
    targetBytes: number;
    maxRemovals: number;
    cost: number;
    after?: readonly string[];
}): TaskDescriptor;
