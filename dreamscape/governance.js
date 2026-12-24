/* Local governments — decentralised rule for districts, cities and Tamasi worlds, with governors, autonomy, local taxes, policies and local issues */
(()=>{"use strict";
if(!window.DS)return;
const D=DS,S=()=>D.S,$=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const DIST=[["bazaar","Bazaar Marg",1.2],["office","Office Complexes",1.6],["res","Residential Wards",1.4],["gov","Government Quarter",.6],["port","Space Port",1],["solar","Solar Field",.8]];
const GOVS=[["Shri Devraj","prudent"],["Smt. Anandi","populist"],["Shri Karthik","hawk"],["Smt. Rukmini","prudent"],["Shri Balram","populist"],["Smt. Gauri","hawk"],["Shri Chandan","prudent"],["Smt. Indira","populist"]];
const POL=[["traffic","Smart traffic signals",.05],["green","Green belts",.04],["night","Night market",.05],["housing","Subsidised housing",.06]],AUT=["Direct rule","Advisory","Autonomous"];
const TPL=[["The market guild requests a tax holiday.",[["Grant it","tax −4, satisfaction +8",{tax:-4,s:8}],["Refuse","satisfaction −5, Kosha +100",{s:-5,k:100}]]],["Residents demand a new park.",[["Fund it","Kosha −150, satisfaction +10",{k:-150,s:10}],["Decline","satisfaction −6",{s:-6}]]],["Traffic jams choke the avenue.",[["Smart signals","Kosha −120, satisfaction +7",{k:-120,s:7}],["Ignore","satisfaction −4",{s:-4}]]],["The ward proposes a festival of lights.",[["Fund it","Kosha −100, satisfaction +9, dharma +1",{k:-100,s:9,h:1}],["No festival","satisfaction −3",{s:-3}]]],["Officers ask for a security upgrade.",[["Approve","Kosha −200, satisfaction +4, defence +1",{k:-200,s:4,df:1}],["Refuse","satisfaction −2",{s:-2}]]]];
const G=()=>{const s=S();if(!s.gov)s.gov={u:{},next:Date.now()+120000};return s.gov};
function units(){const s=S(),o=[];s.planets.forEach((p,pi)=>{if(!p.unlocked||!p.hab)return;DIST.forEach(d=>o.push({id:`cap:${pi}:${d[0]}`,n:d[1],grp:D.PLANETS[pi].n,w:d[2],kind:"cap"}));(p.cities||[]).forEach(c=>o.push({id:`city:${pi}:${c.n}`,n:c.n,grp:D.PLANETS[pi].n,w:.8+c.lvl*.3,kind:"city"}))});
 if(window.DS_realmAccess&&DS_realmAccess()>0)["Tamas Prime","Kālikā","Raktā","Nīlimā","Dhūmrā","Ulkā Belt"].forEach((n,k)=>{if(DS_realmCan(k))o.push({id:"tam:"+k,n,grp:"Tamasi Realm",w:.9,kind:"tam"})});return o}
const us=u=>{const g=G();let x=g.u[u.id];if(!x){const gv=GOVS[Object.keys(g.u).length%GOVS.length];x=g.u[u.id]={gov:gv[0],tp:gv[1],aut:1,sat:55,tax:10,pol:{},issue:null}}return x};
const rights=u=>u.kind!=="tam"?{all:1}:((S().end||{}).mode==="vassal"?{tax:1}:{all:1}),news=t=>window.DS_news&&DS_news(t);
function apply(u,x,e){const s=S(),f=s.fin;if(e.k){if(f)f.k+=e.k;else s.influence=Math.max(0,s.influence+e.k/2)}if(e.s)x.sat=clamp(x.sat+e.s,0,100);if(e.tax)x.tax=clamp(x.tax+e.tax,0,30);if(e.h)s.dharmaIndex=clamp(s.dharmaIndex+e.h,-100,100);if(e.df){s.def=s.def||{lv:0};s.def.lv=Math.min(8,s.def.lv+1)}}
function resolve(u,x,idx,auto){const iss=x.issue;if(!iss)return;const o=TPL[iss.t][1][idx];apply(u,x,o[2]);x.issue=null;const t=`${u.n}: ${auto?x.gov+" decided locally — ":"you ruled — "}${o[0].toLowerCase()} (${TPL[iss.t][0].replace(/\.$/,"")}).`;D.chron("🏛 "+t);news(t)}
let inc=0;window.DS_govIncome=()=>inc;window.DS_govOpen=f=>open(f);
setInterval(()=>{const s=S();if(!s||!s.onboarded)return;const g=G(),L=units();let sum=0,n=0,v=0;
 L.forEach(u=>{const x=us(u),pc=POL.filter(p=>x.pol[p[0]]).length,tgt=50+pc*7+(x.aut===2&&x.tp==="populist"?5:0)+(x.aut===2&&x.tp==="prudent"?3:0)+(x.tax<10?8:x.tax>18?-(x.tax-18)*2:0)+s.dharmaIndex/12;x.sat+=(clamp(tgt,5,95)-x.sat)*.01;
  v+=u.w*x.tax/10*(x.sat/60)*.25*(u.kind==="tam"&&(s.end||{}).mode==="vassal"?.5:1)-POL.reduce((a,p)=>a+(x.pol[p[0]]?p[2]:0),0)*.4;sum+=x.sat;n++});
 inc=v;if(n)s.dharmaIndex=clamp(s.dharmaIndex+(sum/n-50)*.00015,-100,100);
 if(n&&Date.now()>g.next){g.next=Date.now()+150000+Math.random()*90000;const cand=L.filter(u=>!us(u).issue);if(cand.length){const u=pick(cand),x=us(u),t=Math.floor(Math.random()*TPL.length);x.issue={t};if(x.aut===2){resolve(u,x,x.tp==="populist"?0:1,true)}else{D.toast("🏛 A local issue awaits in "+u.n);news(`${u.n}: ${TPL[t][0]}`)}}}},1000);
function open(filter){const s=S(),L=units().filter(u=>!filter||u.kind===filter);let avg=0;L.forEach(u=>avg+=us(u).sat);avg=L.length?avg/L.length:0;const pend=L.filter(u=>us(u).issue).length;
 const grp={};L.forEach((u,i)=>{(grp[u.grp]=grp[u.grp]||[]).push([u,i])});
 const card=(u,i)=>{const x=us(u),r=rights(u),all=!!r.all;return`<div class="card" style="margin:6px 0"><b>${u.n} <small>· ${x.gov} (${x.tp})</small></b><div class="lbl"><span>Satisfaction</span><span>${x.sat.toFixed(0)}%</span></div><div class="bar"><i style="width:${x.sat}%;background:${x.sat>60?"#74e7a5":x.sat>35?"#ffb347":"#ff6b6b"}"></i></div>
  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px"><button class="go" data-ga="${i}" style="width:auto;padding:4px 8px;margin:0;font-size:11px">${AUT[x.aut]}</button><button class="go" data-gt="${i}:-" style="width:auto;padding:4px 8px;margin:0;font-size:11px">Tax −</button><span style="font-size:11px;align-self:center">${x.tax}%</span><button class="go" data-gt="${i}:+" style="width:auto;padding:4px 8px;margin:0;font-size:11px">Tax +</button></div>
  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">${POL.map(p=>`<button class="go" ${all?`data-gp="${i}:${p[0]}"`:"disabled"} style="width:auto;padding:4px 8px;margin:0;font-size:11px;${x.pol[p[0]]?"":"background:#2a3a5a"}">${x.pol[p[0]]?"✔ ":""}${p[1]}</button>`).join("")}</div>${all?"":`<div style="font-size:11px;color:var(--muted);margin-top:4px">🔒 Vassal rule: only finance, justice and military are yours; development belongs to the Tamasi.</div>`}
  ${x.issue?`<div class="codex" style="margin-top:6px"><b>Local issue</b><br>${TPL[x.issue.t][0]}${TPL[x.issue.t][1].map((o,k)=>`<button class="go" data-gi="${i}:${k}" style="margin-top:4px;text-align:left">${o[0]} — ${o[1]}</button>`).join("")}<button class="go" data-gi="${i}:d" style="margin-top:4px;background:#2a3a5a">Let ${x.gov} decide</button></div>`:""}</div>`};
 D.show("🏛 Local Governments",`${L.length} units · average satisfaction ${avg.toFixed(0)}% · revenue ${(inc*60).toFixed(0)}/min · ${pend} issue${pend===1?"":"s"} pending`,`<p style="font-size:12px;color:var(--muted);line-height:1.5">Decentralised rule: set each unit to <b>Direct rule</b> (you decide issues), <b>Advisory</b> (issues are reported to you) or <b>Autonomous</b> (the governor decides). Autonomous governors act by temperament — populists spend, prudent ones save.</p>`+(L.length?Object.keys(grp).map(k=>`<details ${filter||pend?"open":""} style="margin:6px 0"><summary style="cursor:pointer;font-weight:700">${k}</summary>${grp[k].map(a=>card(a[0],a[1])).join("")}</details>`).join(""):"<p>No habitable worlds yet — local governments form once a world is settled.</p>"));
 const q=sel=>document.querySelectorAll("#mBody "+sel);
 q("[data-ga]").forEach(b=>b.onclick=()=>{const u=L[+b.dataset.ga],x=us(u);x.aut=(x.aut+1)%3;D.save();open(filter)});
 q("[data-gt]").forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.gt.split(":"),x=us(L[+i]);x.tax=clamp(x.tax+(d==="+"?2:-2),0,30);D.save();open(filter)});
 q("[data-gp]").forEach(b=>b.onclick=()=>{const[i,k]=b.dataset.gp.split(":"),x=us(L[+i]);x.pol[k]=!x.pol[k];D.save();open(filter)});
 q("[data-gi]").forEach(b=>b.onclick=()=>{const[i,k]=b.dataset.gi.split(":"),u=L[+i],x=us(u);resolve(u,x,k==="d"?(x.tp==="populist"?0:1):+k,k==="d");D.save();open(filter)})}

/* Continental administration: every continent receives a distinct city, a resident mayor,
   a published local budget and a decentralised planning mandate. */
const CITY_NAMES=["Aaranyapura","Suryanagar","Vidyapuri","Ratnagarh","Anantakot","Dhruvapura","Padmavati","Nabhaksetra","Vasantika","Tejaspur","Neelakshi","Kanchanpur","Prithvinagar","Chandrapuri","Vayunagar","Agnipeeth","Akashavati","Somapuri","Vanamala","Vajranagar","Hemakuta","Sharadgram","Amritakot","Udayagiri","Nandipura","Kusumavati","Tarangapur","Meghadri","Aranyaka","Jyotishpur","Sudarshan","Kamalapura","Indraprastha Nova","Maitrinagar","Saptakot","Ritupura","Siddhivan","Navodaya","Kiranpur","Dharanika","Pranavalli","Sagarika","Arohan","Madhupur","Shantivana","Vihangam","Agnivesh","Rohinipur","Ujjvalgarh","Nirmalya","Somanatha Nova","Vajraketu","Lokadhara","Suryaketu","Chitrakoot Nova","Mokshapuri"];
const MAYORS=["Mayor Ahalya Sen","Mayor Dev Malhotra","Mayor Ira Venkataraman","Mayor Kiran Rao","Mayor Meera Kulkarni","Mayor Nalin Deshmukh","Mayor Tara Iyer","Mayor Arjun Bhat","Mayor Kavya Menon","Mayor Rohan Prasad","Mayor Leela Nair","Mayor Samar Khanna"];
const PLANS=["Balanced development","Healthcare-first","Ecology-first","Transit-first","Research and education"];
function continentRecords(pi){
 const s=S(),p=s.planets[pi],wm=window.DS_worldmap;if(!wm||!wm.mapOf)return[];
 const cs=wm.mapOf(pi).cs;p.continentalAdmin=p.continentalAdmin||{};
 return cs.map(c=>{const key=String(c.i);let r=p.continentalAdmin[key];if(!r){const n=pi*7+c.i;r=p.continentalAdmin[key]={continent:c.name,city:CITY_NAMES[n%CITY_NAMES.length],mayor:MAYORS[n%MAYORS.length],autonomy:1,plan:PLANS[0],budget:{health:20,education:20,ecology:20,transport:20,infrastructure:20}}}return r})
}
function setPlan(r,k){r.plan=PLANS[k%PLANS.length];const sets=[
 {health:20,education:20,ecology:20,transport:20,infrastructure:20},
 {health:35,education:20,ecology:15,transport:15,infrastructure:15},
 {health:20,education:15,ecology:35,transport:15,infrastructure:15},
 {health:18,education:17,ecology:15,transport:35,infrastructure:15},
 {health:18,education:35,ecology:17,transport:15,infrastructure:15}
 ];r.budget=Object.assign({},sets[k%sets.length])}
function mayorMeeting(pi,i){
 const p=S().planets[pi],r=continentRecords(pi)[i];if(!r)return;
 const q=[["Herald","The Maharaj/Maharani receives "+r.mayor+" of "+r.city+", representing "+r.continent+"."],[r.mayor,"Our city is accountable to the throne, but local decisions should reflect the needs of our own continent."],["Mahamatya","The imperial charter guarantees common rights and standards while allowing local administrations to plan services."]];
 q.push({t:"What shall the city prioritise?",c:[
  ["Expand universal healthcare","Prioritise clinics, maternal care and emergency response.",()=>{setPlan(r,1);return[[r.mayor,"We will strengthen local clinics. Every resident will retain free access."]]}],
  ["Protect forests and water","Prioritise ecological corridors, watersheds and clean energy.",()=>{setPlan(r,2);return[[r.mayor,"The green belt and watershed will be protected in our master plan."]]}],
  ["Improve public transport","Prioritise accessible transit and safe streets.",()=>{setPlan(r,3);return[[r.mayor,"We shall connect every ward without sacrificing pedestrian safety."]]}],
  ["Invest in research and schools","Prioritise education, laboratories and civic innovation.",()=>{setPlan(r,4);return[[r.mayor,"Our universities and schools will become the city's long-term engine."]]}]
 ]});
 if(window.DS_story&&DS_story.scene){D.closeModal();const ok=DS_story.scene(q,()=>{D.chron("🤝 The ruler met "+r.mayor+" of "+r.city+" ("+r.continent+").");D.save()});if(!ok)D.toast("The royal audience is unavailable while another scene is active.")}else D.toast("The royal audience chamber is unavailable.")
}
function continentalOpen(pi){
 pi=pi==null?S().selectedPlanet:pi;const p=S().planets[pi];if(!p||!p.unlocked||!(p.hab||p.atmosphere>=40))return D.toast("A continental administration can be established once this planet is habitable.");
 const R=continentRecords(pi),html=`<div class="codex">Decentralised imperial administration: every continent has a distinct city and mayor. Local governments control delivery and planning within the empire-wide charter. All city names are unique across the planetary network.</div>`+R.map((r,i)=>`<div class="card" style="margin:7px 0"><b>🌐 ${r.continent}</b><div style="font-size:13px;margin-top:4px"><b>${r.city}</b> · ${r.mayor}</div><div class="sat"><span>Local autonomy</span><b>${["Direct imperial","Advisory council","Autonomous mayor"][r.autonomy]}</b></div><div class="sat"><span>Development plan</span><b>${r.plan}</b></div><div style="font-size:11px;color:var(--muted);margin:4px 0">Health ${r.budget.health}% · Education ${r.budget.education}% · Ecology ${r.budget.ecology}% · Transit ${r.budget.transport}% · Infrastructure ${r.budget.infrastructure}%</div><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="go" data-mayor="${i}" style="width:auto;padding:6px 10px;margin:3px 0">🤝 Meet Mayor</button><button class="go" data-aut="${i}" style="width:auto;padding:6px 10px;margin:3px 0;background:#2a3a5a">Change autonomy</button><button class="go" data-plan="${i}" style="width:auto;padding:6px 10px;margin:3px 0;background:#2a5a3a">Change city budget plan</button></div></div>`).join("");
 D.show("🌐 Continental Administration",D.PLANETS[pi].n+" · "+R.length+" continental governments",html+`<button class="go" id="allMayors">🏛 Convene the Continental Council</button><button class="go" id="localGov" style="background:#2a3a5a">Open detailed local-government controls</button>`);
 const body=$("#mBody");if(!body)return;
 body.querySelectorAll("[data-mayor]").forEach(b=>b.onclick=()=>mayorMeeting(pi,+b.dataset.mayor));
 body.querySelectorAll("[data-aut]").forEach(b=>b.onclick=()=>{const r=R[+b.dataset.aut];r.autonomy=(r.autonomy+1)%3;D.save();continentalOpen(pi)});
 body.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{const r=R[+b.dataset.plan],n=(PLANS.indexOf(r.plan)+1)%PLANS.length;setPlan(r,n);D.save();continentalOpen(pi)});
 const all=$("#allMayors");if(all)all.onclick=()=>{const q=[["Herald","The Continental Council assembles from every settled continent of "+D.PLANETS[pi].n+"."]];R.forEach(r=>q.push([r.mayor,"I speak for "+r.city+" in "+r.continent+". Our local plan is "+r.plan+"."]));q.push(["Mahamatya","The empire will set common standards. Cities will decide how best to deliver services locally."]);q.push({t:"How shall the empire proceed?",c:[["Approve decentralised development plans","Each mayor receives authority to implement the published local plan.",()=>{R.forEach(r=>r.autonomy=2);return[["Mahamatya","The Continental Council's plans are approved. Local accountability begins now."]]}],["Keep advisory oversight","Mayors prepare plans; the throne reviews major spending.",()=>{R.forEach(r=>r.autonomy=1);return[["Mahamatya","The mayors will report quarterly to the throne."]]}]]});D.closeModal();const ok=DS_story.scene(q,()=>{D.chron("🏛 Continental Council convened on "+D.PLANETS[pi].n+".");D.save()});if(!ok)D.toast("Finish the current scene before convening the Continental Council.")};
 const lg=$("#localGov");if(lg)lg.onclick=()=>{D.closeModal();open()};
}

window.DS_continentalOpen=continentalOpen;window.DS_localGovernmentsOpen=open;
const nav=document.querySelector(".navbtns");if(nav&&!document.getElementById("localGovNav")){const b=document.createElement("button");b.id="localGovNav";b.textContent="🏛 Local Governments";b.onclick=()=>open();nav.appendChild(b)}if(nav&&!document.getElementById("continentalAdminNav")){const cb=document.createElement("button");cb.id="continentalAdminNav";cb.textContent="🌐 Continental Administration";cb.onclick=()=>continentalOpen();nav.appendChild(cb)}
})();
