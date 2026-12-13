import type { ResidencyPlan } from '../resources/asset-residency.js';
export interface TextureAdmissionRequest {
    readonly activeFiles: readonly string[];
    readonly nextFiles: readonly string[];
    readonly budgetBytes: number;
    readonly reservedBytes: number;
    readonly maxTextureSize: number;
}
export interface TextureAdmissionResult {
    readonly status: 'admitted' | 'budget-exceeded' | 'dimension-exceeded';
    readonly activeBytes: number;
    readonly incomingBytes: number;
    readonly overlapBytes: number;
    readonly transitionBytes: number;
    readonly finalBytes: number;
    readonly availableBytes: number;
    readonly oversizedKeys: readonly string[];
}
export declare class TextureAdmission {
    private readonly assets;
    private readonly variants;
    constructor(plan: ResidencyPlan);
    private keys;
    plan(r: TextureAdmissionRequest): TextureAdmissionResult;
}
