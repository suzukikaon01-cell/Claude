// 把对局状态变成发给每位玩家的增量消息。
// 思路：每个单位有一张“字段表”，记下每个字段最近一次变化的序号；每位玩家记下自己收到了哪个序号，
// 下次只补后来变过的字段。看不见的敌人不发，离得远的单位降低频率。
// 位置单独处理：沿直线匀速移动时玩家端自己推算，转向或停下时才发一次。
const NEAR=1900,WATCH=2300,FAR_EVERY=5;
// 倒计时类字段：发“几点结束”，玩家端自己倒数，不用每次都发
export const COUNTDOWN=new Set(['attackCd','stun','root','silence','slow','airborne','sleep','suppression','invisible','untargetable','invulnerable','ccImmune','healReduction','boost','asBuff','attackAnim','attackRecovery','castWindup','castRecovery','death','recall','shieldTime','tenacityTime','armorShredTime','guard','focus','empowered','spin','phaseDelay','chargeTimer']);
const MOTION=new Set(['x','y','angle','renderPreviousX','renderPreviousY']);
// 固定数值（玩家端按英雄自己生成）和只有人机、寻路、结算才用的内部记录
const SKIP=new Set(['matchStats','id','player','params','growth','stats','baseStats','passive','desc','_v2040','_settle','_laneProg','_shopAt','_shopDirty','_reactAcc','_bulletStatusAcc','_bulletProc','_runeAcc','_trainingPlaced','goldFloatPending','goldFloatAt','suppressGoldFloat','fractionalRuneOnHit','navRequested','navWalls','navGoal','navPath','navKey','navMapId','navAt','navClear','lastMove','waypoint','aiIdle','aiLane','aiDive','aiBranch','aiPlan','aiMemory','ai','retreat','skillTimer','managedStatusFields','attackResetKeys','abilityStates','abilityState','spinTick','spinEvent','spinHits','phaseEvent','slows','moveHeld','manualAttackAt','lastAttacker','attackers','lastGarenBreak','lastDamageAt','home','animations','source','texture','model','abilityNext','spatialKey','lastChampionHit','smiteSilent','fxFlip','poseCastV20','aimMemory','botMemory','_botSkillAt','plan','_prev','_slow','offGround','stoodRadius']);
const SKIP_DEEP=new Set(['event','claims','hitKeys','hits','affected','seen','damageHits','entropy','navPath','instances','dynamicKey','_settle','payload','itemPayload','reflectedPayload','packet','loan','onEnd','callback','history']);
// 只有英雄本人需要的内容
const PRIVATE=new Set(['queuedSkillMask','heraldEyeUntil','itemState','gold','xp','runeState','runePage','roleQuest','reservedItem','skillPoints','dest','manualTarget','evolutionPoints','khEvolutionPoints']);
// 敌方英雄在战争迷雾里时，记分板仍然要显示的内容
const PUBLIC=new Set(['runeState/selected','matchStats','type','hero','team','name','title','level','k','d','a','cs','items','death','summoners','playerName','role','bounty','maxHp','fallenFx']);
const EVENTS=['ItemEffect','RuneFeedback','ShieldApplied','HealingApplied','RuneFootwearGranted','RuneSummonerSwapped','RuneSkillPointGranted','RuneProjectileStarted','WardPlaced','AttackStarted','AttackCancelled','AbilityCastStarted','AbilityInterrupted','AbilityCommitted','DamageApplied','UnitKilled','UnitRespawned','BleedApplied','TemporalDamageAmplified','MechEjected','MechCalled','LSPerfectCounter','LSSpiritLevelChanged','LSForesightEvaded','HOVModeEntered','HOVModeExited','XuefengVitalBroken','ClaudeFormChanged','ClaudeParry','ClaudeFinisher','ReloadStarted','ReloadCompleted','ProjectileAbsorbed','ProjectileReflected','ProjectileBlocked','UltimateStolen','TimeStopEnded','ChampionTakedown'];
// 建筑物一直画在小地图上，看不见时也要有数据
const SOLID=new Set(['tower','nexus','inhibitor']);
const DROP_EVENT=new Set(['id','time','type','castId','hitIndex','rawAmount','abilityInstanceId','effectId','sourceId','targetId']);
// 这些是装着很多小项的状态包：逐项比较，只发变了的那一项
const FLAT=new Set(['itemState','runeState','roleQuest','championState','v9State','v11State','v22State','dioState','genjiState','hovState','longswordState','greatswordState','anvilState','xuefengState','claudeState','cassidyState','tracerState','chainState','riftState','emberState','illaoiState','summonerState']);
const FLAT_SKIP=new Set(['now','seen','lastX','lastY','dynamic','position','lastDamage','lastMagicDamage','lastChampionCombat','combatStart','log','lastActive','laneTime','shoe139','lastDirect','wasDead','aery','hotNext','nextStatCheck','hotAcc','botNext','potions','energyAcc','stillFor']);
// 属于私有状态包，但画面上别人也看得见的（征服者层数、复活装备光圈）
const OPEN=new Set(['runeState/selected','runeState/conqueror','runeState/conquerorUntil','itemState/cooldowns']);
// 每个字段名只归类一次：1 不发，2 倒计时，3 数字或普通内容，其余见 scan
const KIND=new Map,kindOf=k=>{let v=KIND.get(k);if(v===undefined)KIND.set(k,v=MOTION.has(k)||SKIP.has(k)?1:COUNTDOWN.has(k)?2:k==='cd'?4:k==='skills'?5:k==='statuses'?6:k==='pendingAttack'||k==='pendingCast'?7:FLAT.has(k)?8:k==='hp'?9:k==='mp'||k==='gold'||k==='xp'||k==='energy'?10:3);return v};
const J=id=>typeof id==='number'?id:JSON.stringify(id),salt=id=>typeof id==='number'?id:id.length;// 触手等召唤物的编号是文字
const r3=v=>Math.round(v*1000)/1000,r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;

// 每位玩家看到的己方都是蓝色、敌方都是红色：发给 1 队的特效颜色和战报文字要对调
const PAIR={'#58c1ed':'#ee737d','#75c4ff':'#ff727e','#8ad4ff':'#ff8a8a','敌方':'我方'};for(const [a,b]of Object.entries(PAIR))PAIR[b]=a;const PAIRS=new RegExp(Object.keys(PAIR).join('|'),'g');
export const mirror=text=>text.replace(PAIRS,m=>PAIR[m]);
const both=text=>[text,mirror(text)];

/** snap：每秒发几次。下面“隔几次”的都按每秒 30 次写，发得更勤时跟着放大，细看和远处的频率不变 */
export function createEncoder(host,{snap=30}={}){const PER=Math.max(1,Math.round(snap/30)),FAR=FAR_EVERY*PER;
 const g=host.g,table=new Map,shotTable=new Map,names=new Map,nameList=[];let seq=0,events=[],shotId=0,lastAreas='',areasAt=0,lastMode='',modeAt=0,lastCamps='',campsAt=0,lastStops='[]',stopsAt=0,lastItem='{"blessings":[],"bolts":[]}',itemAt=0,lastKills='',killsAt=0,live=new Map;
 const nameId=k=>{let i=names.get(k);if(i===undefined){i=nameList.length;names.set(k,i);nameList.push(k)}return i};
 for(const type of EVENTS)g.mechanics.core.on(type,e=>{if((type==='HealingApplied'||type==='ShieldApplied')&&!e.itemId&&!e.runeKey)return;if(events.length<600)events.push(e)});
 /** 不发的内容里，画面要用到的那一点：大剑侠这一刀几时命中（剑的动作按它走）、借来的是谁的大招 */
 const drawn=(k,x)=>k==='hits'&&Array.isArray(x)&&typeof x[0]?.at==='number'?x.map(h=>({at:h.at})):k==='loan'&&x?.hero?{hero:x.hero}:undefined;
 /** 任意值 → JSON 文本。单位和飞行物用编号代替，避免把整张关系图发出去 */
 function enc(v,depth=0){
  switch(typeof v){case'number':return Number.isFinite(v)?String(r3(v)):v>0?'{"$":1}':v<0?'{"$":-1}':'null';case'string':return JSON.stringify(v);case'boolean':return v?'true':'false';case'undefined':case'function':return'{"$":0}';case'object':break;default:return'null'}
  if(v===null)return'null';if(v.id!==undefined&&v.type&&(v.hp!==undefined||live.has(v.id)))return'{"$u":'+J(v.id)+'}';if(v._net)return'{"$p":'+v._net+'}';if(depth>5)return'null';
  if(Array.isArray(v)){let s='[';for(let i=0;i<v.length;i++)s+=(i?',':'')+enc(v[i],depth+1);return s+']'}
  if(v instanceof Set){let s='{"$s":[',first=true;for(const x of v){s+=(first?'':',')+enc(x,depth+1);first=false}return s+']}'}
  if(v instanceof Map){let s='{"$m":[',first=true;for(const [k,x]of v){s+=(first?'[':',[')+enc(k,depth+1)+','+enc(x,depth+1)+']';first=false}return s+']}'}
  let s='{',first=true;for(const k in v){let x=v[k];if(x===undefined||typeof x==='function')continue;if(SKIP_DEEP.has(k)&&(x=drawn(k,x))===undefined)continue;s+=(first?'':',')+JSON.stringify(k)+':'+enc(x,depth+1);first=false}return s+'}'}
 function set(t,k,text,group=k){const f=t.fields.get(k);if(!f){t.fields.set(k,{id:nameId(k),v:text,n:seq,at:seq,group,priv:PRIVATE.has(group)&&!OPEN.has(k),pub:PUBLIC.has(k)});t.last=seq;if(PUBLIC.has(k))t.lastPub=seq}else if(f.v!==text){f.v=text;f.raw=undefined;f.n=seq;t.last=seq;if(f.pub)t.lastPub=seq}}
 function until(t,k,v,time){// 倒计时：结束时刻没变就不算变化
  const f=t.fields.get(k),end=v>0?Number.isFinite(v)?r2(time+v):-1:0;if(f){const old=+f.v;if(old===end||end>0&&old>0&&Math.abs(old-end)<.035)return}set(t,k,String(end))}
 function motion(t,u,time,hz){if(u._slow)hz/=2;// 预测误差小于 2 就不发
  const m=t.motion,vx=u.renderPreviousX===undefined?0:(u.x-u.renderPreviousX)*hz,vy=u.renderPreviousX===undefined?0:(u.y-u.renderPreviousY)*hz,fast=Math.hypot(vx,vy)>4000,a=Number.isFinite(u.angle)?u.angle:0;
  if(m){const dt=time-m.t,px=m.x+m.vx*dt,py=m.y+m.vy*dt,turn=Math.abs(a-m.a);if(Math.hypot(px-u.x,py-u.y)<2&&turn<.06&&(vx||vy||!(m.vx||m.vy)))return}
  t.motion={t:time,x:u.x,y:u.y,vx:fast?0:vx,vy:fast?0:vy,a,n:seq,s:'['+J(u._net||u.id)+','+r1(u.x)+','+r1(u.y)+','+Math.round(fast?0:vx)+','+Math.round(fast?0:vy)+','+r2(a)+']'};t.lastMotion=seq}
 function scan(u,t,time,hz,motionOnly,light=false){motion(t,u,time,hz);if(motionOnly)return;
  for(const k in u){const kind=kindOf(k);if(kind===1)continue;const v=u[k];if(light&&(kind===8||kind===5||kind===6||kind===3&&v!==null&&typeof v==='object'))continue;
   if(kind===2&&typeof v==='number'){until(t,k,v,time);continue}
   if(typeof v==='number'){const f=t.fields.get(k);const q=kind===3?r3(v):kind===9?(v>0?Math.max(1,Math.round(v)):0):kind===10?Math.floor(v):r3(v);if(f&&f.num===q)continue;set(t,k,Number.isFinite(q)?String(q):enc(v));t.fields.get(k).num=q;continue}
   if(typeof v!=='object'||v===null){if(typeof v==='function')continue;const f=t.fields.get(k);if(f&&f.raw===v&&f.v!=='{"$":0}')continue;if(kind===3||kind===2||kind===8){set(t,k,enc(v,1));t.fields.get(k).raw=v;continue}}
   if(kind===4){const old=t.cd;let same=!!old&&old.length===v.length,next=v.map((x,i)=>{const e=x>0?r2(time+x):0;if(same&&(old[i]===e||e>0&&old[i]>0&&Math.abs(old[i]-e)<.035))return old[i];return e});if(!same||next.some((x,i)=>x!==old[i])){t.cd=next;set(t,k,JSON.stringify(next))}continue}
   if(kind===5){// 技能本身玩家端已有；只有借来的大招等临时替换才发名字和图标
    const sig=v=>v.map(x=>x.name+'|'+x.icon+'|'+(x.range??'')+'|'+(x.stolenFrom||'')).join('~'),s=sig(v);if(t.skills===undefined)t.skills=sig(g.C.heroes[u.hero]?.skills||[]);if(t.skills!==s){t.skills=s;set(t,k,'['+v.map(x=>enc(x,1)).join(',')+']')}continue}
   if(kind===6){let s='{"$m":[',first=true;for(const [key,x]of v){s+=(first?'[':',[')+JSON.stringify(key)+','+enc({type:x.type,sourceId:x.sourceId,startTime:x.startTime,endTime:x.endTime,duration:x.duration,amount:x.amount,tag:x.tag,stacks:x.stacks,uniqueKey:x.uniqueKey,sourceAbilityId:x.sourceAbilityId},2)+']';first=false}set(t,k,s+']}');continue}
   if(kind===7){if(!v){set(t,k,'null');continue}const {remaining,...rest}=v;set(t,k,enc(rest,2));continue}
   if(k==='itemState'&&u.type!=='hero')continue;
   if(kind===8&&v){if(!t.fields.has(k))set(t,k,'{}');for(const s in v){if(FLAT_SKIP.has(s)||SKIP_DEEP.has(s))continue;const x=v[s];if(typeof x==='function')continue;if(s==='v22'&&k==='itemState'&&x){// 装备状态：本人要冷却和层数；别人只看得见特效
      const {recent,dyn,sun,botNext,...mine}=x;set(t,k+'/v22',enc(mine,2),k);set(t,'v22look',enc({charge:x.charge>=100?100:0,anchor:x.anchor,actUntil:x.actUntil,protoUntil:x.protoUntil,titanUntil:x.titanUntil},2));continue}
     if(s==='v12'&&k==='itemState'&&x){const {claims,instances,dynamicKey,lastDirect,...mine}=x;set(t,k+'/v12',enc(mine,2),k);continue}
     set(t,k+'/'+s,typeof x==='number'&&(k==='roleQuest'||s==='energy')?String(Math.floor(x)):enc(x,2),k)}continue}
   set(t,k,enc(v,1))}
  // 每隔几次检查一遍：游戏里已经删掉的字段，也通知玩家端删掉
  if(!light&&(seq+salt(u.id))%(6*PER)===0)for(const [k,f]of t.fields)if(f.v!=='{"$":0}'){const own=k==='v22look'||(f.group===k?k in u:!!u[f.group]&&typeof u[f.group]==='object'&&k.slice(f.group.length+1)in u[f.group]);if(!own){f.v='{"$":0}';f.num=undefined;f.raw=undefined;f.n=seq;t.last=seq;if(f.pub)t.lastPub=seq}}}
 // eyes：在线真人的英雄。离他们都远的小兵和野怪隔几次才细看一遍（反正也隔几次才发），附近但没有动静的隔两次
 function capture(hz,eyes){// 每次快照只扫一遍世界，所有玩家共用
  seq++;const time=g.time,units=g.units;live=new Map;for(const u of units)live.set(u.id,u);
  for(const u of units){let t=table.get(u.id),due=true;if(!t)table.set(u.id,t={fields:new Map,last:0,lastPub:0,lastMotion:0,motion:null,vis:[false,false],hp:0,act:null});
   else if(eyes){const slot=seq+salt(u.id);t.far=!eyes.some(e=>e&&(e.x-u.x)**2+(e.y-u.y)**2<WATCH*WATCH);if(u.type==='hero')due=!t.far||slot%FAR===0;else due=t.far?slot%FAR===0:slot%(3*PER)===0||u.hp!==t.hp||u.pendingAttack!==t.act}t.due=due;if(due&&u.type!=='hero'){t.hp=u.hp;t.act=u.pendingAttack}let light=false;if(due&&u.type==='hero'&&t.fields.size&&!t.far){const act=u.pendingCast||u.pendingAttack||null,zoom=!!u.cassidyState?.dead,busy=zoom!==t.zoom||act!==t.act||Math.abs(u.hp-t.hp)>1||t.cds!==u.cd?.reduce((n,v)=>n+(v>0),0);// 取消锁定会立即改变镜头缩放，不能因英雄 ID 奇偶延后一帧。
    light=!busy&&(seq+salt(u.id))%(2*PER)!==0;t.zoom=zoom;t.act=act;t.hp=u.hp;t.cds=u.cd?.reduce((n,v)=>n+(v>0),0)}if(due||!t.far||u.type==='hero')scan(u,t,time,hz,!due,light);
   // 公共战绩按秒独立于视野、距离和轻量帧更新，只允许七个汇总数值通过。
   if(u.matchStats&&u.type==='hero'&&!u.clone&&!u.isClone&&!u.spiritOwner&&!u.dvaBomb&&!u.tentacle&&!u.summoned&&(t.scoreAt!==Math.floor(time)||g.state==='ended')){
    t.scoreAt=Math.floor(time);
    const {damage,taken,heal,tower,wards,cleared,worth}=u.matchStats;
    set(t,'matchStats',JSON.stringify({damage:Math.round(damage),taken:Math.round(taken),heal:Math.round(heal),tower:Math.round(tower),wards,cleared,worth}))
   }
   // 阵亡英雄留下的特效（劫死后印记照样引爆）：看不见他的人也要能看到
   if(due&&u.type==='hero'&&u.v22State?.fx)set(t,'fallenFx',!(u.hp>0)||u.death>0?enc(u.v22State.fx,2):'0')}
  for(const id of table.keys())if(!live.has(id))table.delete(id);
  const shots=[];for(const p of g.shots){if(!(p.life>0))continue;if(!p._net){p._net=++shotId;const o={};for(const k in p)if(!['x','y','life','event','hits','_net','distance','waitRemaining','basic','loan'].includes(k)&&!SKIP_DEEP.has(k)&&p[k]!==undefined&&typeof p[k]!=='function')o[k]=p[k];o.basic=!!p.basic;shotTable.set(p._net,{born:seq,text:enc(o,1),px:p.x,py:p.y,dyn:'',motion:null,lastMotion:0})}
   const t=shotTable.get(p._net);const proxy={id:p._net,x:p.x,y:p.y,renderPreviousX:t.px+(p.x-t.px),renderPreviousY:p.y,angle:0};
   const k=1/hz,dir=p.target?Math.atan2(p.target.y-p.y,p.target.x-p.x):Math.atan2(p.dy||0,p.dx||0),moving=!(p.waitRemaining>0)&&(p.target||p.dx||p.dy)&&!g.mechanics.temporal?.frozenProjectile?.(p),sp=moving?p.speed||0:0;proxy.renderPreviousX=p.x-Math.cos(dir)*sp*k;proxy.renderPreviousY=p.y-Math.sin(dir)*sp*k;proxy._net=p._net;proxy.angle=dir;motion(t,proxy,time,hz);t.seen=seq;t.x=p.x;t.y=p.y;t.team=p.source?.team;t.wait=p.waitRemaining>0?1:0;shots.push([p._net,t])}
  for(const [id,t]of shotTable)if(t.seen!==seq)shotTable.delete(id);
  const newFx=[],newFloat=[];for(const f of g.fx)if(!f._sent){f._sent=true;const {_sent,source,...o}=f;newFx.push({x:f.x,y:f.y,text:both(enc(source?{...o,source}:o,1))})}
  for(const f of g.floating)if(!f._sent){f._sent=true;const {_sent,goldOwner,goldAmount,createdAt,...o}=f;newFloat.push({x:f.x,y:f.y,own:goldOwner,text:both(enc(o,1))})}
  const areas=enc(g.mechanics.areas().map(a=>({kind:a.kind,x:a.x,y:a.y,radius:a.radius,startAt:a.startAt,activateAt:a.activateAt,until:a.until,source:a.source})),1);if(areas!==lastAreas){lastAreas=areas;areasAt=seq}
  const ms=g.modeRuntime.exportState(),mode=g.selectedMode==='ARAM'?enc({relics:ms.relics,walls:ms.walls.filter(w=>w.kind==='rubble')},1):'null';if(mode!==lastMode){lastMode=mode;modeAt=seq}
  if(seq%(10*PER)===1){const camps=enc((g.jungle?.camps?.()||[]).map(c=>({x:c.x,y:c.y,kind:c.kind,phase:c.phase,campId:c.campId,campTerrainType:c.campTerrainType,alive:c.alive,nextSpawn:c.nextSpawn})),1);if(camps!==lastCamps){lastCamps=camps;campsAt=seq}}
  const stops=enc((g.mechanics.temporal?.stops?.()||[]).map(({ledgers,event,frozenUnits,...o})=>({...o,ledgers:new Map([...ledgers||[]].map(([k,l])=>[k,{target:l.target,totalPendingHPDamage:Math.round(l.totalPendingHPDamage||0),totalAppliedHealing:Math.round(l.totalAppliedHealing||0)}]))})),1);if(stops!==lastStops){lastStops=stops;stopsAt=seq}
  const net=g.itemEffects?.netFx,item=enc(net?{blessings:net.blessings.map(b=>({x:b.x,y:b.y,start:b.start,at:b.at,p:{radius:b.p.radius}})),bolts:net.bolts}:{},1);if(item!==lastItem){lastItem=item;itemAt=seq}
  const kills=JSON.stringify(g.kills);if(kills!==lastKills){lastKills=kills;killsAt=seq}
  const feed=[];for(const f of g.feed)if(!f._sent){f._sent=true;feed.push(both(JSON.stringify({text:f.text,color:f.color})))}
  // 技能期间整个人消失的敌人（劫 R、易大师 Q）：刚才看得见就继续发，玩家端照单机的规则只画留下的特效、不画人
  const vis=[new Set,new Set];for(const team of [0,1]){const eye=units.find(u=>u.type==='hero'&&u.team===team);if(!eye)continue;for(const u of units){const t=table.get(u.id);if(u.team===team||(!t.due&&u.type!=='hero'?t.vis[team]&&g.alive(u):t.vis[team]=!!(u.dvaBomb&&g.mechanics.v11?.bombVisible?.(eye,u)||g.visibleTo(eye,u)||u.type==='hero'&&t.vis[team]&&g.alive(u)&&g.mechanics.blurred?.(u))))vis[team].add(u.id)}}
  const evs=events.splice(0);const frame={seq,time,units,shots,newFx,newFloat,feed,vis,evs};return frame}
 const client=()=>({names:0,known:new Map,shots:new Set,seq:0,areas:0,mode:0,camps:0,kills:0,stops:0,item:0});
 /** 某位玩家这一次要收到的消息（JSON 文本） */
 function message(c,frame,{team,unitId,texts=[]}){
  const me=live.get(unitId),near=o=>!me||(o.x-me.x)**2+(o.y-me.y)**2<NEAR*NEAR,parts=[],U=[],M=[],gone=[],hide=[],show=[];
  for(const u of frame.units){const t=table.get(u.id);let k=c.known.get(u.id);const seen=frame.vis[team].has(u.id);
   const solid=SOLID.has(u.type);if(!seen&&!solid){if(k?.vis){k.vis=false;hide.push(J(u.id))}if(u.type==='hero'&&!u.clone&&!u.spiritOwner){if(!k)c.known.set(u.id,k={v:0,p:0,m:0,vis:false});if(t.lastPub>k.p){let s='';for(const f of t.fields.values())if(f.pub&&f.n>k.p)s+=','+f.id+','+f.v;if(s)U.push('['+J(u.id)+s+']');k.p=frame.seq}}continue}
   const first=!k;if(first)c.known.set(u.id,k={v:0,p:0,m:0,vis:false});const appear=seen&&!k.vis;if(appear){k.vis=true;show.push(J(u.id))}else if(!seen&&k.vis){k.vis=false;hide.push(J(u.id))}
   if(!appear&&!first&&u.type!=="hero"&&!near(u)&&(frame.seq+salt(u.id))%FAR)continue;
   if(t.last>k.v){let s='';for(const f of t.fields.values())if(f.n>k.v&&(!f.priv||u.id===unitId))s+=','+f.id+','+f.v;if(s)U.push('['+J(u.id)+s+']');k.v=k.p=frame.seq}
   if(t.lastMotion>k.m||appear||!k.m){M.push(t.motion.s);if(t.motion.n!==frame.seq)M[M.length-1]=motionAt(t.motion,frame.time,u.id);k.m=frame.seq}}
  for(const id of c.known.keys())if(!live.has(id)){gone.push(J(id));c.known.delete(id)}
  const S=[],SM=[],SX=[],alive=new Set;for(const [id,t]of frame.shots){if(!near(t))continue;alive.add(id);if(!c.shots.has(id)){c.shots.add(id);S.push('['+id+','+t.text+']');SM.push(motionAt(t.motion,frame.time,id))}else if(t.motion.n===frame.seq)SM.push(t.motion.s)}
  for(const id of c.shots)if(!alive.has(id)){c.shots.delete(id);SX.push(id)}
  if(c.names<nameList.length){parts.push('"n":'+JSON.stringify(nameList.slice(c.names)));c.names=nameList.length}
  if(U.length)parts.push('"u":['+U.join(',')+']');if(M.length)parts.push('"m":['+M.join(',')+']');if(show.length)parts.push('"v":['+show+']');if(hide.length)parts.push('"h":['+hide+']');if(gone.length)parts.push('"x":['+gone+']');
  c.fast=[frame.time,M,SM];// 直连时另走一条不等重传的通道，见 browser-host.mjs
  if(S.length)parts.push('"s":['+S.join(',')+']');if(SM.length)parts.push('"sm":['+SM.join(',')+']');if(SX.length)parts.push('"sx":['+SX+']');
  const fx=frame.newFx.filter(near).map(f=>f.text[team]);if(fx.length)parts.push('"f":['+fx+']');const fl=frame.newFloat.filter(f=>near(f)&&(f.own===undefined||live.get(f.own)?.team===team)).map(f=>f.text[team]);if(fl.length)parts.push('"l":['+fl+']');
  const ev=[];for(const e of frame.evs){const s=live.get(e.sourceId),t=live.get(e.targetId);if(!(e.sourceId===unitId||e.targetId===unitId)){if(e.type==='DamageApplied'&&s?.type!=='hero'&&s?.type!=='tower'&&t?.type!=='hero')continue;if(e.type==='AttackStarted'&&s?.type!=='hero'&&s?.type!=='tower')continue;if(e.type==='UnitKilled'&&t?.type==='minion')continue;const at=s||t;if(!at||!near(at)&&!['tower','nexus','inhibitor'].includes(t?.type)||s&&!frame.vis[team].has(s.id)&&t&&!frame.vis[team].has(t.id))continue}
   let o='';for(const k in e)if(!DROP_EVENT.has(k)&&e[k]!=null&&e[k]!==false)o+=','+JSON.stringify(k)+':'+enc(e[k],3);if(e.type==='AbilityInterrupted')o+=',"abilityInstanceId":'+enc(e.abilityInstanceId);ev.push('{"type":"'+e.type+'","s":'+J(e.sourceId??null)+',"t":'+J(e.targetId??null)+o+'}')}
  if(ev.length)parts.push('"e":['+ev+']');if(frame.feed.length)parts.push('"d":['+frame.feed.map(f=>f[team])+']');if(texts.length)parts.push('"t":'+JSON.stringify(texts));
  if(areasAt>c.areas){parts.push('"a":'+lastAreas);c.areas=frame.seq}if(modeAt>c.mode){parts.push('"o":'+lastMode);c.mode=frame.seq}if(campsAt>c.camps){parts.push('"j":'+lastCamps);c.camps=frame.seq}if(stopsAt>c.stops){parts.push('"z":'+lastStops);c.stops=frame.seq}if(itemAt>c.item){parts.push('"i":'+lastItem);c.item=frame.seq}if(killsAt>c.kills){parts.push('"k":'+lastKills);c.kills=frame.seq}
  return '{"T":'+r3(frame.time)+(parts.length?','+parts.join(','):'')+'}'}
 function motionAt(m,time,id){const dt=time-m.t;return '['+J(id)+','+r1(m.x+m.vx*dt)+','+r1(m.y+m.vy*dt)+','+Math.round(m.vx)+','+Math.round(m.vy)+','+r2(m.a)+']'}
 return{capture,message,client,table,names:nameList};
}
/* 位置再单独发一份，走不等重传的通道：网络丢了一个包时，后面的位置不用排队等它，画面不会停。
 * 每次都发，没有人转向时也报一声“对局走到哪了”；顺带重发上一次的，单独丢一包就补得回来。
 * 每包不超过约 1100 字节，正好一个网络包。 */
const PACK=1100,rows=(k,a)=>a.length?',"'+k+'":['+a+']':'';
export function packs(fast,last){if(!fast)return null;const body=([time,M,SM])=>'"T":'+r3(time)+rows('m',M)+rows('sm',SM),again=last&&(last[1].length||last[2].length)?',"b":{'+body(last)+'}':'',out=[];let m=[],sm=[],n=0;const cut=()=>{out.push('~{'+body([fast[0],m,sm])+'}');m=[];sm=[];n=0};
 for(const [list,to]of [[fast[1],()=>m],[fast[2],()=>sm]])for(const r of list){if(n+r.length>PACK)cut();to().push(r);n+=r.length+1}cut();if(again){const end=out.length-1;if(out[end].length+again.length<PACK)out[end]=out[end].slice(0,-1)+again+'}';else if(again.length<PACK*1.2)out.push('~{"T":'+r3(fast[0])+again+'}')}return out}
