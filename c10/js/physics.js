/* Planar flight dynamics around a round Earth. SI units. Estimated NGLV values. */
const P={mu:3.986e14,R:6371000,g0:9.80665,payload:8000,
stages:[{name:'LM470, 9×LME-110',prop:470000,dry:45000,thrust:9900000,isp:340},
{name:'LM120, 2×LME-110',prop:120000,dry:12000,thrust:2200000,isp:355},
{name:'C32, 1×CE-20',prop:32000,dry:5000,thrust:216000,isp:443}],
create(){return{h:0,vr:0,vt:0,i:0,fuel:this.stages[0].prop,thr:1,pitch:90,t:0,q:0,g:1,range:0}},
mass(s){let m=this.payload+s.fuel;this.stages.forEach((x,k)=>{if(k>=s.i)m+=x.dry+(k>s.i?x.prop:0)});return m},
dv(s){const x=this.stages[s.i],m=this.mass(s);return x.isp*this.g0*Math.log(m/(m-s.fuel))},
orbit(s){const r=this.R+s.h,v2=s.vr**2+s.vt**2,E=v2/2-this.mu/r,H=r*s.vt,a=-this.mu/(2*E),e=Math.sqrt(Math.max(0,1+2*E*H*H/this.mu**2));return{ap:a*(1+e)-this.R,pe:a*(1-e)-this.R}},
guide(s){if(s.h<40000)return 90-65*Math.sqrt(s.h/40000);
 const r=this.R+s.h,a=this.stages[s.i].thrust/this.mass(s);
 const need=this.mu/r**2-s.vt**2/r+(200000-s.h)*.0002-s.vr*.03;
 return Math.asin(Math.max(-.3,Math.min(.9,need/a)))*180/Math.PI},
step(s,dt){const x=this.stages[s.i],m=this.mass(s),r=this.R+s.h,p=s.pitch*Math.PI/180;
 const th=s.fuel>0?x.thrust*s.thr:0,v=Math.hypot(s.vr,s.vt),rho=1.225*Math.exp(-s.h/8500);
 s.q=.5*rho*v*v;const D=s.q*.4*33/m,a=th/m;
 let ar=a*Math.sin(p)-this.mu/r**2+s.vt**2/r,at=a*Math.cos(p)-s.vr*s.vt/r;
 if(v>0){ar-=D*s.vr/v;at-=D*s.vt/v}
 s.vr+=ar*dt;s.vt+=at*dt;s.h+=s.vr*dt;s.range+=s.vt*dt;s.t+=dt;s.g=Math.hypot(a,D)/this.g0;
 s.fuel=Math.max(0,s.fuel-th/(x.isp*this.g0)*dt);
 if(s.h<0){s.h=0;s.vr=0;s.vt=0}}
};
if(typeof module!=='undefined')module.exports=P;
