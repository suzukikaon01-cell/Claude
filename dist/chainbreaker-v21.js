/* V21 锁链战士（近战法术战士，原创角色：挣脱青铜枷锁的流放者，青绿色灵魂锁链）。
 * 玩法与数值按玩家给的资料表设定；基础属性按资料表（生命 525、每级 +115，不套用统一血量档位）；技能距离按联盟技能比例 lolSkillScale 换算，近战普攻距离见 lol-feel-v21.js（端游塞拉斯 175 换算成 185）、移速 218。
 * 被动 枷锁余震：每施放一个技能获得 1 层（最多 3 层，4 秒）；有层数时攻速 +125%，普攻消耗 1 层并在身边挥舞锁链。
 * Q 交叉链鞭：无前摇，选取一个落点，两条锁链 0.4 秒后落地交叉（伤害+减速），再过 0.6 秒交点爆炸，减速提升 50%。
 * W 汲魂一击：0.1 秒跃向近处的敌人造成伤害；命中英雄时回复生命（生命低于 40% 时翻倍）并立即对其普攻一次。
 * E 挣断枷锁：一段位移，二段甩出锁链，命中眩晕，突进抵达后击飞。
 * R 窃魂枷锁：用锁链锁住一名敌方英雄，夺取对方的大招（90 秒内可施放一次，等级按自己的 R 等级）；
 *   同一目标内置冷却为原大招的 200%，可缩减至 100%（最少 40 秒）；纯 AD 伤害按额外或总攻击力分别计入 40% / 60% 法强。 */
(()=>{'use strict';
const ID='chainbreaker',NAME='塞拉斯',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const z=v=>Math.round(v*(C.lolSkillScale??.65)/.65);// 技能距离：下面写的是地图比例 ×0.65 的数值，再换算成联盟技能比例
const P={
 BASE:{hp_base:525,hp_growth:115,mana_base:280,mana_growth:70,ad_base:61,ad_growth:3,armor_base:27,armor_growth:4,mr_base:32,mr_growth:1.75,as_base:.645,as_ratio:.645,as_growth:.035,move_speed:218,attack_range:125,is_ranged:0,hero_name:NAME},
 P:{max_charges:3,duration:4,bonus_as:1.25,radius:z(195),ad_ratio:1.3,ap_ratio:.3,minion_ad_ratio:.4,minion_ap_ratio:.2,minion_execute:25},
 Q:{windup:0,cooldown:[9,8,7,6,5],mana:55,range:z(505),width:z(70),spread:z(110),damage:[40,70,100,130,160],ap_ratio:.4,slow:[.15,.2,.25,.3,.35],slow_duration:1.5,land:.4,delay:.6,radius:z(58.5),blast:[80,140,200,260,320],blast_ap:.8,blast_slow_mult:1.5,blast_pve_ratio:.35},
 W:{cooldown:[12,10,8,6,5],mana:[50,60,70,80,90],range:z(260),leap_time:.1,damage:[75,125,175,225,275],ap_ratio:.9,heal:[30,60,90,120,150],heal_ap:.5,low_hp:.4,low_hp_mult:2},
 E:{cooldown:[12,11,10,9,8],mana:[55,60,65,70,75],dash:z(260),dash_time:.276/* 端游冲刺速度 1450 */,cast2:.25,recast:3.5,range:z(425),speed:z(1350),width:z(60),damage:[80,130,180,230,280],ap_ratio:.8,stun:.5,knockup:.5,pull_time:.2},
 R:{cooldown:[80,55,30],mana:75,range:z(620),chain_speed:z(2200),hold:90,lockout_mult:2,lockout_floor:1,lockout_min:40,ap_to_bonus_ad:.4,ap_to_total_ad:.6}
};
C.heroParams[ID]=P;
const skill=o=>({maxRank:5,windup:0,recovery:0,damageType:'magic',heroOnly:false,...o});
const R_SKILL={key:'R',name:'窃魂枷锁',icon:'窃',target:'unit',heroOnly:true,range:P.R.range,cd:P.R.cooldown,mana:P.R.mana,damage:null,maxRank:3,windup:.25,recovery:0,damageType:'magic',
 desc:'向 '+P.R.range+' 码内一名敌方英雄甩出锁链，夺取对方的大招：90 秒内可施放一次，效果与原大招相同，技能等级按自己的 R 等级计算；施放后进入本技能冷却（80/55/30 秒）。同一目标的窃取间隔为所借大招基础冷却的 200%，享受自身冷却缩减，最低 100% 且不少于 40 秒。敌方'+NAME+'只有持有外来大招时才能被窃取。纯攻击力收益的伤害每 100% 额外攻击力加成附加 '+P.R.ap_to_bonus_ad*100+'% 法强，每 100% 总攻击力加成附加 '+P.R.ap_to_total_ad*100+'% 法强。自带法强加成的大招不重复转化。'};
C.heroes[ID]={name:NAME,title:'挣脱枷锁的流放者',role:'近战法术战士',tagline:'锁链牵制 · 汲魂续航 · 窃取大招',primaryRole:'FIGHTER',secondaryRole:'MAGE',color:'#3fd1b0',resourceType:'MANA',
 stats:{hp:P.BASE.hp_base,mana:P.BASE.mana_base,attack:P.BASE.ad_base,ap:0,armor:P.BASE.armor_base,mr:P.BASE.mr_base,baseAS:P.BASE.as_base,asRatio:P.BASE.as_ratio,speed:P.BASE.move_speed,range:P.BASE.attack_range,hpRegen:9,manaRegen:7,
  growth:{hp:P.BASE.hp_growth,mana:P.BASE.mana_growth,attack:P.BASE.ad_growth,armor:P.BASE.armor_growth,mr:P.BASE.mr_growth,as:P.BASE.as_growth,hpRegen:.9,manaRegen:.8}},
 passive:{name:'枷锁余震',desc:'每施放一个技能获得 1 层余震（最多 3 层，4 秒内未再施放则清空）。有余震时攻击速度 +125%；借用大招或变身期间同样生效。每次普攻命中消耗 1 层，在身边 '+P.P.radius+' 码挥舞锁链：对敌方英雄和野怪造成 130%攻击力+30%AP 魔法伤害，对其他小兵造成 40%攻击力+20%AP，并直接斩杀生命低于 25 的小兵。',params:P.P},
 skills:[
  skill({key:'Q',name:'交叉链鞭',icon:'鞭',target:'area',windup:P.Q.windup,range:P.Q.range,radius:P.Q.radius,width:P.Q.width,cd:P.Q.cooldown,mana:P.Q.mana,damage:P.Q.damage,apRatio:P.Q.ap_ratio,
   desc:'锁链落地前不能移动或使用其他技能。选取 '+P.Q.range+' 码内的一个落点，'+(P.Q.windup?'前摇 '+P.Q.windup+' 秒后':'无前摇，')+'两条锁链从身体两侧笔直甩出，'+P.Q.land+' 秒后落地并在落点交叉：锁链压到的敌人受到 40/70/100/130/160+40%AP 魔法伤害，并减速 15/20/25/30/35%，持续 1.5 秒。锁链落地时显示爆炸范围，'+P.Q.delay+' 秒后交叉点爆炸（'+P.Q.radius+' 码），造成 80/140/200/260/320+80%AP 魔法伤害（对小兵和野怪 35%），被炸到的敌人减速提升 50%。'}),
  skill({key:'W',name:'汲魂一击',icon:'汲',target:'unit',range:P.W.range,cd:P.W.cooldown,mana:P.W.mana,damage:P.W.damage,apRatio:P.W.ap_ratio,heroOnly:false,
   desc:'迅速跃向 '+P.W.range+' 码内的一名敌人，造成 75/125/175/225/275+90%AP 魔法伤害。命中敌方英雄时回复 30/60/90/120/150+50%AP 生命（自身生命低于 40% 时回复翻倍），并立即对该英雄普攻一次。'}),
  skill({key:'E',name:'挣断枷锁',icon:'挣',target:'direction',range:P.E.dash,cd:P.E.cooldown,mana:P.E.mana,damage:P.E.damage,apRatio:P.E.ap_ratio,
   desc:`向指定方向冲刺 ${P.E.dash} 码。${P.E.recast} 秒内可再按 E 向前甩出 ${P.E.range} 码锁链（速度 ${P.E.speed} 码/秒）。命中首个敌人造成 80/130/180/230/280+80%AP 魔法伤害并眩晕 ${P.E.stun} 秒。自身用 ${P.E.pull_time} 秒冲向该目标，撞到后再击飞 ${P.E.knockup} 秒；撞上的是敌方英雄时立即对其普攻一次。二段出手后，施放其他技能或受到控制不会打断锁链和拉近，施法者阵亡时结束。`}),
  skill(R_SKILL)]};
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;
(window.ARAM_HERO_BALANCE??={})[ID]={type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};

window.installChainbreaker=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),TAU=Math.PI*2;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const S=u=>u.chainState??={charged:0,charges:0,q:[],w:null,eRecast:0,eChain:null,rChain:null,stolen:null,borrow:null,lockout:{},fx:[]};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.spiritOwner;
 const ccImmune=t=>core.has?.(t,'CC_IMMUNITY')||t.ccImmune>0;
 const anim=(u,kind,extra)=>{S(u).anim={kind,at:now(),...extra}};
 const fx=(u,f)=>{let s=S(u);s.fx.push({start:now(),...f});if(s.fx.length>60)s.fx.splice(0,s.fx.length-60)};
 const segHit=(u,x0,y0,x1,y1,w,t)=>{let dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,along=((t.x-x0)*dx+(t.y-y0)*dy)/L;if(along<0||along>L)return false;return Math.abs((-(t.x-x0)*dy+(t.y-y0)*dx)/L)<=w/2+(t.radius||20)};
 const magic=(u,t,v,e,i,idx)=>m.deal(t,v,u,'magic',{event:e,once:true,hitIndex:idx,abilityId:i});
 const pve=t=>t.type==='minion'||t.type==='monster';
 // W 命中英雄 / E2 撞上英雄后立即对该英雄普攻一次（重置普攻计时，不需要玩家再点）
 function autoAttack(u,t){if(!alive(u)||!alive(t)||t.type!=='hero'||t.team===u.team)return false;m.attackReset(u,'full');return m.attack(u,t,{buffer:false})}
 // ---- 被动：余震层数 ----
 // 层数变化时立即重算属性，攻速加成马上生效（并让当前普攻冷却按新攻速缩短）
 function refreshAS(u,had){let as0=u.attackSpeed||1;m.recalc?.(u);let as1=u.attackSpeed||1;if(u.attackCd>0&&as1!==as0)u.attackCd*=as0/as1}
 function gainCharge(u){let s=S(u),had=charges(u)>0;s.charges=Math.min(P.P.max_charges,(s.charges||0)+1);s.charged=now()+P.P.duration;if(!had)refreshAS(u)}
 function charges(u){let s=S(u);if(s.charged<=now()&&s.charges>0){s.charges=0;refreshAS(u)}return s.charges||0}
 // ---- Q：落点交叉 + 延迟爆炸 ----
 function castQ(u,e,px,py){let q=P.Q,a=Math.atan2(py-u.y,px-u.x),r=Math.max(60,Math.hypot(px-u.x,py-u.y)),tx=u.x+Math.cos(a)*r,ty=u.y+Math.sin(a)*r,nx=-Math.sin(a)*q.spread,ny=Math.cos(a)*q.spread,ext=.3,
   ends=[[u.x+nx,u.y+ny,tx+(tx-u.x-nx)*ext,ty+(ty-u.y-ny)*ext],[u.x-nx,u.y-ny,tx+(tx-u.x+nx)*ext,ty+(ty-u.y+ny)*ext]];
  S(u).q.push({x:tx,y:ty,ends,land:now()+q.land,at:now()+q.land+q.delay,event:e,landed:false});fx(u,{kind:'qguide',ends,life:.16});fx(u,{kind:'scorch',ends,life:q.land+q.delay+.5,land:q.land});fx(u,{kind:'qthrow',ends,life:q.land})}
 // 锁链落地：结算锁链命中伤害与减速，并显示爆炸范围（0.5 秒后爆炸）
 function landQ(u,b){let q=P.Q,hit=new Set,e=b.event;b.landed=true;for(let [x0,y0,x1,y1] of b.ends){fx(u,{kind:'qlash',x0,y0,x1,y1,life:.42});for(let t of units())if(foe(u,t)&&!hit.has(t.id)&&segHit(u,x0,y0,x1,y1,q.width,t)){hit.add(t.id);if(magic(u,t,at(q.damage,u,0)+q.ap_ratio*(u.ap||0),e,0,'q-lash')){core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:0});if(!ccImmune(t))m.slow(t,at(q.slow,u,0),q.slow_duration,u,null,'chain-q')}}}
  fx(u,{kind:'flash',x:b.x,y:b.y,life:.18});fx(u,{kind:'ember',x:b.x,y:b.y,r:q.radius,life:q.delay})}
 function blastQ(u,b){let q=P.Q;fx(u,{kind:'blast',x:b.x,y:b.y,r:q.radius,life:.5});fx(u,{kind:'smoke',x:b.x,y:b.y,r:q.radius,life:.9});for(let t of units()){if(!foe(u,t)||dist(t,b)>q.radius+(t.radius||0))continue;let v=(at(q.blast,u,0)+q.blast_ap*(u.ap||0))*(pve(t)?q.blast_pve_ratio:1);
  if(magic(u,t,v,b.event,0,'q-blast')){core.emit('AbilityHit',u,t,{castId:b.event?.castId,abilityId:0});if(!ccImmune(t))m.slow(t,Math.min(.9,at(q.slow,u,0)*q.blast_slow_mult),q.slow_duration,u,null,'chain-q')}}}
 // ---- W：跃击 + 汲魂 ----
 function castW(u,t,e){let w=P.W;if(!foe(u,t))return false;u.angle=Math.atan2(t.y-u.y,t.x-u.x);let back=Math.atan2(u.y-t.y,u.x-t.x),gap=(t.radius||22)+(u.radius||22),to={x:t.x+Math.cos(back)*gap,y:t.y+Math.sin(back)*gap};
  if(dist(u,t)>gap+5)core.startDisplacement(u,to,{type:'LEAP',duration:w.leap_time,source:u,abilityId:1});S(u).w={t,at:now()+w.leap_time,event:e};fx(u,{kind:'dash',x:u.x,y:u.y,a:u.angle,life:.25});return true}
 function landW(u){let s=S(u),W=s.w,w=P.W;s.w=null;if(!W||!alive(W.t))return;let t=W.t;fx(u,{kind:'slash',x:t.x,y:t.y,a:u.angle||0,life:.35});
  if(magic(u,t,at(w.damage,u,1)+w.ap_ratio*(u.ap||0),W.event,1,'w')){core.emit('AbilityHit',u,t,{castId:W.event?.castId,abilityId:1});if(active(u)?.hero==='illaoi')run(u,active(u),()=>m.illaoi.command(u,t));if(t.type==='hero'){let mult=u.hp<u.maxHp*w.low_hp?w.low_hp_mult:1;m.heal?.(u,(at(w.heal,u,1)+w.heal_ap*(u.ap||0))*mult,u,{event:W.event,abilityId:1});fx(u,{kind:'drain',x:t.x,y:t.y,life:.5});autoAttack(u,t)}}}
 // ---- E：冲刺 / 锁链拉拽 ----
 // 端游：二段有 0.25 秒施法时间，站定后才甩出；这期间被控制就甩不出去
 function windE(u,a,target,e){const s=S(u);s.eRecast=0;s.eWind={at:now()+P.E.cast2,a,target,event:e};u.angle=a;u.castRecovery=Math.max(u.castRecovery||0,P.E.cast2)}
 function stepEWind(u){const s=S(u),w=s.eWind;if(!w)return;if(core.hardLocked(u)||u.silence>0){s.eWind=null;return}if(now()+1e-9<w.at)return;s.eWind=null;const t=w.target;throwE(u,t&&alive(t)&&!(t.untargetable>0)?Math.atan2(t.y-u.y,t.x-u.x):w.a,w.event)}
 function throwE(u,a,e){let s=S(u);s.eRecast=0;u.angle=a;anim(u,'e2');gainCharge(u);s.eChain={x:u.x,y:u.y,a,travel:0,event:e};fx(u,{kind:'throw',x:u.x,y:u.y,life:.15})}
 function stepEChain(u,dt){let s=S(u),c=s.eChain,q=P.E;if(!c)return;let x0=c.x+Math.cos(c.a)*c.travel,y0=c.y+Math.sin(c.a)*c.travel;c.travel=Math.min(q.range,c.travel+q.speed*dt);let x1=c.x+Math.cos(c.a)*c.travel,y1=c.y+Math.sin(c.a)*c.travel;
  let best=null,bd=Infinity;for(let t of units()){if(!foe(u,t)||!segHit(u,x0,y0,x1,y1,q.width,t))continue;let d=Math.hypot(t.x-c.x,t.y-c.y);if(d<bd){bd=d;best=t}}
  if(best){
   s.eChain=null;anim(u,'e2pull');u.angle=Math.atan2(best.y-u.y,best.x-u.x);
   const gap=(best.radius||22)+(u.radius||22),step=Math.max(0,dist(u,best)-gap);
   const to={x:u.x+Math.cos(u.angle)*step,y:u.y+Math.sin(u.angle)*step};
   fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:best.x,y1:best.y,life:q.pull_time+.1,thick:true,pal:'gold'});fx(u,{kind:'flash',x:best.x,y:best.y,life:.16});
   // 链头只结算一次伤害。拉近是已命中技能的后续动作，不再受新施法或控制的位移限制。
   const life=best._life;
   if(magic(u,best,at(q.damage,u,2)+q.ap_ratio*(u.ap||0),c.event,2,'e')){
    core.emit('AbilityHit',u,best,{castId:c.event?.castId,abilityId:2});
    if(foe(u,best)&&best._life===life&&!ccImmune(best))m.control(best,'stun',q.stun,u,{abilityId:2});
    const dash=core.commitDash(u,to,q.pull_time,2);
    if(dash)dash.chainImpact={id:best.id,life}
   }
   return
  }
  fx(u,{kind:'chainHead',x:x1,y:y1,life:.06});if(c.travel>=q.range)s.eChain=null}
 // ---- R：窃取大招 ----
 // ---- R：持有、施法、持续和归还分别由实际动作推进 ----
 const ownR=()=>({...R_SKILL});
 const contexts=new WeakMap();
 const inRole=u=>contexts.get(u)?.loan;
 const active=u=>u.chainState?.borrow;
 const pilot=u=>active(u)?.hero==='dva'&&u.v11State?.form==='pilot';
 const transformed=u=>active(u)?.hero==='claude';
 const peaGun=u=>active(u)?.hero==='peashooter'&&!!u.v22State?.gat;
 const blade=u=>active(u)?.hero==='genji'&&u.genjiState?.bladeUntil>now();
 const stateKeys={yasuo:'championState',masteryi:'championState',sett:'championState',khazix:'championState',
  darius:'v9State',illaoi:'v9State',ana:'v11State',dva:'v11State',zarya:'v11State',dio:'dioState',
  longsword_hunter:'longswordState',herrscher_of_the_void:'hovState',xuefeng:'xuefengState',
  anvil:'anvilState',great_sword:'greatswordState',genji:'genjiState',tracer:'tracerState',
  cassidy:'cassidyState',claude:'claudeState',...Object.fromEntries((C.heroesV22||[]).map(id=>[id,'v22State']))};
 // V22 英雄包共用一套状态（u.v22State），借用时按同一套规则推进
 const v22=u=>{const b=active(u);return b&&m.v22?.is(b.hero)?b:null};
 // 只有当前调用栈使用来源英雄的技能表。实体、装备、受击记录和击杀归属始终是借用者。
 // 转化系数只挂在借来的技能上，英雄的实际攻击力始终保持原值。
 function asOwner(u,fn){
  let ctx=contexts.get(u);if(!ctx)return fn();
  let {loan:b,owner}=ctx,cd=u.cd[3];
  contexts.delete(u);Object.assign(u,owner);u.cd[3]=ctx.cd;
  try{return fn()}finally{
   ctx.cd=u.cd[3];owner.attack=u.attack;owner.skills=u.skills;owner.passive=u.passive;
   if(!b.ended||ctx.detached){contexts.set(u,ctx);enter(u,b,cd)}
  }
 }
 function enter(u,b,cd){
  u.hero=b.hero;u.passive=C.heroes[b.hero].passive;u.skills=b.table;u.cd[3]=cd;

 }
 function run(u,b,fn){
  if(!b||inRole(u)===b)return fn();
  if(inRole(u))return asOwner(u,()=>run(u,b,fn));
  let ctx={loan:b,detached:b.ended,owner:{hero:u.hero,skills:u.skills,passive:u.passive,attack:u.attack},cd:u.cd[3]};
  if(ctx.detached&&b.hero==='zero'){
   Object.assign(ctx.owner,{entropy:u.entropy,evolutions:u.evolutions});
   u.entropy=b.variant.entropy;u.evolutions=[b.variant.splash,false,false,b.variant.evolved]
  }
  contexts.set(u,ctx);enter(u,b,b.nativeCd);
  try{return fn()}finally{
   if(contexts.get(u)===ctx){
    b.nativeCd=u.cd[3];u.cd[3]=ctx.cd;Object.assign(u,ctx.owner);contexts.delete(u);
   }
  }
 }
 function delegate(u,key,...args){
  let b=active(u),f=m.heroHooks[b?.hero]?.[key];
  if(f)return run(u,b,()=>f(u,...args));
 }
 function lockedOut(u,t){return (S(u).lockout[t.id]||0)>now()}
 function castR(u,t,e){
  if(!canSteal(u,t))return false;
  S(u).rChain={t,life:t._life,travel:0,event:e};return true
 }
 function stepRChain(u,dt){
  let s=S(u),c=s.rChain;if(!c)return;
  if(!alive(c.t)||c.t._life!==c.life){s.rChain=null;return}
  c.travel+=P.R.chain_speed*dt;if(c.travel<dist(u,c.t))return;
  s.rChain=null;steal(u,c.t)
 }
 // 只抄影响 R 的数值和变体，不引用敌人的可变状态、目标、计时器或召唤物。
 function snapshot(t,src){
  if(t.hero===ID)return {...(t.chainState.stolen||active(t)).variant};
  switch(src){
   case 'khazix':return {evolved:!!(t.championState?.evolutions?.[3]||t.evolutions?.[3])};
   case 'zero':return {entropy:t.entropy||0,evolved:!!t.evolutions?.[3],splash:!!t.evolutions?.[0]};
   case 'zarya':return {energy:t.v11State?.energy||0};
   case 'longsword_hunter':return {level:t.longswordState?.level||0};
   case 'herrscher_of_the_void':return {fragments:t.hovState?.fragments||0,enhanced:(t.hovState?.earned||0)>(t.hovState?.consumed||0)};
   case 'claude':return {form:t.claudeState?.form,energy:t.energy||0};
   default:return {};
  }
 }
 // 镜像只提供当前持有的外来大招。拒绝过期、空手与指向自身的递归来源。
 function sourceOf(t){
  if(t?.hero!==ID)return t?.hero;
  const b=t.chainState?.stolen||t.chainState?.borrow;
  if(!b||b.ended||b.hero===ID||t.chainState.stolen===b&&b.until<=now())return null;
  return b.hero
 }
 function canSteal(u,t){
  return t?.type==='hero'&&foe(u,t)&&!!sourceOf(t)&&!lockedOut(u,t)
 }
 function lockDuration(u,src){
  const base=at(C.heroes[src].skills[3].cd,u,3)||0;
  // 按本次窃取所用的 R 等级和技能急速结算，保留短冷却技能的 40 秒下限。
  return Math.max(P.R.lockout_min,base*P.R.lockout_floor,m.adjustCooldown(u,3,base*P.R.lockout_mult))
 }
 // 来源技能可能单独定义每段伤害。按该大招实际使用的系数判断，排除混合加成。
 function configureLoanDamage(skill,src){
  const r=C.heroParams[src]?.R||{};
  const positive=x=>Array.isArray(x)?x.some(positive):typeof x==='number'&&x>0;
  const uses=re=>Object.keys(r).some(k=>re.test(k)&&positive(r[k]));
  if(positive(skill.apRatio)||uses(/(?:^|_)ap(?:_|$)/))return;
  // 诺手配置兼容旧字段，实际处决按额外 AD；同步通用预览使用的系数。
  if(src==='darius'&&r.bonus_ad_ratio!=null){skill.adRatio=0;skill.bonusAdRatio=r.bonus_ad_ratio}
  if(['anvil','great_sword','cassidy','tracer'].includes(src)){
   skill.adRatio=r.ad_ratio||0;skill.bonusAdRatio=r.bonus_ad_ratio||0
  }
  const temporal=src==='dio'&&positive(r.damage_settlement_pct_per_total_ad);
  const total=temporal?r.damage_settlement_uses_total_ad!==0:
   positive(skill.adRatio)||positive(r.ad_ratio)||src!=='darius'&&uses(/(?:^|_)total_ad(?:_|$)/);
  const bonus=temporal?!total:positive(skill.bonusAdRatio)||uses(/(?:^|_)bonus_ad(?:_|$)/);
  if(!total&&!bonus)return;
  skill.adConversion={total:total?P.R.ap_to_total_ad:0,bonus:bonus?P.R.ap_to_bonus_ad:0};
 }
 function steal(u,t){
  const s=S(u),src=sourceOf(t),def=C.heroes[src]?.skills?.[3];
  if(!def){
   // 链条在飞行中失去有效来源。不能产生窃取、锁定或额外的技能层数。
   u.cd[3]=0;u.mp=Math.min(u.maxMana,u.mp+P.R.mana);return
  }
  const rank=rk(u,3);s.lockout[t.id]=now()+lockDuration(u,src);
  let skill={...JSON.parse(JSON.stringify(def)),key:'R',maxRank:R_SKILL.maxRank,mana:0,stolenFrom:src,
   name:'夺来的 · '+def.name,desc:'夺自'+C.heroes[src].name};
  configureLoanDamage(skill,src);
  let b=s.stolen={hero:src,name:C.heroes[src].name,skill,variant:snapshot(t,src),nativeCd:0,
   until:now()+P.R.hold,table:[...C.heroes[src].skills.slice(0,3),skill],baseSkills:u.skills.slice(0,3),
   saved:{color:u.color,radius:u.radius,attackForm:u.attackForm,energy:u.energy,maxEnergy:u.maxEnergy,entropy:u.entropy,evolutions:u.evolutions}};
  u.skills[3]=skill;u.cd[3]=0;
  let key=stateKeys[src];if(key&&!(src==='xuefeng'&&u.xuefengState?.fields?.length))delete u[key];
  let v=b.variant;
  switch(src){
   case 'khazix':u.championState={evolutions:[false,false,false,v.evolved]};break;
   case 'zero':u.entropy=v.entropy;u.evolutions=[v.splash,false,false,v.evolved];break;
   case 'zarya':run(u,b,()=>{m.v11.state(u).energy=v.energy});break;
   case 'illaoi':u.v9State={nextSpawn:Infinity};break;
   case 'longsword_hunter':{let z=m.longsword.state(u);z.level=v.level;z.redUntil=Infinity;break}
   case 'herrscher_of_the_void':Object.assign(m.hov.state(u),{fragments:v.fragments,earned:Number(v.enhanced)});break;
   case 'claude':{let z=m.claude.state(u);if(v.form)z.form=v.form;u.energy=v.energy;u.maxEnergy=C.heroParams.claude.BASE.max_energy;break}
  }
  fx(u,{kind:'steal',x:t.x,y:t.y,life:.8});anim(u,'r');core.emit('UltimateStolen',u,t,{hero:src,rank})
 }
 function finish(u,reason){
  let s=S(u),b=s.borrow||s.stolen;if(!b)return;
  if(inRole(u))return asOwner(u,()=>finish(u,reason));
  b.ended=true;s.stolen=s.borrow=null;
  if(b.hero==='claude'&&b.cdBefore){
   let elapsed=now()-b.started;
   for(let i=0;i<3;i++)u.cd[i]=Math.max(0,b.cdBefore[i]-elapsed);
  }
  if(b.hero==='illaoi')for(let t of u.v9State?.tentacles||[])t.hp=0;
  if(b.hero==='anvil')u.anvilLift=null;
  if(b.hero==='yasuo'&&reason==='reset')u.yasuoArmorPenUntil=0;
  if(b.hero==='zero')u.zeroOverlimitUntil=0;
  if(b.hero==='dva'&&u.v11State?.bomb)u.v11State={bomb:u.v11State.bomb,form:'mech'};
  let key=stateKeys[b.hero];
  // 已投出的机甲属于世界对象，施法者死亡也应等到引信结束。
  // 雪峰的回血阵由世界时钟接管，连斩结束即归还 Q/W/E 与 R 键。
  if(key&&!(key==='v11State'&&u.v11State?.bomb)&&!(key==='xuefengState'&&u.xuefengState?.fields?.length))delete u[key];
  Object.assign(u,b.saved);u.skills=[...b.baseSkills,ownR()];
  if(b.started!=null)m.recalc(u);
  core.emit('BorrowedUltimateEnded',u,u,{hero:b.hero,reason})
 }
 function committed(u,c){
  let b=inRole(u);if(!b||b.ended)return;
  if(c.i!==3){asOwner(u,()=>gainCharge(u));return}
  asOwner(u,()=>{
   let s=S(u);
   if(s.stolen===b){
    s.stolen=null;s.borrow=b;b.started=now();
    u.skills[3]=ownR();u.cd[3]=m.abilityCooldown(u,3);u.skills[3]=b.skill;
    if(b.hero==='claude')u.skills=b.table.slice();
    if(b.hero==='zero'&&u.zeroOverlimitUntil>now())u.skills[0]=b.table[0];
    if(['masteryi','claude'].includes(b.hero))m.recalc(u);
   }
   gainCharge(u);anim(u,'q');
   core.emit('BorrowedUltimateCast',u,c.p.target,{hero:b.hero,castId:c.event.castId});
  })
 }
 function recastReady(u,b){
  switch(b.hero){
   case 'dio':return !!m.temporal.active(u);
   case 'khazix':return u.championState?.rCharges>0&&u.championState.rWindowEnd>now();
   case 'darius':return u.v9State?.rFreeUntil>now()&&b.nativeCd<=0;
   case 'longsword_hunter':return ['IAI_SHEATH_WINDUP','IAI_STANCE'].includes(u.longswordState?.action?.kind);
   case 'dva':return pilot(u)&&!u.v11State.callUntil;
   case 'cassidy':return !!u.cassidyState?.dead;
   case 'great_sword':return u.greatswordState?.r?.phase==='slam';
   case 'claude':return !u.claudeState.finisher&&!b.finishing;
   default:return !!m.v22?.recastReady(u,b.hero)
  }
 }
 function castLoan(u,b,i,point,opts){
  if(u.pendingCast||i===3&&active(u)&&!recastReady(u,b))return false;
  if(b.hero==='claude'&&!active(u))b.cdBefore=u.cd.slice(0,3);
  let ok=run(u,b,()=>{
   let cast=m.requestCast(u,i,point,{buffer:false});
   if(cast&&u.pendingCast)u.pendingCast.loan=b;
   return cast
  });
  if(ok&&b.hero==='claude'&&u.claudeState?.finisher)b.finishing=true;
  return ok
 }
 // 由各技能的结束条件决定回收时机。已发出的箭、针和引力弹由世界更新独立推进。
 function ongoing(u,b){
  let z=u.championState,T=now();
  switch(b.hero){
   case 'zero':return u.zeroOverlimitUntil>T;
   case 'yasuo':return !!z?.yasuoUlt;
   case 'masteryi':return z?.highlanderUntil>T;
   case 'khazix':return recastReady(u,b)||u.invisible>0;
   case 'sett':return !!z?.slam;
   case 'genji':return blade(u)||!!u.pendingAttack?.snapshot?.blade;
   case 'darius':return !!u.v9State?.execution||u.v9State?.rFreeUntil>T||!!u.v9State?.rLeap;
   case 'illaoi':return u.v9State?.ultUntil>T||u.v9State?.tentacles?.some(t=>alive(t)&&t.slam);
   case 'dio':return !!m.temporal.active(u);
   case 'dva':return pilot(u)||!!u.v11State?.bomb;
   case 'longsword_hunter':return !!u.longswordState?.action||u.longswordState?.incoming?.some(x=>!x.done);
   case 'herrscher_of_the_void':return !!u.hovState?.judgement;
   case 'xuefeng':return !!u.xuefengState?.action;
   case 'anvil':return !!u.anvilState?.flight||u.anvilState?.lockUntil>T;
   case 'great_sword':return !!(u.greatswordState?.r||u.greatswordState?.swing);
   case 'cassidy':return !!(u.cassidyState?.dead||u.cassidyState?.volley);
   case 'tracer':return !!u.tracerState?.bomb;
   // 无固定时长的形态切换：借用期内可多次换形，终结技打完或本体 R 转好后退出。
   case 'claude':return !!u.claudeState?.finisher||(!b.finishing&&u.cd[3]>0)||u.claudeState?.pending?.length>0;
   default:return !!m.v22?.is(b.hero)&&m.v22.ultActive(u,b.hero)
  }
 }
 function stepLoan(u,dt){
  let s=S(u),b=s.borrow||s.stolen;if(!b)return;
  if(u.pendingCast?.loan===b){
   if(b.hero==='darius')run(u,b,()=>m.heroHooks.darius.tick(u,dt));
   return
  }
  if(s.stolen){if(b.until<=now())finish(u,'expired');return}
  b.nativeCd=Math.max(0,b.nativeCd-dt);
  switch(b.hero){
   case 'masteryi':if(u.championState.highlanderUntil>now())m.cleanse(u,'slow');break;
   case 'dio':break; // 时停由独立结算系统推进，不能同时开启来源英雄的能量恢复、复活被动。
   case 'yasuo':case 'sett':case 'genji':case 'darius':case 'illaoi':case 'dva':
   case 'longsword_hunter':case 'herrscher_of_the_void':case 'xuefeng':case 'anvil':
   case 'great_sword':case 'cassidy':case 'tracer':case 'claude':
    delegate(u,'tick',dt);break;
   default:if(v22(u))delegate(u,'tick',dt)
  }
  if(active(u)===b&&!ongoing(u,b))finish(u,'complete')
 }
 function loanInput(u,i,p,opts){
  let s=S(u),b=s.borrow||s.stolen;
  if(!b)return;
  if(u.hovState?.judgement)return false;
  if(s.stolen&&b.until<=now()&&!u.pendingCast){finish(u,'expired');return}
  if(i===3||transformed(u)||i===0&&s.borrow&&b.hero==='zero'&&u.zeroOverlimitUntil>now())return castLoan(u,b,i,p,opts);
  if(!s.borrow)return;
  switch(b.hero){
   case 'khazix':break;
   case 'genji':if(delegate(u,'validate',i,p)===false)return false;break;
   case 'dva':if(pilot(u))return false;break;
   case 'cassidy':case 'anvil':case 'longsword_hunter':case 'great_sword':case 'xuefeng':
   case 'herrscher_of_the_void':case 'sett':case 'yasuo':
    if(!canAct(u))return false;break;
  }
 }
 function canAct(u){
  switch(active(u)?.hero){
   case 'yasuo':return !(u.yasuoUltLockUntil>now());
   case 'sett':return !u.championState?.slam;
   case 'cassidy':return !u.cassidyState?.dead&&!u.cassidyState?.volley;
   case 'longsword_hunter':return !u.longswordState?.action;
   case 'great_sword':case 'xuefeng':case 'anvil':case 'herrscher_of_the_void':case 'genji':case 'dva':
    return delegate(u,'beforeAttack')!==false;
   case 'claude':return !u.claudeState?.finisher;
   default:return v22(u)?delegate(u,'beforeAttack')!==false:true
  }
 }
 function interruptLoan(u,reason){
  let s=S(u),b=s.borrow||s.stolen;
  if(!b)return;
  run(u,b,()=>m.heroHooks[b.hero]?.interrupt?.(u,reason));
 }
 function formAttack(u){return transformed(u)||pilot(u)||blade(u)||peaGun(u)}
 // 外圈只读战斗时钟，暂停、二段释放和刷新窗口都会随真实状态变更。
 function timer(u,b){
  const T=now(),left=(end,start)=>end>start?Math.min(1,Math.max(0,(end-T)/(end-start))):0;
  if(S(u).stolen)return left(b.until,b.until-P.R.hold);
  switch(b.hero){
   case 'dio':{let a=m.temporal.active(u);return a?left(a.end,a.started):0}
   case 'khazix':return u.championState.rCharges>0?left(u.championState.rWindowEnd,b.started):0;
   case 'darius':{let end=u.v9State?.rFreeUntil;return left(end,end-C.heroParams.darius.R.free_recast_window)}
   case 'cassidy':{let a=u.cassidyState?.dead;return a?left(a.until,a.start):0}
   case 'longsword_hunter':return recastReady(u,b)?left(u.longswordState.action.endAt,b.started):0;
   case 'genji':return left(u.genjiState.bladeUntil,b.started);
   case 'masteryi':return left(u.championState.highlanderUntil,b.started);
   case 'dva':return left(u.v11State.bomb?.at,b.started);
   case 'zero':return left(u.zeroOverlimitUntil,b.started);
   default:{const w=m.v22?.ultWindow(u,b.hero);return w?left(w.until,w.start):0}
  }
 }
 function panel(u,i){
  let b=active(u)||S(u).stolen,sk=u.skills[i],label='',icon=sk.icon||sk.key,title=sk.name;
  if(i===2&&!transformed(u)&&S(u).eRecast>now()){
   let left=S(u).eRecast-now();return {icon:'链',title:'锁链拉拽',ready:true,label:left.toFixed(1)+'秒',remaining:Math.min(1,left/P.E.recast)}
  }
  if(i===3&&b){
   icon=b.skill.icon||b.name[0];
   if(b.hero==='herrscher_of_the_void'&&b.variant.enhanced)icon='裁';
   if(b.hero==='claude')icon=m.claude.rIcon(u);
   title=b.skill.name.replace('夺来的 · ','');
   if(S(u).stolen)label=Math.ceil(b.until-now())+'秒';
   else switch(b.hero){
    case 'dio':{let t=m.temporal.active(u);if(t){let left=t.started+C.heroParams.dio.R.second_cast_delay-now();title=left>0?'时停中':'结束时停';label=left>0?left.toFixed(1)+'秒':'再按 R'}break}
    case 'dva':title='呼叫机甲';label=u.v11State.callUntil?'引导中':Math.floor(u.v11State.charge)+'%';break;
    case 'khazix':if(recastReady(u,b))label='余 '+u.championState.rCharges+' 次';break;
    case 'darius':if(recastReady(u,b))label='再斩 '+Math.ceil(u.v9State.rFreeUntil-now());break;
    case 'longsword_hunter':if(recastReady(u,b)){title='拔刀反击';label='R / 普攻'}break;
    case 'cassidy':if(u.cassidyState?.dead){title='取消锁定';label='普攻开火'}break;
    case 'genji':label='拔刀 '+Math.ceil(u.genjiState.bladeUntil-now());break;
    case 'claude':icon=m.claude.rIcon(u);title=u.energy>=u.maxEnergy?'总结陈词':'模型切换';label='能量 '+Math.floor(u.energy);break;
   }
  }
  if(i===0&&transformed(u))icon=m.claude.qIcon(u);
  return {label,icon,title,source:b?.hero||ID,remaining:i===3&&b?timer(u,b):0,ready:i===3&&!!active(u)&&recastReady(u,b)&&m.abilityCooldownRemaining(u,3)<=1e-9}
 }
 m.registerBehavior(ID,(u,c,sk,e)=>{let s=S(u),a=c.angle??Math.atan2((c.p?.y??u.y)-u.y,(c.p?.x??u.x+1)-u.x);if(c.i!==3)gainCharge(u);
  if(c.i===0){u.angle=a;anim(u,'q');castQ(u,e,c.p?.x??u.x+Math.cos(a)*P.Q.range,c.p?.y??u.y+Math.sin(a)*P.Q.range)}
  if(c.i===1){let t=c.p?.target||c.p;if(castW(u,t,e))anim(u,'w')}
  if(c.i===2){let to={x:u.x+Math.cos(a)*P.E.dash,y:u.y+Math.sin(a)*P.E.dash};to=core.safePoint?core.safePoint(u,to,22):to;anim(u,'e');core.startDisplacement(u,to,{type:'DASH',duration:P.E.dash_time,source:u,abilityId:2});s.eRecast=now()+P.E.recast;s.eRecastAngle=a;s.eEvent=e;fx(u,{kind:'dash',x:u.x,y:u.y,a,life:.3})}
  if(c.i===3){let t=c.p?.target||c.p;if(castR(u,t,e)){anim(u,'r');gainCharge(u);u.cd[3]=Math.min(u.cd[3]||0,1)}}
 },{attackTiming:{windup:.22,recovery:.18}});

 m.heroHooks[ID]={
  castStart(u,c){
   if(c.i!==0)return;
   u.dest=null;
   if(!u.committedDash&&['DASH','LEAP'].includes(u.displacement?.type))u.displacement=null
  },
  displacementEnd(u,dash){
   if(dash.abilityId===3&&v22(u))return delegate(u,'displacementEnd',dash);
   const hit=dash.chainImpact;if(!hit)return;
   const t=units().find(v=>v.id===hit.id);
   if(!foe(u,t)||t._life!==hit.life||!alive(u))return;
   // 留一个模拟步的步行误差。目标传送离开、被击退或路径遇墙时不能隔空击飞。
   if(dist(u,t)>(u.radius||22)+(t.radius||22)+Math.max(1,(t.speed||0)/120))return;
   if(!ccImmune(t))m.control(t,'airborne',P.E.knockup,u,{abilityId:2});
   autoAttack(u,t)
  },
  recast(u,i,p,opts){
   let decision=loanInput(u,i,p,opts);if(decision!==undefined)return decision;
   let s=S(u);if(i===2&&s.eRecast>now()){let a=p&&p.x!=null?Math.atan2(p.y-u.y,p.x-u.x):(s.eRecastAngle??u.angle??0);/* 第一段冲刺途中按第二段：冲刺结束立即甩出（快速 EE） */if(u.displacement&&(u.displacement.sourceId??u.id)===u.id&&u.displacement.abilityId===2){s.eQueued={p:p&&p.x!=null?{x:p.x,y:p.y,target:p.type?p:p.target}:null,a};return true}windE(u,a,p?.type?p:p?.target,s.eEvent);return true}
  },
  validate(u,i,p){
   if(i===3&&(S(u).rChain||!canSteal(u,p?.target)))return false
  },
  selectTarget(u,i,p){
   if(i!==3||p.dragged||p.target)return p.target;
   return m.nearby(u,P.R.range,t=>canSteal(u,t)&&env.canTarget(u,t))
    .sort((a,b)=>a.hp-b.hp||dist(u,a)-dist(u,b))[0]
  },
  cooldown(u,i,value){if(i===1&&active(u)?.hero==='illaoi')return delegate(u,'cooldown',i,value);return value},
  cooldownRemaining(u,i,value){
   let b=active(u);
   if(i===3&&b&&recastReady(u,b)){
    if(b.hero==='dio')return Math.max(0,m.temporal.active(u).started+C.heroParams.dio.R.second_cast_delay-now());
    if(b.hero==='claude')return b.nativeCd;
    if(m.v22?.is(b.hero))return delegate(u,'cooldownRemaining',3,0)??0;
    return 0
   }
   return value
  },
  describe(u,i){
   let b=active(u)||S(u).stolen;
   if(i!==3||!b)return;
   let h=panel(u,i);
   return SkillText.describe(u,3)+'\n夺自'+b.name+' · '+h.title+' '+h.label+' · 借用不耗蓝 · 窃魂枷锁冷却 '+Math.ceil(u.cd[3])+' 秒'
  },
  // 借来的 V22 大招：弹道飞到尽头、撞墙后的收尾（泰隆的刀留在原地等）
  ...Object.fromEntries(['projectileExpire','projectileWall'].map(key=>[key,p=>{const u=p.source,b=u&&p.v22!==undefined&&v22(u);if(b)run(u,b,()=>m.heroHooks[b.hero][key]?.(p))}])),
  derive(u,stats){
   let b=active(u)||S(u).stolen;if(!b)return;
   if(b.hero==='anvil'&&u.anvilState?.flight&&!u.anvilState.flight.descending)u.speed*=1+C.heroParams.anvil.R.move_speed_bonus;
   if(b.hero==='dva'&&u.v11State?.form==='pilot')run(u,b,()=>m.heroHooks.dva.derive(u,stats));
   if(transformed(u)){
    let f=C.heroParams.claude.FORMS[u.claudeState.form];u.color=f.color;
    u.speed*=1+(f.move_pct||0);if(u.claudeState.charging)u.speed*=1-C.heroParams.claude.Q.opus.self_slow
   }
   if((C.heroesV22||[]).includes(b.hero)&&active(u)){let add=0;run(u,b,()=>{const base=u.attack;m.v22.deriveUlt(u,b.hero,stats);add=u.attack-base});u.attack+=add}// run 会还原攻击力，借来的加成要补回去
   if(b.hero==='masteryi'&&u.championState?.highlanderUntil>now())u.attackSpeed=Math.min(u.runeMaxAttackSpeed||C.maxAttackSpeed,u.attackSpeed+u.asRatio*at(b.skill.bonusAS,u,3));
  },
  bonusAS(u){return (charges(u)>0?P.P.bonus_as:0)+(transformed(u)?m.heroHooks.claude.bonusAS(u):0)},
  canMove(u){if(core.chainCasting(u)||u.hovState?.judgement)return false;if(active(u)?.hero==='sett'&&u.championState?.slam)return false;return delegate(u,'canMove')},
  moveScale(u){return delegate(u,'moveScale')??1},
  reduceDamage(u,value,...args){return delegate(u,'reduceDamage',value,...args)??value},
  beforeAttack(u){return canAct(u)},
  isMelee(u){return !transformed(u)&&!pilot(u)&&!peaGun(u)},
  attackRange(u){if(formAttack(u))return delegate(u,'attackRange')},
  effectiveAS(u){if(formAttack(u))return delegate(u,'effectiveAS')},
  attackInterval(u,v){if(formAttack(u))return delegate(u,'attackInterval',v)},
  attackProfile(u){if(formAttack(u))return delegate(u,'attackProfile')},
  attackStart(u,t,p){
   if(formAttack(u)){
    p.loanForm=active(u).hero;
    delegate(u,'attackStart',t,p);
    if(p.blade)p.bonusAttackDamage=ChampionRules.ultimateAD(u,'bonus')
   }else if(charges(u)>0)p.locked=true/* 端游：余震普攻的前摇打不断 */
  },
  attackPacket(u,t,p){
   if(active(u)?.hero==='khazix')delegate(u,'attackPacket',t,p);
   if(p.loanForm&&p.loanForm===active(u)?.hero)delegate(u,'attackPacket',t,p)
  },
  attackRelease(u,t,p){if(p.loanForm&&p.loanForm===active(u)?.hero)return delegate(u,'attackRelease',t,p)},
  // W 跃击、E 二段甩链与拉拽期间可以普攻：射程内当场出手，射程外先记下，落地后立即打出
  attackRequest(u,t,o){
   if(active(u)?.hero==='longsword_hunter')return delegate(u,'attackRequest',t,o);
   if(active(u)?.hero==='anvil'&&u.anvilState?.flight)return m.anvil.attackLand(u);
   if(active(u)?.hero==='cassidy'&&u.cassidyState?.dead)return m.cassidy.fireDeadeye(u);
   let s=S(u),busy=!!s.w||!!s.eChain||!!s.eWind||!!s.eQueued||(u.displacement&&(u.displacement.sourceId??u.id)===u.id&&[1,2].includes(u.displacement.abilityId));if(!busy)return undefined;
   if(t&&t.team!==u.team&&Math.hypot(t.x-u.x,t.y-u.y)<=m.attackRange(u)+(t.radius||15))return undefined;s.queuedAttack={t,until:now()+1.2};return true},
  attackHit(u,t,p){
   if(p.loanForm&&p.loanForm===active(u)?.hero)delegate(u,'attackHit',t,p);
   let s=S(u);if(charges(u)<=0||!t||t.team===u.team||!alive(t))return;s.charges--;if(s.charges<=0){s.charged=0;refreshAS(u)}anim(u,'sweep');fx(u,{kind:'sweep',x:u.x,y:u.y,life:.3});
   let main=P.P.ad_ratio*(u.attack||0)+P.P.ap_ratio*(u.ap||0),minor=P.P.minion_ad_ratio*(u.attack||0)+P.P.minion_ap_ratio*(u.ap||0);
   for(let v of units()){if(!foe(u,v)||dist(u,v)>P.P.radius+(v.radius||0)&&v!==t)continue;if(v.type==='minion'&&v!==t){if(v.hp<=P.P.minion_execute){m.deal(v,v.hp+1,u,'true',{event:p?.event,once:true,hitIndex:'chain-p-exec',abilityId:'passive'});continue}m.deal(v,minor,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p',abilityId:'passive'})}else m.deal(v,main,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p',abilityId:'passive'})}},
  tick(u,dt){let s=S(u),T=now();charges(u);for(let b of s.q.slice()){if(!b.landed&&T+1e-9>=b.land)landQ(u,b);if(b.landed&&T+1e-9>=b.at){s.q.splice(s.q.indexOf(b),1);blastQ(u,b)}}
   if(s.w&&T+1e-9>=s.w.at)landW(u);
   if(s.eQueued&&!core.chainCasting(u)&&!(u.displacement&&(u.displacement.sourceId??u.id)===u.id)){let q=s.eQueued;s.eQueued=null;let tp=q.p?.target&&alive(q.p.target)?q.p.target:q.p,a=tp?Math.atan2(tp.y-u.y,tp.x-u.x):q.a;s.eRecast=now()+1;windE(u,a,q.p?.target,s.eEvent)}stepEWind(u);
   if(s.eChain)stepEChain(u,dt);if(s.rChain)stepRChain(u,dt);
   if(s.queuedAttack){let qa=s.queuedAttack,moving=!!s.w||!!s.eChain||!!s.eWind||!!s.eQueued||(u.displacement&&(u.displacement.sourceId??u.id)===u.id);if(T>qa.until||!alive(qa.t))s.queuedAttack=null;else if(!moving&&Math.hypot(qa.t.x-u.x,qa.t.y-u.y)<=m.attackRange(u)+(qa.t.radius||15)){s.queuedAttack=null;if(u.attackRecovery>0&&!u.pendingAttack)m.attackReset?.(u,'chain-skill');m.attack(u,qa.t,{buffer:false});u.target=qa.t}}
   stepLoan(u,dt)},
  // 已经甩出的 E2 继续飞行。死亡和切换英雄时由 reset 清理。
  interrupt(u,reason){S(u).rChain=null;interruptLoan(u,reason)},
  reset(u){
   let s=S(u);s.q=[];s.w=null;s.eRecast=0;s.eChain=null;s.eWind=null;s.eQueued=null;s.queuedAttack=null;
   s.rChain=null;s.charges=0;s.charged=0;
   // 死亡/复活不会丢失尚未使用的窃取大招，只有借用时间耗尽才失效（到期在复活后的第一次结算处理）。
   let dying=u.hp<=0||u.death>0||u._killedLife===(u._life||0);
   if(s.stolen&&!s.borrow&&dying&&s.stolen.until>now())return;
   finish(u,'reset');u.skills[3]=ownR()
  },
  describeExtra(u,i){let s=S(u);if(i===2&&s.eRecast>now())return '可再次施放，剩余 '+(s.eRecast-now()).toFixed(1)+' 秒';return ''}
 };
 // 允许 E 在冷却中再次施放（与闪光等英雄的二段技能一致，由 recast 钩子处理）
 const COL='63,209,176',BRONZE='205,150,80';
 // 锁链配色：默认青绿；gold = Q/E 的烈焰金链（视频里的金色锁链），void = R 的紫色窃魂链
 const PAL={teal:['63,209,176','190,255,235',BRONZE],gold:['255,140,40','255,236,150','200,120,40'],void:['170,80,255','235,200,255','120,60,200']};
 function chainLine(ctx,x0,y0,x1,y1,w,a,pal){let [glow,lit,dark]=PAL[pal]||PAL.teal,L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(L/18)),ang=Math.atan2(y1-y0,x1-x0);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba('+glow+','+(pal?.5:.35)+')';ctx.lineWidth=w*(pal?4:3);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  for(let i=0;i<n;i++){let k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;ctx.save();ctx.translate(x,y);ctx.rotate(ang+(i%2?Math.PI/2:0));ctx.strokeStyle=i%2?'rgba('+dark+',1)':'rgba('+lit+',1)';ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(0,0,8,i%2?3:4.5,0,0,TAU);ctx.stroke();ctx.restore()}ctx.restore()}
 const sparks=(ctx,x,y,r,k,n,col,seed)=>{ctx.fillStyle='rgba('+col+','+(1-k)+')';for(let i=0;i<n;i++){let a=(i*2.399+seed)%TAU,d=r*(.3+.7*((i*.618+seed)%1))*(.4+.8*k);ctx.beginPath();ctx.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,2.6*(1-k)+.6,0,TAU);ctx.fill()}};
 const glowDot=(ctx,x,y,r,inner,outer,a)=>{let g=ctx.createRadialGradient?ctx.createRadialGradient(x,y,0,x,y,r):null;ctx.globalAlpha=a;if(g){g.addColorStop(0,'rgba('+inner+',1)');g.addColorStop(.45,'rgba('+outer+',.85)');g.addColorStop(1,'rgba('+outer+',0)');ctx.fillStyle=g}else ctx.fillStyle='rgba('+outer+',.7)';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.globalAlpha=1};
 function draw(ctx,viewer){let T=now();for(let u of units()){if(u.hero!==ID)continue;let s=S(u),seen=!viewer||u.team===viewer.team||env.visibleTo?.(viewer,u)!==false;s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(let f of s.fx){let k=(T-f.start)/f.life;ctx.save();
   if(f.kind==='lash')chainLine(ctx,f.x0,f.y0,f.x1,f.y1,f.thick?3.5:2.5,1-k*k,f.pal);
   // Q：施放瞬间两道细火线射到尽头 → 地面留下焦黑预警轨迹 → 锁链高举后在落地时砸下（金色烈焰链）→ 交点余烬 → 火球爆炸 + 黑烟
   else if(f.kind==='qguide'){ctx.lineCap='round';for(let [x0,y0,x1,y1] of f.ends){let e=Math.min(1,k*2.2);ctx.strokeStyle='rgba(255,170,60,'+(1-k*.6)+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(x1-x0)*e,y0+(y1-y0)*e);ctx.stroke();ctx.strokeStyle='rgba(255,240,180,'+(1-k)+')';ctx.lineWidth=1.2;ctx.stroke()}}
   else if(f.kind==='scorch'){let el=T-f.start,a=el<f.land?Math.min(1,el/.12)*.55:.55*Math.max(0,1-(el-f.land)/(f.life-f.land));ctx.lineCap='round';for(let [x0,y0,x1,y1] of f.ends){ctx.strokeStyle='rgba(30,18,12,'+a+')';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle='rgba(120,40,10,'+a*.8+')';ctx.lineWidth=4;ctx.beginPath();let n=8;for(let j=0;j<=n;j++){let t=j/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,o=(j%2?5:-5)*(j&&j<n?1:0),L=Math.hypot(x1-x0,y1-y0)||1;x+=-(y1-y0)/L*o;y+=(x1-x0)/L*o;j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}
   else if(f.kind==='qthrow'){if(k>.72){let e=Math.pow((k-.72)/.28,2);for(let [x0,y0,x1,y1] of f.ends){let hx=x0+(x1-x0)*e,hy=y0+(y1-y0)*e;chainLine(ctx,x0,y0,hx,hy,2.6,.95,'gold');glowDot(ctx,hx,hy,14,'255,250,210','255,150,40',.9)}}
    else if(seen){let q=k/.72;ctx.strokeStyle='rgba(170,90,255,'+(.35+.4*q)+')';ctx.lineWidth=3;for(let sd of[-1,1]){let a=(u.angle||0)+Math.PI+sd*(.6+.5*q);ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||22)+8+14*q,a-.5,a+.5);ctx.stroke()}}}
   else if(f.kind==='qlash'){let L=Math.hypot(f.x1-f.x0,f.y1-f.y0)||1;chainLine(ctx,f.x0,f.y0,f.x1,f.y1,3.2,1-k*k,'gold');for(let j=0;j<6;j++){let t=(j/6+k*.7)%1;sparks(ctx,f.x0+(f.x1-f.x0)*t,f.y0+(f.y1-f.y0)*t,22,k,3,'255,210,90',j+L)}}
   else if(f.kind==='flash'){glowDot(ctx,f.x,f.y,30+40*k,'255,255,235','255,170,60',1-k)}
   else if(f.kind==='ember'){let p=.85+.15*Math.sin(T*28);glowDot(ctx,f.x,f.y,f.r*.55*p,'255,240,170','255,110,30',.85);ctx.strokeStyle='rgba(255,140,50,.75)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.stroke();ctx.strokeStyle='rgba(255,230,150,.95)';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(f.x,f.y,f.r,-Math.PI/2,-Math.PI/2+TAU*(1-k));ctx.stroke();sparks(ctx,f.x,f.y,f.r*.8,(k*3)%1,5,'255,200,80',Math.floor(k*3))}
   else if(f.kind==='blast'){glowDot(ctx,f.x,f.y,f.r*(.9+.9*k),'255,255,225','255,120,30',1-k);ctx.globalAlpha=1-k;ctx.strokeStyle='rgba(255,200,110,.95)';ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.7+.8*k),0,TAU);ctx.stroke();ctx.globalAlpha=1;sparks(ctx,f.x,f.y,f.r*1.9,k,14,'255,190,70',1.3);for(let i=0;i<6;i++){let a=i*TAU/6+.4;chainLine(ctx,f.x,f.y,f.x+Math.cos(a)*f.r*1.3*k,f.y+Math.sin(a)*f.r*1.3*k,1.8,1-k,'gold')}}
   else if(f.kind==='smoke'&&k>=.35){let kk=(k-.35)/.65;ctx.fillStyle='rgba(25,18,15,'+(.3*Math.sin(Math.PI*kk))+')';for(let i=0;i<6;i++){let a=i*TAU/6+k,d=f.r*(.3+.6*k);ctx.beginPath();ctx.arc(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d-12*k,f.r*(.45+.3*k),0,TAU);ctx.fill()}}
   else if(f.kind==='slash'){ctx.lineCap='round';for(let j=0;j<2;j++){let kk=Math.min(1,k*1.6-j*.25);if(kk<=0)continue;let a0=f.a+(j?2.4:-2.4)*.5,sweep=2.2*kk;ctx.strokeStyle='rgba(255,215,110,'+(1-kk)+')';ctx.lineWidth=7*(1-kk)+2;ctx.beginPath();ctx.arc(f.x,f.y,34+12*j,a0-(j?sweep:0),a0+(j?0:sweep),false);ctx.stroke()}glowDot(ctx,f.x,f.y,26*(1-k)+6,'255,250,220','120,90,255',(1-k)*.8)}
   else if(f.kind==='drain'&&seen){ctx.globalAlpha=1-k;let x=f.x+(u.x-f.x)*k,y=f.y+(u.y-f.y)*k;ctx.fillStyle='rgba(120,255,200,.9)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+Math.sin(T*20+i)*10,y+Math.cos(T*17+i)*10,4,0,TAU);ctx.fill()}}
   else if(f.kind==='dash'&&seen){ctx.globalAlpha=(1-k)*.5;ctx.fillStyle='rgba('+COL+',1)';for(let j=1;j<=3;j++){ctx.beginPath();ctx.arc(f.x+Math.cos(f.a)*100*j*k,f.y+Math.sin(f.a)*100*j*k,(u.radius||22)*.8,0,TAU);ctx.fill()}}
   else if(f.kind==='sweep'&&seen){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba('+COL+',1)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(u.x,u.y,P.P.radius*.8,(u.angle||0)-1.6+3.2*k-1,(u.angle||0)-1.6+3.2*k);ctx.stroke()}
   else if(f.kind==='steal'){chainLine(ctx,u.x,u.y,f.x,f.y,3.5,1-k,'void');glowDot(ctx,f.x,f.y,40+40*k,'240,210,255','150,60,255',1-k);let x=f.x+(u.x-f.x)*Math.min(1,k*1.4),y=f.y+(u.y-f.y)*Math.min(1,k*1.4);glowDot(ctx,x,y,22,'255,240,255','190,90,255',1-k*.6);ctx.globalAlpha=1-k;ctx.strokeStyle='rgba(200,140,255,.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,30+50*k,0,TAU);ctx.stroke()}
   else if(f.kind==='shatter'||f.kind==='snap'){ctx.globalAlpha=1-k;ctx.fillStyle=f.kind==='snap'?'rgba(255,150,80,.5)':'rgba('+COL+',.5)';ctx.beginPath();ctx.arc(f.x,f.y,40+60*k,0,TAU);ctx.fill();for(let i=0;i<10;i++){let a=i*TAU/10;ctx.fillStyle='rgba('+BRONZE+',1)';ctx.fillRect(f.x+Math.cos(a)*70*k-3,f.y+Math.sin(a)*70*k-3,6,6)}}
   ctx.restore()}
  if(s.eChain){let c=s.eChain,hx=c.x+Math.cos(c.a)*c.travel,hy=c.y+Math.sin(c.a)*c.travel;chainLine(ctx,u.x,u.y,hx,hy,3,1,'gold');glowDot(ctx,hx,hy,13,'255,250,210','255,150,40',.95)}
  if(s.rChain&&alive(s.rChain.t)){let c=s.rChain,t=c.t,L=dist(u,t),k=Math.min(1,c.travel/Math.max(1,L));chainLine(ctx,u.x,u.y,u.x+(t.x-u.x)*k,u.y+(t.y-u.y)*k,3.5,1,'void');glowDot(ctx,u.x+(t.x-u.x)*k,u.y+(t.y-u.y)*k,16,'250,230,255','170,80,255',.95)}
  if(seen&&alive(u)&&(s.stolen||s.borrow)){ctx.save();ctx.fillStyle='rgba(255,215,120,.95)';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('⛓ '+(s.stolen||s.borrow).name+' · '+(s.stolen?'R':panel(u,3).title),u.x,u.y-(u.radius||22)-74);ctx.restore()}
  if(seen&&alive(u)&&(s.charges||0)>0&&s.charged>T){ctx.save();ctx.strokeStyle='rgba('+COL+','+(.5+.3*Math.sin(T*10))+')';ctx.lineWidth=2.5;for(let i=0;i<s.charges;i++){let a=T*3+i*TAU/3;ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||22)+10,a,a+1.2);ctx.stroke()}ctx.restore()}}}
 // 技能指示器（按各技能实际判定绘制，青绿/青铜配色）：Q 落点爆炸圈 + 两条从身体两侧连到落点的直线锁链；W 跃击目标与连线；E 冲刺箭头 / 二段锁链射程条；R 锁定目标
 function aim(ctx,u,i,pt){
  let b=active(u)||S(u).stolen;
  if(b&&(i===3||transformed(u)||i===0&&b.hero==='zero'&&active(u))){
   let module={herrscher_of_the_void:m.hov,great_sword:m.greatsword,anvil:m.anvil}[b.hero];
   return module?.aim?.(ctx,u,i,pt)||false
  }
  let s=S(u),T=now(),q=P.Q,col='63,209,176',br='205,150,80',px=pt?.x??u.x+1,py=pt?.y??u.y,a=Math.atan2(py-u.y,px-u.x);ctx.save();ctx.lineCap='round';
  const ring=(x,y,r,fill)=>{ctx.beginPath();ctx.arc(x,y,r,0,TAU);if(fill){ctx.fillStyle='rgba('+col+','+fill+')';ctx.fill()}ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=2.5;ctx.stroke()};
  const pick=(range,heroOnly)=>env.targetFor?.(u,range,heroOnly?'hero':'unit',{x:px,y:py,dragged:!!pt?.dragged},!!pt?.dragged);
  // 视频样式：青色细线 + 发光；Q 两条线从身体两侧汇聚到准星并越过交点（末端箭头），准星 = 爆炸范围圈 + 刻度 + 黄色十字
  const glowLine=(x0,y0,x1,y1,w)=>{ctx.strokeStyle='rgba(80,240,220,.25)';ctx.lineWidth=w*3.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle='rgba(120,255,235,.95)';ctx.lineWidth=w;ctx.stroke()};
  const head=(x,y,ang,sz)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle='rgba(140,255,240,.95)';ctx.lineWidth=2.5;for(let j=0;j<2;j++){ctx.beginPath();ctx.moveTo(-sz-j*9,-sz*.7);ctx.lineTo(-j*9,0);ctx.lineTo(-sz-j*9,sz*.7);ctx.stroke()}ctx.restore()};
  const reticle=(x,y,r)=>{ctx.fillStyle='rgba(80,240,220,.12)';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.strokeStyle='rgba(120,255,235,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.lineWidth=3;for(let j=0;j<4;j++){let an=j*Math.PI/2+T*.8;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*(r-7),y+Math.sin(an)*(r-7));ctx.lineTo(x+Math.cos(an)*(r+5),y+Math.sin(an)*(r+5));ctx.stroke()}
   ctx.strokeStyle='rgba(255,230,60,.98)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,10,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(x-15,y);ctx.lineTo(x+15,y);ctx.moveTo(x,y-15);ctx.lineTo(x,y+15);ctx.stroke()};
  if(i===0){let d=Math.min(q.range,Math.max(60,Math.hypot(px-u.x,py-u.y))),tx=u.x+Math.cos(a)*d,ty=u.y+Math.sin(a)*d,nx=-Math.sin(a)*q.spread,ny=Math.cos(a)*q.spread;
   for(let sd of[-1,1]){let x0=u.x+nx*sd,y0=u.y+ny*sd,x1=tx+(tx-x0)*.3,y1=ty+(ty-y0)*.3;ctx.strokeStyle='rgba(80,240,220,.08)';ctx.lineWidth=q.width;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();glowLine(x0,y0,x1,y1,2);head(x1,y1,Math.atan2(y1-y0,x1-x0),10)}
   reticle(tx,ty,q.radius);ctx.restore();return true}
  if(i===1){let t=pick(P.W.range,false);if(t){reticle(t.x,t.y,(t.radius||22)+16);ctx.setLineDash?.([8,6]);ctx.strokeStyle='rgba(120,255,235,.85)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.quadraticCurveTo((u.x+t.x)/2,(u.y+t.y)/2-40,t.x,t.y);ctx.stroke();ctx.setLineDash?.([])}ctx.restore();return true}
  if(i===2){if(s.eRecast>T){// 二段：细长直线 + 末端箭头，命中预判的首个敌人用准星标出
    let L=P.E.range,w=P.E.width,ex=u.x+Math.cos(a)*L,ey=u.y+Math.sin(a)*L,hit=null,bd=Infinity;for(let t of units()){if(!foe(u,t)||env.visibleTo?.(u,t)===false||!segHit(u,u.x,u.y,ex,ey,w,t))continue;let dd=dist(u,t);if(dd<bd){bd=dd;hit=t}}
    let L2=hit?bd:L;ctx.strokeStyle='rgba(80,240,220,.08)';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(ex,ey);ctx.stroke();glowLine(u.x,u.y,u.x+Math.cos(a)*L2,u.y+Math.sin(a)*L2,2);if(hit){ctx.strokeStyle='rgba(120,255,235,.3)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(hit.x,hit.y);ctx.lineTo(ex,ey);ctx.stroke();reticle(hit.x,hit.y,(hit.radius||22)+12)}head(ex,ey,a,12)}
   else{// 一段：短宽条 + 流动的 >>> 箭头
    let L=P.E.dash;ctx.translate(u.x,u.y);ctx.rotate(a);ctx.fillStyle='rgba(80,240,220,.16)';ctx.fillRect(0,-20,L,40);ctx.strokeStyle='rgba(120,255,235,.9)';ctx.lineWidth=2;ctx.strokeRect(0,-20,L,40);ctx.strokeStyle='rgba(140,255,240,.95)';ctx.lineWidth=3.5;for(let j=0;j<3;j++){let x=40+((j*.33+T*1.2)%1)*(L-70);ctx.globalAlpha=Math.sin(Math.PI*(x-40)/(L-70));ctx.beginPath();ctx.moveTo(x,-11);ctx.lineTo(x+12,0);ctx.lineTo(x,11);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle='rgba(140,255,240,.9)';ctx.beginPath();ctx.moveTo(L-4,-20);ctx.lineTo(L+10,0);ctx.lineTo(L-4,20);ctx.closePath();ctx.fill()}ctx.restore();return true}
  if(i===3&&!s.stolen&&!s.borrow){let t=pick(P.R.range,true);if(t&&!sourceOf(t)){ctx.fillStyle='#ffd6b5';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.fillText('未持有外来大招',t.x,t.y-45)}else if(t){ring(t.x,t.y,(t.radius||22)+18,.12);let k=(T*2)%1;ctx.strokeStyle='rgba('+br+',.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+26,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.setLineDash?.([10,6]);ctx.strokeStyle='rgba('+col+',.9)';ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(t.x,t.y);ctx.stroke();ctx.setLineDash?.([]);if(lockedOut(u,t)){ctx.fillStyle='rgba(255,120,100,.95)';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('冷却中：'+Math.ceil((S(u).lockout[t.id]||0)-T)+' 秒内不能再夺取',t.x,t.y-(t.radius||22)-34)}}ctx.restore();return true}
  ctx.restore();return false}
 // 读档会从英雄表重建技能栏，再按此局借用状态恢复按钮和二段释放。
 function restore(u){
  let s=S(u),b=s.borrow||s.stolen;if(!b)return;
  if(!b.table||!b.saved||!b.skill||!C.heroes[b.hero]){s.borrow=s.stolen=null;return}
  b.baseSkills=u.skills.slice(0,3);u.skills[3]=b.skill;
  if(transformed(u))u.skills=b.table.slice();
  if(s.borrow&&b.hero==='zero'&&u.zeroOverlimitUntil>now())u.skills[0]=b.table[0]
 }
 m.chainbreaker={state:S,draw,aim,restore,active,panel,run,inRole,asOwner,committed,canSteal,lockDuration};
};
// 推荐出装：法术战士路线
(window.HERO_DEFAULT_BUILDS??={})[ID]=['liandry','riftmaker','zhonya','SPIRIT_VISAGE','void','B_3020'];
})();
