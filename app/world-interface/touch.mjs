/** P09 — deterministic screen-space touch routing. No DOM, clock or rendering ownership. */
// #region Touch projection
export const TOUCH_POLICY=Object.freeze({minimumCssPx:44,edgeCssPx:18,swipeCssPx:48,axisRatio:1.5,tapSlopCssPx:12});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function projectProxy(T,object,camera,rect){
 const p=object.userData?.p09HitProxy;if(!p||rect.width<=0||rect.height<=0)return null;
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;const v=new T.Vector3();
 for(const x of [p.min[0],p.max[0]])for(const y of [p.min[1],p.max[1]])for(const z of [p.min[2],p.max[2]]){
  v.set(x,y,z).applyMatrix4(object.matrixWorld).project(camera);
  // Reject near-plane crossings instead of producing a huge hit region.
  if(![v.x,v.y,v.z].every(Number.isFinite)||v.z< -1||v.z>1)return null;
  const sx=rect.left+(v.x+1)*rect.width/2,sy=rect.top+(1-v.y)*rect.height/2;
  x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy);
 }
 const right=rect.left+rect.width,bottom=rect.top+rect.height;
 if(x1<=rect.left||x0>=right||y1<=rect.top||y0>=bottom)return null;
 return {left:clamp(x0,rect.left,right),right:clamp(x1,rect.left,right),top:clamp(y0,rect.top,bottom),bottom:clamp(y1,rect.top,bottom)};
}
// #endregion
// #region Conflict resolution
export function selectExpanded(x,y,entries,viewport,minimum=TOUCH_POLICY.minimumCssPx){
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<viewport.left||x>viewport.left+viewport.width||y<viewport.top||y>viewport.top+viewport.height)return null;
 let best=null,bestRank=null;
 for(const entry of entries){const b=entry.bounds;if(!b||![b.left,b.right,b.top,b.bottom].every(Number.isFinite))continue;
  const dx=Math.max(0,b.left-x,x-b.right),dy=Math.max(0,b.top-y,y-b.bottom);
  const cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;
  const ex=Math.max(0,(minimum-(b.right-b.left))/2),ey=Math.max(0,(minimum-(b.bottom-b.top))/2);
  if(dx>ex||dy>ey)continue;
  // Distance to physical rectangle first, then center, then stable authored ID.
  const rank=[dx*dx+dy*dy,(x-cx)**2+(y-cy)**2,String(entry.id)];
  if(!bestRank||rank[0]<bestRank[0]||rank[0]===bestRank[0]&&(rank[1]<bestRank[1]||rank[1]===bestRank[1]&&rank[2]<bestRank[2])){best=entry;bestRank=rank;}
 }
 return best?.binding??null;
}
// #endregion
// #region Gesture classification
export function edgeCandidate(x,y,rect,state){
 return ['Compact','PrimaryOpen','SecondaryOpen','LayeredOpen'].includes(state)&&x>=rect.left+rect.width*.2&&x<=rect.left+rect.width*.8&&y>=rect.top+rect.height-TOUCH_POLICY.edgeCssPx&&y<=rect.top+rect.height;
}
export function swipeCommand(start,end,state){
 const dx=end.x-start.x,dy=end.y-start.y;
 if(Math.abs(dy)<TOUCH_POLICY.swipeCssPx||Math.abs(dy)<Math.abs(dx)*TOUCH_POLICY.axisRatio)return null;
 const states=state==='SecondaryOpen'?['Compact','SecondaryOpen','LayeredOpen']:['Compact','PrimaryOpen','LayeredOpen'],i=states.indexOf(state);if(i<0)return null;
 const next=states[clamp(i+(dy<0?1:-1),0,2)];return next===state?null:{type:'state',state:next};
}
export function isTap(start,end,maxTravel=0){return Math.max(maxTravel,Math.hypot(end.x-start.x,end.y-start.y))<=TOUCH_POLICY.tapSlopCssPx;}
// #endregion
