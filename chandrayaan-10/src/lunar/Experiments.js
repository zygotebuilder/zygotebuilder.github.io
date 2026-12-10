const marks=[[30,20],[-40,35],[25,-50],[-30,-30]].map(([x,z])=>mesh(cyl(.3,.3,6),0x4be08a,site,x,3,z));
const W={scene,cam,r,earth,moon,ground,rocket,stages,flame,site,lander,rover,marks};;
ENTER.surface=()=>{Object.assign(m,{x:8,z:8,a:0,v:0,done:[]});btn('Drive',0,'KeyW');btn('Reverse',0,'KeyS');btn('Left',0,'KeyA');btn('Right',0,'KeyD');btn('Lift off for home',()=>go('entry'))};
UPDATE.surface=dt=>{let t='';m.v=(m.v+axis('KeyW','KeyS')*3*dt)*(1-.5*dt);m.a+=axis('KeyA','KeyD')*dt*m.v*.3;m.x+=Math.sin(m.a)*m.v*dt;m.z+=Math.cos(m.a)*m.v*dt;
  W.rover.position.set(m.x,0,m.z);W.rover.rotation.y=m.a;
  const info=[['Seismometer','Moonquakes reveal the inner layers.'],['Soil probe','Heat barely travels through lunar soil.'],['Laser reflector','A light echo takes about 2.6 seconds.'],['Ice drill','Shadowed polar craters can hold water ice.']];
  W.marks.forEach((k,i)=>{if(!m.done.includes(i)&&Math.hypot(k.position.x-m.x,k.position.z-m.z)<4){m.done.push(i);k.visible=false;Radio.say(['C',info[i][0]+' deployed. '+info[i][1]])}});
  t=`Rover ${Math.abs(m.v).toFixed(1)} m/s\nExperiments ${m.done.length}/4\nDrive to the green posts`;return t};
