import {createHost} from './host.mjs';
const mode=process.argv[2]||'SR',secs=+process.argv[3]||180,hz=+process.argv[4]||60;
let t0=performance.now();const host=createHost({hz,seed:7});console.log('init ms',(performance.now()-t0).toFixed(0),'heap',process.memoryUsage().heapUsed/1e6|0);
t0=performance.now();host.start({mode});console.log('start ms',(performance.now()-t0).toFixed(0));
const all=[];let row=[];
for(let s=0;s<secs&&!host.ended;s++){for(let i=0;i<hz;i++){const a=performance.now();host.step(1/hz);const d=performance.now()-a;all.push(d);row.push(d)}if((s+1)%60===0){console.log((s+1)/60+'min cpu ms/s',(row.reduce((x,y)=>x+y,0)/60).toFixed(0),'max',Math.max(...row).toFixed(1),'units',host.g.units.length,'shots',host.g.shots.length);row=[]}}
all.sort((a,b)=>a-b);console.log(mode,hz+'Hz','mean',(all.reduce((a,b)=>a+b,0)/all.length).toFixed(2),'p95',all[all.length*.95|0].toFixed(2),'p99',all[all.length*.99|0].toFixed(2),'max',all.at(-1).toFixed(1),'heap',process.memoryUsage().heapUsed/1e6|0,'MB','t',host.time.toFixed(2));
console.log(host.g.units.filter(u=>u.type==='hero').map(u=>[u.team,u.hero,u.level,u.k,u.d,u.a].join('/')).join('  '));
