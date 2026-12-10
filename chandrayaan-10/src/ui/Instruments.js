/* Flight instruments: attitude, tapes, propellant, caution lamps */
let rescued=0,met=0,stamp=performance.now();
const pc=document.createElement('canvas');pc.width=360;pc.height=150;pc.style.cssText='position:fixed;z-index:2;right:8px;bottom:120px;width:min(360px,92vw);background:#05090fdd;border:1px solid #4fd8ff55';document.body.appendChild(pc);
const g=pc.getContext('2d');
function panel(){const now=performance.now();if(!['intro','pad','end'].includes(phase))met+=(now-stamp)/1000;stamp=now;
 for(const k of ['cm','eagle'])if(!VIEW[phase])({cm,eagle})[k].visible=false;
 let att=90,alt=0,spd=0,vs=0,thr=0,fuel=100,warn='';
 if(phase==='ascent'||phase==='orbit'){att=s.pitch;alt=s.h;spd=Math.hypot(s.vr,s.vt);vs=s.vr;thr=phase==='ascent'?s.thr:0;fuel=100*s.fuel/P.stages[s.i].prop;if(s.q>30000)warn='MAX-Q';if(s.g>4)warn='HIGH G'}
 if(phase==='land'){att=90-Math.abs(m.tilt);alt=m.h;spd=Math.hypot(m.vx,m.vy);vs=m.vy;thr=m.thr;fuel=m.fuel;if(m.vy<-12&&m.h<200)warn='SINK RATE';if(fuel<15)warn='FUEL LOW'}
 if(phase==='rise'){att=m.p;alt=m.h;spd=Math.hypot(m.vx,m.vy);vs=m.vy;thr=1;fuel=100-m.used/24}
 if(phase==='dock'){spd=m.v;alt=m.d;if(m.v>.5&&m.d<20)warn='SLOW DOWN'}
 g.clearRect(0,0,360,150);g.save();g.beginPath();g.arc(75,75,60,0,7);g.clip();g.translate(75,75+att*.65);
 g.fillStyle='#2a6fb0';g.fillRect(-90,-200,180,200);g.fillStyle='#7a5230';g.fillRect(-90,0,180,200);g.fillStyle='#fff';
 for(let d=-90;d<=90;d+=15){g.fillRect(-18,-d*.65,36,1);g.fillText(d,22,-d*.65+3)}g.restore();
 g.fillStyle='#ffb020';g.fillRect(45,74,60,3);g.font='12px monospace';
 [['ALT m',alt.toFixed(0)],['SPD m/s',spd.toFixed(1)],['V/S m/s',vs.toFixed(1)],['PITCH',att.toFixed(0)+'°'],['MET s',met.toFixed(0)]].forEach(([k,v],i)=>{g.fillStyle='#7590a3';g.fillText(k,148,22+i*22);g.fillStyle='#7fe3ff';g.fillText(v,210,22+i*22)});
 [['THR',thr*100,'#ff8a2a',292],['PROP',fuel,'#4be08a',328]].forEach(([k,v,c,x])=>{g.strokeStyle='#456';g.strokeRect(x,12,18,106);g.fillStyle=c;const h=Math.max(0,Math.min(100,v))*1.06;g.fillRect(x,118-h,18,h);g.fillText(k,x-4,132)});
 g.fillStyle=warn?'#ff4d4d':'#244';g.fillText(warn||'NO CAUTIONS',148,142)}
