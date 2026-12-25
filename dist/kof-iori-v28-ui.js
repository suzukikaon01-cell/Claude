/* 八神庵的界面部分：技能说明、头顶资源条、二段键提示。写法同 ow-duo-v22-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'kof-iori',
 text:({D,L,PC,n})=>{const deg=v=>n(v*180/Math.PI)+'°';return{
iori:{
 P:({p})=>({t:`技能每次命中敌人，都会留下一道烧着紫焰的爪痕，最多 ${p.max} 道，持续 ${n(p.duration)} 秒，期间不断灼烧；普攻会刷新持续时间。\n普攻命中带着 ${p.max} 道爪痕的敌人时，会把伤口一把撕开：附加伤害，回复自己的生命（小兵和普通野怪只有 ${PC(p.heal_minor)}），并使 Q、W、E 的冷却各缩短 ${n(p.refund)} 秒。撕开后可以重新叠加。`,r:[D('每道爪痕每秒',{lv:p.burn,bad:p.burn_ad}),D('撕开爪痕',{lv:p.tear,bad:p.tear_ad}),D('回复生命',{lv:p.heal,bad:p.heal_ad,type:'heal'})]}),
 Q:({p})=>({t:`三段连抓，每段之后 ${n(p.window)} 秒内可以再按一次接下一段，每段都会往前跨一小步、击中范围内的所有敌人。前两段抓击面前 ${deg(p.cone)} 的扇形；第三段跃起砸下，把敌人击飞 ${n(p.airborne)} 秒，并重置普攻。被定身时不能跨步，但仍能原地出爪。`,r:[D('前两段每段',{base:p.damage,bad:p.bonus_ad_ratio}),D('第三段',{base:p.damage3,bad:p.bonus_ad_3})],cost:'无消耗',range:n(p.range),g:{radius:p.radius}}),
 W:({p})=>({t:`第一次施放「暗勾手」：贴着地面打出一道紫焰，穿过小兵和小型野怪，遇到英雄或大型野怪时停下，使命中的敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。\n${n(p.window)} 秒内再按一次使出「鬼烧」：裹着火焰旋身上冲，把周围 ${n(p.radius)} 码内的敌人击飞 ${n(p.airborne)} 秒。正在冲刺或跳跃的敌人会被直接打落，并多浮空 ${n(p.air_extra)} 秒；上冲的 ${n(p.rise)} 秒内自己受到的伤害降低 ${PC(p.reduction)}（真实伤害除外）。`,r:[D('暗勾手',{base:p.damage,bad:p.bonus_ad_ratio}),D('鬼烧',{base:p.damage2,bad:p.bonus_ad_2})],cost:'无消耗',range:n(p.range),g:{width:p.width,speed:p.speed}}),
 E:({p})=>({t:`第一次施放「琴月阴」：向前突进，沿途伤害小兵和小型野怪，抓住碰到的第一个英雄或大型野怪并引爆，伤害周围的敌人，抓住的目标眩晕 ${n(p.stun)} 秒。会被墙壁挡住。\n${n(p.window)} 秒内再按一次使出「屑风」：抓住身边 ${n(p.reach)} 码内的一名英雄或大型野怪，甩到自己身后 ${n(p.toss)} 码处并眩晕 ${n(p.stun2)} 秒，同时重置普攻并立即刷新葵花。没抓到人也能接屑风。史诗野怪只受伤害。`,r:[D('琴月阴',{base:p.damage,bad:p.bonus_ad_ratio}),D('屑风',{base:p.damage2,bad:p.bonus_ad_2})],cost:'无消耗',range:n(p.range),g:{width:p.width,radius:p.radius}}),
 R:({p})=>({t:`「八稚女」：向前猛冲，穿过小兵，抓住碰到的第一个敌方英雄，压制对方并连续撕抓 ${p.claws} 次，最后引爆紫焰，对周围其他敌人造成 ${PC(p.splash)} 引爆伤害。引爆时如果目标带着满层爪痕，会顺势撕开。冲刺会被墙壁挡住；撕抓期间自己不能行动，自己被眩晕、击飞或推开，目标死亡、不可选中、解除压制，或两人距离超过 ${n(p.leash)} 码时提前结束，不再引爆。\n「八酒杯」：如果冲到头也没抓到人，${n(p.cup_window)} 秒内可以再按一次，打出一道 ${n(p.cup_range)} 码的贴地火柱，把碰到的第一个英雄定身 ${n(p.cup_root)} 秒。`,r:[D('每次撕抓',{base:p.damage,bad:p.bonus_ad_ratio,hits:p.claws}),D('引爆',{base:p.damage2,bad:p.bonus_ad_2}),D('八酒杯',{base:p.cup_damage,bad:p.cup_ad})],cost:'无消耗',range:n(p.range),g:{width:p.width,radius:p.radius}})}
 }},
 bars:()=>({iori:()=>[]}),
 recast:{
  iori({u,i,p,s,t,timed,mode}){if(!s)return;
   if(i===3){if(s.hold)return mode('fist','八稚女','撕抓',Math.max(0,Math.min(1,(s.hold.end-t)/(s.hold.end-s.hold.start))),'锁定',true);return s.cup?.until>t?timed(t,'burst','八酒杯',s.cup.start,s.cup.until,'R2'):undefined}
   if(u.hero!=='iori')return;
   if(i===0&&s.q?.until>t)return timed(t,'sweep',s.q.n===1?'葵花 · 二段':'葵花 · 三段',s.q.start,s.q.until,'Q'+(s.q.n+1),s.q.next);
   if(i===1&&s.w2?.until>t)return timed(t,'spark','鬼烧',s.w2.start,s.w2.until,'W2',s.w2.start+p.W.open);
   if(i===2&&s.e2?.until>t)return timed(t,'fist','屑风',s.e2.start,s.e2.until,'E2',u.displacement?u.displacement.endTime:0)}
 },dead:{}
});
})();
