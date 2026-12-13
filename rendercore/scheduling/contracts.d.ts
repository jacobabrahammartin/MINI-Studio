import type { Domain, Revisions } from '../core.js';
export interface HostStamp {
    readonly sequence: number;
    readonly timeMs: number;
}
export type WorkClass = 'required' | 'maintenance';
export type TaskTrigger = {
    readonly kind: 'frame';
} | {
    readonly kind: 'revision';
    readonly domains: readonly Domain[];
} | {
    readonly kind: 'manual';
};
export interface TaskContext extends HostStamp {
    readonly revisions: Revisions;
    /** Request an R02 submission even if external revisions have not changed. */
    invalidate(): void;
}
export interface TaskDescriptor {
    readonly id: string;
    readonly after: readonly string[];
    readonly work: WorkClass;
    readonly trigger: TaskTrigger;
    /** Deterministic maintenance credits, not milliseconds. */
    readonly cost: number;
    readonly run: (context: TaskContext) => void;
}
export interface SchedulerOptions {
    readonly maintenanceCredits: number;
    readonly maxTasks?: number;
    readonly diagnosticsCapacity?: number;
}
export type SchedulerPhase = 'ready' | 'running' | 'faulted' | 'disposed';
export interface TickSummary {
    readonly status: 'complete' | 'interrupted';
    readonly sequence: number;
    readonly executed: number;
    readonly deferred: number;
    readonly creditsUsed: number;
}
