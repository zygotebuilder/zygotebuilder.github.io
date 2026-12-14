/*  royal vehicles — a flying car driven by your assistants, or a chariot with a charioteer — plus the Royal Garage, destinations and a live minimap */
(()=>{"use strict";
if(!window.DS3||!window.DS)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,$=id=>document.getElementById(id),M3=X.M3,mesh=X.mesh;
let ride=null,vt="fly";
const gdm=M3(0xffd56b,{metalness:.85,roughness:.22,emissive:0x3a2800});
function flyCar(){const g=new T.Group(),w=M3(0xf4f4f6,{metalness:.5,roughness:.3}),body=mesh(new T.SphereGeometry(1,20,12),w);body.scale.set(3.2,.7,1.4);body.position.y=.8;g.add(body);
 const cab=mesh(new T.SphereGeometry(1,18,10,0,6.283,0,1.57),new T.MeshPhysicalMaterial({color:0xbfe8ff,metalness:.8,roughness:.05,transparent:true,opacity:.35,clearcoat:1}));cab.scale.set(1.8,1,1.1);cab.position.set(-.2,1.1,0);g.add(cab);
 [[0xff9933,.9],[0xf4f4f6,.75],[0x138808,.6]].forEach(([c,z])=>[-1,1].forEach(s=>g.add(mesh(new T.BoxGeometry(5.2,.12,.18),M3(c),0,.85,s*z))));
 [[-2,-1],[-2,1],[2,-1],[2,1]].forEach(([x,z])=>{g.add(mesh(new T.CylinderGeometry(.55,.7,.15,14),M3(0x333a44,{metalness:.7}),x,.35,z*1.1));const d=mesh(new T.CircleGeometry(.5,14),new T.MeshBasicMaterial({color:0x66ffee,transparent:true,opacity:.7,side:T.DoubleSide}),x,.25,z*1.1);d.rotation.x=-Math.PI/2;g.add(d)});
 const cr=mesh(new T.ConeGeometry(.25,.6,6),gdm,3,1.1,0);cr.rotation.z=-1.57;g.add(cr);return g}
function horse(){const g=new T.Group(),m=M3(0x6a3a1a,{roughness:.7}),legs=[],b=mesh(new T.SphereGeometry(1,12,8),m);b.scale.set(1.2,.6,.5);b.position.y=1.2;g.add(b);const nk=mesh(new T.CylinderGeometry(.18,.28,.9,8),m,1,1.7,0);nk.rotation.z=-.6;g.add(nk);g.add(mesh(new T.BoxGeometry(.7,.28,.3),m,1.5,2,0));const tl=mesh(new T.CylinderGeometry(.04,.1,.8,5),M3(0x15100c),-1.2,1.1,0);tl.rotation.z=.6;g.add(tl);
 [[.7,.22],[.7,-.22],[-.7,.22],[-.7,-.22]].forEach(([x,z])=>{const lg=new T.Group();lg.position.set(x,1,z);lg.add(mesh(new T.CylinderGeometry(.09,.06,1,6),m,0,-.5,0));g.add(lg);legs.push(lg)});g.userData.legs=legs;return g}
function chariot(){const g=new T.Group(),wd=M3(0x8a5a2a,{roughness:.7});g.add(mesh(new T.BoxGeometry(2.6,.3,2),wd,0,.9,0));
 [-1,1].forEach(s=>{g.add(mesh(new T.TorusGeometry(.85,.1,8,18),wd,0,.9,s*1.15));const hb=mesh(new T.CylinderGeometry(.12,.12,.3,8),gdm,0,.9,s*1.15);hb.rotation.x=Math.PI/2;g.add(hb)});
 [[-1.1,-.9],[-1.1,.9],[.4,-.9],[.4,.9]].forEach(a=>g.add(mesh(new T.CylinderGeometry(.06,.06,2,6),gdm,a[0],2,a[1])));g.add(mesh(new T.BoxGeometry(2.8,.12,2.2),M3(0xff9933,{emissive:0x331800}),-.3,3,0));g.add(mesh(new T.ConeGeometry(.2,.6,6),gdm,-.3,3.4,0));g.add(mesh(new T.BoxGeometry(4,.12,.12),wd,3,1.1,0));
 const hs=[-.8,.8].map(z=>{const h=horse();h.scale.setScalar(.9);h.position.set(4.6,0,z);g.add(h);return h});g.userData.horses=hs;return g}
function start(x,z,tp){const s=S(),st=X.curSt(),sc=X.curScene();if(s.view!=="world"||!st||!sc||s.visit||ride)return D.toast("Walk a capital world first (👑), then use the Royal Garage.");
 if(tp==="chariot"){const wl=-2+s.planets[s.selectedPlanet].water*.017;for(let i=1;i<=14;i++){const f=i/14;if(X.Hh(st.x+(x-st.x)*f,st.z+(z-st.z)*f)<wl+.1)return D.toast("A chariot cannot cross water — take the flying car.")}}
 ride={a:{x:st.x,z:st.z},b:{x,z},t:0,d:Math.max(3,Math.hypot(x-st.x,z-st.z)/(tp==="fly"?35:8)),type:tp,pi:s.selectedPlanet};D.closeModal();D.toast(tp==="fly"?"✈ Your assistants take the controls — the flying car lifts off":"🐎 The charioteer cracks the reins");window.DS_speak&&DS_speak("Charioteer",tp==="fly"?"Hold tight, we fly!":"Ho! Onward, my steeds!")}
window.DS_driveTo=(x,z,tp)=>start(x,z,tp||vt);
const old=window.DS_legacy;window.DS_legacy=(sc,pi,st)=>{const f=old?old(sc,pi,st):null;let veh=null;
 return(t,dt,s,pl,fo)=>{f&&f(t,dt,s,pl,fo);
  if(!ride||ride.pi!==pi){if(veh){sc.remove(veh);veh=null;if(pl)pl.userData.sit=false;if(fo)fo.forEach(q=>q.visible=true)}return}
  if(!veh){veh=ride.type==="fly"?flyCar():chariot();const dr=X.person(0x3a5fa8,false,false,{lite:1});dr.rotation.y=Math.PI/2;dr.position.set(ride.type==="fly"?1.1:.9,ride.type==="fly"?.55:.9,0);dr.userData.sit=ride.type==="fly";veh.add(dr);sc.add(veh);if(fo)fo.forEach(q=>q.visible=false)}
  ride.t+=dt;const u=Math.min(1,ride.t/ride.d),e=u*u*(3-2*u),x=ride.a.x+(ride.b.x-ride.a.x)*e,z=ride.a.z+(ride.b.z-ride.a.z)*e,hd=Math.atan2(ride.b.z-ride.a.z,ride.b.x-ride.a.x),gy=X.Hh(x,z),fly=ride.type==="fly",h=fly?gy+Math.min(10,ride.t*6,(1-u)*ride.d*6+1)+Math.sin(t*3)*.2:gy;
  s.x=x;s.z=z;s.a=Math.atan2(ride.b.x-ride.a.x,ride.b.z-ride.a.z);veh.position.set(x,h+(fly?.4:.1),z);veh.rotation.y=-hd;
  pl.userData.sit=true;pl.position.set(x,h+(fly?.75:.95),z);pl.rotation.y=s.a;
  if(veh.userData.horses)veh.userData.horses.forEach((hs,i)=>hs.userData.legs.forEach((lg,k)=>lg.rotation.z=Math.sin(t*9+k*1.6+i)*.7));
  if(u>=1){ride=null;D.toast("🏁 You have arrived")}}};
function garage(){const s=S(),sc=X.curScene(),st=X.curSt();if(s.view!=="world"||!sc||!sc.userData.marks||s.visit||!st)return D.toast("Walk a capital world first (👑), then open the Royal Garage.");
 const pi=s.selectedPlanet,dest=sc.userData.marks.filter(m=>!m.nolabel||m.k==="gate").map(m=>({n:m.name,icon:m.icon,x:m.x+(m.k==="gate"?-6:0),z:m.z+(m.k==="mahal"?22:m.r+4)})).concat((s.planets[pi].cities||[]).map(c=>({n:c.n+" (city)",icon:"🏙",x:c.x,z:c.z+16})));
 D.show("🚘 Royal Garage",vt==="fly"?"Your flying car awaits":"Your chariot awaits",`<div style="display:flex;gap:6px"><button class="go" id="vf" style="margin:0">✈ Flying car</button><button class="go" id="vc" style="margin:0">🐎 Chariot</button></div><p style="font-size:12px;color:var(--muted);line-height:1.5">Your assistants fly the car — fast, over any terrain. The charioteer drives the chariot — slow and scenic, ground only.</p>${dest.map((d,i)=>`<div class="sat"><span>${d.icon||""} ${d.n} · ${Math.round(Math.hypot(d.x-st.x,d.z-st.z))}m</span><span><button class="go" data-d="${i}" style="width:auto;padding:4px 10px;margin:0">Go</button></span></div>`).join("")}`);
 $("vf").onclick=()=>{vt="fly";garage()};$("vc").onclick=()=>{vt="chariot";garage()};document.querySelectorAll("#mBody [data-d]").forEach(b=>b.onclick=()=>{const d=dest[+b.dataset.d];start(d.x,d.z,vt)})}
const gb=document.createElement("button");gb.textContent="🚘 Royal Garage";gb.onclick=garage;document.querySelector(".navbtns").appendChild(gb);addEventListener("keydown",e=>{if((e.key==="g"||e.key==="G")&&S()&&S().view==="world"&&!D.modal)garage()});
/* minimap */
const mm=document.createElement("canvas");mm.width=mm.height=170;Object.assign(mm.style,{position:"absolute",left:"12px",bottom:"70px",zIndex:25,borderRadius:"14px",border:"1px solid rgba(160,205,255,.3)",display:"none",cursor:"pointer"});$("app").appendChild(mm);let big=false;mm.onclick=()=>{big=!big;mm.width=mm.height=big?320:170};
const KC={treasury:"#ffd56b",ministers:"#a98cff",workers:"#74e7a5",defence:"#ff6b6b",spaceport:"#59e7ff",agency:"#59e7ff",gate:"#ff9933",mahal:"#ff9933"};
setInterval(()=>{const sc=X.curScene(),st=X.curSt(),s=S(),show=sc&&sc.userData.roads&&st&&s&&s.view==="world"&&!s.visit&&!$("app").classList.contains("cinema");mm.style.display=show?"block":"none";if(!show)return;
 const c=mm.getContext("2d"),N=mm.width,R=big?260:130,k=N/(2*R),P=(x,z)=>[(x-st.x)*k+N/2,(z-st.z)*k+N/2];c.clearRect(0,0,N,N);c.fillStyle="rgba(10,24,44,.88)";c.fillRect(0,0,N,N);c.strokeStyle="#7a8290";c.lineCap="round";
 sc.userData.roads.forEach(r=>{const a=P(r.x0,r.z0),b=P(r.x1,r.z1);c.lineWidth=Math.max(2,r.w*k*.9);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
 (sc.userData.marks||[]).forEach(m=>{if(m.nolabel)return;const p=P(m.x,m.z);c.fillStyle=KC[m.k]||"#fff";c.beginPath();c.arc(p[0],p[1],big?5:3.5,0,6.3);c.fill();if(big){c.fillStyle="#fff";c.font="10px sans-serif";c.textAlign="center";c.fillText(m.name,p[0],p[1]-8)}});
 c.save();c.translate(N/2,N/2);c.rotate(Math.PI-st.a);c.fillStyle="#66ffee";c.beginPath();c.moveTo(0,-8);c.lineTo(5,6);c.lineTo(-5,6);c.closePath();c.fill();c.restore()},250);
})();
