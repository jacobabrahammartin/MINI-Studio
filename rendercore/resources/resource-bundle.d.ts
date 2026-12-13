import type { Lease, ResourceSpec } from './resource-contracts.js';
import type { ResourceRegistry } from './resource-registry.js';
/** Roll back partial leases on failure; idle cache evictions are not rolled back.
 * Keep previous workspace leases until next bundle succeeds, then release old bundle.
 */
export declare function acquireBundle<T>(registry: ResourceRegistry, specs: readonly ResourceSpec<T>[]): readonly Lease<T>[];
