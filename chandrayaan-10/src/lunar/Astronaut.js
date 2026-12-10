/* Three suited astronauts, moonwalk and flag planting */
const glow=(c,m=0,r=.7)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
function suit(stripe){const a=new T.Group(),white=glow(0xe9e9e4),part=(g,mt,p,x,y,z=0)=>{const o=new T.Mesh(g,mt);o.position.set(x,y,z);p.add(o);return o};
 part(cyl(.3,.26,.7),white,a,0,1.2);part(box(.5,.7,.28),white,a,0,1.3,-.35);part(cyl(.31,.31,.08),glow(stripe),a,0,1.32);
 part(ball(.27,24),white,a,0,1.8);part(ball(.215,24),glow(0xc99a2e,.7,.15),a,0,1.8,.1);
 const limb=(x,y,len,r)=>{const j=new T.Group();j.position.set(x,y,0);a.add(j);part(cyl(r,r*.85,len),white,j,0,-len/2);part(ball(r*1.1,10),glow(0x555b63),j,0,-len);return j};
 a.legs=[limb(-.16,.88,.76,.13),limb(.16,.88,.76,.13)];a.arms=[limb(-.4,1.48,.65,.1),limb(.4,1.48,.65,.1)];a.arms[0].rotation.z=-.18;a.arms[1].rotation.z=.18;return a}
const meera=suit(0xff7a1a),arjun=suit(0x2f7de1);site.add(meera,arjun);meera.visible=arjun.visible=false;
const flag=new T.Group();site.add(flag);flag.visible=false;
{const c=document.createElement('canvas');c.width=300;c.height=200;const k=c.getContext('2d');['#ff9933','#fff','#138808'].forEach((q,i)=>{k.fillStyle=q;k.fillRect(0,i*66.7,300,67)});
 k.strokeStyle='#000080';k.lineWidth=2;k.beginPath();k.arc(150,100,29,0,7);for(let i=0;i<24;i++){k.moveTo(150,100);k.lineTo(150+29*Math.cos(i/12*Math.PI),100+29*Math.sin(i/12*Math.PI))}k.stroke();
 const g=new T.PlaneGeometry(1.5,1,20,8),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*9)*.05);g.translate(.75,0,0);g.computeVertexNormals();
 const cloth=new T.Mesh(g,new T.MeshStandardMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide,emissive:0x222222}));cloth.position.y=2.5;flag.add(cloth);flag.cloth=cloth;
 mesh(cyl(.035,.035,3.1),0xdddddd,flag,0,1.55);mesh(box(1.5,.04,.04),0xdddddd,flag,.75,3.02)}
site.traverse(o=>{if(o.isMesh&&o!==site.children[0])o.castShadow=true});
let walk={};
const enterSurface=ENTER.surface,driveRover=UPDATE.surface;
ENTER.surface=()=>{enterSurface();walk={x:3,z:6,a:0,y:0,vy:0,t:0,on:true,flag:0};flag.visible=false;
 const bs=[...$('bar').children],home=bs.find(b=>b.textContent.startsWith('Lift'));bs[0].textContent='Forward';bs[1].textContent='Back';home.disabled=true;
 btn('Jump',0,'Space');
 btn('Plant the Tiranga',()=>{if(walk.flag)return;if(Math.hypot(walk.x,walk.z)<5)return Radio.say(['B','Walk a few steps clear of the lander first.']);
  walk.flag=.01;flag.position.set(walk.x+Math.sin(walk.a),0,walk.z+Math.cos(walk.a));flag.visible=true;home.disabled=false;
  Radio.say(['A','Planting the Tiranga on lunar soil. Jai Hind!'],['B','No air, no wind. A rod along the top holds the flag open.'],['MCC','A proud moment for India.'])});
 btn('Board / leave rover',()=>{walk.on=!walk.on;if(walk.on){walk.x=m.x+2;walk.z=m.z}})};
UPDATE.surface=dt=>{if(!walk.on)return driveRover(dt);
 const go_=axis('KeyW','KeyS');walk.a+=axis('KeyA','KeyD')*dt*2;walk.x+=Math.sin(walk.a)*go_*1.6*dt;walk.z+=Math.cos(walk.a)*go_*1.6*dt;
 if(keys.Space&&walk.y===0)walk.vy=1.8;walk.vy-=1.62*dt;walk.y=Math.max(0,walk.y+walk.vy*dt);if(!walk.y)walk.vy=0;walk.t+=go_?dt:0;
 return `Moonwalk: Cdr. Meera\nGravity 1.62 m/s²\n${walk.flag?'Tiranga planted. Board the rover.':'Walk clear, then plant the flag'}`};
const baseSurfaceView=VIEW.surface;
VIEW.surface=()=>{baseSurfaceView?.();const w=walk,swing=Math.sin(w.t*5)*.5;
 if(w.flag&&w.flag<1)w.flag=Math.min(1,w.flag+.006);if(w.flag){flag.scale.y=Math.min(1,w.flag*2);flag.cloth.scale.x=Math.max(.01,w.flag*2-1)}
 if(w.on){meera.position.set(w.x,w.y+Math.abs(swing)*.3,w.z);meera.rotation.y=w.a;arjun.position.set(w.x-2,Math.abs(swing)*.2,w.z-1.5);arjun.rotation.y=w.a;
  C.position.set(w.x-Math.sin(w.a)*6*view,2.8*view,w.z-Math.cos(w.a)*6*view);C.lookAt(w.x,1.4,w.z)}
 else[meera,arjun].forEach((p,i)=>{p.position.set(m.x+(i?.6:-.6)*Math.cos(m.a),.25,m.z-(i?.6:-.6)*Math.sin(m.a));p.rotation.y=m.a});
 [meera,arjun].forEach(p=>{p.legs.forEach((l,i)=>l.rotation.x=w.on?(i?swing:-swing):-1.4)});
 meera.arms[1].rotation.z=w.flag>=1&&w.on?2.3:.18};
