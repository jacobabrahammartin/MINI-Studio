//#region Deterministic navigation states
export const REVEAL=Object.freeze({Expanded:1,Peek:.18,Retracted:0});
export const TRANSITIONS=Object.freeze({Expanded:Object.freeze({up:'Peek',down:'Expanded',tap:'Peek'}),Peek:Object.freeze({up:'Retracted',down:'Expanded',tap:'Expanded'}),Retracted:Object.freeze({up:'Retracted',down:'Peek',tap:'Expanded'})});
export const NAV_POLICY=Object.freeze({Home:'Persistent',Creator:'Retractable',Mechanics:'Retractable',World:'Retractable',Drive:'Retractable',View:'Retractable',Inspector:'Retractable',Developer:'Retractable'});
const clamp=v=>Math.max(0,Math.min(1,v));
export const gestureIntent=(dx,dy)=>Math.abs(dy)>=22&&Math.abs(dy)>Math.abs(dx)*1.2?(dy<0?'up':'down'):Math.hypot(dx,dy)<=10?'tap':'cancel';
export class PeekNavigation{
 constructor(reduced=false){this.workspace='Home';this.state='Expanded';this.value=1;this.motion=null;this.saved=new Map();this.reduced=reduced;}
 get eligible(){return NAV_POLICY[this.workspace]==='Retractable';}
 get busy(){return this.motion!==null;}
 prepare(workspace){NAV_POLICY[workspace]==='Retractable'&&!this.saved.has(workspace)&&this.saved.set(workspace,'Peek');}
 enter(workspace){this.workspace=workspace;this.state=this.saved.get(workspace)??'Expanded';this.value=REVEAL[this.state];this.motion=null;}
 request(intent,time){const next=this.eligible?TRANSITIONS[this.state]?.[intent]:null;return next&&next!==this.state?this.transition(next,time):false;}
 transition(next,time){this.sample(time);this.state=next;this.saved.set(this.workspace,next);this.motion=this.reduced?null:{from:this.value,to:REVEAL[next],start:time,duration:260};this.value=this.reduced?REVEAL[next]:this.value;return true;}
 sample(time){const m=this.motion,t=m?clamp((time-m.start)/m.duration):1,next=m?m.from+(m.to-m.from)*(t*t*(3-2*t)):this.value;const changed=next!==this.value;this.value=next;this.motion=t===1?null:m;return changed;}
}
//#endregion
