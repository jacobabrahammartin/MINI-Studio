import type { PresentationFrame } from '../production/contracts.js';
import type { Domain } from '../core.js';
export type Format = 'rgba8' | 'rgba16f';
export interface TargetSpec {
    readonly width: number;
    readonly height: number;
    readonly format: Format;
    readonly depth: 'none' | 'depth24-stencil8';
    readonly samples: 1;
}
export type GraphResource = {
    readonly id: string;
    readonly kind: 'transient' | 'persistent';
    readonly target: TargetSpec;
} | {
    readonly id: string;
    readonly kind: 'external-input' | 'external-output';
};
export interface PassSpec {
    readonly id: string;
    readonly reads: readonly string[];
    readonly writes: readonly string[];
    readonly after?: readonly string[];
    readonly policy: 'always' | 'revision';
    readonly revisions?: readonly Domain[];
}
export interface GraphSpec {
    readonly resources: readonly GraphResource[];
    readonly passes: readonly PassSpec[];
}
export interface PhysicalSlot {
    readonly id: number;
    readonly target: TargetSpec;
    readonly bytes: number;
    readonly last: number;
    readonly persistent: boolean;
}
export interface CompiledGraph {
    readonly resources: readonly GraphResource[];
    readonly passes: readonly PassSpec[];
    readonly slots: readonly PhysicalSlot[];
    readonly allocation: Readonly<Record<string, number>>;
    readonly naiveBytes: number;
    readonly allocatedBytes: number;
}
export interface PassContext<T> {
    readonly frame: PresentationFrame;
    read(id: string): T;
    write(id: string): T;
}
export type PassHandler<T> = (context: PassContext<T>) => void;
export interface TargetFactory<T> {
    create(spec: TargetSpec): T;
    destroy(target: T): void;
}
