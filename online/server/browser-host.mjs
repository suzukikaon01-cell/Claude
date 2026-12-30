// 玩家直连时的“服务器”：在房主浏览器的后台线程里跑整局对战，和 Cloudflare 上用的是同一套 match.mjs。
// 只和网页（dist/net-direct.js）对话：收开局名单、每人的操作、谁上线谁掉线；发每人的画面。
import {createMatch,HZ,RULES} from './match.mjs';import {packs} from './snapshot.mjs';
let me=null;const before=new Map;// 房主自己：画面不走网络
/* 直连不花服务器的钱：每算一步就发一次（每秒 60 次，走服务器是 30 次），按下技能更快看到反应 */
const step=1000/HZ,MAX_MATCH=80*60,wait=ms=>new Promise(r=>setTimeout(r,ms));let match=null;
async function loop(){const mine=match;let last=performance.now(),next=last+step,over=0,cost=0,worst=0,since=last;
 while(match===mine){await wait(Math.max(0,next-performance.now()));if(match!==mine)return;const now=performance.now(),/* 平时每次正好推进一步，定时器早一点晚一点不影响；落后一步以上才一次补上 */behind=now-last,dt=Math.min(.25,(behind<step*2?step:Math.floor(behind/step)*step)/1000+1e-6);last=behind>250?now:last+dt*1000;next=last+step;
  const out=mine.advance(dt),ms=performance.now()-now;if(out.length)postMessage({k:'out',out:out.map(([id,text,fast])=>{if(id===me)return[id,text];const p=packs(fast,before.get(id));before.set(id,fast);return[id,text,p]})});cost+=ms;worst=Math.max(worst,ms);
  if(now-since>=2000){postMessage({k:'cost',ms:cost/(now-since)*1000,worst});cost=worst=0;since=now}// 每秒现实时间里要算多久，显示给房主看
  if(mine.ended&&!over)over=now+4000;if(over&&now>=over||mine.time>MAX_MATCH){match=null;postMessage({k:'ended',ended:!!mine.ended});return}}}
const join=id=>{const info=match?.connect(id);if(info)postMessage({k:'start',id,info})};
onmessage=({data:m})=>{
 if(m.k==='setup'){me=m.online[0];before.clear();match=createMatch({...m.setup,snap:HZ,now:()=>performance.now()});for(const id of m.online)join(id);loop().catch(e=>{match=null;postMessage({k:'failed',text:String(e?.message||e)})})}
 else if(m.k==='in'){try{match?.input(m.id,m.m)}catch(e){console.error('操作出错',m.m?.[0],e)}}
 else if(m.k==='join')join(m.id);else if(m.k==='drop')match?.disconnect(m.id);else if(m.k==='stop')match=null};
postMessage({k:'ready',rules:RULES});
