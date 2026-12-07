/* Dreamscape Panchabhuta — physical, walkable Gurukula campus.
 * Loaded after gurukul.js and the city/capital scene builders.
 * Each habitable developed capital receives a ground-level campus.
 */
(()=>{"use strict";
if(!window.DS3||!window.DS||!window.DS_capital)return;
const D=DS,X=DS3,T=X.T,S=()=>D.S,mesh=X.mesh,M=X.M3;
const palettes={
 bhumi:[0xe8dcc5,0xb77a42,0x3c7650],jala:[0xe6eee9,0x3d9a9a,0x286b72],vayu:[0xe9edf2,0x8caec8,0x577d9b],
 agni:[0xe8c7a8,0xa64e32,0x6c3526],akasha:[0xe3ddf5,0x8b78c9,0x55458d],soma:[0xe7eafa,0x9aa8d5,0x566a9a],
 prana:[0xe2eadb,0x639a62,0x376b46],vajra:[0xe9e0c4,0xb79a4d,0x74612d]
};
const box=(g,w,h,d,mat,x,y,z)=>g.add(mesh(new T.BoxGeometry(w,h,d),mat,x,y,z));
const cyl=(g,r1,r2,h,mat,x,y,z,n=12)=>g.add(mesh(new T.CylinderGeometry(r1,r2,h,n),mat,x,y,z));
const sphere=(g,r,mat,x,y,z)=>g.add(mesh(new T.SphereGeometry(r,16,10),mat,x,y,z));
const height=(x,z)=>X.Hh(x,z);
const addPath=(sc,points,width,mat)=>{
 const pos=[],idx=[];
 for(let s=0;s<points.length-1;s++){
  const base=pos.length/3,a=points[s],b=points[s+1],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,n=Math.max(2,Math.ceil(L/2)),nx=-dz/L,nz=dx/L;
  for(let i=0;i<=n;i++){
   const u=i/n,x=a[0]+dx*u,z=a[1]+dz*u;
   for(const side of [-1,1]){const px=x+nx*width*.5*side,pz=z+nz*width*.5*side;pos.push(px,height(px,pz)+.13,pz)}
   if(i<n){const q=base+i*2;idx.push(q,q+1,q+2,q+1,q+3,q+2)}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const o=new T.Mesh(geo,mat);o.material.side=T.DoubleSide;o.receiveShadow=true;sc.add(o);return o;
};
function label(text,x,z,y){const c=document.createElement('canvas');c.width=512;c.height=96;const q=c.getContext('2d');q.fillStyle='rgba(16,28,30,.82)';q.fillRect(0,8,512,80);q.strokeStyle='#d6b36a';q.lineWidth=4;q.strokeRect(3,10,506,76);q.fillStyle='#fff2d4';q.font='bold 34px Georgia,serif';q.textAlign='center';q.fillText(text,256,60);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));sp.position.set(x,height(x,z)+y,z);sp.scale.set(26,4.9,1);sp.userData.noShadow=1;return sp}
function pillar(g,mat,x,z,h=5){cyl(g,.34,.48,h,mat,x,h/2,z,10);cyl(g,.58,.58,.28,mat,x,h-.12,z,10);cyl(g,.52,.52,.24,mat,x,.12,z,10)}
function roof(g,accent,w,d,y){box(g,w+2,.55,d+2,accent,0,y,0);const r=mesh(new T.ConeGeometry(Math.max(w,d)*.72,4,4),accent,0,y+2,0);r.rotation.y=Math.PI/4;g.add(r);sphere(g,.45,accent,0,y+4.1,0)}
function hall(kind,base,accent,trim){
 const g=new T.Group(),floor=M(base),wall=M(0xf0e7d5,{roughness:.95}),dark=M(0x65462f),door=M(0x50301e),glass=M(0x8bb8c4,{transparent:true,opacity:.62,metalness:.2,roughness:.15});
 // raised stone plinth with a broad, low access ramp at the front
 box(g,19,.65,14,floor,0,.32,0);
 box(g,18,5,.6,wall,0,3.1,-6.5);box(g,.6,5,13,wall,-8.7,3.1,0);box(g,.6,5,13,wall,8.7,3.1,0);
 box(g,6,5,.6,wall,-6,3.1,6.5);box(g,6,5,.6,wall,6,3.1,6.5);
 box(g,.18,4.2,.18,door,-2.8,2.5,6.35);box(g,.18,4.2,.18,door,2.8,2.5,6.35);
 for(let x=-7;x<=7;x+=3.5){pillar(g,trim,x,7,5.4)}
 box(g,20,.6,15,accent,0,5.8,0);roof(g,accent,18,13,6.1);
 // front steps are shallow and wide; no raised threshold blocks the entrance
 for(let i=0;i<3;i++)box(g,8,.18,1.25,trim,0,.1+i*.16,7.5+i*1.05);
 for(let x of [-5.5,5.5]){box(g,2.4,2.2,.12,glass,x,2.4,-6.17)}
 if(kind==='classroom'){
  for(let z=-3;z<=2;z+=2.5)for(let x of [-4,0,4]){box(g,2,.45,1.1,dark,x,.95,z);box(g,1.8,.1,.7,trim,x,1.22,z)}
  box(g,5,.18,.5,trim,0,3.2,-5.95);
 }else if(kind==='library'){
  for(let x of [-6,-3,3,6])for(let z of [-3,0,3]){box(g,1.1,3.5,.6,dark,x,2,z);for(let y=1;y<4;y+=.8)box(g,1.2,.08,.7,trim,x,y,z)}
  box(g,3,.15,2,trim,0,1.1,1);
 }else if(kind==='residence'){
  for(let x of [-5,0,5]){box(g,3,2.4,3.2,dark,x,1.55,-1);box(g,2.4,.15,2.5,trim,x,2.8,-1);box(g,2.2,1.5,.12,glass,x,1.6,.62)}
 }else if(kind==='observatory'){
  const dome=mesh(new T.SphereGeometry(5.2,24,16,0,Math.PI*2,0,Math.PI/2),M(0xe6e0d0,{roughness:.45,metalness:.12}),0,6.1,0);g.add(dome);
  const slit=box(g,.8,4,10,door,0,7.6,0);slit.rotation.z=.25;
  const scope=new T.Group();cyl(scope,.22,.3,3,trim,0,1.5,0);const tube=mesh(new T.CylinderGeometry(.18,.25,4,12),glass,0,3.2,0);tube.rotation.z=-.7;scope.add(tube);scope.position.set(0,6.2,0);g.add(scope);
 }
 return g;
}
function buildCampus(sc,pi){
 const p=S().planets[pi],hab=!window.DS_hab||DS_hab(pi);if(!p||!p.unlocked||!hab)return null;
 const id=D.PLANETS[pi].id,pal=palettes[id]||palettes.bhumi,[stone,accent,green]=pal;
 // Reserve the eastern civic edge, beside the x=90 avenue, away from the Mahal and spaceport.
 const cx=121,cz=78,base=height(cx,cz),sol=sc.userData.solid||(sc.userData.solid=[]),g=new T.Group();
 const stoneMat=M(stone,{roughness:.92}),accentMat=M(accent,{roughness:.72}),trim=M(0xd8bd82,{metalness:.28,roughness:.55}),greenMat=M(green,{roughness:1}),water=M(0x5ca9b9,{transparent:true,opacity:.72,roughness:.12,metalness:.15});
 // Low campus boundary; a wide western gate is deliberately left open.
 const wall=M(0xb9a98d,{roughness:1});
 for(let x=99;x<=147;x+=4){if(x<99||x>147)continue;for(const z of [48,108]){box(g,3,.8,.65,wall,x,.4,z);cyl(g,.16,.2,1.8,trim,x,1.2,z,8)}}
 for(let z=52;z<=104;z+=4){for(const x of [148]){box(g,.65,.8,3,wall,x,.4,z);cyl(g,.16,.2,1.8,trim,x,1.2,z,8)}if(z<68||z>88){box(g,.65,.8,3,wall,98,.4,z);cyl(g,.16,.2,1.8,trim,98,1.2,z,8)}}
 // Formal gateway, open width 16, with a readable sign and no collision across the opening.
 for(const z of [68,88]){box(g,1.2,7,1.2,accentMat,98,3.5,z);roof(g,trim,2,2,7);}
 box(g,1,1,20,trim,98,7.2,78);g.add(label('GURUKULA · JNANA',121,45,19));
 // Ground-level, terrain-conforming pedestrian routes: avenue -> gateway -> courtyard -> every building.
 const pathMat=M(0xc9b99b,{roughness:1}),pathEdge=M(0x8b765b,{roughness:1});
 addPath(sc,[[90,60],[94,66],[98,72],[105,78],[121,78]],5,pathMat);
 addPath(sc,[[121,78],[115,70]],3.6,pathMat);addPath(sc,[[121,78],[137,76]],3.6,pathMat);
 addPath(sc,[[121,78],[137,103]],3.6,pathMat);addPath(sc,[[121,78],[113,104]],3.6,pathMat);
 // Courtyard paving is a set of low, ground-following tiles rather than a raised slab.
 for(let x=108;x<=134;x+=4)for(let z=68;z<=88;z+=4){const tile=mesh(new T.BoxGeometry(3.7,.12,3.7),stoneMat,x,height(x,z)+.08,z);tile.receiveShadow=true;sc.add(tile)}
 // Central lotus pond, garden beds and shaded gathering tree.
 const pond=mesh(new T.CylinderGeometry(4.3,4.3,.28,32),water,121,height(121,78)+.22,78);g.add(pond);const lotus=sphere(g,.55,trim,121,base+.75,78);lotus.scale.set(1,.22,1);
 for(const [x,z] of [[108,70],[134,70],[108,87],[134,87]]){
  const bed=mesh(new T.CylinderGeometry(2.2,2.4,.28,16),greenMat,x,height(x,z)+.18,z);g.add(bed);
  cyl(g,.12,.16,2.2,wall,x,height(x,z)+1.25,z,8);const crown=sphere(g,1.5,greenMat,x,height(x,z)+2.7,z);crown.scale.set(1,1.25,1);
 }
 // Four distinct, visibly labelled buildings; each has an open front entrance.
 const buildings=[
  ['classroom',115,59,'Classrooms'],['library',137,65,'Library'],['residence',137,92,'Residential Quarters'],['observatory',113,96,'Observatory']
 ];
 for(const [kind,x,z,name] of buildings){const b=hall(kind,stone,accentMat,trim);b.position.set(x,height(x,z),z);g.add(b);sc.add(label(name,x,height(x,z)>-999?z:z,15));sol.push({x,z,r:5.7});}
 // Courtyard lamps and a ceremonial but fully open entrance.
 for(const [x,z] of [[103,72],[103,84],[121,66],[121,90]]){cyl(g,.18,.22,3,trim,x,height(x,z)+1.5,z,8);sphere(g,.38,accentMat,x,height(x,z)+3.2,z)}
 // Gate pillars and a simple carved lintel frame the pedestrian opening.
 for(const z of [68,88]){cyl(g,.48,.62,5,trim,98,height(98,z)+2.5,z,12);cyl(g,.8,.8,.3,accentMat,98,height(98,z)+5,z,12)}
 // Put campus decor and boundary at terrain height; building bases are independently terrain-snapped.
 g.position.y=0;sc.add(g);
 // Low wall collision is segmented, leaving the western entrance (z 68..88) clear.
 for(let z=52;z<=104;z+=5)if(z<67||z>89)sol.push({x:98,z,r:1.4});
 for(let x=100;x<=147;x+=5){sol.push({x,z:48,r:1.4},{x,z:108,r:1.4})}
 for(let z=52;z<=104;z+=5)sol.push({x:148,z,r:1.4});
 // Learners and Acharyas move between real campus destinations, staying on the terrain surface.
 const people=[],routes=[[[108,76],[115,72],[128,76],[132,83],[121,88]],[[112,84],[118,70],[130,70],[139,78],[131,88]],[[133,82],[128,75],[118,73],[110,80]],[[115,94],[121,86],[133,86],[140,95]],[[107,80],[116,67],[126,68],[136,74]]];
 for(let k=0;k<7;k++){const acharya=k===0||k===1,person=X.person(acharya?([0xf2eee4,0xe2bd78][k]):([0xff9933,0x3a8fd6,0xe85a8a,0x74a84a,0xb0a6e8][k%5]),k%2===1,false,{lite:1});person.scale.setScalar(acharya?1.08:.88);sc.add(person);people.push({g:person,route:routes[k%routes.length],seg:k%routes[k%routes.length].length,u:(k*.17)%1,speed:acharya?.42:.62});}
 const sign=label('GURUKULA',121,78,24);sc.add(sign);
 return {update(t,dt){people.forEach((a,j)=>{const A=a.route[a.seg],B=a.route[(a.seg+1)%a.route.length],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz)||1;a.u+=dt*a.speed/L;if(a.u>=1){a.u=0;a.seg=(a.seg+1)%a.route.length}const x=A[0]+dx*a.u,z=A[1]+dz*a.u;a.g.position.set(x,height(x,z),z);a.g.rotation.y=Math.atan2(dx,dz);X.anim(a.g,t+j,.72,false)})}};
}
const old=window.DS_legacy;
window.DS_legacy=(sc,pi,st)=>{
 const prior=old?old(sc,pi,st):null;
 const campus=buildCampus(sc,pi);
 return (t,dt,player,pl,fo)=>{if(prior)prior(t,dt,player,pl,fo);if(campus)campus.update(t,dt)};
};
// A nearby prompt marks the entrance; the actual campus remains freely walkable.
const btn=document.createElement('button');btn.className='go';btn.textContent='📚 Visit the Gurukula';Object.assign(btn.style,{position:'absolute',left:'50%',bottom:'224px',transform:'translateX(-50%)',width:'auto',padding:'9px 15px',zIndex:71,display:'none'});document.getElementById('app')?.appendChild(btn);
btn.onclick=()=>{if(!X.busy()&&window.DS_gurukul)DS_gurukul.open()};
setInterval(()=>{const s=S(),sc=X.curScene(),st=X.curSt();if(!s||!sc||!st||s.view!=='world'||X.busy()){btn.style.display='none';return}const d=Math.hypot(st.x-98,st.z-78);btn.style.display=d<18?'block':'none'},350);
window.DS_gurukulCampus={version:1,refresh:()=>X.enterWalk()};
})();
