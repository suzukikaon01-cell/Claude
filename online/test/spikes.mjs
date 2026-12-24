// 本机找尖峰：满装团战里每一帧（1/30 秒对局，含给每位玩家打包）各花多久，最慢的那些帧慢在哪。
// 用法：node [--max-old-space-size=100] online/server/dist/spikes.js SR 180 4 [种子]
import {createMatch} from '../server/match.mjs';import {makeLate} from './late.mjs';
const [mode='SR',secs='180',players='4',seed='7']=process.argv.slice(2),N=+players,H=process.getBuiltinModule('node:perf_hooks'),v8=process.getBuiltinModule('node:v8');
const gcs=[];new H.PerformanceObserver(l=>{for(const e of l.getEntries())gcs.push([e.startTime,e.duration,e.detail?.kind])}).observe({entryTypes:['gc']});
const match=createMatch({mode,seed:+seed,roster:Array.from({length:N},(_,i)=>({human:'p'+i,team:i%2,role:['mid','top','adc','support','jungle'][i>>1],name:'p'+i}))});
for(let i=0;i<N;i++)match.connect('p'+i);makeLate(match.host);
const I=process.getBuiltinModule('node:inspector'),ses=process.env.PROF?new I.Session:null;if(ses){ses.connect();ses.post('Profiler.enable');ses.post('Profiler.setSamplingInterval',{interval:250});ses.post('Profiler.start')}const mono=()=>Number(process.hrtime.bigint()/1000n);
let r=+seed;const rnd=()=>(r=r*16807%2147483647)/2147483647,rows=[];let alloc=0;const g=match.host.g;
const step0=match.host.step;let sim=0;match.host.step=dt=>{const a=performance.now();try{step0(dt)}finally{sim=performance.now()-a}};
for(let f=0;f<+secs*30&&!match.ended;f++){
 for(let i=0;i<N;i++){if(f%3)continue;const id='p'+i;if(rnd()<.35){const a=(i%2?Math.PI*.75:-Math.PI*.25)+rnd()*2-1;match.input(id,['j',+Math.cos(a).toFixed(2),+Math.sin(a).toFixed(2)])}if(rnd()<.25)match.input(id,['c',Math.floor(rnd()*4),1,Math.round(rnd()*1200-600),Math.round(rnd()*1200-600)]);if(rnd()<.1)match.input(id,['a','hero'])}
 const used0=process.memoryUsage().heapUsed;const a=performance.now(),m0=ses?mono():0;let bytes=0;for(const [,t]of match.advance(1/30))bytes+=t.length;const b=performance.now(),used1=process.memoryUsage().heapUsed;if(used1>used0)alloc+=used1-used0;rows.push({f,m0,m1:ses?mono():0,at:a,ms:b-a,sim,enc:b-a-sim,bytes,units:g.units.length,shots:g.shots.length});if(f%30===0)await new Promise(r=>setImmediate(r))}
await new Promise(r=>setTimeout(r,50));for(const x of rows)x.gc=gcs.filter(([s,d])=>s<x.at+x.ms&&s+d>x.at).reduce((n,[,d])=>n+d,0);
const q=(k,p)=>{const a=rows.map(x=>x[k]).sort((x,y)=>x-y);return a[Math.min(a.length-1,Math.floor(a.length*p))].toFixed(1)},hot=rows.slice(300);
console.log(mode,N+'人',rows.length+'帧','每帧毫秒：中位',q('ms',.5),'95%',q('ms',.95),'99%',q('ms',.99),'99.9%',q('ms',.999),'最长',q('ms',1),'｜逻辑 99.9%',q('sim',.999),'编码 99.9%',q('enc',.999),'｜内存回收：次数',gcs.length,'合计',gcs.reduce((n,x)=>n+x[1],0).toFixed(0),'最长',Math.max(0,...gcs.map(x=>x[1])).toFixed(1),'堆上限',Math.round(v8.getHeapStatistics().heap_size_limit/1e6)+'MB');
const major=gcs.filter(x=>x[2]===4||x[2]===8);console.log('  整堆回收',major.length,'次，每次毫秒：',major.map(x=>x[1].toFixed(0)).join(' ')||'无','｜小回收最长',Math.max(0,...gcs.filter(x=>x[2]===1).map(x=>x[1])).toFixed(1),'次数',gcs.filter(x=>x[2]===1).length,'｜分配',(alloc/1e6/(rows.length/30)).toFixed(1)+'MB/秒对局');if(globalThis.gc){gc();gc();console.log('  回收后常驻',Math.round(process.memoryUsage().heapUsed/1e6)+'MB')}
for(const x of [...rows].sort((a,b)=>b.ms-a.ms).slice(0,+process.env.TOP||12))console.log('  第',(x.f/30).toFixed(1),'秒',x.ms.toFixed(1),'逻辑',x.sim.toFixed(1),'编码',x.enc.toFixed(1),'回收',x.gc.toFixed(1),'字节',x.bytes,'单位',x.units,'飞行物',x.shots);
if(ses)ses.post('Profiler.stop',(e,{profile:p})=>{// PROF=20：只看超过 20 毫秒的帧里，时间花在哪些函数上（含它们调用的）
 const by=new Map(p.nodes.map(n=>[n.id,n])),up=new Map;for(const n of p.nodes)for(const c of n.children||[])up.set(c,n.id);const hotRows=rows.filter(x=>x.ms>+process.env.PROF&&x.f>30),tot=new Map,self=new Map;let t=p.startTime,sum=0;
 for(let i=0;i<p.samples.length;i++){t+=p.timeDeltas[i];const h=hotRows.find(x=>t>=x.m0&&t<=x.m1);if(!h)continue;const d=p.timeDeltas[i]/1000;sum+=d;let id=p.samples[i],first=true,seen=new Set;while(id){const n=by.get(id),k=n.callFrame.functionName+':'+n.callFrame.lineNumber;if(first){self.set(k,(self.get(k)||0)+d);first=false}if(!seen.has(k)){seen.add(k);tot.set(k,(tot.get(k)||0)+d)}id=up.get(id)}}
 const top=m=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,28).map(([k,v])=>k+' '+(v/sum*100).toFixed(0)+'%').join('  ');console.log('慢帧',hotRows.length,'个，合计',sum.toFixed(0),'毫秒\n含下级：',top(tot),'\n自身：',top(self))});
