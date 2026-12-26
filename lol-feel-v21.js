/* V21 端游手感（在 skill-scale-v21.js、yasuo-feel-v21.js 之后加载）：艾希、盖伦、拉克丝、易大师、卡兹克、瑟提、德莱厄斯、俄洛伊，以及亚索的普攻。
 * 时间直接用端游秒数；技能的距离、宽度、弹速按联盟技能比例 lolSkillScale（见 config-v9.js）；
 * 普攻距离、普攻弹速、强化普攻加的射程和艾希 R 的弹速用地图比例 ×0.65。伤害、冷却秒数、蓝耗不变。
 * 普攻距离：端游从双方身体边缘算起，本作从自己的中心算到目标边缘，所以再加上自己的身体半径 22；近战按 config-v9.js 的 meleeReach，把端游更大的身体也算进去。
 * 普攻前摇 = 端游前摇占比 ÷ 基础攻速，随攻速同比缩短；盖伦、诺手只缩短一半（端游规则）。
 * 端游没有公布、按感觉取的值：腕豪 R 冲向目标的时间 0.3 秒、扛起跳跃 0.93 秒、落地后滑行 0.27 秒（总时长 1.5 秒与 1.23 秒落地是端游值），
 *   拉克丝 W 的减速曲线，卡兹克 E 的飞行时间 0.5 秒（沿用原值），俄洛伊 W 跃向目标的时间（等于普攻前摇）。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C||C.lolFeelV21)return;
const K=C.lolSkillScale??.65,MAP=.65,BODY=22,k=v=>+(v*K).toFixed(4),g=v=>+(v*MAP).toFixed(4),H=C.heroes,P=C.heroParams;
const L=C.lolFeelV21={factor:K,body:BODY,ids:['ashe','garen','lux','yasuo','masteryi','khazix','sett','darius','illaoi',...Object.keys(C.lolAttackV22||{})],attack:{}};
// 普攻：[端游距离, 前摇占比, 弹速, 攻速对前摇的影响]
const ATTACK={...C.lolAttackV22,ashe:[600,.2193,2500],garen:[175,.18,0,.5],lux:[550,.15625,1600],yasuo:[175,.22],masteryi:[175,.24375],khazix:[125,.2005],sett:[125,.2143],darius:[175,.2,0,.5],illaoi:[125,.375/1.75]};
// 其余英雄端游没有原型：普攻前摇（站定时间）按占普攻间隔的比例计算，取同类端游英雄的常见值；间隔随攻速缩短，前摇同比缩短。
// 射击间隔短于 rapid 秒的连射（猎空、D.Va 机甲、D.Mon 驾驶员）每发前摇不到一帧到三帧：按“一轮”合并，每轮开头站定 一轮时长 × 比例，这段时间照常开火。
// volley 是一轮的秒数：猎空＝打空弹匣 0.75 ＋ 换弹 0.6；D.Va、D.Mon 驾驶员没有弹匣节奏，取 1 秒（与端游普通射手的攻击间隔相近）。
// plantPct：斩仇的挥剑节奏照守望先锋，举剑很长；只在落剑前站定 挥剑时长 × 比例（与同样用大剑的大剑侠相同）。安燃按普通射手的比例站定。
L.rapid=.3;L.volley={tracer:1.35,dva:1,dmon:1};L.plantPct={vendetta:.24};L.windupPct={zero:.18,genji:.18,ana:.2,dva:.2,zarya:.2,dio:.2,longsword_hunter:.2,herrscher_of_the_void:.18,xuefeng:.2,anvil:.2,great_sword:.24,claude:.18,cassidy:.2,chainbreaker:.18,tracer:.2,anran:.18,...C.windupPctV22};
// V34：前摇占比改成“攻速参照的那位端游英雄”自己的数值（对应关系见 lol-stats-v21.js）。零＝维克托 18% 本来就一致；猎空、D.Va、查莉娅、D.Mon、安燃的射速照守望先锋，不动。
Object.assign(L.windupPct,{genji:.2193/* 艾希 */,ana:.17708/* 凯特琳 */,dio:.19737/* 亚托克斯 */,great_sword:.19737/* 亚托克斯 */,longsword_hunter:.13793/* 菲奥娜 */,xuefeng:.13793/* 菲奥娜 */,herrscher_of_the_void:.19355/* 凯尔 */,anvil:.21875/* 奥恩 */,claude:.18727/* 彗 */,cassidy:.15/* 卢锡安 */,chainbreaker:.16774/* 塞拉斯 */});
// V34 端游操作规则。queue：冷却剩多少秒以内可以先按技能（端游多数是 0.5；伊泽瑞尔 Q 端游只有 0.05，触屏上保留原来的 0.2）。
// weave：普攻前摇中按下立即生效、不打断这一下普攻的技能。chase：按住普攻、目标差这么远以内时自己走过去。
// 站着普攻也按满攻速（端游没有“站着打折”这条；原来是 0.8）。英雄自带固定射速的不经过这里
C.stationaryAttackMultiplier=1;
L.queue={lead:.5,ezreal:[.2],vendetta:[,.2]};
L.weave={garen:[1],masteryi:[2,3],vayne:[3],zed:[1,2],talon:[3],zarya:[1,2]};
L.chase=g(300);
// 移速软上限（端游）：415 以上的部分打八折，490 以上打五折；220 以下按 110＋一半算，所以减速再重也不会完全走不动。数值按地图比例换算
L.softSpeed=v=>{const raw=v/MAP;return MAP*(raw>490?raw*.5+230:raw>415?raw*.8+83:raw<=0?raw:raw<220?110+raw*.5:raw)};
const both=(id,slot,values)=>{for(const p of new Set([P[id],H[id]?.params]))if(p)Object.assign(p[slot]??={},values)};
for(const [id,[range,pct,missile,modifier]] of Object.entries(ATTACK)){const h=H[id];if(!h)continue;
 h.stats.range=missile||!C.meleeReach?g(range)+BODY:C.meleeReach(range);both(id,'BASE',{attack_range:h.stats.range});
 L.attack[id]={windup:+(pct/(h.stats.baseAS||.625)).toFixed(4),modifier:modifier??1,projectileSpeed:missile?g(missile):undefined}}
// 原创近战按最像的端游英雄换算：砧岳=奥恩、缚链者=塞拉斯、大剑侠=亚托克斯；太刀侠、雪峰（菲奥娜 150→165）、迪奥、D.Mon 本来就够长，不动
if(C.meleeReach)for(const [id,range] of Object.entries({anvil:175,chainbreaker:175,great_sword:175}))if(H[id]){H[id].stats.range=C.meleeReach(range);both(id,'BASE',{attack_range:H[id].stats.range})}
const S=(id,i,values)=>H[id]&&Object.assign(H[id].skills[i],values);
const none={windup:0,recovery:0},rad=v=>v*Math.PI/180;
// 艾希
S('ashe',0,none);
S('ashe',1,{windup:.25,recovery:0,range:k(1200),projectileRadius:k(10),projectileSpeed:k(2000),arrowGap:rad(4.625),cone:H.ashe.skills[1].arrows.map(n=>(n-1)*rad(4.625))});
S('ashe',2,{windup:.25,recovery:0,visionRadius:k(1000),projectileSpeed:k(1400)});
S('ashe',3,{windup:.25,recovery:0,projectileRadius:k(130),projectileSpeed:g(1500),maxSpeed:g(2100),acceleration:g(200),radius:k(400),stunFrom:g(800),stunDistance:g(2800),stunStep:g(200)});
both('ashe','W',{cast_range:k(1200),projectile_speed:k(2000)});both('ashe','E',{reveal_radius:k(1000),projectile_speed:k(1400)});
both('ashe','R',{arrow_radius:k(130),projectile_speed_initial:g(1500),projectile_speed_max:g(2100),explosion_radius:k(400)});
// 盖伦
S('garen',0,none);S('garen',1,none);S('garen',2,{...none,radius:k(325),range:k(325)});S('garen',3,{windup:.435,recovery:0,range:k(400)});
both('garen','E',{radius:k(325)});both('garen','R',{cast_range:k(400)});
// 拉克丝
S('lux',0,{windup:.25,recovery:0,range:k(1240),projectileRadius:k(70),projectileSpeed:k(1200)});
S('lux',1,{windup:0,recovery:.25,range:k(1175),projectileRadius:k(110),projectileSpeed:k(2400),endSpeed:k(480)});
S('lux',2,{windup:.25,recovery:0,range:k(1100),radius:k(310),projectileSpeed:k(1200)});
S('lux',3,{windup:1,recovery:0,range:k(3400),width:k(200)});
both('lux','Q',{range:k(1240),speed:k(1200)});both('lux','W',{range:k(1175)});both('lux','E',{range:k(1100),radius:k(310)});both('lux','R',{range:k(3400),width:k(200)});
// 易大师（Q 的 0.2 / 0.15 秒按端游逻辑帧取整后是 0.231 / 0.165 秒，4 次共 1.09 秒）
S('masteryi',0,{...none,range:k(600),chainRadius:k(600)});for(const i of [1,2,3])S('masteryi',i,none);
both('masteryi','P',{stack_duration:4,second_strike_radius:k(300)});
both('masteryi','Q',{mark_interval:.231,exit_delay:.165,exit_distance:k(75),chain_radius:k(600),max_follow:k(2000)});
// 卡兹克
S('khazix',0,{windup:.25,recovery:0,range:k(325)});
S('khazix',1,{windup:.25,recovery:0,range:k(1025),radius:k(275),projectileRadius:k(70),projectileSpeed:k(1700)});
S('khazix',2,{...none,range:k(700),radius:k(300)});S('khazix',3,none);
both('khazix','P',{isolation_radius:k(375)});both('khazix','Q',{range:k(325),evolve_range_bonus:k(50),evolve_range_total:k(375),evolve_attack_range_bonus:g(50)});
both('khazix','E',{range:k(700),evolve_range_bonus:k(200)});both('khazix','R',{recast_delay:2});
// 腕豪
S('sett',0,none);
S('sett',1,{windup:0,recovery:.75,range:k(720),back:k(25),width:k(620),nearWidth:k(300),centerWidth:k(70)});
S('sett',2,{windup:.25,recovery:.25,range:k(450),width:k(280),totalLength:k(900)});
S('sett',3,{...none,range:k(400),radius:k(600),travel:k(600)});delete H.sett.skills[3].flightSpeed;
both('sett','P',{bonus_range:g(50)});both('sett','Q',{bonus_range:g(50),empower_duration:5});both('sett','W',{windup:.75});
both('sett','E',{width:k(280),length:k(900),windup:.25,lock:.25,pull_to:k(150)});
both('sett','R',{range:k(400),radius:k(600),leap_distance:k(600),slide_distance:k(250),epicenter:k(125),dash_time_max:.3,leap_time:.93,slide_time:.27});
// 德莱厄斯
S('darius',0,{windup:.75,recovery:0,range:k(460),radius:k(460),innerRadius:k(240)});S('darius',1,none);
S('darius',2,{windup:.25,recovery:0,range:k(535),cone:rad(50)});S('darius',3,{windup:.3667,recovery:0,range:k(475)});
both('darius','Q',{outer_radius:k(460),inner_radius:k(240),windup:.75});both('darius','W',{empower_duration:4,range_bonus:g(25)});
both('darius','E',{range:k(535),fan_angle:50,pull_distance_in_front:k(150),lock:.4});both('darius','R',{range:k(475),windup:.3667,backswing:.25,landing_target_distance:k(150)});
// 俄洛伊
S('illaoi',0,{windup:.75,recovery:0,range:k(802.75),width:k(200)});S('illaoi',1,none);
S('illaoi',2,{windup:.25,recovery:0,range:k(950),width:k(100),projectileSpeed:k(1900)});S('illaoi',3,{windup:.5,recovery:0,radius:k(500)});
both('illaoi','P',{spawn_search_radius:k(1000)});both('illaoi','Q',{range:k(802.75),cast_range:k(802.75),back_range:k(52.75),width:k(200)});
both('illaoi','W',{range_bonus:k(225),range_total:H.illaoi.stats.range+k(225),tentacle_command_range:k(950),empower_duration:6});
both('illaoi','E',{range:k(950),cast_range:k(950),projectile_speed:k(1900),width:k(100),projectile_width:k(100),spirit_distance:k(100),tether_min:k(1500),tether_max:k(1630)});
both('illaoi','R',{radius:k(500),windup:.5,tentacle_distance:k(700),tentacle_spawn_delay:.25});
// V34：端游里技能放完（前摇结束）就能马上走动、普攻、接下一招，没有额外的收招。非端游英雄身上通用的收招硬直去掉；
// 英雄自己设计的收招（太刀侠、大剑侠、斩仇等的动作段）不在这里，保持原样
for(const [id,slots] of Object.entries({zero:[0,1,3],genji:[0],ana:[1,2,3],zarya:[3],dio:[1],herrscher_of_the_void:[0,1,2,3],xuefeng:[3],anvil:[0,1,2,3],great_sword:[0,1,2,3],claude:[0,1,2,3]}))for(const i of slots)S(id,i,{recovery:0});
if(H.genji?.skills?.[2])H.genji.skills[2].endRecovery=0;// 疾影斩停下就能动
// 引擎参数表里登记的同名字段一起更新，避免两处数值不一致
for(const id of L.ids)for(const p of new Set([P[id],H[id]?.params])){if(!p?.ENGINE)continue;
 for(const key of Object.keys(p.ENGINE)){const m=key.match(new RegExp('^C\\.heroes\\.'+id+'\\.(?:skills\\.(\\d)\\.(\\w+)|range)$'));if(!m)continue;
  const v=m[1]===undefined?H[id].stats.range:H[id].skills[+m[1]]?.[m[2]];if(typeof v==='number')p.ENGINE[key]=v}}

// 艾希、盖伦、拉克丝的操作规则
window.installLolFeel=function(m,env){
 const core=m.core,now=env.time,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 // 强化普攻的小跳：目标在普通距离之外时，用普攻前摇的时间跃到够得着的位置
 m.lunge=(u,t,reach,time)=>{let gap=dist(u,t)-reach-(t.radius||15);if(gap<=1||u.root>0)return false;let a=Math.atan2(t.y-u.y,t.x-u.x);return core.startDisplacement(u,{x:u.x+Math.cos(a)*gap,y:u.y+Math.sin(a)*gap},{type:'DASH',duration:Math.max(.05,time),source:u})};
 const profile=id=>()=>({windup:L.attack[id].windup,recovery:.15,modifier:L.attack[id].modifier,projectileSpeed:L.attack[id].projectileSpeed});
 for(const id of ['ashe','garen','lux'])m.heroHooks[id]={...m.heroHooks[id],attackProfile:profile(id)};
 // 艾希：专注 4 秒没有普攻就每秒掉一层
 Object.assign(m.heroHooks.ashe,{tick(u){if(!(u.focusStacks>0)||u.focus>0){u.focusUntil=0;return}if(u._focusSeen!==u.focusStacks||!u.focusUntil){u.focusUntil=now()+4;u._focusSeen=u.focusStacks}if(now()>=u.focusUntil){u.focusStacks--;u._focusSeen=u.focusStacks;u.focusUntil=now()+1}},
  attackStart(u){if(u.focusStacks>0&&!(u.focus>0))u.focusUntil=now()+4}});
 // 盖伦：E 期间可以用 Q、W，放 R 会立即结束旋转；Q 和 E 的冷却在效果结束后才开始算；R 起手后不再检查距离
 Object.assign(m.heroHooks.garen,{castStart(u,c){if(c.i===3){u.spin=0;u.spinRemaining=0}},cooldownPaused:(u,i)=>i===0&&u.empowered>0||i===2&&u.spin>0,ignoreRangeAtRelease:(u,c)=>c.i===3,
  attackStart(u,t,p,windup){if(u.empowered>0){p.locked=true/* 端游：强化普攻的前摇打不断 */;m.lunge(u,t,u.range,windup)}}});
 // 拉克丝：R 吟唱时可以引爆 E；起手普攻时保住快要消失的印记
 Object.assign(m.heroHooks.lux,{instantCast:(u,i)=>i===2&&u.pendingCast?.i===3&&(!!u.luxEZone||!!u.pendingLuxE),
  attackStart(u,t,p,windup){let until=t.luxMarks?.[u.id];if(until>now())t.luxMarks[u.id]=Math.max(until,now()+windup+.25)}});
};
})();
