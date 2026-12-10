/* Fictional crew. Each voice has its own pitch. */
const Radio={who:{MCC:['Mission Control',1],A:['Cdr. Meera',1.35],B:['Pilot Arjun',.75],C:['Dr. Kabir',1.05]},q:[],busy:false,
say(...l){this.q.push(...l);this.next()},
next(){if(this.busy||!this.q.length)return;this.busy=true;const[k,t]=this.q.shift(),[n,p]=this.who[k];
 document.getElementById('radio').textContent=n+': '+t;
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='en-IN';u.pitch=p;speechSynthesis.speak(u)}
 setTimeout(()=>{this.busy=false;this.next()},1500+t.length*65)}};
const TALK={
pad:[['MCC','Chandrayaan Ten, you are go for launch.'],['A','Copy, go for launch. Crew, visors down.'],['B','Visor down. My stomach is not ready.'],['C','Your stomach never is.']],
lift:[['B','Liftoff! All nine engines look good.'],['C','We burn methane and liquid oxygen. Cleaner than kerosene.']],
s1:[['A','Stage one separation.'],['B','Felt that kick. Stage two is burning.']],
s2:[['C','Hydrogen upper stage now. Less thrust, much better efficiency.']],
orbit:[['MCC','Orbit confirmed. Wait for the injection window.'],['A','We are falling around the Earth, and missing it.']],
coast:[['C','Three days to the Moon. Small errors now become big misses later.'],['B','So we fix them early. Got it.']],
loi:[['MCC','Burn against your motion. Too little and you fly past. Too much and you hit.']],
land:[['A','Powered descent. Arjun, call my altitude.'],['B','Watching it. Kill the sideways speed before touchdown.']],
surface:[['A','Chandrayaan Ten has landed. Jai Hind.'],['MCC','The whole country heard you.'],['C','Rover ready. I have four sites to study.']],
abort:[['MCC','Hard landing. Abort, abort. Lift off now.'],['A','Ascent engine firing. Everyone stay with me.'],['B','We are alive. That is what counts.']],
entry:[['MCC','Pick your entry angle. Too shallow you skip off, too steep you overheat.']],
home:[['B','Parachutes! I have never loved fabric so much.'],['MCC','Welcome home.']]};
