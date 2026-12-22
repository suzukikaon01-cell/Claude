/* V20 「神龙之刃」效果（参照源氏原著；V21 重做两个被动，任何英雄可用）：
 * 拔刀疾斩：位移技能后的第一次普攻或技能伤害，令当前生命值低于 50% 的敌方单位流血 1.5 秒（总伤害 25～50 按等级 + 25%额外AD，物理）；
 *   同一次普攻/技能同时命中的每个单位各判定一次；装备、符文和持续伤害不触发也不消耗；对建筑无效；流血不能暴击。
 * 龙神之剑：施放终极技能后 8 秒内，自己的暴击（普攻和能暴击的技能）附带 30% 生命偷取，并把其中 15% 的伤害转换为真实伤害。
 *   转换在护甲结算之前进行：85% 按原类型结算，15% 单独按真实伤害结算；两部分都能吸血。装备触发、持续伤害、反弹伤害不算。 */
(()=>{'use strict';
const create=window.createItemEffects;if(!create)return;
window.createItemEffects=function(env,m){
 const base=create(env,m),C=GAME_CONFIG,ID='DRAGON_EDGE',now=env.time,P=()=>C.itemParams[ID],live=u=>u&&u.hp>0&&!(u.death>0),bleeding=new Set;
 const own=u=>(u?.items||[]).some(v=>(typeof v==='string'?v:v.id)===ID)&&!window.ItemPassivesV20?.suppressed?.(u,ID);
 const dashed=u=>{if(!own(u))return;u.dragonEdge={until:now()+P().window,cast:null,seen:[]}};
 const core=m.core,start=core?.startDisplacement;
 if(start&&!start.dragonEdge){core.startDisplacement=function(u,to,o={}){let step=(o.type??'DASH')==='DASH'&&Math.hypot(to.x-u.x,to.y-u.y)<80/* 出招时的小步移动不算位移技能 */,ok=start.apply(this,arguments);if(ok&&!step&&(o.source??u)===u&&['DASH','BLINK','LEAP'].includes(o.type??'DASH')&&Number.isInteger(o.abilityId))dashed(u);return ok};core.startDisplacement.dragonEdge=true}
 if(core?.on&&!core.dragonEdgeListen){core.dragonEdgeListen=true;
  core.on('DisplacementStarted',e=>{if(e.sourceId!==e.targetId||!Number.isInteger(e.abilityId))return;let u=env.units().find(v=>v.id===e.sourceId);if(u)dashed(u)});
  core.on('AbilityCommitted',e=>{if(e.abilityId!==3)return;let u=env.units().find(v=>v.id===e.sourceId);if(u?.type==='hero'&&own(u)){u.dragonAwakenUntil=now()+P().awaken_duration}})}
 const awake=u=>(u?.dragonAwakenUntil||0)>now()&&own(u),ownCrit=meta=>meta.critical&&!meta.itemEffect&&!meta.delayed&&!meta.dot&&!meta.reflected&&!meta.reflection;
 // 先从暴击伤害里分出 15%，其余照常结算；分出的部分在命中确认后按真实伤害结算，会自己走一遍增伤
 function modifyOutgoing(u,t,value,type,meta={}){if(meta.dragonTrue)delete meta.dragonTrue;if(type!=='true'&&value>0&&ownCrit(meta)&&t?.team!==u?.team&&awake(u)){meta.dragonTrue=value*P().awaken_true_ratio;value-=meta.dragonTrue}return base.modifyOutgoing?base.modifyOutgoing(u,t,value,type,meta)??value:value}
 // 范围技能的吸血效率与普通生命偷取一致
 const vamp=(u,meta)=>{let i=meta.event?.index,s=!meta.basic&&Number.isInteger(i)?u.skills?.[i]:null;return s&&s.target!=='unit'?(C.aoeVampEfficiency??.33):1};
 function awakenHit(u,t,dealt,type,meta){if(!(dealt>0)||t.team===u.team||!live(u))return;
  if(ownCrit(meta)&&awake(u)){m.heal(u,dealt*P().awaken_lifesteal*vamp(u,meta),u,{lifesteal:true,itemId:ID});let part=meta.dragonTrue;delete meta.dragonTrue;
   if(part>0&&live(t))m.deal(t,part,u,'true',{event:meta.event,itemEffect:true,itemId:ID,hitIndex:'dragon-true',dragonVamp:(P().awaken_lifesteal+(meta.basic&&type==='physical'?u.lifesteal||0:0))*vamp(u,meta)})}
  else if(meta.dragonVamp)m.heal(u,dealt*meta.dragonVamp,u,{lifesteal:true,itemId:ID})}
 // 流血总伤害：25～50（1～18 级线性）+ 25% 额外AD，施加时结算
 const bleedTotal=u=>{let p=P(),k=Math.max(0,Math.min(1,((u.level||1)-1)/17));return p.bleed_min+(p.bleed_max-p.bleed_min)*k+p.bleed_bonus_ad*Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0))};
 function afterDamage(u,t,amount,type,meta={}){base.afterDamage?.(u,t,amount,type,meta);if(u&&t)awakenHit(u,t,amount,type,meta);let z=u?.dragonEdge;if(!z||!t||t.team===u.team)return;
  if(now()>z.until||!own(u)){u.dragonEdge=null;return}
  if(meta.itemEffect||meta.runeProc||meta.delayed||meta.dot||meta.reflected||meta.summoner||meta.spiritTransfer||meta.vowTransfer||!['hero','minion','monster'].includes(t.type))return;
  let key=meta.event?.castId??null;if(z.cast===null)z.cast=key??'none';else if(key===null||z.cast!==key)return;
  if(z.seen.includes(t.id))return;z.seen.push(t.id);let p=P();
  if(!live(t)||!(t.hp<t.maxHp*p.hp_threshold))return;
  t.dragonBleed={source:u,per:bleedTotal(u)/p.bleed_ticks,left:p.bleed_ticks,step:p.bleed_duration/p.bleed_ticks,next:now()+p.bleed_duration/p.bleed_ticks};bleeding.add(t);env.ring?.(t.x,t.y,40,'#5fe0a0',.25)}
 function tick(dt){base.tick?.(dt);
  for(let t of [...bleeding]){let b=t.dragonBleed;if(b&&live(t))while(t.dragonBleed===b&&b.left>0&&b.next<=now()+1e-9){b.left--;b.next+=b.step;m.deal(t,b.per,b.source,'physical',{itemEffect:true,itemId:ID,dot:true,hitIndex:'dragon-bleed'})}if(!b||!live(t)||!(b.left>0)){if(t.dragonBleed===b)t.dragonBleed=null;if(!t.dragonBleed)bleeding.delete(t)}}}
 return {...base,modifyOutgoing,tick,afterDamage};
};
})();
