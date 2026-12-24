/* asset-loader.js — the bridge for real 3D assets. Put .glb files in /assets, list them in assets/manifest.json, and they replace the
   built-in placeholder shapes automatically. Anything not listed keeps its placeholder, so you can add assets one at a time.
   Characters may carry animations named like Idle / Walk / Talk (any case, any prefix). */
(()=>{"use strict";
if(!window.THREE||!window.DS3)return;
const T=THREE,X=DS3;
const V=window.DS_BUILD||"";
const A=window.DS_assets={manifest:{models:{}},cache:{},errors:{},ready:false,
 has(id){return !!A.cache[id]},
 /* returns a fresh clone of the model, sized and centred as the manifest says, or null when the model is not available */
 make(id){const c=A.cache[id];if(!c)return null;
  const root=(T.SkeletonUtils&&T.SkeletonUtils.clone)?T.SkeletonUtils.clone(c.scene):c.scene.clone(true),g=new T.Group();g.add(root);
  const m=c.m||{},file=String(m.file||"").toLowerCase();
  /* Character assets share the game's human scale. Any future model placed in
     models/characters/ is normalized automatically; kind:"character" also
     works for assets stored elsewhere. Explicit fit.h overrides the default. */
  const isCharacter=m.kind==="character"||file.includes("/characters/");
  const targetH=(m.fit&&Number(m.fit.h)>0)?Number(m.fit.h):(isCharacter?1.75:0);
  let k=Number(m.scale)||1;
  if(isCharacter){
   /* Box3.setFromObject() in this project's Three.js version measures the
      undeformed geometry bounds of SkinnedMesh. That misses the bone-driven
      character body. Measure the actual skinned vertices in the bind pose
      instead, then scale the outer wrapper so the GLB's own rig/root scale
      remains intact. Cache the measurement because every astronaut instance
      shares the same source asset. */
   let b=c._characterBounds;
   if(!b){
    root.updateMatrixWorld(true);
    const box=new T.Box3();
    const read=(a,i,c)=>{
     const fn=["getX","getY","getZ","getW"][c],raw=a[fn](i);
     if(!a.normalized)return raw;
     const ar=a.array||(a.data&&a.data.array);
     if(ar instanceof Int8Array)return Math.max(raw/127,-1);
     if(ar instanceof Uint8Array)return raw/255;
     if(ar instanceof Int16Array)return Math.max(raw/32767,-1);
     if(ar instanceof Uint16Array)return raw/65535;
     if(ar instanceof Int32Array)return Math.max(raw/2147483647,-1);
     if(ar instanceof Uint32Array)return raw/4294967295;
     return raw;
    };
    const bindPos=new T.Vector3(),skinned=new T.Vector3(),tmp=new T.Vector3(),boneMat=new T.Matrix4();
    root.traverse(o=>{
     if(o.isSkinnedMesh&&o.geometry&&o.geometry.attributes){
      const at=o.geometry.attributes,pos=at.position,si=at.skinIndex,sw=at.skinWeight,sk=o.skeleton;
      if(pos&&si&&sw&&sk&&sk.bones&&sk.boneInverses){
       for(let i=0;i<pos.count;i++){
        bindPos.set(read(pos,i,0),read(pos,i,1),read(pos,i,2)).applyMatrix4(o.bindMatrix);
        skinned.set(0,0,0);
        for(let j=0;j<4;j++){
         const weight=read(sw,i,j);if(weight<=0)continue;
         const bi=read(si,i,j)|0,bone=sk.bones[bi],inverse=sk.boneInverses[bi];
         if(!bone||!inverse)continue;
         boneMat.multiplyMatrices(bone.matrixWorld,inverse);
         tmp.copy(bindPos).applyMatrix4(boneMat);
         skinned.addScaledVector(tmp,weight);
        }
        skinned.applyMatrix4(o.bindMatrixInverse).applyMatrix4(o.matrixWorld);
        box.expandByPoint(skinned);
       }
      }else if(pos){
       if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
       if(o.geometry.boundingBox){const mb=o.geometry.boundingBox.clone();mb.applyMatrix4(o.matrixWorld);box.union(mb)}
      }
     }else if(o.isMesh&&o.geometry){
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      if(o.geometry.boundingBox){const mb=o.geometry.boundingBox.clone();mb.applyMatrix4(o.matrixWorld);box.union(mb)}
     }
    });
    if(!box.isEmpty())c._characterBounds={min:box.min.clone(),max:box.max.clone()};
    b=c._characterBounds;
   }
   if(b){
    const h=b.max.y-b.min.y;
    if(h>1e-6)k*=targetH/h;
    const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2;
    g.scale.setScalar(k);
    g.position.set(-cx*k,-b.min.y*k,-cz*k);
    if(m.y)g.position.y+=m.y;
    g.rotation.y=(m.yaw||0)*Math.PI/180;
    g.userData.characterFit={measuredHeight:h,targetHeight:targetH,appliedScale:k};
    if(!c._characterFitLogged){console.info("[assets] character scale",id,g.userData.characterFit);c._characterFitLogged=true}
   }
  }else{
   root.updateMatrixWorld(true);
   const b=new T.Box3().setFromObject(root),sz=new T.Vector3();b.getSize(sz);
   if(targetH>0&&sz.y>1e-6)k*=targetH/sz.y;
   else if(m.fit){const f=m.fit;if(Number(f.w)>0&&sz.x>1e-6)k*=Number(f.w)/sz.x;else if(Number(f.d)>0&&sz.z>1e-6)k*=Number(f.d)/sz.z}
   root.scale.multiplyScalar(k);root.updateMatrixWorld(true);
   const b2=new T.Box3().setFromObject(root),cen=new T.Vector3();b2.getCenter(cen);
   root.position.x-=cen.x;root.position.z-=cen.z;root.position.y-=b2.min.y;
   if(m.y)root.position.y+=m.y;root.rotation.y=(m.yaw||0)*Math.PI/180;root.updateMatrixWorld(true);
  }
  const mxA=Math.min(8,(window.DS_R&&DS_R.capabilities.getMaxAnisotropy())||1);
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.isSkinnedMesh)o.frustumCulled=false;[].concat(o.material||[]).forEach(mm=>["map","normalMap","roughnessMap","metalnessMap","emissiveMap"].forEach(k=>{if(mm[k]&&mm[k].anisotropy<mxA)mm[k].anisotropy=mxA}))}});g.userData.asset=id;if(isCharacter)g.userData.noCollide=true;
  if(c.anims&&c.anims.length){const mixer=new T.AnimationMixer(root),acts={};c.anims.forEach(cl=>{const n=cl.name.toLowerCase();const role=/idle|stand|breath/.test(n)?"idle":/walk|run|stride/.test(n)?"walk":/talk|speak|gest/.test(n)?"talk":null;if(role&&!acts[role])acts[role]=mixer.clipAction(cl)});
   if(!acts.idle)acts.idle=mixer.clipAction(c.anims[0]);g.userData.mix={mixer,acts,cur:null,t:null};acts.idle.play();g.userData.mix.cur="idle"}
  return g}};
/* characters: a rig that has a glb replaces the placeholder person, and X.anim drives its animation clips */
const op=X.person,oa=X.anim;let nm=0,nf=0;
const count=p=>{let n=0;while(A.cache[p+(n+1)])n++;return n};
X.person=function(col,q,crown,opts){let id=null;if(opts&&typeof opts.asset==="string"&&A.has(opts.asset))id=opts.asset;else if(crown&&!q&&A.has("ruler_king"))id="ruler_king";else if(crown&&q&&A.has("ruler_queen"))id="ruler_queen";else if(opts&&opts.suit&&A.has("astronaut"))id="astronaut";
 else{const p=q?"citizen_female_":"citizen_male_",n=count(p);if(n)id=p+(1+((q?nf++:nm++)%n))}
 if(id){const g=A.make(id);if(g)return g}
 const ph=op.apply(X,arguments);ph.userData.noCollide=true;
 /* the model was asked for but is still downloading: this stand-in swaps itself for the real model in place */
 if(opts&&typeof opts.asset==="string"&&!A.ready){ph.userData.wantAsset=opts.asset;A.pending.push(ph)}return ph};
/* one Mahamatya everywhere: court, Mahal front, story scenes, interiors */
X.mahamatya=o=>X.person(0x3a5fa8,false,false,Object.assign({asset:"mahamatya"},o||{}));
A.pending=[];A.waiters=[];
A.whenReady=ms=>A.ready?Promise.resolve():new Promise(res=>{A.waiters.push(res);setTimeout(res,ms||10000)});
function upgradePending(){A.pending.splice(0).forEach(g=>{const id=g.userData.wantAsset;if(!id||!A.has(id))return;const c=A.make(id);if(!c)return;g.children.slice().forEach(ch=>g.remove(ch));g.add(c);g.userData.mix=c.userData.mix;g.userData.asset=id;g.userData.wantAsset=null})}
/* the world is only built once the models are in, so nothing is built twice and nobody is teleported by a late download */
{const dv=window.DS_view;if(dv)window.DS_view=function(v){if(v==="world"&&!A.ready){const a=arguments,s=this;if(window.DS&&DS.toast)DS.toast("Loading royal models…");A.whenReady(12000).then(()=>dv.apply(s,a));return}return dv.apply(this,arguments)}}
{const ew=X.enterWalk;if(ew)X.enterWalk=function(){if(!A.ready){const s=this;A.whenReady(12000).then(()=>ew.apply(s,[]));return}return ew.apply(this,arguments)}}
X.anim=function(g,t,m,talk){const mx=g&&g.userData&&g.userData.mix;if(!mx)return oa.apply(X,arguments);const dt=mx.t==null?0:Math.max(0,Math.min(.1,t-mx.t));mx.t=t;const want=talk&&mx.acts.talk?"talk":(m>.2&&mx.acts.walk)?"walk":"idle",a=mx.acts[want]||mx.acts.idle;
 if(a&&want!==mx.cur){const b=mx.acts[mx.cur];a.reset().play();if(b&&b!==a)b.crossFadeTo(a,.25,false);mx.cur=want}mx.mixer.update(dt)};
function script(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
(async()=>{if(location.protocol!=="file:")try{const r=await fetch("assets/manifest.json?v="+V);if(r.ok)A.manifest=await r.json()}catch(e){}
 const ids=Object.keys(A.manifest.models||{}).filter(k=>A.manifest.models[k].file);if(!ids.length){A.ready=true;A.waiters.splice(0).forEach(f=>f());return}
 try{await script("libs/GLTFLoader.js?v="+V);await script("libs/SkeletonUtils.js?v="+V);try{await script("libs/DRACOLoader.js?v="+V)}catch(e){}}catch(e){console.warn("loaders missing");A.ready=true;A.waiters.splice(0).forEach(f=>f());return}
 let meshopt=null;
 /* Meshopt-compressed models (smaller downloads) need this decoder. It ships in libs/, with a CDN as a backup. */
 try{await script("libs/meshopt_decoder.js?v="+V);if(window.MeshoptDecoder){meshopt=window.MeshoptDecoder;await meshopt.ready}}catch(e){
  try{const mod=await import("https://cdn.jsdelivr.net/npm/meshoptimizer@0.20.0/meshopt_decoder.module.js");meshopt=mod.MeshoptDecoder;await meshopt.ready}catch(e2){console.error("[assets] Meshopt decoder unavailable; compressed GLBs cannot load",e2)}}
 const L=new T.GLTFLoader();
 if(meshopt)L.setMeshoptDecoder(meshopt);
 if(T.DRACOLoader){const d=new T.DRACOLoader();d.setDecoderPath("libs/draco/");L.setDRACOLoader(d)}
 await Promise.all(ids.map(id=>new Promise(res=>{const m=A.manifest.models[id];
  console.info("[assets] loading",id,"assets/"+m.file);
  L.load("assets/"+m.file+"?v="+V,g=>{g.scene.traverse(o=>{if(o.isMesh&&o.material)[].concat(o.material).forEach(mm=>{["map","emissiveMap"].forEach(k=>{if(mm[k]){mm[k].encoding=T.LinearEncoding;mm.needsUpdate=true}})})});A.cache[id]={scene:g.scene,anims:g.animations,m};console.info("[assets] loaded model",id,"animations:",g.animations.map(a=>a.name));res()},undefined,e=>{A.errors[id]=e;console.error("[assets] could not load",id,m.file,e);res()})
 })));
 A.ready=true;console.log("[assets] loaded:",Object.keys(A.cache).join(", ")||"none");if(Object.keys(A.errors).length)console.error("[assets] failures:",A.errors);
 /* A world may have been built while GLBs were still loading. Rebuild it once a world character
    asset is ready, so both the astronaut and the Mahamatya outside the Mahal use their GLBs. */
 upgradePending();A.waiters.splice(0).forEach(f=>f());
 /* a world that was somehow built early is rebuilt in place, keeping the ruler where they stand */
 {const st=X.curSt&&X.curSt();if(st&&(A.cache.mahal||A.cache.mahamatya)&&window.DS&&DS.S&&DS.S.view==="world"){const w=X.buildWalk(st);w.walk=1;X.start(w,false)}}})();
})();
