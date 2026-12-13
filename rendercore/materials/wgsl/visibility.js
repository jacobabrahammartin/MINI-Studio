//#region Diagnostic deterministic compute visibility
// Two dispatches: parallel plane tests followed by serial stable compaction.
// This intentionally favors correctness over throughput. Do not promote to the driving path.
export const VISIBILITY_WGSL = /* wgsl */ `
struct Bounds { lo:vec4<f32>, hi:vec4<f32> };
struct Settings { planes:array<vec4<f32>,6>, args:vec4<u32> };
@group(0) @binding(0) var<uniform> config:Settings;
@group(0) @binding(1) var<storage,read> boxes:array<Bounds>;
@group(0) @binding(2) var<storage,read_write> marks:array<u32>;
@group(0) @binding(3) var<storage,read_write> visible:array<u32>;
@group(0) @binding(4) var<storage,read_write> indirect:array<u32>;
@compute @workgroup_size(64) fn mark(@builtin(global_invocation_id) id:vec3<u32>){
 let i=id.x;if(i>=config.args.x){return;}let b=boxes[i];var keep=1u;
 for(var j=0u;j<6u;j++){let p=config.planes[j];let far=select(b.lo.xyz,b.hi.xyz,p.xyz>=vec3<f32>(0.0));if(dot(p.xyz,far)+p.w<0.0){keep=0u;}}
 marks[i]=keep;
}
@compute @workgroup_size(1) fn compact(){var n=0u;for(var i=0u;i<config.args.x;i++){if(marks[i]==1u){visible[n]=i;n+=1u;}}
 indirect[0]=config.args.y;indirect[1]=n;indirect[2]=0u;indirect[3]=0u;indirect[4]=0u;
}`;
//#endregion
