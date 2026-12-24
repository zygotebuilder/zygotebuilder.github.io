/* model-placer.js — add a 3D model to the world WITHOUT writing code.
   1. Put the .glb in assets/models/<folder>/ .   2. Register it in assets/manifest.json under "models".
   3. Add a line to "placements" in the same file:
        {"model":"fountain","planet":"bhumi","at":[10,25],"yaw":90,"scale":1}
      planet: a planet id ("bhumi"), a list (["bhumi","jala"]), a number (planet index) or "*" for every world.
      optional: "y" (lift), "walk":"models/x/x.walk.json" (baked walk map for big enterable buildings), "solid":false (walk through it).
   Reload. Solid models are collidable automatically and anything with steps can be climbed (see walk-collision.js).
   Or run:  node tools/add-model.mjs my-model.glb --id fountain --folder props --h 3 --planet bhumi --at 10,25 */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,A=()=>window.DS_assets;
const match=(p,pi)=>{if(p==null||p==="*")return true;const id=D.PLANETS[pi]&&D.PLANETS[pi].id;return[].concat(p).some(q=>q===id||q===pi||String(q).toLowerCase()===String(id).toLowerCase())};
const old=window.DS_legacy;
window.DS_legacy=(sc,pi,st)=>{
 const f=old?old(sc,pi,st):null,a=A(),list=(a&&a.manifest&&a.manifest.placements)||[],mixers=[];
 list.forEach(pl=>{try{
  if(!pl||!pl.model||!match(pl.planet,pi)||!a.has(pl.model))return;
  const at=pl.at||[0,0],x=at[0],z=at[1],g=a.make(pl.model);if(!g)return;
  const o=new THREE.Group();o.add(g);o.scale.setScalar(pl.scale||1);o.rotation.y=(pl.yaw||0)*Math.PI/180;
  o.position.set(x,X.Hh(x,z)+(pl.y||0),z);o.userData.placed=pl.model;if(pl.solid===false)o.userData.noCollide=true;
  sc.add(o);if(g.userData.mix)mixers.push(g);
  if(pl.walk&&window.DS_walk&&location.protocol!=="file:")fetch("assets/"+pl.walk+"?v="+(window.DS_BUILD||"")).then(r=>r.json()).then(hm=>DS_walk.addWalkMap(sc,o,hm,[x,z],o.rotation.y)).catch(e=>console.warn("[placer] walk map failed",pl.walk,e));
  if(window.DS_walk)DS_walk.rescan(sc);
 }catch(e){console.warn("[placer] could not place",pl&&pl.model,e)}});
 return(t,dt,pp)=>{if(typeof f==="function")f(t,dt,pp);for(let i=0;i<mixers.length;i++)X.anim(mixers[i],t,0,false)}};
})();
