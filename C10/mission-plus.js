/* Chandrayaan 10 "Mission Plus". Load after the main script (needs window.CY). */
(function(){
const C=window.CY; if(!C){alert('Mission Plus: add the CY bridge first.');return;}
const T=THREE, K=C.keys, $=C.el;
function box(css,html){const d=document.createElement('div');d.className='panel';
  d.style.cssText='position:fixed;z-index:70;padding:10px 14px;font-size:11.5px;line-height:1.55;'+css;
  d.innerHTML=html||'';document.body.appendChild(d);return d;}
function button(parent,label,fn){const b=document.createElement('button');b.className='btn';b.style.margin='3px';
  b.textContent=label;b.onclick=fn;parent.appendChild(b);return b;}
function hold(parent,label,code){const b=button(parent,label);b.style.touchAction='none';
  b.onpointerdown=()=>K[code]=true;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[code]=false;}

/* Disclaimer */
const dis=box('inset:0;z-index:2000;display:flex;flex-direction:column;justify-content:center;text-align:center;background:#03050a',
 '<h2>Before you fly</h2><p>This is an educational game, not ISRO software. It is not affiliated with ISRO and does not represent or guarantee real avionics, flight procedures or safety. The mission, radio calls and several vehicle details are fictional or simplified.</p>');
let cadet=true;
button(dis,'Cadet (landing assist)',()=>dis.remove());
button(dis,'Commander (manual)',()=>{cadet=false;dis.remove();});

/* Mission control and learning cards */
const card=box('left:8px;right:8px;top:150px;max-width:340px;display:none');
let voice=true;
function say(radio,learn){
  card.style.display='block';
  card.innerHTML='<b style="color:#ff7a1a">ISTRAC:</b> '+radio+(learn?'<br><br><b style="color:#4fd8ff">Why:</b> '+learn:'')+'<br>';
  button(card,'OK',()=>card.style.display='none');
  button(card,voice?'Mute':'Unmute',()=>{voice=!voice;speechSynthesis.cancel();card.style.display='none';});
  if(voice&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(radio);u.lang='en-IN';speechSynthesis.speak(u);}
}
const lines={
 COUNTDOWN:['Chandrayaan Ten, Mission Control. All stations are go for launch.','NGLV (Soorya) is planned with a methane and liquid oxygen first stage (LM470, nine LME-110 engines), a second stage (LM120, two engines) and a hydrogen upper stage (C32). Side boosters here are simplified. A real crewed Moon mission would likely need more than one launch.'],
 ASCENT:['Liftoff confirmed. Vehicle performance is nominal.','Rockets drop empty stages so the remaining engines have less mass to push.'],
 COAST_OUT:['Chandrayaan Ten, translunar injection is complete.','The craft now coasts. Gravity bends its path, so engines stay off except for small corrections.'],
 LUNAR_DESCENT:['Lander, you are go for powered descent.','The Moon has no air, so only engine thrust can slow you. Touch down below 3 metres per second, nearly level.'],
 EVA:['We copy you on the surface. Congratulations from all of India.','Gravity is about one sixth of Earth. Try the experiments and the rover.'],
 COAST_BACK:['Chandrayaan Ten, you are on your way home.',''],
 REENTRY:['Expect a communications blackout. We will see you after.','Hot ionised gas around the capsule blocks radio. The heat shield takes the heat.'],
 END:['Splashdown confirmed. Recovery teams are on the way. Welcome home.','']};
let last='',rescued=false;
setInterval(()=>{const s=C.state;if(s===last)return;last=s;
  pad.style.display=(s==='LUNAR_DESCENT'||s==='EVA')?'block':'none';
  if(s!=='EVA'){lab.style.display='none';driving=false;rover.visible=false;}
  if(lines[s])say(...lines[s]);
  if(s==='END'&&rescued)document.querySelector('#end-screen h1').textContent='Crew rescued: landing aborted';
},300);

/* Touch controls */
const pad=box('left:8px;bottom:120px;display:none');
hold(pad,'▲ Thrust / Drive','KeyW');hold(pad,'▼ Brake','KeyS');
pad.appendChild(document.createElement('br'));
hold(pad,'◀','KeyA');hold(pad,'▶','KeyD');

/* Powered descent */
let L=null;
C.descent=dt=>{
  if(!L)L={h:500,v:-18,x:40,u:0,fuel:100};
  const side=(K.KeyD?1:0)-(K.KeyA?1:0);
  let th=K.KeyW?1:0;
  let ax=side*1.5;
  if(cadet){ /* assist holds a safe sink rate and cancels drift; pilot can still steer */
    const want=-Math.max(1.5,Math.min(18,L.h/12));
    th=Math.max(0,Math.min(1,(1.62+(want-L.v))/4));
    if(!side)ax=Math.max(-1.5,Math.min(1.5,-L.u-L.x*.1));
  }
  if(L.fuel<=0){th=0;ax=0;}
  L.v+=(th*4-1.62)*dt; L.h+=L.v*dt; L.u+=ax*dt; L.x+=L.u*dt;
  L.fuel=Math.max(0,L.fuel-(th*2+Math.abs(ax)*.5)*dt);
  C.rocket.visible=false;C.lander.visible=C.surface.visible=true;
  const y=Math.max(0,L.h)*.2;
  C.lander.position.set(L.x,y,0);C.lander.rotation.z=-ax*.08;
  C.camera.position.set(L.x,y+10,34);C.camera.lookAt(L.x,y+2,0);
  $('tm-alt').textContent=L.h.toFixed(0)+' m';
  $('tm-vel').textContent=(-L.v).toFixed(1)+' m/s down';
  $('tm-range').textContent=L.u.toFixed(1)+' m/s drift';
  $('tm-fuel').textContent=L.fuel.toFixed(0)+'%';
  if(L.h<=0){
    const safe=L.v>-3&&Math.abs(L.u)<2;
    C.lander.rotation.z=0;
    if(safe)C.land(); else rescue();
    L=null;
  }
};

/* Failed landing: ascent stage escapes, command module brings crew home */
function rescue(){
  rescued=true;C.rocket.visible=true;C.flight.coastBackDur=75;C.home();
  const p=box('left:8px;right:8px;bottom:140px','<b>Hard landing. Abort!</b><br>The crew escaped in the ascent stage and docked, but a power fault has hit the command module. Which do you keep running?<br>');
  const pick=ok=>{p.remove();say(ok?'Good call. Life support and guidance stay on. We will bring you home.':'Negative, that drains the batteries. Switch to life support and guidance only. We will bring you home.',
    'In an emergency, crews power only what keeps them alive and on course.');};
  button(p,'Life support + guidance',()=>pick(true));
  button(p,'Cameras + cabin heaters',()=>pick(false));
}

/* Experiments */
const lab=box('right:8px;top:70px;display:none;max-width:200px','<b>Lunar lab</b><br>');
const note=document.createElement('div');
[['Hammer and feather','Both land together in 1.57 s from 2 m. With no air, mass does not change fall time.'],
 ['Seismometer','Faint tremor recorded. Moonquakes reveal what is inside the Moon.'],
 ['Soil thermometer','Surface is hot, but just centimetres down is far colder. Lunar soil insulates well.'],
 ['Laser reflector','Light returns in about 2.56 s, so the distance is about 384,000 km.']
].forEach(([n,r])=>button(lab,n,()=>note.textContent='Result (simulated): '+r));
lab.appendChild(note);

/* Rover */
const rover=new T.Group(),mat=c=>new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.5});
const body=new T.Mesh(new T.BoxGeometry(2,.4,3),mat(0xd9a441));body.position.y=.8;rover.add(body);
const wheels=[];
[-1.2,1.2].forEach(x=>[-1.1,1.1].forEach(z=>{const g=new T.CylinderGeometry(.5,.5,.4,14);g.rotateZ(Math.PI/2);
  const w=new T.Mesh(g,mat(0x333840));w.position.set(x,.5,z);rover.add(w);wheels.push(w);}));
const dish=new T.Mesh(new T.SphereGeometry(.6,12,8,0,6.3,0,1),mat(0xeeeeee));dish.position.set(0,2,1);rover.add(dish);
rover.position.set(7,0,4);rover.visible=false;C.scene.add(rover);
let driving=false,speed=0,head=0,batt=100;
const rb=button(lab,'Drive / leave rover',()=>{
  driving=!driving;speed=0;C.astronaut.visible=!driving;
  if(!driving)C.astronaut.position.set(rover.position.x+2,0,rover.position.z);
  rb.blur();
});
const walk=C.eva;
C.eva=dt=>{
  lab.style.display='block';rover.visible=true;
  if(!driving)return walk(dt);
  const gas=(K.KeyW&&batt>0?1:0)-(K.KeyS&&batt>0?1:0);
  speed+=gas*2*dt; speed*=1-.5*dt; speed=Math.max(-2,Math.min(5,speed));
  head+=((K.KeyA?1:0)-(K.KeyD?1:0))*dt*Math.min(1,Math.abs(speed))*Math.sign(speed);
  rover.position.x+=Math.sin(head)*speed*dt;rover.position.z+=Math.cos(head)*speed*dt;rover.rotation.y=head;
  wheels.forEach(w=>w.rotation.x+=speed*dt*2);
  batt=Math.max(0,batt-Math.abs(speed)*dt*.15);
  $('eva-status').textContent='ROVER '+Math.abs(speed).toFixed(1)+' m/s · BATTERY '+batt.toFixed(0)+'%';
  const p=rover.position;
  C.camera.position.set(p.x-Math.sin(head)*11,5,p.z-Math.cos(head)*11);C.camera.lookAt(p.x,1,p.z);
};
})();
