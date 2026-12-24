// 多名真人同局：每个玩家端带着网络延迟，随机移动、放技能、加点、买装备、回城，检查操作有没有生效、有没有报错。
// 用法：play.js 模式 秒数 单程延迟毫秒 抖动毫秒 英雄…（前一半在 0 队，后一半在 1 队）
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
const [mode='SR',secs='60',lag='40',jit='10',...heroes]=process.argv.slice(2);let clock=0;let seed=5;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const half=Math.ceil(heroes.length/2),ids=heroes.map((_,i)=>'p'+i);
const match=createMatch({mode,seed:3,now:()=>clock*1000,roster:heroes.map((hero,i)=>({team:i<half?0:1,hero,role:['mid','top','adc','support','jungle'][i%half],human:ids[i],name:ids[i]}))});
const wire=[],delay=()=>(+lag+rnd()*+jit)/1000,last=new Map;const post=(key,fn)=>{const at=Math.max(clock+delay(),last.get(key)||0);last.set(key,at);wire.push([at,fn])};
const errors=new Map,oops=(who,e)=>{const k=who+' '+e.message+' '+(e.stack.split('\n')[1]||'').trim().slice(0,90);errors.set(k,(errors.get(k)||0)+1)};
const players=ids.map((id,i)=>{const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet,info=match.connect(id);let up=0;Net.enter(info,{send(a){up++;post('u'+id,()=>{try{match.input(id,JSON.parse(JSON.stringify(a)))}catch(e){oops('服务器 '+a[0],e)}})}});Net.rtt=(2*+lag+ +jit)/1000;return{id,w,Net,g:Net.game(),info,get up(){return up},want:null,lagT:[],next:0,goal:null}});
{const c=match.host.g.C.world/2;for(const [i,p]of players.entries()){const u=match.host.g.units.find(u=>u.id===p.info.unitId),d=u.team?1:-1;u.x=c+d*250+i*30;u.y=c-d*250+i*30;for(let k=0;k<7;k++)match.host.g.gainXp(u,u.level*120);u.gold+=4000}}
const steps=[],react=[];let jumps=0,backs=0,maxErr=0;const errs=[],count={};
for(let n=0;clock<+secs;n++){clock+=1/60;
 while(true){const i=wire.findIndex(x=>x[0]<=clock);if(i<0)break;const [[,fn]]=wire.splice(i,1);fn()}
 if(n%2===0)for(const [id,text]of match.advance(1/30)){const p=players[+id.slice(1)];post('d'+id,()=>{try{p.Net.receive(text)}catch(e){oops('收消息',e)}})}
 for(const p of players){const g=p.g;try{if(p.Net.session().started&&g.state==='playing')g.update(1/60);if(n%20===0)g.draw()}catch(e){oops(p.id+' 每帧',e)}
  const S=p.Net.session();if(!S.started)continue;const me=g.player,sv=match.host.g.units.find(u=>u.id===p.info.unitId);
  if(n%6===0&&g.alive(me)&&sv.hp>0){const e=Math.hypot(me.x-sv.x,me.y-sv.y);if(p.px!==undefined){const d=Math.hypot(sv.x-p.px,sv.y-p.py);if(d<200){p.walk=(p.walk||0)+d;if(d>5)errs.push(e)}}p.px=sv.x;p.py=sv.y}
  // 走路时每帧位移是否均匀（抖动会表现为突然的大步或倒退）
  if(p.lx!==undefined&&(g.joystick.x||g.joystick.y)&&g.alive(me)){const d=Math.hypot(me.x-p.lx,me.y-p.ly),back=(me.x-p.lx)*g.joystick.x+(me.y-p.ly)*g.joystick.y;steps.push(d);if(d>12&&d<240)jumps++;if(back<-1.5)backs++}p.lx=me.x;p.ly=me.y;
  // 推摇杆到看见英雄动，隔了多久
  const on=!!(g.joystick.x||g.joystick.y);if(on&&!p.was){p.t0=clock;p.sx=me.x;p.sy=me.y}if(on&&p.t0&&Math.hypot(me.x-p.sx,me.y-p.sy)>3){react.push(clock-p.t0);p.t0=0}if(!on)p.t0=0;p.was=on;
  if(clock<p.next)continue;p.next=clock+.15+rnd()*.3;const act=rnd(),A=(k,v)=>{count[k]=count[k]||[0,0];count[k][0]++;if(v)count[k][1]++;return v};
  try{for(let i=3;i>=0;i--)if(g.canLearn(me,i)){A('加点',g.learn(me,i));break}
   if(g.canShop()&&me.gold>300){const plan=p.w.ItemSystem.recommended(me.hero),opts={canShop:true,time:g.time};const flat=id=>[id,...(p.w.ItemSystem.get(id)?.components||[]).flatMap(flat)];for(const id of plan.flatMap(flat))if(p.w.ItemSystem.validatePurchase(me,id,opts).ok&&!me.items.includes(id)){A('购买',g.buy(id));break}}
   if(!p.goal||Math.hypot(p.goal.x-me.x,p.goal.y-me.y)<200||rnd()<.02){const lane=g.C.map.paths[mode==='ARAM'?0:[1,0,2,2,1][+p.id.slice(1)%half]],k=.42+rnd()*.16;p.goal=lane[Math.min(lane.length-1,Math.floor(lane.length*k))]}
   const foe=g.units.filter(u=>u.team!==me.team&&u.type!=='ward'&&u.hp>0&&g.visibleTo(me,u)&&g.dist(u,me)<700).sort((a,b)=>g.dist(a,me)-g.dist(b,me))[0];
   if(foe&&rnd()<.7){g.joystick={x:0,y:0};if(act<.45){g.attackHeld=true;g.startAttack('attack')}else if(act<.9){const i=Math.floor(rnd()*4);if(me.skillRanks[i]&&me.cd[i]<=0)A('技能',g.cast(me,i,rnd()<.5?g.autoAim(i):{x:foe.x,y:foe.y,dragged:true}))}else A('召唤师技能',g.useSummoner(rnd()<.5?0:1))}
   else{g.stopAttack();const a=Math.atan2(p.goal.y-me.y,p.goal.x-me.x)+(rnd()-.5)*.6;g.joystick={x:Math.cos(a),y:Math.sin(a)};if(act<.01)A('回城',g.recall()||1);if(act>.97&&me.items.length)A('装备',g.useEquipment(me.items[0],{x:me.x+50,y:me.y}))}
  }catch(e){oops(p.id+' 操作',e)}}}
errs.sort((a,b)=>a-b);console.log(mode,'人数',players.length,'单程延迟',lag+'±'+jit+'ms','比分',match.host.g.kills.join(':'),'服务器出错',[...match.errors].map(x=>x.join(' ×')).join(' | ')||'无');
console.log('本机看到的自己与服务器此刻的差距：中位',errs[errs.length>>1]?.toFixed(0),'95%',errs[errs.length*.95|0]?.toFixed(0),'；客户端发起的动作',JSON.stringify(count));
steps.sort((a,b)=>a-b);react.sort((a,b)=>a-b);console.log('走路',steps.length,'帧：每帧中位',steps[steps.length>>1]?.toFixed(1),'99%',steps[steps.length*.99|0]?.toFixed(1),'大跳',jumps,'倒退',backs,'；推摇杆到看见动：中位',(react[react.length>>1]*1000)?.toFixed(0)+'ms 90%',(react[react.length*.9|0]*1000)?.toFixed(0)+'ms',react.length+'次');
for(const p of players){const S=p.Net.session(),me=p.g.player,sv=match.host.g.units.find(u=>u.id===p.info.unitId);console.log(p.id,me.hero,'队',p.info.team,'等级',me.level+'/'+sv.level,'金',Math.floor(me.gold)+'/'+Math.floor(sv.gold),'装备',me.items.join()===sv.items.join()?me.items.length:me.items+' ≠ '+sv.items,'技能',me.skillRanks.join('')+'/'+sv.skillRanks.join(''),'KDA',[sv.k,sv.d,sv.a].join('/'),'收',(S.stats.bytes/1024/clock).toFixed(1)+'KB/s 发',(p.up/clock).toFixed(1)+'条/s 缓冲',(S.delay*1000).toFixed(0)+'ms','走了',Math.round(p.walk||0),'在',Math.round(sv.x)+','+Math.round(sv.y))}
for(const [k,n]of errors)console.log('报错',n,k);
