import { type CanvasContext, type Pipeline, type RenderPass } from './contracts.js';
import { DeviceSession } from './device.js';
import { type DrawPacket } from './draw-packets.js';
import { type TextureCatalog } from './textures.js';
import { type StudioManifest } from '../materials/studio-environment.js';
import type { PresentationFrame, RenderBackendContract } from '../production/contracts.js';
interface CompiledDraw {
    readonly packet: DrawPacket;
    readonly pipeline: Pipeline;
    readonly binding: object;
}
export declare function encodeDraws(pass: RenderPass, draws: readonly CompiledDraw[]): void;
export interface SceneInput {
    readonly file: string;
    readonly raw: ArrayBuffer;
    readonly catalog: TextureCatalog;
    readonly studio: StudioManifest;
    readonly studioRaw: ArrayBuffer;
    readonly fetchImage: (file: string) => Promise<ArrayBuffer>;
}
export declare class NativeWebGpu implements RenderBackendContract {
    readonly session: DeviceSession;
    readonly canvas: HTMLCanvasElement;
    private readonly context;
    private readonly registry;
    private readonly leases;
    private readonly pipelines;
    private graph;
    private encoder;
    private compositeBinding;
    private state;
    private reconfiguration;
    private scene;
    private vertex;
    private index;
    private instance;
    private frameBuffer;
    private frameGroup;
    private draws;
    private composite;
    private linearSampler;
    private readonly frameData;
    private readonly projection;
    private extent;
    private center;
    private radius;
    yaw: number;
    pitch: number;
    zoom: number;
    readonly metrics: {
        draws: number;
        anchors: number;
        triangles: number;
        frames: number;
        submissions: number;
        interfacePasses: number;
    };
    constructor(session: DeviceSession, canvas: HTMLCanvasElement, context: CanvasContext, maxBytes?: number);
    private get d();
    get estimatedBytes(): number;
    get anchors(): Map<number, {
        name: string;
        matrix: import("../math.js").Mat;
        extras: unknown;
    }>;
    private buffer;
    initialize(input: SceneInput): Promise<void>;
    private shader;
    /** Reconfigure at a host boundary, not during submit. No in-flight allocation retirement. */
    configure(width: number, height: number, worldScale?: number, uiScale?: number): Promise<void>;
    private drawInterface;
    submit(frame: PresentationFrame): void;
    dispose(): void;
}
export {};
