import type { ProductionCoordinator, PresentationFrame, SubmitResult } from '../production/index.js';
import type { HostStamp, TickSummary } from './contracts.js';
import type { HostScheduler } from './host-scheduler.js';
import type { Revisions } from '../core.js';
export interface SchedulingHost {
    readonly readRevisions: () => Revisions;
    /** Read post-task snapshot, including actual viewport and drawing buffer. */
    readonly readFrame: (stamp: HostStamp) => PresentationFrame;
}
export type ScheduledResult = {
    readonly kind: 'suspended';
} | {
    readonly kind: 'frame';
    readonly tasks: TickSummary;
    readonly submission: SubmitResult;
};
export declare class RenderScheduleBridge {
    private readonly scheduler;
    private readonly coordinator;
    private readonly host;
    private phase;
    constructor(scheduler: HostScheduler, coordinator: ProductionCoordinator, host: SchedulingHost);
    tick(stamp: HostStamp): ScheduledResult;
}
