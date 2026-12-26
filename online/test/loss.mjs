// 直连丢包：同一局画面，网络会丢包、会抖，逐帧看画面停多久。旧做法只有保证送达的一条线，新做法位置另走一条不等重传的线。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/loss.mjs，然后 node online/server/dist/loss.js [丢包%] [单程毫秒] [抖动毫秒] [秒] [fast|old]
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';import {makeLate} from './late.mjs';import {packs} from '../server/snapshot.mjs';
const [loss='2',lag='25',jit='30',secs='90',kind='fast']=process.argv.slice(2);let clock=0,seed=9;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,P=+loss/100;
const match=createMatch({mode:'ARAM',seed:5,now:()=>clock*1000,roster:[{team:1,hero:'ashe',role:'mid',human:'p',name:'p'}]});makeLate(match.host);const info=match.connect('p');
const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet,g=Net.game();Net.enter(info,{send(){}});
const wire=[],quick=[],oneWay=()=>(+lag+rnd()*+jit)/1000;let last=null,free=0,frames=0,out=0,hold=0,stops=[],freeze=0,seen=0,jumps=[],bytes=[0,0];const prev=new Map,G=match.host.g,mine=()=>G.units.find(u=>u.id===info.unitId);{const u=mine();u.x=u.y=G.C.world/2}
const still=[];
for(let n=1;clock<+secs;n++){clock=n/60;
 if(n%2===0){const m=mine();if(m)m.hp=m.maxHp;for(const [,text,fast]of match.advance(1/30)){bytes[0]+=text.length;// 保证送达：丢了要等后面三个包才补发，再加一个来回；后面的都排队
   let at=clock+oneWay();for(let i=0;i<Math.ceil(text.length/1150);i++)if(rnd()<P){let t=clock+.1+2*+lag/1000;while(rnd()<P)t+=.2+2*+lag/1000;at=Math.max(at,t+oneWay())}free=Math.max(free,at);wire.push([free,text]);
   if(kind==='fast')for(const p of packs(fast,last)||[]){bytes[1]+=p.length;if(rnd()>=P)quick.push([clock+oneWay(),p.slice(1)])}last=fast}}
 quick.sort((a,b)=>a[0]-b[0]);while(quick.length&&quick[0][0]<=clock)Net.receiveMotion(quick.shift()[1]);while(wire.length&&wire[0][0]<=clock)Net.receive(wire.shift()[1]);
 const S=Net.session();if(!S.started||g.state!=='playing')continue;g.update(1/60);if(clock<5)continue;frames++;
 if(S.time>S.lastT+.02){out++;hold++}else if(hold){stops.push(hold/60*1000);hold=0}
 const me=g.player,A=new Map(G.units.map(u=>[u.id,u]));for(const u of g.units){if(u.type==='tower')continue;const p=prev.get(u._net),r=A.get(u._net);if(p&&r&&Math.hypot(u.x-me.x,u.y-me.y)<900){const d=Math.hypot(u.x-p[0],u.y-p[1]),v=Math.hypot(r.x-r.renderPreviousX,r.y-r.renderPreviousY);seen++;if(d<200){if(v>1&&d<v*.2){p[2]++}else{if(p[2]>2)still.push(p[2]/60*1000);p[2]=0}if(d>v*2+4)jumps.push(d)}}prev.set(u._net,[u.x,u.y,p?.[2]||0])}}
const q=(a,k)=>{const b=[...a].sort((x,y)=>x-y);return Math.round(b[Math.min(b.length-1,Math.floor(b.length*k))]??0)};
console.log((kind==='fast'?'新':'旧')+' 丢包 '+loss+'% 单程 '+lag+' 抖动 '+jit+'：没有新画面的帧 '+(out/frames*100).toFixed(1)+'%，停住 '+stops.length+' 次，最长 '+q(stops,1)+' ms｜单位一下跳开 '+(jumps.length/seen*1000).toFixed(2)+'‰，最远 '+q(jumps,1)+'｜缓冲 '+Math.round(Net.session().delay*1000)+' ms｜每秒 '+(bytes[0]/secs/1000).toFixed(1)+'＋'+(bytes[1]/secs/1000).toFixed(1)+' KB');
