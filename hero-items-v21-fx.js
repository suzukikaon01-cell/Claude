/* V21 六件守望先锋角色武器的被动：改写自对应角色的现行威能，任何英雄购买都生效（数据见 hero-items-v21.js）。
 * 维和者：翻身愈合、得儿驾；时空脉冲枪：量子纠缠、动能装填；纳米激素枪：弹跳手雷、加速血清；防御矩阵核心：护盾系统、小兔之力；崩山臂铠：地震余波、适者生存；野兽等离子剑：野兽本能、过载突进。 */
(()=>{'use strict';
const create=window.createItemEffects;if(!create)return;
window.createItemEffects=function(env,m){
 const base=create(env,m),C=GAME_CONFIG,now=env.time,P=id=>C.itemParams[id],live=u=>u&&u.hp>0&&!(u.death>0),core=m.core;
 const own=(u,id)=>(u?.items||[]).some(v=>(typeof v==='string'?v:v.id)===id)&&!window.ItemPassivesV20?.suppressed?.(u,id);
 const isAbility=meta=>Number.isInteger(meta?.event?.index)&&meta.event.index>=0&&!meta.basic&&!meta.itemEffect;
 const unit=id=>env.units().find(v=>v.id===id),bonusAD=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0)),foes=(u,x,y,r)=>env.units().filter(v=>live(v)&&v.team!==u.team&&['hero','minion','monster'].includes(v.type)&&!(v.untargetable>0)&&Math.hypot(v.x-x,v.y-y)<=r+(v.radius||22));
 // ---- 弹药：给使用弹匣的英雄补子弹（over = 允许超出上限的发数）；没有弹匣的英雄返回 false
 function addAmmo(u,n,over=0){const H=C.heroParams[u.hero]||{};let z,cap;
  if(u.hero==='tracer'&&m.tracer){z=m.tracer.state(u);cap=H.P.magazine}else if(u.hero==='cassidy'&&m.cassidy){z=m.cassidy.state(u);cap=H.P.magazine}
  else if(u.hero==='genji'&&u.genjiState){z=u.genjiState;cap=C.genji.ammoCapacity}else if(m.v11?.state&&(H.P?.ammo_capacity||H.P?.pilot_ammo)){z=m.v11.state(u);cap=H.P.ammo_capacity??(z.form==='pilot'?H.P.pilot_ammo:0)}
  if(!z||!cap||!Number.isFinite(z.ammo))return false;const v=Math.max(z.ammo,Math.min(cap+over,z.ammo+n));if(v>z.ammo){z.ammo=v;z.reloadUntil=0;env.float?.(u,'+'+n+' 弹药','#5ec8ff')}return true}
 // ---- 时空脉冲枪·量子纠缠：普攻增伤 + 逐渐衰减的护盾 + 过量弹药
 function quantum(u){if(!own(u,'CHRONO_PISTOLS'))return;let p=P('CHRONO_PISTOLS');u.chronoUntil=now()+p.window;env.ring?.(u.x,u.y,50,'#5ec8ff',.3);
  if((u.chronoShieldAt||0)>now())return;u.chronoShieldAt=now()+p.shield_cd;addAmmo(u,p.overload_ammo,p.overload_ammo);let n=u.shields?.length||0;m.shield(u,p.shield_base+p.shield_bonus_ad*bonusAD(u),p.shield_duration,u,{itemEffect:true,itemId:'CHRONO_PISTOLS'});if(u.shields?.length>n){let entry=u.shields.at(-1);u.chronoShield={entry,start:now(),initial:entry.amount}}}
 // ---- 时空脉冲枪·动能装填：近战命中英雄回复弹药；没有弹匣的英雄改为攻速
 function kinetic(u){let p=P('CHRONO_PISTOLS');u.kineticAt=now();if(!addAmmo(u,p.melee_ammo))core.apply(u,'ATTACK_SPEED_BUFF',p.melee_as_duration,u,{amount:p.melee_as,tenacity:false,refresh:true,uniqueKey:'kinetic-reload'})}
 // ---- 位移技能：崩山臂铠开启余震窗口，时空脉冲枪触发量子纠缠，维和者触发翻身愈合和得儿驾
 function dashed(u){u.heroDashAt=now();if(own(u,'SEISMIC_GAUNTLET'))u.gauntletPunchUntil=now()+P('SEISMIC_GAUNTLET').punch_window;if(own(u,'BEAST_SABER')&&(u.beastStrikeCd||0)<=now())u.beastStrikeUntil=now()+P('BEAST_SABER').strike_window;quantum(u);
  if(own(u,'PEACEKEEPER')){let p=P('PEACEKEEPER');core.apply(u,'MOVE_SPEED_BUFF',p.giddy_duration,u,{amount:p.giddy_ms,decay:{to:0,duration:p.giddy_duration},tenacity:false,refresh:true,uniqueKey:'peacekeeper-ms'});
   if(live(u)&&u.hp<u.maxHp&&(u.rollHealAt||0)<=now()){u.rollHealAt=now()+p.roll_heal_cd;m.heal(u,p.roll_heal_base+p.roll_heal_bonus_ad*bonusAD(u),u,{itemEffect:true,itemId:'PEACEKEEPER'})}}}
 const start=core?.startDisplacement;
 if(start&&!start.heroItemsV21){core.startDisplacement=function(u,to,o={}){let step=(o.type??'DASH')==='DASH'&&Math.hypot(to.x-u.x,to.y-u.y)<80/* 出招时的小步移动不算位移技能 */,ok=start.apply(this,arguments);if(ok&&(o.source??u)===u&&Number.isInteger(o.abilityId)){if(step)u.heroDashAt=now();else dashed(u)}return ok};core.startDisplacement.heroItemsV21=true}
 // ---- 纳米激素枪·加速血清
 const serum=(src,t)=>{let p=P('NANO_RIFLE');core.apply(t,'MOVE_SPEED_BUFF',p.boost_duration,src,{amount:p.boost_ms,tenacity:false,refresh:true,uniqueKey:'nano-boost'})};
 if(core?.on&&!core.heroItemsV21Listen){core.heroItemsV21Listen=true;
  core.on('DisplacementStarted',e=>{if(e.sourceId!==e.targetId||!Number.isInteger(e.abilityId))return;let u=unit(e.sourceId);if(u&&now()-(u.heroDashAt??-99)>.1)dashed(u)});
  core.on('AbilityCommitted',e=>{if(e.abilityId!==3)return;let u=unit(e.sourceId);if(u?.type!=='hero'||!own(u,'NANO_RIFLE'))return;serum(u,u);let t=unit(e.targetId);if(t&&t!==u&&t.type==='hero'&&t.team===u.team&&live(t))serum(u,t)})}
 // ---- 崩山臂铠·适者生存 / 地震余波
 const survival=(u,amount,duration)=>{let p=P('SEISMIC_GAUNTLET'),cur=(u.shields||[]).filter(x=>x.gauntlet&&x.until>now()).reduce((a,x)=>a+x.amount,0),add=Math.min(amount,Math.max(0,p.shield_cap_pct*u.maxHp-cur));if(add>0)m.shield(u,add,duration,u,{gauntlet:true})};
 const punch=(u,t,event)=>{let p=P('SEISMIC_GAUNTLET');if(t.type!=='hero'||!(u.gauntletPunchUntil>now())||(u.gauntletPunchCd||0)>now())return;u.gauntletPunchUntil=0;u.gauntletPunchCd=now()+p.punch_cd;let x=t.x,y=t.y,hits=foes(u,x,y,p.quake_radius);if(!hits.includes(t))hits.push(t);env.ring?.(x,y,p.quake_radius,'#ffb347',.35);
  for(let v of hits){m.deal(v,p.punch_base+p.punch_hp_pct*u.maxHp,u,'physical',{itemEffect:true,itemId:'SEISMIC_GAUNTLET',event,hitIndex:'gauntlet'});if(live(v))m.slow(v,p.quake_slow,p.quake_slow_duration,u,null,'gauntlet-quake')}};
 // ---- 野兽等离子剑·野兽本能：普攻命中英雄积累护盾；过载突进：位移技能后的下一次伤害回复生命
 const beast=(u,t)=>{if(t.type!=='hero'||(u.beastAt??-99)+P('BEAST_SABER').beast_icd>now()+1e-6)return;let p=P('BEAST_SABER'),cur=(u.shields||[]).filter(x=>x.beast&&x.until>now()),sum=cur.reduce((a,x)=>a+x.amount,0),add=Math.min((p.beast_base+p.beast_hp_pct*u.maxHp)*(m.isMelee(u)?1:p.beast_ranged),Math.max(0,p.beast_cap_pct*u.maxHp-sum));u.beastAt=now();for(let x of cur)x.until=now()+p.beast_duration;/* 再次命中刷新已有的护盾 */if(add>0)m.shield(u,add,p.beast_duration,u,{beast:true,itemEffect:true,itemId:'BEAST_SABER'})};
 const overstrike=(u,value,event)=>{if(!((u.beastStrikeUntil||0)>now())||u.hp>=u.maxHp||!live(u))return;let p=P('BEAST_SABER');u.beastStrikeUntil=0;u.beastStrikeCd=now()+p.strike_cd;m.heal(u,Math.min(value*p.strike_lifesteal,p.strike_cap_pct*u.maxHp),u,{itemEffect:true,itemId:'BEAST_SABER',event});env.ring?.(u.x,u.y,64,'#3fe0b8',.35)};
 // ---- 防御矩阵核心·护盾系统：常驻护盾，脱战回复，挡下飞行道具时回复
 const sysMax=u=>{let p=P('DEFENSE_MATRIX');return shieldAmount(u,p.sys_base+p.sys_hp_pct*(u.maxHp||0))},sysEntry=u=>(u.shields||[]).find(x=>x.matrixSys);
 function sysAdd(u,amount){let e=sysEntry(u),max=sysMax(u),v=Math.min(max,(e?.amount||0)+amount);if(!(v>0))return;if(e)e.amount=v;else(u.shields??=[]).push({amount:v,until:now()+1e5,source:u,itemEffect:true,itemId:'DEFENSE_MATRIX',matrixSys:true});m.refreshShield(u)}
 const fromProjectile=meta=>!meta.itemEffect&&!meta.dot&&!!(meta.projectile||meta.reflected||m.activeProjectile);
 // ---- 纳米激素枪·弹跳手雷：获得的护盾量提高（与其他护盾加成直接相加）
 function shieldAmount(u,value){return (base.shieldAmount?.(u,value)??value)+(own(u,'NANO_RIFLE')?value*P('NANO_RIFLE').shield_taken:0)}
 const meleeHit=(s,t,meta)=>!meta.itemEffect&&!meta.dot&&(meta.basic?!!meta.melee:isAbility(meta)&&!meta.placed&&!meta.projectile&&!m.activeProjectile&&Math.hypot(s.x-t.x,s.y-t.y)<=P('CHRONO_PISTOLS').melee_range+(t.radius||22));
 function afterDamage(s,t,value,type,meta={}){base.afterDamage?.(s,t,value,type,meta);if(!t||!(value>0))return;
  if(t.type==='hero'){if(own(t,'DEFENSE_MATRIX')&&live(t)){let p=P('DEFENSE_MATRIX');t.matrixHurtAt=now();if(s&&s.team!==t.team&&fromProjectile(meta))sysAdd(t,value*p.sys_absorb_pct);
    if(t.hp<t.maxHp*p.eject_threshold&&(t.ejectReadyAt||0)<=now()){t.ejectReadyAt=now()+p.eject_cd;m.shield(t,t.maxHp*p.eject_shield_pct,p.eject_duration,t,{eject:true});env.ring?.(t.x,t.y,70,'#ff7ac8',.4)}}
   }
  if(!s||t.type!=='hero'||s.team===t.team)return;
  if(live(t)&&isAbility(meta)&&own(s,'SEISMIC_GAUNTLET'))punch(s,t,meta.event);
  if((meta.basic||isAbility(meta))&&!meta.itemEffect&&own(s,'BEAST_SABER'))overstrike(s,value,meta.event);
  if(own(s,'CHRONO_PISTOLS')&&meleeHit(s,t,meta))kinetic(s)}
 function onTakedown(u,t,a={}){base.onTakedown?.(u,t,a);if(t?.type==='hero'&&live(u)&&own(u,'SEISMIC_GAUNTLET')){let p=P('SEISMIC_GAUNTLET');survival(u,p.takedown_shield_pct*u.maxHp,p.takedown_shield_duration)}}
 function basicHit(u,t,a={}){base.basicHit?.(u,t,a);if(!u||!t||a.itemEffect||!live(t)||t.team===u.team)return;if(own(u,'SEISMIC_GAUNTLET'))punch(u,t,a.event);if(own(u,'BEAST_SABER'))beast(u,t)}
 function modifyOutgoing(u,t,value,type,meta={}){let v=base.modifyOutgoing?base.modifyOutgoing(u,t,value,type,meta)??value:value;if(meta.basic&&own(u,'CHRONO_PISTOLS')&&(u.chronoUntil||0)>now()&&t?.team!==u.team)v*=1+P('CHRONO_PISTOLS').basic_amp;return v}
 function tick(dt){base.tick?.(dt);const T=now();
  for(let u of env.units()){if(u.type!=='hero')continue;
   let c=u.chronoShield;if(c){let k=(T-c.start)/P('CHRONO_PISTOLS').shield_duration;if(k>=1||!live(u)||!(c.entry.amount>0))u.chronoShield=null;else{c.entry.amount=Math.min(c.entry.amount,c.initial*(1-k));m.refreshShield(u)}}
   if(!live(u))continue;
   if(own(u,'DEFENSE_MATRIX')){let p=P('DEFENSE_MATRIX');if(T-(u.matrixHurtAt??-99)>=p.sys_delay&&(sysEntry(u)?.amount||0)<sysMax(u)-1e-6)sysAdd(u,sysMax(u)*p.sys_regen_pct*dt)}
   else if(u.shields?.length&&sysEntry(u)){u.shields=u.shields.filter(x=>!x.matrixSys);m.refreshShield(u)}}}
 return {...base,shieldAmount,afterDamage,basicHit,modifyOutgoing,onTakedown,tick,quantum};
};
// 推荐出装：三位英雄把专属装备放在第一件传说装备
const I=window.ItemSystem;if(I?.recommended&&!I.recommended.v21){const rec=I.recommended;I.recommended=function(hero){let list=[...(rec.apply(this,arguments)||[])],id=window.HERO_ITEMS_V21?.[hero];if(id&&!list.includes(id)){list.unshift(id);list.length=Math.min(list.length,6)}return list};I.recommended.v21=true}
})();
