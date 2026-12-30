/* 地火法的人机操作：先用毒镖 / 化石打击把地面铺好，再用激光射线点燃；大招留给被定住的人、残血和多人。写法同 plant-heroes-v28-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,ID='geopyro',P=()=>C.heroParams[ID],at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0;
addBotsV22({
 order:{[ID]:[2,0,1]},
 wind:{[ID]:{0:{k:'line',len:P().Q.range,w:P().Q.width,v:P().Q.speed},1:{k:'spot',r:P().W.radius,cc:1},2:{k:'line',len:P().E.range,w:P().E.width,v:P().E.speed},3:{k:'spot',r:P().R.radius,big:1}}},// 飞石、流星雨和地表由 dangers 报告给对方人机
 est(m){const r=(u,i)=>u.skillRanks[i],K=()=>m.v22.HERO[ID],ap=u=>u.ap||0;return{[ID]:[
  u=>at(P().Q.damage,r(u,0))+P().Q.ap_ratio*ap(u)+K().poisonRate(u)*1.5,
  u=>at(P().W.damage,r(u,1))+P().W.ap_ratio*ap(u),
  u=>at(P().E.damage,r(u,2))+P().E.ap_ratio*ap(u)+K().burnRate(u)*P().P.linger,
  u=>at(P().R.core_damage,r(u,3))+P().R.core_ap*ap(u)+4*(at(P().R.damage,r(u,3))+P().R.ap_ratio*ap(u))]}},
 combos(k){
  const {m,now,dist,ang,aaDps,blockers}=k,H={},K=()=>m.v22.HERO[ID],polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
  const soil=u=>K().surfaces(u).filter(z=>z.kind!=='blaze'&&z.fuse===undefined);
  // 激光沿 u→p 打出去，能点着哪些正好在目标脚下的地表
  const lit=(u,p,t)=>{const a=ang(u,p),end=polar(u,a,P().E.range);return soil(u).filter(z=>m.segmentDistance(z,u,end)<z.r+P().E.width/2-8&&dist(z,t)<z.r+8)};
  // 点燃能多打的伤害：同一种爆炸只算一次。燃烧已经算在激光自己的估算里，两种燃烧不叠加
  const bonus=(u,list)=>[...new Set(list.map(z=>z.kind))].reduce((v,kind)=>v+K().blastDamage(u,kind),0);
  const E=()=>({speed:P().E.speed,delay:.3,r:P().E.width/2}),oiled=(u,t)=>soil(u).some(z=>z.kind==='oil'&&dist(z,t)<z.r-20),flying=u=>m.v22.state(u).zones.some(z=>z.kind==='gp-rock'&&!z.done),Q=()=>({speed:P().Q.speed,delay:.25,r:P().Q.width/2}),W=()=>({delay:.25+P().W.delay,r:P().W.core});
  H[ID]={farm:{2:4},noFarm:[1],gap:.93,
   combo(c){const{u,t}=c,p=P();if(!c.isHero)return false;
    // 点燃：目标正踩在油或毒上，激光同时打中人和地
    if(c.on(2)&&c.d<=p.E.range-10){const q=c.lead(E()),hot=lit(u,q,t),add=bonus(u,hot);if(hot.length&&c.good(2,E(),.5))return c.cast(2,q);if(c.lethal([2],add+aaDps(u,t)*.3))return c.cast(2,q)}
    // 流星雨：人被定住、踩在地表里或身上还带着油的减速，并且能收掉 / 打到多人才放
    if(c.on(3)&&c.go&&c.d<=p.R.range+60){const held=c.lock>.9||K().oiled(u,t)||t.slow>0&&soil(u).some(z=>dist(z,t)<z.r),many=c.foes(p.R.radius*.6,t).length>1;if(held&&(c.hp<.7||many||c.lethal([0,1,2,3],aaDps(u,t)*1.5))||many&&c.hp<.75||c.lethal([3],aaDps(u,t))&&c.hp<.55)return c.cast(3,c.lead({delay:.8,r:p.R.core}))}
    // 石头存着两块：第一块照常扔；第二块等前一块落地，并且脚下没有油、或者对方正被定住时再扔
    if(c.on(1)&&!flying(u)&&(!oiled(u,t)||c.lock>.5||c.lethal([1],aaDps(u,t)))&&c.d<=p.W.range+10&&(c.lock>.5||c.good(1,W(),K().stones(u)>1?.45:.55)||c.tMelee&&c.d<300)&&(c.mana>.3||c.go))return c.cast(1,c.lock>.85?t:c.lead(W()));
    if(c.on(0)&&c.d<=p.Q.range-20&&blockers(u,t,p.Q.width/2-4)===0&&(c.mana>.25||c.go)&&c.good(0,Q(),.5))return c.cast(0,c.lead(Q()));
    // 手里没有能铺的了，或者蓝很多：直接拿激光消耗
    if(c.on(2)&&c.d<=p.E.range-20&&!c.on(0)&&!c.on(1)&&m.abilityCooldownRemaining(u,0)>2&&c.mana>.45&&c.good(2,E(),.6))return c.cast(2,c.lead(E()));
    return false},
   farmAct(c){const{u,t}=c;if(t.type==='monster'&&(t.maxHp||0)>700&&c.mana>.3&&c.d<=P().Q.range-20&&c.weave){if(c.on(2)&&lit(u,t,t).length)return c.cast(2,t);if(c.on(0))return c.cast(0,t)}
    // 小兵成堆时：毒镖铺在里面，激光一起引爆
    if(t.type==='minion'&&c.mana>.6&&c.weave&&c.d<=P().Q.range-20&&c.on(2)&&lit(u,t,t).length&&c.mobs(130,t).length>2)return c.cast(2,t);return false},
   flee(c){const{u,t}=c,p=P();if(c.on(1)&&!flying(u)&&c.d<360)return c.cast(1,c.d<150?polar(u,ang(u,t),60):c.lead(W()));if(c.on(2)&&lit(u,t,t).length)return c.cast(2,c.lead(E()));return c.on(0)&&c.d<p.Q.range-60&&blockers(u,t,28)===0?c.cast(0,c.lead(Q())):false}};
  return H}
});
})();
