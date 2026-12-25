/* 守望先锋英雄包（二）的界面部分：斩仇、安燃的技能说明、头顶资源条、二段键提示。写法同 ow-heroes-v22-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'ow-duo',
 text:({D,V,L,PC,n,cur})=>{
  const deg=v=>n(v*180/Math.PI)+'°';
  // 攻击力倍率随英雄等级从 1 级到 18 级匀速增长
  const grow=(label,v)=>{const u=cur();return D(label,{x:`${n(v[0]*100)}%～${n(v[1]*100)}% AD（随等级 1～18）`,now:u?(v[0]+(v[1]-v[0])*(Math.min(18,Math.max(1,u.level||1))-1)/17)*(u.attack||0):null})};
  return {
vendetta:{
 P:({p,P,s})=>({t:`普攻是三连斩：两次横斩，接一次更远、更重的竖直劈斩（距离 ${n(p.heavy_range)} 码）。每一剑都会击中范围内的所有敌人，挥剑时可以走动，没有目标时也能空挥来推进连击。挥剑间隔固定为 ${p.swing.map(n).join('/')} 秒，不受装备攻速影响，每 1% 额外攻速转化为 ${n(p.as_to_ad)} 攻击力；${n(p.window)} 秒内没有接上就从第一下重新开始。竖直劈斩会打落正在跃起的敌人。\n越战越勇：每次命中敌人叠一层，每层挥剑和剑气加快 ${PC(p.stack_as)}、移速提高 ${PC(p.stack_ms)}，最多 ${p.stack_max} 层，持续 ${n(p.stack_duration)} 秒，到时间全部消失。`,r:[grow('横斩',p.ad_ratio[0]),grow('竖直劈斩',p.ad_ratio[2])]}),
 Q:({p})=>({t:`向前冲刺，撞到敌方英雄、野怪或墙壁就停下（会穿过小兵），随后旋身横扫一圈，伤害并推开周围的敌人；直接撞上的敌人被推得更远。${n(p.core)} 码内是全额伤害，向外逐渐降低，边缘为 ${PC(p.edge)}。挥完后 ${n(p.recovery)} 秒内不能普攻。`,r:[D('横扫',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',range:n(p.range),g:{radius:p.radius}}),
 W:({p})=>({t:`举剑招架，再按一次放下。正面 ${deg(p.arc)} 内打来的伤害降低 ${PC(p.reduction)}（真实伤害除外），近战普攻会被完全弹开；举着时移速降低 ${PC(p.slow)}，姿态自动面向最近的敌方英雄。招架按减免前的伤害消耗剑势，满剑势能承受 ${PC(p.absorb_hp_ratio)} 最大生命的伤害；至少要 ${n(p.raise)} 剑势才能举起，放下 ${n(p.regen_delay)} 秒后每秒恢复 ${n(p.regen)}。可以随时取消挥剑来招架，施放其他技能会放下剑。\n举着时按普攻放出锋锐剑气：消耗 ${n(p.slash_cost)} 剑势，向前斩出一道穿透敌人的剑气，出剑时约 ${n(p.slash_open)} 秒不能招架，之后自动恢复姿态。`,r:[D('锋锐剑气',{base:p.damage,bad:p.bonus_ad_ratio})],cd:'无冷却',cost:'剑势',range:n(p.range),g:{speed:p.speed,width:p.half_width*2}}),
 E:({p,P})=>({t:`把剑掷向指定位置，剑会穿过沿途的敌人和屏障，自己随后飞到剑落下的地方（可以越过墙壁）。飞行中或落地后 ${n(p.air)} 秒内按普攻，会朝目标再前跃最多 ${n(P.P.lunge)} 码，直接砸下竖直劈斩。`,r:[D('掷剑',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',range:n(p.range),g:{speed:p.sword_speed,width:p.half_width*2}}),
 R:({p})=>({t:`举剑蓄力，每秒提升一段，共三段，最多 ${n(p.hold)} 秒；拖动 R 手动瞄准，蓄力时可拖动调整方向，松手劈下。轻点二段 R 或按普攻则沿当前剑锋方向劈下。三段的距离为 ${p.ranges.map(n).join('/')} 码，伤害为 ${p.scale.map(v=>n(v*100)+'%').join('/')}。剑锋正中的敌人受到全额伤害，两侧为 ${PC(p.indirect)}。这一剑无视屏障、护甲和一切减伤，并且先打掉目标的所有护盾。蓄力时移速降低 ${PC(p.slow_self)}、受到的击退减少 ${PC(p.steady)}，被眩晕、击飞、沉默或拉拽会打断并进入冷却。`,r:[D('三段正中',{base:p.damage,bad:p.bonus_ad_ratio,type:'true'}),D('三段两侧',{base:p.damage.map(v=>v*p.indirect),bad:p.bonus_ad_ratio*p.indirect,type:'true'})],cost:'无消耗',range:n(p.range),g:{width:p.width}})},
anran:{
 P:({p})=>({t:`普攻是朱雀扇：每次甩出两片扇刃，攻击间隔随等级和装备攻速缩短，移动时照常攻击。扇刃 ${p.ammo} 片，用完后换扇 ${n(p.reload)} 秒。\n焚身焰：命中会积累点燃进度，每片扇刃 ${PC(p.gain)}（暴击翻倍，对坦克约为三分之二），攒满后敌人燃烧 ${n(p.burn)} 秒；${n(p.fade)} 秒没有新进度就清零。命中已经在燃烧的敌人会延长燃烧。`,r:[D('每片扇刃',{ad:p.ad_ratio/p.shots}),D('燃烧每秒',{lv:p.burn_base,ad:p.burn_ad_ratio})]}),
 Q:({p,P})=>({t:`向前扇出一阵热风，伤害扇形内的所有敌人；对正在燃烧的敌人造成 ${n(p.burning)} 倍伤害，并让燃烧伤害在 ${n(p.hot_time)} 秒内翻倍。和朱雀扇共用 ${n(P.P.interval)} 秒的出手间隔，可以连续施放，单独有 ${P.P.wind_ammo} 次，用完换扇 ${n(P.P.reload)} 秒。命中积累 ${PC(p.gain)} 点燃进度。`,r:[D('热风',{base:p.damage,ad:p.ad_ratio}),D('对燃烧的敌人',{base:p.damage.map(v=>v*p.burning),ad:p.ad_ratio.map(v=>v*p.burning)})],cost:'1 次热风',range:n(p.range)}),
 W:({p})=>({t:`化作一团火向前疾冲 ${n(p.duration)} 秒，可以用移动键转弯，穿过沿途的敌人，每名敌人受到一次伤害并积累 ${PC(p.gain)} 点燃进度。会被墙壁挡住，冲刺中不能攻击。最多储存 ${p.charges} 次，每层基础冷却 ${p.cooldown[0]} 秒，连续施放至少间隔 ${p.lockout} 秒。`,r:[D('冲撞',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'1 次充能',range:n(p.range)}),
 E:({p})=>({t:`化作流火隐去身形，保留血条和名字。起舞至少 ${n(p.duration)} 秒，期间不会受到任何伤害和控制，依次打击附近最多 ${p.targets} 名敌人（优先英雄），每多一名延长 ${n(p.extend)} 秒，每人积累 ${PC(p.gain)} 点燃进度。命中第一名敌人时回复生命，之后每名回复 ${PC(p.heal_next)}，小兵和普通野怪只有 ${PC(p.heal_minor)}；这份治疗不受重伤影响。`,r:[D('每次打击',{base:p.damage,bad:p.bonus_ad_ratio}),D('治疗',{base:p.heal,bad:p.heal_bonus_ad,type:'heal'})],cost:'无消耗',range:false,g:{radius:p.radius}}),
 R:({p})=>({t:`朱羽焚：用 ${n(p.rise)} 秒升到空中，升空后可以移动并拖动 R 选择落点，最多瞄准 ${n(p.aim)} 秒，再按 R 俯冲到指定位置并炸开（可以越过墙壁）。${n(p.core)} 码内是全额伤害，边缘约为 ${PC(p.edge)}；命中和途中经过的敌人立即燃烧，并被拉向落点。升空和瞄准时会被控制打断。\n朱魂返：大招可用时阵亡，${n(p.soul_window)} 秒内按 R，用 ${n(p.soul_cast)} 秒在原地归来（期间不会被打断），恢复 ${PC(p.soul_hp)} 生命，并造成约三分之一的爆炸伤害、点燃 ${n(p.soul_radius)} 码内的敌人。和朱羽焚共用冷却，这次阵亡照常计算。\n两种用法都会立即装满扇刃和热风。`,r:[D('朱羽焚中心',{base:p.damage,bad:p.bonus_ad_ratio}),D('朱魂返中心',{base:p.damage.map(v=>v*p.soul_scale),bad:p.bonus_ad_ratio*p.soul_scale})],cost:'无消耗',range:n(p.range),g:{radius:p.radius,speed:p.speed}})}
  }},
 bars:({P,ammo})=>({
  vendetta:(u,m,t)=>{const s=u.v22State||{},p=P('vendetta'),st=s.stackUntil>t?s.stacks||0:0;
   return[...(u.skillRanks?.[1]?[{name:'剑势',value:s.energy??p.W.energy,max:p.W.energy,color:(s.energy??p.W.energy)<p.W.raise?'#8a7a66':'#ffab45'}]:[]),{name:'越战越勇',short:'连战',value:st,max:p.P.stack_max,color:'#ff7a4d',pips:true}]},
  anran:(u,m,t)=>{const s=u.v22State||{},p=P('anran'),w=p.W.charges;
   return[ammo(Math.max(0,s.ammo??p.P.ammo),p.P.ammo,s.reloadUntil||0,p.P.reload,t,{name:'扇刃'}),...(u.skillRanks?.[0]?[{name:'热风',value:Math.max(0,s.wind??p.P.wind_ammo),max:p.P.wind_ammo,color:'#ff8a4d',pips:true}]:[]),...(u.skillRanks?.[1]?[{name:'冲刺',value:s.charges??w,max:w,color:'#7fe0d0',pips:true}]:[])]}
 }),
 recast:{
  vendetta({u,i,p,s,t,m,timed,mode,fmt}){if(!s)return;const H=m.v22?.HERO?.vendetta;
   if(i===3&&s.big){const n=H.level(u);return timed(t,'heavy','劈下 · '+(n+1)+' 段',s.big.start,s.big.until,'R2',s.big.start+p.R.startup)}
   if(u.hero!=='vendetta')return;
   if(i===1&&s.guard){const e=H.energy(u);return mode('shield','放下剑','W2',e/p.W.energy,s.guard.slash?'剑气':e>=p.W.slash_cost?'普攻出剑气':'剑势 '+Math.floor(e))}
   if(i===2&&s.air)return timed(t,'heavy','普攻劈落',s.air.until-p.E.air,s.air.until,'普攻');
   if(i===2&&(s.soar||s.throw))return mode('heavy','普攻劈落','普攻',1,'飞行中',true)},
  anran({u,i,p,s,t,m,timed,mode,fmt}){if(!s)return;
   if(i===3&&s.asc)return t<s.asc.rise?timed(t,'burst','升空中',s.asc.start,s.asc.rise,'升空',s.asc.rise):timed(t,'burst','俯冲',s.asc.rise,s.asc.until,'R2');
   if(u.hero!=='anran')return;
   if(i===1&&s.rushReady>t&&(s.charges??p.W.charges)>0)return timed(t,'spark','间隔',s.rushReady-p.W.lockout,s.rushReady,'冲',s.rushReady);if(i===0&&s.reloadUntil>t)return timed(t,'spark','换扇中',s.reloadUntil-p.P.reload,s.reloadUntil,'换扇',s.reloadUntil)}
 },
 // 阵亡时仍能按的键：安燃的朱魂返
 dead:{anran({u,i,p,s,t,timed}){const z=s?.ember;if(i!==3||!z)return null;if(z.cast)return timed(t,'spark','归来中',z.cast.start,z.cast.until,'归来',z.cast.until);return(u.cd?.[3]||0)>0?null:timed(t,'spark','朱魂返',z.start,z.until,'归来')}}
});
})();
