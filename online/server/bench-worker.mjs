// 测速用的独立小服务（与教务、Dot 无关）：在 Cloudflare 上跑整局全人机对战，回报每秒对局要用多少计算时间。
import {DurableObject} from 'cloudflare:workers';import {createHost} from './host.mjs';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
export class Bench extends DurableObject{
 async fetch(request){
  const q=new URL(request.url).searchParams,mode=q.get('mode')==='ARAM'?'ARAM':'SR',hz=Math.min(120,Math.max(20,+q.get('hz')||60)),secs=Math.min(600,+q.get('secs')||120),live=q.get('live')==='1';
  let t=Date.now();const host=createHost({hz,seed:7});await wait(0);const init=Date.now()-t;t=Date.now();host.start({mode});await wait(0);const begin=Date.now()-t;
  const {readable,writable}=new TransformStream(),out=writable.getWriter(),enc=new TextEncoder,say=o=>out.write(enc.encode(JSON.stringify(o)+'\n'));
  this.ctx.waitUntil((async()=>{
   say({mode,hz,secs,live,initMs:init,startMs:begin,colo:request.headers.get('x-colo')});
   if(!live){// 全速跑：服务器里的时钟只在等待之后才前进，所以每 1 秒对局为一段来计时
    const rows=[];for(let s=0;s<secs&&!host.ended;s++){const a=Date.now();for(let i=0;i<hz;i++)host.step(1/hz);await wait(0);rows.push(Date.now()-a);if(rows.length===30){const x=rows.splice(0).sort((p,q)=>p-q);say({min:+((s+1)/60).toFixed(1),msPerSecond:Math.round(x.reduce((p,q)=>p+q,0)/x.length),worstSecond:x.at(-1),units:host.g.units.length})}}
   }else{// 实时跑：看能不能按时走完每一步
    let last=Date.now(),begin=last,late=[],steps=0;while(Date.now()-begin<secs*1000&&!host.ended){await wait(Math.max(0,last+1000/hz-Date.now()));const now=Date.now();let dt=(now-last)/1000;late.push(now-last);last=now;host.step(dt);steps++}
    late.sort((a,b)=>a-b);say({wall:(Date.now()-begin)/1000,game:+host.time.toFixed(2),wakes:steps,gapP50:late[late.length>>1],gapP95:late[late.length*.95|0],gapP99:late[late.length*.99|0],gapMax:late.at(-1)})}
   say({done:true,game:+host.time.toFixed(1),heroes:host.g.units.filter(u=>u.type==='hero').map(u=>[u.team,u.hero,u.level,u.k,u.d,u.a].join('/')).join(' ')});await out.close()})());
  return new Response(readable,{headers:{'content-type':'text/plain; charset=utf-8'}})}
}
export default{fetch(request,env){const u=new URL(request.url);if(u.pathname!=='/run')return new Response('rift bench',{status:404});if(env.BENCH_KEY&&u.searchParams.get('key')!==env.BENCH_KEY)return new Response('no',{status:403});
 const hint=u.searchParams.get('hint')||'apac-ne',r=new Request(request);r.headers.set('x-colo',request.cf?.colo||'local');return env.BENCH.getByName('bench-'+hint+'-'+(u.searchParams.get('id')||'1'),{locationHint:hint}).fetch(r)}};
