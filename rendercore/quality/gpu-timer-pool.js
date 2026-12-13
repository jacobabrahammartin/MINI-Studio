/** Exclusive timer-query owner for this context; never start a nested/foreign query. No wait or gl.finish. */
export class GpuTimerPool {
    constructor(gl, capacity = 4, maxMilliseconds = 1000) {
        this.gl = gl;
        this.maxMilliseconds = maxMilliseconds;
        this.slots = [];
        this.active = null;
        this.phase = 'ready';
        this.last = -1;
        if (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 64)
            throw new RangeError('Timer capacity');
        if (!Number.isFinite(maxMilliseconds) || maxMilliseconds <= 0)
            throw new RangeError('Timer sanity limit');
        if (gl.isContextLost())
            throw new Error('Context lost');
        this.ext = gl.getExtension('EXT_disjoint_timer_query_webgl2');
        try {
            if (this.ext)
                for (let i = 0; i < capacity; i++) {
                    const query = gl.createQuery();
                    if (!query)
                        throw new Error('Query allocation failed');
                    this.slots.push({ query, state: 'free', sequence: -1 });
                }
        }
        catch (error) {
            this.slots.forEach(s => gl.deleteQuery(s.query));
            throw error;
        }
    }
    get status() { return this.phase === 'ready' ? (this.ext ? 'available' : 'unavailable') : this.phase; }
    usable() { if (this.phase === 'ready' && this.gl.isContextLost())
        this.contextLost(); return this.status === 'available'; }
    begin(sequence) {
        if (!Number.isSafeInteger(sequence) || sequence < 0 || sequence <= this.last)
            throw new RangeError('Timer sequence');
        if (!this.usable())
            return 'unavailable';
        if (this.active)
            throw new Error('Nested GPU timer');
        const ext = this.ext;
        if (this.gl.getQuery(ext.TIME_ELAPSED_EXT, this.gl.CURRENT_QUERY))
            return 'busy';
        // Clear old disjoint results before starting new measurements.
        if (this.gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            this.slots.forEach(s => s.state = 'free');
            return 'busy';
        }
        const slot = this.slots.find(s => s.state === 'free');
        if (!slot)
            return 'busy';
        this.gl.beginQuery(ext.TIME_ELAPSED_EXT, slot.query);
        slot.state = 'active';
        slot.sequence = sequence;
        this.active = slot;
        this.last = sequence;
        return 'started';
    }
    end() {
        if (!this.usable())
            return;
        const slot = this.active;
        if (!slot)
            throw new Error('No active GPU timer');
        this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
        slot.state = 'pending';
        this.active = null;
    }
    /** Poll only availability, then retrieve ready values. Disjoint intervals are discarded wholesale. */
    poll() {
        if (!this.usable())
            return [];
        if (this.active)
            throw new Error('Poll between submissions');
        const ext = this.ext;
        if (this.gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            this.slots.forEach(s => s.state = 'free');
            return [];
        }
        const out = [];
        this.slots.forEach(s => {
            if (s.state !== 'pending' || !this.gl.getQueryParameter(s.query, this.gl.QUERY_RESULT_AVAILABLE))
                return;
            const ns = Number(this.gl.getQueryParameter(s.query, this.gl.QUERY_RESULT));
            s.state = 'free';
            if (Number.isFinite(ns) && ns >= 0 && ns / 1e6 <= this.maxMilliseconds)
                out.push({ sequence: s.sequence, milliseconds: ns / 1e6 });
        });
        if (this.gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            this.slots.forEach(s => s.state = 'free');
            return [];
        }
        return out.sort((a, b) => a.sequence - b.sequence);
    }
    contextLost() { if (this.phase === 'ready') {
        this.phase = 'lost';
        this.active = null;
        this.slots.length = 0;
    } }
    /** Restore by constructing a fresh pool after the host has restored its context. */
    dispose() { if (this.phase === 'disposed')
        return; this.usable(); if (this.phase === 'ready') {
        if (this.active)
            this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
        this.slots.forEach(s => this.gl.deleteQuery(s.query));
    } this.active = null; this.slots.length = 0; this.phase = 'disposed'; }
}
//#endregion
