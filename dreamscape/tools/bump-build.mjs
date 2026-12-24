/* node tools/bump-build.mjs  — stamps a new build id into build.json. Run before every GitHub push so browsers never mix old and new files. */
import fs from "fs";import path from "path";import {fileURLToPath} from "url";
const p=path.join(path.dirname(fileURLToPath(import.meta.url)),"..","build.json"),d=new Date(),z=n=>String(n).padStart(2,"0");
const b=`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`;
fs.writeFileSync(p,JSON.stringify({build:b}));console.log("build =",b);
