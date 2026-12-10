ENTER.ascent=()=>{Radio.say(...TALK.lift);flightButtons();btn('Time ×1 / ×5',()=>warp=warp>1?1:5)};
UPDATE.ascent=dt=>{let t='';
  for(let k=0;k<warp*10;k++){
   if(auto)s.pitch=P.guide(s);else s.pitch+=axis('KeyA','KeyD')*8*dt/10;
   s.thr=Math.max(0,Math.min(1,s.thr+axis('KeyW','KeyS')*dt/20));if(auto)s.thr=s.i===0&&s.g>3.5?.8:1;
   P.step(s,dt/10);
   separate();
   const o=P.orbit(s);
   if(o.pe>160000){go('orbit');break}
   if((s.t>10&&s.h<=0)||(s.i===2&&s.fuel<=0)){end('Ascent failed to reach orbit. Pitch over gradually and build sideways speed.');break}
  }
  if(phase==='ascent'){const o=P.orbit(s);t=`${P.stages[s.i].name}\nAlt ${(s.h/1000).toFixed(1)} km\nVel ${Math.hypot(s.vr,s.vt).toFixed(0)} m/s\nPitch ${s.pitch.toFixed(0)}°\nQ ${(s.q/1000).toFixed(1)} kPa  ${s.g.toFixed(1)} g\nAp ${(o.ap/1000).toFixed(0)}  Pe ${(o.pe/1000).toFixed(0)} km\nΔv stage ${P.dv(s).toFixed(0)} m/s\n${auto?'AUTOPILOT':'MANUAL'}`}
 ;return t};
ENTER.orbit=()=>{warp=1;btn('Trans-lunar injection',()=>{if(Math.abs(m.ang-110)<12){if(P.dv(s)>3120)go('coast');else end('Not enough Δv left for the Moon. Fly a smoother ascent.')}else Radio.say(['MCC','Outside the window. Burn near 110 degrees.'])})};
UPDATE.orbit=dt=>{let t='';m.ang=(m.t*12)%360;t=`Parking orbit\nPhase angle ${m.ang.toFixed(0)}° (burn at 110°)\nΔv ${P.dv(s).toFixed(0)} m/s (need 3120)`;return t};
