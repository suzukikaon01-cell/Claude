(()=>{
'use strict';
(window.HERO_UI_V22??=[]).push({id:'hajimi',
 text:({D,PC,n})=>({hajimi:{
  P:({p})=>({t:'连续普攻同一名敌人，第 '+p.count+' 次命中后再拍两爪，间隔 '+p.gap+' 秒，每爪造成 '+PC(p.ad)+' 攻击力 + 目标最大生命值的 '+PC(p.maxHp)+'（每 100 额外攻击力再加 '+(p.per100*100)+' 个百分点）的物理伤害。切换目标或超过 '+p.window+' 秒未命中会重新计数。追加的猫拳不触发攻击特效。'}),
  Q:({p})=>({t:'向前方扇形哈气。命中前生命百分比低于或等于哈吉米的敌人会受惊，背身逃跑 '+p.fear+' 秒。恐惧成功时同时减速 '+PC(p.slow)+'，持续 '+p.slowTime+' 秒。其他目标只受伤害。史诗野怪免疫恐惧。',r:[D('物理伤害',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',range:n(p.range)}),
  W:({p})=>({t:'被动 · 基米恢复血量中…\n学会后，脱战 '+p.wait+' 秒开始每秒恢复最大生命值的 '+p.rate.map(v=>PC(v)).join(' / ')+'。攻击、施法、受伤或单挑时停止。\n主动 · 脊背龙形态\n弓背炸毛 '+p.duration+' 秒，获得 '+p.shield.join(' / ')+'（+ '+PC(p.bonusHp)+' 额外生命值）护盾，并提升 '+p.as.map(v=>PC(v)).join(' / ')+' 攻速。形态期间每次普攻命中英雄、小兵或野怪，回复自身最大生命值的 '+p.onHit.map(v=>v*100+'%').join(' / ')+'。追加拍击不触发。',cost:'无消耗'}),
  E:({p})=>({t:'跃向指定位置，落地拍击周围敌人，减速 '+PC(p.slow)+'，持续 '+p.slowTime+' 秒。',r:[D('落地',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',range:n(p.range),g:{radius:p.radius}}),
  R:({p})=>({t:'立即飞扑到一名敌方英雄面前并自动进入脊背龙形态（不消耗 W 冷却）。单挑期间施法者获得 '+p.reduction.map(v=>PC(v)).join(' / ')+' 减伤，真实伤害除外。双方互相嘲讽，高喊「老吴！」。对峙时哈吉米可用 Q、W，对手无法施法。对峙 '+p.face+' 秒后将对手拉近并扑倒。双方在地上翻滚缠斗，获得 '+PC(p.haste)+' 攻速加成并强制普攻 '+p.duration+' 秒。互殴时双方不能移动或施法，受硬控时无法攻击。旁人不能干预。若双方都存活，结束时各自向后跳 '+p.retreat+' 码，遇墙停下。一方阵亡则直接结束。',cost:'无消耗',range:n(p.range)})
 }}),
 bars:({P})=>({hajimi:(u,m,t)=>[{name:'连拍',value:u.v22State?.keepUntil>t?u.v22State.paws:0,max:P('hajimi').P.count,color:'#ffc150',pips:true}]}),
 recast:{hajimi({u,i,t,mode}){const d=u.duel;if(i===3&&d?.owner===u.id&&d.end>t)return mode('fist','王不见王',d.phase==='jump'?'飞扑':d.phase==='face'?'对峙':'互殴',(d.end-t)/(d.end-d.start),(d.end-t).toFixed(1),true)}},dead:{}
});
})();
