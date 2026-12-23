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
 tune('claude',{P:{handoff_damage:[.35,.25]},'Q.haiku':{damage:[[40,60,80,100,120],[35,52,69,86,103]]},'Q.sonnet':{line_damage:[[50,75,100,125,150],[45,65,85,105,125]],line_ap:[.4,.35],burst_damage:[[70,105,140,175,210],[60,90,120,150,180]],burst_ap:[.6,.5],draft_bonus:[.2,.15]},'Q.opus':{ap_ratio:[.9,.8]},'Q.fable':{damage:[[60,90,120,150,180],[50,75,100,125,150]],ap_ratio:[.5,.42]},R:{finisher_damage:[[60,100,140],[50,85,120]],finisher_ap:[.35,.3]}},{3:{damage:[[60,100,140],[50,85,120]]}});
 tune('dio',{W:{base_damage_per_knife:[[15,25,40,55,70],[13,20,30,40,50]],total_ad_ratio_pct:[.25,.2]}},{1:{damage:[[15,25,40,55,70],[13,20,30,40,50]],adRatio:[.25,.2]}});
 tune('chainbreaker',{Q:{blast_ap:[.8,.65]},W:{ap_ratio:[.9,.75]}});
 // 加强
 tune('zero',{Q:{ap_ratio:[.7,.85],cooldown:[[6,5.5,5,4.5,4],[5.5,5,4.5,4,3.5]]},W:{ap_ratio:[.55,.7]}},{0:{apRatio:[.7,.85],cd:[[6,5.5,5,4.5,4],[5.5,5,4.5,4,3.5]]},1:{apRatio:[.55,.7]}});
 tune('herrscher_of_the_void',{AA:{total_ad_ratio_pct:[1,1.1]},Q:{explosion_damage:[[40,60,80,100,120],[60,90,120,150,180]],attack_speed_bonus_pct:[.25,.4]},W:{damage_per_tick:[[2,4,6,8,10],[5,8,11,14,17]],damage_tick_ap_ratio_pct:[.015,.03]}});
 tune('ana',{P:{enemy_magic_tick_ap_ratio:[.12,.18]}});
 tune('great_sword',{Q1:{damage:[[80,110,140,170,200],[105,145,185,225,265]]},Q2:{damage:[[110,150,190,230,270],[145,195,245,295,345]]},Q3:{damage:[[150,210,270,330,390],[195,270,345,420,495]]},Q:{cooldown:[[12,11,10,9,8],[9,8,7,6,5]]},R:{cooldown:[[110,90,70],[90,75,60]]}},{0:{cd:[[12,11,10,9,8],[9,8,7,6,5]]},3:{cd:[[110,90,70],[90,75,60]]}});
 tune('riftknight',{P:{ad_ratio:[.6,.8]},Q:{ad_ratio:[1,1.2],cooldown:[[8,7.5,7,6.5,6],[7.5,7,6.5,6,5.5]]},W:{bonus_ad_ratio:[.6,.8]},E:{damage:[[70,110,150,190,230],[80,125,170,215,260]]}},{0:{adRatio:[1,1.2],cd:[[8,7.5,7,6.5,6],[7.5,7,6.5,6,5.5]]},2:{damage:[[70,110,150,190,230],[80,125,170,215,260]]}});
 // 攻速上限 2.5；带致命节奏时为 3（runes-v8.js）
 if(C.maxAttackSpeed===3)C.maxAttackSpeed=2.5;C.lethalTempoMaxAttackSpeed??=3;
 // 攻速收益系数：装备、符文、技能写的攻速百分比，乘基础攻速（含成长）后再乘它（公式在 rules.js）。
 C.attackSpeedGain??=.5;
 // 猎空射速固定，额外攻速转攻击力的比例同步下调
 for(const p of new Set([C.heroParams?.tracer,C.heroes?.tracer?.params]))if(p?.P?.as_to_ad===.5)p.P.as_to_ad=.35;
})();
