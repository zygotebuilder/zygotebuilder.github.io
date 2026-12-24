/* street-life.js — the city's people. Citizens walk the footpaths beside the roads, wait at the kerb for the signal, and notice their ruler:
   some turn, some stop to talk, a few say something sharp or funny, most simply go about their day. They are not a chorus of praise. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,hab=pi=>!window.DS_hab||DS_hab(pi),speak=(w,t)=>window.DS_speak&&DS_speak(w,t);
const A=()=>S().ruler&&S().ruler.g==="queen"?"Maharani":"Maharaj";
const ROLES=["Shopkeeper","Engineer","Student","Elder","Doctor","Pilot","Farmer","Traveller from Jala Prime","Teacher","Auto driver"],COL=[0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a,0x8a3a8a,0xe0e0d0,0xd6773a,0x2a8a8a];
/* what citizens say: a mix of everyday talk, honest complaints, curiosity and humour, shaped by how the realm is doing */
function line(role){const s=S(),dh=s.dharmaIndex||0,up=s.planets.filter(p=>p.unlocked).length,a=A(),pool=[
 `Namaste, ${a}. Mind the crossing, the signal is about to change.`,
 `The new expressway saved me forty minutes, ${a}. The horns on the service road, less so.`,
 `Pardon me, ${a}, when will the footpath on the west road be widened?`,
 `Is it true the Tamasi breathe what we breathe out? Then we must keep our forests, no?`,
 `My grandmother says our streets follow the old mandala. My son says they follow a traffic algorithm. Perhaps both are true.`,
 `I will not flatter you, ${a}: prices at the bazaar are high this month. Look into it.`,
 `The Gurukul taught my daughter to measure rainfall and to recite Aryabhata. Now she corrects my arithmetic.`,
 `You walk among us without a crowd? That is rare. I noticed.`,
 `Excuse me, does the ruler also wait for the green? I hope so.`,
 `The solar field hums all night. Some say it keeps the dogs awake. I say it keeps the lamps lit.`,
 `Are you really the ${a}? I thought you would be taller. Forgive me, that came out wrong.`,
 `We planted neem along the service road. The Architect asked us first. That was new.`,
 `If the signal is red for everyone, it is red for the ruler too. The children are watching.`];
 if(up>=2)pool.push(`My cousin writes from the second world: water everywhere, and he is learning to swim at forty.`);
 if(dh<-20)pool.push(`People are uneasy, ${a}. Taxes feel heavy and the courts feel slow.`,`I came to ask a plain thing: why did the Sabha take so long to decide the road tax?`);
 if(dh>30)pool.push(`It has been a fair year. I will say so plainly, and complain again tomorrow.`);
 const own={Shopkeeper:[`Business is brisk on the service road. Keep the signals well timed: late customers are lost customers.`],Engineer:[`The signal controller runs the same scheduling logic as our launch windows. Ancient rhythm, modern clock.`],
  Student:[`We learned that Charaka warned about sleep and my physics teacher warned about screens. Both said sleep.`],Elder:[`In my youth this plateau was dust. Now we speak of other worlds. Keep the old songs alive, ${a}.`],
  Doctor:[`Fewer accidents since the lights went up. Prevention was Charaka's way and it is the statisticians' way too.`],Pilot:[`The space port hum reaches even here. Launch nights keep the whole city awake and proud.`],
  Farmer:[`The bioreactor soil is rich, but I still ask the old farmers when to sow.`],"Traveller from Jala Prime":[`On Jala Prime we walk beside the water. Here I walk beside the traffic, and both feel like home.`],
  Teacher:[`I teach the zero of Brahmagupta and the zero of the computer in the same hour. The children see no difference.`],"Auto driver":[`Fares are down, ${a}, but I will say this: the ring road is a gift.`]}[role]||[];
 const src=own.length&&Math.random()<.45?own:pool;return src[Math.floor(Math.random()*src.length)]}
const replies=["Hush, do not trouble the ruler with that.","He is right, you know.","She is always like this. Forgive her.","I was going to say the same, quietly.","Ask the Education Minister, not the street."];
function setup(sc){const roads=(sc.userData.roads||[]).filter(r=>r.w>=8&&r.w<24&&(Math.abs(r.z0-r.z1)<.5||Math.abs(r.x0-r.x1)<.5)&&Math.hypot(r.x1-r.x0,r.z1-r.z0)>30);if(!roads.length)return;
 const peds=[],day=window.DS_clock?DS_clock().day:1,n=Math.min(32,roads.length*2);
 for(let i=0;i<n;i++){const isChild=i>=n-3,r=roads[(i*7)%roads.length],horiz=Math.abs(r.z0-r.z1)<.5,role=isChild?"Child":ROLES[i%ROLES.length],p=X.person(COL[i%COL.length],i%3===1,false,{lite:1,child:isChild,asset:isChild?"child_citizen_"+(i%3+1):undefined});p.scale.setScalar(isChild?.66:.92);sc.add(p);
  peds.push({p,r,horiz,side:i%2?1:-1,u:Math.random(),dir:Math.random()<.5?1:-1,sp:(1.3+Math.random()*.5)*(.35+.65*day),role,child:isChild,observer:Math.random()<.6,hold:0,wait:false,len:Math.hypot(r.x1-r.x0,r.z1-r.z0)})}
 sc.userData.peds=peds;sc.userData.life=1}
function pos(q){const r=q.r,u=q.u,off=q.side*(r.w/2+.85);return q.horiz?[r.x0+(r.x1-r.x0)*u,r.z0+off]:[r.x0+off,r.z0+(r.z1-r.z0)*u]}
let convAt=0,last=performance.now()/1000;
(function loop(){requestAnimationFrame(loop);const sc=X.curScene();if(!sc||!sc.userData.peds)return;const t=performance.now()/1000,dt=Math.min(.06,t-last);last=t;const st=X.curSt(),busy=X.busy(),J=window.DS_junctions?DS_junctions():[];
 sc.userData.peds.forEach((q,i)=>{const[x,z]=pos(q),day=window.DS_clock?DS_clock().day:1;let moving=true;
  /* wait at the kerb for the signal */
  if(!q.wait){for(let k=0;k<J.length;k++){const j=J[k],on=q.horiz?Math.abs(j.z-q.r.z0)<1.5:Math.abs(j.x-q.r.x0)<1.5;if(!on)continue;const ahead=q.horiz?(j.x-x)*q.dir*Math.sign(q.r.x1-q.r.x0):(j.z-z)*q.dir*Math.sign(q.r.z1-q.r.z0);
    if(ahead>.8&&ahead<4.5&&DS_signalState(j)[q.horiz?0:1]!=="g"){moving=false;break}}}
  /* notice the ruler */
  let d=1e9;if(st&&!busy)d=Math.hypot(st.x-x,st.z-z);
  if(q.observer&&d<9){const ang=Math.atan2(st.x-x,st.z-z);q.p.rotation.y+=((((ang-q.p.rotation.y)%6.283)+9.425)%6.283-3.1416)*Math.min(1,dt*4);moving=false}
  if(t<q.hold)moving=false;
  if(moving){q.u+=q.dir*q.sp*(.18+.82*day)*dt/q.len;if(q.u>1||q.u<0){q.dir=-q.dir;q.u=Math.max(0,Math.min(1,q.u))}const dx=q.horiz?Math.sign(q.r.x1-q.r.x0):0,dz=q.horiz?0:Math.sign(q.r.z1-q.r.z0);q.p.rotation.y=Math.atan2(dx*q.dir,dz*q.dir)}
  const[px,pz]=pos(q);q.p.visible=day>.18||i<Math.max(2,Math.ceil(sc.userData.peds.length*.22));q.p.position.set(px,X.Hh(px,pz)+.2,pz);X.anim(q.p,t+i,moving?.7:0,t<q.hold&&d<9)});
 /* a citizen speaks to the ruler: not often, and not everyone */
 if(st&&!busy&&!D.modal&&t>convAt&&S().view==="world"&&(!window.DS_clock||DS_clock().day>.25)){let best=null,bd=6.5;sc.userData.peds.forEach(q=>{if(!q.observer)return;const[x,z]=pos(q),d=Math.hypot(st.x-x,st.z-z);if(d<bd){bd=d;best=q}});
  if(best){convAt=t+22+Math.random()*14;best.hold=t+8;const tx=line(best.role),who=best.role;X.say(who,tx);speak(who,tx);setTimeout(()=>{if(X.hideSay)X.hideSay()},6500);
   if(Math.random()<.4){const[bx,bz]=pos(best),b2=sc.userData.peds.find(q=>q!==best&&q.observer&&Math.hypot(pos(q)[0]-bx,pos(q)[1]-bz)<9);if(b2){b2.hold=t+11;setTimeout(()=>{const r=replies[Math.floor(Math.random()*replies.length)];X.say(b2.role,r);speak(b2.role,r);setTimeout(()=>X.hideSay&&X.hideSay(),4500)},6800)}}}}})();
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.roads||!sc.userData.marks||!sc.userData.hw||sc.userData.life||s.view!=="world"||s.visit)return;if(!hab(s.selectedPlanet))return;try{setup(sc)}catch(e){console.error("street-life",e)}},1200);
})();
