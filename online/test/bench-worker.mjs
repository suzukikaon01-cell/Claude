// 测速版服务器：和正式版同一套代码，另外能直接从后期团战开局，并能“全速连算”。测完就删。
// Cloudflare 的时钟在计算期间不走，定时器醒来时看到的也是预定的时刻，所以房间自己量不出算了多久、有没有迟到。
// 办法是旁边放一只“秒表”：另一个进程里的小对象，房间每算完一帧就给它发一个记号，由它记下几点几分收到。
// 秒表和房间在同一个机房，不经过玩家的网络，所以它记下的就是服务器真实的快慢。
import {DurableObject} from 'cloudflare:workers';import server,{Room as Base,Meter} from '../server/worker.mjs';import {makeLate,levels} from './late.mjs';
const ISOLATE=()=>globalThis.__isolate??=crypto.randomUUID().slice(0,8);// 同一个进程里的对象会一样；秒表必须和房间不一样，否则房间一忙它也停
const colo=()=>fetch('https://www.cloudflare.com/cdn-cgi/trace').then(r=>r.text()).then(t=>/colo=(\w+)/.exec(t)?.[1]||'未知').catch(()=>'未知'),wait=ms=>new Promise(r=>setTimeout(r,ms));
export {Meter};
export class Stopwatch extends DurableObject{
 async fetch(){const [client,ws]=Object.values(new WebSocketPair);ws.accept();const log=[];ws.addEventListener('message',e=>{const d=e.data;if(d!=='dump'){log.push(d[0],+d.slice(1),Date.now());return}for(let i=0;i<log.length;i+=9000)ws.send(JSON.stringify({k:'log',part:log.slice(i,i+9000)}));ws.send('{"k":"log","end":true}')});
  this.where??=await colo();ws.send(JSON.stringify({where:this.where,isolate:ISOLATE()}));return new Response(null,{status:101,webSocket:client})}}
export default{fetch(request,env){const u=new URL(request.url);if(env.BENCH_KEY&&u.searchParams.get('key')!==env.BENCH_KEY)return new Response('no',{status:403});
 if(u.pathname==='/stopwatch')return env.STOPWATCH.getByName(crypto.randomUUID()).fetch(request);return server.fetch(request,env)}};
export class Room extends Base{
 /** 找一只同机房、不同进程的秒表；找不到就用不同进程的，并如实说明 */
 async clock(ws){this.where??=await colo();let best=null;for(let i=0;i<12&&!best?.same;i++){const o={headers:{Upgrade:'websocket'}},r=this.env.STOPWATCH_URL?await fetch(this.env.STOPWATCH_URL,o):await this.env.STOPWATCH.getByName(crypto.randomUUID(),{locationHint:this.env.LOCATION_HINT||'apac-ne'}).fetch('https://stopwatch/',o),s=r.webSocket,hello=new Promise(ok=>s.addEventListener('message',e=>ok(JSON.parse(e.data)),{once:true}));s.accept();const h=await hello,same=h.where===this.where&&h.isolate!==ISOLATE();
   if(same||!best&&h.isolate!==ISOLATE()){best?.s.close();best={s,same,where:h.where}}else s.close()}
  this.sw=best?.s;this.sw?.addEventListener('message',e=>this.send(ws,e.data));this.send(ws,{k:'clock',where:this.where,watch:best?.where||null,same:!!best?.same})}
 mark(tag,n){try{this.sw?.send(tag+n)}catch{}}
 /** 全速算：每帧 1/30 秒对局，算完一帧发一个记号，再让出一下。先空转两段做对照 */
 async burn(ws,frames){const match=this.match;for(let i=0;i<300;i++){this.mark('c',i);await wait(0)}// 空转：发记号本身要多久
  for(let i=0;i<900;i++){this.mark('i',i);await wait(1000/30)}// 按正式节奏醒来但什么都不算，30 秒：平台自己会不会迟到
  this.mark('b',0);let n=0;for(;n<frames&&this.match===match&&!match.ended&&this.sockets.size;n++){match.advance(1/30);this.mark('b',n+1);await wait(0);if(n%30===29)this.send(ws,{k:'burnt',n:(n+1)/30,units:match.host.g.units.length})}
  this.send(ws,{k:'burned',frames:n,ended:!!match.ended})}
 async webSocketMessage(ws,data){
  if(data.startsWith('{"k":"echo"')){this.send(ws,data);return}
  if(data.startsWith('{"k":"burn"')){this.burn(ws,JSON.parse(data).frames);return}
  switch(data){case'{"k":"late"}':this.late=true;return;case'{"k":"full"}':this.full=true;return;case'{"k":"clock"}':await this.clock(ws);return;case'{"k":"log"}':if(this.sw)this.sw.send('dump');else this.send(ws,{k:'log',end:true});return;
   case'{"k":"report"}':this.send(ws,{k:'report',game:this.match?+this.match.time.toFixed(1):null,units:this.match?.host.g.units.length,levels:this.match&&levels(this.match.host),kills:this.match?.host.g.kills,errors:this.match?[...this.match.errors]:[]});return}
  return super.webSocketMessage(ws,data)}
 loop(){const match=this.match;if(this.late)makeLate(match.host);
  if(!this.full){const advance=match.advance;match.advance=dt=>{const out=advance(dt);this.mark('f',Math.round(match.time*1000));return out};return super.loop()}
  // 全速模式不按钟走，由 burn 来算；一直等到人走光
  const idle=async()=>{while(this.match===match&&this.sockets.size)await wait(1000);this.match=null;this.room.phase='lobby';await this.save();this.ctx.waitUntil(this.meter().end(this.room.code,0,0).catch(()=>{}))};return idle()}}
