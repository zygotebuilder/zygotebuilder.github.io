/* 3D models */
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.01,1e5),
r=new T.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true});document.body.appendChild(r.domElement);
const size=()=>{r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const mat=(c,m=.3)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:.65});
function mesh(g,c,p,x=0,y=0,z=0){const o=new T.Mesh(g,mat(c));o.position.set(x,y,z);p.add(o);return o}
const cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,24),ball=(R,n=64)=>new T.SphereGeometry(R,n,n),box=(a,b,c)=>new T.BoxGeometry(a,b,c);
const sun=new T.DirectionalLight(0xfff2dd,1.3);sun.position.set(3,4,5);scene.add(sun,new T.AmbientLight(0x35486a,.7));
const sp=[];for(let i=0;i<9000;i++){const v=new T.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(4e4);sp.push(v.x,v.y,v.z)}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));scene.add(new T.Points(sg,new T.PointsMaterial({size:1.3,sizeAttenuation:false})));
const earth=mesh(ball(6371,128),0x1c5f9e,scene),moon=mesh(ball(1737),0x8d8a85,scene),ground=mesh(new T.CircleGeometry(30,48),0x4a4236,scene);ground.rotation.x=-Math.PI/2;
const ENTER={},UPDATE={};
