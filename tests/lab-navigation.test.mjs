import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
// Execute the actual layout functions with deterministic camera/bounds doubles.
const code=readFileSync(new URL('../app/physical-layout.mjs',import.meta.url),'utf8').replace(/^\s*import\s+[^;\n]+;\s*$/gm,'').replace(/\bexport\s+(?=(?:const|function|class|async)\b)/g,'');
const {fitPhysical,navigationEdge,placeWorkspaceNavigation}=new Function('T',code+'\nreturn {fitPhysical,navigationEdge,placeWorkspaceNavigation};')({Vector3:class{}});
function sample(w,h,workspace,reserve=.11,edge=navigationEdge(workspace)){
 const camera={position:{set(x,y,z){Object.assign(this,{x,y,z})}},lookAt(){},updateProjectionMatrix(){},updateMatrixWorld(){}};
 const size=w<h?{x:.9,y:1.7,z:.1}:{x:1.7,y:.9,z:.1};
 const box={clone(){return this},isEmpty(){return false},getSize(){return {...size}},getCenter(){return{x:.05,y:.03,z:0}}};
 fitPhysical({updateMatrixWorld(){}},camera,w/h,reserve,box,edge);
 const nav={scale:{setScalar(v){this.v=v}},position:{set(x,y,z){Object.assign(this,{x,y,z})}},updateMatrixWorld(){}};
 placeWorkspaceNavigation(nav,camera,edge);
 return {camera,nav,size};
}
test('both labs move the same physical nav to the top without resizing',()=>{
 [[360,640],[411,846],[846,411],[1280,720],[640,360],[1920,1080]].forEach(([w,h])=>['Mechanics','Creator'].forEach(workspace=>{
 const {camera:c,nav,size}=sample(w,h,workspace),old=sample(w,h,workspace,.11,'bottom');
 assert.equal(navigationEdge(workspace),'top');
 assert.ok(nav.position.y-.038*nav.scale.v>.03+size.y/2);
 assert.ok(nav.position.y+.038*nav.scale.v<=c.position.y+c.top);
 assert.ok(c.position.y+c.bottom<.03-size.y/2);
 assert.equal(c.top,old.camera.top);assert.equal(c.right,old.camera.right);assert.equal(nav.scale.v,old.nav.scale.v);
 }));
});
test('zero reservation and other workspace defaults are unchanged',()=>{
 ['Drive','Home','World','View'].forEach(workspace=>{assert.equal(navigationEdge(workspace),'bottom');const a=sample(411,846,workspace,0),b=sample(411,846,workspace,0,'top');assert.equal(a.camera.position.y,b.camera.position.y);assert.equal(a.camera.top,b.camera.top);});
});
