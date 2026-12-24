/* world-maps.js — every world has its own map: continents (named after the seven dvipas of the old Puranas), the oceans between them,
   ports, and a ferry service that crosses the oceans. Ship service begins once a world has oceans (terraform first). Board a ship at the
   Harbour, cross the sea on deck, and walk the shores of another continent. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,$=id=>document.getElementById(id),mesh=X.mesh,M3=X.M3;
const A=()=>S().ruler&&S().ruler.g==="queen"?"Maharani":"Maharaj",speak=(w,t)=>window.DS_speak&&DS_speak(w,t),PL=pi=>D.PLANETS[pi];
const CN=["Jambudvipa","Plakshadvipa","Shalmalidvipa","Kushadvipa","Kraunchadvipa","Shakadvipa","Pushkaradvipa"],
 SEAS=["Lavana Samudra (the salt sea)","Ikshu Samudra","Sura Samudra","Sarpi Samudra","Dadhi Samudra","Dugdha Samudra","Svadu Samudra (the sweet sea)"],
 SHIPS=["Sagara Hamsa","Varuna Vahini","Lavana Tarini","Neel Nauka","Jala Mayura","Sindhu Rani","Samudra Dhwani","Ratna Kanya"];
const W=1000,Hh=520;
/* ---------- the map of each world: generated once per world, always the same ---------- */
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MAPS={};
function mapOf(pi){const w=Math.round(S().planets[pi].water),key=pi+":"+Math.floor(w/18);if(MAPS[key])return MAPS[key];
 const r=rng(pi*7919+13),n=Math.max(2,Math.min(7,Math.round(2+w/18))),cs=[];
 for(let k=0;k<n;k++){let best=null;for(let tries=0;tries<300;tries++){const rad=(85+r()*40)*Math.sqrt(4/Math.max(2,n)+.35),x=120+r()*760,y=95+r()*330;if(cs.every(c=>Math.hypot(c.x-x,c.y-y)>c.r*1.3+rad*1.3+60)){best={x,y,r:rad};break}}if(!best)best={x:150+k*120,y:120+(k%2)*250,r:60};
  const ph=[r()*6.3,r()*6.3,r()*6.3],poly=[];for(let i=0;i<40;i++){const a=i/40*6.2832,rr=best.r*(.74+.14*Math.sin(a*2+ph[0])+.1*Math.sin(a*3+ph[1])+.06*Math.sin(a*5+ph[2]));poly.push([best.x+Math.cos(a)*rr*1.25,best.y+Math.sin(a)*rr*.85])}
  cs.push({i:k,name:CN[k],x:best.x,y:best.y,r:best.r,poly})}
 cs.forEach(c=>{let o=null,bd=1e9;cs.forEach(d=>{if(d!==c){const q=Math.hypot(d.x-c.x,d.y-c.y);if(q<bd){bd=q;o=d}}});let pv=c.poly[0],pd=1e9;if(o)c.poly.forEach(p=>{const q=Math.hypot(p[0]-o.x,p[1]-o.y);if(q<pd){pd=q;pv=p}});const ang=Math.atan2(pv[1]-c.y,pv[0]-c.x);c.port=[pv[0]+Math.cos(ang)*7,pv[1]+Math.sin(ang)*7]});
 const routes=[],seen=new Set();cs.forEach(c=>{cs.filter(d=>d!==c).sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y)).slice(0,2).forEach(d=>{const k=Math.min(c.i,d.i)+"-"+Math.max(c.i,d.i);if(seen.has(k))return;seen.add(k);const dist=Math.hypot(d.port[0]-c.port[0],d.port[1]-c.port[1]);routes.push({a:Math.min(c.i,d.i),b:Math.max(c.i,d.i),dist,sea:SEAS[(c.i+d.i)%7],ship:SHIPS[(c.i*3+d.i)%SHIPS.length],off:(c.i*17+d.i*29)%60,fare:Math.max(4,Math.round(dist/22)),secs:Math.max(14,Math.min(34,Math.round(dist/30)))})})});
 return MAPS[key]={cs,routes}}
const cur=pi=>((S().cont||{})[pi])||0,serviceOn=pi=>S().planets[pi].unlocked&&S().planets[pi].water>=20;
const departIn=r=>{const u=((performance.now()/1000+r.off)%60);return u<15?0:Math.ceil(60-u)};
window.DS_worldmap={mapOf,cur,serviceOn};

/* ---------- the map panel ---------- */
let mapTimer=null;
function draw(cv,pi){const m=mapOf(pi),x=cv.getContext("2d"),c0=cur(pi),col=PL(pi).col,t=performance.now()/1000;x.clearRect(0,0,W,Hh);
 const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,"#0c3b63");g.addColorStop(1,"#0a2b4a");x.fillStyle=g;x.fillRect(0,0,W,Hh);
 x.strokeStyle="rgba(255,255,255,.06)";x.lineWidth=1;for(let i=1;i<10;i++){x.beginPath();x.moveTo(i*100,0);x.lineTo(i*100,Hh);x.stroke()}for(let j=1;j<5;j++){x.beginPath();x.moveTo(0,j*104);x.lineTo(W,j*104);x.stroke()}
 x.strokeStyle="rgba(160,220,255,.13)";for(let k=0;k<26;k++){const wx=(k*131)%W,wy=(k*89)%Hh;x.beginPath();x.moveTo(wx,wy);x.quadraticCurveTo(wx+14,wy-6,wx+28,wy);x.stroke()}
 m.cs.forEach(c=>{x.beginPath();c.poly.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle=c.i===c0?"#5f9a56":"#4c8a52";x.fill();x.lineWidth=5;x.strokeStyle="rgba(255,240,200,.55)";x.stroke();
  x.save();x.translate(c.x,c.y);x.scale(.62,.62);x.translate(-c.x,-c.y);x.beginPath();c.poly.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle="rgba("+parseInt(col.slice(1,3),16)+","+parseInt(col.slice(3,5),16)+","+parseInt(col.slice(5,7),16)+",.38)";x.fill();x.restore();
  x.fillStyle="#fff";x.font="bold 20px system-ui";x.textAlign="center";x.shadowColor="#000";x.shadowBlur=5;x.fillText(c.name,c.x,c.y-5);const ca=(S().planets[pi].continentalAdmin||{})[String(c.i)];if(ca&&ca.city){x.font="11px system-ui";x.fillStyle="#ffe6b0";x.fillText(ca.city,c.x,c.y+15)}x.shadowBlur=0});
 if(serviceOn(pi)){m.routes.forEach(r=>{const a=m.cs[r.a].port,b=m.cs[r.b].port,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-Math.hypot(b[0]-a[0],b[1]-a[1])*.12;x.setLineDash([9,8]);x.strokeStyle="rgba(255,220,120,.85)";x.lineWidth=2.5;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(mx,my,b[0],b[1]);x.stroke();x.setLineDash([]);
   const u=((t+r.off)%60)/60,q=1-u,sx=q*q*a[0]+2*q*u*mx+u*u*b[0],sy=q*q*a[1]+2*q*u*my+u*u*b[1];x.font="22px system-ui";x.fillText("⛴",sx,sy+8)});
  x.font="22px system-ui";m.cs.forEach(c=>{x.fillStyle="#12315a";x.beginPath();x.arc(c.port[0],c.port[1],13,0,6.3);x.fill();x.strokeStyle="#ffd56b";x.lineWidth=2;x.stroke();x.fillStyle="#fff";x.fillText("⚓",c.port[0],c.port[1]+8)})}
 const h=m.cs[c0];x.fillStyle="#ff9933";x.font="bold 18px system-ui";x.fillText("📍 You are here",h.x,h.y+30);x.fillStyle="#cfe8ff";x.font="italic 16px system-ui";m.routes.forEach(r=>{const a=m.cs[r.a].port,b=m.cs[r.b].port;x.save();x.globalAlpha=.8;x.fillText(r.sea.split(" (")[0],(a[0]+b[0])/2,(a[1]+b[1])/2+22);x.restore()});
 x.fillStyle="#fff";x.font="bold 15px system-ui";x.textAlign="left";x.fillText("N ↑",16,28)}
function openMap(pi){pi=pi==null?S().selectedPlanet:pi;const m=mapOf(pi),p=S().planets[pi],c0=cur(pi),on=serviceOn(pi);
 const rows=m.routes.filter(r=>r.a===c0||r.b===c0).map(r=>{const to=r.a===c0?r.b:r.a,wait=departIn(r);return`<div class="codex"><b>⛴ ${r.ship}</b> → ${m.cs[to].name}<br><span style="font-size:12px">${r.sea} · fare ☸${r.fare} · voyage about ${Math.round(r.secs/6)} hours · ${wait?'next sailing in '+wait+'s':'<b style="color:#7be08f">boarding now</b>'}</span><br><button class="go" data-b="${r.a}-${r.b}-${to}" style="width:auto;margin:6px 6px 0 0;padding:6px 12px">${wait?"Board at next sailing":"Board now"}</button><button class="go" data-c="${r.a}-${r.b}-${to}" style="width:auto;margin:6px 0 0;padding:6px 12px;background:#5a3a1a">Charter now ☸${r.fare*3}</button></div>`}).join("");
 D.show("🗺 "+PL(pi).n+" — World Map",m.cs.length+" continents · "+(on?"ferry service open":"no ferry service yet"),`<canvas id="wmc" width="${W}" height="${Hh}" style="width:100%;border-radius:12px;background:#0a2b4a"></canvas>
 ${on?`<p style="font-size:12.5px">You are on <b>${m.cs[c0].name}</b>. Ships sail between ports on the dotted routes.</p>${rows||"<p>No ferry leaves this continent yet.</p>"}`:`<div class="codex">The oceans of ${PL(pi).n} are still too shallow for shipping (${Math.round(p.water)}% of the surface). Ferry service begins once water covers at least 20%. Terraform first.</div>`}`);
 const cv=$("wmc");if(!cv)return;draw(cv,pi);clearInterval(mapTimer);mapTimer=setInterval(()=>{const q=$("wmc");if(!q||!D.modal){clearInterval(mapTimer);return}draw(q,pi)},1000);
 const pick=(s,fast)=>{const[a,b,to]=s.split("-").map(Number),r=m.routes.find(q=>q.a===a&&q.b===b),fare=r.fare*(fast?3:1),wait=departIn(r);if(S().influence<fare)return D.toast("The fare is ☸"+fare+".");
  if(wait&&!fast){D.toast("⛴ The "+r.ship+" sails in "+wait+" seconds — boarding opens then.");return}S().influence-=fare;D.closeModal();voyage(pi,c0,to,r)};
 document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>pick(b.dataset.b,false));document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>pick(b.dataset.c,true))}

/* ---------- the voyage: walk the deck while the ship crosses the ocean ---------- */
const hud=document.createElement("div");Object.assign(hud.style,{position:"absolute",left:"50%",top:"96px",transform:"translateX(-50%)",background:"rgba(8,20,46,.9)",border:"1px solid #ffd56b",borderRadius:"12px",padding:"8px 14px",font:"13px system-ui",color:"#fff",zIndex:70,display:"none",minWidth:"240px",textAlign:"center"});hud.innerHTML='<div id="vyT"></div><div style="height:7px;background:#223;border-radius:5px;margin-top:6px"><i id="vyB" style="display:block;height:7px;border-radius:5px;background:#ff9933;width:0"></i></div>';$("app").appendChild(hud);
const skipB=document.createElement("button");skipB.className="go";skipB.textContent="⏭ Skip voyage";Object.assign(skipB.style,{position:"absolute",left:"50%",bottom:"130px",transform:"translateX(-50%)",width:"auto",padding:"9px 16px",zIndex:75,display:"none"});$("app").appendChild(skipB);
const KS={};addEventListener("keydown",e=>{KS[e.key]=1});addEventListener("keyup",e=>KS[e.key]=0);let VT=null;
function shipModel(){const am=window.DS_assets&&DS_assets.make("ship_ferry");const g=new T.Group();if(am){g.add(am);return g}const mat=(c,o)=>M3(c,o);
 g.add(mesh(new T.BoxGeometry(7,2.8,22),mat(0x23406a),0,1.4,0));const bow=mesh(new T.ConeGeometry(3.5,7,4),mat(0x23406a),0,1.4,14.4);bow.rotation.x=Math.PI/2;bow.rotation.y=Math.PI/4;bow.scale.set(1,1,.9);g.add(bow);
 g.add(mesh(new T.BoxGeometry(7.4,.4,22.2),mat(0xe8dcc0),0,2.9,0));g.add(mesh(new T.BoxGeometry(6,3.2,6),mat(0xf4f4f6),0,4.7,4));g.add(mesh(new T.BoxGeometry(5.6,.3,5.6),mat(0xb5533a),0,6.5,4));g.add(mesh(new T.BoxGeometry(5,1.1,.2),mat(0x1a2433),0,5.1,7.05));
 g.add(mesh(new T.CylinderGeometry(.9,1.1,3,12),mat(0xd23a3a),0,8,1.2));g.add(mesh(new T.CylinderGeometry(.95,.95,.5,12),mat(0xffffff),0,8.4,1.2));g.add(mesh(new T.CylinderGeometry(.08,.08,9,6),mat(0x888888),0,7.4,9));
 [0xff9933,0xffffff,0x138808].forEach((c,i)=>g.add(mesh(new T.BoxGeometry(.05,.45,2),mat(c),0,11.5-i*.45,10.1)));
 for(let i=0;i<9;i++)[-1,1].forEach(s=>g.add(mesh(new T.CylinderGeometry(.05,.05,1.1,4),mat(0xdddddd),s*3.4,3.6,-8+i*2.4)));[-1,1].forEach(s=>g.add(mesh(new T.BoxGeometry(.06,.06,21),mat(0xdddddd),s*3.4,4.1,0)));
 [-1,1].forEach(s=>g.add(mesh(new T.BoxGeometry(1.2,.7,3),mat(0xff9933),s*2.6,3.5,6)));return g}
function voyage(pi,from,to,r){if(X.busy())return;const m=mapOf(pi),dst=m.cs[to],P=PL(pi),secs=r.secs;X.hideSay&&X.hideSay();X.stop();
 const sc=new T.Scene(),sky=new T.Color(P.sky[1]).lerp(new T.Color(0xffffff),.25);sc.background=sky;sc.fog=new T.Fog(sky,60,300);sc.add(new T.HemisphereLight(0xcfe4ff,0x224466,.9));const sun=new T.DirectionalLight(0xfff0d0,1.6);sun.position.set(60,90,-40);sc.add(sun);
 const sea=new T.PlaneGeometry(700,700,64,64);sea.rotateX(-Math.PI/2);const sm=new T.Mesh(sea,new T.MeshStandardMaterial({color:new T.Color(0x1f6fa8).lerp(new T.Color(P.col),.22),roughness:.35,metalness:.15,flatShading:true}));sc.add(sm);const pa=sea.attributes.position,base=[];for(let i=0;i<pa.count;i++)base.push([pa.getX(i),pa.getZ(i)]);
 for(let i=0;i<7;i++){const c=mesh(new T.SphereGeometry(18+i*3,10,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,fog:false}),(i-3)*120,90+i*3,-260+((i*53)%120));c.scale.set(2.2,.35,1);sc.add(c)}
 const isl=mesh(new T.SphereGeometry(1,16,8,0,6.283,0,1.57),M3(0x4f9a56),0,-1,420);isl.scale.set(110,16,60);sc.add(isl);const hl=mesh(new T.ConeGeometry(2,14,8),M3(0xf4f4f6),30,10,420);sc.add(hl);
 const ship=shipModel();sc.add(ship);const me=X.person(queenOf()?0xd63a6b:0xff9933,queenOf(),true);me.position.set(0,2.9,0);ship.add(me);
 const crowd=[];for(let i=0;i<6;i++){const p=X.person([0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a,0x8a3a8a,0xe0e0d0][i],i%2===0,false,{lite:1});p.scale.setScalar(.92);p.position.set((i%2?1:-1)*2.2,2.9,-8+i*1.5);p.rotation.y=i;ship.add(p);crowd.push(p)}
 const cap=X.person(0x1a3a6a,false,false,{lite:1});cap.position.set(0,6.65,3.2);cap.rotation.y=0;ship.add(cap);
 const cam=new T.PerspectiveCamera(60,innerWidth/innerHeight,.1,900),st={x:0,z:-4,a:0};cam.position.set(0,7.5,-11);cam.lookAt(0,4,0);const lines=[[0,"Captain",`Welcome aboard the ${r.ship}, ${A()}. We cross the ${r.sea.split(" (")[0]} to ${dst.name}. Keep to the deck rails and enjoy the passage.`],
  [.2,"Passenger","The old texts say the world is ringed by seven seas: salt, sugarcane juice, wine, ghee, curd, milk and sweet water. The Jala Peeth measures their salinity now, but the names have stuck."],
  [.4,"Navigator","Tide tables come from the Khagola Peeth: the pull of the moons, computed to the minute. Ancient sailors read the stars. We read both."],
  [.58,"Passenger",`I am going to ${dst.name} to study soil for the new farms. Our Gurukul there is small, but the library sends us books by every ship.`],
  [.75,"Captain",`Land ahead, ${A()}: ${dst.name}. The harbour light is on the starboard bow.`],[.9,"Captain",`Docking now. The harbour gate's sensors will recognise you, ${A()}. Mind the gap.`]],spoken=new Set();
 VT={t0:null,done:false};hud.style.display="block";skipB.style.display="block";const finish=()=>{if(VT.done)return;VT.done=true;hud.style.display="none";skipB.style.display="none";VT=null;X.hideSay&&X.hideSay();arrive(pi,to,r)};skipB.onclick=finish;
 const obj={scene:sc,cam,lock:1,walk:1,st,update(t,dt){if(!VT||VT.done)return;if(VT.t0==null)VT.t0=t;const u=Math.min(1,(t-VT.t0)/secs);
  for(let i=0;i<pa.count;i++){const b=base[i],zz=b[1]+t*9;pa.setY(i,Math.sin(b[0]*.06+t*1.4)*1.1+Math.cos(zz*.05)*1.0+Math.sin((b[0]+zz)*.12+t)*.35)}pa.needsUpdate=true;sea.computeVertexNormals();
  ship.position.y=Math.sin(t*1.3)*.35+.2;ship.rotation.z=Math.sin(t*.9)*.03;ship.rotation.x=Math.sin(t*1.1)*.015;isl.position.z=420-u*360;hl.position.z=420-u*360;
  const mv=(KS.ArrowUp||KS.w)?1:(KS.ArrowDown||KS.s)?-.6:0,tn=window.DS_GK?DS_GK.takeTurn():0;st.a+=((KS.ArrowLeft||KS.a?1:0)-(KS.ArrowRight||KS.d?1:0))*dt*2+tn;const nx=st.x+Math.sin(st.a)*mv*dt*3.2,nz=st.z+Math.cos(st.a)*mv*dt*3.2;if(Math.abs(nx)<2.6)st.x=nx;if(nz>-9&&nz<.5)st.z=nz;
  me.position.set(st.x,2.9,st.z);me.rotation.y=st.a;X.anim(me,t,Math.abs(mv));crowd.forEach((p,i)=>X.anim(p,t+i,0));X.anim(cap,t,0,false);
  const cx=Math.sin(st.a)*-7,cz=Math.cos(st.a)*-7;cam.position.lerp(new T.Vector3(cx,7.5,st.z+cz*.6-3),.08);cam.position.x+=Math.sin(t*.5)*.01;cam.lookAt(st.x,4.2,st.z+2);
  $("vyT").textContent="⛴ "+r.ship+" — "+r.sea.split(" (")[0]+" → "+dst.name;$("vyB").style.width=(u*100)+"%";
  lines.forEach((l,i)=>{if(u>=l[0]&&!spoken.has(i)){spoken.add(i);X.say(l[1],l[2]);speak(l[1],l[2]);setTimeout(()=>X.hideSay&&X.hideSay(),Math.max(5000,l[2].length*60))}});
  if(u>=1)finish()}};
 X.start(obj,true);X.setMusic&&X.setMusic("travel")}
const queenOf=()=>S().ruler&&S().ruler.g==="queen";
function arrive(pi,to,r){const s=S();(s.cont||(s.cont={}))[pi]=to;s.voyages=(s.voyages||0)+1;const m=mapOf(pi);D.toast("⚓ Arrived at "+m.cs[to].name);D.chron("⛴ The "+r.ship+" brought the ruler safely to "+m.cs[to].name+" on "+PL(pi).n+".");if(window.DS_news)DS_news("⛴ The "+r.ship+" docked at "+m.cs[to].name+".");D.save();
 s.view="world";X.stop();const w=X.buildWalk({i:pi,x:-141,z:-60,a:Math.PI/2});w.walk=1;X.start(w,false);X.setMusic&&X.setMusic(null)}
window.DS_worldmap.open=openMap;window.DS_worldmap.voyage=(pi,from,to)=>{const m=mapOf(pi),r=m.routes.find(q=>(q.a===from&&q.b===to)||(q.a===to&&q.b===from))||m.routes[0];voyage(pi,from,to,r)};

/* ---------- the harbour: a stone basin on the flat coast with a pier, a docked ferry and the Ferry Terminal ---------- */
function harbour(sc,pi){const sol=sc.userData.solid,marks=sc.userData.marks||(sc.userData.marks=[]),y0=X.Hh(-157,-60),cn=mapOf(pi).cs[cur(pi)];let hz=-60;
 for(const z of[-60,60,-120,120,0]){if(!sol.some(o=>Math.hypot(o.x+157,o.z-z)<o.r+34)){hz=z;break}}
 const cx=-157,cz=hz,g=new T.Group();g.position.set(cx,y0,cz);const add=(geo,m,x,y,z)=>{const o=mesh(geo,m,x,y,z);g.add(o);return o},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
 add(B(28,.1,42),M3(0x24557a,{roughness:.2,metalness:.2,transparent:true,opacity:.92}),0,.1,0);[[0,-21.5,30,1.6,3],[0,21.5,30,1.6,3],[-14.5,0,3,1.6,44]].forEach(q=>add(B(q[2],q[3],q[4]),M3(0xb9ae98),q[0],.8,q[1]));
 add(B(4,.4,24),M3(0x8a5a2a),9,.4,-6);for(let i=0;i<6;i++)add(new T.CylinderGeometry(.25,.25,1.4,6),M3(0x4a2e16),7.6,.3,-16+i*4);
 const ship=shipModel();ship.scale.setScalar(.8);ship.position.set(2,.1,-8);ship.rotation.y=Math.PI/2*0;g.add(ship);sc.userData.harbourShip=ship;
 add(B(18,6,10),M3(0xe8dcc0),0,3,-32);add(B(19,.6,11),M3(0xb5533a),0,6.3,-32);add(B(3,3.4,.3),M3(0x3a2a1a),0,1.7,-26.8);[-1,1].forEach(q=>add(B(4,1.8,.3),M3(0xffe9a8,{emissive:0xffd070,emissiveIntensity:.6}),q*5.4,3,-26.8));
 const lh=new T.Group();lh.position.set(-14,0,-30);lh.add(mesh(new T.CylinderGeometry(1.2,2,16,10),M3(0xf4f4f6),0,8,0));lh.add(mesh(new T.CylinderGeometry(1.6,1.6,1.2,10),M3(0xd23a3a),0,15,0));lh.add(mesh(new T.SphereGeometry(1.2,8,6),M3(0xffe9a0,{emissive:0xffd070,emissiveIntensity:1.5}),0,16.4,0));g.add(lh);
 sc.add(g);const lb=window.DS_H&&DS_H.label&&DS_H.label("⚓ Harbour — "+cn.name);if(lb){lb.scale.multiplyScalar(.45);lb.position.set(cx,y0+12,cz-32);sc.add(lb)}
 for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)sol.push({x:cx+i*9,z:cz+j*9,r:6.2});sol.push({x:cx,z:cz-32,r:9});
 marks.push({k:"harbour",name:"Harbour — Ferry Terminal",x:cx,z:cz-32,icon:"⚓",r:14});sc.userData.harbour={x:cx,z:cz};
 sc.userData.harbourAnim=t=>{ship.position.y=.1+Math.sin(t*1.2)*.12;ship.rotation.z=Math.sin(t*.8)*.02}}
(function bob(){requestAnimationFrame(bob);const sc=X.curScene();if(sc&&sc.userData.harbourAnim)sc.userData.harbourAnim(performance.now()/1000)})();
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.solid||sc.userData.harbour||s.view!=="world"||s.visit)return;const pi=s.selectedPlanet;if(!serviceOn(pi))return;try{harbour(sc,pi)}catch(e){console.error("harbour",e)}},1000);
if(window.DS_ENT)DS_ENT.harbour=()=>openMap(S().selectedPlanet);
const nav=document.querySelector(".navbtns");if(nav){const b=document.createElement("button");b.textContent="🗺 World Map";b.onclick=()=>openMap();nav.appendChild(b)}
})();
