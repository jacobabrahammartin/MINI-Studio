import type { FrameMeasurement } from './performance-window.js';
import type { GpuTiming } from './gpu-timer-pool.js';
/** Host records completed frames in sequence order, then joins asynchronous GPU results by exact sequence. */
export declare class MeasurementJoin {
    readonly capacity: number;
    readonly maxLagFrames: number;
    private readonly pending;
    private last;
    constructor(capacity?: number, maxLagFrames?: number);
    record(sample: Omit<FrameMeasurement, 'gpuMs'>, timing: 'expected' | 'unavailable'): void;
    accept(timing: GpuTiming): 'accepted' | 'stale';
    read(): FrameMeasurement | null;
    /** Discard all pending timing on context loss, orientation changes or host pipeline replacement. */
    clear(): void;
    get size(): number;
}
