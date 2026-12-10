const rover=new T.Group();site.add(rover);mesh(box(2,.4,3),0xd6a93b,rover,0,.9);mesh(box(2.6,.06,1.4),0x1b2c66,rover,0,1.5,-.6);
for(const x of[-1.2,1.2])for(const z of[-1.2,0,1.2])mesh(cyl(.4,.4,.35),0x34373d,rover,x,.4,z).rotation.z=Math.PI/2;
