import type { Device, GpuEntry, Capabilities, DevicePhase, BackendKind } from './contracts.js';
export declare class DeviceSession {
    readonly device: Device;
    readonly format: string;
    readonly generation: number;
    private state;
    private validation;
    readonly caps: Capabilities;
    constructor(device: Device, format: string);
    get phase(): DevicePhase;
    assert(generation?: number): void;
    checked<T>(operation: () => Promise<T>): Promise<T>;
    dispose(): void;
}
export declare function openDevice(gpu: GpuEntry | undefined, outputFormat?: 'rgba8unorm' | 'bgra8unorm'): Promise<DeviceSession>;
export interface Candidate<T> {
    readonly kind: BackendKind;
    prepare(): Promise<T>;
}
export declare function selectBackend<T>(candidates: readonly Candidate<T>[]): Promise<{
    kind: BackendKind;
    value: T;
    rejected: readonly string[];
}>;
/** Borrowed Three host: never mixes raw commands into its context or destroys its renderer. */
export declare class BorrowedGpuHost<F> {
    readonly kind: 'three-webgpu' | 'three-webgl';
    private readonly submitHost;
    private state;
    constructor(kind: 'three-webgpu' | 'three-webgl', submitHost: (frame: F) => void);
    submit(frame: F): void;
    dispose(): void;
}
