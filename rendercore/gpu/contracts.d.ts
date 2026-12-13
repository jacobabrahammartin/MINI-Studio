export type Descriptor = Readonly<Record<string, unknown>>;
export interface BufferHandle {
    destroy(): void;
    mapAsync(mode: number): Promise<void>;
    getMappedRange(): ArrayBuffer;
    unmap(): void;
}
export interface TextureHandle {
    createView(descriptor?: Descriptor): TextureView;
    destroy(): void;
}
export interface TextureView {
    readonly label?: string;
}
export interface Pipeline {
    getBindGroupLayout(index: number): object;
}
export interface ShaderModule {
    getCompilationInfo(): Promise<{
        messages: readonly {
            type: string;
            message: string;
            lineNum: number;
        }[];
    }>;
}
export interface RenderPass {
    setPipeline(p: Pipeline): void;
    setStencilReference(reference: number): void;
    setBindGroup(index: number, group: object): void;
    setVertexBuffer(slot: number, buffer: BufferHandle): void;
    setIndexBuffer(buffer: BufferHandle, format: 'uint32' | 'uint16'): void;
    draw(vertices: number, instances?: number, firstVertex?: number, firstInstance?: number): void;
    drawIndexed(indices: number, instances: number, firstIndex: number, baseVertex: number, firstInstance: number): void;
    drawIndexedIndirect(buffer: BufferHandle, offset: number): void;
    end(): void;
}
export interface ComputePass {
    setPipeline(p: Pipeline): void;
    setBindGroup(index: number, group: object): void;
    dispatchWorkgroups(x: number, y?: number, z?: number): void;
    end(): void;
}
export interface Encoder {
    beginRenderPass(d: Descriptor): RenderPass;
    beginComputePass(d?: Descriptor): ComputePass;
    copyTextureToBuffer(src: Descriptor, dst: Descriptor, size: Descriptor): void;
    copyBufferToBuffer(src: BufferHandle, srcOffset: number, dst: BufferHandle, dstOffset: number, size: number): void;
    finish(): object;
}
export interface Queue {
    writeBuffer(b: BufferHandle, offset: number, data: ArrayBufferView): void;
    writeTexture(dst: Descriptor, data: ArrayBufferView, layout: Descriptor, size: Descriptor): void;
    submit(commands: readonly object[]): void;
    onSubmittedWorkDone(): Promise<void>;
}
export interface Device {
    readonly queue: Queue;
    readonly limits: Readonly<Record<string, number>>;
    readonly features: ReadonlySet<string>;
    readonly lost: Promise<{
        reason: string;
        message: string;
    }>;
    createBuffer(d: Descriptor): BufferHandle;
    createTexture(d: Descriptor): TextureHandle;
    createSampler(d: Descriptor): object;
    createShaderModule(d: Descriptor): ShaderModule;
    createBindGroupLayout(d: Descriptor): object;
    createPipelineLayout(d: Descriptor): object;
    createBindGroup(d: Descriptor): object;
    createRenderPipelineAsync(d: Descriptor): Promise<Pipeline>;
    createComputePipelineAsync(d: Descriptor): Promise<Pipeline>;
    createCommandEncoder(d?: Descriptor): Encoder;
    pushErrorScope(filter: 'validation' | 'out-of-memory' | 'internal'): void;
    popErrorScope(): Promise<{
        message: string;
    } | null>;
    destroy(): void;
}
export interface Adapter {
    readonly features: ReadonlySet<string>;
    requestDevice(d?: Descriptor): Promise<Device>;
}
export interface GpuEntry {
    requestAdapter(d?: Descriptor): Promise<Adapter | null>;
    getPreferredCanvasFormat(): string;
}
export interface CanvasContext {
    configure(d: Descriptor): void;
    getCurrentTexture(): TextureHandle;
    unconfigure(): void;
}
export declare const BufferUse: Readonly<{
    MAP_READ: 1;
    COPY_SRC: 4;
    COPY_DST: 8;
    INDEX: 16;
    VERTEX: 32;
    UNIFORM: 64;
    STORAGE: 128;
    INDIRECT: 256;
}>;
export declare const TextureUse: Readonly<{
    COPY_SRC: 1;
    COPY_DST: 2;
    BINDING: 4;
    RENDER: 16;
}>;
export type BackendKind = 'three-webgl' | 'three-webgpu' | 'native-webgl2' | 'native-webgpu';
export interface Capabilities {
    readonly kind: BackendKind;
    readonly maxTextureSize: number;
    readonly maxBufferSize: number;
    readonly uniformAlignment: number;
    readonly maxVertexAttributes: number;
    readonly maxStorageBufferBindingSize: number;
    readonly maxComputeWorkgroupsPerDimension: number;
    readonly features: readonly string[];
}
export type DevicePhase = 'ready' | 'lost' | 'disposed';
