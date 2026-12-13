//#region Transactional lease acquisition
/** Roll back partial leases on failure; idle cache evictions are not rolled back.
 * Keep previous workspace leases until next bundle succeeds, then release old bundle.
 */
export function acquireBundle(registry, specs) {
    const leases = [];
    try {
        specs.forEach(spec => leases.push(registry.acquire(spec)));
        return Object.freeze(leases);
    }
    catch (error) {
        leases.reverse().forEach(l => l.release());
        throw error;
    }
}
//#endregion
