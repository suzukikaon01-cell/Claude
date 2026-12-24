// 找出谁在制造临时数据：每秒对局分配多少、分别来自哪个函数。临时数据越多，服务器停下来整理内存就越频繁。
// KEPT=1：只看活过小回收的那部分，真正让整堆回收变多的是它们。
// 用法：RIFT_MIN=0 node online/server/build.mjs ../test/alloc.mjs，然后 node online/server/dist/alloc.js SR 40 4
import {createMatch} from '../server/match.mjs';import {makeLate} from './late.mjs';
const [mode='SR',secs='40',players='4',seed='7',warm='60']=process.argv.slice(2),N=+players,I=process.getBuiltinModule('node:inspector'),ses=new I.Session;ses.connect();
const match=createMatch({mode,seed:+seed,roster:Array.from({length:N},(_,i)=>({human:'p'+i,team:i%2,role:['mid','top','adc','support','jungle'][i>>1],name:'p'+i}))});for(let i=0;i<N;i++)match.connect('p'+i);makeLate(match.host);
for(let f=0;f<+warm*30;f++)match.advance(1/30);const post=(m,p)=>new Promise((ok,no)=>ses.post(m,p,(e,r)=>e?no(e):ok(r)));
await post('HeapProfiler.enable');await post('HeapProfiler.startSampling',{samplingInterval:8192,includeObjectsCollectedByMajorGC:true,includeObjectsCollectedByMinorGC:!process.env.KEPT});for(let f=0;f<+secs*30&&!match.ended;f++)match.advance(1/30);const {profile}=await post('HeapProfiler.stopSampling');
const self=new Map,tot=new Map;let sum=0;(function walk(n,path){const k=(n.callFrame.functionName||'（匿名）')+':'+n.callFrame.lineNumber,s=n.selfSize;sum+=s;self.set(k,(self.get(k)||0)+s);const p=path.includes(k)?path:[...path,k];if(s)for(const x of p)tot.set(x,(tot.get(x)||0)+s);for(const c of n.children)walk(c,p)})(profile.head,[]);
const top=(m,n)=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>(v/1e6/+secs).toFixed(2)+' '+k).join('\n  ');const callers=new Map;(function walk(n,p,q){const f=n.callFrame.functionName||'（匿名）',k=f+':'+n.callFrame.lineNumber;if(n.callFrame.lineNumber<0&&n.selfSize){const c=f+' ← '+p+' ← '+q;callers.set(c,(callers.get(c)||0)+n.selfSize)}for(const c of n.children)walk(c,k,p)})(profile.head,'','');
console.log(mode,'每秒对局分配',(sum/1e6/+secs).toFixed(1),'MB\n自身（MB/秒）：\n  '+top(self,+process.env.TOP||45)+'\n含下级：\n  '+top(tot,30)+'\n内建函数是谁调用的：\n  '+top(callers,25));
