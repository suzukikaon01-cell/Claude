/* 十名原创英雄的技能说明、资源条、二段键提示和推荐出装。index.html 不加载；恢复方法见 README.md。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'originals',
 text:({D,V,L,PC,n,sec,at,byLvl,energy,C,cur})=>({
nightveil:{
 P:({p})=>({t:`每次位移留下一缕影丝，最多 ${p.max} 缕，持续 ${n(p.duration)} 秒。有影丝时普攻距离增加 ${n(p.range)} 码，命中后消耗全部影丝造成额外伤害。`,r:[D('每缕影丝',{lv:p.damage,bad:p.bonus_ad_ratio})]}),
 Q:({p})=>({t:`向前突进并划伤沿途敌人。${n(p.window)} 秒内可以再放 ${p.segments-1} 次，不消耗能量。第三段结束时旋身一斩，对周围敌人多造成 ${PC(p.final_bonus)} 伤害并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('每段伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,radius:p.final_radius}}),
 W:({p})=>({t:`在脚下铺开夜幕，持续 ${n(p.duration)} 秒，施放时移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。身在幕中时隐身；普攻或施放技能会现形 ${n(p.reveal)} 秒，之后重新隐身。`,range:false,g:{radius:p.radius}}),
 E:({p})=>({t:`掷出绫镖，标记命中的第一个英雄或野怪 ${n(p.mark)} 秒。标记期间再次施放，会冲到目标身后斩击，并重置普攻。`,r:[D('绫镖',{base:p.damage,bad:p.bonus_ad_ratio}),D('冲刺斩击',{base:p.recast_damage,bad:p.recast_bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`从一名敌方英雄身上穿过并斩击。${n(p.delay)} 秒后可以再放一次，沿指定方向突进 ${n(p.range2)} 码，目标损失的生命越多伤害越高，最多提高 ${PC(p.missing_bonus)}；第二段击杀英雄时返还 ${PC(p.refund)} 冷却并刷新叠步。第二段需在 ${n(p.window)} 秒内施放。`,r:[D('第一段',{base:p.damage,bad:p.bonus_ad_ratio}),D('第二段（目标满血）',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`第二段宽 ${n(p.width2)} 码`}})},
crimsonbell:{
 P:({p})=>({t:`技能在 ${n(p.window)} 秒内每第 ${p.hits} 次命中同一名英雄时触发余音，造成额外伤害，自己移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。`,r:[D('余音',{lv:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:`把铃铛掷到目标地点，${n(p.flight)} 秒后落地震响。铃铛在原地停留 ${n(p.stay)} 秒，最多同时存在 ${p.max} 个。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 W:({p})=>({t:`隐身 ${n(p.stealth)} 秒，移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒；普攻或施放其他技能会现形。之后 ${n(p.window)} 秒内的下一次普攻距离增加 ${n(p.range)} 码，并附带伤害。`,r:[D('普攻附带',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:false}),
 E:({p})=>({t:`冲向瞄准方向上的一枚铃铛，到达时引爆，并返还 ${PC(p.refund)} 冷却。附近没有铃铛时只向前冲 ${n(p.step)} 码。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius,speed:p.dash_speed}}),
 R:({p})=>({t:`自己和场上所有铃铛一起鸣响 ${p.waves} 次，每次间隔 ${n(p.interval)} 秒，期间可以移动。每次使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；最后一次按目标已损失的生命提高伤害，最多 ${PC(p.missing_bonus)}。`,r:[D('每次伤害',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:p.waves})],range:false,g:{radius:p.radius,extra:`铃铛半径 ${n(p.bell_radius)} 码`}})},
sandstinger:{
 P:({p})=>({t:`普攻和技能命中叠加一层蝎毒，最多 ${p.max} 层，持续 ${n(p.duration)} 秒。`,r:[D('每层每秒',{lv:p.dps,bad:p.bonus_ad_ratio})]}),
 Q:({p})=>({t:`挥动尾钩扫过前方，并重置普攻。目标身上每层蝎毒使伤害提高 ${PC(p.per_stack)}。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}}),
 W:({p})=>({t:`潜入沙中最多 ${n(p.duration)} 秒：清除减速，不可被选中，移速提高 ${PC(p.speed)}。时间到或再次施放时破沙而出，击飞周围敌人 ${n(p.airborne)} 秒；命中英雄时刷新掠沙。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],range:false,g:{radius:p.radius}}),
 E:({p})=>({t:'贴着沙面向前掠过，伤害沿途敌人，可以穿过墙壁。',r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width}}),
 R:({p})=>({t:`扑向一名敌方英雄，把对方拖进流沙压制 ${n(p.suppress)} 秒，期间自己不可被选中。伤害分 ${p.ticks} 次造成，最后一次附加目标已损失生命的伤害。`,r:[D('总伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('最后一次附加',{tp:{base:p.missing,of:'目标已损失生命'}})]})},
headhunter:{
 P:({p})=>({t:`对生命低于 ${PC(p.threshold)} 的敌方英雄，普攻和技能伤害提高 ${PC(p.bonus)}。参与击杀英雄后移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒，并刷新锁魂钩。`}),
 Q:({p})=>({t:`扇形掷出 ${p.knives} 把飞刀。同一目标被多把命中时，第二把起只造成 ${PC(p.repeat)} 伤害。`,r:[D('第一把',{base:p.damage,bad:p.bonus_ad_ratio}),D('三把全中',{base:p.damage.map(v=>v*(1+(p.knives-1)*p.repeat)),bad:p.bonus_ad_ratio*(1+(p.knives-1)*p.repeat)})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`旋身挥斩周围敌人，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。每命中一名英雄回复一次生命。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('每名英雄回复',{base:p.heal,bad:p.heal_ad,type:'heal'})],range:false,g:{radius:p.radius}}),
 E:({p})=>({t:`掷出锁钩。钩中敌人时飞到对方身边，眩晕 ${n(p.stun)} 秒；钩中墙壁时把自己拉到墙边。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`跃向一名敌方英雄劈砍。劈砍后目标生命低于 ${PC(p.execute)} 时直接斩杀。用本技能击杀英雄后，${n(p.window)} 秒内可以再放一次。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]})},
phantommoth:{
 P:({p})=>({t:`技能命中的敌人沾上蝶粉 ${n(p.duration)} 秒，下一次普攻引爆蝶粉；目标是英雄时，回复所造成伤害 ${PC(p.heal_ratio)} 的生命。`,r:[D('引爆',{lv:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:`射出一对蝶翼，飞到尽头后折返，去程和回程各结算一次。同一趟被两片都命中时，第二片只造成 ${PC(p.repeat)} 伤害。`,r:[D('每趟伤害',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:2})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`化作蝶群闪现到目标地点，伤害落点周围的敌人，并在原地留下幻影。${n(p.window)} 秒内再次施放会回到幻影处，再造成一次伤害。`,r:[D('每次伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 E:({p})=>({t:`在目标地点织茧，${n(p.delay)} 秒后收紧，禁锢区域内的敌人 ${n(p.root)} 秒。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 R:({p})=>({t:`散作千蝶 ${n(p.duration)} 秒：不可被选中，移速提高 ${PC(p.speed)}，持续伤害身边 ${n(p.radius)} 码内的敌人。结束时聚拢爆开，对沾有蝶粉的敌人伤害提高 ${PC(p.mark_bonus)}。`,r:[D('蝶群每次',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:p.ticks}),D('聚拢爆开',{base:p.burst,ap:p.burst_ap,type:'magic'})],range:false,g:{radius:p.burst_radius}})},
crimsonfang:{
 P:({p})=>({t:`普攻回复生命。目标生命低于 ${PC(p.double_below)} 时回复翻倍。`,r:[D('每次回复',{lv:p.heal,x:PC(p.missing)+' 自身已损失生命',now:cur()?byLvl(...p.heal)+p.missing*Math.max(0,cur().maxHp-cur().hp):null,type:'heal'})]}),
 Q:({p})=>({t:`重置普攻，${n(p.window)} 秒内的下两次普攻距离增加 ${n(p.range)} 码并附带伤害。第一次命中后立即重置普攻；第二次伤害翻倍，并回复等量生命。`,r:[D('第一次',{base:p.damage,bad:p.bonus_ad_ratio}),D('第二次',{base:p.damage.map(v=>v*p.second),bad:p.bonus_ad_ratio*p.second})],range:false}),
 W:({p})=>({t:`${n(p.duration)} 秒内移速提高 ${PC(p.speed)}，攻速提高 ${PC(p.attack_speed)}。附近有生命低于 ${PC(p.scent)} 的敌方英雄时，移速再提高 ${PC(p.chase_speed)}。`,range:false}),
 E:({p})=>({t:`扑向一名敌人撕咬，并重置普攻。目标生命低于 ${PC(p.below)} 时眩晕 ${n(p.stun)} 秒，否则减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。参与击杀英雄时刷新冷却。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]}),
 R:({p})=>({t:`追猎一名生命低于 ${PC(p.below)} 的敌方英雄：无视地形跃到对方身边撕咬，途中免疫控制。落地后 ${n(p.moon)} 秒内获得 ${PC(p.vamp)} 生命偷取。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]})},
longbolt:{
 P:({p,u})=>({t:`每第 ${p.every} 次普攻射出校准重矢，造成额外伤害。重矢对绊弦定住的英雄距离增加 ${n(p.range)} 码；暴击时额外部分再提高 25%。`,r:[D('重矢额外',{x:`${n(p.damage[0]*100)}%～${n(p.damage[1]*100)}% AD（随等级）`,now:u?byLvl(...p.damage)*u.attack:null})]}),
 Q:({p})=>({t:`蓄力射出贯穿箭，穿过沿途所有敌人。第一个之后的目标只受到 ${PC(p.falloff)} 伤害。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`布下绊弦，${n(p.arm)} 秒后生效，持续 ${n(p.life)} 秒，最多同时存在 ${p.max} 个。踩中的第一个敌方英雄被禁锢 ${n(p.root)} 秒，同时校准下一次普攻。`,g:{radius:p.radius}}),
 E:({p})=>({t:`射出一张网箭，命中的第一个敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；自己向反方向跃开 ${n(p.step)} 码，可以越过墙壁，并校准下一次普攻。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`瞄准后射出一支超远距离的重箭，命中第一名敌方英雄。目标损失的生命越多伤害越高，最多提高 ${PC(p.missing_bonus)}。`,r:[D('伤害（目标满血）',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}})},
wheelgunner:{
 P:({p})=>({t:`普攻积攒热量，最多 ${p.max} 层，持续 ${n(p.duration)} 秒，每层攻速提高 ${PC(p.as)}。满层时子弹会弹向 ${n(p.radius)} 码内的另一名敌人。`,r:[D('弹射',{ad:p.ricochet})]}),
 Q:({p})=>({t:`向一名敌人射出跳弹，之后在 ${n(p.radius)} 码内继续弹射，最多命中 ${p.bounces} 个不同的敌人，每次弹射保留 ${PC(p.falloff)} 伤害。优先弹向英雄。`,r:[D('第一个目标',{base:p.damage,ad:p.ad_ratio})],g:{speed:p.speed}}),
 W:({p})=>({t:`热量立即叠满，${n(p.duration)} 秒内移速提高 ${PC(p.speed)}，攻速提高 ${PC(p.attack_speed)}。`,range:false}),
 E:({p})=>({t:`向前滑步并重置普攻，也可以用来中断火雨轮。每次普攻命中英雄使剩余冷却减少 ${n(p.hit_refund)} 秒，命中其他目标减少 ${n(p.other_refund)} 秒。`}),
 R:({p})=>({t:`向前方扇形连续扫射 ${n(p.duration)} 秒，共 ${p.waves} 轮。期间可以移动，移速降低 ${PC(p.drag)}，不能普攻；被控制会中断。`,r:[D('每轮伤害',{base:p.damage,ad:p.ad_ratio,hits:p.waves})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}})},
stormplume:{
 P:({p})=>({t:`每第 ${p.every} 次普攻落下雷电，并传导给 ${n(p.radius)} 码内最多 ${p.chain} 名敌人，传导伤害为 ${PC(p.chain_ratio)}。`,r:[D('雷电',{lv:p.damage,bad:p.bonus_ad_ratio,type:'magic'})]}),
 Q:({p})=>({t:`${n(p.duration)} 秒内攻速提高 ${PC(p.attack_speed)}，每次普攻向射程内另外 ${p.targets} 名敌人各射出一支飞羽。`,r:[D('每支飞羽',{ad:p.ratio})],range:false}),
 W:({p})=>({t:`射出雷羽，命中第一个敌人后传导给 ${n(p.radius)} 码内最多 ${p.chain} 名敌人，传导伤害为 ${PC(p.chain_ratio)}。被击中的敌人都减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 E:({p})=>({t:`跃向目标地点，可以越过墙壁。落地时伤害周围敌人，移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.radius}}),
 R:({p})=>({t:`放出一只雷鸟缓缓向前飞行，每 ${n(p.interval)} 秒伤害身边 ${n(p.radius)} 码内的敌人并减速 ${PC(p.slow)}；飞到尽头时爆开。`,r:[D('途中每次',{base:p.damage,bad:p.bonus_ad_ratio}),D('终点爆炸',{base:p.burst,bad:p.burst_ad})],g:{speed:p.speed,extra:`爆炸半径 ${n(p.burst_radius)} 码`}})},
mountaincannon:{
 P:({p})=>({t:`普攻炮弹命中后爆炸，对目标周围 ${n(p.radius)} 码内的其他敌人造成溅射伤害；对建筑的普攻伤害提高 ${PC(p.structure)}。`,r:[D('溅射',{ad:p.ratio})]}),
 Q:({p})=>({t:`抛射一枚炮弹，${n(p.flight)} 秒后落地爆炸。处于中心 ${n(p.center)} 码内的敌人多受到 ${PC(p.center_bonus)} 伤害。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.radius}}),
 W:({p})=>({t:`撒下 ${p.mines} 枚震荡雷，${n(p.arm)} 秒后生效，持续 ${n(p.life)} 秒。敌人靠近时爆炸，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；同一目标踩中多枚时，第二枚起只造成 ${PC(p.repeat)} 伤害。`,r:[D('每枚伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`爆炸半径 ${n(p.radius)} 码`}}),
 E:({p})=>({t:`向前方扇形轰出一炮，把敌人推开 ${n(p.knockback)} 码，自己被后坐力震退 ${n(p.step)} 码，可以越过墙壁。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}}),
 R:({p})=>({t:`向目标区域连续落下 ${p.shells} 枚重炮：第一枚砸在中心，${n(p.delay)} 秒后落地并眩晕 ${n(p.stun)} 秒，其余每隔 ${n(p.interval)} 秒落在四周，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。同一目标从第二枚起只受到 ${PC(p.repeat)} 伤害。`,r:[D('每枚伤害',{base:p.damage,bad:p.bonus_ad_ratio,hits:p.shells})],g:{extra:`每枚半径 ${n(p.radius)} 码`}})}
 }),
 bars:({P,ammo})=>({
 nightveil:(u,m,t)=>{let z=u.v22State||{};return[{name:'影丝',value:z.threadUntil>t?z.threads||0:0,max:P('nightveil').P.max,color:'#b9a2ff',pips:true}]},
 longbolt:(u,m,t)=>{let z=u.v22State||{},max=P('longbolt').P.every-1;return[{name:'校准',value:z.tuned?max:Math.min(max,z.shots||0),max,color:'#b8f0bd',pips:true}]},
 wheelgunner:(u,m,t)=>{let z=u.v22State||{};return[{name:'热量',value:z.heatUntil>t?z.heat||0:0,max:P('wheelgunner').P.max,color:'#ff8f3a',pips:true}]},
 stormplume:(u,m,t)=>{let z=u.v22State||{};return[{name:'静电',value:z.count||0,max:P('stormplume').P.every-1,color:'#9fd0ff',pips:true}]}
 }),
 recast:{
  nightveil({u,i,t,p,s,timed}){if(!s)return;
    
    if(i===0&&s.q)return timed(t,'slash'+(s.q.n+1),'叠步 · '+(s.q.n+1),s.q.start,s.q.until,'Q'+(s.q.n+1),s.q.next);
    if(i===2&&s.mark)return timed(t,'thrust','冲向目标',s.mark.start,s.mark.until,'E2');
    if(i===3&&s.r)return timed(t,'execute','断绫 · 收割',s.r.start,s.r.until,'R2',s.r.ready);},
  sandstinger({u,i,t,p,s,timed}){if(!s)return;
    const b=u.v22State?.burrow;
    if(i===1&&b)return timed(t,'burst','破沙而出',b.start,b.until,'W2',b.start+.25);},
  headhunter({u,i,t,p,s,timed}){if(!s)return;
    const c=u.v22State?.chain;
    if(i===3&&c)return timed(t,'execute','斩首令 · 再斩',c.start,c.until,'再斩');},
  phantommoth({u,i,t,p,s,timed}){if(!s)return;
    const q=u.v22State?.phantom;
    if(i===1&&q)return timed(t,'cloak','回到幻影',q.start,q.until,'W2',q.start+p.W.delay);},
  crimsonfang({u,i,t,p,s,timed}){if(!s)return;
    const c=u.v22State?.claw;
    if(i===0&&c)return timed(t,'slash'+(c.n+1),c.n===2?'撕咬':'裂爪',c.until-p.Q.window,c.until,c.n===2?'第二击':'第一击');}
 }});
if(window.RECOMMENDED_BUILDS_V21)Object.assign(RECOMMENDED_BUILDS_V21,{"nightveil":["bork","cleaver","GUINSOOS_RAGEBLADE","YUN_TAL_WILDARROWS","KRAKEN_SLAYER","STORM_EDGE"],"crimsonbell":["liandry","NASHORS_TOOTH","ACTUALIZER","void","ASTRAL_ORB","MULTIMODAL_PRISM"],"sandstinger":["bork","TERMINUS","GUINSOOS_RAGEBLADE","GALE_LONGBOW","SOVEREIGN_CROWN","STORM_EDGE"],"headhunter":["bork","cleaver","GUINSOOS_RAGEBLADE","EXPERIMENTAL_HEXPLATE","SOVEREIGN_CROWN","GALE_LONGBOW"],"phantommoth":["ACTUALIZER","liandry","void","ASTRAL_ORB","BLOODLETTERS_CURSE","ABYSSAL_MASK"],"crimsonfang":["bork","TERMINUS","NAVORI_FLICKERBLADE","EDGE_OF_NIGHT","SOVEREIGN_CROWN","YUN_TAL_WILDARROWS"],"longbolt":["bork","TERMINUS","SOVEREIGN_CROWN","YUN_TAL_WILDARROWS","GALE_LONGBOW","KRAKEN_SLAYER"],"wheelgunner":["bork","TERMINUS","SOVEREIGN_CROWN","GALE_LONGBOW","GUINSOOS_RAGEBLADE","WITS_END"],"stormplume":["bork","DIMENSION_BLADE","SOVEREIGN_CROWN","GUINSOOS_RAGEBLADE","YUN_TAL_WILDARROWS","FIENDHUNTER_BOLTS"],"mountaincannon":["bork","TERMINUS","STORMRAZOR","GUINSOOS_RAGEBLADE","STRIDEBREAKER","GALE_LONGBOW"]});
})();
