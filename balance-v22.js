/* V22 英雄数值微调。依据：全英雄木桩数据（站桩 / 走动 / 击杀耗时，6、11、16 级），不是英雄对战。
 * 每项写成 [旧默认值, 新值]：只有当前仍是旧默认值时才替换，Excel 配置表里改过的数值优先。
 * 技能说明直接读取参数，会自动跟着变；第 6 级由 skill-rank6 自动延伸。 */
(function(){const C=window.GAME_CONFIG;if(!C||C._balance22)return;C._balance22=true;
 const same=(a,b)=>Array.isArray(b)?Array.isArray(a)&&b.every((v,i)=>v===a[i]):a===b,copy=v=>Array.isArray(v)?[...v]:v;
 const apply=(o,pairs)=>{for(const[k,[from,to]]of Object.entries(pairs))if(same(o[k],from))o[k]=copy(to)};
 // params：heroParams 里的字段；skills：英雄技能表里供通用伤害公式读取的字段
 const tune=(id,params,skills={})=>{const H=C.heroes?.[id];if(!H)return;
  for(const p of new Set([C.heroParams?.[id],H.params]))if(p)for(const[g,o]of Object.entries(params)){let t=p;for(const k of g.split('.'))t=t?.[k];if(t)apply(t,o)}
  for(const[i,o]of Object.entries(skills))if(H.skills?.[i])apply(H.skills[i],o)};
 // 削弱
 // V25 砧岳。普通拳与强化拳共享下调后的倍率，撞墙和溅射沿用同一击的伤害。
 const punch=[[60,80,100,120,140],[50,66,82,98,114]],slam=[[100,150,200,250,300],[80,120,160,200,240]],
       crater=[[400,500,600],[320,400,480]];
 tune('anvil',{
   P:{shield_base:[30,22],shield_per_level:[9,7],shield_maxhp_pct:[.03,.02]},
   Q:{damage:punch,empowered_damage:punch,ad_ratio:[.8,.65],empowered_ad_ratio:[.8,.65],
      maxhp_ratio:[.05,.04],empowered_maxhp_ratio:[.05,.04],missing_hp_base_pct:[.08,.06],
      missing_hp_pct_per_100_bonus_ad:[.03,.02],missing_hp_monster_cap:[300,240]},
   W:{reduction:[.5,.4]},E:{damage:slam,bonus_ad_ratio:[.75,.6]},
   R:{damage:crater,ad_ratio:[1.25,1],maxhp_ratio:[.15,.12]}
 },{0:{damage:punch},2:{damage:slam},3:{damage:crater}});
 // V25.1 延长铁拳基础冷却，保留格挡、砸地和大招触发的强化拳刷新。
 const fistCd=[[9,8,7,6,5],[11,10,9,8,7]],guardCd=[[14,13,12,11,10],[17,16,15,14,13]],
       leapCd=[[12,11,10,9,8],[14,13,12,11,10]],dropCd=[[110,90,70],[125,105,85]];
 tune('anvil',{Q:{cooldown:fistCd},W:{cooldown:guardCd},E:{cooldown:leapCd},R:{cooldown:dropCd}},
   {0:{cd:fistCd},1:{cd:guardCd},2:{cd:leapCd},3:{cd:dropCd}});
 if(C.ultimateCooldowns)apply(C.ultimateCooldowns,{anvil:dropCd});
 tune('claude',{P:{handoff_damage:[.35,.25]},'Q.haiku':{damage:[[40,60,80,100,120],[35,52,69,86,103]]},'Q.sonnet':{line_damage:[[50,75,100,125,150],[45,65,85,105,125]],line_ap:[.4,.35],burst_damage:[[70,105,140,175,210],[60,90,120,150,180]],burst_ap:[.6,.5],draft_bonus:[.2,.15]},'Q.opus':{ap_ratio:[.9,.8]},'Q.fable':{damage:[[60,90,120,150,180],[50,75,100,125,150]],ap_ratio:[.5,.42]},R:{finisher_damage:[[60,100,140],[50,85,120]],finisher_ap:[.35,.3]}},{3:{damage:[[60,100,140],[50,85,120]]}});
 tune('dio',{W:{base_damage_per_knife:[[15,25,40,55,70],[13,20,30,40,50]],total_ad_ratio_pct:[.25,.2]}},{1:{damage:[[15,25,40,55,70],[13,20,30,40,50]],adRatio:[.25,.2]}});
 tune('chainbreaker',{Q:{blast_ap:[.8,.65]},W:{ap_ratio:[.9,.75]}});
 // 加强
 tune('zero',{Q:{ap_ratio:[.7,.85],cooldown:[[6,5.5,5,4.5,4],[5.5,5,4.5,4,3.5]]},W:{ap_ratio:[.55,.7]}},{0:{apRatio:[.7,.85],cd:[[6,5.5,5,4.5,4],[5.5,5,4.5,4,3.5]]},1:{apRatio:[.55,.7]}});
 tune('herrscher_of_the_void',{AA:{total_ad_ratio_pct:[1,1.1]},Q:{explosion_damage:[[40,60,80,100,120],[60,90,120,150,180]],attack_speed_bonus_pct:[.25,.4]},W:{damage_per_tick:[[2,4,6,8,10],[5,8,11,14,17]],damage_tick_ap_ratio_pct:[.015,.03]}});
 tune('ana',{P:{enemy_magic_tick_ap_ratio:[.12,.18]}});
 tune('great_sword',{Q1:{damage:[[80,110,140,170,200],[105,145,185,225,265]]},Q2:{damage:[[110,150,190,230,270],[145,195,245,295,345]]},Q3:{damage:[[150,210,270,330,390],[195,270,345,420,495]]},Q:{cooldown:[[12,11,10,9,8],[9,8,7,6,5]]},R:{cooldown:[[110,90,70],[90,75,60]]}},{0:{cd:[[12,11,10,9,8],[9,8,7,6,5]]},3:{cd:[[110,90,70],[90,75,60]]}});
 // V26 全英雄平衡开始
 // 17 名非联盟英雄的基础属性：每人整套照搬一名定位最接近的端游英雄（英雄联盟 wiki，2026-12 的 26.24 版），用户 12-25 要求。
 // 列：生命,成长, 生命回复/5秒,成长, 攻击力,成长, 护甲,成长, 魔抗,成长, 端游移速, 基础攻速,攻速系数,攻速成长（null＝射速跟武器走，不照搬）, 法力,成长, 法力回复/5秒,成长（没有法力的英雄不写）
 // 移速乘地图比例 0.65；攻击距离跟武器走，不照搬。大剑侠有法力而亚托克斯没有，他的法力保持原样；安燃的出手间隔是武器射速，只照搬攻速成长。
 const PC_BASE={
  anran:[630,107, 3.25,.75, 60,3, 25,4.2, 33,1.1, 330, null,null,.039],// 霞
  tracer:[580,98, 5.5,.4, 60,2.35, 23,4.6, 33,1.1, 330],// 薇恩
  cassidy:[641,100, 3.75,.65, 60,2.9, 28,4.2, 33,1.1, 335, .638,.638,.025],// 卢锡安
  ana:[605,88, 2.5,.5, 50,3, 32,5, 30,1.3, 325, null,null,null, 425,40, 11.5,.4],// 索拉卡
  zero:[600,105, 8,.65, 53,3, 23,4.4, 30,1.3, 330, .658,.658,.0211, 405,45, 8,.8],// 维克托
  herrscher_of_the_void:[670,92, 5,.5, 50,2.5, 26,4.2, 22,1.3, 335, .625,.667,.015],// 凯尔
  claude:[580,109, 5.5,.55, 54,3.3, 21,4.7, 30,1.3, 330, .69,.658,.025],// 彗
  dva:[655,102, 7.5,.7, 63,4, 36,5, 32,2.05, 330],// 厄加特
  zarya:[610,112, 8.5,1, 55,3.2, 35,5, 32,2.05, 335],// 布隆
  dmon:[646,101, 8.5,.85, 60,3, 38,4.8, 32,2.05, 335],// 蕾欧娜
  anvil:[660,109, 9,.9, 69,3.5, 33,5.2, 32,2.05, 335, .625,.625,.02],// 奥恩
  vendetta:[630,100, 8.5,.5, 64,3, 33,4.4, 32,2.05, 340],// 锐雯
  genji:[654,99, 7,.65, 63,3.4, 32,4.7, 29,2.05, 345, .651,.651,.033],// 劫
  longsword_hunter:[620,105, 8.5,.55, 66,3.3, 33,4.7, 32,2.05, 345, .69,.69,.032],// 菲奥娜
  great_sword:[650,114, 3,.5, 60,5, 38,4.8, 32,2.05, 345, .651,.651,.025],// 亚托克斯
  xuefeng:[620,105, 8.5,.55, 66,3.3, 33,4.7, 32,2.05, 345, .69,.69,.032],// 菲奥娜
  dio:[670,114, 7,.5, 60,4, 33,4.7, 28,2.05, 340]// 瑟提
 };
 for(const id in PC_BASE){const H=C.heroes?.[id],[hp,hpG,r5,r5G,attack,adG,armor,arG,mr,mrG,ms,as,asR,asG,mana,manaG,m5,m5G]=PC_BASE[id];if(!H?.stats)continue;
  for(const s of new Set([H.stats,window.ChampionStats?.[id]]))if(s){const g=s.growth??={};Object.assign(s,{hp,hpRegen:r5,attack,armor,mr,speed:Math.round(ms*.65)});Object.assign(g,{hp:hpG,hpRegen:r5G,attack:adG,armor:arG,mr:mrG});
   if(as!=null){s.baseAS=as;s.asRatio=asR}if(asG!=null)g.as=asG;if(mana!=null){s.mana=mana;g.mana=manaG;s.manaRegen=m5;g.manaRegen=m5G}}
  for(const b of new Set([C.heroParams?.[id]?.BASE,H.params?.BASE]))if(b){Object.assign(b,{hp_base:hp,hp_growth:hpG,ad_base:attack,ad_growth:adG,armor_base:armor,armor_growth:arG,mr_base:mr,mr_growth:mrG});if(as!=null)Object.assign(b,{as_base:as,as_ratio:asR,as_growth:asG});if(mana!=null&&b.mana_base!=null)Object.assign(b,{mana_base:mana,mana_growth:manaG})}
  // 按 lolBaseStats 读面板的地方（列顺序见 lol-stats-v21.js）
  const L=C.lolBaseStats?.[id];if(L)C.lolBaseStats[id]=[hp,hpG,mana??L[2],manaG??L[3],attack,adG,armor,arG,mr,mrG,as??L[10],asR??L[11],asG??L[12],r5,r5G,m5??L[15],m5G??L[16]]}
 // 技能数字：换完基础属性后，按 37 名英雄两两单挑加随机 5v5 的胜率调。只动非联盟英雄；联盟英雄（缚链者按塞拉斯算）不动。
 tune('dva',{P:{pellet_ad_ratio:[.625,.25],wave_total_ad_ratio:[.826875,.3],wave_edge_ad_ratio:[.4725,.17],pilot_hp:[260,210],pilot_hp_growth:[35,30],pilot_item_hp_ratio:[.25,.2],call_hp_ratio:[.8,.6]},R:{base_damage:[[300,400,500],[240,340,450]]}},{'3':{damage:[[300,400,500],[240,340,450]]}});
 tune('tracer',{P:{rune_every:[4,8],bullet_base:[1,.65],bullet_per_level:[.25,.15],bullet_bonus_ad_ratio:[.05,.035],on_hit_scale:[.1,.08]},Q:{damage:[[40,60,80,100,120],[34,51,70,85,100]],ad_ratio:[1,.85]},R:{damage:[[125,250,375],[100,180,260]],bonus_ad_ratio:[2,1.3]}},{'0':{damage:[[40,60,80,100,120],[34,51,70,85,100]]},'3':{damage:[[125,250,375],[100,180,260]]}});
 tune('dio',{Q:{damage_per_punch:[[5,8,11,14,17],[2,3,4.5,6,8]],on_hit_effectiveness_pct:[.33,.15],total_ad_ratio_pct:[.3,.23]},W:{base_damage_per_knife:[[13,20,30,40,50],[7,12,18,25,33]]},BASE:{basic_attack_total_ad_ratio_pct:[1.25,1.05]},P:{revive_hp_pct:[.4,.35]}},{'0':{damage:[[5,8,11,14,17],[2,3,4.5,6,8]]},'1':{damage:[[13,20,30,40,50],[7,12,18,25,33]]}});
 tune('zarya',{Q:{laser_maxhp_ratio:[.035,.015],laser_dps:[[35,53,66,84,101],[55,72,82,83,84]]},P:{aa_base_max:[94,85],aa_maxhp_ratio:[.02,.015]}});
 tune('great_sword',{Q1:{damage:[[105,145,185,225,265],[120,180,245,330,430]],bonus_ad_ratio:[1,1.3]},Q2:{damage:[[145,195,245,295,345],[165,245,330,425,540]],bonus_ad_ratio:[1.25,1.65]},Q3:{damage:[[195,270,345,420,495],[225,335,450,590,750]],bonus_ad_ratio:[1.75,2.3]},P:{charge_level_1_time:[.55,.45],charge_level_2_time:[1.1,.9],charge_level_3_time:[1.75,1.45],hit_root_ratio:[.75,.85],hit_mid_ratio:[.9,.95]},W:{damage:[[80,115,150,185,220],[95,145,200,260,325]]},Q:{cooldown:[[9,8,7,6,5],[8,7,6,5,4]]},E:{damage:[[35,50,65,80,95],[50,75,100,125,155]]},R:{damage:[[250,400,550],[280,480,700]],bonus_ad_ratio:[2,2.5]}},{'0':{cd:[[9,8,7,6,5],[8,7,6,5,4]]},'1':{damage:[[80,115,150,185,220],[95,145,200,260,325]]},'2':{damage:[[35,50,65,80,95],[50,75,100,125,155]]},'3':{damage:[[250,400,550],[280,480,700]]}});
 tune('longsword_hunter',{Q:{stage1_damage:[[30,40,50,60,70],[18,38,68,90,112]],stage2_damage:[[35,45,55,65,75],[21,44,76,99,124]],stage3_damage:[[40,50,60,70,80],[24,49,84,108,133]],stage4_damage:[[45,55,65,75,85],[27,53,90,116,141]],stage5_damage:[[60,75,90,105,120],[36,72,122,160,200]],stage_bonus_ad_ratio_pct:[[.45,.5,.55,.6,.75],[.585,.65,.715,.78,.975]]},R:{spirit_iai_base_damage:[[75,125,175,225],[65,165,240,300]]},W:{helm_tick_base_damage:[[20,25,30,35,40],[14,24,37,48,60]],thrust_damage:[[25,40,55,70,85],[18,35,55,75,95]]}});
 tune('xuefeng',{Q:{base_damage_per_strike:[[50,75,100,125,150],[125,133,141,149,157]],cooldown:[[12,11,10,9,8],[9.5,9.25,9,8.75,8.5]],health_cost_maxhp_pct:[.04,.02],second_strike_true_damage_base_maxhp_pct:[.05,.04]},E:{activation_health_cost_maxhp_pct:[.02,.01],health_drain_maxhp_pct_per_second:[.025,.012]},R:{vital_base_maxhp_true_damage_pct:[.02,.015],vital_base_maxhp_true_damage_max_pct:[.02,.015],vital_bonus_pct_per_100_bonus_ad:[.01,.008],heal_field_total_ad_ratio_pct:[1.25,.8]},W:{missing_hp_heal_pct:[[.2,.25,.3,.35,.4],[.2,.23,.26,.29,.32]]}},{'0':{cd:[[12,11,10,9,8],[9.5,9.25,9,8.75,8.5]]}});
 tune('ana',{P:{enemy_magic_tick_ap_ratio:[.18,.3],enemy_physical_ad_ratio:[1,1.15]},W:{base_damage:[[50,100,150,200,250],[90,160,225,285,340]]},E:{healing:[[50,75,100,125,150],[60,90,115,140,160]],base_damage:[[50,75,100,125,150],[70,105,135,165,195]]}},{'1':{damage:[[50,100,150,200,250],[90,160,225,285,340]]},'2':{damage:[[50,75,100,125,150],[70,105,135,165,195]],heal:[[50,75,100,125,150],[60,90,115,140,160]]}});
 tune('zero',{Q:{damage:[[80,115,150,185,220],[155,190,225,260,290]],cooldown:[[5.5,5,4.5,4,3.5],[5,4.6,4.2,3.8,3.4]]},W:{damage:[[70,100,130,160,190],[100,140,175,210,245]]},R:{damage:[[150,250,350],[180,290,390]]}},{'0':{damage:[[80,115,150,185,220],[155,190,225,260,290]],cd:[[5.5,5,4.5,4,3.5],[5,4.6,4.2,3.8,3.4]]},'1':{damage:[[70,100,130,160,190],[100,140,175,210,245]]},'3':{damage:[[150,250,350],[180,290,390]]}});
 tune('herrscher_of_the_void',{AA:{total_ad_ratio_pct:[1.1,[1.2,1.55]],ap_onhit_ratio_pct:[.06,.08]},Q:{explosion_damage:[[60,90,120,150,180],[80,125,165,205,245]]},R:{damage_per_hit:[[20,30,40],[36,50,60]]}});
 tune('cassidy',{Q:{damage:[[12,18,24,30,36],[16,26,36,44,52]],bonus_ad_ratio:[.5,.65]},E:{damage:[[60,90,120,150,180],[80,115,150,185,220]]}},{'0':{damage:[[12,18,24,30,36],[16,26,36,44,52]],bonusAdRatio:[.5,.65]},'2':{damage:[[60,90,120,150,180],[80,115,150,185,220]]}});
 tune('claude',{'Q.haiku':{damage:[[35,52,69,86,103],[35,55,76,97,118]]},'Q.sonnet':{line_damage:[[45,65,85,105,125],[45,68,92,117,142]],burst_damage:[[60,90,120,150,180],[60,95,132,168,204]]},'Q.opus':{damage:[[110,160,210,260,310],[110,168,230,292,352]]},'Q.fable':{damage:[[50,75,100,125,150],[50,78,110,140,170]],link_damage:[[30,45,60,75,90],[30,47,66,84,102]]},E:{bonus:[[40,65,90,115,140],[45,72,102,132,162]]}});
 tune('anvil',{Q:{maxhp_ratio:[.04,.03],empowered_maxhp_ratio:[.04,.03]},R:{damage:[[320,400,480],[270,350,430]],maxhp_ratio:[.12,.09]},P:{shield_per_level:[7,5]},E:{damage:[[80,120,160,200,240],[75,110,145,180,215]]}},{'2':{damage:[[80,120,160,200,240],[75,110,145,180,215]]},'3':{damage:[[320,400,480],[270,350,430]]}});
 // 每个目标独立统计 Q 命中次序。参数表和实战技能表必须使用同一组比例。
 const darts=[[25,30,40,50,60],[30,40,50,60,70]],bladeAD=[[1.35,1.35,1.35],[1.5,1.5,1.5]],bladeSpeed=[[.25,.3,.35],[.30,.40,.50]];
 tune('genji',{Q:{damage:darts,bonus_ad_ratio:[.6,.8]},R:{bonus_ad_ratio:bladeAD,move_speed_bonus_pct:bladeSpeed},E:{damage:[[65,100,135,170,205],[80,115,150,185,225]],bonus_ad_ratio:[.7,.9]}},{0:{damage:darts,bonusAdRatio:[.6,.8]},2:{damage:[[65,100,135,170,205],[80,115,150,185,225]],bonusAdRatio:[.7,.9]},3:{bonusAdRatio:bladeAD,speedBonus:bladeSpeed}});
 for(const p of new Set([C.heroParams?.genji,C.heroes?.genji?.params]))if(p?.R){
  p.R.__description='拔刀后普攻变为横斩，获得额外移速，击杀英雄延长持续时间。仅对英雄吸血。';
  p.Q.__description='三枚散镖不穿透。同一目标依次承受首枚伤害的100%、60%、40%。';
 }
 // V26 全英雄平衡结束
 // V26 金币和经验按英雄联盟手游的规则来，对线和打野同步（只改召唤师峡谷，大乱斗照旧）
 // 被动金币每秒 3：手游 4.2 版起就是每秒 3，不动。
 // 小兵：原来每个 55×0.7=38.5 金币、45 经验，对线比打野多出四成金币、两倍经验。降到约 24 金币、36 经验。
 //  手游 13:30 起每波都有炮车，一波的金币多两成；本作每波固定 6 个，折进单个小兵。
 // 没补到刀（手游规则）：队友补刀拿 50%，没人补刀拿 40%，不再按人数分。两人一起吃线，经验各 70%（手游共 140%）。
 apply(C,{minionGoldMultiplier:[.7,.44]});if(C.minion)apply(C.minion,{xp:[45,36]});
 C.minionGoldByMinute??=[[0,1],[14,1.2]];C.minionMiss??={ally:.5,none:.4};C.minionShareTotal??=1.4;C.aramMinion??={gold:.7,xp:45,miss:.6};
 // 六种普通野怪营地：手游一组 140～200 金币，本作 75～110，偏低。金币 ×1.35、经验 ×1.55；河道蟹和大型目标不变
 C.jungleReward??={gold:1,xp:1};
 // 攻速上限 2.5；带致命节奏时为 3（runes-v8.js）
 if(C.maxAttackSpeed===3)C.maxAttackSpeed=2.5;C.lethalTempoMaxAttackSpeed??=3;
})();
