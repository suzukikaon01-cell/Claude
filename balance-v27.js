// V27 平衡。端游基础属性按 16.24.1 数据分档，远程输出再按本项目的脆皮上限收紧。
// 只调整裸装基础值和成长，不截断购买装备、符文与技能实际提供的抗性。
(function(){
 const C=window.GAME_CONFIG;if(!C?.heroes||C.balance27)return;
 const H=C.heroes;
 const fragile=['ashe','jinx','vayne','caitlyn','ezreal','hydroaero','orochi','geopyro','light_bowgun','peashooter','anran','tracer','cassidy','genji','lux','zero','claude','herrscher_of_the_void','ana'];
 // 生命、生命成长、护甲、护甲成长、魔抗、魔抗成长。每列是上限，不抬高原有更低的值。
 const limits={
  ashe:[600,100,25,4,30,1.1],jinx:[590,98,24,4,30,1.1],vayne:[580,98,23,4.1,30,1.1],
  caitlyn:[580,100,24,4,30,1.1],ezreal:[600,102,24,4.1,30,1.1],
  hydroaero:[575,98,21,4,30,1.1],orochi:[585,99,22,4.2,30,1.1],geopyro:[580,100,21,4.2,30,1.1],light_bowgun:[600,101,24,4.1,30,1.1],peashooter:[590,98,24,4,30,1.1],anran:[595,99,24,4,30,1.1],tracer:[580,98,23,4.1,30,1.1],cassidy:[605,100,25,4,30,1.1],
  genji:[610,99,26,4,29,1.15],lux:[580,99,21,4.2,30,1.1],zero:[590,100,23,4,30,1.1],
  claude:[575,100,21,4,30,1.1],herrscher_of_the_void:[605,92,24,4,30,1.1],ana:[575,88,25,4,30,1.1],
  // 重装机甲和持盾前排保留坦克属性，但远程前排的基础双抗低于近战坦克。
  dva:[630,100,31,4.6,31,1.75],zarya:[610,106,32,4.6,31,1.75],
  dmon:[640,100,36,4.7,32,2],anvil:[655,106,33,5,32,2],
  darius:[652,114,37,5.2,32,2.05]
 };
 C.balance27={fragile,limits};
 for(const [id,cap] of Object.entries(limits)){
  const h=H[id],s=h?.stats;if(!s?.growth)continue;
  const g=s.growth,old=[s.hp,g.hp,s.armor,g.armor,s.mr,g.mr];
  const [hp,hg,armor,ag,mr,mg]=old.map((v,i)=>Math.min(v,cap[i]));
  for(const x of new Set([s,h,window.ChampionStats?.[id]]))if(x){
   Object.assign(x,{hp,armor,mr});if(x.growth)Object.assign(x.growth,{hp:hg,armor:ag,mr:mg})
  }
  for(const b of new Set([C.heroParams?.[id]?.BASE,h.params?.BASE]))if(b)
   Object.assign(b,{hp_base:hp,hp_growth:hg,armor_base:armor,armor_growth:ag,mr_base:mr,mr_growth:mg});
  const l=C.lolBaseStats?.[id];if(l){l[0]=hp;l[1]=hg;l[6]=armor;l[7]=ag;l[8]=mr;l[9]=mg}
 }
 // 修改技能自身的数值，实战和说明共用。未改动装备伤害、全局乘区或真实伤害规则。
 // 表中只覆盖原默认值，外部配置的自定义技能数值保持优先。第六级由 rank6 统一推算。
 const matches=(v,prev)=>Array.isArray(prev)?Array.isArray(v)&&v.length===prev.length&&prev.every((x,i)=>x===v[i]):v===prev;
 function set(id,part,key,prev,value,field){
  const h=H[id];if(!h)return;
  const targets=[...new Set([C.heroParams?.[id],h.params])].map(p=>part.split('.').reduce((a,b)=>a?.[b],p)).filter(Boolean);
  if(!targets.some(o=>matches(o[key],prev)))return;
  const val=()=>Array.isArray(value)?[...value]:value;
  for(const p of targets)if(matches(p[key],prev))p[key]=val();
  const s=h.skills?.['QWER'.indexOf(part)];
  // D.Va 的旧显示表中 Q 只有五级，R 仍是更早的比例。实战参数命中默认值时同步显示。
  if(field&&s&&(matches(s[field],prev)||(id==='dva'&&((part==='R'&&s[field]===.5)||(part==='Q'&&field==='damage'&&matches(s[field],prev.slice(0,5)))))))s[field]=val()
 }
 const dmg=(id,k,prev,next,field='damage')=>set(id,k,field,prev,next,'damage');
 const ap=(id,k,a,b)=>set(id,k,'ap_ratio',a,b,'apRatio');
 const bonus=(id,k,a,b)=>set(id,k,'bonus_ad_ratio',a,b,'bonusAdRatio');
 // 高胜率范围伤害与前排续航。零保留单体 Q，限制团战的叠加收益。
 set('dva','Q','bonus_hp_ratio',.007,.004,'bonusHpRatio');
 set('dva','Q','explosion_bonus_hp_ratio',.0035,.0018);
 set('dva','P','wave_total_ad_ratio',.3,.27);
 set('dva','P','wave_edge_ad_ratio',.17,.145);
 set('dva','R','bonus_hp_ratio',.3,.24,'bonusHpRatio');
 set('zarya','Q','laser_maxhp_ratio',.015,.013);
 set('anvil','Q','wall_damage_multiplier',2,1.55);
 set('anvil','P','shield_maxhp_pct',.02,.012);
 set('anvil','R','maxhp_ratio',.09,.075);
 set('claude','Q.sonnet','line_ap',.35,.28);
 set('claude','Q.sonnet','burst_damage',[60,95,132,168,204],[55,85,115,145,175]);
 ap('claude','Q.opus',.8,.68);ap('claude','Q.fable',.42,.36);
 set('claude','Q.fable','link_ap',.25,.2);
 set('claude','E','bonus',[45,72,102,132,162],[40,64,88,112,136]);
 // 零靠叠熵增发育：Q/W/R 基础伤害压低，每层熵增给的伤害提高（V38）。软上限、AP 系数和冷却不动；
 // 1~5 级技能在正常叠层下、满级在任何层数下，总伤害都不高过 V37（Q 115~290、W 70~205、R 140~340，每层 0.8/0.2/0.24）。
 dmg('zero','Q',[155,190,225,260,290],[60,80,100,125,150]);
 dmg('zero','W',[100,140,175,210,245],[45,65,90,115,140]);ap('zero','W',.7,.55);
 dmg('zero','R',[180,290,390],[100,170,240]);ap('zero','R',.7,.6);
 for(const [k,prev,next] of [['Q',.8,1.2],['W',.2,.3],['R',.24,.4]])set('zero',k,'stack_damage_low',prev,next,'stackRatio');
 set('anvil','Q','empowered_ad_ratio',.65,.55);
 set('anvil','Q','ad_ratio',.65,.55,'adRatio');
 set('anvil','Q','missing_hp_base_pct',.06,.045);
 set('anvil','E','damage',[75,110,145,180,215],[60,90,120,150,180],'damage');
 set('claude','Q.haiku','damage',[35,55,76,97,118],[30,46,62,78,94]);
 set('claude','Q.sonnet','burst_ap',.5,.43);
 set('claude','E','bonus_ap',.4,.33);
 set('chainbreaker','W','heal_ap',.5,.45);
 for(const k of ['W','E'])set('zarya',k,'bonus_hp_ratio',.07,.055,'bonusHpRatio');
 set('jinx','Q','rocket_ratio',1.1,1.02);
 set('anran','P','burn_ad_ratio',.12,.10);
 set('darius','P','bleed_bonus_ad_ratio',.3,.26);
 // 提升弱势英雄常用技能的命中收益，不用增加脆皮的双抗来补伤害。
 dmg('yasuo','Q',[20,45,70,95,120],[30,60,90,120,150]);
 set('yasuo','Q','total_ad_ratio',1.05,1.15,'adRatio');
 dmg('yasuo','R',[200,350,500],[235,390,545]);bonus('yasuo','R',1.5,1.7);
 dmg('lux','Q',[90,135,180,225,270],[100,150,200,250,300]);ap('lux','Q',.85,.95);
 dmg('lux','E',[80,130,180,230,280],[95,150,205,260,315]);ap('lux','E',.9,1.05);
 dmg('akali','Q',[45,70,95,120,145],[55,85,115,145,175]);ap('akali','Q',.6,.68);
 dmg('fizz','E',[80,130,180,230,280],[95,155,215,275,335]);ap('fizz','E',.95,1.05);
 ap('fizz','Q',.55,.64);
 dmg('ezreal','Q',[20,45,70,95,120],[30,60,90,120,150]);set('ezreal','Q','ad_ratio',1.3,1.4,'adRatio');
 dmg('ezreal','E',[80,130,180,230,280],[90,145,200,255,310]);
 set('tracer','P','bullet_base',.65,.85);
 set('tracer','P','bullet_per_level',.15,.18);
 set('tracer','P','bullet_bonus_ad_ratio',.035,.043);
 dmg('tracer','R',[100,180,260],[120,215,310]);bonus('tracer','R',1.3,1.5);
 dmg('vendetta','Q',[95,125,155,185,215],[95,125,165,225,290]);bonus('vendetta','Q',.9,1.08);
 dmg('vendetta','E',[70,90,110,130,150],[70,90,120,158,196]);bonus('vendetta','E',.65,.8);
 set('great_sword','P','charge_level_1_time',.45,.38);
 set('great_sword','P','charge_level_2_time',.9,.76);
 set('great_sword','P','charge_level_3_time',1.45,1.24);
 for(const [k,a,b] of [['Q1',1.3,1.52],['Q2',1.65,1.92],['Q3',2.3,2.65]])bonus('great_sword',k,a,b);
 dmg('illaoi','R',[150,250,350],[185,305,425],'base_damage');bonus('illaoi','R',.5,.7);
 // 第二轮换边复测后，压低强开与群控的覆盖时间，提高弱势近战的进场收益。
 set('anvil','Q','wall_stun',1.25,.85);
 set('anvil','E','knockup',.4,.32);
 set('anvil','R','damage',[270,350,430],[225,300,375],'damage');
 // 零的单挑较弱，保留原有禁锢和沉默时间，只下调 W、R 伤害。
 set('claude','W','shield',[70,100,130,160,190],[55,80,105,130,155],'shield');
 set('claude','W','shield_ap',.45,.35);
 set('claude','Q.opus','damage',[110,168,230,292,352],[95,145,195,245,295]);
 set('dio','R','max_duration',2.5,2.25);
 set('dva','W','absorb_shield_ratio',.25,.2);
 set('dva','Q','base_damage',[3,6,9,12,15,18],[2,4,6,8,10,12],'damage');
 set('yasuo','P','shield_min',125,145);
 set('yasuo','P','shield_max',600,675);
 set('yasuo','P','shield_duration',1,1.3);
 dmg('yasuo','E',[70,85,100,115,130],[85,105,125,145,165]);bonus('yasuo','E',.2,.32);
 dmg('caitlyn','Q',[50,95,140,185,230],[70,125,180,235,290]);
 dmg('caitlyn','R',[300,475,650],[335,535,735]);bonus('caitlyn','R',1,1.2);
 dmg('fizz','W',[50,75,100,125,150],[65,100,135,170,205]);ap('fizz','W',.45,.55);
 dmg('fizz','R',[180,300,420],[215,355,495]);ap('fizz','R',.6,.75);
 set('great_sword','Q1','damage',[120,180,245,330,430],[145,220,295,390,495]);
 set('great_sword','Q2','damage',[165,245,330,425,540],[190,285,385,490,610]);
 set('great_sword','R','charge_duration',1.25,1.05);
 set('vendetta','P','stack_as',.05,.065);
 set('vendetta','P','stack_duration',7.5,9);
 // 推荐与机器人共用同一套路径，保留六件完整出装和玩家预约优先级。
 const builds=window.RECOMMENDED_BUILDS_V21;
 if(builds)Object.assign(builds,{
  // 亚索保留原先的破败起手。改为暴击起手后单挑得分明显降低。
  caitlyn:['BLAZE_REPEATER','infinity','LORD_DOMINIKS_REGARDS','blood','THE_COLLECTOR','guardian'],
  great_sword:['heartsteel','OVERLORDS_BLOODMAIL','TITANIC_HYDRA','BLOOD_FIST','deathdance','guardian'],
  vendetta:['cleaver','BLOOD_FIST','deathdance','SPEAR_OF_SHOJIN','OVERLORDS_BLOODMAIL','guardian'],
  lux:['ACTUALIZER','void','deathcap','ASTRAL_ORB','liandry','MALIGNANCE'],
  fizz:['lich','ACTUALIZER','void','deathcap','ASTRAL_ORB','liandry'],
  akali:['lich','ACTUALIZER','void','deathcap','ASTRAL_ORB','liandry']
 });
})();
