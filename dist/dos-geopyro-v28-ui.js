/* 地火法的界面部分：技能说明。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'dos-geopyro',
 text:({D,V,L,PC,n})=>({
geopyro:{
 P:({p})=>({t:`土系技能会在地上留下油和毒，火系技能把它们点着。激光射线、流星雨和正在燃烧的地面都算火；火会顺着挨在一起的油和毒继续蔓延，先铺后点、先点后铺都行。\n油：敌人踩在上面减速 ${PC(p.oil_slow[0])}～${PC(p.oil_slow[1])}（随英雄等级提升）。遇火后原地烧 ${n(p.burn_time)} 秒，踩到的敌人持续燃烧。\n毒：敌人踩在上面持续中毒。遇火后立刻爆炸，伤到周围的敌人；${n(p.blast_gap)} 秒内多次爆炸对同一目标只算一次。\n离开毒或火后，中毒和燃烧还会留 ${n(p.linger)} 秒。同一种地表重叠时效果不叠加；地上最多同时有 ${p.cap} 片，超出时最早的那片消失。地表对建筑无效，自己阵亡后仍会留到时间结束。`,r:[D('中毒每秒',{lv:p.poison,ap:p.poison_ap,type:'magic'}),D('燃烧每秒',{lv:p.burn,ap:p.burn_ap,type:'magic'}),D('毒爆炸',{lv:p.blast,ap:p.blast_ap,type:'magic'})]}),
 Q:({p})=>({t:`掷出一支淬毒的石镖，命中第一个敌人，并在那里留下一片毒，持续 ${n(p.pool_time)} 秒。没有命中时，毒留在飞行的终点。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),g:{speed:p.speed,width:p.width}}),
 W:({p})=>({t:`把一块灌满油的化石砸向指定位置，${n(p.delay)} 秒后落地，伤害范围内的敌人；被正中砸到的敌人还会眩晕 ${L(p.stun)} 秒。化石碎开后留下一大片油，持续 ${n(p.pool_time)} 秒。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),g:{radius:p.radius}}),
 E:({p})=>({t:`沿直线射出一道灼热的光束，伤害经过的所有敌人，并点着光束碰到的每一片油和毒：油会烧起来，毒会爆炸。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),g:{width:p.width}}),
 R:({p})=>({t:`召来一场流星雨，覆盖一大片区域。${n(p.delay)} 秒后第一颗大陨石砸在正中，同时点着区域里所有的油和毒；随后约 ${n(p.first+p.every*(p.count-1))} 秒内再落下 ${p.count} 颗小流星，每颗都能单独造成伤害，也能点着新铺的油和毒。施放之后可以自由行动，自己阵亡也不会停。`,r:[D('大陨石',{base:p.core_damage,ap:p.core_ap,type:'magic'}),D('每颗小流星',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),g:{radius:p.radius}})}
 }),
 bars:()=>({}),
 recast:{},
 dead:{}
});
})();
