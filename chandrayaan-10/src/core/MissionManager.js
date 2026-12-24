const $=id=>document.getElementById(id),keys={},C=W.cam;
let phase='intro',s=P.create(),auto=true,warp=1,m={},view=1;
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='KeyT')auto=!auto;if(e.code==='KeyC')view=view%3+1});
addEventListener('keyup',e=>keys[e.code]=0);
function go(p){phase=p;m={t:0};$('bar').innerHTML='';if(TALK[p])Radio.say(...TALK[p]);ENTER[p]?.()}
function update(dt){m.t+=dt;let t='';
 W.earth.visible=W.rocket.visible=['intro','pad','ascent','orbit','coast','entry','blaze','end'].includes(phase);
 W.site.visible=phase==='land'||phase==='surface';W.moon.visible=phase==='coast'||phase==='loi';W.ground.visible=W.earth.visible&&s.h<40000&&phase!=='coast';W.flame.visible=phase==='ascent'&&s.fuel>0&&s.thr>0;
 const out=UPDATE[phase]?.(dt)||'';if(phase!=='end')$('tm').textContent=out;
 camera();VIEW[phase]?.();panel()}
function camera(){const h=s.h/1000;
 W.earth.position.set(0,-6371.06-h,0);W.ground.position.y=-h-.02;W.stages.forEach((g,i)=>g.visible=i>=s.i);
 W.rocket.position.y=0;W.flame.position.y=[-.12,.36,.57][s.i];W.rocket.rotation.z=-(90-s.pitch)*Math.PI/180;
 if(phase==='land'){C.position.set(m.x+8,Math.max(0,m.h)+8,22*view);C.lookAt(m.x,Math.max(0,m.h)+2,0)}
 else if(phase==='surface'){C.position.set(m.x-Math.sin(m.a)*9*view,4*view,m.z-Math.cos(m.a)*9*view);C.lookAt(m.x,1,m.z)}
 else if(phase==='loi'){W.moon.position.set(0,-1900,-900);C.position.set(0,0,500);C.lookAt(0,-600,-900)}
 else{if(phase==='coast'){const f=m.t/40;W.earth.position.set(-9000,-3000,-8000-f*20000);W.moon.position.set(3000,500,-20000+f*16000)}
  C.position.set(.7*view,.5,1.4*view);C.lookAt(0,.4,0)}
}
let last=performance.now();(function loop(n){const dt=Math.min(.05,(n-last)/1000)||0;last=n;update(dt);W.r.render(W.scene,C);requestAnimationFrame(loop)})(last);
function start(cadet){auto=cadet;$('intro').remove();go('pad')}
$('cadet').onclick=()=>start(true);$('cmd').onclick=()=>start(false);
