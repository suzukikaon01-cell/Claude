// 测速客户端（Node 22 以上，不用装任何包）。用自己的钟量，不靠服务器的钟。“计算”也可以写 burn，“实时”也可以写 live。
//   计算量：node online/test/bench-client.mjs wss://<地址> <口令> 计算 SR 240 4       峡谷后期团战全速算 240 秒对局，4 名真人
//   实时：  node online/test/bench-client.mjs wss://<地址> <口令> 实时 SR 300 4 [同时几局]   模拟真人一直操作，找出每次停顿来自服务器、线路还是测速电脑
const [BASE,key,what='计算',mode='SR',secs='240',players='4',rooms='1']=process.argv.slice(2),S=+secs,N=+players;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>performance.now(),rnd=n=>Math.random()*n,q=(a,k)=>{const b=[...a].sort((x,y)=>x-y);return Math.round(b[Math.min(b.length-1,Math.floor(b.length*k))]??0)},stats=a=>'中位 '+q(a,.5)+'，95% '+q(a,.95)+'，99% '+q(a,.99)+'，最长 '+q(a,1);
const say=(p,o)=>p.ws.readyState===1&&p.ws.send(JSON.stringify(o)),until=async(f,ms=20000)=>{for(const t=now();now()-t<ms;){const v=f();if(v)return v;await wait(20)}};
// 测速电脑自己卡住的时段
const lags=[];{let last=now();setInterval(()=>{const t=now();if(t-last>60)lags.push([last,t]);last=t},10)}
async function join(code,i,try_=0,base=BASE){const id='bench'+Math.random().toString(16).slice(2)+Date.now().toString(16),u=new URL(base+'/play');u.search=new URLSearchParams({id,name:'P'+i,v:'',p:'1',key,...(code?{code}:{})});const ws=new WebSocket(u),p={i,ws,at:[],rtt:[],bytes:0,room:null,got:{}};
 ws.onmessage=e=>{const d=e.data,t=now();p.bytes+=d.length;if(d.startsWith('{"T"')){p.at.push(t);p.T=parseFloat(d.slice(5));if(p.T0===undefined){p.T0=p.T;p.t0=t}return}const m=JSON.parse(d);p.got[m.k]=m;if(m.k==='room')p.room=m;else if(m.k==='echo')p.rtt.push([t,t-m.t]);else if(m.k==='burnt')p.onburnt?.(m,t);else if(m.k==='error')console.log('服务器说：',m.text)};
 ws.onclose=e=>{p.closed=e.code;if(!p.done)console.log('!! 连接断开',i,e.code,e.reason)};
 const ok=await new Promise(r=>{ws.onopen=()=>r(true);ws.onerror=()=>r(false)});if(!ok){if(try_<5){p.done=true;await wait(3000);return join(code,i,try_+1,base)}throw Error('连不上')}await until(()=>p.room,10000);return p}
async function open(full){const list=[await join(null,0)],code=list[0].room.code;for(let i=1;i<N;i++)list.push(await join(code,i));const host=list[0];say(host,{k:'mode',mode});say(host,{k:'late'});if(full)say(host,{k:'full'});say(host,{k:'where'});await until(()=>host.got.where,10000);await wait(300);say(host,{k:'start'});if(!await until(()=>host.got.start))throw Error('没有开局');return list}
const leave=list=>{for(const p of list){p.done=true;say(p,{k:'leave'});p.ws.close()}};
const place=p=>'机房 '+(p.got.where?.where||'未知');

/* 计算量：同时最多压 8 段在路上，服务器一段算完马上有下一段，所以回信的间隔就是计算时间，和线路远近无关 */
async function burn(){const list=await open(true),p=list[0],at=[],units=[];let sent=0,got=0,over=false;p.onburnt=(m,t)=>{got++;if(over)return;if(m.ended){over=true;return}at.push(t);units.push(m.units)};
 const next=()=>{while(sent<S&&!over&&sent-got<8){const h=list[sent%N],a=rnd(6.28);say(h,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)]);say(h,['c',Math.floor(rnd(4)),1,Math.round(rnd(1200)-600),Math.round(rnd(1200)-600)]);say(p,{k:'burn',n:sent++,frames:30})}};next();const from=now();while(got<S&&!over&&!p.closed&&now()-from<S*3000){next();await wait(5)}
 const cost=at.slice(1).map((t,i)=>t-at[i]),mean=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length),out=['== 计算量 '+mode+' '+N+' 人满装团战，'+place(p)+'，全速算了 '+at.length+' 秒对局，用时 '+((at.at(-1)-at[0])/1000).toFixed(1)+' 秒'+(over?'（第 '+at.length+' 秒分出胜负，提前结束）':'')+(p.closed?'，中途断线 '+p.closed:'')];let worst=0,peak=0;
 for(let i=0;i<cost.length;i+=30){const c=cost.slice(i,i+30);if(c.length<10)continue;const m=mean(c);if(m>worst){worst=m;peak=q(c,.95)}out.push('第 '+(i+1)+'～'+(i+c.length)+' 秒：每秒对局平均要算 '+Math.round(m)+' 毫秒（'+stats(c)+'），场上 '+units[Math.min(units.length-1,i+15)]+' 个单位')}
 const enough=at.length>=S||over&&at.length>=90,pass=!p.closed&&enough&&worst<=500&&peak<=800;out.push('结论：最重的 30 秒里，每秒对局平均要算 '+Math.round(worst)+' 毫秒，95% 不超过 '+peak+' 毫秒 → '+(pass?'合格':enough?'不合格':'没测够，重跑')+'（合格线：最重的 30 秒平均不超过 500，95% 不超过 800，不断线）');leave(list);return out.join('\n')}

/* 实时：另开一个不打架的房间做对照，走同样的线路。所有玩家一起停、对照没停，才算服务器停顿 */
async function live(n){const list=await open(false),host=list[0];let ref=null,refAt=[];for(let k=0;k<6;k++){const r=await join(null,'对照',0,process.env.REF||BASE);say(r,{k:'where'});await until(()=>r.got.where,10000);ref=r;if(r.got.where?.isolate!==host.got.where?.isolate)break;r.done=true;r.ws.close();ref=null}
 const from=now(),timers=list.map((p,i)=>{let a=0;return setInterval(()=>{if(Math.random()<.35){a=(i%2?Math.PI*.75:-Math.PI*.25)+rnd(2)-1;say(p,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)])}if(Math.random()<.25)say(p,['c',Math.floor(rnd(4)),1,Math.round(rnd(1200)-600),Math.round(rnd(1200)-600)]);if(Math.random()<.1)say(p,['a','hero']);if(Math.random()<.05)say(p,['l',Math.floor(rnd(4))]);if(Math.random()<.1)say(p,{k:'echo',t:now()})},100)});
 if(ref){const f=ref.ws.onmessage;ref.ws.onmessage=e=>{if(e.data.startsWith('{"k":"echo"'))refAt.push(now());f(e)};timers.push(setInterval(()=>say(ref,{k:'echo',t:now()}),33))}
 while(now()-from<S*1000&&!host.closed)await wait(200);timers.forEach(clearInterval);const real=(host.at.at(-1)-host.t0)/1000,game=host.T-host.T0;say(host,{k:'report'});await until(()=>host.got.report,5000);const r=host.got.report||{};
 // 每条连接上超过 100 毫秒没动静的时段；开局头 5 秒单独算（那时画面还没出来）
 const quiet=at=>at.slice(1).map((t,i)=>[at[i],t]).filter(([a,b])=>b-a>100),hit=(list_,a,b)=>list_.some(([x,y])=>Math.min(y,b)-Math.max(x,a)>(b-a)*.4),each=list.map(p=>quiet(p.at)),refQuiet=quiet(refAt),events=[];
 for(const [i,l]of each.entries())for(const [a,b]of l){const e=events.find(e=>Math.min(e.b,b)-Math.max(e.a,a)>0);if(e){e.a=Math.min(e.a,a);e.b=Math.max(e.b,b);e.who.add(i);e.ms=Math.max(e.ms,b-a)}else events.push({a,b,ms:b-a,who:new Set([i])})}
 const tag=e=>hit(lags,e.a,e.b)?'测速电脑':hit(refQuiet,e.a,e.b)?'线路':e.who.size>=Math.max(2,Math.ceil(N*.8))?(ref?'服务器':'服务器或线路'):'线路（个别连接）',late=events.filter(e=>(e.a-host.t0)/1000>5),early=events.filter(e=>(e.a-host.t0)/1000<=5),by={};for(const e of late){const k=tag(e);by[k]=by[k]||{次数:0,最长:0,超过250:0};by[k].次数++;by[k].最长=Math.max(by[k].最长,Math.round(e.ms));if(e.ms>250)by[k].超过250++}
 const srv=by['服务器']||by['服务器或线路']||{次数:0,最长:0,超过250:0},gaps=list.flatMap(p=>p.at.slice(1).map((t,i)=>t-p.at[i]).filter((_,i)=>p.at[i]-p.t0>5000)),pass=!host.closed&&!srv.超过250&&srv.次数<=S/60&&Math.abs(real-game)<1;
 const out=['== 实时 第 '+n+' 局 '+mode+' '+N+' 人满装团战，'+place(host)+'，对照房间 '+(ref?ref.got.where?.where+'（另一个进程）':'没找到独立的，服务器和线路分不开'),'现实 '+real.toFixed(1)+' 秒，对局 '+game.toFixed(1)+' 秒，比分 '+r.kills?.join(':')+'，场上 '+r.units+' 个单位，出错 '+(r.errors?.length||0),'画面间隔（毫秒）：'+stats(gaps),'往返（毫秒）：'+stats(list.flatMap(p=>p.rtt.map(x=>x[1])))+'；对照 '+(ref?stats(ref.rtt.map(x=>x[1])):'无'),'开局 5 秒后超过 0.1 秒的停顿：'+(Object.keys(by).length?JSON.stringify(by):'没有'),'开局 5 秒内：'+(early.map(e=>Math.round(e.ms)+' 毫秒 '+tag(e)).join('，')||'没有')];
 for(const e of late.sort((a,b)=>b.ms-a.ms).slice(0,8))out.push('  第 '+((e.a-host.t0)/1000).toFixed(1)+' 秒，停 '+Math.round(e.ms)+' 毫秒，'+e.who.size+'/'+N+' 人，'+tag(e));
 out.push('每人 '+list.map(p=>(p.bytes/1024/S).toFixed(0)).join('/')+' KB/s','结论：'+(pass?'合格':'不合格')+'（合格线：不断线；对局和现实相差不到 1 秒；来自服务器的停顿没有超过 0.25 秒的，超过 0.1 秒的平均每分钟不到 1 次）');leave(list);if(ref){ref.done=true;ref.ws.close()}return out.join('\n')}

const out=await Promise.allSettled(what==='实时'||what==='live'?Array.from({length:+rooms},(_,i)=>wait(i*1500).then(()=>live(i+1))):[burn()]);for(const o of out)console.log(o.value||'失败：'+(o.reason?.stack||o.reason));const s=await fetch(BASE.replace(/^ws/,'http')+'/status?key='+key).then(r=>r.json()).catch(e=>String(e));console.log('用量',JSON.stringify(s));process.exit(0);
