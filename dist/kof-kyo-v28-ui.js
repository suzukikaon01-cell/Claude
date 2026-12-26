/* 草薙京的界面部分：技能说明、头顶资源条、二段键提示。写法同 ow-duo-v22-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
const NAME={aragami:'九伤',kono:'八锈 / 七濑',dokugami:'罪咏',tsumi:'罚咏'};
(window.HERO_UI_V22??=[]).push({id:'kof-kyo',
 text:({D,V,L,PC,n})=>{const deg=v=>n(v*180/Math.PI)+'°';return{
kyo:{
 P:({p})=>({t:`每一招命中敌人攒 1 层火种（一招只算一次），最多 ${p.max} 层，持续 ${n(p.duration)} 秒。攒满后，对英雄或野怪的下一次普攻变成七十五式·改：距离增加 ${n(p.range)} 码，先是普通的一脚，再追加一脚把目标挑飞 ${n(p.air)} 秒并点燃，Q 的剩余冷却缩短 ${PC(p.refund)}。打小兵和建筑不会用掉火种。\n点燃：敌人燃烧 ${n(p.burn)} 秒，再次点燃只刷新时间。七十五式·改、罚咏、琴月阳、鬼烧和大蛇薙都会点燃敌人。`,r:[D('追加一脚',{lv:p.kick,ad:p.kick_ad}),D('燃烧总伤害',{lv:p.burn_base,bad:p.burn_bonus_ad})]}),
 Q:({p})=>({t:`连续三段的火拳，每段之后 ${n(p.window)} 秒内再按一次接下一段，每段都会往前迈步并重置普攻。瞄准点在 ${n(p.near)} 码内还是更远，决定出哪一招：\n近处起手是荒咬，再接九伤（横扫一片）；第三段指向近处是八锈，砸地眩晕 ${n(p.yano.stun)} 秒，指向远处是七濑，踢退敌人并减速 ${PC(p.nanase.slow)}，持续 ${n(p.nanase.slow_duration)} 秒。\n远处起手是毒咬（减速 ${PC(p.dokugami.slow)}，持续 ${n(p.dokugami.slow_duration)} 秒），再接罪咏、罚咏：每段更慢，伤害为荒咬一路的 ${PC(p.heavy)}，罚咏挑飞敌人 ${n(p.batsu.air)} 秒并点燃。`,
  r:[D('荒咬、九伤每段',{base:p.damage,bad:p.bonus_ad_ratio}),D('八锈 / 七濑',{base:p.damage_end,bad:p.bonus_ad_end}),D('毒咬、罪咏每段',{base:p.damage.map(v=>v*p.heavy),bad:p.bonus_ad_ratio*p.heavy}),D('罚咏',{base:p.damage_end.map(v=>v*p.heavy),bad:p.bonus_ad_end*p.heavy})],cost:'无消耗',range:n(p.range)}),
 W:({p})=>({t:`架起手臂 ${n(p.duration)} 秒，期间不能移动，不受控制影响，正面 ${deg(p.arc)} 内打来的伤害降低 ${PC(p.reduction)}（真实伤害和持续伤害除外）。挡到英雄或野怪的攻击时立刻反击：朝对方踏出一步打出一拳，眩晕命中的敌人 ${n(p.stun)} 秒。小兵和防御塔的攻击只会减伤，不会触发反击。什么都没挡到时，收招顶出一肘，造成 ${PC(p.miss)} 伤害。`,r:[D('反击',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',range:n(p.range)}),
 E:({p})=>({t:`琴月阳：向前突进，穿过小兵并造成伤害，抓住碰到的第一个英雄或野怪，眩晕 ${n(p.stun)} 秒，随后掌心的火炸开，伤害并点燃 ${n(p.radius)} 码内的敌人。\n鬼烧：突进结束后 ${n(p.window)} 秒内可以再按一次，带着火柱向上挥拳，${n(p.rise_safe)} 秒内无法被选中，打断身边敌人的冲刺和跳跃，把他们挑飞 ${n(p.air)} 秒并点燃；对离地的敌人伤害提高 ${PC(p.air_bonus)}。`,r:[D('琴月阳',{base:p.damage,bad:p.bonus_ad_ratio}),D('鬼烧',{base:p.damage2,bad:p.bonus_ad2})],cost:'无消耗',range:n(p.range),g:{radius:p.rise_radius,speed:p.speed}}),
 R:({p})=>({t:`把火聚在手里蓄力，再按一次放出；最多蓄 ${n(p.hold)} 秒，${n(p.startup+p.charge)} 秒蓄满。蓄力时移速降低 ${PC(p.slow_self)}，拖动 R 可以调整方向。放出时往前踏一步，扇出 ${deg(p.cone)} 的大片火浪，蓄得越久越远（${n(p.reach[0])}～${n(p.reach[1])} 码）、越痛（最多 ${PC(p.scale)}），并点燃所有命中的敌人；对已经在燃烧的敌人伤害提高 ${PC(p.burning)}。\n没蓄满时使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；蓄满时改为挑飞 ${n(p.air)} 秒。蓄力中被眩晕、击飞、沉默或拉拽会打断并进入冷却。`,r:[D('不蓄力',{base:p.damage,bad:p.bonus_ad_ratio}),D('蓄满',{base:p.damage.map(v=>v*p.scale),bad:p.bonus_ad_ratio*p.scale})],cost:'无消耗',range:n(p.range)})}
 }},
 bars:({P})=>({
  kyo:(u,m,t)=>{const s=u.v22State||{},p=P('kyo').P,v=s.emberUntil>t?s.embers||0:0;return[{name:'火种',value:v,max:p.max,color:v>=p.max?'#ffd76a':'#ff6a2b',pips:true}]}
 }),
 recast:{
  kyo({u,i,p,s,t,timed}){if(!s)return;
   if(i===3&&s.big){const full=s.big.start+p.R.startup+p.R.charge;return timed(t,'burst',t>=full?'放出 · 已蓄满':'放出',s.big.start,s.big.until,'R2',s.big.start+p.R.startup)}
   if(u.hero!=='kyo')return;
   if(i===0&&s.chain?.until>t)return timed(t,'heavy',NAME[s.chain.k],s.chain.start,s.chain.until,s.chain.k==='aragami'||s.chain.k==='dokugami'?'Q2':'Q3',s.chain.ready);
   if(i===2&&s.rise?.until>t)return timed(t,'burst','鬼烧',s.rise.start,s.rise.until,'E2')}
 },dead:{}
});
})();
