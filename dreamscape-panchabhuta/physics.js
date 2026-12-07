
/* planetary physics (gravity, pressure, gases, temperature, radiation), habitability, science projects, settler transport, comms & navigation */
(()=>{
"use strict";

if(!window.DS)return;

const D=DS,
S=()=>D.S,
$=id=>document.getElementById(id),
clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),
lerp=(v1,v2,t)=>v1+(v2-v1)*t;

const BASE=[
 [.92,-20,1.2],
 [1.1,5,.9],
 [.55,-40,1.8],
 [1.4,70,2.5],
 [.4,-90,3],
 [.3,-60,2.8],
 [1,10,.7],
 [1.7,45,2.2]
];

const PROJ={
 mir:["🪞 Orbital Mirror Array","Warms cold worlds / shades hot ones (±6 °C per level)"],
 mag:["🧲 Magnetosphere Generator","Superconducting ring: radiation −22% per level"],
 grv:["⚖ Graviton Tether Lattice","Pulls gravity toward 1 g (25% per level)"],
 proc:["🌬 Atmosphere Processor Spires","Pressure +0.07 bar and O₂ +1.2% per level"],
 comet:["☄ Comet Harvest Fleet","Delivers ice: oceans +8% per level"],
 comm:["📡 Quantum Comm Tower","+25% communications coverage per level"],
 nav:["🧭 Dishā Navigation Constellation","Navigation grid: rocket fuel −10% per level"],
 hydro:["🌊 Hydrographic Survey","Map future coastlines and protected water buffers before city construction"]
};

const PROJECT_KEYS=Object.keys(PROJ);

function validQueue(c){
 if(!c.q)return null;

 const q=c.q;

 if(
  typeof q!=="object" ||
  Array.isArray(q) ||
  typeof q.k!=="string" ||
  !Object.prototype.hasOwnProperty.call(PROJ,q.k) ||
  typeof q.end!=="number" ||
  !Number.isFinite(q.end)
 ){
  c.q=null;
  return null;
 }

 return q;
}

const sci=i=>{
 const s=S();

 if(!s.sci)s.sci=[];

 while(s.sci.length<8){
  s.sci.push({
   mir:0,
   mag:0,
   grv:0,
   proc:0,
   comet:0,
   comm:0,
   nav:0,
   q:null
  });
 }

 if(!s.sci[i]||typeof s.sci[i]!=="object"){
  s.sci[i]={
   mir:0,mag:0,grv:0,proc:0,
   comet:0,comm:0,nav:0,hydro:0,q:null
  };
 }

 const c=s.sci[i];

 PROJECT_KEYS.forEach(k=>{
  if(typeof c[k]!=="number"||!Number.isFinite(c[k])){
   c[k]=0;
  }
 });

 validQueue(c);

 return c;
};

function phys(i){
 const p=S().planets[i],
 c=sci(i),
 b=BASE[i],
 a=p.atmosphere/100,
 w=p.water/100,
 bio=p.biosphere/100,
 po=p.pollution/100;

 const P=.02+a*1.05+c.proc*.07,
 o2=clamp(bio*28+a*3-po*2+c.proc*1.2,0,32),
 co2=clamp(95-a*80-bio*12+po*8,.04,95),
 n2=Math.max(0,100-o2-co2),
 t0=b[1],
 T=lerp(t0,15,clamp(a*.8+w*.2,0,1))+c.mir*6*(t0<0?1:-1),
 g=lerp(b[0],1,clamp(c.grv*.25,0,1)),
 rad=b[2]*(1-clamp(c.mag*.22,0,.85))*(1-clamp(a*.6,0,.6)),
 cov=clamp(c.comm*25+Math.min(6,S().agency?S().agency.cnt:0)*5,0,100);

 const chk=[
  ["Gravity 0.75–1.25 g",g>=.75&&g<=1.25],
  ["Pressure 0.6–1.5 bar",P>=.6&&P<=1.5],
  ["Oxygen 16–25%",o2>=16&&o2<=25],
  ["Temperature −5…38 °C",T>=-5&&T<=38],
  ["Radiation < 1 mSv/day",rad<1],
  ["Oceans ≥ 15%",p.water>=15]
 ];

 return{
  g,P,o2,co2,n2,T,rad,cov,
  nav:c.nav,
  comm:c.comm,
  chk,
  ok:chk.every(x=>x[1])||!!p.sustained,
  sci:c
 };
}

window.DS_phys=phys;

window.DS_habRow=i=>{
 const p=S().planets[i];

 if(!p.unlocked)return"";

 const ph=phys(i);

 if(p.hab){
  return`<div class="elem" style="border-color:#74e7a5">🌍 Habitable — citizens may walk freely</div>`;
 }

 const f=ph.chk.filter(x=>!x[1]).map(x=>x[0]);

 return`<div class="elem" style="border-color:#ffb347">🧪 Not yet habitable — ${f.length?"fix: "+f.join(", "):"ecology stabilising ("+(p.habT|0)+"/"+(p.sustained?20:90)+"s)"}. Use 🔬 Science.</div>`;
};

window.DS_hab=i=>{
 if(i>=20)return true;

 const p=S().planets[i];

 return !!p&&p.hab!==false;
};

window.DS_nav=()=>{
 return Math.min(
  .5,
  (S().sci||[]).reduce((a,c)=>a+(Number.isFinite(c?.nav)?c.nav:0),0)*.1+
  (window.DS_navX?DS_navX():0)
 );
};

S().planets.forEach(p=>{
 if(p.hab===undefined)p.hab=p.population>0;
});

// Planetary simulation and settler transport.
setInterval(()=>{
 const s=S();

 if(!s||!s.onboarded)return;

 const now=Date.now();

 s.planets.forEach((p,i)=>{
  if(!p.unlocked)return;

  const c=sci(i),
  ph=phys(i),
  nm=D.PLANETS[i].n;

  // Science project completion: validate before accessing PROJ.
  const q=validQueue(c);

  if(q&&now>=q.end){
   const key=q.k;
   const project=PROJ[key];

   if(project){
    c[key]++;

    if(key==="comet"){
     p.water=Math.min(100,p.water+8);
    }
    if(key==="hydro")p.hydroSurvey=true;

    D.toast("🔬 "+project[0]+" complete on "+nm);
    D.chron(`🔬 ${project[0]} completed on ${nm}.`);
   }

   c.q=null;
  }

  // Habitability progression.
  if(!p.hab){
   if(ph.ok){
    p.habT=(p.habT||0)+1;

    if(p.habT>=(p.sustained?20:90)){
     p.hab=true;
     p.badT=0;

     D.toast("🌍 "+nm+" is now habitable — settlers are arriving");

     D.chron(`🌍 ${nm} became habitable. Settlers will be transported from other worlds.`);
    }
   }else{
    p.habT=0;
   }
  }else{
   if(!ph.ok){
    p.badT=(p.badT||0)+1;

    if(p.badT>=120){
     p.hab=false;
     p.habT=0;

     D.chron(`⚠ ${nm} is no longer habitable; settlers evacuate.`);
    }
   }else{
    p.badT=0;
   }
  }

  // Automatic interplanetary settler transport.
  if(p.hab&&p.population<p.popCap&&now>=(p.nf||0)){
   const d=s.planets
    .filter((q,j)=>j!==i&&q.hab&&q.population>25)
    .sort((a,b)=>b.population-a.population)[0];

   if(d){
    const cap=20+Math.floor(Math.random()*31),
    pax=Math.floor(Math.min(cap,d.population*.4,p.popCap-p.population));

    if(pax>=5){
     const fi=s.planets.indexOf(d);

     d.population-=pax;
     p.population+=pax;

     s.mig={to:i,from:fi,t:now};

     (s.flights=s.flights||[]).unshift({
      t:now,
      from:fi,
      to:i,
      pax
     });

     s.flights.length=Math.min(s.flights.length,15);

     D.toast(`🚀 Rocket flight: ${pax} settlers ${D.PLANETS[fi].n} → ${nm}`);

     window.DS_news&&DS_news(
      `A reusable rocket carried ${pax} settlers from ${D.PLANETS[fi].n} to ${nm}.`
     );
    }

    p.nf=now+45000;
   }
  }
 });
},1000);

let cur=0;

// Planetary Science interface.
function open(){
 const s=S();

 const un=s.planets
  .map((p,i)=>i)
  .filter(i=>s.planets[i].unlocked);

 if(!un.length){
  D.toast("No unlocked planets available.");
  return;
 }

 if(!un.includes(cur))cur=un[0];

 const i=cur,
 p=s.planets[i],
 c=sci(i),
 ph=phys(i),
 nm=D.PLANETS[i].n,
 now=Date.now();

 // Validate queue immediately before rendering.
 const q=validQueue(c);

 const gr=(l,v,u,lo,hi,max)=>
 `<div class="lbl"><span>${l}</span><span>${v}${u}</span></div>
 <div class="bar"><i style="width:${clamp(v/max*100,0,100)}%;background:${v>=lo&&v<=hi?"#74e7a5":"#ffb347"}"></i></div>`;

 const hs=p.hab
  ?`<div class="badge">✔ Habitable — settlers flow in from other worlds</div>`
  :ph.ok
   ?`<div class="badge" style="background:#ffd56b">Stabilising ecology… ${p.habT|0}/90 s</div>`
   :`<div class="card" style="margin:0">Not habitable. Only scientists, astronauts and the royal party in space suits may walk here.</div>`;

 // Safe project status rendering.
 const projectStatus=q
  ?`<small style="color:var(--muted)">— ${PROJ[q.k][0]}: ${Math.max(0,Math.ceil((q.end-now)/1000))}s left</small>`
  :"";

 D.show(
  "🔬 Planetary Science",
  nm,
  `<div style="display:flex;gap:6px">
   <button class="go" id="pp" style="margin:0">◀</button>
   <button class="go" id="pn" style="margin:0">▶</button>
  </div>
  ${hs}

  ${gr("Gravity",ph.g.toFixed(2)," g",.75,1.25,2)}
  ${gr("Pressure",ph.P.toFixed(2)," bar",.6,1.5,2)}
  ${gr("Oxygen",ph.o2.toFixed(1),"%",16,25,32)}
  ${gr("Temperature",ph.T.toFixed(0)," °C",-5,38,100)}
  ${gr("Radiation",ph.rad.toFixed(2)," mSv/d",0,.99,3)}

  <div class="elem" style="border-color:${p.hydroSurvey?"#74e7a5":"#ffb347"}">
   ${p.hydroSurvey?"✔ Hydrographic survey complete. City Architect now uses the surveyed coastline forecast.":"🌊 Hydrographic survey pending. Scientists currently have a preliminary coastline estimate."}
  </div>
  <div class="lbl">
   <span>CO₂ ${ph.co2.toFixed(1)}% · N₂ ${ph.n2.toFixed(1)}% · oceans ${p.water.toFixed(0)}%</span>
   <span>Comms ${ph.cov.toFixed(0)}% · Nav ${c.nav}</span>
  </div>

  <h3 style="font-size:13px;margin:10px 0 4px">Habitability conditions</h3>

  ${ph.chk.map(x=>`<div class="sat"><span>${x[1]?"✔":"✘"} ${x[0]}</span></div>`).join("")}

  <h3 style="font-size:13px;margin:12px 0 4px">
   Science projects ${projectStatus}
  </h3>

  <div class="grid">
   ${PROJECT_KEYS.map(k=>`
    <div class="card">
     <b>${PROJ[k][0]} · Lv.${c[k]}</b>
     ${PROJ[k][1]}
     <button class="go" data-k="${k}" ${q||c[k]>=5?"disabled":""}>
      📡${150*(c[k]+1)} ⚡${100*(c[k]+1)} · ${45+25*c[k]}s
     </button>
    </div>
   `).join("")}
  </div>`
 );

 $("pp").onclick=()=>{
  cur=un[(un.indexOf(cur)+un.length-1)%un.length];
  open();
 };

 $("pn").onclick=()=>{
  cur=un[(un.indexOf(cur)+1)%un.length];
  open();
 };

 document.querySelectorAll("[data-k]").forEach(b=>{
  b.onclick=()=>{
   const k=b.dataset.k;

   // Only registered science projects may be started.
   if(!Object.prototype.hasOwnProperty.call(PROJ,k))return;

   const d=150*(c[k]+1),
   e=100*(c[k]+1);

   if(s.data<d||p.energy<e){
    return D.toast(`Need 📡${d} and ⚡${e} on ${nm}.`);
   }

   if(validQueue(c))return;

   s.data-=d;
   p.energy-=e;

   c.q={
    k,
    end:Date.now()+(45+25*c[k])*1000
   };

   D.save();
   open();
  };
 });
}

// Add Planetary Science navigation button.
const b=document.createElement("button");

b.textContent="🔬 Science";
b.onclick=open;

document.querySelector(".navbtns").appendChild(b);

})();
