/* 3D models */
const W=(()=>{const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.01,1e5),
r=new T.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true});document.body.appendChild(r.domElement);
const size=()=>{r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const mat=(c,m=.3)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:.65});
function mesh(g,c,p,x=0,y=0,z=0){const o=new T.Mesh(g,mat(c));o.position.set(x,y,z);p.add(o);return o}
const cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,24),ball=(R,n=64)=>new T.SphereGeometry(R,n,n),box=(a,b,c)=>new T.BoxGeometry(a,b,c);
const sun=new T.DirectionalLight(0xfff2dd,1.3);sun.position.set(3,4,5);scene.add(sun,new T.AmbientLight(0x35486a,.7));
const sp=[];for(let i=0;i<9000;i++){const v=new T.Vector3().randomDirection().multiplyScalar(4e4);sp.push(v.x,v.y,v.z)}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));scene.add(new T.Points(sg,new T.PointsMaterial({size:1.3,sizeAttenuation:false})));
const earth=mesh(ball(6371,128),0x1c5f9e,scene),moon=mesh(ball(1737),0x8d8a85,scene),ground=mesh(new T.CircleGeometry(30,48),0x4a4236,scene);ground.rotation.x=-Math.PI/2;
/* rocket: 1 unit = 100 m */
const rocket=new T.Group();scene.add(rocket);const stages=[new T.Group(),new T.Group(),new T.Group()];rocket.add(...stages);
mesh(cyl(.033,.033,.46),0xe8e4da,stages[0],0,.23);mesh(cyl(.034,.034,.03),0xd9701f,stages[0],0,.45);
for(let i=0;i<9;i++){const a=i/8*Math.PI*2,d=i<8?.023:0;mesh(cyl(.004,.008,.022),0x222428,stages[0],Math.cos(a)*d,-.01,Math.sin(a)*d)}
mesh(cyl(.033,.033,.2),0xd9701f,stages[1],0,.57);mesh(cyl(.033,.033,.14),0xe8e4da,stages[2],0,.74);mesh(new T.ConeGeometry(.033,.14,24),0xe8e4da,stages[2],0,.88);
const flame=mesh(new T.ConeGeometry(.028,.2,16),0,rocket,0,-.12);flame.rotation.x=Math.PI;flame.material=new T.MeshBasicMaterial({color:0xffa640,transparent:true,opacity:.85});
/* Moon site: 1 unit = 1 m */
const site=new T.Group();scene.add(site);const tg=new T.PlaneGeometry(3000,3000,150,150),a=tg.attributes.position;
for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);let h=Math.sin(x*.05)*Math.cos(y*.04);for(let c=1;c<25;c++){const d=Math.hypot(x-(c*337%900-450),y-(c*571%900-450)),R=12+c*7%35;if(d<R*1.3)h+=d<R?-(1-(d/R)**2)*R*.12:R*.03}a.setZ(i,h*Math.min(1,Math.hypot(x,y)/30))}
tg.computeVertexNormals();mesh(tg,0x827d75,site).rotation.x=-Math.PI/2;
const lander=new T.Group();site.add(lander);mesh(cyl(2,2,1.8),0xd6a93b,lander,0,2.4);mesh(box(2.4,2,2.4),0xdedbd2,lander,0,4.3);
for(const x of[-2.4,2.4])for(const z of[-2.4,2.4]){mesh(cyl(.12,.12,3),0xbbbbbb,lander,x*.85,1.4,z*.85);mesh(cyl(.5,.5,.15),0xbbbbbb,lander,x,.1,z)}
const rover=new T.Group();site.add(rover);mesh(box(2,.4,3),0xd6a93b,rover,0,.9);mesh(box(2.6,.06,1.4),0x1b2c66,rover,0,1.5,-.6);
for(const x of[-1.2,1.2])for(const z of[-1.2,0,1.2])mesh(cyl(.4,.4,.35),0x34373d,rover,x,.4,z).rotation.z=Math.PI/2;
const marks=[[30,20],[-40,35],[25,-50],[-30,-30]].map(([x,z])=>mesh(cyl(.3,.3,6),0x4be08a,site,x,3,z));
return{scene,cam,r,earth,moon,ground,rocket,stages,flame,site,lander,rover,marks}})();
