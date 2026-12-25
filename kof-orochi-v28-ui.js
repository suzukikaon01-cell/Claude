/* 大蛇的界面部分：技能说明、头顶资源条、二段键提示。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'kof-orochi',
 text:({D,V,L,PC,n})=>({
orochi:{
 P:({p})=>({t:`祓、糺、火阑降命中敌方英雄会留下一道裂魂，每次施放对同一个英雄只留一道，持续 ${n(p.duration)} 秒，再次命中刷新。叠到 ${p.max} 道时立刻碎裂，造成伤害并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。\n没碎裂的裂魂可以留给混·大神，让掏魂更疼。`,r:[D('碎裂',{lv:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:`朝前方先后推出 ${p.pulses} 道白光，穿透沿途所有敌人，每道分别造成伤害。白光跟着自己发出，方向不变。\n穿过已经升起的光柱时，光柱会共鸣一次。`,r:[D('每道白光',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('全部命中',{base:p.damage.map(v=>v*p.pulses),ap:p.ap_ratio*p.pulses,type:'magic'})],range:n(p.range),g:{speed:p.speed,width:p.width}}),
 W:({p})=>({t:`撕开身前的裂隙：先震伤前方 ${n(p.reach)} 码内的敌人并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。\n裂隙留在身前 ${n(p.duration)} 秒，跟着自己走但不转向，吞掉迎面飞来的普攻和技能弹道；每吞一发就朝出手的人射回一道紫焰，最多 ${p.bolts} 道，命中第一个敌人。激光、范围技能和近战攻击不会被吞。`,r:[D('震伤',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('每道紫焰',{base:p.bolt_damage,ap:p.bolt_ap_ratio,type:'magic'})],range:n(p.range),g:{speed:p.bolt_speed,width:p.bolt_width}}),
 E:({p})=>({t:`在指定位置画下光印，${n(p.delay)} 秒后升起光柱，伤害范围内的敌人并击飞 ${n(p.airborne)} 秒。\n光柱停留 ${n(p.stay)} 秒，不挡路；祓的白光穿过它时会共鸣，对周围 ${n(p.echo_radius)} 码内的敌人再造成一次伤害，每根光柱一次。`,r:[D('升起',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('共鸣',{base:p.echo,ap:p.echo_ap_ratio,type:'magic'})],range:n(p.range),g:{radius:p.radius}}),
 R:({p})=>({t:`站定引导 ${n(p.duration)} 秒，周围 ${n(p.radius)} 码内白光漫天：共落下 ${p.waves} 波，同时把敌方英雄一点点拖向自己。引导时受到的伤害降低 ${PC(p.guard)}，被眩晕、击飞或沉默会打断。\n引导结束时掏出 ${n(p.grip)} 码内所有敌方英雄的魂魄，造成大量伤害并眩晕 ${n(p.stun)} 秒；目标身上每有一道裂魂，掏魂伤害提高 ${PC(p.mark_bonus)}，并消耗裂魂。${n(p.early)} 秒后再按一次可以提前掏魂。`,r:[D('每波白光',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('掏魂',{base:p.grip_damage,ap:p.grip_ap_ratio,type:'magic'})],range:n(p.radius)})}
 }),
 bars:()=>({orochi:()=>[]}),
 recast:{orochi({u,i,p,s,t,m,timed}){if(i===3&&s?.rite)return timed(t,'fist','提前掏魂',s.rite.start,s.rite.until,'R2',s.rite.start+p.R.early)}},
 dead:{}
});
})();
