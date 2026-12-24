/* Plays your recording from assets/audio if present, else the computer voice */
const Radio={who:{MCC:['Mission Control',1],A:['Cdr. Meera',1.35],B:['Pilot Arjun',.75],C:['Dr. Kabir',1.05]},q:[],busy:false,
say(...l){this.q.push(...l);this.next()},
next(){if(this.busy||!this.q.length)return;this.busy=true;const[k,t]=this.q.shift(),[n,p]=this.who[k],id=(window.VOICES||{})[k+'|'+t];
 document.getElementById('radio').textContent=n+': '+t;
 const done=()=>{this.busy=false;this.next()};let fell=false;
 const robot=()=>{if(fell)return;fell=true;if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='en-IN';u.pitch=p;speechSynthesis.speak(u)}setTimeout(done,1500+t.length*65)};
 if(!id)return robot();
 new Audio('assets/audio/static.mp3').play().catch(()=>{});
 const a=new Audio('assets/audio/'+id+'.mp3');a.onended=done;a.onerror=robot;a.play().catch(robot)}};
