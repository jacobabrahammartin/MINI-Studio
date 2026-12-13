import type { TickSummary } from './contracts.js';
export declare class SchedulerDiagnostics {
    readonly capacity: number;
    private readonly records;
    private cursor;
    private count;
    constructor(capacity?: number);
    get size(): number;
    get storageBytes(): number;
    record(summary: TickSummary): void;
    snapshot(): readonly TickSummary[];
    clear(): void;
}
