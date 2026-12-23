/* V22 十名原创英雄：六名刺客（夜绫、绯铃、朔砂、阎钩、幽蝶、绛牙）和四名 AD 射手（洛弦、炽轮、霆羽、隆岳）。
 * 名字、外形、技能组合都是本作原创；数值水平参照端游同定位英雄，距离按本作比例 ×0.65。
 * 前半部分是数值与技能表，后半部分 installHeroesV22 是机制。所有数字都写在 P 里，技能说明（skill-text-v21.js）从同一份数据生成。
 * 状态统一放在 u.v22State：zones 延时/持续区域，sweep 突进扫掠，fx 特效，anim 动作。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const TAU=Math.PI*2,rad=v=>v*Math.PI/180;
/* 基础属性列：生命,成长, 法力,成长, 攻击力,成长, 护甲,成长, 魔抗,成长, 基础攻速,攻速成长, 生命回复/5秒,成长, 法力回复/5秒,成长, 移速, 攻击距离 */
const DEF={
// ───────────────────────── 刺客 ─────────────────────────
nightveil:{name:'夜绫',title:'绫幕之影',role:'近战刺客',kind:'ASSASSIN',res:'ENERGY',color:'#9b7bff',tag:'三段叠步 · 夜幕隐身 · 断绫收割',
 stats:[600,102,0,0,62,3.3,30,4.6,32,2.05,.658,.03,7.5,.7,0,0,222,118],
 P:{max:3,duration:6,range:60,damage:[10,38],bonus_ad_ratio:.2},
 Q:{energy_cost:[45,45,45,45,45],cooldown:[10,9.25,8.5,7.75,7],range:165,dash_time:.16,width:96,damage:[22,36,50,64,78],bonus_ad_ratio:.5,segments:3,window:4,gap:.3,final_bonus:.5,final_radius:135,slow:.3,slow_duration:1},
 W:{energy_cost:[60,55,50,45,40],cooldown:[20,18.5,17,15.5,14],radius:195,duration:4.5,reveal:.8,speed:.3,speed_duration:1.5},
 E:{energy_cost:[40,40,40,40,40],cooldown:[16,14.5,13,11.5,10],range:520,width:44,speed:1250,damage:[40,65,90,115,140],bonus_ad_ratio:.55,mark:3,dash_speed:1500,recast_damage:[60,95,130,165,200],recast_bonus_ad_ratio:.8},
 R:{energy_cost:[0,0,0],cooldown:[100,85,70],range:400,past:110,dash_time:.22,damage:[90,190,290],bonus_ad_ratio:.65,window:10,delay:1,range2:430,width2:110,missing_bonus:1.2,refund:.5},
 passive:['影缕','每次位移留下一缕影丝，普攻消耗全部影丝造成额外伤害。'],
 skills:[['叠步','叠','direction',{range:'range',width:'width'}],['夜幕','幕','self',{radius:'radius'}],['绫镖','镖','direction',{range:'range',width:'width',windup:.2}],['断绫','断','unit',{range:'range',heroOnly:true}]],dashes:[0,3]},
crimsonbell:{name:'绯铃',title:'摇铃引魂的巫女',role:'法术刺客',kind:'ASSASSIN',res:'MANA',color:'#ff5f7e',tag:'掷铃布点 · 隐身潜行 · 万铃齐鸣',magic:true,
 stats:[580,100,400,42,54,3,27,4.6,32,2.05,.65,.022,7,.65,8,.7,222,120],
 P:{hits:3,window:5,damage:[20,120],ap_ratio:.25,speed:.2,speed_duration:1.5},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:[45,50,55,60,65],range:500,radius:115,flight:.32,damage:[60,95,130,165,200],ap_ratio:.48,stay:7,max:2},
 W:{cooldown:[16,15,14,13,12],mana:60,stealth:1.5,speed:.35,speed_duration:2.5,window:4,range:70,damage:[40,65,90,115,140],ap_ratio:.5},
 E:{cooldown:[13,12,11,10,9],mana:50,range:600,step:240,dash_speed:1500,snap:190,radius:150,damage:[60,95,130,165,200],ap_ratio:.5,refund:.5},
 R:{cooldown:[110,95,80],mana:100,radius:310,bell_radius:160,waves:3,interval:.35,damage:[65,110,155],ap_ratio:.22,missing_bonus:1,slow:.3,slow_duration:1},
 passive:['余音','技能连续命中同一名英雄时，每第三次触发余音。'],
 skills:[['掷铃','铃','area',{range:'range',radius:'radius',windup:.15}],['隐铃步','隐','self',{}],['赴铃','赴','direction',{range:'range',width:90}],['万铃齐鸣','鸣','self',{radius:'radius',windup:.2}]],dashes:[2]},
sandstinger:{name:'朔砂',title:'沙下的毒尾',role:'近战刺客',kind:'ASSASSIN',res:'NONE',color:'#e0b05a',tag:'蝎毒叠层 · 潜沙突袭 · 流沙拖拽',
 stats:[620,104,0,0,63,3.3,32,4.6,32,2.05,.651,.027,8,.75,0,0,221,118],
 P:{max:4,duration:4,tick:.5,dps:[3,12],bonus_ad_ratio:.05},
 Q:{cooldown:[7,6.5,6,5.5,5],range:215,cone:rad(120),damage:[45,75,105,135,165],bonus_ad_ratio:.8,per_stack:.1},
 W:{cooldown:[20,18.5,17,15.5,14],duration:1.1,speed:.5,radius:140,damage:[60,95,130,165,200],bonus_ad_ratio:.8,airborne:.75},
 E:{cooldown:[15,14,13,12,11],range:310,dash_time:.3,width:100,damage:[50,80,110,140,170],bonus_ad_ratio:.65},
 R:{cooldown:[110,95,80],range:390,dash_speed:1500,suppress:1.2,ticks:4,damage:[150,275,400],bonus_ad_ratio:1.3,missing:[.08,.12,.16]},
 passive:['蝎毒','普攻和技能给敌人叠加蝎毒。'],
 skills:[['钩尾','尾','direction',{range:'range',cone:'cone',windup:.15}],['潜沙','潜','self',{radius:'radius'}],['掠沙','掠','direction',{range:'range',width:'width'}],['流沙棺','棺','unit',{range:'range',heroOnly:true}]],dashes:[2,3]},
headhunter:{name:'阎钩',title:'收头的赏金猎手',role:'近战刺客',kind:'ASSASSIN',res:'NONE',color:'#d0573c',tag:'飞刀 · 钩锁飞身 · 斩首连环',
 stats:[630,106,0,0,66,3.8,33,4.6,32,2.05,.651,.026,8,.75,0,0,220,120],
 P:{threshold:.6,bonus:.12,speed:.25,speed_duration:3},
 Q:{cooldown:[8,7.5,7,6.5,6],range:480,width:40,speed:1300,knives:3,spread:rad(9),damage:[55,85,115,145,175],bonus_ad_ratio:.7,repeat:.4},
 W:{cooldown:[14,13,12,11,10],radius:195,damage:[60,95,130,165,200],bonus_ad_ratio:.8,slow:.35,slow_duration:1.5,heal:[25,40,55,70,85],heal_ad:.2},
 E:{cooldown:[18,16.5,15,13.5,12],range:560,width:50,speed:1450,pull_speed:1500,damage:[70,105,140,175,210],bonus_ad_ratio:.8,stun:.5},
 R:{cooldown:[100,85,70],range:310,leap_time:.3,damage:[150,250,350],bonus_ad_ratio:1,execute:[.12,.15,.18],window:12},
 passive:['悬赏','对低血量英雄伤害提高。'],
 skills:[['三连飞刀','刀','direction',{range:'range',width:130,windup:.2}],['剥皮回旋','旋','self',{radius:'radius',windup:.15}],['锁魂钩','钩','direction',{range:'range',width:'width',windup:.2}],['斩首令','斩','unit',{range:'range',heroOnly:true}]],dashes:[2,3]},
phantommoth:{name:'幽蝶',title:'织梦为茧的蝶妖',role:'法术刺客',kind:'ASSASSIN',res:'MANA',color:'#7fd6ff',tag:'回旋裂翅 · 化蝶往返 · 千蝶葬身',magic:true,ranged:true,
 stats:[570,99,440,38,53,3,23,4.6,30,1.3,.65,.018,6,.55,9,.8,216,338],
 P:{duration:4,damage:[25,140],ap_ratio:.35,heal_ratio:.25},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:[50,55,60,65,70],range:510,width:64,speed:1050,spread:rad(9),damage:[45,72,99,126,153],ap_ratio:.42,repeat:.5},
 W:{cooldown:[16,14.5,13,11.5,10],mana:60,range:320,radius:135,damage:[70,110,150,190,230],ap_ratio:.6,window:3.5,delay:.35},
 E:{cooldown:[13,12,11,10,9],mana:60,range:540,radius:112,delay:.6,damage:[60,100,140,180,220],ap_ratio:.6,root:1.2},
 R:{cooldown:[110,95,80],mana:100,duration:1.2,speed:.4,radius:200,ticks:4,damage:[30,50,70],ap_ratio:.12,burst_radius:245,burst:[120,210,300],burst_ap:.7,mark_bonus:.3},
 passive:['蝶粉','技能命中留下蝶粉，普攻引爆。'],
 skills:[['裂翅','翅','direction',{range:'range',width:'width',windup:.2}],['化蝶','蝶','area',{range:'range',radius:'radius'}],['缚茧','茧','area',{range:'range',radius:'radius',windup:.2}],['千蝶葬','葬','self',{radius:'burst_radius'}]],dashes:[1]},
crimsonfang:{name:'绛牙',title:'逐月而食的猎影',role:'近战刺客',kind:'ASSASSIN',res:'NONE',color:'#ff4b4b',tag:'撕咬吸血 · 嗅血追猎 · 血月扑杀',
 stats:[640,106,0,0,62,3,32,4.6,32,2.05,.658,.025,8.5,.8,0,0,222,118],
 P:{heal:[6,24],missing:.025,double_below:.5},
 Q:{cooldown:[7,6.5,6,5.5,5],window:4,range:90,damage:[20,37,54,71,88],bonus_ad_ratio:.35,second:2},
 W:{cooldown:[18,17,16,15,14],duration:5,speed:.2,chase_speed:.25,attack_speed:[.2,.25,.3,.35,.4],scent:.5},
 E:{cooldown:[14,13,12,11,10],range:390,leap_time:.28,damage:[60,95,130,165,200],bonus_ad_ratio:.8,below:.5,stun:.6,slow:.3,slow_duration:1.5},
 R:{cooldown:[110,95,80],range:1150,below:.6,leap_speed:1600,damage:[150,250,350],bonus_ad_ratio:1.1,moon:5,vamp:.25},
 passive:['嗜血','普攻回复生命，对低血量目标翻倍。'],
 skills:[['裂爪','爪','self',{}],['嗅血','嗅','self',{}],['扑杀','扑','unit',{range:'range'}],['血月追猎','猎','unit',{range:'range',heroOnly:true}]],dashes:[2,3]},
// ───────────────────────── 射手 ─────────────────────────
longbolt:{name:'洛弦',title:'千里之外的弦声',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#8fd694',tag:'校准重矢 · 绊弦陷阱 · 千里狙杀',ranged:true,
 stats:[600,104,315,40,62,3.8,27,4.5,30,1.3,.66,.033,3.75,.55,7.4,.7,211,444],
 P:{every:5,damage:[.6,1],range:150},
 Q:{cooldown:[10,9,8,7,6],mana:[50,55,60,65,70],range:850,width:72,speed:1430,damage:[60,105,150,195,240],ad_ratio:1.3,falloff:.6},
 W:{cooldown:[20,18,16,14,12],mana:30,range:520,radius:46,arm:.8,life:45,max:3,root:1.3},
 E:{cooldown:[16,14.5,13,11.5,10],mana:60,step:260,dash_time:.22,range:480,width:64,speed:1300,damage:[70,110,150,190,230],bonus_ad_ratio:.5,slow:.5,slow_duration:1},
 R:{cooldown:[90,75,60],mana:100,range:2400,width:66,speed:2000,damage:[250,400,550],bonus_ad_ratio:1.4,missing_bonus:.35},
 passive:['校准','每第五次普攻射出校准重矢。'],
 skills:[['贯矢','贯','direction',{range:'range',width:'width',windup:.55}],['绊弦','绊','area',{range:'range',radius:'radius',windup:.2}],['后跃','跃','direction',{range:'range',width:'width'}],['千里一矢','矢','direction',{range:'range',width:'width',windup:1}]],dashes:[2]},
wheelgunner:{name:'炽轮',title:'双铳不停的火舞者',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#ff8f3a',tag:'越打越快 · 跳弹 · 滑步火雨',ranged:true,
 stats:[610,103,320,40,61,3.5,28,4.4,30,1.3,.69,.03,3.75,.55,7.5,.7,214,380],
 P:{max:8,duration:4,as:.03,ricochet:.4,radius:230},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:50,range:430,speed:1300,bounces:4,radius:260,damage:[30,60,90,120,150],ad_ratio:.95,falloff:.85},
 W:{cooldown:[16,15,14,13,12],mana:45,duration:5,speed:.15,attack_speed:[.3,.35,.4,.45,.5]},
 E:{cooldown:[16,15,14,13,12],mana:35,range:240,dash_time:.18,hit_refund:1,other_refund:.5},
 R:{cooldown:[110,95,80],mana:100,range:490,cone:rad(50),duration:2.4,waves:12,damage:[15,25,35],ad_ratio:.3,drag:.5},
 passive:['过热','普攻积攒热量，热量越高射得越快。'],
 skills:[['跳弹','弹','unit',{range:'range',windup:.15}],['疾焰','焰','self',{}],['滑步','滑','direction',{range:'range',width:44}],['火雨轮','雨','direction',{range:'range',cone:'cone',windup:.1}]],dashes:[2]},
stormplume:{name:'霆羽',title:'乘雷而行的羽猎者',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#6fb7ff',tag:'裂羽多重射击 · 连锁雷引 · 雷鸟过境',ranged:true,
 stats:[600,104,340,38,60,3.4,27,4.4,30,1.3,.67,.033,3.75,.55,7.6,.7,212,396],
 P:{every:3,damage:[20,80],bonus_ad_ratio:.3,chain:2,radius:230,chain_ratio:.5},
 Q:{cooldown:[18,17,16,15,14],mana:60,duration:6,targets:2,ratio:[.35,.42,.49,.56,.63],attack_speed:.2},
 W:{cooldown:[12,11,10,9,8],mana:[55,60,65,70,75],range:620,width:62,speed:1300,damage:[60,100,140,180,220],bonus_ad_ratio:.7,slow:.4,slow_duration:1.5,chain:3,radius:230,chain_ratio:.5},
 E:{cooldown:[20,18.5,17,15.5,14],mana:60,range:330,leap_time:.35,radius:130,damage:[40,70,100,130,160],bonus_ad_ratio:.4,speed:.3,speed_duration:1.5},
 R:{cooldown:[110,95,80],mana:100,range:1500,speed:540,radius:170,interval:.3,damage:[30,50,70],bonus_ad_ratio:.22,slow:.3,burst_radius:215,burst:[100,175,250],burst_ad:.6},
 passive:['静电','每第三次普攻落下雷电，并向附近敌人传导。'],
 skills:[['裂空羽','裂','self',{}],['雷引','引','direction',{range:'range',width:'width',windup:.25}],['乘雷','乘','area',{range:'range',radius:'radius'}],['雷鸟','鸟','direction',{range:'range',width:340,windup:.3}]],dashes:[2]},
mountaincannon:{name:'隆岳',title:'扛着山炮的开山匠',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#c9a27a',tag:'溅射重炮 · 震荡雷 · 山崩轰炸',ranged:true,
 stats:[640,108,310,40,67,4.2,30,4.6,30,1.3,.625,.028,4,.6,7,.65,208,412],
 P:{radius:105,ratio:.4,structure:.15},
 Q:{cooldown:[9,8.25,7.5,6.75,6],mana:[50,55,60,65,70],range:740,radius:130,flight:.7,center:55,center_bonus:.3,damage:[80,130,180,230,280],bonus_ad_ratio:1},
 W:{cooldown:[16,15,14,13,12],mana:60,range:480,spread:58,trigger:52,radius:95,arm:.6,life:10,mines:3,damage:[50,80,110,140,170],bonus_ad_ratio:.5,repeat:.5,slow:.45,slow_duration:1.5},
 E:{cooldown:[18,16.5,15,13.5,12],mana:60,range:240,cone:rad(90),damage:[60,100,140,180,220],bonus_ad_ratio:.6,knockback:150,knock_time:.3,step:260,dash_time:.25},
 R:{cooldown:[120,105,90],mana:100,range:1150,shells:5,delay:.9,interval:.3,offset:135,radius:155,damage:[90,155,220],bonus_ad_ratio:.5,repeat:.5,stun:.75,slow:.3,slow_duration:1},
 passive:['重膛','普攻炮弹爆炸，溅射周围敌人。'],
 skills:[['抛射弹','抛','area',{range:'range',radius:'radius',windup:.25}],['震荡雷','雷','area',{range:'range',radius:130,windup:.2}],['后坐力','座','direction',{range:'range',cone:'cone',windup:.1}],['山崩','崩','area',{range:'range',radius:290,windup:.4}]],dashes:[2]}
};
const IDS=Object.keys(DEF);
C.heroesV22=IDS;
// 基础属性行，格式同 lol-stats-v21.js
C.heroStatsV22=Object.fromEntries(IDS.map(id=>{const [hp,hpG,mp,mpG,ad,adG,ar,arG,mr,mrG,as,asG,r5,r5G,m5,m5G]=DEF[id].stats;return[id,[hp,hpG,mp||null,mpG,ad,adG,ar,arG,mr,mrG,as,as,asG,r5,r5G,m5,m5G]]}));
for(const id of IDS){const d=DEF[id],[hp,hpG,mp,mpG,ad,adG,ar,arG,mr,mrG,as,asG,r5,r5G,m5,m5G,speed,range]=d.stats;
 const P={BASE:{resource_type:d.res,...(d.res==='ENERGY'?{max_energy:200,energy_regen:10}:{}),hp_base:hp,hp_growth:hpG,mana_base:mp,mana_growth:mpG,ad_base:ad,ad_growth:adG,armor_base:ar,armor_growth:arG,mr_base:mr,mr_growth:mrG,as_base:as,as_ratio:as,as_growth:asG,move_speed:speed,attack_range:range,is_ranged:d.ranged?1:0,hero_name:d.name},P:d.P,Q:d.Q,W:d.W,E:d.E,R:d.R};
 C.heroParams[id]=P;
 const skills=d.skills.map(([name,icon,target,o],i)=>{const key='QWER'[i],p=P[key],pick=v=>typeof v==='string'?p[v]:v;
  return{key,name,icon,target,cd:p.cooldown,maxRank:i===3?3:5,windup:o.windup||0,recovery:0,damageType:d.magic?'magic':'physical',heroOnly:!!o.heroOnly,mana:p.mana||0,
   ...(p.damage?{damage:p.damage}:{}),...(p.ad_ratio?{adRatio:p.ad_ratio}:{}),...(p.bonus_ad_ratio?{bonusAdRatio:p.bonus_ad_ratio}:{}),...(p.ap_ratio?{apRatio:p.ap_ratio}:{}),
   ...(o.range?{range:pick(o.range)}:{}),...(o.radius?{radius:pick(o.radius)}:{}),...(o.width?{width:pick(o.width)}:{}),...(o.cone?{cone:pick(o.cone)}:{}),...(p.speed>10?{projectileSpeed:p.speed}:{}),desc:''}});
 C.heroes[id]={name:d.name,title:d.title,role:d.role,tagline:d.tag,primaryRole:d.kind,color:d.color,resourceType:d.res,
  stats:{hp,mana:mp,attack:ad,ap:0,armor:ar,mr,baseAS:as,asRatio:as,speed,range,hpRegen:r5,manaRegen:m5,growth:{hp:hpG,mana:mpG,attack:adG,armor:arG,mr:mrG,as:asG,hpRegen:r5G,manaRegen:m5G}},
  passive:{name:d.passive[0],desc:d.passive[1],params:P.P},skills};
 if(window.ChampionStats)ChampionStats[id]=C.heroes[id].stats;if(window.ChampionAbilities)ChampionAbilities[id]=skills;
 (window.ARAM_HERO_BALANCE??={})[id]=d.ranged?{type:'ranged',damage_dealt_multiplier:.95,damage_taken_multiplier:1.03}:{type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};
 (C.mobilitySkills??={})[id]=d.dashes}

window.installHeroesV22=function(m,env){
 const core=m.core,now=env.time,units=env.units,shots=env.shots,EPS=1e-6;
 const alive=t=>!!t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
 const Pr=u=>C.heroParams[u.hero],rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(v,u,i)=>Array.isArray(v)?v[Math.min(v.length,rk(u,i))-1]:(v||0);
 const lvl=(u,[a,b])=>a+(b-a)*(Math.min(18,u.level||1)-1)/17;
 const S=u=>u.v22State??={zones:[],fx:[],anim:null,sweep:null};
 const rootOK=u=>!(u.root>0)&&!((u.groundedUntil||0)>now());
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.tentacle&&!t.spiritOwner;
 const foes=(u,p,r)=>units().filter(t=>foe(u,t)&&dist(t,p)<=r+(t.radius||20));
 const hero=t=>t?.type==='hero';
 // 大招的额外 AD 走公共口径，缚链者借去施放时才能按比例附带 AP
 const bad=(u,i)=>i===3&&window.ChampionRules?.ultimateAD?ChampionRules.ultimateAD(u,'bonus'):Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0));
 const tad=(u,i)=>i===3&&window.ChampionRules?.ultimateAD?ChampionRules.ultimateAD(u,'total'):u.attack||0;
 // 标准伤害 = 基础 + AD + 额外AD + AP
 const power=(u,i,p,base='damage')=>at(p[base],u,i)+at(p.ad_ratio,u,i)*tad(u,i)+at(p.bonus_ad_ratio,u,i)*bad(u,i)+at(p.ap_ratio,u,i)*(u.ap||0);
 const missing=t=>Math.max(0,1-Math.max(0,t.hp)/Math.max(1,t.maxHp));
 const fx=(u,f)=>{const s=S(u);s.fx.push({start:now(),life:.35,...f});if(s.fx.length>90)s.fx.splice(0,s.fx.length-90)};
 const anim=(u,kind,dur=.35)=>{S(u).anim={kind,at:now(),dur}};
 const speed=(u,amount,duration,key,i)=>core.apply(u,'MOVE_SPEED_BUFF',duration,u,{amount,abilityId:i,tenacity:false,uniqueKey:key,refresh:true});
 const hidden=u=>core.statuses(u,'STEALTH').length>0;
 const hide=(u,duration,i)=>core.apply(u,'STEALTH',duration,u,{abilityId:i,tenacity:false,uniqueKey:'v22-stealth',refresh:true});
 const reveal=u=>{if(hidden(u))core.remove(u,s=>s.type==='STEALTH','offensive-action')};
 const inCone=(u,t,a,r,cone)=>{const d=dist(u,t);return d<=r+(t.radius||20)&&(Math.abs(wrap(ang(u,t)-a))<=cone/2||d<(t.radius||20)+22)};
 const HERO={};
 /* 技能伤害统一入口：同一次施放里同一段（idx）对同一目标只结算一次；命中后通知被动 */
 function strike(u,t,value,i,e,idx,type=C.heroes[u.hero].skills[i].damageType){if(!m.deal(t,value,u,type,{event:e,once:true,hitIndex:idx,abilityId:i}))return false;core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:i});if(!m.chainbreaker?.inRole?.(u))HERO[u.hero].landed?.(u,t,i,e);return true}
 const extra=(u,t,value,type,idx,e)=>m.deal(t,value,u,type,{event:e,once:!!e,hitIndex:idx,abilityId:'passive'});
 const once=(e,key,t)=>{const k=key+':'+t.id;e.v22Seen??={};if(e.v22Seen[k])return false;return e.v22Seen[k]=true};
 // ---------- 突进 ----------
 function dash(u,to,duration,i,{type='DASH',sweep=null}={}){if(!rootOK(u))return false;if(!core.startDisplacement(u,to,{type,duration,source:u,abilityId:i}))return false;S(u).sweep=sweep?{x:u.x,y:u.y,hit:{},i,...sweep}:null;return true}
 function sweepStep(u){const s=S(u),w=s.sweep;if(!w)return;const a={x:w.x,y:w.y};w.x=u.x;w.y=u.y;for(const t of foes(u,u,w.width/2+dist(a,u)+30)){if(w.hit[t.id]||m.segmentDistance(t,a,u)>w.width/2+(t.radius||20))continue;w.hit[t.id]=1;HERO[u.hero].swept?.(u,t,w)}}
 // ---------- 区域 ----------
 const zone=(u,z)=>{const s=S(u);z.id=s.seq=(s.seq||0)+1;z.start=now();s.zones.push(z);return z};
 const drop=z=>{z.done=true};
 // ---------- 弹道（走引擎的弹道系统，能被风墙、矩阵、格挡处理） ----------
 const shoot=(u,c,o)=>m.launch(u,c,{championProjectile:true,ignoreWalls:true,...o});
 const mine=(u,kind)=>shots().filter(p=>p.source===u&&p.life>0&&(!kind||p.v22===kind));

 // ═════════════════ 夜绫 ═════════════════
 HERO.nightveil={
  thread(u){const s=S(u),p=Pr(u).P;s.threads=Math.min(p.max,(s.threadUntil>now()?s.threads||0:0)+1);s.threadUntil=now()+p.duration},
  threads:u=>S(u).threadUntil>now()?S(u).threads||0:0,
  step(u,a,e){const s=S(u),q=Pr(u).Q,n=s.q.n;this.thread(u);anim(u,n===3?'spin':'slash'+(n%2),.26);u.angle=a;fx(u,{kind:'trail',x:u.x,y:u.y,a,len:q.range});
   dash(u,polar(u,a,q.range),q.dash_time,0,{sweep:{width:q.width,event:e,n}})},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){s.q={n:1,until:T+p.Q.window,next:T+p.Q.gap,event:e,start:T};this.step(u,a,e)}
   if(c.i===1){anim(u,'raise',.35);zone(u,{kind:'veil',x:u.x,y:u.y,r:p.W.radius,until:T+p.W.duration});s.revealed=0;speed(u,p.W.speed,p.W.speed_duration,'veil-speed',1)}
   if(c.i===2){anim(u,'throw',.3);shoot(u,c,{v22:'dart',radius:p.E.width/2,maxRange:p.E.range})}
   if(c.i===3){const t=c.p.target,to=polar(t,ang(u,t),p.R.past);this.thread(u);anim(u,'spin',.3);fx(u,{kind:'cut',x:t.x,y:t.y,a:ang(u,t),r:120,life:.4});u.angle=ang(u,t);
    if(strike(u,t,power(u,3,p.R),3,e,'r1')){}s.r={ready:T+p.R.delay,until:T+p.R.window,start:T,event:e};dash(u,core.safePoint(u,to,22,{crossWalls:true}),p.R.dash_time,3,{type:'LEAP'})}},
  recast(u,i,pt){const s=S(u),T=now(),p=Pr(u),a=pt?ang(u,pt):u.angle;
   if(i===0&&s.q&&s.q.until>T){if(T<s.q.next-EPS||u.displacement||!rootOK(u)||u.castWindup>0)return false;s.q.n++;s.q.next=T+p.Q.gap;s.revealed=T+p.W.reveal;reveal(u);const e=s.q.event;this.step(u,a,e);if(s.q.n>=p.Q.segments)s.q=null;m.attackReset(u,'backswing');return true}
   if(i===2&&s.mark&&s.mark.until>T){const t=s.mark.t;if(!alive(t)||t.untargetable>0||u.displacement||!rootOK(u)||u.castWindup>0)return false;const e=m.event(u,2);s.mark=null;this.thread(u);reveal(u);s.revealed=T+p.W.reveal;anim(u,'lunge',.3);u.angle=ang(u,t);const to=polar(t,ang(u,t),Math.min(70,45));s.dive={t,event:e};dash(u,to,Math.max(.12,dist(u,to)/p.E.dash_speed),2);fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,t),len:dist(u,t)});return true}
   if(i===3&&s.r&&s.r.until>T){if(T<s.r.ready-EPS||u.displacement||!rootOK(u)||u.castWindup>0)return false;const e=m.event(u,3);this.thread(u);reveal(u);s.revealed=T+p.W.reveal;s.r=null;anim(u,'lunge',.35);u.angle=a;fx(u,{kind:'trail',x:u.x,y:u.y,a,len:p.R.range2,big:1});dash(u,polar(u,a,p.R.range2),.25,3,{type:'LEAP',sweep:{width:p.R.width2,event:e,cut:1}});return true}},
  swept(u,t,w){const p=Pr(u);if(w.cut){const mult=1+p.R.missing_bonus*missing(t);fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:110,life:.4});S(u).reap={id:t.id,until:now()+.5};strike(u,t,power(u,3,p.R)*mult,3,w.event,'r2');return}
   strike(u,t,power(u,0,p.Q),0,w.event,'q'+w.n)},
  arrived(u,d){const s=S(u),p=Pr(u);
   if(d.abilityId===0&&s.sweep?.n>=p.Q.segments){const w=s.sweep;fx(u,{kind:'ring',x:u.x,y:u.y,r:p.Q.final_radius,life:.35});for(const t of foes(u,u,p.Q.final_radius))if(strike(u,t,power(u,0,p.Q)*(w.hit[t.id]?p.Q.final_bonus:1+p.Q.final_bonus),0,w.event,'q-end'))m.slow(t,p.Q.slow,p.Q.slow_duration,u)}
   if(d.abilityId===2&&s.dive){const {t,event}=s.dive;s.dive=null;if(foe(u,t)&&dist(u,t)<160){fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:80});strike(u,t,at(p.E.recast_damage,u,2)+p.E.recast_bonus_ad_ratio*bad(u,2),2,event,'e2');m.attackReset(u,'full',event.castId)}}},
  projectile(u,p,t){const q=Pr(u).E;if(strike(u,t,power(u,2,q),2,p.event,'e1')&&(hero(t)||t.type==='monster')){S(u).mark={t,until:now()+q.mark,start:now()};fx(u,{kind:'ring',x:t.x,y:t.y,r:34,life:.3})}},
  tick(u,dt){const s=S(u),T=now(),p=Pr(u);if(s.q&&s.q.until<=T)s.q=null;if(s.r&&s.r.until<=T)s.r=null;if(s.mark&&(s.mark.until<=T||!alive(s.mark.t)))s.mark=null;
   const z=s.zones.find(z=>z.kind==='veil');if(z&&z.until<=T)drop(z);const inside=z&&!z.done&&dist(u,z)<=z.r;
   if(inside&&T>=(s.revealed||0)){if(!hidden(u))hide(u,Math.max(.05,z.until-T),1)}else if(!inside&&s.veiled)reveal(u);s.veiled=inside},
  attackStart(u){const s=S(u);s.revealed=now()+Pr(u).W.reveal;reveal(u)},
  bonusRange(u){return this.threads(u)>0?Pr(u).P.range:0},
  attackHit(u,t,e){const s=S(u),n=this.threads(u),p=Pr(u).P;if(!n||!foe(u,t))return;s.threads=0;fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle+1,r:60});extra(u,t,n*(lvl(u,p.damage)+p.bonus_ad_ratio*bad(u)),'physical','thread')},
  takedown(u,t,kill){const s=S(u);if(kill&&s.reap?.id===t.id&&s.reap.until>now()){s.reap=null;u.cd[3]*=1-Pr(u).R.refund;u.cd[0]=0;s.q=null}},
  ready(u,i){const s=S(u),T=now();return i===0&&s.q?.until>T?Math.max(0,s.q.next-T):i===2&&s.mark?.until>T?0:i===3&&s.r?.until>T?Math.max(0,s.r.ready-T):undefined},
  ult(u){return !!S(u).r||u.displacement?.abilityId===3},free:(u,i)=>i===3
 };
 // ═════════════════ 绯铃 ═════════════════
 HERO.crimsonbell={
  bells:u=>S(u).zones.filter(z=>z.kind==='bell'&&!z.done&&z.landed),
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);if(c.i!==1){reveal(u)}
   if(c.i===0){anim(u,'throw',.3);const old=s.zones.filter(z=>z.kind==='bell'&&!z.done);if(old.length>=p.Q.max)drop(old[0]);zone(u,{kind:'bell',x:c.p.x,y:c.p.y,x0:u.x,y0:u.y,r:p.Q.radius,at:T+p.Q.flight,until:T+p.Q.flight+p.Q.stay,event:e,i:0})}
   if(c.i===1){anim(u,'fade',.3);hide(u,p.W.stealth,1);speed(u,p.W.speed,p.W.speed_duration,'bell-speed',1);s.strike=T+p.W.window+p.W.stealth;s.strikeEvent=e;fx(u,{kind:'puff',x:u.x,y:u.y,r:60})}
   if(c.i===2){const a=c.angle,bell=this.bell(u,a);anim(u,'lunge',.3);const to=bell?{x:bell.x,y:bell.y}:polar(u,a,p.E.step);s.arrive={event:e,bell:bell?.id||0};fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,to),len:dist(u,to)});dash(u,to,Math.max(.12,dist(u,to)/p.E.dash_speed),2,{type:bell?'LEAP':'DASH'})}
   if(c.i===3){anim(u,'raise',1.2);s.ring={n:0,next:T,event:e,start:T}}},
  // 赴铃：离瞄准线最近、在射程内的铃铛
  bell(u,a){const p=Pr(u).E;let best=null,bs=Infinity;for(const z of this.bells(u)){const d=dist(u,z);if(d>p.range+40||d<30)continue;const side=Math.abs(wrap(ang(u,z)-a))*Math.min(d,300);if(side<=p.snap&&side<bs){bs=side;best=z}}return best},
  arrived(u,d){const s=S(u),p=Pr(u);if(d.abilityId!==2||!s.arrive)return;const {event,bell}=s.arrive,z=s.zones.find(z=>z.id===bell&&!z.done);s.arrive=null;if(z){drop(z);u.cd[2]*=1-p.E.refund}fx(u,{kind:'ring',x:u.x,y:u.y,r:p.E.radius,life:.4});for(const t of foes(u,u,p.E.radius))strike(u,t,power(u,2,p.E),2,event,'e')},
  wave(u){const s=S(u),g=s.ring,p=Pr(u).R;g.n++;g.next+=p.interval;const last=g.n>=p.waves,pts=[{x:u.x,y:u.y,r:p.radius},...this.bells(u).map(z=>({x:z.x,y:z.y,r:p.bell_radius}))];for(const q of pts)fx(u,{kind:'ring',x:q.x,y:q.y,r:q.r,life:.45,big:last});
   for(const t of units())if(foe(u,t)&&pts.some(q=>dist(q,t)<=q.r+(t.radius||20))&&strike(u,t,power(u,3,p)*(last?1+p.missing_bonus*missing(t):1),3,g.event,'r'+g.n))m.slow(t,p.slow,p.slow_duration,u);if(last)s.ring=null},
  landed(u,t,i){if(!hero(t))return;const p=Pr(u).P,k=(t.bellEcho??={})[u.id]??={n:0,until:0},T=now();if(k.until<=T)k.n=0;k.n++;k.until=T+p.window;if(k.n>=p.hits){k.n=0;extra(u,t,lvl(u,p.damage)+p.ap_ratio*(u.ap||0),'magic','echo');fx(u,{kind:'ring',x:t.x,y:t.y,r:60,life:.4,big:1});speed(u,p.speed,p.speed_duration,'echo-speed')}},
  tick(u){const s=S(u),T=now(),p=Pr(u);for(const z of s.zones){if(z.kind!=='bell'||z.done)continue;if(!z.landed&&T>=z.at-EPS){z.landed=true;fx(u,{kind:'ring',x:z.x,y:z.y,r:z.r,life:.35});for(const t of foes(u,z,z.r))strike(u,t,power(u,0,p.Q),0,z.event,'q')}if(T>=z.until)drop(z)}while(s.ring&&T>=s.ring.next-EPS)this.wave(u);if(s.strike<=T)s.strike=0},
  bonusRange(u){return S(u).strike>now()?Pr(u).W.range:0},
  attackStart(u){reveal(u)},
  attackHit(u,t){const s=S(u);if(!(s.strike>now())||!foe(u,t))return;s.strike=0;fx(u,{kind:'ring',x:t.x,y:t.y,r:46,life:.3});strike(u,t,power(u,1,Pr(u).W),1,s.strikeEvent,'w')},
  ult:u=>!!S(u).ring
 };
 // ═════════════════ 朔砂 ═════════════════
 HERO.sandstinger={
  poison(u,t){const p=Pr(u).P,b=(t.sandPoison??={})[u.id]??={n:0,until:0,next:now()+p.tick};b.n=Math.min(p.max,(b.until>now()?b.n:0)+1);b.until=now()+p.duration},
  stacks:(u,t)=>{const b=t.sandPoison?.[u.id];return b&&b.until>now()?b.n:0},
  landed(u,t,i){if(i!==3||!S(u).coffin||S(u).coffin.n<=1)this.poison(u,t)},
  attackHit(u,t){if(foe(u,t))this.poison(u,t)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){anim(u,'tail',.32);fx(u,{kind:'arc',a,r:p.Q.range,cone:p.Q.cone,life:.28});for(const t of foes(u,u,p.Q.range))if(inCone(u,t,a,p.Q.range,p.Q.cone))strike(u,t,power(u,0,p.Q)*(1+p.Q.per_stack*this.stacks(u,t)),0,e,'q');m.attackReset(u,'full',e.castId)}
   if(c.i===1){anim(u,'sink',.3);s.burrow={until:T+p.W.duration,start:T,event:e};core.apply(u,'UNTARGETABLE',p.W.duration,u,{abilityId:1,castId:e.castId,tenacity:false,uniqueKey:'sand-burrow'});speed(u,p.W.speed,p.W.duration,'sand-speed',1);m.cleanse(u,'slow');fx(u,{kind:'sand',x:u.x,y:u.y,r:70,life:.4})}
   if(c.i===2){anim(u,'lunge',.3);fx(u,{kind:'trail',x:u.x,y:u.y,a,len:p.E.range});dash(u,polar(u,a,p.E.range),p.E.dash_time,2,{type:'LEAP',sweep:{width:p.E.width,event:e}})}
   if(c.i===3){const t=c.p.target;anim(u,'lunge',.3);s.drag={t,event:e};const to=polar(t,ang(t,u),42);dash(u,to,Math.max(.08,dist(u,to)/p.R.dash_speed),3,{type:'LEAP'});fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,t),len:dist(u,t)})}},
  instantCast:(u,i)=>i===1&&!!S(u).burrow,
  recast(u,i){const b=S(u).burrow;if(!b)return;if(i!==1||now()-b.start<.25)return false;b.until=now();return true},
  emerge(u){const s=S(u),b=s.burrow,p=Pr(u).W;s.burrow=null;core.remove(u,x=>x.uniqueKey==='sand-burrow','emerge');anim(u,'burst',.4);fx(u,{kind:'sand',x:u.x,y:u.y,r:p.radius,life:.5,big:1});let got=false;for(const t of foes(u,u,p.radius))if(strike(u,t,power(u,1,p),1,b.event,'w')){m.control(t,'airborne',p.airborne,u,{abilityId:1});if(hero(t))got=true}if(got)u.cd[2]=0},
  swept(u,t,w){strike(u,t,power(u,2,Pr(u).E),2,w.event,'e')},
  arrived(u,d){const s=S(u),p=Pr(u).R;if(d.abilityId!==3||!s.drag)return;const {t,event}=s.drag;s.drag=null;if(!foe(u,t)||dist(u,t)>150||!m.control(t,'suppression',p.suppress,u,{abilityId:3})){u.cd[3]=Math.min(u.cd[3],10);return}
   s.coffin={t,event,n:0,next:now()+p.suppress/p.ticks,start:now(),until:now()+p.suppress};anim(u,'sink',.3);core.apply(u,'UNTARGETABLE',p.suppress,u,{abilityId:3,castId:event.castId,tenacity:false,uniqueKey:'sand-coffin'});fx(u,{kind:'sand',x:t.x,y:t.y,r:120,life:p.suppress,big:1})},
  canMove:u=>!S(u).coffin,
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.burrow&&T>=s.burrow.until-EPS)this.emerge(u);
   const c=s.coffin;if(c){if(!alive(c.t)){s.coffin=null;core.remove(u,x=>x.uniqueKey==='sand-coffin','emerge')}else while(s.coffin&&T>=c.next-EPS){c.n++;c.next+=p.R.suppress/p.R.ticks;const last=c.n>=p.R.ticks;strike(u,c.t,power(u,3,p.R)/p.R.ticks+(last?at(p.R.missing,u,3)*Math.max(0,c.t.maxHp-c.t.hp):0),3,c.event,'r'+c.n);if(last||!alive(c.t)){s.coffin=null;core.remove(u,x=>x.uniqueKey==='sand-coffin','emerge');anim(u,'burst',.4);fx(u,{kind:'sand',x:u.x,y:u.y,r:130,life:.4,big:1})}}}
   for(const t of units()){const b=t.sandPoison?.[u.id];if(!b)continue;if(b.until<=T||!alive(t)){delete t.sandPoison[u.id];continue}while(T>=b.next-EPS){b.next+=p.P.tick;m.deal(t,b.n*(lvl(u,p.P.dps)+p.P.bonus_ad_ratio*bad(u))*p.P.tick,u,'physical',{event:null,hitIndex:'sand-poison',abilityId:'passive',dot:true,periodic:true})}}},
  busy:u=>!!(S(u).burrow||S(u).coffin||S(u).drag),
  ready(u,i){const b=S(u).burrow;return i===1&&b?Math.max(0,b.start+.25-now()):undefined},
  ult:u=>!!(S(u).coffin||S(u).drag)
 };
 // ═════════════════ 阎钩 ═════════════════
 HERO.headhunter={
  bounty:(u,t)=>hero(t)&&t.hp<t.maxHp*Pr(u).P.threshold?1+Pr(u).P.bonus:1,
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){anim(u,'throw',.3);for(let k=0;k<p.Q.knives;k++)shoot(u,c,{v22:'knife',angle:c.angle+(k-(p.Q.knives-1)/2)*p.Q.spread,radius:p.Q.width/2,maxRange:p.Q.range})}
   if(c.i===1){anim(u,'spin',.4);fx(u,{kind:'arc',a:u.angle,r:p.W.radius,cone:TAU,life:.35});let n=0;for(const t of foes(u,u,p.W.radius))if(strike(u,t,power(u,1,p.W)*this.bounty(u,t),1,e,'w')){m.slow(t,p.W.slow,p.W.slow_duration,u);if(hero(t))n++}if(n)m.heal(u,n*(at(p.W.heal,u,1)+p.W.heal_ad*bad(u)),u,{event:e,abilityId:1})}
   if(c.i===2){anim(u,'throw',.35);shoot(u,c,{v22:'hook',ignoreWalls:false,radius:p.E.width/2,maxRange:p.E.range});s.hook={start:T,event:e}}
   if(c.i===3){const t=c.p.target;anim(u,'cleave',.45);s.chop={t,event:e};s.chain=null;dash(u,polar(t,ang(t,u),46),p.R.leap_time,3,{type:'LEAP'});fx(u,{kind:'mark',x:t.x,y:t.y,r:60,life:p.R.leap_time})}},
  projectile(u,p,t){const P=Pr(u),s=S(u);if(p.v22==='knife'){const n=p.event.v22Hits??={},k=n[t.id]=(n[t.id]||0)+1;strike(u,t,power(u,0,P.Q)*(k>1?P.Q.repeat:1)*this.bounty(u,t),0,p.event,'q'+k);return}
   if(p.v22==='hook'){s.hook=null;if(!strike(u,t,power(u,2,P.E)*this.bounty(u,t),2,p.event,'e'))return;if(!rootOK(u))return;s.reel={t,event:p.event};u.angle=ang(u,t);anim(u,'lunge',.35);const to=polar(t,ang(t,u),46);dash(u,to,Math.max(.08,dist(u,to)/P.E.pull_speed),2,{type:'LEAP'})}},
  // 钩到墙：把自己拉到墙边
  wall(u,p){if(p.v22!=='hook')return;const s=S(u);s.hook=null;if(!alive(u)||!rootOK(u)||core.hardLocked(u))return;const to=core.safePoint(u,{x:p.x,y:p.y},22);fx(u,{kind:'chain',x:p.x,y:p.y,life:.3});if(dist(u,to)<40)return;anim(u,'lunge',.35);dash(u,to,Math.max(.08,dist(u,to)/Pr(u).E.pull_speed),2)},
  arrived(u,d){const s=S(u),p=Pr(u);if(d.abilityId===2&&s.reel){const {t}=s.reel;s.reel=null;if(foe(u,t)&&dist(u,t)<150)m.control(t,'stun',p.E.stun,u,{abilityId:2})}
   if(d.abilityId===3&&s.chop){const {t,event}=s.chop;s.chop=null;if(!foe(u,t)||dist(u,t)>170)return;fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:120,life:.45,big:1});s.reap={id:t.id,until:now()+.3};
    if(strike(u,t,power(u,3,p.R)*this.bounty(u,t),3,event,'r')&&alive(t)&&t.hp<=t.maxHp*at(p.R.execute,u,3))m.deal(t,t.hp+(t.shield||0)+1,u,'true',{event,once:true,hitIndex:'execute',abilityId:3})}},
  attackPacket(u,t,p){p.damage*=this.bounty(u,t)},
  takedown(u,t,kill){const s=S(u),p=Pr(u);speed(u,p.P.speed,p.P.speed_duration,'bounty-speed');u.cd[2]=0;if(kill&&s.reap?.id===t.id&&s.reap.until>now()){s.reap=null;s.chain={until:now()+p.R.window,start:now()}}},
  tick(u){const s=S(u);if(s.chain&&s.chain.until<=now())s.chain=null;if(s.hook&&now()-s.hook.start>1)s.hook=null},
  prepare(u,i){if(i===3&&S(u).chain?.until>now())u.cd[3]=0},
  ready(u,i){return i===3&&S(u).chain?.until>now()?0:undefined},
  ult:u=>!!S(u).chop||S(u).chain?.until>now()
 };
 // ═════════════════ 幽蝶 ═════════════════
 HERO.phantommoth={
  landed(u,t,i){if(alive(t))(t.mothDust??={})[u.id]=now()+Pr(u).P.duration},
  dust:(u,t)=>(t.mothDust?.[u.id]||0)>now(),
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){anim(u,'throw',.3);for(const k of[-1,1])shoot(u,c,{v22:'wing',side:k,angle:c.angle+k*p.Q.spread,radius:p.Q.width/2,maxRange:p.Q.range,pierce:true,pass:1})}
   if(c.i===1){const from={x:u.x,y:u.y},to=core.safePoint(u,{x:c.p.x,y:c.p.y},22,{crossWalls:true});s.phantom={x:from.x,y:from.y,start:T,until:T+p.W.window,event:e};this.blink(u,to,e,'w1')}
   if(c.i===2){anim(u,'cast',.3);zone(u,{kind:'cocoon',x:c.p.x,y:c.p.y,r:p.E.radius,at:T+p.E.delay,until:T+p.E.delay+.01,event:e,i:2,cc:1})}
   if(c.i===3){anim(u,'swarm',p.R.duration);s.swarm={start:T,until:T+p.R.duration,next:T+p.R.duration/p.R.ticks,n:0,event:e};core.apply(u,'UNTARGETABLE',p.R.duration,u,{abilityId:3,castId:e.castId,tenacity:false,uniqueKey:'moth-swarm'});speed(u,p.R.speed,p.R.duration,'moth-speed',3)}},
  blink(u,to,e,idx){const p=Pr(u).W;fx(u,{kind:'moths',x:u.x,y:u.y,r:60});core.startDisplacement(u,to,{type:'BLINK',duration:0,source:u,abilityId:1});anim(u,'cast',.25);fx(u,{kind:'moths',x:u.x,y:u.y,r:p.radius});fx(u,{kind:'ring',x:u.x,y:u.y,r:p.radius});for(const t of foes(u,u,p.radius))strike(u,t,power(u,1,p),1,e,idx)},
  recast(u,i){const s=S(u),q=s.phantom,p=Pr(u);if(i!==1||!q||q.until<=now())return;if(now()-q.start<p.W.delay||!rootOK(u)||u.castWindup>0||u.displacement)return false;s.phantom=null;this.blink(u,{x:q.x,y:q.y},q.event,'w2');return true},
  projectile(u,p,t){const q=Pr(u).Q,k=p.pass+':'+t.id,n=(p.event.v22Hits??={})[k]=(p.event.v22Hits[k]||0)+1;strike(u,t,power(u,0,q)*(n>1?q.repeat:1),0,p.event,'q'+p.pass+n)},
  // 飞到尽头后折返，回程跟着幽蝶当前位置
  expire(u,p){if(p.v22!=='wing'||p.pass!==1||!alive(u))return;const q=Pr(u).Q;m.spawnProjectile({x:p.x,y:p.y,dx:0,dy:0,source:u,index:0,event:p.event,speed:q.speed*1.15,radius:q.width/2,color:u.color,life:3,distance:0,maxRange:4000,hits:new Set,championProjectile:true,ignoreWalls:true,pierce:true,v22:'wing',side:p.side,pass:2})},
  attackHit(u,t){if(!foe(u,t)||!this.dust(u,t))return;const p=Pr(u).P,v=lvl(u,p.damage)+p.ap_ratio*(u.ap||0);delete t.mothDust[u.id];fx(u,{kind:'moths',x:t.x,y:t.y,r:46});if(extra(u,t,v,'magic','dust')&&hero(t))m.heal(u,v*p.heal_ratio,u,{abilityId:'passive'})},
  attackBlocked:u=>!!S(u).swarm,
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.phantom&&s.phantom.until<=T)s.phantom=null;
   for(const b of mine(u,'wing'))if(b.pass===2){const d=dist(b,u)||1;b.dx=(u.x-b.x)/d;b.dy=(u.y-b.y)/d;if(d<34)b.life=0}
   for(const z of s.zones)if(z.kind==='cocoon'&&!z.done&&T>=z.at-EPS){drop(z);fx(u,{kind:'web',x:z.x,y:z.y,r:z.r,life:.6});for(const t of foes(u,z,z.r))if(strike(u,t,power(u,2,p.E),2,z.event,'e'))m.control(t,'root',p.E.root,u,{abilityId:2})}
   const w=s.swarm;if(w){while(w.n<p.R.ticks&&T>=w.next-EPS){w.n++;w.next+=p.R.duration/p.R.ticks;for(const t of foes(u,u,p.R.radius))strike(u,t,power(u,3,p.R),3,w.event,'r'+w.n)}
    if(T>=w.until-EPS){s.swarm=null;core.remove(u,x=>x.uniqueKey==='moth-swarm','emerge');anim(u,'burst',.4);fx(u,{kind:'moths',x:u.x,y:u.y,r:p.R.burst_radius,life:.6,big:1});fx(u,{kind:'ring',x:u.x,y:u.y,r:p.R.burst_radius,life:.45,big:1});for(const t of foes(u,u,p.R.burst_radius))strike(u,t,(at(p.R.burst,u,3)+p.R.burst_ap*(u.ap||0))*(this.dust(u,t)?1+p.R.mark_bonus:1),3,w.event,'burst')}}},
  busy:u=>!!S(u).swarm,ready(u,i){const q=S(u).phantom;return i===1&&q?.until>now()?Math.max(0,q.start+Pr(u).W.delay-now()):undefined},
  ult:u=>!!S(u).swarm
 };
 // ═════════════════ 绛牙 ═════════════════
 HERO.crimsonfang={
  low:t=>t.hp<t.maxHp*.5,
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){s.claw={n:1,until:T+p.Q.window,event:e};anim(u,'roar',.25);m.attackReset(u,'full',e.castId)}
   if(c.i===1){s.scent={until:T+p.W.duration,start:T};anim(u,'roar',.35);speed(u,p.W.speed,p.W.duration,'scent-speed',1);fx(u,{kind:'ring',x:u.x,y:u.y,r:90});m.recalc(u)}
   if(c.i===2||c.i===3){const t=c.p.target,far=c.i===3;anim(u,'pounce',.4);s.pounce={t,event:e,i:c.i};const to=polar(t,ang(t,u),44),d=dist(u,to);if(far){fx(u,{kind:'mark',x:t.x,y:t.y,r:70,life:d/p.R.leap_speed});core.apply(u,'CC_IMMUNITY',d/p.R.leap_speed,u,{abilityId:3,tenacity:false,uniqueKey:'moon-leap'})}dash(u,core.safePoint(u,to,22,{crossWalls:true}),far?Math.max(.2,d/p.R.leap_speed):p.E.leap_time,c.i,{type:'LEAP'})}},
  selectTarget(u,i,p){if(i!==3||p.dragged)return p.target;const ok=t=>foe(u,t)&&hero(t)&&t.hp<=t.maxHp*Pr(u).R.below&&dist(u,t)<=Pr(u).R.range&&env.canTarget(u,t);if(p.target&&ok(p.target))return p.target;return units().filter(ok).sort((a,b)=>dist(a,p)-dist(b,p))[0]||p.target},
  validate(u,i,p){if(i===3&&p?.target&&p.target.hp>p.target.maxHp*Pr(u).R.below){if(u.player)env.toast?.('目标生命低于 '+Math.round(Pr(u).R.below*100)+'% 才能追猎');return false}},
  arrived(u,d){const s=S(u),q=s.pounce,p=Pr(u);if(!q||d.abilityId!==q.i)return;s.pounce=null;const {t,event}=q;if(q.i===3){s.moon={until:now()+p.R.moon,start:now()};m.recalc(u)}if(!foe(u,t)||dist(u,t)>170)return;fx(u,{kind:'claw',x:t.x,y:t.y,a:u.angle,r:q.i===3?80:55,big:q.i===3});
   if(q.i===3)strike(u,t,power(u,3,p.R),3,event,'r');else{const low=t.hp<t.maxHp*p.E.below;if(strike(u,t,power(u,2,p.E),2,event,'e')&&alive(t)){if(low)m.control(t,'stun',p.E.stun,u,{abilityId:2});else m.slow(t,p.E.slow,p.E.slow_duration,u)}}m.attackReset(u,'full',event.castId)},
  bonusRange(u){return S(u).claw?Pr(u).Q.range:0},
  bonusAS(u){return S(u).scent?at(Pr(u).W.attack_speed,u,1):0},
  derive(u,s){if(S(u).moon){s.lifesteal=(s.lifesteal||0)+Pr(u).R.vamp;u.lifesteal=(u.lifesteal||0)+Pr(u).R.vamp}},
  attackHit(u,t,e){const s=S(u),p=Pr(u),T=now();const low=t.maxHp>0&&t.hp<t.maxHp*p.P.double_below;m.heal(u,(lvl(u,p.P.heal)+p.P.missing*Math.max(0,u.maxHp-u.hp))*(low&&foe(u,t)?2:1),u,{abilityId:'passive',lifesteal:true});
   const c=s.claw;if(c&&foe(u,t)){const v=power(u,0,p.Q)*(c.n===2?p.Q.second:1);fx(u,{kind:'claw',x:t.x,y:t.y,a:u.angle,r:c.n===2?70:48,big:c.n===2});strike(u,t,v,0,c.event,'q'+c.n);if(c.n===2){m.heal(u,v,u,{event:c.event,abilityId:0});s.claw=null}else{c.n=2;c.until=T+p.Q.window;m.attackReset(u,'full',c.event.castId+':2')}}},
  takedown(u){u.cd[2]=0},
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.claw&&s.claw.until<=T)s.claw=null;if(s.moon&&s.moon.until<=T){s.moon=null;m.recalc(u)}
   if(s.scent){if(s.scent.until<=T){s.scent=null;m.recalc(u)}else{const prey=units().some(t=>foe(u,t)&&hero(t)&&dist(u,t)<900&&t.hp<t.maxHp*p.W.scent);if(prey&&!(s.chase>T)){s.chase=T+.5;speed(u,p.W.speed+p.W.chase_speed,.55,'scent-chase',1)}}}},
  ult:u=>S(u).pounce?.i===3||!!S(u).moon
 };
 // ═════════════════ 洛弦 ═════════════════
 HERO.longbolt={
  tuned:u=>S(u).tuned||(S(u).shots||0)>=Pr(u).P.every-1,
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){anim(u,'shoot',.3);shoot(u,c,{v22:'pierce',radius:p.Q.width/2,maxRange:p.Q.range,pierce:true})}
   if(c.i===1){anim(u,'throw',.3);const old=s.zones.filter(z=>z.kind==='trap'&&!z.done);if(old.length>=p.W.max)drop(old[0]);zone(u,{kind:'trap',x:c.p.x,y:c.p.y,r:p.W.radius,armed:T+p.W.arm,until:T+p.W.life,event:e})}
   if(c.i===2){anim(u,'shoot',.3);u.angle=c.angle;shoot(u,c,{v22:'net',radius:p.E.width/2,maxRange:p.E.range});dash(u,polar(u,c.angle+Math.PI,p.E.step),p.E.dash_time,2,{type:'LEAP'});s.tuned=true}
   if(c.i===3){anim(u,'shoot',.4);shoot(u,c,{v22:'snipe',radius:p.R.width/2,maxRange:p.R.range,onlyHeroes:true})}},
  projectile(u,p,t){const P=Pr(u);if(p.v22==='pierce'){const n=p.event.v22Hits=(p.event.v22Hits||0)+1;strike(u,t,power(u,0,P.Q)*(n>1?P.Q.falloff:1),0,p.event,'q')}
   if(p.v22==='net'){if(strike(u,t,power(u,2,P.E),2,p.event,'e'))m.slow(t,P.E.slow,P.E.slow_duration,u)}
   if(p.v22==='snipe'){fx(u,{kind:'burst',x:t.x,y:t.y,r:70,life:.4,big:1});strike(u,t,power(u,3,P.R)*(1+P.R.missing_bonus*missing(t)),3,p.event,'r')}},
  tick(u){const s=S(u),T=now(),p=Pr(u);for(const z of s.zones){if(z.kind!=='trap'||z.done)continue;if(T>=z.until){drop(z);continue}if(T<z.armed)continue;const t=foes(u,z,z.r).find(t=>hero(t)&&dist(t,z)<=z.r+8);if(t){drop(z);fx(u,{kind:'web',x:z.x,y:z.y,r:60,life:.5});if(m.control(t,'root',p.W.root,u,{abilityId:1})){core.emit('AbilityHit',u,t,{castId:z.event?.castId,abilityId:1});(t.boltTrap??={})[u.id]=T+p.W.root+1;s.tuned=true}}}},
  bonusRange(u){const s=S(u);if(!s.tuned)return 0;return units().some(t=>(t.boltTrap?.[u.id]||0)>now()&&alive(t)&&dist(u,t)<=u.range+Pr(u).P.range+30)?Pr(u).P.range:0},
  attackPacket(u,t,p){const s=S(u);if(this.tuned(u)&&foe(u,t)){p.damage+=(u.attack||0)*(lvl(u,Pr(u).P.damage))*(p.critical?1.25:1);p.v22Tuned=true;s.tuned=false;s.shots=0;if(t.boltTrap)delete t.boltTrap[u.id];fx(u,{kind:'flash',a:u.angle})}else s.shots=(s.shots||0)+1},
  ult:u=>mine(u,'snipe').length>0
 };
 // ═════════════════ 炽轮 ═════════════════
 HERO.wheelgunner={
  heat:u=>S(u).heatUntil>now()?S(u).heat||0:0,
  addHeat(u,n){const s=S(u),p=Pr(u).P,old=this.heat(u);s.heat=Math.min(p.max,old+n);s.heatUntil=now()+p.duration;if(s.heat!==old)m.recalc(u)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){anim(u,'shoot',.25);shoot(u,c,{v22:'skip',target:c.p.target,homing:true,life:Infinity,left:p.Q.bounces-1,mult:1,seen:{[c.p.target.id]:1}})}
   if(c.i===1){s.blaze={until:T+p.W.duration,start:T};anim(u,'spin',.3);speed(u,p.W.speed,p.W.duration,'blaze-speed',1);this.addHeat(u,p.P.max);m.recalc(u);fx(u,{kind:'ring',x:u.x,y:u.y,r:80})}
   if(c.i===2){anim(u,'lunge',.2);u.angle=c.angle;fx(u,{kind:'trail',x:u.x,y:u.y,a:c.angle,len:p.E.range});dash(u,polar(u,c.angle,p.E.range),p.E.dash_time,2);m.attackReset(u,'full',e.castId)}
   if(c.i===3){anim(u,'barrage',p.R.duration);s.barrage={a:c.angle,start:T,until:T+p.R.duration,next:T,n:0,event:e}}},
  projectile(u,p,t){const q=Pr(u).Q;strike(u,t,power(u,0,q)*p.mult,0,p.event,'q');if(p.left<=0)return;const next=foes(u,t,q.radius).filter(v=>!p.seen[v.id]).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,t)-dist(b,t))[0];if(!next)return;
   m.spawnProjectile({x:t.x,y:t.y,target:next,source:u,index:0,event:p.event,speed:q.speed,radius:8,color:u.color,life:Infinity,distance:0,maxRange:4000,hits:new Set,championProjectile:true,homing:true,v22:'skip',left:p.left-1,mult:p.mult*q.falloff,seen:{...p.seen,[next.id]:1}})},
  attackHit(u,t){const p=Pr(u);if(p.E&&u.cd[2]>0)u.cd[2]=Math.max(0,u.cd[2]-(hero(t)?p.E.hit_refund:p.E.other_refund));const full=this.heat(u)>=p.P.max;this.addHeat(u,1);if(full&&foe(u,t)){const v=foes(u,t,p.P.radius).filter(v=>v!==t).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,t)-dist(b,t))[0];if(v){fx(u,{kind:'line',x:t.x,y:t.y,x1:v.x,y1:v.y,life:.18});extra(u,v,p.P.ricochet*u.attack,'physical','ricochet')}}},
  bonusAS(u){return this.heat(u)*Pr(u).P.as+(S(u).blaze?at(Pr(u).W.attack_speed,u,1):0)},
  attackBlocked:u=>!!S(u).barrage,
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.heat&&s.heatUntil<=T){s.heat=0;m.recalc(u)}if(s.blaze&&s.blaze.until<=T){s.blaze=null;m.recalc(u)}
   const b=s.barrage;if(b){if(core.hardLocked(u)||u.silence>0||u.displacement){s.barrage=null;return}u.angle=b.a;u.fireDrag=p.R.drag;u.fireDragUntil=T+.05;while(b.n<p.R.waves&&T>=b.next-EPS){b.n++;b.next+=p.R.duration/p.R.waves;fx(u,{kind:'fan',a:b.a,r:p.R.range,cone:p.R.cone,life:.22,seed:b.n});for(const t of foes(u,u,p.R.range))if(inCone(u,t,b.a,p.R.range,p.R.cone))strike(u,t,power(u,3,p.R),3,b.event,'r'+b.n)}if(T>=b.until-EPS)s.barrage=null}},
  busy:u=>!!S(u).barrage,ult:u=>!!S(u).barrage
 };
 // ═════════════════ 霆羽 ═════════════════
 HERO.stormplume={
  chain(u,t,n,r,fn){foes(u,t,r).filter(v=>v!==t).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,t)-dist(b,t)).slice(0,n).forEach(v=>{fx(u,{kind:'bolt',x:t.x,y:t.y,x1:v.x,y1:v.y,life:.25});fn(v)})},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){s.split={until:T+p.Q.duration,start:T};anim(u,'raise',.3);m.recalc(u);fx(u,{kind:'ring',x:u.x,y:u.y,r:80})}
   if(c.i===1){anim(u,'shoot',.3);shoot(u,c,{v22:'spark',radius:p.W.width/2,maxRange:p.W.range})}
   if(c.i===2){anim(u,'leap',p.E.leap_time);s.land={event:e};dash(u,{x:c.p.x,y:c.p.y},p.E.leap_time,2,{type:'LEAP'})}
   if(c.i===3){anim(u,'raise',.5);zone(u,{kind:'bird',x:u.x,y:u.y,a:c.angle,r:p.R.radius,next:T+.1,travel:0,until:T+p.R.range/p.R.speed+1,event:e,n:0,i:3})}},
  projectile(u,p,t){const w=Pr(u).W,v=power(u,1,w);if(p.v22!=='spark')return;const hit=(t,k)=>{if(strike(u,t,v*k,1,p.event,'w'))m.slow(t,w.slow,w.slow_duration,u)};hit(t,1);this.chain(u,t,w.chain,w.radius,v=>hit(v,w.chain_ratio))},
  attackPacket(u,t,p){const s=S(u),q=Pr(u).Q;if(!s.split||p.v22Extra)return;foes(u,u,m.attackRange(u)).filter(v=>v!==t).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,u)-dist(b,u)).slice(0,q.targets).forEach(v=>m.spawnProjectile({x:u.x,y:u.y,target:v,source:u,index:0,event:p.event,speed:1250,radius:4,color:u.color,life:Infinity,distance:0,maxRange:4000,hits:new Set,championProjectile:true,homing:true,v22:'feather',dmg:at(q.ratio,u,0)*u.attack}))},
  feather(u,p,t){extra(u,t,p.dmg,'physical','feather'+t.id,p.event)},
  attackHit(u,t){const s=S(u),p=Pr(u).P;s.count=(s.count||0)+1;if(s.count<p.every)return;s.count=0;if(!foe(u,t))return;const v=lvl(u,p.damage)+p.bonus_ad_ratio*bad(u);fx(u,{kind:'strike',x:t.x,y:t.y,life:.3});extra(u,t,v,'magic','static');this.chain(u,t,p.chain,p.radius,x=>extra(u,x,v*p.chain_ratio,'magic','static'))},
  arrived(u,d){const s=S(u),p=Pr(u).E;if(d.abilityId!==2||!s.land)return;const e=s.land.event;s.land=null;fx(u,{kind:'ring',x:u.x,y:u.y,r:p.radius});fx(u,{kind:'strike',x:u.x,y:u.y});for(const t of foes(u,u,p.radius))strike(u,t,power(u,2,p),2,e,'e');speed(u,p.speed,p.speed_duration,'storm-speed',2)},
  bonusAS:u=>S(u).split?Pr(u).Q.attack_speed:0,
  tick(u,dt){const s=S(u),T=now(),p=Pr(u).R;if(s.split&&s.split.until<=T){s.split=null;m.recalc(u)}
   for(const z of s.zones){if(z.kind!=='bird'||z.done)continue;const d=Math.min(p.speed*dt,p.range-z.travel);z.travel+=d;z.x+=Math.cos(z.a)*d;z.y+=Math.sin(z.a)*d;while(T>=z.next-EPS&&z.travel<p.range){z.n++;z.next+=p.interval;for(const t of foes(u,z,p.radius))if(strike(u,t,power(u,3,p),3,z.event,'r'+z.n))m.slow(t,p.slow,.5,u,null,'bird:'+u.id)}
    if(z.travel>=p.range-EPS){drop(z);fx(u,{kind:'ring',x:z.x,y:z.y,r:p.burst_radius,life:.5,big:1});fx(u,{kind:'strike',x:z.x,y:z.y,life:.4});for(const t of foes(u,z,p.burst_radius))strike(u,t,at(p.burst,u,3)+p.burst_ad*bad(u,3),3,z.event,'burst')}}},
  ult:u=>S(u).zones.some(z=>z.kind==='bird'&&!z.done)
 };
 // ═════════════════ 隆岳 ═════════════════
 HERO.mountaincannon={
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){anim(u,'mortar',.4);zone(u,{kind:'shell',x:c.p.x,y:c.p.y,x0:u.x,y0:u.y,r:p.Q.radius,at:T+p.Q.flight,until:T+p.Q.flight+.01,event:e,i:0,idx:'q'})}
   if(c.i===1){anim(u,'throw',.3);const a=ang(u,c.p);for(let k=0;k<p.W.mines;k++){const q=core.safePoint(c.p,polar(c.p,a+Math.PI/2+k*TAU/p.W.mines,p.W.spread),14);zone(u,{kind:'mine',x:q.x,y:q.y,x0:u.x,y0:u.y,r:p.W.radius,armed:T+p.W.arm,until:T+p.W.life,event:e,i:1})}}
   if(c.i===2){anim(u,'recoil',.4);u.angle=c.angle;fx(u,{kind:'fan',a:c.angle,r:p.E.range,cone:p.E.cone,life:.35,big:1});for(const t of foes(u,u,p.E.range))if(inCone(u,t,c.angle,p.E.range,p.E.cone)&&strike(u,t,power(u,2,p.E),2,e,'e'))core.startDisplacement(t,polar(t,ang(u,t),p.E.knockback),{type:'KNOCKBACK',duration:p.E.knock_time,source:u,abilityId:2});dash(u,polar(u,c.angle+Math.PI,p.E.step),p.E.dash_time,2,{type:'LEAP'})}
   if(c.i===3){anim(u,'mortar',.6);const a=ang(u,c.p);for(let k=0;k<p.R.shells;k++){const q=k?polar(c.p,a+(k-1)*TAU/(p.R.shells-1),p.R.offset):c.p;zone(u,{kind:'shell',x:q.x,y:q.y,x0:u.x,y0:u.y,r:p.R.radius,at:T+p.R.delay+k*p.R.interval,until:T+p.R.delay+k*p.R.interval+.01,event:e,i:3,idx:'r'+k,first:!k,big:1,cc:!k})}}},
  tick(u){const s=S(u),T=now(),p=Pr(u);for(const z of s.zones){if(z.done)continue;
    if(z.kind==='shell'&&T>=z.at-EPS){drop(z);fx(u,{kind:'boom',x:z.x,y:z.y,r:z.r,life:.45,big:z.i===3});for(const t of foes(u,z,z.r)){if(z.i===0)strike(u,t,power(u,0,p.Q)*(dist(t,z)<=p.Q.center+(t.radius||20)*.5?1+p.Q.center_bonus:1),0,z.event,'q');else{const n=(z.event.v22Hits??={})[t.id]=(z.event.v22Hits[t.id]||0)+1;if(strike(u,t,power(u,3,p.R)*(n>1?p.R.repeat:1),3,z.event,z.idx)){if(z.first)m.control(t,'stun',p.R.stun,u,{abilityId:3});else m.slow(t,p.R.slow,p.R.slow_duration,u)}}}}
    if(z.kind==='mine'){if(T>=z.until){drop(z);continue}if(T<z.armed)continue;if(foes(u,z,p.W.trigger-8).length){drop(z);fx(u,{kind:'boom',x:z.x,y:z.y,r:z.r,life:.4});for(const t of foes(u,z,z.r)){const n=(z.event.v22Hits??={})[t.id]=(z.event.v22Hits[t.id]||0)+1;if(strike(u,t,power(u,1,p.W)*(n>1?p.W.repeat:1),1,z.event,'w'+n))m.slow(t,p.W.slow,p.W.slow_duration,u)}}}}},
  attackPacket(u,t,p){if(['tower','nexus','inhibitor'].includes(t.type))p.damage*=1+Pr(u).P.structure},
  attackHit(u,t,p){const q=Pr(u).P;fx(u,{kind:'boom',x:t.x,y:t.y,r:q.radius*.7,life:.22});for(const v of foes(u,t,q.radius))if(v!==t)extra(u,v,q.ratio*u.attack,'physical','splash'+v.id,p?.event)},
  ult:u=>S(u).zones.some(z=>z.kind==='shell'&&z.i===3&&!z.done)
 };

 // ---------- 接入引擎 ----------
 const TIMING={nightveil:{windup:.2,recovery:.15},crimsonbell:{windup:.22,recovery:.15},sandstinger:{windup:.22,recovery:.18},headhunter:{windup:.22,recovery:.18},phantommoth:{windup:.22,recovery:.15,projectileSpeed:1100},crimsonfang:{windup:.2,recovery:.15},longbolt:{windup:.24,recovery:.15,projectileSpeed:1700},wheelgunner:{windup:.18,recovery:.12,projectileSpeed:1450},stormplume:{windup:.2,recovery:.13,projectileSpeed:1300},mountaincannon:{windup:.26,recovery:.18,projectileSpeed:950}};
 for(const id of IDS){const H=HERO[id],d=DEF[id],base=id==='nightveil'||id==='crimsonbell'||id==='sandstinger'||id==='headhunter'||id==='crimsonfang';
  m.registerBehavior(id,(u,c,sk,e)=>{const s=S(u);c.angle??=ang(u,c.p||u);if(id==='nightveil'&&c.i!==1){s.revealed=now()+Pr(u).W.reveal;reveal(u)}H.cast(u,c,e)},{attackTiming:TIMING[id]});
  m.heroHooks[id]={stealthActs:true,isMelee:()=>base,
   validate(u,i,p){if(d.dashes.includes(i)&&u.root>0)return false;if(H.busy?.(u)&&!(i===1&&id==='sandstinger'||i===2&&id==='wheelgunner'))return false;if(u.displacement&&d.dashes.includes(i))return false;return H.validate?.(u,i,p)},
   recast:H.recast&&((u,i,p)=>H.recast(u,i,p)),instantCast:H.instantCast,
   prepare(u,i,p){return H.prepare?.(u,i,p)},selectTarget:H.selectTarget&&((u,i,p)=>H.selectTarget(u,i,p)),
   cooldownRemaining(u,i,cd){const r=H.ready?.(u,i);return r===undefined?cd:r},
   canMove(u){return H.canMove?H.canMove(u):true},
   beforeAttack(u,t){if(H.busy?.(u)||H.attackBlocked?.(u))return false},
   attackStart(u,t,p,w){H.attackStart?.(u,t,p,w)},attackPacket(u,t,p){H.attackPacket?.(u,t,p)},attackHit(u,t,p){H.attackHit?.(u,t,p)},
   bonusRange:u=>H.bonusRange?H.bonusRange(u):0,bonusAS:u=>H.bonusAS?H.bonusAS(u):0,
   derive(u,s){if(d.res==='ENERGY'){u.resourceType='ENERGY';u.maxEnergy=Pr(u).BASE.max_energy;u.energy=Math.min(u.maxEnergy,Math.max(0,u.energy??u.maxEnergy))}H.derive?.(u,s)},
   projectileImpact(p,t){const u=p.source;if(!u||p.v22===undefined)return;if(p.v22==='feather')return H.feather(u,p,t);H.projectile?.(u,p,t)},
   projectileWall(p){H.wall?.(p.source,p)},projectileExpire(p){H.expire?.(p.source,p)},
   displacementEnd(u,moved){if(moved.sourceId!==u.id)return;sweepStep(u);H.arrived?.(u,moved);S(u).sweep=null},
   tick(u,dt){const s=S(u);if(d.res==='ENERGY'&&dt>0&&u.maxEnergy)u.energy=Math.min(u.maxEnergy,(u.energy??0)+Pr(u).BASE.energy_regen*dt);if(s.sweep){if(u.displacement)sweepStep(u);else s.sweep=null}
    // 突进被打断（硬控、定身）：到达后的结算作废
    if(!u.displacement){s.dive=null;s.drag=null;s.reel=null;s.chop=null;s.pounce=null;s.arrive=null;s.land=null}
    H.tick?.(u,dt);if(s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)},
   reset(u){const old=u.v22State;if(!old)return;u.v22State={zones:[],fx:old.fx||[],anim:null,sweep:null};if(d.res==='ENERGY')u.energy=u.maxEnergy},
   describeExtra(u,i){return H.note?.(u,i)||''}}}
 core.on('UnitKilled',e=>{const t=units().find(v=>v.id===e.targetId);if(!hero(t))return;for(const u of units()){if(!DEF[u.hero]||!alive(u)||u.type!=='hero'||u.team===t.team)continue;const kill=u.id===e.sourceId;if(!kill&&!((t.attackers?.[u.id]??-99)>now()-10))continue;HERO[u.hero].takedown?.(u,t,kill)}});

 // ---------- 供外部读取：血条资源、人机躲避、二段提示、缚链者借用 ----------
 m.v22={state:S,HERO,ids:IDS,is:id=>!!DEF[id],
  ultActive:(u,id)=>!!HERO[id]?.ult(u),
  // 大招还能再放一次（缚链者借用时据此放行 R）
  recastReady(u,id){const s=u.v22State,T=now();return !!s&&(id==='nightveil'?s.r?.until>T:id==='headhunter'?s.chain?.until>T:false)},
  ultWindow(u,id){const s=u.v22State,T=now(),w=s&&({nightveil:s.r,headhunter:s.chain,sandstinger:s.coffin,phantommoth:s.swarm,crimsonfang:s.moon,wheelgunner:s.barrage})[id];return w?.until>T?w:null},
  // 人机躲避用：敌方即将落下或正在生效的区域
  dangers(v){const out=[],T=now();for(const z of v.v22State?.zones||[]){if(z.done)continue;if(z.kind==='bell'&&!z.landed||z.kind==='cocoon'||z.kind==='shell')out.push({key:v.id+':'+z.id,x:z.x,y:z.y,r:z.r,at:z.at,cc:!!z.cc,big:!!z.big});else if(z.kind==='mine')out.push({key:v.id+':'+z.id,x:z.x,y:z.y,r:C.heroParams.mountaincannon.W.trigger,at:T,field:1});else if(z.kind==='trap'&&dist(z,v)>0)out.push({key:v.id+':'+z.id,x:z.x,y:z.y,r:z.r,at:T,field:1});else if(z.kind==='bird')out.push({key:v.id+':'+z.id,line:1,x:z.x,y:z.y,a:z.a,len:300,w:z.r,at:T})}
   const s=v.v22State;if(s?.swarm)out.push({key:v.id+':swarm',x:v.x,y:v.y,r:C.heroParams.phantommoth.R.burst_radius,at:s.swarm.until,big:1});if(s?.burrow)out.push({key:v.id+':burrow',x:v.x,y:v.y,r:C.heroParams.sandstinger.W.radius,at:s.burrow.until,cc:1});if(s?.barrage)out.push({key:v.id+':barrage',cone:1,x:v.x,y:v.y,a:s.barrage.a,len:C.heroParams.wheelgunner.R.range,at:T,big:1});if(s?.ring)out.push({key:v.id+':ring',x:v.x,y:v.y,r:C.heroParams.crimsonbell.R.radius,at:s.ring.next,big:1});return out},
  draw:null};
 if(window.createHeroesV22Fx)m.v22.draw=createHeroesV22Fx(m,env,DEF);
};
})();
