export interface GpuTiming {
    readonly sequence: number;
    readonly milliseconds: number;
}
/** Exclusive timer-query owner for this context; never start a nested/foreign query. No wait or gl.finish. */
export declare class GpuTimerPool {
    private readonly gl;
    private readonly maxMilliseconds;
    private readonly ext;
    private readonly slots;
    private active;
    private phase;
    private last;
    constructor(gl: WebGL2RenderingContext, capacity?: number, maxMilliseconds?: number);
    get status(): 'available' | 'unavailable' | 'lost' | 'disposed';
    private usable;
    begin(sequence: number): 'started' | 'busy' | 'unavailable';
    end(): void;
    /** Poll only availability, then retrieve ready values. Disjoint intervals are discarded wholesale. */
    poll(): readonly GpuTiming[];
    contextLost(): void;
    /** Restore by constructing a fresh pool after the host has restored its context. */
    dispose(): void;
}
