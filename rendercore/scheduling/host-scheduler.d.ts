import { type Revisions } from '../core.js';
import type { HostStamp, SchedulerOptions, SchedulerPhase, TaskDescriptor, TickSummary } from './contracts.js';
import { SchedulerDiagnostics } from './diagnostics.js';
export declare class HostScheduler {
    private phaseValue;
    private lastSequence;
    private lastTime;
    private readonly slots;
    private readonly byId;
    private readonly credits;
    readonly diagnostics: SchedulerDiagnostics;
    constructor(tasks: readonly TaskDescriptor[], options: SchedulerOptions);
    private executionOrder;
    get phase(): SchedulerPhase;
    request(id: string): void;
    tick(stamp: HostStamp, readRevisions: () => Revisions, invalidate: () => void, admit?: () => boolean): TickSummary;
    /** Host must reconcile partial task effects before recovery. No automatic replay. */
    recover(): void;
    dispose(): void;
}
