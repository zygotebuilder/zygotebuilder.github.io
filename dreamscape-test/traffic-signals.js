/* traffic-signals.js — real traffic control for the city: junctions are found on the road grid, each gets signal poles whose lamps
   cycle green, yellow and red, and the city's vehicles stop at a red light and move on green. Pedestrians (street-life.js) use the same
   signals, so they cross only when it is safe. Signals are installed with the approved city plan. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,mesh=X.mesh,M3=X.M3,hab=pi=>!window.DS_hab||DS_hab(pi);
const CYC=18;let J=[],lamps=[];
const now=()=>performance.now()/1000;
/* x-axis traffic is green for 7.5s, yellow 1.5s, red for the rest; z-axis traffic is the opposite phase */
function state(j,t){const u=(((t||now())+j.off)%CYC+CYC)%CYC;return[u<7.5?"g":u<9?"y":"r",u>=9&&u<16.5?"g":u>=16.5?"y":"r"]}
window.DS_signalState=state;window.DS_junctions=()=>J;
/* vehicles ask before moving: they hold when a red or yellow light is just ahead of them */
window.DS_trafficHold=(x,z,dx,dz)=>{if(!J.length)return false;const ax=Math.abs(dx)>Math.abs(dz)?0:1,t=now();for(let i=0;i<J.length;i++){const j=J[i],ex=j.x-x,ez=j.z-z,ahead=ex*dx+ez*dz;if(ahead<3||ahead>11)continue;if(Math.abs(-ex*dz+ez*dx)>6)continue;if(state(j,t)[ax]!=="g")return true}return false};
function junctions(roads){const Hs=roads.filter(r=>Math.abs(r.z0-r.z1)<.5&&r.w>=8&&r.w<24),Vs=roads.filter(r=>Math.abs(r.x0-r.x1)<.5&&r.w>=8&&r.w<24),out=[],seen=new Set();
 Hs.forEach(h=>Vs.forEach(v=>{const x=v.x0,z=h.z0;if(x<Math.min(h.x0,h.x1)-1||x>Math.max(h.x0,h.x1)+1||z<Math.min(v.z0,v.z1)-1||z>Math.max(v.z0,v.z1)+1)return;const k=Math.round(x/4)+","+Math.round(z/4);if(seen.has(k))return;seen.add(k);if(Math.hypot(x,z)<20)return;out.push({x,z,w:Math.max(h.w,v.w),off:Math.abs(x*7+z*13)%CYC})}));
 return out.sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z)).slice(0,26)}
function install(sc){J=junctions(sc.userData.roads||[]);lamps=[];const dark=M3(0x1c1f26),pole=M3(0x555a62);
 J.forEach(j=>{[[1,1],[-1,-1]].forEach(q=>{const px=j.x+q[0]*(j.w/2+1.8),pz=j.z+q[1]*(j.w/2+1.8),y=X.Hh(px,pz),g=new T.Group();g.position.set(px,y,pz);
  g.add(mesh(new T.CylinderGeometry(.11,.14,5,6),pole,0,2.5,0));g.add(mesh(new T.BoxGeometry(.8,1.6,.8),dark,0,5.4,0));
  const lx=new T.Mesh(new T.SphereGeometry(.26,8,6),new T.MeshBasicMaterial({color:0x22ff66})),lz=new T.Mesh(new T.SphereGeometry(.26,8,6),new T.MeshBasicMaterial({color:0xff3322}));
  lx.position.set(-q[0]*.45,5.6,0);lz.position.set(0,5.6,-q[1]*.45);g.add(lx,lz);sc.add(g);lamps.push({j,lx,lz,sx:"",sz:""})})});
 sc.userData.signals=1}
const COL={g:0x22ff66,y:0xffc21a,r:0xff3322};
(function tick(){requestAnimationFrame(tick);const sc=X.curScene();if(!sc||!sc.userData.signals)return;const t=now();lamps.forEach(l=>{const s=state(l.j,t);if(s[0]!==l.sx){l.sx=s[0];l.lx.material.color.setHex(COL[s[0]])}if(s[1]!==l.sz){l.sz=s[1];l.lz.material.color.setHex(COL[s[1]])}})})();
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.solid||!sc.userData.marks||!sc.userData.hw||sc.userData.signals||s.view!=="world"||s.visit)return;if(!hab(s.selectedPlanet))return;try{install(sc)}catch(e){console.error("traffic-signals",e)}},1100);
})();
