import type { BackendCapabilities, Extent, PresentationFrame, ResolutionPolicy, ResolutionRequest } from './contracts.js';
export declare function validateExtent(size: Extent): void;
/** Pure advisory calculation. Never modifies renderer, camera, composer or CSS. */
export declare function planResolution(frame: PresentationFrame, policy: ResolutionPolicy, caps: BackendCapabilities): ResolutionRequest | null;
