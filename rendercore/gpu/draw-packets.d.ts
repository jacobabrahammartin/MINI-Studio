import { compile, type Glb, type Material, type TextureInfo } from '../glb.js';
import { type Mat } from '../math.js';
export declare function admission(g: Glb): readonly string[];
export declare const materialInfos: (m: Material) => readonly (TextureInfo | undefined)[];
export declare const MATERIAL_BYTES = 240;
export declare function packMaterial(m: Material): Float32Array;
export interface DrawPacket {
    readonly key: string;
    readonly material: number;
    readonly firstIndex: number;
    readonly indexCount: number;
    readonly baseVertex: number;
    readonly firstInstance: number;
    readonly instanceCount: number;
    readonly sign: 1 | -1;
    readonly cull: 'none' | 'back';
    readonly nodes: readonly number[];
}
export interface PreparedScene {
    readonly vertices: Float32Array;
    readonly indices: Uint32Array;
    readonly matrices: Float32Array;
    readonly parameters: Uint8Array;
    readonly materialStride: number;
    readonly materials: readonly Material[];
    readonly draws: readonly DrawPacket[];
    readonly scene: ReturnType<typeof compile>;
}
export declare function prepareScene(g: Glb, uniformAlignment: number): PreparedScene;
/** OpenGL clip z [-w,w] -> WebGPU [0,w]; x/y unchanged. */
export declare function gpuProjection(gl: Mat, out?: Mat): Mat;
