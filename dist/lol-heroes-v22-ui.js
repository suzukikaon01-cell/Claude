/* 端游英雄包的界面部分：技能说明（skill-text-v21.js）、头顶资源条（resource-bars-v21.js）、二段键提示（recast-ui-v21.js）。
 * 必须在这三个脚本之前加载。写法见 skill-text-v21.js 里 D/V 的注释；说明文字为自写，数字全部读取当前参数。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'lol',
 text:({D,V,L,PC,n,sec,at,byLvl,energy,C,cur})=>{
  const deg=v=>n(v*180/Math.PI)+'°',lvNow=v=>v[Math.min(v.length,Math.max(1,cur()?.level||1))-1];
  const span=v=>n(v[0])+'～'+n(v[v.length-1])+'（随等级）',pspan=v=>v.map(x=>n(x*100)).join('/')+'%（随等级）';
  // 随英雄等级查表的伤害：表 + 加成
  const byTable=(label,table,o={})=>{const u=cur(),b=u?Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0)):0,ex=[o.bad?PC(o.bad)+' 额外AD':'',o.ap?PC(o.ap)+' AP':''].filter(Boolean);return D(label,{x:[span(table),...ex].join(' + '),now:u?lvNow(table)+(o.bad||0)*b+(o.ap||0)*(u.ap||0):null,type:o.type||'magic',note:o.note})};
  return {
akali:{
 P:({p})=>({t:`技能命中敌方英雄后，以他为中心出现一个半径 ${n(p.ring)} 码的光圈（敌人看不到），持续 ${n(p.ring_duration)} 秒。走出光圈，或在 ${n(p.ring)} 码以外命中敌方英雄（比如寒影的末端）后，${n(p.window)} 秒内下次普攻距离增加 ${n(p.range)} 码、不会被取消，并附带魔法伤害。出圈前朝圈外移动、出圈后朝敌方英雄移动时，移速提高 ${pspan(p.speed)}，各持续 ${n(p.speed_duration)} 秒。`,r:[byTable('强化普攻附带',p.damage,{bad:p.bonus_ad_ratio,ap:p.ap_ratio})]}),
 Q:({p})=>({t:`向前方扇形甩出苦无。处于末端 ${n(p.tip)} 码内的敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio,ap:p.ap_ratio,type:'magic'})],cost:energy(p.energy_cost),g:{extra:`夹角 ${deg(p.cone)}`,windup:p.cast.map(v=>n(v*.75)).join('/')}}),
 W:({p})=>({t:`在身前放出烟雾，持续 ${L(p.duration)} 秒，从半径 ${n(p.radius)} 码向外扩成 ${n(p.radius_max)} 码的一圈，开头扩得快。在烟雾里隐身，点燃照不出来；普攻和施放技能会现身 ${p.reveal.map(n).join('/')} 秒（随等级），敌人要过 ${n(p.relock)} 秒才会自动重新锁定。立即回复 ${n(p.restore)} 能量，烟雾存在期间能量上限提高 ${n(p.extra_energy)}。移速提高 ${PC(p.speed)}，在 ${n(p.speed_duration)} 秒内衰减。`,cost:'无消耗',g:{radius:p.radius}}),
 E:({p})=>({t:`向后翻跃（可越过墙壁），同时向前掷出手里剑，标记命中的第一个敌人或烟雾，持续 ${n(p.mark)} 秒。再次施放冲向标记目标（距离不限，可越过墙壁）造成伤害，并自动普攻。`,r:[D('手里剑',{base:p.damage,ad:p.ad_ratio,ap:p.ap_ratio,type:'magic'}),D('冲刺',{base:p.recast_damage,ad:p.recast_ad_ratio,ap:p.recast_ap_ratio,type:'magic'})],cost:energy(p.energy_cost),g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`第一段穿过目标英雄向前突进，对沿途敌人造成伤害。${n(p.delay)} 秒后、${n(p.window)} 秒内可再次施放，朝指定方向突进 ${n(p.range2)} 码，伤害随目标已损失生命提高，最多 ${PC(p.missing_bonus)}（损失 ${PC(p.missing_cap)} 时达到）。两段都能越过墙壁。`,r:[D('第一段',{base:p.damage,bad:p.bonus_ad_ratio,ap:p.ap_ratio,type:'magic'}),D('第二段',{base:p.damage2,ap:p.ap_ratio2,type:'magic'})],cost:'无消耗',g:{width:p.width}})},
zed:{
 P:({p})=>({t:`普攻生命低于 ${PC(p.below)} 的敌人时附带魔法伤害，同一目标 ${n(p.cooldown)} 秒内只触发一次。对野怪只有 ${PC(p.monster)}，最多 ${n(p.cap)}。`,r:[V('附带伤害',pspan(p.damage)+' 目标最大生命 魔法伤害')]}),
 Q:({p})=>({t:`掷出手里剑，贯穿所有敌人；命中第一个之后只造成 ${PC(p.falloff)} 伤害。影子会朝同一落点一起掷出，伤害分别计算。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],cost:energy(p.energy_cost),g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`向前派出一个影子，停留 ${n(p.duration)} 秒，会同步施放 Q 和 E。再次施放与影子换位（${n(p.swap_range)} 码内）。同一次 Q 或 E 被本体和影子重复命中同一目标时，回复 ${L(p.restore)} 能量。没有前摇，可以在 Q 出手期间使用。`,cost:energy(p.energy_cost),g:{speed:p.speed}}),
 E:({p})=>({t:`本体和影子同时旋斩四周，同一目标只受到一次伤害。被影子斩中的敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；被多次斩中时减速变为 ${n(p.double)} 倍。本体每斩中一名英雄，分身冷却减少 ${n(p.refund)} 秒。没有前摇，不打断移动和普攻。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],cost:energy(p.energy_cost),range:false,g:{radius:p.radius,extra:`影子半径 ${n(p.shadow_radius)} 码`}}),
 R:({p})=>({t:`隐没 ${n(p.vanish)} 秒并不可被选中，随后冲过目标英雄，留下死亡印记。${n(p.mark)} 秒后印记引爆，附加期间你对其造成的物理和魔法伤害（减免前）的 ${PC(p.stored)}。起手位置留下一个影子，持续 ${n(p.shadow)} 秒，再次施放可与其换位。`,r:[D('引爆',{ad:p.ad_ratio,note:'另加储存的伤害'})],cost:'无消耗'})},
katarina:{
 P:({p})=>({t:`对英雄造成伤害后 ${n(p.window)} 秒内参与击杀，全部技能冷却减少 ${n(p.refund)} 秒。捡起匕首时斩击四周，对英雄触发攻击特效，并使瞬步的剩余冷却减少其总冷却的 ${pspan(p.reset)}。匕首在地上停留 ${n(p.stay)} 秒。`,r:[(()=>{const u=cur(),k=u?.level>=16?3:u?.level>=11?2:u?.level>=6?1:0,b=u?Math.max(0,(u.attack||0)-(u.baseAttack??0)):0;return D('匕首斩击',{x:`${span(p.damage)} + ${PC(p.bonus_ad_ratio)} 额外AD + ${pspan(p.ap_ratio)} AP`,now:u?lvNow(p.damage)+p.bonus_ad_ratio*b+p.ap_ratio[k]*(u.ap||0):null,type:'magic'})})()]}),
 Q:({p})=>({t:`掷出匕首，命中后再弹向附近 ${n(p.bounces)} 个敌人。命中第一个目标 ${n(p.land)} 秒后，匕首落在其身后。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],cost:'无消耗',g:{extra:`弹跳 ${n(p.bounce)} 码`,speed:p.speed}}),
 W:({p})=>({t:`将一把匕首抛向空中，${n(p.land)} 秒后落在原地；移速提高 ${PC(p.speed)}，在这段时间内衰减。`,cost:'无消耗',range:false}),
 E:({p})=>({t:`瞬移到指定位置附近的匕首、友军或敌人身边（优先匕首），并攻击最近的敌人，触发攻击特效，重置普攻。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio,ap:p.ap_ratio,type:'magic'})],cost:'无消耗',g:{extra:`攻击半径 ${n(p.radius)} 码`}}),
 R:({p})=>({t:`旋转 ${n(p.duration)} 秒，不断向最近的 ${p.targets} 名敌方英雄掷出匕首，每把触发 ${PC(p.on_hit)} 效果的攻击特效，并使其受到的治疗降低 ${PC(p.grievous)}，持续 ${n(p.grievous_duration)} 秒。移动或施放其他技能会中断。额外攻速会提高物理部分的伤害。`,r:[(()=>{const u=cur(),as=u?(u.growthBonusAS||0)+(u.bonusAS||0):0;return D('每把物理',{bad:p.ad_part*(1+p.as_scale*as),hits:15})})(),D('每把魔法',{base:p.damage,ap:p.ap_ratio,hits:15,type:'magic'})],cost:'无消耗',range:false,g:{radius:p.radius}})},
talon:{
 P:({p})=>({t:`技能命中英雄或大型野怪时留下一层伤口，持续 ${n(p.duration)} 秒，最多 ${p.max} 层。普攻叠满的目标会使其流血 ${n(p.bleed)} 秒。`,r:[D('流血总伤害',{lv:p.damage,bad:p.bonus_ad_ratio})]}),
 Q:({p})=>({t:`跃向目标造成伤害。目标在 ${n(p.melee)} 码内时改为近身刺击，伤害变为 ${PC(p.crit)}（拥有无尽之刃时再加 ${PC(p.crit_ie)}），下次普攻距离增加 ${n(p.range_bonus)} 码。击杀目标时回复生命并返还 ${PC(p.refund)} 冷却。重置普攻。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('击杀回复',{lv:p.heal,type:'heal'})]}),
 W:({p})=>({t:`向前扇形掷出 ${p.blades} 把飞刀，停留 ${n(p.linger)} 秒后飞回。返回时再次造成伤害，并使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('掷出',{base:p.damage,bad:p.bonus_ad_ratio}),D('返回',{base:p.damage_back,bad:p.bonus_ad_back})],g:{extra:`夹角 ${deg(p.cone)}`,speed:p.speed}}),
 E:({p})=>({t:`翻越面前的墙壁，最远 ${n(p.leap)} 码，翻越速度随移速提高。同一面墙 ${L(p.wall_cooldown)} 秒内不能再翻。`,cost:'无消耗'}),
 R:({p})=>({t:`向四周甩出 ${p.blades} 把飞刀并隐身 ${n(p.stealth)} 秒，移速提高 ${PC(p.speed_bonus)}。隐身结束时飞刀收回，再次造成伤害；若因普攻或 Q 现身，飞刀飞向该目标。${n(p.ready)} 秒后可再次施放提前收回。`,r:[D('每次',{base:p.damage,bad:p.bonus_ad_ratio,hits:2})],range:false,g:{radius:p.radius}})},
ekko:{
 P:({p})=>({t:`普攻和技能第 ${p.hits} 次命中同一敌人时附加伤害，对野怪为 ${PC(p.monster)}；同一目标 ${n(p.immune)} 秒内只触发一次。对英雄触发时，移速提高 ${pspan(p.speed)}，持续 ${p.speed_duration.map(n).join('/')} 秒。`,r:[byTable('附加伤害',p.damage,{ap:p.ap_ratio})]}),
 Q:({p})=>({t:`掷出时间装置，命中第一个英雄或到达末端后展开减速力场，力场内敌人减速 ${PC(p.slow)}，持续 ${n(p.field_time)} 秒，随后飞回你身边，再次造成伤害。`,r:[D('飞出',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('返回',{base:p.damage_back,ap:p.ap_back,type:'magic'})],g:{width:p.width,extra:`力场半径 ${n(p.field_radius[0])}～${n(p.field_radius[1])} 码`,speed:p.speed}}),
 W:({p})=>({t:`被动：普攻生命低于 ${PC(p.below)} 的敌人时，附加已损失生命的魔法伤害（至少 ${n(p.min)}，对小兵和野怪最多 ${n(p.cap)}）。主动：${n(p.delay)} 秒后在目标地点展开力场，持续 ${n(p.duration)} 秒，敌人减速 ${PC(p.slow)}。你进入力场时将其引爆，眩晕其中敌人 ${n(p.stun)} 秒，并获得 ${n(p.shield_duration)} 秒护盾。`,r:[V('被动',`${PC(p.missing)}（每 100 AP +${PC(p.missing_ap*100)}） 目标已损失生命 魔法伤害`),D('护盾',{base:p.shield,ap:p.shield_ap,type:'shield'})],g:{radius:p.radius}}),
 E:({p})=>({t:`向前翻滚（足以穿过薄墙时会越过墙壁），${n(p.window)} 秒内下次普攻距离增加 ${n(p.attack_range)} 码，并瞬移到目标身边。重置普攻。`,r:[D('附加伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 R:({p})=>({t:`停滞 ${n(p.cast)} 秒后回到 ${n(p.back)} 秒前的位置，期间不可选中且不受伤害，落点爆炸。回复生命，回复量随这 ${n(p.back)} 秒内损失的生命提高，最多 ${PC(p.heal_scale)}。`,r:[D('爆炸',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('回复',{base:p.heal,ap:p.heal_ap,type:'heal'})],range:false,g:{radius:p.radius}})},
fizz:{
 P:({p})=>({t:`可以穿过单位。每次受到的伤害减少 ${n(p.flat)} + ${PC(p.ap_ratio)} AP（对野怪为 ${n(p.flat_monster)}），最多减少一半。真实伤害除外。`,r:[V('当前减少',cur()?n(p.flat+p.ap_ratio*(cur().ap||0)):n(p.flat))]}),
 Q:({p})=>({t:`固定向前突刺 ${n(p.range)} 码穿过目标，触发攻击特效和三叉戟的流血，随后自动普攻。`,r:[D('魔法部分',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('物理部分',{ad:p.physical})]}),
 W:({p})=>({t:`被动：普攻使敌人在 ${n(p.bleed_time)} 秒内持续受到伤害。主动：${n(p.window)} 秒内下次普攻距离增加 ${n(p.range)} 码、不会被取消并附加伤害；击杀目标时冷却变为 ${n(p.kill_cooldown)} 秒并返还法力，否则 ${n(p.after)} 秒内每次普攻附加伤害。对建筑只有 ${PC(p.structure)}。重置普攻。`,r:[D('持续伤害',{base:p.bleed,ap:p.bleed_ap,type:'magic'}),D('强化普攻',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('之后每次普攻',{base:p.on_hit,ap:p.on_hit_ap,type:'magic'})],range:false}),
 E:({p})=>({t:`跳上三叉戟，${n(p.perch+p.hop)} 秒内不可被选中，随后落下砸击四周，使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。在三叉戟上再次施放，改为朝指定方向跳出最多 ${n(p.range2)} 码，伤害相同但范围缩小到 ${n(p.radius2)} 码，且没有减速。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 R:({p})=>({t:`掷出诱饵鱼，挂在命中的第一个英雄身上或留在地上，${n(p.delay)} 秒后巨鲨跃出，击飞被挂住的目标 ${n(p.airborne)} 秒并推开周围敌人。飞得越远鲨鱼越大：${n(p.near)} 码内、${n(p.far)} 码内、更远三档，伤害 ${p.mult.map(v=>n(v*100)).join('/')}%，减速 ${p.slow.map(v=>n(v*100)).join('/')}%。`,r:[D('伤害（近距离）',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('伤害（远距离）',{base:p.damage,ap:p.ap_ratio,mult:p.mult[2],type:'magic'})],g:{width:p.width,extra:`鲨鱼半径 ${p.radius.map(n).join('/')} 码`,speed:p.speed}})},
vayne:{
 P:({p})=>({t:`朝 ${n(p.sight)} 码内可见的敌方英雄移动时，移速提高 ${n(p.speed)}；终极时刻期间提高 ${n(p.speed_ult)}。`}),
 Q:({p})=>({t:`向前翻滚，${n(p.window)} 秒内下次普攻附加物理伤害（不会暴击）。重置普攻。`,r:[D('附加伤害',{ad:p.ad_ratio,ap:p.ap_ratio})]}),
 W:({p})=>({t:`被动技能。普攻和恶魔审判连续命中同一目标 ${p.hits} 次时，附加其最大生命百分比的真实伤害，至少 ${L(p.min)}，对野怪最多 ${L(p.cap)}。${n(p.window)} 秒没有命中或更换目标时重新计数。`,r:[V('附加伤害',PC(p.percent)+' 目标最大生命 真实伤害')],cost:'无消耗',range:false}),
 E:({p})=>({t:`射出重弩箭，将目标击退 ${n(p.push)} 码。撞上墙壁时再造成一次伤害，并眩晕 ${n(p.stun)} 秒。计入圣银弩箭的次数。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('撞墙',{base:p.wall_damage,bad:p.wall_bonus_ad})],g:{speed:p.speed}}),
 R:({p})=>({t:`${L(p.duration)} 秒内攻击力提高 ${L(p.attack)}，闪避突袭冷却缩短 ${PC(p.q_cooldown)}，翻滚后隐身 ${n(p.stealth)} 秒（普攻或施放技能会现身）。期间参与击杀英雄，持续时间延长 ${n(p.extend)} 秒，不超过原本时长。`,range:false})},
jinx:{
 P:({p})=>({t:`${n(p.window)} 秒内攻击过的英雄被击杀，或防御塔、水晶被摧毁时，移速提高 ${PC(p.speed)}，在 ${n(p.duration)} 秒内衰减；攻速提高 ${PC(p.attack_speed)}，最多 ${p.max} 层。`}),
 Q:({p})=>({t:`切换武器。机枪：每次普攻叠加攻速，最多 ${p.stacks} 层，持续 ${n(p.window)} 秒，第二、三层各为第一层的一半。火箭：每次普攻消耗 ${n(p.rocket_mana)} 法力，造成 ${PC(p.rocket_ratio)} 伤害并溅射周围 ${n(p.splash)} 码，距离增加 ${L(p.range_bonus)} 码，额外攻速的收益降低 ${PC(p.rocket_as)}。`,r:[V('机枪首层攻速',PC(p.stack))],cost:'无消耗',range:false}),
 W:({p})=>({t:`射出电磁波，命中第一个敌人，使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。额外攻速越高出手越快。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],g:{width:p.width,speed:p.speed,windup:`${n(p.cast[0])}～${n(p.cast[1])}`}}),
 E:({p})=>({t:`抛出 ${p.count} 枚夹子排成一行，${n(p.land+p.arm)} 秒后生效，${n(p.life)} 秒后自行爆炸。英雄踩中时爆炸，并被禁锢 ${n(p.root)} 秒。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 R:({p})=>({t:`发射全图火箭，命中第一个英雄后爆炸。飞行 ${n(p.ramp)} 码内伤害从 ${PC(p.start)} 提高到 100%，并附加目标已损失生命的伤害。周围敌人受到 ${PC(p.splash)} 伤害。`,r:[D('最高伤害',{base:p.damage,bad:p.bonus_ad_ratio}),V('附加',PC(p.missing)+' 目标已损失生命 物理伤害')],range:'全图',g:{width:p.width,radius:p.radius,speed:`${n(p.speed)}，${n(p.far)} 码后 ${n(p.speed_far)}`}})},
caitlyn:{
 P:({p})=>({t:`每 ${p.every} 次普攻（草丛中每 ${p.every_brush} 次）打出一发爆头，附加物理伤害，暴击率越高伤害越高。踩中陷阱或被绳网命中的英雄可以在 ${n(p.range)} 码内立即被爆头一次，不消耗次数。`,r:[(()=>{const u=cur(),k=u?.level>=13?2:u?.level>=7?1:0,c=u?Math.min(1,u.crit||0)*(p.crit+((u.critDamageBonus||0)>0?p.crit_ie:0)):0;return D('对英雄附加',{x:`${pspan(p.damage)} AD + ${PC(p.crit)} 暴击率 × AD`,now:u?(p.damage[k]+c)*(u.attack||0):null})})(),V('对其他目标',`${PC(p.minion)} AD`)]}),
 Q:({p})=>({t:`射出穿透弹，命中第一个目标后变宽，之后的目标只受到 ${PC(p.falloff)} 伤害。踩中陷阱的英雄始终受到全额伤害。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`布置一个捕兽夹，${n(p.arm)} 秒后生效，持续 ${L(p.life)} 秒，最多同时存在 ${L(p.charges)} 个。踩中的英雄被禁锢 ${n(p.root)} 秒，并可被爆头；${n(p.immune)} 秒内不会再次触发。`,r:[D('爆头额外',{base:p.damage,bad:p.bonus_ad_ratio})],cd:`充能 ${L(p.recharge)} 秒`}),
 E:({p})=>({t:`射出绳网并向后跳 ${n(p.recoil)} 码（可越过墙壁）。命中的第一个敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；命中英雄时可对其爆头。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`瞄准一名敌方英雄 ${n(p.channel)} 秒后开枪，子弹会被途中的其他敌方英雄挡下。伤害随暴击率最多提高 ${PC(p.crit)}。瞄准期间被打断时，冷却变为 ${n(p.cancel_cooldown)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{speed:p.speed}})},
ezreal:{
 P:({p})=>({t:`技能每命中一个敌人，攻速提高 ${PC(p.attack_speed)}，持续 ${n(p.duration)} 秒，最多 ${p.max} 层。`}),
 Q:({p})=>({t:`射出能量箭，命中第一个敌人，触发攻击特效，并使全部技能冷却减少 ${n(p.refund)} 秒。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio,ap:p.ap_ratio})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`射出精华，穿过小兵，附着在第一个英雄或史诗野怪上 ${n(p.mark)} 秒。你的下次普攻或技能命中时引爆；用技能引爆会返还该技能的法力并额外回复 ${n(p.mana_refund)}。`,r:[D('引爆',{base:p.damage,bad:p.bonus_ad_ratio,ap:p.ap_ratio,type:'magic'})],g:{width:p.width,speed:p.speed}}),
 E:({p})=>({t:`瞬移到目标位置，并向 ${n(p.seek)} 码内最近的敌人射出魔法箭，优先带有精华的目标。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio,ap:p.ap_ratio,type:'magic'})],g:{speed:p.speed}}),
 R:({p})=>({t:`蓄力 1 秒后射出贯穿全图的能量弹幕，对小兵和普通野怪伤害较低。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio,ap:p.ap_ratio,type:'magic'}),D('对小兵和野怪',{base:p.small_damage,bad:p.small_bonus_ad,ap:p.small_ap,type:'magic'})],range:'全图',g:{width:p.width,speed:p.speed}})}
  }},
 bars:({P})=>({
  talon:(u,m,t)=>{const a=u.v22State?.assault;return a&&!a.back?[{name:'刀阵',value:Math.max(0,a.until-t),max:P('talon').R.stealth,color:'#8fa8ff',unit:'秒'}]:[]},
  katarina:(u,m,t)=>{const a=u.v22State?.lotus;return a?[{name:'死亡莲华',value:Math.max(0,a.until-t),max:P('katarina').R.duration,color:'#ff6a7d',unit:'秒'}]:[]},
  vayne:(u,m,t)=>{const a=u.v22State?.final;return a?[{name:'终极时刻',value:Math.max(0,a.until-t),max:a.full,color:'#ff7a9a',unit:'秒'}]:[]},
  jinx:(u,m,t)=>{const s=u.v22State||{},q=P('jinx').Q;return s.fish?[{name:'火箭',value:1,max:1,color:'#ff7a3c',pips:true}]:u.skillRanks?.[0]?[{name:'机枪',value:s.rev?.until>t?s.rev.n:0,max:q.stacks,color:'#ff8fc4',pips:true}]:[]},
  caitlyn:(u,m,t)=>{const s=u.v22State||{},p=P('caitlyn'),max=p.P.every,cap=u.skillRanks?.[1]?p.W.charges[Math.min(p.W.charges.length,u.skillRanks[1])-1]:0;return[{name:'爆头',value:Math.min(max,s.shots||0),max,color:'#c9b6ff',pips:true},...(cap?[{name:'诱捕器',short:'夹子',value:s.ammo??cap,max:cap,color:'#ffd27a',pips:true}]:[])]},
  ezreal:(u,m,t)=>{const s=u.v22State?.surge;return[{name:'咒能',value:s?.until>t?s.n:0,max:P('ezreal').P.max,color:'#ffe27a',pips:true}]}
 }),
 recast:{
  akali({i,p,s,t,timed}){if(!s)return;if(i===2&&s.mark)return timed(t,'thrust','冲向标记',s.mark.start,s.mark.until,'E2');if(i===3&&s.r)return timed(t,'execute','收割突进',s.r.start,s.r.until,'R2',s.r.ready)},
  zed({i,p,s,t,m,u,timed}){if(!s)return;const Z=m.v22?.HERO?.zed;if(i===1){const z=s.zones.find(z=>z.kind==='shadow'&&z.i===1&&!z.done&&!z.used);if(z)return timed(t,'cloak2','与影子换位',z.start,z.until,'W2')}if(i===3&&Z){const w=Z.window(u);if(w)return timed(t,'cloak2','回到影子',w.start,w.until,'R2',w.ready)}},
  katarina({i,p,s,t,timed}){if(i===3&&s?.lotus)return timed(t,'helm','死亡莲华',s.lotus.start,s.lotus.until,'旋转中')},
  talon({i,p,s,t,timed}){const a=s?.assault;if(i===3&&a&&!a.back)return timed(t,'sweep','收回刀阵',a.start,a.until,'R2',a.ready)},
  fizz({i,p,s,t,timed}){const k=s?.trick;if(i===2&&k?.phase==='jump')return timed(t,'land','再跳一次',k.start,k.perch,'E2',k.start+p.E.recast)},
  jinx({i,s,mode}){if(i===0&&s?.fish)return mode('burst','切回机枪','火箭',1,'火箭')},
  caitlyn({i,p,s,t,timed}){if(i===3&&s?.aim)return timed(t,'spark','瞄准中',s.aim.start,s.aim.until,'瞄准')},
  vayne({i,p,s,t,timed}){if(i===3&&s?.final)return timed(t,'heavy','终极时刻',Math.min(s.final.start,t),s.final.until,'生效中')}
 }});
})();
