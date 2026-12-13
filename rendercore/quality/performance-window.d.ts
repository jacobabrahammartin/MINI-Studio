export type FrameActivity = 'active' | 'loading' | 'idle' | 'hidden' | 'resizing';
/** CPU must include the relevant host CPU workload; GPU must correspond to this exact sequence. */
export interface FrameMeasurement {
    readonly sequence: number;
    readonly activity: FrameActivity;
    readonly intervalMs: number;
    readonly cpuMs: number | null;
    readonly gpuMs: number | null;
}
export interface WindowSummary {
    readonly endSequence: number;
    readonly samples: number;
    readonly intervalP90: number;
    readonly cpuP90: number | null;
    readonly gpuP90: number | null;
    readonly cpuCoverage: number;
    readonly gpuCoverage: number;
}
export declare class PerformanceWindow {
    readonly capacity: number;
    readonly minimumCoverage: number;
    private readonly interval;
    private readonly cpu;
    private readonly gpu;
    private readonly scratch;
    private n;
    private nc;
    private ng;
    private last;
    constructor(capacity?: number, minimumCoverage?: number);
    reset(): void;
    private percentile;
    push(s: FrameMeasurement): WindowSummary | null;
}
