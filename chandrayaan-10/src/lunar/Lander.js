/* Moon site: 1 unit = 1 m */
const site=new T.Group();scene.add(site);const tg=new T.PlaneGeometry(3000,3000,150,150),a=tg.attributes.position;
for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);let h=Math.sin(x*.05)*Math.cos(y*.04);for(let c=1;c<25;c++){const d=Math.hypot(x-(c*337%900-450),y-(c*571%900-450)),R=12+c*7%35;if(d<R*1.3)h+=d<R?-(1-(d/R)**2)*R*.12:R*.03}a.setZ(i,h*Math.min(1,Math.hypot(x,y)/30))}
tg.computeVertexNormals();mesh(tg,0x827d75,site).rotation.x=-Math.PI/2;
const lander=new T.Group();site.add(lander);mesh(cyl(2,2,1.8),0xd6a93b,lander,0,2.4);mesh(box(2.4,2,2.4),0xdedbd2,lander,0,4.3);
for(const x of[-2.4,2.4])for(const z of[-2.4,2.4]){mesh(cyl(.12,.12,3),0xbbbbbb,lander,x*.85,1.4,z*.85);mesh(cyl(.5,.5,.15),0xbbbbbb,lander,x,.1,z)}
ENTER.pad=()=>btn('Ignite and launch',()=>go('ascent'));;
ENTER.land=()=>{Object.assign(m,{x:-600,h:600,vx:30,vy:-20,tilt:0,thr:.3,fuel:100});flightButtons()};
UPDATE.land=dt=>{let t='';
  if(auto){const vx=Math.max(-30,Math.min(30,-m.x*.08)),vy=-Math.max(1.5,Math.min(20,m.h/10))*(Math.abs(m.x)>40&&m.h<80?0:1);
   m.tilt=Math.max(-25,Math.min(25,(vx-m.vx)*5));m.thr=Math.max(0,Math.min(1,(1.62+vy-m.vy)/4/Math.cos(m.tilt*Math.PI/180)))}
  else{m.tilt+=axis('KeyD','KeyA')*25*dt;m.thr=Math.max(0,Math.min(1,m.thr+axis('KeyW','KeyS')*dt*.6))}
  const th=m.fuel>0?m.thr*4:0,a=m.tilt*Math.PI/180;
  m.vx+=th*Math.sin(a)*dt;m.vy+=(th*Math.cos(a)-1.62)*dt;m.x+=m.vx*dt;m.h+=m.vy*dt;m.fuel=Math.max(0,m.fuel-th*.3*dt);
  W.lander.position.set(m.x,Math.max(0,m.h),0);W.lander.rotation.z=-a;
  t=`Altitude ${m.h.toFixed(0)} m\nDown ${(-m.vy).toFixed(1)}  Side ${m.vx.toFixed(1)} m/s\nTo pad ${(-m.x).toFixed(0)} m\nTilt ${m.tilt.toFixed(0)}°  Thrust ${(m.thr*100).toFixed(0)}%\nFuel ${m.fuel.toFixed(0)}%\n${auto?'AUTOPILOT':'MANUAL'}`;
  if(m.h<=0){if(m.vy>-3&&Math.abs(m.vx)<2&&Math.abs(m.tilt)<10){W.lander.position.set(0,0,0);W.lander.rotation.z=0;go('surface')}else{Radio.say(...TALK.abort);go('entry');m.rescue=true}}
 ;return t};
