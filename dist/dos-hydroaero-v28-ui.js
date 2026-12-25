/* 水雷法的界面部分：技能说明。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
const PP=()=>window.GAME_CONFIG.heroParams.hydroaero.P;
(window.HERO_UI_V22??=[]).push({id:'dos-hydroaero',
 text:({D,PC,n})=>({
hydroaero:{
 P:({p})=>({t:`祈雨和冰扇命中敌人会使其潮湿 ${n(p.wet)} 秒，再次命中刷新时间。\n潮湿的敌人被冰扇命中会冰冻 ${n(p.freeze)} 秒；被连锁闪电或闪电风暴命中会电晕 ${n(p.shock)} 秒，电流还会依次跳向附近最多 ${p.arcs} 个潮湿的敌人，每次跳跃不超过 ${n(p.arc_range)} 码，造成 ${PC(p.arc_ratio)} 伤害并同样电晕。\n同一目标从被冰冻或电晕起 ${n(p.guard)} 秒内，不会再被这两种效果控住，只会减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。对建筑无效。`,r:[]}),
 Q:({p})=>({t:`射出一道闪电，伤害命中的第一个敌人并使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。目标潮湿时改为电晕 ${n(PP().shock)} 秒，并把电流传给附近其他潮湿的敌人。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('传导',{base:p.damage.map(v=>v*PP().arc_ratio),ap:p.ap_ratio*PP().arc_ratio,type:'magic'})],range:n(p.range),g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`在指定位置降下一场雨，持续 ${n(p.duration)} 秒。雨中的敌人会潮湿、减速 ${PC(p.slow)}，并不断受到伤害；自己和友方英雄站在雨里会回复生命。阵亡后雨不会停。`,r:[D('全程伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('全程回复',{base:p.heal,ap:p.heal_ap,type:'heal'})],range:n(p.range),g:{radius:p.radius}}),
 E:({p})=>({t:`向前方扇形射出 ${p.shards} 枚冰锥，每枚打中第一个敌人就停下，使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒，并使其潮湿。目标原本就潮湿时，改为冰冻 ${n(PP().freeze)} 秒。\n同一目标最多吃到 ${p.max_hits} 枚，从第二枚起每枚只有 ${PC(p.repeat)} 伤害，贴近了打更疼。`,r:[D('第一枚',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('贴脸全中',{base:p.damage.map(v=>v*(1+(p.max_hits-1)*p.repeat)),ap:p.ap_ratio*(1+(p.max_hits-1)*p.repeat),type:'magic'})],range:n(p.range),g:{speed:p.speed}}),
 R:({p})=>({t:`召来一片雷云，${n(p.delay)} 秒后开始，每 ${n(p.interval)} 秒落雷一轮，共 ${p.bolts} 轮。每轮劈中雷云下最多 ${p.targets} 个敌人，优先英雄，其次优先潮湿的目标，使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。潮湿的目标会被电晕，电流能沿着潮湿的敌人传到雷云外面。阵亡后风暴不会停。`,r:[D('每道落雷',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('同一目标全中',{base:p.damage.map(v=>v*p.bolts),ap:p.ap_ratio*p.bolts,type:'magic'})],range:n(p.range),g:{radius:p.radius}})}
 }),
 bars:()=>({}),recast:{},dead:{}
});
})();
