'use strict';
// V26 全英雄平衡：现在上线的数字逐项核对；用户自己定过的数字没有被带着改；配置表里填过的数字优先。
const assert=require('assert'),make=require('./test-harness.cjs'),{OLD}=require('./test-fixture-v26.cjs');let n=0;const test=(name,fn)=>{fn();n++;console.log('ok',name)};
const NEW={
 anran:{stats:{hp:630,hpRegen:3.25,attack:60,armor:25,mr:33,speed:215,baseAS:1.6666666666666667,asRatio:1.6666666666666667,growth:{hp:107,hpRegen:0.75,attack:3,armor:4.2,mr:1.1,as:0.039}}},
 tracer:{stats:{hp:580,hpRegen:5.5,attack:60,armor:23,mr:33,speed:215,baseAS:0.7,asRatio:0.7,growth:{hp:98,hpRegen:0.4,attack:2.35,armor:4.6,mr:1.1,as:0.03}},params:{P:{rune_every:8,bullet_base:0.75,bullet_per_level:0.17,bullet_bonus_ad_ratio:0.045},Q:{damage:[34,51,70,85,100],ad_ratio:0.85},R:{damage:[100,200,300],bonus_ad_ratio:1.6}},skills:{"0":{damage:[34,51,70,85,100]},"3":{damage:[100,200,300]}}},
 cassidy:{stats:{hp:641,hpRegen:3.75,attack:60,armor:28,mr:33,speed:218,baseAS:0.638,asRatio:0.638,growth:{hp:100,hpRegen:0.65,attack:2.9,armor:4.2,mr:1.1,as:0.025}}},
 ana:{stats:{hp:605,hpRegen:2.5,attack:50,armor:32,mr:30,speed:211,baseAS:0.7,asRatio:0.7,mana:425,manaRegen:11.5,growth:{hp:88,hpRegen:0.5,attack:3,armor:5,mr:1.3,as:0,mana:40,manaRegen:0.4}},params:{P:{enemy_magic_tick_ap_ratio:0.22},W:{base_damage:[75,140,200,255,310]},E:{healing:[60,90,115,140,160]}},skills:{"1":{damage:[75,140,200,255,310]},"2":{damage:[60,90,115,140,160],heal:[60,90,115,140,160]}}},
 zero:{stats:{hp:600,hpRegen:8,attack:53,armor:23,mr:30,speed:215,baseAS:0.658,asRatio:0.658,mana:405,manaRegen:8,growth:{hp:105,hpRegen:0.65,attack:3,armor:4.4,mr:1.3,as:0.0211,mana:45,manaRegen:0.8}},params:{Q:{damage:[120,165,200,235,265]},W:{damage:[100,135,165,195,225]}},skills:{"0":{damage:[120,165,200,235,265]},"1":{damage:[100,135,165,195,225]}}},
 herrscher_of_the_void:{stats:{hp:670,hpRegen:5,attack:50,armor:26,mr:22,speed:218,baseAS:0.625,asRatio:0.667,growth:{hp:92,hpRegen:0.5,attack:2.5,armor:4.2,mr:1.3,as:0.015}},params:{AA:{total_ad_ratio_pct:1.25,ap_onhit_ratio_pct:0.08},Q:{explosion_damage:[70,105,140,175,215]},R:{damage_per_hit:[30,39,44]}}},
 claude:{stats:{hp:580,hpRegen:5.5,attack:54,armor:21,mr:30,speed:215,baseAS:0.69,asRatio:0.658,growth:{hp:109,hpRegen:0.55,attack:3.3,armor:4.7,mr:1.3,as:0.025}}},
 dva:{stats:{hp:655,hpRegen:7.5,attack:63,armor:36,mr:32,speed:215,baseAS:0.72,asRatio:0.72,growth:{hp:102,hpRegen:0.7,attack:4,armor:5,mr:2.05,as:0.02}},params:{P:{pellet_ad_ratio:0.36,wave_total_ad_ratio:0.42,wave_edge_ad_ratio:0.24,pilot_hp:210,pilot_hp_growth:30,pilot_item_hp_ratio:0.2,call_hp_ratio:0.6}}},
 zarya:{stats:{hp:610,hpRegen:8.5,attack:55,armor:35,mr:32,speed:218,baseAS:0.86,asRatio:0.86,growth:{hp:112,hpRegen:1,attack:3.2,armor:5,mr:2.05,as:0}},params:{Q:{laser_maxhp_ratio:0.025,laser_dps:[42,55,63,71,80]}}},
 dmon:{stats:{hp:646,hpRegen:8.5,attack:60,armor:38,mr:32,speed:218,baseAS:1.524,asRatio:1.524,growth:{hp:101,hpRegen:0.85,attack:3,armor:4.8,mr:2.05,as:0}}},
 anvil:{stats:{hp:660,hpRegen:9,attack:69,armor:33,mr:32,speed:218,baseAS:0.625,asRatio:0.625,growth:{hp:109,hpRegen:0.9,attack:3.5,armor:5.2,mr:2.05,as:0.02}}},
 vendetta:{stats:{hp:630,hpRegen:8.5,attack:64,armor:33,mr:32,speed:221,baseAS:1.36,asRatio:1.36,growth:{hp:100,hpRegen:0.5,attack:3,armor:4.4,mr:2.05,as:0.035}}},
 genji:{stats:{hp:654,hpRegen:7,attack:63,armor:32,mr:29,speed:224,baseAS:0.651,asRatio:0.651,growth:{hp:99,hpRegen:0.65,attack:3.4,armor:4.7,mr:2.05,as:0.033}}},
 longsword_hunter:{stats:{hp:620,hpRegen:8.5,attack:66,armor:33,mr:32,speed:224,baseAS:0.69,asRatio:0.69,growth:{hp:105,hpRegen:0.55,attack:3.3,armor:4.7,mr:2.05,as:0.032}},params:{Q:{stage1_damage:[27,43,60,76,90],stage2_damage:[32,49,67,83,100],stage3_damage:[36,54,73,90,106],stage4_damage:[41,59,78,96,112],stage5_damage:[55,80,107,133,160],stage_bonus_ad_ratio_pct:[0.585,0.65,0.715,0.78,0.975]},R:{spirit_iai_base_damage:[90,165,225,270]},W:{helm_tick_base_damage:[20,27,34,41,50]}}},
 great_sword:{stats:{hp:650,hpRegen:3,attack:60,armor:38,mr:32,speed:224,baseAS:0.651,asRatio:0.651,mana:350,manaRegen:6,growth:{hp:114,hpRegen:0.5,attack:5,armor:4.8,mr:2.05,as:0.025,mana:40,manaRegen:0.5}},params:{Q1:{damage:[110,155,205,255,305]},Q2:{damage:[150,210,270,330,395]},Q3:{damage:[205,290,380,475,570]},P:{charge_level_1_time:0.45,charge_level_2_time:0.9,charge_level_3_time:1.45,hit_root_ratio:0.85,hit_mid_ratio:0.95},W:{damage:[85,125,165,210,255]},Q:{cooldown:[8,7,6,5,4]}},skills:{"0":{cd:[8,7,6,5,4]},"1":{damage:[85,125,165,210,255]}}},
 xuefeng:{stats:{hp:620,hpRegen:8.5,attack:66,armor:33,mr:32,speed:224,baseAS:0.69,asRatio:0.69,growth:{hp:105,hpRegen:0.55,attack:3.3,armor:4.7,mr:2.05,as:0.032}},params:{Q:{base_damage_per_strike:[90,118,140,158,170],cooldown:[10,9.5,9,8.5,8],health_cost_maxhp_pct:0.02},E:{activation_health_cost_maxhp_pct:0.01,health_drain_maxhp_pct_per_second:0.012}},skills:{"0":{cd:[10,9.5,9,8.5,8]}}},
 dio:{stats:{hp:670,hpRegen:7,attack:60,armor:33,mr:28,speed:221,baseAS:0.651,asRatio:0.651,growth:{hp:114,hpRegen:0.5,attack:4,armor:4.7,mr:2.05,as:0.025}},params:{Q:{damage_per_punch:[3,5,7,9,11],on_hit_effectiveness_pct:0.18},W:{base_damage_per_knife:[7,12,18,25,33]}},skills:{"0":{damage:[3,5,7,9,11]},"1":{damage:[7,12,18,25,33]}}}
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
// 用户定的：联盟英雄保持原样，不参加这次改动（缚链者照塞拉斯做，算联盟英雄）
const KEEP=['illaoi','katarina','fizz','talon','ekko','darius','akali','yasuo','ezreal','masteryi','lux','sett','caitlyn','khazix','ashe','jinx','chainbreaker','garen','vayne','zed'];
test('联盟英雄没有被这次改动碰到',()=>{const src=require('fs').readFileSync('dist/balance-v22.js','utf8'),part=src.split('V26 全英雄平衡开始')[1].split('V26 全英雄平衡结束')[0];
 for(const id of KEEP){assert(C.heroes[id],id);assert(!NEW[id]&&!OLD[id]&&!part.includes("'"+id+"'")&&!part.includes(' '+id+':'),id)}});
test('螳螂 Q 保持 V25.1 的数字：75～180，1.3 额外 AD，冷却 5～3.5 秒',()=>{const q=P('khazix').Q;same(q.damage,[75,101.25,127.5,153.75,180]);same(q.bonus_ad_ratio,1.3);same(q.cooldown,[5,4.625,4.25,3.875,3.5])});
console.log(n+' V26 balance checks passed');
