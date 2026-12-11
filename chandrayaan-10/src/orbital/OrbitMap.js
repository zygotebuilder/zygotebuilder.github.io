/* Orbit planner: Earth + moving Moon gravity (planar, km and seconds) */
const OM={muE:398600,muM:4903,D:384400,r0:6571,w:2*Math.PI/(27.32*86400),m0:2.1,
moon(t){const a=this.m0+this.w*t;return[this.D*Math.cos(a),this.D*Math.sin(a)]},
fly(th,dv,rad){const a=th*Math.PI/180,c=Math.cos(a),n=Math.sin(a),v=Math.sqrt(this.muE/this.r0)+dv/1000;
 let x=this.r0*c,y=this.r0*n,vx=-v*n+rad/1000*c,vy=v*c+rad/1000*n,t=0,best=1e9,bt=0,hit=false;const path=[],rel=[];
 const acc=(x,y,t)=>{const[mx,my]=this.moon(t),r=Math.hypot(x,y),dx=x-mx,dy=y-my,d=Math.hypot(dx,dy),e=-this.muE/r**3,q=-this.muM/d**3;return[e*x+q*dx,e*y+q*dy,r,d,dx,dy]};
 let A=acc(x,y,0);
 while(t<6*86400){const h=Math.max(1,Math.min(900,.015*Math.min(Math.sqrt(A[2]**3/this.muE),Math.sqrt(A[3]**3/this.muM))));
  x+=vx*h+A[0]*h*h/2;y+=vy*h+A[1]*h*h/2;t+=h;const B=acc(x,y,t);vx+=(A[0]+B[0])*h/2;vy+=(A[1]+B[1])*h/2;A=B;
  path.push([x,y]);if(A[3]<30000)rel.push([A[4],A[5]]);if(A[3]<best){best=A[3];bt=t}if(A[3]<1737){hit=true;break}if(A[2]<6400)break}
 return{path,rel,alt:best-1737,days:bt/86400,t:bt,hit}},
score(p){const r=this.fly(...p);return Math.abs(r.alt-110)+(r.hit?500:0)+Math.max(0,r.days-4)*1e5},
solve(){let best=[0,3140,0],s=1e12;for(let th=0;th<360;th+=3)for(const dv of[3135,3150,3170]){const v=this.score([th,dv,0]);if(v<s){s=v;best=[th,dv,0]}}
 for(let i=0,k=1;i<500&&s>20;i++,k=k<.02?1:k*.97){const q=[best[0]+(Math.random()-.5)*4*k,best[1]+(Math.random()-.5)*12*k,0],v=this.score(q);if(v<s){s=v;best=q}}return best}};
if(typeof module!=='undefined')module.exports=OM;
