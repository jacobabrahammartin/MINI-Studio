export type Bounds = readonly [readonly number[], readonly number[]];
export interface AnchorDescriptor {
    readonly id: string;
    readonly node: number;
    readonly name: string;
    readonly parent: number | null;
    readonly scope: number;
    readonly extras: unknown;
    readonly localMatrix: readonly number[];
    readonly worldMatrix: readonly number[];
    readonly animated: boolean;
}
export interface MemberDescriptor {
    readonly id: string;
    readonly node: number;
    readonly matrix: readonly number[];
}
export interface BatchDescriptor {
    readonly id: string;
    readonly scope: number;
    readonly mesh: number;
    readonly primitive: number;
    readonly material: number;
    readonly sign: 1 | -1;
    readonly policy: 'candidate' | 'transparent' | 'deformed' | 'singular';
    readonly trianglesPerInstance: number;
    readonly localBounds: Bounds;
    readonly members: readonly MemberDescriptor[];
}
export interface SceneManifest {
    readonly version: 1;
    readonly asset: string;
    readonly sha256: string;
    readonly activeScene: number;
    readonly anchors: readonly AnchorDescriptor[];
    readonly groups: readonly BatchDescriptor[];
    readonly draws: number;
    readonly candidateDraws: number;
    readonly triangles: number;
}
export type Visibility = 'visible' | 'hidden';
export interface MatrixUpload {
    write(startFloat: number, endFloat: number, data: Float32Array): void;
    publishCount(count: number): void;
}
export interface HitCandidate {
    readonly id: string;
    readonly node: number;
    readonly distance: number;
}
