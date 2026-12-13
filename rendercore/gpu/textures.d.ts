import { type Device, type TextureHandle } from './contracts.js';
import { type Glb, type TextureInfo } from '../glb.js';
import { type StudioManifest } from '../materials/studio-environment.js';
import { type Lease } from '../resources/resource-contracts.js';
import { ResourceRegistry } from '../resources/resource-registry.js';
export interface Level {
    readonly width: number;
    readonly height: number;
    readonly offset: number;
    readonly length: number;
}
export interface ImageRecord {
    readonly file: string;
    readonly sha256: string;
    readonly bytes: number;
    readonly format: 'rgba8unorm' | 'rgba8unorm-srgb';
    readonly levels: readonly Level[];
}
export interface AssetRecord {
    readonly sha256: string;
    readonly reasons: readonly string[];
    readonly textures: Readonly<Record<string, string>>;
}
export interface TextureCatalog {
    readonly version: 1;
    readonly assets: Readonly<Record<string, AssetRecord>>;
    readonly images: Readonly<Record<string, ImageRecord>>;
}
export declare function verifyBytes(raw: ArrayBuffer, expected: string): Promise<void>;
export declare function validateImage(r: ImageRecord, raw: ArrayBuffer, max: number): void;
export declare function uploadImage(d: Device, r: ImageRecord, raw: ArrayBuffer): TextureHandle;
export declare function studioTextures(d: Device, m: StudioManifest, raw: ArrayBuffer, registry: ResourceRegistry, leases: Lease<TextureHandle>[]): ReadonlyMap<string, TextureHandle>;
export declare function samplerDescriptor(g: Glb, info?: TextureInfo): {
    addressModeU: string;
    addressModeV: string;
    minFilter: string;
    magFilter: string;
    mipmapFilter: string;
    lodMaxClamp: number;
};
