/* the planned capital — roundabout, grand avenues with junctions, signals and footpaths; bazaar, office, residential and garden districts; government quarter; space port; fingerprint-gated solar field */
(()=>{"use strict";
if(!window.DS_H||!window.DS3)return;
const H=DS_H,X=DS3,T=X.T,D=DS,S=()=>D.S,M3=X.M3,mesh=X.mesh,{mkSeg,label,tower,chhatri,haveli,gopuram,park,dome,gold,spr,tx,stambh,fleet}=H;
const B=(w,h,d,m,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z),C=(a,b,h,m,x,y,z,s)=>mesh(new T.CylinderGeometry(a,b,h,s||10),m,x,y,z),glow=(c,e)=>({emissive:c,emissiveIntensity:e||.5});
function shop(p){const g=new T.Group();g.add(B(12,4.5,9,M3(0xf2e4c8),0,2.25,0));[-4,0,4].forEach((x,i)=>{g.add(B(3.4,.3,2,M3([0xd23a3a,0x3a7ad2,0xf2b134][i]),x,3.6,5.2));g.add(B(3,2,.2,M3(0xffe9a8,glow(0xffb050,.6)),x,1.8,4.55))});g.add(B(12.4,.4,9.4,M3(p[2]),0,4.7,0));return g}
function apt(p,win){const g=new T.Group(),m=new T.MeshStandardMaterial({color:0xe8dcc8,map:tx(18),emissiveMap:tx(18),emissive:0xffd9a0,emissiveIntensity:.3,roughness:.8});win.push(m);g.add(B(10,18,9,m,0,9,0));for(let r=0;r<5;r++)[-1,1].forEach(s=>g.add(B(10.4,.3,1.6,M3(0xb8b0a0),0,3+r*3.2,s*5.2)));g.add(B(10.6,.5,9.6,M3(p[0]),0,18.2,0));return g}
function mansion(p){const g=new T.Group(),h=haveli(p);h.scale.setScalar(1.05);g.add(h);const hm=M3(0x2f8f4e,{roughness:1});[-8,8].forEach(z=>g.add(B(14,1.6,.8,hm,0,.8,z)));[-7,7].forEach(x=>g.add(B(.8,1.6,14,hm,x,.8,0)));[-1.6,1.6].forEach(x=>g.add(C(.3,.3,3,M3(0xe8dcc0),x,1.5,8.2)));for(let i=0;i<3;i++){const t=new T.Group();t.add(C(.2,.3,2,M3(0x5a3a22),0,1,0));t.add(mesh(new T.SphereGeometry(1.2,8,6),M3(0x2f8f4e),0,2.8,0));t.position.set(-5+i*5,0,6.5);g.add(t)}return g}
function house(){const g=new T.Group();g.add(B(6,3,6,M3(0xf2e4c8),0,1.5,0));const r=mesh(new T.ConeGeometry(4.6,2.4,4),M3(0xb5442a),0,4.2,0);r.rotation.y=.785;g.add(r);g.add(B(1,2,.15,M3(0x6a3a1a),0,1,3.05));g.add(B(1.2,1.2,.15,M3(0xffe9a8,glow(0xffb050,.5)),-1.8,1.8,3.05));return g}
function treasury(p){const g=new T.Group(),w=M3(0xf2efe6,{roughness:.5});g.add(B(16,1,13,w,0,.5,0));g.add(B(14,8,11,M3(0xd8c8a8),0,5,0));for(let i=-3;i<=3;i++)g.add(C(.45,.5,8,w,i*2,5,6.2));g.add(B(15,1,3,w,0,9.5,6.2));g.add(mesh(new T.SphereGeometry(4.2,24,12,0,6.283,0,1.57),gold(p[2]),0,9.5,0));g.add(C(.2,.2,3,gold(p[2]),0,15,0,6));const v=mesh(new T.CylinderGeometry(1.6,1.6,.4,20),M3(0xb8c0c8,{metalness:.9,roughness:.2}),0,4,5.6);v.rotation.x=Math.PI/2;g.add(v);g.add(spr(0,10,0,10,0xffd56b));return g}
function ministers(p){const g=new T.Group();[[-9,0],[0,-3],[9,0]].forEach(a=>{const m=mansion(p);m.scale.setScalar(.72);m.position.set(a[0],0,a[1]);g.add(m)});g.add(C(.1,.1,12,M3(0x888888),0,6,9,6));g.add(B(2.4,1.4,.1,M3(0xff9933,glow(0x331800,1)),1.3,11,9));return g}
function workers(){const g=new T.Group(),m=M3(0xe0d6c0,{roughness:.9});[[-6,-5],[6,-5],[-6,5],[6,5]].forEach(a=>{g.add(B(8,6,6,m,a[0],3,a[1]));g.add(B(8.4,.4,6.4,M3(0x8a5a2a),a[0],6.2,a[1]));for(let i=0;i<3;i++)g.add(B(1.2,1.2,.15,M3(0xffe9a8,glow(0xffb050,.4)),a[0]-2.4+i*2.4,3.5,a[1]+3.05))});return g}
function defence(){const g=new T.Group(),od=M3(0x4a5a3a,{roughness:.8,metalness:.2}),gr=M3(0x6a707a,{metalness:.5,roughness:.5});
 g.add(B(16,5,10,gr,-6,2.5,-4));g.add(B(16.4,.6,10.4,od,-6,5.2,-4));g.add(mesh(new T.SphereGeometry(2.6,16,10),M3(0xf4f4f6),8,4,-6));g.add(C(1.4,1.8,2.6,gr,8,1.3,-6));
 [-1,1].forEach(s=>{g.add(B(2.2,1,5,od,s*4,.9,6));for(let k=0;k<4;k++){const px=s*4+(k%2?.6:-.6),py=2.2+(k>1?.7:0),t=C(.28,.28,4,gr,px,py,6,8);t.rotation.x=-.9;g.add(t);const n=mesh(new T.ConeGeometry(.28,.8,8),M3(0xd23a3a),px,py+1.3,4.6);n.rotation.x=-.9;g.add(n)}});
 g.add(C(1.4,1.8,1,gr,-10,.5,8));g.add(B(2,1.2,2.4,od,-10,1.5,8));[-.35,.35].forEach(x=>{const b=C(.12,.12,5,gr,-10+x,1.7,10.4,8);b.rotation.x=Math.PI/2;g.add(b)});
 [-1,1].forEach(s=>{g.add(B(3.8,.9,1.9,od,12,.6,s*3));g.add(B(1.8,.8,1.5,od,12,1.4,s*3));const b=C(.1,.1,2.6,gr,13.6,1.5,s*3,6);b.rotation.z=Math.PI/2;g.add(b)});
 for(let i=0;i<3;i++)g.add(mesh(new T.OctahedronGeometry(.5),M3(0x66ffee,glow(0x2a8a6a,1)),-12+i*1.6,3+i*.4,10));
 [[-16,-11],[16,-11],[-16,11],[16,11]].forEach(a=>g.add(B(.6,3,.6,gr,a[0],1.5,a[1])));g.add(B(32,.4,.3,gr,0,2.8,-11));g.add(B(32,.4,.3,gr,0,2.8,11));g.add(B(1.6,8,1.6,od,16,4,-11));g.add(B(2.4,1.2,2.4,gr,16,8.6,-11));return g}
function rocketM(){const g=new T.Group(),w=M3(0xf4f4f4,{metalness:.3,roughness:.4});g.add(C(1.6,1.7,12,w,0,6.4,0,20));[[0xff9933,6.6],[0xffffff,7.1],[0x138808,7.6]].forEach(([c,y])=>g.add(C(1.64,1.64,.4,M3(c),0,y,0,20)));g.add(mesh(new T.ConeGeometry(1.6,3.6,20),M3(0xff9933,{metalness:.3}),0,14.2,0));
 for(let i=0;i<4;i++){const a=i*1.5708,f=B(.25,3,2.2,M3(0x138808),Math.cos(a)*1.9,2.4,Math.sin(a)*1.9);f.rotation.y=-a;g.add(f);const l=C(.1,.18,4.2,M3(0x888888),Math.cos(a)*2.9,1.2,Math.sin(a)*2.9,6);l.rotation.z=-Math.cos(a)*.35;l.rotation.x=Math.sin(a)*.35;g.add(l)}
 for(let k=0;k<4;k++)g.add(mesh(new T.SphereGeometry(.28,8,8),M3(0x59e7ff,glow(0x2a7a9a,1)),1.62,9+k*1.1,0));
 const fl=mesh(new T.ConeGeometry(1.2,5,12),new T.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.85}),0,-2.4,0);fl.rotation.x=Math.PI;fl.visible=false;g.add(fl);g.userData.fl=fl;return g}
function terminal(p){const g=new T.Group();g.add(B(12,7,34,M3(0xe8eef4,{metalness:.2}),0,3.5,0));g.add(B(12.4,8,34.4,M3(0x6fa8c9,{metalness:.6,roughness:.1,transparent:true,opacity:.5}),0,4,0));g.add(B(13,.6,35,M3(p[0]),0,8,0));for(let i=-2;i<=2;i++)g.add(C(.35,.4,6,M3(0xf2efe6),-6.6,3,i*6,8));g.add(spr(0,10,0,14,0x9ad8ff));return g}
function atc(){const g=new T.Group();g.add(C(1.6,2,16,M3(0xe8e8ee),0,8,0,14));g.add(C(3.4,2.6,3,M3(0x6fa8c9,{metalness:.7,roughness:.1}),0,17.5,0,16));g.add(C(.15,.15,6,M3(0x888888),0,21,0,5));g.add(spr(0,23,0,5,0xff3030));return g}
function agencyHQ(){const g=new T.Group(),w=M3(0xf2efe6,{roughness:.5});g.add(B(18,2,18,M3(0xcfc6b4),0,1,0));g.add(B(14,8,14,w,0,6,0));g.add(mesh(new T.SphereGeometry(5,24,12,0,6.283,0,1.57),M3(0xe8eef4,{metalness:.3}),0,10,0));[[-7,-7],[7,7]].forEach(a=>{g.add(C(.3,.4,6,M3(0xdddddd),a[0],5,a[1]));const b=mesh(new T.SphereGeometry(2.4,14,8,0,6.283,0,1.2),M3(0xf4f4f4,{side:T.DoubleSide}),a[0],9,a[1]);b.rotation.x=-.8;g.add(b)});g.add(B(5,.5,1,M3(0xff9933),0,3.5,7.1));g.add(spr(0,12,0,12,0x9ad8ff));return g}
window.DS_capital=(sc,pi,wl,pos,pal)=>{const p=S().planets[pi],sol=sc.userData.solid||(sc.userData.solid=[]),win=[],upd=[],marks=sc.userData.marks=[],roads=sc.userData.roads=[];let seed=pi*977+13;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const lev=Object.values(p.buildings).reduce((a,b)=>a+b,0),tier=Math.max(1,Math.min(4,Math.floor(1+p.population/30+lev*.08+(p.sustained?1:0)))),gy=(x,z)=>X.Hh(x,z);
 const put=(g,x,z,r,rot)=>{g.position.set(x,gy(x,z),z);g.rotation.y=rot||0;sc.add(g);if(r)sol.push({x,z,r})},sign=(t,x,z,h)=>{const lb=label(t);lb.position.set(x,gy(x,z)+(h||22),z);sc.add(lb)},mark=(k,name,x,z,icon,r,h)=>{marks.push({k,name,x,z,icon,r:r||8});sign(icon+" "+name,x,z,h||26)};
 /* road network with junctions */
 const segs=new Map(),seg0=mkSeg(sc,wl,segs),VR=[],HR=[];
 const road=(x0,z0,x1,z1,w)=>{roads.push({x0,z0,x1,z1,w});const L=Math.hypot(x1-x0,z1-z0),k=Math.max(1,Math.round(L/24));for(let i=0;i<k;i++)seg0(x0+(x1-x0)*i/k,z0+(z1-z0)*i/k,x0+(x1-x0)*(i+1)/k,z0+(z1-z0)*(i+1)/k,w)};
 const rv=(x,z0,z1,w)=>{VR.push({x,a:Math.min(z0,z1),b:Math.max(z0,z1),w});road(x,z0,x,z1,w)},rh=(z,x0,x1,w)=>{HR.push({z,a:Math.min(x0,x1),b:Math.max(x0,x1),w});road(x0,z,x1,z,w)};
 rv(0,-9,-42,12);rv(0,9,120,12);rh(0,-9,-105,14);rh(0,9,150,14);rh(-30,-150,150,10);rh(-100,-150,150,10);[30,60,90,120].forEach(z=>rh(z,-90,90,10));[-90,-60,-30,30,60,90].forEach(x=>rv(x,0,120,10));[-60,60].forEach(x=>rv(x,-30,-100,10));
 const rg=Math.max(gy(0,0),wl+.9);sc.add(C(9,9,.35,M3(0x2a2d33,{roughness:.9}),0,rg+.05,0,32));sc.add(C(5.6,5.6,.5,M3(0x3f8f4e,{roughness:1}),0,rg+.15,0,28));const stm=stambh(pal);stm.position.set(0,gy(0,0),0);sc.add(stm);sol.push({x:0,z:0,r:5});sign("☸ Rajdhani Chowk",0,0,30);
 const lt=[M3(0x22ff55,glow(0x22ff55,1)),M3(0xff2a2a,glow(0xff2a2a,1))],pm=M3(0x555555),dummy=new T.Object3D(),zs=[];
 VR.forEach(v=>HR.forEach(h=>{if(h.z<v.a-.1||h.z>v.b+.1||v.x<h.a-.1||v.x>h.b+.1)return;const x=v.x,z=h.z;if(Math.hypot(x,z)<12)return;const w=Math.max(v.w,h.w),y=Math.max(gy(x,z),wl+.9)+.07;sc.add(B(w+.4,.36,w+.4,M3(0x2a2d33,{roughness:.9}),x,y,z));
  [[-1,-1],[1,1],[-1,1],[1,-1]].forEach(([sx,sz])=>{const px=x+sx*(w/2+2.2),pz=z+sz*(w/2+2.2);sc.add(C(.12,.14,5,pm,px,y+2.5,pz,6));sc.add(mesh(new T.SphereGeometry(.45,8,6),lt[sx*sz>0?0:1],px,y+5.2,pz))});
  [[0,-1,v.a<z-.5,h.w],[0,1,v.b>z+.5,h.w],[-1,0,h.a<x-.5,v.w],[1,0,h.b>x+.5,v.w]].forEach(([dx,dz,ok,rw])=>{if(!ok)return;const n=Math.floor(rw/1.4),d=w/2+3.6;for(let j=0;j<n;j++){const o=(j-(n-1)/2)*1.4;zs.push([x+dx*d-dz*o,y+.2,z+dz*d+dx*o,dx!==0?0:Math.PI/2])}})}));
 if(zs.length){const zm=new T.InstancedMesh(new T.BoxGeometry(2.6,.05,.7),M3(0xf2efe6),zs.length);zs.forEach((a,i)=>{dummy.position.set(a[0],a[1],a[2]);dummy.rotation.set(0,a[3],0);dummy.updateMatrix();zm.setMatrixAt(i,dummy.matrix)});zm.userData.noShadow=1;sc.add(zm)}
 upd.push(t=>{const ph=Math.floor(t/6)%2;lt[0].color.setHex(ph?0xff2a2a:0x22ff55);lt[0].emissive.setHex(ph?0xff2a2a:0x22ff55);lt[1].color.setHex(ph?0x22ff55:0xff2a2a);lt[1].emissive.setHex(ph?0x22ff55:0xff2a2a)});
 fleet(sc,[...segs.values()],Math.min(34,segs.size),rnd,upd,wl);
 const wk=[];for(let k=0;k<10;k++){const r=roads[Math.floor(rnd()*roads.length)],pr=X.person([0xff9933,0x3a8fd6,0xe85a8a,0x74a84a,0xb0b8e8][k%5],k%2===1,false,{lite:1});pr.scale.setScalar(.9);sc.add(pr);wk.push({pr,r,u:rnd(),d:rnd()<.5?1:-1,side:(rnd()<.5?1:-1)*(r.w/2+1.6),L:Math.max(8,Math.hypot(r.x1-r.x0,r.z1-r.z0))})}
 upd.push((t,dt)=>wk.forEach((w,j)=>{w.u+=w.d*1.3*(dt||0)/w.L;if(w.u>1){w.u=1;w.d=-1}if(w.u<0){w.u=0;w.d=1}const r=w.r,dx=r.x1-r.x0,dz=r.z1-r.z0,L=Math.hypot(dx,dz)||1,x=r.x0+dx*w.u-dz/L*w.side,z=r.z0+dz*w.u+dx/L*w.side;w.pr.position.set(x,gy(x,z),z);w.pr.rotation.y=Math.atan2(dx*w.d,dz*w.d);X.anim(w.pr,t+j,1,false)}));
 /* districts south of the expressway */
 const rows=[[15,"shop","🛍 Bazaar Marg"],[45,"office","🏢 Office Complexes"],[75,"res","🏘 Residences & Officers' Mansions"],[105,"house","🏡 Garden Homes"]],cols=[-75,-45,-15,15,45,75];
 rows.forEach(([z,kind,nm],r)=>{if(tier<=r)return;sign(nm,0,z-7,24+r*4);cols.forEach((x,c)=>{if(gy(x,z)<wl+.6)return;let g,rr=7.5;if(kind==="shop")g=shop(pal);else if(kind==="office"){g=tower(pal,22+rnd()*16,8.5,win,c%2);g.add(B(12,3,12,M3(0xcfc6b4),0,1.5,0));rr=6.5}else if(kind==="res")g=(c===0||c===5)?mansion(pal):apt(pal,win);else g=house();put(g,x,z,rr,0)})});
 /* government quarter */
 mark("mahal","Rajdhani Mahal",pos[0],pos[1],"🏛",16,40);
 put(treasury(pal),-48,-66,10,Math.PI/2);mark("treasury","Royal Treasury",-48,-66,"💰",12,22);
 put(ministers(pal),48,-66,15,-Math.PI/2);mark("ministers","Ministers' Residence",48,-66,"🏛",16,22);
 [[-26,-36],[26,-36]].forEach(a=>put(park(pal),a[0],a[1],0,0));sign("🌳 Rajpath Gardens",0,-34,18);
 if(tier>=2){put(workers(),-48,-130,11,0);mark("workers","Workers' Quarters",-48,-130,"🏘",12,18);put(defence(),48,-130,17,0);mark("defence","Defence Quarters",48,-130,"🛡",19,26);put(park(pal),0,-128,0,0)}
 sign("⚡ Utility Zone",-105,-30,20);sign("🏠 Civic Zone",105,-30,20);
 /* Nalanda-inspired Mahagurukula campus: library, seminar court, laboratories and observatory */
 {const gx=-124,gz=104,gy0=gy(gx,gz),camp=new T.Group(),stone=M3(0xd9cfb9,{roughness:.82}),ivory=M3(0xf0e7d4,{roughness:.7}),roof=M3(0x9b4e32,{roughness:.8}),glass=M3(0x77b8ce,{metalness:.25,roughness:.2,transparent:true,opacity:.72});
  camp.add(B(52,.8,38,stone,0,.4,0));camp.add(B(24,10,18,ivory,0,5,0));camp.add(B(26,1.2,20,roof,0,10,0));
  [-18,18].forEach(x=>{camp.add(B(12,8,17,ivory,x,4.5,0));camp.add(B(13,1,18,roof,x,8.8,0));for(let z=-6;z<=6;z+=4)camp.add(C(.38,.42,7,stone,x+(x<0?6:-6),4,z,10))});
  camp.add(mesh(new T.CylinderGeometry(5,6,2,24),stone,0,11,0));camp.add(mesh(new T.SphereGeometry(5,24,14,0,6.283,0,1.55),roof,0,13,0));
  camp.add(B(18,5,10,glass,0,3,-14));camp.add(B(20,.8,12,roof,0,5.8,-14));
  const obs=new T.Group();obs.add(mesh(new T.CylinderGeometry(4,4,4,20),ivory,0,2,0));obs.add(mesh(new T.SphereGeometry(4.2,20,12,0,6.283,0,1.57),glass,0,4,0));obs.add(mesh(new T.TorusGeometry(2.4,.18,8,24),gold(pal[2]),0,4.5,0));obs.position.set(-17,0,16);camp.add(obs);
  camp.add(B(8,.25,26,M3(0x3f8f4e),17,.65,0));[-8,0,8].forEach(z=>{camp.add(C(.22,.25,2.8,M3(0x5a3a22),17,1.5,z));camp.add(mesh(new T.SphereGeometry(1.1,8,6),M3(0x3f9a5a),17,3,z))});
  put(camp,gx,gz,34,0);mark("gurukul","Mahagurukula — University Campus",gx,gz,"📚",24,30);sign("📚 Library · Research · Observatory",gx,gz+24,22);
 }
 /* space port */
 const px=140,pads=[[px+22,0],[px+22,-24],[px+22,24]].slice(0,tier>=3?3:tier>=2?2:1);
 put(terminal(pal),px-12,0,0,0);[-12,0,12].forEach(z=>sol.push({x:px-12,z,r:8}));put(atc(),px-12,-26,3,0);put(agencyHQ(),px-12,36,12,0);mark("spaceport","Space Port — Mission Control",px-12,0,"🚀",20,26);mark("agency","Space Agency HQ",px-12,36,"🛰",18,22);
 const rk=pads.map(a=>{const pd=new T.Group();pd.add(C(7,7,.3,M3(0x444a52),0,.15,0,28));pd.add(mesh(new T.TorusGeometry(5.5,.2,6,28),M3(0xf2efe6),0,.35,0)).rotation&&0;put(pd,a[0],a[1],0,0);const g=rocketM();put(g,a[0],a[1],0,0);return{g,y:0,st:"idle",t:8+rnd()*40,v:0,base:gy(a[0],a[1])+.3}});
 upd.push((t,dt)=>rk.forEach(r=>{r.t-=dt;const f=r.g.userData.fl;if(r.st==="idle"&&r.t<=0){r.st="count";r.t=4;f.visible=true}else if(r.st==="count"&&r.t<=0){r.st="up";r.v=0}else if(r.st==="up"){r.v+=dt*14;r.y+=r.v*dt;if(r.y>500){r.st="away";r.t=20+rnd()*30;r.g.visible=false}}else if(r.st==="away"&&r.t<=0){r.st="down";r.y=380;r.g.visible=true;f.visible=true}else if(r.st==="down"){r.y=Math.max(0,r.y-Math.max(6,r.y*.4)*dt);if(r.y<=0){r.st="idle";r.t=30+rnd()*50;f.visible=false}}
  if(f.visible)f.scale.set(1+Math.random()*.2,1+Math.random()*.4,1+Math.random()*.2);r.g.position.y=r.base+r.y}));
 if(tier>=2){put(defence(),px+5,78,17,Math.PI);mark("defence","Space Port Military Annex",px+5,78,"🛡",19,26)}
 /* solar field: fenced, fingerprint-gated */
 if(tier>=2){const fx0=-172,fx1=-108,fz=32,fy=gy(-140,0),fm=M3(0x8a8f98,{metalness:.5,roughness:.5});
  sc.add(B(64,3,.4,fm,-140,fy+1.5,-fz));sc.add(B(64,3,.4,fm,-140,fy+1.5,fz));sc.add(B(.4,3,64,fm,fx0,fy+1.5,0));sc.add(B(.4,3,27,fm,fx1,fy+1.5,-18.5));sc.add(B(.4,3,27,fm,fx1,fy+1.5,18.5));
  for(let x=fx0;x<=fx1;x+=4){sol.push({x,z:-fz,r:2.6});sol.push({x,z:fz,r:2.6})}for(let z=-fz;z<=fz;z+=4){sol.push({x:fx0,z,r:2.6});if(Math.abs(z)>6)sol.push({x:fx1,z,r:2.6})}
  const gs={x:fx1,z:0,r:6.5},dl=B(.5,3.2,5,M3(0xb8c0c8,{metalness:.7}),fx1,fy+1.6,-2.5),dr=B(.5,3.2,5,M3(0xb8c0c8,{metalness:.7}),fx1,fy+1.6,2.5);sc.add(dl);sc.add(dr);sol.push(gs);const gate=sc.userData.gate={open:false,until:0};
  sc.add(B(.6,2,.6,M3(0x20242c),fx1+2,fy+1,8));sc.add(B(.5,.8,.1,M3(0x66ffee,glow(0x66ffee,1.2)),fx1+1.7,fy+1.6,8));sc.add(spr(fx1+1.7,fy+1.6,8,3,0x66ffee));
  upd.push((t,dt)=>{if(gate.open&&Date.now()>gate.until)gate.open=false;const tg=gate.open?6.5:2.5;dl.position.z+=(-tg-dl.position.z)*Math.min(1,dt*3);dr.position.z+=(tg-dr.position.z)*Math.min(1,dt*3);const i=sol.indexOf(gs);if(gate.open&&i>=0)sol.splice(i,1);else if(!gate.open&&i<0)sol.push(gs)});
  const pn=new T.InstancedMesh(new T.BoxGeometry(4,.15,2.6),M3(0x1a3a8a,{metalness:.7,roughness:.25,emissive:0x0a2a6a,emissiveIntensity:.35}),88);let n=0;for(let r=0;r<8;r++)for(let c=0;c<11;c++){const x=-165+c*5,z=-26+r*7;dummy.position.set(x,fy+1.4,z);dummy.rotation.set(-.6,0,0);dummy.updateMatrix();pn.setMatrixAt(n++,dummy.matrix)}pn.userData.noShadow=0;sc.add(pn);
  sc.add(C(1,1.6,14,M3(0xe8e8ee),-140,fy+7,0,12));sc.add(mesh(new T.SphereGeometry(2,14,10),M3(0xffd56b,glow(0xffaa00,1.2)),-140,fy+15,0));sol.push({x:-140,z:0,r:3});
  const dy=S().story&&S().story.dyson;if(dy&&(dy.h>0||dy.done)){const bm=C(.7,.7,300,new T.MeshBasicMaterial({color:0xffe08a,transparent:true,opacity:.3,fog:false,depthWrite:false}),-140,fy+165,0,10);bm.userData.noShadow=1;sc.add(bm)}
  mark("gate","Solar Field — Royal & scientists only",fx1,0,"☀",12,18);sign("☀ Dyson Solar Field",-140,0,30);
  const sci=[0,1,2,3].map(k=>{const q=X.person(0xf4f4f6,k%2===1,false,{lite:1});q.position.set(-150+k*8,fy,-8+k*5);sc.add(q);return{q,tx:-150,tz:0,tm:0}});
  upd.push((t,dt)=>sci.forEach((s,j)=>{s.tm-=dt;if(s.tm<=0){s.tm=3+rnd()*4;s.tx=-165+rnd()*50;s.tz=-24+rnd()*48}const dx=s.tx-s.q.position.x,dz=s.tz-s.q.position.z,d=Math.hypot(dx,dz);let m=0;if(d>.4){m=1;s.q.position.x+=dx/d*dt*1.2;s.q.position.z+=dz/d*dt*1.2;s.q.rotation.y=Math.atan2(dx,dz)}X.anim(s.q,t+j,m,false)}))}
 return{win,update:(t,dt)=>upd.forEach(f=>f(t,dt)),rnd}};
})();
