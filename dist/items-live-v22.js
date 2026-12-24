/* V22 装备同步端游（Data Dragon 16.24.1）：补齐端游有而游戏里没有的装备，并把已有装备的属性、价格、被动数值对齐。
 * 本文件只放数据；效果在 items-live-fx-v22.js。图标全部原创（assets/items/<ID>.png）。
 * 规则：
 * - SYNC 写成 [旧默认值, 端游值]，只有当前值仍等于旧默认值才替换，所以 Excel 配置表里的改动优先。
 * - 不动你自己定过的数值：百分比穿透 +5 个百分点、灵能使之靴 12%、无尽、最后的轻语 18%、三相之力 3333、专属装备、双抗放大 20%、持续伤害每 0.25 秒结算。
 * - 价格取端游价并凑整到 50。鞋子移速、英雄射程按本作地图比例换算，不照搬。
 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C?.items)return;C.itemParams??={};
const L='LEGENDARY',E='EPIC',B='BASIC',S='STARTER',X='CONSUMABLE',SR=['SR'],AR=['ARAM'];
// id, 端游编号, 名字, 分类, 价格, 属性, 合成, 图标字, 颜色, 被动[[名字,说明]], 参数, 其他
const D=[
 // —— 组件 ——
 ['C_2020',2020,'残暴之力','component',1350,{attack:25,abilityHaste:10,armorPenFlat:5},['C_2022','C_1037'],'暴','#c0563b',[],{},{tier:E}],
 ['C_3140',3140,'水银饰带','component',1300,{mr:30},['C_1033'],'银','#b9d6de',[['水银（主动）','移除自己身上除浮空和压制外的所有控制效果（冷却90秒）。']],{active_type:'cleanse',active_cooldown:90},{tier:E}],
 ['C_3155',3155,'海克斯饮魔刀','component',1300,{attack:25,mr:25},['sword','C_1033','sword'],'饮','#9a6bd0',[['生命线','受到将使生命低于30%的魔法伤害时，获得110～280（随等级，远程75%）只吸收魔法伤害的护盾，持续2.5秒（冷却90秒）。']],{threshold:.3,shield_min:110,shield_max:280,ranged:.75,duration:2.5,cooldown:90},{tier:E}],
 ['C_3803',3803,'万世催化石','component',1300,{hp:300,mana:375},['ruby','ruby','C_1027'],'催','#5fb0a8',[['永恒','受到英雄伤害时回复该伤害10%的法力；施放技能时回复25%法力消耗的生命，每次最多20（冷却1秒）。']],{mana_restore:.1,heal_ratio:.25,heal_cap:20,cast_cd:1},{tier:E}],
 ['C_4642',4642,'班德尔玻璃镜','component',900,{ap:20,abilityHaste:10,baseManaRegenPct:1},['C_1004','tome','C_2022'],'镜','#7ad0c8',[],{},{tier:E}],
 ['C_4003',4003,'救生索','component',1600,{attack:25,movePct:.04,armorPenFlat:5},['C_6690','sword'],'索','#7fb7a0',[['灵魂之锚（主动）','标记当前位置，4秒后回到标记处；期间再次使用可提前返回（冷却45秒）。']],{active_type:'anchor',duration:4,active_cooldown:45},{tier:E,modes:AR}],
 // —— 物理 ——
 ['OVERLORDS_BLOODMAIL',2501,'霸王血铠','physical',3300,{attack:40,hp:550},['C_2021','C_2021'],'霸','#b3322e',[['专横','获得相当于额外生命2.5%的攻击力。'],['报复','按已损失生命提高攻击力，最多10%（损失70%生命时达到上限）。']],{hp_to_ad:.025,missing_ad:.1,missing_cap:.7},{group:['熔铸']}],
 ['TITANIC_HYDRA',3748,'巨型九头蛇','physical',3300,{attack:40,hp:600},['C_3077','C_2021','C_1011'],'巨','#d07a35',[['顺劈','普攻额外造成1%最大生命的物理伤害，并对目标身后350码、90°扇形内的敌人造成3%最大生命的物理伤害（远程50%）。'],['刚斩（主动）','重置普攻，下一次普攻改为额外造成4%最大生命，扇形改为9%最大生命的物理伤害（冷却10秒）。']],{hit_hp:.01,splash_hp:.03,active_hit_hp:.04,active_splash_hp:.09,ranged:.5,radius:350,active_type:'titanic',active_cooldown:10},{group:['巨颚']}],
 ['STRIDEBREAKER',6631,'挺进破坏者','physical',3300,{attack:40,hp:450,bonusAS:.25},['C_3077','C_3044','C_1042'],'挺','#c98f3a',[['顺劈','普攻对目标350码内的其他敌人造成40%攻击力的物理伤害（远程20%）。'],['破阵冲击波（主动）','对450码内敌人造成80%攻击力的物理伤害并减速35%，持续3秒；每命中一名英雄获得35%移动速度，3秒内衰减（冷却15秒）。']],{cleave:.4,ranged_cleave:.2,radius:350,active_type:'stride',active_ratio:.8,active_radius:450,slow:.35,slow_duration:3,move:.35,move_duration:3,active_cooldown:15}],
 ['STORMRAZOR',3095,'岚切','physical',3200,{attack:50,bonusAS:.25,crit:.25},['C_1038','C_1018','C_3144'],'岚','#69b7e8',[['盈能·弩箭','移动和普攻积攒盈能（普攻6层，满100层）；满层后的下一次普攻额外造成100魔法伤害，并获得45%移动速度，持续1.5秒。']],{damage:100,move:.45,move_duration:1.5,energized:1}],
 ['MERCURIAL_SCIMITAR',3139,'水银弯刀','physical',3200,{attack:50,mr:35,lifesteal:.1},['C_3140','C_1037','C_1053'],'汞','#c9d3dc',[['水银（主动）','移除自己身上除浮空和压制外的所有控制效果，并获得50%移动速度，持续2秒（冷却90秒）。']],{active_type:'cleanse',move:.5,move_duration:2,active_cooldown:90}],
 ['ENDLESS_HUNGER',2517,'无穷饥渴','physical',3100,{attack:65,omnivamp:.05,tenacity:.2},['C_3133','C_1037','sword'],'饥','#8a2f4a',[['饥馑','获得5+13%额外攻击力的技能急速（远程5+10%）。'],['盛宴','3秒内被你伤害过的敌方英雄阵亡时，获得15%全能吸血，持续8秒。']],{haste_base:5,haste_melee:.13,haste_ranged:.1,vamp:.15,vamp_duration:8,window:3}],
 ['MAW_OF_MALMORTIUS',3156,'玛莫提乌斯之噬','physical',3100,{attack:60,mr:40,abilityHaste:15},['C_3155','C_3133'],'噬','#7a4fb5',[['生命线','受到将使生命低于30%的魔法伤害时，获得200+150%额外攻击力、只吸收魔法伤害的护盾（远程75%），持续3秒，并在战斗结束前获得10%全能吸血（冷却90秒）。']],{threshold:.3,shield:200,bonus_ad:1.5,ranged:.75,duration:3,vamp:.1,cooldown:90}],
 ['SUNDERED_SKY',6610,'焚天','physical',3100,{attack:40,hp:400,abilityHaste:10},['C_2021','C_3133'],'焚','#e8a33d',[['光盾打击','对每名英雄的第一次普攻必定打出80%效果的暴击，并回复90%基础攻击力+4%已损失生命（远程50%），每名英雄冷却10秒。']],{crit_mod:.8,heal_base_ad:.9,heal_missing:.04,ranged:.5,cooldown:10}],
 ['ESSENCE_REAVER',3508,'夺萃之镰','physical',3050,{attack:50,abilityHaste:20,crit:.25},['C_3057','C_3133','C_1018'],'萃','#53b9b0',[['咒刃','施放技能后10秒内，下一次普攻额外造成125%基础攻击力+50×暴击率的物理伤害，并回复相当于该数值50%的法力（冷却1.5秒）。']],{base_ad:1.25,crit_scale:50,mana_ratio:.5}],
 ['BASTIONBREAKER',2520,'破垒者','physical',3000,{attack:55,abilityHaste:15,armorPenFlat:18},['C_2020','C_3134'],'垒','#c7662f',[['成型炸药','技能伤害命中英雄或史诗野怪时，额外造成40+150%穿甲的真实伤害（远程50%），冷却20秒。'],['破坏','3秒内被你伤害过的敌方英雄阵亡后，你对防御塔或史诗野怪的下一次普攻会在3秒内额外造成300+2500%穿甲的真实伤害（远程80%）。']],{damage:40,leth_ratio:1.5,ranged:.5,cooldown:20,window:3,sabotage:300,sabotage_leth:25,sabotage_ranged:.8,sabotage_duration:3},{group:['震爆']}],
 ['YUN_TAL_WILDARROWS',3032,'育恩塔尔荒野箭','physical',3000,{attack:50,bonusAS:.45},['C_1038','C_3144','sword'],'育','#6aa24b',[['熟能生巧','每次普攻永久获得0.4%暴击率（远程0.2%），最多25%。'],['疾风骤雨','普攻英雄时获得30%攻击速度，持续6秒（冷却30秒）；普攻使冷却缩短1秒，暴击时缩短2秒。']],{crit_stack:.004,ranged:.5,crit_max:.25,as:.3,as_duration:6,cooldown:30}],
 ['EXPERIMENTAL_HEXPLATE',3073,'海克斯注力刚壁','physical',3000,{attack:40,hp:450,bonusAS:.2},['C_2021','C_1042','C_3044'],'刚','#5f8fd0',[['海克斯充能','获得30终极技能急速。'],['过载','施放大招后获得50%攻击速度和20%移动速度，持续8秒（远程减半，冷却30秒）。']],{ult_haste:30,as_melee:.5,as_ranged:.25,move_melee:.2,move_ranged:.1,duration:8,cooldown:30}],
 ['HEXTECH_GUNBLADE',3146,'海克斯科技枪刃','physical',3000,{attack:40,ap:80,omnivamp:.1},['C_1053','C_3145','tome'],'枪','#e06a9a',[['闪电弹（主动）','对500码内一名敌方英雄造成175～253（随等级）+30%法强的魔法伤害，并减速25%，持续1.5秒（冷却60秒）。']],{active_type:'gunblade',range:500,damage_min:175,damage_max:253,ap_ratio:.3,slow:.25,slow_duration:1.5,active_cooldown:60}],
 ['TERMINUS',3302,'界弓','physical',3000,{attack:30,bonusAS:.35},['C_3051','C_1043'],'界','#b79be8',[['晦影','普攻额外造成30+10%额外攻击力+10%法强的魔法伤害。'],['交相','普攻英雄时轮流获得光明与黑暗，各持续5秒、最多3层：光明每层+6～8护甲和魔抗，黑暗每层+10%护甲穿透和法术穿透。']],{base:30,bonus_ad:.1,ap:.1,res:[6,7,8],pen:.1,max_stacks:3,duration:5}],
 ['EDGE_OF_NIGHT',3814,'夜之锋刃','physical',3000,{attack:50,hp:250,armorPenFlat:15},['C_3134','C_2021'],'夜','#4b4f8c',[['废除','格挡下一个敌方技能（冷却40秒，与英雄战斗后重新计时）。']],{cooldown:40}],
 ['CHEMPUNK_CHAINSWORD',6609,'炼金朋克链锯剑','physical',3000,{attack:45,hp:450,abilityHaste:15},['C_3123','C_1011','C_3133'],'锯','#7dbb3c',[['重伤','对敌方英雄造成物理伤害时施加3秒、40%的重伤。']],{gw:.4,gw_duration:3}],
 ['IMMORTAL_SHIELDBOW',6673,'不朽盾弓','physical',3000,{attack:55,crit:.25},['C_1037','C_6670'],'盾','#d8b24a',[['生命线','受到将使生命低于30%的伤害时，获得400～700（9级起每级+30，远程80%）的护盾，持续3秒（冷却90秒）。']],{threshold:.3,shield:400,per_level:30,from_level:9,ranged:.8,duration:3,cooldown:90}],
 ['VOLTAIC_CYCLOSWORD',6699,'电震涡流剑','physical',3000,{attack:55,abilityHaste:10,armorPenFlat:10},['C_2020','sword','sword'],'涡','#59c1f0',[['盈能·苍穹','移动和普攻积攒盈能（普攻6层，满100层）；满层后的下一次普攻或技能伤害额外造成目标9%当前生命的物理伤害（远程7%，非英雄最多200），并获得15穿甲（远程12），持续4秒。']],{melee_pct:.09,ranged_pct:.07,cap:200,leth_melee:15,leth_ranged:12,leth_duration:4,energized:1},{group:['蓄雷']}],
 ['STATIKK_SHIV',3087,'斯塔缇克电刃','physical',3000,{attack:45,ap:45,bonusAS:.3,movePct:.04},['C_3144','C_3113','C_1037'],'电','#ffd447',[['盈能·电火花','移动和普攻积攒盈能（普攻15层，满100层）；满层后的下一次普攻放出连锁闪电，对500码内4～7名敌人（随等级）各造成60魔法伤害（对小兵和野怪90）。']],{damage:60,minion_damage:90,range:500,targets:[[1,4],[6,5],[10,6],[14,7]],bonus_stacks:9,energized:1},{group:['雷涌']}],
 ['MANAMUNE',3004,'魔宗','physical',2900,{attack:35,mana:500,abilityHaste:15},['C_3070','C_3133','sword'],'宗','#3f7fd0',[['敬畏','获得相当于最大法力2%的攻击力。'],['法力流','普攻和技能命中+3最大法力（英雄翻倍；最多存4次，每8秒恢复1次），叠满360点进化为魔切。']],{mana_ad:.02,mana_per:3,champ_mult:2,charges:4,charge_time:8,cap:360,evolve:'MURAMANA'},{groups:['tear']}],
 ['MURAMANA',3042,'魔切','upgrade',2900,{attack:35,mana:1000,abilityHaste:15},[],'切','#2f9fe8',[['敬畏','获得相当于最大法力2%的攻击力。'],['冲击','普攻英雄额外造成1.2%最大法力的物理伤害；伤害型技能对英雄额外造成4%最大法力的物理伤害（远程3%，每次施法对每个目标一次）。']],{mana_ad:.02,hit_mana:.012,ability_melee:.04,ability_ranged:.03},{groups:['tear'],hidden:true}],
 ['PROFANE_HYDRA',6698,'亵渎九头蛇','physical',2850,{attack:55,abilityHaste:10,armorPenFlat:18},['C_3077','C_2020'],'亵','#6d8f3a',[['顺劈','普攻对目标350码内的其他敌人造成40%攻击力的物理伤害（远程20%）。'],['邪斩（主动）','对450码内敌人造成80%攻击力的物理伤害（冷却10秒）。']],{cleave:.4,ranged_cleave:.2,radius:350,active_type:'profane',active_ratio:.8,active_radius:450,active_cooldown:10},{group:['噬咬']}],
 ['HEXOPTICS_C44',2523,'海克斯镜片C44','physical',2800,{attack:55,crit:.25},['C_1037','C_6670','sword'],'镜','#6fd0c0',[['高倍望远镜','普攻伤害按与目标的距离提高，最多10%（340码外达到上限）。'],['奥术瞄准','3秒内被你伤害过的敌方英雄阵亡时，获得70攻击距离，持续8秒。']],{amp:.1,max_range:340,range_bonus:70,duration:8,window:3}],
 ['WITS_END',3091,'智慧末刃','physical',2800,{mr:45,bonusAS:.5,tenacity:.2},['C_1043','C_1057','C_1043'],'智','#9f7ae0',[['喧争','普攻额外造成45魔法伤害。']],{damage:45}],
 ['UMBRAL_GLAIVE',3179,'黯影阔剑','physical',2800,{attack:60,abilityHaste:15,armorPenFlat:18},['C_3134','C_3133'],'黯','#5a4a80',[['夜行者','没有被敌人看见1秒后，4秒内对英雄的下一次普攻额外造成50+150%穿甲的真实伤害。']],{damage:50,leth_ratio:1.5,unseen:1,ready:4}],
 ['HUBRIS',6697,'狂妄','physical',2800,{attack:55,abilityHaste:10,armorPenFlat:18},['C_3134','C_3133'],'狂','#d0a13c',[['盛名','3秒内被你伤害过的敌方英雄阵亡时，获得15+3×累计参与击杀数的攻击力（远程66.7%），持续90秒。']],{base:15,per:3,ranged:.667,duration:90,window:3}],
 ['FIENDHUNTER_BOLTS',2512,'猎魔人弩箭','physical',2650,{bonusAS:.45,crit:.25,movePct:.04},['C_3086','C_3144'],'猎','#c9485f',[['守夜','获得30终极技能急速。'],['开战弹幕','施放大招后8秒内，接下来3次普攻获得50%攻击速度并必定暴击（80%暴击效果）；如果本来就会暴击，则改为完整暴击并额外造成15%真实伤害（冷却45秒）。']],{ult_haste:30,as:.5,attacks:3,crit_mod:.8,true_pct:.15,duration:8,cooldown:45}],
 ['RAPID_FIRECANNON',3094,'疾射火炮','physical',2650,{bonusAS:.35,crit:.25,movePct:.04},['C_3086','C_3144'],'炮','#e58a3a',[['盈能·神射手','移动和普攻积攒盈能（普攻6层，满100层）；满层时攻击距离+35%（最多100码），下一次普攻额外造成40魔法伤害。']],{damage:40,range_pct:.35,range_max:100,energized:1}],
 ['SERPENTS_FANG',6695,'巨蛇之牙','physical',2500,{attack:55,armorPenFlat:15},['C_3134','C_1037'],'蛇','#4fae6a',[['掠盾者','对敌方英雄造成伤害时，使其获得的护盾降低50%（远程35%），持续3秒；目标尚未受影响时，还会使其现有护盾降低同样比例。']],{melee:.5,ranged:.35,duration:3}],
 ['GHOSTWALKERS_SCIMITAR',4004,'幽魂弯刀','physical',2800,{attack:50,movePct:.04,armorPenFlat:15},['C_4003','C_3134'],'幽','#77c7b0',[['灵魂之锚（主动）','标记当前位置，4秒后回到标记处；期间再次使用可提前返回（冷却45秒）。']],{active_type:'anchor',duration:4,active_cooldown:45},{modes:AR}],
 // —— 法师 ——
 ['DUSK_AND_DAWN',2510,'黄昏与黎明','magic',3100,{ap:60,hp:300,abilityHaste:20,bonusAS:.2},['C_3057','C_1026','C_3067','C_1042'],'昏','#e59a6a',[['咒刃','施放技能后10秒内，下一次普攻额外造成75%基础攻击力+10%法强的魔法伤害，回复10%法强+3%额外生命，并再触发一次攻击特效（冷却1.5秒）。']],{base_ad:.75,ap:.1,heal_ap:.1,heal_hp:.03}],
 ['BLOODLETTERS_CURSE',8010,'放血者的诅咒','magic',2900,{ap:65,hp:400,abilityHaste:15},['C_3147','C_3108'],'咒','#a03a6a',[['恶劣衰朽','对敌方英雄造成魔法伤害时，使其魔抗降低7.5%，持续6秒，最多4层（每0.3秒最多1层）。']],{per_stack:.075,max_stacks:4,duration:6,icd:.3}],
 ['BLACKFIRE_TORCH',2503,'黯炎火炬','magic',2800,{ap:80,mana:600,abilityHaste:20},['C_3802','C_2508'],'炬','#7b5cff',[['邪焰','技能伤害使敌人燃烧3秒，每秒造成20+2%法强的魔法伤害（对野怪40+2%法强）。'],['黯炎','每有一名敌方英雄、史诗野怪或大型野怪受邪焰影响，法术强度提高4%。']],{dps:20,ap_ratio:.02,monster_dps:40,duration:3,ap_pct:.04},{group:['黑焰']}],
 ['ACTUALIZER',2522,'实现器','magic',2800,{ap:90,mana:300,abilityHaste:10},['C_3802','C_1026'],'实','#5b86ff',[['法力成真（主动）','8秒内：技能额外消耗100%法力；技能伤害、治疗和护盾提高15%+0.5%×每100额外法力；基础技能冷却速度加快30%（冷却60秒）。']],{active_type:'actualizer',duration:8,amp:.15,mana_scale:.00005,cd_rate:.3,active_cooldown:60}],
 ['ROD_OF_AGES',6657,'时光之杖','magic',2600,{ap:45,hp:350,mana:500},['C_1026','C_3803'],'时','#4fa3c9',[['时无限','每60秒获得10生命、30法力和3法术强度，最多10层；叠满时等级提升1级。'],['永恒','受到英雄伤害时回复该伤害10%的法力；施放技能时回复25%法力消耗的生命，每次最多20（冷却1秒）。']],{period:60,hp:10,mana:30,ap:3,max_stacks:10,mana_restore:.1,heal_ratio:.25,heal_cap:20,cast_cd:1}],
 ['DAWNCORE',6621,'黎明核心','magic',2500,{ap:45,baseManaRegenPct:1,healShieldPower:.16},['C_1026','C_3114','C_3114'],'黎','#ffcf6a',[['最初之光','每100%基础法力回复获得2%治疗与护盾强度和15法术强度。']],{ap_per:15,power_per:.02}],
 ['IMPERIAL_MANDATE',4005,'帝国指令','magic',2400,{ap:60,abilityHaste:15,baseManaRegenPct:1.5},['tome','C_4642','tome'],'令','#d2a24a',[['控制','带有定身效果的技能获得20技能急速。'],['命令','定身敌方英雄时为其打上标记，4秒内受到的伤害提高7%。']],{haste:20,amp:.07,duration:4}],
 ['REDEMPTION',3107,'救赎','magic',2300,{ap:30,abilityHaste:15,baseManaRegenPct:1,healShieldPower:.1},['C_3108','C_3114'],'赎','#ffe08a',[['干涉（主动）','在指定地点（最远5500码）召唤圣光，2.5秒后为550码内的友方英雄回复150～350（随等级）生命，并对敌方英雄造成10%最大生命的真实伤害（冷却90秒）。']],{active_type:'redemption',range:5500,radius:550,delay:2.5,heal_min:150,heal_max:350,enemy_hp:.1,active_cooldown:90}],
 ['MIKAELS_BLESSING',3222,'米凯尔的祝福','magic',2300,{hp:250,abilityHaste:15,baseManaRegenPct:1,healShieldPower:.12},['C_3067','C_3114'],'米','#9fe0c0',[['纯化（主动）','移除650码内一名友方英雄（优先被控制的队友，也可以是自己）除浮空和压制外的控制效果，并回复100～250（随等级）生命（冷却120秒）。']],{active_type:'mikael',range:650,heal_min:100,heal_max:250,active_cooldown:120}],
 ['WHISPERING_CIRCLET',2526,'耳语头环','magic',2250,{hp:200,mana:300,baseManaRegenPct:.75,healShieldPower:.08},['C_3114','ruby','C_3070'],'语','#7fb4e6',[['和谐','每1000额外法力获得5%治疗与护盾强度。'],['法力流','技能命中+4最大法力（英雄翻倍；最多存5次，每8秒恢复1次），叠满360点进化为歌之权冠。']],{power_per_mana:.00005,mana_per:4,champ_mult:2,charges:5,charge_time:8,cap:360,ability_only:1,evolve:'DIADEM_OF_SONGS'},{groups:['tear']}],
 ['DIADEM_OF_SONGS',2530,'歌之权冠','upgrade',2250,{hp:200,mana:1000,baseManaRegenPct:1,healShieldPower:.08},[],'歌','#5fd0ff',[['和谐','每1000额外法力获得5%治疗与护盾强度。'],['颂歌','为友方英雄提供治疗或护盾时，效果按上述强度提高。']],{power_per_mana:.00005},{groups:['tear'],hidden:true}],
 ['STAFF_OF_FLOWING_WATER',6616,'流水法杖','magic',2250,{ap:35,abilityHaste:10,baseManaRegenPct:1.25,healShieldPower:.1},['C_3108','C_3114'],'流','#3fb8e0',[['湍流','为友方英雄提供治疗或护盾时，你和目标获得40法术强度和15技能急速，持续6秒。']],{ap_buff:40,haste:15,duration:6}],
 ['SHURELYAS_BATTLESONG',2065,'舒瑞娅的战歌','magic',2200,{ap:50,abilityHaste:15,movePct:.04,baseManaRegenPct:1.25},['C_3113','C_4642'],'战','#f0b35a',[['鼓舞演讲（主动）','1000码内的友方英雄获得30%移动速度，持续4秒（冷却75秒）。']],{active_type:'shurelya',radius:1000,move:.3,duration:4,active_cooldown:75}],
 ['ARDENT_CENSER',3504,'炽热香炉','magic',2200,{ap:45,movePct:.04,baseManaRegenPct:1.25,healShieldPower:.1},['C_3113','C_3114'],'香','#ff9b63',[['圣洁化','为友方英雄提供治疗或护盾时，你和目标获得25%攻击速度，普攻额外造成20魔法伤害，持续6秒。']],{as:.25,damage:20,duration:6}],
 ['MOONSTONE_RENEWER',6617,'月石再生器','magic',2200,{ap:25,hp:200,abilityHaste:20,baseManaRegenPct:1.25},['C_3067','C_4642'],'月','#b8c8ff',[['星光恩典','为友方英雄提供治疗或护盾时，连锁到其800码内另一名友方英雄（你自己除外），提供30%的治疗或35%的护盾；附近没有其他队友时作用于原目标。']],{radius:800,heal:.3,shield:.35}],
 ['ECHOES_OF_HELIA',6620,'海力亚的回响','magic',2200,{ap:35,hp:200,abilityHaste:20,baseManaRegenPct:1.25},['C_3067','C_4642'],'响','#8fd8a8',[['灵魂吸取','储存对英雄造成的减免前伤害的30%，最多90～260（随等级）；为友方英雄提供治疗或护盾时消耗全部储存量，为其回复等量生命。']],{store:.3,min:10,cap_base:80,cap_per_level:10}],
 // —— 坦克 / 辅助 ——
 ['PROTOPLASM_HARNESS',2525,'原生质护带','defense',2600,{hp:600,abilityHaste:20},['C_3067','C_1011'],'原','#6fbf8f',[['生命线','受到将使生命低于30%的伤害时，获得100～300（随等级）最大生命，并在5秒内回复100～400（随等级）+175%额外护甲+175%额外魔抗的生命；期间体型+15%、移动速度+10%、韧性+25%（冷却90秒）。']],{threshold:.3,hp_min:100,hp_max:300,heal_min:100,heal_max:400,res_ratio:1.75,move:.1,tenacity:.25,duration:5,cooldown:90}],
 ['BANDLEPIPES',2524,'班德尔音管','defense',2300,{hp:200,armor:20,mr:20,abilityHaste:15},['C_3067','C_1029','C_1033'],'笛','#d99ad0',[['嘹亮旋律','减速或定身敌方英雄后获得20移动速度，并使900码内的友方英雄（包括自己）获得30%攻击速度（远程20%），持续8秒（远程4秒）。']],{move:20,radius:900,as:.3,ranged_as:.667,duration:8,ranged_duration:.5}],
 ['ATMAS_RECKONING',3039,'阿塔玛的清算','defense',2900,{hp:700,abilityHaste:10,crit:.2},['C_1011','C_1018','C_1011'],'塔','#c08a5a',[['大手','每100额外生命获得1%暴击率，最多30%。']],{per_100:.01,cap:.3},{modes:AR}],
 // —— 出门装 / 消耗品 ——
 ['DORANS_BLADE',1055,'多兰之刃','component',450,{attack:10,hp:80,omnivamp:.025},[],'刃','#c98a4a',[],{},{tier:S}],
 ['DORANS_RING',1056,'多兰之戒','component',400,{ap:18,hp:90},[],'戒','#5f9ae0',[['汲取','每秒回复1法力，对敌方英雄造成伤害后5秒内改为每秒2；不使用法力的英雄改为回复45%数值的生命。'],['帮助之手','普攻对小兵额外造成5物理伤害。']],{mana:1,combat_mana:2,combat_duration:5,hp_ratio:.45,minion:5},{tier:S}],
 ['DORANS_SHIELD',1054,'多兰之盾','component',450,{hp:110},[],'盾','#8fa0b0',[['耐久专注','每5秒回复4生命；受到英雄伤害后，8秒内回复最多40生命，已损失生命越多回复越多（远程75%）。'],['帮助之手','普攻对小兵额外造成5物理伤害。']],{regen5:4,regen_max:40,regen_ranged:.75,regen_duration:8,minion:5},{tier:S}],
 ['DORANS_BOW',1086,'多兰之弓','component',400,{attack:7,bonusAS:.15,omnivamp:.015},[],'弓','#a7b85a',[],{},{tier:S}],
 ['DORANS_HELM',1120,'多兰之盔','component',450,{hp:150,armor:8,mr:8},[],'盔','#9aa3a8',[['帮助之手','普攻对小兵额外造成5物理伤害。']],{minion:5},{tier:S}],
 ['CULL',1083,'萃取','component',450,{attack:7},[],'取','#b8b060',[['收割','普攻回复3生命；击杀小兵额外获得1金币，累计100次后再额外获得350金币。']],{heal:3,gold:1,max:100,bonus:350},{tier:S,modes:SR}],
 ['GUARDIANS_BLADE',3177,'守护者之刃','component',950,{attack:30,hp:150,abilityHaste:15},[],'守','#d0884a',[],{},{tier:S,groups:['GUARDIAN_STARTER'],modes:AR}],
 ['GUARDIANS_HAMMER',3184,'守护者战锤','component',950,{attack:25,hp:150,lifesteal:.05},[],'锤','#c8703a',[],{},{tier:S,groups:['GUARDIAN_STARTER'],modes:AR}],
 ['GUARDIANS_HORN',2051,'守护者号角','component',950,{hp:150},[],'号','#a08a6a',[['恢复','每5秒回复20生命。'],['不屈不挠','受到英雄的普攻和技能伤害减少15点（持续伤害减少3.75点）。']],{regen5:20,block:15,dot_mod:.25},{tier:S,groups:['GUARDIAN_STARTER'],modes:AR}],
 ['GUARDIANS_ORB',3112,'守护者法球','component',950,{ap:50,hp:150},[],'球','#7a8ae8',[['恢复','每5秒回复10法力；不使用法力的英雄改为回复15生命。']],{mana5:10,hp5:15},{tier:S,groups:['GUARDIAN_STARTER'],modes:AR}],
 ['HEALTH_POTION',2003,'生命药水','component',50,{},[],'药','#e04a5a',[['饮用（主动）','15秒内回复120生命，用后消失。']],{active_type:'potion',heal:120,duration:15,consume:1},{tier:X}],
 ['REFILLABLE_POTION',2031,'复用型药水','component',150,{},[],'复','#e07a4a',[['饮用（主动）','12秒内回复100生命；最多2次，回到商店时补满。']],{active_type:'potion',heal:100,duration:12,charges:2},{tier:X}],
 ['ELIXIR_OF_IRON',2138,'钢铁合剂','component',500,{},[],'铁','#9ab0c0',[['饮用（主动）','需要9级。3分钟内获得300生命、25%韧性，体型变大；你走过的路径上友方英雄移动速度提高15%。用后消失。']],{active_type:'elixir',duration:180,level:9,consume:1},{tier:X}],
 ['ELIXIR_OF_SORCERY',2139,'巫术合剂','component',500,{},[],'巫','#8a6ae0',[['饮用（主动）','需要9级。3分钟内获得50法术强度和15%法力回复；对英雄或防御塔造成伤害时额外造成25真实伤害（对英雄冷却5秒）。用后消失。']],{active_type:'elixir',duration:180,level:9,consume:1,damage:25,cooldown:5},{tier:X}],
 ['ELIXIR_OF_WRATH',2140,'愤怒合剂','component',500,{},[],'怒','#e0503a',[['饮用（主动）','需要9级。3分钟内获得30攻击力，对英雄造成的物理伤害回复其12%的生命。用后消失。']],{active_type:'elixir',duration:180,level:9,consume:1,vamp:.12},{tier:X}]
];
const LABEL={attack:'攻击力',ap:'法强',hp:'生命',mana:'法力',armor:'护甲',mr:'魔抗',bonusAS:'攻速',crit:'暴击',lifesteal:'生命偷取',omnivamp:'全能吸血',movePct:'移速',abilityHaste:'技能急速',armorPenFlat:'穿甲',armorPenPct:'护甲穿透',magicPenFlat:'法术穿透',magicPenPct:'百分比法穿',baseHpRegenPct:'基础生命回复',baseManaRegenPct:'基础法力回复',healShieldPower:'治疗与护盾强度',tenacity:'韧性',speed:'移速',slowResistance:'减速抗性'};
const PCT=new Set(['bonusAS','crit','lifesteal','omnivamp','movePct','armorPenPct','magicPenPct','baseHpRegenPct','baseManaRegenPct','healShieldPower','tenacity','slowResistance']);
const statText=s=>Object.entries(s).filter(([,v])=>v).map(([k,v])=>(LABEL[k]||k)+' +'+(PCT.has(k)?+(v*100).toFixed(1)+'%':v)).join(' · ');
const byId=id=>C.items.find(i=>i.id===id),names=C.itemPassiveNames22??={},groups=C.itemHiddenGroups22??={},price=C.livePrices22??={},riot=C.itemRiotIds22??={};
for(const[id,rid,name,category,cost,stats,recipe,icon,color,passives,params,o={}]of D){
 names[id]=passives;price[id]=cost;riot[id]=rid;if(o.group)groups[id]=o.group;
 if(byId(id))continue;
 const passive=passives.map(([n,t])=>n+'：'+t).join(''),st=statText(stats),tier=o.tier||(o.hidden?'SPECIAL':L);
 C.items.push({id,name,category,stats:{...stats},passive,uniqueGroups:o.groups||[],icon,color,quality:tier===L?'传说':'',sellRatio:tier===S?.4:.7,statText:st,desc:[st,passive].filter(Boolean).join('；'),cost,recipe:[...recipe],components:[...recipe],buildsInto:[],availableModes:o.modes||['SR','ARAM'],tier,iconUrl:'assets/items/'+id+'.png',boots:false,legendary:tier===L,shopHidden:!!o.hidden,purchaseRestrictions:'NONE',v22:true});
 C.itemParams[id]={active_type:'none',...params};
}
C.newItems22=D.map(d=>d[0]);
// 与新装备效果相同的旧装备归为同一组，被动不叠加（属性照常）
Object.assign(groups,{FORGED_HEART:['熔铸'],GIANT_MAW:['巨颚'],THUNDER_RING_BLADE:['蓄雷'],SIEGE_HORN:['震爆'],HERETIC_HYDRA:['噬咬'],EMBER_LANTERN:['黑焰'],STORM_EDGE:['雷涌'],DIMENSION_BLADE:[]});
// —— 已有装备对齐端游 ——
const STAT_SYNC={
 bork:{bonusAS:[.3,.25],lifesteal:[.12,.1]},blood:{attack:[75,80]},cleaver:{attack:[40,45]},youmuu:{abilityHaste:[15,0],armorPenFlat:[15,18]},
 deathdance:{armor:[45,50]},guardian:{attack:[45,55],armor:[40,45]},phantom:{bonusAS:[.4,.65],movePct:[.07,.1]},luden:{abilityHaste:[20,10]},liandry:{ap:[70,60]},
 sunfire:{armor:[40,50],abilityHaste:[15,10]},thornmail:{hp:[200,150]},frozen:{armor:[80,75]},nature:{mr:[60,55],movePct:[0,.04]},
 warmog:{hp:[700,1000],abilityHaste:[20,0]},deadman:{armor:[70,55],slowResistance:[0,.15]},kaenic:{hp:[350,400],baseHpRegenPct:[0,1]},
 MALIGNANCE:{abilityHaste:[20,15]},HEXTECH_ROCKETBELT:{ap:[70,60],abilityHaste:[15,10]},ICEBORN_GAUNTLET:{abilityHaste:[15,20]},C_3108:{ap:[35,25]},C_4630:{magicPenFlat:[.13,0]}
};
const PARAM_SYNC={
 bork:{melee_current_hp_onhit:[.085,.09],ranged_current_hp_onhit:[.07,.06],drain_duration:[1.5,1],drain_cd:[30,15],ranged_drain_slow:[undefined,.15]},
 cleaver:{melee_ms_to_fully_shredded:[40,20]},
 youmuu:{melee_ooc_ms:[30,20],ranged_ooc_ms:[20,10],active_type:['none','youmuu'],melee_move:[undefined,.2],ranged_move:[undefined,.15],melee_duration:[undefined,6],ranged_duration:[undefined,4],active_cooldown:[undefined,45]},
 guardian:{revive_cd:[180,300],max_mana_on_revive:[.3,1]},
 phantom:{as_per_stack:[.06,0],ms_per_stack:[.01,0]},
 luden:{echo_ap_ratio:[.08,.05],echo_cd:[9,12],per_missing_target_ap_ratio:[.016,.01]},
 liandry:{monster_cap_per_second:[undefined,40]},
 morello:{gw_percent:[.5,.4]},
 archangel:{mana_refund:[.25,0],max_procs_per_10s:[3,0],mana_stack_cap:[700,360],evolved_shield_hp_pct:[.35,.3],mana_per:[undefined,5],champ_mult:[undefined,2],charges:[undefined,5],charge_time:[undefined,8],cap:[undefined,360],ability_only:[undefined,1],evolve:[undefined,'seraph']},
 thornmail:{gw:[.5,.4],bonus_armor_ratio:[.06,.1],bonus_hp_ratio:[.01,0]},
 
 frozen:{aura_radius:[650,700],enemy_as_slow:[.25,.2]},
 nature:{max_stacks:[4,8]},
 warmog:{required_bonus_hp:[1250,2000],damage_free_time:[5,8],max_hp_regen_per_second:[.035,.03],heal_shield_amp:[.3,0],item_hp_amp:[undefined,.12]},
 deadman:{full_momentum_extra_ms:[40,20],full_momentum_damage:[100,40],base_ad_ratio:[undefined,1],melee_full_momentum_slow:[.5,0]},
 kaenic:{magic_damage_free_time:[12,15],shield_base_min:[50,0],shield_base_max:[150,0],max_hp_shield_ratio:[.14,.15]},
 KRAKEN_SLAYER:{damage_min:[120,150],damage_max:[160,200],missing_hp_amp:[.5,.75]},
 RUNAANS_HURRICANE:{ad_ratio:[.55,.6]},
 ECLIPSE:{shield:[160,150],ranged_multiplier:[.6,.5]},
 SPEAR_OF_SHOJIN:{ranged_amp:[undefined,.5]},
 RAVENOUS_HYDRA:{active_ratio:[1,.8],ranged_cleave:[undefined,.5],active_radius:[undefined,450]},
 CRYPTBLOOM:{ap_ratio:[.25,.2]},
 HEXTECH_ROCKETBELT:{damage:[100,135],ap_ratio:[.1,.15],active_cooldown:[40,50]},
 UNENDING_DESPAIR:{damage:[1.875,0]},
 HOLLOW_RADIANCE:{radius:[325,300],bonus_hp_ratio:[.004375,.0025],explosion:[20,30],explosion_max_hp_ratio:[.035,0],explosion_bonus_hp_ratio:[undefined,.02],champion_explosion_mult:[undefined,2],champion_explosion_radius:[undefined,500],explosion_radius:[undefined,350]},
 ICEBORN_GAUNTLET:{slow:[.3,.25],ranged_slow:[undefined,.125]},
 LOCKET_OF_THE_IRON_SOLARI:{radius:[600,850]},
 KNIGHTS_VOW:{range:[1000,1250]},
 WINTERS_APPROACH:{hp_mana_ratio:[.08,.15],crowd_amp:[undefined,.8],crowd_radius:[undefined,650]},
 heartsteel:{size_per_1000:[undefined,.03],size_cap:[undefined,.3]},
 C_3077:{active_ratio:[1,.75]},C_4632:{spellshield_cd:[40,60]},C_3082:{reduction_flat:[5,15],reduction_per_max_hp:[.0035,.005]}
};
// 旧引擎读 config 的 itemDefaults，不在 itemParams 里的几项（items-v6 启动时合并，同样只替换旧默认值）
C.itemDefaultSync22={seraph:{apManaRatio:[.03,.02],shieldBase:[100,0],shieldManaRatio:[.15,.18],cooldown:[60,90]},sunfire:{radius:[325,300]}};
const RENAME={riftmaker:['峡谷制造者','裂隙制造者'],NAVORI_FLICKERBLADE:['纳沃利迅刃','纳沃利烁刃'],MALIGNANCE:['焚天恶咒','残疫'],CRYPTBLOOM:['绽灵花','蜕生'],HOLLOW_RADIANCE:['败魔盔甲','璀璨回响']};
// 端游价格（凑整到 50）。你定过价的不在表里：无尽、百分比穿透类、三相之力、纳沃利烁刃、专属装备、原创装备。
Object.assign(price,{bork:3200,blood:3400,cleaver:3000,youmuu:2800,deathdance:3300,guardian:3200,phantom:2650,deathcap:3500,luden:2750,liandry:3000,morello:2850,archangel:2900,seraph:2900,riftmaker:3100,rylai:2600,lich:2900,heartsteel:3000,sunfire:2800,thornmail:2450,armor:2750,/* 兰顿保留原定制版 */frozen:2500,nature:2800,warmog:3100,deadman:2900,kaenic:2900,KRAKEN_SLAYER:3000,THE_COLLECTOR:3000,GUINSOOS_RAGEBLADE:3000,RUNAANS_HURRICANE:2650,ECLIPSE:2900,SPEAR_OF_SHOJIN:3100,RAVENOUS_HYDRA:3300,SHADOWFLAME:3200,STORMSURGE:2800,NASHORS_TOOTH:2900,HORIZON_FOCUS:2700,COSMIC_DRIVE:3000,MALIGNANCE:2700,BANSHEES_VEIL:3000,ZHONYAS_HOURGLASS:3250,HEXTECH_ROCKETBELT:2650,JAKSHO_THE_PROTEAN:3200,UNENDING_DESPAIR:2800,HOLLOW_RADIANCE:2800,ICEBORN_GAUNTLET:2900,SPIRIT_VISAGE:2700,ABYSSAL_MASK:2650,LOCKET_OF_THE_IRON_SOLARI:2200,KNIGHTS_VOW:2300,ZEKES_CONVERGENCE:2200,WINTERS_APPROACH:2400,
 C_1038:1300,C_1037:900,C_1018:600,C_1053:900,C_1043:700,C_1042:250,C_3057:900,C_2022:250,C_3044:1100,C_3051:1200,C_3067:800,C_3123:800,C_3134:1000,C_2019:1100,C_3133:1050,C_1058:1200,C_3802:1200,C_1027:300,C_3145:1100,C_3147:1300,C_2508:900,C_3108:850,C_3916:800,C_3113:900,C_3801:800,C_6660:900,C_3076:800,C_3082:1000,C_3024:900,C_1057:850,C_1033:400,C_3066:800,C_3105:1100,C_3211:1250,C_1082:350,C_3144:600,C_6670:1300,C_2021:1150,C_3077:1200,C_4632:1600,C_2420:1600,C_3114:600,C_1004:200});
Object.assign(names,{
 bork:[['雾之锋','普攻附带目标当前生命9%（远程6%）的物理伤害，至少15点，对野怪最多100点。'],['抓挠之影','普攻命中同一英雄3次后，使其减速30%（远程15%），持续1秒（冷却15秒）。']],
 cleaver:[['切割','对敌方英雄造成物理伤害时叠1层，每层削减6%护甲，最多5层（30%），持续6秒。'],['热烈','造成物理伤害后获得20移动速度（远程减半），持续2秒。']],
 youmuu:[['鬼影萦绕','脱离英雄战斗3秒后获得20移动速度（远程10）。'],['鬼魂步伐（主动）','获得20%移动速度，持续6秒（远程15%，4秒；冷却45秒）。']],
 guardian:[['重生','受到致命伤害时进入4秒复活状态，随后回复50%基础生命和全部法力（冷却300秒）。']],
 phantom:[]/* 端游的「幽灵」是无视单位碰撞，本游戏单位本来就不互相阻挡 */,
 luden:[['回声','技能命中时对主目标及最多5个附近敌人额外造成75+5%法强的魔法伤害；附近每少1个目标，剩余回声改为命中主目标，造成20%回声伤害（冷却12秒）。']],
 liandry:[['折磨','技能使敌人灼烧3秒，每秒造成目标最大生命2%的魔法伤害（对野怪每秒最多40）。'],['受苦','与敌方英雄战斗中每秒造成的伤害+2%，最多+6%。']],
 morello:[['重伤','对敌方英雄造成魔法伤害时施加3秒、40%的重伤。']],
 archangel:[['敬畏','获得相当于额外法力1%的法术强度。'],['法力流','技能命中+5最大法力（英雄翻倍；最多存5次，每8秒恢复1次），叠满360点进化为炽天使之拥。']],
 seraph:[['敬畏','获得相当于额外法力2%的法术强度。'],['生命线','受到伤害使生命低于30%时，获得18%最大法力的护盾，持续3秒（冷却90秒）。']],
 heartsteel:[['庞然吞食','在700码内的敌方英雄附近停留3秒后，下一次对其普攻额外造成70+6%自身最大生命的物理伤害，并永久获得该伤害10%的最大生命（每名英雄冷却30秒）。'],['歌利亚巨人','每1000最大生命使体型变大3%，最多30%。']],
 sunfire:[['献祭','受到或造成伤害后，每秒对300码内敌人造成20+1.5%额外生命的魔法伤害（野怪×1.3，小兵×1.75～2.5）。']],
 thornmail:[['荆棘','被普攻命中时，对攻击者造成20+10%额外护甲的魔法伤害，并施加3秒、40%的重伤。']],
 
 frozen:[['凛冬之抚','700码内的敌方英雄攻击速度降低20%。']],
 nature:[['坚定','受到敌方英雄魔法伤害时叠1层，持续7秒；叠满8层时获得70魔抗和6%移动速度。']],
 warmog:[['狂徒之心','额外生命达到2000且8秒未受伤时，每秒回复3%最大生命。'],['狂徒之活力','获得装备提供生命值12%的额外生命。']],
 deadman:[['沉船者','移动时积攒动能（每15码1层，最多100层），最多+20移动速度；下一次普攻消耗动能，额外造成最多40+100%基础攻击力的物理伤害。'],['永不沉没','减速抗性+15%。']],
 kaenic:[['法师之祸','15秒未受到魔法伤害时，获得15%最大生命、只吸收魔法伤害的护盾。']],
 KRAKEN_SLAYER:[['放倒它','每第3次普攻额外造成150～200（随等级）物理伤害，目标已损失生命越多伤害越高（最多+75%）；远程为80%。']],
 RUNAANS_HURRICANE:[['风怒','远程普攻出手时，同时向主目标450码内另外2个敌人各发射1发小号的普攻子弹：伤害为这次普攻的60%，暴击、攻击特效和英雄自带的普攻效果与原普攻相同。']],
 ECLIPSE:[['永升之月','2秒内用两次不同的攻击或技能命中英雄时，获得150+40%额外攻击力的护盾，持续2秒（远程50%，冷却6秒）。']],
 SPEAR_OF_SHOJIN:[['龙之力量','获得25基础技能急速。'],['专注意志','技能命中叠1层，每层技能伤害+3%（远程1.5%），最多4层，持续6秒（不增强真实伤害）。']],
 RAVENOUS_HYDRA:[['顺劈','普攻对目标350码内的其他敌人造成40%攻击力的物理伤害（远程20%）。'],['血斩（主动）','对450码内敌人造成80%攻击力的物理伤害，享受生命偷取（冷却10秒）。']],
 CRYPTBLOOM:[['死中焕生','3秒内参与击杀英雄时，为600码内的友方英雄回复100+20%法强的生命（冷却60秒）。']],
 HEXTECH_ROCKETBELT:[['超音速（主动）','向前冲刺275码，并发射7枚火箭，造成135+15%法强的魔法伤害（冷却50秒）。']],
 UNENDING_DESPAIR:[['苦楚','与英雄战斗中持续对650码内敌方英雄造成魔法伤害（每4秒共3%额外生命，分0.25秒结算），并回复造成伤害250%的生命。']],
 HOLLOW_RADIANCE:[['献祭','受到或造成伤害后3秒内，每秒对300码内敌人造成15+1%额外生命的魔法伤害（每0.25秒结算）。'],['荒弃','击杀敌人时对其周围350码造成30+2%额外生命的魔法伤害；参与击杀英雄时伤害翻倍，范围500码。']],
 ICEBORN_GAUNTLET:[['咒刃','施放技能后10秒内，下一次普攻额外造成150%基础攻击力的物理伤害，并在目标周围300码生成冰霜区域，减速25%（远程12.5%）持续2秒（冷却1.5秒）。']],
 LOCKET_OF_THE_IRON_SOLARI:[['虔诚（主动）','为850码内的友方英雄提供290～360（随等级）的护盾，2.5秒内衰减（冷却90秒）。']],
 KNIGHTS_VOW:[['立誓（主动）','绑定1250码内的一名友方英雄。'],['牺牲','绑定的队友在1250码内时，替其承受14%伤害，并按其对英雄造成伤害的12%回复生命。']],
 WINTERS_APPROACH:[['敬畏','获得相当于额外法力15%的生命。'],['法力流','普攻和技能命中+3最大法力（英雄翻倍；最多存4次，每8秒恢复1次），叠满360点进化为末日寒冬：定身或减速（减速仅限近战）敌方英雄时，获得100+4.5%当前法力的护盾，持续3秒，附近不止1名敌方英雄时提高80%（冷却8秒）。']]
});
for(const[id,st]of Object.entries(STAT_SYNC)){const it=byId(id);if(!it)continue;for(const[k,[o,n]]of Object.entries(st))if(Math.abs((it.stats[k]||0)-o)<1e-9){if(n)it.stats[k]=n;else delete it.stats[k];if(typeof it[k]==='number')it[k]=n}}
for(const[id,ps]of Object.entries(PARAM_SYNC)){for(const p of new Set([C.itemParams[id],byId(id)?.params]))if(p)for(const[k,[o,n]]of Object.entries(ps))if(p[k]===o||o===undefined&&p[k]==null||o==='none'&&!p[k])p[k]=n}
for(const[id,[o,n]]of Object.entries(RENAME)){const it=byId(id);if(it?.name===o)it.name=n;if(C.itemParams[id]?.name===o)C.itemParams[id].name=n}
for(const id of new Set([...Object.keys(STAT_SYNC),...Object.keys(PARAM_SYNC)])){const it=byId(id);if(!it||it.v22)continue;const st=statText(it.stats||{});if(st)it.statText=st;if(names[id])it.passive=names[id].map(([n,t])=>n+'：'+t).join('');it.desc=[it.statText,it.passive].filter(Boolean).join('；')}
C.itemLiveSync22={STAT_SYNC,PARAM_SYNC,RENAME};
// 和端游装备重复的旧装备全部下架（按你的要求）：商店、合成路径、推荐出装和人机都不再出现，左边是下架的，右边是留下的那一件。
C.retiredItems22={FORGED_HEART:'OVERLORDS_BLOODMAIL',GIANT_MAW:'TITANIC_HYDRA',HERETIC_HYDRA:'PROFANE_HYDRA',EMBER_LANTERN:'BLACKFIRE_TORCH',SIEGE_HORN:'BASTIONBREAKER',THUNDER_RING_BLADE:'VOLTAIC_CYCLOSWORD',TIDEBREAK_ARC:'RECOIL_ARC',twinguard:'JAKSHO_THE_PROTEAN',orb:'SHADOWFLAME'};
for(const id of Object.keys(C.retiredItems22)){const it=byId(id);if(it)it.shopHidden=true}
})();
