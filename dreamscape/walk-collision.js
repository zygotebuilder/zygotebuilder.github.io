/* walk-collision.js — the ruler walks ON structures, never INSIDE them.
   Every solid mesh in the world is scanned (a few hundred per frame at most). Then:
   - floor(): a ray cast down finds steps, plinths, kerbs, banks and platforms up to STEP (0.6 m) above the ruler's feet, so they can be climbed.
   - blocked(): rays cast forward at knee and chest height find walls and anything taller than a step, so they cannot be entered.
   - cam(): the follow camera stops in front of walls instead of poking through them.
   Models with a walk map (like the Kartavya Mahal) are skipped here: their .walk.json is the collision. See DS_walk.addWalkMap.
   Characters, traffic and anything that moves are ignored automatically. Mark a mesh or group userData.noCollide=true to ignore it. */
(()=>{"use strict";
if(!window.THREE)return;
const T=THREE,STEP=.6,H_LOW=STEP+.02,H_HIGH=1.4,RAD=.42,NEARR=16,MAXR=90,MINR=.1;
const rc=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3(),nrm=new T.Vector3(),nm=new T.Matrix3(),DOWN=new T.Vector3(0,-1,0),bb=new T.Box3();
const now=()=>performance.now();
function st8(sc){return sc.userData._wc||(sc.userData._wc={all:[],near:[],queue:null,qi:0,next:null,n:-1,tAll:-1e9,tNear:-1e9,px:1e9,pz:1e9,ready:false})}
function blockedByTag(m){for(let p=m;p;p=p.parent){const u=p.userData;if(u&&(u.noCollide||u.walkMapped))return true}return false}
function entryFor(m){
 if(!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh)return null;
 const g=m.geometry;if(!g||!g.attributes||!g.attributes.position)return null;
 const mt=Array.isArray(m.material)?m.material[0]:m.material;if(!mt)return null;
 if((mt.transparent&&mt.opacity<.9)||mt.depthWrite===false||mt.side===T.BackSide||mt.blending===T.AdditiveBlending||mt.fog===false)return null;
 if(blockedByTag(m))return null;
 if(!g.boundingSphere)g.computeBoundingSphere();if(!g.boundingBox)g.computeBoundingBox();
 m.updateWorldMatrix(true,false);
 const s=m.matrixWorld.getMaxScaleOnAxis(),c=g.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),r=g.boundingSphere.radius*s;
 if(r<MINR||r>MAXR)return null;
 bb.copy(g.boundingBox).applyMatrix4(m.matrixWorld);if(bb.max.y-bb.min.y<.05)return null;   // flat decals, lane markings, water sheets
 const e=m.matrixWorld.elements;
 return{m,cx:c.x,cz:c.z,r,lx:e[12],ly:e[13],lz:e[14],mv:-1e9,dbl:mt.side===T.DoubleSide};
}
function tick(sc,st){
 const w=st8(sc),t=now();
 // 1. (re)collect meshes when the scene changed or every 4 s, then process them in slices so there is never a hitch
 if(!w.queue&&(sc.children.length!==w.n||t-w.tAll>4000)){const q=[];sc.traverse(x=>{if(x.isMesh)q.push(x)});w.queue=q;w.qi=0;w.next=[];w.n=sc.children.length;w.tAll=t}
 if(w.queue){const end=Math.min(w.queue.length,w.qi+350);for(;w.qi<end;w.qi++){const m=w.queue[w.qi],e=m.userData._wce&&m.userData._wce.m===m?m.userData._wce:(m.userData._wce=entryFor(m)||{m,skip:1});if(!e.skip){if(blockedByTag(m)){e.skip=1}else w.next.push(e)}}
  if(w.qi>=w.queue.length){w.all=w.next;w.queue=null;w.next=null;w.ready=w.all.length>0;w.px=1e9}}
 // 2. nearby set, refreshed when the ruler moves a few metres
 if(Math.hypot(st.x-w.px,st.z-w.pz)>3||t-w.tNear>600){w.px=st.x;w.pz=st.z;w.tNear=t;w.near=w.all.filter(e=>Math.hypot(e.cx-st.x,e.cz-st.z)<e.r+NEARR)}
 // 3. things that moved in the last 1.2 s (gates, vehicles, drones) are not obstacles
 for(let i=0;i<w.near.length;i++){const e=w.near[i],el=e.m.matrixWorld.elements;if(Math.abs(el[12]-e.lx)+Math.abs(el[13]-e.ly)+Math.abs(el[14]-e.lz)>.02){e.mv=t;e.lx=el[12];e.ly=el[13];e.lz=el[14]}}
 w.solid=w.near.filter(e=>t-e.mv>1200).map(e=>e.m);
}
const ready=sc=>{const w=sc.userData._wc;return!!(w&&w.ready)};
function worldNormalY(h){nm.getNormalMatrix(h.object.matrixWorld);nrm.copy(h.face.normal).applyMatrix3(nm).normalize();return nrm.y}
/* highest surface at (x,z) that is at most STEP above the feet; returns max(base, that surface) */
function floor(sc,st,x,z,base){
 const w=sc.userData._wc;if(!w||!w.solid||!w.solid.length)return base;
 const y0=st.fy+STEP+.04;if(base>=y0)return base;
 rc.set(o.set(x,y0,z),DOWN);rc.near=0;rc.far=y0-base+.02;
 const hits=rc.intersectObjects(w.solid,false);
 for(let i=0;i<hits.length;i++){const h=hits[i];if(!h.face)continue;const ny=worldNormalY(h);if(ny>.45||(h.object.material&&h.object.material.side===T.DoubleSide&&Math.abs(ny)>.45)){return Math.max(base,h.point.y)}}
 return base;
}
/* true when a wall or anything taller than a step stands between the ruler and (x,z) */
const FAN=[0,.7,-.7];
function blocked(sc,st,x,z){
 const w=sc.userData._wc;if(!w||!w.solid||!w.solid.length)return false;
 const dx=x-st.x,dz=z-st.z,len=Math.hypot(dx,dz);if(len<1e-6)return false;
 const bx=dx/len,bz=dz/len;
 for(let hi=0;hi<2;hi++){const hy=st.fy+(hi?H_HIGH:H_LOW);
  for(let k=0;k<FAN.length;k++){const a=FAN[k],c=Math.cos(a),s=Math.sin(a);d.set(bx*c-bz*s,0,bx*s+bz*c);rc.set(o.set(st.x,hy,st.z),d);rc.near=0;rc.far=len+RAD;
   if(rc.intersectObjects(w.solid,false).length)return true}}
 return false;
}
/* how far behind the ruler the camera may sit */
function cam(sc,st,y,f,dd){
 const w=sc.userData._wc;if(!w||!w.solid||!w.solid.length)return dd;
 d.set(-f[0],.35,-f[1]).normalize();rc.set(o.set(st.x,y+1.7,st.z),d);rc.near=0;rc.far=dd+.4;
 const h=rc.intersectObjects(w.solid,false);return h.length?Math.max(1.8,h[0].distance*.92-.4):dd;
}
/* a baked height map (tools/make_walk_map.mjs) makes a model walkable without scanning its triangles */
function addWalkMap(sc,group,hm,pos,yaw){
 group.userData.walkMapped=1;const c=Math.cos(yaw),s=Math.sin(yaw);
 if(sc.userData.floors)sc.userData.floors.push((x,z)=>{const dx=x-pos[0],dz=z-pos[1],lx=dx*c-dz*s,lz=dx*s+dz*c,i=Math.floor((lx-hm.x0)/hm.cell),j=Math.floor((lz-hm.z0)/hm.cell);if(i<0||j<0||i>=hm.nx||j>=hm.nz)return null;const v=hm.h[j*hm.nx+i];return v<0?null:group.position.y+v});
}
window.DS_walk={tick,ready,floor,blocked,cam,addWalkMap,STEP,rescan:sc=>{const w=sc.userData._wc;if(w)w.tAll=-1e9}};
})();
