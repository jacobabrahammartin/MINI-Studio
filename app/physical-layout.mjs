import * as T from 'three';
//#region Original mesh-derived layout and aperture projection
export const nameOf=(o,gltf)=>gltf?.parser?.json?.nodes?.[gltf.parser.associations.get(o)?.nodes]?.name??o.name;
export function meshBounds(root,gltf,match){const box=new T.Box3();root.updateMatrixWorld(true);root.traverse(o=>{if(match(nameOf(o,gltf),o))box.union(new T.Box3().setFromObject(o));});return box;}
export function projectBounds(box,camera,width,height,inset=0){if(box.isEmpty())return null;camera.updateMatrixWorld(true);const min=new T.Vector2(Infinity,Infinity),max=new T.Vector2(-Infinity,-Infinity),v=new T.Vector3();for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){v.set(x,y,z).project(camera);min.min(v);max.max(v);}const l=Math.max(0,Math.min(width,(min.x+1)*width/2+inset)),r=Math.max(0,Math.min(width,(max.x+1)*width/2-inset)),b=Math.max(0,Math.min(height,(min.y+1)*height/2+inset)),t=Math.max(0,Math.min(height,(max.y+1)*height/2-inset));return r-l>1&&t-b>1?{x:l,y:b,w:r-l,h:t-b}:null;}
//#region Shared physical workspace navigation dock contract
const NAVIGATION_EDGES=Object.freeze({Mechanics:'top',Creator:'top'});
const EDGE_DIRECTION=Object.freeze({top:-1,bottom:1});
export const navigationEdge=workspace=>NAVIGATION_EDGES[workspace]??'bottom';
export function placeWorkspaceNavigation(root,camera,edge){
 const span=camera.right-camera.left,height=camera.top-camera.bottom;
 const scale=Math.min(span/.876,height*.10/.076);
 root.scale.setScalar(scale);
 root.position.set(camera.position.x,camera.position.y+camera[edge]+EDGE_DIRECTION[edge]*.044*scale,0);
 root.updateMatrixWorld(true);
}
//#endregion
export function fitPhysical(root,camera,aspect,footer=0,restBounds=null,edge='bottom'){root.updateMatrixWorld(true);const b=restBounds?.clone()??new T.Box3();if(!restBounds)root.traverseVisible(o=>{if(o.isMesh)b.union(new T.Box3().setFromObject(o));});const size=b.getSize(new T.Vector3()),center=b.getCenter(new T.Vector3());if(b.isEmpty())throw Error('Empty physical assembly');const half=Math.max(size.y/2/(1-footer),size.x/2/aspect)*1.025;center.y-=half*footer*EDGE_DIRECTION[edge];camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.position.set(center.x,center.y,center.z+Math.max(2,size.z*4));camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);return b;}
// Original P14 stable perimeter fit (donor WorldHost.fit).
export function fitWorld(root,camera,aspect){const b=new T.Box3(),part=new T.Box3();root.updateMatrixWorld(true);['ViewportFrame','HeaderDock','CategoryDock','ToolRail','MiniMapDock'].forEach(name=>{const o=root.getObjectByName(name);if(o)b.union(part.setFromObject(o,true));});if(b.isEmpty())throw Error('Missing World perimeter');const size=b.getSize(new T.Vector3()),center=b.getCenter(new T.Vector3()),height=Math.max(size.y,size.x/aspect)*1.035;camera.position.set(0,0,3);camera.quaternion.identity();camera.left=center.x-height*aspect/2;camera.right=center.x+height*aspect/2;camera.top=center.y+height/2;camera.bottom=center.y-height/2;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);return b;}
export function sceneAperture({root,gltf,workspace,world,camera,width,height}){const full={x:0,y:0,w:width,h:height};if(!root)return null;if(workspace==='World'){const f=world.framing();if(f.availability==='Occluded')return null;const b=f.bounds;return projectBounds(new T.Box3(new T.Vector3(b.left,b.bottom,0),new T.Vector3(b.right,b.top,0)),camera,width,height,0);}
 if(workspace==='Home')return projectBounds(meshBounds(root,gltf,n=>n==='HS10_PortalRim__EmissiveBluePortalRing'),camera,width,height,3);
 if(workspace==='Creator'||workspace==='Mechanics')return projectBounds(meshBounds(root,gltf,n=>n==='ViewportFrame__OpenStructuralFrame'),camera,width,height,4);
 // Drive is a full road view with original camera-space docks overlaid, not a second viewport.
 return full;}
//#endregion
//#region Reuse original Home component meshes in portrait (uniform scale only)
export function reflowHomePortrait(gltf){const root=gltf.scene,source=root.children[0];root.updateMatrixWorld(true);const groups=new Map();const key=n=>/^HS17_Tab_(\w+)__/.exec(n)?.[1]??(/^HS(?:07|08|09|10|13|14|19|20|21|23|24)_/.test(n)?'portal':/^HS26_/.test(n)?'emblem':/^HS22_/.test(n)?'title':/^HS18_Menu/.test(n)?'menu':/^HS18_Settings/.test(n)?'settings':'landscape-only');for(const o of [...source.children]){const k=key(nameOf(o,gltf));if(!groups.has(k)){const g=new T.Group();g.name='Portrait_'+k;root.add(g);groups.set(k,g);}groups.get(k).attach(o);}const place=(k,x,y,w,h)=>{const g=groups.get(k);if(!g)return;const b=new T.Box3().setFromObject(g),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());const f=Math.min(w/Math.max(s.x,1e-5),h/Math.max(s.y,1e-5));g.scale.setScalar(f);g.position.set(x-c.x*f,y-c.y*f,-c.z*f);};groups.get('landscape-only').visible=false;groups.get('DEV').visible=false;place('portal',0,-.10,.82,.91);place('emblem',0,.64,.25,.12);place('title',0,.51,.55,.07);place('menu',-.35,.62,.09,.09);place('settings',.35,.62,.09,.09);['HOME','CREATE','MECH','WORLD','DRIVE'].forEach((k,i)=>place(k,(i-2)*.159,.38,.151,.104));root.updateMatrixWorld(true);return groups;}
//#endregion
