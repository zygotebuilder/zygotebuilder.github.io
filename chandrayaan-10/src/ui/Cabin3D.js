/* First-person cabin, drawn over the outside world. Press V to step outside. */
const cabin=new T.Scene(),eye=new T.PerspectiveCamera(60,1,.1,20),deck=new T.Group();cabin.add(deck,new T.AmbientLight(0x8090a8,.8));
{const l=new T.PointLight(0xffe2b8,.9,8);l.position.set(0,.8,-.5);cabin.add(l)}
const hole=(shape,pts)=>{const h=new T.Path();pts.forEach((p,i)=>h[i?'lineTo':'moveTo'](...p));shape.holes.push(h)};
{const wall=new T.Shape();[[-9,-9],[9,-9],[9,9],[-9,9]].forEach((p,i)=>wall[i?'lineTo':'moveTo'](...p));
 for(const k of[-1,1]){const pts=[[.07*k,.03],[1.42*k,.03],[1.22*k,.9],[.07*k,.9]];hole(wall,pts);
  const rim=new T.Line(new T.BufferGeometry().setFromPoints([...pts,pts[0]].map(p=>new T.Vector3(...p,-1.99))),new T.LineBasicMaterial({color:0x9aa7b5}));deck.add(rim)}
 mesh(new T.ShapeGeometry(wall),0x232a33,deck,0,0,-2)}
const flat=(w,h,map,x,y,z=-1.96)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);deck.add(o);return o};
function board(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c.getContext('2d'),new T.CanvasTexture(c),c]}
const flight=new T.CanvasTexture(pc);flight.minFilter=T.LinearFilter;flat(1.1,.458,flight,-.65,-.27);
const[tk,tt]=board(384,220);tt.minFilter=T.LinearFilter;flat(.8,.458,tt,.62,-.27);
let keysets=[],made='',inside=true;
function build(){keysets.forEach(k=>deck.remove(k.g));keysets=[];const list=LISTS[phase]||[];
 list.forEach((it,i)=>{const g=new T.Group();g.position.set((i-(list.length-1)/2)*.54,-.72,-1.95);deck.add(g);
  mesh(box(.46,.36,.04),0x12171e,g);const lever=mesh(box(.07,.17,.07),0xd8dde3,g,0,.05,.07),lamp=mesh(new T.SphereGeometry(.025,12,12),0x333333,g,.14,.1,.04);
  const[k,t]=board(256,80);k.fillStyle='#e8eef4';k.font='bold 25px sans-serif';k.textAlign='center';const words=it[0].split(' '),cut=Math.ceil(words.length/2);
  k.fillText(words.slice(0,cut).join(' '),128,32);k.fillText(words.slice(cut).join(' '),128,64);
  const tag=new T.Mesh(new T.PlaneGeometry(.44,.137),new T.MeshBasicMaterial({map:t,transparent:true}));tag.position.set(0,-.13,.12);g.add(tag);
  keysets.push({g,lever,lamp,name:it[0]})})}
const mark=new T.Mesh(new T.RingGeometry(5,7,40),new T.MeshBasicMaterial({color:0xffb020,side:T.DoubleSide}));mark.rotation.x=-Math.PI/2;mark.position.y=.4;site.add(mark);
const active=()=>inside&&!['intro','surface','end'].includes(phase);
const ray=new T.Raycaster();
W.r.domElement.addEventListener('pointerdown',e=>{if(!active())return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},eye);cabin.updateMatrixWorld(true);
 const k=keysets.find(k=>ray.intersectObject(k.g,true).length);if(!k)return;
 const b=[...sw.querySelectorAll('button')].find(b=>b.textContent.endsWith(k.name));if(b){b.click();if(!ready)$('radio').textContent=sw.lastChild.textContent}});
function cabinView(){
 if(['pad','ascent','orbit','entry'].includes(phase)){const a=phase==='ascent'?s.pitch*.4:-8;C.position.set(0,.95,0);C.lookAt(1,.95+Math.tan(a*Math.PI/180),0);rocket.visible=tower.visible=false}
 if(phase==='coast'){C.position.set(0,0,0);C.lookAt(W.moon.position);rocket.visible=false}
 if(phase==='land'||phase==='rise'){const p=lander.position;C.position.set(p.x,p.y+6,0);C.lookAt(p.x+10,p.y+6-(phase==='land'?5:1),0);C.rotateZ(lander.rotation.z);lander.visible=false}
 if(phase==='dock'||phase==='undock'){eagle.visible=false;C.position.set(0,0,phase==='dock'?6+m.d/4:30);C.lookAt(0,0,0)}}
const draw3d=W.r.render.bind(W.r);
W.r.render=(sc,cm_)=>{const on=active();pc.style.display=$('tm').style.display=on?'none':'';
 if(phase!==made){made=phase;build()}
 if(on){sw.style.display='none'}else if(!ready)sw.style.display='block';
 if(!on)return draw3d(sc,cm_);
 const keep=[rocket,lander].map(o=>o.visible);cabinView();draw3d(sc,cm_);[rocket,lander].forEach((o,i)=>o.visible=keep[i]);
 keysets.forEach((k,i)=>{const up=i<step;k.lever.rotation.x=up?-.55:.55;k.lamp.material.color.set(up?0x35e070:cadetMode&&i===step?0xffa020:0x333333);k.lamp.material.emissive.copy(k.lamp.material.color).multiplyScalar(.7)});
 tk.fillStyle='#04121c';tk.fillRect(0,0,384,220);tk.fillStyle='#7fe3ff';tk.font='19px monospace';($('tm').textContent||'STANDBY\nSwitches '+step+' of '+keysets.length).split('\n').forEach((l,i)=>tk.fillText(l,10,24+i*24,364));
 flight.needsUpdate=tt.needsUpdate=true;
 eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();const f=Math.min(1,eye.aspect*1.155/1.65);deck.scale.set(f,f,1);
 W.r.autoClear=false;W.r.clearDepth();draw3d(cabin,eye);W.r.autoClear=true};
addEventListener('keydown',e=>{if(e.code==='KeyV')inside=!inside});
{const b=document.createElement('button');b.textContent='Cabin / Outside (V)';b.style.cssText='position:fixed;z-index:4;left:50%;top:8px;transform:translateX(-50%)';b.onclick=()=>inside=!inside;document.body.appendChild(b)}
