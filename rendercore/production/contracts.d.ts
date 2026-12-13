import type { Quality, Revisions } from '../core.js';
export type SubmissionPolicy = 'continuous' | 'revision-driven';
export type Phase = 'ready' | 'submitting' | 'paused' | 'lost' | 'faulted' | 'disposed';
export type SubmitResult = 'submitted' | 'unchanged' | 'duplicate' | 'suspended' | 'interrupted';
export interface Extent {
    readonly width: number;
    readonly height: number;
}
export interface PresentationFrame {
    /** Monotonically increasing host frame ID, not an animation clock. */
    readonly sequence: number;
    readonly timeMs: number;
    readonly revisions: Revisions;
    readonly viewport: Extent;
    readonly drawingBuffer: Extent;
    readonly devicePixelRatio: number;
    readonly quality: Quality;
}
export interface BackendCapabilities {
    readonly kind: 'webgl2' | 'host-defined';
    readonly maxTextureSize: number;
    readonly maxRenderbufferSize: number;
    readonly maxViewportWidth: number;
    readonly maxViewportHeight: number;
    readonly maxSamples: number;
    readonly maxVertexAttributes: number;
    readonly gpuTiming: 'available' | 'unavailable' | 'unknown';
}
export interface RenderBackendContract {
    /** Invoke the ENTIRE existing host render path, exactly once. Synchronous only. */
    submit(frame: PresentationFrame): void;
    /** Release only resources owned by this adapter. Never dispose a borrowed renderer. */
    dispose(): void;
}
export interface ResolutionRequest {
    readonly viewport: Extent;
    readonly ratio: number;
    readonly target: Extent;
}
export type ResolutionPolicy = {
    readonly kind: 'host-owned';
} | {
    readonly kind: 'bounded';
    readonly maxPixels: number;
    readonly maxDpr: number;
};
