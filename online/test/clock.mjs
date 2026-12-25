// 服务器多次停顿后，玩家端的时钟跟不跟得上。每 15 秒停一次，停得比 0.25 秒久时对局会比现实少走一截。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/clock.mjs，然后 node online/server/dist/clock.js [每次停多少毫秒] [秒] [单程毫秒] [抖动毫秒]
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
const [stop='300',secs='180',lag='100',jit='15']=process.argv.slice(2);let clock=0,seed=9;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const match=createMatch({mode:'ARAM',seed:5,now:()=>clock*1000,roster:[{team:0,hero:'ashe',role:'mid',human:'p',name:'p'}]}),info=match.connect('p');
const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet,g=Net.game();Net.enter(info,{send(){}});
const wire=[],rows=[];let free=0,last=0,held=0,nextStop=15,row=null;const wall=performance.now;
for(let n=1;clock<+secs;n++){clock=n/60;
 if(clock>=nextStop){held=clock+ +stop/1000;nextStop+=15}
 if(n%2===0&&clock>=held){const dt=Math.min(.25,clock-last);last=clock;for(const [,text]of match.advance(dt)){free=Math.max(free,clock+(+lag+rnd()*+jit)/1000);wire.push([free,text])}}
 while(wire.length&&wire[0][0]<=clock)Net.receive(wire.shift()[1]);const S=Net.session();if(!S.started||g.state!=='playing')continue;g.update(1/60);
 if((n-1)%3600===0||!row)rows.push(row={frames:0,out:0,behind:[]});row.frames++;if(S.time>S.lastT+.02)row.out++;row.behind.push(match.time-S.time)}
const mid=a=>Math.round(a.sort((x,y)=>x-y)[a.length>>1]*1000);
for(const [i,r]of rows.entries())console.log('第 '+(i+1)+' 分钟：没有新画面、只能推算的帧 '+(r.out/r.frames*100).toFixed(1)+'%，画面比服务器晚 '+mid(r.behind)+' 毫秒');
console.log('缓冲',Math.round(Net.session().delay*1000),'毫秒，对局比现实少走',(clock-match.time).toFixed(2),'秒');
if(rows.at(-1).out/rows.at(-1).frames>.06)process.exitCode=1;
