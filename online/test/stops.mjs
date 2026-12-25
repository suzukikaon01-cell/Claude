// 续领额度时对局停不停：几名真人按正常频率操作，记下每人收到画面的间隔。
// 用法：先用 test-worker 起本机服务（wrangler dev --var METER_DELAY:200），再 node online/test/stops.mjs ws://localhost:8791 [秒] [人数]
const [url='ws://localhost:8791',secs='60',players='4']=process.argv.slice(2),N=+players,wait=ms=>new Promise(r=>setTimeout(r,ms)),say=(p,o)=>p.ws.readyState===1&&p.ws.send(JSON.stringify(o));
async function join(code){const ws=new WebSocket(url+'/play?'+new URLSearchParams({id:'stops'+Math.random().toString(16).slice(2)+Date.now(),name:'P',v:'',p:'1',...(code?{code}:{})}),{headers:{origin:'https://suzukikaon01-cell.github.io'}}),p={ws,at:[],rtt:[]};
 ws.onmessage=e=>{const d=e.data;if(d==='pong'){p.rtt.push(performance.now()-p.ping);return}if(d.startsWith('{"T"')){p.at.push(performance.now());return}const m=JSON.parse(d);p[m.k]=m;if(m.k==='stopped'||m.k==='error')console.log(m.text)};
 for(let i=0;i<200&&!p.room;i++)await wait(25);return p}
const list=[await join()];while(list.length<N)list.push(await join(list[0].room.code));say(list[0],{k:'start'});await wait(1500);
let sent=0;const timers=list.map(p=>setInterval(()=>{const a=Math.random()*6.28;sent++;say(p,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)])},125));timers.push(setInterval(()=>list.forEach(p=>{p.ping=performance.now();p.ws.send('ping')}),500));
await wait(+secs*1000);timers.forEach(clearInterval);
const gaps=list[0].at.slice(30).map((t,i)=>t-list[0].at[29+i]),stops=gaps.filter(x=>x>150),q=(a,k)=>Math.round([...a].sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*k))]);
console.log(N+' 人 '+secs+' 秒，操作 '+sent+' 条；画面间隔 中位 '+q(gaps,.5)+' 99% '+q(gaps,.99)+' 最长 '+q(gaps,1)+' 毫秒；超过 0.15 秒的停顿 '+stops.length+' 次：'+stops.map(Math.round).join(' '));
if(!(gaps.length>secs*20))process.exitCode=1;for(const p of list){say(p,{k:'leave'});p.ws.close()}setTimeout(()=>process.exit(),300);
