// 对比两份代码算出来的对局是否完全一样：同一个随机种子，每 10 秒输出一次全场状态的指纹。用法：node dist/hash.js SR 60 120 7
import {createHost} from '../server/host.mjs';import {makeLate} from './late.mjs';
const digest=()=>{let a=2166136261,b=5381;return{update(t){for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c}},digest:()=>(a>>>0).toString(16)+(b>>>0).toString(16)}};
let s0=12345;Math.random=()=>(s0=s0*48271%2147483647)/2147483647;
const [mode='SR',secs='60',hz='120',seed='7',late='0',human='0']=process.argv.slice(2),host=createHost({hz:+hz,seed:+seed,exact:true});
const roster=human==='1'?[{team:0,hero:'garen',role:'top',human:'a',name:'a'}]:[];host.start({mode,roster});if(late==='1')makeLate(host);
for(let s=0;s<+secs&&!host.ended;s++){for(let i=0;i<+hz;i++)host.step(1/hz);if((s+1)%10===0){const h=digest();for(const u of host.g.units)h.update([u.id,u.type,u.hero,u.x,u.y,u.hp,u.mp,u.gold,u.level,u.items?.join(),u.attackCd,u.cd?.join(),u.k,u.d].join('|')+'\n');console.log(s+1,host.g.units.length,h.digest())}}
