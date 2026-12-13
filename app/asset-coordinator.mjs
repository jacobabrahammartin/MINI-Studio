//#region Versioned asset transport and bounded storage
export const GLB_VERSIONS=Object.freeze({"assets/A03_Accelerator_Interactive.glb":{"sha":"9ac64d0918a757bf2021308cc080c0ad3ca675c1","bytes":109356},"assets/A03_Brake_Interactive.glb":{"sha":"274a781ce14cd67a69b2288b4969aa85bdc6e2ba","bytes":82808},"assets/C01_AutomaticGearSelector_Interactive.glb":{"sha":"ebd0d69895ebcbb8f82e1aebe4f3ea1a2cfc07ec","bytes":393312},"assets/Creator_Landscape_P05.glb":{"sha":"06392a4747e74fb39e2ce802f173c309ac5dbdf3","bytes":2074396},"assets/Creator_Portrait_P05.glb":{"sha":"eae2651fc6e354eb117d469b54844f9b48274cac","bytes":2397052},"assets/Drive_Landscape_Master_P08.glb":{"sha":"3c2f56243d091f75b0f0634cbdb24a988a21002d","bytes":24920804},"assets/Drive_Portrait_Master_P08.glb":{"sha":"2f2d154e1a817fad2bf01692a1084f8028e66ebf","bytes":20751984},"assets/Home_Landscape_P05.glb":{"sha":"282818e18fd31d2f81bb61e13f60cc9fe556a9fc","bytes":3474884},"assets/MINI_Articulated.glb":{"sha":"fdf798abfec6f596c169df840c84b6b8da393603","bytes":20866924},"assets/Mechanics_Landscape_P05.glb":{"sha":"74b7e14f7379103b24def3a3c7a2bada9223d105","bytes":1822404},"assets/Mechanics_Portrait_P05.glb":{"sha":"22f81c70faa23cb1de9bde5a7c4ea858f0fd4b2b","bytes":2185004},"assets/P08R_AuxiliaryBanks.glb":{"sha":"18424ab51f9d5f3b37fb78405e552d5b414c4262","bytes":1359048},"assets/Shared_AssetPlacementTools_P14.glb":{"sha":"5f91e55be28d718db1442ef14282c98a3789985e","bytes":885044},"assets/Shared_MeshTypography_P14.glb":{"sha":"b7b926bc6b71511a5c9af4462e4444250754cadd","bytes":219148},"assets/Shared_SpatialGizmos_P14.glb":{"sha":"9f7f8610c7fc88f79e44f4988f7bf8fe6d246aa8","bytes":562180},"assets/Shared_TerrainRoadTools_P14.glb":{"sha":"8596a68ba5b33e97aabb3cbe549170830d1635f6","bytes":758856},"assets/World_Landscape_RuntimePack_P14.glb":{"sha":"79f722fbf89bb811172ab66c0aa30cfa093cb6cc","bytes":9881956},"assets/World_Portrait_RuntimePack_P14.glb":{"sha":"7615dde9effe56bb63a6179d7328850b64b1030b","bytes":9688032},"assets/cockpit/Shared_Dynamic_Glyph_Library.glb":{"sha":"6b7fa2de1c5cb1196826e711b999859ca1db41d4","bytes":54256},"assets/cockpit/Shared_Text_Extension_P08.glb":{"sha":"144e5c9f9503848b0cde528380f51e2f6c00a2af","bytes":153760}});
const MiB=1024*1024;
const CACHE_NAME='mini-studio-glb-v2';
const rootURL=()=>new URL('../',import.meta.url);
const time=()=>performance.now();
export class AssetCoordinator{
 constructor(loader,{memoryBytes=24*MiB,storageBytes=96*MiB,concurrency=2}={}){
  this.loader=loader;this.memoryBytes=memoryBytes;this.storageBytes=storageBytes;this.concurrency=concurrency;this.raw=new Map();this.jobs=new Map();this.queue=[];this.running=0;this.bytes=0;this.closed=false;this.seq=0;this.persist=Promise.resolve();this.persistPending=0;this.stats={network:0,storageHits:0,memoryHits:0,coalesced:0,parsed:0,parseMs:0,networkMs:0,storageErrors:0};
 }
 describe(url){const absolute=new URL(url,document.baseURI),root=rootURL(),path=absolute.href.startsWith(root.href)?absolute.pathname.slice(root.pathname.length):null;const asset=GLB_VERSIONS[path];return {absolute,path,asset};}
 loadAsync(url,onProgress){const d=this.describe(url);if(!d.asset)return this.loader.loadAsync(url,onProgress);return this.bytesFor(d,0).then(async bytes=>{const start=time();const gltf=await this.loader.parseAsync(bytes,new URL('./',d.absolute).href);this.stats.parsed++;this.stats.parseMs+=time()-start;return gltf;});}
 prefetch(url){const d=this.describe(url);return d.asset?this.bytesFor(d,10).then(()=>true,()=>false):Promise.resolve(false);}
 bytesFor(d,priority){if(this.closed)return Promise.reject(new Error('Asset coordinator disposed'));const id=d.asset.sha;const hit=this.raw.get(id);if(hit){this.raw.delete(id);this.raw.set(id,hit);this.stats.memoryHits++;return Promise.resolve(hit);}const pending=this.jobs.get(id);if(pending){pending.priority=Math.min(priority,pending.priority);this.stats.coalesced++;return pending.promise;}
  let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});const job={id,d,priority,seq:++this.seq,promise,resolve,reject};this.jobs.set(id,job);this.queue.push(job);this.pump();return promise;
 }
 pump(){while(!this.closed&&this.running<this.concurrency&&this.queue.length){this.queue.sort((a,b)=>a.priority-b.priority||a.seq-b.seq);const job=this.queue.shift();this.running++;this.read(job.d).then(bytes=>{if(!this.closed)this.remember(job.id,bytes);job.resolve(bytes);},job.reject).finally(()=>{this.jobs.delete(job.id);this.running--;this.pump();});}}
 remember(id,bytes){if(bytes.byteLength>this.memoryBytes)return;while(this.bytes+bytes.byteLength>this.memoryBytes&&this.raw.size){const [k,v]=this.raw.entries().next().value;this.raw.delete(k);this.bytes-=v.byteLength;}this.raw.set(id,bytes);this.bytes+=bytes.byteLength;}
 async cache(){try{return globalThis.caches?await caches.open(CACHE_NAME):null;}catch{this.stats.storageErrors++;return null;}}
 key(d){return new URL('__asset_cache__/'+d.asset.sha,rootURL()).href;}
 async read(d){const cache=await this.cache(),key=this.key(d);if(cache){try{const r=await cache.match(key);if(r){const bytes=await r.arrayBuffer();if(bytes.byteLength===d.asset.bytes){this.stats.storageHits++;return bytes;}await cache.delete(key);}}catch{this.stats.storageErrors++;}}
  const start=time(),url=new URL(d.absolute);url.searchParams.set('asset',d.asset.sha);const r=await fetch(url,{cache:'default'});if(!r.ok)throw Error('Asset download failed: '+d.path+' '+r.status);const bytes=await r.arrayBuffer();this.stats.network++;this.stats.networkMs+=time()-start;
  // Store only exact Git content; a stale catalog never poisons the hash-keyed store.
  if(cache&&bytes.byteLength===d.asset.bytes&&globalThis.crypto?.subtle&&!this.closed&&this.persistPending<2){this.persistPending++;this.persist=this.persist.then(async()=>{if(this.closed)return;const prefix=new TextEncoder().encode('blob '+bytes.byteLength+'\0'),payload=new Uint8Array(prefix.length+bytes.byteLength);payload.set(prefix);payload.set(new Uint8Array(bytes),prefix.length);const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',payload)),v=>v.toString(16).padStart(2,'0')).join('');if(digest!==d.asset.sha)return;await this.writeCache(cache,key,bytes);}).catch(()=>{this.stats.storageErrors++;}).finally(()=>{this.persistPending--;});}
  return bytes;
 }
 async writeCache(cache,key,bytes){if(bytes.byteLength>this.storageBytes)return;const keys=await cache.keys();const sizes=new Map(Object.values(GLB_VERSIONS).map(a=>[a.sha,a.bytes]));let total=0;for(const k of keys){const n=sizes.get(new URL(k.url).pathname.split('/').at(-1));if(n===undefined||k.url===key){await cache.delete(k);continue;}total+=n;}
  for(const k of keys){if(total+bytes.byteLength<=this.storageBytes)break;const n=sizes.get(new URL(k.url).pathname.split('/').at(-1));if(n!==undefined&&k.url!==key&&await cache.delete(k))total-=n;}
  await cache.put(key,new Response(bytes,{headers:{'Content-Type':'model/gltf-binary'}}));
 }
 report(){return {...this.stats,rawBytes:this.bytes,pending:this.jobs.size,active:this.running};}
 dispose(){this.closed=true;this.raw.clear();this.bytes=0;this.queue.splice(0).forEach(j=>{this.jobs.delete(j.id);j.reject(new Error('Asset coordinator disposed'));});}
}
//#endregion
//#region Bounded decoded assembly residency — conservative CPU/GPU estimate
export function estimateAssembly(root){const buffers=new Set(),textures=new Set(),materials=new Set();let bytes=0,nodes=0;root.traverse(o=>{nodes++;if(o.geometry){for(const a of [o.geometry.index,...Object.values(o.geometry.attributes??{}),...Object.values(o.geometry.morphAttributes??{}).flat()]){const b=(a?.data?.array??a?.array)?.buffer;if(b&&!buffers.has(b)){buffers.add(b);bytes+=b.byteLength*2;}}}for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m&&!materials.has(m)){materials.add(m);for(const t of Object.values(m))if(t?.isTexture&&!textures.has(t)){textures.add(t);const im=t.image??t.source?.data;bytes+=(im?.width??1)*(im?.height??1)*8*4/3;}}});return Math.ceil(bytes+nodes*1024+materials.size*2048);}
export class WorkspaceResidency{
 constructor(maxBytes=32*MiB,maxEntries=2){this.maxBytes=maxBytes;this.maxEntries=maxEntries;this.items=new Map();this.bytes=0;this.hits=0;}
 take(key){const v=this.items.get(key);if(!v)return null;this.items.delete(key);this.bytes-=v.bytes;this.hits++;return v.value;}
 put(key,value,bytes,destroy){this.drop(key);if(bytes>this.maxBytes||!Number.isFinite(bytes)){destroy(value);return false;}while(this.items.size>=this.maxEntries||this.bytes+bytes>this.maxBytes)this.drop(this.items.keys().next().value);this.items.set(key,{value,bytes,destroy});this.bytes+=bytes;return true;}
 drop(key){const v=this.items.get(key);if(v){this.items.delete(key);this.bytes-=v.bytes;v.destroy(v.value);}}
 clear(){[...this.items.keys()].forEach(k=>this.drop(k));}
 report(){return {entries:this.items.size,estimatedBytes:this.bytes,hits:this.hits,maxBytes:this.maxBytes};}
}
//#endregion
