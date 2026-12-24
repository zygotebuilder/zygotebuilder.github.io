/* Bay of Bengal splashdown and Indian Navy recovery (simplified model) */
Radio.who.N=['Indian Navy',1.1];
Object.assign(TALK,{splash:[['MCC','Splashdown confirmed in the Bay of Bengal.'],['A','Floatation bags are up. We are stable.']],
 heli:[['N','Navy helicopter has visual on the capsule.'],['N','Divers are going in. Stay seated and keep the hatch closed.']],
 crew:[['N','Capsule secured. Hatch opening.'],['C','Fresh air. It smells like home.'],['N','All three crew are out and well. Returning to the ship.']]});
const sea=new T.Mesh(new T.PlaneGeometry(3000,3000,70,70),new T.MeshStandardMaterial({color:0x0a5a78,roughness:.25,metalness:.2}));sea.rotation.x=-Math.PI/2;scene.add(sea);sea.visible=false;
const sg0=sea.geometry.attributes.position.array.slice(),fabric=(c,x,y,z,p,w,h,d)=>mesh(box(w,h,d),c,p,x,y,z);
const ship=new T.Group();scene.add(ship);fabric(0x6b7378,0,4,0,ship,130,9,20);fabric(0xe6e8ea,-25,14,0,ship,30,12,15);fabric(0xe6e8ea,-25,22,0,ship,14,5,9);fabric(0x555a60,45,9,0,ship,36,.6,18);
mesh(cyl(.3,.3,16),0xbbbbbb,ship,-25,30,0);mesh(new T.CylinderGeometry(.1,10,26,4),0x6b7378,ship,78,4,0).rotation.z=-Math.PI/2;
{const c=document.createElement('canvas');c.width=256;c.height=64;const k=c.getContext('2d');k.fillStyle='#e6e8ea';k.font='bold 36px sans-serif';k.fillText('INDIAN NAVY',10,44);const t=new T.Mesh(new T.PlaneGeometry(40,10),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}));t.position.set(10,5.5,10.1);ship.add(t)}
const heli=new T.Group(),rotor=fabric(0x222,0,2,0,heli,14,.1,.5);fabric(0x8a9097,0,0,0,heli,8,2.6,2.6);fabric(0x8a9097,-6,.8,0,heli,6,.8,.8);scene.add(heli);
const boat=new T.Group();fabric(0x6b7378,0,.6,0,boat,7,.8,2.4);for(const z of[-1.3,1.3])mesh(cyl(.5,.5,7),0xff6a00,boat,0,.9,z).rotation.z=Math.PI/2;scene.add(boat);
const divers=[0,1].map(()=>{const d=mesh(cyl(.3,.3,1.6),0xff6a00,scene);return d}),bags=[0,1,2].map(i=>mesh(ball(.8,10),0xff6a00,cap,Math.cos(i*2.1)*1.3,1.3,Math.sin(i*2.1)*1.3));
const rescued3=[0,1,2].map(i=>{const a=suit([0xff7a1a,0x2f7de1,0x3fbf6a][i]);a.scale.setScalar(.9);scene.add(a);return a});
const wave=(x,z,t)=>Math.sin(x*.05+t)*.7+Math.sin(z*.07+t*1.3)*.5;let cutT=0;
ENTER.splash=()=>{inside=false;cap.visible=true;cap.scale.setScalar(1);cap.rotation.z=.12;chute.visible=false;Radio.q.length=0;Radio.say(...TALK.splash);m.h=0;m.c=0;btn('Skip to ending',()=>m.t=Math.max(m.t,38))};
UPDATE.splash=dt=>{const t=m.t;if(t>5&&!m.h1){m.h1=1;Radio.say(...TALK.heli)}if(t>24&&!m.h2){m.h2=1;Radio.say(...TALK.crew)}
 if(t>=40)return end(rescued?'Rescue ending: the landing was lost, but all three crew were recovered by the Indian Navy.':'Mission success: landed, returned and recovered by the Indian Navy in the Bay of Bengal.');
 return `Bay of Bengal\n${t<5?'Capsule floating':t<14?'Helicopter on station':t<24?'Divers and recovery boat':t<32?'Crew egress':'Returning to ship'}`};
VIEW.splash=()=>{const t=m.t;wake.visible=false;cm.visible=eagle.visible=false;W.rocket.visible=W.ground.visible=W.earth.visible=false;starField.visible=false;sea.visible=true;scene.background.set(0x7db4e6);
 const p=sea.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,wave(sg0[i*3],sg0[i*3+1],t));p.needsUpdate=true;
 cap.position.set(0,.9+wave(0,0,t)*.4,0);cap.rotation.x=Math.sin(t)*.05;bags.forEach(b=>b.visible=t>2);
 ship.position.set(-320+Math.min(t,36)*6,0,-150);const hp=Math.max(0,Math.min(1,(t-5)/9)),hb=hp<1?hp:1-Math.max(0,Math.min(1,(t-26)/8));
 heli.position.set(-30+(1-hb)*-250+hb*0,10+hb*14,-hb*0);heli.position.x=(ship.position.x+45)*(1-hb)+(-10)*hb;heli.position.z=-150*(1-hb)+(-12)*hb;heli.visible=t>4;rotor.rotation.y=t*30;
 const bp=Math.max(0,Math.min(1,(t-10)/12)),back=Math.max(0,Math.min(1,(t-30)/8));boat.position.set((ship.position.x+60)*(1-bp)+6*bp,.3,-150*(1-bp)-6*bp+0);boat.visible=t>10;
 if(back>0)boat.position.set(6+(ship.position.x+60-6)*back,.3,-6-144*back);
 divers.forEach((d,i)=>{d.visible=t>12;d.position.set(3+i*2,.4+wave(3,3,t)*.3,3-i*2)});
 rescued3.forEach((a,i)=>{a.visible=t>25;a.position.set(boat.position.x-2+i*1.6,.9,boat.position.z)});
 const tgt=t<30?cap.position:boat.position;C.position.set(tgt.x+(t<14?16:44),t<14?5:16,tgt.z+(t<14?16:44));C.lookAt(tgt.x,2,tgt.z)};
ship.visible=heli.visible=boat.visible=sea.visible=false;rescued3.concat(divers).forEach(o=>o.visible=false);setInterval(()=>{if(phase!=='splash'){ship.visible=heli.visible=boat.visible=sea.visible=false;rescued3.concat(divers).forEach(o=>o.visible=false)}else ship.visible=true},100);
