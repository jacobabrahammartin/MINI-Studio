export class GenerationRegistry {
    constructor(capacity = 64) {
        this.capacity = capacity;
        this.entries = new Map();
        this.counter = 0;
        this.phase = 'ready';
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw new RangeError('Generation capacity');
    }
    get size() { return this.entries.size; }
    begin(key) {
        if (this.phase === 'disposed' || !key)
            throw new Error('Generation unavailable');
        if (!this.entries.has(key) && this.entries.size >= this.capacity)
            throw new Error('Generation capacity exceeded');
        if (this.counter === Number.MAX_SAFE_INTEGER)
            throw new RangeError('Generation exhausted');
        const previous = this.entries.get(key);
        const ticket = Object.freeze({ key, generation: ++this.counter });
        this.entries.set(key, { ticket, completion: null });
        previous?.completion?.release();
        return ticket;
    }
    /** Transfers ownership of one completion. Stale or duplicate results are released, never published. */
    complete(ticket, publish, release) {
        const entry = this.entries.get(ticket.key);
        if (!entry || entry.ticket !== ticket || entry.completion !== null) {
            release();
            return 'stale';
        }
        entry.completion = { ticket, publish, release };
        return 'staged';
    }
    cancel(ticket) {
        const entry = this.entries.get(ticket.key);
        if (!entry || entry.ticket !== ticket)
            return;
        this.entries.delete(ticket.key);
        entry.completion?.release();
    }
    /** Successful publish transfers ownership to host; callback must be synchronous and exception-safe. */
    drain(maxItems) {
        if (this.phase !== 'ready')
            throw new Error(`Generation registry ${this.phase}`);
        if (!Number.isSafeInteger(maxItems) || maxItems < 0)
            throw new RangeError('Generation budget');
        this.phase = 'draining';
        let count = 0;
        try {
            [...this.entries.values()].filter(e => e.completion !== null).sort((a, b) => a.ticket.generation - b.ticket.generation).slice(0, maxItems).forEach(e => {
                const c = e.completion;
                if (!c || this.entries.get(e.ticket.key) !== e)
                    return;
                this.entries.delete(e.ticket.key);
                try {
                    const result = c.publish();
                    if (result !== undefined)
                        throw new TypeError('Publish must return void synchronously');
                }
                catch (error) {
                    c.release();
                    throw error;
                }
                count++;
            });
            return count;
        }
        finally {
            this.phase = 'ready';
        }
    }
    dispose() {
        if (this.phase === 'draining')
            throw new Error('Cannot dispose during drain');
        this.phase = 'disposed';
        const entries = [...this.entries.values()];
        this.entries.clear();
        // Release all staged resources even when a release hook fails.
        const errors = [];
        entries.forEach(e => { try {
            e.completion?.release();
        }
        catch (error) {
            errors.push(error);
        } });
        if (errors.length)
            throw new Error(`Generation release failures: ${errors.map(String).join('; ')}`);
    }
}
//#endregion
