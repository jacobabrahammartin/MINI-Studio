// Reference laboratory, analytic studio illumination; not a certified glTF PBR implementation.
export const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUv;
layout(location=3) in mat4 aModel;
uniform mat4 uVP;
out vec3 vP;out vec3 vN;out vec2 vUV;
void main(){vec4 p=aModel*vec4(aPosition,1.);vP=p.xyz;vN=transpose(inverse(mat3(aModel)))*aNormal;vUV=aUv;gl_Position=uVP*p;}`;
export const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vP;in vec3 vN;in vec2 vUV;out vec4 outColor;
uniform vec3 uEye;
uniform vec4 uBase;
uniform vec3 uEmissive;
uniform vec4 uSurface; // metallic, roughness, normal scale, AO strength
uniform vec4 uCoat; // clearcoat, roughness, transmission, cutoff
uniform int uAlphaMode;
uniform int uHasNormal;
uniform sampler2D uBaseMap,uMRMap,uNormalMap,uAOMap,uEmissionMap;
uniform mat3 uUv[5];
const float PI=3.14159265;
vec2 uv(int i){return (uUv[i]*vec3(vUV,1.)).xy;}
vec3 fresnel(float cosTheta,vec3 f0){return f0+(1.-f0)*pow(1.-clamp(cosTheta,0.,1.),5.);}
float Dggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/max(PI*d*d,.00001);}
float G1(float nx,float k){return nx/max(nx*(1.-k)+k,.00001);}
vec3 light(vec3 n,vec3 v,vec3 l,vec3 intensity,vec3 base,float metal,float rough,vec3 f0){vec3 h=normalize(v+l);float nl=max(dot(n,l),0.),nv=max(dot(n,v),.0001),nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);float a=rough*rough,k=(rough+1.)*(rough+1.)/8.;vec3 F=fresnel(vh,f0);vec3 spec=Dggx(nh,a)*G1(nv,k)*G1(nl,k)*F/max(4.*nv*nl,.0001);return ((1.-F)*(1.-metal)*base/PI+spec)*intensity*nl;}
// Analytic softboxes: broad continuous highlight lobes approximate a studio environment.
vec3 studio(vec3 r,float rough){float k=mix(100.,3.,rough);float a=exp((dot(r,normalize(vec3(-.65,.8,.75)))-1.)*k*.38);float b=exp((dot(r,normalize(vec3(.85,.25,.5)))-1.)*k*.55);float c=exp((dot(r,normalize(vec3(.05,-.9,.3)))-1.)*k*.24);float d=exp((dot(r,normalize(vec3(.1,.7,-.8)))-1.)*k*.30);return vec3(.065,.08,.105)+a*vec3(2.9,2.8,2.6)+b*vec3(1.4,1.65,2.0)+c*vec3(.50,.55,.65)+d*vec3(1.5,1.55,1.6);}
vec3 linearToSRGB(vec3 v){return mix(12.92*v,1.055*pow(max(v,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),v));}
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec4 base=uBase*texture(uBaseMap,uv(0));if(uAlphaMode==1&&base.a<uCoat.w)discard;vec3 geom=cross(dFdx(vP),dFdy(vP));vec3 n=length(vN)>.00001?normalize(vN)*(gl_FrontFacing?1.:-1.):normalize(geom);
if(uHasNormal==1){vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 s1=dFdx(uv(2)),s2=dFdy(uv(2));vec3 t=cross(p2,n)*s1.x+cross(n,p1)*s2.x;vec3 b=cross(p2,n)*s1.y+cross(n,p1)*s2.y;float m=max(dot(t,t),dot(b,b));if(m>1e-12){vec3 map=texture(uNormalMap,uv(2)).xyz*2.-1.;map.xy*=uSurface.z;n=normalize(mat3(t*inversesqrt(m),b*inversesqrt(m),n)*map);}}
vec3 v=normalize(uEye-vP);vec4 mr=texture(uMRMap,uv(1));float metal=clamp(uSurface.x*mr.b,0.,1.),rough=clamp(uSurface.y*mr.g,.055,1.);float ao=mix(1.,texture(uAOMap,uv(3)).r,uSurface.w);vec3 f0=mix(vec3(.04),base.rgb,metal);vec3 F=fresnel(max(dot(n,v),0.),f0);vec3 r=reflect(-v,n);vec3 diffuse=base.rgb*(1.-metal)*vec3(.32,.35,.40)*ao;vec3 spec=studio(r,rough)*F*mix(1.,.55,rough)*ao;
vec3 c=diffuse+spec+light(n,v,normalize(vec3(-.6,.9,1.)),vec3(2.5,2.35,2.15),base.rgb,metal,rough,f0)+light(n,v,normalize(vec3(.9,.25,.6)),vec3(.9,1.05,1.3),base.rgb,metal,rough,f0)+light(n,v,normalize(vec3(0.,.6,-1.)),vec3(.8),base.rgb,metal,rough,f0);
float cf=fresnel(max(dot(n,v),0.),vec3(.04)).r*uCoat.x;c=c*(1.-cf)+studio(r,max(uCoat.y,.06))*cf;c+=uEmissive*texture(uEmissionMap,uv(4)).rgb;
// Transmission is deliberately only a transparent optical proxy (no refraction).
float alpha=uAlphaMode==2?base.a:1.;alpha*=mix(1.,clamp(.10+F.r,.10,.55),uCoat.z);outColor=vec4(linearToSRGB(tone(c)),alpha);}`;
