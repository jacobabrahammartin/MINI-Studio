/** P07 bounded GPU-resource helpers. No independent frame clock. */
// #region Preview texture ownership
export class PreviewTexturePool {
  constructor(load, {capacity=4, concurrency=2, onError=console.error}={}) {
    if (!Number.isInteger(capacity)||capacity<2||!Number.isInteger(concurrency)||concurrency<1) throw new RangeError('Invalid preview budget');
    Object.assign(this,{load,capacity,concurrency,onError,cache:new Map(),pending:new Map(),slots:new Map(),failed:new Set(),closed:false});
  }
  request(slot,url,apply) {
    if(this.closed) return;
    if(slot!==0&&slot!==1) throw new RangeError('Two physical preview slots only');
    this.slots.delete(slot);
    if(url) {this.slots.set(slot,{url,apply});this.failed.delete(url);}
    if(url&&this.cache.has(url)) {const texture=this.cache.get(url);this.cache.delete(url);this.cache.set(url,texture);apply(texture);}
    this.evict();this.pump();
  }
  evict() {
    const pinned=new Set(Array.from(this.slots.values(),s=>s.url));
    for(const [url,texture] of this.cache) {
      if(this.cache.size<=this.capacity) break;
      if(!pinned.has(url)){this.cache.delete(url);texture.dispose();}
    }
  }
  pump() {
    if(this.closed) return;
    for(const {url} of this.slots.values()) {
      if(this.pending.size>=this.concurrency) break;
      if(this.cache.has(url)||this.pending.has(url)||this.failed.has(url)) continue;
      const promise=Promise.resolve().then(()=>this.load(url));this.pending.set(url,promise);
      promise.then(texture=>{
        if(this.closed){texture.dispose();return;}
        this.cache.set(url,texture);
        for(const s of this.slots.values()) if(s.url===url)s.apply(texture);
        this.evict();
      }).catch(error=>{if(!this.closed){if(Array.from(this.slots.values()).some(s=>s.url===url))this.failed.add(url);this.onError(error);}}).finally(()=>{this.pending.delete(url);this.pump();});
    }
    // Only retain failures for current slots, never an unbounded history.
    const wanted=new Set(Array.from(this.slots.values(),s=>s.url));
    for(const url of this.failed)if(!wanted.has(url))this.failed.delete(url);
  }
  stats(){return {cached:this.cache.size,inFlight:this.pending.size,activeSlots:this.slots.size,capacity:this.capacity,concurrency:this.concurrency};}
  dispose(){if(this.closed)return;this.closed=true;this.slots.clear();this.failed.clear();for(const texture of this.cache.values())texture.dispose();this.cache.clear();}
}
// #endregion

// #region Visibility policy
const SHOWN={Compact:[],PrimaryOpen:['PrimaryDrawer'],SecondaryOpen:['SecondaryDrawer'],LayeredOpen:['PrimaryDrawer','SecondaryDrawer'],MapFocus:[],Cinema:[]};
const CHROME=['HeaderDock','CategoryDock','ToolRail'];
export class AssemblyVisibility {
  constructor(groups){this.groups=groups;}
  apply(state){const visible=new Set([...SHOWN[state],...(state==='Cinema'?[]:CHROME)]);for(const [name,nodes] of this.groups)for(const node of nodes)node.visible=visible.has(name);}
  reveal(clip){const name=clip.replace(/_(Deploy|Retract)$/,'');for(const node of this.groups.get(name)??[])node.visible=true;}
}
// #endregion

// #region Readout instancing
/** Share original glyph geometry. One instanced batch per distinct glyph in each local readout. */
export class InstancedGlyphPool {
  constructor(T,geometries){this.T=T;this.geometries=geometries;this.pools=new Map();this.material=new T.MeshStandardMaterial({color:0xf1f4f7,roughness:.45});this.matrix=new T.Matrix4();}
  write(root,value,width,height){
    let pool=this.pools.get(root);
    if(!pool){const original=root.children.map(child=>[child,child.visible]);for(const [child] of original)child.visible=false;pool={original,batches:new Map(),last:null,revision:0};this.pools.set(root,pool);}
    const text=String(value).toUpperCase().slice(0,40);const key=JSON.stringify([text,width,height]);if(pool.last===key)return;pool.last=key;pool.revision++;
    const items=Array.from(text,ch=>ch===' '?null:this.geometries.get(ch)??this.geometries.get('?')??null);
    const factors=Array.from(text,ch=>ch==='.'?.245:ch==='-'?.16:1);
    const widths=items.map((g,i)=>g&&g.h>0?Math.max(.13,g.w/g.h*factors[i]):.35);
    const total=widths.reduce((a,b)=>a+b,0)+Math.max(0,items.length-1)*.12;const h=Math.min(height,width/Math.max(total,.1));let x=-total*h/2;
    const grouped=new Map();items.forEach((g,i)=>{if(g&&g.h>0){const scale=h*factors[i]/g.h,bottom=text[i]==='-'?-h*factors[i]/2:-h/2;const a=grouped.get(g)??[];a.push([scale,x-g.minX*scale,bottom-g.minY*scale,-g.maxZ*scale+.001]);grouped.set(g,a);}x+=(widths[i]+.12)*h;});
    // Reuse recent dormant glyph batches; keep at most eight inactive batches per readout.
    for(const [g,b] of pool.batches)if(!grouped.has(g)){b.mesh.count=0;b.mesh.visible=false;}
    const dormant=Array.from(pool.batches).filter(([g])=>!grouped.has(g)).sort((a,b)=>a[1].lastUse-b[1].lastUse);
    dormant.slice(0,Math.max(0,dormant.length-8)).forEach(([g,b])=>{root.remove(b.mesh);b.mesh.dispose();pool.batches.delete(g);});
    for(const [g,placements] of grouped){let b=pool.batches.get(g);if(!b||b.capacity<placements.length){if(b){root.remove(b.mesh);b.mesh.dispose();}const capacity=Math.min(40,2**Math.ceil(Math.log2(placements.length)));const mesh=new this.T.InstancedMesh(g.geo,this.material,capacity);mesh.name='P07_ReadoutInstances';mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(this.T.DynamicDrawUsage);root.add(mesh);b={mesh,capacity,lastUse:pool.revision};pool.batches.set(g,b);}b.lastUse=pool.revision;b.mesh.visible=true;
      placements.forEach(([s,x,y,z],i)=>{this.matrix.makeScale(s,s,s);this.matrix.setPosition(x,y,z);b.mesh.setMatrixAt(i,this.matrix);});b.mesh.count=placements.length;b.mesh.instanceMatrix.needsUpdate=true;
    }
  }
  release(root){const pool=this.pools.get(root);if(!pool)return;for(const b of pool.batches.values()){root.remove(b.mesh);b.mesh.dispose();}for(const [child,visible] of pool.original)child.visible=visible;this.pools.delete(root);}
  stats(){let batches=0,instances=0,capacity=0;for(const p of this.pools.values())for(const b of p.batches.values()){batches++;instances+=b.mesh.count;capacity+=b.capacity;}return {readouts:this.pools.size,batches,instances,capacity};}
  dispose(){for(const root of this.pools.keys())this.release(root);this.material.dispose();}
}
// #endregion
