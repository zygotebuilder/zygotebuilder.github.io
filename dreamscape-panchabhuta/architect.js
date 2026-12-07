/* City Architect — place civic facilities on dry, forecast-safe land. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,S=()=>D.S,$=id=>document.getElementById(id);
const BASE_FAC=[
 ["treasury","💰 Royal Treasury"],["ministers","🏛 Ministers' Residence"],
 ["workers","🏘 Workers' Quarters"],["defence","🛡 Defence Quarters"],
 ["gurukul","📚 University Campus"],["spaceport","🚀 Space Port"],["agency","🛰 Space Agency HQ"]
];
const defaults={treasury:{x:-48,z:-66},ministers:{x:48,z:-66},workers:{x:-48,z:-130},defence:{x:48,z:-130},gurukul:{x:-124,z:104},spaceport:{x:128,z:0},agency:{x:128,z:36}};
let selected="treasury",lastPoint=null;
function open(){
 const s=S(),pi=s.selectedPlanet,p=s.planets[pi];
 if(!p||!p.unlocked)return D.toast("Select an unlocked world first.");
 if(!p.hab)return D.toast("The City Architect opens after this world becomes habitable.");
 if(!p.cityPlan)p.cityPlan={};
 if(!p.facilitySites)p.facilitySites={};
 const FAC=BASE_FAC.slice(),defaults={treasury:{x:-48,z:-66},ministers:{x:48,z:-66},workers:{x:-48,z:-130},defence:{x:48,z:-130},gurukul:{x:-124,z:104},spaceport:{x:128,z:0},agency:{x:128,z:36}};
 const left=["solar","bioreactor","terraform","purifier"],right=["habitat","aiCore","mandap","shield"],counts=[0,0];
 const names={solar:"☀ Solar Array",bioreactor:"🧬 Bioreactor",terraform:"🌱 Terraform Station",habitat:"🏠 Habitat Dome",aiCore:"✦ AI Core",purifier:"🌬 Purifier",mandap:"🪔 Yajna Mandap",shield:"🛡 Shield Generator"};
 ["solar","bioreactor","terraform","habitat","aiCore","purifier","mandap","shield"].forEach(k=>{
  for(let j=0;j<Math.min(3,p.buildings[k]||0);j++){
   const side=left.includes(k)?-1:1,idx=counts[side<0?0:1]++,id=k+"_"+j;
   if(idx<9){defaults[id]={x:side*11,z:-26+idx*7.5};FAC.push([id,names[k]+" "+(j+1)])}
  }
 });
 let draft=JSON.parse(JSON.stringify(p.cityPlan)),facilityDraft=JSON.parse(JSON.stringify(p.facilitySites));
 const wl=-2+p.water*.017,forecast=-2+Math.min(100,p.water+(p.hydroSurvey?25:12))*.017;
 const WV=X.WV,oldWV={r:WV.r,s:WV.s,p:WV.p,c:WV.c};
 const setWV=()=>{WV.r=p.water>=20?1:0;WV.s=p.water>=50?1:0;WV.p=pi*1.7;WV.c=p.water>=35?1:0};
 const restoreWV=()=>{WV.r=oldWV.r;WV.s=oldWV.s;WV.p=oldWV.p;WV.c=oldWV.c};
 const safe=(x,z)=>{setWV();const ok=X.Hh(x,z)>forecast+1.2&&Math.hypot(x,z+66)>22&&FAC.every(([k])=>k===selected||Math.hypot(x-((facilityDraft[k]||draft[k]||defaults[k]).x),z-((facilityDraft[k]||draft[k]||defaults[k]).z))>20);restoreWV();return ok};
 const draw=()=>{
  const cv=$("cityPlanMap");if(!cv)return;
  setWV();
  const c=cv.getContext("2d"),N=cv.width,im=c.createImageData(N,N),step=360/N;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const wx=(x/N-.5)*360,wz=(y/N-.5)*360,h=X.Hh(wx,wz),k=(y*N+x)*4;
   const wet=h<forecast+1.2;
   if(wet){im.data[k]=35;im.data[k+1]=100;im.data[k+2]=166}
   else if(h<forecast+5){im.data[k]=190;im.data[k+1]=174;im.data[k+2]=128}
   else{im.data[k]=55;im.data[k+1]=112;im.data[k+2]=76}
   im.data[k+3]=255;
  }
  c.putImageData(im,0,0);
  const px=x=>((x/360)+.5)*N,py=z=>((z/360)+.5)*N;
  c.strokeStyle="rgba(255,255,255,.22)";c.lineWidth=1;
  for(let v=-150;v<=150;v+=30){c.beginPath();c.moveTo(px(v),0);c.lineTo(px(v),N);c.stroke();c.beginPath();c.moveTo(0,py(v));c.lineTo(N,py(v));c.stroke()}
  c.fillStyle="rgba(8,20,46,.72)";c.fillRect(6,6,144,22);
  c.fillStyle="#fff";c.font="11px sans-serif";c.fillText(p.hydroSurvey?"Surveyed future shoreline":"Estimated future shoreline",12,21);
  FAC.forEach(([k,label])=>{const q=(defaults[k]&&defaults[k].x!==undefined?facilityDraft[k]||draft[k]:null)||draft[k]||defaults[k];if(!q)return;c.beginPath();c.arc(px(q.x),py(q.z),5,0,Math.PI*2);c.fillStyle=k===selected?"#ffd56b":"#f2efe6";c.fill();c.strokeStyle="#14243a";c.stroke();c.fillStyle="#fff";c.font="10px sans-serif";c.fillText(label.split(" ").slice(0,2).join(" "),px(q.x)+7,py(q.z)-6)});
  if(lastPoint){c.beginPath();c.arc(px(lastPoint.x),py(lastPoint.z),8,0,Math.PI*2);c.strokeStyle=lastPoint.ok?"#74e7a5":"#ff7777";c.lineWidth=2;c.stroke()}
  restoreWV();
 };
 D.show("🏙 City Architect",`${D.PLANETS[pi].n} · plan before placing`,`
  <p style="font-size:12px;line-height:1.5;color:var(--muted)">Choose a facility, then click a dry site on the map. Blue is water or protected shoreline; green is forecast-safe land. Facilities remain at their planned coordinates when the world is rebuilt.</p>
  <label style="display:block;margin:8px 0 4px;font-size:12px">Facility to position</label>
  <select id="cityPlanFacility" style="width:100%;padding:10px;border-radius:10px;background:#10264b;color:white;border:1px solid var(--line)">
   ${FAC.map(([k,n])=>`<option value="${k}" ${k===selected?"selected":""}>${n}</option>`).join("")}
  </select>
  <canvas id="cityPlanMap" width="360" height="360" style="display:block;width:100%;max-width:460px;margin:10px auto;border-radius:12px;cursor:crosshair;image-rendering:pixelated"></canvas>
  <div id="cityPlanStatus" class="elem">Select a facility and choose a green site.</div>
  <div style="display:flex;gap:8px;margin-top:8px"><button class="go" id="cityPlanSave" style="margin:0">Save city plan</button><button class="go" id="cityPlanReset" style="margin:0;background:#344967">Reset positions</button></div>
  <p style="font-size:11px;color:var(--muted);line-height:1.5;margin-bottom:0">Water forecast: ${p.hydroSurvey?"surveyed, with a 25-point ocean-growth horizon":"preliminary estimate, with a 12-point ocean-growth horizon"}. Complete Hydrographic Survey in Planetary Science for a more reliable forecast.</p>`);
 selected=$("cityPlanFacility").value;
 $("cityPlanFacility").onchange=()=>{selected=$("cityPlanFacility").value;lastPoint=null;draw()};
 const cv=$("cityPlanMap");
 cv.onclick=e=>{
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*360-180,z=(e.clientY-r.top)/r.height*360-180;
  const ok=safe(x,z)&&Math.hypot(x,z)<205;
  lastPoint={x:Math.round(x),z:Math.round(z),ok};
  $("cityPlanStatus").textContent=ok?`Suitable site: X ${lastPoint.x}, Z ${lastPoint.z}. Save to apply.`:"Unsafe site: too close to projected water, or outside the city planning area.";
  $("cityPlanStatus").style.borderColor=ok?"#74e7a5":"#ff7777";
  if(ok){if(selected.includes("_"))facilityDraft[selected]={x:lastPoint.x,z:lastPoint.z};else draft[selected]={x:lastPoint.x,z:lastPoint.z};}
  draw();
 };
 $("cityPlanSave").onclick=()=>{p.cityPlan=draft;p.facilitySites=facilityDraft;D.save();D.toast("City plan saved. Re-enter the world to see updated placements.");D.closeModal()};
 $("cityPlanReset").onclick=()=>{draft={};facilityDraft={};lastPoint=null;draw();$("cityPlanStatus").textContent="Default facility positions restored. Save to apply."};
 draw();
}
window.DS_architect=open;
const b=document.createElement("button");b.textContent="🏙 City Architect";b.onclick=open;document.querySelector(".navbtns").appendChild(b);
})();