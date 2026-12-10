/* Cockpit switch panel: each key phase needs its checklist, in order */
const LISTS={
pad:[['BATTERY BUS','Switch to onboard power before the ground cable drops.'],['NAV PLATFORM ALIGN','Gyros must know which way is up before they can guide.'],['TANK PRESSURISE','Pressure keeps propellant feeding the engine pumps.'],['GUIDANCE COMPUTER','It steers by swivelling the engines.'],['LAUNCH ARM','Last safety before ignition.']],
orbit:[['STAR TRACKER FIX','Stars correct small gyro drift.'],['UPPER STAGE CHILLDOWN','Cold pumps stop liquid hydrogen boiling in the lines.']],
loi:[['ATTITUDE RETROGRADE','Point the engine forward so thrust slows you.'],['ENGINE ARM','Prevents an accidental burn.']],
undock:[['HATCH CLOSED','Both craft must hold air on their own.'],['LANDER POWER','The lander now lives on its own batteries.'],['DOCKING LATCHES','Releasing them sets the lander free.']],
land:[['LANDING RADAR','Measures true height and sideways speed.'],['LEGS DEPLOY','They absorb the touchdown.'],['DESCENT ENGINE ARM','Throttle is live after this.']],
rise:[['CABIN SEALED','No air outside.'],['ASCENT ENGINE ARM','One engine, one chance.']],
dock:[['RENDEZVOUS RADAR','Gives range and closing speed.'],['DOCKING PROBE','It catches and aligns the two craft.']],
entry:[['SERVICE MODULE JETTISON','This exposes the heat shield.'],['HEAT SHIELD FORWARD','The blunt end pushes hot gas away.'],['PARACHUTES AUTO','They open once the capsule has slowed.']]};
let ready=true,step=0,cadetMode=true;
const sw=document.createElement('div');sw.style.cssText='position:fixed;z-index:3;left:8px;top:185px;width:230px;max-height:42vh;overflow:auto;background:#10151bee;border:2px solid #465260;border-radius:6px;padding:8px;display:none';document.body.appendChild(sw);
const lock=v=>$('bar').querySelectorAll('button').forEach(b=>{b.disabled=!v;b.style.opacity=v?1:.35});
function draw(list,note){sw.innerHTML='<b>'+phase.toUpperCase()+' CHECKLIST</b><br>';
 [...list].sort((a,b)=>a[0].localeCompare(b[0])).forEach(it=>{const i=list.indexOf(it),b=document.createElement('button');
  b.style.cssText='display:block;width:100%;text-align:left;margin:4px 0';b.textContent=(i<step?'🟢 ON   ':'⚪ OFF  ')+it[0];
  if(cadetMode&&i===step)b.style.borderColor='#ffb020';
  b.onclick=()=>{if(i<step)return;if(i>step)return draw(list,'⚠ Not yet. '+(cadetMode?'Next: '+list[step][0]:'Check the order.'));
   step++;if(step<list.length)return draw(list,it[1]);ready=true;lock(true);sw.style.display='none';Radio.say(['MCC','Checklist complete. You are go.'])};
  sw.appendChild(b)});
 const p=document.createElement('div');p.textContent=note||'Switches are listed A to Z. Flip them in flight order.';sw.appendChild(p)}
const baseGo=go;
go=p=>{Radio.q.length=0;baseGo(p);const l=LISTS[p];ready=!l;step=0;sw.style.display=l?'block':'none';if(l){lock(false);draw(l)}};
for(const p in LISTS){const f=UPDATE[p];if(f)UPDATE[p]=dt=>f(ready?dt:0)}
$('cmd').addEventListener('click',()=>cadetMode=false);
