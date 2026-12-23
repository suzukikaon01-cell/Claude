/* V21 新增三件原创传说装备（任何英雄可买）。价格按属性金币价值 + 被动溢价定价，写入 items-price-v19 的固定价。
 * 雷涌短刃：攻击力45 攻速35% 暴击25% 移速4%；每第 4 次普攻放出连锁闪电（最多 5 个目标）。
 * 攻城重锤：攻击力40 生命400 基础生命回复150%；孤军（附近无友方英雄）时受到伤害 -15%；每第 5 次普攻重击，对防御塔造成巨额伤害。
 * 回环之弧：攻击力55 穿甲18 技能急速20；对敌方英雄的击杀/助攻立即返还大招 15% 的冷却。
 * 血手：生命400 韧性20%；50% 基础攻击力转为额外攻击力；生命将低于 30% 时获得 60% 额外生命的护盾（数值对齐端游 16.21，名字与图标原创）。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C?.items)return;
const DEFS=[
 {id:'STORM_EDGE',name:'雷涌短刃',category:'physical',stats:{attack:45,bonusAS:.35,crit:.25,movePct:.04},recipe:['C_3086','C_1037'],icon:'雷',color:'#7fd1ff',cost:3000,
  statText:'攻击力 +45 · 攻速 +35% · 暴击 +25% · 移速 +4%',
  passive:'雷涌：每第 4 次普攻放出连锁闪电，在 500 码内最多跳跃 5 个敌人，每个造成 90 + 40%额外AD 魔法伤害（对小兵 200%，可暴击时伤害 ×1.5）。',
  params:{every:4,radius:500,targets:5,base:90,bonus_ad_ratio:.4,minion_mult:2,crit_mult:1.5}},
 {id:'SIEGE_MAUL',name:'攻城重锤',category:'physical',stats:{attack:40,hp:400,baseHpRegenPct:1.5},recipe:['C_1037','C_1011','C_1006'],icon:'锤',color:'#d08a3c',cost:3000,
  statText:'攻击力 +40 · 生命 +400 · 基础生命回复 +150%',
  passive:'孤军：1400 码内没有友方英雄时，受到的伤害降低 15%。破城：每第 5 次普攻重击，额外造成 60%基础攻击力 + 3%最大生命 物理伤害；对防御塔、水晶和召唤水晶改为 250% 基础攻击力。',
  params:{alone_radius:1400,alone_reduction:.15,every:5,base_ad_ratio:.6,hp_ratio:.03,structure_base_ad_ratio:2.5}},
 {id:'RECOIL_ARC',name:'回环之弧',category:'physical',stats:{attack:55,armorPenFlat:18,abilityHaste:20},recipe:['C_3133','C_3134'],icon:'弧',color:'#9b8cff',cost:3000,
  statText:'攻击力 +55 · 穿甲 +18 · 技能急速 +20',
  passive:'回环：10 秒内对其造成过伤害的敌方英雄阵亡时（击杀或助攻），立即返还大招基础冷却的 15%。',
  params:{assist_window:10,refund:.15}},
 {id:'BLOOD_FIST',name:'血手',category:'physical',stats:{hp:400,tenacity:.2},recipe:['C_1037','C_2021','ruby'],icon:'拳',color:'#e0453a',cost:3200,
  statText:'生命 +400 · 韧性 +20%',
  passive:'浴血：获得相当于 50% 基础攻击力的额外攻击力。生命线：受到将使生命低于 30% 的伤害时，先获得相当于 60% 额外生命值的护盾，在 4.5 秒内逐渐衰减（冷却 90 秒）。',
  params:{base_ad_to_bonus_ad:.5,hp_threshold:.3,shield_bonus_hp_ratio:.6,shield_duration:4.5,decay_delay:.75,cooldown:90}}
];
for(let d of DEFS){if(C.items.some(i=>i.id===d.id))continue;C.items.push({id:d.id,name:d.name,category:d.category,stats:d.stats,passive:d.passive,uniqueGroups:[],icon:d.icon,color:d.color,quality:'传说',sellRatio:.7,statText:d.statText,desc:d.statText+'；'+d.passive,cost:d.cost,recipe:d.recipe,components:[...d.recipe],buildsInto:[],availableModes:['SR','ARAM'],tier:'LEGENDARY',iconUrl:'assets/items/'+d.id+'.png',boots:false,legendary:true,purchaseRestrictions:'NONE',v20:true});(C.itemParams??={})[d.id]=d.params}
window.ORIGINAL_ITEMS_V21=DEFS.map(d=>d.id);
// V21 坦克平衡：双生守护、千变者贾修的战斗中额外双抗放大 30% → 20%，且两者不再叠乘（只取较高者，见 items-v6 / items-v12）
{let ip=C.itemParams||{};if(ip.twinguard){ip.twinguard.bonus_armor_amp=.2;ip.twinguard.bonus_mr_amp=.2}if(ip.JAKSHO_THE_PROTEAN)ip.JAKSHO_THE_PROTEAN.bonus_resist_amp=.2;
 for(let it of C.items){if(it.id==='JAKSHO_THE_PROTEAN'){it.passive='持续英雄战斗5秒后额外双抗提高20%，脱战清除；与双生守护的同类加成不叠加，取较高者。';it.desc=(it.statText||'')+'；'+it.passive}
  if(it.id==='twinguard'){it.passive='战斗每秒获得坚忍，满5层后额外双抗提高20%、韧性提高、模型变大（不增加射程）；与千变者贾修的同类加成不叠加，取较高者。';it.desc=(it.statText||'')+'；'+it.passive}}}
// 本文件加载两次：第一次（装备系统建立索引前）登记装备；第二次（createItemEffects 定义后）挂接被动效果
const create=window.createItemEffects;if(!create||create.originalItemsV21)return;
window.createItemEffects=function(env,m){
 const base=create(env,m),now=env.time,P=id=>C.itemParams[id],live=u=>u&&u.hp>0&&!(u.death>0),core=m.core;
 const own=(u,id)=>(u?.items||[]).some(v=>(typeof v==='string'?v:v.id)===id)&&!window.ItemPassivesV20?.suppressed?.(u,id);
 const structure=t=>['tower','nexus','inhibitor'].includes(t?.type);
 const bonusAD=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0));
 if(core?.on&&!core.originalItemsV21){core.originalItemsV21=true;
  core.on('UnitKilled',e=>{let us=env.units(),dead=us.find(v=>v.id===e.targetId);if(!dead||dead.type!=='hero')return;let p=P('RECOIL_ARC');
   for(let u of us){if(u.type!=='hero'||u.team===dead.team||!own(u,'RECOIL_ARC'))continue;let hit=dead.recoilHits?.[u.id];if(u.id!==e.sourceId&&!(hit&&now()-hit<=p.assist_window))continue;let sk=u.skills?.[3],cd=Array.isArray(sk?.cd)?sk.cd[Math.max(0,Math.min(sk.cd.length,u.skillRanks?.[3]||1)-1)]:sk?.cd;if(u.cd&&cd>0){u.cd[3]=Math.max(0,u.cd[3]-cd*p.refund);env.ring?.(u.x,u.y,60,'#9b8cff',.4)}}})}
 function chain(u,t,a){let p=P('STORM_EDGE'),hit=new Set,cur=t,crit=(env.random?.()??Math.random())<(u.crit||0),dmg=(p.base+p.bonus_ad_ratio*bonusAD(u))*(crit?p.crit_mult:1);
  for(let k=0;k<p.targets&&cur;k++){hit.add(cur.id);m.deal(cur,dmg*(cur.type==='minion'?p.minion_mult:1),u,'magic',{itemEffect:true,itemId:'STORM_EDGE',event:a.event,hitIndex:'storm'+k,displayCritical:crit});
   let prev=cur;cur=null;let bd=p.radius;for(let v of env.units()){if(!live(v)||v.team===u.team||hit.has(v.id)||!['hero','minion','monster'].includes(v.type)||v.untargetable>0)continue;let d=Math.hypot(v.x-prev.x,v.y-prev.y);if(d<bd){bd=d;cur=v}}
   if(cur)env.line?.(prev,cur,'#9fe0ff',3,.2)}env.ring?.(t.x,t.y,40,'#9fe0ff',.25)}
 function basicHit(u,t,a={}){base.basicHit?.(u,t,a);if(!u||!t||a.itemEffect||!live(t)||t.team===u.team)return;
  if(own(u,'STORM_EDGE')&&!structure(t)){u.stormCount=(u.stormCount||0)+1;if(u.stormCount>=P('STORM_EDGE').every){u.stormCount=0;chain(u,t,a)}}
  if(own(u,'SIEGE_MAUL')){let p=P('SIEGE_MAUL');u.maulCount=(u.maulCount||0)+1;if(u.maulCount>=p.every){u.maulCount=0;let b=u.baseAttack??u.attack??0,v=structure(t)?p.structure_base_ad_ratio*b:p.base_ad_ratio*b+p.hp_ratio*(u.maxHp||0);m.deal(t,v,u,'physical',{itemEffect:true,itemId:'SIEGE_MAUL',event:a.event,hitIndex:'maul'});env.ring?.(t.x,t.y,55,'#d08a3c',.3)}}}
 function afterDamage(s,t,value,type,meta={}){base.afterDamage?.(s,t,value,type,meta);if(s&&t&&t.type==='hero'&&s.type==='hero'&&s.team!==t.team&&value>0)(t.recoilHits??={})[s.id]=now()}
 function modifyIncoming(t,value,s,type,meta={}){let v=base.modifyIncoming?.(t,value,s,type,meta)??value;if(own(t,'SIEGE_MAUL')&&type!=='true'){let p=P('SIEGE_MAUL');if(!env.units().some(a=>a!==t&&a.type==='hero'&&a.team===t.team&&live(a)&&Math.hypot(a.x-t.x,a.y-t.y)<=p.alone_radius))v*=1-p.alone_reduction}return v}
 // 血手·浴血：额外攻击力 = 50% 基础攻击力
 function deriveStats(u,s,ratio){if(own(u,'BLOOD_FIST'))u.attack+=(u.baseAttack||0)*P('BLOOD_FIST').base_ad_to_bonus_ad;/* 先加攻击力，再吃其他装备的百分比攻击力加成 */base.deriveStats?.(u,s,ratio)}
 // 血手·生命线：在扣血前判断，护盾先吸收这一次伤害
 function afterShield(t,value,s,type,meta={}){let left=base.afterShield?.(t,value,s,type,meta)??value;if(!(left>0)||t?.type!=='hero'||!live(t)||!own(t,'BLOOD_FIST')||(t.bloodFistReadyAt||0)>now())return left;let p=P('BLOOD_FIST');if(t.hp-left>=t.maxHp*p.hp_threshold)return left;
  let amount=(t.bonusHp||0)*p.shield_bonus_hp_ratio;if(!(amount>0))return left;let n=t.shields?.length||0;m.shield(t,amount,p.shield_duration,t,{itemEffect:true,itemId:'BLOOD_FIST'});let entry=t.shields?.length>n?t.shields.at(-1):null;if(!entry)return left;
  t.bloodFistReadyAt=now()+p.cooldown;t.bloodFistShield={entry,start:now(),initial:entry.amount};env.ring?.(t.x,t.y,(t.radius||28)+34,'#e0453a',.45);env.itemFeedback?.('BLOOD_FIST',t);
  let used=Math.min(left,entry.amount);entry.amount-=used;m.refreshShield?.(t);return left-used}
 function tick(dt){base.tick?.(dt);for(let u of env.units()){let f=u.bloodFistShield;if(!f)continue;let p=P('BLOOD_FIST'),k=(now()-f.start-p.decay_delay)/(p.shield_duration-p.decay_delay);if(!live(u)||k>=1||!(f.entry.amount>0)){u.bloodFistShield=null;continue}if(k>0){f.entry.amount=Math.min(f.entry.amount,f.initial*(1-k));m.refreshShield?.(u)}}}
 function draw(ctx){base.draw?.(ctx);let vis=env.visible||(()=>true);for(let u of env.units()){let f=u.bloodFistShield;if(!f||!live(u)||!vis(u))continue;ctx.save();ctx.globalAlpha=.25+.5*Math.min(1,f.entry.amount/Math.max(1,f.initial));ctx.strokeStyle='#e0453a';ctx.lineWidth=5;ctx.shadowColor='#ff8a70';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||28)+10,0,Math.PI*2);ctx.stroke();ctx.restore()}}
 return {...base,basicHit,afterDamage,modifyIncoming,deriveStats,afterShield,tick,draw};
};
window.createItemEffects.originalItemsV21=true;
})();
