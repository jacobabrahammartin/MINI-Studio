export type Outcome = 'pass' | 'fail' | 'blocked' | 'not-run';
export interface Evidence {
    readonly id: string;
    readonly scope: 'actual-device' | 'software-gles' | 'cpu' | 'mock' | 'manual';
    readonly outcome: Outcome;
    readonly detail: unknown;
}
export declare const productionGates: readonly ["webgpu-raster", "canvas-presentation", "cross-backend-materials", "animated-gltf", "physical-stencil", "native-world", "gpu-visibility-performance", "adaptive-quality", "texture-quality", "mobile-sustained", "host-parity"];
/** A diagnostic report can never automatically promote a backend. Missing or non-device evidence is not a pass. */
export declare function releaseReadiness(evidence: readonly Evidence[]): {
    eligibleForManualReview: boolean;
    automaticPromotion: boolean;
    gates: {
        id: "webgpu-raster" | "canvas-presentation" | "cross-backend-materials" | "animated-gltf" | "physical-stencil" | "native-world" | "gpu-visibility-performance" | "adaptive-quality" | "texture-quality" | "mobile-sustained" | "host-parity";
        outcome: string;
    }[];
};
export declare function captureEvidence(id: string, scope: Evidence['scope'], run: () => Promise<unknown>): Promise<Evidence>;
