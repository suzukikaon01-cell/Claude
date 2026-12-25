// 红方视角：两边做同样的操作，屏幕上看到的应该一样。
// 做法：同一名英雄、同样的站位各打一遍，一遍在蓝方，一遍在红方（位置绕地图中心转 180 度），
// 按「屏幕上的方向」给同样的操作，然后逐帧比较两边的画图指令和小地图。
// 新英雄如果用了新的坐标、角度字段名而 net-client.js 没有转，会在这里报出来。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/red-view.mjs，再 node online/server/dist/…/red-view.js [模式] [秒数] [英雄…]
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
const [mode='SR',secs='24',...only]=process.argv.slice(2),ROLES=['top','jungle','mid','adc','support'],DUMMY=['garen','lux','ashe','ana','darius'],HZ=60;
const ACTIVE=['HEXTECH_ROCKETBELT','STRIDEBREAKER','REDEMPTION','RAVENOUS_HYDRA','ZHONYAS_HOURGLASS','youmuu'];
function recorder(){const log=[];let on=false;const val=v=>typeof v==='number'||typeof v==='string'?v:typeof v;
 const ctx=new Proxy({},{get:(o,k)=>{if(k in o)return o[k];if(typeof k!=='string')return undefined;if(k==='createImageData'||k==='getImageData')return(w,h)=>({data:new Uint8ClampedArray(4*Math.max(1,(w|0)*(h|0))),width:w,height:h});if(k.startsWith('create'))return(...a)=>{if(on)log.push([k,...a.map(val)]);return{addColorStop(p,c){if(on)log.push(['stop',p,c])}}};if(k==='measureText')return t=>({width:String(t).length*8});return(...a)=>{if(on)log.push([k,...a.map(val)])}},set:(o,k,v)=>{o[k]=v;if(on)log.push(['='+String(k),val(v)]);return true}});
 return{ctx,take(fn){log.length=0;on=true;try{fn()}finally{on=false}return log.splice(0)}}}
/** 这一帧玩家端手里所有带小数或坐标的状态：按「单位的位置角色 + 字段路径」记下数字 */
function numbers(S,cg){const out=new Map,walk=(path,v,d)=>{if(typeof v==='number'){if(Number.isFinite(v)&&Math.abs(v)>.05)out.set(path,v);return}if(!v||typeof v!=='object'||d>6||d&&(v._net||v.type&&v.hp!==undefined))return;if(v instanceof Map||v instanceof Set)return;for(const k in v)if(!['_raw','_seg','_until','params','stats','growth','skills'].includes(k))walk(path+'/'+k,v[k],d+1)};
 for(const u of S.units.values())if(u.type==='hero')walk((u.team?'敌':'我')+u.role,u,0);cg.fx.forEach((f,i)=>walk('特效'+i+f.type,f,0));cg.shots.forEach((p,i)=>{const {_seg,...o}=p;walk('飞行物'+i,o,1)});return out}
/** 两边的数字正好差一个 180 度（坐标对称、方向相反、角度差半圈），说明这个字段漏转了 */
function missed(a,b,world,tally){for(const [path,x]of a){const y=b.get(path);if(y===undefined||path.includes('/assault/held/'))continue;/* 泰隆大招的刀绕身一圈，第几把朝哪边不影响画面 */const key=path.split('/').pop(),same=Math.abs(x-y)<=Math.max(.02,Math.abs(x)*.002),W=Math.abs(x-world/2)>40&&Math.abs(x-world/2)<3000&&Math.abs(x+y-world)<4,neg=!same&&Math.abs(x+y)<Math.max(.01,Math.abs(x)*.01),pi=!same&&Math.abs(x)<7&&Math.abs(y)<7&&Math.abs(Math.abs(x-y)-Math.PI)<.02;const t=tally.get(key)||{same:0,off:0,path};if(W||neg||pi){t.off++;t.path=path}else if(same)t.same++;tally.set(key,t)}}
function side(team,hero){let clock=0,seed=20261225;Math.random=()=>(seed=seed*48271%2147483647)/2147483647;const s=team?-1:1;
 const roster=[];for(const t of [0,1]){const pool=DUMMY.filter(h=>t!==team||h!==hero);roster.push(...ROLES.map((role,i)=>t===team&&!i?{team:t,role,hero,human:'me',name:'我',summoners:['flash','ghost']}:{team:t,role,hero:pool[t===team?i-1:i]}))}
 const match=createMatch({mode,roster,seed:5,now:()=>clock*1000}),info=match.connect('me'),g=match.host.g,mid=g.C.world/2,me=g.units.find(u=>u.id===info.unitId),sent=[];
 // 其他英雄当木桩：站在固定位置，不出手
 g.units=g.units.filter(u=>['hero','tower','nexus','inhibitor'].includes(u.type));const step=g.updateHero;g.updateHero=(u,dt)=>{if(u===me)step(u,dt)};
 // 水雷法的水面效果只在河里有，中路是干地：这名英雄整组人搬到河里打
 const [ox,oy]={hydroaero:[-2337,-1705]}[hero]||[0,0];
 const mine=[[0,0],[-250,150],[-300,-100],[-900,300],[-1200,900]],theirs=[[250,-150],[420,-300],[300,60],[-60,-380],[600,-500]];
 for(const u of g.units)if(u.type==='hero'){for(let i=0;i<17;i++)g.gainXp(u,u.level*120+5000);const [x,y]=(u.team===team?mine:theirs)[ROLES.indexOf(u.role)];Object.assign(u,{x:mid+s*(x+ox),y:mid+s*(y+oy),angle:team?Math.PI:0})}
 me.items=ACTIVE.slice();g.recalc(me);for(let i=0;i<4;i++)while(g.canLearn(me,i))g.learn(me,i);for(const u of g.units)if(u.type==='hero')u.hp=u.maxHp;
 // 雪峰的弱点朝哪边是按地图方向随机的：这里固定下来，两遍才可比
 if(hero==='xuefeng'){const vitals=g.mechanics.xuefeng.state(me).vitals,set=vitals.set;vitals.clear();vitals.set=(id,v)=>{v.direction=(ROLES.indexOf(g.units.find(u=>u.id===id).role)+(team?2:0))%4;return set.call(vitals,id,v)}}
 const win=createWindow({now:()=>clock*1000});win.NET_CLIENT=true;win.installV8UI=()=>{};win.localStorage.getItem=k=>k==='riftSound'?'0':null;win.Math=Math;
 const make=win.document.createElement,get=win.document.getElementById,main=recorder(),mini=recorder();win.document.createElement=t=>{const e=make(t);if(t==='canvas'){const r=recorder();e.getContext=()=>r.ctx}return e};win.document.getElementById=id=>{const e=get(id);if(id==='game')e.getContext=()=>main.ctx;if(id==='minimap')e.getContext=()=>mini.ctx;return e};
 let models=[];win.Rift3D={create:()=>({render(o){models=o.units.filter(u=>u.type==='hero'&&u.hp>0&&o.isVisible(u)).map(u=>['模型',u.hero+(u.team?'红':'蓝'),Math.round(u.x),Math.round(u.y),Math.cos(u.angle),Math.sin(u.angle)])},dispose(){},stats:()=>({}),groundYScale:.8})};
 createSim(win);const Net=win.RiftNet;Net.enter(info,{send:a=>{sent.push(a);match.input('me',JSON.parse(JSON.stringify(a)))}});const frames=[];let cg=Net.game();
 for(let n=0;n<secs*HZ;n++){clock+=1/HZ;const cycle=Math.floor(n/90),k=n%90,i=cycle%4,u=cg.player;
  for(const v of g.units)if(v.type==='hero'){v.hp=Math.max(v.hp,v.maxHp*.9);if(v===me){v.mp=v.maxMana;if(k===0)v.cd=v.cd.map(()=>0)}}
  if(cg.state==='playing'&&u){const at=(x,y)=>({x:u.x+x,y:u.y+y,dragged:true});// 全部是屏幕方向：x 向右，y 向下
   if(k===2)cg.cast(u,i,at([260,-120,300,60][i],[-160,-300,40,-260][i]));if(k===32)cg.cast(u,i,at(200,-200));if(k===56)cg.cast(u,i,null);
   if(k===76)cg.startAttack('attack');if(k===88)cg.stopAttack();if(k===16)cg.joystick={x:-.7,y:-.7};if(k===28)cg.joystick={x:0,y:0};if(k===60)cg.keys={ArrowRight:true};if(k===70)cg.keys={};
   if(n===400)cg.useSummoner(0,at(200,-200));if(n%300===140)cg.useEquipment(ACTIVE[Math.floor(n/300)%ACTIVE.length],at(250,-150))}
  if(n%2===0)for(const [,text]of match.advance(2/HZ))Net.receive(text);
  cg.update(1/HZ);if(n%6===5&&cg.state==='playing'){models=[];const a=main.take(()=>cg.draw());cg.time+=1;const b=mini.take(()=>cg.draw());cg.time-=1;frames.push({data:numbers(Net.session(),cg),t:clock,main:[...models,...a],mini:b,me:[u.x,u.y],cam:[cg.camera.x,cg.camera.y]})}}
 const S=Net.session(),C=cg.C,near=C.map.bases[0];const out={frames,sent,errors:[...match.errors.keys()],home:near.x<mid&&near.y>mid,map:{walls:C.map.walls.length,bases:C.map.bases.map(p=>[p.x,p.y])}};
 const before=JSON.stringify([out.map.bases]);Net.leave(true);out.after=C.map.bases.map(p=>[p.x,p.y]);out.before=before;void S;return out}
// 小地图：英雄头像和镜头框要完全对上；塔和水晶两队本来就差几十码（地图自带的），小兵出生点也不同，不比
const icon=x=>x[0]==='strokeRect'||x[0]==='arc'&&x[4]!==0,solid=x=>x[0]==='arc'&&x[4]===0&&[195,270,340].includes(x[3]);
/** 两份指令按内容配对，不管先后（两队单位的先后次序本来就不同） */
function differ(a,b,slack=3){const key=x=>x.map(v=>typeof v==='number'?'#':v).join('|'),group=l=>{const m=new Map;for(const x of l){const k=key(x);(m.get(k)||m.set(k,[]).get(k)).push(x)}return m},A=group(a),B=group(b),out=[];
 const close=(p,q)=>p.every((v,i)=>typeof v!=='number'||Math.abs(v-q[i])<=Math.max(slack,Math.abs(v)*.002)||Math.abs(Math.abs(v-q[i])-2*Math.PI)<.05);
 for(const k of new Set([...A.keys(),...B.keys()])){const x=A.get(k)||[],y=(B.get(k)||[]).slice();for(const p of x){const i=y.findIndex(q=>close(p,q));if(i<0)out.push([k,'蓝',p]);else y.splice(i,1)}for(const q of y)out.push([k,'红',q])}return out}
// 俄洛伊的触手、雪峰大招的走位按地图上固定的先后找落点，两队本来就不对称，只查有没有漏转的字段
const LOOSE=new Set(['illaoi','xuefeng']);
const all=createMatch({mode,roster:[],seed:1}).host.g.C.heroes;let failed=0;
for(const hero of only.length?only:Object.keys(all)){const A=side(0,hero),B=side(1,hero),notes=new Map,tally=new Map;let bad=0,total=0,shown=0,miniBad=0,move=0;
 for(let i=0;i<Math.min(A.frames.length,B.frames.length);i++){const p=A.frames[i],q=B.frames[i];move=Math.max(move,Math.hypot(p.me[0]-q.me[0],p.me[1]-q.me[1]));missed(p.data,q.data,15000,tally);const d=differ(p.main,q.main),e=[...differ(...[p,q].map(f=>f.mini.filter(icon))),...differ(...[p,q].map(f=>f.mini.filter(solid)),100)];total+=p.main.length;bad+=d.length;if(process.env.FIRST&&d.length&&shown++<+process.env.FIRST){console.log('— t='+p.t.toFixed(2));for(const [k,who,x]of d.filter(v=>!/^(=|save|restore|beginPath|stroke$|fill$|closePath)/.test(v[0])).slice(0,16))console.log('   ',who,JSON.stringify(x).slice(0,170))}miniBad+=e.length;for(const [k,who,x]of e){const n=notes.get('小地图 '+k)||{n:0,x:who+JSON.stringify(x)+' t='+p.t.toFixed(1)};n.n++;notes.set('小地图 '+k,n)}for(const [k,who,x]of d)if(!k.startsWith('=')){const n=notes.get(k)||{n:0,x:who+JSON.stringify(x).slice(0,140)+' t='+p.t.toFixed(1)};n.n++;notes.set(k,n)}}
 const lost=[...tally].filter(([,t])=>t.off>2&&t.off>t.same).map(([k,t])=>k+'（'+t.path+' ×'+t.off+'）');
 const free=LOOSE.has(hero),rate=bad/2/total,ok=!lost.length&&rate<(free?.4:.02)&&(free||miniBad<=A.frames.length*.03&&move<30)&&A.home&&B.home&&!A.errors.length&&!B.errors.length&&JSON.stringify(A.sent).length>200;if(!ok)failed++;
 console.log((ok?'通过':'不同')+' '+hero+' 帧',A.frames.length,'画图指令不同',(rate*100).toFixed(2)+'%','小地图',miniBad,'自己位置最多差',move.toFixed(1),lost.length?'漏转的字段 '+lost.join(' '):'',B.errors.join(' '));
 if(!ok||process.env.DBG)for(const [k,v]of [...notes].sort((x,y)=>y[1].n-x[1].n).slice(0,+process.env.TOP||6))console.log('   ',v.n,k,v.x)}
console.log(failed?failed+' 名英雄两边不一样':'全部一致');process.exitCode=failed?1:0;
