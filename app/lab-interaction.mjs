//#region Lab interaction state and semantic command dispatch
export const createLabSelection=()=>({region:'paint.Body',joint:'Door_L',tool:'Orbit'});
const colors=Object.freeze({Green:'#25684d',White:'#f2f2f2',Black:'#151515',Red:'#c82930',Blue:'#2655ae',Yellow:'#e4b931',Brown:'#714e36'});
const finishKeys=Object.freeze({Metallic:'metalness',Roughness:'roughness',Clearcoat:'clearcoat'});
const regions=Object.freeze({body:'paint.Body',wheels:'wheel.Wheel_Front_L',trim:'trim.Body'});
const unavailable=Object.freeze({move:'Vehicle part translation is not connected to the Creator domain.',rotate:'Vehicle part rotation is not connected to the Creator domain.',scale:'Vehicle part scaling is not connected to the Creator domain.',layers:'The physical graphics-layer editor is not connected yet.',nodes:'Joint graph visualization is not connected yet.',collision:'Physical collision visualization is not connected yet.','region.lights':'A dedicated light-material region is not available in the current vehicle profile.','palette.previous':'All ten original swatches are already visible; additional palette pages are not connected.','palette.next':'All ten original swatches are already visible; additional palette pages are not connected.'});
export function createLabActions(ctx){
 const {selection,send,read,feedback,notify}=ctx;
 const change=(patch,label)=>{Object.assign(selection,patch);notify();label&&feedback(label);return {status:'accepted'};};
 const reject=message=>{feedback(message);return {status:'rejected',message};};
 const chooseRegion=id=>ctx.regions().some(r=>r.id===id)?change({region:id},'Material: '+id):reject('Material region is not available.');
 const chooseJoint=id=>Object.hasOwn(read().mechanical.channels,id)?change({joint:id},'Joint: '+id):reject('Joint is not available.');
 const finish=patch=>{const f=read().design.regions[selection.region]??ctx.readFinish?.(selection.region);return f?send({kind:'design.set',id:selection.region,finish:{...f,...patch}}):reject('Select an available material first.');};
 const setRange=(name,value)=>name==='Slider'?jointRange(value):Object.hasOwn(finishKeys,name)?finish({[finishKeys[name]]:value}):reject('Unknown range');
 const jointRange=value=>{const j=read().mechanical.channels[selection.joint];return j?send({kind:'mechanical.target',role:selection.joint,value:j.min+(j.max-j.min)*value}):reject('Select a joint first.');};
 const selectPick=point=>{const picked=ctx.pick(point);return !picked?reject('No vehicle component at that point.'):ctx.workspace()==='Creator'?chooseRegion(picked.region):chooseJoint(picked.joint);};
 const swatch=name=>Object.hasOwn(colors,name)?finish({color:colors[name]}):name==='Metal'?finish({color:'#aab3bc',metalness:1,roughness:.22,clearcoat:.3}):reject(name+' requires its original textured surface renderer; the current renderer does not support that physical finish.');
 const toggleJoint=()=>send({kind:'mechanical.toggle',role:selection.joint});
 const door=()=>{chooseJoint('Door_L');return toggleJoint();};
 const latch=()=>{const side=/^Door_([LR])$/.exec(selection.joint)?.[1];return side?send({kind:'door.pull',side}):reject('Select a door to operate its latch.');};
 const history=kind=>ctx.workspace()==='Creator'?send({kind:'design.'+kind}):reject('Mechanical edit history is not connected yet.');
 const routes=Object.freeze({
  'lab.frame':()=>{change({tool:'Orbit'});ctx.camera('Orbit');},
  'lab.camera':()=>{change({tool:'Orbit'});ctx.cycleCamera();},
  'lab.grid':ctx.toggleGrid,
  'lab.select':()=>change({tool:'Select'},'Tap a vehicle component to select it.'),
  'lab.sample':()=>change({tool:'Select'},'Tap a vehicle material to select it.'),
  'lab.inspect':()=>change({tool:'Select'},'Tap a component to inspect its material or joint.'),
  'lab.joint':()=>{change({tool:'Select'},'Select a vehicle joint or use the joint list.');ctx.openControls();},
  'lab.axle':()=>chooseJoint('Steer'),
  'lab.wheel':()=>chooseJoint('Spin'),
  'lab.hinge':()=>chooseJoint('Door_L'),
  'lab.latch':latch,
  'lab.animation':toggleJoint,
  'lab.pick':selectPick,
  'lab.region.body':()=>chooseRegion(regions.body),
  'lab.region.wheels':()=>chooseRegion(regions.wheels),
  'lab.region.trim':()=>chooseRegion(regions.trim),
  doorL:door,undo:()=>history('undo'),redo:()=>history('redo')
 });
 const dispatch=(id,value)=>{
  const [family,key]=id.split(':');
  const route=routes[id];
  return route?route(value):family==='range'?setRange(key,value):family==='swatch'?swatch(key):id.startsWith('lab.')?reject(unavailable[id.slice(4)]??'This physical tool is not connected yet.'):undefined;
 };
 return {dispatch,chooseRegion,chooseJoint,handles:id=>Object.hasOwn(routes,id)||id.startsWith('lab.')||id.startsWith('range:')||id.startsWith('swatch:')};
}
//#endregion
