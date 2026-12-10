/* rocket: 1 unit = 100 m */
const rocket=new T.Group();scene.add(rocket);const stages=[new T.Group(),new T.Group(),new T.Group()];rocket.add(...stages);
mesh(cyl(.033,.033,.46),0xe8e4da,stages[0],0,.23);mesh(cyl(.034,.034,.03),0xd9701f,stages[0],0,.45);
for(let i=0;i<9;i++){const a=i/8*Math.PI*2,d=i<8?.023:0;mesh(cyl(.004,.008,.022),0x222428,stages[0],Math.cos(a)*d,-.01,Math.sin(a)*d)}
mesh(cyl(.033,.033,.2),0xd9701f,stages[1],0,.57);mesh(cyl(.033,.033,.14),0xe8e4da,stages[2],0,.74);mesh(new T.ConeGeometry(.033,.14,24),0xe8e4da,stages[2],0,.88);
const flame=mesh(new T.ConeGeometry(.028,.2,16),0,rocket,0,-.12);flame.rotation.x=Math.PI;flame.material=new T.MeshBasicMaterial({color:0xffa640,transparent:true,opacity:.85});
