// 测速客户端（Node 22 以上，不用装任何包）。服务器的快慢由同机房的“秒表”记，玩家收到的快慢由这里的钟记，两边对照就知道停顿是谁造成的。
//   计算量：node online/test/bench-client.mjs wss://<地址> <口令> burn SR 240 4       峡谷后期团战全速算 240 秒对局，4 名真人
//   实时：  node online/test/bench-client.mjs wss://<地址> <口令> live SR 300 4 [同时几局]   模拟真人一直操作
const [BASE,key,what='burn',mode='SR',secs='240',players='4',rooms='1']=process.argv.slice(2),S=+secs,N=+players;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),now=()=>performance.now(),rnd=n=>Math.random()*n,mean=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length),q=(a,k)=>{const b=[...a].sort((x,y)=>x-y);return Math.round(b[Math.min(b.length-1,Math.floor(b.length*k))]??0)},stats=a=>'中位 '+q(a,.5)+'，95% '+q(a,.95)+'，99% '+q(a,.99)+'，99.9% '+q(a,.999)+'，最长 '+q(a,1);
const say=(p,o)=>p.ws.readyState===1&&p.ws.send(JSON.stringify(o)),until=async(f,ms=20000)=>{for(const t=now();now()-t<ms;){const v=f();if(v)return v;await wait(20)}};
const steps=[100,150,200,250],tally=a=>steps.map((x,i)=>x+(steps[i+1]?'～'+steps[i+1]+' 毫秒 ':' 毫秒以上 ')+a.filter(v=>v>x&&(!steps[i+1]||v<=steps[i+1])).length+' 次').join('，');
// 测速电脑自己卡住的时段
const lags=[];{let last=now();setInterval(()=>{const t=now();if(t-last>60)lags.push([last,t]);last=t},10)}
async function join(code,i,try_=0){const id='bench'+Math.random().toString(16).slice(2)+Date.now().toString(16),u=new URL(BASE+'/play');u.search=new URLSearchParams({id,name:'P'+i,v:'',p:'1',key,...(code?{code}:{})});const ws=new WebSocket(u),p={i,ws,at:[],T:[],rtt:[],bytes:0,room:null,got:{},log:[],burnt:[]};
 ws.onmessage=e=>{const d=e.data,t=now();p.bytes+=d.length;if(d.startsWith('{"T"')){p.at.push(t);p.T.push(Math.round(parseFloat(d.slice(5))*1000));return}const m=JSON.parse(d);p.got[m.k]=m;if(m.k==='room')p.room=m;else if(m.k==='echo')p.rtt.push(t-m.t);else if(m.k==='log'){if(m.part)p.log.push(...m.part)}else if(m.k==='burnt')p.burnt.push(m.units);else if(m.k==='error')console.log('服务器说：',m.text)};
 ws.onclose=e=>{p.closed=e.code;if(!p.done)console.log('!! 连接断开',i,e.code,e.reason)};
 const ok=await new Promise(r=>{ws.onopen=()=>r(true);ws.onerror=()=>r(false)});if(!ok){if(try_<5){p.done=true;await wait(3000);return join(code,i,try_+1)}throw Error('连不上')}await until(()=>p.room,10000);return p}
async function open(full){const list=[await join(null,0)],code=list[0].room.code;for(let i=1;i<N;i++)list.push(await join(code,i));const host=list[0];say(host,{k:'mode',mode});say(host,{k:'late'});if(full)say(host,{k:'full'});say(host,{k:'clock'});await until(()=>host.got.clock,30000);await wait(300);say(host,{k:'start'});if(!await until(()=>host.got.start))throw Error('没有开局');return list}
const leave=list=>{for(const p of list){p.done=true;say(p,{k:'leave'});p.ws.close()}};
/** 取回秒表的记录：按记号分开，每条是 [编号, 秒表收到的时刻] */
async function marks(host){host.got.log=null;say(host,{k:'log'});await until(()=>host.got.log?.end,20000);const by={},L=host.log;for(let i=0;i<L.length;i+=3)(by[L[i]]??=[]).push([L[i+1],L[i+2]]);return by}
const clockText=h=>{const c=h.got.clock||{};return '机房 '+(c.where||'未知')+'，秒表 '+(!c.watch?'没找到独立的':c.watch+(c.same?'（同机房、另一个进程）':'（不在同一机房）'))},gapsOf=a=>a.slice(1).map((x,i)=>x[1]-a[i][1]);
const keepAlive=list=>setInterval(()=>{const h=list[Math.floor(rnd(N))],a=rnd(6.28);say(h,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)]);say(h,['c',Math.floor(rnd(4)),1,Math.round(rnd(1200)-600),Math.round(rnd(1200)-600)])},250);

/* 计算量：服务器一帧接一帧全速算，每算完一帧给秒表一个记号，记号的间隔就是这一帧真正花掉的时间 */
async function burn(){const list=await open(true),p=list[0],from=now(),timer=keepAlive(list);say(p,{k:'burn',frames:S*30});await until(()=>p.got.burned||p.closed,60000+S*1500);clearInterval(timer);const real=(now()-from)/1000,m=p.closed?{}:await marks(p),base=gapsOf(m.c||[]),idle=gapsOf(m.i||[]),per=mean(base),cost=gapsOf(m.b||[]).map(x=>Math.max(0,x-per)),full=p.got.burned;
 const sec=[];for(let i=0;i+30<=cost.length;i+=30)sec.push(cost.slice(i,i+30).reduce((a,b)=>a+b,0));const out=['== 计算量 '+mode+' '+N+' 人满装团战，'+clockText(p)+'，全速算了 '+sec.length+' 秒对局，全程 '+real.toFixed(0)+' 秒'+(full?.ended?'（提前分出胜负）':'')+(p.closed?'，中途断线 '+p.closed:'')];let worst=0,peak=0;
 out.push('对照：发一个记号平均 '+per.toFixed(1)+' 毫秒（已扣除）；什么都不算、只按每秒 30 次醒来 30 秒，间隔'+stats(idle)+'；其中 '+tally(idle));
 for(let i=0;i<sec.length;i+=30){const c=sec.slice(i,i+30);if(c.length<10)continue;const v=mean(c);if(v>worst){worst=v;peak=q(c,.95)}out.push('第 '+(i+1)+'～'+(i+c.length)+' 秒：每秒对局平均要算 '+Math.round(v)+' 毫秒（95% '+q(c,.95)+'，最忙一秒 '+q(c,1)+'），最慢一帧 '+q(cost.slice(i*30,(i+30)*30),1)+' 毫秒，场上 '+p.burnt[Math.min(p.burnt.length-1,i+15)]+' 个单位')}
 out.push('每帧（毫秒）：'+stats(cost)+'；一帧就超过 0.1 秒的：'+tally(cost));const enough=sec.length>=S||full?.ended&&sec.length>=90,pass=!p.closed&&enough&&worst<=500&&peak<=800;
 out.push('结论：最重的 30 秒里，每秒对局平均要算 '+Math.round(worst)+' 毫秒，95% 不超过 '+peak+' 毫秒 → '+(pass?'合格':enough?'不合格':'没测够，重跑')+'（合格线：最重的 30 秒平均不超过 500，95% 不超过 800，不断线）');leave(list);return out.join('\n')}

/* 实时：玩家这边每停一次，就去看秒表上同一段对局有没有停。秒表也停是服务器，秒表没停是线路 */
async function live(n){const list=await open(false),host=list[0],from=now();
 const timers=list.map((p,i)=>{let a=0;return setInterval(()=>{if(Math.random()<.35){a=(i%2?Math.PI*.75:-Math.PI*.25)+rnd(2)-1;say(p,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)])}if(Math.random()<.25)say(p,['c',Math.floor(rnd(4)),1,Math.round(rnd(1200)-600),Math.round(rnd(1200)-600)]);if(Math.random()<.1)say(p,['a','hero']);if(Math.random()<.05)say(p,['l',Math.floor(rnd(4))]);if(Math.random()<.1)say(p,{k:'echo',t:now()})},100)});
 while(now()-from<S*1000&&!host.closed)await wait(200);timers.forEach(clearInterval);const real=(host.at.at(-1)-host.at[0])/1000,game=(host.T.at(-1)-host.T[0])/1000;say(host,{k:'report'});await until(()=>host.got.report,5000);const r=host.got.report||{},m=host.closed?{}:await marks(host),w=m.f||[],sure=host.got.clock?.same&&w.length>0;
 const at=new Map(w.map(([T],i)=>[T,i])),watchGap=(Ta,Tb)=>{const i=at.get(Ta),j=at.get(Tb);if(i===undefined||j===undefined)return null;let g=0;for(let k=Math.max(1,i);k<=Math.min(w.length-1,j+1);k++)g=Math.max(g,w[k][1]-w[k-1][1]);return g};
 const hit=(l,a,b)=>l.some(([x,y])=>Math.min(y,b)-Math.max(x,a)>(b-a)*.4),events=[];
 for(const [i,p]of list.entries())for(let k=1;k<p.at.length;k++){const a=p.at[k-1],b=p.at[k];if(b-a<=100||a-host.at[0]<5000)continue;const e=events.find(e=>Math.min(e.b,b)-Math.max(e.a,a)>0);const g=watchGap(p.T[k-1],p.T[k]);if(e){e.a=Math.min(e.a,a);e.b=Math.max(e.b,b);e.who.add(i);if(b-a>e.ms){e.ms=b-a;e.g=g}}else events.push({a,b,ms:b-a,g,who:new Set([i])})}
 const tag=e=>hit(lags,e.a,e.b)?'测速电脑':e.g===null?'分不清':e.g-33>=(e.ms-33)*.5?(sure?'服务器':'分不清'):e.who.size>1?'线路（几个人一起）':'线路（一个人）',by={};for(const e of events)(by[tag(e)]??=[]).push(e.ms);
 const T0=host.T[0]+5000,own=w.slice(1).map((x,i)=>x[0]>T0?x[1]-w[i][1]:0).filter(Boolean),srv=by['服务器']||[],vague=by['分不清']||[],gaps=list.flatMap(p=>p.at.slice(1).map((t,i)=>p.at[i]-host.at[0]>5000?t-p.at[i]:0).filter(Boolean)),steady=!host.closed&&Math.abs(real-game)<1,pass=steady&&!srv.some(x=>x>250)&&srv.length<=S/60;
 const out=['== 实时 第 '+n+' 局 '+mode+' '+N+' 人满装团战，'+clockText(host),(host.closed?'中途断线 '+host.closed+'，':'')+'现实 '+real.toFixed(1)+' 秒，对局 '+game.toFixed(1)+' 秒，比分 '+r.kills?.join(':')+'，场上 '+r.units+' 个单位，出错 '+(r.errors?.length||0),
  '服务器送出每一帧的间隔（秒表记的，毫秒）：'+stats(own)+'；其中 '+tally(own),'玩家收到每一帧的间隔（毫秒）：'+stats(gaps),'往返（毫秒）：'+stats(list.flatMap(p=>p.rtt)),'开局 5 秒后玩家感到的停顿，按来源：'+(Object.entries(by).map(([k,v])=>k+' '+v.length+' 次（'+tally(v)+'，最长 '+q(v,1)+'）').join('；')||'没有')];
 for(const e of events.sort((a,b)=>b.ms-a.ms).slice(0,12))out.push('  第 '+((e.a-host.at[0])/1000).toFixed(1)+' 秒，玩家停 '+Math.round(e.ms)+' 毫秒，同一段服务器停 '+(e.g===null?'?':Math.round(e.g))+' 毫秒，'+e.who.size+'/'+N+' 人，'+tag(e));
 out.push('每人 '+list.map(p=>(p.bytes/1024/S).toFixed(0)).join('/')+' KB/s','结论：'+(!pass?'不合格':vague.length>S/60||vague.some(x=>x>250)?'分不清来源，不能判定':'合格')+'（合格线：不断线；对局和现实相差不到 1 秒；来自服务器的停顿没有超过 0.25 秒的，超过 0.1 秒的平均每分钟不到 1 次）');leave(list);return out.join('\n')}

const out=await Promise.allSettled(what==='live'||what==='实时'?Array.from({length:+rooms},(_,i)=>wait(i*1500).then(()=>live(i+1))):[burn()]);for(const o of out)console.log(o.value||'失败：'+(o.reason?.stack||o.reason));const s=await fetch(BASE.replace(/^ws/,'http')+'/status?key='+key).then(r=>r.json()).catch(e=>String(e));console.log('用量',JSON.stringify(s));process.exit(0);
