ENTER.coast=()=>{m.err=900;btn('Correction burn (RCS)',()=>m.err=Math.max(0,m.err-300))};
UPDATE.coast=dt=>{let t='';const f=m.t/40;t=`Day ${(f*3).toFixed(1)} of 3\nMiss distance ${m.err} km (aim below 100)`;if(f>=1)m.err<100?go('loi'):end('Missed the lunar orbit corridor. Correct your course early.');return t};
ENTER.loi=()=>{m.dv=0;btn('Hold to burn retrograde',0,'Space');btn('Cut off and commit',()=>m.dv>850&&m.dv<950?go('land'):end(m.dv<850?'Too fast: you flew past the Moon.':'Too much braking: orbit hit the surface.'))};
UPDATE.loi=dt=>{let t='';if(keys.Space)m.dv+=120*dt;t=`Lunar orbit insertion\nBraked ${m.dv.toFixed(0)} m/s\nTarget 850 to 950`;return t};
