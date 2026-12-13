//#region Aligned bounded suballocation; geometry data is packed at publication, not per frame
export const align = (n, a) => { if (!Number.isSafeInteger(n) || n < 0 || !Number.isSafeInteger(a) || a <= 0)
    throw RangeError('Invalid alignment'); const v = Math.ceil(n / a) * a; if (!Number.isSafeInteger(v))
    throw RangeError('Alignment overflow'); return v; };
export class BufferArena {
    constructor(capacity, generation, alignment = 4) {
        this.capacity = capacity;
        this.generation = generation;
        this.alignment = alignment;
        this.cursor = 0;
        this.serial = 0;
        this.live = new Map();
        this.free = [];
        align(capacity, alignment);
        if (capacity < 1)
            throw RangeError('Empty arena');
    }
    allocate(size) {
        if (!Number.isSafeInteger(size) || size <= 0)
            throw RangeError('Invalid size');
        const n = align(size, this.alignment);
        const i = this.free.findIndex(x => x.size >= n);
        let offset;
        if (i >= 0) {
            const b = this.free[i];
            offset = b.offset;
            this.free.splice(i, 1, ...(b.size === n ? [] : [{ offset: offset + n, size: b.size - n }]));
        }
        else {
            offset = this.cursor;
            if (offset + n > this.capacity)
                throw Error('Arena exhausted');
            this.cursor += n;
        }
        const s = Object.freeze({ offset, size: n, generation: this.generation, id: ++this.serial });
        this.live.set(s.id, s);
        return s;
    }
    validate(s) { if (s.generation !== this.generation || this.live.get(s.id) !== s)
        throw Error('Stale arena slice'); }
    release(s) { this.validate(s); this.live.delete(s.id); this.free.push({ offset: s.offset, size: s.size }); this.free.sort((a, b) => a.offset - b.offset); const merged = []; this.free.forEach(x => { const last = merged[merged.length - 1]; if (last && last.offset + last.size === x.offset)
        last.size += x.size;
    else
        merged.push(x); }); const tail = merged[merged.length - 1]; if (tail && tail.offset + tail.size === this.cursor) {
        this.cursor = tail.offset;
        merged.pop();
    } this.free = merged; }
    get active() { return this.live.size; }
}
/** Coalesce changed writes at publication. Caller must retire only after its queue fence. */
export class RetirementQueue {
    constructor(capacity = 64) {
        this.capacity = capacity;
        this.entries = [];
        this.completed = -1;
        if (!Number.isSafeInteger(capacity) || capacity < 1)
            throw RangeError('Retirement capacity');
    }
    defer(sequence, release) { if (!Number.isSafeInteger(sequence) || sequence < 0 || sequence <= this.completed || this.entries.length >= this.capacity)
        throw Error('Invalid or full retirement queue'); this.entries.push({ sequence, release }); }
    complete(sequence) { if (!Number.isSafeInteger(sequence) || sequence < this.completed)
        throw Error('Nonmonotonic fence'); this.completed = sequence; while (this.entries.some(e => e.sequence <= sequence)) {
        const i = this.entries.findIndex(e => e.sequence <= sequence);
        this.entries[i].release();
        this.entries.splice(i, 1);
    } }
    get pending() { return this.entries.length; }
}
//#endregion
