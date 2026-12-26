/* 十名端游英雄：阿卡丽、劫、卡特琳娜、泰隆、艾克、菲兹、薇恩、金克丝、凯特琳、伊泽瑞尔。
 * 机制、伤害、冷却、消耗、前后摇取端游 26.24 的数值；技能距离、宽度、弹速、位移速度按联盟技能比例 lolSkillScale（函数 k，见 config-v9.js），时间不变；
 * 普攻射程加成、移速和全图大招的弹速用地图比例 ×0.65（函数 g）。
 * 普攻 attack=[端游攻击距离, 前摇占比, 弹速, 攻速对前摇的影响]。造型、图标、说明文字均为本作自绘自写。
 * 阿卡丽的烟雾和移速一样按地图比例算（函数 g），走过烟雾要的时间就和端游相同；端游每团烟初速 150、阻力 0.5、半径 205，从 350 散开，5 秒后外半径约 625，按这个取。
 * 光圈按用户要求以敌方英雄为中心，半径等于寒影末端开始的距离（端游 500-120）。
 * 端游没有公布、按手感取的值：艾克 E 的翻滚速度 1150、菲兹 Q 的突进速度 1400、菲兹 E 起跳时间 0.25 秒、嚼火者手雷的间距 150。 */
(()=>{'use strict';
const TAU=Math.PI*2,rad=v=>v*Math.PI/180,SCALE=window.GAME_CONFIG?.lolSkillScale??.65,k=v=>+(v*SCALE).toFixed(3),g=v=>+(v*.65).toFixed(3);
const DEF={
// ───────────────────────── 刺客 ─────────────────────────
akali:{name:'阿卡丽',title:'离群之刺',role:'近战刺客',kind:'ASSASSIN',res:'ENERGY',color:'#3ecf8e',tag:'出圈强化普攻 · 烟雾隐身 · 两段突进收割',magic:true,hit:'blade',
 stats:[600,119,0,0,62,3.3,23,4.7,37,2.05,.625,.032,9,.9,0,0,224,0],attack:[125,.139],
 P:{ring:k(500-120),ring_duration:4,speed:[.3,.4,.5,.6],speed_duration:2,window:4,range:g(125),damage:[35,38,41,44,47,50,53,62,71,80,89,98,107,122,137,152,167,182],bonus_ad_ratio:.6,ap_ratio:.55},
 Q:{energy_cost:[110,100,90,80,70],cooldown:[1.5,1.5,1.5,1.5,1.5],range:k(500),tip:k(120),cone:rad(40),damage:[45,70,95,120,145],ad_ratio:.65,ap_ratio:.6,slow:.5,slow_duration:.5,cast:[.25,.225,.2,.175]},
 W:{energy_cost:[0,0,0,0,0],cooldown:[20,19,18,17,16],throw:k(250),radius:g(350),radius_max:g(625),smoke:g(491),grow:5,drag:.5,duration:[5,5.5,6,6.5,7],restore:100,restore_time:.4,extra_energy:100,speed:[.3,.35,.4,.45,.5],speed_duration:2,reveal:[1,.9,.825,.725,.625],relock:.35},
 E:{energy_cost:[30,30,30,30,30],cooldown:[16,14.5,13,11.5,10],range:k(825),width:k(120),speed:k(1800),flip:k(400),flip_time:.3,damage:[21,42,63,84,105],ad_ratio:.3,ap_ratio:.33,mark:3,dash_speed:k(1500),recast_damage:[49,98,147,196,245],recast_ad_ratio:.7,recast_ap_ratio:.77},
 R:{energy_cost:[0,0,0],cooldown:[120,90,60],range:k(675),dash:k(750),past:k(150),dash_max:k(900),dash_speed:k(1500),width:k(220),damage:[110,220,330],bonus_ad_ratio:.5,ap_ratio:.3,delay:2.5,window:10,range2:k(800),dash_speed2:k(3000),damage2:[70,140,210],ap_ratio2:.3,missing_bonus:2,missing_cap:.7},
 passive:['潜龙印','技能命中英雄后走出光圈，下次普攻强化。'],
 skills:[['寒影','苦','direction',{range:'range',cone:'cone',windup:.1875}],['霞阵','霞','direction',{range:'throw',radius:'radius'}],['隼舞','隼','direction',{range:'range',width:'width',windup:.25}],['表里杀缭乱','缭','unit',{range:'range',heroOnly:true,windup:.25}]],dashes:[2,3]},
zed:{name:'劫',title:'影流之主',role:'近战刺客',kind:'ASSASSIN',res:'ENERGY',color:'#e0483c',tag:'影子复制技能 · 换位 · 死亡印记引爆',hit:'blade',
 stats:[654,99,0,0,63,3.4,32,4.7,29,2.05,.651,.033,7,.65,0,0,224,0],attack:[125,.19759],
 P:{below:.5,damage:[.05,.075,.1],levels:[1,7,17],cooldown:10,monster:.75,cap:175},
 Q:{energy_cost:[75,70,65,60,55],cooldown:[6,6,6,6,6],range:k(925),width:k(100),speed:k(1700),damage:[80,120,160,200,240],bonus_ad_ratio:1,falloff:.6},
 W:{energy_cost:[40,35,30,25,20],cooldown:[20,19,18,17,16],range:k(650),range_min:k(325),speed:k(2500),duration:5.25,swap_range:k(2000),restore:[30,35,40,45,50]},
 E:{energy_cost:[40,40,40,40,40],cooldown:[5,4.5,4,3.5,3],radius:k(315),shadow_radius:k(290),damage:[70,92.5,115,137.5,160],bonus_ad_ratio:.7,slow:[.2,.25,.3,.35,.4],slow_duration:1.5,double:1.5,refund:3},
 R:{energy_cost:[0,0,0],cooldown:[120,110,100],range:k(625),vanish:.6,dash_time:.35,past:k(125),lose:k(1950),mark:3,ad_ratio:1,stored:[.25,.4,.55],shadow:9,swap_delay:.5,swap_end:1.25},
 passive:['灭魂劫','普攻半血以下的敌人时附加魔法伤害。'],
 skills:[['诸刃','刃','direction',{range:'range',width:'width',windup:.25}],['分身','影','area',{range:'range'}],['鬼斩','斩','self',{radius:'radius'}],['瞬狱影杀阵','狱','unit',{range:'range',heroOnly:true}]],dashes:[3]},
katarina:{name:'卡特琳娜',title:'不祥之刃',role:'近战刺客',kind:'ASSASSIN',res:'NONE',color:'#e8344e',tag:'捡匕首 · 瞬步刷新 · 参与击杀重置技能',magic:true,hit:'blade',
 stats:[672,108,0,0,58,3.2,32,4.7,32,2.05,.658,.0274,7.5,.7,0,0,218,0],attack:[125,.15],
 P:{refund:15,window:3,pickup:k(150),radius:k(340),stay:4,damage:[68,72,77,82,89,96,103,112,121,131,142,154,166,180,194,208,224,240],bonus_ad_ratio:.6,ap_ratio:[.7,.8,.9,1],reset:[.78,.84,.9,.96]},
 Q:{cooldown:[11,10,9,8,7],range:k(625),bounce:k(450),bounces:2,bounce_time:.15,speed:k(1600),damage:[80,115,150,185,220],ap_ratio:.4,land:1.023,offset:k(350)},
 W:{cooldown:[15,14,13,12,11],land:1.25,speed:[.5,.6,.7,.8,.9]},
 E:{cooldown:[12,11,10,9,8],range:k(725),snap:k(150),radius:k(225),damage:[20,30,40,50,60],ad_ratio:.4,ap_ratio:.25},
 R:{cooldown:[75,60,45],radius:k(550),need:k(500),duration:2.5,interval:.166,targets:3,speed:k(2400),ad_part:.16,as_scale:3.125,damage:[25,37.5,50],ap_ratio:.19,on_hit:[.25,.3,.35],grievous:.4,grievous_duration:3},
 passive:['贪婪','参与击杀减少全部冷却；捡起匕首斩击周围敌人。'],
 skills:[['弹射之刃','弹','unit',{range:'range',windup:.25}],['伺机待发','伺','self',{}],['瞬步','瞬','area',{range:'range',radius:'radius',windup:.15}],['死亡莲华','莲','self',{radius:'radius'}]],dashes:[2]},
talon:{name:'泰隆',title:'刀锋之影',role:'近战刺客',kind:'ASSASSIN',res:'MANA',color:'#5b7bd6',tag:'三层伤口流血 · 翻墙 · 隐身回收刀阵',hit:'blade',
 stats:[658,109,400,37,68,3.1,30,4.7,36,2.05,.625,.029,8.5,.75,7.6,.8,218,0],attack:[125,.12375],
 P:{max:3,duration:6,damage:[80,280],bonus_ad_ratio:2.1,bleed:2,tick:.25},
 Q:{cooldown:[8,7.5,7,6.5,6],mana:40,range:k(575),melee:190,dash_speed:k(1400),damage:[65,85,105,125,145],bonus_ad_ratio:1,crit:1.5,crit_ie:.3,range_bonus:k(75),range_window:1,heal:[9,55],refund:.5},
 W:{cooldown:[9,8.5,8,7.5,7],mana:[50,55,60,65,70],range:k(900),cone:rad(22),blades:3,width:k(150),speed:k(2571),speed_back:k(3000),linger:.7,damage:[50,60,70,80,90],bonus_ad_ratio:.4,damage_back:[60,90,120,150,180],bonus_ad_back:.9,slow:[.4,.45,.5,.55,.6],slow_duration:1},
 E:{cooldown:[2,2,2,2,2],range:k(725),reach:k(200),leap:k(800),wall_cooldown:[160,135,110,85,60]},
 R:{cooldown:[100,80,60],mana:100,radius:k(550),blades:12,width:k(280),speed_out:k(2400),speed_back:k(4000),damage:[90,135,180],bonus_ad_ratio:1,stealth:2.5,ready:1,speed_bonus:[.4,.55,.7]},
 passive:['刀锋之末','技能叠满三层伤口后，普攻使目标流血。'],
 skills:[['诺克萨斯式外交','突','unit',{range:'range'}],['斩草除根','根','direction',{range:'range',cone:'cone',windup:.25}],['刺客之道','道','direction',{range:'range',width:44}],['暗影突袭','袭','self',{radius:'radius'}]],dashes:[0,2]},
ekko:{name:'艾克',title:'时间刺客',role:'近战法刺',kind:'ASSASSIN',res:'MANA',color:'#46d6c8',tag:'三击共振 · 时空力场眩晕 · 倒流四秒',magic:true,hit:'magic',
 stats:[655,99,280,60,58,3,32,4.2,32,2.05,.688,.033,8,.9,7,.8,221,0],asRatio:.625,attack:[125,.1625],
 P:{hits:3,window:4,immune:4,damage:[30,40,50,60,70,80,85,90,95,100,105,110,115,120,125,130,135,140],ap_ratio:.8,monster:2.7,speed:[.5,.6,.7,.8],speed_duration:[2,2.5,3]},
 Q:{cooldown:[9,8.5,8,7.5,7],mana:[40,50,60,70,80],range:k(700),width:k(120),speed:k(1650),damage:[80,95,110,125,140],ap_ratio:.3,field_time:1.75,field_travel:k(190),field_radius:[k(160),k(210)],slow:[.4,.45,.5,.55,.6],width_back:k(200),speed_back:k(2300),damage_back:[40,65,90,115,140],ap_back:.7},
 W:{cooldown:[22,20,18,16,14],mana:[30,35,40,45,50],range:k(1600),radius:k(375),show:1.75,delay:3,duration:1.5,slow:.4,stun:2.25,shield:[100,120,140,160,180],shield_ap:1.5,shield_duration:2,below:.3,missing:.03,missing_ap:.0003,min:15,cap:150},
 E:{cooldown:[9,8.5,8,7.5,7],mana:[40,45,50,55,60],range:k(325),range_max:k(550),dash_speed:k(1150),window:3,attack_range:k(300),gap:k(125),cast:.25,damage:[50,75,100,125,150],ap_ratio:.4},
 R:{cooldown:[110,80,50],mana:100,radius:k(375),back:4,cast:.5,travel:.5,damage:[200,350,500],ap_ratio:1.75,heal:[100,150,200],heal_ap:.6,heal_scale:3},
 passive:['Z型驱动共振','第三次命中同一敌人造成额外伤害并加速。'],
 skills:[['时间卷曲器','卷','direction',{range:'range',width:'width',windup:.25}],['时光交错','错','area',{range:'range',radius:'radius',windup:.25}],['相位俯冲','冲','direction',{range:'range',width:44}],['时空断裂','裂','self',{radius:'radius'}]],dashes:[2,3]},
fizz:{name:'菲兹',title:'潮汐海灵',role:'近战法刺',kind:'ASSASSIN',res:'MANA',color:'#4aa8ff',tag:'穿身突刺 · 古灵精怪不可选取 · 巨鲨',magic:true,hit:'magic',
 stats:[640,106,317,52,58,3,26,4.6,32,2.05,.658,.031,8,.7,6,.8,218,0],attack:[175,.203],
 P:{flat:4,flat_monster:14,ap_ratio:.01,max:.5},
 Q:{cooldown:[8,7.5,7,6.5,6],mana:50,range:k(550),dash_speed:k(1400),leash:k(200),damage:[10,25,40,55,70],ap_ratio:.55,physical:1},
 W:{cooldown:[7,6,5,4,3],mana:[30,40,50,60,70],bleed:[30,45,60,75,90],bleed_ap:.25,bleed_time:3,tick:.5,window:4,range:g(50),damage:[50,75,100,125,150],ap_ratio:.45,structure:.5,monster:90,kill_cooldown:1,after:5,on_hit:[20,25,30,35,40],on_hit_ap:.3},
 E:{cooldown:[16,14,12,10,8],mana:[75,80,85,90,95],range:k(400),jump:.25,perch:.75,recast:.15,hop:.5,hop_speed:.5,radius:k(375),damage:[80,130,180,230,280],ap_ratio:.95,slow:[.4,.45,.5,.55,.6],slow_duration:2,range2:k(300),range2_min:k(75),radius2:k(225),jump2:.3},
 R:{cooldown:[120,100,80],mana:100,range:k(1300),width:k(150),speed:k(1300),delay:2,near:k(455),far:k(910),damage:[180,300,420],ap_ratio:.6,mult:[1,1.25,1.5],slow:[.4,.6,.8],radius:[k(200),k(325),k(450)],knock:[k(150),k(250),k(350)],airborne:1,slow_duration:2},
 passive:['伶俐斗士','每次受到的伤害减少固定数值，最多减半。'],
 skills:[['淘气打击','淘','unit',{range:'range'}],['海石三叉戟','戟','self',{}],['古灵精怪','灵','area',{range:'range',radius:'radius'}],['巨鲨强袭','鲨','area',{range:'range',radius:k(450),windup:.25}]],dashes:[0,2]},
// ───────────────────────── 射手 ─────────────────────────
vayne:{name:'薇恩',title:'暗夜猎手',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#b04a6a',tag:'三环真实伤害 · 翻滚 · 撞墙眩晕',ranged:true,hit:'arrow',
 stats:[580,98,232,35,60,2.35,23,4.6,33,1.1,.658,.028,5.5,.4,7,.4,214.5,0],asRatio:.67,attack:[550,.17544,2000],
 P:{sight:k(2000),speed:g(30),speed_ult:g(90)},
 Q:{cooldown:[8,7,6,5,4],mana:30,range:k(300),speed_base:k(500),window:3,ad_ratio:[.85,.95,1.05,1.15,1.25],ap_ratio:.5},
 W:{cooldown:[0,0,0,0,0],hits:3,window:3.5,percent:[.04,.055,.07,.085,.1],min:[40,55,70,85,100],cap:[140,155,170,185,200]},
 E:{cooldown:[20,18,16,14,12],mana:90,range:k(550),speed:k(2200),push:k(475),push_speed:k(2000),damage:[50,85,120,155,190],bonus_ad_ratio:.5,wall_damage:[75,127.5,180,232.5,285],wall_bonus_ad:.75,stun:1.5},
 R:{cooldown:[100,85,70],mana:80,duration:[8,10,12],attack:[35,50,65],q_cooldown:[.3,.4,.5],stealth:1,extend:4,window:3},
 passive:['暗夜猎手','朝附近的敌方英雄移动时加速。'],
 skills:[['闪避突袭','翻','direction',{range:'range',width:44}],['圣银弩箭','银','self',{type:'true'}],['恶魔审判','审','unit',{range:'range',windup:.25}],['终极时刻','终','self',{}]],dashes:[0]},
jinx:{name:'金克丝',title:'暴走萝莉',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#ff5fa8',tag:'机枪火箭切换 · 击杀狂奔 · 全图飞弹',ranged:true,hit:'shot',
 stats:[610,105,260,50,59,3,26,4.2,33,1.1,.625,.01,3.75,.5,6.7,1,211,0],attack:[525,.16875,2750],
 P:{window:3,speed:1.75,duration:6,attack_speed:.25,max:5},
 Q:{cooldown:[.9,.9,.9,.9,.9],stack:[.15,.275,.4,.525,.65],stacks:3,window:2.5,rocket_mana:20,rocket_ratio:1.1,splash:k(250),range_bonus:[g(100),g(125),g(150),g(175),g(200)],rocket_as:.1,rocket_speed:g(2000)},
 W:{cooldown:[8,7,6,5,4],mana:[40,45,50,55,60],range:k(1500),width:k(120),speed:k(3300),cast:[.6,.4],cast_as:2.5,damage:[10,60,110,160,210],ad_ratio:1.4,slow:[.4,.5,.6,.7,.8],slow_duration:2},
 E:{cooldown:[24,20.5,17,13.5,10],mana:90,range:k(925),count:3,gap:k(150),land:.4,arm:.5,life:5,trigger:k(115),radius:k(225),damage:[90,140,190,240,290],ap_ratio:1,root:1.5},
 R:{cooldown:[85,65,45],mana:100,range:7000,width:k(280),speed:g(1700),speed_far:g(2200),far:g(1350),radius:k(400),damage:[200,350,500],bonus_ad_ratio:1.2,start:.1,ramp:g(1500),missing:[.25,.3,.35],splash:.8},
 passive:['罪恶快感','参与击杀英雄或摧毁建筑后狂奔并提高攻速。'],
 skills:[['枪炮交响曲！','枪','self',{fixedCd:true}],['震荡电磁波！','震','direction',{range:'range',width:'width',windup:.6}],['嚼火者手雷！','嚼','area',{range:'range',radius:'radius'}],['超究极死神飞弹！','飞','direction',{range:'range',width:'width',windup:.6}]],dashes:[]},
caitlyn:{name:'凯特琳',title:'皮城女警',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#8a6cff',tag:'爆头 · 捕兽夹 · 超远狙击',ranged:true,hit:'arrow',
 stats:[580,107,315,40,62,3.8,27,4.7,33,1.1,.681,.04,3.5,.55,7.4,.7,211,0],asRatio:.625,attack:[650,.17708,2500],
 P:{every:5,every_brush:4,damage:[.6,.7,.8],levels:[1,7,13],minion:1.1,crit:.8,crit_ie:.24,range:k(1300),window:1.8},
 Q:{cooldown:[10,9,8,7,6],mana:[55,60,65,70,75],range:k(1300),width:k(120),width2:k(180),speed:k(2200),damage:[50,95,140,185,230],ad_ratio:[1.25,1.45,1.65,1.85,2.05],falloff:.6},
 W:{cooldown:[.5,.5,.5,.5,.5],mana:20,charges:[3,3,4,4,5],recharge:[26,22,18,14,10],range:k(800),radius:32,arm:1,life:[30,35,40,45,50],root:1.5,reveal:3,immune:3,damage:[35,80,125,170,215],bonus_ad_ratio:.3},
 E:{cooldown:[16,14,12,10,8],mana:75,range:k(800),width:k(140),speed:k(1600),recoil:k(390),recoil_speed:k(1000),damage:[80,130,180,230,280],ap_ratio:.8,slow:.5,slow_duration:1},
 R:{cooldown:[90,90,90],mana:100,range:k(3500),channel:1,speed:k(3200),width:k(80),damage:[300,475,650],bonus_ad_ratio:1,crit:.3,crit_ie:.09,cancel_cooldown:5},
 passive:['爆头','每隔几次普攻打出一发爆头，陷阱和绳网也会触发。'],
 skills:[['和平使者','和','direction',{range:'range',width:'width',windup:.625}],['约德尔诱捕器','夹','area',{range:'range',radius:'radius',windup:.25,type:'physical',fixedCd:true}],['90口径绳网','网','direction',{range:'range',width:'width',windup:.15,type:'magic'}],['让子弹飞','狙','unit',{range:'range',heroOnly:true,windup:.375}]],dashes:[2]},
ezreal:{name:'伊泽瑞尔',title:'探险家',role:'远程射手',kind:'MARKSMAN',res:'MANA',color:'#ffd34e',tag:'技能射击减冷却 · 闪现 · 全图弹幕',ranged:true,hit:'arrow',
 stats:[600,102,375,70,60,3.75,24,4.2,33,1.1,.625,.025,4,.65,8.5,1,211,0],attack:[550,.18839,2000],
 P:{max:5,duration:6,attack_speed:.1},
 Q:{cooldown:[5.5,5.25,5,4.75,4.5],mana:[28,31,34,37,40],range:k(1200),width:k(120),speed:k(2000),damage:[20,45,70,95,120],ad_ratio:1.3,ap_ratio:.4,refund:1.5},
 W:{cooldown:[8,8,8,8,8],mana:50,range:k(1200),width:k(160),speed:k(1700),mark:4,damage:[80,135,190,245,300],bonus_ad_ratio:1.15,ap_ratio:1,mana_refund:60},
 E:{cooldown:[26,23,20,17,14],mana:70,range:k(475),seek:k(750),speed:k(2000),damage:[80,130,180,230,280],bonus_ad_ratio:.6,ap_ratio:.75},
 R:{cooldown:[120,105,90],mana:100,range:7000,width:k(320),speed:g(2000),damage:[350,600,850],bonus_ad_ratio:1.1,ap_ratio:1.2,small_damage:[150,225,300],small_bonus_ad:1,small_ap:1.1},
 passive:['咒能高涨','技能每命中一个敌人提高攻速。'],
 skills:[['秘术射击','秘','direction',{range:'range',width:'width',windup:.25}],['精华跃动','华','direction',{range:'range',width:'width',windup:.25,type:'magic'}],['奥术跃迁','跃','area',{range:'range',windup:.25,type:'magic'}],['精准弹幕','幕','direction',{range:'range',width:'width',windup:1,type:'magic'}]],dashes:[2]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')if(d.res==='NONE')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'lol',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,Pr,rk,at,lvl,tier,S,rootOK,foe,foes,hero,bad,tad,power,missing,fx,anim,speed,rush,hidden,hide,reveal,strike,extra,onHit,dash,chase,follow,wallAhead,blink,zone,drop,shoot,proj,mine,clearUntarget}=K;
 const byLevel=(u,v)=>v[Math.min(v.length,Math.max(1,u.level||1))-1];
 const learned=(u,i)=>(u.skillRanks?.[i]||0)>0;
 const ap=u=>u.ap||0;
 const big=t=>hero(t)||t.epic||t.large||t.type==='monster'&&(t.maxHp||0)>=1200;
 const ie=u=>(u.critDamageBonus||0)>0;
 const untarget=(u,dur,key,i,e)=>core.apply(u,'UNTARGETABLE',dur,u,{abilityId:i,castId:e?.castId,tenacity:false,uniqueKey:key,refresh:true});
 const free=u=>rootOK(u)&&!u.displacement&&!(u.castWindup>0);
 const strength=u=>(u.speed||0)*(1+(u.boost>0?u.boostAmount||0:0));
 const heading=(u,s)=>{const x=u.x-(s.px??u.x),y=u.y-(s.py??u.y);s.px=u.x;s.py=u.y;return Math.hypot(x,y)>.05?Math.atan2(y,x):null};
 const near=(u,p,r)=>foes(u,p,r).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,p)-dist(b,p))[0];
 // ═════════════════ 阿卡丽 ═════════════════
 HERO.akali={
  transient:['dive'],
  ringOf:u=>S(u).ring?.until>now()?S(u).ring:null,
  smoke:u=>S(u).zones.find(z=>z.kind==='smoke'&&!z.done),
  // 烟雾先是一整团，再向外扩成一圈：开头散得快，越往后越慢
  smokeRadius(u,z){const w=Pr(u).W,far=t=>1-Math.exp(-w.drag*t);return w.radius+(w.radius_max-w.radius)*far(Math.min(w.grow,Math.max(0,now()-z.start)))/far(w.grow)},
  // 烟圈厚度固定，扩得比厚度还大时中间才慢慢空出来，最大时空隙半径约 87
  inSmoke(u,z,p,pad=0){const R=this.smokeRadius(u,z),d=dist(p,z);return d<=R+pad&&d>=R-Pr(u).W.smoke-pad},
  revealFor(u){const w=Pr(u).W;S(u).revealed=now()+tier(u,w.reveal,[1,7,10,13,16]);this.show(u);reveal(u)},
  // 在烟雾里隐身着：点燃也照不出来（端游的点燃没有真实视野）
  veiled:u=>!!S(u).veiled&&u.invisible>0,
  // 从烟雾里现身的时刻：敌人按住普攻、人机要过 relock 秒才会重新锁定（见 champion-mechanics.js 的 fresh）
  show(u){const s=S(u);if(s.veiled){s.veiled=false;s.shown=now()}},
  // 隐身的一刻，看不见她的敌方英雄丢掉手动锁定
  lose(u){for(const v of units())if(hero(v)&&v.team!==u.team&&(v.manualTarget===u||v.target===u)&&m.vanished(v,u)){if(v.manualTarget===u)v.manualTarget=null;if(v.target===u)v.target=null}},
  castStart(u,c){if(c.i!==1)this.revealFor(u)},
  // Q 在施法时间的 75% 命中，剩下 25% 仍算施法；W 烟雾立即放出，但有 0.25 秒施法时间，期间可以走
  windup(u,i,base){return i===0?tier(u,Pr(u).Q.cast)*.75:base},recovery(u,i,base){return i===0?tier(u,Pr(u).Q.cast)*.25:i===1?.25:base},
  moveWhileCasting:u=>!u.pendingCast&&u.castRecovery>0&&u.abilityState?.index===1,ignoreRange:(u,c)=>c.i===3,
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){anim(u,'throw',.3);fx(u,{kind:'fan',a,r:p.Q.range,cone:p.Q.cone,life:.3,style:'kunai'});for(const t of foes(u,u,p.Q.range))if(K.inCone(u,t,a,p.Q.range,p.Q.cone)&&strike(u,t,power(u,0,p.Q),0,e,'q')&&dist(u,t)>p.Q.range-p.Q.tip)m.slow(t,p.Q.slow,p.Q.slow_duration,u)}
   if(c.i===1){anim(u,'raise',.3);const old=this.smoke(u);if(old)drop(old);const q=polar(u,a,p.W.throw);zone(u,{kind:'smoke',x:q.x,y:q.y,r:p.W.radius,until:T+at(p.W.duration,u,1)});s.restore={left:p.W.restore,until:T+p.W.restore_time};rush(u,at(p.W.speed,u,1),p.W.speed_duration,'akali-w',1);m.recalc(u)}
   if(c.i===2){anim(u,'throw',.35);u.angle=a;shoot(u,c,{v22:'flip',radius:p.E.width/2,maxRange:p.E.range});dash(u,polar(u,a+Math.PI,p.E.flip),p.E.flip_time,2,{type:'LEAP'});u.angle=a}
   if(c.i===3){const t=c.p.target,ra=ang(u,t),len=Math.min(p.R.dash_max,Math.max(p.R.dash,dist(u,t)+p.R.past));s.r={ready:T+p.R.delay,until:T+p.R.window,start:T};anim(u,'spin',.4);u.angle=ra;fx(u,{kind:'trail',x:u.x,y:u.y,a:ra,len,big:1});dash(u,polar(u,ra,len),len/p.R.dash_speed,3,{type:'LEAP',sweep:{width:p.R.width,event:e,n:1}})}},
  recast(u,i,pt){const s=S(u),T=now(),p=Pr(u);
   if(i===2&&s.mark?.until>T){const M=s.mark,t=M.t;if(t&&(!alive(t)||t.untargetable>0)||!rootOK(u)||u.castWindup>0||u.displacement?.abilityId===2)return false;const e=m.event(u,2);s.mark=null;this.revealFor(u);anim(u,'lunge',.35);if(t){s.dive={t,event:e};fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,t),len:dist(u,t)});u.angle=ang(u,t);chase(u,t,p.E.dash_speed,2)}else{u.angle=ang(u,M);dash(u,{x:M.x,y:M.y},Math.max(.08,dist(u,M)/p.E.dash_speed),2,{type:'LEAP'})}return true}
   if(i===3&&s.r?.until>T){if(T<s.r.ready-EPS||!free(u))return false;const e=m.event(u,3),a=pt?ang(u,pt):u.angle;s.r=null;this.revealFor(u);anim(u,'lunge',.35);u.angle=a;fx(u,{kind:'trail',x:u.x,y:u.y,a,len:p.R.range2,big:1});dash(u,polar(u,a,p.R.range2),p.R.range2/p.R.dash_speed2,3,{type:'LEAP',sweep:{width:p.R.width,event:e,n:2}});return true}},
  swept(u,t,w){const r=Pr(u).R;if(w.n===1)return strike(u,t,power(u,3,r),3,w.event,'r1');const v=at(r.damage2,u,3)+r.ap_ratio2*ap(u);fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:80,life:.35});strike(u,t,v*(1+r.missing_bonus*Math.min(1,missing(t)/r.missing_cap)),3,w.event,'r2')},
  arrived(u,d){const s=S(u),p=Pr(u).E;if(d.abilityId===2&&s.dive){const {t,event}=s.dive;s.dive=null;if(foe(u,t)&&dist(u,t)<110){fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:66});strike(u,t,at(p.recast_damage,u,2)+p.recast_ad_ratio*tad(u,2)+p.recast_ap_ratio*ap(u),2,event,'e2');follow(u,t)}}},
  projectile(u,p,t){const q=Pr(u).E;if(!strike(u,t,power(u,2,q),2,p.event,'e1'))return;S(u).mark={t,until:now()+q.mark,start:now()};fx(u,{kind:'ring',x:t.x,y:t.y,r:34,life:.3})},
  expire(u,p){if(p.v22==='flip'&&p.smoke)S(u).mark={x:p.smoke.x,y:p.smoke.y,until:now()+Pr(u).E.mark,start:now()}},
  leave(u){const s=S(u),p=Pr(u).P,T=now();s.ring=null;s.kama={until:T+p.window,start:T};s.hunt=T+p.speed_duration;fx(u,{kind:'ring',x:u.x,y:u.y,r:46,life:.35})},
  landed(u,t,i){const s=S(u),p=Pr(u).P;if(!hero(t)||s.kama)return;if(dist(u,t)>p.ring)return this.leave(u);/* 命中时已经在圈外（超远 Q 的末端、E 后跳）直接算出圈 */s.ring={x:t.x,y:t.y,r:p.ring,start:now(),until:now()+p.ring_duration}},
  extraEnergy(u){return S(u).zones.some(z=>z.kind==='smoke'&&!z.done)?Pr(u).W.extra_energy:0},
  tick(u,dt){const s=S(u),T=now(),p=Pr(u),mv=heading(u,s),z=this.smoke(u),ring=s.ring;
   if(s.mark&&(s.mark.until<=T||s.mark.t&&!alive(s.mark.t)))s.mark=null;if(s.r&&s.r.until<=T)s.r=null;
   if(s.restore){const step=Math.min(s.restore.left,p.W.restore*dt/p.W.restore_time);s.restore.left-=step;u.energy=Math.min(u.maxEnergy,(u.energy||0)+step);if(s.restore.left<=EPS)s.restore=null}
   if(ring){if(ring.until<=T)s.ring=null;else if(dist(u,ring)>ring.r)this.leave(u)
    else if(T<ring.start+p.P.speed_duration&&mv!==null&&Math.cos(mv-ang(ring,u))>0)speed(u,tier(u,p.P.speed),.12,'akali-p')}
   if(s.kama&&s.kama.until<=T&&!u.pendingAttack?.snapshot?.v22KamaMove)s.kama=null;/* 已经起手的这一下不会因为到时间而落空 */
   if(s.hunt>T&&units().some(t=>foe(u,t)&&hero(t)&&dist(u,t)<650&&Math.cos((mv??u.angle)-ang(u,t))>0))speed(u,tier(u,p.P.speed),.12,'akali-p');
   for(const b of mine(u,'flip'))if(z&&this.inSmoke(u,z,b))b.smoke={x:b.x,y:b.y};
   if(z){z.r=this.smokeRadius(u,z);if(z.until<=T){drop(z);m.recalc(u)}}
   const inside=!!z&&!z.done&&!u.displacement&&this.inSmoke(u,z,u);
   if(inside&&T>=(s.revealed||0)){if(!hidden(u))hide(u,Math.max(.05,z.until-T),1);const was=s.veiled;s.veiled=hidden(u);if(s.veiled&&!was)this.lose(u)}else if(s.veiled){this.show(u);reveal(u)}},
  // 强化普攻的动作（端游）：目标在平时的攻击距离以外横着扫过去，在以内从下往上撩
  kamaMove:(u,t)=>dist(u,t)>m.attackRange(u)-Pr(u).P.range+(t.radius||15)?'sweep':'rise',
  attackStart(u,t,p){this.revealFor(u);const s=S(u);if(!s.kama)return;p.locked=true;if(foe(u,t)){p.v22KamaMove=this.kamaMove(u,t);s.swing={kind:p.v22KamaMove,start:now(),a:ang(u,t)}}},
  attackPacket(u,t,p){if(S(u).kama&&foe(u,t)){S(u).kama=null;p.v22Kama=p.v22KamaMove||this.kamaMove(u,t);fx(u,{kind:p.v22Kama,x:u.x,y:u.y,a:ang(u,t),r:Math.max(70,dist(u,t)+(t.radius||20)*.5),life:.34})}},
  bonusRange:u=>S(u).kama?Pr(u).P.range:0,
  attackHit(u,t,p){if(!p?.v22Kama)return;const q=Pr(u).P;fx(u,{kind:'kamaHit',x:t.x,y:t.y,a:ang(u,t),r:58,style:p.v22Kama,life:.3});extra(u,t,byLevel(u,q.damage)+q.bonus_ad_ratio*bad(u)+q.ap_ratio*ap(u),'magic','kama',p.event)},
  ready(u,i){const s=S(u),T=now();return i===2&&s.mark?.until>T?0:i===3&&s.r?.until>T?Math.max(0,s.r.ready-T):undefined},
  ult:u=>!!S(u).r||u.displacement?.abilityId===3,recastR:u=>S(u).r?.until>now(),window:u=>S(u).r
 };
 // ═════════════════ 劫 ═════════════════
 HERO.zed={
  busy:u=>!!S(u).vanish,
  shadows:(u,all)=>S(u).zones.filter(z=>z.kind==='shadow'&&!z.done&&(all||z.landed)),
  // 影子落位前收到的技能，等落位后再放
  mimic(u,z,job){if(z.landed)job(z);else(z.queue??=[]).push(job)},
  instantCast:(u,i)=>(i===1||i===2)&&u.castWindup>0&&!S(u).vanish,
  throwStar(u,from,to,e,key){const q=Pr(u).Q,a=dist(from,to)>4?ang(from,to):u.angle;proj(u,{x:from.x,y:from.y,dx:Math.cos(a),dy:Math.sin(a),index:0,event:e,speed:q.speed,radius:q.width/2,maxRange:q.range,pierce:true,v22:'star',from:key,n:0})},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){const to={x:c.p.x,y:c.p.y};anim(u,'throw',.3);if(dist(u,to)>4)u.angle=ang(u,to);this.throwStar(u,u,to,e,'self');for(const z of this.shadows(u,true))this.mimic(u,z,v=>{v.act={kind:'throw',at:now(),a:ang(v,to)};this.throwStar(u,v,to,e,'s'+v.id)})}
   if(c.i===1){for(const z of this.shadows(u,true))if(z.i===1)drop(z);const d=Math.max(p.W.range_min,Math.min(p.W.range,dist(u,c.p))),to=core.safePoint(u,polar(u,c.angle,d),22,{crossWalls:true}),fly=Math.max(.05,dist(u,to)/p.W.speed);anim(u,'cast',.25);zone(u,{kind:'shadow',i:1,x:u.x,y:u.y,x0:u.x,y0:u.y,tx:to.x,ty:to.y,a:c.angle,land:T+fly,until:T+fly+p.W.duration});s.w={start:T,until:T+fly+p.W.duration}}
   if(c.i===2){anim(u,'spin',.35);fx(u,{kind:'arc',a:u.angle,r:p.E.radius,cone:TAU,life:.3});const hit={},mult=[0,1,p.E.double];const slash=(from,r,own)=>{for(const t of foes(u,from,r)){const h=hit[t.id]??={n:0,s:0};h.n++;if(!own)h.s++;if(strike(u,t,power(u,2,p.E),2,e,'e')){if(own&&hero(t)&&u.cd[1]>0)u.cd[1]=Math.max(0,u.cd[1]-p.E.refund)}else if(own&&hero(t)&&u.cd[1]>0&&h.n>1)u.cd[1]=Math.max(0,u.cd[1]-p.E.refund);if(h.s)m.slow(t,at(p.E.slow,u,2)*mult[Math.min(2,h.n)],p.E.slow_duration,u);if(h.n>1)this.echo(u,t,e)}};
    slash(u,p.E.radius,true);for(const z of this.shadows(u,true))this.mimic(u,z,v=>{v.act={kind:'spin',at:now(),a:v.a};fx(u,{kind:'arc',x:v.x,y:v.y,a:v.a,r:p.E.shadow_radius,cone:TAU,life:.3});slash(v,p.E.shadow_radius,false)})}
   if(c.i===3){const t=c.p.target;zone(u,{kind:'shadow',i:3,x:u.x,y:u.y,a:u.angle,landed:true,until:T+p.R.shadow});s.vanish={t,event:e,start:T,at:T+p.R.vanish,x:u.x,y:u.y};untarget(u,p.R.vanish+p.R.dash_time+.2,'zed-r',3,e);anim(u,'fade',p.R.vanish);fx(u,{kind:'puff',x:u.x,y:u.y,r:60,life:.4});fx(u,{kind:'mark',x:t.x,y:t.y,r:60,life:p.R.vanish+p.R.dash_time,follow:t.id})}},
  // 本体和影子（或两个影子）的同一次技能打中同一目标：回复能量，一次施放只算一次
  echo(u,t,e){if(e.v22Echo)return;e.v22Echo=true;u.energy=Math.min(u.maxEnergy||0,(u.energy||0)+at(Pr(u).W.restore,u,1))},
  projectile(u,p,t){const q=Pr(u).Q,n=p.n++;if(strike(u,t,power(u,0,q)*(n?q.falloff:1),0,p.event,'q-'+p.from)){const k=(p.event.v22Hits??={})[t.id]=(p.event.v22Hits[t.id]||0)+1;if(k>1)this.echo(u,t,p.event)}},
  swap(u,z){const to={x:z.x,y:z.y},from={x:u.x,y:u.y};if(!blink(u,to,z.i))return false;z.x=from.x;z.y=from.y;fx(u,{kind:'puff',x:from.x,y:from.y,r:50});fx(u,{kind:'puff',x:to.x,y:to.y,r:50});z.used=true;return true},
  recast(u,i){const s=S(u),T=now(),p=Pr(u);
   if(i===1){const z=this.shadows(u,true).find(z=>z.i===1&&!z.used);if(!z||!s.w)return;if(s.vanish||!rootOK(u))return false;if(!z.landed){s.swapQueued=true;return true}if(dist(u,z)>p.W.swap_range)return false;return this.swap(u,z)}
   if(i===3){const w=this.window(u);if(!w)return;if(T<w.ready-EPS||s.vanish||!free(u))return false;return this.swap(u,w.z)}},
  // R 的影子：现身 0.5 秒后可以换位，影子消失前 1.25 秒失效
  window(u){const s=S(u),r=C.heroParams.zed.R,z=s.zones.find(z=>z.kind==='shadow'&&z.i===3&&!z.done&&!z.used);if(!z)return null;const until=z.until-r.swap_end;return until>now()?{z,start:z.start,ready:z.start+r.vanish+r.dash_time+r.swap_delay,until}:null},
  recastR(u){return !!this.window(u)},
  tick(u){const s=S(u),T=now(),p=Pr(u);
   for(const z of s.zones){if(z.kind!=='shadow'||z.done)continue;if(!z.landed){const f=Math.min(1,(T-z.start)/Math.max(.001,z.land-z.start));z.x=z.x0+(z.tx-z.x0)*f;z.y=z.y0+(z.ty-z.y0)*f;if(f>=1-EPS){z.landed=true;for(const job of z.queue||[])job(z);z.queue=null;if(s.swapQueued){s.swapQueued=false;if(!s.vanish&&rootOK(u))this.swap(u,z)}}}if(z.until<=T){drop(z);fx(u,{kind:'puff',x:z.x,y:z.y,r:40});if(z.i===1)s.w=null}}
   const v=s.vanish;if(v){const t=v.t;if(!v.dash&&T>=v.at-EPS){if(!alive(t)||dist(u,t)>p.R.lose){s.vanish=null;clearUntarget(u,'zed-r');u.cd[3]=.5;for(const z of s.zones)if(z.i===3)drop(z);return}v.dash=true;v.from={x:u.x,y:u.y};v.end=T+p.R.dash_time;fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,t),len:dist(u,t)+p.R.past,big:1})}
    if(v.dash){const a=ang(v.from,t),to=core.safePoint(t,polar(t,a,p.R.past),22,{crossWalls:true}),f=Math.min(1,1-(v.end-T)/p.R.dash_time);u.x=v.from.x+(to.x-v.from.x)*f;u.y=v.from.y+(to.y-v.from.y)*f;u.angle=ang(u,t);core.spatial.update(u);
     if(f>=1-EPS||!alive(t)){s.vanish=null;clearUntarget(u,'zed-r');const safe=core.safePoint(v.from,u,22,{crossWalls:true});u.x=safe.x;u.y=safe.y;core.spatial.update(u);if(alive(t)&&!(t.untargetable>0)&&!m.itemEffects?.blockAbility?.(u,t,{event:v.event,abilityId:3})){this.brand(u,t,v.event,p.R);core.emit('AbilityHit',u,t,{castId:v.event.castId,abilityId:3});fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:90,life:.4});follow(u,t)}}}}
   if(s.doom&&s.doom.done)s.doom=null},
  // 死亡印记挂在目标身上（t.zedDoom），由世界时钟引爆：劫中途死了，时间一到照样炸
  brand(u,t,e,r){const T=now(),d={source:u,t,life:t._life||0,event:e,start:T,until:T+r.mark,stored:0,ad:r.ad_ratio,rate:at(r.stored,u,3),loan:m.chainbreaker?.inRole?.(u)||null};S(u).doom=d;(t.zedDoom=(t.zedDoom||[]).filter(q=>q.source!==u)).push(d)},
  pop(d){const u=d.source,t=d.t,go=()=>{fx(u,{kind:'boom',x:t.x,y:t.y,r:90,life:.5,big:1});if(m.deal(t,d.ad*tad(u,3)+d.rate*d.stored,u,'physical',{event:d.event,once:true,hitIndex:'pop',abilityId:3,attached:true}))core.emit('AbilityHit',u,t,{castId:d.event?.castId,abilityId:3})};d.loan&&m.chainbreaker?m.chainbreaker.run(u,d.loan,go):go()},
  world(){for(const t of units()){if(!t.zedDoom?.length)continue;for(const d of t.zedDoom){if(!alive(t)||(t._life||0)!==d.life){d.done=true;continue}if(now()<d.until-EPS||m.temporal?.isFrozen(d.source))continue;d.done=true;this.pop(d)}t.zedDoom=t.zedDoom.filter(d=>!d.done);if(!t.zedDoom.length)delete t.zedDoom}},
  attackPacket(u,t,p){p.v22Low=foe(u,t)&&t.hp<t.maxHp*Pr(u).P.below},
  attackHit(u,t,p){const q=Pr(u).P;if(!p?.v22Low||!foe(u,t)||(t.zedWeak?.[u.id]||0)>now())return;(t.zedWeak??={})[u.id]=now()+q.cooldown;let v=tier(u,q.damage,q.levels)*t.maxHp;if(t.type==='monster')v=Math.min(q.cap,v*q.monster);fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle+.8,r:56});extra(u,t,v,'magic','weak',p.event)},
  ready(u,i){const s=S(u),T=now();if(i===1&&this.shadows(u,true).some(z=>z.i===1&&!z.used))return 0;if(i===3){const w=this.window(u);if(w)return Math.max(0,w.ready-T)}return undefined},
  canMove:u=>!S(u).vanish,ult(u){const s=S(u);return !!(s.vanish||s.doom||this.window(u))}
 };
 core.on('DamageApplied',e=>{if(e.damageType==='true')return;const d=units().find(v=>v.id===e.targetId)?.zedDoom?.find(d=>d.source.id===e.sourceId);if(d&&now()<d.until)d.stored+=e.rawAmount||0});
 // ═════════════════ 卡特琳娜 ═════════════════
 HERO.katarina={
  takedownWindow:3,castable:()=>true,busy:u=>!!S(u).lotus,
  daggers:u=>S(u).zones.filter(z=>z.kind==='dagger'&&!z.done),
  plant(u,x,y,land,from){const p=Pr(u).P,q=core.safePoint(from||u,{x,y},14,{crossWalls:true});zone(u,{kind:'dagger',x:q.x,y:q.y,x0:from?.x??u.x,y0:from?.y??u.y,r:p.radius,at:now()+land,until:now()+land+p.stay})},
  // 瞬步的落脚对象：离瞄准点最近的匕首，其次英雄，再次其他单位（友军也可以）
  anchor(u,p){const e=Pr(u).E,aim={x:p?.x??u.x,y:p?.y??u.y},ok=v=>dist(u,v)<=e.range+e.snap,score=(v,rank)=>dist(v,aim)+rank*60,list=[];
   for(const z of this.daggers(u))if(ok(z))list.push([score(z,0),z,null]);for(const t of units())if(t!==u&&alive(t)&&!t.tentacle&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&(t.team===u.team||env.canTarget(u,t))&&ok(t))list.push([score(t,hero(t)?1:2),t,t]);
   list.sort((a,b)=>a[0]-b[0]);const b=list[0];return b&&dist(b[1],aim)<=e.range?{at:b[1],unit:b[2]}:null},
  validate(u,i,p){if(i===2&&!this.anchor(u,p)){if(u.player)env.toast?.('瞬步需要附近有单位或匕首');return false}if(i===3&&!S(u).lotus&&!foes(u,u,Pr(u).R.need).some(hero)){if(u.player)env.toast?.('附近没有敌方英雄');return false}},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);if(c.i!==3)s.lotus=null;
   if(c.i===0){anim(u,'throw',.3);this.toss(u,c.p.target,e,{from:u,left:p.Q.bounces,seen:{},first:1})}
   if(c.i===1){anim(u,'raise',.3);this.plant(u,u.x,u.y,p.W.land,u);rush(u,at(p.W.speed,u,1),p.W.land,'kat-w',1)}
   if(c.i===2){const A=this.anchor(u,c.p);if(!A)return;const o=A.at,to=A.unit?polar(o,dist(o,c.p)>12?ang(o,c.p):ang(u,o),Math.min(p.E.snap,Math.max(46,dist(o,c.p)))):dist(o,c.p)>p.E.snap*.5?polar(o,ang(o,c.p),p.E.snap*.5):o;
    fx(u,{kind:'puff',x:u.x,y:u.y,r:40});blink(u,to,2);u.castRecovery=0;fx(u,{kind:'cut',x:u.x,y:u.y,a:c.angle,r:60});anim(u,'slash0',.25);const t=near(u,u,p.E.radius);if(t){u.angle=ang(u,t);const ok=strike(u,t,power(u,2,p.E),2,e,'e');if(ok&&alive(t)){onHit(u,t,e,'kat-e');m.attackReset(u,'full',e.castId)}}else m.attackReset(u,'full',e.castId)}
   if(c.i===3){anim(u,'spin',p.R.duration);s.lotus={start:T,until:T+p.R.duration,next:T,n:0,event:e,still:!m_moving(u)}}},
  toss(u,t,e,{from,left,seen,first}){const q=Pr(u).Q,d=Math.max(1,dist(from,t));seen[t.id]=1;proj(u,{x:from.x,y:from.y,target:t,homing:true,index:0,event:e,speed:first?q.speed:Math.max(200,d/q.bounce_time),v22:'bounce',left,seen,first})},
  projectile(u,p,t){const P=Pr(u);if(p.v22==='bounce'){strike(u,t,power(u,0,P.Q),0,p.event,'q');if(p.first){const a=ang(u,t);this.plant(u,t.x+Math.cos(a)*P.Q.offset,t.y+Math.sin(a)*P.Q.offset,P.Q.land,t)}if(p.left>0){const n=foes(u,t,P.Q.bounce).filter(v=>!p.seen[v.id]).sort((a,b)=>dist(a,t)-dist(b,t))[0];if(n)this.toss(u,n,p.event,{from:t,left:p.left-1,seen:p.seen})}return}
   if(p.v22==='lotus'){const r=P.R,as=(u.growthBonusAS||0)+(u.bonusAS||0);strike(u,t,r.ad_part*(1+r.as_scale*as)*bad(u,3),3,p.event,'rp'+p.n,'physical');if(!alive(t))return;m.deal(t,at(r.damage,u,3)+r.ap_ratio*ap(u),u,'magic',{event:p.event,once:true,hitIndex:'rm'+p.n,abilityId:3});onHit(u,t,p.event,'lotus'+p.n,at(r.on_hit,u,3));core.apply(t,'HEAL_REDUCTION',r.grievous_duration,u,{amount:r.grievous,uniqueKey:'kat-grievous:'+u.id,tenacity:false,refresh:true})}},
  pickup(u,z){const p=Pr(u).P,e=m.event(u,'passive');drop(z);anim(u,'spin',.35);fx(u,{kind:'arc',x:u.x,y:u.y,a:u.angle,r:p.radius,cone:TAU,life:.35,big:1});u.cd[2]=Math.max(0,u.cd[2]-tier(u,p.reset)*m.abilityCooldown(u,2));const v=byLevel(u,p.damage)+p.bonus_ad_ratio*bad(u)+tier(u,p.ap_ratio)*ap(u);for(const t of foes(u,u,p.radius).sort((a,b)=>dist(a,u)-dist(b,u)))if(extra(u,t,v,'magic','sinister'+t.id,e)&&hero(t))onHit(u,t,e,'sinister')},
  tick(u){const s=S(u),T=now(),p=Pr(u);for(const z of this.daggers(u)){if(z.until<=T)drop(z);else if(T>=z.at-EPS&&!z.landed){z.landed=true;fx(u,{kind:'ring',x:z.x,y:z.y,r:24,life:.25})}if(z.landed&&!z.done&&dist(u,z)<=p.P.pickup)this.pickup(u,z)}
   const L=s.lotus;if(L){const go=m_moving(u);if(!go)L.still=true;if(core.hardLocked(u)||u.silence>0||T>=L.until-EPS||go&&L.still&&T>L.start+.25){s.lotus=null;s.anim=null;return}
    while(T>=L.next-EPS&&L.n<15){L.n++;L.next+=p.R.interval;for(const t of foes(u,u,p.R.radius).filter(hero).sort((a,b)=>dist(a,u)-dist(b,u)).slice(0,p.R.targets))proj(u,{target:t,homing:true,index:3,event:L.event,speed:p.R.speed,v22:'lotus',n:L.n})}}},
  canMove:u=>!S(u).lotus,
  takedown(u){const r=Pr(u).P.refund;for(let i=0;i<4;i++)u.cd[i]=Math.max(0,u.cd[i]-r)},
  dangers(v,add,p){if(S(v).lotus)add({key:'lotus',x:v.x,y:v.y,r:p.R.radius,at:now(),big:1})},
  ult:u=>!!S(u).lotus,window:u=>S(u).lotus
 };
 const m_moving=u=>u.player?!!env.movingIntent?.():false;
 // ═════════════════ 泰隆 ═════════════════
 HERO.talon={
  transient:['stab'],
  wound:(u,t)=>(t.talonWound??={})[u.id]??={n:0,until:0,bleed:0},
  stacks(u,t){const w=t.talonWound?.[u.id];return w&&w.until>now()?w.n:0},
  landed(u,t){if(!big(t))return;const p=Pr(u).P,w=this.wound(u,t);if(w.bleed>now())return;w.n=Math.min(p.max,(w.until>now()?w.n:0)+1);w.until=now()+p.duration},
  castStart(u,c){if(c.i===1)this.converge(u,u)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){const t=c.p.target,close=dist(u,t)<=p.Q.melee,wind=(C.lolFeelV21?.attack?.talon?.windup||.198)*(u.baseAS||.625)/Math.max(.1,u.attackSpeed||.625);s.stab={t,event:e,close};u.angle=ang(u,t);anim(u,close?'cleave':'pounce',close?wind+.15:.4);if(s.assault)this.converge(u,t);fx(u,{kind:'trail',x:u.x,y:u.y,a:u.angle,len:dist(u,t)});chase(u,t,close?Math.max(30,(dist(u,t)-44)/wind):p.Q.dash_speed,0);if(close&&u.displacement&&u.displacement.endTime<T+wind)s.hold={at:T+wind}}
   if(c.i===1){anim(u,'throw',.3);for(let n=0;n<p.W.blades;n++)shoot(u,c,{v22:'rake',pass:1,angle:a+(n/(p.W.blades-1)-.5)*p.W.cone,radius:p.W.width/2,maxRange:p.W.range,speed:p.W.speed,pierce:true})}
   if(c.i===2){const w=this.wall(u,a);if(!w)return;const v=Math.max(120,strength(u));(s.walls??=[]).push({x:w.mid.x,y:w.mid.y,until:T+m.adjustCooldown(u,2,at(p.E.wall_cooldown,u,2)),start:T});anim(u,'leap',w.exit/v);u.angle=a;dash(u,w.p,w.exit/v,2,{type:'LEAP'})}
   if(c.i===3){s.assault={start:T,ready:T+p.R.ready,until:T+p.R.stealth,event:e,held:[]};anim(u,'spin',.4);fx(u,{kind:'ring',x:u.x,y:u.y,r:p.R.radius,life:.35,big:1});for(let n=0;n<p.R.blades;n++)shoot(u,c,{v22:'assault',pass:1,angle:n*TAU/p.R.blades,radius:p.R.width/2,maxRange:p.R.radius-20,speed:p.R.speed_out,pierce:true});hide(u,p.R.stealth,3);speed(u,at(p.R.speed_bonus,u,3),p.R.stealth,'talon-r',3)}},
  wall(u,a){const p=Pr(u).E,w=wallAhead(u,a,p.reach,p.leap);if(!w)return null;w.mid=polar(u,a,(w.entry+w.exit)/2);return w},
  validate(u,i,p){if(i!==2)return;const s=S(u),a=ang(u,p),w=this.wall(u,a);if(!w){if(u.player)env.toast?.('面前没有可以翻越的墙');return false}s.walls=(s.walls||[]).filter(v=>v.until>now());if(s.walls.some(v=>dist(v,w.mid)<150)){if(u.player)env.toast?.('刚翻过这面墙，还不能再翻');return false}},
  // 刀阵收回：飞向自己，或因普攻、突刺现身时飞向目标
  converge(u,to){const s=S(u),A=s.assault;if(!A||A.back)return false;A.back=to;reveal(u);core.remove(u,x=>x.uniqueKey==='talon-r','reveal');A.go=Math.max(now(),A.start+.8);return true},
  recast(u,i){const A=S(u).assault;if(i!==3||!A)return;if(A.back||now()<A.ready-EPS)return false;return this.converge(u,u)},
  arrived(u,d){const s=S(u),q=Pr(u).Q;if(d.abilityId!==0||!s.stab)return;const st=s.stab;if(s.hold&&now()<s.hold.at-EPS){s.wait={...st,at:s.hold.at};s.hold=null;s.stab=null;return}s.hold=null;s.stab=null;this.stabHit(u,st)},
  stabHit(u,{t,event,close}){const q=Pr(u).Q;if(!foe(u,t)||dist(u,t)>120)return;const v=power(u,0,q)*(close?q.crit+(ie(u)?q.crit_ie:0):1);fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:close?74:56,big:close});strike(u,t,v,0,event,'q');m.attackReset(u,'full',event.castId);if(!alive(t)){m.heal(u,lvl(u,q.heal),u,{event,abilityId:0});u.cd[0]*=1-q.refund}else{if(close)S(u).reach=now()+q.range_window;follow(u,t)}},
  bonusRange:u=>S(u).reach>now()?Pr(u).Q.range_bonus:0,
  projectile(u,p,t){const P=Pr(u);if(p.v22==='rake'){const w=P.W;if(p.pass===1)strike(u,t,power(u,1,w),1,p.event,'w1');else if(strike(u,t,at(w.damage_back,u,1)+w.bonus_ad_back*bad(u),1,p.event,'w2'))m.slow(t,at(w.slow,u,1),w.slow_duration,u)}
   if(p.v22==='assault')strike(u,t,power(u,3,P.R),3,p.event,'r'+p.pass)},
  expire(u,p){const w=Pr(u).W;if(p.v22==='rake'&&p.pass===1)m.sfx?.(u,'back',{delay:w.linger}),proj(u,{x:p.x,y:p.y,index:1,event:p.event,speed:w.speed_back,radius:w.width/2,pierce:true,v22:'rake',pass:2,waitRemaining:w.linger,to:u});
   if(p.v22==='assault'&&p.pass===1){const A=S(u).assault;if(A&&A.event===p.event)A.held.push({x:p.x,y:p.y,a:Math.atan2(p.dy,p.dx)})}},
  attackPacket(u,t){if(S(u).assault&&!S(u).assault.back)this.converge(u,t)},
  attackHit(u,t,p){const s=S(u),q=Pr(u).P;s.reach=0;if(!foe(u,t))return;const w=t.talonWound?.[u.id];if(!w||w.until<=now())return;if(w.n<q.max){w.until=now()+q.duration;return}w.n=0;w.until=0;w.bleed=now()+q.bleed;fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle+.7,r:70,big:1});(s.bleeds??=[]).push({t,left:Math.round(q.bleed/q.tick),next:now()+q.tick,v:(lvl(u,q.damage)+q.bonus_ad_ratio*bad(u))/Math.round(q.bleed/q.tick)})},
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.wait&&T>=s.wait.at-EPS){const w=s.wait;s.wait=null;if(!core.hardLocked(u))this.stabHit(u,w)}if(!u.displacement&&!s.stab)s.hold=null;
   for(const b of mine(u))if(b.pass===2&&b.to){const d=dist(b,b.to)||1;b.dx=(b.to.x-b.x)/d;b.dy=(b.to.y-b.y)/d;if(d<30&&!(b.waitRemaining>0)||!alive(b.to)&&d<30)b.life=0}
   const A=s.assault;if(A){if(!A.back&&(T>=A.until-EPS||!hidden(u)&&T>A.start+.05))this.converge(u,u);if(A.back&&T>=A.go-EPS&&!mine(u,'assault').some(b=>b.pass===1)){s.assault=null;for(const h of A.held)proj(u,{x:h.x,y:h.y,index:3,event:A.event,speed:p.R.speed_back,radius:p.R.width/2,pierce:true,v22:'assault',pass:2,to:alive(A.back)?A.back:u})}}
   if(s.bleeds?.length){for(const b of s.bleeds)while(b.left>0&&T>=b.next-EPS&&alive(b.t)){b.left--;b.next+=p.P.tick;m.deal(b.t,b.v,u,'physical',{event:null,hitIndex:'talon-bleed',abilityId:'passive',dot:true,periodic:true})}s.bleeds=s.bleeds.filter(b=>b.left>0&&alive(b.t))}},
  ready(u,i){const A=S(u).assault;return i===3&&A&&!A.back?Math.max(0,A.ready-now()):undefined},
  recastR:u=>!!S(u).assault&&!S(u).assault.back,window:u=>S(u).assault,ult:u=>!!S(u).assault||mine(u,'assault').length>0
 };
 // ═════════════════ 艾克 ═════════════════
 HERO.ekko={
  busy:u=>!!S(u).rewind,castable:()=>false,
  resonate(u,t){const p=Pr(u).P,T=now();if(!foe(u,t))return;const r=(t.ekkoRes??={})[u.id]??={n:0,until:0,immune:0};if(r.immune>T)return;r.n=(r.until>T?r.n:0)+1;r.until=T+p.window;if(r.n<p.hits)return;r.n=0;r.until=0;r.immune=T+p.immune;fx(u,{kind:'ring',x:t.x,y:t.y,r:52,life:.4,big:1});extra(u,t,(byLevel(u,p.damage)+p.ap_ratio*ap(u))*(t.type==='monster'?p.monster:1),'magic','resonance');if(hero(t))speed(u,tier(u,p.speed),tier(u,p.speed_duration,[1,6,11]),'ekko-p')},
  landed(u,t){this.resonate(u,t)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){anim(u,'throw',.3);shoot(u,c,{v22:'wind',pass:1,radius:p.Q.width/2,maxRange:p.Q.range,pierce:true})}
   if(c.i===1){anim(u,'raise',.35);zone(u,{kind:'chrono',x:c.p.x,y:c.p.y,r:p.W.radius,at:T+p.W.delay,show:T+p.W.show,until:T+p.W.delay+p.W.duration,event:e})}
   if(c.i===2){let to=polar(u,a,p.E.range),type='DASH';const w=wallAhead(u,a,p.E.range,p.E.range_max);if(w){type='LEAP';to=w.exit>p.E.range?w.p:to;if(env.blocked(to.x,to.y,22))to=w.p}anim(u,'spin',.3);u.angle=a;fx(u,{kind:'trail',x:u.x,y:u.y,a,len:dist(u,to)});dash(u,to,dist(u,to)/p.E.dash_speed,2,{type});s.dive={until:T+p.E.window,start:T,event:e};m.attackReset(u,'full',e.castId)}
   if(c.i===3){const g=this.ghost(u)||{x:u.x,y:u.y};s.rewind={start:T,at:T+p.R.cast,until:T+p.R.cast+p.R.travel,to:{x:g.x,y:g.y},from:{x:u.x,y:u.y},event:e,lost:this.lost(u)};untarget(u,p.R.cast+p.R.travel+.05,'ekko-r',3,e);core.apply(u,'DAMAGE_IMMUNITY',p.R.cast+p.R.travel+.05,u,{abilityId:3,castId:e.castId,tenacity:false,uniqueKey:'ekko-r2',refresh:true});m.cleanse(u,'slow');m.cleanse(u,'root');anim(u,'fade',p.R.cast+p.R.travel)}},
  // 四秒前的位置与四秒内损失的生命
  ghost(u){const h=S(u).trail;return h?.length?h[0]:null},
  lost(u){const h=S(u).trail||[];let v=0;for(let j=1;j<h.length;j++)v+=Math.max(0,h[j-1].hp-h[j].hp);if(h.length)v+=Math.max(0,h[h.length-1].hp-u.hp);return Math.min(1,v/Math.max(1,u.maxHp))},
  projectile(u,p,t){const q=Pr(u).Q;if(p.pass===1){strike(u,t,power(u,0,q),0,p.event,'q1');if(hero(t)){p.pierce=false;p.maxHits=1;this.field(u,p)}}else strike(u,t,at(q.damage_back,u,0)+q.ap_back*ap(u),0,p.event,'q2')},
  field(u,p){const q=Pr(u).Q;p.life=0;zone(u,{kind:'wind',x:p.x,y:p.y,a:Math.atan2(p.dy,p.dx),r:q.field_radius[0],until:now()+q.field_time,event:p.event})},
  expire(u,p){if(p.v22==='wind'&&p.pass===1)this.field(u,p)},
  tick(u,dt){const s=S(u),T=now(),p=Pr(u);if(s.dive&&s.dive.until<=T)s.dive=null;
   for(const b of mine(u,'wind'))if(b.pass===2){const d=dist(b,u)||1;b.dx=(u.x-b.x)/d;b.dy=(u.y-b.y)/d;if(d<26)b.life=0}
   for(const z of s.zones){if(z.done)continue;
    if(z.kind==='wind'){const f=Math.min(1,1-(z.until-T)/p.Q.field_time);z.r=p.Q.field_radius[0]+(p.Q.field_radius[1]-p.Q.field_radius[0])*f;const st=p.Q.field_travel*dt/p.Q.field_time;z.x+=Math.cos(z.a)*st;z.y+=Math.sin(z.a)*st;for(const t of foes(u,z,z.r))m.slow(t,at(p.Q.slow,u,0),.2,u,null,'ekko-q:'+u.id);if(T>=z.until-EPS){drop(z);m.sfx?.(u,'back');proj(u,{x:z.x,y:z.y,index:0,event:z.event,speed:p.Q.speed_back,radius:p.Q.width_back/2,pierce:true,v22:'wind',pass:2})}}
    if(z.kind==='chrono'&&T>=z.at-EPS){if(!z.open){z.open=true;fx(u,{kind:'ring',x:z.x,y:z.y,r:z.r,life:.4,big:1})}if(T>=z.until){drop(z);continue}for(const t of foes(u,z,z.r))m.slow(t,p.W.slow,.2,u,null,'ekko-w:'+u.id);if(!z.used&&dist(u,z)<=z.r+(u.radius||20)){z.used=true;fx(u,{kind:'boom',x:z.x,y:z.y,r:z.r,life:.5,big:1});m.shield(u,at(p.W.shield,u,1)+p.W.shield_ap*ap(u),p.W.shield_duration,u,{event:z.event,abilityId:1});for(const t of foes(u,z,z.r))if(m.control(t,'stun',p.W.stun,u,{abilityId:1}))core.emit('AbilityHit',u,t,{castId:z.event?.castId,abilityId:1})}}}
   const w=s.rewind;
   if(w){if(T>=w.at-EPS){if(!w.healed){w.healed=true;m.heal(u,(at(p.R.heal,u,3)+p.R.heal_ap*ap(u))*(1+Math.min(1,w.lost)*p.R.heal_scale),u,{event:w.event,abilityId:3})}const f=Math.min(1,1-(w.until-T)/p.R.travel);u.x=w.from.x+(w.to.x-w.from.x)*f;u.y=w.from.y+(w.to.y-w.from.y)*f;core.spatial.update(u);
      if(f>=1-EPS){s.rewind=null;s.trail=[];clearUntarget(u,'ekko-r');core.remove(u,x=>x.uniqueKey==='ekko-r2','end');fx(u,{kind:'boom',x:u.x,y:u.y,r:p.R.radius,life:.55,big:1});anim(u,'burst',.4);for(const t of foes(u,u,p.R.radius))strike(u,t,power(u,3,p.R),3,w.event,'r');const t=near(u,u,m.attackRange(u));if(t)follow(u,t)}}else{u.x=w.from.x;u.y=w.from.y}return}
   if(learned(u,3)&&!(s.sample>T)){s.sample=T+.1;const h=s.trail??=[];h.push({t:T,x:u.x,y:u.y,hp:u.hp});while(h.length>1&&h[1].t<=T-p.R.back+EPS)h.shift()}},
  bonusRange:u=>S(u).dive&&rootOK(u)?Pr(u).E.attack_range:0,
  attackBlocked:u=>u.displacement?.abilityId===2,
  attackProfile:(u,b)=>S(u).dive?{...b,windup:Pr(u).E.cast,recovery:.1,fixedTiming:true}:b,
  attackStart(u,t,p){if(S(u).dive)p.locked=true},
  attackPacket(u,t,p){const s=S(u),q=Pr(u).E;if(!s.dive)return;p.v22Dive=s.dive.event;s.dive=null;if(dist(u,t)>q.gap&&rootOK(u)){fx(u,{kind:'trail',x:u.x,y:u.y,a:ang(u,t),len:dist(u,t)});const to=polar(t,ang(t,u),Math.max(44,(t.radius||20)+24));blink(u,to,2);u.angle=ang(u,t)}},
  attackHit(u,t,p){const P=Pr(u);if(!foe(u,t))return;if(p?.v22Dive){fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:64});strike(u,t,power(u,2,P.E),2,p.v22Dive,'e')}
   if(learned(u,1)&&alive(t)&&t.hp<t.maxHp*P.W.below){let v=Math.max(P.W.min,(P.W.missing+P.W.missing_ap*ap(u))*(t.maxHp-t.hp));if(!hero(t))v=Math.min(P.W.cap,v);extra(u,t,v,'magic','ekko-w')}this.resonate(u,t)},
  canMove:u=>!S(u).rewind,
  dangers(v,add,p){for(const z of S(v).zones)if(!z.done&&z.kind==='chrono'&&!z.used&&now()>=z.show)add({key:z.id,x:z.x,y:z.y,r:z.r,at:Math.max(now(),z.at),cc:1})},
  ult:u=>!!S(u).rewind,window:u=>S(u).rewind
 };
 // ═════════════════ 菲兹 ═════════════════
 HERO.fizz={
  // 端游：淘气打击出手后约 0.5 秒内不能接古灵精怪；提前按会记住
  prepare(u,i,p){const left=(S(u).noTrick||0)-now();if(i!==2||!(left>EPS)||S(u).trick)return;if(u.player&&u.skillRanks[2]>0&&m.abilityCooldownRemaining(u,2)<=left+.12)core.buffer(u,{kind:'ability',index:2,point:p?.type?{x:p.x,y:p.y,target:p}:p},left+.3);return false},
  transient:['urchin'],busy:u=>!!S(u).trick,castable:(u,i)=>false,
  instantCast:(u,i)=>i===2&&!!S(u).trick,
  reduceDamage(t,v,source,type){if(type==='true'||!(v>0))return v;const p=Pr(t).P,res=(type==='magic'?t.mr:t.armor)||0,flat=((source?.type==='monster'?p.flat_monster:p.flat)+p.ap_ratio*ap(t))*window.ChampionRules.resistanceMultiplier(Math.max(0,res));return v-Math.min(v*p.max,flat)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){const t=c.p.target,a=ang(u,t);s.urchin={t,event:e,x:t.x,y:t.y};s.noTrick=now()+.5;u.angle=a;anim(u,'lunge',.4);let wall=false;for(let d=0;d<dist(u,t);d+=10){const q=polar(u,a,d);if(env.blocked(q.x,q.y,16)){wall=true;break}}fx(u,{kind:'trail',x:u.x,y:u.y,a,len:p.Q.range});dash(u,polar(u,a,p.Q.range),p.Q.range/p.Q.dash_speed,0,{type:wall?'LEAP':'DASH'})}
   if(c.i===1){s.trident={until:T+p.W.window,start:T,event:e,mana:at(p.W.mana,u,1)};anim(u,'raise',.25);fx(u,{kind:'ring',x:u.x,y:u.y,r:50});m.attackReset(u,'full',e.castId)}
   if(c.i===2){const d=Math.min(p.E.range,Math.max(16,dist(u,c.p))),to=core.safePoint(u,polar(u,c.angle,d),22,{crossWalls:true});s.trick={phase:'jump',start:T,perch:T+p.E.perch,event:e,x:to.x,y:to.y};untarget(u,p.E.perch+p.E.hop+.1,'fizz-e',2,e);anim(u,'leap',p.E.jump);fx(u,{kind:'puff',x:u.x,y:u.y,r:44});dash(u,to,p.E.jump,2,{type:'LEAP'})}
   if(c.i===3){anim(u,'throw',.35);const d=Math.max(20,Math.min(p.R.range,dist(u,c.p)));proj(u,{dx:Math.cos(c.angle),dy:Math.sin(c.angle),index:3,event:e,speed:p.R.speed,radius:p.R.width/2,maxRange:d,onlyHeroes:true,v22:'lure'})}},
  recast(u,i,pt){const s=S(u),T=now(),p=Pr(u).E,k=s.trick;if(i!==2||!k)return;if(k.phase!=='jump'||T<k.start+p.recast-EPS||T>k.perch+EPS)return false;const a=pt?ang(u,pt):u.angle,d=Math.min(p.range2,Math.max(p.range2_min,pt?dist(u,pt):p.range2));k.phase='second';k.turn=T;u.displacement=null;const to=core.safePoint(u,polar(u,a,d),22,{crossWalls:true});k.land=T+p.jump2;untarget(u,p.jump2+.1,'fizz-e',2,k.event);anim(u,'leap',p.jump2);u.angle=a;dash(u,to,p.jump2,2,{type:'LEAP'});return true},
  size(u,d,p=Pr(u).R){return d<p.near?0:d<=p.far?1:2},
  projectile(u,p,t){if(p.v22==='lure')this.bait(u,p,t)},
  expire(u,p){if(p.v22==='lure')this.bait(u,p,null)},
  bait(u,p,t){const r=Pr(u).R,n=this.size(u,p.distance||0);if(t&&(t.spellShield||m.itemEffects?.blockAbility?.(u,t,{event:p.event,abilityId:3})))t=null;zone(u,{kind:'shark',x:t?.x??p.x,y:t?.y??p.y,hold:t||null,size:n,r:r.radius[n],at:now()+r.delay,until:now()+r.delay+.05,event:p.event});if(t){m.slow(t,r.slow[n],r.delay,u,null,'fizz-lure:'+u.id);core.emit('AbilityHit',u,t,{castId:p.event?.castId,abilityId:3})}},
  splash(u,e,r,slow){const p=Pr(u).E;fx(u,{kind:'boom',x:u.x,y:u.y,r,life:.4,style:'water'});anim(u,'burst',.3);for(const t of foes(u,u,r))if(strike(u,t,power(u,2,p),2,e,'e')&&slow)m.slow(t,at(p.slow,u,2),p.slow_duration,u)},
  arrived(u,d){const s=S(u),q=Pr(u).Q;if(d.abilityId===0&&s.urchin){const {t,event,x,y}=s.urchin;s.urchin=null;if(foe(u,t)&&dist(t,{x,y})<=q.leash+4){fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:60});strike(u,t,power(u,0,q),0,event,'q');if(alive(t)){m.deal(t,q.physical*(u.attack||0),u,'physical',{event,once:true,hitIndex:'q-ad',abilityId:0});onHit(u,t,event,'fizz-q');this.rend(u,t);this.after(u,t,event);follow(u,t)}}}},
  // W 被动：普攻和 Q 使敌人持续流血；主动命中后的五秒内普攻再附加伤害
  rend(u,t){if(!learned(u,1)||!foe(u,t))return;const p=Pr(u).W,b=(t.fizzBleed??={})[u.id]??={next:now()+p.tick,until:0};if(b.until<=now())b.next=now()+p.tick;b.until=now()+p.bleed_time},
  after(u,t,e){const s=S(u),p=Pr(u).W;if(s.frenzy>now()&&foe(u,t))extra(u,t,at(p.on_hit,u,1)+p.on_hit_ap*ap(u)+(t.type==='monster'?p.monster:0),'magic','fizz-after'+t.id,e)},
  attackStart(u,t,p){if(S(u).trident)p.locked=true},
  attackPacket(u,t,p){const s=S(u);if(s.trident){p.v22Trident=s.trident;s.trident=null}},
  bonusRange:u=>S(u).trident?Pr(u).W.range:0,
  attackHit(u,t,p){const s=S(u),w=Pr(u).W,T=p?.v22Trident,building=['tower','nexus','inhibitor'].includes(t.type);if(T){const v=power(u,1,w);fx(u,{kind:'cut',x:t.x,y:t.y,a:u.angle,r:62,big:1});if(building)extra(u,t,v*w.structure,'magic','fizz-w',T.event);else strike(u,t,v+(t.type==='monster'?w.monster:0),1,T.event,'w');if(!alive(t)){u.cd[1]=Math.min(u.cd[1],w.kill_cooldown);u.mp=Math.min(u.maxMana,(u.mp||0)+T.mana)}else if(!building)s.frenzy=now()+w.after}else this.after(u,t,p?.event);this.rend(u,t)},
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.trident&&s.trident.until<=T)s.trident=null;
   const k=s.trick;if(k){if(k.phase==='jump'&&T>=k.perch-EPS){k.phase='hop';k.turn=T;k.land=T+p.E.hop;speed(u,p.E.hop_speed,p.E.hop,'fizz-hop',2);anim(u,'leap',p.E.hop)}
    if(k.phase!=='jump'&&T>=k.land-EPS){const two=k.phase==='second';s.trick=null;clearUntarget(u,'fizz-e');this.splash(u,k.event,two?p.E.radius2:p.E.radius,!two)}}
   for(const z of s.zones){if(z.kind!=='shark'||z.done)continue;if(z.hold){if(alive(z.hold)){z.x=z.hold.x;z.y=z.hold.y}else z.hold=null}if(T>=z.at-EPS){drop(z);const r=p.R,n=z.size;fx(u,{kind:'boom',x:z.x,y:z.y,r:z.r,life:.6,big:1,style:'shark'});for(const t of foes(u,z,z.r))if(strike(u,t,power(u,3,r)*r.mult[n],3,z.event,'r')&&alive(t)){if(t===z.hold)m.control(t,'airborne',r.airborne,u,{abilityId:3});else core.startDisplacement(t,polar(t,ang(z,t),r.knock[n]),{type:'KNOCKBACK',duration:.35,source:u,abilityId:3});m.slow(t,r.slow[n],r.slow_duration,u)}}}
   for(const t of units()){const b=t.fizzBleed?.[u.id];if(!b)continue;if(!alive(t)||T>b.until+EPS){delete t.fizzBleed[u.id];continue}while(T>=b.next-EPS&&b.next<=b.until+EPS){b.next+=p.W.tick;m.deal(t,(at(p.W.bleed,u,1)+p.W.bleed_ap*ap(u))*p.W.tick/p.W.bleed_time,u,'magic',{event:null,hitIndex:'fizz-bleed',abilityId:'passive',dot:true,periodic:true})}}},
  canMove(u){const k=S(u).trick;return !k||k.phase==='hop'},
  ready(u,i){const k=S(u).trick,p=Pr(u).E;return i===2&&k?.phase==='jump'?Math.max(0,k.start+p.recast-now()):undefined},
  dangers(v,add,p){for(const z of S(v).zones)if(!z.done&&z.kind==='shark')add({key:z.id,x:z.x,y:z.y,r:z.r,at:z.at,cc:1,big:1});const k=S(v).trick;if(k&&v.hero==='fizz')add({key:'splash',x:v.x,y:v.y,r:p.E.radius,at:k.land||k.perch+p.E.hop})},
  ult:u=>S(u).zones.some(z=>z.kind==='shark'&&!z.done)||mine(u,'lure').length>0
 };
 // ═════════════════ 薇恩 ═════════════════
 HERO.vayne={
  prepare(u,i){if(i===1){if(u.player)env.toast?.('圣银弩箭是被动技能，普攻三次自动触发');return false}},
  cooldown(u,i,base){return i===0&&S(u).final?base*(1-at(Pr(u).R.q_cooldown,u,3)):base},
  castStart(u){reveal(u)},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u);
   if(c.i===0){const d=p.Q.range/(p.Q.speed_base+strength(u));u.angle=c.angle;anim(u,'spin',d);fx(u,{kind:'trail',x:u.x,y:u.y,a:c.angle,len:p.Q.range});m.attackReset(u,'full',e.castId);s.tumble={until:T+d+p.Q.window,start:T,event:e};dash(u,polar(u,c.angle,p.Q.range),d,0);if(s.final){s.shade=T+d;hide(u,p.R.stealth+d*0,0)}}
   if(c.i===2){anim(u,'shoot',.35);proj(u,{target:c.p.target,homing:true,index:2,event:e,speed:p.E.speed,v22:'condemn'})}
   if(c.i===3){const d=at(p.R.duration,u,3);s.final={start:T,until:T+d,full:d};anim(u,'raise',.4);fx(u,{kind:'ring',x:u.x,y:u.y,r:70,life:.4,big:1});m.recalc(u)}},
  projectile(u,p,t){if(p.v22!=='condemn')return;const e=Pr(u).E,a=ang(u,t);if(!strike(u,t,power(u,2,e),2,p.event,'e'))return;this.bolt(u,t);if(!alive(t))return;const want=e.push,to=core.safePoint(t,polar(t,a,want),22,{forced:true}),d=dist(t,to),wall=d<want-7,time=Math.max(.02,d/e.push_speed);if(d>2&&!core.startDisplacement(t,to,{type:'KNOCKBACK',duration:time,source:u,abilityId:2})&&!wall)return;if(wall)zone(u,{kind:'pin',x:to.x,y:to.y,r:30,at:now()+time,t,event:p.event})},
  bolt(u,t){const s=S(u),w=Pr(u).W,T=now();if(!learned(u,1)||!foe(u,t))return;const b=s.bolts;if(!b||b.id!==t.id||b.until<=T)s.bolts={id:t.id,n:1,until:T+w.window};else{b.n++;b.until=T+w.window;if(b.n>=w.hits){s.bolts=null;m.sfx?.(u,'silver');let v=Math.max(at(w.min,u,1),at(w.percent,u,1)*t.maxHp);if(t.type==='monster')v=Math.min(v,at(w.cap,u,1));fx(u,{kind:'ring',x:t.x,y:t.y,r:44,life:.35,big:1});extra(u,t,v,'true','bolts')}}},
  attackStart(u,t,p){reveal(u);if(S(u).tumble)p.locked=true},attackBlocked:u=>u.displacement?.abilityId===0,
  attackPacket(u,t,p){const s=S(u);if(s.tumble){p.v22Tumble=s.tumble.event;s.tumble=null}},
  attackHit(u,t,p){const q=Pr(u).Q;if(p?.sideShot)return;/* 翻滚加成和圣银弩箭只算主目标，否则飓风的小子弹会打断叠层 */if(p?.v22Tumble)extra(u,t,at(q.ad_ratio,u,0)*(u.attack||0)+q.ap_ratio*ap(u),'physical','tumble',p.v22Tumble);this.bolt(u,t)},
  derive(u,s){const z=S(u),p=C.heroParams.vayne;if(z.final){const v=at(p.R.attack,u,3);u.attack+=v;s.attack=(s.attack||0)+v}if(z.hunt&&u.hero==='vayne'){u.speed+=z.hunt;s.speed=(s.speed||0)+z.hunt}},
  ultTakedown(u,t){const s=S(u),r=C.heroParams.vayne.R,T=now();if(!s.final||T-(t.attackers?.[u.id]??-99)>r.window)return;s.final.until=Math.min(T+s.final.full,s.final.until+r.extend)},
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.tumble){if(s.tumble.until<=T)s.tumble=null;else if(u.hero==='vayne')u.cd[0]=Math.max(u.cd[0]||0,s.tumble.cd??=u.cd[0]||0)}/* 端游：强化普攻打出去或 3 秒到期后才开始转冷却 */if(s.bolts&&s.bolts.until<=T)s.bolts=null;if(s.final&&s.final.until<=T){s.final=null;m.recalc(u)}
   for(const z of s.zones)if(z.kind==='pin'&&!z.done&&T>=z.at-EPS){drop(z);if(foe(u,z.t)){fx(u,{kind:'boom',x:z.t.x,y:z.t.y,r:50,life:.35});m.deal(z.t,at(p.E.wall_damage,u,2)+p.E.wall_bonus_ad*bad(u),u,'physical',{event:z.event,once:true,hitIndex:'e-wall',abilityId:2});m.control(z.t,'stun',p.E.stun,u,{abilityId:2})}}
   if(u.hero==='vayne'&&!(s.look>T)){s.look=T+.1;const go=units().some(t=>foe(u,t)&&hero(t)&&dist(u,t)<=p.P.sight&&env.canTarget(u,t)&&Math.cos(u.angle-ang(u,t))>.3),v=go?(s.final?p.P.speed_ult:p.P.speed):0;if(v!==(s.hunt||0)){s.hunt=v;m.recalc(u)}}},
  ult:u=>!!S(u).final,window:u=>S(u).final
 };
 // ═════════════════ 金克丝 ═════════════════
 HERO.jinx={
  takedownWindow:3,keep:['fish'],
  excite(u){const s=S(u),p=Pr(u).P;s.excited={n:Math.min(p.max,(s.excited?.until>now()?s.excited.n:0)+1),until:now()+p.duration,start:now()};rush(u,p.speed,p.duration,'jinx-p');fx(u,{kind:'ring',x:u.x,y:u.y,r:70,life:.5,big:1});m.recalc(u)},
  takedown(u){this.excite(u)},razed(u){this.excite(u)},
  revved:u=>S(u).rev?.until>now()?S(u).rev.n:0,
  toggle(u,on){const s=S(u);s.fish=on;fx(u,{kind:'flash',a:u.angle});anim(u,'cast',.2);m.recalc(u)},
  windup(u,i,base){if(i!==1)return base;const w=Pr(u).W,f=Math.min(1,Math.max(0,((u.growthBonusAS||0)+(u.bonusAS||0))/w.cast_as));return w.cast[0]+(w.cast[1]-w.cast[0])*f},
  cast(u,c,e){const T=now(),p=Pr(u),a=c.angle;
   if(c.i===0)this.toggle(u,!S(u).fish);
   if(c.i===1){anim(u,'shoot',.3);shoot(u,c,{v22:'zap',radius:p.W.width/2,maxRange:p.W.range})}
   if(c.i===2){anim(u,'throw',.3);const b=dist(u,c.p)>4?c.angle:u.angle;for(let n=0;n<p.E.count;n++){const q=core.safePoint(c.p,polar(c.p,b+Math.PI/2,(n-(p.E.count-1)/2)*p.E.gap),14,{crossWalls:true});zone(u,{kind:'chomper',x:q.x,y:q.y,x0:u.x,y0:u.y,r:p.E.radius,armed:T+p.E.land+p.E.arm,at:T+p.E.land,until:T+p.E.land+p.E.life,event:e})}}
   if(c.i===3){anim(u,'mortar',.5);shoot(u,c,{v22:'nuke',radius:p.R.width/2,maxRange:p.R.range,onlyHeroes:true,life:20})}},
  projectile(u,p,t){const P=Pr(u);if(p.v22==='zap'&&strike(u,t,power(u,1,P.W),1,p.event,'w'))m.slow(t,at(P.W.slow,u,1),P.W.slow_duration,u);
   if(p.v22==='nuke'){const r=P.R,f=Math.min(1,r.start+(1-r.start)*(p.distance||0)/r.ramp),base=(at(r.damage,u,3)+r.bonus_ad_ratio*bad(u,3))*f;fx(u,{kind:'boom',x:t.x,y:t.y,r:r.radius,life:.6,big:1});for(const v of new Set([t,...foes(u,t,r.radius)]))strike(u,v,(base+at(r.missing,u,3)*Math.max(0,v.maxHp-v.hp))*(v===t?1:r.splash),3,p.event,'r')}},
  attackProfile(u,b){return S(u).fish?{...b,projectileSpeed:Pr(u).Q.rocket_speed}:b},
  beforeAttack(u){if(S(u).fish&&(u.mp||0)<Pr(u).Q.rocket_mana)this.toggle(u,false)},
  bonusRange:u=>S(u).fish?at(Pr(u).Q.range_bonus,u,0):0,
  bonusAS(u){const s=S(u),n=this.revved(u),x=at(Pr(u).Q.stack,u,0);return learned(u,0)&&n?x*(1+(n-1)*.5):0},
  derive(u,s){const z=S(u);if(u.hero!=='jinx')return;let v=u.attackSpeed;if(z.fish)v=Math.min(u.runeMaxAttackSpeed||C.maxAttackSpeed,u.baseAS+(u.levelAS-u.baseAS+u.asRatio*(u.bonusAS||0))*(1-Pr(u).Q.rocket_as));if(z.excited?.until>now())v+=u.asRatio*Pr(u).P.attack_speed*z.excited.n;u.attackSpeed=v;s.attackSpeed=v},
  attackPacket(u,t,p){const s=S(u),q=Pr(u).Q;if(!s.fish)return;u.mp=Math.max(0,(u.mp||0)-q.rocket_mana);p.damage*=q.rocket_ratio;p.v22Rocket=true;fx(u,{kind:'flash',a:u.angle});if(s.rev){s.rev=null;m.recalc(u)}},
  attackHit(u,t,p){const s=S(u),q=Pr(u).Q,T=now();if(p?.v22Rocket){fx(u,{kind:'boom',x:t.x,y:t.y,r:q.splash,life:.3});for(const v of foes(u,t,q.splash))if(v!==t)m.deal(v,p.damage,u,'physical',{event:p.event,once:true,hitIndex:'splash'+v.id,abilityId:'passive',critical:p.critical,displayCritical:p.critical});return}if(!learned(u,0))return;const n=this.revved(u);s.rev={n:Math.min(q.stacks,n+1),until:T+q.window};if(s.rev.n!==n)m.recalc(u)},
  tick(u){const s=S(u),T=now(),p=Pr(u);if(s.rev&&s.rev.until<=T){s.rev=s.rev.n>1?{n:s.rev.n-1,until:T+p.Q.window}:null;m.recalc(u)}if(s.excited&&s.excited.until<=T){s.excited=null;m.recalc(u)}
   for(const b of mine(u,'nuke'))if(b.distance>=p.R.far)b.speed=p.R.speed_far;
   for(const z of s.zones){if(z.kind!=='chomper'||z.done)continue;if(!z.landed&&T>=z.at-EPS)z.landed=true;const t=T>=z.armed-EPS&&foes(u,z,p.E.trigger-20).find(v=>hero(v)&&!z.event.v22Bit?.[v.id]);if(!t&&T<z.until-EPS)continue;drop(z);fx(u,{kind:'boom',x:z.x,y:z.y,r:z.r,life:.4});for(const v of foes(u,z,z.r)){if(hero(v)){if((z.event.v22Bit??={})[v.id])continue;if(v===t)z.event.v22Bit[v.id]=1}if(strike(u,v,power(u,2,p.E),2,z.event,'e')&&v===t){if(v.displacement&&['DASH','LEAP'].includes(v.displacement.type))v.displacement=null;m.control(v,'root',p.E.root,u,{abilityId:2})}}}},
  dangers(v,add,p){for(const z of S(v).zones)if(!z.done&&z.kind==='chomper')add({key:z.id,x:z.x,y:z.y,r:p.E.trigger,at:z.armed,field:1})},
  ult:u=>mine(u,'nuke').length>0
 };
 // ═════════════════ 凯特琳 ═════════════════
 HERO.caitlyn={
  keep:['ammo','charge'],busy:u=>!!S(u).aim,
  maxAmmo:u=>at(Pr(u).W.charges,u,1),
  ammo(u){const s=S(u);if(!learned(u,1))return 0;s.ammo??=this.maxAmmo(u);return s.ammo},
  marked(u,t){const k=t?.caitMark?.[u.id];return k&&k.until>now()?k:null},
  prime(u,t,kind){const p=Pr(u).P;(t.caitMark??={})[u.id]={kind,until:now()+p.window};u.attackCd=(u.attackCd||0)*.5},
  loaded(u){const s=S(u),p=Pr(u).P;return (s.shots||0)>=(this.brush(u)?p.every_brush:p.every)},
  brush:u=>!!C.map.brushContains&&(C.map.bushes||[]).some(b=>C.map.brushContains(b,u.x,u.y)),
  validate(u,i){if(i===1&&this.ammo(u)<1){if(u.player)env.toast?.('诱捕器还没有充能');return false}},
  cast(u,c,e){const s=S(u),T=now(),p=Pr(u),a=c.angle;
   if(c.i===0){anim(u,'shoot',.35);shoot(u,c,{v22:'pierce',radius:p.Q.width/2,maxRange:p.Q.range,pierce:true,n:0})}
   if(c.i===1){anim(u,'throw',.3);this.ammo(u);s.ammo--;if(!(s.charge>0))s.charge=m.adjustCooldown(u,1,at(p.W.recharge,u,1));const old=s.zones.filter(z=>z.kind==='trap'&&!z.done);if(old.length>=this.maxAmmo(u))drop(old[0]);zone(u,{kind:'trap',x:c.p.x,y:c.p.y,r:p.W.radius,armed:T+p.W.arm,until:T+at(p.W.life,u,1),event:e})}
   if(c.i===2){anim(u,'shoot',.3);u.angle=a;shoot(u,c,{v22:'net',radius:p.E.width/2,maxRange:p.E.range});dash(u,polar(u,a+Math.PI,p.E.recoil),p.E.recoil/p.E.recoil_speed,2,{type:'LEAP'});u.angle=a}
   if(c.i===3){const t=c.p.target;s.aim={t,event:e,start:T,until:T+p.R.channel};anim(u,'aim',p.R.channel+.2);fx(u,{kind:'mark',x:t.x,y:t.y,r:46,life:p.R.channel,follow:t.id})}},
  projectile(u,p,t){const P=Pr(u);
   if(p.v22==='pierce'){const full=p.n===0||(t.caitTrapped?.[u.id]||0)>now();p.n++;p.radius=P.Q.width2/2;strike(u,t,power(u,0,P.Q)*(full?1:P.Q.falloff),0,p.event,'q')}
   if(p.v22==='net'&&strike(u,t,power(u,2,P.E),2,p.event,'e')){m.slow(t,P.E.slow,P.E.slow_duration,u);if(hero(t))this.prime(u,t,'net')}
   if(p.v22==='ace'){const r=P.R;fx(u,{kind:'burst',x:t.x,y:t.y,r:60,life:.4,big:1});strike(u,t,power(u,3,r)*(1+Math.min(1,u.crit||0)*(r.crit+(ie(u)?r.crit_ie:0))),3,p.event,'r')}},
  beforeAttack(u,t){const s=S(u);if(dist(u,t)>u.range+(u.itemRange||0)+(t.radius||20)&&!this.marked(u,t))return false},
  bonusRange(u){const far=Pr(u).P.range+22-u.range;return units().some(t=>this.marked(u,t)&&alive(t)&&dist(u,t)<=u.range+far+(t.radius||20))?far:0},
  attackStart(u,t,p){const s=S(u),q=Pr(u).P,mark=this.marked(u,t);if(foe(u,t)||!hero(t)){if(mark){delete t.caitMark[u.id];p.locked=true;p.v22Head=mark.kind}else if(this.loaded(u)&&!['tower','nexus','inhibitor'].includes(t.type)){s.shots=0;p.locked=true;p.v22Head='count'}else s.shots=(s.shots||0)+(this.brush(u)?2:1)}},
  attackPacket(u,t,p){if(!p.v22Head)return;const P=Pr(u),q=P.P,crit=Math.min(1,u.crit||0)*(q.crit+(ie(u)?q.crit_ie:0));let v=(u.attack||0)*((hero(t)?tier(u,q.damage,q.levels):q.minion)+crit);if(p.v22Head==='trap')v+=at(P.W.damage,u,1)+P.W.bonus_ad_ratio*bad(u);p.damage+=v;p.empowered=true;p.missileSpeed=g(3000);fx(u,{kind:'flash',a:u.angle})},
  attackHit(u,t,p){if(p?.v22Head)fx(u,{kind:'burst',x:t.x,y:t.y,r:34,life:.25})},
  tick(u,dt){const s=S(u),T=now(),p=Pr(u);
   if(learned(u,1)&&this.ammo(u)<this.maxAmmo(u)){s.charge=(s.charge>0?s.charge:m.adjustCooldown(u,1,at(p.W.recharge,u,1)))-dt;if(s.charge<=0){s.ammo++;s.charge=0}}else s.charge=0;
   for(const z of s.zones){if(z.kind!=='trap'||z.done)continue;if(T>=z.until){drop(z);continue}if(T<z.armed)continue;const t=foes(u,z,z.r).find(t=>hero(t)&&(t.caitImmune||0)<=T);if(!t)continue;drop(z);t.caitImmune=T+p.W.immune;fx(u,{kind:'web',x:z.x,y:z.y,r:54,life:.5});(t.caitTrapped??={})[u.id]=T+p.W.reveal;m.control(t,'root',p.W.root,u,{abilityId:1});core.emit('AbilityHit',u,t,{castId:z.event?.castId,abilityId:1});this.prime(u,t,'trap')}
   const A=s.aim;if(A){const t=A.t,lost=!alive(t)||t.untargetable>0;if(lost||core.hardLocked(u)||u.silence>0){s.aim=null;s.anim=null;u.cd[3]=Math.min(u.cd[3],p.R.cancel_cooldown)}else{u.angle=ang(u,t);if(T>=A.until-EPS){s.aim=null;m.sfx?.(u,'shot');anim(u,'recoil',.35);const a=ang(u,t);proj(u,{dx:Math.cos(a),dy:Math.sin(a),index:3,event:A.event,speed:p.R.speed,radius:p.R.width/2,maxRange:9000,life:8,onlyHeroes:true,v22:'ace',aim:t})}}}
   for(const b of mine(u,'ace')){if(!alive(b.aim)||b.aim.untargetable>0){b.life=0;continue}const d=dist(b,b.aim)||1;b.dx=(b.aim.x-b.x)/d;b.dy=(b.aim.y-b.y)/d}},
  canMove:u=>!S(u).aim,
  ready(u,i,cd){if(i===1&&learned(u,1)&&this.ammo(u)<1)return Math.max(u.cd[1],S(u).charge||0);return undefined},
  dangers(v,add,p){for(const z of S(v).zones)if(!z.done&&z.kind==='trap')add({key:z.id,x:z.x,y:z.y,r:z.r,at:z.armed,field:1})},
  ult:u=>!!S(u).aim||mine(u,'ace').length>0,window:u=>S(u).aim
 };
 // ═════════════════ 伊泽瑞尔 ═════════════════
 HERO.ezreal={
  surge:u=>S(u).surge?.until>now()?S(u).surge.n:0,
  addSurge(u){const s=S(u),p=Pr(u).P,n=this.surge(u);s.surge={n:Math.min(p.max,n+1),until:now()+p.duration};if(s.surge.n!==n)m.recalc(u)},
  essence(u,t){const k=t?.ezMark?.[u.id];return k&&k.until>now()?k:null},
  detonate(u,t,refund){const k=this.essence(u,t),w=Pr(u).W;if(!k)return;delete t.ezMark[u.id];fx(u,{kind:'burst',x:t.x,y:t.y,r:58,life:.4,big:1});m.deal(t,power(u,1,w),u,'magic',{event:k.event,once:true,hitIndex:'w',abilityId:1});if(refund!=null)u.mp=Math.min(u.maxMana,(u.mp||0)+w.mana_refund+refund)},
  landed(u,t,i){this.addSurge(u);if(i!==1)this.detonate(u,t,at(Pr(u)['QWER'[i]].mana,u,i))},
  cast(u,c,e){const p=Pr(u);
   if(c.i===0){anim(u,'shoot',.25);shoot(u,c,{v22:'mystic',radius:p.Q.width/2,maxRange:p.Q.range})}
   if(c.i===1){anim(u,'shoot',.25);shoot(u,c,{v22:'essence',radius:p.W.width/2,maxRange:p.W.range,pierce:true})}
   if(c.i===2){fx(u,{kind:'puff',x:u.x,y:u.y,r:46});blink(u,{x:c.p.x,y:c.p.y},2);fx(u,{kind:'puff',x:u.x,y:u.y,r:46});anim(u,'cast',.3);const list=foes(u,u,p.E.seek).filter(t=>env.canTarget(u,t)),t=list.find(t=>this.essence(u,t))||list.sort((a,b)=>dist(a,u)-dist(b,u))[0];if(t){u.angle=ang(u,t);proj(u,{target:t,homing:true,index:2,event:e,speed:p.E.speed,v22:'shift'})}}
   if(c.i===3){anim(u,'shoot',.5);shoot(u,c,{v22:'barrage',radius:p.R.width/2,maxRange:p.R.range,pierce:true,life:20})}},
  projectile(u,p,t){const P=Pr(u);
   if(p.v22==='mystic'&&strike(u,t,power(u,0,P.Q),0,p.event,'q')){for(let i=0;i<4;i++)u.cd[i]=Math.max(0,u.cd[i]-P.Q.refund);onHit(u,t,p.event,'ez-q')}
   if(p.v22==='essence'&&(hero(t)||t.epic)){p.pierce=false;p.life=0;if(m.itemEffects?.blockAbility?.(u,t,{event:p.event,abilityId:1}))return;(t.ezMark??={})[u.id]={until:now()+P.W.mark,start:now(),event:p.event};this.addSurge(u);core.emit('AbilityHit',u,t,{castId:p.event?.castId,abilityId:1});fx(u,{kind:'ring',x:t.x,y:t.y,r:36,life:.3})}
   if(p.v22==='shift')strike(u,t,power(u,2,P.E),2,p.event,'e');
   if(p.v22==='barrage'){const r=P.R,small=t.type==='minion'||t.type==='monster'&&!t.epic;strike(u,t,small?at(r.small_damage,u,3)+r.small_bonus_ad*bad(u,3)+r.small_ap*ap(u):power(u,3,r),3,p.event,'r')}},
  attackHit(u,t){this.detonate(u,t,null)},
  bonusAS(u){return this.surge(u)*Pr(u).P.attack_speed},
  tick(u){const s=S(u);if(s.surge&&s.surge.until<=now()){s.surge=null;m.recalc(u)}},
  ult:u=>mine(u,'barrage').length>0
 };
}});
})();
