//#region Fixed-capacity scheduling diagnostics (counts, not GPU timings)
export class SchedulerDiagnostics {
    constructor(capacity = 240) {
        this.capacity = capacity;
        this.cursor = 0;
        this.count = 0;
        if (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 65536)
            throw new RangeError('Diagnostics capacity');
        this.records = new Float64Array(capacity * 5);
    }
    get size() { return this.count; }
    get storageBytes() { return this.records.byteLength; }
    record(summary) {
        const offset = this.cursor * 5;
        this.records[offset] = summary.sequence;
        this.records[offset + 1] = summary.executed;
        this.records[offset + 2] = summary.deferred;
        this.records[offset + 3] = summary.creditsUsed;
        this.records[offset + 4] = summary.status === 'complete' ? 1 : 0;
        this.cursor = (this.cursor + 1) % this.capacity;
        this.count = Math.min(this.capacity, this.count + 1);
    }
    snapshot() {
        return Array.from({ length: this.count }, (_, i) => {
            const offset = ((this.cursor - this.count + i + this.capacity) % this.capacity) * 5;
            return Object.freeze({ sequence: this.records[offset], executed: this.records[offset + 1], deferred: this.records[offset + 2], creditsUsed: this.records[offset + 3], status: this.records[offset + 4] === 1 ? 'complete' : 'interrupted' });
        });
    }
    clear() { this.cursor = 0; this.count = 0; }
}
//#endregion
