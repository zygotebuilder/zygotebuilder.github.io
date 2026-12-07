/* Dreamscape Panchabhuta — Gurukul / Jnana system
 * Self-contained browser module. Loads after v12.js.
 * Adds an education institution to each unlocked world, with persistent
 * teachers, scholarships, library, observatory and research progression.
 */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=window.DS, X=window.DS3, S=()=>D.S, $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const fmt=n=>Number(n||0).toFixed(n%1?1:0);
const title=()=>D.rulerTitle?D.rulerTitle():"Ruler";

function root(){
 const s=S();
 if(!s.gurukul)s.gurukul={worlds:{},totalScholars:0,research:0,discoveries:[],lastTick:Date.now()};
 if(!s.gurukul.worlds)s.gurukul.worlds={};
 return s.gurukul;
}
function world(pi){
 const g=root(),key=String(pi);
 if(!g.worlds[key])g.worlds[key]={founded:false,teachers:0,scholars:0,library:0,observatory:0,scholarships:0,research:0};
 return g.worlds[key];
}
function current(){const s=S();return clamp(Number(s.location??s.selectedPlanet??0),0,D.PLANETS.length-1)}
function unlocked(pi){return !!(S().planets[pi]&&S().planets[pi].unlocked)}
function spend(data,influence){const s=S();if(s.data<data||s.influence<influence){D.toast(`The Gurukul needs ${data} 📡 Data and ${influence} ☸ Influence.`);return false;}s.data-=data;s.influence-=influence;return true}
function persist(message){D.save();D.renderAll();if(message)D.toast(message)}
function stat(pi){const w=world(pi);return w.teachers*2+w.library*3+w.observatory*4+w.scholarships*2+w.research*5}
function panel(){
 const pi=current(),p=S().planets[pi],w=world(pi),name=D.PLANETS[pi].n;
 if(!unlocked(pi)){D.toast("This world has not yet been opened to settlement.");return}
 const active=w.founded;
 const html=`
 <div class="codex"><b>Jnana — Knowledge</b><br>The Gurukul is a living institution, not a decorative landmark. Teachers guide inquiry; libraries preserve learning; observatories study the skies; research turns understanding into civilisation-wide capability.</div>
 <div class="sat"><span>Institution</span><b>${active?"Established":"Not yet established"}</b></div>
 <div class="sat"><span>World</span><b>${name}</b></div>
 <div class="sat"><span>Teachers</span><b>${w.teachers}</b></div>
 <div class="sat"><span>Scholars</span><b>${w.scholars}</b></div>
 <div class="sat"><span>Library · Level ${w.library}</span><b>${w.library?"Operational":"Not built"}</b></div>
 <div class="sat"><span>Observatory · Level ${w.observatory}</span><b>${w.observatory?"Operational":"Not built"}</b></div>
 <div class="sat"><span>Scholarships · Level ${w.scholarships}</span><b>${w.scholarships?"Available":"Not funded"}</b></div>
 <div class="sat"><span>Research · Level ${w.research}</span><b>${stat(pi)} Jnana</b></div>
 <p style="font-size:12px;line-height:1.6;color:var(--muted)">Research and teaching generate Data over time. A strong knowledge system also strengthens Dharma. Costs are paid from the current imperial treasury.</p>
 ${!active?'<button class="go" data-guru="found">Establish Gurukul · 📡 60 Data + ☸ 20 Influence</button>':`
 <button class="go" data-guru="teacher">Appoint teachers · 📡 35 + ☸ 10</button>
 <button class="go" data-guru="library">Build / expand library · 📡 55 + ☸ 10</button>
 <button class="go" data-guru="observatory">Build / expand observatory · 📡 70 + ☸ 15</button>
 <button class="go" data-guru="scholarship">Fund scholarships · 📡 40 + ☸ 15</button>
 <button class="go" data-guru="research">Commission research · 📡 90 + ☸ 20</button>
 <button class="go" data-guru="teach" style="background:#28543c">Hold an open lesson · free</button>
 `}`;
 D.show(`📚 Gurukul of ${name}`,"A centre of learning, inquiry and public knowledge",html);
 const body=$("mBody");if(!body)return;
 body.querySelectorAll("[data-guru]").forEach(b=>b.addEventListener("click",()=>act(b.dataset.guru,pi)));
}
function act(action,pi){
 const s=S(),w=world(pi),name=D.PLANETS[pi].n;
 if(action==="found"){
  if(w.founded)return panel();if(!spend(60,20))return;
  w.founded=true;w.teachers=1;w.scholars=12;w.library=1;
  D.chron(`📚 A Gurukul was established on ${name}, opening a new chapter in Jnana.`);
  persist(`The Gurukul of ${name} is founded. Its first scholars have arrived.`);
 }else if(action==="teach"){
  if(!w.founded)return;
  w.scholars+=3;s.dharmaIndex=clamp((s.dharmaIndex||0)+.25,-100,100);
  D.chron(`📖 An open lesson welcomed new learners at the Gurukul of ${name}.`);
  persist("An open lesson brings new learners into the circle of knowledge.");
 }else{
  if(!w.founded){D.toast("Establish the Gurukul first.");return}
  const cfg={teacher:[35,10,"teachers",1,"A new teacher joins the faculty."],library:[55,10,"library",1,"The library expands; more knowledge can be preserved."],observatory:[70,15,"observatory",1,"The observatory opens a wider window to the cosmos."],scholarship:[40,15,"scholarships",1,"Scholarships make learning accessible to more students."],research:[90,20,"research",1,"A new research programme begins."]}[action];
  if(!cfg)return;if(!spend(cfg[0],cfg[1]))return;
  w[cfg[2]]+=cfg[3];
  if(action==="teacher")w.scholars+=8;
  if(action==="scholarship")w.scholars+=10;
  if(action==="research"){
   root().research++;
   const s0=`Research milestone ${root().research}: ${name}`;
   root().discoveries.unshift(s0);root().discoveries=root().discoveries.slice(0,20);
  }
  D.chron(`📚 ${cfg[4]} (${name}).`);
  persist(cfg[4]);
 }
 panel();
}

// Passive knowledge production. The system is saved inside the existing game save.
let last=Date.now();
setInterval(()=>{
 const s=S();if(!s||!s.gurukul)return;
 const now=Date.now(),dt=Math.min(30,Math.max(0,(now-last)/1000));last=now;
 if(!dt)return;
 let data=0,dh=0,scholars=0;
 Object.keys(root().worlds).forEach(k=>{
  const pi=+k,w=world(pi);if(!w.founded||!unlocked(pi))return;
  scholars+=w.scholars;
  data+=(w.teachers*.018+w.library*.012+w.observatory*.018+w.research*.035)*dt;
  dh+=(w.teachers*.0007+w.scholarships*.0008)*dt;
 });
 if(data||dh){s.data=Math.max(0,(s.data||0)+data);s.dharmaIndex=clamp((s.dharmaIndex||0)+dh,-100,100);root().totalScholars=scholars;}
},5000);

// A compact command appears only while walking a world. It avoids changing the
// existing road/building collision system and remains usable on touch screens.
const button=document.createElement("button");button.type="button";button.className="go";button.textContent="📚 Gurukul";
Object.assign(button.style,{position:"absolute",left:"50%",bottom:"82px",transform:"translateX(-50%)",width:"auto",padding:"9px 16px",zIndex:72,display:"none",whiteSpace:"nowrap"});
$("app")?.appendChild(button);button.addEventListener("click",panel);
setInterval(()=>{
 const s=S();if(!s)return;
 const walking=s.view==="world"&&!s.visit&&!X.busy();
 button.style.display=walking?"block":"none";
 if(walking)button.textContent=`📚 Gurukul · ${D.PLANETS[current()].n}`;
},500);
window.DS_gurukul={open:panel,state:()=>root(),world,version:1};
})();
