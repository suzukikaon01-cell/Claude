/* 守望先锋英雄包（D.Mon）的界面部分：技能说明、头顶资源条、二段键提示。写法同 lol-heroes-v22-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'ow',
 text:({D,V,L,PC,n,cur})=>{
  const deg=v=>n(v*180/Math.PI)+'°';
  // 随英雄等级从 1 级到 18 级匀速增长的系数
  const grow=(label,o,k=1)=>{const u=cur(),f=v=>v[0]+(v[1]-v[0])*(Math.min(18,Math.max(1,u.level||1))-1)/17,s=(v,t)=>v?n(v[0]*k*100)+'%～'+n(v[1]*k*100)+'% '+t:'';return D(label,{x:[s(o.ad,'AD'),s(o.bhp,'额外生命')].filter(Boolean).join(' + ')+'（随等级 1～18）',now:u?k*(f(o.ad)*(u.attack||0)+(o.bhp?f(o.bhp)*Math.max(0,u.bonusHp||0):0)):null})};
  return {
dmon:{
 P:({p})=>({t:`普攻用等离子剑左右交替横扫，击中面前 ${deg(p.cone)} 内的所有敌人；挥剑间隔固定为 ${p.swing.map(n).join('/')} 秒，不受攻速影响。释放技能期间（机枪展开、举盾、推进器开启、大招蓄力），机甲受到的伤害降低 ${PC(p.cast_reduction)}（真实伤害除外）。机甲被摧毁时弹出驾驶员：普攻距离 ${n(p.pilot_range)} 码，机枪每秒 ${n(2/p.pilot_interval)} 发，弹匣 ${p.pilot_ammo} 发，换弹 ${n(p.pilot_reload)} 秒。驾驶员命中敌人、参与击杀或脱战都会积累充能，满 ${p.charge_max} 后按 R 重新召唤机甲。`,r:[grow('等离子剑',{ad:p.ad_ratio,bhp:p.bonus_hp_ratio}),grow('驾驶员机枪每发',{ad:p.pilot_ad_ratio},.5)]}),
 Q:({p})=>({t:`展开臂载机枪 ${n(p.duration)} 秒，自动射击距离内的敌人（优先你的普攻目标，其次英雄），期间可以自由移动，但不能挥剑。每次射击触发 ${PC(p.on_hit)} 效果的攻击特效。举盾时暂停射击。再按一次提前收起，收起后才开始冷却。`,r:[D('每次射击',{base:p.damage,ad:p.ad_ratio,bhp:p.bonus_hp_ratio,hits:Math.round(p.duration/p.interval)})],cost:'无消耗',range:n(p.range),g:{speed:p.speed}}),
 W:({p,u})=>({t:`朝指定方向举起能量屏障，期间移速降低 ${PC(p.slow)}。屏障固定在举起时的方向，走动和转身都不会带动它；点按时朝最近的敌方英雄举起。屏障挡下迎面飞来的弹道（也能替身后的队友挡），并承受屏障朝向 ${deg(p.arc)} 内打来的伤害；近战普攻会穿过屏障。被挡下的普攻不会触发减速等附带效果；技能弹道的伤害由屏障承受，但减速、眩晕等效果依旧对机甲生效，会爆开的弹道（如查莉娅的大招）撞上屏障立即爆开。屏障按未经减免的伤害扣除耐久。耐久在收起后每秒恢复 ${PC(p.regen)}，被击碎后 ${n(p.broken)} 秒内不能再举起。再按一次收起，可以马上换个方向重新举起。\n举盾时按普攻放出突进斩：向前冲 ${n(p.range)} 码，伤害沿途敌人并将其击退 ${n(p.knockback)} 码，回复对英雄造成伤害的 ${PC(p.lifesteal)}（小兵和野怪 ${PC(p.lifesteal_minor)}）。突进斩单独冷却 ${L(p.strike_cooldown)} 秒。突进斩冷却时按普攻会收起屏障改为挥剑。`,r:[D('屏障耐久',{base:p.barrier,bhp:p.barrier_bonus_hp_ratio,type:'shield'}),D('突进斩',{base:p.damage,bad:p.bonus_ad_ratio,bhp:p.bonus_hp_ratio})],cd:'无冷却',cost:'屏障耐久',range:false,g:{width:p.half_width*2}}),
 E:({p})=>({t:`点燃推进器，移速提高 ${PC(p.speed)}，启动的 ${n(p.burst_time)} 秒内最高提高 ${PC(p.burst)}。每秒消耗 ${n(p.drain)} 燃料（上限 ${n(p.fuel)}，至少 ${n(p.open)} 才能启动），关闭 ${n(p.regen_delay)} 秒后每秒恢复 ${L(p.regen)}。可以同时挥剑、射击或举盾。再按一次关闭。`,cost:'燃料',range:false}),
 R:({p,P})=>({t:`机甲形态：立即获得护盾并进入霸体（不受任何控制），蓄力 ${n(p.windup)} 秒后挥出巨大的剑气，斩击面前 ${deg(p.cone)} 内的所有敌人。墙体、建筑和敌方的能量屏障会挡住剑气，躲在后面的敌人不受影响（打在屏障上会扣它的耐久）。命中的敌人在 ${n(p.amp_duration)} 秒内受到的所有伤害提高 ${PC(p.amp)}，并减速 ${PC(p.slow)}，在 ${n(p.slow_duration)} 秒内衰减；每命中一名英雄再获得一份护盾。护盾保留 ${n(p.shield_hold)} 秒后逐渐衰减。蓄力时移速降低 ${PC(p.slow_self)}，剑气会缓慢转向蓄力开始时瞄准的英雄。\n驾驶员形态：充能满后引导 ${n(P.P.call_duration)} 秒召唤新机甲（被控制会打断并清空充能），新机甲有 ${PC(P.P.call_hp_ratio)} 生命，落地时伤害并推开 ${n(P.P.land_radius)} 码内的敌人。`,r:[D('剑气',{base:p.damage,bad:p.bonus_ad_ratio,bhp:p.bonus_hp_ratio}),D('护盾',{base:p.shield,bhp:p.shield_bonus_hp,type:'shield'}),D('每命中一名英雄',{base:p.shield_hit,hp:p.shield_hit_hp,type:'shield'}),D('机甲落地中心',{base:P.P.land_damage,bhp:P.P.land_bonus_hp_ratio,type:'magic'})],cost:'无消耗'})}
  }},
 bars:({P,ammo})=>({
  dmon:(u,m,t)=>{const s=u.v22State||{},p=P('dmon'),H=m.v22?.HERO?.dmon;
   if(s.form==='pilot')return[ammo(Math.max(0,s.ammo??p.P.pilot_ammo),p.P.pilot_ammo,s.reloadUntil||0,p.P.pilot_reload,t),{name:'机甲充能',short:'充能',value:s.charge||0,max:p.P.charge_max,color:'#ff8ac0'}];
   const wr=Math.max(0,(u.skillRanks?.[1]||1)-1),max=H?H.barrierMax(u):p.W.barrier[wr]+p.W.barrier_bonus_hp_ratio[wr]*(u.bonusHp||0),out=s.broken>t;
   return[...(u.skillRanks?.[1]?[{name:'屏障',value:out?0:Math.min(max,s.barrier??max),max,color:'#4fe3c8',loading:out?1-(s.broken-t)/p.W.broken:null,loadingText:out?'修复 '+(s.broken-t).toFixed(1)+' 秒':''}]:[]),...(u.skillRanks?.[2]?[{name:'燃料',value:s.fuel??p.E.fuel,max:p.E.fuel,color:'#ffb347'}]:[])]}
 }),
 recast:{
  dmon({u,i,p,s,t,m,timed,mode,fmt}){if(!s||u.hero!=='dmon')return;const H=m.v22?.HERO?.dmon;
   if(s.form==='pilot'){if(i!==3)return;if(s.callUntil>t)return timed(t,'mech','召唤中',s.callUntil-p.P.call_duration,s.callUntil,'引导');const f=(s.charge||0)/p.P.charge_max;return mode('mech','召唤机甲','R2',f,f>=1-1e-6?'就绪':Math.floor(100*f)+'%',f<1-1e-6)}
   if(i===0&&s.gun)return timed(t,'burst','收起机枪',s.gun.start,s.gun.until,'Q2');
   if(i===1&&s.guard&&H){const wait=(s.strikeAt||0)-t;return mode('shield','收起屏障','W2',H.barrier(u)/H.barrierMax(u),wait>0?'突进 '+fmt(wait):'普攻突进')}
   if(i===2&&s.boost)return mode('brake','关闭推进','E2',(s.fuel??p.E.fuel)/p.E.fuel,fmt((s.fuel??p.E.fuel)/p.E.drain));
   if(i===3&&s.slash)return timed(t,'heavy','剑气蓄力',s.slash.start,s.slash.until,'蓄力')}
 }});
})();
