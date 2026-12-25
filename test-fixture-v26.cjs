'use strict';
// 机制测试用的固定数值：V26 全英雄平衡改了 10 名非联盟英雄的面板和技能数字，而早先的机制测试（命中、叠层、返还、打断……）
// 是按改动前的数字写的。这些测试在自己的场景里把所测英雄设回当时的数字，只核对机制；现在上线的数字由 test-v26-balance.cjs 逐项核对，
// 技能说明和实际伤害是否一致由 test-v21-skill-text.cjs 用现在的数字核对。
// 用法：make=require('./test-fixture-v26.cjs')('dio','lux')，返回值和 test-harness.cjs 一样用。
const make=require('./test-harness.cjs');
const OLD={
 dva:{stats:{attack:60,hp:650,armor:37,growth:{hp:109}},params:{P:{pellet_ad_ratio:0.625,wave_total_ad_ratio:0.826875,wave_edge_ad_ratio:0.4725,pilot_hp:260,pilot_hp_growth:35,pilot_item_hp_ratio:0.25,call_hp_ratio:0.8}}},
 tracer:{stats:{hp:590,growth:{hp:100}},params:{P:{rune_every:4,bullet_base:1,bullet_per_level:0.25,bullet_bonus_ad_ratio:0.05},Q:{damage:[40,60,80,100,120],ad_ratio:1},R:{damage:[125,250,375],bonus_ad_ratio:2}},skills:{"0":{damage:[40,60,80,100,120]},"3":{damage:[125,250,375]}}},
 dio:{stats:{hp:650,attack:63,growth:{hp:110}},params:{Q:{damage_per_punch:[5,8,11,14,17],on_hit_effectiveness_pct:0.33},W:{base_damage_per_knife:[13,20,30,40,50]}},skills:{"0":{damage:[5,8,11,14,17]},"1":{damage:[13,20,30,40,50]}}},
 zarya:{stats:{hp:650,growth:{hp:109}},params:{Q:{laser_maxhp_ratio:0.035,laser_dps:[35,53,66,84,101,119]}}},
 great_sword:{stats:{hp:650,growth:{hp:114,attack:4.5,armor:5}},params:{Q1:{damage:[105,145,185,225,265]},Q2:{damage:[145,195,245,295,345]},Q3:{damage:[195,270,345,420,495]},P:{charge_level_1_time:0.55,charge_level_2_time:1.1,charge_level_3_time:1.75,hit_root_ratio:0.75,hit_mid_ratio:0.9},W:{damage:[80,115,150,185,220]},Q:{cooldown:[9,8,7,6,5]}},skills:{"0":{cd:[9,8,7,6,5]},"1":{damage:[80,115,150,185,220]}}},
 longsword_hunter:{stats:{hp:620,attack:66,growth:{hp:99,attack:3.3,as:0.032}},params:{Q:{stage1_damage:[30,40,50,60,70],stage2_damage:[35,45,55,65,75],stage3_damage:[40,50,60,70,80],stage4_damage:[45,55,65,75,85],stage5_damage:[60,75,90,105,120],stage_bonus_ad_ratio_pct:[0.45,0.5,0.55,0.6,0.75]},R:{spirit_iai_base_damage:[75,125,175,225]},W:{helm_tick_base_damage:[20,25,30,35,40]}}},
 xuefeng:{stats:{hp:630,attack:66,growth:{hp:102,attack:3.4}},params:{Q:{base_damage_per_strike:[50,75,100,125,150],cooldown:[12,11,10,9,8],health_cost_maxhp_pct:0.04},E:{activation_health_cost_maxhp_pct:0.02,health_drain_maxhp_pct_per_second:0.025}},skills:{"0":{cd:[12,11,10,9,8]}}},
 ana:{stats:{hp:580,attack:52,growth:{attack:3,hp:104}},params:{P:{enemy_magic_tick_ap_ratio:0.18},W:{base_damage:[50,100,150,200,250]},E:{healing:[50,75,100,125,150]}},skills:{"1":{damage:[50,100,150,200,250]},"2":{damage:[50,75,100,125,150],heal:[50,75,100,125,150]}}},
 zero:{stats:{hp:600,attack:55,growth:{hp:104}},params:{Q:{damage:[80,115,150,185,220]},W:{damage:[70,100,130,160,190]}},skills:{"0":{damage:[80,115,150,185,220]},"1":{damage:[70,100,130,160,190]}}},
 herrscher_of_the_void:{stats:{attack:55,hp:590,growth:{attack:3,hp:104}},params:{AA:{total_ad_ratio_pct:1.1,ap_onhit_ratio_pct:0.06},Q:{explosion_damage:[60,90,120,150,180]},R:{damage_per_hit:[20,30,40]}}}
};
const next=a=>{let d=a[4]-a[3],v=a[4]+d;if(d<0)v=Math.max(a[4]*.5,v);return Math.round(v*1000)/1000},// 第 6 级，算法同 skill-rank6-v21.js
 put=(o,k,v)=>{o[k]=Array.isArray(v)?o[k]?.length===6&&v.length===5?[...v,next(v)]:[...v]:v};
const pin=(h,...ids)=>{for(const id of ids){const P=OLD[id];if(!P)throw Error('没有旧数字：'+id);const H=h.C.heroes[id];
 for(const S of new Set([H.stats,h.env.ChampionStats?.[id]]))if(S)for(const[k,v]of Object.entries(P.stats||{})){if(k==='growth')for(const g in v)S.growth[g]=v[g];else S[k]=v}
 for(const p of new Set([h.C.heroParams?.[id],H.params]))if(p)for(const g in P.params||{}){const t=g.split('.').reduce((a,k)=>a?.[k],p);if(t)for(const k in P.params[g])put(t,k,P.params[g][k])}
 for(const i in P.skills||{})for(const k in P.skills[i])put(H.skills[i],k,P.skills[i][k])}return h};
// 传了配置表快照的场景不动：那是在核对表里的数字能盖过默认值
module.exports=(...ids)=>Object.assign((...a)=>a[0]?make(...a):pin(make(...a),...ids),{pin});
module.exports.pin=pin;module.exports.OLD=OLD;
