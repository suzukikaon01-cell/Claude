// Rendering-independent services. Champion behavior stays in champion-mechanics.js.
(()=>{'use strict';
 class CombatClock {
  constructor({hz=60,maxCatchUp=.25,maxSteps=15}={}){this.step=1/hz;this.maxCatchUp=maxCatchUp;this.maxSteps=maxSteps;this.reset()}
  reset(){this.tick=0;this.time=0;this.accumulator=0;this.droppedTime=0}
  advance(elapsed,update){if(!Number.isFinite(elapsed)||elapsed<0)return 0;let accepted=Math.min(elapsed,this.maxCatchUp);this.droppedTime+=elapsed-accepted;this.accumulator+=accepted;let count=0;while(this.accumulator+1e-10>=this.step&&count<this.maxSteps){this.tick++;this.time=this.tick*this.step;update(this.step,this.time);this.accumulator-=this.step;count++}if(this.accumulator>=this.step){let dropped=Math.floor(this.accumulator/this.step)*this.step;this.accumulator-=dropped;this.droppedTime+=dropped}return count}
 }
 class ObjectPool {
  constructor(limit=1024){this.limit=limit;this.free=[];this.created=0;this.reused=0}
  acquire(values){let o=this.free.pop();if(o)this.reused++;else{o={};this.created++}Object.assign(o,values);return o}
  release(o){for(let k of Object.keys(o))delete o[k];if(this.free.length<this.limit)this.free.push(o)}
 }
 // 格子用整数编号、反复使用同一批列表：每步都要重排一次，用字符串编号会产生大量临时数据
 const NO_UNITS=[];
 class SpatialIndex {
  constructor(size=400){this.size=size;this.cells=new Map;this.locations=new WeakMap;this.used=[];this.visited=0}
  key(x,y){return Math.floor(x/this.size)*65536+Math.floor(y/this.size)}
  put(u,key){let list=this.cells.get(key);if(!list)this.cells.set(key,list=[]);if(!list.length)this.used.push(list);list.push(u);if(this.locations.get(u)!==key)this.locations.set(u,key)}
  rebuild(units){for(let list of this.used)list.length=0;this.used.length=0;for(let u of units){if(!(u.hp>0)||u.death>0){this.locations.delete(u);continue;}this.put(u,this.key(u.x,u.y))}}
  update(u){let old=this.locations.get(u),key=this.key(u.x,u.y);if(old===key)return;if(old!==undefined){let list=this.cells.get(old),i=list?list.indexOf(u):-1;if(i>=0)list.splice(i,1)}if(!(u.hp>0)||u.death>0){this.locations.delete(u);return}this.put(u,key)}
  nearest(p,r,predicate=()=>true){let found=null,best=r*r,x1=Math.floor((p.x+r)/this.size),y0=Math.floor((p.y-r)/this.size),y1=Math.floor((p.y+r)/this.size);for(let x=Math.floor((p.x-r)/this.size);x<=x1;x++)for(let y=y0;y<=y1;y++){let list=this.cells.get(x*65536+y)||NO_UNITS;for(let i=0;i<list.length;i++){let u=list[i];this.visited++;let dx=u.x-p.x,dy=u.y-p.y,d=dx*dx+dy*dy;if(d<best&&predicate(u)){found=u;best=d}}}return found}
  circle(p,r,predicate=()=>true){let result=[];if(!Number.isFinite(r)||r<0)return result;let x1=Math.floor((p.x+r)/this.size),y0=Math.floor((p.y-r)/this.size),y1=Math.floor((p.y+r)/this.size);for(let x=Math.floor((p.x-r)/this.size);x<=x1;x++)for(let y=y0;y<=y1;y++){let list=this.cells.get(x*65536+y)||NO_UNITS;for(let i=0;i<list.length;i++){let u=list[i];this.visited++;if((u.x-p.x)*(u.x-p.x)+(u.y-p.y)*(u.y-p.y)<=r*r&&predicate(u))result.push(u)}}return result}
 }
 const fields={SLEEP:'sleep',STUN:'stun',FEAR:'fear',TAUNT:'taunt',ROOT:'root',SILENCE:'silence',AIRBORNE:'airborne',SUPPRESSION:'suppression',STEALTH:'invisible',UNTARGETABLE:'untargetable',DAMAGE_IMMUNITY:'invulnerable',CC_IMMUNITY:'ccImmune',SLOW:'slow',HEAL_REDUCTION:'healReduction',MOVE_SPEED_BUFF:'boost',ATTACK_SPEED_BUFF:'asBuff'};
 const typeNames=new Map,typeName=t=>{let n=typeNames.get(t);if(!n)typeNames.set(t,n=Object.keys(fields).find(k=>fields[k]===t)||t.toUpperCase());return n};
 // V19 结算节奏：逐帧的持续效果先累计，按固定间隔一次结算（持续伤害0.25秒，持续治疗0.1秒）。
 window.settleOverTime=function(u,key,amount,time,interval,apply){if(!u)return;let s=(u._settle??={})[key]??={acc:0,next:time+interval};if(time<s.next-interval-1e-9)s.next=time+interval;s.acc+=amount>0?amount:0;if(time+1e-9>=s.next){s.next=time+interval;let v=s.acc;s.acc=0;if(v>0)apply(v)}};
 window.CombatClock=CombatClock;window.CombatObjectPool=ObjectPool;window.CombatSpatialIndex=SpatialIndex;
 // 只有同一个擂台的双方能互相影响。无擂台时走普通路径，允许自己触发装备和治疗。
 window.sameDuel=(a,b)=>a===b||a?.duel?.key===b?.duel?.key;
 window.createCombatRuntime=function(env){
  const now=env.time,live=u=>u&&u.hp>0&&!(u.death>0);let id=0,cast=0,effect=0,queue=[],history=[],head=0,listeners=new Map,errors=0,inputs=new Map;
  const spatial=new SpatialIndex,pool=new ObjectPool,interceptors=new Map,solids=new Map;
  function emit(type,source=null,target=null,details={}){let record=Object.freeze({id:++id,time:now(),type,sourceId:source?.id??null,targetId:target?.id??null,abilityInstanceId:details.castId??null,abilityId:details.abilityId??null,hitIndex:details.hitIndex??0,...details});if(queue.length-head>=4096){errors++;return record}queue.push(record);history.push(record);if(history.length>2048)history.splice(0,history.length-2048);return record}
  function flush(){let processed=0;while(head<queue.length&&processed++<4096){let e=queue[head++];for(let fn of listeners.get(e.type)||[]){try{fn(e)}catch{errors++}}}if(head<queue.length)errors++;queue=[];head=0}
  function on(type,fn){if(!listeners.has(type))listeners.set(type,new Set);listeners.get(type).add(fn);return()=>listeners.get(type)?.delete(fn)}
  function instance(source,index){return{id:++cast,castId:cast,source,index,time:now(),entropy:new Set,damageHits:new Set,hitKeys:new Set}}
  function claim(e,target,hitIndex=0){if(!e)return true;e.hitKeys??=new Set;let key=target.id+':'+hitIndex;if(e.hitKeys.has(key))return false;e.hitKeys.add(key);return true}
  const dodged=(u,source)=>u.untargetable>0&&!!source&&source!==u&&source.team!==u.team;
  function collection(u){return u.statuses??=new Map}
  function sync(u){let managed=u.managedStatusFields??=new Set;for(let k of managed)u[k]=0;let slows=[],buffs=[];for(let s of collection(u).values()){if(s.endTime<=now())continue;let k=fields[s.type];if(k){managed.add(k);u[k]=Math.max(u[k]||0,s.endTime-now())}if(s.type==='FEAR'){managed.add('stun');u.stun=Math.max(u.stun||0,s.endTime-now())}if(s.type==='SLOW')slows.push(s);if(s.type==='MOVE_SPEED_BUFF')buffs.push(s)}u.slowAmount=slows.reduce((n,s)=>Math.max(n,s.decay?s.amount+(s.decay.to-s.amount)*Math.min(1,(now()-s.startTime)/s.decay.duration):s.amount||0),0);if(buffs.length)u.boostAmount=Math.max(...buffs.map(s=>s.decay?s.amount+(s.decay.to-s.amount)*Math.min(1,(now()-s.startTime)/s.decay.duration):s.amount||0));let z=[...collection(u).values()].filter(s=>s.tag==='ZERO_W_ROOT'&&s.endTime>now()).sort((a,b)=>b.endTime-a.endTime)[0];u.zeroRoot=z?{type:z.tag,source:z.source,until:z.endTime}:null}
  function remove(u,predicate,reason='expired'){for(let [key,s] of collection(u)){if(predicate(s)){collection(u).delete(key);emit('StatusExpired',s.source,u,{abilityId:s.sourceAbilityId,castId:s.castId,effectId:s.uniqueEffectId,status:s.type,reason})}}sync(u)}
  function statuses(u,type){const out=[],all=collection(u);if(!all.size)return out;const t=now(),want=type&&typeName(type);for(const s of all.values())if(s.endTime>t&&(!type||s.type===want))out.push(s);return out}
  function apply(u,type,duration,source=null,options={}){
   if(source&&!window.sameDuel(source,u))return null;
   if(!live(u)||!Number.isFinite(duration)||duration<=0)return null;type=typeName(type);
   // 不可选定的英雄吃不到新的控制和减速；之前已经中的照常计时
   if(dodged(u,source)&&['SLEEP','STUN','FEAR','TAUNT','ROOT','SILENCE','SLOW','AIRBORNE','SUPPRESSION'].includes(type))return null;if(source&&source!==u&&source.team!==u.team&&['SLEEP','STUN','FEAR','TAUNT','ROOT','SILENCE','SLOW','AIRBORNE','SUPPRESSION','HEAL_REDUCTION'].includes(type)&&env.blockAbility?.(source,u,{event:source.activeCastEvent,abilityId:options.abilityId??source.activeCastEvent?.index}))return null;
   if(env.beforeControl?.(u,type,duration,source,options))return null;if(['SLEEP','STUN','FEAR','TAUNT','ROOT','SILENCE','SLOW','AIRBORNE','SUPPRESSION'].includes(type)&&statuses(u,'CC_IMMUNITY').length)return null;
   if(['SLEEP','STUN','FEAR','ROOT','SILENCE','SLOW'].includes(type)&&statuses(u,'CLEANSE_IMMUNITY').length)return null;
   if(type==='SLOW'&&u.hero==='masteryi'&&u.championState?.highlanderUntil>now())return null;
   if(type==='SLOW'&&u.slowResistance>0)options={...options,amount:(options.amount||0)*(1-Math.min(1,u.slowResistance))};
   let reduced=!['AIRBORNE','SUPPRESSION','HEAL_REDUCTION'].includes(type)&&options.tenacity!==false,durationActual=duration*(reduced&&u.tenacityTime>0?Math.max(0,1-u.tenacity):1)*(reduced?Math.max(0,1-(u.itemTenacity||0)):1);
   let sourceAbilityId=options.abilityId??source?.pendingCast?.i??null;
   let key=options.uniqueKey??type+':'+(source?.id??'world')+':'+(sourceAbilityId??'generic')+':'+(options.tag??'');
   let prior=collection(u).get(key),record={type,sourceId:source?.id??null,sourceAbilityId,targetId:u.id,startTime:prior?.startTime??now(),endTime:now()+durationActual,duration:durationActual,stacks:options.stacks??1,dispelCategory:options.dispelCategory??(type==='SUPPRESSION'?'suppression':type==='AIRBORNE'?'airborne':'normal'),priority:options.priority??0,uniqueEffectId:prior?.uniqueEffectId??++effect,source,...options};
   if(prior&&!options.refresh)record.endTime=Math.max(prior.endTime,record.endTime);collection(u).set(key,record);sync(u);if(!prior)emit('StatusApplied',source,u,{abilityId:sourceAbilityId,castId:record.castId,effectId:record.uniqueEffectId,status:type});
   if(['SLEEP','STUN','FEAR','SILENCE','AIRBORNE','SUPPRESSION'].includes(type))env.interrupt?.(u,type);return record;
  }
  function tickStatuses(u){if(!u.statuses?.size){if(u.managedStatusFields?.size)sync(u);return}remove(u,s=>s.endTime<=now())}
  function cleanse(u,type=null,sourceId=null,{suppression=false,airborne=false}={}){let wanted=type&&typeName(type);remove(u,s=>(!wanted||s.type===wanted)&&(sourceId===null||s.sourceId===sourceId)&&(s.dispelCategory!=='suppression'||suppression)&&(s.dispelCategory!=='airborne'||airborne),'cleansed')}
  function has(u,type){return statuses(u,type).length>0}
  function onlyGravityRoot(u){let r=statuses(u,'ROOT');return u.root>0&&r.length>0&&r.every(s=>String(s.uniqueKey||'').startsWith('zarya-gravity:'))}
function hardLocked(u){return !!u._temporalStopId||u.sleep>0||u.stun>0||u.airborne>0||u.suppression>0}
  // 只锁本体 Q。落地后的延迟爆炸、借来的其他形态 Q 都不影响操作。
  function chainCasting(u){
   return !!u.chainState&&((u.pendingCast?.i===0&&!u.pendingCast.loan)||u.chainState.q?.some(q=>!q.landed))
  }
  function canMove(u){return live(u)&&!u.duel&&!u.committedDash&&!chainCasting(u)&&!u.hovState?.judgement&&!hardLocked(u)&&!(u.root>0)}
  // 每名玩家保留下一招和至多一个后续技能。重复按键只更新瞄准，按住普攻不占用技能位。
  function setInput(u,c){
   if(c)inputs.set(u.id,c);else inputs.delete(u.id);
   // 低四位为下一招，高四位为后续招。只同步给操作者，不传目标对象。
   const mask=c?.kind==='ability'?1<<c.index|(c.next?16<<c.next.index:0):0;
   if(mask||u.queuedSkillMask)u.queuedSkillMask=mask;
  }
  function awaitingAbility(u){const c=inputs.get(u.id);return c?.kind==='ability'&&c.expires>=now()}
  function awaitingTap(u){const c=inputs.get(u.id);return c?.kind==='attack'&&!!c.tap&&c.expires>=now()}
  function buffer(u,command,ttl){
   let old=inputs.get(u.id),time=now();
   if(old?.expires<time)old=null;
   if(command.kind==='attack'&&old?.kind==='ability')return false;
   const c={...command,expires:time+ttl,life:u._life||0};
   if(c.combo&&old?.combo&&old.index!==c.index){
    // 同一连招内保留第一下的顺序，第三次不同输入替换尚未出手的末招。
    c.expires=Math.max(c.expires,old.expires);
    old.next=c;setInput(u,old);
   }else{
    if(c.combo&&old?.combo&&old.index===c.index)c.next=old.next;
    setInput(u,c);
   }
   return true;
  }
  // keepTap：松开普攻键时，点一下攒下的那次普攻还留着
  function cancelInput(u,kind=null,keepTap=false){
   let c=inputs.get(u.id);
   if(!kind||c?.kind===kind&&!(keepTap&&c.tap))setInput(u,null);
  }
  function drain(u,execute){
   const c=inputs.get(u.id);if(!c)return;
   if(c.expires+1e-9<now()||!live(u)||(u._life||0)!==c.life){setInput(u,null);return}
   const done=execute(c);
   if(inputs.get(u.id)!==c)return; // 专属技能已接管输入
   if(done==='cancel'){setInput(u,null);return}
   if(!done)return;
   const next=c.next;
   if(next){
    // 跟随实际前摇和后摇，不能因为前一招动作较长而提前过期。
    const wait=(u.castWindup||0)+(u.pendingCast?u.skills[u.pendingCast.i]?.recovery||0:u.castRecovery||0);
    next.expires=now()+Math.min(1.6,wait)+.24;
   }
   setInput(u,next);
  }
  // V21 穿墙位移：落点在墙内时，沿施放方向找到墙的入口与出口；若已越过墙体厚度的 2/3，则落到墙的另一侧。
  // 出口必须在地图内（边界墙没有出口，因此不可能位移出分路范围）。
  function crossThrough(from,end,radius,ghost=false){let dx=end.x-from.x,dy=end.y-from.y,len=Math.hypot(dx,dy);if(len<1)return null;let ux=dx/len,uy=dy/len,step=6,entry=null;
   for(let d=0;d<=len;d+=step){if(env.blocked(from.x+ux*d,from.y+uy*d,radius,ghost)){entry=d;break}}if(entry===null)return null;
   for(let d=len;d<=len+1600;d+=step){let x=from.x+ux*d,y=from.y+uy*d;if(x<radius||y<radius||x>GAME_CONFIG.world-radius||y>GAME_CONFIG.world-radius)return null;if(!env.blocked(x,y,radius,ghost)){let thickness=d-entry;return len-entry>=thickness*2/3?{x,y}:null}}return null}
  // ── 站得住的位置 ── 英雄的体型：机甲 35，其余 22。位移落点和走路用同一个半径，否则会停在自己走不出来的地方。
  const bodyRadius=u=>u.radius||22,isHero=u=>u?.type==='hero';
  // 机甲体型大，有的小角落站得下却走不出来：从这里能走到的 20 码格子不到 150 个就不算能站
  function roomy(p,r){let seen=new Set(['0,0']),open=[[0,0]];while(open.length&&seen.size<150){let[i,j]=open.pop();for(let[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=i+a,y=j+b,k=x+','+y;if(seen.has(k)||env.blocked(p.x+x*20,p.y+y*20,r))continue;seen.add(k);open.push([x,y])}}return seen.size>=150}
  const standable=(p,r)=>!env.blocked(p.x,p.y,r)&&(r<=22||roomy(p,r));
  function nearestStand(p,r,max=900){if(standable(p,r))return{x:p.x,y:p.y};for(let d=4;d<=max;d+=d<64?4:16)for(let i=0;i<32;i++){let a=i*Math.PI/16,q={x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d};if(standable(q,r))return q}return null}
  // 把英雄挪到离脚下最近的、自己体型站得住的位置；本来就站得住则不动
  function settle(u,fallback=null){if(!isHero(u))return false;let q=nearestStand(u,bodyRadius(u))||fallback;if(!q||q.x===u.x&&q.y===u.y)return false;u.x=q.x;u.y=q.y;u.navKey=null;u.navPath=null;spatial.update(u);return true}
  // 水晶（主水晶、召唤水晶）挡走路，不挡位移技能：冲刺、跳跃、闪现照直穿过去，终点压在水晶上时挪到最近的可站位置。
  // forced：被别人击退、牵引，水晶照旧挡住。transit：只算途中的一步，停在水晶里也不挪，等位移结束再确认落脚点
  function safePoint(from,to,radius=22,{crossWalls=false,forced=false,transit=false}={}){if(from.duel&&to){
    const q=from.duel,dx=to.x-q.x,dy=to.y-q.y,len=Math.hypot(dx,dy),limit=q.radius-(from.radius||radius);
    if(len>limit)to={x:q.x+dx*limit/len,y:q.y+dy*limit/len}
   }
   const ghost=!forced;if(!to||!Number.isFinite(to.x)||!Number.isFinite(to.y))return{x:from.x,y:from.y};if(isHero(from)&&radius>=20){radius=Math.max(radius,bodyRadius(from));if(env.blocked(from.x,from.y,radius,ghost))from=nearestStand(from,radius)||from/* 起点已经在墙里：先算到墙外再走 */}let end={x:Math.max(radius,Math.min(GAME_CONFIG.world-radius,to.x)),y:Math.max(radius,Math.min(GAME_CONFIG.world-radius,to.y))};const out=p=>ghost&&!transit&&env.blocked(p.x,p.y,radius)&&nearestStand(p,radius)||p;let length=Math.hypot(end.x-from.x,end.y-from.y),steps=Math.max(1,Math.ceil(length/8)),last={x:from.x,y:from.y};if(crossWalls){if(!env.blocked(end.x,end.y,radius,ghost))return out(end);/* 机甲：普通体型能落的地方，挪到旁边机甲站得下的位置，不因为体型大就翻不过去 */if(isHero(from)&&radius>22){let slim=env.blocked(end.x,end.y,22,ghost)?crossThrough(from,end,22,ghost):end,q=slim&&nearestStand(slim,radius,80);if(q)return q}let through=crossThrough(from,end,radius,ghost);if(through)return out(through)}for(let i=1;i<=steps;i++){let p={x:from.x+(end.x-from.x)*i/steps,y:from.y+(end.y-from.y)*i/steps};if(env.blocked(p.x,p.y,radius,ghost))break;last=p}return out(last)}
  function wallOffset(w,at=now()){let t=w.travel,age=Math.max(0,Math.min(t.duration,t.duration-(w.until-at)));return age<t.fast?t.far*age/t.fast:t.far+t.drift*(age-t.fast)/Math.max(.001,t.duration-t.fast)}
   // 会移动的拦截墙（亚索W）：碰撞和绘制都用这里算出的位置
   function placeWall(w){if(!w.travel)return w;let t=w.travel,o=wallOffset(w),x=t.ox+Math.cos(t.angle)*o,y=t.oy+Math.sin(t.angle)*o,dx=-Math.sin(t.angle)*t.half,dy=Math.cos(t.angle)*t.half;w.a={x:x-dx,y:y-dy};w.b={x:x+dx,y:y+dy};return w}
   // ── 场上的实体（豌豆射手的火炬树桩）── 圆形，只对敌方有效：挡住飞行道具，挡走路和击退、牵引；冲刺、跳跃、闪现可以越过。
   // 由所属英雄每一步重新登记，过期自动消失；不进地形和寻路缓存，敌人走路时另外绕开（around）
   const lineGap=(o,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,f=l?Math.max(0,Math.min(1,((o.x-a.x)*dx+(o.y-a.y)*dy)/l)):0;return Math.hypot(o.x-a.x-dx*f,o.y-a.y-dy*f)};
   const bodied=(o,u)=>live(u)&&u.team!==o.team&&(u.type==='hero'||u.type==='minion'||u.type==='monster'&&!u.epic&&!u.siege)&&!u.tentacle&&!u.spiritOwner&&!u.dvaBomb&&!(u.untargetable>0);
   function holdSolids(units){for(const[key,o]of solids)if(o.until<now())solids.delete(key);if(!solids.size)return;
    for(const u of units){if(!['hero','minion','monster'].includes(u.type))continue;let last=u._solidAt;const was=last?.t>now()-.2?last:null,D=u.displacement,step=was?Math.hypot(u.x-was.x,u.y-was.y):0;
     if(!(D?['DASH','LEAP','BLINK'].includes(D.type):step>14))for(const o of solids.values()){if(!bodied(o,u))continue;const R=o.r+(u.radius||(u.type==='hero'?22:15)),dx=u.x-o.x,dy=u.y-o.y,d=Math.hypot(dx,dy);if(d>=R)continue;
      const a=d>.5?Math.atan2(dy,dx):was?Math.atan2(was.y-o.y,was.x-o.x):0,push=Math.min(R-d,Math.max(9,step+3)),q={x:u.x+Math.cos(a)*push,y:u.y+Math.sin(a)*push};
      if(!env.blocked(q.x,q.y,u.radius||22)){u.x=q.x;u.y=q.y}else if(was&&Math.hypot(was.x-o.x,was.y-o.y)>d){u.x=was.x;u.y=was.y}else continue;spatial.update(u);
      /* 被击退、牵引撞上来的停在这里 */if(D){D.from={x:u.x,y:u.y};D.to={x:u.x,y:u.y}}}
     if(!last)last=u._solidAt={x:0,y:0,t:0};last.x=u.x;last.y=u.y;last.t=now()}}
   // 直线会撞上敌方实体时，先走到它侧面；哪边近走哪边，那边是墙就换另一边
   function around(u,to){for(const o of solids.values()){if(o.until<now()||!bodied(o,u))continue;const r=u.radius||22,R=o.r+r;if(lineGap(o,u,to)>=R-1||Math.hypot(to.x-o.x,to.y-o.y)<R)continue;const dx=to.x-u.x,dy=to.y-u.y,l=Math.hypot(dx,dy)||1;if((o.x-u.x)*dx+(o.y-u.y)*dy<=0)continue;const side=(o.x-u.x)*dy-(o.y-u.y)*dx>=0?1:-1;for(const s of[side,-side]){const q={x:o.x-dy/l*s*(R+12),y:o.y+dx/l*s*(R+12)};if(!env.blocked(q.x,q.y,r))return q}}return to}
   function intercept(projectile,from,b){if(projectile.blockable===false)return false;for(const[key,o]of solids){if(o.until<now()){solids.delete(key);continue}if(o.team===projectile.source?.team||lineGap(o,from,b)>o.r+Math.min(10,projectile.radius||0))continue;o.onBlock?.(projectile);return true}for(let [key,w] of interceptors){if(w.until<=now()){interceptors.delete(key);continue}if(w.team===projectile.source?.team)continue;let a=from;if(w.travel){placeWall(w);/* 以墙为参照：补上这一步里墙自己的位移，迎面相遇也不会漏判 */let step=Math.min(.1,Math.hypot(b.x-from.x,b.y-from.y)/(projectile.speed>0?projectile.speed:1200)),shift=wallOffset(w)-wallOffset(w,now()-step);a={x:from.x+Math.cos(w.travel.angle)*shift,y:from.y+Math.sin(w.travel.angle)*shift}}let cross=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);if(cross(a,b,w.a)*cross(a,b,w.b)<=0&&cross(w.a,w.b,a)*cross(w.a,w.b,b)<=0&&Math.max(Math.min(a.x,b.x),Math.min(w.a.x,w.b.x))<=Math.min(Math.max(a.x,b.x),Math.max(w.a.x,w.b.x))&&Math.max(Math.min(a.y,b.y),Math.min(w.a.y,w.b.y))<=Math.min(Math.max(a.y,b.y),Math.max(w.a.y,w.b.y)))return true}return false}
  function startDisplacement(u,to,{type='DASH',duration=.2,source=u,abilityId=null}={}){
   if(!window.sameDuel(source,u)||!live(u)||u.committedDash||!['DASH','BLINK','LEAP','KNOCKBACK','PULL','FORCED_MOVEMENT'].includes(type))return false;
   let voluntary=['DASH','BLINK','LEAP'].includes(type);if(!voluntary&&dodged(u,source))return false;if(!voluntary&&(u.hero==='longsword_hunter'||source!==u&&source?.team!==u.team)&&(statuses(u,'CC_IMMUNITY').length||u.ccImmune>0))return false;if(!voluntary&&source!==u&&source?.team!==u.team&&env.blockAbility?.(source,u,{event:source.activeCastEvent,abilityId}))return false;if(voluntary&&(chainCasting(u)||u.hovState?.judgement||hardLocked(u)||u.root>0&&!(type==='BLINK'&&onlyGravityRoot(u))))return false;if(voluntary&&(u.groundedUntil||0)>now())return false;/* V21：被闪光弹命中后禁止一切主动位移（技能、闪现、传送、雪球、装备/符文位移） */
   let end=safePoint(u,to,22,{crossWalls:type==='BLINK'||type==='LEAP',forced:!voluntary});
   if(type==='BLINK'||duration<=0){u.x=end.x;u.y=end.y;spatial.update(u);settle(u);return true}
   u.displacement={type,sourceId:source?.id,abilityId,startTime:now(),endTime:now()+duration,from:{x:u.x,y:u.y},to:end};return true;
  }
  // 已命中的牵引单独保存。普通位移可能被其他技能清空，但牵引必须走完，控制状态照常计时。
  function commitDash(u,to,duration,abilityId,type='DASH'){
   if(!live(u)||u.committedDash||!(duration>0))return null;
   const startTime=now();
   return u.displacement=u.committedDash={
    type,sourceId:u.id,abilityId,startTime,endTime:startTime+duration,
    from:{x:u.x,y:u.y},to:safePoint(u,to,22,{forced:type==='LEAP'})
   }
  }
  function tickDisplacement(u,dt=1/60){
   if(u._temporalStopId)return;
   const locked=u.committedDash,m=locked||u.displacement;
   // 恐惧可被净化，受韧性影响。只在没有更强的控制或位移时背对施法者逃跑。
   if(!m&&u.fear>0&&live(u)&&!u.airborne&&!u.suppression&&!u.sleep&&!u.root&&!has(u,'STUN')){
    const f=statuses(u,'FEAR').at(-1);
    if(f?.source&&window.sameDuel(u,f.source)){
     const a=Math.atan2(u.y-f.source.y,u.x-f.source.x),raw=f.fleeSpeed*Math.max(0,1-(u.slowAmount||0));
     // 哈气按逃跑基础速度结算减速，再套用与步行相同的分段公式。
     const step=(f.softFlee&&f.fleeSpeed>0?GAME_CONFIG.lolFeelV21.softSpeed(Math.max(Number.EPSILON,raw)):raw)*dt;
     const pos=safePoint(u,{x:u.x+Math.cos(a)*step,y:u.y+Math.sin(a)*step},u.radius||22,{forced:true});
     u.angle=a;u.x=pos.x;u.y=pos.y;spatial.update(u)
    }
   }
   // 位移刚结束或被任何技能清掉、体型变化（驾驶员上机甲）时，确认脚下站得住
   if(!m){if(isHero(u)&&live(u)&&(u.offGround||(u.stoodRadius??=bodyRadius(u))!==bodyRadius(u))){settle(u,u.offGround?.from);u.offGround=null;u.stoodRadius=bodyRadius(u)}return}
   if(isHero(u))u.offGround=m;
   if(!live(u)||(!locked&&['DASH','LEAP'].includes(m.type)&&(hardLocked(u)||u.root>0))){
    u.committedDash=null;u.displacement=null;if(live(u)){settle(u,m.from);u.offGround=null}return
   }
   if(locked)u.displacement=locked;
   const f=Math.min(1,(now()-m.startTime)/(m.endTime-m.startTime));
   const p={x:m.from.x+(m.to.x-m.from.x)*f,y:m.from.y+(m.to.y-m.from.y)*f};
   const safe=m.type==='LEAP'?p:safePoint(u,p,22,m.type==='DASH'?{transit:true}:{forced:true});u.x=safe.x;u.y=safe.y;spatial.update(u);
   if(f>=1){u.committedDash=null;u.displacement=null;settle(u,m.from);u.offGround=null;return m}
  }
  function stats(){return{events:history.length,queuedEvents:queue.length-head,observerErrors:errors,bufferedInputs:inputs.size,spatialCells:spatial.used.length,spatialVisited:spatial.visited,pooledProjectiles:pool.free.length,projectilesCreated:pool.created,projectilesReused:pool.reused}}
  return{exportState:()=>({eventId:id,castSequence:cast,effectSequence:effect}),restoreState(saved){id=saved.eventId||0;cast=saved.castSequence||0;effect=saved.effectSequence||0;inputs.clear();queue=[];head=0;history=[]},emit,flush,on,instance,claim,apply,remove,statuses,sync,tickStatuses,cleanse,has,hardLocked,canMove,chainCasting,buffer,cancelInput,awaitingAbility,awaitingTap,drain,safePoint,settle,startDisplacement,commitDash,onlyGravityRoot,tickDisplacement,intercept,placeWall,interceptors,solids,holdSolids,around,spatial,pool,stats,history:()=>history.slice(),happened:fn=>history.some(fn),reset(){id=cast=effect=0;queue=[];history=[];head=0;errors=0;inputs.clear();interceptors.clear();solids.clear();spatial.cells.clear();spatial.used.length=0},clear(u){remove(u,()=>true,'unit-reset');cancelInput(u);u.committedDash=null;u.displacement=null;u.offGround=null;u.statuses=new Map;u.managedStatusFields=new Set}};
 };
})();
