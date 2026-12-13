const sampleTrack = (t, timeMs) => {
    const progress = t.durationMs === 0 ? 1 : Math.min(1, Math.max(0, (timeMs - t.startMs) / t.durationMs));
    // Smoothstep; endpoints exactly preserved, no incremental drift.
    const eased = progress * progress * (3 - 2 * progress);
    return { id: t.id, value: progress === 1 ? t.to : t.from + (t.to - t.from) * eased, progress, state: progress === 1 ? 'complete' : 'active' };
};
export class AnimationTimeline {
    constructor(capacity = 64) {
        this.capacity = capacity;
        this.tracks = new Map();
        this.lastTime = -1;
        this.token = 0;
        this.phase = 'idle';
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw new RangeError('Track capacity');
    }
    get size() { return this.tracks.size; }
    start(request) {
        if (!request.id || ![request.from, request.to, request.durationMs, request.startMs].every(Number.isFinite) || request.durationMs < 0 || request.startMs < 0 || request.startMs < this.lastTime)
            throw new RangeError('Invalid track');
        if (!this.tracks.has(request.id) && this.tracks.size >= this.capacity)
            throw new Error('Track capacity exceeded');
        if (this.token === Number.MAX_SAFE_INTEGER)
            throw new RangeError('Track token exhausted');
        this.tracks.set(request.id, Object.freeze({ ...request, token: ++this.token }));
    }
    /** Retarget an active track from its exact sampled position. Position-continuous, not velocity-continuous. */
    retarget(id, to, timeMs, durationMs) {
        const t = this.tracks.get(id);
        if (!t)
            throw new Error(`Unknown track ${id}`);
        if (timeMs < t.startMs)
            throw new RangeError('Cannot retarget before track start');
        this.start({ id, from: sampleTrack(t, timeMs).value, to, startMs: timeMs, durationMs });
    }
    cancel(id) { this.tracks.delete(id); }
    sample(timeMs, apply) {
        if (this.phase !== 'idle')
            throw new Error('Reentrant timeline sample');
        if (!Number.isFinite(timeMs) || timeMs < 0 || timeMs < this.lastTime)
            throw new RangeError('Non-monotonic animation time');
        this.lastTime = timeMs;
        this.phase = 'sampling';
        let count = 0;
        try {
            [...this.tracks.values()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0).forEach(t => {
                if (this.tracks.get(t.id) !== t || timeMs < t.startMs)
                    return;
                const sample = sampleTrack(t, timeMs);
                const result = apply(sample);
                if (result !== undefined)
                    throw new TypeError('Animation callback must return void synchronously');
                if (sample.state === 'complete' && this.tracks.get(t.id) === t)
                    this.tracks.delete(t.id);
                count++;
            });
            return count;
        }
        finally {
            this.phase = 'idle';
        }
    }
    clear() { this.tracks.clear(); }
}
//#endregion
