/* V21 基础数值对齐端游水平（在 hp-balance-v21.js 之后加载，覆盖其分档）。
 * 联盟英雄直接使用端游基础属性与成长；原创 / 守望英雄按对应端游定位（法师、射手、坦克、战士、刺客、辅助）给出同水平数值。
 * 攻击距离与移动速度不改（保持地图 0.65 比例）；缚链者已按玩家提供的资料表填写，不在此表；
 * 攻速三项（基础 / 收益系数 / 成长）也按端游 16.24：非端游英雄取定位和机制最接近的端游英雄的数值，参照对象写在行尾。
 * 射速固定的英雄（安娜、D.Va、查莉娅、迪奥、D.Mon、猎空）不参照；源氏与艾希一致，写在 balance-v19.js。
 * 列：生命, 成长, 法力(null=不改), 成长, 攻击力, 成长, 护甲, 成长, 魔抗, 成长, 基础攻速, 攻速系数, 攻速成长(null=不改攻速), 生命回复/5秒, 成长, 法力回复/5秒, 成长 */
(function(){const C=window.GAME_CONFIG;if(!C?.heroes)return;
const S={
 // 端游英雄
 ashe:      [610,101, 280,35,   59,2.95, 26,4.6, 30,1.3,  .658,.658,.03,   3.5,.55, 7,.65],
 garen:     [690,98,  null,0,  69,4.5,  38,4.2, 32,1.55, .625,.625,.0365, 8,.5],
 lux:       [580,99,  480,23.5, 54,3.3,  21,5.2, 30,1.3,  .669,.625,.03,   5.5,.55, 8,.8],
 yasuo:     [590,110, null,0,  60,3,    30,4.6, 32,2.05, .697,.67,.035,   6.5,.9],
 masteryi:  [669,105, 251,42,  65,2.2,  33,4.2, 32,2.05, .679,.679,.025,  7.5,.65, 7.25,.45],
 khazix:    [643,99,  327,40,  60,3.1,  32,4.2, 32,2.05, .668,.668,.027,  7.5,.75, 7.59,.5],
 sett:      [670,114, null,0,  60,4,    33,5.2, 28,2.05, .625,.625,.0175, 7,.5],
 darius:    [652,114, 263,58,  64,5,    39,5.2, 32,2.05, .625,.625,.01,   10,.95, 6.6,.35],
 illaoi:    [656,115, 350,50,  65,5,    35,5.2, 32,2.05, .625,.625,.025,  9.5,.8, 7.5,.75],
 // 原创 / 守望英雄：按定位取端游同水平
 zero:      [600,104, 450,28,  55,3,    22,4.7, 30,1.3,  .658,.658,.0211, 5.5,.55, 8,.8],   // 远程法师；攻速＝维克托
 herrscher_of_the_void:[590,104,null,0,55,3,22,4.7,30,1.3,.625,.667,.015, 5.5,.55],         // 远程法师；攻速＝凯尔
 claude:    [590,104, null,0,  55,3,    22,4.7, 30,1.3,  .69,.658,.025,   5.5,.55],          // 远程法师；攻速＝彗
 emberweaver:[570,105,469,21,  57,3,    27,4.2, 30,1.3,  .681,.625,.02,   5.5,.55, 10.65,.6],// 远程法师；攻速＝布兰德
 ana:       [580,104, 400,40,  52,3,    24,4.2, 30,1.3,  .7,.7,null,      5,.6,  8,.8],      // 远程辅助
 cassidy:   [630,104, null,0,  60,2.9,  26,4.2, 30,1.3,  .638,.638,.025,  3.75,.55],         // 射手；攻速＝卢锡安
 tracer:    [590,100, null,0,  58,2.9,  26,4.2, 30,1.3,  0,0,null,        3.75,.55],         // 射手
 genji:     [610,104, null,0,  62,3.3,  30,4.6, 32,2.05, 0,0,null,        7,.7],             // 远程刺客
 dva:       [650,109, null,0,  60,3.5,  37,4.95,32,2.05, 0,0,null,        8,.8],             // 坦克
 zarya:     [650,109, null,0,  60,3.5,  36,4.95,32,2.05, 0,0,null,        8,.8],             // 坦克
 dio:       [650,110, null,0,  63,3.7,  35,4.8, 32,2.05, .651,.651,.025,  8,.8],             // 近战战士
 anvil:     [655,112, null,0,  64,4.5,  36,5,   32,2.05, .625,.625,.02,   8,.8],             // 近战斗士；攻速＝奥恩
 great_sword:[650,114,350,40,  66,4.5,  36,5,   32,2.05, .651,.651,.025,  9,.8, 6,.5],       // 近战战士；攻速＝亚托克斯
 riftknight:[650,114, null,0,  66,4.5,  36,5,   32,2.05, .625,.625,.035,  8,.8],             // 近战战士；攻速＝锐雯
 longsword_hunter:[620,99,null,0,66,3.3, 33,4.7, 32,2.05, .69,.69,.032,   8.5,.55],          // 近战决斗；攻速＝菲奥娜
 xuefeng:   [630,102, null,0,  66,3.4,  33,4.7, 32,2.05, .69,.69,.032,    8,.7]              // 近战刺客；攻速＝菲奥娜
};
Object.assign(S,C.heroStatsV22);// V22 原创英雄的数值写在 heroes-v22.js
for(const [id,v] of Object.entries(S)){const h=C.heroes[id];if(!h?.stats)continue;const s=h.stats,g=s.growth??={};
 const [hp,hpG,mp,mpG,ad,adG,ar,arG,mr,mrG,as,asR,asG,r5,r5G,m5,m5G]=v;
 Object.assign(s,{hp,attack:ad,armor:ar,mr,hpRegen:r5});Object.assign(g,{hp:hpG,attack:adG,armor:arG,mr:mrG,hpRegen:r5G});
 if(mp!=null&&(s.mana||0)>0){s.mana=mp;g.mana=mpG;if(m5!=null){s.manaRegen=m5;g.manaRegen=m5G}}
 if(asG!=null){s.baseAS=as;s.asRatio=asR;g.as=asG}
 for(const b of new Set([C.heroParams?.[id]?.BASE,h.params?.BASE]))if(b){Object.assign(b,{hp_base:hp,hp_growth:hpG,ad_base:ad,ad_growth:adG,armor_base:ar,armor_growth:arG,mr_base:mr,mr_growth:mrG});
  if(mp!=null&&(b.mana_base||0)>0){b.mana_base=mp;b.mana_growth=mpG}if(asG!=null){b.as_base=as;b.as_ratio=asR;b.as_growth=asG}}
 if(window.ChampionStats?.[id]&&window.ChampionStats[id]!==s)Object.assign(window.ChampionStats[id],{hp,attack:ad,armor:ar,mr})}
C.lolBaseStats=S})();
