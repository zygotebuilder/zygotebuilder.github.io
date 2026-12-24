/* Cabin TV during the coast. Fictional address; add your own clip at assets/video/broadcast.mp4 */
const tv=document.createElement('div');tv.style.cssText='position:fixed;z-index:5;left:50%;top:50px;transform:translateX(-50%);width:min(300px,70vw);background:#111;border:6px solid #2a2f36;border-radius:8px;display:none;color:#fff;font:12px sans-serif;text-align:center';
tv.innerHTML='<video muted playsinline style="width:100%;display:none"></video><canvas width="300" height="170" style="width:100%"></canvas><div id="sub" style="padding:4px;background:#000"></div>';document.body.appendChild(tv);
const vid=tv.querySelector('video'),cv=tv.querySelector('canvas').getContext('2d');let shown=0,vok=false;vid.src='assets/video/broadcast.mp4';vid.onloadeddata=()=>vok=true;vid.onerror=()=>vok=false;
const words=['People across India are watching tonight.','Every classroom is following your journey.','Return safely, and tell us what you learn.'];
setInterval(()=>{if(phase!=='coast'){tv.style.display='none';if(phase==='pad')shown=0;return}
 if(!shown&&m.t/40>.4){shown=Date.now();Radio.say(['A','Receiving the national broadcast. Thank you, India.']);if(vok){vid.style.display='block';vid.play().catch(()=>{})}}
 const on=shown&&Date.now()-shown<30000;tv.style.display=on?'block':'none';if(!on)return;
 cv.fillStyle='#10244a';cv.fillRect(0,0,300,170);['#ff9933','#fff','#138808'].forEach((c,i)=>{cv.fillStyle=c;cv.fillRect(0,i*5,300,5)});cv.fillStyle='#2b2f3a';cv.fillRect(105,95,90,75);cv.fillStyle='#caa27a';cv.beginPath();cv.arc(150,75,22,0,7);cv.fill();
 cv.fillStyle='#d33';cv.fillRect(8,150,70,14);cv.fillStyle='#fff';cv.font='bold 11px sans-serif';cv.fillText('● LIVE',16,161);cv.fillText('FICTIONAL ADDRESS',180,161);
 tv.querySelector('#sub').textContent=words[Math.floor((Date.now()-shown)/10000)%3]},500);
