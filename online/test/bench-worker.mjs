// 测速版服务器：和正式版同一套代码，另外能直接从后期团战开局，并能“全速连算”。测完就删。
// Cloudflare 的时钟在计算期间不走，定时器醒来时看到的也是预定的时刻，所以服务器自己量不出算了多久、有没有迟到。
// 计算量由测速客户端用自己的钟来量：让服务器一口气接一口气地算，看回信隔多久到；停顿也由客户端判断来源。
import server,{Room as Base,Meter} from '../server/worker.mjs';import {makeLate,levels} from './late.mjs';
const ISOLATE=()=>globalThis.__isolate??=crypto.randomUUID().slice(0,8);// 两个房间落在同一个进程里时会一样，对照用的房间必须不一样
export {Meter};
export default{fetch(request,env){if(env.BENCH_KEY&&new URL(request.url).searchParams.get('key')!==env.BENCH_KEY)return new Response('no',{status:403});return server.fetch(request,env)}};
export class Room extends Base{
 async webSocketMessage(ws,data){
  if(data.startsWith('{"k":"echo"')){this.send(ws,data);return}
  if(data.startsWith('{"k":"burn"')){// 全速算 frames 帧（每帧 1/30 秒对局，含给每位玩家打包画面），算完回一声
   const m=JSON.parse(data);let bytes=0;for(let i=0;i<m.frames&&this.match&&!this.match.ended;i++)for(const [,text]of this.match.advance(1/30))bytes+=text.length;const g=this.match?.host.g;this.send(ws,{k:'burnt',n:m.n,time:this.match?.time,ended:!!this.match?.ended,units:g?.units.length,bytes});return}
  if(data==='{"k":"late"}'){this.late=true;return}
  if(data==='{"k":"full"}'){this.full=true;return}
  if(data==='{"k":"where"}'){if(!this.where)this.where=await fetch('https://www.cloudflare.com/cdn-cgi/trace').then(r=>r.text()).then(t=>/colo=(\w+)/.exec(t)?.[1]).catch(()=>'未知');this.send(ws,{k:'where',where:this.where,isolate:ISOLATE()});return}
  if(data==='{"k":"report"}'){this.send(ws,{k:'report',game:this.match?+this.match.time.toFixed(1):null,units:this.match?.host.g.units.length,levels:this.match&&levels(this.match.host),kills:this.match?.host.g.kills,errors:this.match?[...this.match.errors]:[]});return}
  return super.webSocketMessage(ws,data)}
 loop(){if(this.late)makeLate(this.match.host);if(!this.full)return super.loop();
  // 全速模式不按钟走，由客户端一段一段叫它算；一直等到人走光
  const match=this.match,idle=async()=>{while(this.match===match&&this.sockets.size)await new Promise(r=>setTimeout(r,1000));this.match=null;this.room.phase='lobby';await this.save();this.ctx.waitUntil(this.meter().end(this.room.code,0,0).catch(()=>{}))};return idle()}}
