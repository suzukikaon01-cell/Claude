/* Camps own spawn/respawn state; individual monsters share the combat and terrain resolvers. */
window.createJungleV14=function(env,m){const C=GAME_CONFIG,defs=new Map(MONSTERS_V14.map(x=>[x.id,x])),now=env.time,units=env.units;let camps=new Map,dragons=0,sequence=0,wins=[0,0],order=[];
// 以营地出生时的全场平均英雄等级锁定收益。石甲虫分裂继承母体等级。
const large=new Set(['BLUE_SENTINEL','RED_BRAMBLEBACK','ANCIENT_KRUG','GREATER_MURK_WOLF','CRIMSON_RAPTOR','GROMP','RIFT_SCUTTLER']);
const body=h=>h?.type==='hero'&&h.team<2&&!h.clone&&!h.dvaBomb&&!h.spiritOwner;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const average=()=>{let n=0,sum=0;for(const u of units())if(body(u)){sum+=u.level||1;n++}return sum/(n||1)};
function monsterLevel(){return Math.max(1,Math.min(18,Math.floor(average())))}
function grant(u,source){
 if(!body(source))return;
 const heroes=units().filter(h=>body(h)&&h.team===source.team);
 const comeback=h=>1+Math.min(1,Math.max(0,u.monsterLevel-h.level)*.25);
 // 普通营地归击杀者，史诗目标的范围经验在附近队员间平分。
 const local=u.epic?heroes.filter(h=>h.hp>0&&dist(u,h)<=2000):[source];
 source.gold+=u.gold;
 for(const h of heroes){
  const earned=local.includes(h)?u.xp/local.length:0;
  if(u.teamGold)h.gold+=u.teamGold;
  const xp=(earned+(u.teamXp||0))*((u.teamXp||u.category==='巨龙')?comeback(h):1);
  if(xp>0)env.monsterXp(h,xp);
 }
 if(source.role==='jungle'&&large.has(u.monsterId)){
  const behind=average()-source.level;
  env.monsterXp(source,80+(source.jungleFirstKill?0:150)+(behind>1.5?50*Math.ceil(behind):0));
  source.jungleFirstKill=true;
 }
 if(u.monsterId==='VOIDGRUB'){
  for(const h of heroes)h.grubStacks=Math.min(3,(h.grubStacks||0)+1);
  env.toast?.('虚空巢虫 · 全队攻城强化 '+source.grubStacks+'/3',source.team);
 }
 if(u.monsterId==='RIFT_HERALD'){
  source.heraldEyeUntil=now()+240;
  env.toast?.('获得先锋之眼 · 可在兵线上召唤先锋',source.team);
 }
}
const pits=new Set(['VOIDGRUB','RIFT_HERALD','BARON_NASHOR']);
const isMajor=v=>!!v?.monsterId&&(pits.has(v.monsterId)||v.category==='巨龙')&&!v.summoned&&v.team===2;
function onDamage(s,t,e){
 if(C.gameModeId!=='SR'||!t||!s||!(e.amount>0))return;
 if(t.monsterId&&t.team===2&&body(s)){
  t.engagedAt=now();
  if(isMajor(t)&&s.role==='jungle'){t.junglerHits??=[-1,-1];t.junglerHits[s.team]=now()+3}
  if(t.monsterId==='RIFT_HERALD'&&t.hp>0&&(t.eyeAt??0)<=now()&&
   Math.cos(Math.atan2(s.y-t.y,s.x-t.x)-t.angle)<-.35){
    t.eyeAt=now()+6;env.ring(t.x,t.y,t.radius,'#e382ff',.35);
    m.deal(t,t.maxHp*.12,s,'true',{abilityId:'HERALD_EYE',itemEffect:true});
  }
 }
 if(!['tower','inhibitor','nexus'].includes(t.type)||s.team===t.team||!body(s)||!s.grubStacks||e.abilityId==='VOID_TOUCH'||e.itemEffect||e.runeKey)return;
 // 每位攻击者单独刷新灼烧，反复命中不会叠加同一来源的计时器。
 const marks=t.voidTouches??={},k=s.id;
 marks[k]={until:now()+4,next:marks[k]?.next??now()+.5,damage:[0,4,12,16][s.grubStacks]*(m.isMelee?.(s)??(s.range<=200)?1:.5)};
 if(s.grubStacks===3&&!(s.miteCd>now())){s.miteCd=now()+15;ally(s,'VOIDMITE',t)}
}
function ally(u,id,t){
 const herald=id==='RIFT_HERALD',hp=herald?Math.round(2500+270*(Math.max(9,u.level)-1)):120;
 const v=spawn(id,{x:u.x,y:u.y},{campId:'ALLY_'+u.id,campTerrainType:'SUMMON'},
 {team:u.team,lane:t.lane,hp,maxHp:hp,summoned:true,siege:true,epic:false,gold:0,xp:0,expires:now()+(herald?180:6),goalId:t.id,ownerId:u.id,ability:null});
 v.speed=herald?340:390;v.attack=herald?140:8;v.range=150;v.chargeReady=now()+.5;
 env.ring(v.x,v.y,v.radius+40,'#b682ff',.6);return v;
}
function goal(u){
 return units().filter(b=>b.team===1-u.team&&b.hp>0&&['tower','inhibitor','nexus'].includes(b.type)&&env.open(b)).sort((a,b)=>dist(a,u)-dist(b,u))[0];
}
function summon(u){
 if(!body(u)||u.hp<=0||!(u.heraldEyeUntil>now())||m.core.hardLocked(u)||u.silence>0)return false;
 const t=goal(u);if(!t)return false;
 u.heraldEyeUntil=0;ally(u,'RIFT_HERALD',t);env.toast?.('峡谷先锋已召唤',u.team);return true;
}
function siegeTick(v,dt){
 if(v.expires<=now()){v.hp=0;v.monsterDeathAt=now();v.death=Infinity;return}
 let t=units().find(b=>b.id===v.goalId&&b.hp>0&&env.open(b))||goal(v);
 if(!t||v.stun>0||v.displacement)return;
 v.goalId=t.id;const d=dist(v,t)-(t.radius||0),herald=v.monsterId==='RIFT_HERALD';
 v.angle=Math.atan2(t.y-v.y,t.x-v.x);
 if(herald&&v.chargeReady<=now()&&d<=750&&!v.ram){v.ram=now()+.75;env.ring(t.x,t.y,t.radius+30,'#cb8cff',.75)}
 if(v.ram&&now()<v.ram)return;
 if(d>v.range){v.monsterAnimation='move';env.move(v,t,dt,v.ram?3:1);return}
 if(v.ram||v.attackCd<=0){
  const ram=!!v.ram;v.monsterAnimation='attack';v.attackCd=v.interval;
  if(ram){v.chargeReady=now()+12;v.ram=0;v.hp=Math.max(1,v.hp-v.maxHp*.66);env.ring(t.x,t.y,230,'#c05bff',.45)}
  m.deal(t,ram?3000:v.attack,v,ram?'true':'physical',{basic:true,abilityId:ram?'HERALD_RAM':'SIEGE'});
 }
}
function tickTouch(t){
 for(const k in t.voidTouches){
  const a=t.voidTouches[k],s=units().find(h=>String(h.id)===k);
  if(!s||t.hp<=0||now()>a.until+.02){delete t.voidTouches[k];continue}
  if(now()+1e-6>=a.next){a.next+=.5;m.deal(t,a.damage,s,'true',{itemEffect:true,abilityId:'VOID_TOUCH'});env.ring(t.x,t.y,t.radius+8,'#ba79fc',.2)}
 }
}
// 每队共享一次视野扫描。缓存只用于限频，敌人丢失视野时不向 AI 继续提供其坐标。
let calls=[],nextLook=0;
function resetCalls(){calls=[null,null];nextLook=0}
function inJungle(v,team){
 if(v.team===team||v.role!=='jungle'||!body(v)||v.hp<=0)return false;
 let nearest=Infinity,side=-1;
 for(const c of camps.values())if(c.campTerrainType==='JUNGLE'){
  const d=dist(v,c);if(d<nearest){nearest=d;side=c.team}
 }
 if(side!==team||nearest>2150)return false;
 if(Math.abs(v.x-v.y)<520||Math.abs(v.x+v.y-C.world)<500)return false;
 return v.x>1250&&v.y>1250&&v.x<C.world-1250&&v.y<C.world-1250;
}
function scan(){
 nextLook=now()+.2;
 for(const team of [0,1]){
  const friends=units().filter(h=>body(h)&&h.team===team&&h.hp>0);
  const eye=friends[0],old=calls[team];calls[team]=null;if(!eye)continue;
  const intrusion=units().find(h=>inJungle(h,team)&&env.sees(eye,h));
  const pit=units().find(v=>isMajor(v)&&v.hp>0&&v.junglerHits?.[team]>now()&&friends.some(h=>h.role==='jungle'&&dist(h,v)<1450));
  const target=intrusion||pit;if(!target)continue;
  const reason=intrusion?'defend-jungle':'assist-pit';
  const limit=intrusion?2:target.monsterId==='BARON_NASHOR'||target.monsterId==='ELDER_DRAGON'?4:3;
  const pool=friends.filter(h=>!h.player&&h.hp>=.32*h.maxHp&&!(h.recall>0)&&(intrusion||h.role!=='jungle')&&dist(h,target)<(limit===4?8500:6100));
  pool.sort((a,b)=>dist(a,target)-dist(b,target));
  const responders=pool.slice(0,limit).map(h=>h.id);
  if(pit&&!intrusion)for(const h of friends)if(h.role==='jungle')responders.push(h.id);
  calls[team]={target,reason,responders};
  if(old?.target!==target&&responders.length)env.ring(target.x,target.y,125,intrusion?'#ff985e':'#65f0de',.45);
 }
}
function callFor(u){
 if(C.gameModeId!=='SR'||!camps.size||u.player||u.hp<.3*u.maxHp)return null;
 if(now()>=nextLook)scan();
 const c=calls[u.team];if(!c||!c.responders.includes(u.id)||!(c.target.hp>0))return null;
 if(c.reason==='defend-jungle'&&(!env.sees(u,c.target)||!inJungle(c.target,u.team)))return null;
 if(c.reason==='assist-pit'&&!(c.target.junglerHits?.[u.team]>now()))return null;
 return c;
}
function objective(u){
 if(C.gameModeId!=='SR'||u.role!=='jungle'||u.hp<u.maxHp*.6||u.level<4)return null;
 // 打野只会去检查已到刷新时间的资源点，普通野怪不抢占正在打的目标。
 let best=null,d=Infinity;
 for(const t of units())if(isMajor(t)&&t.hp>0){
  let gap=dist(t,u);if(gap>=d||gap>4700)continue;
  if(t.monsterId==='BARON_NASHOR'&&u.level<10)continue;
  if(t.monsterId==='ELDER_DRAGON'&&u.level<9)continue;
  if(!env.sees(u,t)&&gap<850)continue;
  best=t;d=gap;
 }
 return best;
}
function legal(p,r){return C.map.nearestLegal?.(p,r)||p}function spawn(id,p,camp,extra={}){let d=defs.get(id),q=legal(p,d.radius);if(!q||env.blocked(q.x,q.y,d.radius))throw Error('Illegal monster spawn '+id);
let level=extra.monsterLevel||monsterLevel(),min=id==='VOIDGRUB'?7:id==='RIFT_HERALD'?9:id==='BARON_NASHOR'?11:d.category==='巨龙'?6:1;
level=Math.max(level,min);
const growth=Math.min(1,(level-1)/11);
let hp=Math.round(d.hp*(1+.07*(Math.min(12,level)-1))),attack=d.attack*(1+.05*(Math.min(12,level)-1));
let xp=camp.campTerrainType==='JUNGLE'||id==='RIFT_SCUTTLER'?d.xp*(1+.5*growth):d.xp;
let gold=id==='RIFT_SCUTTLER'?Math.round(d.gold+66*growth):d.gold;
if(d.category==='巨龙'&&id!=='ELDER_DRAGON')xp=160+(level-6)*20;
let u={...d,...q,hp,attack,xp,gold,monsterLevel:level,type:'monster',monsterId:id,id:env.nextId(),kind:id==='BLUE_SENTINEL'?'blue':id==='RED_BRAMBLEBACK'?'red':id,team:2,lane:1,home:{...q},maxHp:hp,attackCd:0,death:0,respawn:Infinity,angle:0,visualScale:1,campId:camp.campId,epic:['史诗','巨龙'].includes(d.category),abilityNext:now()+d.abilityCooldown,monsterAnimation:'idle',monsterBornAt:now(),...extra};units().push(u);return u}
function types(c){if(c.kind==='void'){if(now()>=1200)return['BARON_NASHOR'];if(now()>=900)return['RIFT_HERALD'];return['VOIDGRUB','VOIDGRUB','VOIDGRUB']}if(c.kind==='colossus')return['RIFT_COLOSSUS'];if(c.kind==='dragon')return[Math.max(...wins)>=4?'ELDER_DRAGON':['INFERNAL_DRAKE','MOUNTAIN_DRAKE','OCEAN_DRAKE','CLOUD_DRAKE','HEXTECH_DRAKE','CHEMTECH_DRAKE'][order[Math.min(dragons,2)]??0]];return c.monsterPositions.map(p=>p.type)}
function spawnCamp(c){
 if(c.kind==='dragon'&&!order.length){
  // Keep dragon rolls off the combat random stream.
  let seed=env.seed?.()||143;order=[0,1,2,3,4,5];
  for(let i=5;i>0;i--){seed=seed*48271%2147483647;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]]}
 }if(c.kind==='colossus'&&c.sites){let s=c.sites[(c.siteIndex||0)%c.sites.length];c.x=s.x;c.y=s.y;c.spawnPosition={...s};env.toast?.('渊核巨像在'+((c.siteIndex||0)%2?'下':'上')+'半区河道祭坛苏醒')}let t=types(c);for(let [i,id]of t.entries()){let p=c.monsterPositions[i]||{x:c.x+Math.cos(i*2.1)*i*120,y:c.y+Math.sin(i*2.1)*i*120};spawn(id,p,c)}c.orphanAt=0;delete c.lockEnd;c.alive=true;c.spawnedAt=now();c.phase=t[0]}
function reset(){
 camps.clear();dragons=0;sequence=0;wins=[0,0];order=[];resetCalls();
 if(C.gameModeId!=='SR')return;
 for(let c of C.map.camps||[])camps.set(c.campId,{...c,nextSpawn:c.firstSpawn,alive:false});
}
// Phase deadlines are absolute match times, even if the team leaves the pit untouched.
function schedule(c){
 c.alive=false;
 if(c.kind==='void'&&c.phase!=='BARON_NASHOR')c.nextSpawn=c.phase==='RIFT_HERALD'?1200:900;
 else if(c.kind==='dragon'&&Math.max(...wins)>=4)c.nextSpawn=now()+360;
 else if(c.kind==='scuttle'){
   c.nextSpawn=Infinity;
   const rivers=[...camps.values()].filter(v=>v.kind==='scuttle');
   if(rivers.every(v=>!v.alive))rivers[(sequence++)%rivers.length].nextSpawn=now()+c.respawnTime;
 }else c.nextSpawn=now()+c.respawnTime;
}
function refreshCamps(){
 const T=now();
 for(const c of camps.values()){
   if(c.alive){
     const deadline=c.kind!=='void'?Infinity:c.phase==='VOIDGRUB'?900:c.phase==='RIFT_HERALD'?1200:Infinity;
     if(c.kind==='void'&&T>=deadline-15&&!c.lockEnd){
       const busy=units().some(v=>v.campId===c.campId&&v.hp>0&&T-(v.engagedAt??-99)<5);
       c.lockEnd=deadline-(busy?5:15);
     }
     if(c.campTerrainType==='JUNGLE'&&c.orphanAt){
       const rest=units().filter(v=>v.campId===c.campId&&v.hp>0);
       if(rest.some(v=>T-(v.engagedAt??-99)<1))c.orphanAt=T+10;
       if(T>=c.orphanAt)for(const v of rest){v.hp=0;v.death=Infinity;v.monsterDeathAt=T}
     }
     if(T>=(c.lockEnd??deadline)){
       // Despawns pay no kill, gold, XP or buff.
       for(const v of units())if(v.campId===c.campId&&v.hp>0){v.hp=0;v.death=Infinity;v.monsterDeathAt=T}
       c.alive=false;c.nextSpawn=deadline;
     }else if(!units().some(v=>v.campId===c.campId&&v.hp>0&&!v.summoned))schedule(c);
   }
   if(!c.alive&&T>=c.nextSpawn)spawnCamp(c);
 }
}
function onDeath(u,source){if(!u.monsterId)return;u.monsterDeathAt=now();u.monsterAnimation='death';u.death=Infinity;let c=camps.get(u.campId);if(!c)return;if(c.campTerrainType==='JUNGLE'&&large.has(u.monsterId))c.orphanAt=now()+10;if(u.monsterId==='ANCIENT_KRUG'||u.monsterId==='KRUG'){
   const n=u.monsterId==='ANCIENT_KRUG'?4:2;
   for(let i=0;i<n;i++)spawn('MINI_KRUG',{x:u.x+Math.cos(i*Math.PI*2/n)*54,y:u.y+Math.sin(i*Math.PI*2/n)*54},c,{monsterLevel:u.monsterLevel});
 }
 if(u.summoned)return;
 if(c.kind==='dragon'&&u.monsterId!=='ELDER_DRAGON'){dragons++;if(source?.team<2)wins[source.team]++;if(source?.team<2)for(let h of units().filter(v=>v.type==='hero'&&v.team===source.team)){h.dragonStacks=(h.dragonStacks||0)+1;h.dragonBuffUntil=now()+120}if(dragons===2&&window.ElementalTerrainManager)ElementalTerrainManager.apply(types(c)[0].split('_')[0]);}if(u.monsterId==='RIFT_COLOSSUS'){c.siteIndex=(c.siteIndex||0)+1;for(let v of units())if(v.monsterId==='RIFT_SHARD'&&v.campId===c.campId&&v.hp>0){v.hp=0;v.monsterDeathAt=now();v.death=Infinity}if(source?.team<2){for(let h of units().filter(v=>v.type==='hero'&&v.team===source.team))h.colossusBuffUntil=now()+150;env.toast?.('我方获得「渊核庇护」：受到伤害 -12%（真伤除外），攻城 +25%（150 秒）',source.team);env.toast?.('敌方获得了「渊核庇护」',1-source.team)}}
 if(u.monsterId==='BARON_NASHOR'&&source?.team<2)for(let h of units().filter(v=>v.type==='hero'&&v.team===source.team))h.baronBuffUntil=now()+180;
 if(!units().some(v=>v!==u&&v.campId===u.campId&&v.hp>0&&!v.summoned))schedule(c);
}
function tick(dt){if(C.gameModeId!=='SR')return;refreshCamps();for(let u of units()){
 if(u.voidTouches)tickTouch(u);
 if(!(u.hp>0))continue;
 if(u.heraldEyeUntil>now()&&!u.player&&(now()+5>=u.heraldEyeUntil||units().some(b=>b.type==='tower'&&b.hp>0&&b.team!==u.team&&dist(u,b)<1550&&env.open(b))))summon(u);
 if(u.siege){siegeTick(u,dt);continue}
 if(!u.monsterId||!(u.hp>0)||m.temporal.isFrozen(u))continue;let t=u.lastAttacker;if(t&&(!(t.hp>0)||Math.hypot(t.x-u.home.x,t.y-u.home.y)>u.leash))u.lastAttacker=null;if(!u.lastAttacker){let target=m.nearest(u,u.aggroRange,t=>t.type==='hero'&&t.team<2&&t.hp>0&&C.map.lineOfSight(u,t));if(target)u.lastAttacker=target}t=u.lastAttacker;u.monsterAnimation=t?'attack':Math.hypot(u.x-u.home.x,u.y-u.home.y)>10?'move':'idle';if(t&&u.ability&&u.abilityNext<=now()){u.abilityNext=now()+u.abilityCooldown;u.monsterAbility={start:now(),at:now()+.65,until:now()+1.1,x:t.x,y:t.y,radius:u.abilityRadius};env.ring(t.x,t.y,u.abilityRadius,u.color,.65)}// V18 渊核巨像二阶段：生命低于 50% 时召唤 2 个碎晶，技能冷却缩短 40%，砸地附带自身周围脉冲。
if(u.monsterId==='RIFT_COLOSSUS'&&!u.phase2&&u.hp<u.maxHp*.5){u.phase2=true;u.abilityCooldown*=.6;let c=camps.get(u.campId);for(let i=0;i<2;i++)spawn('RIFT_SHARD',{x:u.x+Math.cos(i*Math.PI+.6)*260,y:u.y+Math.sin(i*Math.PI+.6)*260},c||{campId:u.campId},{expires:now()+25,summoned:true});env.ring(u.x,u.y,u.radius+260,'#7ef2e2',.8)}
let a=u.monsterAbility;if(a&&!a.applied&&a.at<=now()){a.applied=true;if(u.ability==='VOID_SWARM'){let c=camps.get(u.campId);for(let i=0;i<3;i++)spawn('VOIDMITE',{x:u.x+Math.cos(i*2.1)*100,y:u.y+Math.sin(i*2.1)*100},c,{expires:now()+12,summoned:true})}else for(let v of m.nearby(a,a.radius,v=>v.team<2&&v.hp>0&&['hero','minion'].includes(v.type)))m.deal(v,u.abilityDamage,u,u.ability==='RIFT_CHARGE'?'physical':'magic',{abilityId:u.ability});if(u.ability==='ABYSS_SLAM'&&u.phase2)for(let v of m.nearby(u,u.radius+260,v=>v.team<2&&v.hp>0&&['hero','minion'].includes(v.type)))m.deal(v,u.abilityDamage*.5,u,'magic',{abilityId:'ABYSS_PULSE'});if(u.ability==='RIFT_CHARGE'&&t)m.core.startDisplacement(u,{x:t.x,y:t.y},{type:'DASH',duration:.4,source:u})}if(u.expires<=now()){u.hp=0;u.monsterDeathAt=now();u.death=Infinity}}
}
return{reset,tick,onDeath,spawn,onDamage,grant,isMajor,summon,callFor,objective,definitions:defs,camps:()=>[...camps.values()],exportState:()=>({camps:[...camps],dragons,sequence,wins,order}),restore(s){camps=new Map(s?.camps||[]);dragons=s?.dragons||0;sequence=s?.sequence||0;wins=s?.wins||[0,0];order=s?.order||[0,1,2];resetCalls()}};
};
