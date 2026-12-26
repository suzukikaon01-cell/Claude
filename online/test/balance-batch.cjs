const {spawn}=require("node:child_process");
const {mkdirSync,openSync}=require("node:fs");
const path=require('node:path');
const base=process.argv[2], jobs=+process.argv[3]||6, modes=process.argv[4]?.split(',')||['fight','duel','full'];
const spec={fight:[480,30],duel:[1998,30],full:[4,20]};
const root=path.resolve(__dirname,'../..');
const options=process.argv[5]?.split(',')||['control','current'];
(async()=>{
for(const mode of modes)for(const v of options){
 const dir=path.resolve(base,v);
 mkdirSync(dir,{recursive:true});
 const [rounds,hz]=spec[mode],n=Math.min(rounds*2,jobs);
 const codes=await Promise.all(Array.from({length:n},(_,i)=>new Promise((resolve,reject)=>{
  const out=openSync(path.join(dir,mode+'-'+i+'.log'),'w');
  const t=spawn(process.execPath,['--no-warnings','online/test/balance-runner.mjs',dir,mode,i,n,rounds,hz,2701,v],{cwd:root,stdio:['ignore',out,out],windowsHide:true});
  t.on('error',reject);t.on('exit',resolve)
 })));
 console.log(mode,v,codes);
 if(codes.some(x=>x!==0))throw Error('See worker logs in '+dir)
}
})().catch(err=>{console.error(err);process.exitCode=1});
