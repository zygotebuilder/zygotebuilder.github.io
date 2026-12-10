/* Fictional crew. Each voice has its own pitch. */
const Radio={who:{MCC:['Mission Control',1],A:['Cdr. Meera',1.35],B:['Pilot Arjun',.75],C:['Dr. Kabir',1.05]},q:[],busy:false,
say(...l){this.q.push(...l);this.next()},
next(){if(this.busy||!this.q.length)return;this.busy=true;const[k,t]=this.q.shift(),[n,p]=this.who[k];
 document.getElementById('radio').textContent=n+': '+t;
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='en-IN';u.pitch=p;speechSynthesis.speak(u)}
 setTimeout(()=>{this.busy=false;this.next()},1500+t.length*65)}};
