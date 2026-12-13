import type { WindowSummary } from './performance-window.js';
export type Bottleneck = 'cpu-likely' | 'gpu-likely' | 'mixed' | 'unknown' | 'headroom' | 'stable';
export declare function classify(w: WindowSummary, targetMs: number): Bottleneck;
export interface QualitySettings {
    readonly worldScale: number;
    readonly reflectionInterval: number;
    readonly shadowScale: number;
    readonly maintenanceScale: number;
    readonly interfaceScale: 1;
    readonly materialPolicy: 'preserve';
}
export declare const FULL_QUALITY: QualitySettings;
export type Adjustable = 'worldScale' | 'reflectionInterval' | 'shadowScale' | 'maintenanceScale';
export type QualityDecision = {
    readonly id: number;
    readonly sequence: number;
    readonly reason: Bottleneck;
    readonly axis: Adjustable;
    readonly from: number;
    readonly to: number;
    readonly direction: 'reduce' | 'restore';
    readonly settings: QualitySettings;
};
export interface GovernorOptions {
    readonly targetMs: number;
    readonly mode: 'fixed' | 'adaptive';
    readonly supported: readonly Adjustable[];
    readonly historyCapacity?: number;
    readonly slowWindows?: number;
    readonly fastWindows?: number;
    readonly cooldownWindows?: number;
}
export declare class AdaptiveGovernor {
    private current;
    private proposal;
    private serial;
    private last;
    private slow;
    private fast;
    private cool;
    private reason;
    private readonly stack;
    private readonly log;
    private cursor;
    private count;
    private readonly supported;
    private readonly options;
    constructor(options: GovernorOptions);
    get settings(): QualitySettings;
    get pending(): QualityDecision | null;
    resetEvidence(): void;
    evaluate(w: WindowSummary): QualityDecision | null;
    /** Host must apply atomically at its frame boundary before acknowledging. Rejection leaves settings unchanged. */
    acknowledge(id: number, outcome: 'applied' | 'rejected'): void;
    history(): readonly Readonly<{
        decision: QualityDecision;
        outcome: 'applied' | 'rejected';
    }>[];
}
