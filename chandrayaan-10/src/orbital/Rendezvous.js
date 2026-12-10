/* Lunar ascent and docking */
const cm=new T.Group();scene.add(cm);mesh(cyl(2,2,4),0xbfc3c8,cm);mesh(new T.ConeGeometry(2,2.6,24),0xe8e4da,cm,0,3.3);mesh(box(11,.1,1.6),0x1b2c66,cm,0,-.5);
const eagle=lander.clone();scene.add(eagle);
Object.assign(TALK,{undock:[['C','I stay with the command module. Bring me some rocks.'],['A','Deal. Arjun and I are going down.']],
surface:[['A','Chandrayaan Ten has landed. Jai Hind.'],['C','I can hear you from orbit. Brilliant work.'],['MCC','Rover is yours. Four sites to study.']],
rise:[['B','Ascent engine armed.'],['C','I pass overhead soon. Build sideways speed, or you fall back.']],
dock:[['C','I have you in sight. Come in slowly.'],['A','Closing. Under half a metre per second at contact.']]});
ENTER.undock=()=>btn('Undock lander (Meera and Arjun)',()=>go('land'));
UPDATE.undock=()=>'Lunar orbit, 100 km\nCommand module: Dr. Kabir\nLander: Cdr. Meera, Pilot Arjun';
ENTER.rise=()=>{Object.assign(m,{h:0,vx:0,vy:0,p:90,used:0});flightButtons()};
UPDATE.rise=dt=>{for(let i=0;i<16;i++){const d=dt/2,g=1.62-m.vx**2/1737400;
 if(auto)m.p=Math.asin(Math.max(0,Math.min(1,(g+(15000-m.h)*.0004-m.vy*.04)/3.5)))*180/Math.PI;else m.p+=axis('KeyA','KeyD')*d*3;
 const p=m.p*Math.PI/180;m.vx+=3.5*Math.cos(p)*d;m.vy+=(3.5*Math.sin(p)-g)*d;m.h+=m.vy*d;m.used+=3.5*d;
 if(m.vx>=1650&&m.h>10000){go('dock');return ''}if(m.h<-5||m.used>2400){end('Ascent failed: orbit not reached.');return ''}}
 return `Lunar ascent (×8 time)\nTarget: 1650 m/s above 10 km\n${auto?'AUTOPILOT':'MANUAL: A/D pitch'}`};
ENTER.dock=()=>{m.d=200;m.v=0;flightButtons()};
UPDATE.dock=dt=>{const a=auto?Math.max(-.5,Math.min(.5,Math.max(.3,Math.min(5,m.d/20))-m.v)):axis('KeyW','KeyS')*.5;m.v+=a*dt;m.d-=m.v*dt;
 if(m.d<=0){m.v<.5?go('entry'):end('Docking collision: approach was too fast.');return ''}
 if(m.d>500)m.d=500;return `Docking\nRange ${m.d.toFixed(1)} m\nClosing ${m.v.toFixed(2)} m/s\nW thrust forward, S brake`};
const VIEW={};
VIEW.undock=VIEW.dock=()=>{W.site.visible=W.rocket.visible=W.ground.visible=W.earth.visible=false;W.moon.visible=cm.visible=eagle.visible=true;W.moon.position.set(0,-1900,-600);
 cm.position.set(0,0,0);eagle.position.set(0,phase==='dock'?-m.d/4-7:-9,0);C.position.set(24,4,38);C.lookAt(0,-6,0)};
VIEW.rise=()=>{W.site.visible=true;W.earth.visible=W.rocket.visible=false;const y=Math.min(m.h,300);W.lander.position.set(0,y,0);W.lander.rotation.z=-(90-m.p)*Math.PI/180;C.position.set(18,y+8,40);C.lookAt(0,y+3,0)};
