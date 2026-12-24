/* Stable-resolution performance governor. Never dynamically lowers pixel density: that caused progressive blur. */
(()=>{"use strict";
const MAXV=Math.min(window.devicePixelRatio||1,1.5);let last=performance.now(),frame=0,idx=0;
function apply(){const R=window.DS_R;if(!R)return;R.setPixelRatio(MAXV);R.setSize(innerWidth,innerHeight,false)}
apply();addEventListener("resize",apply,{passive:true});
(function loop(){requestAnimationFrame(loop);const now=performance.now();last=now;if(document.visibilityState==="hidden"||!window.DS_R)return;
 /* Cull a modest batch only in the walk scene. Cache bounds; do not repeatedly rebuild geometry bounds. */
 if(++frame%6===0){const X=window.DS3,sc=X&&X.curScene(),st=X&&X.curSt();if(!sc||!st||!sc.userData.solid)return;const ch=sc.children,n=ch.length;if(n<180)return;const end=Math.min(n,idx+120);
  for(let i=idx;i<end;i++){const o=ch[i];if(!o||o.isLight||o.userData.noCull||o.userData.noShadow||!o.position)continue;let r=o.userData.cr;if(r==null){if(o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();r=o.geometry.boundingSphere?o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.z):12}else r=12;o.userData.cr=r}
   if(r>70)continue;const far=Math.hypot(o.position.x-st.x,o.position.z-st.z)-r>172;if(far&&o.visible){o.visible=false;o.userData._cul=1}else if(!far&&o.userData._cul){o.visible=true;o.userData._cul=0}}
  idx=end>=n?0:end}
})();
})();
