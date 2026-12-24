/* Reusable first stage: grid fins, landing burn, legs, touchdown on an ocean platform (assumed site) */
const bz=new T.Group();bz.position.set(40000,0,0);bz.visible=false;scene.add(bz);let cut=null;
{const o=mesh(new T.PlaneGeometry(4000,4000),0x0a5a78,bz);o.rotation.x=-Math.PI/2;fabric(0x4b5058,0,1.5,0,bz,140,3,50);fabric(0xffc400,0,3.05,0,bz,30,.1,30)}
const bs=new T.Group();bz.add(bs);mesh(cyl(3.25,3.25,45),0xe8e4da,bs,0,22.5);mesh(cyl(3.3,3.3,9),0xd9701f,bs,0,34);for(let i=0;i<7;i++)mesh(cyl(.4,.8,2),0x222428,bs,i?Math.cos(i)*2:0,-1,i?Math.sin(i)*2:0);
const fins=[0,1,2,3].map(i=>{const f=new T.Group();f.rotation.y=i*1.57;bs.add(f);mesh(box(4,.3,3),0x34373d,f,4.8,43,0);return f}),legs=[0,1,2,3].map(i=>{const a=i*1.57,l=new T.Group();l.position.set(Math.cos(a)*3.3,8,Math.sin(a)*3.3);l.userData.a=a;bs.add(l);mesh(box(.6,14,.6),0x9aa0a8,l,0,-7);return l});
const bflame=mesh(new T.ConeGeometry(2.4,24,16),0,bs,0,-12);bflame.rotation.x=Math.PI;bflame.material=new T.MeshBasicMaterial({color:0xffa060,transparent:true,opacity:.75,blending:T.AdditiveBlending});
Object.assign(TALK,{booster:[['MCC','Stage one is returning. Landing burn in progress.'],['MCC','Touchdown. Booster stable on the platform. It will fly again.']]});
let hint=0;setInterval(()=>{if(phase==='ascent'&&s.i===1&&!hint&&!cut){hint=1;btn('Watch booster landing',()=>{cut={t:0,keep:inside,said:0};inside=false;Radio.say(TALK.booster[0])})}if(phase==='pad')hint=0},500);
const place=W.r.render;let lastT=performance.now();
W.r.render=(a,b)=>{const now=performance.now(),dt=(now-lastT)/1000;lastT=now;bz.visible=!!cut;
 if(cut){cut.t+=dt;const tc=cut.t,p=Math.min(1,tc/18),y=3000*(1-p)**2.2;bs.position.set(0,3+y,0);bflame.visible=y<1200&&tc<19;bflame.scale.y=.6+Math.random()*.5;
  legs.forEach(l=>{const k=y<300?.6:0,u=l.userData.a;l.rotation.set(Math.sin(u)*k,0,-Math.cos(u)*k)});fins.forEach(f=>f.visible=tc>.5);
  if(tc>18.5&&!cut.said){cut.said=1;Radio.say(TALK.booster[1])}scene.background.set(0x7db4e6);starField.visible=false;
  C.position.set(40000+70,12+Math.min(y,40)*.2,85);C.lookAt(40000,3+y*.97+15,0);
  if(tc>26){inside=cut.keep;cut=null}}
 return place(a,b)};
