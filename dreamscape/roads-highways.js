/* roads-highways.js — builds the approved city plan's road network on the level plateau: a ring expressway (barriers, lamps, gantry signs),
   highways with a green median, service roads beside each of them and roadside bazaars facing the service roads. Everything is flush with
   the ground and keeps clear of water, shores and existing buildings. */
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
const roadMat=(kind,L)=>{const t=roadTex(kind).clone();t.needsUpdate=true;t.repeat.set(L/22,1);return new T.MeshStandardMaterial({map:t,roughness:.92})};
const NAMES=["Chai & Sweets","Book Bazaar","Spice Mart","Textiles","Hardware","Pharmacy","Cycle Works","Fruit Mart","Electronics","Toy Shop","Bakery","Sari House"],COLS=[0xf2b134,0xe0b890,0xd98a6a,0xa8c8e0,0xc8d8a0,0xe8c8d8];
function build(sc,pi){const s=S(),plan=window.DS_cityPlan?DS_cityPlan(pi):{ring:1,arms:4,inner:0,shop:1},wl=-2+s.planets[pi].water*.017,sol=sc.userData.solid,roads=sc.userData.roads||(sc.userData.roads=[]),marks=sc.userData.marks;
 const H=X.Hh,LBL=t=>{const l=DS_H.label(t);l.scale.multiplyScalar(.3);return l},shops=[];let nShop=0,nMark=0;
 const ext=Math.max(60,...sol.filter(o=>Math.hypot(o.x,o.z)<110).map(o=>Math.hypot(o.x,o.z)+o.r)),R=Math.min(112,Math.max(92,ext+24));
 const clear=(x,z,m)=>H(x,z)>=wl+1.1&&!sol.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+m);
 function seg(x0,z0,x1,z1,kind,gi){const w=kind==="exp"?24:20,L=Math.hypot(x1-x0,z1-z0),mx=(x0+x1)/2,mz=(z0+z1)/2,hd=Math.atan2(z1-z0,x1-x0),hw=w/2;
  if(Math.hypot(mx,mz)<17||!clear(mx,mz,hw+2)||!clear(x0,z0,hw)||!clear(x1,z1,hw))return false;
  const y=H(mx,mz),g=new T.Group();g.position.set(mx,y,mz);g.rotation.y=-hd;const add=(geo,m,px,py,pz)=>{g.add(mesh(geo,m,px,py,pz))},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
  add(B(L+.4,.12,w),roadMat(kind,L),0,0,0);
  if(kind==="exp"){add(B(L,.8,.6),mt(0xbdbdbd),0,.4,0);[-1,1].forEach(q=>add(B(L,.9,.35),mt(0xb0b0b0),0,.45,q*(hw+.2)))}
  else{add(B(L,.35,1.6),mt(0x5f8a52),0,.17,0);[-1,1].forEach(q=>add(B(L,.4,.12),mt(0x9aa0a8),0,.5,q*(hw+.2)))}
  add(new T.CylinderGeometry(.13,.15,7,6),mt(0x555a62),0,3.5,0);[-1,1].forEach(q=>add(new T.SphereGeometry(.34,8,6),mt(0xfff2c0,{emissive:0xffe9a0,emissiveIntensity:1.2}),0,7.1,q*1.1));
  if(kind==="exp"&&gi%6===0){[-1,1].forEach(q=>add(new T.CylinderGeometry(.28,.3,7.5,8),mt(0x4a4a55),0,3.7,q*(hw+1)));add(B(.5,.6,w+2.4),mt(0x4a4a55),0,7.6,0);const lb=LBL("EXPRESSWAY");lb.position.set(0,9.2,0);g.add(lb)}
  [-1,1].forEach(q=>add(B(L+.4,.1,8),roadMat("svc",L),0,-.01,q*(hw+6)));
  sc.add(g);roads.push({x0,z0,x1,z1,w});roads.push({x0:x0-Math.sin(hd)*(hw+6),z0:z0+Math.cos(hd)*(hw+6),x1:x1-Math.sin(hd)*(hw+6),z1:z1+Math.cos(hd)*(hw+6),w:8});roads.push({x0:x0+Math.sin(hd)*(hw+6),z0:z0-Math.cos(hd)*(hw+6),x1:x1+Math.sin(hd)*(hw+6),z1:z1-Math.cos(hd)*(hw+6),w:8});
  /* bazaars on both sides, facing the service roads */
  const ux=Math.cos(hd),uz=Math.sin(hd),nx=-uz,nz=ux,step=Math.max(11,Math.round(13/Math.max(.4,plan.shop)));
  for(let t=-L/2+6;t<=L/2-5&&nShop<110;t+=step)[-1,1].forEach(q=>{const sx=mx+ux*t+nx*q*(hw+15.5),sz=mz+uz*t+nz*q*(hw+15.5);
   if(!clear(sx,sz,6)||shops.some(p=>Math.hypot(p[0]-sx,p[1]-sz)<9)||Math.hypot(sx,sz)<22)return;shops.push([sx,sz]);shop(sx,sz,Math.atan2(-nx*q,-nz*q),nShop++)});
  return true}
 function shop(x,z,yaw,i){const g=new T.Group(),y=H(x,z),col=COLS[i%COLS.length];g.position.set(x,y,z);g.rotation.y=yaw;const B=(a,b,c)=>new T.BoxGeometry(a,b,c);
  g.add(mesh(B(9,5.4,6.4),mt(col),0,2.7,0));g.add(mesh(B(9.6,.5,7),mt(0x7a5a44),0,5.65,0));const aw=mesh(B(9.4,.25,2.4),mt([0xd23a3a,0x2f8f4e,0xff9933][i%3]),0,4,3.9);aw.rotation.x=.3;g.add(aw);
  g.add(mesh(B(1.7,3,.2),mt(0x3a2a1a),0,1.5,3.22));[-1,1].forEach(q=>g.add(mesh(B(2.2,1.6,.12),mt(0xffe9a8,{emissive:0xffd070,emissiveIntensity:.7}),q*2.9,2.5,3.22)));
  if(i%3===0){const l=LBL(NAMES[i%NAMES.length]);l.position.set(x,y+7.2,z);sc.add(l)}
  sc.add(g);sol.push({x,z,r:5});if(marks&&nMark<8&&i%11===2){nMark++;marks.push({k:"shop",name:"Roadside Bazaar — "+NAMES[i%NAMES.length],x,z,icon:"🛍",r:8})}}
 const poly=(pts,kind)=>{let gi=0;for(let i=0;i<pts.length-1;i++)seg(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],kind,gi++)};
 const circle=(r,n)=>{const p=[];for(let i=0;i<=n;i++){const a=i*6.2832/n;p.push([Math.cos(a)*r,Math.sin(a)*r])}return p};
 const line=(a,b,n,r0)=>{const p=[];for(let i=0;i<=n;i++)p.push([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);return p};
 if(plan.ring)poly(circle(R,Math.round(2*Math.PI*R/22)),"exp");
 if(plan.inner)poly(circle(R*.66,Math.round(2*Math.PI*R*.66/22)),"hwy");
 const edge=(a)=>{const dx=Math.cos(a),dz=Math.sin(a),k=Math.min(dx?(160/Math.abs(dx)):1e9,dz?(118/Math.abs(dz)):1e9);return[dx*Math.min(k,170),dz*Math.min(k,170)]};
 const arms=plan.arms===2?[0,Math.PI]:Array.from({length:plan.arms},(_,i)=>i*6.2832/plan.arms+(plan.arms===8?.3927:0));
 arms.forEach(a=>{const e=edge(a),L=Math.hypot(e[0],e[1]);if(L>R+20)poly(line([Math.cos(a)*(R+12),Math.sin(a)*(R+12)],e,Math.max(2,Math.round((L-R-12)/22)),0),"hwy")})}
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.solid||!sc.userData.marks||sc.userData.hw||s.view!=="world"||s.visit)return;const pi=s.selectedPlanet;if(!hab(pi))return;
 sc.userData.hw=1;try{build(sc,pi)}catch(e){console.error("roads-highways",e)}},900);
})();
