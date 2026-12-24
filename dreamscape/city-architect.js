/* city-architect.js — the Chief Architect of the empire. He waits at the Chowk of every habitable world, presents four designs for the
   city to the Maharaja or Maharani, and builds whichever one is approved: highways, expressways, service roads, bazaars and parks. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,mesh=X.mesh,M3=X.M3,$=id=>document.getElementById(id);
const NAME="Chief Architect Vishwakarma",A=()=>S().ruler&&S().ruler.g==="queen"?"Maharani":"Maharaj";
const speak=(w,t)=>window.DS_speak&&DS_speak(w,t),hab=pi=>!window.DS_hab||DS_hab(pi);

/* ---------- the four designs ---------- */
const DES=[
 {id:0,n:"Garden Mandala",tag:"A calm ring expressway around courtyards and parks, drawn from the Vastu mandala.",ring:1,inner:0,arms:0,shop:.5,pk:3,traffic:2,green:5,commerce:2},
 {id:1,n:"Grand Trunk Cross",tag:"Four highways meet a ring expressway. Service roads and bazaars line every one.",ring:1,inner:0,arms:4,shop:1,pk:4,traffic:4,green:3,commerce:4},
 {id:2,n:"Chakra Radial",tag:"Two rings and eight spokes, so every district is a short ride from the centre.",ring:1,inner:1,arms:8,shop:.8,pk:4,traffic:5,green:3,commerce:3},
 {id:3,n:"Trade Corridor",tag:"A broad east-west highway beside the ring with dense bazaars. Built for commerce.",ring:1,inner:0,arms:2,shop:1.6,pk:5,traffic:4,green:2,commerce:5}];
window.DS_cityDesigns=DES;
const plan=pi=>(S().cityPlan||{})[pi];
window.DS_cityPlan=pi=>DES[plan(pi)?plan(pi).id:1];
window.DS_cityPk=()=>DS_cityPlan(S().selectedPlanet).pk;
window.DS_architectGoal=()=>{const s=S();if(s.walked&&hab(s.selectedPlanet)&&!plan(s.selectedPlanet))return["Meet the 📐 Chief Architect and approve a design for your city. Use 🧭 Go to, or open City Designs in the menu.",()=>review()];return null};

/* ---------- design review: four cards, each with a plan view ---------- */
function preview(c,d){const x=c.getContext("2d"),W=c.width,H=c.height,cx=W/2,cy=H/2;x.fillStyle="#16301f";x.fillRect(0,0,W,H);x.fillStyle="#7a6a4a";x.beginPath();x.arc(cx,cy,26,0,6.3);x.fill();
 for(let i=0;i<14;i++){const a=i*.45+d.id,r=14+((i*7)%13);x.fillStyle=i%d.pk===0?"#4fae5e":"#9a8660";x.fillRect(cx+Math.cos(a)*r-3,cy+Math.sin(a)*r*.8-3,6,6)}
 x.strokeStyle="#dfe3ea";x.lineWidth=5;x.beginPath();x.arc(cx,cy,46,0,6.3);x.stroke();if(d.inner){x.lineWidth=3;x.beginPath();x.arc(cx,cy,32,0,6.3);x.stroke()}
 x.lineWidth=4;const arm=a=>{x.beginPath();x.moveTo(cx+Math.cos(a)*46,cy+Math.sin(a)*46*.8);x.lineTo(cx+Math.cos(a)*76,cy+Math.sin(a)*76*.8);x.stroke()};
 if(d.arms===2){arm(0);arm(Math.PI)}else for(let i=0;i<d.arms;i++)arm(i*(6.283/d.arms));
 x.fillStyle="#ff9933";const n=Math.round(14*d.shop);for(let i=0;i<n;i++){const a=i*(6.283/n);x.fillRect(cx+Math.cos(a)*53-2,cy+Math.sin(a)*53-2,4,4)}}
const bars=(v)=>"●".repeat(v)+"○".repeat(5-v);
function review(){const s=S(),pi=s.selectedPlanet;if(!hab(pi))return D.toast("📐 Terraform "+D.PLANETS[pi].n+" first: the Architect plans a city once the world is habitable.");
 const cur=plan(pi),line=cur?A()+", the city is built as you approved. I can also plan a universal-care hospital, green belts and civic infrastructure. Shall I show the projects?":"Namaste "+A()+"! I am "+NAME+". I have prepared four city designs, and I recommend reserving a separate, traffic-free campus for a futuristic free-care hospital.";speak(NAME,line);
 D.show("📐 City Designs — "+D.PLANETS[pi].n,NAME+" presents four designs",`<div class="codex">${line}</div>`+DES.map(d=>`<div class="codex" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap${cur&&cur.id===d.id?";border:1px solid #7be08f":""}"><canvas id="dp${d.id}" width="150" height="110" style="border-radius:8px;flex:none"></canvas><div style="flex:1;min-width:150px"><b>${d.n}</b>${cur&&cur.id===d.id?" ✔ approved":""}<br><span style="font-size:12px">${d.tag}</span><br><span style="font-size:11.5px;opacity:.85">Traffic ${bars(d.traffic)} · Parks ${bars(d.green)} · Trade ${bars(d.commerce)}</span><br><button class="go" data-d="${d.id}" style="width:auto;margin:6px 0 0;padding:6px 12px">${cur&&cur.id===d.id?"Currently approved":cur?"Approve instead — ☸150":"Approve this design"}</button></div></div>`).join("")+projHtml(pi));
 DES.forEach(d=>{const c=$("dp"+d.id);if(c)preview(c,d)});
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>approve(+b.dataset.d,pi));
 document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{D.closeModal();startProject(b.dataset.p)});const tb=$("archTour");if(tb)tb.onclick=()=>{D.closeModal();tour()}}
function approve(id,pi){const s=S(),cur=plan(pi);if(cur&&cur.id===id)return D.toast("That design is already built.");const cost=cur?150:0;if(s.influence<cost)return D.toast("Changing the plan needs ☸150.");s.influence-=cost;(s.cityPlan||(s.cityPlan={}))[pi]={id,t:Date.now()};const d=DES[id];D.closeModal();
 const t="Approved, "+A()+"! "+d.n+" it shall be. The roads and bazaars are being laid at once.";speak(NAME,t);D.toast("📐 "+d.n+" approved");D.chron("📐 "+A()+" approved the "+d.n+" design for "+D.PLANETS[pi].n+".");if(window.DS_news)DS_news("📐 The Chief Architect began work on the "+d.n+" city plan.");D.save();
 const sc=X.curScene();if(sc&&sc.userData.solid&&X.curSt()){const sv=Object.assign({},X.curSt());X.stop();const w=X.buildWalk(sv);w.walk=1;X.start(w,false)}}
if(window.DS_ENT)DS_ENT.architect=()=>review();
{const b=document.createElement("button");b.textContent="📐 City Designs";b.onclick=review;const nb=document.querySelector(".navbtns");if(nb)nb.appendChild(b)}

/* ---------- the Architect in the world: at his drawing table near the Chowk ---------- */
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.marks||!sc.userData.solid||sc.userData.archt||s.view!=="world"||s.visit)return;const pi=s.selectedPlanet;if(!hab(pi)||(s.cont&&s.cont[pi]))return;sc.userData.archt=1;
 const sol=sc.userData.solid,cand=[[12,24],[-12,24],[24,12],[-24,12],[12,-24],[-12,-24],[26,26],[-26,26]];let p=cand.find(c=>!sol.some(o=>Math.hypot(c[0]-o.x,c[1]-o.z)<o.r+5))||cand[0];
 const y=X.Hh(p[0],p[1]),g=new T.Group();g.position.set(p[0],y,p[1]);g.rotation.y=Math.atan2(-p[0],-p[1]);
 g.add(mesh(new T.BoxGeometry(5,.5,4),M3(0xcfc3a6),0,.25,0));g.add(mesh(new T.BoxGeometry(3.4,1,1.8),M3(0x6a4a2a),0,1,.4));g.add(mesh(new T.BoxGeometry(3,.05,1.5),M3(0xf4efe0),0,1.55,.4));[-1,1].forEach(sx=>g.add(mesh(new T.CylinderGeometry(.16,.16,2,8),M3(0xe8d9a0),sx*1.2,1.9,.9)));
 const who=X.person(0x2b4c8a,false,false);who.position.set(0,.5,-1.2);who.rotation.y=Math.PI;g.add(who);sc.add(g);sc.userData.architect=who;
 const lb=window.DS_H&&DS_H.label&&DS_H.label("📐 "+NAME);if(lb){lb.scale.multiplyScalar(.42);lb.position.set(p[0],y+5.4,p[1]);sc.add(lb)}
 sol.push({x:p[0],z:p[1],r:3});sc.userData.marks.push({k:"architect",name:NAME,x:p[0],z:p[1],icon:"📐",r:7});
 if(!plan(pi)&&!s.archToast){s.archToast=1;D.toast("📐 The Chief Architect awaits near the Chowk with four city designs.")}},800);
(function idle(){requestAnimationFrame(idle);const sc=X.curScene();if(sc&&sc.userData.architect)X.anim(sc.userData.architect,performance.now()/1000,0,false)})();

/* ---------- the Architect's wider role: master-plan projects, petitions, greetings and a guided tour ---------- */
const PRJ={grn:{n:"Green belts along the highways",d:80,i:40,t:40,msg:"Neem and banyan avenues now shade every service road. The city breathes easier.",why:"Rows of neem and banyan beside every service road: cooler streets and cleaner air."},
 gate:{n:"Gateway arches at the city limits",d:100,i:70,t:50,msg:"The gateway arches stand at the city limits and welcome every traveller.",why:"Ceremonial arches where each highway leaves the city, with the world's name on them."},
 hospital:{n:"A universal-care planetary hospital",d:120,i:80,t:60,msg:"The planetary hospital is open: advanced diagnostics, maternity, neonatal care, emergency medicine and free treatment for every resident.",why:"A dedicated medical campus with clean-room wings, AI diagnostics, a maternity and neonatal centre, emergency landing access and universal free care."}};
const ap=(pi=S().selectedPlanet)=>{const s=S();s.archProjByPlanet=s.archProjByPlanet||{};if(!s.archProjByPlanet[pi]){if(s.archProj&&pi===s.selectedPlanet){s.archProjByPlanet[pi]=s.archProj;s.archProj=null}else s.archProjByPlanet[pi]={}}return s.archProjByPlanet[pi]};
function rebuildWalk(){const sc=X.curScene();if(sc&&sc.userData.solid&&X.curSt()){const sv=Object.assign({},X.curSt());X.stop();const w=X.buildWalk(sv);w.walk=1;X.start(w,false)}}
function startProject(k){const s=S(),pi=s.selectedPlanet,p=PRJ[k],a=ap(pi);if(k==="hospital"&&(s.planets[s.selectedPlanet].buildings.hospital||0)>0)return D.toast("A planetary hospital already exists. Expand its capacity instead.");if(a[k])return D.toast("That project is already built.");if((a.pend||[]).some(x=>x.k===k))return D.toast("The Architect is already on it.");
 if(k!=="hospital"&&!plan(pi))return D.toast("Approve a city design first.");if(s.data<p.d||s.influence<p.i)return D.toast("Need "+p.d+" Data and ☸"+p.i+".");s.data-=p.d;s.influence-=p.i;(a.pend=a.pend||[]).push({k,pi,end:Date.now()+p.t*1000});
 const line="At once, "+A()+". "+p.n+": I will supervise the site myself.";speak(NAME,line);D.toast("📐 "+p.n+" begun");D.save()}
function projHtml(pi){const a=ap(pi),stats=DES[plan(pi)?plan(pi).id:1],grn=a.grn?1:0,g=a.gate?1:0;
 return `<div class="codex"><b>📐 Master-plan projects</b><br><span style="font-size:12px">The hospital is an independent civic priority and may be commissioned before a full city design. Other master-plan projects require an approved city design.</span>${Object.keys(PRJ).map(k=>{const p=PRJ[k],pend=(a.pend||[]).find(x=>x.k===k),built=!!a[k]||(k==="hospital"&&(S().planets[pi].buildings.hospital||0)>0);return`<div style="margin-top:8px">${built?"✔ ":""}<b>${p.n}</b><br><span style="font-size:12px">${p.why}</span><br>${built?"<span style=\"font-size:12px\">Built.</span>":pend?"<span style=\"font-size:12px\">🔨 Under construction…</span>":`<button class="go" data-p="${k}" style="width:auto;margin:5px 0 0;padding:6px 12px;background:#2a5a3a">Commission — ${p.d} Data, ☸${p.i}</button>`}</div>`}).join("")}</div><div class="codex"><b>City report:</b> Traffic ${bars(stats.traffic)} · Parks ${bars(Math.min(5,stats.green+grn))} · Trade ${bars(stats.commerce)}<br><button class="go" id="archTour" style="width:auto;margin:6px 0 0;padding:6px 12px;background:#2a3a5a">🚶 Tour the city with the Architect</button></div>`}
setInterval(()=>{const s=S();if(!s||!s.onboarded)return;const now=Date.now();Object.keys(s.archProjByPlanet||{}).forEach(key=>{const pi=+key,a=ap(pi);if(!a.pend||!a.pend.length)return;a.pend=a.pend.filter(x=>{if(now<x.end)return true;const target=Number.isInteger(x.pi)?x.pi:pi;a[x.k]=1;const pr=PRJ[x.k],world=s.planets[target];if(x.k==="hospital"&&world){world.buildings=world.buildings||{};world.buildings.hospital=Math.max(1,world.buildings.hospital||0);world.healthcareAllocation=Math.max(3,world.healthcareAllocation||3)}const t="Report, "+A()+": "+pr.msg;speak(NAME,t);D.toast("📐 "+pr.msg);D.chron("📐 "+pr.msg);if(window.DS_news)DS_news("📐 "+pr.msg);if(x.k==="gate")s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+2);D.save();if((x.k==="gate"||x.k==="hospital")&&target===s.selectedPlanet)setTimeout(rebuildWalk,300);return false})})},1000);
/* the Architect brings proposals of his own, and greets the ruler when they come by */
setInterval(()=>{const s=S();if(!s||!s.onboarded||!s.walked||D.modal||X.busy())return;const pi=s.selectedPlanet,a=ap(pi),now=Date.now();if(!a.next)a.next=now+90000;if(now<a.next||(a.pend||[]).length)return;
 const hasHospital=!!(s.planets[pi].buildings.hospital||0);const k=(!hasHospital&&!a.hospital)?"hospital":(plan(pi)?Object.keys(PRJ).find(q=>!a[q]&&!(q==="hospital"&&hasHospital)):null);a.next=now+(k==="hospital"?180000:390000);if(!k)return;const p=PRJ[k],line=A()+", our civic planning must keep pace with the population. I propose: "+p.n+". "+p.why;speak(NAME,line);
 D.show("📐 Proposal from the Chief Architect",NAME,`<div class="codex">${line}</div><button class="go" id="apY">Approve — ${p.d} Data, ☸${p.i}</button><button class="go" id="apN" style="background:#5a2a2a">Not now</button>`);$("apY").onclick=()=>{D.closeModal();startProject(k)};$("apN").onclick=()=>{D.closeModal();speak(NAME,"As you wish, "+A()+". The plans will wait.")}},5000);
let greetAt=0;setInterval(()=>{const sc=X.curScene(),st=X.curSt(),s=S();if(!s||!sc||!st||!sc.userData.architect||X.busy()||D.modal||s.view!=="world"||Date.now()<greetAt)return;const m=(sc.userData.marks||[]).find(q=>q.k==="architect");if(!m||Math.hypot(st.x-m.x,st.z-m.z)>11)return;greetAt=Date.now()+110000;
 const pi=s.selectedPlanet,pl=plan(pi),hasHospital=!!(s.planets[pi].buildings.hospital),L=pl?["The signals are keeping the junctions calm, "+A()+". Still, Friday evenings test them.","Traffic on the ring has doubled since the plan was approved. A good problem.","I measured the footpaths again this morning, "+A()+". Wide enough for two umbrellas, which is the old rule.","Every road here follows the grid and every junction waits for the green.","Our hospital campus is "+(hasHospital?"operational. Treatment remains free for every citizen.":"not yet commissioned. I recommend a dedicated site away from traffic.")]:["Namaste "+A()+". Four city designs await your eye whenever you are ready.","A city must plan hospitals before emergencies. I have prepared a universal-care campus proposal."];
 const t=L[Math.floor(Math.random()*L.length)];X.say(NAME,t);speak(NAME,t);setTimeout(()=>X.hideSay&&X.hideSay(),6500)},1500);
let tourTok=0;function tour(){const sc=X.curScene(),st=X.curSt();if(!sc||!st||!sc.userData.marks)return D.toast("Walk your city first.");const my=++tourTok,mk=k=>sc.userData.marks.find(q=>q.k===k),R=sc.userData.ringS||100,go=(x,z,fx,fz)=>{st.x=x;st.z=z;st.a=Math.atan2(fx-x,fz-z)};
 const stops=[[()=>go(0,28,0,0),"This is the Chowk, the heart of the city. The roundabout follows the old mandala; the signals around it are timed by the same scheduling logic as our launch windows."],
  [()=>go(R-30,0,R,0),"The ring expressway keeps through traffic away from your streets. Barriers and lamps for safety, service roads for the shops: ancient planning for flow, modern engineering for speed."],
  [()=>{const m=mk("shop");if(m)go(m.x,m.z+m.r+2,m.x,m.z);else go(R-40,20,R,0)},"Bazaars face the service roads so shoppers never step onto the highway. Commerce beside the road, calm behind it."],
  [()=>{const m=mk("gurukul");if(m)go(m.x,m.z+m.r+4,m.x,m.z);else go(0,28,0,0)},"And the Gurukul, on dry land, away from water, with a gate that opens for you. A city must teach its children before it builds more roads."]];
 let i=0;const step=()=>{if(my!==tourTok||X.busy()||i>=stops.length){X.hideSay&&X.hideSay();return}const[f,tx]=stops[i++];f();X.say(NAME,tx);speak(NAME,tx);setTimeout(step,Math.max(7500,tx.length*70))};step()}
})();
