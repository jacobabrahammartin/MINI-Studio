import type { ResourceRegistry } from './resource-registry.js';
export interface TextureVariant {
    readonly key: string;
    readonly bytes: number;
    readonly width: number;
    readonly height: number;
    readonly mipLevels: number;
}
export interface TextureBinding {
    readonly texture: number;
    readonly material: number;
    readonly slot: string;
    readonly key: string;
}
export interface AssetTexturePlan {
    readonly file: string;
    readonly compiledSha256: string;
    readonly uniqueKeys: readonly string[];
    readonly bindings: readonly TextureBinding[];
    readonly estimatedBytes: number;
}
export interface ResidencyPlan {
    readonly version: 1;
    readonly assets: readonly AssetTexturePlan[];
    readonly variants: readonly TextureVariant[];
}
/** Factory owns actual decoded image and verifies exact sampler, transform, color space and upload profile. */
export interface TextureFactory<T> {
    create(variant: TextureVariant, source: AssetTexturePlan, binding: TextureBinding): T;
    destroy(value: T): void;
}
export interface AssetTextureLease<T> {
    readonly file: string;
    get(key: string): T;
    release(): void;
}
export declare class AssetResidency {
    private readonly variants;
    private readonly assets;
    constructor(plan: ResidencyPlan);
    acquire<T>(registry: ResourceRegistry, file: string, verifiedSha256: string, factory: TextureFactory<T>): AssetTextureLease<T>;
}
