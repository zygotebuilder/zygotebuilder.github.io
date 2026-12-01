/ voices — every character speaks */
(()=>{"use strict";
if(!window.DS)return;
const D=DS,S=()=>D.S,ok="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
let voices=[];const load=()=>{voices=ok?speechSynthesis.getVoices():[]};if(ok){load();speechSynthesis.onvoiceschanged=load}
const FEM=/female|woman|zira|heera|veena|samantha|susan|hazel|victoria|karen|moira|tessa|fiona|priya|kalpana|swara|aditi|raveena|serena|google हिन्दी/i,MAL=/\bmale\b|david|mark|ravi|hemant|daniel|alex|fred|rishi|george|james|google uk english male/i;
const pick=fem=>{const pool=voices.filter(v=>/^(en|hi)/i.test(v.lang)),base=pool.length?pool:voices,ind=base.filter(v=>/-IN|^hi/i.test(v.lang)),c=ind.length?ind:base,test=v=>fem?(FEM.test(v.name)&&!/\bmale\b/i.test(v.name.replace(/female/i,""))):(MAL.test(v.name)&&!FEM.test(v.name));return c.find(test)||base.find(test)||c[0]||null};
const CH={"Mahamatya":[0,.86,.92],"Senapati":[0,.78,1.02],"Rajguru":[0,.82,.86],"Herald":[0,1,1.05],"Envoy":[0,.95,.95],"Samrat Kalavarman":[0,.76,.9],"Marshal Vyaghra":[0,.68,1],"High Priestess Mandakini":[1,1.15,.92],"Finance Minister":[0,.95,1],"Defence Minister":[0,.82,1],"Science Minister":[1,1.08,1],"Treasurer":[0,.9,.95],"Defence Chief":[0,.78,1],"Mission Control":[1,1,1.05],"Military Liaison":[0,.85,1.02],"Gate computer":[1,.9,.9],"Opposition leader":[0,.9,1],"Pilot":[0,.88,1.05]};
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
function who(n){const s=S(),r=s&&s.ruler,rt=D.rulerTitle?D.rulerTitle():"";if(/^Maharani|^Maharaja/.test(n)||n===rt||n==="Chief")return{f:!!(r&&r.g==="queen"),p:r&&r.g==="queen"?1.12:.8,r:.94};
 const c=CH[n];if(c)return{f:!!c[0],p:c[1],r:c[2]};const h=hash(n);return{f:h%2===1,p:h%2?1.05+(h%7)*.03:.82+(h%7)*.03,r:.95+(h%5)*.02}}
window.DS_speak=(name,text)=>{if(!ok||!text)return;const s=S();if(s&&s.voiceOff)return;try{speechSynthesis.cancel();const t=String(text).replace(/<[^>]*>/g,"").replace(/[^\p{L}\p{N}\s.,;:!?'’"-]/gu,"").slice(0,240),u=new SpeechSynthesisUtterance(t),w=who(String(name||"")),v=pick(w.f);if(v)u.voice=v;u.lang=v?v.lang:"en-IN";u.pitch=Math.min(2,Math.max(.2,w.p));u.rate=w.r;u.volume=1;speechSynthesis.speak(u)}catch(e){}};
const b=document.createElement("button");const set=()=>{b.textContent=(S()&&S().voiceOff)?"🗣 Voice: off":"🗣 Voice: on"};b.onclick=()=>{const s=S();s.voiceOff=!s.voiceOff;if(s.voiceOff&&ok)speechSynthesis.cancel();else DS_speak(D.rulerTitle?D.rulerTitle():"Maharaja","The voices of the realm are with you.");set();D.save()};set();document.querySelector(".navbtns").appendChild(b);
})();
