/* 轻弩侠的界面部分：技能说明、头顶资源条、二段键提示。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'mh-lightbowgun',
 text:({D,V,L,PC,n})=>({light_bowgun:{
  P:({p})=>({t:`标准模式一发一发地射击，弹匣 ${p.magazine} 发，打空后装填 ${n(p.reload)} 秒，停火 ${n(p.idle)} 秒也会自动装填。\n速射槽上限 ${p.gauge}：标准射击每次命中恢复 ${p.gain}，打小兵恢复 ${p.gain_minor}；标准模式下每秒还会自然恢复 ${n(p.regen/p.regen_every)}。\n追击弹：施放技能后 ${n(p.chaser_window)} 秒内的下一次普攻会补上一发追击弹，命中再恢复 ${p.chaser_gauge} 速射槽。追击弹不打建筑。`,r:[D('追击弹',{ad:p.chaser_ratio})]}),
  Q:({p,P})=>({t:`切到速射模式：每次普攻连射 ${p.bullets} 发，可以边走边射，不用装填，射程缩短 ${n(p.range)} 码。每发触发 ${PC(p.on_hit)} 的攻击特效，每次普攻消耗 ${L(p.use)} 速射槽，速射时速射槽不会恢复。\n速射槽不够打下一轮时自动退回标准模式，也可以再按一次提前退回；退回时弹匣是满的。`,r:[D('每发子弹',{ad:p.ad_ratio}),D('一次连射',{ad:p.ad_ratio.map(v=>v*p.bullets)})],cost:`至少 ${p.enter} 速射槽`,range:false}),
  W:({p})=>({t:`在地上埋一颗起爆龙弹，${n(p.arm)} 秒后生效，保留 ${n(p.duration)} 秒，同时只能有一颗。自己或友方英雄的普攻、自己的子弹打中范围内的敌人时，它就爆炸一次，伤害范围内的所有敌人并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。一共能炸 ${p.charges} 次，两次至少间隔 ${n(p.gap)} 秒。对建筑无效。`,r:[D('每次爆炸',{base:p.damage,bad:p.bonus_ad_ratio}),D('全部爆炸',{base:p.damage.map(v=>v*p.charges),bad:p.bonus_ad_ratio*p.charges})],cost:'无消耗',range:n(p.range),g:{radius:p.radius}}),
  E:({p})=>({t:`向指定方向滑步。\n标准模式：翻滚时立即装满弹匣，并重置普攻。\n速射模式：滑步途中向最近的敌人（优先英雄）连射 ${p.bullets} 发，不消耗速射槽，并且这次冷却减少 ${PC(1-p.rapid_cd)}。`,r:[D('速射滑步每发',{base:p.damage,ad:p.ad_ratio})],cost:'无消耗',range:n(p.range)}),
  R:({p})=>({t:`伤口：学会后，自己的子弹会在敌方英雄身上积累破绽，标准射击和追击弹各算 1 点，速射子弹和起爆龙弹各算 0.5 点；攒满 ${p.wound_need} 点就裂开一道伤口，保留 ${n(p.wound_time)} 秒。${n(p.wound_window)} 秒没有打中，破绽清零。\n鹰击：举枪瞄准，${n(p.charge)} 秒蓄满，最多再端 ${n(p.hold)} 秒。拖动 R 手动瞄准，轻点则自动盯住射程内的敌方英雄（优先有伤口的）；再按一次开火，至少瞄准 ${n(p.early)} 秒。伤害从 ${PC(p.min)} 随蓄力升到 100%，爆炸半径从 ${n(p.radius[0])} 升到 ${n(p.radius[1])} 码。重弹会穿过小兵（造成 ${PC(p.minion)} 伤害），打到第一名英雄或野怪时炸开，周围的敌人受到 ${PC(p.splash)} 伤害。\n打中有伤口的英雄会击破伤口：追加伤害，让对方倒地 ${n(p.down)} 秒，并恢复 ${p.wound_gauge} 速射槽。\n瞄准时移速降低 ${PC(p.slow_self)}，被眩晕、击飞或沉默会打断，冷却变为 ${p.cancel_cooldown} 秒。`,r:[D('蓄满直击',{base:p.damage,bad:p.bonus_ad_ratio}),D('击破伤口追加',{base:p.wound_damage,bad:p.wound_bonus_ad})],cost:'无消耗',range:n(p.range),g:{speed:p.speed,width:p.width}})
 }}),
 bars:({P,ammo})=>({light_bowgun:(u,m,t)=>{const s=u.v22State||{},p=P('light_bowgun').P,v=s.gauge??p.gauge;
  return[{name:'速射槽',short:'速射',value:Math.max(0,v),max:p.gauge,color:s.rapid?'#ff5a3a':v<P('light_bowgun').Q.enter?'#8a7a66':'#ffb63a'},ammo(Math.max(0,s.mag??p.magazine),p.magazine,s.reloadUntil||0,p.reload,t,{name:'弹匣'})]}}),
 recast:{light_bowgun({u,i,p,s,t,timed,mode}){if(!s)return;
  if(i===3&&s.aim)return timed(t,'burst',t>=s.aim.start+p.R.charge?'开火 · 蓄满':'开火',s.aim.start,s.aim.until,'R2',s.aim.start+p.R.early);
  if(u.hero!=='light_bowgun')return;
  if(i===0&&s.rapid){const v=s.gauge??p.P.gauge;return mode('halt','退回标准','Q2',v/p.P.gauge,'速射槽 '+Math.floor(v))}}},
 dead:{}
});
})();
