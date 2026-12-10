Object.assign(P,{guide(s){if(s.h<40000)return 90-65*Math.sqrt(s.h/40000);
 const r=this.R+s.h,a=this.stages[s.i].thrust/this.mass(s);
 const need=this.mu/r**2-s.vt**2/r+(200000-s.h)*.0002-s.vr*.03;
 return Math.asin(Math.max(-.3,Math.min(.9,need/a)))*180/Math.PI}});
