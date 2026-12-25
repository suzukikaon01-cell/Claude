/* 水雷法的界面部分：技能说明。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
const PP=()=>window.GAME_CONFIG.heroParams.hydroaero.P;
(window.HERO_UI_V22??=[]).push({id:'dos-hydroaero',
 text:({D,PC,V,L,n})=>({
hydroaero:{
 P:({p})=>({t:`祈雨和冰扇命中敌人会使其潮湿 ${n(p.wet)} 秒，再次命中刷新时间。\n潮湿的敌人被冰扇命中会冰冻 ${n(p.freeze)} 秒；被连锁闪电或闪电风暴命中会电晕 ${n(p.shock)} 秒，电流还会依次跳向附近最多 ${p.arcs} 个潮湿的敌人，每次跳跃不超过 ${n(p.arc_range)} 码，造成 ${PC(p.arc_ratio)} 伤害并同样电晕。\n同一目标从被冰冻或电晕起 ${n(p.guard)} 秒内，不会再被这两种效果控住，只会减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。对建筑无效。\n水面：祈雨会留下积水，河道本身也是水面（中路石板路到两侧河口草丛之间没有水，上下两段河互不相通）。连锁闪电、闪电风暴落在水面上会使水带电；冰扇落在水面上会把水冻住。电流和冰霜从落点沿着连在一起的水面往外传，每秒约 ${n(p.flow)} 码，最远 ${n(p.reach)} 码。\n后下的雨碰到带电或结冰的水面时，也会从相接的地方接着往外传。每传导一次，带电或结冰的时间和连着的积水都重新计时。\n带电的水面持续 ${n(p.volt_time)} 秒，每 ${n(p.volt_tick)} 秒电一次水里的敌人；同一目标吃满 ${p.volt_hits} 次就眩晕 ${n(p.shock)} 秒。\n冰面持续 ${n(p.ice_time)} 秒，不导电，电流也过不去；冰面上的敌人持续受伤并减速 ${PC(p.ice_slow)}。生命低于 ${PC(p.ice_hp)} 的敌方英雄踏上冰面会被冻结 ${n(p.ice_freeze)} 秒，每片冰面只能触发一次。\n没有参与战斗的野怪不受水面影响。`,r:[D('水面带电每次',{lv:p.volt,ap:p.volt_ap,type:'magic'}),D('冰面每秒',{lv:p.ice,ap:p.ice_ap,type:'magic'})]}),
 Q:({p})=>({t:`射出一道闪电，伤害命中的第一个敌人并使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。目标潮湿时改为电晕 ${n(PP().shock)} 秒，并把电流传给附近其他潮湿的敌人。\n命中的位置或飞行的终点在水面上时，会使水面带电。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('传导',{base:p.damage.map(v=>v*PP().arc_ratio),ap:p.ap_ratio*PP().arc_ratio,type:'magic'})],range:n(p.range),g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`在指定位置降下一场雨，持续 ${n(p.duration)} 秒。雨中的敌人会潮湿、减速 ${PC(p.slow)}，并不断受到伤害；自己和友方英雄站在雨里会回复生命。雨停后积水再留 ${n(PP().puddle)} 秒；被雷或冰传导后重新计时，再留 ${n(p.delay+p.duration+PP().puddle)} 秒。自己的积水最多同时有 ${PP().pools} 片，超出时最早的那片先干。阵亡后雨不会停。`,r:[D('全程伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('全程回复',{base:p.heal,ap:p.heal_ap,type:'heal'})],range:n(p.range),g:{radius:p.radius}}),
 E:({p})=>({t:`向前方扇形射出 ${p.shards} 枚冰锥，每枚打中第一个敌人就停下，使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒，并使其潮湿。目标原本就潮湿时，改为冰冻 ${n(PP().freeze)} 秒。冰锥落在水面上会把水冻住。\n同一目标最多吃到 ${p.max_hits} 枚，从第二枚起每枚只有 ${PC(p.repeat)} 伤害，贴近了打更疼。`,r:[D('第一枚',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('贴脸全中',{base:p.damage.map(v=>v*(1+(p.max_hits-1)*p.repeat)),ap:p.ap_ratio*(1+(p.max_hits-1)*p.repeat),type:'magic'})],range:n(p.range),g:{speed:p.speed}}),
 R:({p})=>({t:`召来一片雷云，${n(p.delay)} 秒后开始，每 ${n(p.interval)} 秒落雷一轮，共 ${p.bolts} 轮。每轮劈中雷云下最多 ${p.targets} 个敌人，优先英雄，其次优先潮湿的目标，使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。潮湿的目标会被电晕，电流能沿着潮湿的敌人传到雷云外面；落在水面上的雷会使水带电。阵亡后风暴不会停。`,r:[D('每道落雷',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('同一目标全中',{base:p.damage.map(v=>v*p.bolts),ap:p.ap_ratio*p.bolts,type:'magic'})],range:n(p.range),g:{radius:p.radius}})}
 }),
 bars:()=>({}),recast:{},dead:{}
});
})();
