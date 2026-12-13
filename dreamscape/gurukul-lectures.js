/* gurukul-lectures.js — step inside any Peeth of the Gurukul and watch a real lesson: the Acharya teaches at a chalkboard,
   a live demonstration runs beside the class, students raise hands and ask questions, and you can put your own question to the Acharya. */
(()=>{"use strict";
if(!window.DS_GK)return;
const GK=DS_GK,{T,B,C,SP,glow,mesh,M3,X,D,speak,A}=GK,$=id=>document.getElementById(id);

/* ---------- lesson scripts: board text + dialogue; speaker "T" = Acharya, 0..3 = student numbers ---------- */
const L=[
/*0 Vigyan*/{teacher:"Acharya Kalpana",title:"Why does a rolling ball stop?",steps:[
 ["T","Today's question: why does a rolling ball stop? Think before you answer.",["Why does a ball stop?","Observe → Question → Test → Share"]],
 [0,"Maybe it gets tired, Acharya?",null],
 ["T","Balls never tire. Something pushes against them: friction. Newton showed that without a push, motion simply continues.",["Newton's first law","Motion continues","unless a force acts","Friction is that force"]],
 [2,"So in space a ball would never stop?",null],
 ["T","Exactly. That is why our rockets coast between worlds. Now watch the cradle: momentum passes through each sphere.",["Momentum is conserved","p = m × v","Before = After"]],
 [1,"Can we build one that never stops?",null],
 ["T","Nothing on a world loses to friction forever. Design, measure, improve: that is science.",["Test it. Measure it.","Share what you find."]]],
 q:[["Why do rockets need fuel in space if motion continues?","Fuel is needed to change speed or direction, to start, to turn, and to slow down. Coasting is free, but steering is not."],["How do we know a law of science is true?","We test it again and again, and anyone, anywhere, must be able to repeat the test and get the same result."]]},
/*1 Khagola*/{teacher:"Acharya Vyom",title:"Why do planets stay in orbit?",steps:[
 ["T","A planet is always falling toward its star, yet it moves sideways so fast that it keeps missing.",["Orbit = falling + sideways motion"]],
 [1,"So orbiting is falling?",null],
 ["T","Yes. Aryabhata measured the sky, Kepler found the ellipse, and you will compute the orbit of the next moon.",["Kepler: orbits are ellipses","Closer = faster","T² ∝ a³"]],
 [3,"Can we use it to land on Soma Kshetra?",null],
 ["T","That is exactly what mission planners do. Watch the orrery: the inner worlds race, the outer ones drift.",["Plan the burn","Meet the moon","Land softly"]],
 [0,"Then the sky is just mathematics?",null],
 ["T","Mathematics, courage and a little wonder.",["Look up. Measure. Go."]]],
 q:[["How long does a voyage to the next moon take?","It depends on the orbit. A slower, efficient path takes weeks; a fast path burns far more fuel. Mission planners choose between time and fuel."],["Why do stars twinkle but planets do not?","Starlight is a tiny point passing through moving air, so it flickers. A planet is a small disc, and the flicker averages out."]]},
/*2 Ganita*/{teacher:"Acharya Madhavi",title:"The rules of zero",steps:[
 ["T","Brahmagupta wrote rules for zero: a number plus zero stays itself, and a number times zero is zero.",["n + 0 = n","n × 0 = 0"]],
 [2,"Why can't we divide by zero?",null],
 ["T","Share six sweets among zero children. What does each child get? The question has no sensible answer.",["n ÷ 0 = ?","Undefined: no answer fits."]],
 [0,"Is a triangle with sides 3, 4 and 5 special?",null],
 ["T","Because 3² + 4² = 5². Baudhayana knew this theorem long before Pythagoras. See it on the board.",["a² + b² = c²","9 + 16 = 25"]],
 [1,"I like that numbers never lie.",null],
 ["T","They do not lie, but they can be asked badly. Learn to ask good questions.",["Define. Prove. Share."]]],
 q:[["Who invented zero?","Indian mathematicians turned the empty place into a real number and gave it rules. Brahmagupta wrote those rules down clearly in 628 CE."],["Why do computers use only 0 and 1?","Two states are easy to build in a circuit: off and on. With enough of them, any number or word can be written."]]},
/*3 Jeevan*/{teacher:"Acharya Charu",title:"How does a seed become a tree?",steps:[
 ["T","Every living thing is made of cells. Charaka studied food and habits; we study cells too.",["Cell: the unit of life","Nucleus holds the plan"]],
 [3,"Does a plant breathe?",null],
 ["T","Through tiny pores. It takes in carbon dioxide and gives out oxygen. The Tamasi breathe the other way round.",["Photosynthesis","CO₂ + water + light","→ sugar + oxygen"]],
 [1,"So plants and people help each other?",null],
 ["T","A circle of life. Watch the sapling: light, water and time. And see the heart: life is rhythm.",["Balance is health","Food · Sleep · Exercise"]],
 [2,"Can medicine be made from plants?",null],
 ["T","Many can, and we test each one carefully. Healing begins with observation.",["Observe · Test · Heal"]]],
 q:[["Why is sleep important?","During sleep the body repairs itself and the brain sorts what you learned. Without it, memory and mood suffer."],["Is a vaccine a kind of medicine?","It is a kind of training: it shows the body a harmless sign of a germ so it can recognise the real one quickly."]]},
/*4 Darshana*/{teacher:"Acharya Gargi",title:"How do we know something is true?",steps:[
 ["T","Nyaya teaches four ways of knowing: perception, inference, comparison and testimony.",["Pratyaksha — perception","Anumana — inference","Upamana — comparison","Shabda — testimony"]],
 [0,"Can testimony be wrong?",null],
 ["T","It can, so we check it. At Nalanda every debate began by stating the other side fairly.",["First state your opponent's case","Then give your reasons"]],
 [2,"What if both sides sound right?",null],
 ["T","Then ask for evidence. Watch our two debaters: each must repeat the other's argument before replying.",["Disagree with respect","Learn · Leave wiser"]],
 [3,"I changed my mind today.",null],
 ["T","Changing your mind for a good reason is the mark of a scholar.",["Truth is the winner."]]],
 q:[["Is it wrong to disagree with my teacher?","No. Disagree politely, with reasons. A teacher who cannot be questioned is not teaching, only announcing."],["How should an AI be taught to make fair choices?","By clear rules, open records of its decisions, and humans who can check and correct it."]]},
/*5 Nagrik*/{teacher:"Acharya Karuna",title:"The empathy circle",steps:[
 ["T","Only the person holding the stick speaks. Everyone else listens to understand, not to reply.",["Listen to understand","One voice at a time"]],
 [1,"I felt angry when he spoke.",null],
 ["T","Notice the anger, then ask what he fears. Behind every angry voice is a worry.",["Ask, don't assume","Anger often hides fear"]],
 [3,"He said his family cannot afford repairs. I did not know.",null],
 ["T","That is empathy: seeing the person behind the problem. Tomorrow we will help repair his roof.",["Serve before you judge","Seva Vidya"]],
 [0,"Can a whole city learn this?",null],
 ["T","It begins in one circle and spreads. A kind city is built one conversation at a time.",["Kindness is a skill","Practise it daily"]]],
 q:[["What if I do not like someone?","You do not have to like everyone. You do have to treat everyone fairly, and you may find your first opinion was wrong."],["How can a child help the city?","Keep streets clean, help elders cross the road, share what you know, and speak up kindly when something is unfair."]]},
/*6 Kala*/{teacher:"Acharya Bharati",title:"Raga and rhythm",steps:[
 ["T","A raga is a mood built from notes. Morning ragas welcome the sun; evening ragas calm the heart.",["Raga = a mood in notes","Sa Re Ga Ma Pa Dha Ni"]],
 [2,"Can mathematics make music?",null],
 ["T","Rhythm is counting. A tala divides time into beats. Clap with me: one, two, three, four.",["Tala = beats in a cycle","1 · 2 · 3 · 4"]],
 [0,"I wrote a song about the new dome.",null],
 ["T","Then sing it, and our dome will become a home. Watch the dancer: every gesture tells a story.",["Natya = dance + drama","Art tells a people who they are"]],
 [3,"Do we have to learn old songs too?",null],
 ["T","Learn the old, invent the new. Music is a river that never stops.",["Create · Perform · Share"]]],
 q:[["Why do we learn many languages?","Each language holds a different way of seeing the world. Knowing several lets you listen to more people."],["Is art useful?","It carries memory, courage and joy to people who are tired. A city without art forgets itself."]]},
/*7 Rajya*/{teacher:"Acharya Kautilya",title:"A fair tax and an honest treasury",steps:[
 ["T","Chanakya compared tax collection to a bee taking honey without harming the flower.",["Revenue = rate × base","Light tax → more trade"]],
 [1,"What if the treasury is empty?",null],
 ["T","First find waste, then grow trade, only then consider raising rates, and always publish the accounts.",["1 Find waste","2 Grow trade","3 Raise rates last"]],
 [3,"Who checks the king?",null],
 ["T","Auditors, courts and the people's voice in the Sabha. Watch the scale: income and spending must balance.",["Audit everything","Courts are independent"]],
 [2,"Is the Arthashastra only about money?",null],
 ["T","It is about duty: protect, provide, and be just. Money is only the tool.",["Duty first, tools second"]]],
 q:[["What is a fair tax?","One that is clear, light enough to encourage work and trade, and paid more by those who can afford more."],["Why must accounts be public?","Because trust grows where people can check. Secret accounts invite waste and fear."]]}];
/* geography script is built from the planet's own composition */
function geoScript(pi){const ge=GK.GEO[GK.PL(pi).id],n=GK.PL(pi).n,t=ge[0].split(/, | and /);return{teacher:"Acharya Bhumika",title:"The land of "+n,steps:[
 ["T","Welcome to the geography of "+n+". Here we study "+ge[0].toLowerCase()+".",t.slice(0,4)],
 [1,"Why is our world so different from Earth, Acharya?",null],
 ["T",ge[1],["Every world is shaped by","its own materials, water","and sky."]],
 [3,"What should we protect most?",null],
 ["T","Know the land, respect the water, and build only where the world allows. Watch the globe turn.",["Survey first, build second","Keep water and shores clear"]],
 [0,"Will our world change as we terraform it?",null],
 ["T","Yes, slowly. A good geographer maps what is there, and what could be.",["Map · Measure · Care"]]],
 q:[["Where should new cities be built?","On dry, level land, a safe distance from water, shores and rivers, which our planners always check first."],["Why does each world have its own Gurukul subject?","Because a child must first understand the home beneath their feet."]]}}

/* ---------- chalkboard ---------- */
function board(){const cv=document.createElement("canvas");cv.width=1024;cv.height=400;const x=cv.getContext("2d"),tex=new T.CanvasTexture(cv);
 const diagram=(f,k)=>{x.save();x.strokeStyle="#f3ecd2";x.fillStyle="#f3ecd2";x.lineWidth=3;x.font="22px system-ui";const cx=800,cy=215;
  if(f===0){x.beginPath();x.arc(cx-50,cy+20,34,0,6.3);x.stroke();x.beginPath();x.moveTo(cx-10,cy+20);x.lineTo(cx+110,cy+20);x.stroke();x.fillText("motion →",cx-30,cy-30);x.strokeStyle="#ff8a6a";x.beginPath();x.moveTo(cx-90,cy+62);x.lineTo(cx-10,cy+62);x.stroke();x.fillStyle="#ff8a6a";x.fillText("friction",cx-100,cy+90)}
  else if(f===1){x.beginPath();x.ellipse(cx,cy,150,90,0,0,6.3);x.stroke();x.fillStyle="#ffd56b";x.beginPath();x.arc(cx-60,cy,16,0,6.3);x.fill();x.fillStyle="#7acbff";const a=(k%6)*1.05;x.beginPath();x.arc(cx+Math.cos(a)*150,cy+Math.sin(a)*90,9,0,6.3);x.fill()}
  else if(f===2){x.strokeRect(cx-110,cy+20,80,80);x.strokeRect(cx-30,cy-60,0.1,0.1);x.beginPath();x.moveTo(cx-30,cy+100);x.lineTo(cx+50,cy+100);x.lineTo(cx-30,cy-20);x.closePath();x.stroke();x.fillText("3",cx-70,cy+70);x.fillText("4",cx,cy+125);x.fillText("5",cx+25,cy+40)}
  else if(f===3){x.beginPath();x.ellipse(cx,cy,130,90,0,0,6.3);x.stroke();x.fillStyle="#7be08f";x.beginPath();x.arc(cx,cy,28,0,6.3);x.fill();x.fillStyle="#f3ecd2";x.fillText("nucleus",cx-40,cy+60);x.fillText("cell",cx-18,cy-100)}
  else if(f===4){[[cx-150,cy-70],[cx,cy+10],[cx-150,cy+70]].forEach((p,i)=>{x.strokeRect(p[0],p[1]-22,150,44);x.fillText(["All men die","Socrates…","So he dies"][i].replace("Socrates…","Ravi is a man"),p[0]+8,p[1]+8)})}
  else if(f===5){for(let i=0;i<8;i++){const a=i*.785;x.beginPath();x.arc(cx+Math.cos(a)*90,cy+Math.sin(a)*90,16,0,6.3);x.fill()}x.beginPath();x.arc(cx,cy,10,0,6.3);x.stroke();x.fillText("talking stick",cx-60,cy+140)}
  else if(f===6){for(let i=0;i<5;i++){x.beginPath();x.moveTo(cx-150,cy-40+i*20);x.lineTo(cx+150,cy-40+i*20);x.stroke()}[[-110,1],[-60,3],[-10,2],[40,4],[90,0]].forEach(n=>{x.beginPath();x.ellipse(cx+n[0],cy+40-n[1]*10,10,7,-.3,0,6.3);x.fill()})}
  else if(f===7){x.beginPath();x.moveTo(cx,cy+60);x.lineTo(cx,cy-60);x.moveTo(cx-120,cy-40);x.lineTo(cx+120,cy-40);x.stroke();x.beginPath();x.arc(cx-120,cy-10,28,0,3.14);x.arc(cx+120,cy-10,28,0,3.14);x.stroke();x.fillText("income",cx-170,cy+50);x.fillText("spending",cx+70,cy+50)}
  else{x.beginPath();x.moveTo(cx-160,cy+40);for(let i=0;i<=20;i++)x.lineTo(cx-160+i*16,cy+40-Math.sin(i*.55)*22-Math.sin(i*.2)*18);x.stroke();x.fillStyle="#7acbff";x.fillRect(cx-160,cy+52,320,10);x.fillStyle="#f3ecd2";x.fillText("land",cx-20,cy-30);x.fillText("water",cx-24,cy+90)}
  x.restore()};
 return{tex,draw(f,title,lines,k){x.fillStyle="#1f3a2e";x.fillRect(0,0,1024,400);x.strokeStyle="#8a6a3a";x.lineWidth=14;x.strokeRect(7,7,1010,386);x.fillStyle="#ffd56b";x.font="bold 38px system-ui";x.fillText(title,34,66);x.fillStyle="#f3ecd2";x.font="30px system-ui";(lines||[]).slice(0,5).forEach((l,i)=>x.fillText(l,40,130+i*52));diagram(f,k||0);tex.needsUpdate=true}}}

/* ---------- live demonstrations (each returns an update function) ---------- */
function demo(f,sc,cx,cz){const g=new T.Group();g.position.set(cx,0,cz);sc.add(g);const add=o=>{g.add(o);return o};add(B(7,.9,5,0x6a4a2a,0,.45,0));
 if(f===0){const bs=[];for(let i=0;i<5;i++){const b=SP(.55,0xc8d0dc,-2+i*1,3,0,{metalness:.9,roughness:.2});add(b);add(B(.04,3,.04,0x999999,-2+i,4.5,0));bs.push(b)}add(B(5.4,.15,.15,0x555555,0,6,0));return t=>{const s=Math.sin(t*2.6)*.9;bs.forEach((b,i)=>{b.position.set(-2+i,3,0)});bs[0].position.set(-2+Math.min(0,s)*1.8-0,3+Math.max(0,-s)*.5,0);bs[4].position.set(2+Math.max(0,s)*1.8,3+Math.max(0,s)*.5,0)}}
 if(f===1){add(SP(.9,0xffd56b,0,3,0,glow(0xffa000,1)));const pl=[];[[1.8,.6,0x7acbff],[2.8,.4,0xe0613a],[3.8,.25,0x9a7acb]].forEach(p=>{const o=SP(.3,p[2],0,3,0);add(o);const r=mesh(new T.TorusGeometry(p[0],.02,6,40),M3(0x667799),0,3,0);r.rotation.x=Math.PI/2;add(r);pl.push([o,p[0],p[1]])});return t=>pl.forEach(p=>p[0].position.set(Math.cos(t*p[2])*p[1],3,Math.sin(t*p[2])*p[1]))}
 if(f===2){const m=mesh(new T.IcosahedronGeometry(1.4,0),M3(0xd6a62a,{metalness:.6,roughness:.3,flatShading:true}),0,3,0);add(m);return t=>{m.rotation.y=t*.8;m.rotation.x=t*.4}}
 if(f===3){const stem=C(.12,1,0x4a8a3a,0,1.4,0);add(stem);const lv=[SP(.6,0x2f8f4e,0,2.2,0),SP(.5,0x3fa85a,.5,1.8,0),SP(.5,0x3fa85a,-.5,1.6,0)];lv.forEach(add);const h=SP(.5,0xc0394a,2.6,2.2,0,glow(0x601020,.5));add(h);return t=>{const k=.6+.4*Math.abs(Math.sin(t*.5));stem.scale.y=k*2;stem.position.y=.9+k;lv.forEach((l,i)=>l.scale.setScalar(k));lv[0].position.y=.9+k*2;h.scale.setScalar(1+.18*Math.max(0,Math.sin(t*5)))}}
 if(f===4){return t=>{}}
 if(f===5){const st=C(.06,1.4,0xb98a4a,0,3,0);st.rotation.z=1.2;add(st);return t=>{st.position.set(Math.cos(t*.6)*2,3,Math.sin(t*.6)*2)}}
 if(f===6){const ns=[];for(let i=0;i<6;i++){const n=SP(.14,[0xffd56b,0xff8aa8,0x7acbff][i%3],0,3,0,glow(0xffffff,.4));add(n);ns.push(n)}return t=>ns.forEach((n,i)=>{const u=(t*.6+i/6)%1;n.position.set(Math.sin(u*9+i)*1.4,2.2+u*3,Math.cos(u*7)*.8);n.scale.setScalar(1-u*.7)})}
 if(f===7){const beam=B(4.4,.12,.2,0xb08a3a,0,3.6,0,{metalness:.6});add(beam);add(C(.1,3,0xb08a3a,0,2,0));[-1,1].forEach(s=>add(C(.7,.1,0xd6a62a,s*2.1,2.6,0,{metalness:.7})));const coins=[];for(let i=0;i<5;i++){const c=C(.3,.08,0xffd56b,-2.1,2.7+i*.1,0,{metalness:.8});add(c);coins.push(c)}return t=>{beam.rotation.z=Math.sin(t*.6)*.12}}
 const gl=SP(1.4,0x2a9ad6,0,3,0,{roughness:.6});add(gl);const ring=mesh(new T.TorusGeometry(1.9,.04,6,40),M3(0xffd56b),0,3,0);ring.rotation.x=1.3;add(ring);return t=>{gl.rotation.y=t*.5}}

/* ---------- the lecture hall ---------- */
window.DS_lecture=function(f,back){const pi=GK.PI(),sc0=f===8?geoScript(pi):L[f],F=f===8?GK.geoF(pi):GK.FAC[f];let tok=0,hand=null;
 GK.sub({bg:0x1b1510,fog:[45,120],bounds:[-17,17,-13,13],st:{x:0,z:11,a:Math.PI},back,
  onLeave(){tok++},
  build(ctx){const sc=ctx.sc,W=36,Dp=28,col=F.col;sc.add(new T.AmbientLight(0xffe8c8,.75));sc.add(new T.HemisphereLight(0xfff4e0,0x332211,.5));[[-10,9,-4],[10,9,-4],[0,9,6]].forEach(p=>{const l=new T.PointLight(0xffe2b0,1,38);l.position.set(...p);sc.add(l)});
   sc.add(B(W,.3,Dp,0x8a6a44,0,-.15,0,{roughness:.5}));sc.add(B(W,.3,Dp,0xe8dcc0,0,12,0));
   [[W,12,.5,0,6,-Dp/2],[W,12,.5,0,6,Dp/2],[.5,12,Dp,-W/2,6,0],[.5,12,Dp,W/2,6,0]].forEach(w=>sc.add(B(w[0],w[1],w[2],0xa5533a,w[3],w[4],w[5])));
   for(let i=0;i<4;i++){[-1,1].forEach(s=>{sc.add(B(.2,5,2.2,0xaee0ff,s*(W/2-.3),6,-9+i*6,glow(0xaee0ff,.35)))})}
   sc.add(B(18,.35,.5,col,0,10.6,-Dp/2+.6,glow(col,.4)));
   const bd=board(),bm=mesh(new T.PlaneGeometry(18,7),new T.MeshBasicMaterial({map:bd.tex}),0,5.2,-Dp/2+.4);sc.add(bm);
   /* door: starts open, closes behind you, opens again when you come near */
   const dr=[];GK.door(sc,dr,-1.6,Dp/2-.2,3.2,5,1,0x5a3a1a);dr[0].open=1;dr[0].target=1;
   /* students at desks */
   const stu=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-9+c*6,z=-1+r*4.5,p=GK.person(sc,[0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a][(r+c)%4],(r+c)%2===0,.72);p.position.set(x,0,z);p.rotation.y=Math.PI;sc.add(B(2.3,.9,1.1,0x6a4a2a,x,.45,z-1.2));stu.push(p)}
   const tch=GK.person(sc,0x8a3a8a,/i$|a$/.test(sc0.teacher)&&!/Vyom|Kautilya/.test(sc0.teacher),0);tch.position.set(0,0,-9);sc.add(B(3,1.1,1.4,0x5a3a1a,0,.55,-11));
   const upd=demo(f,sc,-13,-6);
   if(f===4){[[-6,-8],[6,-8]].forEach((p,i)=>{const o=GK.person(sc,i?0x2a5a8a:0xa0502a,i===1,.95);o.position.set(p[0]+(i?-3:3),0,p[1]+2);o.rotation.y=i?-1.1:1.1;ctx.deb=(ctx.deb||[]).concat(o)})}
   if(f===5){for(let i=0;i<6;i++){const a=i*1.047,o=GK.person(sc,[0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a][i%4],i%2===0,.72);o.position.set(13+Math.cos(a)*2.2,0,-6+Math.sin(a)*2.2);o.rotation.y=a+3.14;ctx.circ=(ctx.circ||[]).concat(o)}}
   if(f===6){const d2=GK.person(sc,0xc2457a,true,.95);d2.position.set(13,0,-6);ctx.dancer=d2}
   const lab=window.DS_H&&DS_H.label&&GK.LBL;if(lab){hand=lab("✋");hand.visible=false;sc.add(hand);const tl=lab("🎓 "+sc0.teacher);tl.position.set(0,5.2,-9);sc.add(tl)}
   /* lesson state */
   const lesson={i:-1,speaker:null,t0:0,paused:false};let pending=null;
   const show=(i)=>{const s=sc0.steps[i];if(s[2])lesson.lines=s[2];bd.draw(f,sc0.title,lesson.lines||[],i);lesson.speaker=s[0];const who=s[0]==="T"?sc0.teacher:"Student",tx=s[1];X.say(who,tx);speak(who,tx);if(hand){if(s[0]!=="T"){const p=stu[s[0]*3%12];hand.visible=true;hand.position.set(p.position.x,3.6,p.position.z)}else hand.visible=false}};
   const run=(i,my)=>{if(my!==tok)return;if(i>=sc0.steps.length){X.hideSay();hand&&(hand.visible=false);lesson.speaker=null;setTimeout(()=>run(0,my),6000);return}lesson.i=i;show(i);setTimeout(()=>{if(my===tok&&!lesson.paused)run(i+1,my);else if(my===tok){pending=()=>run(i+1,my)}},Math.max(5200,sc0.steps[i][1].length*62))};
   const my=++tok;lesson.lines=[sc0.title];bd.draw(f,sc0.title,lesson.lines,0);setTimeout(()=>run(0,my),2600);
   /* interactions */
   const ask=()=>{lesson.paused=true;const q=sc0.q;D.show("✋ Ask the Acharya","Put your question to "+sc0.teacher,q.map((z,i)=>`<button class="go" data-q="${i}" style="background:#2a3a5a">${z[0]}</button>`).join("")+`<button class="go" data-q="x" style="background:#5a2a2a">Never mind</button>`);
    document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{D.closeModal();const k=b.dataset.q;if(k==="x"){lesson.paused=false;if(pending){const p=pending;pending=null;p()}return}const z=q[+k],title=(GK.S().ruler&&GK.S().ruler.name?A()+" "+GK.S().ruler.name:A());X.say(title,z[0]);speak(title,z[0]);setTimeout(()=>{X.say(sc0.teacher,z[1]);speak(sc0.teacher,z[1]);setTimeout(()=>{X.hideSay();lesson.paused=false;if(pending){const p=pending;pending=null;p()}},Math.max(5200,z[1].length*62))},Math.max(2600,z[0].length*55))})};
   ctx.ip.push({x:0,z:-6.5,r:4.5,label:"✋ Ask the Acharya a question",fn:ask},{x:-14,z:9,r:4.5,label:"📜 Peeth office — upgrade this Peeth",fn:()=>f===8?GK.geoPanel(pi):GK.facultyPanel(f)},{x:0,z:11,r:3,label:"🚪 Back to the campus",fn:()=>GK.getCampus()&&0});
   ctx.ip[2].fn=()=>{tok++;X.hideSay();const b=[...document.querySelectorAll("button")].find(x=>x.textContent.includes("Leave"));b&&b.click()};
   ctx.places=[{label:"✋ Acharya",x:0,z:-6.5,dz:0},{label:"🔬 Demonstration",x:-13,z:-1,dz:0},{label:"🚪 Door",x:0,z:11,dz:0}];
   const base=C(.01,.01,0x000000,0,-5,0);
   ctx.solids.push({x:-13,z:-6,r:3.6},{x:0,z:-11,r:2.2});stu.forEach((p,i)=>ctx.solids.push({x:p.position.x,z:p.position.z-1.2,r:1.6}));
   ctx.update=(t,dt)=>{const st=GK.getCampus().st;
    dr[0].target=(Math.hypot(st.x,st.z-Dp/2)<5||t<2.4)?1:0;GK.animDoors(dr,dt);
    if(f===4&&ctx.deb){ctx.deb.forEach((o,i)=>{const talk=Math.sin(t*.5)>0===(i===0);X.anim(o,t+i,0,talk)})}
    stu.forEach((p,i)=>{const asking=lesson.speaker!==null&&lesson.speaker!=="T"&&stu[lesson.speaker*3%12]===p;X.anim(p,t+i*.7,0,asking);p.position.y=asking?.12:0});
    tch.position.x=Math.sin(t*.35)*3.5;tch.rotation.y=Math.sin(t*.35)*.3;X.anim(tch,t,Math.abs(Math.cos(t*.35))*.25,lesson.speaker==="T");
    if(ctx.circ)ctx.circ.forEach((o,i)=>X.anim(o,t+i,0,Math.floor(t/3)%6===i));
    if(ctx.dancer){ctx.dancer.rotation.y=t*1.4;ctx.dancer.position.y=Math.abs(Math.sin(t*3))*.12;X.anim(ctx.dancer,t,.6,true)}
    upd(t)}}})};
})();
