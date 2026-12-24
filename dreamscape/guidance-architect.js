/* Guidance & City Architect — friendliness: Quick Start after naming, "what to do next" panel, help, quick travel, run toggle, City Architect (place facilities anywhere, water kept clear) */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,$=id=>document.getElementById(id),A=()=>S()&&S().ruler&&S().ruler.g==="queen"?"Maharani":"Maharaj";
const tile=t=>{const b=[...document.querySelectorAll(".tile,.navbtns button,button")].find(x=>x.textContent.includes(t));if(b)b.click();else D.toast("Open the menu and look for: "+t)};
const inWalk=()=>{const sc=X.curScene();return!!(sc&&sc.userData.solid&&X.curSt()&&S().view==="world"&&!X.busy())};
const visiting=()=>!!(window.DS_visit&&DS_visit());

/* ---------- Help text ---------- */
const HELP=`<div class="codex"><b>Move</b><br>W / A / S / D or arrow keys. On a phone: touch and hold the 3D view to walk forward, drag sideways to turn. <b>Shift</b> or the 🏃 button makes you run.</div>
<div class="codex"><b>Lost or stuck?</b><br>Tap <b>🧭 Go to</b> to jump straight to the Mahal, shops, treasury, space port or any building you placed.</div>
<div class="codex"><b>Enter buildings</b><br>Walk up to a building and tap the <b>Enter</b> button that appears. Inside, walk to people and tap <b>Talk</b>.</div>
<div class="codex"><b>Build your own city</b><br>Tap <b>🏗 Architect</b>, pick a facility, walk to the spot you like (the preview turns green when allowed) and tap <b>Build here</b>. Water and its shores are always kept clear.</div>
<div class="codex"><b>Your goal</b><br>Make worlds habitable, keep dharma high, rule well in the Sabha, and prepare for the Tamasi. The 🎯 box in the corner always tells you the next step.</div>`;
const help=()=>D.show("❓ How to play",A()+", here is everything in one place",HELP);

/* ---------- Quick Start once, right after the ruler is named ---------- */
function quick(){const s=S();s.qs=1;D.save();
 D.show("👑 Welcome — your first five minutes",A()+" "+(s.ruler?s.ruler.name:""),`<p style="line-height:1.6">You rule <b>Bhūmi Minor</b>. Your people need power, food and a plan. Do these in order:</p>
 <div class="codex"><b>1 · Build</b> — open <i>Build &amp; Govern</i>, raise a Solar Array and a Bioreactor.</div>
 <div class="codex"><b>2 · Terraform</b> — add a Terraform Station, then Habitat Domes. At 60% sustainability you claim the next world.</div>
 <div class="codex"><b>3 · Walk</b> — tap <i>Walk the World</i> and visit your capital. Use <b>🧭 Go to</b> if you get lost.</div>
 <div class="codex"><b>4 · Rule</b> — go to the Mahal to hold the Sabha. Wise choices raise your Dharma.</div>
 <div class="codex"><b>5 · Design</b> — use <b>🏗 Architect</b> to place shops, offices and homes wherever you like.</div>
 <button class="go" id="qsOk">Got it — show me the way</button><button class="go" id="qsH" style="background:#2a3a5a">Full controls &amp; help</button>`);
 $("qsOk").onclick=()=>D.closeModal();$("qsH").onclick=help}

/* ---------- Next-goal HUD ---------- */
const hud=document.createElement("div");Object.assign(hud.style,{position:"absolute",left:"10px",top:"74px",zIndex:58,maxWidth:"250px",background:"rgba(8,20,46,.88)",border:"1px solid #ff9933",borderRadius:"10px",padding:"8px 10px",font:"12px/1.4 system-ui,sans-serif",color:"#fff",display:"none"});
hud.innerHTML=`<div id="h13t" style="cursor:pointer"><b>🎯 Next step</b> <span id="h13c" style="float:right">▾</span></div><div id="h13b"><div id="h13g" style="margin:6px 0"></div><button class="go" id="h13a" style="width:100%;margin:0 0 6px;padding:6px">Show me</button><div id="h13r" style="display:flex;gap:5px;flex-wrap:wrap"></div><div id="h13p" style="display:none;margin-top:6px"></div></div>`;
$("app").appendChild(hud);let open=true;$("h13t").onclick=()=>{open=!open;$("h13b").style.display=open?"":"none";$("h13c").textContent=open?"▾":"▸"};
const chip=(t,f)=>{const b=document.createElement("button");b.textContent=t;Object.assign(b.style,{background:"#1c2c52",color:"#fff",border:"1px solid #3a5aa0",borderRadius:"8px",padding:"4px 8px",font:"11.5px system-ui",cursor:"pointer"});b.onclick=f;$("h13r").appendChild(b);return b};
const bRun=chip("🏃 Run: off",()=>{window.DS_run=!window.DS_run;bRun.textContent="🏃 Run: "+(window.DS_run?"on":"off")});
const bGo=chip("🧭 Go to",()=>travel());const bArch=chip("🏗 Architect",()=>archMenu());chip("❓ Help",help);
function goal(){const s=S(),has=id=>s.planets.some(p=>p.buildings&&p.buildings[id]>0),ln=((s.story||{}).legacy||[]).length,un=s.planets.filter(p=>p.unlocked).length,placed=Object.values(s.arch||{}).reduce((a,b)=>a+b.length,0);
 if(!has("solar"))return["Build a Solar Array — it powers everything.",()=>tile("Build")];
 if(!has("bioreactor"))return["Build a Bioreactor for food and biomass.",()=>tile("Build")];
 if(!has("terraform"))return["Build a Terraform Station to heal the air, water and life.",()=>tile("Build")];
 if(!s.walked)return["Tap “Walk the World” and look around your capital.",()=>tile("Walk")];
 if(ln===0)return["Hold the Sabha: tap Convene Council, or walk into the Mahal.",()=>tile("Council")];
 if(window.DS_architectGoal){const ag=DS_architectGoal();if(ag)return ag}
 if(window.DS_gurukulGoal){const gg=DS_gurukulGoal();if(gg)return gg}
 if(!placed)return["Try the Architect: place your first shop, office or home anywhere you like.",()=>archMenu()];
 if(!has("habitat"))return["Build Habitat Domes to grow your population.",()=>tile("Build")];
 if(un<2)return["Reach 60% sustainability to claim the next world — watch the bars on your world card.",()=>tile("Build")];
 if(!s.moonVisit||!Object.keys(s.moonVisit).length)return["Explore the moons: launch an expedition, then use 🌙 Moon Landings.",()=>tile("Moon")];
 return["Keep ruling wisely: decide in the Sabha, grow cities, and watch the Tamasi stars.",()=>tile("Council")]}
let act=null;
setInterval(()=>{const s=S();if(!s||!s.onboarded){hud.style.display="none";return}
 if(!s.qs&&!D.modal)quick();
 if(s.view==="world")s.walked=1;
 hud.style.display=(X.busy()||$("app").classList.contains("cinema"))?"none":"block";
 const[g,f]=goal();$("h13g").textContent=g;act=f;
 bGo.style.display=inWalk()?"":"none";bArch.style.display=inWalk()&&!visiting()?"":"none"},700);
$("h13a").onclick=()=>act&&act();

/* ---------- Quick travel ---------- */
function travel(){if(!inWalk())return D.toast("Open Walk the World first.");const sc=X.curScene(),mk=(sc.userData.marks||[]).slice();
 D.show("🧭 Go to","Jump to a place — no more getting stuck on roads",`<button class="go" data-g="c">🏛 Rajdhani Chowk (city centre)</button>`+mk.map((m,i)=>`<button class="go" data-g="${i}" style="background:#2a3a5a">${m.icon||"•"} ${m.name}</button>`).join(""));
 document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const st=X.curSt(),v=b.dataset.g;let m=v==="c"?{x:0,z:0,r:10,name:"the city centre"}:mk[+v],l=Math.hypot(m.x,m.z),dx=l<1?0:-m.x/l,dz=l<1?1:-m.z/l,p=(m.r||8)+3;st.x=m.x+dx*p;st.z=m.z+dz*p;st.a=Math.atan2(m.x-st.x,m.z-st.z);D.closeModal();D.toast("🧭 Arrived at "+m.name)})}

/* ---------- City Architect ---------- */
const TYPES=[["shop","🛍","Shop",40],["res","🏠","Residence",60],["office","🏢","Office complex",120],["workers","🏘","Workers' quarters",150],["ministers","🏛","Ministers' residence",250],["treasury","💰","Treasury",300],["defence","🛡","Defence quarters",300],["spaceport","🚀","Space Port",400],["hospital","🏥","Futuristic Planetary Hospital · Free Care",700],["park","🌳","Park",30]];
const COL={shop:0xf2b134,res:0xe0b890,office:0x5a7aa8,workers:0x9a8a74,ministers:0xe8dcc0,treasury:0xe8dcc0,defence:0x4a5668,spaceport:0xdde4ec,hospital:0xdce9ee,park:0x3f8f4e};
const AR={on:false,type:null,ghost:null,gsc:null,x:0,z:0,ok:false};
const arch=()=>{const s=S();if(!s.arch)s.arch={};const i=s.selectedPlanet;return s.arch[i]||(s.arch[i]=[])};
const wlv=()=>-2+S().planets[S().selectedPlanet].water*.017;
const spend=k=>{const s=S(),f=s.fin;if(f){if(f.k<k){D.toast("The treasury needs "+k+" Kosha.");return false}f.k-=k;return true}if(s.influence<k/2){D.toast("Need ☸"+k/2);return false}s.influence-=k/2;return true};
function reason(x,z){const wl=wlv(),H=X.Hh,sc=X.curScene();
 if(H(x,z)<wl+1)return"That spot is water or a shore — keep 12 units clear of water.";
 for(let k=0;k<12;k++){const a=k*.5236;if(H(x+Math.cos(a)*14,z+Math.sin(a)*14)<wl+.4)return"Too close to water — buildings keep a safe distance."}
 if(X.WV.r&&Math.abs(x-X.riverX(z))<32)return"Too close to the river.";if(X.WV.s&&x<X.seaX()+30)return"Too close to the sea.";
 const hospital=AR.type&&AR.type[0]==="hospital",clearance=hospital?28:10;
 if((sc.userData.solid||[]).some(o=>Math.hypot(x-o.x,z-o.z)<(o.r||7)+clearance))return hospital?"A hospital needs a spacious campus. Move farther from nearby buildings.":"Too close to another structure.";
 if((sc.userData.roads||[]).some(r=>r.x0!=null&&dseg(x,z,r)<(hospital?22:11)))return hospital?"The hospital needs a dedicated access forecourt, not a road. Move farther from the avenue.":"That is too close to a road — move onto a proper building plot.";
 if(Math.hypot(x,z)<14)return"Leave the central roundabout free.";return""}
function dseg(x,z,r){const dx=r.x1-r.x0,dz=r.z1-r.z0,l=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((x-r.x0)*dx+(z-r.z0)*dz)/l));return Math.hypot(x-r.x0-dx*u,z-r.z0-dz*u)}
function model(k){const g=new T.Group(),M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:.1},o||{})),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o},bx=(w,h,d)=>new T.BoxGeometry(w,h,d),cy=(r,h,n)=>new T.CylinderGeometry(r,r,h,n||14),c=COL[k]||0xcccccc,gold=M(0xffd56b,{metalness:.8,roughness:.3});
 if(k==="shop"||k==="res"){add(bx(9,5,9),M(c),0,2.5,0);const r=add(new T.ConeGeometry(7,3,4),M(k==="shop"?0xc0392b:0x8a3a3a),0,6.5,0);r.rotation.y=.785;if(k==="shop")add(bx(9.4,.5,2),M(0xff9933),0,3.6,4.8)}
 else if(k==="office"){add(bx(8,18,8),M(c,{metalness:.4}),0,9,0);for(let i=0;i<5;i++)add(bx(8.2,.7,8.2),M(0x9fe8ff,{emissive:0x2a8ab0,emissiveIntensity:.6}),0,3+i*3.2,0)}
 else if(k==="treasury"||k==="ministers"){add(bx(11,4,11),M(c),0,2,0);for(let i=0;i<4;i++)add(cy(.5,4.5,10),M(0xf4efe2),-4+i*2.7,2.2,5.6);add(new T.SphereGeometry(3.6,16,10,0,6.283,0,1.57),gold,0,4,0)}
 else if(k==="workers"){add(bx(14,4,5),M(c),0,2,-3.5);add(bx(14,4,5),M(c),0,2,3.5);add(bx(14.4,.5,5.4),M(0x6a5a44),0,4.2,-3.5);add(bx(14.4,.5,5.4),M(0x6a5a44),0,4.2,3.5)}
 else if(k==="defence"){add(bx(11,5,8),M(c,{metalness:.4}),0,2.5,0);[-4,4].forEach(x=>{add(cy(1.2,7,10),M(0x2a3444),x,3.5,4.6);add(new T.ConeGeometry(1.3,2,10),M(0xaa3030),x,8,4.6)})}
 else if(k==="spaceport"){add(cy(6.5,.8,24),M(0x39465a),0,.4,0);add(cy(1.3,7,14),M(0xf4f4f6,{metalness:.5}),0,4.3,0);add(new T.ConeGeometry(1.3,2.4,14),M(0xff9933),0,9,0)}
 else if(k==="hospital"){const w=M(0xdce9ee,{metalness:.25,roughness:.3}),glass=M(0x65d9ef,{metalness:.45,roughness:.12,emissive:0x16445a,emissiveIntensity:.7}),red=M(0xe44b67,{emissive:0x521020,emissiveIntensity:.45}),dark=M(0x263c52,{metalness:.55,roughness:.25});add(bx(30,8,22),w,0,4,0);add(bx(20,12,13),M(0xf4fbff),0,10,-8);add(bx(28,5,.3),glass,0,5.5,11.2);[-12,12].forEach(x=>{add(bx(7,6,18),M(0xf4fbff),x,3,0);add(bx(7.2,4,.35),glass,x,4,9.2)});add(bx(10,1.2,6),dark,0,.7,14);add(bx(5,3,.3),red,0,10.5,-14.9);add(cy(5,.6,24),dark,0,12,4);add(bx(1,5,.35),M(0xffffff),0,10.5,-15.1);add(bx(5,1,.35),M(0xffffff),0,10.5,-15.1);add(bx(16,.25,2),glass,0,8.5,11.5)}
 else{add(cy(6,.3,20),M(0x3f8f4e),0,.15,0);for(let i=0;i<5;i++){const a=i*1.256;add(cy(.3,3,6),M(0x6a4a2a),Math.cos(a)*3.5,1.5,Math.sin(a)*3.5);add(new T.SphereGeometry(1.4,8,6),M(0x2f8f4e),Math.cos(a)*3.5,3.6,Math.sin(a)*3.5)}}
 return g}
function addStruct(sc,r){const y=X.Hh(r.x,r.z),g=model(r.k);g.position.set(r.x,y,r.z);g.rotation.y=r.rot||0;sc.add(g);const hid=(k,v)=>Object.defineProperty(r,k,{value:v,writable:true,enumerable:false,configurable:true});hid('_o',[g]);
 if(window.DS_H&&DS_H.label){const lb=DS_H.label(r.icon+" "+r.name);lb.position.set(r.x,y+(r.k==="office"?24:13),r.z);sc.add(lb);r._o.push(lb)}
 const so=sc.userData.solid;hid('_s',{x:r.x,z:r.z,r:r.k==="hospital"?28:7,blockRadius:r.k==="hospital"?28:7});so.push(r._s);
 if(r.k!=="park"){const mk=sc.userData.marks||(sc.userData.marks=[]);hid('_m',{k:r.k,name:r.name,x:r.x,z:r.z,icon:r.icon,r:r.k==="hospital"?22:8});mk.push(r._m)}}
function removeStruct(sc,r){(r._o||[]).forEach(o=>sc.remove(o));const so=sc.userData.solid;if(r._s){const i=so.indexOf(r._s);if(i>=0)so.splice(i,1)}if(r._m&&sc.userData.marks){const i=sc.userData.marks.indexOf(r._m);if(i>=0)sc.userData.marks.splice(i,1)}}
setInterval(()=>{const sc=X.curScene(),s=S();if(!s||!s.onboarded||!sc||!sc.userData.solid||sc.userData.arch||s.view!=="world"||visiting())return;sc.userData.arch=1;arch().forEach(r=>addStruct(sc,r))},500);
function archMenu(){if(!inWalk()||visiting())return D.toast("Walk your own world to use the Architect.");
 D.show("🏗 City Architect","Choose what to build — you decide where",`<p style="font-size:12.5px;line-height:1.5">Pick a facility, then walk to your chosen spot. The preview turns <b style="color:#5f5">green</b> where building is allowed. Water, shores, roads and other buildings are kept clear. Your first building is free.</p>`+TYPES.map(t=>`<button class="go" data-t="${t[0]}" style="background:#2a3a5a">${t[1]} ${t[2]} — ${arch().length?"₭"+t[3]:"free"}</button>`).join("")+(arch().length?`<button class="go" id="dm" style="background:#5a2a2a">🗑 Demolish the nearest of your buildings (half refund)</button>`:""));
 document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{AR.type=TYPES.find(t=>t[0]===b.dataset.t);AR.on=true;D.closeModal();bar()});
 const dm=$("dm");if(dm)dm.onclick=()=>{D.closeModal();demolish()}}
function demolish(){const st=X.curSt(),sc=X.curScene(),L=arch();let bi=-1,bd=40;L.forEach((r,i)=>{const d=Math.hypot(r.x-st.x,r.z-st.z);if(d<bd){bd=d;bi=i}});if(bi<0)return D.toast("Walk closer to one of your buildings.");const r=L.splice(bi,1)[0];removeStruct(sc,r);if(r.k==="hospital"){const p=S().planets[S().selectedPlanet];p.buildings.hospital=Math.max(0,(p.buildings.hospital||0)-1)}const t=TYPES.find(q=>q[0]===r.k);if(t){const s=S();if(s.fin)s.fin.k+=t[3]/2;else s.influence+=t[3]/4}D.toast("Demolished "+r.name);D.save()}
function bar(){const p=$("h13p");p.style.display=AR.on?"block":"none";if(!AR.on)return;p.innerHTML=`<div style="margin-bottom:5px">Placing: <b>${AR.type[1]} ${AR.type[2]}</b><br><span id="h13m" style="color:#aaa"></span></div><button class="go" id="h13ok" style="width:100%;margin:0 0 4px;padding:6px">✔ Build here</button><button class="go" id="h13no" style="width:100%;margin:0;padding:6px;background:#5a2a2a">✖ Cancel</button>`;$("h13ok").onclick=place;$("h13no").onclick=()=>{AR.on=false;bar()}}
function place(){if(!AR.on||!AR.ok)return D.toast(reason(AR.x,AR.z)||"Move to an open spot.");const first=!arch().length;if(AR.type[0]==="hospital"&&(arch().some(r=>r.k==="hospital")||(S().planets[S().selectedPlanet].buildings.hospital||0)>0))return D.toast("This planet already has a hospital. Expand its capacity instead.");if(!first&&!spend(AR.type[3]))return;const st=X.curSt(),sc=X.curScene(),r={k:AR.type[0],icon:AR.type[1],name:AR.type[0]==="hospital"?"Planetary Hospital · Free Universal Care":AR.type[2],x:AR.x,z:AR.z,rot:-st.a};arch().push(r);addStruct(sc,r);if(r.k==="hospital"){const p=S().planets[S().selectedPlanet];p.buildings.hospital=(p.buildings.hospital||0)+1}D.toast("✔ "+r.name+" built");D.chron("🏗 The Architect raised a "+r.name+".");if(window.DS_news)DS_news("🏗 A new "+r.name+" was raised by the Architect's plan.");D.save();AR.on=false;bar()}
(function loop(){requestAnimationFrame(loop);const sc=X.curScene(),st=X.curSt();
 if(!AR.on||!inWalk()||visiting()){if(AR.ghost&&AR.gsc){AR.gsc.remove(AR.ghost);AR.ghost=null}if(AR.on&&!inWalk()){AR.on=false;bar()}return}
 if(!AR.ghost||AR.gsc!==sc){if(AR.ghost&&AR.gsc)AR.gsc.remove(AR.ghost);AR.ghost=new T.Mesh(new T.BoxGeometry(AR.type[0]==="hospital"?34:11,6,AR.type[0]==="hospital"?28:11),new T.MeshBasicMaterial({color:0x44ff66,transparent:true,opacity:.4,depthWrite:false}));AR.gsc=sc;sc.add(AR.ghost)}
 AR.x=st.x+Math.sin(st.a)*17;AR.z=st.z+Math.cos(st.a)*17;const why=reason(AR.x,AR.z);AR.ok=!why;AR.ghost.position.set(AR.x,X.Hh(AR.x,AR.z)+3,AR.z);AR.ghost.material.color.set(AR.ok?0x44ff66:0xff4444);const m=$("h13m");if(m)m.textContent=AR.ok?"Looks good — build here, or keep walking.":why})();
})();
