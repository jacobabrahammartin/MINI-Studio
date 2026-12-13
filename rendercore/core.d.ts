export type Lifecycle = 'idle' | 'ready' | 'lost' | 'disposed';
export type Domain = 'geometry' | 'pose' | 'camera' | 'lighting' | 'materials' | 'viewport' | 'quality';
export type Revisions = Readonly<Record<Domain, number>>;
export interface FrameSnapshot {
    readonly timeMs: number;
    readonly revisions: Revisions;
    readonly width: number;
    readonly height: number;
    readonly quality: Quality;
}
export interface RenderBackend {
    render(frame: FrameSnapshot): void;
    dispose(): void;
}
export type Quality = Readonly<{
    scale: number;
    maxDpr: number;
}>;
export declare const QUALITY: readonly Quality[];
export declare const DOMAINS: readonly Domain[];
export declare class RevisionRegistry {
    private state;
    private published;
    bump(domain: Domain): void;
    snapshot(): Revisions;
}
export declare class QualityGovernor {
    private readonly targetMs;
    private samples;
    private cursor;
    private high;
    private low;
    private level;
    private cooldown;
    constructor(targetMs?: number);
    get quality(): Quality;
    get tier(): number;
    reset(): void;
    sample(intervalMs: number): Quality;
}
export declare class RenderCoordinator {
    private readonly backend;
    private previous;
    private phase;
    private lastTime;
    constructor(backend: RenderBackend);
    tick(frame: FrameSnapshot): void;
    invalidate(): void;
    dispose(): void;
}
/** Structural adapter: the host supplies its existing Three renderer and scene/camera. No second loop or renderer. */
export interface ThreeLike<Scene = unknown, Camera = unknown> {
    setPixelRatio(ratio: number): void;
    setSize(w: number, h: number, updateStyle?: boolean): void;
    render(scene: Scene, camera: Camera): void;
}
export declare class ExistingThreeBackend<Scene = unknown, Camera = unknown> implements RenderBackend {
    private readonly renderer;
    private readonly scene;
    private readonly camera;
    private readonly dpr;
    private dimensions;
    constructor(renderer: ThreeLike<Scene, Camera>, scene: Scene, camera: Camera, dpr: () => number);
    render(f: FrameSnapshot): void;
    dispose(): void;
}
