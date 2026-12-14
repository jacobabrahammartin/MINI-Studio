import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
// Dependency-free logic tests for the actual checked-in source. The layout helper
// does not need Three.js to calculate screen rectangles; the transport test mocks
// the byte reader rather than making network calls.
const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const clean=s=>s.replace(/^\s*import\s+[^;\n]+;\s*$/gm,'').replace(/\bexport\s+(?=(?:const|function|class|async)\b)/g,'').replaceAll('import.meta.url',JSON.stringify(new URL('../app/asset-coordinator.mjs',import.meta.url).href));
const {WorkspaceResidency,AssetCoordinator}=new Function(clean(source('app/asset-coordinator.mjs'))+'\nreturn {WorkspaceResidency,AssetCoordinator};')();
const {cornerCells}=new Function('T',clean(source('app/drive-corner-controls.mjs'))+'\nreturn {cornerCells};')({});
test('corner ordering, bounds and protected regions',()=>{
 for(const [w,h] of [[360,640],[411,720],[411,846],[846,330],[1280,720],[640,360]])for(const side of ['Left','Right']){
  const c=cornerCells(w,h,h*.55,side);assert.ok(c);assert.ok(c.brake.x+c.brake.w<c.throttle.x);assert.ok(side==='Left'?c.throttle.x+c.throttle.w<c.gear.x:c.gear.x+c.gear.w<c.brake.x);assert.ok(Object.values(c).every(r=>r.x>=0&&r.y>=0&&r.x+r.w<=w&&r.y+r.h<=h));
 }
 const blocks=[{x:0,y:0,w:120,h:70},{x:290,y:0,w:121,h:80}];for(const side of ['Left','Right']){const c=cornerCells(411,720,396,side,blocks);assert.ok(c&&Object.values(c).every(r=>!blocks.some(b=>r.x<b.x+b.w&&r.x+r.w>b.x&&r.y<b.y+b.h&&r.y+r.h>b.y)));}
 assert.equal(cornerCells(411,720,396,'Left',[{x:0,y:0,w:411,h:720}]),null);
});
test('residency enforces capacity and transfers ownership',()=>{
 const dropped=[],l=new WorkspaceResidency(10,2),destroy=x=>dropped.push(x);
 l.put('a','a',4,destroy);l.put('b','b',4,destroy);assert.equal(l.report().estimatedBytes,8);assert.equal(l.take('a'),'a');l.put('c','c',7,destroy);assert.deepEqual(dropped,['b']);assert.equal(l.report().estimatedBytes,7);assert.equal(l.put('big','big',11,destroy),false);l.clear();assert.deepEqual(dropped,['b','big','c']);assert.equal(l.report().entries,0);
});
test('coalesced bytes and bounded raw cache',async()=>{
 const loader=new AssetCoordinator({}, {memoryBytes:8,concurrency:1});let reads=0,finish;loader.read=async()=>{reads++;return new Promise(r=>finish=r);};const d={asset:{sha:'a',bytes:4}};const a=loader.bytesFor(d,10),b=loader.bytesFor(d,0);assert.equal(a,b);assert.equal(reads,1);finish(new ArrayBuffer(4));await a;await Promise.resolve();await loader.bytesFor(d,0);assert.equal(loader.report().memoryHits,1);loader.remember('b',new ArrayBuffer(8));assert.equal(loader.report().rawBytes,8);assert.equal(loader.raw.has('a'),false);loader.dispose();assert.equal(loader.report().rawBytes,0);
});
test('no cockpit footer or side-triggered fitting; progressive launch',()=>{
 const p=source('app/physical-workspaces.mjs'),r=source('app/studio-runtime.mjs'),l=source('app/physical-layout.mjs');
 assert.ok(p.includes('(this.isLab()&&this.#navRoot) ? .11*this.#peek.value : 0'));assert.ok(!p.includes("this.#orientation==='Portrait'?.22:.25"));assert.ok(!p.slice(p.indexOf(' setPedalSide'),p.indexOf(' releaseDriveControls')).includes('this.fit('));assert.ok(r.indexOf('mount();wake();')<r.indexOf('const vehicleTask=loader.loadAsync'));assert.equal(r.match(/json\('\.\/assets\/profile\.json'\)/g).length,1);assert.ok(l.includes('restBounds?.clone()'));
});
