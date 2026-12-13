export type AutomotiveFamily = 'chrome' | 'paint' | 'leather' | 'carbon' | 'aluminum' | 'glass';
export interface AutomotivePreset {
    readonly metalness: number;
    readonly roughness: number;
    readonly clearcoat: number;
    readonly clearcoatRoughness: number;
    readonly anisotropy: number;
    readonly transmission: number;
    readonly ior: number;
}
export declare const AUTOMOTIVE_LIBRARY: Readonly<Record<AutomotiveFamily, AutomotivePreset>>;
/** Native shader cannot reproduce full anisotropy or optical refraction. Keep host path for these. */
export declare function materialPath(p: AutomotivePreset): 'premium-reference' | 'host-required';
