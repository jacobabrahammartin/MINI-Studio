import {AdaptiveGovernor,FULL_QUALITY} from '../rendercore/quality/quality-governor.js';
import {PerformanceWindow} from '../rendercore/quality/performance-window.js';
//#region RenderCore policy — one governor, no second adaptation algorithm
export const FACTORY=Object.freeze({backend:'webgl2-compatibility',mode:'adaptive',targetFps:30,shadowScale:1,interfaceScale:1,materialPolicy:'preserve',maxPixels:4194304,resourceBytes:128*1024*1024,shadowBase:1024});
export class RenderSettings{
    #access;#apply;#governor;#window;#settings=Object.freeze({...FACTORY});#revision=0;#supported;#last=null;
    constructor(access,apply,supported=[]){this.#access=access;this.#apply=apply;this.#supported=Object.freeze([...supported]);this.#reset();}
    #reset(){this.#governor=new AdaptiveGovernor({targetMs:1000/this.#settings.targetFps,mode:this.#settings.mode,supported:this.#supported});this.#window=new PerformanceWindow(60,.8);this.#last=null;}
    get effective(){return this.#settings;}
    get revision(){return this.#revision;}
    get diagnostics(){return Object.freeze({supported:this.#supported,window:this.#last,history:this.#governor.history(),revision:this.#revision});}
    request(raw){if(this.#access()!=='open')return {status:'rejected',message:'Developer access required'};try{if(!raw||!['fixed','adaptive'].includes(raw.mode)||![30,60,90,120].includes(raw.targetFps))throw Error('Invalid quality policy');const shadow=raw.mode==='adaptive'?FULL_QUALITY.shadowScale:raw.shadowScale;if(![1,.75,.5].includes(shadow)||shadow!==1&&!this.#supported.includes('shadowScale'))throw Error('Unsupported shadow setting');const next=Object.freeze({...this.#settings,mode:raw.mode,targetFps:raw.targetFps,shadowScale:shadow});this.#apply(next);this.#settings=next;this.#revision++;this.#reset();return {status:'accepted'};}catch(e){return {status:'rejected',message:String(e)};}}
    resetEvidence(){this.#window.reset();this.#governor.resetEvidence();}
    observe(sample){const w=this.#window.push(sample);if(!w)return;this.#last=w;const d=this.#governor.evaluate(w);if(!d)return;const next=Object.freeze({...this.#settings,[d.axis]:d.to});try{this.#apply(next);this.#settings=next;this.#revision++;this.#governor.acknowledge(d.id,'applied');}catch{this.#governor.acknowledge(d.id,'rejected');}}
}
//#endregion
