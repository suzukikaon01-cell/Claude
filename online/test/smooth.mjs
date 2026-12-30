// 自己的英雄直线走时，每帧走的距离匀不匀。用法：RIFT_FULL=1 node online/server/build.mjs ../test/smooth.mjs，然后 node online/server/dist/smooth.js [单程毫秒] [抖动毫秒] [每多少帧卡一下] [每秒几次画面]。直连是每秒 60 次；最后一项看卡过之后缓冲有没有被拉长
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
const [lag='0',jit='4',hitch='0',snap='30']=process.argv.slice(2);let clock=0,seed=9;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const match=createMatch({mode:'SR',seed:5,snap:+snap,now:()=>clock*1000,roster:[{team:0,hero:'akali',role:'mid',human:'p',name:'p'}]}),info=match.connect('p');
const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet,g=Net.game(),up=[],wire=[],v=[];Net.enter(info,{send(a){up.push([clock+ +lag/1000,a])}});Net.rtt=2*+lag/1000;
let free=0,next=1/30,wait=1/+snap,most=0,last=0,drawn=0,p=null;const G=match.host.g;
for(let n=1;clock<40;n++){clock=n/240;while(up.length&&up[0][0]<=clock)match.input('p',JSON.parse(JSON.stringify(up.shift()[1])));
 if(clock>=next){const dt=clock-last;last=clock;next=clock+(wait-.002+rnd()*.004);for(const u of G.units)if(u.type==='hero'&&u.id!==info.unitId)u.x=u.y=300;for(const [,t]of match.advance(dt)){free=Math.max(free,clock+(+lag+rnd()*+jit)/1000);wire.push([free,t])}}
 while(wire.length&&wire[0][0]<=clock)Net.receive(wire.shift()[1]);const S=Net.session();if(n%4||!S.started||g.state!=='playing')continue;
 const f=n/4;if(+hitch&&f%+hitch===0)n+=24;// 这一帧画得久：100 毫秒后才有下一帧
 const now=n/240,dt=now-drawn;drawn=now;const k=Math.floor(clock/2)%2?-1:1;g.joystick={x:.7*k,y:-.7*k};g.update(dt);if(clock>8)most=Math.max(most,S.delay);const me=g.player;if(clock>3&&p&&clock%2>.4)v.push(Math.hypot(me.x-p[0],me.y-p[1])/dt);p=[me.x,me.y]}
const s=[...v].sort((a,b)=>a-b),q=k=>Math.round(s[Math.floor((s.length-1)*k)]),mid=q(.5);console.log('单程',lag,'抖动',jit,'卡',hitch,'：速度 1%',q(.01),'5%',q(.05),'中位',mid,'95%',q(.95),'99%',q(.99),'｜偏离中位 5% 以上的帧',(v.filter(x=>Math.abs(x-mid)>mid*.05).length/v.length*100).toFixed(1)+'%','｜缓冲最长',Math.round(most*1000)+' ms');
