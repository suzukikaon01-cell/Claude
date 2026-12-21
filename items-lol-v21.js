/* V21 法师装备与心之钢属性对齐端游。
 * 法师装备：只把低于端游的属性抬到端游值，不削弱已有的更高数值；被动按端游描述同步（瑞莱减速1秒、巫妖6%移速、炽天使1000法力、卢登剩余回声=20%回声伤害）。
 * 心之钢：基础属性与「巨像之力」被动全部同步端游（900生命/100%基础生命回复；3秒蓄力，70+6%最大生命，10%转化永久生命，每目标30秒）。
 * 本文件会加载两次：items-v6 之前（让被动的蓄力/距离默认值生效）和 items-price-v19 之前（让后加载的装备也被覆盖、价格按新属性重算）。
 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C?.items)return;
const MAGE={
  luden:{mana:600,abilityHaste:20},
  morello:{hp:350},
  archangel:{ap:70,mana:600},
  seraph:{ap:70,mana:1000},
  rylai:{hp:400},
  nashor:{ap:80,bonusAS:.5,abilityHaste:15},
  HEXTECH_ROCKETBELT:{ap:70,abilityHaste:15},
  MALIGNANCE:{abilityHaste:20},
  C_3108:{ap:35},
  lich:{movePct:.06}
};
// 法师装备被动（以端游 16.21 Data Dragon 描述为准；我方已强于端游的被动不削弱）。
const MAGE_PASSIVES={
  rylai:{slow:.3,slow_duration:1},
  lich:{move_speed_pct:.06},
  seraph:{mana:1000},
  luden:{secondary_targets:5,per_missing_target_damage:15,per_missing_target_ap_ratio:.016}
};
const HEARTSTEEL_STATS={hp:900,abilityHaste:0,baseHpRegenPct:1};
const HEARTSTEEL_PARAMS={hp:900,ability_haste:0,base_hp_regen_pct:1,proc_range:700,charge_duration:3,damage_flat:70,max_hp_damage_pct:.06,permanent_hp_from_proc_damage:.1,per_target_cd:30};
const byId=id=>C.items.find(i=>i.id===id);
for(const[id,stats]of Object.entries(MAGE)){const it=byId(id);if(!it)continue;it.stats??={};for(const[k,v]of Object.entries(stats))if(!(it.stats[k]>=v))it.stats[k]=v}
const hs=byId('heartsteel');if(hs){hs.stats??={};Object.assign(hs.stats,HEARTSTEEL_STATS);for(const k of Object.keys(hs.stats))if(hs.stats[k]===0)delete hs.stats[k]}
for(const[id,v]of Object.entries(MAGE_PASSIVES))if(C.itemParams?.[id])Object.assign(C.itemParams[id],v);
if(C.itemParams?.heartsteel)Object.assign(C.itemParams.heartsteel,HEARTSTEEL_PARAMS);
// 所有百分比护甲穿透 / 百分比法术穿透装备 +5 个百分点（文件会加载两次，用标记避免重复叠加）；法师三级鞋（灵能使之靴）百分比法穿固定为 12%。
const PEN_SET={B_3175:.12},mpenItems=[];
for(const it of C.items){const st=it.stats;if(!(st?.magicPenPct>0))continue;mpenItems.push(it.id);if(it._mpenBonus)continue;it._mpenBonus=true;
 const before=st.magicPenPct;st.magicPenPct=PEN_SET[it.id]??+(before+.05).toFixed(4);if(typeof it.magicPenPct==='number')it.magicPenPct=st.magicPenPct;
 for(const pr of new Set([C.itemParams?.[it.id],it.params]))if(pr&&pr.magic_pen_pct>0)pr.magic_pen_pct=st.magicPenPct;
 const from=Math.round(before*100)+'%',to=Math.round(st.magicPenPct*100)+'%';
 for(const k of ['statText','desc','passive'])if(typeof it[k]==='string')it[k]=it[k].split('百分比法穿 +'+from).join('百分比法穿 +'+to).split(from+'法术穿透').join(to+'法术穿透').split(from+'法术穿透').join(to+'法术穿透')}
// 所有百分比护甲穿透装备 +5 个百分点（文件会加载两次，用标记避免重复叠加）。
const PEN_BONUS=.05,penItems=[],ARMOR_PEN_SET={C_3035:.18}; // 小件（最后的轻语）保持 18%
for(const it of C.items){const st=it.stats;if(!(st?.armorPenPct>0))continue;penItems.push(it.id);if(it._penBonus)continue;it._penBonus=true;
 const before=st.armorPenPct;st.armorPenPct=ARMOR_PEN_SET[it.id]??+(before+PEN_BONUS).toFixed(4);if(typeof it.armorPenPct==='number')it.armorPenPct=st.armorPenPct;
 const ps=new Set([C.itemParams?.[it.id],it.params]);for(const pr of ps)if(pr&&pr.armor_pen_pct>0)pr.armor_pen_pct=st.armorPenPct;
 const from=Math.round(before*100)+'%',to=Math.round(st.armorPenPct*100)+'%';
 for(const k of ['statText','desc','passive'])if(typeof it[k]==='string')it[k]=it[k].split('armorPenPct +'+from).join('护甲穿透 +'+to).split('护甲穿透 +'+from).join('护甲穿透 +'+to).split(from+'护甲穿透').join(to+'护甲穿透')}
// 无尽之刃：暴击伤害固定为「基础暴击伤害 +35 个百分点」（基础175% → 210%），并修正商店描述。
const IE_BONUS=.35;{const ie=byId('infinity'),p=C.itemParams?.infinity,base=C.baseCritMultiplier||1.75,txt='完美：暴击伤害 +35%（基础'+Math.round(base*100)+'% → '+Math.round((base+IE_BONUS)*100)+'%）。';
 if(p){p.standard_crit_multiplier=+(base+IE_BONUS).toFixed(4);p.__description=txt}
 if(ie){ie.passive=txt;ie.desc=(ie.statText||'')+'；'+txt;if(ie.params&&ie.params!==p){ie.params.standard_crit_multiplier=+(base+IE_BONUS).toFixed(4);ie.params.__description=txt}}}
C.lolItemStats={ARMOR_PEN_SET,IE_BONUS,PEN_BONUS,penItems,mpenItems,PEN_SET,MAGE,MAGE_PASSIVES,HEARTSTEEL_STATS,HEARTSTEEL_PARAMS};
})();
