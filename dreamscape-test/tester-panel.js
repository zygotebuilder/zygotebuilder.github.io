/* tester-panel.js — the Tester's Console. Loaded only by tester.html (which keeps its own separate save).
   Jump straight to any scene or feature: walk a world, enter buildings, the Gurukul and its halls, the library, moon landings,
   story scenes, council, Imperial Charter... and give yourself resources, so nothing needs the full playthrough. */
(()=>{"use strict";
const wait=setInterval(()=>{if(window.DS&&window.DS3&&window.DS_GK&&document.getElementById("app")){clearInterval(wait);init()}},300);
function init(){
const D=DS,X=DS3,S=()=>D.S,$=id=>document.getElementById(id);
const tile=t=>{const b=[...document.querySelectorAll("#app button")].find(x=>x.textContent.includes(t));if(b)b.click();else D.toast("🧪 Button not found: "+t)};
const run=f=>{try{f()}catch(e){console.error(e);D.toast("🧪 "+(e&&e.message||e))}};
const sel={pi:0,moon:0,g:"king"};let hab0=window.DS_hab,habOn=false;

/* ---- setup helpers ---- */
function ensure(introOff){const s=S();if(!s.ruler)s.ruler={g:sel.g,name:sel.g==="queen"?"Ahilya":"Vikram"};s.onboarded=true;s.guided=1;s.qs=1;s.walked=1;s.story=s.story||{};if(introOff!==false&&!(s.story.ch>=0&&s.story.ch<9&&s.story._t))s.story.ch=Math.max(s.story.ch||0,9);D.closeModal();const c=document.getElementById("court");if(c)c.classList.remove("show");D.renderAll&&D.renderAll()}
function walk(pi){ensure();const s=S();if(pi!=null){s.planets[pi].unlocked=true;s.selectedPlanet=pi}s.view="world";X.stop();const w=X.buildWalk();w.walk=1;X.start(w,false);X.setMusic&&X.setMusic(null)}
function exitScene(){X.hideSay&&X.hideSay();X.stop();D.closeModal();S().view="system";window.DS_view&&DS_view("system");D.toast("🧪 Back to the star map")}
function campus(then,delay){walk(sel.pi);let n=0;const iv=setInterval(()=>{n++;const c=DS_GK.getCampus();if(c&&c.mode==="campus"&&X.busy()&&n>1){clearInterval(iv);if(then)setTimeout(()=>run(then),delay||1200);return}if(X.busy())X.stop();run(()=>DS_gurukul());if(n>10)clearInterval(iv)},1000)}
function teleportAndUse(x,z){const c=DS_GK.getCampus();if(!c)return D.toast("🧪 Open the campus first");c.st.x=x;c.st.z=z+4;c.st.a=Math.PI;const ip=DS_GK.getIP().filter(o=>Math.hypot(o.x-x,o.z-z)<9).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];if(ip)setTimeout(()=>run(ip.fn),300);else D.toast("🧪 No interaction point there")}
const planetOpts=()=>D.PLANETS.map((p,i)=>`<option value="${i}">${p.n}</option>`).join("");

/* ---- actions, grouped ---- */
const G=[
 ["⚙ Setup & resources",[
  ["Skip onboarding (set ruler)",()=>{ensure();D.toast("🧪 Ruler: "+S().ruler.name)}],
  ["Swap ruler gender (king ⇄ queen)",()=>{const r=S().ruler||(S().ruler={name:"Tester"});r.g=r.g==="queen"?"king":"queen";r.name=r.g==="queen"?"Ahilya":"Vikram";sel.g=r.g;D.renderAll&&D.renderAll();D.toast("🧪 Now a "+r.g)}],
  ["+5000 Data, ☸ Influence, Kosha",()=>{const s=S();s.data+=5000;s.influence+=5000;if(s.fin)s.fin.k+=5000;D.renderAll&&D.renderAll()}],
  ["Dharma → +60 / −60",()=>{const s=S();s.dharmaIndex=s.dharmaIndex>0?-60:60;D.toast("🧪 Dharma "+s.dharmaIndex)}],
  ["Unlock every planet",()=>{S().planets.forEach(p=>p.unlocked=true);D.renderAll&&D.renderAll()}],
  ["Max all buildings on selected world",()=>{const p=S().planets[sel.pi];p.unlocked=true;(D.BUILDINGS||[]).forEach(b=>{p.buildings=p.buildings||{};p.buildings[b.id]=Math.max(p.buildings[b.id]||0,4)});D.renderAll&&D.renderAll()}],
  ["Toggle: treat every world as terraformed",()=>{habOn=!habOn;window.DS_hab=habOn?(()=>true):hab0;D.toast("🧪 All worlds habitable: "+(habOn?"ON":"off (real rules)"))}],
  ["Story: skip intro chapter",()=>{const s=S();s.story=s.story||{};s.story.ch=9;D.toast("🧪 Story chapter 9")}]]],
 ["🌍 Worlds & walking",[
  ["Walk the selected world",()=>walk(sel.pi)],
  ["Top view on / off",()=>{window.DS_topview=!window.DS_topview;D.toast("🧪 Top view "+(window.DS_topview?"on":"off"))}],
  ["Orbit view",()=>{window.DS_orbit&&DS_orbit()}],
  ["Royal Garage",()=>{walk(sel.pi);setTimeout(()=>tile("Royal Garage"),1500)}],
  ["City Architect",()=>{walk(sel.pi);setTimeout(()=>tile("Architect"),1600)}]]],
 ["🏛 Rule, council & story",[
  ["Convene Council",()=>{ensure();tile("Convene Council")}],
  ["Local Governments",()=>{ensure();tile("Local Governments")}],
  ["Imperial Charter",()=>{ensure();tile("Imperial Charter")}],
  ["Set Tamasi: merged / vassal / partner / none",()=>{const s=S(),e=s.end||(s.end={}),order=["merge","vassal","partner",null],i=order.indexOf(e.mode===undefined?null:e.mode);e.mode=order[(i+1)%4];if(e.mode===null)delete e.mode;e.era=1;D.toast("🧪 Tamasi mode: "+(e.mode||"none"))}],
  ["Tamasi Realm panel",()=>{ensure();tile("Tamasi Realm")}],
  ["Space Agency",()=>{ensure();tile("Space Agency")}],
  ...(window.DS_story&&DS_story.S1?Object.keys(DS_story.S1).filter(k=>typeof DS_story.S1[k]==="function").map(k=>["Story scene: "+k,()=>{ensure(false);DS_story.S1[k]()}]):[])]],
 ["🏠 Enter buildings (3D interiors)",
  ["treasury","ministers","workers","defence","spaceport","shop","office","res","base"].map(k=>["Inside: "+k,()=>{ensure();X.stop();DS_interior(k,{})}])],
 ["🎓 Gurukul",[
  ["Walk to the Gurukul gate (world exterior)",()=>{habOn||(window.DS_hab=()=>true,habOn=true);walk(sel.pi);setTimeout(()=>{const m=(X.curScene().userData.marks||[]).find(m=>m.k==="gurukul");if(m){const st=X.curSt();st.x=m.x;st.z=m.z+m.r+6;st.a=Math.PI}else D.toast("🧪 No Gurukul mark yet — wait a second and retry")},2200)}],
  ["Enter the campus",()=>{habOn||(window.DS_hab=()=>true,habOn=true);campus()}],
  ...[0,1,2,3,4,5,6,7,8].map(i=>["Lecture hall "+(i+1)+(i===8?" (Geography)":" · "+DS_GK.FAC[i].n),()=>{habOn||(window.DS_hab=()=>true,habOn=true);campus(()=>DS_lecture(i,{x:0,z:40,a:Math.PI}),1600)}]),
  ["Library (pick up & read books)",()=>{habOn||(window.DS_hab=()=>true,habOn=true);campus(()=>DS_libraryScene(),1600)}],
  ["Museum",()=>{habOn||(window.DS_hab=()=>true,habOn=true);campus(()=>teleportAndUse(-50,-45),1600)}],
  ["Education Minister panel",()=>{habOn||(window.DS_hab=()=>true,habOn=true);campus(()=>teleportAndUse(8,25),1600)}],
  ["Max every faculty + open museum wing",()=>{const g=DS_GK.G();g.lv=g.lv.map((l,i)=>i===0?6:5);g.mw=1;g.endow=3;S().moonVisit=S().moonVisit||{"0:0":1};D.toast("🧪 Gurukul maxed")}],
  ["Finish all Minister projects now",()=>{const g=DS_GK.G();g.proj.forEach(p=>p.end=Date.now()-1);D.toast("🧪 Completing projects…")}],
  ["Minister petition right now",()=>{const g=DS_GK.G();g.nextPet=0;S().walked=1;D.toast("🧪 Petition coming in a second")}]]],
 ["🌙 Moons",[
  ["Moon landing cinematic + walk",()=>{ensure();X.stop();DS_moonLanding(sel.pi,sel.moon)}],
  ["Moon Landings panel",()=>{ensure();tile("Moon Landings")}],
  ["Moon Expeditions panel",()=>{ensure();tile("Moon Expeditions")}]]],
 ["🗺 World map & ships",[
  ["Make selected world 60% water (ferries on)",()=>{const p=S().planets[sel.pi];p.unlocked=true;p.water=60;D.renderAll&&D.renderAll();D.toast("🧪 Water 60%")}],
  ["World map of the selected world",()=>{ensure();DS_worldmap.open(sel.pi)}],
  ["Walk to the Harbour",()=>{const p=S().planets[sel.pi];if(p.water<20)p.water=60;habOn||(window.DS_hab=()=>true,habOn=true);walk(sel.pi);setTimeout(()=>{const m=(X.curScene().userData.marks||[]).find(m=>m.k==="harbour");if(m){const st=X.curSt();st.x=m.x+m.r+4;st.z=m.z+6;st.a=-Math.PI/2}else D.toast("🧪 Harbour not built yet — retry in a second")},2600)}],
  ["Sail now to the next continent",()=>{const pi=sel.pi,p=S().planets[pi];p.unlocked=true;if(p.water<20)p.water=60;ensure();const m=DS_worldmap.mapOf(pi),c=DS_worldmap.cur(pi),r=m.routes.find(q=>q.a===c||q.b===c);if(!r)return D.toast("🧪 No route from here");X.stop();DS_worldmap.voyage(pi,c,r.a===c?r.b:r.a)}],
  ["Return to the home continent",()=>{(S().cont||(S().cont={}))[sel.pi]=0;D.toast("🧪 Home continent restored")}]]],
 ["🎙 Voice pack",[
  ["Export voice recording script (CSV)",()=>DS_VOICE.download()],
  ["Voice mode: cycle recordings-first / human-only / synthetic / off",()=>{const o=["auto","human","ai","off"],n=o[(o.indexOf(DS_VOICE.mode)+1)%4];DS_VOICE.setMode(n);D.toast("🎙 Voice mode: "+n)}],
  ["Speak a test line",()=>DS_speak("Tester","This is a test line for the voice pack.")]]],
 ["🗣 Voice & misc",[
  ["Speak a Maharaja/Maharani line",()=>{const r=S().ruler||{g:"king",name:"Tester"};DS_speak(D.rulerTitle?D.rulerTitle():"Maharaja","Jai Hind! The Gurukul is open to every child of the empire.")}],
  ["Voice on / off",()=>tile("Voice")],
  ["Exit current scene → star map",exitScene],
  ["Copy my test save (JSON)",()=>{const t=JSON.stringify(S());navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>D.toast("🧪 Save copied")).catch(()=>D.toast("🧪 Copy blocked by the browser"))}],
  ["RESET the test save and reload",()=>{if(confirm("Erase the tester's save? (Your real game save is separate and untouched.)")){Object.keys(localStorage).filter(k=>k.startsWith("TEST_")).forEach(k=>localStorage.removeItem(k));location.reload()}}]]]];

/* ---- UI ---- */
const st=document.createElement("style");st.textContent=`#tpb{position:fixed;left:8px;bottom:150px;z-index:400;width:44px;height:44px;border-radius:50%;border:2px solid #7be08f;background:#0b2a1a;color:#fff;font-size:20px;cursor:pointer;box-shadow:0 4px 18px #000}
#tp{position:fixed;z-index:410;left:8px;bottom:200px;width:min(430px,calc(100vw - 16px));max-height:min(70vh,calc(100vh - 230px));overflow:auto;background:rgba(6,24,18,.96);border:1px solid #7be08f;border-radius:14px;padding:10px 12px 14px;font:13px/1.4 system-ui,sans-serif;color:#e8fff0;display:none}
#tp h4{margin:0 0 6px;font-size:14px;color:#7be08f;display:flex;justify-content:space-between;align-items:center}
#tp details{border-top:1px solid rgba(123,224,143,.25);padding:6px 0}#tp summary{cursor:pointer;font-weight:700;padding:4px 0}
#tp .row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}#tp button.a{flex:1 1 100%;text-align:left;background:#12392a;border:1px solid #2b6a4a;border-radius:9px;color:#fff;padding:8px 10px;font-size:12.5px;cursor:pointer}
#tp button.a:active,#tp button.a:hover{background:#1c5a3e}#tp select{background:#0b2a1a;color:#fff;border:1px solid #2b6a4a;border-radius:8px;padding:5px;font-size:12.5px;flex:1}
#tp small{color:#9cc9aa}`;document.head.appendChild(st);
const btn=document.createElement("button");btn.id="tpb";btn.textContent="🧪";btn.title="Tester's Console";document.body.appendChild(btn);
const p=document.createElement("div");p.id="tp";document.body.appendChild(p);
p.innerHTML=`<h4><span>🧪 Tester's Console</span><button class="a" id="tpx" style="flex:none;width:auto;padding:4px 10px">✕</button></h4><small>Separate save: your real game is untouched. Pick a world and a moon, then jump anywhere.</small>
<div class="row"><select id="tpP">${planetOpts()}</select><select id="tpM"><option value="0">Moon 1</option><option value="1">Moon 2</option><option value="2">Moon 3</option></select></div><div id="tpG"></div>`;
const gbox=p.querySelector("#tpG");
G.forEach((g,gi)=>{const d=document.createElement("details");if(gi===0||gi===3)d.open=true;d.innerHTML=`<summary>${g[0]}</summary>`;g[1].forEach(a=>{const b=document.createElement("button");b.className="a";b.textContent=a[0];b.onclick=()=>{run(a[1]);if(!/panel|Convene|Governments|Charter|Realm|Agency|Garage|Architect|Setup|Skip|Swap|Toggle|Max |Unlock|\+5000|Dharma|Copy|Voice|Speak|Finish|petition|Top view|Orbit|Tamasi:|Story: skip|panel$/i.test(a[0]))p.style.display="none"};d.appendChild(b)});gbox.appendChild(d)});
btn.onclick=()=>{p.style.display=p.style.display==="block"?"none":"block"};p.querySelector("#tpx").onclick=()=>p.style.display="none";
p.querySelector("#tpP").onchange=e=>sel.pi=+e.target.value;p.querySelector("#tpM").onchange=e=>sel.moon=+e.target.value;
console.log("🧪 Tester's Console ready");
}
})();
