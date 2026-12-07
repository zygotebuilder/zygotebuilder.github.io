/* Dreamscape UX: City Architect — plan the capital and every founded city. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,$=id=>document.getElementById(id),S=()=>D.S;
const FAC=[["treasury","Treasury","💰"],["ministers","Civic Hall","🏛"],["workers","Residential Quarter","🏘"],["defence","Defence Post","🛡"],["spaceport","Transport Hub","🚀"],["agency","Research Hub","🛰"]];
const DEFAULT_CAP={treasury:[-48,-66],ministers:[48,-66],workers:[-48,-130],defence:[48,-130],spaceport:[128,0],agency:[128,36]};
const DEFAULT_CITY={treasury:[-28,-25],ministers:[28,-25],workers:[-28,25],defence:[28,25],spaceport:[0,48],agency:[0,-48]};
const N=420,RANGE=210;
let pi=0,city=-1,tool="facility",chosen="treasury",start=null,draft=null;
function origin(){if(city<0)return{x:0,z:0};const q=S().planets[pi].cities[city];return{x:q.x,z:q.z}}
function target(){const p=S().planets[pi];if(city<0)return p;return p.cities[city]}
function plan(){const t=target();t.cityPlan=t.cityPlan||{facilities:{},roads:[]};t.cityPlan.facilities=t.cityPlan.facilities||{};t.cityPlan.roads=t.cityPlan.roads||[];return t.cityPlan}
function defaultPos(k){const a=city<0?DEFAULT_CAP:DEFAULT_CITY;const q=a[k];const o=origin();return{x:o.x+q[0],z:o.z+q[1]}}
function worldPoint(e,cv){const r=cv.getBoundingClientRect(),o=origin();return{x:Math.round(o.x+((e.clientX-r.left)/r.width-.5)*RANGE*2),z:Math.round(o.z+((e.clientY-r.top)/r.height-.5)*RANGE*2)}}
function safe(x,z,rad=12){const p=S().planets[pi],wl=-2+p.water*.017,o=origin();if(city>=0&&Math.hypot(x-o.x,z-o.z)<19)return false;for(let j=0;j<12;j++){const a=j*Math.PI/6;if(X.Hh(x+Math.cos(a)*rad,z+Math.sin(a)*rad)<wl+1.25)return false}return X.Hh(x,z)>wl+1.25}
function local(x,z){const o=origin();return[x-o.x+210,z-o.z+210]}
function draw(){
 const cv=$("architectMap");if(!cv)return;const c=cv.getContext("2d"),p=S().planets[pi],wl=-2+p.water*.017,o=origin();
 c.clearRect(0,0,N,N);c.fillStyle="#17263a";c.fillRect(0,0,N,N);
 for(let z=-RANGE;z<RANGE;z+=4)for(let x=-RANGE;x<RANGE;x+=4){const wx=o.x+x+2,wz=o.z+z+2,h=X.Hh(wx,wz);c.fillStyle=h<wl+1.25?"#246a9b":h<wl+5?"#b4a27d":h>3?"#647d55":"#8b8067";c.fillRect(x+RANGE,z+RANGE,4.3,4.3)}
 c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=1;c.setLineDash([4,4]);c.beginPath();c.arc(210,210,50,0,Math.PI*2);c.stroke();c.setLineDash([]);
 c.strokeStyle="#d2c5a7";c.lineWidth=5;plan().roads.forEach(r=>{const a=local(r.x0,r.z0),b=local(r.x1,r.z1);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()});
 c.fillStyle="#ff9933";c.beginPath();c.arc(210,210,6,0,7);c.fill();c.fillStyle="#fff";c.font="bold 10px sans-serif";c.textAlign="center";c.fillText(city<0?"CAPITAL":target().n.toUpperCase(),210,198);
 FAC.forEach(([k,n,ic])=>{const q=plan().facilities[k]||defaultPos(k),a=local(q.x,q.z);c.fillStyle=k===chosen?"#66ffee":"#ffd56b";c.beginPath();c.arc(a[0],a[1],6,0,7);c.fill();c.fillStyle="#08142b";c.font="bold 9px sans-serif";c.fillText(ic,a[0],a[1]+3);c.fillStyle="#fff";c.font="10px sans-serif";c.fillText(n,a[0],a[1]-9)});
 if(start){const a=local(start.x,start.z);c.strokeStyle="#66ffee";c.lineWidth=2;c.beginPath();c.arc(a[0],a[1],8,0,7);c.stroke()}
 if(draft){const a=local(draft.x,draft.z);c.fillStyle=safe(draft.x,draft.z)?"#74e7a5":"#ff6b6b";c.beginPath();c.arc(a[0],a[1],7,0,7);c.fill()}
}
function open(){
 pi=S().selectedPlanet;city=-1;tool="facility";chosen="treasury";start=null;draft=null;
 const p=S().planets[pi],cities=p.cities||[];
 D.show("🏙 City Architect","Plan the capital or any founded city. Each city keeps its own layout.",`
 <p class="arch-note">Choose a city and a facility, then tap a dry location on the map. Switch to Road mode and tap two points to draw a road. Water bodies and their protected edges are reserved. Save & apply when finished.</p>
 <div class="arch-row"><select id="archCity"><option value="-1">Rajdhani · Capital</option>${cities.map((q,i)=>`<option value="${i}">${q.n}</option>`).join("")}</select></div>
 <div class="arch-row"><select id="archFacility">${FAC.map(([k,n])=>`<option value="${k}">${n}</option>`).join("")}</select><button id="archRoad">＋ Road mode</button></div>
 <canvas id="architectMap" width="420" height="420" aria-label="City planning map"></canvas>
 <div id="archStatus" class="arch-note">Select a facility and tap a valid dry-land location.</div>
 <div class="arch-row"><button id="archUndo">Undo last road</button><button id="archReset">Reset facility positions</button></div>
 <button class="go" id="archSave">Save plan & apply</button>`);
 $("archCity").onchange=e=>{city=Number(e.target.value);start=null;draft=null;$("archStatus").textContent="Planning "+(city<0?"Rajdhani":target().n)+". Choose a facility or road mode.";draw()};
 $("archFacility").onchange=e=>{chosen=e.target.value;tool="facility";start=null;$("archRoad").textContent="＋ Road mode";$("archStatus").textContent="Tap a dry-land location to move "+FAC.find(f=>f[0]===chosen)[1]+".";draw()};
 $("archRoad").onclick=()=>{tool=tool==="road"?"facility":"road";start=null;$("archRoad").textContent=tool==="road"?"✓ Road mode on":"＋ Road mode";$("archStatus").textContent=tool==="road"?"Tap two dry-land points to draw a road.":"Facility mode: choose a location.";draw()};
 $("architectMap").onclick=e=>{
  const q=worldPoint(e,$("architectMap"));draft=q;
  if(tool==="facility"){
   if(!safe(q.x,q.z)){$("archStatus").textContent="That site is too close to water or outside the safe building zone. Choose another dry area.";draw();return}
   plan().facilities[chosen]=q;$("archStatus").textContent=FAC.find(f=>f[0]===chosen)[1]+" moved to ("+q.x+", "+q.z+").";D.save();draw();
  }else{
   if(!safe(q.x,q.z,5)){$("archStatus").textContent="Roads must stay on dry land. Choose another point.";draw();return}
   if(!start){start=q;$("archStatus").textContent="Start point set. Tap the road's end point.";draw();return}
   const len=Math.hypot(q.x-start.x,q.z-start.z),steps=Math.max(2,Math.ceil(len/5));let ok=true;
   for(let i=0;i<=steps;i++){const t=i/steps;if(!safe(start.x+(q.x-start.x)*t,start.z+(q.z-start.z)*t,4)){ok=false;break}}
   if(!ok){$("archStatus").textContent="That road would cross a water body or its protected edge. Try a dry route.";start=null;draw();return}
   plan().roads.push({x0:start.x,z0:start.z,x1:q.x,z1:q.z});start=null;$("archStatus").textContent="Road added. Add another route or save the plan.";D.save();draw();
  }
 };
 $("archUndo").onclick=()=>{plan().roads.pop();D.save();$("archStatus").textContent="Last custom road removed.";draw()};
 $("archReset").onclick=()=>{plan().facilities={};D.save();$("archStatus").textContent="Facility positions restored to their defaults.";draw()};
 $("archSave").onclick=()=>{D.save();D.closeModal();if(S().view==="world"&&window.DS_view)DS_view("world");D.toast("🏙 City plan saved. The selected city will use it on the next visit.");};
 draw();
}
const b=document.createElement("button");b.textContent="🏙 City Architect";b.title="Plan facilities and roads in every city";b.onclick=open;document.querySelector(".navbtns").appendChild(b);
const tile=document.createElement("button");tile.className="tile";tile.textContent="🏙 City Architect";tile.onclick=()=>{const cmd=$("cmd");if(cmd){cmd.classList.remove("show");cmd.setAttribute("aria-hidden","true")}open()};const empire=document.querySelector('#cmd [data-sec="empire"] .tiles');if(empire)empire.appendChild(tile);
window.DS_architect=open;
})();