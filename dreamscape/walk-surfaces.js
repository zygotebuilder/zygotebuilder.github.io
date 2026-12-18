/* walk-surfaces.js — the ruler walks ON the city: road slabs, raised footpaths (kerbs) and, with the other modules,
   plinths and steps. This adds the road and kerb heights to the walking surfaces; walls and anything taller than a
   step (about 0.6 m) still stop the ruler, so nobody walks through a building. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const X=DS3;
function roadFloor(roads){return(x,z)=>{let h=null;for(let i=0;i<roads.length;i++){const r=roads[i],dx=r.x1-r.x0,dz=r.z1-r.z0,l=dx*dx+dz*dz;if(!l)continue;const u=((x-r.x0)*dx+(z-r.z0)*dz)/l;if(u<0||u>1)continue;
  const d=Math.hypot(x-r.x0-dx*u,z-r.z0-dz*u),hw=r.w/2;if(d<=hw){const v=r.hw?.06:.03;if(h==null||v>h)h=v}else if(!r.hw&&d<=hw+1.6){if(h==null||.2>h)h=.2}}
  return h==null?null:X.Hh(x,z)+h}}
setInterval(()=>{const sc=X.curScene();if(!sc||!sc.userData.floors||!sc.userData.roads||sc.userData.roadFloor)return;sc.userData.roadFloor=1;sc.userData.floors.push(roadFloor(sc.userData.roads))},700);
})();
