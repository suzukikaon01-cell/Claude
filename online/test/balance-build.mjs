// 两个测试包共用当前游戏代码和引擎修复，只在对照包中排除本轮平衡表。
import {build} from '../server/build.mjs';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const dir=fileURLToPath(new URL('../server/',import.meta.url));
const entry='../test/balance-v27.mjs';
const current=await build({entry});
const tmp=new URL('../server/.control-'+process.pid+'.mjs',import.meta.url);
const code=readFileSync(join(dir,'build.mjs'),'utf8').replace('names=scripts(),',"names=scripts().filter(n=>n!=='balance-v27'),");
writeFileSync(tmp,code,{flag:'wx'});
try{
 const control=await (await import(tmp.href)).build({entry,outdir:join(dir,'dist/control')});
 assert.equal(current.scripts,control.scripts+1);
 console.log({control,current});
}finally{unlinkSync(tmp)}
