//#region WGSL port of the premium reference PBR equations, independent opaque/mask subset
// CPU packs frame as mat4 + vec4 (80 bytes), material as 15 vec4 (240 bytes).
export const PREMIUM_WGSL = /* wgsl */ `
struct Frame { vp:mat4x4<f32>, eye:vec4<f32> };
struct Material { base:vec4<f32>, surface:vec4<f32>, coat:vec4<f32>, emission:vec4<f32>, flags:vec4<f32>, uv:array<vec4<f32>,10> };
@group(0) @binding(0) var<uniform> frame:Frame;
@group(0) @binding(1) var studioSpecular:texture_2d<f32>;
@group(0) @binding(2) var studioDiffuse:texture_2d<f32>;
@group(0) @binding(3) var brdf:texture_2d<f32>;
@group(0) @binding(4) var envSampler:sampler;
@group(0) @binding(5) var brdfSampler:sampler;
@group(1) @binding(0) var<uniform> mat:Material;
@group(1) @binding(1) var baseMap:texture_2d<f32>;
@group(1) @binding(2) var baseSampler:sampler;
@group(1) @binding(3) var mrMap:texture_2d<f32>;
@group(1) @binding(4) var mrSampler:sampler;
@group(1) @binding(5) var normalMap:texture_2d<f32>;
@group(1) @binding(6) var normalSampler:sampler;
@group(1) @binding(7) var aoMap:texture_2d<f32>;
@group(1) @binding(8) var aoSampler:sampler;
@group(1) @binding(9) var emissionMap:texture_2d<f32>;
@group(1) @binding(10) var emissionSampler:sampler;
struct VertexOut { @builtin(position) position:vec4<f32>, @location(0) p:vec3<f32>, @location(1) n:vec3<f32>, @location(2) uv:vec2<f32> };
@vertex fn vs(@location(0) pos:vec3<f32>,@location(1) normal:vec3<f32>,@location(2) uv:vec2<f32>,@location(3) m0:vec4<f32>,@location(4) m1:vec4<f32>,@location(5) m2:vec4<f32>,@location(6) m3:vec4<f32>)->VertexOut {
 let model=mat4x4<f32>(m0,m1,m2,m3);let p=model*vec4<f32>(pos,1.0);
 let c0=cross(m1.xyz,m2.xyz);let c1=cross(m2.xyz,m0.xyz);let c2=cross(m0.xyz,m1.xyz);
 let n=(mat3x3<f32>(c0,c1,c2)*normal)/dot(m0.xyz,c0);
 return VertexOut(frame.vp*p,p.xyz,n,uv);
}
const PI:f32=3.141592653589793;
fn uvAt(uv:vec2<f32>,i:u32)->vec2<f32>{let p=vec3<f32>(uv,1.0);return vec2<f32>(dot(mat.uv[2u*i].xyz,p),dot(mat.uv[2u*i+1u].xyz,p));}
fn fresnel(c:f32,f0:vec3<f32>)->vec3<f32>{return f0+(vec3<f32>(1.0)-f0)*pow(1.0-clamp(c,0.0,1.0),5.0);}
fn dggx(nh:f32,a:f32)->f32{let a2=a*a;let d=nh*nh*(a2-1.0)+1.0;return a2/max(PI*d*d,0.00001);}
fn g1(nx:f32,k:f32)->f32{return nx/max(nx*(1.0-k)+k,0.00001);}
fn light(n:vec3<f32>,v:vec3<f32>,l:vec3<f32>,intensity:vec3<f32>,base:vec3<f32>,metal:f32,rough:f32,f0:vec3<f32>)->vec3<f32>{
 let h=normalize(v+l);let nl=max(dot(n,l),0.0);let nv=max(dot(n,v),0.0001);let nh=max(dot(n,h),0.0);let vh=max(dot(v,h),0.0);let a=rough*rough;let k=(rough+1.0)*(rough+1.0)/8.0;let f=fresnel(vh,f0);let spec=dggx(nh,a)*g1(nv,k)*g1(nl,k)*f/max(4.0*nv*nl,0.0001);return ((vec3<f32>(1.0)-f)*(1.0-metal)*base/PI+spec)*intensity*nl;
}
fn envUV(d:vec3<f32>)->vec2<f32>{return vec2<f32>(atan2(d.z,d.x)/(2.0*PI)+0.5,asin(clamp(d.y,-1.0,1.0))/PI+0.5);}
fn envBRDF(r:vec3<f32>,rough:f32,nv:f32,f0:vec3<f32>)->vec3<f32>{let ab=textureSampleLevel(brdf,brdfSampler,vec2<f32>(clamp(nv,0.0,1.0),rough),0.0).rg;return textureSampleLevel(studioSpecular,envSampler,envUV(r),clamp(rough,0.0,1.0)*7.0).rgb*(f0*ab.x+ab.y);}
@fragment fn fs(input:VertexOut,@builtin(front_facing) front:bool)->@location(0) vec4<f32>{
 // All implicit-derivative samples and derivatives precede data-dependent branching/discard.
 let base=mat.base*textureSample(baseMap,baseSampler,uvAt(input.uv,0u));let mr=textureSample(mrMap,mrSampler,uvAt(input.uv,1u));
 let nuv=uvAt(input.uv,2u);let nm=textureSample(normalMap,normalSampler,nuv).xyz*2.0-vec3<f32>(1.0);
 let ao=mix(1.0,textureSample(aoMap,aoSampler,uvAt(input.uv,3u)).r,mat.surface.w);let emission=textureSample(emissionMap,emissionSampler,uvAt(input.uv,4u)).rgb;
 let p1=dpdx(input.p);let p2=-dpdy(input.p);let s1=dpdx(nuv);let s2=-dpdy(nuv);
 var n=normalize(cross(p1,p2));if(length(input.n)>0.00001){n=normalize(input.n)*select(-1.0,1.0,front);}
 let t=cross(p2,n)*s1.x+cross(n,p1)*s2.x;let b=cross(p2,n)*s1.y+cross(n,p1)*s2.y;let scale=max(dot(t,t),dot(b,b));
 if(mat.flags.y>0.5 && scale>0.000000000001){let q=inverseSqrt(scale);n=normalize(mat3x3<f32>(t*q,b*q,n)*vec3<f32>(nm.xy*mat.surface.z,nm.z));}
 let v=normalize(frame.eye.xyz-input.p);let metal=clamp(mat.surface.x*mr.b,0.0,1.0);let rough=clamp(mat.surface.y*mr.g,0.055,1.0);let f0=mix(vec3<f32>(0.04),base.rgb,metal);let nv=max(dot(n,v),0.0001);let f=fresnel(nv,f0);let r=reflect(-v,n);
 let diffuse=base.rgb*(1.0-metal)*(vec3<f32>(1.0)-f)*textureSampleLevel(studioDiffuse,envSampler,envUV(n),0.0).rgb*ao;let spec=envBRDF(r,rough,nv,f0)*ao;
 var c=diffuse+spec+light(n,v,normalize(vec3<f32>(-0.6,0.9,1.0)),vec3<f32>(2.5,2.35,2.15),base.rgb,metal,rough,f0)+light(n,v,normalize(vec3<f32>(0.9,0.25,0.6)),vec3<f32>(0.9,1.05,1.3),base.rgb,metal,rough,f0)+light(n,v,normalize(vec3<f32>(0.0,0.6,-1.0)),vec3<f32>(0.8),base.rgb,metal,rough,f0);
 let coat=clamp(mat.coat.x,0.0,1.0);let cf=fresnel(nv,vec3<f32>(0.04)).r*coat;let cr=clamp(mat.coat.y,0.055,1.0);c=c*(1.0-cf)*(1.0-cf)+coat*(envBRDF(r,cr,nv,vec3<f32>(0.04))+light(n,v,normalize(vec3<f32>(-0.6,0.9,1.0)),vec3<f32>(2.5,2.35,2.15),vec3<f32>(0.0),1.0,cr,vec3<f32>(0.04)));c+=mat.emission.rgb*emission;
 if(mat.flags.x>0.5 && base.a<mat.coat.w){discard;}
 return vec4<f32>(max(c,vec3<f32>(0.0)),1.0);
}`;
export const COMPOSITE_WGSL = /* wgsl */ `
@group(0) @binding(0) var world:texture_2d<f32>;
@group(0) @binding(1) var ui:texture_2d<f32>;
@group(0) @binding(2) var linearSampler:sampler;
struct Output{@builtin(position) p:vec4<f32>,@location(0) uv:vec2<f32>};
@vertex fn vs(@builtin(vertex_index) i:u32)->Output{let p=vec2<f32>(f32((i<<1u)&2u),f32(i&2u));return Output(vec4<f32>(p.x*2.0-1.0,1.0-p.y*2.0,0.0,1.0),p);}
fn tone(x:vec3<f32>)->vec3<f32>{return clamp((x*(2.51*x+vec3<f32>(0.03)))/(x*(2.43*x+vec3<f32>(0.59))+vec3<f32>(0.14)),vec3<f32>(0.0),vec3<f32>(1.0));}
fn srgb(x:vec3<f32>)->vec3<f32>{return select(12.92*x,1.055*pow(max(x,vec3<f32>(0.0)),vec3<f32>(1.0/2.4))-vec3<f32>(0.055),x>=vec3<f32>(0.0031308));}
@fragment fn fs(input:Output)->@location(0) vec4<f32>{let a=textureSample(ui,linearSampler,input.uv);let c=max(a.rgb+textureSample(world,linearSampler,input.uv).rgb*(1.0-clamp(a.a,0.0,1.0)),vec3<f32>(0.0));return vec4<f32>(srgb(tone(c)),1.0);}`;
//#endregion
