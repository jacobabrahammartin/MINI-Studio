import { type Mat, type V3 } from './math.js';
export interface TextureInfo {
    index: number;
    texCoord?: number;
    scale?: number;
    strength?: number;
    extensions?: {
        'KHR_texture_transform'?: {
            scale?: number[];
            offset?: number[];
            rotation?: number;
            texCoord?: number;
        };
    };
}
export interface Material {
    name?: string;
    pbrMetallicRoughness?: {
        baseColorFactor?: number[];
        baseColorTexture?: TextureInfo;
        metallicFactor?: number;
        roughnessFactor?: number;
        metallicRoughnessTexture?: TextureInfo;
    };
    normalTexture?: TextureInfo;
    occlusionTexture?: TextureInfo;
    emissiveTexture?: TextureInfo;
    emissiveFactor?: number[];
    doubleSided?: boolean;
    alphaMode?: string;
    alphaCutoff?: number;
    extensions?: Record<string, Record<string, number>>;
}
export interface Primitive {
    attributes: Record<string, number>;
    indices?: number;
    material?: number;
    mode?: number;
}
export interface Document {
    asset: {
        version: string;
    };
    scene?: number;
    scenes: {
        nodes: number[];
    }[];
    nodes: {
        name?: string;
        children?: number[];
        mesh?: number;
        matrix?: number[];
        translation?: number[];
        rotation?: number[];
        scale?: number[];
        extras?: unknown;
        skin?: number;
    }[];
    meshes: {
        primitives: Primitive[];
    }[];
    accessors: {
        bufferView: number;
        byteOffset?: number;
        componentType: number;
        type: string;
        count: number;
        min?: number[];
        max?: number[];
        normalized?: boolean;
        sparse?: unknown;
    }[];
    bufferViews: {
        buffer: number;
        byteOffset?: number;
        byteLength: number;
        byteStride?: number;
    }[];
    materials?: Material[];
    textures?: {
        source: number;
        sampler?: number;
    }[];
    samplers?: {
        wrapS?: number;
        wrapT?: number;
        minFilter?: number;
        magFilter?: number;
    }[];
    images?: {
        bufferView: number;
        mimeType: string;
    }[];
    extensionsRequired?: string[];
    animations?: unknown[];
}
export interface Glb {
    doc: Document;
    bin: Uint8Array;
}
export declare function parse(raw: ArrayBuffer): Glb;
export declare const viewBytes: (g: Glb, i: number) => Uint8Array;
export declare function uvMatrix(info?: TextureInfo): Mat;
export interface Instance {
    node: number;
    name: string;
    matrix: Mat;
    center: V3;
}
export interface Group {
    key: string;
    primitive: Primitive;
    material: Material;
    sign: number;
    instances: Instance[];
    transparent: boolean;
}
export interface Compiled {
    groups: Group[];
    anchors: Map<number, {
        name: string;
        matrix: Mat;
        extras: unknown;
    }>;
    min: V3;
    max: V3;
    triangles: number;
}
export declare function compile(g: Glb): Compiled;
