//#region Original mesh family registry
const parents=node=>node?[node,...parents(node.parent)]:[];
const visible=node=>parents(node).every(n=>n.visible!==false);
const caches=new WeakMap();
export function surfaceRegistry(root,gltf,nameOf,resolve){
 const build=()=>{const targets=[],bindings=new WeakMap();root.traverse(node=>{
  const command=parents(node).map(n=>resolve(nameOf(n,gltf))).find(Boolean);
  node.isMesh&&command&&(targets.push(node),bindings.set(node,command));
 });const value={targets,bindings};caches.set(root,value);return value;};
 return caches.get(root)??build();
}
export function pickSurface(registry,ray){
 const hit=ray.intersectObjects(registry.targets,false).find(x=>visible(x.object));
 return hit?registry.bindings.get(hit.object)??null:null;
}
const toolbar=Object.freeze({target:'lab.frame',grid:'lab.grid',camera:'lab.camera',undo:'undo',redo:'redo',select:'lab.select',move:'lab.move',rotate:'lab.rotate',scale:'lab.scale',dropper:'lab.sample',cube:'lab.inspect',layers:'lab.layers',wrench:'lab.joint',nodes:'lab.nodes',axle:'lab.axle',wheel:'lab.wheel'});
const rows=Object.freeze({Body:'lab.region.body',Wheels:'lab.region.wheels',Trim:'lab.region.trim',Lights:'lab.region.lights','Door – Front Left':'doorL','Hinge (A)':'lab.hinge',Latch:'lab.latch',Animation:'lab.animation',Collision:'lab.collision'});
const icons=Object.freeze({Creator:Object.freeze({34:'lab.region.body',38:'lab.sample',56:'lab.region.wheels',59:'lab.region.trim',62:'lab.region.lights',74:'lab.palette.previous',75:'lab.palette.next'}),Mechanics:Object.freeze({32:'doorL',35:'lab.hinge',49:'lab.latch',52:'lab.animation',55:'lab.collision'})});
export function labSemantic(name,workspace){
 const tool=/^(\w+?)(?:Button|Glyph)_/.exec(name)?.[1];
 const row=/^(.+?)Row__/.exec(name)?.[1];
 const icon=/^Icon_(?:chevron|dropper|left|right)_(\d+)__/.exec(name)?.[1];
 const swatch=/^Swatch_(Green|White|Black|Red|Blue|Yellow|Brown|Carbon|Metal|Leather)_/.exec(name)?.[1];
 return toolbar[tool]??rows[row]??icons[workspace]?.[icon]??(swatch?'swatch:'+swatch:null)??(/^PaintField_/.test(name)?'lab.sample':null);
}
//#endregion
