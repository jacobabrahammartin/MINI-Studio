import { compileGraph } from '../graph/index.js';
//#region Independent overlay contract: no cross-domain depth promises
export function premiumGraph(world, ui, mode) {
    if (mode !== 'overlay')
        throw Error('Shared-depth scenes must use the existing unified host pass');
    const spec = (e, depth) => ({ ...e, format: 'rgba16f', depth, samples: 1 });
    const graph = { resources: [{ id: 'world', kind: 'transient', target: spec(world, 'depth24-stencil8') }, { id: 'interface', kind: 'persistent', target: spec(ui, 'depth24-stencil8') }, { id: 'screen', kind: 'external-output' }], passes: [
            { id: 'world', reads: [], writes: ['world'], policy: 'always' },
            { id: 'interface', reads: [], writes: ['interface'], policy: 'revision', revisions: ['geometry', 'pose', 'camera', 'lighting', 'materials', 'viewport', 'quality'] },
            { id: 'composite', reads: ['world', 'interface'], writes: ['screen'], policy: 'always' }
        ] };
    return compileGraph(graph);
}
/** Both inputs are linear; interface is premultiplied. Output is encoded exactly once. */
export const COMPOSITE_VERTEX = `#version 300 es
precision highp float;
out vec2 vUV;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vUV=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
export const COMPOSITE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUV;out vec4 outColor;
uniform sampler2D uWorld,uInterface;
vec3 srgb(vec3 x){return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));}
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec4 ui=texture(uInterface,vUV);vec3 c=max(ui.rgb+texture(uWorld,vUV).rgb*(1.-clamp(ui.a,0.,1.)),vec3(0.));outColor=vec4(srgb(tone(c)),1.);}`;
//#endregion
