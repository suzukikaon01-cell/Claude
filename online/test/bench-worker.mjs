// 测速版服务器：和正式版同一套代码，另外能直接从后期团战开局，并记录每 30 秒的计算量、迟到和最长停顿。测完就删。
import server,{Room as Base,Meter} from '../server/worker.mjs';import {makeLate,levels} from './late.mjs';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
export {Meter};
export default{fetch(request,env){if(env.BENCH_KEY&&new URL(request.url).searchParams.get('key')!==env.BENCH_KEY)return new Response('no',{status:403});return server.fetch(request,env)}};
export class Room extends Base{
 async webSocketMessage(ws,data){
  if(data.startsWith('{"k":"echo"')){this.send(ws,data);return}
  if(data==='{"k":"late"}'){this.late=true;return}
  if(data==='{"k":"report"}'){this.send(ws,{k:'report',where:this.where,rows:this.rows,perf:this.perf,game:this.match?+this.match.time.toFixed(1):null,wall:(Date.now()-this.t0)/1000,levels:this.match&&levels(this.match.host),kills:this.match?.host.g.kills});return}
  return super.webSocketMessage(ws,data)}
 loop(){if(this.late)makeLate(this.match.host);this.rows=[];this.t0=Date.now();let row=null,seconds=0,second=0,busy=0,work=0;const fresh=()=>({work:0,worstSecond:0,longestStep:0,longestGap:0,over50:0,over100:0,over250:0});row=fresh();
  this.ctx.waitUntil(fetch('https://www.cloudflare.com/cdn-cgi/trace').then(r=>r.text()).then(t=>{this.where=/colo=(\w+)/.exec(t)?.[1]}).catch(()=>{}));
  // 服务器里的时钟只在等待之后才前进：每一步算完立刻让出一次，前后相减就是这一步的计算时间（精确到毫秒，按 30 秒平均）
  this.probe=async(now,gap)=>{await wait(0);busy=Date.now()-now;row.work+=busy;second+=busy;row.longestStep=Math.max(row.longestStep,busy);row.longestGap=Math.max(row.longestGap,gap);if(gap>50)row.over50++;if(gap>100)row.over100++;if(gap>250)row.over250++;work+=busy;
   if(now-this.t0>=(seconds+1)*1000){seconds++;row.worstSecond=Math.max(row.worstSecond,second);second=0;if(seconds%30===0){const g=this.match.host.g;this.rows.push({at:seconds,perSecond:Math.round(row.work/30),...row,work:undefined,units:g.units.length,shots:g.shots.length,messages:this.messages});row=fresh()}}};
  return super.loop()}}
