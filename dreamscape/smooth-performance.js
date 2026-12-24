/* smooth-performance.js — keeps the game fluid on every device: the picture resolution adapts to the frame rate (down when it stutters,
   back up when there is headroom) and objects far beyond the fog are not drawn at all. */
(()=>{"use strict";
const MAXV=Math.min(devicePixelRatio||1,1.5),MIN=.7;let pr=MAXV,ema=16.7,last=performance.now(),slow=0,fast=0,cool=60,frame=0,idx=0;
function apply(v){const R=window.DS_R;if(!R)return;pr=Math.max(MIN,Math.min(MAXV,v));R.setPixelRatio(pr);R.setSize(innerWidth,innerHeight,false)}
(function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=now-last;last=now;if(document.visibilityState==="hidden"||dt>250||!window.DS_R)return;ema=ema*.95+dt*.05;
 if(frame++===5)apply(MAXV);cool--;
 if(ema>27){if(++slow>80&&cool<=0){apply(pr-.15);slow=0;cool=150}}else slow=0;
 if(ema<15.5&&pr<MAXV){if(++fast>500&&cool<=0){apply(pr+.1);fast=0;cool=300}}else fast=0;
 /* distance culling, a slice of the scene per frame */
 if(frame%3===0){const X=window.DS3,sc=X&&X.curScene(),st=X&&X.curSt();if(!sc||!st||!sc.userData.solid)return;const ch=sc.children,n=ch.length,end=Math.min(n,idx+260);
  for(let i=idx;i<end;i++){const o=ch[i];if(!o||o.isLight||o.userData.noCull||o.userData.noShadow||!o.position)continue;let r=o.userData.cr;if(r==null){r=o.geometry?(o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere)).radius*Math.max(o.scale.x,o.scale.z):22;o.userData.cr=r}
   if(r>70)continue;const far=Math.hypot(o.position.x-st.x,o.position.z-st.z)-r>172;if(far&&o.visible){o.visible=false;o.userData._cul=1}else if(!far&&o.userData._cul){o.visible=true;o.userData._cul=0}}
  idx=end>=n?0:end}})();
})();
