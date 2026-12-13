export interface TrackRequest {
    readonly id: string;
    readonly from: number;
    readonly to: number;
    readonly durationMs: number;
    readonly startMs: number;
}
export interface TrackSample {
    readonly id: string;
    readonly value: number;
    readonly progress: number;
    readonly state: 'active' | 'complete';
}
export declare class AnimationTimeline {
    readonly capacity: number;
    private readonly tracks;
    private lastTime;
    private token;
    private phase;
    constructor(capacity?: number);
    get size(): number;
    start(request: TrackRequest): void;
    /** Retarget an active track from its exact sampled position. Position-continuous, not velocity-continuous. */
    retarget(id: string, to: number, timeMs: number, durationMs: number): void;
    cancel(id: string): void;
    sample(timeMs: number, apply: (sample: TrackSample) => void): number;
    clear(): void;
}
