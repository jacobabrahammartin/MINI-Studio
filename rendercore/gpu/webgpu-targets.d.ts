import { type Device, type TextureHandle, type TextureView } from './contracts.js';
import type { TargetSpec, TargetFactory } from '../graph/contracts.js';
export interface GpuTarget {
    readonly kind: 'target';
    readonly color: TextureHandle;
    readonly view: TextureView;
    readonly depth: TextureHandle | null;
    readonly depthView: TextureView | null;
    readonly spec: TargetSpec;
}
export interface GpuScreen {
    readonly kind: 'screen';
    readonly view: TextureView;
}
export type GraphSurface = GpuTarget | GpuScreen;
export declare function targetFactory(d: Device): TargetFactory<GraphSurface>;
export declare function target(t: GraphSurface): GpuTarget;
