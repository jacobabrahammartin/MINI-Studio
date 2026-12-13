import { ExclusivePool } from './exclusive-pool.js';
import type { ResourceRegistry } from './resource-registry.js';
export interface TargetDescriptor {
    readonly width: number;
    readonly height: number;
    readonly colorBytesPerPixel: number;
    readonly depthStencilBytesPerPixel: number;
    readonly samples: number;
    readonly colorAttachments: number;
}
/** Estimate resolved color plus multisampled color and depth/stencil. No mipmaps or resolved depth. */
export declare function targetBytes(d: TargetDescriptor): number;
/** Actual target construction and clear/reset are host-provided, so Three.js retains state ownership. */
export declare function renderTargetPool<T>(registry: ResourceRegistry, namespace: string, d: TargetDescriptor, capacity: number, create: (descriptor: Readonly<TargetDescriptor>) => T, destroy: (target: T) => void, reset: (target: T) => void): ExclusivePool<T>;
