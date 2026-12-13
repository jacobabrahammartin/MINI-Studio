export function classify(w, targetMs) {
    if (w.intervalP90 <= targetMs * 1.05 && w.cpuP90 !== null && w.gpuP90 !== null && Math.max(w.cpuP90, w.gpuP90) < targetMs * .78)
        return 'headroom';
    if (w.intervalP90 <= targetMs * 1.15)
        return 'stable';
    const cpu = w.cpuP90 ?? -1, gpu = w.gpuP90 ?? -1;
    if (cpu >= targetMs * .85 && gpu >= targetMs * .85)
        return 'mixed';
    if (cpu >= targetMs * .85)
        return 'cpu-likely';
    if (gpu >= targetMs * .85)
        return 'gpu-likely';
    return 'unknown';
}
export const FULL_QUALITY = Object.freeze({ worldScale: 1, reflectionInterval: 1, shadowScale: 1, maintenanceScale: 1, interfaceScale: 1, materialPolicy: 'preserve' });
const steps = { reflectionInterval: [1, 2, 4], shadowScale: [1, .75, .5], worldScale: [1, .85, .75, .65], maintenanceScale: [1, .5, .25, 0] };
const gpuOrder = ['reflectionInterval', 'shadowScale', 'worldScale'];
//#endregion
//#region Proposal/acknowledgment and bounded decision history
export class AdaptiveGovernor {
    constructor(options) {
        this.current = FULL_QUALITY;
        this.proposal = null;
        this.serial = 0;
        this.last = -1;
        this.slow = 0;
        this.fast = 0;
        this.cool = 0;
        this.reason = 'stable';
        this.stack = [];
        this.cursor = 0;
        this.count = 0;
        if (!Number.isFinite(options.targetMs) || options.targetMs <= 0 || !['fixed', 'adaptive'].includes(options.mode) || options.supported.some(a => !Object.prototype.hasOwnProperty.call(steps, a)))
            throw new RangeError('Quality options');
        const sizes = [options.historyCapacity ?? 128, options.slowWindows ?? 2, options.fastWindows ?? 4, options.cooldownWindows ?? 3];
        if (sizes.some(v => !Number.isSafeInteger(v) || v < 1 || v > 4096))
            throw new RangeError('Governor limits');
        this.options = Object.freeze({ ...options });
        this.supported = new Set(options.supported);
        this.log = new Array(sizes[0]);
    }
    get settings() { return this.current; }
    get pending() { return this.proposal; }
    resetEvidence() { this.slow = 0; this.fast = 0; this.reason = 'stable'; }
    evaluate(w) {
        if (!Number.isSafeInteger(w.endSequence) || w.endSequence <= this.last || w.endSequence < 0 || !Number.isSafeInteger(w.samples) || w.samples < 1 || !Number.isFinite(w.intervalP90) || w.intervalP90 <= 0 || [w.cpuP90, w.gpuP90].some(v => v !== null && (!Number.isFinite(v) || v < 0)) || [w.cpuCoverage, w.gpuCoverage].some(v => !Number.isFinite(v) || v < 0 || v > 1))
            throw new RangeError('Window summary');
        this.last = w.endSequence;
        if (this.options.mode === 'fixed' || this.proposal)
            return null;
        this.cool = Math.max(0, this.cool - 1);
        const reason = classify(w, this.options.targetMs);
        this.slow = ['cpu-likely', 'gpu-likely', 'mixed'].includes(reason) ? (reason === this.reason ? this.slow + 1 : 1) : 0;
        this.fast = reason === 'headroom' ? this.fast + 1 : 0;
        this.reason = reason;
        if (this.cool > 0)
            return null;
        const restore = this.fast >= (this.options.fastWindows ?? 4);
        const order = restore ? this.stack.slice(-1) : this.slow >= (this.options.slowWindows ?? 2) ? (reason === 'cpu-likely' ? ['maintenanceScale'] : reason === 'mixed' ? ['maintenanceScale', ...gpuOrder] : gpuOrder) : [];
        const axis = order.find(a => this.supported.has(a) && (restore ? steps[a].indexOf(this.current[a]) > 0 : steps[a].indexOf(this.current[a]) < steps[a].length - 1));
        if (!axis)
            return null;
        const from = this.current[axis], to = steps[axis][steps[axis].indexOf(from) + (restore ? -1 : 1)];
        if (this.serial >= Number.MAX_SAFE_INTEGER)
            throw new RangeError('Decision counter');
        this.proposal = Object.freeze({ id: ++this.serial, sequence: w.endSequence, reason, axis, from, to, direction: restore ? 'restore' : 'reduce', settings: Object.freeze({ ...this.current, [axis]: to }) });
        return this.proposal;
    }
    /** Host must apply atomically at its frame boundary before acknowledging. Rejection leaves settings unchanged. */
    acknowledge(id, outcome) {
        const d = this.proposal;
        if (!d || d.id !== id || !['applied', 'rejected'].includes(outcome))
            throw new Error('Stale/invalid quality acknowledgment');
        if (outcome === 'applied') {
            this.current = d.settings;
            d.direction === 'restore' ? this.stack.pop() : this.stack.push(d.axis);
        }
        this.log[this.cursor] = Object.freeze({ decision: d, outcome });
        this.cursor = (this.cursor + 1) % this.log.length;
        this.count = Math.min(this.count + 1, this.log.length);
        this.proposal = null;
        this.cool = this.options.cooldownWindows ?? 3;
        this.resetEvidence();
    }
    history() { return Array.from({ length: this.count }, (_, i) => this.log[(this.cursor - this.count + i + this.log.length) % this.log.length]); }
}
//#endregion
