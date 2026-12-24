/* Floating, draggable, minimisable and resizable command panels. Pointer events support mouse, pen and touch. */
(()=>{"use strict";
const app=document.getElementById("app");if(!app)return;
const style=document.createElement("style");style.textContent=`
.panel{resize:both;min-width:190px;min-height:42px;max-width:94vw;max-height:88vh;overflow:auto;touch-action:pan-y}
.panel .paneltitle{cursor:grab;user-select:none;touch-action:none;align-items:center;gap:6px}
.panel .paneltitle:active{cursor:grabbing}
.panel-tools{display:flex;gap:4px;margin-left:auto;flex-shrink:0}
.panel-tools button{border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:#fff;border-radius:6px;padding:2px 7px;font-size:12px;line-height:1.4;cursor:pointer}
.panel.is-minimised{height:auto!important;min-height:0;resize:none;overflow:hidden}
.panel.is-minimised>.body{display:none!important}
.panel.is-maximised{left:3vw!important;top:calc(var(--top,70px) + 8px)!important;right:auto!important;bottom:4vh!important;width:94vw!important;height:auto!important;max-width:94vw;max-height:none;z-index:42}
#goalHud{touch-action:none;user-select:none}#goalHud #h13t{cursor:grab;touch-action:none}
`;
document.head.appendChild(style);
function makeDraggable(el,handle){let drag=null;handle.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;if(e.button!==undefined&&e.button!==0)return;const r=el.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:r.left,top:r.top};el.style.left=r.left+"px";el.style.top=r.top+"px";el.style.right="auto";el.style.bottom="auto";el.style.transform="none";try{handle.setPointerCapture&&handle.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});handle.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;const x=Math.max(0,Math.min(innerWidth-el.offsetWidth,drag.left+dx)),y=Math.max(0,Math.min(innerHeight-42,drag.top+dy));el.style.left=x+"px";el.style.top=y+"px"});const stop=()=>drag=null;handle.addEventListener("pointerup",stop);handle.addEventListener("pointercancel",stop)}
function decorate(panel){if(panel.dataset.floatReady)return;panel.dataset.floatReady="1";const head=panel.querySelector(":scope > .paneltitle");if(!head)return;const tools=document.createElement("span");tools.className="panel-tools";const min=document.createElement("button");min.type="button";min.textContent="−";min.title="Minimise panel";const max=document.createElement("button");max.type="button";max.textContent="□";max.title="Maximise / restore panel";tools.append(min,max);head.appendChild(tools);min.onclick=e=>{e.stopPropagation();panel.classList.toggle("is-minimised");min.textContent=panel.classList.contains("is-minimised")?"+":"−"};max.onclick=e=>{e.stopPropagation();panel.classList.toggle("is-maximised");max.textContent=panel.classList.contains("is-maximised")?"❐":"□"};makeDraggable(panel,head)}
app.querySelectorAll(".panel").forEach(decorate);
if(window.MutationObserver)new MutationObserver(()=>app.querySelectorAll(".panel").forEach(decorate)).observe(app,{childList:true,subtree:true});
const goal=document.getElementById("goalHud");if(goal){const h=document.getElementById("h13t");if(h)makeDraggable(goal,h)}
})();
