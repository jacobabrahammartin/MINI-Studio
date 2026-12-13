/** Host records completed frames in sequence order, then joins asynchronous GPU results by exact sequence. */
export class MeasurementJoin {
    constructor(capacity = 16, maxLagFrames = 6) {
        this.capacity = capacity;
        this.maxLagFrames = maxLagFrames;
        this.pending = [];
        this.last = -1;
        if (!Number.isSafeInteger(capacity) || capacity < 2 || capacity > 4096 || !Number.isSafeInteger(maxLagFrames) || maxLagFrames < 1 || maxLagFrames >= capacity)
            throw new RangeError('Join bounds');
    }
    record(sample, timing) {
        if (!Number.isSafeInteger(sample.sequence) || sample.sequence < 0 || sample.sequence <= this.last || !['expected', 'unavailable'].includes(timing))
            throw new RangeError('Measurement join sequence');
        if (this.pending.length >= this.capacity)
            throw new Error('Measurement queue full; drain completed samples before recording');
        this.pending.push({ sample: Object.freeze({ ...sample }), timing: timing === 'expected' ? { kind: 'waiting' } : { kind: 'unavailable' } });
        this.last = sample.sequence;
    }
    accept(timing) {
        if (!Number.isSafeInteger(timing.sequence) || timing.sequence < 0 || !Number.isFinite(timing.milliseconds) || timing.milliseconds < 0)
            throw new RangeError('GPU timing');
        const slot = this.pending.find(p => p.sample.sequence === timing.sequence);
        if (!slot || slot.timing.kind !== 'waiting')
            return 'stale';
        slot.timing = { kind: 'ready', ms: timing.milliseconds };
        return 'accepted';
    }
    read() {
        const p = this.pending[0];
        if (!p)
            return null;
        if (p.timing.kind === 'waiting' && this.last - p.sample.sequence < this.maxLagFrames)
            return null;
        this.pending.shift();
        return Object.freeze({ ...p.sample, gpuMs: p.timing.kind === 'ready' ? p.timing.ms : null });
    }
    /** Discard all pending timing on context loss, orientation changes or host pipeline replacement. */
    clear() { this.pending.length = 0; }
    get size() { return this.pending.length; }
}
//#endregion
