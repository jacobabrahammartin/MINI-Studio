export type V3 = [
    number,
    number,
    number
];
export type Mat = Float32Array;
export declare const identity: () => Mat;
export declare function mul(a: Mat, b: Mat): Mat;
export declare function trs(t?: number[], q?: number[], s?: number[]): Mat;
export declare const point: (m: Mat, p: number[]) => V3;
export declare const determinant: (m: Mat) => number;
export declare function lookAt(eye: V3, center: V3): Mat;
export declare function ortho(w: number, h: number, n: number, f: number): Mat;
