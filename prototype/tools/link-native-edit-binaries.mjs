// Hoisted pnpm keeps directory symlinks outside source-inspection boundaries.
// Native edit compilers require these executables relative to prototype/.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const prototype=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(prototype,'node_modules/.bin');fs.mkdirSync(dir,{recursive:true});
for(const name of ['tsc','rspack','tsx']){
 const rootBin=path.resolve(prototype,'../node_modules/.bin',name);
 if(!fs.existsSync(rootBin))throw Error('Missing locked hoisted executable: '+name);
 const target=path.join(dir,name),body=`#!/bin/sh\nexec "$(dirname "$0")/../../../node_modules/.bin/${name}" "$@"\n`;
 let stat;try{stat=fs.lstatSync(target);}catch(error){if(error.code!=='ENOENT')throw error;}
 if(stat){if(!stat.isFile()||stat.isSymbolicLink()||fs.readFileSync(target,'utf8')!==body)throw Error('Unexpected existing prototype executable: '+name);fs.chmodSync(target,0o755);continue;}
 const fd=fs.openSync(target,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_EXCL|fs.constants.O_NOFOLLOW,0o755);
 try{fs.writeFileSync(fd,body);}finally{fs.closeSync(fd);}
}
