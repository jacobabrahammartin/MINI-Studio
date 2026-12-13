import type { BackendCapabilities, Extent } from '../production/contracts.js';
export interface DomainResolutionRequest {
    readonly viewport: Extent;
    readonly interfaceRatio: number;
    readonly worldRatio: number;
    readonly worldScale: number;
    readonly interfacePixels: number;
    readonly worldPixels: number;
}
export type DomainResolution = {
    readonly kind: 'admitted';
    readonly interface: Extent;
    readonly world: Extent;
    readonly worldEffectiveRatio: number;
} | {
    readonly kind: 'blocked';
    readonly reason: 'interface-budget' | 'world-budget';
};
export declare function planDomains(r: DomainResolutionRequest, caps: BackendCapabilities): DomainResolution;
