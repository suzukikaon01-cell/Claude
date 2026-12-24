'use strict';
// V26 全英雄平衡：现在上线的数字逐项核对；用户自己定过的数字没有被带着改；配置表里填过的数字优先。
const assert=require('assert'),make=require('./test-harness.cjs'),{OLD}=require('./test-fixture-v26.cjs');let n=0;const test=(name,fn)=>{fn();n++;console.log('ok',name)};
const NEW={
 dva:{stats:{attack:56,hp:590,armor:33,growth:{hp:96}},params:{P:{pellet_ad_ratio:0.36,wave_total_ad_ratio:0.42,wave_edge_ad_ratio:0.24,pilot_hp:210,pilot_hp_growth:30,pilot_item_hp_ratio:0.2,call_hp_ratio:0.6}}},
 tracer:{stats:{hp:545,growth:{hp:93}},params:{P:{rune_every:8,bullet_base:0.75,bullet_per_level:0.17,bullet_bonus_ad_ratio:0.045},Q:{damage:[34,51,70,85,100],ad_ratio:0.85},R:{damage:[100,200,300],bonus_ad_ratio:1.6}},skills:{"0":{damage:[34,51,70,85,100]},"3":{damage:[100,200,300]}}},
 caitlyn:{stats:{attack:56,hp:545,growth:{attack:4.3}},params:{P:{damage:[0.4,0.6,0.8]},Q:{damage:[35,70,115,165,215]}},skills:{"0":{damage:[35,70,115,165,215]}}},
 ashe:{stats:{attack:52,hp:560,growth:{as:0.02,attack:2.7}},params:{Q:{total_ad_ratio:[0.95,1,1.05,1.1,1.15]}},skills:{"0":{adRatio:[0.95,1,1.05,1.1,1.15]}}},
 dio:{stats:{hp:575,attack:54,growth:{hp:99}},params:{Q:{damage_per_punch:[3,5,7,9,11],on_hit_effectiveness_pct:0.18},W:{base_damage_per_knife:[7,12,18,25,33]}},skills:{"0":{damage:[3,5,7,9,11]},"1":{damage:[7,12,18,25,33]}}},
 darius:{stats:{hp:630,attack:59,growth:{hp:107,attack:4.2}},params:{P:{noxian_might_ad_max:185},R:{base_true_damage:[115,220,375]}},skills:{"3":{damage:[115,220,375]}}},
 sett:{stats:{hp:600,attack:51,growth:{hp:105,attack:3.6}},params:{P:{right_punch_damage_min:4,right_punch_bonus_ad_ratio:0.4,regen_max:1.7},W:{damage_base:[65,80,95,110,130]}},skills:{"1":{damage:[65,80,95,110,130]}}},
 masteryi:{stats:{growth:{hp:100,as:0.019}},params:{E:{on_hit_true_damage:[26,29,32,34,37]},P:{total_ad_ratio:1.4}},skills:{"2":{damage:[26,29,32,34,37]}}},
 chainbreaker:{stats:{hp:510,growth:{hp:105}},params:{P:{ad_ratio:1.05,bonus_as:0.9},W:{damage:[70,115,160,205,245]}},skills:{"1":{damage:[70,115,160,205,245]}}},
 khazix:{stats:{hp:625,growth:{hp:113,attack:5.0}}},
 jinx:{stats:{attack:51,hp:555},params:{Q:{stack:[0.1,0.22,0.35,0.5,0.65]}}},
 illaoi:{stats:{hp:710,attack:72,growth:{attack:4.1,hp:113}}},
 zarya:{stats:{hp:690,growth:{hp:101}},params:{Q:{laser_maxhp_ratio:0.025,laser_dps:[42,55,63,71,80]}}},
 great_sword:{stats:{hp:665,growth:{hp:138,attack:5.8,armor:5.9}},params:{Q1:{damage:[110,155,205,255,305]},Q2:{damage:[150,210,270,330,395]},Q3:{damage:[205,290,380,475,570]},P:{charge_level_1_time:0.45,charge_level_2_time:0.9,charge_level_3_time:1.45,hit_root_ratio:0.85,hit_mid_ratio:0.95},W:{damage:[85,125,165,210,255]},Q:{cooldown:[8,7,6,5,4]}},skills:{"0":{cd:[8,7,6,5,4]},"1":{damage:[85,125,165,210,255]}}},
 longsword_hunter:{stats:{hp:575,attack:62,growth:{hp:117,attack:4.9,as:0.04}},params:{Q:{stage1_damage:[27,43,60,76,90],stage2_damage:[32,49,67,83,100],stage3_damage:[36,54,73,90,106],stage4_damage:[41,59,78,96,112],stage5_damage:[55,80,107,133,160],stage_bonus_ad_ratio_pct:[0.585,0.65,0.715,0.78,0.975]},R:{spirit_iai_base_damage:[90,165,225,270]},W:{helm_tick_base_damage:[20,27,34,41,50]}}},
 xuefeng:{stats:{hp:705,attack:74,growth:{hp:95,attack:3}},params:{Q:{base_damage_per_strike:[90,118,140,158,170],cooldown:[10,9.5,9,8.5,8],health_cost_maxhp_pct:0.02},E:{activation_health_cost_maxhp_pct:0.01,health_drain_maxhp_pct_per_second:0.012}},skills:{"0":{cd:[10,9.5,9,8.5,8]}}},
 akali:{stats:{hp:685,attack:71},params:{P:{damage:[56,59,63,66,69,71,74,84,94,103,111,119,126,139,152,163,173,182]},Q:{damage:[85,125,155,180,200]},E:{damage:[34,65,90,110,125],recast_damage:[80,145,205,255,295]}},skills:{"0":{damage:[85,125,155,180,200]},"2":{damage:[34,65,90,110,125]}}},
 ekko:{stats:{hp:715,attack:65,growth:{hp:107}},params:{P:{damage:[48,63,78,92,106,120,126,131,136,141,146,151,156,160,164,168,172,175]},Q:{damage:[115,135,150,165,175],damage_back:[58,90,120,150,175]},E:{damage:[85,125,160,195,225]},R:{damage:[260,420,540]}},skills:{"0":{damage:[115,135,150,165,175]},"2":{damage:[85,125,160,195,225]},"3":{damage:[260,420,540]}}},
 katarina:{stats:{hp:725,attack:67,growth:{hp:111}},params:{P:{damage:[99,103,108,113,121,128,135,144,153,162,172,183,194,206,217,228,240,252]},Q:{damage:[125,170,210,240,270]},E:{damage:[30,43,55,65,75]},R:{damage:[27,41,54]}},skills:{"0":{damage:[125,170,210,240,270]},"2":{damage:[30,43,55,65,75]},"3":{damage:[27,41,54]}}},
 fizz:{stats:{hp:695,attack:63,growth:{hp:112}},params:{Q:{damage:[22,52,75,100,115]},W:{damage:[75,105,140,175,205],on_hit:[29,36,42,49,55]},E:{damage:[110,180,250,320,390]},R:{damage:[210,340,460]}},skills:{"0":{damage:[22,52,75,100,115]},"1":{damage:[75,105,140,175,205]},"2":{damage:[110,180,250,320,390]},"3":{damage:[210,340,460]}}},
 yasuo:{stats:{hp:640,attack:64,growth:{hp:126,attack:3.8}},params:{Q:{damage:[30,75,110,140,160],total_ad_ratio:1.3},P:{shield_min:150},E:{damage:[90,105,125,145,165]},R:{damage:[280,440,580]}},skills:{"0":{damage:[30,75,110,140,160]},"2":{damage:[90,105,125,145,165]},"3":{damage:[280,440,580]}}},
 lux:{stats:{hp:625,attack:59,growth:{hp:105}},params:{Q:{damage:[115,175,230,280,335]},E:{damage:[110,175,235,295,355]},R:{damage:[400,550,690]},P:{base_damage_min:50,base_damage_max:220},W:{shield_per_pass:[65,90,115,140,160]}},skills:{"0":{damage:[115,175,230,280,335]},"2":{damage:[110,175,235,295,355]},"3":{damage:[400,550,690]}}},
 ezreal:{stats:{hp:610,growth:{attack:5,hp:114}},params:{Q:{damage:[25,56,90,122,155],ad_ratio:1.4},W:{damage:[85,145,215,285,365]}},skills:{"0":{damage:[25,56,90,122,155]},"1":{damage:[85,145,215,285,365]}}},
 ana:{stats:{hp:630,attack:59,growth:{attack:3.5,hp:108}},params:{P:{enemy_magic_tick_ap_ratio:0.22},W:{base_damage:[75,140,200,255,310]},E:{healing:[60,90,115,140,160]}},skills:{"1":{damage:[75,140,200,255,310]},"2":{damage:[60,90,115,140,160],heal:[60,90,115,140,160]}}},
 zero:{stats:{hp:650,attack:60,growth:{hp:107}},params:{Q:{damage:[120,165,200,235,265]},W:{damage:[100,135,165,195,225]}},skills:{"0":{damage:[120,165,200,235,265]},"1":{damage:[100,135,165,195,225]}}},
 herrscher_of_the_void:{stats:{attack:48,hp:580,growth:{attack:4.6,hp:116}},params:{AA:{total_ad_ratio_pct:1.25,ap_onhit_ratio_pct:0.08},Q:{explosion_damage:[70,105,140,175,215]},R:{damage_per_hit:[30,39,44]}}},
 talon:{stats:{hp:705,attack:73},params:{P:{damage:[118,280]},Q:{damage:[95,115,135,150,160]},W:{damage:[70,78,85,90,95],damage_back:[85,120,150,175,195]},R:{damage:[120,150,180]}},skills:{"0":{damage:[95,115,135,150,160]},"1":{damage:[70,78,85,90,95]},"3":{damage:[120,150,180]}}}
};
const h=make(),{C}=h,same=(a,b,where)=>{const x=Array.isArray(b)?a?.slice(0,b.length):a;assert.deepEqual(JSON.parse(JSON.stringify(x??null)),b,where)};
const P=id=>C.heroParams?.[id]||C.heroes[id].params;
test(Object.keys(NEW).length+' 名英雄的面板、成长和技能数字与平衡表一致',()=>{for(const id in NEW){const{stats:{growth={},...s}={},params={},skills={}}=NEW[id],H=C.heroes[id];
 for(const k in s)same(H.stats[k],s[k],id+' '+k);for(const k in growth)same(H.stats.growth[k],growth[k],id+' 成长 '+k);
 for(const g in params)for(const k in params[g])same(g.split('.').reduce((a,q)=>a?.[q],P(id))[k],params[g][k],id+' '+g+'.'+k);
 for(const i in skills)for(const k in skills[i])same(H.skills[i][k],skills[i][k],id+' 技能 '+i+' '+k)}});
test('每名英雄的单项改动都真的变了，方向一致的数组仍逐级不减（冷却不增）',()=>{for(const id in NEW)for(const g in NEW[id].params||{})for(const k in NEW[id].params[g]){const v=NEW[id].params[g][k],o=OLD[id].params[g][k];assert.notDeepEqual(v,o,id+' '+g+'.'+k);
 if(Array.isArray(v)){const up=o.at(-1)>=o[0];for(let i=1;i<v.length;i++)assert(up?v[i]>=v[i-1]:v[i]<=v[i-1],id+' '+g+'.'+k+' 第 '+(i+1)+' 级')}}});
test('战斗里读到的面板就是新数字',()=>{for(const id in NEW){const s=NEW[id].stats;if(!s?.hp&&!s?.attack)continue;const u=h.reset(id);u.items=[];if(s.attack)assert(Math.abs(u.baseAttack-s.attack)<1e-6,id+' 攻击力 '+u.baseAttack)}});
test('用户定过数字的英雄没有被这次平衡改到',()=>{for(const id of ['dmon','genji','vayne','zed','vendetta','anran','cassidy','anvil'])assert(!NEW[id]&&!OLD[id],id);
 const fs=require('fs'),src=fs.readFileSync('dist/balance-v22.js','utf8'),part=src.split('V26 全英雄平衡开始')[1].split('V26 全英雄平衡结束')[0];for(const id of ['dmon','genji','vayne','zed','vendetta','anran','cassidy','anvil'])assert(!part.includes("'"+id+"'"),id)});
console.log(n+' V26 balance checks passed');
