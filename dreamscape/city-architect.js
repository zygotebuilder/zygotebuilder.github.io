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
 const cur=plan(pi),line=cur?"Maharaj, the city is built as you approved. Shall I show the other designs?".replace("Maharaj",A()):"Namaste "+A()+"! I am "+NAME+". I have prepared four designs for the city of "+D.PLANETS[pi].n+". Please choose the one you favour.";speak(NAME,line);
 D.show("📐 City Designs — "+D.PLANETS[pi].n,NAME+" presents four designs",`<div class="codex">${line}</div>`+DES.map(d=>`<div class="codex" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap${cur&&cur.id===d.id?";border:1px solid #7be08f":""}"><canvas id="dp${d.id}" width="150" height="110" style="border-radius:8px;flex:none"></canvas><div style="flex:1;min-width:150px"><b>${d.n}</b>${cur&&cur.id===d.id?" ✔ approved":""}<br><span style="font-size:12px">${d.tag}</span><br><span style="font-size:11.5px;opacity:.85">Traffic ${bars(d.traffic)} · Parks ${bars(d.green)} · Trade ${bars(d.commerce)}</span><br><button class="go" data-d="${d.id}" style="width:auto;margin:6px 0 0;padding:6px 12px">${cur&&cur.id===d.id?"Currently approved":cur?"Approve instead — ☸150":"Approve this design"}</button></div></div>`).join(""));
 DES.forEach(d=>{const c=$("dp"+d.id);if(c)preview(c,d)});
 document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>approve(+b.dataset.d,pi))}
function approve(id,pi){const s=S(),cur=plan(pi);if(cur&&cur.id===id)return D.toast("That design is already built.");const cost=cur?150:0;if(s.influence<cost)return D.toast("Changing the plan needs ☸150.");s.influence-=cost;(s.cityPlan||(s.cityPlan={}))[pi]={id,t:Date.now()};const d=DES[id];D.closeModal();
 const t="Approved, "+A()+"! "+d.n+" it shall be. The roads and bazaars are being laid at once.";speak(NAME,t);D.toast("📐 "+d.n+" approved");D.chron("📐 "+A()+" approved the "+d.n+" design for "+D.PLANETS[pi].n+".");if(window.DS_news)DS_news("📐 The Chief Architect began work on the "+d.n+" city plan.");D.save();
 const sc=X.curScene();if(sc&&sc.userData.solid&&X.curSt()){const sv=Object.assign({},X.curSt());X.stop();const w=X.buildWalk(sv);w.walk=1;X.start(w,false)}}
if(window.DS_ENT)DS_ENT.architect=()=>review();
{const b=document.createElement("button");b.textContent="📐 City Designs";b.onclick=review;const nb=document.querySelector(".navbtns");if(nb)nb.appendChild(b)}

/* ---------- the Architect in the world: at his drawing table near the Chowk ---------- */
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.marks||!sc.userData.solid||sc.userData.archt||s.view!=="world"||s.visit)return;const pi=s.selectedPlanet;if(!hab(pi))return;sc.userData.archt=1;
 const sol=sc.userData.solid,cand=[[12,24],[-12,24],[24,12],[-24,12],[12,-24],[-12,-24],[26,26],[-26,26]];let p=cand.find(c=>!sol.some(o=>Math.hypot(c[0]-o.x,c[1]-o.z)<o.r+5))||cand[0];
 const y=X.Hh(p[0],p[1]),g=new T.Group();g.position.set(p[0],y,p[1]);g.rotation.y=Math.atan2(-p[0],-p[1]);
 g.add(mesh(new T.BoxGeometry(5,.5,4),M3(0xcfc3a6),0,.25,0));g.add(mesh(new T.BoxGeometry(3.4,1,1.8),M3(0x6a4a2a),0,1,.4));g.add(mesh(new T.BoxGeometry(3,.05,1.5),M3(0xf4efe0),0,1.55,.4));[-1,1].forEach(sx=>g.add(mesh(new T.CylinderGeometry(.16,.16,2,8),M3(0xe8d9a0),sx*1.2,1.9,.9)));
 const who=X.person(0x2b4c8a,false,false);who.position.set(0,.5,-1.2);who.rotation.y=Math.PI;g.add(who);sc.add(g);sc.userData.architect=who;
 const lb=window.DS_H&&DS_H.label&&DS_H.label("📐 "+NAME);if(lb){lb.scale.multiplyScalar(.42);lb.position.set(p[0],y+5.4,p[1]);sc.add(lb)}
 sol.push({x:p[0],z:p[1],r:3});sc.userData.marks.push({k:"architect",name:NAME,x:p[0],z:p[1],icon:"📐",r:7});
 if(!plan(pi)&&!s.archToast){s.archToast=1;D.toast("📐 The Chief Architect awaits near the Chowk with four city designs.")}},800);
(function idle(){requestAnimationFrame(idle);const sc=X.curScene();if(sc&&sc.userData.architect)X.anim(sc.userData.architect,performance.now()/1000,0,false)})();
})();
