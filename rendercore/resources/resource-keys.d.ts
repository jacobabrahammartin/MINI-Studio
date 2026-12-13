export interface TextureDescriptor {
    readonly contentHash: string;
    readonly samplerSignature: string;
    readonly colorSpace: 'srgb' | 'linear';
    readonly bindingSignature: string;
    readonly uploadSignature: string;
}
/** Include binding transforms for Three.js texture objects; native backends may use a separate image cache. */
export declare function textureKey(d: TextureDescriptor): string;
export declare function geometryKey(contentHash: string, layoutSignature: string, usage: string): string;
export declare function materialSlotKey(asset: string, slot: number, owner: string): string;
/** Exact RGBA8 full-mip storage estimate, excluding driver padding. */
export declare function rgba8Bytes(width: number, height: number, levels: number): number;
