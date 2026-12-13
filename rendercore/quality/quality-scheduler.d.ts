import type { TaskDescriptor } from '../scheduling/contracts.js';
import { AdaptiveGovernor, type QualityDecision } from './quality-governor.js';
import { PerformanceWindow, type FrameMeasurement } from './performance-window.js';
export interface QualityHost {
    /** Return at most one completed, sequence-aligned sample. The host owns any bounded GPU/CPU pairing. */
    readMeasurement(): FrameMeasurement | null;
    /** Atomically apply only supported changes. Rejected means no host state was changed. */
    applyQuality(decision: QualityDecision): 'applied' | 'rejected';
}
export declare function qualityTask(host: QualityHost, governor: AdaptiveGovernor, window: PerformanceWindow, after?: readonly string[]): TaskDescriptor;
