'use strict';
// 机制测试用的固定数值：V26 全英雄平衡改了 27 名英雄的面板和技能数字，而早先的机制测试（命中、叠层、返还、打断……）
// 是按改动前的数字写的。这些测试在自己的场景里把所测英雄设回当时的数字，只核对机制；现在上线的数字由 test-v26-balance.cjs 逐项核对，
// 技能说明和实际伤害是否一致由 test-v21-skill-text.cjs 用现在的数字核对。
// 用法：make=require('./test-fixture-v26.cjs')('dio','lux')，返回值和 test-harness.cjs 一样用。
const make=require('./test-harness.cjs');
const OLD={
 dva:{stats:{attack:60,hp:650,armor:37,growth:{hp:109}},params:{P:{pellet_ad_ratio:0.625,wave_total_ad_ratio:0.826875,wave_edge_ad_ratio:0.4725,pilot_hp:260,pilot_hp_growth:35,pilot_item_hp_ratio:0.25,call_hp_ratio:0.8}}},
 tracer:{stats:{hp:590,growth:{hp:100}},params:{P:{rune_every:4,bullet_base:1,bullet_per_level:0.25,bullet_bonus_ad_ratio:0.05},Q:{damage:[40,60,80,100,120],ad_ratio:1},R:{damage:[125,250,375],bonus_ad_ratio:2}},skills:{"0":{damage:[40,60,80,100,120]},"3":{damage:[125,250,375]}}},
 caitlyn:{stats:{attack:62,hp:580,growth:{attack:3.8}},params:{P:{damage:[0.6,0.7,0.8]},Q:{damage:[50,95,140,185,230]}},skills:{"0":{damage:[50,95,140,185,230]}}},
 ashe:{stats:{attack:59,hp:610,growth:{as:0.03,attack:2.95}},params:{Q:{total_ad_ratio:[1.1,1.15,1.2,1.25,1.3]}},skills:{"0":{adRatio:[1.1,1.15,1.2,1.25,1.3]}}},
 dio:{stats:{hp:650,attack:63,growth:{hp:110}},params:{Q:{damage_per_punch:[5,8,11,14,17],on_hit_effectiveness_pct:0.33},W:{base_damage_per_knife:[13,20,30,40,50]}},skills:{"0":{damage:[5,8,11,14,17]},"1":{damage:[13,20,30,40,50]}}},
 darius:{stats:{hp:652,attack:64,growth:{hp:114,attack:5}},params:{P:{noxian_might_ad_max:230},R:{base_true_damage:[125,250,375]}},skills:{"3":{damage:[125,250,375]}}},
 sett:{stats:{hp:670,attack:60,growth:{hp:114,attack:4}},params:{P:{right_punch_damage_min:5,right_punch_bonus_ad_ratio:0.5,regen_max:2},W:{damage_base:[80,100,120,140,160]}},skills:{"1":{damage:[80,100,120,140,160]}}},
 masteryi:{stats:{growth:{hp:105,as:0.025}},params:{E:{on_hit_true_damage:[30,33.75,37.5,41.25,45]},P:{total_ad_ratio:1.5}},skills:{"2":{damage:[30,33.75,37.5,41.25,45]}}},
 chainbreaker:{stats:{hp:525,growth:{hp:115}},params:{P:{ad_ratio:1.3,bonus_as:1.25},W:{damage:[75,125,175,225,275]}},skills:{"1":{damage:[75,125,175,225,275]}}},
 khazix:{stats:{hp:643,growth:{hp:99,attack:3.1}}},
 jinx:{stats:{attack:59,hp:610},params:{Q:{stack:[0.15,0.275,0.4,0.525,0.65]}}},
 illaoi:{stats:{hp:656,attack:65,growth:{attack:5,hp:115}}},
 zarya:{stats:{hp:650,growth:{hp:109}},params:{Q:{laser_maxhp_ratio:0.035,laser_dps:[35,53,66,84,101,119]}}},
 great_sword:{stats:{hp:650,growth:{hp:114,attack:4.5,armor:5}},params:{Q1:{damage:[105,145,185,225,265]},Q2:{damage:[145,195,245,295,345]},Q3:{damage:[195,270,345,420,495]},P:{charge_level_1_time:0.55,charge_level_2_time:1.1,charge_level_3_time:1.75,hit_root_ratio:0.75,hit_mid_ratio:0.9},W:{damage:[80,115,150,185,220]},Q:{cooldown:[9,8,7,6,5]}},skills:{"0":{cd:[9,8,7,6,5]},"1":{damage:[80,115,150,185,220]}}},
 longsword_hunter:{stats:{hp:620,attack:66,growth:{hp:99,attack:3.3,as:0.032}},params:{Q:{stage1_damage:[30,40,50,60,70],stage2_damage:[35,45,55,65,75],stage3_damage:[40,50,60,70,80],stage4_damage:[45,55,65,75,85],stage5_damage:[60,75,90,105,120],stage_bonus_ad_ratio_pct:[0.45,0.5,0.55,0.6,0.75]},R:{spirit_iai_base_damage:[75,125,175,225]},W:{helm_tick_base_damage:[20,25,30,35,40]}}},
 xuefeng:{stats:{hp:630,attack:66,growth:{hp:102,attack:3.4}},params:{Q:{base_damage_per_strike:[50,75,100,125,150],cooldown:[12,11,10,9,8],health_cost_maxhp_pct:0.04},E:{activation_health_cost_maxhp_pct:0.02,health_drain_maxhp_pct_per_second:0.025}},skills:{"0":{cd:[12,11,10,9,8]}}},
 akali:{stats:{hp:600,attack:62},params:{P:{damage:[35,38,41,44,47,50,53,62,71,80,89,98,107,122,137,152,167,182]},Q:{damage:[45,70,95,120,145]},E:{damage:[21,42,63,84,105],recast_damage:[49,98,147,196,245]}},skills:{"0":{damage:[45,70,95,120,145]},"2":{damage:[21,42,63,84,105]}}},
 ekko:{stats:{hp:655,attack:58,growth:{hp:99}},params:{P:{damage:[30,40,50,60,70,80,85,90,95,100,105,110,115,120,125,130,135,140]},Q:{damage:[80,95,110,125,140],damage_back:[40,65,90,115,140]},E:{damage:[50,75,100,125,150]},R:{damage:[200,350,500]}},skills:{"0":{damage:[80,95,110,125,140]},"2":{damage:[50,75,100,125,150]},"3":{damage:[200,350,500]}}},
 katarina:{stats:{hp:672,attack:58,growth:{hp:108}},params:{P:{damage:[68,72,77,82,89,96,103,112,121,131,142,154,166,180,194,208,224,240]},Q:{damage:[80,115,150,185,220]},E:{damage:[20,30,40,50,60]},R:{damage:[25,37.5,50]}},skills:{"0":{damage:[80,115,150,185,220]},"2":{damage:[20,30,40,50,60]},"3":{damage:[25,37.5,50]}}},
 fizz:{stats:{hp:640,attack:58,growth:{hp:106}},params:{Q:{damage:[10,25,40,55,70]},W:{damage:[50,75,100,125,150],on_hit:[20,25,30,35,40]},E:{damage:[80,130,180,230,280]},R:{damage:[180,300,420]}},skills:{"0":{damage:[10,25,40,55,70]},"1":{damage:[50,75,100,125,150]},"2":{damage:[80,130,180,230,280]},"3":{damage:[180,300,420]}}},
 yasuo:{stats:{hp:590,attack:60,growth:{hp:110,attack:3}},params:{Q:{damage:[20,45,70,95,120],total_ad_ratio:1.05},P:{shield_min:125},E:{damage:[70,85,100,115,130]},R:{damage:[200,350,500]}},skills:{"0":{damage:[20,45,70,95,120]},"2":{damage:[70,85,100,115,130]},"3":{damage:[200,350,500]}}},
 lux:{stats:{hp:580,attack:54,growth:{hp:99}},params:{Q:{damage:[90,135,180,225,270]},E:{damage:[80,130,180,230,280]},R:{damage:[350,475,600]},P:{base_damage_min:30,base_damage_max:200},W:{shield_per_pass:[55,75,95,115,135]}},skills:{"0":{damage:[90,135,180,225,270]},"2":{damage:[80,130,180,230,280]},"3":{damage:[350,475,600]}}},
 ezreal:{stats:{hp:600,growth:{attack:3.75,hp:102}},params:{Q:{damage:[20,45,70,95,120],ad_ratio:1.3},W:{damage:[80,135,190,245,300]}},skills:{"0":{damage:[20,45,70,95,120]},"1":{damage:[80,135,190,245,300]}}},
 ana:{stats:{hp:580,attack:52,growth:{attack:3,hp:104}},params:{P:{enemy_magic_tick_ap_ratio:0.18},W:{base_damage:[50,100,150,200,250]},E:{healing:[50,75,100,125,150]}},skills:{"1":{damage:[50,100,150,200,250]},"2":{damage:[50,75,100,125,150],heal:[50,75,100,125,150]}}},
 zero:{stats:{hp:600,attack:55,growth:{hp:104}},params:{Q:{damage:[80,115,150,185,220]},W:{damage:[70,100,130,160,190]}},skills:{"0":{damage:[80,115,150,185,220]},"1":{damage:[70,100,130,160,190]}}},
 herrscher_of_the_void:{stats:{attack:55,hp:590,growth:{attack:3,hp:104}},params:{AA:{total_ad_ratio_pct:1.1,ap_onhit_ratio_pct:0.06},Q:{explosion_damage:[60,90,120,150,180]},R:{damage_per_hit:[20,30,40]}}},
 talon:{stats:{hp:658,attack:68},params:{P:{damage:[80,280]},Q:{damage:[65,85,105,125,145]},W:{damage:[50,60,70,80,90],damage_back:[60,90,120,150,180]},R:{damage:[90,135,180]}},skills:{"0":{damage:[65,85,105,125,145]},"1":{damage:[50,60,70,80,90]},"3":{damage:[90,135,180]}}}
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
