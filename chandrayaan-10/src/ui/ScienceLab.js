/* Cabin crewmates and the 3-day plant experiment */
const mate=(c,x)=>{const a=suit(c);a.scale.setScalar(.75);a.position.set(x,-2,-1.75);a.rotation.y=x<0?.9:-.9;cabin.add(a);return a},crew=[mate(0x2f7de1,-1.7),mate(0x3fbf6a,1.7)];
const lab=new T.Group();lab.position.set(0,-.78,-1.9);deck.add(lab);
const pots=[-.45,.45].map(x=>{const g=new T.Group();g.position.x=x;lab.add(g);mesh(box(.7,.12,.2),0x6b4a2f,g,0,-.1);
 const led=mesh(box(.7,.03,.1),0x222222,g,0,.38);led.material=new T.MeshBasicMaterial({color:0x222222});
 const sprouts=[-.22,0,.22].map(i=>{const p=new T.Group();p.position.set(i,-.04,.05);g.add(p);mesh(cyl(.008,.012,.3),0x7ccf4e,p,0,.15);
  for(const k of[-1,1])mesh(ball(.04,10),0x4caf50,p,k*.045,.3).scale.set(1.2,.35,.8);return p});return{led,sprouts}});
let crop={};
const enterCoast=ENTER.coast,flyCoast=UPDATE.coast;
ENTER.coast=()=>{enterCoast();crop={water:60,light:false,a:0,b:0};
 btn('Water plants',()=>crop.water=Math.min(100,crop.water+25));btn('Chamber A light',()=>crop.light=!crop.light);
 Radio.say(['C','Cowpea seeds in two chambers. ISRO sprouted cowpea in orbit on the PSLV C60 mission.'],['B','Chamber A gets red and blue light, B stays dark. Keep the soil moist.'])};
UPDATE.coast=dt=>{m.t-=dt*2/3;const c=crop,text=flyCoast(dt);if(phase!=='coast'){Radio.say(['C',`Harvest report. Lit chamber ${c.a.toFixed(1)} centimetres, dark ${c.b.toFixed(1)}. ${c.a<2?'Too dry or too wet. Roots need water and air.':'Light made green leaves. Dark plants turn pale and weak.'}`]);return text}
 c.water=Math.max(0,c.water-dt*1.2);const ok=c.water>35&&c.water<85?1:.2;c.a+=dt*.05*ok*(c.light?1:.6);c.b+=dt*.05*ok*.6;
 return text+`\nSoil water ${c.water.toFixed(0)}% (keep 35-85)\nSprouts A ${c.a.toFixed(1)} cm ${c.light?'LED ON':'LED OFF'}\nSprouts B ${c.b.toFixed(1)} cm (dark)`};
(function fx(){requestAnimationFrame(fx);lab.visible=phase==='coast';crew[1].visible=!['land','rise','dock','undock'].includes(phase)||phase==='undock';
 if(!lab.visible)return;pots.forEach((p,i)=>{const lit=!i&&crop.light,h=i?crop.b:crop.a;p.led.material.color.set(lit?0xd13cff:0x222222);
  p.sprouts.forEach((q,j)=>{q.scale.setScalar(.15+Math.min(1,h/6));q.rotation.z=lit?(j-1)*.08:(j-1)*.7+Math.sin(performance.now()/900+j)*.2;q.children.forEach(o=>o.material.color.set(lit?0x4caf50:0xd9d67a))})})})();
const baseView=VIEW.land;VIEW.land=()=>{baseView?.();meera.visible=arjun.visible=false};VIEW.rise=(f=>()=>{f();meera.visible=arjun.visible=false})(VIEW.rise);
const showCrew=ENTER.surface;ENTER.surface=()=>{showCrew();meera.visible=arjun.visible=true};
