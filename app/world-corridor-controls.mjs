//#region Existing world road and infrastructure command adapters
const enumOf=values=>({kind:'enum',options:values.map(value=>({value,label:String(value)}))});
const numeric=values=>enumOf(values);
const range=(count,start,step)=>Array.from({length:count},(_,i)=>Number((start+i*step).toFixed(3)));
const kits=Object.freeze(['None','Bollards','Guardrails','Lamps','Gantry','Boulevard']);
const sides=Object.freeze(['Left','Right','Both']);
const fieldKeys=Object.freeze({'road.edit.bow':'bow','road.edit.width':'halfWidth','road.edit.rise':'rise'});
export function installCorridorControls(host,app,send,wake,ui={}){
 let roadId=null,infraId=null,roadDraft=null,infraDraft={kind:'Lamps',side:'Both'},staged=null,local=0,epoch=-1;
 const ids=()=>app.readRoadIds();
 const available=()=>!!app.readSpatialState()?.network&&ids().length>0;
 const changed=()=>{local++;wake();return true;};
 const report=message=>{ui.feedback?.(message);return false;};
 const selected=id=>ids().includes(id)?id:ids()[0];
 // Read existing domain values, never replace another corridor property with a UI default.
 const profile=id=>id?app.world?.editableRoads?.().profile(id):undefined;
 const currentRoad=()=>available()?(roadDraft??profile(selected(roadId))):undefined;
 const refresh=()=>{const rev=app.snapshot.revisions.world;const changedEpoch=rev!==epoch;changedEpoch&&(epoch=rev,roadDraft=null,staged=null);};
 const ok=r=>r?.status!=='rejected';
 const roadCommit=()=>{refresh();const id=selected(roadId),draft=roadDraft;return draft&&id?ok(send({kind:'world.road.commit',id,profile:draft}))&&(roadDraft=null,changed()):report('Edit a road profile before committing.');};
 const stageInfra=()=>{refresh();const id=selected(infraId);return id?(staged={revision:epoch,id,profile:{...infraDraft}},changed()):report('Select a corridor first.');};
 const commitInfra=()=>{refresh();return staged&&staged.revision===epoch?ok(send({kind:'world.infrastructure.commit',ids:[staged.id],profile:staged.profile}))&&(staged=null,changed()):report('Stage the fixture parameters before committing.');};
 const commands=Object.freeze({'road.edit.commit':roadCommit,'road.edit.cancel':()=>{roadDraft=null;return changed();},'infrastructure.stage':stageInfra,'infrastructure.cancel':()=>{staged=null;return changed();},'infrastructure.commit':commitInfra});
 const domains=Object.freeze({'road.edit.segment':()=>enumOf(ids()),'road.edit.bow':()=>numeric(range(21,-1,.1)),'road.edit.width':()=>numeric(range(11,3.5,.1)),'road.edit.rise':()=>numeric(range(16,0,.05)),'infrastructure.segment':()=>enumOf(ids()),'infrastructure.kind':()=>enumOf(kits),'infrastructure.side':()=>enumOf(sides),'infrastructure.scope':()=>enumOf(['Selected corridor'])});
 const values=Object.freeze({'road.edit.segment':()=>selected(roadId),'infrastructure.segment':()=>selected(infraId),'infrastructure.kind':()=>infraDraft.kind,'infrastructure.side':()=>infraDraft.side,'infrastructure.scope':()=>'Selected corridor'});
 const setters=Object.freeze({'road.edit.segment':v=>{roadId=v;roadDraft=null;},'infrastructure.segment':v=>{infraId=v;staged=null;},'infrastructure.kind':v=>{infraDraft={...infraDraft,kind:v};staged=null;},'infrastructure.side':v=>{infraDraft={...infraDraft,side:v};staged=null;},'infrastructure.scope':()=>{}});
 const prior={domain:host.domain.bind(host),value:host.value.bind(host),dispatch:host.dispatch.bind(host),revision:host.revision.bind(host)};
 const domain=id=>id==='visual.camera'&&ui.camera?enumOf(['Top','Orbit']):Object.hasOwn(domains,id)||Object.hasOwn(commands,id)?available()?(domains[id]?.()??{kind:'action'}):undefined:prior.domain(id);
 const value=id=>{refresh();return id==='visual.camera'&&ui.readCamera?ui.readCamera():Object.hasOwn(values,id)?values[id]():Object.hasOwn(fieldKeys,id)?currentRoad()?.[fieldKeys[id]]:prior.value(id);};
 const set=c=>{refresh();const d=domain(c.id),valid=d?.options?.some(o=>o.value===c.value);return !valid?report('Invalid or unavailable parameter: '+c.id):c.id==='visual.camera'?(ui.camera(c.value),changed()):Object.hasOwn(setters,c.id)?(setters[c.id](c.value),changed()):(roadDraft={...currentRoad(),[fieldKeys[c.id]]:c.value},changed());};
 const routes=Object.freeze({'parameter.set':c=>Object.hasOwn(domains,c.id)||c.id==='visual.camera'?set(c):prior.dispatch(c),'parameter.activate':c=>Object.hasOwn(commands,c.id)?available()?commands[c.id]():report('An editable Network world is required.'):prior.dispatch(c)});
 Object.assign(host,{domain,value,revision:()=>prior.revision()+local,dispatch:c=>(routes[c.type]??prior.dispatch)(c)});
 return {domain,value};
}
//#endregion
