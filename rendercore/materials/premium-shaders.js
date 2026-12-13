import { VERTEX, FRAGMENT } from '../shaders.js';
//#region Opt-in shader variant; legacy source untouched
export const PREMIUM_VERTEX = VERTEX;
const ibl = `uniform sampler2D uStudioSpecular,uStudioDiffuse,uBRDF;
uniform int uLinearOutput;
vec2 envUV(vec3 d){return vec2(atan(d.z,d.x)/(2.*PI)+.5,asin(clamp(d.y,-1.,1.))/PI+.5);}
vec3 envSpec(vec3 r,float rough){return textureLod(uStudioSpecular,envUV(r),clamp(rough,0.,1.)*7.).rgb;}
vec3 envDiffuse(vec3 n){return texture(uStudioDiffuse,envUV(n)).rgb;}
vec3 envBRDF(vec3 r,float rough,float nv,vec3 f0){vec2 ab=texture(uBRDF,vec2(clamp(nv,0.,1.),rough)).rg;return envSpec(r,rough)*(f0*ab.x+ab.y);}
`;
function replaceExactly(source, find, replacement) {
    if (source.split(find).length !== 2)
        throw Error('Legacy shader revision changed; review premium variant');
    return source.replace(find, replacement);
}
let shader = replaceExactly(FRAGMENT, 'const float PI=3.14159265;', 'const float PI=3.14159265;\n' + ibl);
shader = replaceExactly(shader, 'vec3 diffuse=base.rgb*(1.-metal)*vec3(.32,.35,.40)*ao;vec3 spec=studio(r,rough)*F*mix(1.,.55,rough)*ao;', 'float nv=max(dot(n,v),.0001);vec3 diffuse=base.rgb*(1.-metal)*(1.-F)*envDiffuse(n)*ao;vec3 spec=envBRDF(r,rough,nv,f0)*ao;');
shader = replaceExactly(shader, 'float cf=fresnel(max(dot(n,v),0.),vec3(.04)).r*uCoat.x;c=c*(1.-cf)+studio(r,max(uCoat.y,.06))*cf;', 'float coat=clamp(uCoat.x,0.,1.);float cf=fresnel(nv,vec3(.04)).r*coat;float cr=clamp(uCoat.y,.055,1.);c=c*(1.-cf)*(1.-cf)+coat*(envBRDF(r,cr,nv,vec3(.04))+light(n,v,normalize(vec3(-.6,.9,1.)),vec3(2.5,2.35,2.15),vec3(0.),1.,cr,vec3(.04)));');
shader = replaceExactly(shader, 'outColor=vec4(linearToSRGB(tone(c)),alpha);', 'outColor=vec4(uLinearOutput==1?c:linearToSRGB(tone(c)),alpha);');
export const PREMIUM_FRAGMENT = shader;
//#endregion
