const $=id=>document.getElementById(id),keys={},C=W.cam;
let phase='intro',s=P.create(),auto=true,warp=1,m={},view=1;
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='KeyT')auto=!auto;if(e.code==='KeyC')view=view%3+1});
addEventListener('keyup',e=>keys[e.code]=0);
function btn(label,fn,hold){const b=document.createElement('button');b.textContent=label;
 if(hold){b.onpointerdown=()=>keys[hold]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[hold]=0}else b.onclick=fn;$('bar').appendChild(b)}
function flightButtons(){btn('Pitch up / left',0,'KeyA');btn('Pitch down / right',0,'KeyD');btn('Throttle +',0,'KeyW');btn('Throttle −',0,'KeyS');btn('Autopilot',()=>auto=!auto)}
function go(p){phase=p;m={t:0};$('bar').innerHTML='';if(TALK[p])Radio.say(...TALK[p]);
 if(p==='pad')btn('Ignite and launch',()=>go('ascent'));
 if(p==='ascent'){Radio.say(...TALK.lift);flightButtons();btn('Time ×1 / ×5',()=>warp=warp>1?1:5)}
 if(p==='orbit'){warp=1;btn('Trans-lunar injection',()=>{if(Math.abs(m.ang-110)<12){if(P.dv(s)>3120)go('coast');else end('Not enough Δv left for the Moon. Fly a smoother ascent.')}else Radio.say(['MCC','Outside the window. Burn near 110 degrees.'])})}
 if(p==='coast'){m.err=900;btn('Correction burn (RCS)',()=>m.err=Math.max(0,m.err-300))}
 if(p==='loi'){m.dv=0;btn('Hold to burn retrograde',0,'Space');btn('Cut off and commit',()=>m.dv>850&&m.dv<950?go('land'):end(m.dv<850?'Too fast: you flew past the Moon.':'Too much braking: orbit hit the surface.'))}
 if(p==='land'){Object.assign(m,{x:-600,h:600,vx:30,vy:-20,tilt:0,thr:.3,fuel:100});flightButtons()}
 if(p==='surface'){Object.assign(m,{x:8,z:8,a:0,v:0,done:[]});btn('Drive',0,'KeyW');btn('Reverse',0,'KeyS');btn('Left',0,'KeyA');btn('Right',0,'KeyD');btn('Lift off for home',()=>go('entry'))}
 if(p==='entry'){[3,6.5,10].forEach(a=>btn('Enter at '+a+'°',()=>{if(a<5)end('Skipped off the atmosphere.');else if(a>8)end('Too steep: heat and g-load exceeded limits.');else{Radio.say(...TALK.home);end(m.rescue?'Rescue ending: the Moon was lost, but all three came home.':'Mission success: landed and splashed down safely.')}}))}
}
function end(t){phase='end';$('bar').innerHTML='';$('tm').textContent=t;btn('Fly again',()=>location.reload())}
function start(cadet){auto=cadet;$('intro').remove();go('pad')}
$('cadet').onclick=()=>start(true);$('cmd').onclick=()=>start(false);
const axis=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0);
function update(dt){m.t+=dt;let t='';
 W.earth.visible=W.rocket.visible=['intro','pad','ascent','orbit','coast','entry','end'].includes(phase);
 W.site.visible=phase==='land'||phase==='surface';W.moon.visible=phase==='coast'||phase==='loi';W.ground.visible=W.earth.visible&&s.h<40000&&phase!=='coast';W.flame.visible=phase==='ascent'&&s.fuel>0&&s.thr>0;
 if(phase==='ascent'){
  for(let k=0;k<warp*10;k++){
   if(auto)s.pitch=P.guide(s);else s.pitch+=axis('KeyA','KeyD')*8*dt/10;
   s.thr=Math.max(0,Math.min(1,s.thr+axis('KeyW','KeyS')*dt/20));if(auto)s.thr=s.i===0&&s.g>3.5?.8:1;
   P.step(s,dt/10);
   if(s.fuel<=0&&s.i<2){s.i++;s.fuel=P.stages[s.i].prop;Radio.say(...TALK['s'+s.i])}
   const o=P.orbit(s);
   if(o.pe>160000){go('orbit');break}
   if((s.t>10&&s.h<=0)||(s.i===2&&s.fuel<=0)){end('Ascent failed to reach orbit. Pitch over gradually and build sideways speed.');break}
  }
  if(phase==='ascent'){const o=P.orbit(s);t=`${P.stages[s.i].name}\nAlt ${(s.h/1000).toFixed(1)} km\nVel ${Math.hypot(s.vr,s.vt).toFixed(0)} m/s\nPitch ${s.pitch.toFixed(0)}°\nQ ${(s.q/1000).toFixed(1)} kPa  ${s.g.toFixed(1)} g\nAp ${(o.ap/1000).toFixed(0)}  Pe ${(o.pe/1000).toFixed(0)} km\nΔv stage ${P.dv(s).toFixed(0)} m/s\n${auto?'AUTOPILOT':'MANUAL'}`}
 }
 if(phase==='orbit'){m.ang=(m.t*12)%360;t=`Parking orbit\nPhase angle ${m.ang.toFixed(0)}° (burn at 110°)\nΔv ${P.dv(s).toFixed(0)} m/s (need 3120)`}
 if(phase==='coast'){const f=m.t/40;t=`Day ${(f*3).toFixed(1)} of 3\nMiss distance ${m.err} km (aim below 100)`;if(f>=1)m.err<100?go('loi'):end('Missed the lunar orbit corridor. Correct your course early.')}
 if(phase==='loi'){if(keys.Space)m.dv+=120*dt;t=`Lunar orbit insertion\nBraked ${m.dv.toFixed(0)} m/s\nTarget 850 to 950`}
 if(phase==='land'){
  if(auto){const vx=Math.max(-30,Math.min(30,-m.x*.08)),vy=-Math.max(1.5,Math.min(20,m.h/10))*(Math.abs(m.x)>40&&m.h<80?0:1);
   m.tilt=Math.max(-25,Math.min(25,(vx-m.vx)*5));m.thr=Math.max(0,Math.min(1,(1.62+vy-m.vy)/4/Math.cos(m.tilt*Math.PI/180)))}
  else{m.tilt+=axis('KeyD','KeyA')*25*dt;m.thr=Math.max(0,Math.min(1,m.thr+axis('KeyW','KeyS')*dt*.6))}
  const th=m.fuel>0?m.thr*4:0,a=m.tilt*Math.PI/180;
  m.vx+=th*Math.sin(a)*dt;m.vy+=(th*Math.cos(a)-1.62)*dt;m.x+=m.vx*dt;m.h+=m.vy*dt;m.fuel=Math.max(0,m.fuel-th*.3*dt);
  W.lander.position.set(m.x,Math.max(0,m.h),0);W.lander.rotation.z=-a;
  t=`Altitude ${m.h.toFixed(0)} m\nDown ${(-m.vy).toFixed(1)}  Side ${m.vx.toFixed(1)} m/s\nTo pad ${(-m.x).toFixed(0)} m\nTilt ${m.tilt.toFixed(0)}°  Thrust ${(m.thr*100).toFixed(0)}%\nFuel ${m.fuel.toFixed(0)}%\n${auto?'AUTOPILOT':'MANUAL'}`;
  if(m.h<=0){if(m.vy>-3&&Math.abs(m.vx)<2&&Math.abs(m.tilt)<10){W.lander.position.set(0,0,0);W.lander.rotation.z=0;go('surface')}else{Radio.say(...TALK.abort);go('entry');m.rescue=true}}
 }
 if(phase==='surface'){m.v=(m.v+axis('KeyW','KeyS')*3*dt)*(1-.5*dt);m.a+=axis('KeyA','KeyD')*dt*m.v*.3;m.x+=Math.sin(m.a)*m.v*dt;m.z+=Math.cos(m.a)*m.v*dt;
  W.rover.position.set(m.x,0,m.z);W.rover.rotation.y=m.a;
  const info=[['Seismometer','Moonquakes reveal the inner layers.'],['Soil probe','Heat barely travels through lunar soil.'],['Laser reflector','A light echo takes about 2.6 seconds.'],['Ice drill','Shadowed polar craters can hold water ice.']];
  W.marks.forEach((k,i)=>{if(!m.done.includes(i)&&Math.hypot(k.position.x-m.x,k.position.z-m.z)<4){m.done.push(i);k.visible=false;Radio.say(['C',info[i][0]+' deployed. '+info[i][1]])}});
  t=`Rover ${Math.abs(m.v).toFixed(1)} m/s\nExperiments ${m.done.length}/4\nDrive to the green posts`}
 if(phase!=='end')$('tm').textContent=t;
 camera()}
function camera(){const h=s.h/1000;
 W.earth.position.set(0,-6371-h,0);W.ground.position.y=-h-.02;W.stages.forEach((g,i)=>g.visible=i>=s.i);
 W.rocket.position.y=0;W.flame.position.y=[-.12,.36,.57][s.i];W.rocket.rotation.z=-(90-s.pitch)*Math.PI/180;
 if(phase==='land'){C.position.set(m.x+8,Math.max(0,m.h)+8,22*view);C.lookAt(m.x,Math.max(0,m.h)+2,0)}
 else if(phase==='surface'){C.position.set(m.x-Math.sin(m.a)*9*view,4*view,m.z-Math.cos(m.a)*9*view);C.lookAt(m.x,1,m.z)}
 else if(phase==='loi'){W.moon.position.set(0,-1900,-900);C.position.set(0,0,500);C.lookAt(0,-600,-900)}
 else{if(phase==='coast'){const f=m.t/40;W.earth.position.set(-9000,-3000,-8000-f*20000);W.moon.position.set(3000,500,-20000+f*16000)}
  C.position.set(.7*view,.5,1.4*view);C.lookAt(0,.4,0)}
}
let last=performance.now();(function loop(n){const dt=Math.min(.05,(n-last)/1000)||0;last=n;update(dt);W.r.render(W.scene,C);requestAnimationFrame(loop)})(last);
