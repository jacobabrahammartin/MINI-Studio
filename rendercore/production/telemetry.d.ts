export interface SubmissionSample {
    readonly sequence: number;
    readonly cpuMs: number;
}
/** CPU callback duration only: not GPU execution time, frame interval or FPS. */
export declare class SubmissionTelemetry {
    readonly capacity: number;
    private readonly sequences;
    private readonly durations;
    private head;
    private length;
    constructor(capacity?: number);
    record(sequence: number, cpuMs: number): void;
    get size(): number;
    snapshot(): readonly SubmissionSample[];
    clear(): void;
}
