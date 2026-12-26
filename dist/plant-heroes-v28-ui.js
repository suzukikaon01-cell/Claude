/* 豌豆射手的界面部分：技能说明、头顶资源条、二段键提示。写法同 ow-duo-v22-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'plants',
 text:({D,V,L,PC,n})=>{const sun=p=>`${L([].concat(p.energy_cost))} 阳光`;return{
peashooter:{
 P:({p,regen=GAME_CONFIG.heroParams.peashooter.BASE.energy_regen})=>({t:`每隔 ${n(p.grow[0])}～${n(p.grow[1])} 秒（随英雄等级缩短）在身边长出一株向日葵，身边最多 ${p.max} 株，种满后不再计时。向日葵有 ${p.hp} 点生命，敌方英雄普攻每下打掉 1 点，技能、小兵和防御塔伤不到它。\n豌豆射手在 ${n(p.near)} 码内时，每株向日葵每 ${n(p.every)} 秒产出一颗阳光，走开就停下。阳光停留 ${n(p.life)} 秒，走过去捡起恢复 ${p.sun} 阳光，满了就捡不起来。除此之外，阳光每秒自动恢复 ${n(regen)} 点。已经有 ${p.max} 株却走远了，新长出的会代替最远的那株。`,r:[]}),
 Q:({p})=>({t:`射出一颗冰豌豆，命中第一个敌人并使其减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。穿过火炬树桩后照样减速，并附加燃烧。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],cost:sun(p),range:n(p.range),g:{speed:p.speed,width:p.width}}),
 W:({p})=>({t:`种下一截燃烧的树桩，持续 ${n(p.duration)} 秒，同时只能有一截。自己的普攻、冰豌豆和机枪豌豆经过树桩 ${n(p.radius)} 码内会被点燃，命中后让敌人燃烧 ${n(p.burn)} 秒；再次命中刷新时间并多叠一层，最多 ${p.stacks} 层，对建筑无效。\n树桩是实体：敌人走不过去，敌方的飞行道具打在上面会被挡下，并按那一发的伤害扣树桩的生命；敌方英雄也能直接用普攻砍它。冲刺、跳跃和闪现可以越过，激光和范围技能不受影响。`,r:[D('每层燃烧总伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('树桩生命',{base:p.hp,bad:p.hp_bonus_ad,type:'plain'})],cost:sun(p),range:n(p.range)}),
 E:({p})=>({t:`把一颗土豆埋进土里，${n(p.arm)} 秒后长出来，之后敌方英雄或野怪走近到 ${n(p.trigger)} 码内就会爆炸，伤害周围的敌人，眩晕 ${n(p.stun)} 秒并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。小兵踩不响，但会被炸到。最多存 ${p.charges} 颗，场上最多埋 ${p.max} 颗，每颗保留 ${n(p.life)} 秒；敌人一直看得见地雷，但打不掉。${n(p.again)} 秒内连续踩中的第二颗起伤害为 ${PC(p.again_ratio)}，不再眩晕。`,r:[D('爆炸',{base:p.damage,bad:p.bonus_ad_ratio})],cost:sun(p),cd:`充能 ${L(p.recharge)} 秒`,range:n(p.range),g:{radius:p.radius}}),
 R:({p})=>({t:`架起豌豆机枪，弹匣里有 ${L(p.count)} 颗豌豆，${n(p.duration)} 秒内有效。期间普攻变成扫射：按住普攻就锁定目标开火，每秒 ${L(p.count.map(v=>v/p.fire_time))} 颗，按住不放 ${n(p.fire_time)} 秒打空；豌豆会追着目标飞，不用瞄准，射速不受攻速影响。松手就停火，剩下的可以留着再打；打空或时间到了就收起机枪，恢复普通攻击。普攻距离 +${n(p.range_bonus)}。\n每颗豌豆算普攻：可以暴击，攻击特效按 ${PC(p.on_hit)} 结算，也能打小兵、野怪和防御塔。开火时可以走动，移动速度降低 ${PC(p.move_slow)}，停火就恢复；期间可以照常放其他技能。穿过火炬树桩的豌豆同样会点燃。`,r:[D('每颗豌豆',{base:p.damage,ad:p.ad_ratio}),D('全部命中',{base:p.damage.map((v,i)=>v*p.count[i]),ad:p.count.map(v=>v*p.ad_ratio)})],cost:sun(p),range:`普攻距离 +${n(p.range_bonus)}`,g:{speed:p.speed}})}
 }},
 bars:({P})=>({
  peashooter:(u,m,t)=>{const p=P('peashooter').P,H=m?.v22?.HERO?.peashooter,near=H?H.flowers(u).filter(f=>Math.hypot(f.x-u.x,f.y-u.y)<=p.near).length:0;return[{name:'向日葵',short:'葵',value:near,max:p.max,color:'#ffb02e',pips:true},...(H&&(u.skillRanks?.[2]||0)>0?[{name:'土豆地雷',short:'雷',value:H.ammo(u),max:P('peashooter').E.charges,color:'#d9a860',pips:true}]:[]),...(u.v22State?.gat?[{name:'机枪弹药',short:'弹',value:u.v22State.gat.left,max:P('peashooter').R.count[Math.max(0,(u.skillRanks?.[3]||1)-1)],color:'#a6ee5c'}]:[])]}
 }),
 recast:{peashooter({i,s,t,timed}){if(i===3&&s?.gat)return timed(t,'peagun','豌豆机枪',Math.min(s.gat.start,t),s.gat.until,`剩 ${s.gat.left} 颗`)}},
 dead:{}
});
})();
