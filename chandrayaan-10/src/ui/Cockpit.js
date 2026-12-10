function btn(label,fn,hold){const b=document.createElement('button');b.textContent=label;
 if(hold){b.onpointerdown=()=>keys[hold]=1;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[hold]=0}else b.onclick=fn;$('bar').appendChild(b)}
function flightButtons(){btn('Pitch up / left',0,'KeyA');btn('Pitch down / right',0,'KeyD');btn('Throttle +',0,'KeyW');btn('Throttle −',0,'KeyS');btn('Autopilot',()=>auto=!auto)}
const axis=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0);
