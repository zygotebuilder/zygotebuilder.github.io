ENTER.coast=()=>{m.err=900;btn('Correction burn (RCS)',()=>m.err=Math.max(0,m.err-300))};
UPDATE.coast=dt=>{let t='';const f=m.t/40;t=`Day ${(f*3).toFixed(1)} of 3\nMiss distance ${m.err} km (aim below 100)`;if(f>=1)m.err<100?go('loi'):end('Missed the lunar orbit corridor. Correct your course early.');return t};
ENTER.loi=()=>{m.dv=0;m.on=0;btn('Ignite LOI engine',()=>m.on=1);btn('Engine cutoff',()=>{if(m.dv<850)return Radio.say(['MCC','Not enough yet. Ignite and keep burning.']);m.on=0;go('undock')})};
UPDATE.loi=dt=>{if(m.on)m.dv+=60*dt;if(auto&&m.dv>=900){go('undock');return ''}else if(m.dv>980)end('Overburn: the orbit now hits the Moon.');
return `Lunar orbit insertion\nBraked ${m.dv.toFixed(0)} m/s (cut off at 850 to 950)\n${m.on?'ENGINE BURNING':'Press Ignite'}`};
