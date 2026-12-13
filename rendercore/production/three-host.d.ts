import type { BackendCapabilities, PresentationFrame, RenderBackendContract } from './contracts.js';
import type { ProductionCoordinator } from './coordinator.js';
export interface ThreeRendererLike {
    getContext(): WebGL2RenderingContext;
}
export interface ThreeHostOptions {
    readonly renderer: ThreeRendererLike;
    /** Existing host function including camera, render targets, composer, stencil and presentation. */
    readonly submitExistingFrame: (frame: PresentationFrame) => void;
}
export declare class ThreeHostBackend implements RenderBackendContract {
    private readonly options;
    private phase;
    constructor(options: ThreeHostOptions);
    submit(frame: PresentationFrame): void;
    capabilities(): BackendCapabilities;
    dispose(): void;
}
/** Read-only capability queries. Run at attach/restore, not per frame. */
export declare function probeWebGL2(gl: WebGL2RenderingContext): BackendCapabilities;
/** Loss observation only. Host retains responsibility for preventDefault and restoring all resources. */
export declare function observeContextLoss(canvas: EventTarget, coordinator: ProductionCoordinator): () => void;
