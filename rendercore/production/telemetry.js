/** CPU callback duration only: not GPU execution time, frame interval or FPS. */
export class SubmissionTelemetry {
    constructor(capacity = 240) {
        this.capacity = capacity;
        this.head = 0;
        this.length = 0;
        if (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 65536)
            throw new RangeError('Telemetry capacity');
        this.sequences = new Float64Array(capacity);
        this.durations = new Float64Array(capacity);
    }
    record(sequence, cpuMs) {
        if (!Number.isFinite(cpuMs) || cpuMs < 0)
            return;
        this.sequences[this.head] = sequence;
        this.durations[this.head] = cpuMs;
        this.head = (this.head + 1) % this.capacity;
        this.length = Math.min(this.capacity, this.length + 1);
    }
    get size() { return this.length; }
    snapshot() {
        return Array.from({ length: this.length }, (_, i) => {
            const index = (this.head - this.length + i + this.capacity) % this.capacity;
            return { sequence: this.sequences[index], cpuMs: this.durations[index] };
        });
    }
    clear() { this.head = 0; this.length = 0; }
}
//#endregion
