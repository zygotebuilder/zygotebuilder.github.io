/* gurukul-library.js — the Mahagranthalaya as a walkable 3D library: shelves of books, eight lecterns with real, readable books you can
   pick up, carry, read page by page (with a page-turn animation) and put back. Finishing a book raises the Education Index. */
(()=>{"use strict";
if(!window.DS_GK)return;
const GK=DS_GK,{T,B,C,SP,glow,mesh,M3,X,D,speak,A}=GK;

const BOOKS=[
 {id:"arya",t:"Aryabhatiya — The Turning Earth",c:0x2a6a9a,p:[
  "Tradition says Aryabhata wrote this small book in verse while still very young, in the city then called Kusumapura. In about a hundred and twenty verses it holds arithmetic, geometry and astronomy, packed tightly so that students could memorise it and carry it anywhere.",
  "He taught that the Earth turns on its axis once every day. People who watch the stars wheel across the sky, he said, are like travellers on a moving boat who think the riverbank is running backwards.",
  "He gave a value of pi close to 3.1416, and was careful to call it approximate. Honest measurement mattered more to him than a pleasing answer.",
  "Eclipses, he wrote, are not demons swallowing the Sun or Moon. A lunar eclipse is the Earth's shadow falling on the Moon; a solar eclipse is the Moon passing between us and the Sun. Look, measure, explain: that is the habit this Gurukul wants you to keep."]},
 {id:"arth",t:"Arthashastra — The Duties of a King",c:0x9a5a2a,p:[
  "Kautilya, also called Chanakya, wrote this great manual of statecraft in Sanskrit more than two thousand years ago. It covers the treasury, the army, the courts, trade, spies and foreign relations, and it begins from one idea about the ruler's purpose.",
  "The happiness of the subjects is the happiness of the king, and their welfare is his welfare. A ruler's own tastes are not the measure of good rule. The good of the people is.",
  "On taxes, the text advises a king to gather revenue as a bee gathers nectar: gently, without harming the flower. Heavy taxes may fill a treasury for a season, but they empty a country.",
  "It also asks for honest officers, open accounts, swift justice and care for the weak: orphans, the elderly and the sick. Strength matters, but the book insists that a kingdom is first a promise to its people."]},
 {id:"zero",t:"Brahmasphutasiddhanta — The Rules of Zero",c:0x6a4a9a,p:[
  "In 628 CE the mathematician Brahmagupta wrote down clear rules for using zero as a number, and not merely as an empty place inside a long numeral. It was one of the great steps in the history of counting.",
  "He explained that a number added to zero stays the same, and a number multiplied by zero becomes zero. He described positive numbers as fortunes and negative numbers as debts, and gave rules for adding and multiplying both.",
  "Try it yourself: a debt of three plus a fortune of three leaves nothing, which is zero. Taking a fortune away from nothing leaves a debt. These simple pictures made algebra possible.",
  "Division by zero troubled him, and later mathematicians refined the idea. The lesson for a student: ask hard questions, write the rules down clearly, and let others test them. Today every computer in the empire counts with zeros and ones."]},
 {id:"char",t:"Charaka Samhita — The Healer's Duty",c:0x2f8f5a,p:[
  "The Charaka Samhita is among the oldest great books of Indian medicine. It treats the healer as a student of the whole person: body, mind, food, habits, home and season.",
  "A good physician studies the patient patiently, listens before prescribing, and never boasts. Four things make treatment succeed: a skilled healer, a good medicine, an attentive nurse and a patient who follows the advice.",
  "Prevention comes first. Regular sleep, balanced meals, exercise and calm company protect health. The book teaches that many illnesses begin with how we live, long before any symptom appears.",
  "Modern medicine adds microscopes, vaccines and genomes to this tradition. The Gurukul teaches both, so that tomorrow's doctors can treat the disease and still see the person."]},
 {id:"ashk",t:"Edicts of Ashoka — Care for All",c:0xb5533a,p:[
  "Emperor Ashoka had his messages carved on rocks and pillars across the land, in the languages ordinary people spoke. They tell of a ruler who, after a terrible war, chose compassion.",
  "The edicts speak of wells dug and shade trees planted beside roads, of hospitals for people and for animals, and of officers sent out to check on the welfare of the poor.",
  "They ask that every faith be honoured and that people speak gently of each other's beliefs. Those who run down other faiths in order to praise their own, the edict warns, only damage their own.",
  "Ashoka's pillars remind us that power is best measured by care. The Nagrik Peeth teaches the same: serve first, dig wells before building walls, and listen to every neighbour."]},
 {id:"pt",t:"The Hare and the Lion — a Panchatantra tale",c:0xd6a62a,p:[
  "Once a mighty lion ruled a forest and hunted so greedily that the animals begged him: let one of us come to you each day, and you will never go hungry. The lion agreed.",
  "When it was the turn of a small hare, he walked slowly, thinking hard. He reached the lion late and hungry. 'Why are you late?' roared the lion. 'Sire, another lion stopped me on the way and said he is the true king,' said the hare.",
  "Furious, the lion demanded to see him. The hare led him to a deep well. 'He lives down there,' he whispered. The lion looked in and saw his own reflection snarling back. He leapt in a rage, and was never seen again.",
  "The moral: cleverness can overcome strength. These stories were told to teach young princes wisdom, and they remind every ruler that anger blinds, while listening to small voices can save a kingdom."]},
 {id:"grav",t:"Gravity for Young Scientists",c:0x39a0d0,p:[
  "Why does an apple fall but the Moon does not? Isaac Newton asked this question in the 1600s and found that the same pull moves both. We call it gravity: every object with mass pulls on every other.",
  "The pull grows with mass and weakens with distance. That is why you feel lighter on small moons and heavier on massive worlds. On Soma Kshetra a jump carries you far higher than on Bhumi Minor.",
  "A planet stays in orbit because it moves sideways while it falls. Throw a ball harder and it lands farther away. Throw it hard enough and the ground curves away beneath it. That is an orbit.",
  "Rocket engineers use these ideas to plan every voyage. Before Chandrayaan 10 leaves the pad, students of the Khagola Peeth have already calculated where the pull of each world will carry it."]},
 {id:"shard",t:"Two Shards, One People",c:0x8a3a8a,p:[
  "Long ago a single asteroid drifted through the dark between the stars. It struck a distant body and split in two. One shard fell on the ancestor world of Earth. The other flew on and landed on Tamas, four light-years away.",
  "Both shards carried the same strange metal, and in time both worlds grew people who wondered at the sky. When our telescopes first found the Tamasi, many feared them. The records of this Gurukul show that they are our cousins.",
  "The Tamasi breathe the gas we exhale and breathe out the gas we need. Neither world can thrive without finding balance with the other. Where others see rivals, our scholars see a partnership waiting to be understood.",
  "Peace begins in classrooms: with shared textbooks, shared questions and a shared sky. Remember, Ruler, that every treaty is first an act of understanding."]}];

/* ---------- the reader: a book whose pages really turn ---------- */
const rd=document.createElement("div");Object.assign(rd.style,{position:"fixed",inset:"0",display:"none",zIndex:120,background:"rgba(0,0,0,.6)",alignItems:"center",justifyContent:"center",perspective:"1400px"});
rd.innerHTML=`<div style="width:min(520px,94vw);font-family:Georgia,serif"><div id="rdT" style="color:#ffd56b;text-align:center;font-size:15px;margin-bottom:8px"></div><div id="rdBook" style="background:#6a4020;padding:10px;border-radius:10px;box-shadow:0 10px 40px #000"><div id="rdPg" style="background:#f4ead0;color:#2a1a0a;border-radius:4px;min-height:230px;padding:22px 24px;font-size:17px;line-height:1.55;box-shadow:inset 0 0 40px rgba(120,80,30,.25);backface-visibility:hidden"></div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:6px"><button id="rdP" class="go" style="width:auto;margin:0;padding:8px 14px">◀ Turn back</button><span id="rdN" style="color:#f4ead0;font-size:13px"></span><button id="rdX" class="go" style="width:auto;margin:0;padding:8px 14px">Turn page ▶</button></div><div style="display:flex;justify-content:center;gap:8px;margin-top:8px"><button id="rdC" class="go" style="width:auto;margin:0;padding:8px 14px;background:#2a3a5a">Close (keep carrying)</button><button id="rdB" class="go" style="width:auto;margin:0;padding:8px 14px;background:#5a2a2a">Put back on the lectern</button></div></div>`;
document.body.appendChild(rd);
const $=id=>document.getElementById(id);let cur=null,page=0,onFlip=null,onBack=null,busy=false;
function render(){const b=BOOKS[cur];$("rdT").textContent="📖 "+b.t;$("rdPg").textContent=b.p[page];$("rdN").textContent="Page "+(page+1)+" of "+b.p.length;$("rdP").style.visibility=page>0?"visible":"hidden";$("rdX").style.visibility=page<b.p.length-1?"visible":"hidden"}
function turn(d){if(busy)return;const b=BOOKS[cur];if(page+d<0||page+d>=b.p.length)return;busy=true;const pg=$("rdPg");pg.style.transformOrigin=d>0?"left center":"right center";pg.style.transition="transform .28s ease-in";pg.style.transform=`rotateY(${d>0?-90:90}deg)`;if(onFlip)onFlip(d);
 setTimeout(()=>{page+=d;render();pg.style.transition="none";pg.style.transform=`rotateY(${d>0?90:-90}deg)`;setTimeout(()=>{pg.style.transition="transform .28s ease-out";pg.style.transform="rotateY(0deg)"},30);setTimeout(()=>{busy=false},330);
  if(page===b.p.length-1)finished(cur)},290)}
function finished(i){const g=GK.G();g.read=g.read||{};if(!g.read[BOOKS[i].id]){g.read[BOOKS[i].id]=1;GK.S().data+=8;D.toast("📚 You finished “"+BOOKS[i].t+"” — Data +8, Education Index rises.");GK.news("📚 The ruler finished reading “"+BOOKS[i].t+"” in the Mahagranthalaya.");D.save()}}
$("rdX").onclick=()=>turn(1);$("rdP").onclick=()=>turn(-1);$("rdC").onclick=()=>{rd.style.display="none"};$("rdB").onclick=()=>{rd.style.display="none";if(onBack)onBack()};
function openBook(i){cur=i;page=0;busy=false;render();rd.style.display="flex";const g=GK.G();g.read=g.read||{};if(BOOKS[i].p.length===1)finished(i)}

/* ---------- the room ---------- */
window.DS_libraryScene=function(){let held=null,flip=0;const btns=[];
 GK.sub({bg:0x17110c,fog:[40,100],bounds:[-22,22,-16,16],st:{x:0,z:14,a:Math.PI},back:null,
  onLeave(){rd.style.display="none";btns.forEach(b=>b.remove())},
  build(ctx){const sc=ctx.sc,W=48,Dp=36;sc.add(new T.AmbientLight(0xffe8c8,.7));sc.add(new T.HemisphereLight(0xfff4e0,0x332211,.5));[[-14,10,-6],[14,10,-6],[0,10,8]].forEach(p=>{const l=new T.PointLight(0xffe2b0,1.1,40);l.position.set(...p);sc.add(l)});
   sc.add(B(W,.3,Dp,0x7a5a3a,0,-.15,0,{roughness:.4}));sc.add(B(W,.3,Dp,0xe8dcc0,0,14,0));[[W,14,.5,0,7,-Dp/2],[W,14,.5,0,7,Dp/2],[.5,14,Dp,-W/2,7,0],[.5,14,Dp,W/2,7,0]].forEach(w=>sc.add(B(w[0],w[1],w[2],0x8a4a30,w[3],w[4],w[5])));
   const dr=[];GK.door(sc,dr,-1.8,Dp/2-.2,3.6,5.4,1,0x5a3a1a);dr[0].open=1;dr[0].target=1;
   /* shelves: three walls, ~900 instanced books */
   const rows=5,bk=new T.InstancedMesh(new T.BoxGeometry(.5,1.4,.9),new T.MeshStandardMaterial({roughness:.7}),1000),du=new T.Object3D(),cc=new T.Color();let n=0;const pal=[0x8a2a2a,0x2a4a8a,0x2a6a3a,0x8a6a2a,0x5a2a6a,0x3a3a3a,0xa0502a,0x2a7a7a];
   const wall=(len,fix,ry,get)=>{sc.add(B(ry?1.2:len,10.4,ry?len:1.2,0x4a2e16,...get(0,5.2,0)));for(let r=0;r<rows;r++){const y=1.4+r*2;sc.add(B(ry?1.3:len,.2,ry?len:1.3,0x5a3a1a,...get(0,y,0)));const cnt=Math.floor(len/.62);for(let i=0;i<cnt&&n<1000;i++){const o=-len/2+.4+i*.62+(Math.random()-.5)*.08,p=get(o,y+.8,0);du.position.set(p[0],p[1],p[2]);du.rotation.set(0,ry,0);du.scale.set(.8+Math.random()*.5,.85+Math.random()*.25,1);du.updateMatrix();bk.setMatrixAt(n,du.matrix);cc.setHex(pal[Math.floor(Math.random()*pal.length)]);bk.setColorAt(n,cc);n++}}};
   wall(W-2,0,0,(o,y)=>[o,y,-Dp/2+.8]);wall(Dp-2,0,Math.PI/2,(o,y)=>[-W/2+.8,y,o]);wall(Dp-2,0,-Math.PI/2,(o,y)=>[W/2-.8,y,o]);bk.count=n;bk.instanceColor.needsUpdate=true;sc.add(bk);
   const lab=window.DS_H&&DS_H.label&&GK.LBL;
   /* reading tables */
   [-15,-5,5,15].forEach(x=>{sc.add(B(5,.9,2,0x6a4a2a,x,.45,9));sc.add(B(1.3,.08,.9,0xf4efe0,x-1,.95,9));sc.add(B(1.3,.08,.9,0xf4efe0,x+1,.95,9.1));ctx.solids.push({x,z:9,r:3})});
   /* eight lecterns with real books */
   const items=[];BOOKS.forEach((b,i)=>{const x=-16.5+(i%4)*11,z=i<4?-6:2,g=new T.Group();g.position.set(x,0,z);sc.add(g);g.add(C(.45,2,0x4a2e16,0,1,0));const top=B(1.8,.12,1.3,0x5a3a1a,0,2.1,0);top.rotation.x=-.3;g.add(top);
    const bkm=new T.Group();bkm.position.set(0,2.35,.05);bkm.rotation.x=-.3;[-1,1].forEach(s=>{const p=B(.78,.09,1.1,0xf4efe0,s*.4,0,0);p.rotation.z=s*-.06;bkm.add(p)});bkm.add(B(1.7,.07,1.2,b.c,0,-.08,0));g.add(bkm);
    const gl=mesh(new T.CylinderGeometry(.9,.9,.04,20),M3(b.c,glow(b.c,.8)),x,.03,z);sc.add(gl);ctx.solids.push({x,z,r:1.2});
    if(lab){const l=lab("📖 "+b.t.split("—")[0].trim());l.position.set(x,4.2,z);sc.add(l)}
    const ip={x,z:z+(i<4?2.4:2.4),r:3.2,label:"📖 Pick up: "+b.t,fn:()=>{if(held===i){putBack()}else if(held===null){pick(i)}else D.toast("Put your current book back first.")}};ctx.ip.push(ip);items.push({g:bkm,ip,i})});
   /* librarian */
   const lib=GK.person(sc,0x7a3a2a,false,0);lib.position.set(0,0,-11);lib.rotation.y=0;sc.add(B(3.4,1.1,1.3,0x5a3a1a,0,.55,-12.6));ctx.solids.push({x:0,z:-12.4,r:2.4});
   if(lab){const l=lab("📚 Granthapal Rudra (Librarian)");l.position.set(0,5.2,-11);sc.add(l)}
   ctx.ip.push({x:0,z:-9,r:4,label:"📚 Granthapal Rudra (Librarian)",fn:()=>{const r=Object.keys(GK.G().read||{}).length,t="Welcome to the Mahagranthalaya, "+A()+". Each lectern holds a book you may pick up, carry and read. You have finished "+r+" of "+BOOKS.length+". Finish them all and the scholars will speak of your learning.";X.say("Granthapal Rudra",t);speak("Granthapal Rudra",t);setTimeout(X.hideSay,8000)}},{x:-19,z:12,r:4,label:"📊 Library report & endowment",fn:()=>GK.library()},{x:0,z:14,r:3,label:"🚪 Back to the campus",fn:()=>{const b=[...document.querySelectorAll("button")].find(x=>x.textContent.includes("Leave"));b&&b.click()}});
   ctx.places=[{label:"📖 Lecterns (first row)",x:-8,z:-3,dz:0},{label:"📚 Librarian",x:0,z:-9,dz:0},{label:"🚪 Door",x:0,z:14,dz:0}];
   /* the book you carry */
   const hb=new T.Group();hb.visible=false;sc.add(hb);const cover=B(.75,1,.12,0x2a4a8a,0,0,0);hb.add(cover);const pages=B(.68,.92,.09,0xf4efe0,.02,0,.06);hb.add(pages);const fl=new T.Group();fl.position.set(-.34,0,.11);const fp=B(.66,.9,.015,0xf8f2e2,.33,0,0);fl.add(fp);hb.add(fl);
   function pick(i){held=i;const it=items[i];it.g.visible=false;cover.material.color.setHex(BOOKS[i].c);hb.visible=true;btnRead.style.display="";openBook(i);onBack=putBack;onFlip=()=>{flip=1}}
   function putBack(){if(held===null)return;items[held].g.visible=true;held=null;hb.visible=false;btnRead.style.display="none";rd.style.display="none"}
   const btnRead=GK.mkb("📖 Read my book",()=>{if(held!==null)openBook(held)},"#2a5a3a");btnRead.style.display="none";btns.push(btnRead);
   ctx.update=(t,dt)=>{const c=GK.getCampus();if(!c)return;const st=c.st;dr[0].target=(Math.hypot(st.x,st.z-Dp/2)<5||t<2.4)?1:0;GK.animDoors(dr,dt);X.anim(lib,t,0,false);
    items.forEach(it=>{it.ip.label=held===it.i?"📚 Put back: "+BOOKS[it.i].t:held===null?"📖 Pick up: "+BOOKS[it.i].t:"📖 "+BOOKS[it.i].t+" (hands full)"});
    if(held!==null){const f=Math.sin(st.a),z=Math.cos(st.a);hb.position.set(st.x+f*1.3+z*.55,1.7+Math.sin(t*2)*.03,st.z+z*1.3-f*.55);hb.rotation.y=st.a+Math.PI;if(flip>0){flip=Math.max(0,flip-dt*2.5);fl.rotation.y=-Math.sin((1-flip)*Math.PI)*2.6}else fl.rotation.y=0}}}})};
})();
