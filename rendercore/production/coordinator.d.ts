import type { Phase, PresentationFrame, RenderBackendContract, SubmissionPolicy, SubmitResult } from './contracts.js';
import { SubmissionTelemetry } from './telemetry.js';
export declare class ProductionCoordinator {
    private readonly backend;
    private readonly policy;
    private state;
    private submission;
    private lastSequence;
    private lastTime;
    private invalidation;
    private submittedInvalidation;
    private readonly current;
    private readonly previous;
    private readonly clock;
    readonly telemetry: SubmissionTelemetry;
    constructor(backend: RenderBackendContract, policy?: SubmissionPolicy, options?: {
        readonly telemetryCapacity?: number;
        readonly clock?: () => number;
    });
    get phase(): Phase;
    submit(frame: PresentationFrame): SubmitResult;
    invalidate(): void;
    pause(): void;
    resume(): void;
    contextLost(): void;
    /** Invoke after host has rebuilt its resources; does not rebuild them itself. */
    contextRestored(): void;
    /** Explicit recovery following investigation of a host submission error. */
    recoverFault(): void;
    dispose(): void;
}
