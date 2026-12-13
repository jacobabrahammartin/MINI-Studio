export declare class PipelineCache<T> {
    readonly capacity: number;
    private entries;
    private state;
    constructor(capacity?: number);
    acquire(key: string, compile: () => Promise<T>): Promise<T>;
    dispose(): void;
    get size(): number;
}
export interface PipelineIdentity {
    readonly shader: string;
    readonly layout: string;
    readonly format: string;
    readonly depth: string;
    readonly samples: number;
    readonly cull: 'none' | 'back';
    readonly front: 'ccw' | 'cw';
    readonly blend: 'opaque' | 'premultiplied';
}
export declare const pipelineKey: (p: PipelineIdentity) => string;
