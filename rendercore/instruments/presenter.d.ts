import type { NativeTarget } from '../composition/webgl-target.js';
export type Rect = readonly [number, number, number, number];
export interface InstrumentLayout {
    readonly world: Rect;
    readonly map: Rect;
    readonly preview: Rect;
}
export declare function layout(width: number, height: number): InstrumentLayout;
export declare class InstrumentPresenter {
    private readonly gl;
    private readonly pipeline;
    private readonly vao;
    private readonly source;
    constructor(gl: WebGL2RenderingContext);
    present(targets: readonly {
        target: NativeTarget;
        rect: Rect;
    }[], width: number, height: number): void;
    dispose(): void;
}
