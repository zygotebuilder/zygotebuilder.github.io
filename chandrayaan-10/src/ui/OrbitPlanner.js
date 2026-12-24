const mapBox=document.createElement('div');mapBox.style.cssText='position:fixed;inset:0;z-index:6;background:#02060cf5;display:none;overflow:auto;text-align:center;padding:8px';
mapBox.innerHTML='<canvas width="800" height="480" style="width:min(800px,100%,95vh)"></canvas><div id="mapInfo"></div>';document.body.appendChild(mapBox);
const mc=mapBox.querySelector('canvas').getContext('2d');let plan=[0,3100,0],res,plannedErr=300;
const sliders=[['Burn point (°)',0,360,.1],['Prograde Δv (m/s)',3000,3300,.1],['Radial Δv (m/s)',-100,100,1]].map(([label,lo,hi,st],i)=>{
 const row=document.createElement('label');row.style.display='block';const el=document.createElement('input'),out=document.createElement('span');
 Object.assign(el,{type:'range',min:lo,max:hi,step:st});el.style.width='min(420px,60vw)';
 const fine=d=>()=>{plan[i]=Math.max(lo,Math.min(hi,+(plan[i]+d).toFixed(1)));drawMap()};
 const b=(t,d)=>{const x=document.createElement('button');x.textContent=t;x.onclick=fine(d);return x};
 row.append(label+' ',out,document.createElement('br'),b('−',-st),el,b('+',st));el.oninput=()=>{plan[i]=+el.value;drawMap()};mapBox.appendChild(row);return{el,out}});
const mapBtn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;mapBox.appendChild(b)};
function line(pts,color,f){mc.strokeStyle=color;mc.beginPath();pts.forEach((p,i)=>mc[i?'lineTo':'moveTo'](...f(p)));mc.stroke()}
function dot(p,r,c){mc.fillStyle=c;mc.beginPath();mc.arc(p[0],p[1],r,0,7);mc.fill()}
function drawMap(){res=OM.fly(...plan);sliders.forEach((q,i)=>{q.el.value=plan[i];q.out.textContent=plan[i].toFixed(1)});
 mc.clearRect(0,0,800,480);const f=p=>[330+p[0]*.00052,240-p[1]*.00052],mp=OM.moon(res.t);
 line([...Array(121)].map((_,i)=>[OM.D*Math.cos(i/19.1),OM.D*Math.sin(i/19.1)]),'#345',f);
 line(res.path,'#4fd8ff',f);dot(f([0,0]),6,'#2a7fd0');dot(f(OM.moon(0)),4,'#555');dot(f(mp),5,'#ddd');
 mc.fillStyle='#9ab';mc.font='13px monospace';mc.fillText('Earth',315,262);mc.fillText('Moon now',...f(OM.moon(0)));mc.fillText('Moon at closest pass',...f(mp));
 mc.strokeStyle='#678';mc.strokeRect(570,10,220,220);mc.fillText('Near the Moon',580,28);mc.save();mc.beginPath();mc.rect(570,10,220,220);mc.clip();
 line(res.rel,'#ffb020',p=>[680+p[0]*.008,120-p[1]*.008]);dot([680,120],1737*.008,'#999');mc.restore();
 const ok=!res.hit&&res.alt>50&&res.alt<1000&&res.days<4.5;
 $('mapInfo').textContent=(res.hit?'IMPACT on the Moon':res.alt>60000?'Misses the Moon by '+res.alt.toFixed(0)+' km':'Closest pass '+res.alt.toFixed(0)+' km after '+res.days.toFixed(1)+' days')+(ok?' ✓ GOOD':' (aim 50 to 1000 km)')+` · burn ${Math.hypot(plan[1],plan[2]).toFixed(0)} of ${P.dv(s).toFixed(0)} m/s`;return ok}
mapBtn('Computer solution',()=>{$('mapInfo').textContent='Computing…';setTimeout(()=>{plan=OM.solve();drawMap()},30)});
mapBtn('Execute burn',()=>{if(!drawMap())return $('mapInfo').textContent='That path does not reach a safe lunar pass. Adjust it.';
 if(Math.hypot(plan[1],plan[2])>P.dv(s))return $('mapInfo').textContent='Not enough propellant for that burn.';
 plannedErr=Math.round(Math.abs(res.alt-110)*.8);mapBox.style.display='none';go('coast')});
mapBtn('Close map',()=>mapBox.style.display='none');
ENTER.orbit=()=>{plan=[0,3100,0];btn('Open orbit map',()=>{mapBox.style.display='block';drawMap()})};
UPDATE.orbit=()=>'Parking orbit, 200 km\n7.79 km/s\nOpen the orbit map and plan your injection burn';
const priorCoast=ENTER.coast;ENTER.coast=()=>{priorCoast();m.err=plannedErr};
