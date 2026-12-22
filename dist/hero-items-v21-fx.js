/* V21 崩山臂铠 / 防御矩阵核心 / 纳米激素枪 被动效果（接入现有 createItemEffects 钩子：afterDamage / modifyIncoming / basicHit）。 */
(()=>{'use strict';
const create=window.createItemEffects;if(!create)return;
window.createItemEffects=function(env,m){
 const base=create(env,m),C=GAME_CONFIG,now=env.time,P=id=>C.itemParams[id],live=u=>u&&u.hp>0&&!(u.death>0),core=m.core;
 const own=(u,id)=>(u?.items||[]).some(v=>(typeof v==='string'?v:v.id)===id)&&!window.ItemPassivesV20?.suppressed?.(u,id);
 const isAbility=meta=>Number.isInteger(meta?.event?.index)&&meta.event.index>=0&&!meta.basic&&!meta.itemEffect;
 // 火箭重拳：自身位移技能后开启窗口
 const start=core?.startDisplacement;
 if(start&&!start.heroItemsV21){core.startDisplacement=function(u,to,o={}){let step=(o.type??'DASH')==='DASH'&&Math.hypot(to.x-u.x,to.y-u.y)<80/* 出招时的小步移动不算位移技能 */,ok=start.apply(this,arguments);if(step)return ok;if(ok&&(o.source??u)===u&&own(u,'SEISMIC_GAUNTLET')&&Number.isInteger(o.abilityId))u.gauntletPunchUntil=now()+P('SEISMIC_GAUNTLET').punch_window;if(ok&&(o.source??u)===u&&own(u,'CHRONO_PISTOLS')&&Number.isInteger(o.abilityId)){u.chronoUntil=now()+P('CHRONO_PISTOLS').window;env.ring?.(u.x,u.y,50,'#5ec8ff',.3)}return ok};core.startDisplacement.heroItemsV21=true}
 if(core?.on&&!core.heroItemsV21Listen){core.heroItemsV21Listen=true;
  const boost=(src,t)=>{if(!src||!t||t.type!=='hero'||t.team!==src.team||t===src||!own(src,'NANO_RIFLE'))return;let p=P('NANO_RIFLE'),k='nanoBoost'+src.id;if((t[k]||-99)>now())return;t[k]=now()+p.boost_cd;core.apply(t,'MOVE_SPEED_BUFF',p.boost_duration,src,{amount:p.boost_ms,tenacity:false,uniqueKey:'nano-boost'})};
  const unit=id=>env.units().find(v=>v.id===id);
  core.on('HealingApplied',e=>boost(unit(e.sourceId),unit(e.targetId)));core.on('ShieldApplied',e=>boost(unit(e.sourceId),unit(e.targetId)))}
 // 火箭重拳：普攻或命中敌方英雄的技能都可以触发
 const punch=(u,t,event)=>{let p=P('SEISMIC_GAUNTLET');if(!(u.gauntletPunchUntil>now())||(u.gauntletPunchCd||0)>now())return;u.gauntletPunchUntil=0;u.gauntletPunchCd=now()+p.punch_cd;m.deal(t,p.punch_base+p.punch_hp_pct*u.maxHp,u,'physical',{itemEffect:true,itemId:'SEISMIC_GAUNTLET',event,hitIndex:'gauntlet'});env.ring?.(t.x,t.y,55,'#ffb347',.3)};
 function afterDamage(s,t,value,type,meta={}){base.afterDamage?.(s,t,value,type,meta);if(!s||!t||!(value>0))return;
  if(t.type==='hero'&&s.team!==t.team&&isAbility(meta)){
   if(own(s,'SEISMIC_GAUNTLET')){let p=P('SEISMIC_GAUNTLET'),cast=meta.event.castId??('t'+Math.floor(now()*10)),g=s.gauntletCast;if(!g||g.id!==cast)g=s.gauntletCast={id:cast,hit:new Set};if(!g.hit.has(t.id)&&g.hit.size<p.shield_targets){g.hit.add(t.id);let cur=(s.shields||[]).filter(x=>x.gauntlet&&x.until>now()).reduce((a,x)=>a+x.amount,0),add=Math.min(p.shield_base+p.shield_hp_pct*s.maxHp,Math.max(0,p.shield_cap_pct*s.maxHp-cur));if(add>0)m.shield(s,add,p.shield_duration,s,{gauntlet:true})}if(p.punch_skill&&live(t))punch(s,t,meta.event)}
   if(own(s,'PEACEKEEPER')&&!meta.itemEffect&&live(t)){let p=P('PEACEKEEPER');if(p.proc_cd>0&&p.skill_proc&&now()>=(s.peaceReadyAt||0)){s.peaceReadyAt=now()+p.proc_cd;let bonusAd=Math.max(0,(s.attack||0)-(s.baseAttack??s.attack??0));m.deal(t,p.bonus_base+p.bonus_ad_ratio*bonusAd,s,'physical',{itemEffect:true,itemId:'PEACEKEEPER',hitIndex:'peacekeeper'});env.ring?.(t.x,t.y,45,'#c9643c',.3)}}
   }
  // 生物毒素：普攻与技能都能触发，附加伤害对每名目标有独立冷却
  if(t.type==='hero'&&s.team!==t.team&&!meta.itemEffect&&(meta.basic||isAbility(meta))&&live(t)&&own(s,'NANO_RIFLE')){let p=P('NANO_RIFLE'),k='nanoDose'+s.id;core.apply(t,'HEAL_REDUCTION',p.grievous_duration,s,{amount:p.grievous,uniqueKey:'nano-grievous'});if(p.dose_cd>0&&(t[k]||-99)<=now()){t[k]=now()+p.dose_cd;m.deal(t,p.dose_base+p.dose_ap*(s.ap||0),s,'magic',{itemEffect:true,itemId:'NANO_RIFLE',hitIndex:'nano-dose'})}}
  if(t.type==='hero'&&own(t,'DEFENSE_MATRIX')&&live(t)){let p=P('DEFENSE_MATRIX');if(t.hp<t.maxHp*p.eject_threshold&&(t.ejectReadyAt||0)<=now()){t.ejectReadyAt=now()+p.eject_cd;m.shield(t,t.maxHp*p.eject_shield_pct,p.eject_duration,t,{eject:true});env.ring?.(t.x,t.y,70,'#ff7ac8',.4)}}}
 function modifyIncoming(t,value,s,type,meta={}){let v=base.modifyIncoming?.(t,value,s,type,meta)??value;if(own(t,'DEFENSE_MATRIX')&&(meta.projectile||meta.reflected)&&type!=='true')v*=1-P('DEFENSE_MATRIX').projectile_reduction;return v}
 function basicHit(u,t,a={}){base.basicHit?.(u,t,a);if(u&&t&&!a.itemEffect&&live(t)&&t.team!==u.team&&own(u,'PEACEKEEPER')){let p=P('PEACEKEEPER'),ready;if(p.proc_cd>0){ready=now()>=(u.peaceReadyAt||0);if(ready)u.peaceReadyAt=now()+p.proc_cd}else{u.peaceCount=(u.peaceCount||0)+1;ready=u.peaceCount>=p.every;if(ready)u.peaceCount=0}if(ready){let bonusAd=Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0)),crit=!['tower','nexus','inhibitor'].includes(t.type)&&(env.random?.()??Math.random())<(u.crit||0);m.deal(t,(p.bonus_base+p.bonus_ad_ratio*bonusAd)*(crit?(C.baseCritMultiplier??1.75)+(u.critDamageBonus||0):1),u,'physical',{itemEffect:true,itemId:'PEACEKEEPER',event:a.event,hitIndex:'peacekeeper',displayCritical:crit});env.ring?.(t.x,t.y,45,'#c9643c',.3)}if(a.critical&&t.type==='hero')core.apply(u,'MOVE_SPEED_BUFF',p.crit_ms_duration,u,{amount:p.crit_ms,tenacity:false,refresh:true,uniqueKey:'peacekeeper-ms'})}if(!u||!t||a.itemEffect||!live(t)||t.team===u.team||!own(u,'SEISMIC_GAUNTLET'))return;punch(u,t,a.event)}
 function modifyOutgoing(u,t,value,type,meta={}){let v=base.modifyOutgoing?base.modifyOutgoing(u,t,value,type,meta)??value:value;if(meta.basic&&own(u,'CHRONO_PISTOLS')&&(u.chronoUntil||0)>now()&&t?.team!==u.team)v*=1+P('CHRONO_PISTOLS').basic_amp;return v}
 return {...base,afterDamage,modifyIncoming,basicHit,modifyOutgoing};
};
// 推荐出装：三位英雄把专属装备放在第一件传说装备
const I=window.ItemSystem;if(I?.recommended&&!I.recommended.v21){const rec=I.recommended;I.recommended=function(hero){let list=[...(rec.apply(this,arguments)||[])],id=window.HERO_ITEMS_V21?.[hero];if(id&&!list.includes(id)){list.unshift(id);list.length=Math.min(list.length,6)}return list};I.recommended.v21=true}
})();
