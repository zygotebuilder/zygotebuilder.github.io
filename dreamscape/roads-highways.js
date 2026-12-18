/* roads-highways.js — the approved city plan's road network, laid on the level plateau and aligned to the city grid:
   a square ring expressway, highway arms along the axes (and diagonals for the radial plan), a service road beside each,
   roadside bazaars, optional green belts and gateway arches (Architect projects), and vehicles running on the expressway.
   Everything is flush with the ground and keeps clear of water, shores and existing buildings. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,mesh=X.mesh,M3=X.M3,hab=pi=>!window.DS_hab||DS_hab(pi);
const TX={},MC={};
const mt=(c,o)=>{const k=c+JSON.stringify(o||{});return MC[k]||(MC[k]=M3(c,o))};
function roadTex(kind){if(TX[kind])return TX[kind];const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d");
 x.fillStyle=kind==="svc"?"#4b4e56":kind==="exp"?"#23262c":"#2c2f36";x.fillRect(0,0,256,128);for(let i=0;i<260;i++){x.fillStyle="rgba(255,255,255,"+Math.random()*.04+")";x.fillRect(Math.random()*256,Math.random()*128,2,1)}
 x.fillStyle=kind==="svc"?"#e8e8e8":"#f2d34a";x.fillRect(0,4,256,4);x.fillRect(0,120,256,4);
 if(kind!=="svc"){x.fillStyle="#ffffff";[34,94].forEach(y=>{x.fillRect(0,y-2,120,4)})}
 const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.anisotropy=4;return TX[kind]=t}
const roadMat=(kind,L)=>{const t=roadTex(kind).clone();t.needsUpdate=true;t.repeat.set(L/22,1);return new T.MeshStandardMaterial({map:t,roughness:.92,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};
const NAMES=["Chai & Sweets","Book Bazaar","Spice Mart","Textiles","Hardware","Pharmacy","Cycle Works","Fruit Mart","Electronics","Toy Shop","Bakery","Sari House"],COLS=[0xf2b134,0xe0b890,0xd98a6a,0xa8c8e0,0xc8d8a0,0xe8c8d8];
function build(sc,pi){const s=S(),plan=window.DS_cityPlan?DS_cityPlan(pi):{ring:1,arms:4,inner:0,shop:1},proj=s.archProj||{},wl=-2+s.planets[pi].water*.017,sol=sc.userData.solid,roads=sc.userData.roads||(sc.userData.roads=[]),marks=sc.userData.marks;
 const H=X.Hh,LBL=t=>{const l=DS_H.label(t);l.scale.multiplyScalar(.3);return l},shops=[],armLines=[],edges=[];let nShop=0,nMark=0;
 const ext=Math.max(60,...sol.filter(o=>Math.hypot(o.x,o.z)<110).map(o=>Math.hypot(o.x,o.z)+o.r)),R=Math.min(108,Math.max(88,Math.ceil((ext+22)/4)*4));sc.userData.ringS=R;
 const clear=(x,z,m)=>H(x,z)>=wl+1.1&&!sol.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+m);
 const dseg=(x,z,a)=>{const dx=a[2]-a[0],dz=a[3]-a[1],l=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l));return Math.hypot(x-a[0]-dx*u,z-a[1]-dz*u)};
 function seg(x0,z0,x1,z1,kind,gi,tag){const w=kind==="exp"?24:20,L=Math.hypot(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2,hd=Math.atan2(z1-z0,x1-x0),hw=w/2;
  if(Math.hypot(mx,mz)<17||!clear(mx,mz,hw+2)||!clear(x0,z0,hw)||!clear(x1,z1,hw))return false;
  const y=H(mx,mz),g=new T.Group();g.position.set(mx,y,mz);g.rotation.y=-hd;const add=(geo,m,px,py,pz)=>{g.add(mesh(geo,m,px,py,pz))},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
  add(B(L+.4,.12,w),roadMat(kind,L),0,0,0);
  if(kind==="exp"){add(B(L,.8,.6),mt(0xbdbdbd),0,.4,0);[-1,1].forEach(q=>add(B(L,.9,.35),mt(0xb0b0b0),0,.45,q*(hw+.2)))}
  else{add(B(L,.35,1.6),mt(0x5f8a52),0,.17,0);[-1,1].forEach(q=>add(B(L,.4,.12),mt(0x9aa0a8),0,.5,q*(hw+.2)))}
  add(new T.CylinderGeometry(.13,.15,7,6),mt(0x555a62),0,3.5,0);[-1,1].forEach(q=>add(new T.SphereGeometry(.34,8,6),mt(0xfff2c0,{emissive:0xffe9a0,emissiveIntensity:1.2}),0,7.1,q*1.1));
  if(kind==="exp"&&gi%6===0){[-1,1].forEach(q=>add(new T.CylinderGeometry(.28,.3,7.5,8),mt(0x4a4a55),0,3.7,q*(hw+1)));add(B(.5,.6,w+2.4),mt(0x4a4a55),0,7.6,0);const lb=LBL("EXPRESSWAY");lb.position.set(0,9.2,0);g.add(lb)}
  [-1,1].forEach(q=>add(B(L+.4,.1,8),roadMat("svc",L),0,-.01,q*(hw+6)));
  sc.add(g);const ux=Math.cos(hd),uz=Math.sin(hd),nx=-uz,nz=ux;roads.push({x0,z0,x1,z1,w,hw:1});[-1,1].forEach(q=>roads.push({x0:x0+nx*q*(hw+6),z0:z0+nz*q*(hw+6),x1:x1+nx*q*(hw+6),z1:z1+nz*q*(hw+6),w:8,hw:1}));
  if(tag)tag.push(1);
  const step=Math.max(11,Math.round(13/Math.max(.4,plan.shop)));
  if(proj.grn)for(let t=-L/2+4;t<=L/2-3;t+=11)[-1,1].forEach(q=>{const tx=mx+ux*t+nx*q*(hw+11),tz=mz+uz*t+nz*q*(hw+11);if(!clear(tx,tz,2))return;const ty=H(tx,tz),tg=new T.Group(),tm=window.DS_assets&&DS_assets.make(Math.random()<.5?"tree_neem":"tree_banyan");tg.position.set(tx,ty,tz);if(tm)tg.add(tm);else{tg.add(mesh(new T.CylinderGeometry(.22,.3,2.6,6),mt(0x6a4a2a),0,1.3,0));tg.add(mesh(new T.SphereGeometry(1.7,8,6),mt(0x2f8f4e),0,3.6,0))}sc.add(tg)});
  for(let t=-L/2+6;t<=L/2-5&&nShop<110;t+=step)[-1,1].forEach(q=>{const sx=mx+ux*t+nx*q*(hw+15.5),sz=mz+uz*t+nz*q*(hw+15.5);
   if(!clear(sx,sz,6)||shops.some(p=>Math.hypot(p[0]-sx,p[1]-sz)<9)||Math.hypot(sx,sz)<22||armLines.some(a=>dseg(sx,sz,a)<22))return;shops.push([sx,sz]);shop(sx,sz,Math.atan2(-nx*q,-nz*q),nShop++)});
  return true}
 function shop(x,z,yaw,i){const g=new T.Group(),y=H(x,z),col=COLS[i%COLS.length],ga=window.DS_assets&&DS_assets.make("shop_"+(i%3+1));g.position.set(x,y,z);g.rotation.y=yaw;const B=(a,b,c)=>new T.BoxGeometry(a,b,c);
  if(ga)g.add(ga);else{g.add(mesh(B(9,5.4,6.4),mt(col),0,2.7,0));g.add(mesh(B(9.6,.5,7),mt(0x7a5a44),0,5.65,0));const aw=mesh(B(9.4,.25,2.4),mt([0xd23a3a,0x2f8f4e,0xff9933][i%3]),0,4,3.9);aw.rotation.x=.3;g.add(aw);
  g.add(mesh(B(1.7,3,.2),mt(0x3a2a1a),0,1.5,3.22));[-1,1].forEach(q=>g.add(mesh(B(2.2,1.6,.12),mt(0xffe9a8,{emissive:0xffd070,emissiveIntensity:.7}),q*2.9,2.5,3.22)))}
  if(i%3===0){const l=LBL(NAMES[i%NAMES.length]);l.position.set(x,y+7.2,z);sc.add(l)}
  sc.add(g);sol.push({x,z,r:5});if(marks&&nMark<8&&i%11===2){nMark++;marks.push({k:"shop",name:"Roadside Bazaar — "+NAMES[i%NAMES.length],x,z,icon:"🛍",r:8})}}
 const pieces=(a,b,len)=>{const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/len)),p=[];for(let i=0;i<=n;i++)p.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return p};
 const poly=(pts,kind,tag)=>{let gi=0;for(let i=0;i<pts.length-1;i++)seg(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],kind,gi++,tag)};
 /* 1. arms first, so bazaars keep clear of them: along the axes, plus diagonals for the radial plan */
 const lim=(dx,dz)=>Math.min(dx?(158/Math.abs(dx)):1e9,dz?(116/Math.abs(dz)):1e9),arms=[];
 if(plan.arms>=2)arms.push([1,0],[-1,0]);if(plan.arms>=4)arms.push([0,1],[0,-1]);if(plan.arms>=8)[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(d=>arms.push(d));
 arms.forEach(d=>{const diag=d[0]&&d[1],start=diag?[d[0]*R,d[1]*R]:[d[0]*(R+12),d[1]*(R+12)],k=diag?Math.min(158-R,116-R):lim(d[0],d[1])-(R+12),end=diag?[start[0]+d[0]*k,start[1]+d[1]*k]:[d[0]*(R+12+k),d[1]*(R+12+k)];
  if(k>20){armLines.push([start[0],start[1],end[0],end[1]]);const tag=[];poly(pieces(start,end,22),"hwy",tag);
   if(proj.gate&&!diag&&tag.length){const gx=end[0],gz=end[1],gy=H(gx,gz),ag=new T.Group();ag.position.set(gx,gy,gz);ag.rotation.y=d[0]?0:Math.PI/2;[-1,1].forEach(q=>ag.add(mesh(new T.CylinderGeometry(.9,1.1,10,10),mt(0xe8dcc0),0,5,q*13)));ag.add(mesh(new T.BoxGeometry(1.4,1.6,30),mt(0xb5533a),0,10.4,0));ag.add(mesh(new T.SphereGeometry(1.6,10,8),mt(0xffd56b,{metalness:.7}),0,12.2,0));const lb=LBL("Welcome to "+D.PLANETS[pi].n);lb.position.set(gx,gy+14.5,gz);sc.add(lb);sc.add(ag)}}});
 /* 2. the ring expressway: a square aligned to the grid, with corner pads */
 const ring=(r,kind)=>{const c=[[r,-r],[r,r],[-r,r],[-r,-r],[r,-r]];for(let i=0;i<4;i++){const p=pieces(c[i],c[i+1],22),ok=[];for(let k=0;k<p.length-1;k++)ok.push(seg(p[k][0],p[k][1],p[k+1][0],p[k+1][1],kind,k,null));if(kind==="exp"){let s0=-1;for(let k=0;k<=ok.length;k++){if(k<ok.length&&ok[k]){if(s0<0)s0=k}else{if(s0>=0&&k-s0>=3)edges.push([p[s0],p[k]]);s0=-1}}}}
  const w=kind==="exp"?24:20;c.slice(0,4).forEach(q=>{if(clear(q[0],q[1],w/2+2))sc.add(mesh(new T.BoxGeometry(w,.12,w),mt(kind==="exp"?0x23262c:0x2c2f36),q[0],H(q[0],q[1]),q[1]))})};
 if(plan.ring)ring(R,"exp");if(plan.inner)ring(Math.round(R*.62/4)*4,"hwy");
 /* 3. vehicles on the expressway: they keep to their lanes on every fully built side */
 const cars=[];edges.forEach((e,ei)=>{const dx=e[1][0]-e[0][0],dz=e[1][1]-e[0][1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L;for(let k=0;k<6;k++){const dir=k%2?1:-1,g=new T.Group(),col=[0xd23a3a,0x3a7ad2,0xf2b134,0xeeeeee,0x4aa84a][(k+ei)%5];g.add(mesh(new T.BoxGeometry(2.6,.9,1.3),mt(col,{metalness:.5}),0,.7,0));g.add(mesh(new T.BoxGeometry(1.3,.6,1.2),mt(0x1a2433,{metalness:.6}),-.1,1.35,0));sc.add(g);cars.push({g,e,ux,uz,L,dir,u:Math.random(),sp:(11+Math.random()*6)/L,lane:dir*(k<2?3.6:7.6)})}});
 if(cars.length)sc.userData.ringCars=cars}
(function drive(){requestAnimationFrame(drive);const sc=X.curScene();if(!sc||!sc.userData.ringCars)return;const now=performance.now()/1000,dt=Math.min(.05,now-(drive.t||now));drive.t=now;
 sc.userData.ringCars.forEach(c=>{c.u+=c.dir*c.sp*dt;if(c.u>1)c.u-=1;if(c.u<0)c.u+=1;const x=c.e[0][0]+c.ux*c.L*c.u-c.uz*c.lane,z=c.e[0][1]+c.uz*c.L*c.u+c.ux*c.lane;c.g.position.set(x,X.Hh(x,z)+.06,z);c.g.rotation.y=-Math.atan2(c.uz*c.dir,c.ux*c.dir)})})();
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.solid||!sc.userData.marks||sc.userData.hw||s.view!=="world"||s.visit)return;const pi=s.selectedPlanet;if(!hab(pi)||(s.cont&&s.cont[pi]))return;
 sc.userData.hw=1;try{build(sc,pi)}catch(e){console.error("roads-highways",e)}},900);
})();
