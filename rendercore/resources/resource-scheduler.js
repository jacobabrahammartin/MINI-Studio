import { integer } from './resource-contracts.js';
//#region Host-owned maintenance
/** Register with existing R03 scheduler. No independent clock or render submission. */
export function residencyTask(registry, options) {
    integer(options.targetBytes);
    integer(options.maxRemovals);
    integer(options.cost, 1);
    return { id: options.id, after: options.after ?? [], work: 'maintenance', cost: options.cost, trigger: { kind: 'frame' }, run: () => { registry.trim(options.targetBytes, options.maxRemovals); } };
}
//#endregion
