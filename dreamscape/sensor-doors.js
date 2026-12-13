/* sensor-doors.js — gates open by themselves when their sensors see the Maharaja or Maharani (or a Minister), and close once the ruler has gone.
   The Solar Field gate no longer needs a button and no longer stays open on a timer. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,S=()=>D.S;let seen=false;
setInterval(()=>{const sc=X.curScene(),st=X.curSt(),s=S();if(!s||!sc||!st||!sc.userData.gate||!sc.userData.marks||s.view!=="world"||X.busy()){return}
 const m=sc.userData.marks.find(q=>q.k==="gate"),g=sc.userData.gate;if(!m)return;const d=Math.hypot(st.x-m.x,st.z-m.z);
 if(d<17){g.open=true;g.until=Date.now()+1500;if(!seen){seen=true;const t=s.ruler&&s.ruler.g==="queen"?"Maharani":"Maharaj";D.toast("🔓 Sensors recognise the "+t+" — Solar Field gate opening");if(window.DS_speak)DS_speak("Gate computer","Identity confirmed. Welcome, "+t+". The gate will close behind you.")}}
 else if(d>=17){if(g.open&&d>24){g.open=false;g.until=0}if(d>40)seen=false}},250);
})();
