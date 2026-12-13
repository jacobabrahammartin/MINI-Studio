import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// #region Shared immutable resource cache (owned by the session, not the orientation)
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const finite=(n,fallback=0)=>Number.isFinite(n)?n:fallback;
const requireNode=(root,name)=>{const n=root.getObjectByName(name);if(!n)throw Error(`Missing cockpit node: ${name}`);return n;};
const glyphName=c=>'Glyph_'+({'+':'Plus','-':'Minus','.':'Decimal'}[c]??c);
export class CockpitResources {
  constructor(base='./'){this.base=base;this.loader=new GLTFLoader();this.geometry=new Map();this.glyphs=new Map();this.assets=new Map();this.models=new Set();this.ownedGeometry=new Set();this.ownedMaterials=new Set();this.ownedTextures=new Set();this.disposed=false;this.reused=0;}
  async init(){
    if(this.disposed)throw Error('Disposed resources');
    this.initializing??=this.#initialize();return this.initializing;
  }
  async #initialize(){
    const get=n=>fetch(this.base+n).then(r=>{if(!r.ok)throw Error(n);return r.json();});
    const [registry,info,optical,numeric,letters,metrics]=await Promise.all([get('resource_registry.json'),get('information_binding_contract.json'),get('optical_binding_contract.json'),this.loader.loadAsync(this.base+'Shared_Dynamic_Glyph_Library.glb'),this.loader.loadAsync(this.base+'Shared_Text_Extension_P08.glb'),get('text_metrics.json')]);
    this.registry=registry;this.info=info;this.optical=optical;
    this.#collect(numeric.scene);this.#collect(letters.scene);
    const add=(c,root,name)=>{const mesh=requireNode(root,name);if(!mesh.isMesh)throw Error(name);const g=mesh.geometry.clone();g.computeBoundingBox();const b=g.boundingBox;const cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2;g.translate(-cx,-cy,-b.min.z);g.computeBoundingBox();const w=b.max.x-b.min.x,h=b.max.y-b.min.y;this.ownedGeometry.add(g);this.glyphs.set(c,{geometry:g,width:w,height:h,capHeight:h,baselineOffset:h/2});};
    for(const c of '0123456789DNRP+-.')add(c,numeric.scene,glyphName(c));
    for(const [c,m] of Object.entries(metrics)){add(c,letters.scene,m.node);const g=this.glyphs.get(c);g.capHeight=metrics.A.height;g.baselineOffset=m.baseline_offset;}
    this.glyphs.set(' ',{geometry:null,width:.009,height:.03,capHeight:.03,baselineOffset:0});
  }
  #collect(root){root.traverse(o=>{if(!o.isMesh)return;this.ownedGeometry.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){this.ownedMaterials.add(m);for(const v of Object.values(m))if(v?.isTexture)this.ownedTextures.add(v);}});}
  async load(orientation,quality='Master'){
    await this.init();if(this.disposed)throw Error('Disposed resources');const key=orientation+(quality==='Mobile'?'Mobile':'');
    if(!this.assets.has(key))this.assets.set(key,this.#load(key,orientation,quality).catch(e=>{this.assets.delete(key);throw e;}));
    return this.assets.get(key);
  }
  async #load(key,orientation,quality){
    const gltf=await this.loader.loadAsync(this.base+`Drive_${orientation}_${quality}_P08.glb`);this.#collect(gltf.scene);
    const index=this.registry[key].geometry_keys;
    for(const [name,keys] of Object.entries(index)){
      const node=requireNode(gltf.scene,name);const meshes=node.isMesh?[node]:node.children.filter(x=>x.isMesh);
      if(meshes.length!==keys.length)throw Error(`Primitive mismatch ${name}: ${meshes.length}/${keys.length}`);
      meshes.forEach((m,i)=>{const existing=this.geometry.get(keys[i]);if(existing){if(existing!==m.geometry){m.geometry=existing;this.reused++;}}else this.geometry.set(keys[i],m.geometry);});
    }
    const model=new CockpitP08(gltf,this,orientation);this.models.add(model);return model;
  }
  dispose(){if(this.disposed)return;this.disposed=true;for(const m of this.models)m.root.removeFromParent();for(const g of this.ownedGeometry)g.dispose();for(const m of this.ownedMaterials)m.dispose();for(const t of this.ownedTextures)t.dispose();this.assets.clear();this.geometry.clear();this.models.clear();}
}
// #endregion

// #region Fixed-capacity physical glyph fields; no runtime tessellation
function localBounds(nodes){const bounds=new THREE.Box3();nodes.forEach(n=>{n.geometry.computeBoundingBox();n.updateMatrix();bounds.union(n.geometry.boundingBox.clone().applyMatrix4(n.matrix));});return bounds;}
class GlyphField {
  constructor(root,resources,names,capacity,{width,height,material,baseline=false}={}){
    const originals=names.map(n=>requireNode(root,n));const parent=originals[0].parent;this.resources=resources;this.last=null;this.baseline=baseline;
    if(originals.some(n=>n.parent!==parent||!n.isMesh))throw Error(`Invalid field ${names[0]}`);
    const b=localBounds(originals);this.center=b.getCenter(new THREE.Vector3());this.z=b.min.z;this.width=width??b.max.x-b.min.x;this.height=height??b.max.y-b.min.y;this.slots=[];this.group=new THREE.Group();this.group.name='P08_Live_'+names[0];parent.add(this.group);originals.forEach(n=>n.visible=false);
    const fallback=resources.glyphs.get('0').geometry;const m=material??originals[0].material;
    for(let i=0;i<capacity;i++){const mesh=new THREE.Mesh(fallback,m);mesh.name=this.group.name+'_'+i;mesh.visible=false;this.group.add(mesh);this.slots.push(mesh);}
  }
  set(value){
    const s=Array.from(String(value)).slice(0,this.slots.length).map(c=>this.resources.glyphs.has(c)?c:'?').join('');if(s===this.last)return;this.last=s;
    const items=Array.from(s).map(c=>{const g=this.resources.glyphs.get(c);const ratio=c==='.'?.24:c==='+'||c==='-'?.65:c===' '?.42:1;const divisor=this.baseline&&c!=='.'&&c!=='+'&&c!=='-'?g.capHeight:g.height/ratio;const offset=this.baseline?(c==='.'?.12:c==='+'||c==='-'?.5:g.baselineOffset/g.capHeight):(c==='.'?-(1-ratio)/2:0);return {c,g,divisor,offset,advance:c===' '?.42:g.width/divisor};});
    const gap=.105,total=items.reduce((sum,a)=>sum+a.advance,0)+gap*Math.max(0,items.length-1);const visible=items.filter(a=>a.g.geometry);const minY=visible.length?Math.min(...visible.map(a=>a.offset-a.g.height/a.divisor/2)):0,maxY=visible.length?Math.max(...visible.map(a=>a.offset+a.g.height/a.divisor/2)):1;const h=Math.min(this.height/Math.max(.001,maxY-minY),this.width/Math.max(.001,total));let x=this.center.x-total*h/2;
    this.slots.forEach((m,i)=>{const a=items[i];m.visible=!!a?.g.geometry;if(!a)return;const w=a.advance*h;if(a.g.geometry){m.geometry=a.g.geometry;const f=h/a.divisor;m.scale.setScalar(f);m.position.set(x+w/2,this.center.y+(a.offset-(minY+maxY)/2)*h,this.z);}x+=w+gap*h;});
  }
}
// #endregion

// #region Runtime state and deterministic presentation sampling
const PREVIEW={speedKmh:82,rpm:3200,gear:'D4',fuel:.65,coolant:.625,steering:0,distanceKm:12.4,etaMinutes:18,elevationM:328,navigationKm:3.8,routeName:'Amalfi Coast Drive',vehicleName:'MINI Cooper S',driveMode:'Sport',headingDeg:0};
const MODE_COLORS={Sport:0xffa500,Green:0x22c55e,Normal:0xffffff,Winter:0x2ea8ff,'Off-Road':0xd4a35a};
const PRESENTATION={Expanded:[1,1,1],Essential:[0,1,1],WheelOnly:[0,0,1],Cinema:[0,0,0]};
export class CockpitP08 {
  constructor(gltf,resources,orientation){
    this.root=gltf.scene;this.gltf=gltf;this.resources=resources;this.orientation=orientation;this.state={...PREVIEW};this.last={};this.groups=['Header','Lower','Wheel'].map(x=>requireNode(this.root,'P08_'+x+'Dock'));this.root.updateMatrixWorld(true);this.rest=this.groups.map(n=>n.position.clone());this.motion=null;this.presentation='Expanded';
    const top=orientation==='Portrait'?.72:.60,bottom=orientation==='Portrait'?-.72:-.23;this.travel=this.groups.map((g,i)=>{const b=new THREE.Box3().setFromObject(g);return i===0?top-b.min.y+.035:bottom-b.max.y-.035;});
    const node=n=>requireNode(this.root,n);this.node=node;
    this.speedPivot=node('Speedometer__NeedlePivot');this.rpmPivot=node('Tachometer__NeedlePivot');this.wheel=node('SteeringWheel__SteeringRotationPivot');this.wheelRest=this.wheel.quaternion.clone();this.axis=new THREE.Vector3(0,0,1);this.q=new THREE.Quaternion();
    this.speed=new GlyphField(this.root,resources,['P05_Speedometer_Face__Speed_Digit_Tens','P05_Speedometer_Face__Speed_Digit_Ones'],3,{width:.056,height:.025});
    this.gearDirection=new GlyphField(this.root,resources,['P05_Gear_Glyphs__Gear_Direction_D'],1);this.gearNumber=new GlyphField(this.root,resources,['P05_Gear_Glyphs__Gear_Number_4'],1);
    this.fields={};for(const [name,c] of Object.entries(resources.info.fields[orientation])){const id=name.endsWith('_Name')?(name.includes('Route')?'routeName':'vehicleName'):name.endsWith('Distance')?'distanceKm':name.endsWith('ETA')?'etaMinutes':'elevationM';this.fields[id]=new GlyphField(this.root,resources,c.digit_nodes??[c.node],c.digit_nodes?7:42,{width:c.digit_nodes?undefined:c.field_width_m,height:c.digit_nodes?c.glyph_height_m:undefined,baseline:!c.digit_nodes});}
    this.navDistance=new GlyphField(this.root,resources,['P05_Navigation_Overlay__Nav_Distance_Preview'],9,{baseline:true});this.modeText=new GlyphField(this.root,resources,['P05_DriveMode_Pod__Mode_Sport_Text'],8,{baseline:true});this.modeFlag=node('P05_DriveMode_Pod__Mode_Flag');this.navMarker=node('P05_Navigation_Overlay__Nav_VehicleMarker');this.markerCenter=localBounds([this.navMarker]).getCenter(new THREE.Vector3());this.markerRest=this.navMarker.position.clone();this.markerTmp=new THREE.Vector3();
    this.aux=['Fuel','Coolant'].map((name,i)=>({name,marker:node(`P05_FuelCoolant_DualArc__${name}_Indicator`),center:new THREE.Vector3(0,i===0?.008:-.052,0),rest:i===0?.65:.625,segments:Array.from({length:5},(_,j)=>node(`P05_FuelCoolant_DualArc__${name}_Segment_0${j}`))}));
    this.mutable=[];const mutable=n=>{const m=n.material.clone();n.material=m;resources.ownedMaterials.add(m);this.mutable.push(m);return m;};
    this.modeRing=mutable(node('P05_DriveMode_Pod__Mode_Button_Emitter'));this.modeMaterial=mutable(this.modeFlag);this.modeText.slots.forEach(m=>m.material=this.modeMaterial);
    this.emitters=resources.optical[orientation].map(c=>mutable(node(c.emitter_node)));this.diffusers=resources.optical[orientation].map(c=>node(c.diffuser_node));this.diffuserMaterials=this.diffusers.map(mutable);this.fuelMaterials=this.aux[0].segments.map(mutable);
    this.mapSurface=node('Navigation__Navigation_DisplaySurface');this.mapMaterial=mutable(this.mapSurface);this.navMarkerRest=this.navMarker.quaternion.clone();
    this.headerRings={};for(const label of ['Drive','World','Camera','Manual','Auto','Settings']){const g=node('Header_'+label);const ring=g.children.find(x=>x.name.endsWith('StateLightRing'));if(ring?.isMesh)this.headerRings[label]=mutable(ring);}
    this.horn=node('SteeringWheel__HornPivot');this.hornRest=this.horn.position.clone();this.hornMotion=null;this.hornClip=gltf.animations.find(a=>a.name==='SteeringWheel__HornPivot_PressRelease');this.hornInterp=this.hornClip?.tracks[0]?.createInterpolant();
    this.setTelemetry(PREVIEW);
  }
  setTelemetry(patch){
    const s=this.state;for(const [k,v] of Object.entries(patch)){if(Object.hasOwn(PREVIEW,k)&&typeof v===typeof PREVIEW[k]&&(typeof v!=='number'||Number.isFinite(v)))s[k]=v;}
    const changed=(k,fn)=>{if(s[k]!==this.last[k]){this.last[k]=s[k];fn(s[k]);}};
    changed('speedKmh',v=>{v=clamp(v,0,240);this.speedPivot.quaternion.setFromAxisAngle(this.axis,(120-v)*Math.PI/180);this.speed.set(Math.round(v));});
    changed('rpm',v=>this.rpmPivot.quaternion.setFromAxisAngle(this.axis,(120-240*clamp(v,0,8000)/8000)*Math.PI/180));
    changed('gear',v=>{const m=/^(D)([1-8])?$|^([NRP])$/.exec(v);this.gearDirection.set(m?.[1]??m?.[3]??'N');this.gearNumber.set(m?.[2]??'');});
    changed('steering',v=>this.wheel.quaternion.copy(this.wheelRest).multiply(this.q.setFromAxisAngle(this.axis,clamp(v,-1,1)*Math.PI/2)));
    for(const a of this.aux){const k=a.name==='Fuel'?'fuel':'coolant';changed(k,v=>{v=clamp(v,0,1);const angle=(a.rest-v)*120*Math.PI/180;a.marker.quaternion.setFromAxisAngle(this.axis,angle);a.marker.position.copy(a.center).sub(this.markerTmp.copy(a.center).applyQuaternion(a.marker.quaternion));if(k==='fuel'){this.fuelMaterials.forEach((m,i)=>{const on=i<Math.ceil(v*5);m.color.setHex(on?0xffa41b:0x45484e);m.emissive?.setHex(on?0xff8a00:0x000000);m.emissiveIntensity=on?1:0;});}});}
    changed('distanceKm',v=>this.fields.distanceKm.set(clamp(v,0,99999).toFixed(1)));changed('etaMinutes',v=>this.fields.etaMinutes.set(Math.round(clamp(v,0,99999))));changed('elevationM',v=>{v=Math.round(clamp(v,-99999,99999));this.fields.elevationM.set((v>=0?'+':'')+v);});
    changed('routeName',v=>this.fields.routeName.set(v));changed('vehicleName',v=>this.fields.vehicleName.set(v));changed('navigationKm',v=>this.navDistance.set(clamp(v,0,9999).toFixed(1)+' km'));
    changed('headingDeg',v=>{this.navMarker.quaternion.copy(this.navMarkerRest).multiply(this.q.setFromAxisAngle(this.axis,-v*Math.PI/180));this.navMarker.position.copy(this.markerRest).add(this.markerCenter).sub(this.markerTmp.copy(this.markerCenter).applyQuaternion(this.q));});
    changed('driveMode',v=>{const mode=Object.hasOwn(MODE_COLORS,v)?v:'Normal';this.modeText.set(mode);this.modeFlag.visible=mode==='Sport';this.modeRing.emissive?.setHex(MODE_COLORS[mode]);this.modeRing.color?.setHex(MODE_COLORS[mode]);this.modeMaterial.emissive?.setHex(MODE_COLORS[mode]);this.modeMaterial.color?.setHex(MODE_COLORS[mode]);});
  }
  setAmbient(color,intensity){const c=new THREE.Color(color);for(const m of this.emitters){m.emissive?.copy(c);m.color?.copy(c);m.emissiveIntensity=clamp(finite(intensity),0,8);}for(const m of this.diffuserMaterials)m.color?.copy(c).lerp(new THREE.Color(0xffffff),.55);}
  setMapTexture(texture){if(!texture?.isTexture)throw Error('Host map texture required');this.mapMaterial.map=texture;if(this.mapMaterial.emissiveMap)this.mapMaterial.emissiveMap=texture;this.mapMaterial.needsUpdate=true;}
  setHeaderState(workspace,authority){for(const [key,m] of Object.entries(this.headerRings)){const active=key===workspace||key===authority;m.emissive?.setHex(active?0xff9500:0x000000);m.emissiveIntensity=active?2:0;}}
  setPresentation(mode,atMs,durationMs=320){if(!Object.hasOwn(PRESENTATION,mode)||!Number.isFinite(atMs))throw Error('Invalid presentation command');this.sample(atMs);const target=PRESENTATION[mode];this.presentation=mode;this.motion={start:atMs,end:atMs+Math.max(0,finite(durationMs)),from:this.groups.map(g=>g.position.y),to:target.map((v,i)=>this.rest[i].y+(v?0:this.travel[i])),target};this.groups.forEach((g,i)=>{g.visible=target[i]===1||g.visible;});this.sample(atMs);return this.motion?.end??atMs;}
  pressHorn(atMs,durationMs=260){if(!this.hornInterp)return atMs;this.hornMotion={start:atMs,end:atMs+Math.max(1,finite(durationMs,260))};return this.hornMotion.end;}
  sample(atMs){let active=false;const m=this.motion;if(m){const t=m.end===m.start?1:clamp((atMs-m.start)/(m.end-m.start),0,1);const e=t*t*(3-2*t);for(let i=0;i<3;i++)this.groups[i].position.y=m.from[i]+(m.to[i]-m.from[i])*e;if(t>=1){this.groups.forEach((g,i)=>g.visible=!!m.target[i]);this.motion=null;}else active=true;}
    const h=this.hornMotion;if(h){const t=clamp((atMs-h.start)/(h.end-h.start),0,1);if(t>=1){this.horn.position.copy(this.hornRest);this.hornMotion=null;}else{this.horn.position.fromArray(this.hornInterp.evaluate(t*this.hornClip.duration));active=true;}}return active;}
  dispatch(command,atMs){switch(command.type){case 'drive.telemetry':this.setTelemetry(command.payload);break;case 'drive.presentation':return this.setPresentation(command.payload.mode,atMs,command.payload.durationMs);case 'drive.ambient':this.setAmbient(command.payload.color,command.payload.intensity);break;case 'drive.header':this.setHeaderState(command.payload.workspace,command.payload.authority);break;case 'drive.horn':return this.pressHorn(atMs,command.payload.durationMs);default:throw Error(`Unknown cockpit command ${command.type}`);}return atMs;}
}
// #endregion
