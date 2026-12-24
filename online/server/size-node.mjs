// 量消息大小：node size-node.js SR 180
import {createHost} from './host.mjs';import {createEncoder} from './snapshot.mjs';
const mode=process.argv[2]||'SR',secs=+process.argv[3]||180,hz=60,every=3,people=+process.argv[4]||4;
const host=createHost({hz,seed:7}),names=['garen','genji','ashe','zarya','lux','dio','darius','yasuo'];
host.start({mode,roster:Array.from({length:people},(_,i)=>({team:i%2,hero:names[i],human:'p'+i,name:'P'+i}))});
const humans=[...host.humans.values()];for(const h of humans)host.toBot(h);// 由人机操作，消息仍按真人视角发
const enc=createEncoder(host),cs=humans.map(h=>({c:enc.client(),h}));let bytes=0,count=0,first=0,capMs=0,msgMs=0,simMs=0;const byKey={},max=[];
const perField=process.argv[5]?new Map:null;
for(let i=0;i<secs*hz&&!host.ended;i++){let t=performance.now();host.step(1/hz);simMs+=performance.now()-t;if(i%every===every-1){t=performance.now();const f=enc.capture(hz);capMs+=performance.now()-t;
 if(perField)for(const [id,tb]of enc.table){const u=host.g.units.find(u=>u.id===id);for(const [k,x]of tb.fields)if(x.n===f.seq){const kk=u.type+'.'+k;perField.set(kk,(perField.get(kk)||0)+x.v.length+3)}}
 for(const p of cs){t=performance.now();const m=enc.message(p.c,f,{team:p.h.seat.team,unitId:p.h.unitId});msgMs+=performance.now()-t;if(!p.first){p.first=m.length;first+=m.length}else{bytes+=Buffer.byteLength(m);count++;max.push(m.length);if(p===cs[0]){const o=JSON.parse(m);for(const k in o)byKey[k]=(byKey[k]||0)+JSON.stringify(o[k]).length}}}}}
max.sort((a,b)=>a-b);const T=host.time;
console.log(mode,'t',T.toFixed(0),'first',Math.round(first/people),'per player KB/s',(bytes/people/T/1024).toFixed(1),'avg msg',Math.round(bytes/count),'p95',max[max.length*.95|0],'max',max.at(-1),'| cpu ms/s sim',(simMs/T).toFixed(0),'capture',(capMs/T).toFixed(0),'encode x'+people,(msgMs/T).toFixed(0));
console.log('player0 KB/s by part',Object.fromEntries(Object.entries(byKey).map(([k,v])=>[k,+(v/T/1024).toFixed(2)])));
if(perField)console.log([...perField].sort((a,b)=>b[1]-a[1]).slice(0,40).map(([k,v])=>k+' '+(v/T/1024).toFixed(2)).join('\n'));
