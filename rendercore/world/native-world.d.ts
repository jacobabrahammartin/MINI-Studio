import { type Mat, type V3 } from '../math.js';
import type { NativeTarget } from '../composition/webgl-target.js';
import type { ChunkChoice, Topology } from './contracts.js';
import type { DistrictPayload } from './fixture.js';
import type { WorldStreaming } from './streaming.js';
import { type MarkerPool } from '../instruments/navigation.js';
export declare const WORLD_VERTEX = "#version 300 es\nprecision highp float;\nlayout(location=0) in vec3 position;layout(location=1) in vec3 color;layout(location=2) in vec4 instance;\nuniform mat4 uVP;out vec3 vColor;\nvoid main(){vColor=color;gl_Position=uVP*vec4(position*instance.w+instance.xyz,1.);}";
export declare const WORLD_FRAGMENT = "#version 300 es\nprecision highp float;in vec3 vColor;out vec4 outColor;\nvoid main(){outColor=vec4(vColor,1.);}";
export declare const PRESENT_FRAGMENT = "#version 300 es\nprecision highp float;in vec2 vUV;out vec4 outColor;uniform sampler2D uSource;\nvec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}\nvec3 srgb(vec3 x){return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));}\nvoid main(){vec4 c=texture(uSource,vUV);outColor=vec4(srgb(tone(max(c.rgb+vec3(.035,.055,.075)*(1.-c.a),vec3(0.)))),1.);}";
export declare function program(gl: WebGL2RenderingContext, vertex: string, fragment: string): WebGLProgram;
export declare function perspective(fov: number, aspect: number, near: number, far: number): Mat;
export declare function worldVP(eye: V3, center: V3, aspect: number, fov?: number): Mat;
export declare function mapVP(extent: readonly [number, number]): Mat;
interface Mesh {
    vao: WebGLVertexArrayObject;
    buffer: WebGLBuffer;
    count: number;
    capacity: number;
}
export interface NativeChunk {
    readonly surface: Mesh;
    readonly vegetation: WebGLBuffer;
    readonly trees: number;
}
export declare class NativeWorld {
    private readonly gl;
    private readonly payload;
    private readonly pipeline;
    private readonly vp;
    private readonly tree;
    private readonly roads;
    private readonly map;
    private readonly markerGeometry;
    private coverage;
    private readonly activeChunks;
    private roadMesh;
    private mapMesh;
    private markerMesh;
    private roadRevision;
    private markerRevision;
    private readonly treeKeys;
    constructor(gl: WebGL2RenderingContext, payload: DistrictPayload, markerCapacity: number);
    private mesh;
    private destroyMesh;
    private check;
    create(choice: ChunkChoice): NativeChunk;
    destroy(value: NativeChunk): void;
    /** Patch only within allocated mesh storage. Caller owns edit revision and bounds updates. */
    upload(value: NativeChunk, offset: number, data: Float32Array): void;
    private begin;
    private draw;
    private syncRoads;
    world(target: NativeTarget, stream: WorldStreaming<NativeChunk>, topology: Topology, eye: V3, center: V3): void;
    navigation(target: NativeTarget, t: Topology, markers: MarkerPool): void;
    dispose(): void;
}
export {};
