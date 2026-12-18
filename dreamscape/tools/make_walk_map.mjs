import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
import fs from 'fs';
await MeshoptDecoder.ready;
const [,,inp,out,fitW,yaw,cell0]=process.argv;const cell=Number(cell0||.5);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const doc=await io.read(inp),tris=[];
doc.getRoot().listNodes().forEach(n=>{const m=n.getMesh();if(!m)return;const W=n.getWorldMatrix();
 m.listPrimitives().forEach(p=>{const pos=p.getAttribute('POSITION'),idx=p.getIndices(),v=[],t=[0,0,0];
  for(let i=0;i<pos.getCount();i++){pos.getElement(i,t);v.push([W[0]*t[0]+W[4]*t[1]+W[8]*t[2]+W[12],W[1]*t[0]+W[5]*t[1]+W[9]*t[2]+W[13],W[2]*t[0]+W[6]*t[1]+W[10]*t[2]+W[14]])}
  const n3=idx?idx.getCount():v.length,g=i=>idx?idx.getScalar(i):i;for(let i=0;i<n3;i+=3)tris.push([v[g(i)],v[g(i+1)],v[g(i+2)]])})});
let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];tris.forEach(T=>T.forEach(p=>{for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],p[k]);mx[k]=Math.max(mx[k],p[k])}}));
const k=Number(fitW)/(mx[0]-mn[0]),cx=(mn[0]+mx[0])/2,cz=(mn[2]+mx[2])/2,th=Number(yaw||0)*Math.PI/180,c=Math.cos(th),s=Math.sin(th);
const L=p=>{const x=(p[0]-cx)*k,y=(p[1]-mn[1])*k,z=(p[2]-cz)*k;return[x*c+z*s,y,-x*s+z*c]};
const T2=tris.map(t=>t.map(L));let a=[1e9,1e9],b=[-1e9,-1e9];T2.forEach(t=>t.forEach(p=>{a=[Math.min(a[0],p[0]),Math.min(a[1],p[2])];b=[Math.max(b[0],p[0]),Math.max(b[1],p[2])]}));
const x0=Math.floor(a[0]/cell)*cell-cell,z0=Math.floor(a[1]/cell)*cell-cell,nx=Math.ceil((b[0]-x0)/cell)+2,nz=Math.ceil((b[1]-z0)/cell)+2,H=new Float32Array(nx*nz).fill(-1);
for(const t of T2){const[p0,p1,p2]=t,minx=Math.min(p0[0],p1[0],p2[0]),maxx=Math.max(p0[0],p1[0],p2[0]),minz=Math.min(p0[2],p1[2],p2[2]),maxz=Math.max(p0[2],p1[2],p2[2]);
 const d=(p1[2]-p2[2])*(p0[0]-p2[0])+(p2[0]-p1[0])*(p0[2]-p2[2]);if(Math.abs(d)<1e-9)continue;
 for(let j=Math.floor((minz-z0)/cell);j<=Math.floor((maxz-z0)/cell);j++)for(let i=Math.floor((minx-x0)/cell);i<=Math.floor((maxx-x0)/cell);i++){const px=x0+(i+.5)*cell,pz=z0+(j+.5)*cell;
  const l1=((p1[2]-p2[2])*(px-p2[0])+(p2[0]-p1[0])*(pz-p2[2]))/d,l2=((p2[2]-p0[2])*(px-p2[0])+(p0[0]-p2[0])*(pz-p2[2]))/d,l3=1-l1-l2,e=-.08;
  if(l1<e||l2<e||l3<e)continue;const h=l1*p0[1]+l2*p1[1]+l3*p2[1];if(h>H[j*nx+i])H[j*nx+i]=h}}
const hh=Array.from(H,v=>v<0?-1:Math.round(v*100)/100);
fs.writeFileSync(out,JSON.stringify({cell,x0,z0,nx,nz,h:hh}));
let filled=0,maxh=0;hh.forEach(v=>{if(v>=0){filled++;maxh=Math.max(maxh,v)}});console.log('grid',nx,'x',nz,'filled',filled,'max height',maxh.toFixed(1),'footprint',(b[0]-a[0]).toFixed(1),'x',(b[1]-a[1]).toFixed(1));
