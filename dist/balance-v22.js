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
 // V26 卡兹克 Q 回到端游 26.24：80～180 + 105% 额外 AD，冷却各级 4 秒（原来 75～180 + 130%，冷却 5～3.5 秒）
 {const hit=[[75,101.25,127.5,153.75,180],[80,105,130,155,180]],cd=[[5,4.625,4.25,3.875,3.5],[4,4,4,4,4]];tune('khazix',{Q:{damage:hit,bonus_ad_ratio:[1.3,1.05],cooldown:cd}},{0:{damage:hit,bonusAdRatio:[1.3,1.05],cd}})}
 // V26 全英雄平衡开始
 // 按 37 名英雄两两单挑加随机 5v5 的胜率曲线定：前期英雄前期偏强，后期英雄前期偏弱、后期追上。用户自己定过的数值（D.Mon、源氏、薇恩、劫、斩仇、安燃、麦克雷、砧岳）不在这里。
 // base：基础属性和成长，写法同 tune
 const base=(id,{growth={},...o})=>{const S=C.heroes?.[id]?.stats;if(!S)return;for(const s of new Set([S,window.ChampionStats?.[id]]))if(s){apply(s,o);if(s.growth)apply(s.growth,growth)}};
 base('dva',{attack:[60,56],hp:[650,590],armor:[37,33],growth:{hp:[109,96]}});
 tune('dva',{P:{pellet_ad_ratio:[.625,.36],wave_total_ad_ratio:[.826875,.42],wave_edge_ad_ratio:[.4725,.24],pilot_hp:[260,210],pilot_hp_growth:[35,30],pilot_item_hp_ratio:[.25,.2],call_hp_ratio:[.8,.6]}});
 base('tracer',{hp:[590,545],growth:{hp:[100,93]}});
 tune('tracer',{P:{rune_every:[4,8],bullet_base:[1,.75],bullet_per_level:[.25,.17],bullet_bonus_ad_ratio:[.05,.045]},Q:{damage:[[40,60,80,100,120],[34,51,70,85,100]],ad_ratio:[1,.85]},R:{damage:[[125,250,375],[100,200,300]],bonus_ad_ratio:[2,1.6]}},{'0':{damage:[[40,60,80,100,120],[34,51,70,85,100]]},'3':{damage:[[125,250,375],[100,200,300]]}});
 base('caitlyn',{attack:[62,56],hp:[580,545],growth:{attack:[3.8,4.3]}});
 tune('caitlyn',{P:{damage:[[.6,.7,.8],[.4,.6,.8]]},Q:{damage:[[50,95,140,185,230],[35,70,115,165,215]]}},{'0':{damage:[[50,95,140,185,230],[35,70,115,165,215]]}});
 base('ashe',{attack:[59,52],hp:[610,560],growth:{as:[.03,.02],attack:[2.95,2.7]}});
 tune('ashe',{Q:{total_ad_ratio:[[1.1,1.15,1.2,1.25,1.3],[.95,1,1.05,1.1,1.15]]}},{'0':{adRatio:[[1.1,1.15,1.2,1.25,1.3],[.95,1,1.05,1.1,1.15]]}});
 base('dio',{hp:[650,575],attack:[63,54],growth:{hp:[110,99]}});
 tune('dio',{Q:{damage_per_punch:[[5,8,11,14,17],[3,5,7,9,11]],on_hit_effectiveness_pct:[.33,.18]},W:{base_damage_per_knife:[[13,20,30,40,50],[7,12,18,25,33]]}},{'0':{damage:[[5,8,11,14,17],[3,5,7,9,11]]},'1':{damage:[[13,20,30,40,50],[7,12,18,25,33]]}});
 base('darius',{hp:[652,630],attack:[64,59],growth:{hp:[114,107],attack:[5,4.2]}});
 tune('darius',{P:{noxian_might_ad_max:[230,185]},R:{base_true_damage:[[125,250,375],[115,220,375]]}},{'3':{damage:[[125,250,375],[115,220,375]]}});
 base('sett',{hp:[670,600],attack:[60,51],growth:{hp:[114,105],attack:[4,3.6]}});
 tune('sett',{P:{right_punch_damage_min:[5,4],right_punch_bonus_ad_ratio:[.5,.4],regen_max:[2,1.7]},W:{damage_base:[[80,100,120,140,160],[65,80,95,110,130]]}},{'1':{damage:[[80,100,120,140,160],[65,80,95,110,130]]}});
 base('masteryi',{growth:{hp:[105,100],as:[.025,.019]}});
 tune('masteryi',{E:{on_hit_true_damage:[[30,33.75,37.5,41.25,45],[26,29,32,34,37]]},P:{total_ad_ratio:[1.5,1.4]}},{'2':{damage:[[30,33.75,37.5,41.25,45],[26,29,32,34,37]]}});
 base('chainbreaker',{hp:[525,510],growth:{hp:[115,105]}});
 tune('chainbreaker',{P:{ad_ratio:[1.3,1.05],bonus_as:[1.25,.9]},W:{damage:[[75,125,175,225,275],[70,115,160,205,245]]}},{'1':{damage:[[75,125,175,225,275],[70,115,160,205,245]]}});
 base('khazix',{hp:[643,625],growth:{hp:[99,113],attack:[3.1,5.0]}});
 base('jinx',{attack:[59,51],hp:[610,555]});
 tune('jinx',{Q:{stack:[[.15,.275,.4,.525,.65],[.1,.22,.35,.5,.65]]}});
 base('illaoi',{hp:[656,710],attack:[65,72],growth:{attack:[5,4.1],hp:[115,113]}});
 base('zarya',{hp:[650,690],growth:{hp:[109,101]}});
 tune('zarya',{Q:{laser_maxhp_ratio:[.035,.025],laser_dps:[[35,53,66,84,101],[42,55,63,71,80]]}});
 base('great_sword',{hp:[650,665],growth:{hp:[114,138],attack:[4.5,5.8],armor:[5,5.9]}});
 tune('great_sword',{Q1:{damage:[[105,145,185,225,265],[110,155,205,255,305]]},Q2:{damage:[[145,195,245,295,345],[150,210,270,330,395]]},Q3:{damage:[[195,270,345,420,495],[205,290,380,475,570]]},P:{charge_level_1_time:[.55,.45],charge_level_2_time:[1.1,.9],charge_level_3_time:[1.75,1.45],hit_root_ratio:[.75,.85],hit_mid_ratio:[.9,.95]},W:{damage:[[80,115,150,185,220],[85,125,165,210,255]]},Q:{cooldown:[[9,8,7,6,5],[8,7,6,5,4]]}},{'0':{cd:[[9,8,7,6,5],[8,7,6,5,4]]},'1':{damage:[[80,115,150,185,220],[85,125,165,210,255]]}});
 base('longsword_hunter',{hp:[620,575],attack:[66,62],growth:{hp:[99,117],attack:[3.3,4.9],as:[.032,.04]}});
 tune('longsword_hunter',{Q:{stage1_damage:[[30,40,50,60,70],[27,43,60,76,90]],stage2_damage:[[35,45,55,65,75],[32,49,67,83,100]],stage3_damage:[[40,50,60,70,80],[36,54,73,90,106]],stage4_damage:[[45,55,65,75,85],[41,59,78,96,112]],stage5_damage:[[60,75,90,105,120],[55,80,107,133,160]],stage_bonus_ad_ratio_pct:[[.45,.5,.55,.6,.75],[.585,.65,.715,.78,.975]]},R:{spirit_iai_base_damage:[[75,125,175,225],[90,165,225,270]]},W:{helm_tick_base_damage:[[20,25,30,35,40],[20,27,34,41,50]]}});
 base('xuefeng',{hp:[630,705],attack:[66,74],growth:{hp:[102,95],attack:[3.4,3]}});
 tune('xuefeng',{Q:{base_damage_per_strike:[[50,75,100,125,150],[90,118,140,158,170]],cooldown:[[12,11,10,9,8],[10,9.5,9,8.5,8]],health_cost_maxhp_pct:[.04,.02]},E:{activation_health_cost_maxhp_pct:[.02,.01],health_drain_maxhp_pct_per_second:[.025,.012]}},{'0':{cd:[[12,11,10,9,8],[10,9.5,9,8.5,8]]}});
 base('akali',{hp:[600,685],attack:[62,71]});
 tune('akali',{P:{damage:[[35,38,41,44,47,50,53,62,71,80,89,98,107,122,137,152,167,182],[56,59,63,66,69,71,74,84,94,103,111,119,126,139,152,163,173,182]]},Q:{damage:[[45,70,95,120,145],[85,125,155,180,200]]},E:{damage:[[21,42,63,84,105],[34,65,90,110,125]],recast_damage:[[49,98,147,196,245],[80,145,205,255,295]]}},{'0':{damage:[[45,70,95,120,145],[85,125,155,180,200]]},'2':{damage:[[21,42,63,84,105],[34,65,90,110,125]]}});
 base('ekko',{hp:[655,715],attack:[58,65],growth:{hp:[99,107]}});
 tune('ekko',{P:{damage:[[30,40,50,60,70,80,85,90,95,100,105,110,115,120,125,130,135,140],[48,63,78,92,106,120,126,131,136,141,146,151,156,160,164,168,172,175]]},Q:{damage:[[80,95,110,125,140],[115,135,150,165,175]],damage_back:[[40,65,90,115,140],[58,90,120,150,175]]},E:{damage:[[50,75,100,125,150],[85,125,160,195,225]]},R:{damage:[[200,350,500],[260,420,540]]}},{'0':{damage:[[80,95,110,125,140],[115,135,150,165,175]]},'2':{damage:[[50,75,100,125,150],[85,125,160,195,225]]},'3':{damage:[[200,350,500],[260,420,540]]}});
 base('katarina',{hp:[672,725],attack:[58,67],growth:{hp:[108,111]}});
 tune('katarina',{P:{damage:[[68,72,77,82,89,96,103,112,121,131,142,154,166,180,194,208,224,240],[99,103,108,113,121,128,135,144,153,162,172,183,194,206,217,228,240,252]]},Q:{damage:[[80,115,150,185,220],[125,170,210,240,270]]},E:{damage:[[20,30,40,50,60],[30,43,55,65,75]]},R:{damage:[[25,37.5,50],[27,41,54]]}},{'0':{damage:[[80,115,150,185,220],[125,170,210,240,270]]},'2':{damage:[[20,30,40,50,60],[30,43,55,65,75]]},'3':{damage:[[25,37.5,50],[27,41,54]]}});
 base('fizz',{hp:[640,695],attack:[58,63],growth:{hp:[106,112]}});
 tune('fizz',{Q:{damage:[[10,25,40,55,70],[22,52,75,100,115]]},W:{damage:[[50,75,100,125,150],[75,105,140,175,205]],on_hit:[[20,25,30,35,40],[29,36,42,49,55]]},E:{damage:[[80,130,180,230,280],[110,180,250,320,390]]},R:{damage:[[180,300,420],[210,340,460]]}},{'0':{damage:[[10,25,40,55,70],[22,52,75,100,115]]},'1':{damage:[[50,75,100,125,150],[75,105,140,175,205]]},'2':{damage:[[80,130,180,230,280],[110,180,250,320,390]]},'3':{damage:[[180,300,420],[210,340,460]]}});
 base('yasuo',{hp:[590,640],attack:[60,64],growth:{hp:[110,126],attack:[3,3.8]}});
 tune('yasuo',{Q:{damage:[[20,45,70,95,120],[30,75,110,140,160]],total_ad_ratio:[1.05,1.3]},P:{shield_min:[125,150]},E:{damage:[[70,85,100,115,130],[90,105,125,145,165]]},R:{damage:[[200,350,500],[280,440,580]]}},{'0':{damage:[[20,45,70,95,120],[30,75,110,140,160]]},'2':{damage:[[70,85,100,115,130],[90,105,125,145,165]]},'3':{damage:[[200,350,500],[280,440,580]]}});
 base('lux',{hp:[580,625],attack:[54,59],growth:{hp:[99,105]}});
 tune('lux',{Q:{damage:[[90,135,180,225,270],[115,175,230,280,335]]},E:{damage:[[80,130,180,230,280],[110,175,235,295,355]]},R:{damage:[[350,475,600],[400,550,690]]},P:{base_damage_min:[30,50],base_damage_max:[200,220]},W:{shield_per_pass:[[55,75,95,115,135],[65,90,115,140,160]]}},{'0':{damage:[[90,135,180,225,270],[115,175,230,280,335]]},'2':{damage:[[80,130,180,230,280],[110,175,235,295,355]]},'3':{damage:[[350,475,600],[400,550,690]]}});
 base('ezreal',{hp:[600,610],growth:{attack:[3.75,5],hp:[102,114]}});
 tune('ezreal',{Q:{damage:[[20,45,70,95,120],[25,56,90,122,155]],ad_ratio:[1.3,1.4]},W:{damage:[[80,135,190,245,300],[85,145,215,285,365]]}},{'0':{damage:[[20,45,70,95,120],[25,56,90,122,155]]},'1':{damage:[[80,135,190,245,300],[85,145,215,285,365]]}});
 base('ana',{hp:[580,630],attack:[52,59],growth:{attack:[3,3.5],hp:[104,108]}});
 tune('ana',{P:{enemy_magic_tick_ap_ratio:[.18,.22]},W:{base_damage:[[50,100,150,200,250],[75,140,200,255,310]]},E:{healing:[[50,75,100,125,150],[60,90,115,140,160]]}},{'1':{damage:[[50,100,150,200,250],[75,140,200,255,310]]},'2':{damage:[[50,75,100,125,150],[60,90,115,140,160]],heal:[[50,75,100,125,150],[60,90,115,140,160]]}});
 base('zero',{hp:[600,650],attack:[55,60],growth:{hp:[104,107]}});
 tune('zero',{Q:{damage:[[80,115,150,185,220],[120,165,200,235,265]]},W:{damage:[[70,100,130,160,190],[100,135,165,195,225]]}},{'0':{damage:[[80,115,150,185,220],[120,165,200,235,265]]},'1':{damage:[[70,100,130,160,190],[100,135,165,195,225]]}});
 base('herrscher_of_the_void',{attack:[55,48],hp:[590,580],growth:{attack:[3,4.6],hp:[104,116]}});
 tune('herrscher_of_the_void',{AA:{total_ad_ratio_pct:[1.1,1.25],ap_onhit_ratio_pct:[.06,.08]},Q:{explosion_damage:[[60,90,120,150,180],[70,105,140,175,215]]},R:{damage_per_hit:[[20,30,40],[30,39,44]]}});
 base('talon',{hp:[658,705],attack:[68,73]});
 tune('talon',{P:{damage:[[80,280],[118,280]]},Q:{damage:[[65,85,105,125,145],[95,115,135,150,160]]},W:{damage:[[50,60,70,80,90],[70,78,85,90,95]],damage_back:[[60,90,120,150,180],[85,120,150,175,195]]},R:{damage:[[90,135,180],[120,150,180]]}},{'0':{damage:[[65,85,105,125,145],[95,115,135,150,160]]},'1':{damage:[[50,60,70,80,90],[70,78,85,90,95]]},'3':{damage:[[90,135,180],[120,150,180]]}});
 // V26 全英雄平衡结束
 // 攻速上限 2.5；带致命节奏时为 3（runes-v8.js）
 if(C.maxAttackSpeed===3)C.maxAttackSpeed=2.5;C.lethalTempoMaxAttackSpeed??=3;
})();
