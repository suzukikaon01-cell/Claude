// 房间流程：不开浏览器，直接用 WebSocket 核对建房、加入、换位、开局、掉线接管、重连、离开、房主转移、满员、错误房间号。
// 用法：node online/test/rooms.mjs ws://localhost:8791 http://localhost:8092
const [url='ws://localhost:8791',origin='http://localhost:8092']=process.argv.slice(2),sleep=ms=>new Promise(r=>setTimeout(r,ms));let pass=0,fail=0;const ok=(v,t)=>{v?pass++:fail++;console.log((v?'✓ ':'✗ ')+t)};
const {WebSocket}=await import(process.env.WS||'undici');
class P{constructor(name,id){this.name=name;this.id=id||crypto.randomUUID().replace(/-/g,'');this.msgs=[];this.game=[];this.bytes=0}
 open(code){return new Promise((res,rej)=>{const q=new URLSearchParams({id:this.id,name:this.name,v:'test',p:1});if(code)q.set('code',code);const ws=this.ws=new WebSocket(url+'/play?'+q,{headers:{origin}});ws.onmessage=e=>{const m=JSON.parse(e.data==='pong'?'{"k":"pong"}':e.data);if('T'in m){this.game.push(m);this.bytes+=e.data.length;this.at=Date.now();return}this.msgs.push(m);if(m.k==='room'){this.room=m;res(this)}if(m.k==='error'){this.err=m.text;res(this)}if(m.k==='start')this.info=m.info};ws.onclose=()=>{this.closed=true};ws.onerror=e=>rej(e.error||e)})}
 say(o){this.ws.send(JSON.stringify(o))}me(){return this.room.players.find(p=>p.pid===this.room.you)}}
const a=await new P('小明').open();ok(/^\d{6}$/.test(a.room.code),'建房得到 6 位房间号');const code=a.room.code;const b=await new P('小红').open(code);await sleep(100);ok(a.room.players.length===2&&a.room.host&&!b.room.host,'第二人加入，房主是第一个人');ok(a.me().team!==b.me().team,'默认分到两边');
b.say({k:'set',team:0,role:'adc',hero:'ashe'});await sleep(150);ok(b.me().team===0&&b.me().role==='adc'&&b.me().hero==='ashe','换队、换位、选英雄');
a.say({k:'set',team:0,role:'adc'});await sleep(100);ok(a.me().role!=='adc'||a.me().team!==0,'不能坐到别人的位置');a.say({k:'set',hero:'ashe'});await sleep(100);ok(a.err==='队友已经选了这个英雄'||a.me().team!==0,'同队不能重复英雄');
b.say({k:'mode',mode:'ARAM'});await sleep(100);ok(a.room.mode==='SR','只有房主能改模式');a.say({k:'mode',mode:'ARAM'});await sleep(100);ok(b.room.mode==='ARAM','房主改模式');
a.say({k:'set',hero:'zarya',summoners:['flash','ignite']});const x=await new P('走错').open('999999');ok(/没有这个房间/.test(x.err||''),'错误房间号有提示');
b.say({k:'start'});await sleep(100);ok(!b.info,'只有房主能开局');a.say({k:'start'});await sleep(1500);ok(a.info&&b.info&&a.info.hero==='zarya'&&b.info.hero==='ashe','开局，两人都进入对局');
await sleep(2000);const rate=a.game.length/((a.game.at(-1).T-a.game[0].T)||1);ok(rate>26&&rate<34,'每秒约 30 条画面消息（'+rate.toFixed(0)+'）');
const late=await new P('迟到').open(code);ok(/已经开始/.test(late.err||''),'开局后不能加入');
const names=[];for(const m of b.game)if(m.n)names.push(...m.n);const track=p=>{const o={};let n=[];for(const m of p.game){if(m.n)n.push(...m.n);for(const r of m.m||[])if(r[0]===p.info.unitId)o.pos=[r[1],r[2]];for(const r of m.u||[])if(r[0]===p.info.unitId)for(let i=1;i<r.length;i+=2)o[n[r[i]]]=r[i+1]}return o};
const p0=track(b).pos;b.say(['j',.7,-.7]);await sleep(1500);b.say(['j',0,0]);await sleep(200);const p1=track(b).pos;ok(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])>150,'推摇杆能走（'+Math.hypot(p1[0]-p0[0],p1[1]-p0[1]).toFixed(0)+'）');
b.say(['l',0]);b.say(['B','boots']);b.say(['zzz']);b.say(['c',99]);b.say(['c','x',1,1e99,null]);b.say(['__proto__']);b.ws.send('{bad');await sleep(500);ok((track(b).skillRanks||[])[0]===1,'加点生效；乱发的消息不影响对局');
// 掉线：人机接管；重连：继续自己的英雄
b.ws.close();await sleep(1500);ok(a.room.players.find(p=>p.name==='小红').online===false,'掉线后别人能看到');await sleep(3000);const b2=await new P('小红',b.id).open(code);await sleep(800);ok(b2.info?.unitId===b.info.unitId,'重连后还是同一个英雄');const p2=track(b2).pos;ok(p2&&Math.hypot(p2[0]-p1[0],p2[1]-p1[1])>30,'掉线期间人机在替他打（移动了 '+Math.hypot(p2[0]-p1[0],p2[1]-p1[1]).toFixed(0)+'）');ok((track(b2).skillRanks||[]).length===4,'重连后收到完整状态');
// 同一身份在另一处打开：旧页面被顶掉
const b3=await new P('小红',b.id).open(code);await sleep(400);ok(/另一个页面/.test(b2.err||'')&&b3.info,'同一个人换设备，旧连接让位');
a.say({k:'leave'});await sleep(500);ok(b3.room.host===true,'房主离开，房主转给别人');
console.log('每人每秒',(b2.bytes/1024/((b2.game.at(-1).T-b2.game[0].T)||1)).toFixed(1)+'KB');
b3.say({k:'leave'});await sleep(300);
// 满员
const all=[await new P('p0').open()];for(let i=1;i<10;i++)all.push(await new P('p'+i).open(all[0].room.code));const eleven=await new P('p10').open(all[0].room.code);await sleep(100);ok(all[0].room.players.length===10&&new Set(all[0].room.players.map(p=>p.team+p.role)).size===10,'10 个人各有位置');ok(/满 10 人/.test(eleven.err||''),'第 11 个人进不来');
all[0].say({k:'start'});await sleep(3000);ok(all.every(p=>p.info&&p.game.length>30),'10 人同局开打，每人都收到画面');const span=p=>p.game.at(-1).T-p.game[0].T;console.log('10 人局每人每秒',(all.reduce((s,p)=>s+p.bytes/1024/span(p),0)/10).toFixed(1)+'KB，间隔最大',Math.max(...all[0].game.slice(1).map((m,i)=>m.T-all[0].game[i].T)).toFixed(3)+'s');
for(const p of all)p.say({k:'leave'});await sleep(500);console.log(pass+' 项通过，'+fail+' 项失败');process.exit(fail?1:0);
