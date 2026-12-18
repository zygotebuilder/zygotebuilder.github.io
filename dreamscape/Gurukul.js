/* Gurukul.js — Vidya Mahavihara: a Nalanda / Takshashila-style university for the empire.
   Eight Peeths (modern science first, civic education & empathy beside it), an inbuilt museum, a walkable 3D campus,
   a responsible Education Minister who attends to every royal directive, petitions in the Sabha, and a Royal Garage destination. */
(()=>{"use strict";
if(!window.DS||!window.DS3)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,$=id=>document.getElementById(id),mesh=X.mesh,M3=X.M3;
const queen=()=>!!(S()&&S().ruler&&S().ruler.g==="queen"),A=()=>queen()?"Maharani":"Maharaj",RC=()=>queen()?0xd63a6b:0xff9933;
const speak=(w,t)=>window.DS_speak&&DS_speak(w,t),news=t=>{D.chron(t);window.DS_news&&DS_news(t)};
const B=(w,h,d,c,x,y,z,o)=>mesh(new T.BoxGeometry(w,h,d),M3(c,o),x,y,z),C=(r,h,c,x,y,z,o,n)=>mesh(new T.CylinderGeometry(r,r,h,n||16),M3(c,o),x,y,z),SP=(r,c,x,y,z,o)=>mesh(new T.SphereGeometry(r,16,12),M3(c,o),x,y,z),glow=(c,e)=>({emissive:c,emissiveIntensity:e||.8});
const LBL=t=>{const l=window.DS_H.label(t);if(l&&l.scale)l.scale.multiplyScalar(.42);return l};
const MIN_NAME="Acharya Bhaskar",KUL_NAME="Kulapati Aryamani",CUR_NAME="Curator Vasundhara";

/* ---------- the eight Peeths ---------- */
const FAC=[
 {n:"Vigyan Peeth",icon:"🔬",col:0x2aa9d6,sub:"Modern Science & Technology — the first priority",subj:"Physics · Chemistry · Biology · Computing & AI · Robotics · Climate & Planetary Science",ins:"Pairs the laboratory with Kanada's atomic idea and Sushruta's craft: every child builds, measures and tests before they recite.",eff:"+Data every second",max:6,
  L:[["Teacher","Observe first, believe later. That is how Kanada found the atom, and how you will find the next world."],["Student","Acharya, our robot just balanced on one leg!"],["Teacher","Then ask why it did not fall. Science begins at that question."]]},
 {n:"Khagola Peeth",icon:"🔭",col:0x6a5acd,sub:"Astronomy, Space & Planetary Science",subj:"Orbital mechanics · Astrophysics · Rocketry · Planetary habitats · Jyotisha as the history of sky-watching",ins:"Descends from Aryabhata's observatory and the Jantar Mantar. Students plan the very moon landings the empire flies.",eff:"+Data every second",max:5,
  L:[["Teacher","Aryabhata taught that the Earth turns. Today you will compute how a rocket leaves it."],["Student","Can we land on the next moon ourselves?"],["Teacher","First the mathematics. Then the courage."]]},
 {n:"Ganita Peeth",icon:"📐",col:0xd6a62a,sub:"Mathematics, Logic & Data",subj:"Number theory · Calculus (Madhava's series) · Statistics · Algorithms · Panini's grammar as the first formal language",ins:"Shunya was born here in thought. Brahmagupta, Madhava and Ramanujan are taught as living colleagues.",eff:"+☸ Influence every second",max:5,
  L:[["Teacher","Brahmagupta gave the world the zero. Imagine arithmetic without it."],["Student","So nothing can be something?"],["Teacher","Exactly. Nothing, placed well, changes every number."]]},
 {n:"Jeevan Peeth",icon:"🌿",col:0x2f9e5a,sub:"Life Sciences, Ayurveda & Ecology",subj:"Anatomy · Genetics · Nutrition · Charaka's medicine · Sushruta's surgery · Ecology · Yoga & mental health",ins:"The healers of Takshashila trained here: Jivaka, Charaka, Sushruta, joined by modern genetics and public health.",eff:"+Dharma slowly",max:5,
  L:[["Teacher","Charaka said a healer treats the person, not only the disease."],["Student","Can a plant teach us medicine?"],["Teacher","Every plant has taught us something. Listen, then test it."]]},
 {n:"Darshana Peeth",icon:"🕉",col:0xb04a8a,sub:"Philosophy, Ethics & the Art of Debate",subj:"Nyaya logic · Vedanta · Buddhist & Jain thought · Ethics of AI · Shastrartha (formal debate)",ins:"Nalanda's debate courts live again: scholars of every school argue with respect and leave wiser.",eff:"+Dharma slowly",max:5,
  L:[["Teacher","In Nalanda we won a debate by understanding the other side better than they did."],["Student","Even if I disagree?"],["Teacher","Especially then."]]},
 {n:"Nagrik Peeth",icon:"🤝",col:0xe0613a,sub:"Civic Education & Empathy — Seva Vidya",subj:"Empathy circles · Service learning · Constitutional duties · Mediation · Clean-city stewardship · Care for elders · Environmental ethics",ins:"Ashoka's edicts taught that a good ruler cares for every living being. Every student serves the city before they graduate.",eff:"+Dharma, calms unrest",max:5,
  L:[["Teacher","Today you will sit with someone whose life is unlike yours, and only listen."],["Student","I thought he was angry, but he was just lonely."],["Teacher","That is the beginning of empathy, and of good citizenship."]]},
 {n:"Kala Peeth",icon:"🎭",col:0xc2457a,sub:"Arts, Music & Languages",subj:"Natya Shastra · Ragas & composition · Sculpture · Murals in the Ajanta tradition · Sanskrit, Tamil, Pali and world languages",ins:"A civilisation remembers itself through its songs. Students perform for the city every month.",eff:"+☸ Influence every second",max:5,
  L:[["Teacher","A raga is mathematics that breathes."],["Student","Acharya, I wrote a song for our new dome."],["Teacher","Then sing it, and the dome will become a home."]]},
 {n:"Rajya Peeth",icon:"⚖",col:0x4a6a9a,sub:"Governance, Economics & Law",subj:"Arthashastra · Dharmashastra · Modern economics · Public administration · Space law · Fair taxation",ins:"Chanakya's school of statecraft, taught with budgets, audits and the rights of every subject.",eff:"+Kosha every second",max:5,
  L:[["Teacher","Chanakya wrote: in the happiness of his subjects lies the king's happiness."],["Student","And if the treasury is empty?"],["Teacher","Then a good tax is light, and a good audit is honest."]]}];

/* ---------- every planet has its own Gurukul; its Bhugol (Geography) Peeth teaches that world's own composition ---------- */
const GEO={bhumi:["Soils, mountains, rivers and the monsoon","Terracing, flood plains and the tectonic story of the Earth-shard: how a world of rock learns to grow food."],jala:["Oceans, currents, tides and ice","Reading the sea: salinity, upwelling, coral reefs and how a water-world shares its weather."],vayu:["Atmosphere, jet streams and weather","Why air moves, how pollution travels and how a thin sky can be made breathable."],agni:["Volcanism, geothermal heat and mineral veins","Living beside fire: lava tubes, geothermal power and the metals the belt gives us."],akasha:["Orbits, radiation and starlight","Navigating the ether: magnetic fields, cosmic rays and the long dark between lamps."],soma:["Regolith, low gravity and polar ice","Farming by moonlight: mapping ice, dust and the quiet geology of a small world."],prana:["Forests, biomes and living systems","How a green world regulates itself: canopies, rivers of life and the rhythm of seasons."],vajra:["Lightning belts, gravity and crystal geology","Building under thunder: storm science, dense gravity and the crystal seams below."]};
const PL=pi=>D.PLANETS[pi],hab=pi=>!window.DS_hab||DS_hab(pi),PI=()=>S().selectedPlanet||0,geoF=pi=>({n:PL(pi).n+" Bhugol Peeth",icon:"🌍",col:parseInt(PL(pi).col.slice(1),16)}),lvG=pi=>(G().geo&&G().geo[pi])||1;
/* ---------- museum exhibits ---------- */
const mv=()=>Object.keys(S().moonVisit||{}).length,up=()=>S().planets.filter(p=>p.unlocked).length;
const EXH=[
 {n:"The Shattered Asteroid",c:0x8a8a96,sh:"s",ok:()=>true,hint:"",t:"A fragment of the great asteroid that split in two. One shard struck Earth's ancestor world; the other fell on Tamas. Its metal is found nowhere else."},
 {n:"Shunya — Birth of Zero",c:0xe8d9a0,sh:"t",ok:()=>G().lv[2]>=1,hint:"Needs Ganita Peeth level 1.",t:"Brahmagupta's rules for zero, copied on birch bark. A single circle that powers every computer in the empire."},
 {n:"Aryabhata's Armillary",c:0xd6a62a,sh:"t",ok:()=>G().lv[1]>=2,hint:"Needs Khagola Peeth level 2.",t:"Rings of brass showing the turning Earth. Aryabhata measured the sky from Kusumapura without a telescope."},
 {n:"Sushruta's Instruments",c:0xc0c8d0,sh:"b",ok:()=>G().lv[3]>=2,hint:"Needs Jeevan Peeth level 2.",t:"Replicas of 120 surgical tools described two thousand years ago, including those for repairing the nose and the eye."},
 {n:"Nalanda Library Diorama",c:0xb5533a,sh:"b",ok:()=>G().lv[4]>=2||G().endow>=1,hint:"Needs Darshana Peeth level 2, or endow the Library.",t:"The Dharmaganja at Nalanda had three great buildings and nine storeys. Ten thousand students lived and argued here."},
 {n:"Ashoka's Edict Pillar",c:0xd8cfb0,sh:"c",ok:()=>G().lv[5]>=2,hint:"Needs Nagrik Peeth level 2.",t:"The edicts ask every ruler to care for the sick, plant trees, dig wells and treat every faith with respect."},
 {n:"Lunar Regolith",c:0x9a9aa2,sh:"s",ok:()=>mv()>0,hint:"Walk on a moon with 🌙 Moon Landings.",t:"Four samples collected by the ruler's own hands, now studied by the children of Vigyan Peeth."},
 {n:"Chandrayaan 10 Model",c:0xf0f0f4,sh:"t",ok:()=>up()>=2,hint:"Claim a second world.",t:"The reusable ship that carries twenty to fifty settlers. Every student must build one in paper before touching a real one."},
 {n:"Panchabhuta Orrery",c:0x39d0ff,sh:"o",ok:()=>up()>=2,hint:"Claim a second world.",t:"Earth, Water, Air, Fire and Ether orbit in brass. Each ring glows when its world is habitable."},
 {n:"Tamasi Relic",c:0xe0b84a,sh:"t",ok:()=>!!((S().end||{}).mode)||((S().story||{}).ch>=4),hint:"Make lasting contact with the Tamasi.",t:"A star-chart left by the Tamasi: proof that the second shard's children also studied the sky and remembered us."},
 {n:"Dyson Sphere Maquette",c:0xffd56b,sh:"o",ok:()=>!!(S().end||{}).mode,hint:"Resolve the war with the Tamasi.",t:"A star wrapped in a shell of light. The oldest dream of both peoples."},
 {n:"Hall of Empathy",c:0xe0613a,sh:"h",ok:()=>!!G().mw,hint:"Order the Minister to open the museum wing.",t:"Children stand in another person's story: a farmer's drought, a refugee's night, a healer's long shift. Visitors leave quieter and kinder."}];

/* ---------- state ---------- */
function G(){const s=S();if(!s.guru)s.guru={lv:[1,1,1,1,1,1,1,1],sch:0,mw:0,endow:0,emp:0,sc:0,proj:[],visits:0,pos:{},geo:{},pct:6,fund:0,funded:0,lastK:null,lastGrad:Date.now(),batches:0,nextPet:Date.now()+150000,empEnd:0};const g=s.guru;if(!g.lv)g.lv=[1,1,1,1,1,1,1,1];if(!g.pos)g.pos={};if(!g.geo)g.geo={};if(!(g.pct>=6))g.pct=6;if(!(g.fund>=0))g.fund=0;return g}
const EI=()=>{const g=G(),L=g.lv,sum=L.reduce((a,b)=>a+b,0);return Math.min(100,Math.round(sum/41*70+L[0]/6*10+L[5]/5*10+g.sch*2+g.endow+(g.mw?2:0)+lvG(PI())+Math.min(6,Object.keys(g.read||{}).length)))};
const students=()=>Math.floor(40+S().planets.reduce((a,p)=>a+(p.population||0),0)*1.5+EI()*4+G().sch*30);
const cost=(k,f)=>{const g=G(),now=Date.now();
 if(k==="fac"){const L=g.lv[f];if(L>=FAC[f].max)return null;return{d:Math.round((f===0||f===5?.8:1)*45*Math.pow(L+1,1.45)),i:12*(L+1),t:30+L*15,name:"Expand "+FAC[f].n+" to level "+(L+1)}}
 if(k==="sch"){if(g.sch>=5)return null;return{d:60*(g.sch+1),i:30*(g.sch+1),t:40,name:"Scholarship drive (level "+(g.sch+1)+")"}}
 if(k==="mw"){if(g.mw)return null;return{d:150,i:80,t:75,name:"Open the museum's Hall of Empathy"}}
 if(k==="emp"){if(g.empEnd>now)return null;return{d:30,i:60,t:40,name:"Empathy Week across the empire"}}
 if(k==="geo"){const L=lvG(f);if(L>=5)return null;return{d:Math.round(40*Math.pow(L+1,1.4)),i:10*(L+1),t:30+L*12,name:"Expand the Bhugol Peeth of "+PL(f).n+" to level "+(L+1)}}
 if(k==="end"){if(g.endow>=5)return null;return{d:100*(g.endow+1),i:50*(g.endow+1),t:35,name:"Endow the Mahagranthalaya (level "+(g.endow+1)+")"}}return null};

/* ---------- Education Minister: attends to every directive ---------- */
let campusOn=null; // {mode, minister, player, rebuild}
const OKL=["At once, "+"RULER"+". I shall attend to it personally.","It will be done, RULER. I will not leave the site until it is finished.","A wise decision, RULER. I will brief the Peeth heads immediately.","Consider it ordered. You will have my report as soon as it is complete."];
function attend(text){const who=MIN_NAME,line=text||OKL[Math.floor(Math.random()*4)].replace("RULER",A());speak(who,line);
 if(campusOn&&campusOn.minister){campusOn.minister.go=Date.now()+9000;X.say(who,line);setTimeout(X.hideSay,6000)}else D.toast("🎓 "+who+": "+line)}
function issue(k,f){const g=G(),c=cost(k,f),s=S();if(!c)return D.toast("Nothing more to do here right now.");
 const ff=Math.min(g.fund,c.i);if(s.data<c.d||s.influence<c.i-ff)return D.toast("Need "+c.d+" Data and ☸"+(c.i-ff)+(ff?" (the Education Budget covers ☸"+Math.floor(ff)+")":"")+".");
 if(g.proj.some(p=>p.k===k&&p.f===f))return D.toast("The Minister is already working on that.");
 s.data-=c.d;s.influence-=c.i-ff;g.fund-=ff;g.proj.push({k,f:f||0,end:Date.now()+c.t*1000,name:c.name});if(k==="emp")g.empEnd=Date.now()+300000;
 news("🎓 By royal order: "+c.name+". The Education Minister has taken charge.");attend();D.save();if(campusOn&&campusOn.rebuild)campusOn.rebuild(true)}
function complete(p){const g=G(),s=S();let msg="";
 if(p.k==="fac"){g.lv[p.f]++;msg=FAC[p.f].n+" now stands at level "+g.lv[p.f]+". New classrooms are open."}
 else if(p.k==="geo"){g.geo[p.f]=lvG(p.f)+1;msg="The Bhugol Peeth of "+PL(p.f).n+" now stands at level "+g.geo[p.f]+"."}
 else if(p.k==="sch"){g.sch++;msg="The scholarship drive brought hundreds more children to the campus."}
 else if(p.k==="mw"){g.mw=1;msg="The Hall of Empathy is open in the museum."}
 else if(p.k==="end"){g.endow++;msg="The Mahagranthalaya has received new manuscripts and a reading hall."}
 else if(p.k==="emp"){g.emp++;s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+5);msg="Empathy Week touched every school. Dharma +5."}
 news("🎓 "+msg);const line="Report, "+A()+": "+msg;speak(MIN_NAME,line);
 if(campusOn&&campusOn.minister){campusOn.minister.go=Date.now()+9000;X.say(MIN_NAME,line);setTimeout(X.hideSay,6500);if(campusOn.rebuild)setTimeout(()=>campusOn&&campusOn.rebuild&&campusOn.rebuild(true),400)}
 else if(!D.modal&&!X.busy())D.show("🎓 Education Minister's report",MIN_NAME,`<div class="codex">${line}</div><p style="font-size:12.5px">Education Index: <b>${EI()}</b> · Students: <b>${students()}</b></p>`);else D.toast("🎓 "+msg);
 D.save()}
/* petitions: the Minister brings real proposals to the ruler */
function petition(){const g=G();let f=0;g.lv.forEach((l,i)=>{if(l<g.lv[f]||(l===g.lv[f]&&i===0))f=i});if(g.lv[0]<=g.lv[f]+1)f=0;
 const c=cost("fac",f);if(!c){g.nextPet=Date.now()+300000;return}
 const need=["its laboratories are overcrowded","too many students share one telescope","our mathematicians need more halls","our healers need a bigger garden","the debate court is full every day","the empathy circles have a waiting list","the music rooms are too small","the students of governance need more mentors"][f];
 const line=`${A()}, ${FAC[f].n} is the weakest wing of the Gurukul, and ${need}. Education is the empire's first investment. May I expand it?`;speak(MIN_NAME,line);
 D.show("🎓 Petition from the Education Minister",MIN_NAME,`<div class="codex">${line}</div><button class="go" id="gp1">Approve: ${c.name} — ${c.d} Data, ☸${c.i}</button><button class="go" id="gp2" style="background:#2a3a5a">Show me the campus</button><button class="go" id="gp3" style="background:#5a2a2a">Not now</button>`);
 $("gp1").onclick=()=>{D.closeModal();issue("fac",f)};$("gp2").onclick=()=>{D.closeModal();openCampus({sav:Object.assign({},X.curSt()||{})})};$("gp3").onclick=()=>{D.closeModal();speak(MIN_NAME,"As you command, "+A()+". I will bring it again when the budget allows.")};
 g.nextPet=Date.now()+300000+Math.random()*120000}
window.DS_gurukulFund=n=>{const g=G();g.funded=(g.funded||0)+n;g.sc+=3;D.toast("🎓 The Gurukul thanks you — Education Index rises.")};
window.DS_gurukulGoal=()=>{const s=S();if(s.walked&&!G().visits)return["Visit the 🎓 Gurukul — your Education Minister is waiting. Use 🧭 Go to or the Royal Garage.",()=>gurukulPanel()];return null};
setInterval(()=>{const s=S();if(!s||!s.onboarded)return;const g=G(),L=g.lv,now=Date.now();
 s.data+=(L[0]*.05+L[1]*.03+g.endow*.03);s.influence+=(L[2]*.015+L[6]*.01);s.dharmaIndex=Math.min(100,(s.dharmaIndex||0)+L[3]*.002+L[4]*.002+L[5]*.004);if(s.fin)s.fin.k+=L[7]*.03;if(s.realm&&s.realm.unrest>0)s.realm.unrest=Math.max(0,s.realm.unrest-L[5]*.01);
 s.planets.forEach((p,i)=>{if(p.unlocked&&hab(i))s.data+=lvG(i)*.02});
 {const cur=s.fin?s.fin.k:s.influence;if(g.lastK!=null&&cur>g.lastK){const cut=(cur-g.lastK)*Math.max(6,g.pct)/100;if(s.fin)s.fin.k-=cut;else s.influence-=cut;g.fund+=cut}g.lastK=s.fin?s.fin.k:s.influence}
 g.proj=g.proj.filter(p=>{if(now>=p.end){complete(p);return false}return true});
 if(now-g.lastGrad>90000){g.lastGrad=now;g.batches++;g.sc+=Math.max(1,Math.floor(EI()/8));if(g.batches%3===0)news("🎓 A new batch of scholars graduated from the Gurukul. Total scholars: "+g.sc+".")}
 if(now>=g.nextPet&&!D.modal&&!X.busy()&&s.walked)petition()},1000);

/* ---------- exterior in the capital + Royal Garage destination ---------- */
/* animated doors: leaves swing on hinges, opening inward as you approach */
let DOORS=[];
function door(parent,arr,x,z,w,h,sgn,col){const piv=new T.Group();piv.position.set(x,0,z);piv.add(B(w,h,.25,col||0x5a3a1a,sgn*w/2,h/2,0));piv.add(B(w-.6,.18,.3,0xb08a3a,sgn*w/2,h*.55,0,{metalness:.6}));piv.add(SP(.14,0xffd56b,sgn*(w-.5),h*.48,.22,{metalness:.8}));parent.add(piv);const d={piv,sgn,open:0,target:0};arr.push(d);return d}
function animDoors(arr,dt){arr.forEach(d=>{d.open+=(d.target-d.open)*Math.min(1,dt*3.2);d.piv.rotation.y=d.sgn*d.open*1.7})}
/* the campus stands on a level pad cut into the ground, so it is straight on the planet's base */
function flatten(sc,x,z,y){const gm=sc.children.find(o=>o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===900&&o.geometry.parameters.height===900);if(!gm)return;const pa=gm.geometry.attributes.position,rx=30,rz=24,sk=16;
 for(let i=0;i<pa.count;i++){const dx=Math.abs(pa.getX(i)-x),dz=Math.abs(pa.getZ(i)-z);if(dx>rx+sk||dz>rz+sk)continue;const e=Math.min(1,Math.max(0,Math.max(dx-rx,dz-rz))/sk),w=1-e*e*(3-2*e);pa.setY(i,pa.getY(i)*(1-w)+y*w)}pa.needsUpdate=true;gm.geometry.computeVertexNormals()}
const FP=[[0,0],[-23,-18],[23,-18],[-23,18],[23,18],[0,-18],[0,18],[-23,0],[23,0]];
function ext(sc,x,z){const H=X.Hh,y=FP.reduce((s,p)=>s+H(x+p[0],z+p[1]),0)/FP.length,g=new T.Group(),BR=0xb5533a,ST=0xe8dcc0;g.position.set(x,y,z);const a=(o)=>{g.add(o);return o};
 a(B(46,9,36,0x8a7a5a,0,-4.4,0));a(B(46,1.6,36,0xcfc3a6,0,.8,0));a(B(40,.8,30,ST,0,2,2));
 a(B(32,10,14,BR,0,7,-4));a(B(34,1.2,16,0x8a3a28,0,12.6,-4));
 for(let i=0;i<12;i++)a(C(.7,9,0xf4efe2,-15+i*2.7,6.5,5.2,{},12));
 a(B(7,9,.6,0x2a1a10,0,6.5,3.4));a(B(8.4,1.2,1.2,0xe8dcc0,0,11.4,3.6));
 a(mesh(new T.SphereGeometry(8,24,14,0,6.283,0,1.57),M3(0xf2f0e6,{roughness:.6}),0,13,-4));a(C(.5,6,0xffd56b,0,22.5,-4,{metalness:.8}));a(mesh(new T.ConeGeometry(.9,2.4,10),M3(0xffd56b,{metalness:.8}),0,26.5,-4));
 [-19,19].forEach(sx=>{for(let i=0;i<5;i++)a(B(8-i*1.1,3,8-i*1.1,BR,sx,4+i*3,-6));a(mesh(new T.ConeGeometry(2.2,3,8),M3(0xffd56b,{metalness:.7}),sx,20,-6));a(SP(2.4,0xf2f0e6,sx*.62,12.8,2))});
 for(let i=0;i<6;i++)a(SP(.5,0xff9933,-12+i*4.8,3.2,16,glow(0xffa030,.9)));
 a(C(.12,12,0xdddddd,-22,8,10));[0xff9933,0xffffff,0x138808].forEach((c,i)=>a(B(.08,.9,3.4,c,-22,13.2-i*.9,11.7)));
 for(let i=0;i<8;i++){const ax=-34+i*9.6;if(Math.abs(ax)<8)continue;a(C(.4,3,0x6a4a2a,ax,1.5,22));a(SP(2,0x2f8f4e,ax,4.2,22))}
 const gmod=window.DS_assets&&DS_assets.make("gurukul_exterior");if(gmod){g.children.slice(1,2).forEach(o=>0);g.children.slice().forEach(o=>{if(o.geometry&&o.geometry.parameters&&o.geometry.parameters.height===9)return;g.remove(o)});g.add(gmod)}
 flatten(sc,x,z,y);{const fl2=sc.userData.floors;if(fl2)fl2.push((px,pz)=>{const dx=px-x,dz=pz-z,inr=(w,d,c)=>Math.abs(dx)<w/2&&Math.abs(dz-c)<d/2;if(inr(34,16,-4))return y+13;if(Math.abs(Math.abs(dx)-19)<4.5&&Math.abs(dz+6)<4.5)return y+17;let h=null;if(inr(40,30,2))h=y+2.4;else if(inr(46,36,0))h=y+1.6;if(Math.abs(dx)<9&&dz>17&&dz<21){const r=y+2.4-(dz-17)/4*2.4;if(h==null||r>h)h=r}return h})}const ga=[];[-1,1].forEach(sx=>a(B(15,3.4,.8,0xcfc3a6,sx*15.5,1.7+.8,19)));[-8,8].forEach(px=>{a(C(.9,6,0xe8dcc0,px,3.8,19));a(SP(1,0xffd56b,px,7.2,19,{metalness:.8}))});door(g,ga,-8,19,7.6,5.2,1,0x6a3a1a);door(g,ga,8,19,7.6,5.2,-1,0x6a3a1a);sc.userData.guruGate={arr:ga,x,z:z+19};sc.add(g);return g}
/* land check: the whole footprint must be dry and flat, with water, shores, rivers and the sea kept well away */
const hasRoom=(sc,x,z,wl,ring,rs)=>{const H=X.Hh,hs=FP.map(p=>H(x+p[0],z+p[1]));if(Math.min(...hs)<wl+1.2||Math.max(...hs)-Math.min(...hs)>3)return false;
 for(let k=0;k<16;k++){const a=k*.3927;if(H(x+Math.cos(a)*ring,z+Math.sin(a)*ring)<wl+.4)return false}
 if(X.WV&&X.WV.r&&Math.abs(x-X.riverX(z))<rs)return false;if(X.WV&&X.WV.s&&x<X.seaX()+rs)return false;
 if((sc.userData.solid||[]).some(o=>Math.hypot(x-o.x,z-o.z)<o.r+34))return false;
 if((sc.userData.roads||[]).some(r=>r.x0!=null&&dseg(x,z,r)<24))return false;return true};
function dseg(x,z,r){const dx=r.x1-r.x0,dz=r.z1-r.z0,l=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((x-r.x0)*dx+(z-r.z0)*dz)/l));return Math.hypot(x-r.x0-dx*u,z-r.z0-dz*u)}
setInterval(()=>{const s=S(),sc=X.curScene();if(!s||!s.onboarded||!sc||!sc.userData.marks||!sc.userData.solid||sc.userData.guru||s.view!=="world"||s.visit)return;
 const pi=s.selectedPlanet;if(!hab(pi)||(s.cont&&s.cont[pi]))return;sc.userData.guru=1;const g=G(),wl=-2+s.planets[pi].water*.017;let p=g.pos[pi];
 if(p&&!hasRoom({userData:{solid:[]}},p.x,p.z,wl,14,30))p=null; /* an older saved spot that is wet or on a shore is re-chosen */
 if(!p){for(const[ring,rs]of[[36,60],[28,50],[20,40]]){for(let r=70;r<=300&&!p;r+=10)for(let k=0;k<24&&!p;k++){const a=k*.2618+r*.013,x=Math.cos(a)*r,z=Math.sin(a)*r;if(hasRoom(sc,x,z,wl,ring,rs))p={x,z}}if(p)break}
  if(p){g.pos[pi]=p;D.save()}else{D.toast("🎓 No safe dry land for the Gurukul has been found on this world yet.");return}}
 const gr=ext(sc,p.x,p.z),gy=gr.position.y;const lb=window.DS_H&&DS_H.label&&LBL("🎓 Gurukul — Vidya Mahavihara · "+PL(pi).n);if(lb){lb.position.set(p.x,gy+34,p.z);sc.add(lb)}
 sc.userData.solid.push({x:p.x,z:p.z,r:24,pass:true});sc.userData.marks.push({k:"gurukul",name:"Gurukul — Vidya Mahavihara",x:p.x,z:p.z,icon:"🎓",r:32})},700);
(function gateLoop(){requestAnimationFrame(gateLoop);const sc=X.curScene(),st=X.curSt();if(!sc||!st||!sc.userData.guruGate)return;const q=sc.userData.guruGate,near=Math.hypot(st.x-q.x,st.z-q.z)<34;q.arr.forEach(d=>d.target=near?1:0);animDoors(q.arr,.016)})();
if(window.DS_ENT)DS_ENT.gurukul=m=>openCampus({sav:Object.assign({},X.curSt()||{})});

/* ---------- walkable campus + museum ---------- */
const K={};let held=false,turn=0,lx=0;
addEventListener("keydown",e=>{K[e.key]=1;if(campusOn&&e.key.startsWith("Arrow"))e.preventDefault()});addEventListener("keyup",e=>K[e.key]=0);
const cv=$("c3d");cv.addEventListener("pointerdown",e=>{held=true;lx=e.clientX});addEventListener("pointerup",()=>held=false);cv.addEventListener("pointermove",e=>{if(held){turn-=(e.clientX-lx)*.006;lx=e.clientX}});
const ui=document.createElement("div");Object.assign(ui.style,{position:"absolute",left:"50%",bottom:"130px",transform:"translateX(-50%)",display:"none",gap:"8px",zIndex:75,flexWrap:"wrap",justifyContent:"center"});$("app").appendChild(ui);
const mkb=(t,f,bg)=>{const b=document.createElement("button");b.className="go";b.textContent=t;Object.assign(b.style,{width:"auto",padding:"9px 14px",margin:0});if(bg)b.style.background=bg;b.onclick=f;ui.appendChild(b);return b};
let IP=[],nearIP=null,LEAVE=null,PLACES=null;
const bAct=mkb("✋ Interact",()=>nearIP&&nearIP.fn()),bPl=mkb("📍 Places",()=>places(),"#2a3a5a"),bOut=mkb("🚪 Leave",()=>LEAVE&&LEAVE(),"#5a2a2a");
let seqTok=0;function seq(list,gap){const tok=++seqTok;let i=0;const step=()=>{if(tok!==seqTok)return;if(i>=list.length){X.hideSay();return}const[w,t]=list[i++];X.say(w,t);speak(w,t);setTimeout(step,gap||4800)};step()}
function places(){if(!PLACES)return;D.show("📍 Places on campus","Tap to walk straight there",PLACES.map((p,i)=>`<button class="go" data-pl="${i}" style="background:#2a3a5a">${p.label}</button>`).join(""));document.querySelectorAll("[data-pl]").forEach(b=>b.onclick=()=>{const p=PLACES[+b.dataset.pl],st=campusOn.st;st.x=p.x;st.z=p.z+(p.dz||4);st.a=Math.PI;D.closeModal()})}
function loopScene(sc,bounds,solids,st,people,onNear,extra){const cam=new T.PerspectiveCamera(60,innerWidth/innerHeight,.1,700),pl=X.person(RC(),queen(),true);sc.add(pl);
 return{scene:sc,cam,lock:1,walk:1,st,update(t,dt){const mv=(K.ArrowUp||K.w||held)?1:(K.ArrowDown||K.s)?-.6:0,sp=7*((K.Shift||window.DS_run)?1.9:1);st.a+=((K.ArrowLeft||K.a?1:0)-(K.ArrowRight||K.d?1:0))*dt*2.2+turn;turn=0;
  const nx=st.x+Math.sin(st.a)*mv*dt*sp,nz=st.z+Math.cos(st.a)*mv*dt*sp,okp=(x,z)=>x>bounds[0]&&x<bounds[1]&&z>bounds[2]&&z<bounds[3]&&!solids.some(o=>{const d=Math.hypot(x-o.x,z-o.z);return d<o.r&&d<Math.hypot(st.x-o.x,st.z-o.z)});
  if(okp(nx,nz)){st.x=nx;st.z=nz}else if(okp(nx,st.z))st.x=nx;else if(okp(st.x,nz))st.z=nz;
  pl.position.set(st.x,0,st.z);pl.rotation.y=st.a;X.anim(pl,t,Math.abs(mv));const f=[Math.sin(st.a),Math.cos(st.a)];cam.position.lerp(new T.Vector3(st.x-f[0]*8,5.2,st.z-f[1]*8),.12);cam.lookAt(st.x,2,st.z);
  people.forEach((p,i)=>{if(p.go&&Date.now()<p.go){const dx=st.x-p.q.position.x,dz=st.z-p.q.position.z,d=Math.hypot(dx,dz);if(d>3){p.q.position.x+=dx/d*dt*5;p.q.position.z+=dz/d*dt*5}p.q.rotation.y=Math.atan2(dx,dz);X.anim(p.q,t,d>3?.8:0,d<=3)}else{if(p.go){p.go=0}if(p.home){const dx=p.home.x-p.q.position.x,dz=p.home.z-p.q.position.z,d=Math.hypot(dx,dz);if(d>.6){p.q.position.x+=dx/d*dt*3;p.q.position.z+=dz/d*dt*3;p.q.rotation.y=Math.atan2(dx,dz)}}X.anim(p.q,t+i,0)}});
  nearIP=null;let bd=1e9;IP.forEach(o=>{const d=Math.hypot(st.x-o.x,st.z-o.z);if(d<o.r&&d<bd){bd=d;nearIP=o}});bAct.style.display=nearIP?"":"none";if(nearIP)bAct.textContent="✋ "+nearIP.label;if(extra)extra(t,dt)}}}
function hall(sc,solids,F,L,x,z,dir,fn,pending){const w=16,d=14,h=7+L*1.1,g=new T.Group(),a=o=>{g.add(o);return o};g.position.set(x,0,z);
 a(B(w,h,d,0xb5533a,0,h/2,0));a(B(w+1.2,1,d+1.2,0x8a3a28,0,h+.5,0));a(B(w+2,.6,d+2,0xcfc3a6,0,.3,0));
 for(let i=0;i<4;i++)a(B(.1,2.6,1.6,0x20160e,dir*(w/2+.02),h*.55,-5+i*3.4,glow(0xffd98a,.5)));
 a(B(.2,4.2,3.4,0x2a1a10,dir*(w/2+.05),2.1,0));a(B(1.4,.5,5,F.col,dir*(w/2+.4),4.6,0,glow(F.col,.5)));
 a(mesh(new T.SphereGeometry(3.4,18,10,0,6.283,0,1.57),M3(F.col,{metalness:.5,roughness:.4}),0,h+1,0));
 for(let i=0;i<L;i++)a(SP(.32,0xffe9a8,-5.5+i*2,h+.3,d/2+.4,glow(0xffd070,1)));
 sc.add(g);solids.push({x,z,r:9});const lb=window.DS_H&&DS_H.label&&LBL(F.icon+" "+F.n);if(lb){lb.position.set(x,h+8,z);sc.add(lb)}
 if(pending){const sc2=new T.Group();for(let i=0;i<4;i++){sc2.add(B(.3,h+5,.3,0xe0b030,-w/2+i*w/3,(h+5)/2,d/2+1.2));}sc2.add(B(w,.3,.3,0xe0b030,0,h+4,d/2+1.2));sc2.position.set(x,0,z);sc.add(sc2)}
 IP.push({x:x+dir*(w/2+3.5),z,r:5.5,label:F.icon+" "+F.n,fn})}
function person_(sc,col,q,s){const p=X.person(col,q,false,{lite:1});if(s)p.scale.setScalar(s);sc.add(p);return p}
function openCampus(o){o=o||{};if(!o.re&&X.busy())return;if(!o.re)campusOn=null;const pi=PI();if(!hab(pi))return D.toast("🎓 Terraform "+PL(pi).n+" first: its Gurukul rises once the world is habitable.");D.closeModal();G().visits=(G().visits||0)+(o.re?0:1);
 const sav=o.sav||campusOn&&campusOn.sav||null,sc=new T.Scene(),solids=[];IP=[];DOORS=[];const skyc=new T.Color(PL(pi).sky[1]).lerp(new T.Color(0xffffff),.35);sc.background=skyc;sc.fog=new T.Fog(skyc,70,230);
 sc.add(new T.AmbientLight(0xffffff,.75));sc.add(new T.HemisphereLight(0xfff6e0,0x44683a,.55));const sun=new T.DirectionalLight(0xfff0d0,1.2);sun.position.set(60,90,40);sc.add(sun);
 sc.add(B(220,.4,190,new T.Color(PL(pi).col).lerp(new T.Color(0x4a9a52),.5).getHex(),0,-.25,-10));sc.add(B(74,.3,110,0xe3d6b6,0,.02,-10));sc.add(B(18,.32,110,0xc9b88e,0,.04,-10));
 [[-1,1],[1,1]].forEach(()=>{});sc.add(B(150,5,1.2,0xcfc3a6,0,2.5,-70));sc.add(B(1.2,5,126,0xcfc3a6,-78,2.5,-7));sc.add(B(1.2,5,126,0xcfc3a6,78,2.5,-7));sc.add(B(70,5,1.2,0xcfc3a6,-43,2.5,56));sc.add(B(70,5,1.2,0xcfc3a6,43,2.5,56));[-8,8].forEach(x=>sc.add(C(1.2,9,0xe8dcc0,x,4.5,56)));sc.add(B(18,1.6,2,0xb5533a,0,9.4,56));const em=C(2.2,.4,0xffd56b,0,11,56,{metalness:.8},20);em.rotation.x=Math.PI/2;sc.add(em);const gL=door(sc,DOORS,-8,56,7.6,7.4,1,0x6a3a1a),gR=door(sc,DOORS,8,56,7.6,7.4,-1,0x6a3a1a);if(!o.re)gL.open=gR.open=1;const gt0=performance.now();
 /* stupa + pond + trees */
 sc.add(C(5,2,0xe8dcc0,0,1,-8));sc.add(mesh(new T.SphereGeometry(4,20,12,0,6.283,0,1.57),M3(0xf6f3ea),0,2,-8));sc.add(C(.3,4,0xffd56b,0,7,-8));solids.push({x:0,z:-8,r:6});
 sc.add(C(6,.5,0x2a9ad6,0,.25,26,{roughness:.2,metalness:.2},24));for(let i=0;i<7;i++){const a=i*.9;sc.add(SP(.7,0xf08aa8,Math.cos(a)*3.5,.7,26+Math.sin(a)*3.5))}solids.push({x:0,z:26,r:7});
 for(let z=-44;z<=44;z+=16)[-27,27].forEach(x=>{sc.add(C(.4,3.4,0x6a4a2a,x,1.7,z));sc.add(SP(2.4,0x2f8f4e,x,4.6,z));solids.push({x,z,r:1.6})});
 /* eight Peeths (west: 0-3, east: 4-7), library, museum, observatory */
 const hf=(f,x,z,d)=>hall(sc,solids,FAC[f],G().lv[f],x,z,d,()=>enterHall(f),G().proj.some(p=>p.k==="fac"&&p.f===f));[0,1,2,3].forEach((f,i)=>hf(f,-52,-30+i*20,1));[4,5,6,7].forEach((f,i)=>hf(f,52,-30+i*20,-1));hall(sc,solids,geoF(pi),lvG(pi),52,50,-1,()=>enterHall(8),G().proj.some(p=>p.k==="geo"&&p.f===pi));
 const le=G().endow,lib=new T.Group();lib.position.set(0,0,-56);for(let i=0;i<5+Math.min(le,2);i++)lib.add(B(30-i*3.4,3.2,16-i*2.2,i%2?0xb5533a:0xa04a30,0,1.6+i*3.2,0));lib.add(B(32,1,18,0xcfc3a6,0,.5,0));lib.add(mesh(new T.ConeGeometry(2.4,4,8),M3(0xffd56b,{metalness:.7}),0,8+(5+Math.min(le,2))*3.2-3,0));sc.add(lib);solids.push({x:0,z:-56,r:16});
 const ll=window.DS_H&&DS_H.label&&LBL("📚 Mahagranthalaya (Dharmaganja)");if(ll){ll.position.set(0,30,-56);sc.add(ll)}
 const mus=new T.Group();mus.position.set(-50,0,-58);mus.add(B(26,9,16,0xe8dcc0,0,4.5,0));mus.add(B(28,1,18,0x8a6a40,0,9.5,0));mus.add(B(5,6,.4,0x2a1a10,0,3,8.1));mus.add(mesh(new T.SphereGeometry(6,20,10,0,6.283,0,1.57),M3(0x6ab4ff,{transparent:true,opacity:.55,metalness:.4}),0,10,0));sc.add(mus);solids.push({x:-50,z:-58,r:14});
 const ml=window.DS_H&&DS_H.label&&LBL("🏺 Sangrahalaya — Museum");if(ml){ml.position.set(-50,22,-58);sc.add(ml)}
 const ob=new T.Group();ob.position.set(50,0,-58);ob.add(C(7,9,0xe8dcc0,0,4.5,0,{},24));ob.add(mesh(new T.SphereGeometry(7.2,24,12,0,6.283,0,1.57),M3(0xf2f0e6,{metalness:.5}),0,9,0));const tel=C(.8,9,0x333b4a,0,13,0);tel.rotation.z=.7;ob.add(tel);sc.add(ob);solids.push({x:50,z:-58,r:8});
 const ol=window.DS_H&&DS_H.label&&LBL("🔭 Yantra Mandir (Observatory)");if(ol){ol.position.set(50,22,-58);sc.add(ol)}
 if(G().proj.some(p=>p.k==="mw")){const sg=new T.Group();for(let i=0;i<3;i++)sg.add(B(.3,12,.3,0xe0b030,-9+i*9,6,9));sg.position.set(-50,0,-58);sc.add(sg)}
 /* people */
 const people=[],mkp=(name,col,q,x,z,ry,sc2)=>{const p=person_(sc,col,q,sc2);p.position.set(x,0,z);p.rotation.y=ry||0;const o={q:p,home:{x,z}};people.push(o);if(name){const lb=window.DS_H&&DS_H.label&&LBL(name);if(lb){lb.position.set(x,5.2,z);sc.add(lb)}}return o};
 const minister=mkp("🎓 "+MIN_NAME+" (Education Minister)",0x2b4c8a,false,8,18,3.6),kul=mkp("📜 "+KUL_NAME,0x8a3a8a,false,-6,40,0);
 [[-16,-18],[16,-18],[-16,10],[16,10]].forEach((p,i)=>{mkp(null,0xf0f0e0,i%2===1,p[0],p[1],i,1);for(let k=0;k<4;k++){const a=k*1.57+.4;const st=mkp(null,[0xd23a3a,0x3a7ad2,0xf2b134,0x4aa84a][k],k%2===0,p[0]+Math.cos(a)*3.2,p[1]+Math.sin(a)*3.2,a+3.1,.72)}});
 const curs={sit:1};
 IP.push({x:8,z:21,r:6,label:"🎓 Education Minister",fn:()=>ministerPanel()},{x:-6,z:37,r:6,label:"📜 Kulapati (Vice-Chancellor)",fn:()=>kulapati()},{x:0,z:-45,r:7,label:"📚 Mahagranthalaya",fn:()=>window.DS_libraryScene?DS_libraryScene():library()},{x:-50,z:-47,r:6,label:"🏺 Enter the Museum",fn:()=>museum(true)},{x:50,z:-47,r:6,label:"🔭 Yantra Mandir (Observatory)",fn:()=>observe()},{x:0,z:-2,r:7,label:"🧘 Stupa — a moment of calm",fn:()=>calm()},{x:0,z:51,r:5,label:"🚪 Leave through the gate",fn:()=>LEAVE()});
 PLACES=[{label:"🎓 Education Minister",x:8,z:21},{label:"📚 Mahagranthalaya (Library)",x:0,z:-45,dz:0},{label:"🏺 Museum",x:-50,z:-47,dz:0},{label:"🔭 Observatory",x:50,z:-47,dz:0},{label:"🌍 "+geoF(pi).n,x:40,z:50,dz:0}].concat(FAC.map((F,i)=>({label:F.icon+" "+F.n,x:i<4?-40:40,z:-30+(i%4)*20,dz:0}))).concat([{label:"🚪 Gate",x:0,z:48}]);
 const st=o.at||{x:0,z:48,a:Math.PI};
 campusOn={mode:"campus",pi,sav,st,minister,rebuild:(re)=>{if(!campusOn)return;const at={x:campusOn.st.x,z:campusOn.st.z,a:campusOn.st.a};campusOn=null;ui.style.display="none";openCampus({sav,at,re:true})}};
 LEAVE=()=>{leave(sav)};
 if(G().visits<2)news("🎓 The Gurukul of "+PL(pi).n+" teaches its own geography: "+GEO[PL(pi).id][0]+".");const obj=loopScene(sc,[-76,76,-68,54],solids,st,people.map(p=>p===minister?campusOn.minister:p),null,(t,dt)=>{const near=Math.hypot(st.x,st.z-56)<17||(!o.re&&performance.now()-gt0<2800);gL.target=gR.target=near?1:0;animDoors(DOORS,dt)});campusOn.minister=minister;
 X.start(obj,true);X.setMusic("court");ui.style.display="flex";bPl.style.display="";
 if(!o.re)setTimeout(()=>{if(campusOn){const line="Welcome to the Vidya Mahavihara, "+A()+". Eight Peeths, one museum, and every child in the empire is our concern.";X.say(MIN_NAME,line);speak(MIN_NAME,line);setTimeout(X.hideSay,6500)}},700)}
function leave(sav){seqTok++;X.hideSay();ui.style.display="none";campusOn=null;if(sav&&sav.i!=null){const w=X.buildWalk(sav);w.walk=1;X.start(w,false)}else{X.stop();window.DS_view&&DS_view(S().view)}X.setMusic(null)}
window.DS_gurukul=()=>openCampus({sav:Object.assign({},X.curSt()||{})});

/* ---------- panels ---------- */
function bar(v,max,c){return`<div class="bar"><i style="width:${v/max*100}%;background:${c||"#ff9933"}"></i></div>`}
function facultyPanel(f){const g=G(),F=FAC[f],L=g.lv[f],c=cost("fac",f),pend=g.proj.find(p=>p.k==="fac"&&p.f===f);
 D.show(F.icon+" "+F.n,F.sub,`<div class="codex"><b>Level ${L} / ${F.max}</b>${bar(L,F.max,"#"+F.col.toString(16).padStart(6,"0"))}<br><b>Subjects:</b> ${F.subj}<br><b>Tradition:</b> ${F.ins}<br><b>Effect:</b> ${F.eff}</div>
 <button class="go" id="fa1">▶ Attend a class</button>${pend?`<p style="font-size:12.5px">🔨 Under way: ${pend.name} — done in ${Math.max(0,Math.ceil((pend.end-Date.now())/1000))}s</p>`:c?`<button class="go" id="fa2" style="background:#2a5a3a">📜 Order the Minister: ${c.name} — ${c.d} Data, ☸${c.i}</button>`:`<p style="font-size:12.5px">This Peeth has reached its highest level.</p>`}`);
 $("fa1").onclick=()=>{D.closeModal();seq(F.L.map(l=>[l[0]==="Teacher"?"Acharya of "+F.n:"Student",l[1]]))};const b=$("fa2");if(b)b.onclick=()=>{D.closeModal();issue("fac",f)}}
function geoPanel(pi){const g=G(),F=geoF(pi),L=lvG(pi),c=cost("geo",pi),pend=g.proj.find(p=>p.k==="geo"&&p.f===pi),ge=GEO[PL(pi).id];
 D.show("🌍 "+F.n,"Local geography — every world's Gurukul studies its own composition",`<div class="codex"><b>Level ${L} / 5</b>${bar(L,5,"#"+F.col.toString(16).padStart(6,"0"))}<b>This world:</b> ${PL(pi).el}<br><b>Studies:</b> ${ge[0]}<br><b>Why it matters:</b> ${ge[1]}<br><b>Effect:</b> +Data every second from ${PL(pi).n}'s students</div><button class="go" id="ge1">▶ Attend a class</button>${pend?`<p style="font-size:12.5px">🔨 Under way: ${pend.name}</p>`:c?`<button class="go" id="ge2" style="background:#2a5a3a">📜 Order the Minister: ${c.name} — ${c.d} Data, ☸${c.i}</button>`:""}`);
 $("ge1").onclick=()=>{D.closeModal();seq([["Acharya of "+F.n,"On "+PL(pi).n+" we study "+ge[0].toLowerCase()+"."],["Student","Why is our world different from Earth, Acharya?"],["Acharya of "+F.n,ge[1]]])};const b=$("ge2");if(b)b.onclick=()=>{D.closeModal();issue("geo",pi)}}
function ministerPanel(){const g=G(),ei=EI();const line=`${A()}, the Gurukul serves ${students()} students and ${g.sc} scholars have graduated. Education Index: ${ei}. Command me and I will attend.`;X.say(MIN_NAME,line);speak(MIN_NAME,line);setTimeout(X.hideSay,6000);
 const row=(id,k,f)=>{const c=cost(k,f);return c?`<button class="go" id="${id}" style="background:#2a3a5a">${c.name} — ${c.d} Data, ☸${c.i}</button>`:""};
 D.show("🎓 Education Minister",MIN_NAME,`<div class="codex">Education Index <b>${ei}</b>${bar(ei,100)}Students <b>${students()}</b> · Scholars <b>${g.sc}</b> · Scholarship level <b>${g.sch}</b> · Library level <b>${g.endow}</b></div>
 ${g.proj.length?`<div class="codex"><b>Under way:</b><br>${g.proj.map(p=>"🔨 "+p.name+" — "+Math.max(0,Math.ceil((p.end-Date.now())/1000))+"s").join("<br>")}</div>`:""}
 <div class="codex">📘 <b>Education Budget:</b> ☸${Math.floor(g.fund)} saved · ${Math.max(6,g.pct)}% of every Kosha income is ring-fenced for the Gurukul (6% minimum). It pays the ☸ part of directives.<br><button class="go" id="bg1" style="width:auto;padding:5px 10px;margin:6px 6px 0 0">+2%</button><button class="go" id="bg2" style="width:auto;padding:5px 10px;margin:6px 0 0">−2%</button></div><p style="font-size:12.5px">Give your directive. The Minister attends in person and reports when it is done.</p>${row("md1","sch",0)}${row("md2","mw",0)}${row("md3","emp",0)}${row("md4","end",0)}`);
 {const u=d=>()=>{g.pct=Math.max(6,Math.min(20,Math.max(6,g.pct)+d));D.closeModal();ministerPanel()};$("bg1").onclick=u(2);$("bg2").onclick=u(-2)}
 [["md1","sch"],["md2","mw"],["md3","emp"],["md4","end"]].forEach(([id,k])=>{const b=$(id);if(b)b.onclick=()=>{D.closeModal();issue(k,0)}})}
function kulapati(){const g=G(),L=g.lv;const t=[[KUL_NAME,"Nalanda taught ten thousand students; Takshashila drew princes and physicians from every land. We aim to teach more, and to teach them to care."],[KUL_NAME,"Our order of priority: modern science first, so the children can build the future; civic education beside it, so the future is a kind one."],[KUL_NAME,L[5]>=L[0]?"Our empathy circles are strong. The city feels the difference.":"Our science is ahead of our empathy. Fund Nagrik Peeth, "+A()+", and the balance will return."]];seq(t,5200)}
function observe(){const g=G();seq([["Astronomer","The orbits of your five worlds, "+A()+", drawn from the telescope on this roof."],["Astronomer",g.lv[1]>=3?"With Khagola Peeth at level "+g.lv[1]+", we can now map the Tamasi star's dimming.":"Fund Khagola Peeth and we will see far deeper."]],5200)}
function calm(){seq([["Rajguru","Sit a moment, "+A()+". A ruler who cannot be still cannot hear the people."]],6000);const g=G();if(!g.calmAt||Date.now()-g.calmAt>240000){g.calmAt=Date.now();S().dharmaIndex=Math.min(100,(S().dharmaIndex||0)+.5);D.toast("☸ A moment of calm. Dharma +0.5")}}
function library(){const g=G(),L=g.lv,c=cost("end",0),books=Math.round(120000+EI()*3500+g.endow*40000);
 D.show("📚 Mahagranthalaya","The Dharmaganja reborn — nine storeys of knowledge",`<div class="codex"><b>${books.toLocaleString()} manuscripts &amp; datasets</b><br>Palm-leaf, birch bark and quantum archives sit side by side. Every Peeth has its own reading hall; children read freely, scholars debate in the open courts.</div><h3 style="font-size:13px;margin:10px 0 4px">Curriculum balance</h3>${FAC.map((F,i)=>`<div class="lbl"><span>${F.icon} ${F.n}</span><span>L${L[i]}</span></div>${bar(L[i],F.max,"#"+F.col.toString(16).padStart(6,"0"))}`).join("")}${c?`<button class="go" id="lb1" style="background:#2a5a3a">Endow the library — ${c.d} Data, ☸${c.i}</button>`:""}`);
 const b=$("lb1");if(b)b.onclick=()=>{D.closeModal();issue("end",0)}}
function gurukulPanel(){const g=G(),ei=EI(),inCap=!!(X.curScene()&&X.curScene().userData.marks&&S().view==="world");
 D.show("🎓 Gurukul — Vidya Mahavihara","The empire's university: Nalanda's spirit, the world's science",`<div class="codex">Education Index <b>${ei}</b>${bar(ei,100)}Students <b>${students()}</b> · Scholars <b>${g.sc}</b><br>${FAC.map((F,i)=>F.icon+" L"+g.lv[i]).join(" · ")}</div>
 ${g.proj.length?`<div class="codex"><b>Minister's projects:</b><br>${g.proj.map(p=>"🔨 "+p.name).join("<br>")}</div>`:""}
 <div class="codex"><b>Gurukul on every world</b> (built once a world is terraformed)<br>${S().planets.map((p,i)=>p.unlocked?(hab(i)?"✔ ":"🔒 ")+PL(i).n+(hab(i)?" — Bhugol L"+lvG(i):" — terraform first"):"").filter(Boolean).join("<br>")}<br>📘 Education Budget: ☸${Math.floor(g.fund)} (${Math.max(6,g.pct)}% of Kosha income)</div><p style="font-size:12.5px;line-height:1.5">Modern science and civic education come first. On the selected world the Gurukul stands on dry land near your capital: use 🧭 Go to or the 🚗 Royal Garage, or enter right now.</p><button class="go" id="gp0">🎓 Enter the campus</button><button class="go" id="gp9" style="background:#2a3a5a">Talk to the Education Minister</button>`);
 $("gp0").onclick=()=>{D.closeModal();openCampus({sav:Object.assign({},X.curSt()||{})})};$("gp9").onclick=()=>{D.closeModal();openCampus({sav:Object.assign({},X.curSt()||{})})}}
{const b=document.createElement("button");b.textContent="🎓 Gurukul";b.onclick=gurukulPanel;document.querySelector(".navbtns").appendChild(b)}

/* ---------- museum ---------- */
function museum(fromCampus){const sav=campusOn&&campusOn.sav,at={x:campusOn.st.x,z:campusOn.st.z,a:campusOn.st.a};
 seqTok++;X.hideSay();campusOn=null;ui.style.display="none";
 const sc=new T.Scene(),solids=[];IP=[];sc.background=new T.Color(0x1a1612);sc.fog=new T.Fog(0x1a1612,30,90);sc.add(new T.AmbientLight(0xffe8c8,.7));sc.add(new T.HemisphereLight(0xfff4e0,0x332211,.5));[[-24,10,0],[0,10,0],[24,10,0],[-12,10,14],[12,10,14]].forEach(p=>{const l=new T.PointLight(0xffe2b0,1,45);l.position.set(...p);sc.add(l)});
 sc.add(B(76,.3,40,0xd8cdb8,0,-.15,0,{roughness:.25}));sc.add(B(76,.3,40,0xe8dcc0,0,12,0));sc.add(B(76,12,.5,0x8a6a40,0,6,-20));sc.add(B(76,12,.5,0x8a6a40,0,6,20));sc.add(B(.5,12,40,0x8a6a40,-38,6,0));sc.add(B(.5,12,40,0x8a6a40,38,6,0));
 for(let i=0;i<6;i++)sc.add(C(.7,12,0xf4efe2,-30+i*12,6,0,{},12));sc.add(B(10,1,.5,0xffd56b,0,9.5,-19.6,glow(0xffd56b,.4)));
 const hl=window.DS_H&&DS_H.label;
 const pi=campusOn&&campusOn.pi!=null?campusOn.pi:PI(),LOC={n:"Specimen of "+PL(pi).n,c:parseInt(PL(pi).col.slice(1),16),sh:"s",ok:()=>true,hint:"",t:"A core sample from "+PL(pi).n+" ("+PL(pi).el+"). "+GEO[PL(pi).id][1]};
 EXH.concat([LOC]).forEach((e,i)=>{const x=-33+(i%7)*11,z=i<7?-12:9,ok=e.ok();sc.add(C(2,1.6,0xcfc3a6,x,.8,z));solids.push({x,z,r:2.6});
  const col=ok?e.c:0x444444,sh={s:()=>SP(1.1,col,x,2.8,z,glow(ok?col:0x111111,ok?.3:0)),t:()=>mesh(new T.ConeGeometry(1,2.6,8),M3(col,{metalness:.5}),x,3,z),b:()=>B(1.8,1.2,1.2,col,x,2.4,z,{metalness:.4}),c:()=>C(.5,3,col,x,3,z),o:()=>mesh(new T.TorusGeometry(1.1,.18,10,24),M3(col,glow(ok?col:0x111111,ok?.5:0)),x,3,z),h:()=>SP(1.2,col,x,2.9,z,glow(ok?col:0x111111,ok?.6:0))}[e.sh]();sc.add(sh);if(!ok)sc.add(B(2.2,2.4,2.2,0x222233,x,2.4,z,{transparent:true,opacity:.45}));
  if(hl){const lb=hl((ok?"":"🔒 ")+e.n);lb.position.set(x,6,z);sc.add(lb)}
  IP.push({x,z:z+(i<7?4:-4),r:4.5,label:(ok?"":"🔒 ")+e.n,fn:()=>{if(ok){seq([[CUR_NAME,e.n+". "+e.t]],7000);D.show("🏺 "+e.n,"Sangrahalaya — Gurukul museum",`<div class="codex">${e.t}</div>`)}else{D.show("🔒 "+e.n,"Not yet in the collection",`<div class="codex">${e.hint}</div>`)}}})});
 const cur=person_(sc,0xa83a8a,true);cur.position.set(-6,0,14);cur.rotation.y=3.5;sc.add(cur);const cl=hl&&hl("🏺 "+CUR_NAME+" (Curator)");if(cl){cl.position.set(-6,5.2,14);sc.add(cl)}
 IP.push({x:-6,z:12,r:5,label:"🏺 Curator Vasundhara",fn:()=>{const n=EXH.filter(e=>e.ok()).length+1;seq([[CUR_NAME,`Welcome, ${A()}. ${n} of ${EXH.length+1} exhibits are open. The museum grows as your empire does.`],[CUR_NAME,G().mw?"Do visit the Hall of Empathy: children say it changes how they see their neighbours.":"The Minister can open a Hall of Empathy if you wish. Ask him on the campus."]],5200)}},{x:0,z:17,r:4,label:"🚪 Back to the campus",fn:()=>back()});
 PLACES=[{label:"🏺 Curator",x:-6,z:12,dz:0},{label:"🚪 Exit",x:0,z:15,dz:0}];
 const st={x:0,z:13,a:Math.PI},people=[{q:cur,home:{x:-6,z:14}}];
 const back=()=>{seqTok++;X.hideSay();ui.style.display="none";campusOn=null;openCampus({sav,at:{x:-50,z:-45,a:Math.PI},re:true})};
 campusOn={mode:"museum",sav,st,minister:null};LEAVE=back;
 X.start(loopScene(sc,[-36,36,-18,18],solids,st,people,null),true);X.setMusic("court");ui.style.display="flex";setTimeout(()=>{if(campusOn){X.say(CUR_NAME,"Welcome to the Sangrahalaya, "+A()+".");speak(CUR_NAME,"Welcome to the Sangrahalaya, "+A()+".");setTimeout(X.hideSay,4500)}},600)}

/* ---------- generic sub-scene (lecture halls, library): walk inside, leave back to the campus ---------- */
function enterHall(f){if(!campusOn||campusOn.mode!=="campus")return;const c=campusOn,back={x:c.st.x,z:c.st.z,a:Math.PI};if(window.DS_lecture)DS_lecture(f,back);else if(f===8)geoPanel(c.pi);else facultyPanel(f)}
function sub(spec){const c=campusOn,sav=c&&c.sav,pi=c?c.pi:PI(),at=spec.back||(c?{x:c.st.x,z:c.st.z,a:Math.PI}:null);seqTok++;X.hideSay();campusOn=null;ui.style.display="none";
 const sc=new T.Scene(),bg=spec.bg||0x1a1612;sc.background=new T.Color(bg);sc.fog=new T.Fog(bg,spec.fog?spec.fog[0]:40,spec.fog?spec.fog[1]:110);
 const ctx={sc,solids:[],pi,people:[],ip:[],places:[],update:null};spec.build(ctx);IP=ctx.ip;PLACES=ctx.places;const st=spec.st||{x:0,z:12,a:Math.PI};
 const back=()=>{if(spec.onLeave)spec.onLeave();seqTok++;X.hideSay();ui.style.display="none";campusOn=null;openCampus({sav,at,re:true})};
 campusOn={mode:"sub",pi,sav,st,minister:null};LEAVE=back;
 X.start(loopScene(sc,spec.bounds,ctx.solids,st,ctx.people,null,ctx.update),true);X.setMusic("court");ui.style.display="flex";bPl.style.display=ctx.places.length?"":"none";bAct.style.display="none"}
window.DS_GK={LBL,T,B,C,SP,glow,mesh,M3,X,D,S,G,EI,FAC,GEO,PL,PI,lvG,geoF,A,queen,speak,news,sub,door,animDoors,person:person_,facultyPanel,geoPanel,library,ui,mkb,bar,cost,issue,
 getCampus:()=>campusOn,getIP:()=>IP,K:()=>({K,held}),takeTurn:()=>{const t=turn;turn=0;return t}};
})();
