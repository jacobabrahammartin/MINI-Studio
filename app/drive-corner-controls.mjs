import * as T from 'three';

//#region Physical corner layout and clear optical covers
const SIDES=Object.freeze(['Left','Right']);
const KEY='mini-studio.drive.pedal-side.v1';
export function readPedalSide(){try{return localStorage.getItem(KEY)==='Left'?'Left':'Right';}catch{return 'Right';}}
export function cornerCells(width,height,rowHeight,side){
 if(!SIDES.includes(side)||!(width>0&&height>0&&rowHeight>0))throw new RangeError('Invalid corner layout');
 const pad=Math.min(10,width*.025,rowHeight*.08),gap=Math.min(8,width*.018);
 const h=Math.max(1,Math.min(rowHeight-2*pad,height*.22)),w=Math.min(width*.175,h*.86);
 const pairW=2*w+gap,selectorW=Math.min(width*.22,h*1.06);
 const x=side==='Left'?pad:width-pad-pairW,gx=side==='Left'?width-pad-selectorW:pad;
 return {brake:{x,y:pad,w,h},throttle:{x:x+w+gap,y:pad,w,h},gear:{x:gx,y:pad,w:selectorW,h}};
}
function lensMaterial(){
 const m=new T.MeshPhysicalMaterial({name:'Clear instrument optical cover',color:0xf4faff,metalness:0,roughness:.055,transmission:0,transparent:true,opacity:.14,depthWrite:false,side:T.FrontSide,ior:1.46,clearcoat:.8,clearcoatRoughness:.04,envMapIntensity:.85});
 m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a *= (0.10 + 0.90 * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0));\n#include <opaque_fragment>');};
 m.customProgramCacheKey=()=> 'mini-clear-instrument-lens-v1';
 return m;
}
export function clearInstrumentLenses(root,resources){
 for(const name of ['Speedometer__OpticalLens','Tachometer__OpticalLens','Navigation__OpticalLens']){
  const node=root.getObjectByName(name);if(!node)continue;
  node.visible=true;
  node.traverse(o=>{if(!o.isMesh)return;const old=Array.isArray(o.material)?o.material:[o.material];const next=old.map(m=>{resources.ownedMaterials.add(m);const glass=lensMaterial();resources.ownedMaterials.add(glass);return glass;});o.material=Array.isArray(o.material)?next:next[0];o.renderOrder=20;});
 }
}
//#endregion
//#region Original donor controls, mechanical detents and captured pointers
const SPECS=Object.freeze([
 {id:'brake',file:'A03_Brake_Interactive.glb',pivot:'Brake_Pivot'},
 {id:'throttle',file:'A03_Accelerator_Interactive.glb',pivot:'Accelerator_Pivot'},
 {id:'gear',file:'C01_AutomaticGearSelector_Interactive.glb',pivot:'GearLeverPivot'}
]);
const clamp=v=>Math.max(0,Math.min(1,v));
const gearName=Object.freeze({'-1':'R',0:'N',1:'D',2:'P'});
const detents=Object.freeze({P:-18,R:-6,N:6,D:18});
export class DriveCornerControls{
 constructor(assets,disposeAsset,action,notify){
  this.assets=assets;this.disposeAsset=disposeAsset;this.action=action;this.notify=notify;this.root=new T.Group();this.root.name='DrivePhysicalCornerControls';this.side=readPedalSide();this.held=new Map();this.parts=new Map();this.cells=null;this.lastGear=null;this.active=true;this.last={brake:0,throttle:0};this.axis=new T.Vector3(1,0,0);this.q=new T.Quaternion();this.originalMaterials=[];
  SPECS.forEach((spec,i)=>{
   const asset=assets[i],pivot=asset.scene.getObjectByName(spec.pivot);if(!pivot)throw Error('Missing donor pivot '+spec.pivot);
   const group=new T.Group();group.name='DriveCorner_'+spec.id;group.add(asset.scene);
   if(spec.id==='gear')asset.scene.rotation.x=.12;
   asset.scene.updateMatrixWorld(true);
   const box=new T.Box3().setFromObject(asset.scene),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());if(box.isEmpty())throw Error('Empty donor control '+spec.id);
   const indicators={};if(spec.id==='gear')for(const name of ['P','R','N','D']){const mesh=asset.scene.getObjectByName('GearStatus_'+name);if(mesh?.isMesh){this.originalMaterials.push(mesh.material);mesh.material=mesh.material.clone();indicators[name]=mesh.material;}}
   this.parts.set(spec.id,{group,pivot,rest:pivot.quaternion.clone(),center,size,indicators});this.root.add(group);
  });
 }
 static async load(loader,disposeAsset,action,notify){
  const results=await Promise.allSettled(SPECS.map(s=>loader.loadAsync('./assets/'+s.file)));
  const assets=results.filter(r=>r.status==='fulfilled').map(r=>r.value);
  try{if(assets.length!==SPECS.length)throw Error('Physical driving control asset unavailable');return new DriveCornerControls(assets,disposeAsset,action,notify);}catch(e){assets.forEach(a=>disposeAsset(a));throw e;}
 }
 fit(camera,width,height,fitBox){
  const unit=(camera.top-camera.bottom)/height,left=camera.position.x+camera.left,bottom=camera.position.y+camera.bottom;
  const row=Math.min(height*.26,Math.max(height*.16,(fitBox.min.y-bottom)/unit));this.cells=cornerCells(width,height,row,this.side);
  // Use a common uniform scale for both pedals, preserving their relative donor proportions.
  const scaleFor=(id,p)=>{const c=this.cells[id];return Math.min(c.w*unit*.9/Math.max(p.size.x,1e-6),c.h*unit*.91/Math.max(p.size.y,1e-6));};
  const pedalScale=Math.min(scaleFor('brake',this.parts.get('brake')),scaleFor('throttle',this.parts.get('throttle')));
  for(const [id,p] of this.parts){const c=this.cells[id],f=id==='gear'?scaleFor(id,p):pedalScale;p.group.scale.setScalar(f);p.group.position.set(left+(c.x+c.w/2)*unit-p.center.x*f,bottom+(c.y+c.h/2)*unit-p.center.y*f,fitBox.max.z+.15-p.center.z*f);}
  this.root.updateMatrixWorld(true);
 }
 setSide(side){if(!SIDES.includes(side))throw new RangeError('Unknown pedal side');this.releaseAll();this.side=side;try{localStorage.setItem(KEY,side);}catch{}this.notify();}
 setVisible(visible){if(this.active===visible)return;this.active=visible;this.root.visible=visible;if(!visible)this.releaseAll();}
 hit(x,y){if(!this.active||!this.cells)return null;for(const [id,c] of Object.entries(this.cells))if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h)return id;return null;}
 down(id,x,y){const part=this.hit(x,y);if(!part||this.held.has(id))return false;this.held.set(id,{part,x,y});if(part!=='gear'){const result=this.action('pedal:'+part,1);if(result?.status==='rejected'){this.held.delete(id);return true;}this.samplePedal(part,1);}return true;}
 up(id,cancel=false,x=NaN,y=NaN){const h=this.held.get(id);if(!h)return false;this.held.delete(id);if(h.part==='gear'){if(!cancel&&Math.hypot(x-h.x,y-h.y)<=14)this.action('gear.select');}else if(![...this.held.values()].some(v=>v.part===h.part)){this.action('pedal:'+h.part,0);this.samplePedal(h.part,0);}return true;}
 owns(id){return this.held.has(id);}
 samplePedal(id,value){const v=clamp(value);if(this.last[id]===v)return;this.last[id]=v;const p=this.parts.get(id);p.pivot.quaternion.copy(p.rest).multiply(this.q.setFromAxisAngle(this.axis,-16*Math.PI/180*v));this.notify();}
 sync(input,gear){for(const id of ['brake','throttle'])this.samplePedal(id,Number(input?.[id])||0);const name=gearName[gear];if(!name||name===this.lastGear)return;this.lastGear=name;const p=this.parts.get('gear');p.pivot.quaternion.copy(p.rest).multiply(this.q.setFromAxisAngle(this.axis,detents[name]*Math.PI/180));for(const [g,m] of Object.entries(p.indicators)){m.color?.setHex(g===name?0xffb236:0x59616b);m.emissive?.setHex(g===name?0xff8d15:0x000000);m.emissiveIntensity=g===name?1:0;}}
 releaseAll(){[...this.held.keys()].forEach(id=>this.up(id,true));}
 dispose(){this.releaseAll();this.root.removeFromParent();this.assets.forEach((a,i)=>this.disposeAsset(a,i===2?this.originalMaterials:[]));this.parts.clear();}
}
//#endregion
