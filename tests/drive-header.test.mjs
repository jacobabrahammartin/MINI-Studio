import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {headerSemantic,headerRegistry,pickHeader,dispatchHeader,CAMERA_NEXT,AUTHORITY_LIGHT} from '../app/drive-header.mjs';
const registry=JSON.parse(readFileSync(new URL('../assets/cockpit/resource_registry.json',import.meta.url),'utf8'));
const ids={Drive:'drive.enter',World:'workspace.world',Camera:'camera.cycle',Manual:'drive.manual',Auto:'drive.auto',Settings:'controls.open',MINI_Emblem:'emblem'};
test('both original header mesh families resolve their own semantic identities',()=>{
 ['Portrait','Landscape'].flatMap(o=>Object.keys(registry[o].geometry_keys)).filter(k=>/^(?:Header(?:Icon|Label)?_(?:Drive|World|Camera|Manual|Auto|Settings|MINI_Emblem)|P04_HeaderStructure__Header(?:Icon|Label)_)/.test(k)).forEach(name=>assert.equal(headerSemantic(name),ids[name.match(/(?:Header|HeaderIcon|HeaderLabel)_(Drive|World|Camera|Manual|Auto|Settings|MINI_Emblem)/)?.[1]]));
 ['P08R_Control_Menu','P08R_Menu_Seat','P08R_Menu_Chrome','P08R_Menu_Cap','P08R_Menu_Amber','P08R_Menu_Icon'].forEach(n=>assert.equal(headerSemantic(n),'controls.open'));
 assert.equal(headerSemantic('P04_HeaderStructure__Header_Title_Drive'),null);
});
test('registry excludes decorative meshes and hidden ancestors',()=>{
 const root={visible:true,traverse(fn){[this,...nodes].forEach(fn)}},nodes=[{name:'Header_World__HS17_Tab_DRIVE__ButtonFace',isMesh:true,visible:true,parent:root},{name:'HeaderIcon_Camera__cameraGlyph_1312_43__RaisedIcon',isMesh:true,visible:true,parent:root},{name:'DecorativeChrome',isMesh:true,visible:true,parent:root}];
 const reg=headerRegistry(root,null,n=>n.name),ray={intersectObjects:targets=>targets.map(object=>({object}))};
 assert.equal(reg.targets.length,2);assert.equal(headerRegistry(root,null,n=>n.name),reg);assert.equal(pickHeader(reg,ray),'workspace.world');root.visible=false;assert.equal(pickHeader(reg,ray),null);
});
test('authority transitions, idempotence, rejected commands and camera isolation',()=>{
 const cases=[['Laboratory','drive.enter',['drive.enter']],['Manual','drive.enter',[]],['Autonomous','drive.enter',[]],['Laboratory','drive.manual',['drive.enter']],['Manual','drive.manual',[]],['Autonomous','drive.manual',['autonomy.stop']],['Laboratory','drive.auto',['autonomy.start']],['Manual','drive.auto',['autonomy.start']],['Autonomous','drive.auto',[]]];
 cases.forEach(([authority,command,expected])=>{const calls=[];dispatchHeader(command,{authority,send:c=>{calls.push(c.kind);return {status:'accepted'}}});assert.deepEqual(calls,expected);});
 const rejected={status:'rejected',message:'Generate a procedural world first'};assert.equal(dispatchHeader('drive.auto',{authority:'Laboratory',send:()=>rejected}),rejected);
 const calls=[],ctx={cycleCamera:()=>calls.push('camera'),navigate:n=>calls.push(n),toggleControls:()=>calls.push('controls')};
 ['camera.cycle','workspace.world','controls.open'].forEach(c=>dispatchHeader(c,ctx));assert.deepEqual(calls,['camera','World','controls']);assert.equal(AUTHORITY_LIGHT.Laboratory,'None');assert.equal(CAMERA_NEXT[CAMERA_NEXT[CAMERA_NEXT.Chase]],'Chase');
});
