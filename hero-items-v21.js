/* V21 六件《守望先锋》角色武器（任何英雄可买、被动对所有英雄生效）。最终属性见 item-passives-v20.js 的 SIGNATURE_BUFF_V21，价格见 items-price-v19.js（3600～3750），效果逻辑在 hero-items-v21-fx.js。
 * 被动 = 对应角色的现行威能（2026年12月8日补丁），按用户挑选的组合改写：
 *   维和者：翻身愈合、得儿驾；时空脉冲枪：量子纠缠、动能装填；纳米激素枪：弹跳手雷、加速血清；防御矩阵核心：护盾系统、小兔之力；崩山臂铠：适者生存、地震余波；野兽等离子剑（D.Mon）：野兽本能（原作：剑命中回复屏障 40）、过载突进（原作：突进斩 125% 吸血）。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C?.items)return;
const DEFS=[
 {id:'SEISMIC_GAUNTLET',name:'崩山臂铠',category:'defense',stats:{attack:25,hp:600,armor:30,abilityHaste:10},recipe:['C_1011','C_1029','C_1029','C_3133'],icon:'拳',color:'#ffb347',cost:3400,
  statText:'攻击力 +25 · 生命 +600 · 护甲 +30 · 技能急速 +10',
  passive:'适者生存：参与击杀敌方英雄时，获得 12%最大生命 的护盾，持续5秒，最多叠加到25%最大生命。地震余波：施放位移技能后3秒内，下一次普攻或技能命中敌方英雄时引发余震，对目标250码内的敌人造成 80+5%最大生命 物理伤害，并减速60%，持续2秒（冷却6秒）。',
  params:{shield_cap_pct:.25,takedown_shield_pct:.12,takedown_shield_duration:5,punch_window:3,punch_base:80,punch_hp_pct:.05,punch_cd:6,quake_radius:250,quake_slow:.6,quake_slow_duration:2}},
 {id:'DEFENSE_MATRIX',name:'防御矩阵核心',category:'defense',stats:{hp:550,armor:45,mr:40},recipe:['C_1011','C_1031','C_1057'],icon:'矩',color:'#ff7ac8',cost:3000,
  statText:'生命 +550 · 护甲 +45 · 魔抗 +40',
  passive:'护盾系统：拥有一层最多 80+5%最大生命 的能量护盾，4秒没有受到伤害后，每秒回复其25%。受到飞行道具（普攻弹道和技能弹道）伤害时，按该次伤害的25%恢复这层护盾。小兔之力：生命值低于30%时，获得 25%最大生命 的护盾，持续3秒（冷却60秒）。',
  params:{sys_base:80,sys_hp_pct:.05,sys_delay:4,sys_regen_pct:.25,sys_absorb_pct:.25,eject_threshold:.3,eject_shield_pct:.25,eject_duration:3,eject_cd:60}},
 {id:'BEAST_SABER',name:'野兽等离子剑',category:'physical',stats:{attack:65,hp:500},recipe:['C_1011','C_1037','C_1037'],icon:'剑',color:'#3fe0b8',cost:3800,
  statText:'攻击力 +65 · 生命 +500',
  passive:'野兽本能：普攻命中敌方英雄时，获得 20+0.8%最大生命 的护盾，持续4秒，最多叠加到8%最大生命（每0.5秒最多触发一次，远程英雄减半）。过载突进：施放位移技能后3秒内，下一次普攻或技能伤害敌方英雄时，回复该次伤害125%的生命值，最多10%最大生命（冷却6秒，满血时不消耗）。',
  params:{beast_base:20,beast_hp_pct:.008,beast_cap_pct:.08,beast_duration:4,beast_icd:.5,beast_ranged:.5,strike_window:3,strike_lifesteal:1.25,strike_cap_pct:.1,strike_cd:6}},
 {id:'PEACEKEEPER',name:'维和者',category:'physical',stats:{attack:55,crit:.25,armorPenFlat:15},recipe:['C_6670','C_1037','sword'],icon:'维',color:'#c9643c',cost:3500,
  statText:'攻击力 +55 · 暴击 +25% · 穿甲 +15',
  passive:'翻身愈合：施放位移技能后回复 60+30%额外AD 生命值（冷却6秒，满血时不消耗）。得儿驾：施放位移技能后移动速度+45%，在2秒内逐渐衰减。',
  params:{roll_heal_base:60,roll_heal_bonus_ad:.3,roll_heal_cd:6,giddy_ms:.45,giddy_duration:2}},
 {id:'CHRONO_PISTOLS',name:'时空脉冲枪',category:'physical',stats:{attack:45,crit:.25,armorPenFlat:10,movePct:.08},recipe:['C_6670','C_3134','sword'],icon:'脉',color:'#5ec8ff',cost:3200,
  statText:'攻击力 +45 · 暴击 +25% · 穿甲 +10 · 移速 +8%',
  passive:'量子纠缠：施放位移技能后3秒内，普攻伤害提高35%（连射的每一发都生效）；同时获得 50+30%额外AD 的护盾，在6秒内逐渐衰减，使用弹匣的英雄再获得20发弹药，可以超出弹匣上限（护盾和弹药冷却8秒）。动能装填：近战普攻，或在200码内用非弹道技能命中敌方英雄时，立即回复20发弹药并取消换弹；不使用弹匣的英雄改为攻速+30%，持续3秒。',
  params:{window:3,basic_amp:.35,shield_base:50,shield_bonus_ad:.3,shield_duration:6,shield_cd:8,overload_ammo:20,melee_ammo:20,melee_range:200,melee_as:.3,melee_as_duration:3}},
 {id:'NANO_RIFLE',name:'纳米激素枪',category:'magic',stats:{ap:100,healShieldPower:.15,abilityHaste:25,magicPenFlat:15},recipe:['C_3108','C_3114','C_1026'],icon:'激',color:'#7fd6ff',cost:3100,
  statText:'法术强度 +100 · 治疗与护盾强度 +15% · 技能急速 +25 · 法术穿透 +15',
  passive:'弹跳手雷：你获得的护盾量提高25%。加速血清：施放终极技能时，你和终极技能指定的友方英雄移动速度+25%，持续6秒。',
  params:{shield_taken:.25,boost_ms:.25,boost_duration:6}}];
C.itemParams??={};
for(let d of DEFS){if(C.items.some(i=>i.id===d.id))continue;
 C.items.push({id:d.id,name:d.name,category:d.category,stats:d.stats,passive:d.passive,uniqueGroups:[],icon:d.icon,quality:'传说',sellRatio:.7,statText:d.statText,desc:d.statText+'；'+d.passive,cost:d.cost,recipe:d.recipe,components:[...d.recipe],buildsInto:[],availableModes:['SR','ARAM'],tier:'LEGENDARY',iconUrl:'assets/items/'+d.id+'.png',boots:false,legendary:true,purchaseRestrictions:'NONE',v20:true,
  params:{__description:d.passive,price:d.cost,combine_cost:0,name:d.name,category:d.category,tier:'LEGENDARY',recipe:JSON.stringify(d.recipe),icon:'assets/items/'+d.id+'.png',builds_into:'[]',sell_ratio:.7,...d.params},...d.stats});
 C.itemParams[d.id]=C.items.at(-1).params;
 for(let part of new Set(d.recipe)){let c=C.items.find(i=>i.id===part);if(c?.params){try{let b=JSON.parse(c.params.builds_into||'[]');if(!b.includes(d.id)){b.push(d.id);c.params.builds_into=JSON.stringify(b)}}catch{}if(Array.isArray(c.buildsInto)&&!c.buildsInto.includes(d.id))c.buildsInto.push(d.id)}}
 (C.itemsV20??=[]).push({id:d.id,color:d.color,icon:d.icon})}
window.HERO_ITEMS_V21={anvil:'SEISMIC_GAUNTLET',dva:'DEFENSE_MATRIX',ana:'NANO_RIFLE',cassidy:'PEACEKEEPER',tracer:'CHRONO_PISTOLS',dmon:'BEAST_SABER'};
})();
