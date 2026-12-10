/* NGLV stack, 1 unit = 100 m. Diameters 6.5, 6.5, 5 m */
const rocket=new T.Group();scene.add(rocket);const stages=[new T.Group(),new T.Group(),new T.Group()];rocket.add(...stages);
const bell=(p,x,y,z,k=1)=>mesh(cyl(.004*k,.009*k,.022*k),0x222428,p,x,y,z),ring=(n,f)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;f(Math.cos(a),Math.sin(a),a)}};
mesh(cyl(.0325,.0325,.44),0xe8e4da,stages[0],0,.22);mesh(cyl(.033,.033,.03),0x222428,stages[0],0,.425);
bell(stages[0],0,-.01,0);ring(6,(c,s)=>bell(stages[0],c*.021,-.01,s*.021));
ring(4,(c,s,a)=>{mesh(box(.02,.004,.018),0x555a60,stages[0],c*.042,.415,s*.042).rotation.y=-a;mesh(box(.006,.13,.01),0x34373d,stages[0],c*.036,.07,s*.036)});
mesh(cyl(.0325,.0325,.2),0xd9701f,stages[1],0,.54);ring(3,(c,s)=>bell(stages[1],c*.016,.43,s*.016));
mesh(cyl(.025,.0325,.03),0x222428,stages[2],0,.655);mesh(cyl(.025,.025,.1),0xe8e4da,stages[2],0,.72);bell(stages[2],0,.65,0,1.4);
mesh(cyl(.029,.025,.04),0xe8e4da,stages[2],0,.79);mesh(cyl(.029,.029,.06),0xe8e4da,stages[2],0,.84);mesh(new T.ConeGeometry(.029,.08,24),0xe8e4da,stages[2],0,.91);
const flame=mesh(new T.ConeGeometry(.028,.2,16),0,rocket,0,-.12);flame.rotation.x=Math.PI;flame.material=new T.MeshBasicMaterial({color:0x9fc4ff,transparent:true,opacity:.8});
