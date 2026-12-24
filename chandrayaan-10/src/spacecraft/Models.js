/* Detailed command + service module and lander */
{const add=(p,g,c,x,y,z,mt=.4)=>{const o=mesh(g,c,p,x,y,z);o.material.metalness=mt;o.castShadow=true;return o},quad=f=>{for(const x of[-1,1])for(const z of[-1,1])f(x,z)};
cm.children[2].visible=false;
add(cm,cyl(.5,1.1,1.1),0x2b2e33,0,-2.5,0);add(cm,cyl(.6,.6,.4),0x777d85,0,4.7,0);
for(let y=-1.6;y<2;y+=.8)add(cm,new T.TorusGeometry(2.02,.035,6,48),0x6a7078,0,y,0).rotation.x=Math.PI/2;
for(const k of[-1,1]){add(cm,box(1,.12,.12),0xcccccc,k*2.4,-.5,0);for(let i=0;i<3;i++)add(cm,box(1.5,.07,1.7),0x15245c,k*(3.7+i*1.6),-.5,0,.7);add(cm,box(.45,.45,.1),0x0a1622,k*.55,3,1.8,.9)}
quad((x,z)=>add(cm,box(.3,.45,.3),0x444a52,x*1.45,.9,z*1.45));
add(cm,ball(.65,24),0xdddddd,0,-1.2,2.5).scale.z=.25;
for(const L of[lander,eagle]){add(L,cyl(.35,.8,.9),0x2b2e33,0,1.1,0);for(const x of[-.55,.55])add(L,box(.55,.45,.08),0x0a1622,x,4.7,1.22,.9);
 add(L,box(.8,1,.08),0x8a8f96,0,3.9,1.23);for(let y=.4;y<3.2;y+=.4)add(L,box(.7,.07,.07),0xcccccc,0,y,2.55);for(const x of[-.35,.35])add(L,box(.06,3,.06),0xcccccc,x,1.8,2.55);
 quad((x,z)=>add(L,box(.28,.28,.28),0x444a52,x*1.35,4.9,z*1.35));add(L,cyl(.04,.04,1.2),0xcccccc,.7,5.9,-.5);add(L,ball(.4,20),0xdddddd,.7,6.6,-.5).scale.z=.3;
 for(let i=0;i<8;i++)add(L,box(.9,1.7,.06),i%2?0xc9962c:0xe0b040,Math.sin(i*.785)*2,2.4,Math.cos(i*.785)*2,.6).rotation.y=i*.785}}
for(const a of[meera,arjun,...crew])a.traverse(o=>{if(o.isMesh&&o.material.metalness<.5)o.material.emissive.set(0x3a3a3a)});
VIEW.coast=()=>{rocket.visible=false;cm.visible=eagle.visible=!inside;cm.scale.setScalar(.03);eagle.scale.setScalar(.03);cm.position.set(0,.4,0);eagle.position.set(0,.55,0);W.moon.position.set(2500,300,-12000+m.t*60)};
const dockView=VIEW.dock;VIEW.dock=VIEW.undock=()=>{cm.scale.setScalar(1);eagle.scale.setScalar(1);dockView()};
(function f(){requestAnimationFrame(f);mark.visible=phase==='land'})();
