//#region Semantic identity registry — original P08 and P08R mesh families
const identities=Object.freeze({Drive:'drive.enter',World:'workspace.world',Camera:'camera.cycle',Manual:'drive.manual',Auto:'drive.auto',Settings:'controls.open'});
const rules=Object.freeze([
 [/^Header_MINI_Emblem(?:__|_|$)/,'emblem'],
 [/^P08R_(?:Control_Menu|Menu)(?:__|_|$)/,'controls.open'],
 [/^(?:Header|HeaderIcon|HeaderLabel)_(Drive|World|Camera|Manual|Auto|Settings)(?:__|_|$)/,identities],
 [/^P04_HeaderStructure__Header(?:Icon|Label)_(Drive|World|Camera|Manual|Auto|Settings)(?:__|_|$)/,identities]
]);
export function headerSemantic(name){
 const entry=rules.find(([pattern])=>pattern.test(name));
 const match=entry?.[0].exec(name);
 return typeof entry?.[1]==='string'?entry[1]:entry?.[1]?.[match?.[1]]??null;
}
const visible=node=>node?.visible!==false&&(!node?.parent||visible(node.parent));
const registries=new WeakMap();
export function headerRegistry(root,gltf,nameOf){
 const previous=registries.get(root);
 const create=()=>{
  const targets=[],commands=new WeakMap();
  root.traverse(node=>{
   const command=headerSemantic(nameOf(node,gltf));
   node.isMesh&&command&&(targets.push(node),commands.set(node,command));
  });
  const registry={targets,commands};
  registries.set(root,registry);
  return registry;
 };
 return previous??create();
}
export function pickHeader(registry,ray){
 // Raycast only registered original button surfaces; decorative housing is
 // never a competing input target. Hidden/retracted ancestors remain excluded.
 const hits=ray.intersectObjects(registry.targets,false);
 const target=hits.find(hit=>visible(hit.object));
 return registry.commands.get(target?.object)??null;
}
//#endregion
//#region Explicit commands and authority transitions
const noChange=Object.freeze({status:'unchanged'});
const run=(send,commands)=>commands.reduce((result,command)=>result.status==='rejected'?result:send(command),noChange);
const enter=Object.freeze([{kind:'drive.enter'}]);
const manualTransitions=Object.freeze({Laboratory:enter,Manual:[],Autonomous:[{kind:'autonomy.stop'}]});
const driveTransitions=Object.freeze({Laboratory:enter,Manual:[],Autonomous:[]});
const autoTransitions=Object.freeze({Laboratory:[{kind:'autonomy.start',laps:1}],Manual:[{kind:'autonomy.start',laps:1}],Autonomous:[]});
const routes=Object.freeze({
 'drive.enter':ctx=>run(ctx.send,driveTransitions[ctx.authority]??[]),
 'drive.manual':ctx=>run(ctx.send,manualTransitions[ctx.authority]??[]),
 'drive.auto':ctx=>run(ctx.send,autoTransitions[ctx.authority]??[]),
 'workspace.world':ctx=>ctx.navigate('World'),
 'camera.cycle':ctx=>ctx.cycleCamera(),
 'controls.open':ctx=>ctx.toggleControls()
});
export const isHeaderCommand=command=>Object.hasOwn(routes,command);
export function dispatchHeader(command,context){return routes[command]?.(context);}
export const CAMERA_NEXT=Object.freeze({Chase:'Overhead',Overhead:'Front',Front:'Chase'});
export const AUTHORITY_LIGHT=Object.freeze({Laboratory:'None',Manual:'Manual',Autonomous:'Auto'});
export const COMMAND_LABEL=Object.freeze({'drive.enter':'Drive','drive.manual':'Manual','drive.auto':'Auto'});
//#endregion
