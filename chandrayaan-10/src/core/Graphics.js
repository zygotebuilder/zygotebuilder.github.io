/* Procedural textures, sky, atmosphere, shadows, exhaust and launch pad */
const rnd=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5;return n-Math.floor(n)},mix=(a,b,t)=>a+(b-a)*t;
function noise(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=v=>v*v*(3-2*v),u=f(x-X),v=f(y-Y),w=f(z-Z),
 q=k=>mix(mix(rnd(X,Y,k),rnd(X+1,Y,k),u),mix(rnd(X,Y+1,k),rnd(X+1,Y+1,k),u),v);return mix(q(Z),q(Z+1),w)}
const fbm=(x,y,z)=>{let s=0,a=.5;for(let i=0;i<6;i++){s+=a*noise(x,y,z);x*=2.1;y*=2.1;z*=2.1;a*=.5}return s};
function paint(w,h,color){const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d'),im=k.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const lo=i/w*6.2832,la=j/h*3.1416,s=Math.sin(la),col=color(s*Math.cos(lo),Math.cos(la),s*Math.sin(lo));im.data.set([col[0],col[1],col[2],col[3]??255],(j*w+i)*4)}
 k.putImageData(im,0,0);return c}
const tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
function skin(o,c,bump){o.material.map=tex(c);o.material.color.set(0xffffff);o.material.metalness=0;if(bump){o.material.bumpMap=o.material.map;o.material.bumpScale=bump}o.material.needsUpdate=true}
skin(earth,paint(1024,512,(x,y,z)=>{const n=fbm(x*2+5,y*2,z*2),d=fbm(x*9,y*9,z*9);if(Math.abs(y)>.92)return[225,235,240];return n>.52?[50+d*130,90+d*60,40+d*40]:[8,40+n*90,80+n*150]}));
const clouds=new T.Mesh(ball(6383,96),new T.MeshStandardMaterial({map:tex(paint(1024,512,(x,y,z)=>[255,255,255,Math.max(0,fbm(x*4,y*7,z*4)-.45)*700])),transparent:true,depthWrite:false}));earth.add(clouds);
const air=new T.Mesh(ball(6480,96),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec3 n,v;void main(){float f=pow(max(0.,-dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(.25,.55,1.,f*5.);}'}));earth.add(air);
const moonMap=paint(1024,512,(x,y,z)=>{const g=70+fbm(x*3,y*3,z*3)*120+fbm(x*25,y*25,z*25)*50;return[g,g,g*.97]});
{const k=moonMap.getContext('2d');for(let i=0;i<500;i++){const x=Math.random()*1024,y=Math.random()*512,R=2+Math.random()**4*30;k.fillStyle='#0003';k.beginPath();k.arc(x,y,R,0,7);k.fill();k.strokeStyle='#fff5';k.lineWidth=R/8;k.stroke()}}
skin(moon,moonMap,8);earth.rotation.x=1.35;const starField=scene.children.find(o=>o.isPoints);
const soil=tex(paint(512,512,(x,y,z)=>{const g=125+fbm(x*60,y*60,z*60)*55;return[g,g*.97,g*.92]}));soil.wrapS=soil.wrapT=T.RepeatWrapping;soil.repeat.set(90,90);
const terrain=site.children[0];Object.assign(terrain.material,{map:soil,bumpMap:soil,bumpScale:.3});terrain.material.color.set(0xbbbbbb);terrain.material.needsUpdate=true;
/* real shadows on the Moon */
W.r.shadowMap.enabled=true;W.r.shadowMap.type=T.PCFSoftShadowMap;W.r.toneMapping=T.ACESFilmicToneMapping;W.r.toneMappingExposure=1.15;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.001;Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300});scene.add(sun.target);
site.traverse(o=>{if(o.isMesh){o.castShadow=o!==terrain;o.receiveShadow=true}});
/* flag and lettering on the first stage */
{const c=document.createElement('canvas');c.width=128;c.height=512;const k=c.getContext('2d');
 ['#ff9933','#fff','#138808'].forEach((q,i)=>{k.fillStyle=q;k.fillRect(34,40+i*14,60,14)});k.strokeStyle='#008';k.beginPath();k.arc(64,61,6,0,7);k.stroke();
 k.fillStyle='#123a8c';k.font='bold 56px sans-serif';k.textAlign='center';[...'ISRO'].forEach((l,i)=>k.fillText(l,64,150+i*64));
 const d=new T.Mesh(new T.CylinderGeometry(.0328,.0328,.34,24,1,true,-.1,1),new T.MeshStandardMaterial({map:tex(c),transparent:true}));d.position.y=.2;stages[0].add(d)}
/* launch tower */
const tower=new T.Group();scene.add(tower);
for(const x of[-.13,-.07])for(const z of[-.03,.03])mesh(box(.006,1.05,.006),0xb5452f,tower,x,.52,z);
for(let y=.08;y<1.05;y+=.08)mesh(box(.07,.005,.07),0x8a8f96,tower,-.1,y,0);
mesh(box(.3,.02,.2),0x555a60,tower,0,-.025,0);
/* exhaust */
const N=500,pg=new T.BufferGeometry(),pa=new Float32Array(N*3);pg.setAttribute('position',new T.BufferAttribute(pa,3));
const plume=new T.Points(pg,new T.PointsMaterial({color:0xffa860,size:.018,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));plume.frustumCulled=false;rocket.add(plume);
const blue=new T.Color(0x3f78b8),black=new T.Color(0);scene.background=new T.Color(0);
(function fx(){requestAnimationFrame(fx);const onEarth=W.earth.visible&&phase!=='coast';
 scene.background.copy(blue).lerp(black,onEarth?Math.min(1,s.h/60000):1);
 starField.visible=!onEarth||s.h>35000;tower.visible=W.ground.visible;tower.position.y=-s.h/1000;
 plume.visible=W.flame.visible;
 for(let i=0;i<N;i++){const f=(i/N+performance.now()/400)%1,r=.012+f*.05;pa.set([(Math.random()-.5)*r,W.flame.position.y-f*.45,(Math.random()-.5)*r],i*3)}pg.attributes.position.needsUpdate=true;
 const at=W.site.visible?(phase==='surface'?rover.position:lander.position):null;
 if(at){sun.target.position.copy(at);sun.position.copy(at).add({x:60,y:45,z:40})}else{sun.target.position.set(0,0,0);sun.position.set(3,4,5)}})();
