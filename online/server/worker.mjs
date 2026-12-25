// 裂境战场联机服务器（Cloudflare Worker）。每个房间是一个独立的 Durable Object：开局前是候场大厅，开局后在里面运行整局对战。
// 只有这一个 Worker，不读写教务系统和 Dot 的任何东西；另有一个计量对象，限制每天用掉的免费额度。
import {DurableObject} from 'cloudflare:workers';import {createMatch,SNAP,CONFIG_VERSION,RULES} from './match.mjs';
import {initial,roll,reserve,exhausted} from './budget.mjs';
const PROTOCOL=1;
const DIGITS=6,GONE_AFTER=60,HOST_GONE=120*1000,LOBBY_TTL=15*60*1000,MAX_MATCH=80*60,ROLES=['top','jungle','mid','adc','support'],DIFFICULTY=/^[a-z]{2,20}$/;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),today=()=>new Date().toISOString().slice(0,10);
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f<>&"'`]/g,'').trim().slice(0,n);
const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});

const colo=()=>fetch('https://www.cloudflare.com/cdn-cgi/trace').then(r=>r.text()).then(t=>/colo=(\w+)/.exec(t)?.[1]||'').catch(()=>'');

export class Room extends DurableObject{
 constructor(ctx,env){super(ctx,env);this.match=null;this.room=null;this.sockets=new Map;this.lastSeen=0;
  // 心跳由平台自动应答，不会唤醒房间，也不计费
  ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));
  ctx.blockConcurrencyWhile(async()=>{this.room=await ctx.storage.get('room')||null;for(const ws of ctx.getWebSockets()){const a=ws.deserializeAttachment();if(a?.id)this.sockets.set(a.id,ws)}
   if(this.room?.phase==='playing'&&!this.room.direct){// 直连的对局在房主的浏览器里跑，这里休眠再醒来不影响它
   this.room.phase='lobby';this.notice='服务器刚刚重启，上一局没能保留下来，请重新开始。';await this.save()}})}
 save(){return this.ctx.storage.put('room',this.room)}
 async fetch(request){
  const q=new URL(request.url).searchParams,id=clean(q.get('id'),40),name=clean(q.get('name'),12)||'玩家',make=q.get('make')==='1',code=q.get('code');
  const pair=new WebSocketPair,[client,server]=Object.values(pair),refuse=(text,again)=>{server.accept();server.send(JSON.stringify({k:'error',text,fatal:true,again}));server.close(4000,'refused');return new Response(null,{status:101,webSocket:client})};
  if(id.length<12)return refuse('浏览器没有带上身份信息，请刷新页面再试');
  if(+q.get('p')!==PROTOCOL)return refuse('游戏版本不一致，请刷新页面更新到最新版');
  if(make){if(this.room&&Object.keys(this.room.players).length)return refuse('房间号重复，请再试一次',true);this.room={code,mode:'SR',difficulty:'sovereign',phase:'lobby',players:{},host:id,next:1}}
  if(!this.room)return refuse('没有这个房间，请核对房间号');
  const r=this.room;let p=r.players[id];
  if(!p){if(r.phase==='playing')return refuse('这一局已经开始了，等打完再加入');if(Object.keys(r.players).length>=10)return refuse('房间已经满 10 人');
   const count=t=>Object.values(r.players).filter(x=>x.team===t).length,team=count(0)<=count(1)?0:1;p=r.players[id]={pid:r.next++,name,team,role:ROLES.find(x=>!Object.values(r.players).some(y=>y.team===team&&y.role===x)),hero:null,summoners:['flash','heal'],online:true}}
  p.name=name;p.online=true;p.left=false;p.via=clean(q.get('in'),4);if(!r.players[r.host])r.host=id;
  const old=this.sockets.get(id);this.ctx.acceptWebSocket(server);server.serializeAttachment({id});this.sockets.set(id,server);if(old&&old!==server){this.send(old,{k:'error',fatal:true,text:'你在另一个页面打开了这个房间，这边已断开'});try{old.close(4001,'replaced')}catch{}}
  await this.save();await this.ctx.storage.deleteAlarm();await this.watchHost();
  if(!r.where)this.ctx.waitUntil(colo().then(async w=>{if(w&&this.room===r){r.where=w;await this.save();this.share()}}));
  if(this.notice){this.send(server,{k:'notice',text:this.notice})}
  if(q.get('v')!==RULES)this.send(server,{k:'notice',text:'你的网页和联机服务器不是同一个版本，数值以服务器为准。先刷新一次页面；刷新后还这样提示，就是服务器还没更新。'});
  if(this.match&&r.phase==='playing')this.begin(id);this.share();
  return new Response(null,{status:101,webSocket:client})}
 send(ws,o){try{ws.send(typeof o==='string'?o:JSON.stringify(o))}catch{}}
 /** 把候场大厅的样子发给所有人（每人的身份口令不外传，只用公开编号） */
 share(){const r=this.room;if(!r)return;const players=Object.entries(r.players).map(([id,p])=>({pid:p.pid,name:p.name,team:p.team,role:p.role,hero:p.hero,summoners:p.summoners,online:p.online,host:id===r.host}));
  for(const [id,ws]of this.sockets)this.send(ws,{k:'room',code:r.code,mode:r.mode,difficulty:r.difficulty,phase:r.phase,direct:!!r.direct,where:r.where||'',via:r.players[id]?.via||'',players,you:r.players[id]?.pid,host:id===r.host})}
 begin(id){const info=this.match.connect(id),ws=this.sockets.get(id);if(info&&ws)this.send(ws,{k:'start',info})}
 async webSocketMessage(ws,data){const id=ws.deserializeAttachment()?.id,r=this.room;if(!id||this.sockets.get(id)!==ws||!r?.players[id]||typeof data!=='string'||data.length>(data.startsWith('{"k":"sig"')?12000:2000))return;
  // 正常操作每秒不到 15 条，超出很多的直接忽略
  const now=Date.now();let t=ws.rate;if(!t||now-t.at>1000)t=ws.rate={at:now,n:0};if(++t.n>60)return;
  let m;try{m=JSON.parse(data)}catch{return}
  if(Array.isArray(m)){if(!this.match)return;this.messages++;try{this.match.input(id,m)}catch(e){console.error('操作出错',m[0],e.stack)}return}
  if(m?.k==='leave'){this.drop(id,ws,true);return}
  // 玩家直连：服务器只替两边递连接信息，对局在房主的浏览器里算
  if(m?.k==='sig'){const to=Object.entries(r.players).find(([,x])=>x.pid===m.to);if(to&&this.sockets.has(to[0]))this.send(this.sockets.get(to[0]),{k:'sig',from:r.players[id].pid,d:m.d});return}
  if(m?.k==='over'){if(r.direct===id)await this.closeMatch(m.ended?'':clean(m.text,60)||'本局已结束，请回房间重新开始。');return}
  if(r.phase!=='lobby')return;const p=r.players[id],host=id===r.host,others=Object.entries(r.players).filter(([k])=>k!==id).map(x=>x[1]);
  if(m.k==='set'){
   if((m.team===0||m.team===1)&&ROLES.includes(m.role)&&!others.some(x=>x.team===m.team&&x.role===m.role)){p.team=m.team;p.role=m.role;if(others.some(x=>x.team===p.team&&x.hero&&x.hero===p.hero))p.hero=null}
   if('hero'in m)p.runes=null;// 换了英雄，上一名英雄的符文就不算数
   if('hero'in m){if(m.hero===null)p.hero=null;else if(typeof m.hero==='string'&&/^[a-z_]{2,40}$/.test(m.hero)){if(others.some(x=>x.team===p.team&&x.hero===m.hero))this.send(ws,{k:'error',text:'队友已经选了这个英雄'});else p.hero=m.hero}}
   if(Array.isArray(m.summoners)&&m.summoners.length===2&&m.summoners.every(x=>typeof x==='string'&&/^[a-z]{2,20}$/.test(x))&&m.summoners[0]!==m.summoners[1])p.summoners=m.summoners;
   if(m.runes&&typeof m.runes==='object')p.runes=JSON.stringify(m.runes).length<1500?m.runes:null;
   if(typeof m.name==='string')p.name=clean(m.name,12)||p.name}
  else if(m.k==='mode'&&host){if(m.mode==='SR'||m.mode==='ARAM')r.mode=m.mode;if(typeof m.difficulty==='string'&&DIFFICULTY.test(m.difficulty))r.difficulty=m.difficulty}
  else if(m.k==='start'&&host){await this.start(ws);return}else if(m.k==='direct'&&host){await this.startDirect(id,ws);return}else return;
  await this.save();this.share()}
 roster(name){return Object.entries(this.room.players).filter(([,p])=>p.online).map(([id,p])=>({human:name(id,p),team:p.team,role:p.role,hero:p.hero,name:p.name,summoners:p.summoners,runes:p.runes}))}
 seed(){return crypto.getRandomValues(new Uint32Array(1))[0]}
 /** 直连开局：把名单交给房主的浏览器去算。身份口令不外传，用公开编号代替；不占对局时长和操作额度 */
 async startDirect(id,ws){const r=this.room;if(this.starting||this.match||r.phase!=='lobby')return;r.phase='playing';r.direct=id;await this.save();
  this.send(ws,{k:'host',setup:{mode:r.mode,difficulty:r.difficulty,seed:this.seed(),roster:this.roster((_,p)=>String(p.pid))}});this.share()}
 /** 直连时房主断线：等他一会儿，超时就收局 */
 async watchHost(){const r=this.room;if(r?.direct&&!r.players[r.direct]?.online)await this.ctx.storage.setAlarm(Date.now()+HOST_GONE)}
 async start(ws){const r=this.room;if(this.starting||this.match||r.phase!=='lobby')return;this.starting=true;try{
   const gate=await this.meter().begin(r.code);if(!gate.ok){this.send(ws,{k:'error',text:gate.text});return}
   this.grant=gate;this.messages=0;this.billed=Date.now();this.denied='';
   if(!this.sockets.has(r.host))throw Error('房主已离开');
   const roster=this.roster(id=>id);
   this.match=createMatch({mode:r.mode,difficulty:r.difficulty,roster,seed:this.seed()});r.phase='playing';this.messages=0;await this.save();this.share();for(const s of roster)this.begin(s.human);this.ctx.waitUntil(this.loop().catch(async e=>{console.error('联机中断',e.message);await this.closeMatch('本局已中断，请重新开局。')}))}
  catch(e){console.error('开局失败',e.stack);await this.closeMatch();this.send(ws,{k:'error',text:'开局失败，请再试一次'})}finally{this.starting=false}}
 meter(){return this.env.METER.getByName('global')}
 async loop(){const match=this.match,step=1000/SNAP;let last=Date.now(),next=last+step,seen=last,over=0;const perf=this.perf={steps:0,late:0,longest:0};// 收局时写进日志。Cloudflare 的时钟在计算期间不走，late 和 longest 在那里看不出卡顿，只有本机可信
  while(this.match===match){await wait(Math.max(1,next-Date.now()));const now=Date.now(),gap=now-last,dt=Math.min(.25,gap/1000);last=now;perf.steps++;if(gap>70)perf.late++;if(gap>perf.longest)perf.longest=gap;next=Math.max(next+step,now+step*.5);
   if(this.denied){const text=this.denied;this.denied='';return this.closeMatch(text)}
   // 用掉一半就提前续领，对局不等回信：计量对象可能在很远的机房，等它一次就是一次全场停顿
   if(!this.renewing&&(now-this.billed>=this.grant.seconds*500||this.messages>=this.grant.messages/2||this.grant.day!==today()))this.renew(now);
   for(const [id,text]of match.advance(dt)){const ws=this.sockets.get(id);if(ws)this.send(ws,text)}
   if(match.humansOnline)seen=now;
   if(match.ended&&!over)over=now+4000;const everyoneLeft=Object.values(this.room.players).every(p=>p.left);if(everyoneLeft||over&&now>=over||now-seen>GONE_AFTER*1000||match.time>MAX_MATCH)break}
  console.log('对局结束',JSON.stringify({mode:this.room.mode,seconds:Math.round(match.time),...perf}));
  await this.closeMatch(match.ended?'':'本局已结束，请回房间重新开始。')}
 unused(now){const g=this.grant;return {token:g.token,seq:g.seq,seconds:g.seconds-Math.ceil((now-this.billed)/1000),messages:g.messages-this.messages}}
 /** 在后台续领。等回信期间用掉的时间和操作，记在新领的那一份上 */
 renew(now){const code=this.room.code,left=this.unused(now),used=this.messages;this.renewing=(async()=>{
   for(;;)try{const g=await this.meter().take(code,left);if(!g.ok){this.grant=null;this.denied=g.text||exhausted;return}this.grant=g;this.billed=now;this.messages-=used;return}
   catch(e){if(Date.now()-now>20000){console.error('续领失败',e.message);this.denied='联机服务暂时连不上，本局已中断，请重新开局。';return}await wait(500)}})().finally(()=>{this.renewing=null})}
 async closeMatch(reason){
  this.match=null;await this.renewing;this.denied='';
  if(this.grant){const left=this.unused(Date.now());this.grant=null;await this.meter().take(this.room.code,left,true).catch(()=>{})}
  if(reason)for(const ws of this.sockets.values())this.send(ws,{k:'stopped',text:reason});
  this.room.phase='lobby';this.room.direct=null;for(const [id,p]of Object.entries(this.room.players))if(!p.online)delete this.room.players[id];this.pickHost();await this.save();this.share();if(!this.sockets.size)await this.ctx.storage.setAlarm(Date.now()+LOBBY_TTL)}
 pickHost(){const r=this.room;if(r.direct)return;if(!r.players[r.host]?.online)r.host=Object.keys(r.players).find(id=>r.players[id].online)||r.host}
 async drop(id,ws,leave=false){if(this.sockets.get(id)!==ws)return;this.sockets.delete(id);const r=this.room,p=r?.players[id];if(!p)return;p.online=false;this.match?.disconnect(id);
  if(leave){p.left=true;try{ws.close(4002,'left')}catch{}if(r.phase==='lobby')delete r.players[id];else if(r.direct===id)return this.closeMatch('房主离开了，本局结束。')}this.pickHost();await this.save();this.share();if(!this.sockets.size&&!this.match)await this.ctx.storage.setAlarm(Date.now()+LOBBY_TTL);await this.watchHost()}
 async webSocketClose(ws){const id=ws.deserializeAttachment()?.id;if(id)await this.drop(id,ws)}
 async webSocketError(ws){const id=ws.deserializeAttachment()?.id;if(id)await this.drop(id,ws)}
 async alarm(){if(this.room?.direct){if(!this.room.players[this.room.direct]?.online)await this.closeMatch('房主断线太久，本局结束。');return}if(this.sockets.size||this.match)return;this.room=null;await this.ctx.storage.deleteAll()}
}

/** 每天的用量上限：免费额度是整个账号共用的，这里先给别的系统留够 */
export class Meter extends DurableObject{
 constructor(ctx,env){super(ctx,env);ctx.blockConcurrencyWhile(async()=>{this.s=await ctx.storage.get('s')||initial(today())})}
 roll(){roll(this.s,today(),Date.now())}
 limits(){return{seconds:+this.env.DAILY_SECONDS||36000,messages:+this.env.DAILY_MESSAGES||400000,rooms:+this.env.MAX_ROOMS||4}}
 async begin(code){return this.take(code)}
 async take(code,grant=null,finish=false){this.roll();const result=reserve(this.s,this.limits(),code,Date.now(),grant,finish);await this.ctx.storage.put('s',this.s);return result}
 async status(){this.roll();const m=this.limits();return{day:this.s.day,minutes:Math.round(this.s.seconds/60),limitMinutes:Math.round(m.seconds/60),limitRooms:m.rooms,messages:this.s.messages,limitMessages:m.messages,rooms:Object.keys(this.s.live).length}}
}

export default{async fetch(request,env){
 const url=new URL(request.url),origin=request.headers.get('origin')||'',allowed=(env.ALLOW_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
 if(url.pathname==='/status'){const s=await env.METER.getByName('global').status();return json({ok:true,version:CONFIG_VERSION,rules:RULES,protocol:PROTOCOL,...s})}
 if(url.pathname==='/ping')return new Response(null,{status:204,headers:{'access-control-allow-origin':'*','cache-control':'no-store'}});// 只到入口就返回，用来分清是玩家到入口慢，还是入口到房间慢
 if(url.pathname!=='/play'||request.headers.get('upgrade')?.toLowerCase()!=='websocket')return new Response('Rift Arena online',{status:url.pathname==='/'?200:404});
 if(allowed.length&&!allowed.includes(origin))return new Response('origin',{status:403});
 const q=url.searchParams,hint=env.LOCATION_HINT||'apac-ne';let code=q.get('code');const make=!code;if(make){const n=crypto.getRandomValues(new Uint32Array(1))[0]%(9*10**(DIGITS-1))+10**(DIGITS-1);code=String(n)}else if(!new RegExp('^\\d{'+DIGITS+'}$').test(code))return new Response('code',{status:400});
 q.set('code',code);q.set('in',request.cf?.colo||'');if(make)q.set('make','1');else q.delete('make');
 return env.ROOM.getByName('room-'+code,{locationHint:hint}).fetch(new Request(url,request))}};
