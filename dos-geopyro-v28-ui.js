/* 地火法的界面部分：技能说明。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
(window.HERO_UI_V22??=[]).push({id:'dos-geopyro',
 text:({D,V,L,PC,n})=>({
geopyro:{
 P:({p})=>({t:`土系技能会在地上留下油和毒，火系技能把它们点着。激光射线、流星雨和正在燃烧的地面都算火；火会顺着挨在一起的油和毒继续蔓延，先铺后点、先点后铺都行。每蔓延一次，连在一起的火焰都重新计时。身上正在燃烧的敌人踩到油或毒，也会把脚下那片点着。\n油：敌人踩到后减速 ${PC(p.oil_slow)}，持续 ${n(p.oil_slow_time)} 秒；站在油里会一直刷新，离开后或油被点着后，剩下的时间照常走完。遇火后立刻爆炸，然后原地烧 ${n(p.burn_time)} 秒，踩到的敌人持续燃烧。\n毒：敌人踩在上面持续中毒。遇火后立刻爆炸。\n油和毒的爆炸伤害一样。爆炸只伤到站在那片油或毒上的敌人，不会波及外面；${n(p.blast_gap)} 秒内同一种爆炸对同一目标只算一次，油和毒一起炸时两下都算。\n离开毒或火后，中毒和燃烧还会留 ${n(p.linger)} 秒。同一种地表重叠时效果不叠加；地上最多同时有 ${p.cap} 片，超出时最早的那片消失。地表对建筑无效，自己阵亡后仍会留到时间结束。\n技能本身的伤害不高，大部分伤害来自油和毒的爆炸。`,r:[D('中毒每秒',{lv:p.poison,ap:p.poison_ap,type:'magic'}),D('燃烧每秒',{lv:p.burn,ap:p.burn_ap,type:'magic'}),D('爆炸',{lv:p.blast,ap:p.blast_ap,type:'magic'})]}),
 Q:({p})=>({t:`掷出一支淬毒的石镖，命中第一个敌人，并在那里留下一片半径 ${n(p.pool)} 的毒，持续 ${n(p.pool_time)} 秒。没有命中时，毒留在飞行的终点。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),g:{speed:p.speed,width:p.width}}),
 W:({p})=>({t:`把一块灌满油的化石砸向指定位置，${n(p.delay)} 秒后落地，伤害范围内的敌人，范围和留下的油一样大；落点正中半径 ${n(p.core)} 内的敌人还会眩晕 ${n(p.stun_near)}～${n(p.stun_far)} 秒，扔得越远晕得越久，${n(p.again)} 秒内再次被砸中时眩晕减半。化石碎开后留下一大片半径 ${n(p.pool)} 的油，持续 ${n(p.pool_time)} 秒。\n最多存 ${p.charges} 块石头。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:n(p.range),cd:`充能 ${L(p.recharge)} 秒`,g:{radius:p.radius}}),
 E:({p})=>({t:`放出一道灼热的光束，从身前沿直线一路推向远处。推到的敌人都会受伤，碰到的每一片油和毒都会被点着，当场爆炸；油炸完还会接着烧。\n扫过的地方留下一条和光束一样宽的火，每一处烧 ${n(p.trail_time)} 秒：站在上面的敌人持续燃烧，离开后再烧 ${n(window.GAME_CONFIG.heroParams.geopyro.P.linger)} 秒；新铺上去的油和毒会被点着。和别处的火重叠时燃烧不叠加，这条火不占地表数量，也不会被重新计时。\n光束推进时可以走动；被眩晕等硬控打断，或自己阵亡时，光束会中止，已经留下的火照常烧完。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('燃烧每秒',{lv:window.GAME_CONFIG.heroParams.geopyro.P.burn,ap:window.GAME_CONFIG.heroParams.geopyro.P.burn_ap,type:'magic'})],range:n(p.range),g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`召来一场流星雨，覆盖一大片区域。${n(p.delay)} 秒后第一颗大陨石砸在正中，同时点着区域里所有的油和毒；随后每 ${n(p.every)} 秒落下一波小流星，共 ${p.waves} 波，铺满整片区域，也能点着新铺的油和毒；同一波对同一目标只算一次。施放之后可以自由行动，自己阵亡也不会停。`,r:[D('大陨石',{base:p.core_damage,ap:p.core_ap,type:'magic'}),D('每波小流星',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('全部命中',{base:p.core_damage.map((v,i)=>v+p.damage[i]*p.waves),ap:p.core_ap+p.ap_ratio*p.waves,type:'magic'})],range:n(p.range),g:{radius:p.radius}})}
 }),
 bars:({P})=>({geopyro:(u,m,t)=>{const H=m?.v22?.HERO?.geopyro;return H&&(u.skillRanks?.[1]||0)>0?[{name:'化石',short:'石',value:H.stones(u),max:P('geopyro').W.charges,color:'#c9a06a',pips:true}]:[]}}),
 recast:{},
 dead:{}
});
})();
