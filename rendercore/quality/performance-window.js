export class PerformanceWindow {
    constructor(capacity = 60, minimumCoverage = .8) {
        this.capacity = capacity;
        this.minimumCoverage = minimumCoverage;
        this.n = 0;
        this.nc = 0;
        this.ng = 0;
        this.last = -1;
        if (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 2048 || !Number.isFinite(minimumCoverage) || minimumCoverage <= 0 || minimumCoverage > 1)
            throw new RangeError('Measurement window');
        this.interval = new Float64Array(capacity);
        this.cpu = new Float64Array(capacity);
        this.gpu = new Float64Array(capacity);
        this.scratch = new Float64Array(capacity);
    }
    reset() { this.n = 0; this.nc = 0; this.ng = 0; }
    percentile(values, n) { this.scratch.set(values.subarray(0, n)); const range = this.scratch.subarray(0, n); range.sort(); return range[Math.ceil(n * .9) - 1]; }
    push(s) {
        if (!Number.isSafeInteger(s.sequence) || s.sequence <= this.last || s.sequence < 0)
            throw new RangeError('Measurement sequence');
        if (!['active', 'loading', 'idle', 'hidden', 'resizing'].includes(s.activity) || !Number.isFinite(s.intervalMs) || s.intervalMs <= 0 || [s.cpuMs, s.gpuMs].some(v => v !== null && (!Number.isFinite(v) || v < 0)))
            throw new RangeError('Measurement');
        this.last = s.sequence;
        if (s.activity !== 'active') {
            this.reset();
            return null;
        }
        this.interval[this.n++] = s.intervalMs;
        if (s.cpuMs !== null)
            this.cpu[this.nc++] = s.cpuMs;
        if (s.gpuMs !== null)
            this.gpu[this.ng++] = s.gpuMs;
        if (this.n < this.capacity)
            return null;
        const out = { endSequence: s.sequence, samples: this.n, intervalP90: this.percentile(this.interval, this.n), cpuP90: this.nc >= this.n * this.minimumCoverage ? this.percentile(this.cpu, this.nc) : null, gpuP90: this.ng >= this.n * this.minimumCoverage ? this.percentile(this.gpu, this.ng) : null, cpuCoverage: this.nc / this.n, gpuCoverage: this.ng / this.n };
        this.reset();
        return Object.freeze(out);
    }
}
//#endregion
