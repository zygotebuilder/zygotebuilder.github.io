#!/usr/bin/env node
/* Add a .glb to the game in one command (no dependencies).
   node tools/add-model.mjs path/to/model.glb --id fountain [--folder props|buildings|vehicles|nature|ships|characters]
        [--h 3 | --w 8 | --d 20] [--yaw 0] [--planet bhumi --at 10,25 [--scale 1] [--walk file.walk.json]]
   It copies the file into assets/models/<folder>/, registers it in assets/manifest.json and (with --planet/--at) places it in the world. */
import fs from "fs";import path from "path";import {fileURLToPath} from "url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const a=process.argv.slice(2);if(!a[0]||a[0].startsWith("--")){console.log("usage: node tools/add-model.mjs model.glb --id name [--folder props] [--h 2 | --w 6 | --d 12] [--planet bhumi --at x,z]");process.exit(1)}
const src=a[0],opt={};for(let i=1;i<a.length;i+=2)opt[a[i].replace(/^--/,"")]=a[i+1];
const id=opt.id||path.basename(src,".glb").toLowerCase().replace(/[^a-z0-9]+/g,"_"),folder=opt.folder||"props";
const buf=fs.readFileSync(src);if(buf.readUInt32LE(0)!==0x46546c67){console.error("Not a .glb file");process.exit(1)}
const jl=buf.readUInt32LE(12),json=JSON.parse(buf.slice(20,20+jl).toString("utf8"));
let size="";try{const acc=json.accessors.filter(x=>x.min&&x.max&&x.type==="VEC3");const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];acc.forEach(x=>{for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],x.min[k]);mx[k]=Math.max(mx[k],x.max[k])}});size=`about ${(mx[0]-mn[0]).toFixed(2)} x ${(mx[1]-mn[1]).toFixed(2)} x ${(mx[2]-mn[2]).toFixed(2)} (w x h x d, model units)`}catch(e){}
const dir=path.join(root,"assets/models",folder);fs.mkdirSync(dir,{recursive:true});
const name=path.basename(src).toLowerCase().replace(/[^a-z0-9.\-]+/g,"-");fs.copyFileSync(src,path.join(dir,name));
const mp=path.join(root,"assets/manifest.json"),m=JSON.parse(fs.readFileSync(mp,"utf8"));m.models=m.models||{};m.placements=m.placements||[];
const fit=opt.w?{w:+opt.w}:opt.d?{d:+opt.d}:{h:+(opt.h||(folder==="characters"?1.75:2))};
m.models[id]={file:`models/${folder}/${name}`,fit,yaw:+(opt.yaw||0),kind:folder==="characters"?"character":folder==="buildings"?"structure":"prop"};
if(opt.walk)m.models[id].walk=opt.walk;
if(opt.planet&&opt.at){const [x,z]=opt.at.split(",").map(Number);m.placements=m.placements.filter(p=>!(p.model===id&&p.planet===opt.planet&&p.at&&p.at[0]===x&&p.at[1]===z));m.placements.push({model:id,planet:opt.planet,at:[x,z],yaw:0,scale:+(opt.scale||1)})}
fs.writeFileSync(mp,JSON.stringify(m,null,2));
console.log(`Added "${id}" -> assets/models/${folder}/${name}\n${size}\nSized by ${JSON.stringify(fit)}. Reload the game.${opt.planet?"":"\nTip: add --planet bhumi --at 10,25 to place it in a world."}`);
