/* V20 通用装备「神龙之刃」数据（任何英雄可用，参照源氏原著的拔刀/影/斩/龙刃设计）。效果逻辑在 dragon-edge-v20.js。
 * 拔刀疾斩：位移技能后 4 秒内的第一次伤害，使生命低于 50% 的敌方单位在 1.5 秒内共受到 25～50+25%额外AD 物理伤害。
 * 龙神之剑：终极技能的伤害、以及终极技能持续期间的伤害暴击时，附带 30% 生命偷取，并将其中 15% 转换为真实伤害；没有时间限制。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C?.items)return;
const ITEM='DRAGON_EDGE';
if(!C.items.some(i=>i.id===ITEM)){C.itemParams??={};
 let d={id:ITEM,name:'神龙之刃',category:'physical',stats:{attack:40,crit:.25,armorPenFlat:20},recipe:['C_6670','C_1038']/* 配件属性不超过成品 */,icon:'龙',color:'#5fe0a0',
  passive:'拔刀疾斩：施放位移技能（不足80码的小步移动不算）后4秒内，第一次普攻或技能伤害会使当前生命值低于50%的敌方单位流血，在1.5秒内共造成25～50（随等级）+25%额外AD物理伤害。龙神之剑：终极技能造成的暴击，以及终极技能持续期间造成的暴击，将其中15%转换为真实伤害。仅对敌方英雄造成的这两部分伤害提供30%额外生命偷取。',
  params:{window:4,hp_threshold:.5,bleed_min:25,bleed_max:50,bleed_bonus_ad:.25,bleed_duration:1.5,bleed_ticks:3,awaken_lifesteal:.3,awaken_true_ratio:.15}};
 let statText='攻击力 +40 · 暴击 +25% · 穿甲 +20';
 C.items.push({id:d.id,name:d.name,category:d.category,stats:d.stats,passive:d.passive,uniqueGroups:[],icon:d.icon,quality:'传说',sellRatio:.7,statText,desc:statText+'；'+d.passive,cost:3700,recipe:d.recipe,components:[...d.recipe],buildsInto:[],availableModes:['SR','ARAM'],tier:'LEGENDARY',iconUrl:'assets/items/'+d.id+'.png',boots:false,legendary:true,purchaseRestrictions:'NONE',v20:true,
  params:{__description:d.passive,price:3700,combine_cost:0,name:d.name,category:d.category,tier:'LEGENDARY',recipe:JSON.stringify(d.recipe),icon:'assets/items/'+d.id+'.png',builds_into:'[]',sell_ratio:.7,...d.params},...d.stats});
 C.itemParams[ITEM]=C.items.at(-1).params;
 for(let part of new Set(d.recipe)){let c=C.items.find(i=>i.id===part);if(c?.params){try{let b=JSON.parse(c.params.builds_into||'[]');if(!b.includes(ITEM)){b.push(ITEM);c.params.builds_into=JSON.stringify(b)}}catch{}if(Array.isArray(c.buildsInto)&&!c.buildsInto.includes(ITEM))c.buildsInto.push(ITEM)}}
 (C.itemsV20??=[]).push({id:ITEM,color:d.color,icon:d.icon});
}
})();
