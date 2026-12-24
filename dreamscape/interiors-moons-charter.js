/* Interiors, voices, moon landings & Imperial Charter — walkable building interiors, voices on every dialogue, moon-surface landings, Imperial Charter (merge / vassal control), extra storylines */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,$=id=>document.getElementById(id),mesh=X.mesh,M3=X.M3,pick=a=>a[Math.floor(Math.random()*a.length)];
const queen=()=>!!(S()&&S().ruler&&S().ruler.g==="queen"),A=()=>queen()?"Maharani":"Maharaj",RC=()=>queen()?0xd63a6b:0xff9933;
const speak=(w,t)=>window.DS_speak&&DS_speak(w,t),news=t=>{D.chron(t);window.DS_news&&DS_news(t)};
const tile=t=>{const b=[...document.querySelectorAll(".tile,.navbtns button")].find(x=>x.textContent.includes(t));if(b)b.click()};
const B=(w,h,d,c,x,y,z,o)=>mesh(new T.BoxGeometry(w,h,d),M3(c,o),x,y,z),C=(r,h,c,x,y,z,o)=>mesh(new T.CylinderGeometry(r,r,h,14),M3(c,o),x,y,z),glow=(c,e)=>({emissive:c,emissiveIntensity:e||.7});

/* ---------- 1. every character speaks: voice follows the dialogue box ---------- */
{const cT=$("cTxt"),cW=$("cWho");let last="";
 if(cT&&cW)new MutationObserver(()=>{const t=cT.textContent;if(!t||t===last)return;last=t;setTimeout(()=>{last=""},1500);let w=cW.textContent||"";const rt=D.rulerTitle?D.rulerTitle():"";if(/^(King|Queen|Ruler|Maharaja|Maharani|Maharaj)$/i.test(w))w=rt||"Maharaja";speak(w,t)}).observe(cT,{childList:true,characterData:true,subtree:true})}

/* ---------- 2. walkable interiors ---------- */
const K={};let held=false,turn=0,lx=0;
addEventListener("keydown",e=>{K[e.key]=1;if(IN.on&&e.key.startsWith("Arrow"))e.preventDefault()});addEventListener("keyup",e=>K[e.key]=0);
const cv=$("c3d");cv.addEventListener("pointerdown",e=>{held=true;lx=e.clientX});addEventListener("pointerup",()=>held=false);cv.addEventListener("pointermove",e=>{if(held){turn-=(e.clientX-lx)*.006;lx=e.clientX}});
const IN={on:false};
const ui=document.createElement("div");Object.assign(ui.style,{position:"absolute",left:"50%",bottom:"130px",transform:"translateX(-50%)",display:"none",gap:"8px",zIndex:75,flexWrap:"wrap",justifyContent:"center"});$("app").appendChild(ui);
const mkb=(t,f,bg)=>{const b=document.createElement("button");b.className="go";b.textContent=t;Object.assign(b.style,{width:"auto",padding:"9px 14px",margin:0});if(bg)b.style.background=bg;b.onclick=f;ui.appendChild(b);return b};
const bTalk=mkb("💬 Talk",()=>IN.talk&&IN.talk()),bBiz=mkb("📋 Official business",()=>IN.biz&&IN.biz(),"#2a3a5a"),bOrder=mkb("👑 Royal directive",()=>IN.directive&&IN.directive(),"#5a4a20"),bOut=mkb("🚪 Exit building",()=>IN.out&&IN.out(),"#5a2a2a");
const st=()=>S().story||{},dh=()=>S().dharmaIndex||0;
/* dialogue lines per kind — some react to the realm's state */
const LN={
 treasury:[["Treasurer",()=>pick(["Every coin is counted, "+A()+".","Light taxes bring heavy harvests, as the Arthashastra teaches.","The vault is sealed by your hand alone."])],["Auditor",()=>S().fin&&S().fin.k<0?"We are in debt. Even the gold crates are IOUs.":"The ledgers balance — a rare joy."],["Clerk",()=>"Startups pay their charter fees on time now."]],
 ministers:[["Mahamatya",()=>dh()>=30?"The people bless your name, "+A()+".":dh()>-30?"We walk the knife-edge of dharma and artha.":"I fear for the throne, "+A()+". Mend the people's trust."],["Finance Minister",()=>"A budget is a moral document, "+A()+"."],["Defence Minister",()=>st().ch>=3?"Tamasi ships are on the long-range scopes.":"The skies are quiet — for now."],["Science Minister",()=>"Our moons whisper secrets. Send more expeditions."],["Rajguru",()=>"Rule from the heart; the Sabha will follow."]],
 workers:[["Foreman",()=>dh()>=0?"The shifts are fair and the tea is hot.":"Wages are late. Tempers are short."],["Worker",()=>pick(["My daughter wants to be an engineer.","Build us homes near the mills, "+A()+"."])],["Union leader",()=>"We ask only for dignity."]],
 defence:[["Defence Chief",()=>"Defence stands at "+(window.DS_story?DS_story.defence():0).toFixed(1)+". The Space Agency and the army share one command."],["Military Liaison",()=>st().threat>60?"Threat is high. Arm the platforms.":"Patrols report nothing unusual."],["Cadet",()=>"I will guard the sky, "+A()+"!"]],
 spaceport:[["Mission Control",()=>"Reusable rockets carry 20 to 50 settlers. Chief "+A()+", the pad is yours."],["Pilot",()=>"Pushpak is fuelled. Where to?"],["Military Liaison",()=>"Satellites toward Tamas are on schedule."]],
 shop:[["Shopkeeper",()=>pick(["Fresh saffron, "+A()+"! Taste it.","The bazaar thrives while the roads stay open."])],["Customer",()=>"Wide footpaths, fair prices. A good market."]],
 office:[["Chief executive",()=>"Charter the next startup and watch it grow, "+A()+"."],["Analyst",()=>"Quarterly numbers look strong."],["Intern",()=>"I am building a rocket-fuel marketplace!"]],
 res:[["Resident",()=>dh()>=20?"We love our ruler. The wards are clean and safe.":"We pay our taxes and wait to see the Sabha's work."],["Child",()=>"Will you take me to the Moon one day?"]],
 base:[["Engineer",()=>"All systems nominal."],["Technician",()=>"Upgrade the level and everything hums louder."]],
 hospital:[["Chief Healer",()=>"Welcome to the Universal Care Centre, "+A()+". Every resident receives treatment without a bill. The treasury, not the patient, pays."],["Matron Kavya",()=>"The neonatal intensive-care unit, maternity suites and paediatric ward are staffed around the clock."],["Public Health Officer",()=>"Our AI diagnostics, genomic screening and remote-care network cover every district. No citizen is turned away for lack of money."],["Emergency Surgeon",()=>"The trauma theatre is ready. Autonomous ambulances and the rooftop medevac pad are linked to the planetary response grid."],["Resident",()=>"My treatment was free, and the doctors explained every step. Please keep the hospital well supplied."]],
 legacy:[["Staff",()=>"Your decision built this. We are glad to serve."]]};
const ROOM={ // [floor, wall, props]
 treasury:[0x3a3226,0x6a5a38,(g,so)=>{g.add(C(3.2,.6,0xb8a050,0,2.8,-9.6,{metalness:.8}));g.children.at(-1).rotation.x=1.5708;for(let i=0;i<8;i++){const x=-8+i*2.3;g.add(B(1.6,.8+i%3*.4,1.2,0xffd56b,x,.5,-7,{metalness:.9,roughness:.25}))}[-4,4].forEach(x=>{g.add(B(3,1,1.4,0x4a2e16,x,.5,3));so.push([x,3,1.8])})}],
 ministers:[0xe8dcc0,0x8a6a40,(g,so)=>{g.add(C(3,.9,0x4a2e16,0,.5,-2));so.push([0,-2,3.4]);for(let i=0;i<6;i++){const a=i*1.047;g.add(B(.8,.9,.8,0x8a1c2a,Math.cos(a)*4.2,.45,-2+Math.sin(a)*4.2))}[-9,9].forEach(x=>[-7,5].forEach(z=>{g.add(C(.35,1.6,0x6a4a2a,x,.8,z));g.add(mesh(new T.SphereGeometry(1,10,8),M3(0x2f8f4e),x,2.2,z));so.push([x,z,.8])}))}],
 workers:[0x6a6258,0x7a8a9a,(g,so)=>{for(let i=0;i<4;i++)[-8,8].forEach(x=>{g.add(B(2.2,.7,5,0x8a7a64,x,.4,-7+i*4.2));g.add(B(2.2,.2,5,0xc8b8a0,x,.85,-7+i*4.2));so.push([x,-7+i*4.2,2.6])});g.add(B(4,.8,1.4,0x5a4a34,0,.4,-3));so.push([0,-3,2])}],
 defence:[0x2c3440,0x3a4658,(g,so)=>{g.add(B(7,.9,4.5,0x0a3a5a,0,.5,-3,glow(0x2ad0ff,.6)));so.push([0,-3,4]);[-9,9].forEach(x=>{for(let i=0;i<3;i++)g.add(B(.6,2.4,1.4,0x1a2230,x,1.2,-8+i*3.4))});for(let i=0;i<5;i++)g.add(B(1.8,1.1,.15,0x0a1a2a,-6+i*3,3.6,-10,glow(0x39ffa0,.5)))}],
 spaceport:[0x39465a,0x24304a,(g,so)=>{g.add(B(22,5,.2,0x2a6aa0,0,3,-10.4,glow(0x6ab4ff,.5)));const r=mesh(new T.ConeGeometry(1.4,6,14),M3(0xf4f4f6,{metalness:.5}),0,3,-12);r.add(mesh(new T.CylinderGeometry(1.4,1.4,6,14),M3(0xf4f4f6,{metalness:.5}),0,-3,0));g.add(r);[-6,-2,2,6].forEach(x=>{g.add(B(2.6,1,1.2,0x1a2230,x,.5,-5));g.add(B(2.2,.8,.1,0x39ffa0,x,1.7,-5.5,glow(0x39ffa0,.8)));so.push([x,-5,1.6])})}],
 shop:[0xc9b48a,0xf2e4c8,(g,so)=>{[-9,9].forEach(x=>{for(let r=0;r<3;r++)for(let i=0;i<6;i++)g.add(B(.7,.5,.7,[0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a][(i+r)%4],x,.9+r*1.1,-9+i*1.6));g.add(B(.8,3.4,12,0x8a6a3a,x,1.7,-4));so.push([x,-4,1.4],[x,-8,1.2],[x,0,1.2])});g.add(B(6,1.1,1.4,0x6a4a2a,0,.55,-6));so.push([0,-6,2.4])}],
 office:[0x8a96a4,0xdde4ec,(g,so)=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=-6+i*6,z=-6+j*5;g.add(B(3.2,.8,1.6,0x6a7a8a,x,.4,z));g.add(B(1.4,.9,.1,0x0a1a2a,x,1.3,z-.5,glow(0x39d0ff,.8)));so.push([x,z,2])}}],
 res:[0x9a7a52,0xefe0c4,(g,so)=>{g.add(B(5,.9,1.8,0x8a3a3a,-5,.45,-8));so.push([-5,-8,2.8]);g.add(B(2.6,.7,2.6,0x5a3a1a,0,.35,-3));so.push([0,-3,1.8]);g.add(C(.15,2.2,0x333333,6,1.1,-8));g.add(mesh(new T.SphereGeometry(.6,10,8),M3(0xffe9a8,glow(0xffd070,1)),6,2.4,-8))}],
 base:[0x555b66,0x3a4250,(g,so)=>{for(let i=0;i<5;i++){const x=-8+i*4;g.add(C(1.2,4,0x7a8494,x,2,-8,{metalness:.6}));g.add(C(1.3,.3,0x39ffa0,x,3.2,-8,glow(0x39ffa0,.9)));so.push([x,-8,1.6])}}],
 hospital:[0xe7edf0,0x9bb7c5,(g,so)=>{const glass=0x65d9ef,white=0xf4fbff,blue=0x29465d;g.add(B(11,.8,5,white,0,.5,-6));so.push([0,-6,3.2]);[-8,8].forEach(x=>{g.add(B(3,2.8,4,0xc9e3eb,x,1.4,-6));g.add(B(2.2,.2,2.8,glass,x,2.9,-6,glow(0x59e7ff,.5)));so.push([x,-6,2])});g.add(B(7,1.2,2,blue,0,.6,1));so.push([0,1,2.8]);g.add(B(5,3,.25,glass,0,3,-10,glow(0x59e7ff,.7)));g.add(B(1,4,.3,0xc93b4a,0,3,-10));[-9,0,9].forEach(x=>{g.add(B(3.2,2.6,3.8,white,x,1.3,5));g.add(B(2.8,.15,2.8,glass,x,2.7,5,glow(0x59e7ff,.35)));so.push([x,5,2])});g.add(B(8,3,1.2,blue,0,1.5,-2));g.add(B(6,.2,.2,glass,0,3.1,-2,glow(0x59e7ff,.8)));g.add(B(10,2,.25,glass,0,4.2,-10,glow(0x59e7ff,.5)))}]};
ROOM.agency=ROOM.spaceport;ROOM.house=ROOM.res;ROOM.legacy=ROOM.base;
const ROLEC=[0x3a5fa8,0x8a3a8a,0xa83a3a,0x2f8f6a,0xc9a23a,0xf0f0e0];
function interior(k,m,orig){
 if(IN.on||X.busy())return;
 const kk=ROOM[k]?k:"base",R=ROOM[kk],W=24,Dp=22,sc=new T.Scene(),so=[];sc.background=new T.Color(0x120d0a);sc.fog=new T.Fog(0x120d0a,18,48);
 sc.add(new T.AmbientLight(0xffe8c8,.75));sc.add(new T.HemisphereLight(0xfff4e0,0x332211,.5));[[0,5.2,-4],[-8,5.2,4],[8,5.2,4]].forEach(p=>{const l=new T.PointLight(0xffe2b0,1.1,30);l.position.set(...p);sc.add(l)});
 sc.add(B(W,.3,Dp,R[0],0,-.15,0,{roughness:.35}));sc.add(B(W,.3,Dp,0xd8cdb8,0,6.2,0));
 sc.add(B(W,6,.4,R[1],0,3,-Dp/2));sc.add(B(W,6,.4,R[1],0,3,Dp/2));sc.add(B(.4,6,Dp,R[1],-W/2,3,0));sc.add(B(.4,6,Dp,R[1],W/2,3,0));
 const dp=new T.Group();dp.position.set(-1.5,0,Dp/2-.25);dp.add(B(3,4.2,.3,0x5a3a1a,1.5,2.1,0));dp.add(mesh(new T.SphereGeometry(.12,8,6),M3(0xffd56b,{metalness:.8}),2.6,2.1,.22));sc.add(dp);let dO=1,age=0;sc.add(mesh(new T.SphereGeometry(.18,10,8),M3(0x39ffa0,glow(0x39ffa0,1)),0,5,Dp/2-.4));
 const g=new T.Group();sc.add(g);R[2](g,so);so.push([0,Dp/2-1,2]);
 const sav=Object.assign({},X.curSt()||{}),L=(LN[kk]||LN.base),npcs=[];
 L.forEach((l,i)=>{const q=person_(i,l[0]),n=L.length,x=n===1?0:(i-(n-1)/2)*5.2,z=-1.5-(i%2)*3;q.position.set(x,0,z);q.rotation.y=Math.PI*(i%2?.9:1.1);sc.add(q);npcs.push({q,n:l[0],f:l[1],x,z});so.push([x,z,.9])});
 const pl=X.person(RC(),queen(),true);sc.add(pl);const s0={x:0,z:Dp/2-3,a:Math.PI};let near=null,tt=0;
 const cam=new T.PerspectiveCamera(62,innerWidth/innerHeight,.1,120);
 const hide=()=>{ui.style.display="none";IN.on=false};
 IN.on=true;IN.out=()=>{hide();X.hideSay();const w=X.buildWalk(sav);w.walk=1;X.start(w,false);X.setMusic(null)};
 IN.biz=()=>{if(kk!=="hospital"){try{orig(m)}catch(e){D.toast("Nothing more to discuss here.")}return}const p=S().planets[S().selectedPlanet],f=S().fin||{},lv=p.buildings.hospital||0;D.show("🏥 Universal Care Centre","Hospital administration · all treatment is free",`<div class="codex"><b>Free care charter</b><br>No consultation fees, medicine charges, surgery bills or maternity fees. Healthcare is funded by the public budget, with a minimum allocation of 3%.</div><div class="grid"><div class="card"><b>AI diagnostics</b><br>Continuous screening</div><div class="card"><b>Trauma & ICU</b><br>24-hour emergency</div><div class="card"><b>Maternity & neonatal</b><br>Safe birth care</div><div class="card"><b>Remote clinics</b><br>Planet-wide access</div></div><p>Hospital level: <b>${lv}</b> · Healthcare budget: <b>${(f.healthPct||3).toFixed(0)}%</b></p><button class="go" id="hMobile">🚑 Dispatch mobile clinics · public fund ₭80</button><button class="go" id="hUpgrade">🧬 Upgrade diagnostic and ICU capacity · ₭250</button><button class="go" id="hReport" style="background:#2a3a5a">📋 Open planetary health report</button>`);$("hMobile").onclick=()=>{if(f.k<80)return D.toast("The public healthcare fund needs 80 Kosha.");f.k-=80;S().dharmaIndex=Math.min(100,S().dharmaIndex+1);D.chron("🚑 Mobile clinics dispatched across "+D.PLANETS[S().selectedPlanet].n+".");D.save();D.toast("Mobile clinics are serving remote settlements.");D.closeModal()};$("hUpgrade").onclick=()=>{if(f.k<250)return D.toast("The treasury needs 250 Kosha.");f.k-=250;p.buildings.hospital=lv+1;D.chron("🧬 Hospital diagnostic and ICU capacity upgraded on "+D.PLANETS[S().selectedPlanet].n+".");D.save();D.toast("Hospital systems upgraded.");D.closeModal()};$("hReport").onclick=()=>{D.closeModal();orig(m)}};
 IN.directive=()=>{D.show("👑 Royal directive","A ruler may speak with the staff or issue a practical order.",`<p>Choose how to engage with this institution.</p><button class="go" id="rd1">🤝 Commend the staff · Dharma +0.2</button><button class="go" id="rd2" style="background:#2a3a5a">📋 Request an operational briefing</button><button class="go" id="rd3" style="background:#2a5a3a">🌱 Commission a public-service initiative · ☸50</button>`);
  const a=$("rd1"),b=$("rd2"),c=$("rd3");if(a)a.onclick=()=>{S().dharmaIndex=Math.min(100,S().dharmaIndex+.2);D.chron("👑 The ruler commended the staff at "+kk+".");D.save();D.closeModal();D.toast("The staff bow in gratitude.")};if(b)b.onclick=()=>{D.closeModal();X.say("Department Head","The latest operational report is ready. We will place it in the royal briefing queue.")};if(c)c.onclick=()=>{if(S().influence<50)return D.toast("Need ☸50 Influence.");S().influence-=50;S().dharmaIndex=Math.min(100,S().dharmaIndex+1);D.chron("🌱 A public-service initiative was commissioned from "+kk+".");D.save();D.closeModal();D.toast("Directive issued. The department will report back.")}};
 IN.talk=()=>{if(!near)return;const t=near.f();X.say(near.n,t);clearTimeout(tt);tt=setTimeout(X.hideSay,6500)};
 const sceneObj={scene:sc,cam,lock:1,walk:1,st:s0,update(t,dt){age+=dt;const dn=Math.hypot(s0.x,s0.z-(Dp/2-1))<4.5;dO+=(((age<2.4||dn)?1:0)-dO)*Math.min(1,dt*3);dp.rotation.y=dO*1.7;
  const mv=(K.ArrowUp||K.w||held)?1:(K.ArrowDown||K.s)?-.6:0;s0.a+=((K.ArrowLeft||K.a?1:0)-(K.ArrowRight||K.d?1:0))*dt*2.2+turn;turn=0;
  const nx=s0.x+Math.sin(s0.a)*mv*dt*6,nz=s0.z+Math.cos(s0.a)*mv*dt*6;
  if(Math.abs(nx)<W/2-1&&Math.abs(nz)<Dp/2-1&&!so.some(o=>Math.hypot(nx-o[0],nz-o[1])<o[2]&&Math.hypot(nx-o[0],nz-o[1])<Math.hypot(s0.x-o[0],s0.z-o[1]))){s0.x=nx;s0.z=nz}
  pl.position.set(s0.x,0,s0.z);pl.rotation.y=s0.a;X.anim(pl,t,Math.abs(mv));
  const f=[Math.sin(s0.a),Math.cos(s0.a)],cx=Math.max(-W/2+.8,Math.min(W/2-.8,s0.x-f[0]*4)),cz=Math.max(-Dp/2+.8,Math.min(Dp/2-.8,s0.z-f[1]*4));cam.position.lerp(new T.Vector3(cx,3.4,cz),.12);cam.lookAt(s0.x,1.5,s0.z);
  near=null;let bd=3.4;npcs.forEach(n=>{const d=Math.hypot(s0.x-n.x,s0.z-n.z);X.anim(n.q,t,0,n===near);if(d<bd){bd=d;near=n}});
  bTalk.style.display=near?"":"none";if(near)bTalk.textContent="💬 Talk to "+near.n;
  const door=Math.hypot(s0.x,s0.z-(Dp/2-1))<2.4;bOut.style.background=door?"#8a2a2a":"#5a2a2a"}};
 X.start(sceneObj,true);X.setMusic("court");ui.style.display="flex";bTalk.style.display="none";
 const f0=L[0];setTimeout(()=>{if(IN.on){X.say(f0[0],f0[1]());speak(f0[0],f0[1]());setTimeout(X.hideSay,5000)}},500)}
function person_(i,name){if(name==="Mahamatya"){const mm=X.person(0x3a5fa8,false,false,{asset:"mahamatya"});if(mm&&mm.userData&&mm.userData.asset)return mm}const q=X.person(ROLEC[i%6],/Smt|Child|Priest|Customer|Intern|Analyst/.test(name)?!0:i%3===2&&!/Minister|Mahamatya|Chief|Foreman|Pilot|Cadet|Liaison/.test(name),false,{lite:1});return q}
if(window.DS_ENT){const E=DS_ENT,alias={agency:"spaceport",house:"res"};Object.keys(E).forEach(k=>{if(k==="gate")return;const o=E[k];E[k]=m=>interior(alias[k]||k,m,o)})}
window.DS_interior=(k,m)=>interior(k,m||{},()=>D.toast("Nothing more to discuss."));

/* ---------- 3. Moon landings: descent, surface walk, samples, flag, outpost ---------- */
const MD=()=>{const s=S();return s.moonVisit||(s.moonVisit={})};
const LORE=["The regolith glitters with a metal found nowhere else — kin to the shard that struck Earth's ancestor world.","Ice glints in a shadowed crater. Water for a hundred future settlers.","Strange parallel grooves cross the plain. Natural, say the geologists. Rajguru is not so sure.","The planet hangs huge in the black sky, bright as a lamp.","A faint radio hiss echoes from the far side — only the solar wind, the scientists insist."];
const hM=(x,z)=>1.1*Math.sin(x*.07)*Math.cos(z*.06)+.5*Math.sin(x*.19+z*.13);
function moon(pi,j){
 if(IN.on||X.busy())return;D.closeModal();
 const P=D.PLANETS[pi],mo=(window.DS_moons?DS_moons(pi):[])[j]||{n:"the Moon",state:2},out=mo.state>=3,sc=new T.Scene(),key=pi+":"+j;sc.background=new T.Color(0x02030a);
 const sg=[];for(let i=0;i<500;i++){const u=Math.random()*6.28,v=Math.acos(2*Math.random()-1);sg.push(450*Math.sin(v)*Math.cos(u),Math.abs(450*Math.cos(v))*.8+10,450*Math.sin(v)*Math.sin(u))}
 const gg=new T.BufferGeometry();gg.setAttribute("position",new T.Float32BufferAttribute(sg,3));sc.add(new T.Points(gg,new T.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,fog:false})));
 sc.add(new T.AmbientLight(0x8890b0,.5));const sun=new T.DirectionalLight(0xfff4e0,2.1);sun.position.set(60,80,40);sc.add(sun);
 const gp=new T.PlaneGeometry(300,300,90,90);gp.rotateX(-Math.PI/2);const pa=gp.attributes.position;for(let i=0;i<pa.count;i++)pa.setY(i,hM(pa.getX(i),pa.getZ(i)));gp.computeVertexNormals();sc.add(new T.Mesh(gp,M3(0x9a9aa2,{roughness:1,flatShading:true})));
 for(let i=0;i<14;i++){const x=(Math.random()-.5)*200,z=(Math.random()-.5)*200,r=3+Math.random()*7;if(Math.hypot(x,z)<14)continue;const c=mesh(new T.TorusGeometry(r,.7,6,20),M3(0x7a7a82),x,hM(x,z)+.2,z);c.rotation.x=-Math.PI/2;sc.add(c)}
 const pw=mesh(new T.SphereGeometry(40,32,24),new T.MeshStandardMaterial({color:new T.Color(P.col).lerp(new T.Color(0x3f9a4f),.3),emissive:new T.Color(P.col),emissiveIntensity:.25,roughness:.9}),-90,70,-220);sc.add(pw);
 const lander=new T.Group();lander.add(mesh(new T.CylinderGeometry(1.8,2.4,2.6,10),M3(0xe8e8ee,{metalness:.5}),0,2.6,0));lander.add(mesh(new T.ConeGeometry(1.8,1.6,10),M3(0xffd56b,{metalness:.7}),0,4.7,0));for(let i=0;i<4;i++){const a=i*1.5708+.78,l=mesh(new T.CylinderGeometry(.08,.1,2.6,6),M3(0xc8c8d0),Math.cos(a)*2.2,1.3,Math.sin(a)*2.2);l.rotation.z=Math.cos(a)*.5;l.rotation.x=-Math.sin(a)*.5;lander.add(l)}
 const fl=mesh(new T.ConeGeometry(.9,3.4,10),new T.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.85}),0,-.2,0);fl.rotation.x=Math.PI;lander.add(fl);sc.add(lander);
 const flag=new T.Group();flag.add(C(.05,4,0xdddddd,0,2,0));[0xff9933,0xffffff,0x138808].forEach((c,i)=>flag.add(B(.06,.35,1.6,c,0,3.7-i*.35,.85,{roughness:.6})));flag.position.set(7,hM(7,5),5);flag.visible=false;sc.add(flag);
 if(out){const d=mesh(new T.SphereGeometry(4,16,10,0,6.283,0,1.57),new T.MeshStandardMaterial({color:0xaee8ff,transparent:true,opacity:.4}),-14,hM(-14,8),8);sc.add(d);for(let i=0;i<3;i++)sc.add(B(3,.1,1.6,0x1a3a7a,-20+i*3.5,hM(-20,12)+1.2,12,glow(0x2a4aff,.3)))}
 const rl=X.person(RC(),queen(),true,{suit:1,royal:1}),aid=[X.person(0xf4f4f6,false,false,{suit:1}),X.person(0xf4f4f6,true,false,{suit:1})];[rl,...aid].forEach(p=>{p.visible=false;sc.add(p)});
 const cr=[],got=MD()[key];if(!got)for(let i=0;i<4;i++){const a=i*1.57+.5,r=16+i*6,x=Math.cos(a)*r,z=Math.sin(a)*r,c=mesh(new T.OctahedronGeometry(.6),M3(0x39ffe0,glow(0x39ffe0,1.2)),x,hM(x,z)+.9,z);sc.add(c);cr.push(c)}
 const s0={x:0,z:3,a:Math.PI},cam=new T.PerspectiveCamera(60,innerWidth/innerHeight,.1,900);let t0=null,ph=0,ci=-1,free=false,col=0;
 const CAP=[[.4,"Mission Control",`Pushpak lander, you are go for descent to ${mo.n}, moon of ${P.n}.`],[4,"Pilot","Thirty metres. Dust rising. Contact light!"],[7.2,"Mission Control",`Touchdown! ${mo.n} welcomes Bharat. Jai Hind!`],[10,A(),"One small step for a ruler — one giant leap for dharma."],[13.5,"Mahamatya",`The tricolour stands on ${mo.n}, ${A()}.`],[17,"Rajguru",LORE[(pi+j)%5]]];
 const hide=()=>{ui.style.display="none";IN.on=false};IN.on=true;
 IN.out=()=>{hide();X.hideSay();X.stop();window.DS_view&&DS_view(S().view);X.setMusic(null)};IN.biz=IN.talk=null;
 const bOut2=bOut;
 const sceneObj={scene:sc,cam,lock:1,walk:1,st:s0,update(tt,dt){if(t0===null)t0=tt;const t=tt-t0;
  if(t<7.2){const u=Math.max(0,1-t/7.2);lander.position.set(0,2+u*u*38,0);fl.visible=true;fl.scale.set(1,1+Math.random()*.5,1);cam.position.set(Math.sin(t*.35)*14,6+u*10,Math.cos(t*.35)*14);cam.lookAt(0,lander.position.y,0)}
  else if(t<10){fl.visible=false;lander.position.y=2;cam.position.set(9,3,11);cam.lookAt(0,3,0)}
  else if(!free){ph=1;fl.visible=false;rl.visible=aid[0].visible=aid[1].visible=true;const u=Math.min(1,(t-10)/4);rl.position.set(2.5+u*4,hM(2.5+u*4,4),4+u);aid[0].position.set(-1+u*3,hM(0,3),4+u*2);aid[1].position.set(1+u*3,hM(2,6),6);[rl,...aid].forEach((p,i)=>{p.rotation.y=1.2;X.anim(p,tt+i,u<1?.5:0,t>10&&t<14&&i===0)});flag.visible=t>13;cam.position.set(14,3.2,9);cam.lookAt(5,2,4);
   if(t>=19){free=true;s0.x=rl.position.x;s0.z=rl.position.z;s0.a=Math.PI;X.hideSay();ui.style.display="flex";bTalk.style.display="none";bBiz.style.display="none";bOut2.textContent="🚀 Return to the Pushpak";D.toast("Walk the surface — collect the 4 glowing samples")}}
  else{const mv=(K.ArrowUp||K.w||held)?1:(K.ArrowDown||K.s)?-.6:0;s0.a+=((K.ArrowLeft||K.a?1:0)-(K.ArrowRight||K.d?1:0))*dt*2.2+turn;turn=0;s0.x=Math.max(-140,Math.min(140,s0.x+Math.sin(s0.a)*mv*dt*8));s0.z=Math.max(-140,Math.min(140,s0.z+Math.cos(s0.a)*mv*dt*8));
   rl.position.set(s0.x,hM(s0.x,s0.z)+Math.abs(Math.sin(tt*4))*.45*Math.abs(mv),s0.z);rl.rotation.y=s0.a;X.anim(rl,tt,Math.abs(mv)*.6);aid.forEach((p,i)=>{const sd=i?-1:1,tx=s0.x-Math.sin(s0.a)*2.6+Math.cos(s0.a)*2*sd,tz=s0.z-Math.cos(s0.a)*2.6-Math.sin(s0.a)*2*sd;p.position.x+=(tx-p.position.x)*dt*3;p.position.z+=(tz-p.position.z)*dt*3;p.position.y=hM(p.position.x,p.position.z);p.rotation.y=s0.a;X.anim(p,tt+i,.4)});
   const f=[Math.sin(s0.a),Math.cos(s0.a)];cam.position.lerp(new T.Vector3(s0.x-f[0]*6,hM(s0.x,s0.z)+3.8,s0.z-f[1]*6),.1);cam.lookAt(s0.x,hM(s0.x,s0.z)+1.6,s0.z);
   cr.forEach(c=>{if(!c.visible)return;c.rotation.y=tt*2;if(Math.hypot(c.position.x-s0.x,c.position.z-s0.z)<2.2){c.visible=false;col++;D.toast("✦ Sample "+col+"/4 collected");if(col===4){MD()[key]=1;S().data+=60;news(`🌙 The ${A()} walked on ${mo.n}, moon of ${P.n}, and brought home four samples. ${LORE[(pi+j+1)%5]}`);D.save();X.say("Science Minister","Magnificent, "+A()+"! These samples will rewrite our textbooks.");speak("Science Minister","Magnificent, "+A()+"! These samples will rewrite our textbooks.");setTimeout(X.hideSay,6000)}}})}
  if(ph===0||!free){const c=CAP.filter(c=>t>=c[0]),n=c.length-1;if(n>ci&&n>=0){ci=n;X.say(c[n][1],c[n][2]);setTimeout(()=>{if(ci===n&&!free)X.hideSay()},3800)}}
 }};
 X.start(sceneObj,true);X.setMusic("travel");ui.style.display="none"}
window.DS_moonLanding=moon;
function moonPanel(){const s=S();D.show("🌙 Moon Landings","Descend to the surfaces your expeditions have reached",s.planets.map((p,pi)=>{if(!p.unlocked||!window.DS_moons)return"";return`<h3 style="font-size:13px;margin:10px 0 4px">${D.PLANETS[pi].n}</h3>`+DS_moons(pi).map((m,j)=>`<div class="sat"><span>🌙 ${m.n} · ${["Unvisited","Surveyed","Landed","Outpost"][m.state]}${MD()[pi+":"+j]?" ✔ samples":""}</span><span>${m.state>=2?`<button class="go" data-ml="${pi}:${j}" style="width:auto;padding:4px 10px;margin:0">▶ Descend</button>`:"launch a landing first"}</span></div>`).join("")}).join("")||"<p>No worlds yet.</p>");
 document.querySelectorAll("[data-ml]").forEach(b=>b.onclick=()=>{const[pi,j]=b.dataset.ml.split(":").map(Number);moon(pi,j)})}
{const b=document.createElement("button");b.textContent="🌙 Moon Landings";b.onclick=moonPanel;document.querySelector(".navbtns").appendChild(b)}
setInterval(()=>{const s=S();if(!s||!s.onboarded||!window.DS_moons)return;const seen=s.moonSeen||(s.moonSeen={});s.planets.forEach((p,pi)=>{if(!p.unlocked)return;DS_moons(pi).forEach((m,j)=>{const k=pi+":"+j;if(m.state>=2&&!seen[k]){seen[k]=1;D.toast("🌙 Landing complete on "+m.n+" — watch it in Moon Landings");window.DS_news&&DS_news("🌙 Our lander touched down on "+m.n+", moon of "+D.PLANETS[pi].n+".")}})})},4000);

/* ---------- 4. Imperial Charter — controls for merged and vassal Tamasi worlds ---------- */
function charter(){const s=S(),e=s.end||{},m=e.mode,r=s.realm||(s.realm={}),can=m==="merge"||m==="vassal";
 if(!can){D.show("🏛 Imperial Charter","Governing the Tamasi worlds",`<p style="line-height:1.6">The Charter opens once the Tamasi are defeated and you choose <b>Merge</b> or <b>Vassal</b> rule. Until then follow the story through the Tamasi &amp; Spies screen.</p>`);return}
 const tx=["Light","Fair","Heavy","Crushing"][r.tax||0],un=(r.unrest||0),ok=un<=30&&(r.jus||0)>=1;
 D.show("🏛 Imperial Charter",m==="merge"?"One empire, many provinces":"The Tamasi are our vassals",
 `<div class="codex"><b>Status:</b> ${m==="merge"?"Merged empire — full sovereignty":"Vassal — you hold the military, justice and finance"}${m==="vassal"?`<br>Unrest ${un.toFixed(0)}% · Tribute ${tx} · Courts L${r.jus||0} · Garrison L${r.mil||0}`:""}</div>
 ${m==="vassal"?`<button class="go" id="ch1">☸ Integrate Tamasi into the empire — ☸300 (needs unrest ≤30%, Courts L1+) ${ok?"":"— not yet"}</button><button class="go" id="ch2" style="background:#2a5a3a">Grant Home Rule: unrest −20 — ☸150</button>`:`<button class="go" id="ch3">Common Gurukul of both shards — ☸200 (dharma +4)</button><button class="go" id="ch4" style="background:#2a5a3a">Unified tax code — ☸250 (+0.4 ☸/s)</button><button class="go" id="ch5" style="background:#5a3a1a">Grant equal co-stewardship (partner mode, dharma +6)</button>`}
 <button class="go" id="ch6" style="background:#2a3a5a">Appoint governors &amp; local governments</button><button class="go" id="ch7" style="background:#2a3a5a">Tamasi Realm</button>`);
 const pay=c=>{if(s.influence<c){D.toast("Need ☸"+c);return false}s.influence-=c;return true},sc=(w,t)=>window.DS_story&&DS_story.scene?DS_story.scene([[w,t]]):D.toast(t);
 const q=id=>$(id);
 if(q("ch1"))q("ch1").onclick=()=>{if(!ok)return D.toast("Calm the unrest to 30% or less and build Courts (L1+) first.");if(!pay(300))return;e.mode="merge";s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+6);news("☸ The Tamasi worlds joined the empire in the Act of Union. Their Parliament now sits beside the Sabha.");D.closeModal();sc("High Priestess Mandakini","Two shards, one people — at last, "+A()+".");D.save()};
 if(q("ch2"))q("ch2").onclick=()=>{if(!pay(150))return;r.unrest=Math.max(0,(r.unrest||0)-20);D.toast("Home rule eased the unrest");D.save();charter()};
 if(q("ch3"))q("ch3").onclick=()=>{if(!pay(200))return;s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+4);news("📚 A common Gurukul now teaches Earth's and Tamasi children together.");D.save();charter()};
 if(q("ch4"))q("ch4").onclick=()=>{if(r.utc)return D.toast("Already enacted.");if(!pay(250))return;r.utc=1;D.toast("Unified tax code enacted");D.save();charter()};
 if(q("ch5"))q("ch5").onclick=()=>{e.mode="partner";s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+6);news("🕊 The twin thrones now share stewardship as equals.");D.closeModal();D.save()};
 if(q("ch6"))q("ch6").onclick=()=>{D.closeModal();tile("Local Governments")};if(q("ch7"))q("ch7").onclick=()=>{D.closeModal();tile("Tamasi Realm")}}
{const b=document.createElement("button");b.textContent="🏛 Imperial Charter";b.onclick=charter;document.querySelector(".navbtns").appendChild(b)}
setInterval(()=>{const s=S();if(!s||!s.onboarded||!s.realm||!s.realm.utc||(s.end||{}).mode!=="merge")return;s.influence+=.4},1000);
})();
