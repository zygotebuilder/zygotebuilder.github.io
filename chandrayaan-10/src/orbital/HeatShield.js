/* Lunar-return entry: plasma, heat-shield ablation, comms blackout, parachutes */
const cap=new T.Group();scene.add(cap);cap.visible=false;
const sMat=glow(0x5a4636),dome=(r,a,c,o)=>{const q=new T.Mesh(new T.SphereGeometry(r,32,12,0,6.3,0,a),c);q.position.y=3.49;q.rotation.x=Math.PI;cap.add(q);return q};
mesh(new T.CylinderGeometry(.6,2,2.2,32),0xd7dbe0,cap).castShadow=true;mesh(new T.CylinderGeometry(.62,.62,.2,16),0x777d85,cap,0,1.2);
const shieldMesh=dome(5,.41,sMat),plasma=dome(7,.6,new T.MeshBasicMaterial({color:0xff8a30,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));plasma.position.y=5;
const core=dome(5.8,.45,new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));core.position.y=4.3;
const chute=new T.Group();cap.add(chute);{const c=new T.Mesh(new T.SphereGeometry(8,32,12,0,6.3,0,1.15),new T.MeshStandardMaterial({color:0xff8a2a,side:T.DoubleSide}));c.position.y=22;chute.add(c);
 for(let i=0;i<8;i++){const a=i/8*6.3;chute.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(Math.cos(a)*1.2,1.2,Math.sin(a)*1.2),new T.Vector3(Math.cos(a)*7.2,25,Math.sin(a)*7.2)]),new T.LineBasicMaterial({color:0xeeeeee})))}}
chute.visible=false;
const wp=new Float32Array(900),wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(wp,3));
const wake=new T.Points(wg,new T.PointsMaterial({color:0xffaa55,size:.003,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));wake.frustumCulled=false;cap.add(wake);
let entryAngle=6.5;Object.assign(TALK,{blaze:[['MCC','Entry interface. Heat shield forward. See you on the other side of the blackout.']],
 clear:[['MCC','Signal acquired. Drogues out. Main parachutes deployed.'],['B','Three good chutes. Beautiful.']]});
ENTER.entry=()=>[3,6.5,10].forEach(a=>btn('Enter at '+a+'°',()=>{entryAngle=a;go('blaze')}));
ENTER.blaze=()=>{inside=false;m.ab=0;m.said=0;cap.visible=true;cap.scale.setScalar(.01);Radio.q.length=0};
UPDATE.blaze=dt=>{const f=Math.min(1,m.t/22),a=entryAngle,I=Math.max(0,1-Math.abs(f-.38)*3.2)*a/6.5,alt=f<.7?120-95*(f/.7)**.8:25-15*(f-.7)/.3;
 m.I=I;m.f=f;s.h=alt*1000;m.ab=Math.min(100,m.ab+I*dt*5.5*a/6.5);const dark=I>.3&&f<.75;
 if(a<5&&f>.45)return end('Skipped off the atmosphere: the angle was too shallow. Too gentle an entry bounces the capsule back into space.');
 if(a>8&&m.ab>45)return end('Heat shield burned through: the angle was too steep. Steeper entry means more heat and crushing g-forces.');
 if(f>.62&&!m.said){m.said=1;Radio.say(...TALK.clear)}if(f>=1)return go('splash');
 return `Entry ${a}° · ${alt.toFixed(0)} km\nSpeed ${(11*(1-f*.97)).toFixed(1)} km/s · ${(I*a*.9).toFixed(1)} g\nShield ${Math.round(150+2650*Math.min(1,I*1.1))}°C · ablated ${m.ab.toFixed(0)}%\n${dark?'COMMS BLACKOUT: ionised gas blocks radio':'Radio clear'}\n${f>.7?'PARACHUTES OPEN':'Heat shield forward'}`};
VIEW.blaze=()=>{W.rocket.visible=W.ground.visible=cm.visible=eagle.visible=false;const I=m.I||0,f=m.f||0,k=Math.max(0,Math.min(1,(f-.7)*12));
 cap.rotation.z=-.5*(1-k);plasma.material.opacity=I*1.1;core.material.opacity=I*.8;bags.forEach(b=>b.visible=false);sMat.emissive.setRGB(I*.9,I*.3,I*.04);sMat.color.setHex(0x5a4636).lerp(new T.Color(0x120c08),(m.ab||0)/60);
 chute.visible=k>0;chute.scale.setScalar(.1+.9*k);
 for(let i=0;i<300;i++){const q=(i/300+performance.now()/700)%1;wp.set([(Math.random()-.5)*q*9,2+q*16,(Math.random()-.5)*q*9],i*3)}wg.attributes.position.needsUpdate=true;wake.visible=I>.05;
 const r=.2+.25*k,an=m.t*.12;C.position.set(Math.cos(an)*r,.03+.05*k,Math.sin(an)*r);C.lookAt(0,.02+.08*k,0)};
setInterval(()=>{air.visible=s.h>110000||phase==='coast'},200);
