import * as T from 'three';
import {ResourceRegistry} from '../rendercore/resources/resource-registry.js';
//#region Stable world geometry leases; actual donor geometry, no second generator
export class WorldResources{
    root=new T.Group();#registry;#live=new Map();#revision=-1;
    constructor(bytes){this.#registry=new ResourceRegistry({maxBytes:bytes,maxEntries:8192,maxLeases:8192});}
    get stats(){return this.#registry.stats;}
    sync(snapshot){if(snapshot.revision===this.#revision)return;const next=new Map(),acquired=[];
        try{snapshot.batches.forEach(b=>{const key='batch:'+b.id;if(next.has(key))throw Error('Duplicate geometry ID');let entry=this.#live.get(key);if(!entry){const lease=this.#registry.acquire({key,kind:'geometry',bytes:b.positions.byteLength*2,create:()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(b.positions,3));g.computeVertexNormals();g.computeBoundingSphere();return new T.Mesh(g,new T.MeshStandardMaterial({color:new T.Color(...b.color),roughness:.87,side:T.DoubleSide}));},destroy:m=>{m.geometry.dispose();m.material.dispose();}});entry={lease,mesh:lease.value};entry.mesh.receiveShadow=true;acquired.push(entry);}next.set(key,entry);});}catch(e){acquired.forEach(e=>e.lease.release());this.#registry.trim(0,8192);throw e;}
        this.#live.forEach((entry,key)=>{if(!next.has(key)){this.root.remove(entry.mesh);entry.lease.release();}});snapshot.batches.forEach(b=>{const entry=next.get('batch:'+b.id);entry.mesh.position.z=b.offsetZ;if(entry.mesh.parent!==this.root)this.root.add(entry.mesh);});this.#live=next;this.#revision=snapshot.revision;this.#registry.trim(Math.floor(this.#registry.limits.maxBytes*.8),256);}
    dispose(){this.#live.forEach(e=>{this.root.remove(e.mesh);e.lease.release();});this.#live.clear();this.#registry.dispose();}
}
//#endregion
