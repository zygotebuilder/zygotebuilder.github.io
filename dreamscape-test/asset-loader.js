/* asset-loader.js — the bridge for real 3D assets. Put .glb files in /assets, list them in assets/manifest.json, and they replace the
   built-in placeholder shapes automatically. Anything not listed keeps its placeholder, so you can add assets one at a time.
   Characters may carry animations named like Idle / Walk / Talk (any case, any prefix). */
(()=>{"use strict";
if(!window.THREE||!window.DS3)return;
const T=THREE,X=DS3;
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
  root.traverse(o=>{if(o.isSkinnedMesh&&o.computeBoundingBox)o.computeBoundingBox()});
  root.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(root,true),sz=new T.Vector3();b.getSize(sz);
  let k=Number(m.scale)||1;
  if(targetH>0&&sz.y>1e-6)k*=targetH/sz.y;
  else if(m.fit){const f=m.fit;if(Number(f.w)>0&&sz.x>1e-6)k*=Number(f.w)/sz.x;else if(Number(f.d)>0&&sz.z>1e-6)k*=Number(f.d)/sz.z}
  root.scale.multiplyScalar(k);root.updateMatrixWorld(true);
  const b2=new T.Box3().setFromObject(root),cen=new T.Vector3();b2.getCenter(cen);
  root.position.x-=cen.x;root.position.z-=cen.z;root.position.y-=b2.min.y;
  if(m.y)root.position.y+=m.y;root.rotation.y=(m.yaw||0)*Math.PI/180;root.updateMatrixWorld(true);
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.userData.asset=id;
  if(c.anims&&c.anims.length){const mixer=new T.AnimationMixer(root),acts={};c.anims.forEach(cl=>{const n=cl.name.toLowerCase();const role=/idle|stand|breath/.test(n)?"idle":/walk|run|stride/.test(n)?"walk":/talk|speak|gest/.test(n)?"talk":null;if(role&&!acts[role])acts[role]=mixer.clipAction(cl)});
   if(!acts.idle)acts.idle=mixer.clipAction(c.anims[0]);g.userData.mix={mixer,acts,cur:null,t:null};acts.idle.play();g.userData.mix.cur="idle"}
  return g}};
/* characters: a rig that has a glb replaces the placeholder person, and X.anim drives its animation clips */
const op=X.person,oa=X.anim;let nm=0,nf=0;
const count=p=>{let n=0;while(A.cache[p+(n+1)])n++;return n};
X.person=function(col,q,crown,opts){let id=null;if(crown&&!q&&A.has("ruler_king"))id="ruler_king";else if(crown&&q&&A.has("ruler_queen"))id="ruler_queen";else if(opts&&opts.suit&&A.has("astronaut"))id="astronaut";
 else{const p=q?"citizen_female_":"citizen_male_",n=count(p);if(n)id=p+(1+((q?nf++:nm++)%n))}
 if(id){const g=A.make(id);if(g)return g}return op.apply(X,arguments)};
X.anim=function(g,t,m,talk){const mx=g&&g.userData&&g.userData.mix;if(!mx)return oa.apply(X,arguments);const dt=mx.t==null?0:Math.max(0,Math.min(.1,t-mx.t));mx.t=t;const want=talk&&mx.acts.talk?"talk":(m>.2&&mx.acts.walk)?"walk":"idle",a=mx.acts[want]||mx.acts.idle;
 if(a&&want!==mx.cur){const b=mx.acts[mx.cur];a.reset().play();if(b&&b!==a)b.crossFadeTo(a,.25,false);mx.cur=want}mx.mixer.update(dt)};
function script(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
(async()=>{if(location.protocol!=="file:")try{const r=await fetch("assets/manifest.json");if(r.ok)A.manifest=await r.json()}catch(e){}
 const ids=Object.keys(A.manifest.models||{}).filter(k=>A.manifest.models[k].file);if(!ids.length){A.ready=true;return}
 try{await script("libs/GLTFLoader.js");await script("libs/SkeletonUtils.js");try{await script("libs/DRACOLoader.js")}catch(e){}}catch(e){console.warn("loaders missing");A.ready=true;return}
 let meshopt=null;
 /* This astronaut GLB requires EXT_meshopt_compression. GLTFLoader supports the
    extension, but it cannot decode it until MeshoptDecoder is explicitly attached. */
 if(ids.includes("astronaut")){
  try{
   const mod=await import("https://cdn.jsdelivr.net/npm/meshoptimizer@0.20.0/meshopt_decoder.module.js");
   meshopt=mod.MeshoptDecoder;
   await meshopt.ready;
  }catch(e){console.error("[assets] Meshopt decoder unavailable; compressed astronaut GLB cannot load",e)}
 }
 const L=new T.GLTFLoader();
 if(meshopt)L.setMeshoptDecoder(meshopt);
 if(T.DRACOLoader){const d=new T.DRACOLoader();d.setDecoderPath("libs/draco/");L.setDRACOLoader(d)}
 await Promise.all(ids.map(id=>new Promise(res=>{const m=A.manifest.models[id];
  if(id==="astronaut"&&!meshopt){A.errors[id]=new Error("Missing MeshoptDecoder for EXT_meshopt_compression");res();return}
  console.info("[assets] loading",id,"assets/"+m.file);
  L.load("assets/"+m.file,g=>{A.cache[id]={scene:g.scene,anims:g.animations,m};console.info("[assets] loaded model",id,"animations:",g.animations.map(a=>a.name));res()},undefined,e=>{A.errors[id]=e;console.error("[assets] could not load",id,m.file,e);res()})
 })));
 A.ready=true;console.log("[assets] loaded:",Object.keys(A.cache).join(", ")||"none");if(Object.keys(A.errors).length)console.error("[assets] failures:",A.errors);
 /* A world may have been built while GLBs were still loading. Rebuild it once the astronaut is ready,
    otherwise its characters would remain the procedural placeholders for that entire visit. */
 if(A.cache.astronaut&&window.DS&&window.DS.S&&window.DS.S.view==="world"&&window.DS_view)window.DS_view("world")})();
})();
