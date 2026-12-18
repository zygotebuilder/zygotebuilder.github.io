/* voice-pack.js — human voices. Every spoken line gets a stable ID (a hash of speaker + text). If you have recorded that line as
   assets/voice/<id>.mp3 it plays your recording; otherwise the old synthetic voice is used (or silence in "human only" mode).
   The collector logs every line the game speaks so you can export a recording script (CSV) and know exactly what to record. */
(()=>{"use strict";
if(!window.DS)return;
const D=DS,orig=window.DS_speak;
const norm=s=>String(s||"").replace(/\s+/g," ").trim();
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,"0")};
const slug=s=>String(s||"narrator").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const V=window.DS_VOICE={mode:localStorage.getItem("ds_voice_mode")||"auto",log:new Map(),manifest:null,audio:null,
 id(who,text){return slug(who)+"_"+hash(norm(who).toLowerCase()+"|"+norm(text))},
 file(who,text){return "assets/voice/"+V.id(who,text)+".mp3"},
 csv(){const rows=[["id","speaker","text","file","recorded"]];V.log.forEach(v=>rows.push([v.id,v.who,v.text,"assets/voice/"+v.id+".mp3",v.recorded?"yes":"no"]));return rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n")},
 download(){const b=new Blob([V.csv()],{type:"text/csv"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="dreamscape-voice-script.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},
 setMode(m){V.mode=m;localStorage.setItem("ds_voice_mode",m)}};
if(location.protocol!=="file:")fetch("assets/voice/manifest.json").then(r=>r.ok?r.json():null).then(j=>{if(j)V.manifest=new Set(Array.isArray(j)?j:Object.keys(j))}).catch(()=>{});
function stopAudio(){if(V.audio){try{V.audio.pause()}catch(e){}V.audio=null}}
window.DS_speak=function(who,text){if(!text)return;const id=V.id(who,text),has=V.manifest?V.manifest.has(id):null;
 if(!V.log.has(id))V.log.set(id,{id,who:norm(who),text:norm(text),recorded:!!has});
 if(V.mode==="off")return;stopAudio();
 const fallback=()=>{if(V.mode!=="human"&&orig)orig(who,text)};
 if(V.mode==="ai"||has===false){fallback();return}
 try{const a=new Audio(V.file(who,text));V.audio=a;let ok=false;a.addEventListener("canplay",()=>{ok=true;if(window.speechSynthesis)speechSynthesis.cancel();a.play().catch(()=>fallback())},{once:true});a.addEventListener("error",()=>{if(!ok)fallback()},{once:true});a.preload="auto"}catch(e){fallback()}};
/* menu entries */
const nav=document.querySelector(".navbtns");if(nav){const m=document.createElement("button");m.textContent="🎙 Voice Pack";m.onclick=()=>{const n=V.log.size,rec=[...V.log.values()].filter(v=>v.recorded).length;
 D.show("🎙 Voice Pack","Replace synthetic voices with your own recordings",`<div class="codex">Mode: <b>${{auto:"Your recordings first, synthetic voice as backup",human:"Your recordings only (silent if missing)",ai:"Synthetic voices only",off:"Voices off"}[V.mode]}</b><br>Lines heard this session: <b>${n}</b> · recorded: <b>${rec}</b></div><button class="go" data-m="auto">Recordings first, synthetic backup</button><button class="go" data-m="human" style="background:#2a5a3a">Recordings only</button><button class="go" data-m="ai" style="background:#2a3a5a">Synthetic only</button><button class="go" data-m="off" style="background:#5a2a2a">Voices off</button><button class="go" id="vdl" style="background:#5a3a1a">⬇ Export recording script (CSV)</button><p style="font-size:12px;line-height:1.5">Play the game (or use the tester) to hear lines; each is added to the script. Record each line, name the file with its id, put it in <code>assets/voice/</code>, and run <code>tools/build_voice_manifest.py</code>.</p>`);
 document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{V.setMode(b.dataset.m);D.closeModal();D.toast("🎙 Voice mode: "+b.dataset.m)});document.getElementById("vdl").onclick=()=>V.download()};nav.appendChild(m)}
})();
