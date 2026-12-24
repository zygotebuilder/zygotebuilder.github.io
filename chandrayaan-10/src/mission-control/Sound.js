/* Optional effects: assets/audio/engine.mp3 and alarm.mp3 */
{const load=n=>{const a=new Audio('assets/audio/'+n+'.mp3');a.loop=true;return a},engine=load('engine'),alarm=load('alarm');
const set=(a,on)=>{if(on&&a.paused&&!a.error)a.play().catch(()=>{});else if(!on&&!a.paused)a.pause()};
setInterval(()=>{set(engine,(phase==='ascent'&&W.flame.visible)||(phase==='loi'&&!!m.on)||(ready&&(phase==='rise'||(phase==='land'&&m.thr>.05))));
 set(alarm,phase==='land'&&ready&&m.vy<-12&&m.h<200)},200)}
