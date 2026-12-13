import { type Compiled } from './glb.js';
import { type StudioManifest } from './materials/index.js';
import type { NativeTarget } from './composition/webgl-target.js';
import type { FrameSnapshot, RenderBackend } from './core.js';
export declare class NativeBackend implements RenderBackend {
    readonly canvas: HTMLCanvasElement;
    readonly gl: WebGL2RenderingContext;
    private readonly pipeline;
    private readonly studio;
    private readonly uniforms;
    private arena;
    private semanticAnchors;
    get anchors(): ReadonlyMap<number, {
        name: string;
        matrix: Float32Array;
        extras: unknown;
    }>;
    private opaque;
    private transparent;
    private center;
    private extent;
    private radius;
    private generation;
    private status;
    yaw: number;
    pitch: number;
    zoom: number;
    metrics: {
        draws: number;
        triangles: number;
        anchors: number;
        buffers: number;
        textures: number;
        vaos: number;
        width: number;
        height: number;
    };
    constructor(canvas: HTMLCanvasElement, premium?: {
        manifest: StudioManifest;
        raw: ArrayBuffer;
    });
    private onLost;
    capabilities(): {
        backend: string;
        maxTextureSize: any;
        maxRenderbufferSize: any;
        maxAttributes: any;
        timerQuery: boolean;
        antialias: boolean | undefined;
    };
    load(raw: ArrayBuffer): Promise<Compiled>;
    render(frame: FrameSnapshot): void;
    /** Opt-in native reference overlay. Exclusive raw GL context; no Three.js state mixing. */
    renderLayer(target: NativeTarget): void;
    private drawScene;
    dispose(): void;
}
