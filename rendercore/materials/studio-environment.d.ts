export interface StudioEntry {
    readonly name: 'specular' | 'diffuse' | 'brdf';
    readonly level: number;
    readonly width: number;
    readonly height: number;
    readonly channels: 4;
    readonly offset: number;
    readonly length: number;
}
export interface StudioManifest {
    readonly version: 1;
    readonly encoding: 'rgba16f-le';
    readonly maxLod: 7;
    readonly bytes: number;
    readonly sha256: string;
    readonly entries: readonly StudioEntry[];
}
export interface StudioTextures {
    readonly specular: WebGLTexture;
    readonly diffuse: WebGLTexture;
    readonly brdf: WebGLTexture;
    dispose(): void;
}
export declare function validateStudio(m: StudioManifest, raw: ArrayBuffer): void;
export declare function verifyStudio(m: StudioManifest, raw: ArrayBuffer): Promise<void>;
export declare function uploadStudio(gl: WebGL2RenderingContext, m: StudioManifest, raw: ArrayBuffer): StudioTextures;
