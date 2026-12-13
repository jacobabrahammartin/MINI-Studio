import { type TextureHandle, type CanvasContext } from '../gpu/contracts.js';
import { DeviceSession } from '../gpu/device.js';
export declare function readRgba(session: DeviceSession, texture: TextureHandle, width: number, height: number): Promise<Uint8Array>;
export interface PixelDelta {
    readonly pixels: number;
    readonly changedPixels: number;
    readonly maxChannelDelta: number;
    readonly meanAbsChannelDelta: number;
}
export declare function comparePixels(a: Uint8Array, b: Uint8Array): PixelDelta;
/** Uses a real GPU texture rather than a browser swapchain. Explicitly not canvas certification. */
export declare class DiagnosticSurface implements CanvasContext {
    private readonly session;
    private readonly dimensions;
    private texture;
    private extent;
    private phase;
    constructor(session: DeviceSession, dimensions: () => {
        width: number;
        height: number;
    });
    configure(): void;
    getCurrentTexture(): TextureHandle;
    unconfigure(): void;
}
