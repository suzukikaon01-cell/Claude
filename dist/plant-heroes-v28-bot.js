/* 豌豆射手的人机操作：捡阳光、把火炬树桩种在自己和目标之间、守着地雷打。写法同 ow-duo-v22-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{peashooter:[0,1,2]},
 wind:{peashooter:{0:{k:'line',len:605,w:66,v:935,cc:1}}},// 地雷由 dangers 报告给对方人机
 est(m){const P=()=>C.heroParams.peashooter,at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),r=(u,i)=>u.skillRanks[i];return{
  peashooter:[u=>at(P().Q.damage,r(u,0))+P().Q.ad_ratio*u.attack,u=>2*(at(P().W.damage,r(u,1))+at(P().W.bonus_ad_ratio,r(u,1))*bad(u)),u=>.4*(at(P().E.damage,r(u,2))+P().E.bonus_ad_ratio*bad(u)),/* 机枪不限弹量：按 8 秒里有一半时间打得到人算 */u=>.5*P().R.duration*at(P().R.fire_rate,r(u,3))*(at(P().R.damage,r(u,3))+P().R.ad_ratio*u.attack)*(1+.75*(u.crit||0))]}},
 combos(k){
  const {m,now,dist,ang,env,aaDps,blockers,units}=k,M=m.v22,S=u=>M.state(u),K=M.HERO.peashooter,P=()=>C.heroParams.peashooter,at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0;
  const polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r}),cost=i=>P()['QWER'[i]].energy_cost;
  // 付得起，并且还给更要紧的技能留够
  const spare=(u,i,keep=0)=>u.energy>=cost(i)+keep,ultSave=u=>u.skillRanks[3]>0&&m.abilityCooldownRemaining(u,3)<6?40:0;
  const foesNear=(u,p,r)=>units().filter(v=>v.type==='hero'&&v.team!==u.team&&v.hp>0&&!(v.death>0)&&dist(v,p)<=r).length;
  // 值得走过去捡的阳光：来得及、塔打不到、路上没有贴脸的敌人
  function sun(u,far=430){if(u.energy>u.maxEnergy-P().P.sun*.6)return null;const T=now(),sp=Math.max(120,(u.speed||211)*(C.heroMovementMultiplier||1)),list=(u.v22State?.zones||[]).filter(z=>z.kind==='sun'&&!z.done&&dist(z,u)<=far&&(dist(z,u)-P().P.pick)/sp<z.until-T-.15&&!env.blocked(z.x,z.y,u.radius||22)&&!env.towerAt(u,z)&&!foesNear(u,z,190));return list.sort((a,b)=>dist(a,u)-dist(b,u))[0]||null}
  const torch=(u,t)=>S(u).zones.some(z=>z.kind==='torch'&&!z.done&&m.segmentDistance(z,u,t)<z.r-6);
  const H={};
  H.peashooter={farm:{},noFarm:[0,1,2,3],gap:.93,
   // 交战间隙顺路捡阳光；阳光见底时更主动。机枪开着就专心打
   move(c){const{u,t}=c;if(S(u).gat||c.stance==='kill'&&u.energy>=60)return null;const z=sun(u,u.energy<60?330:c.isHero?170:300);if(!z)return null;if(c.isHero&&dist(z,t)<Math.min(c.d-20,m.attackRange(t)+40)&&c.stance!=='kill')return null;return z},
   stroll:u=>S(u).gat?null:sun(u,600),
   combo(c){const{u,t}=c,s=S(u),p=P(),reach=c.range+(s.gat?0:p.R.range_bonus);
    // 机枪靠普攻开火，8 秒内不限弹量：进了射程、有得打才开，开了以后照常普攻
    if(c.on(3)&&!s.gat&&c.isHero&&c.go&&c.d<=reach-30&&c.mine>.3&&!(c.tMelee&&c.d<230&&c.lock<.6)&&(c.lethal([3])||c.lock>1||c.inAA&&t.hp<t.maxHp*.8||c.foes(reach+80).length>1&&c.hp<.8)){if(c.on(1)&&spare(u,1,cost(3))&&!torch(u,t)&&c.d>150)return c.cast(1,polar(u,ang(u,t),70));return c.cast(3,u)}
    // 被近战贴上来：先冰住，再把地雷埋在脚前
    if(c.on(0)&&c.weave&&(!s.gat||c.d>c.range-50||c.lethal([0]))&&c.d<=p.Q.range-30&&spare(u,0,c.hp<.35||c.tMelee&&c.d<300?0:ultSave(u))&&(c.d>c.range||c.after||c.tMelee&&c.d<300||c.lethal([0]))&&blockers(u,t,p.Q.width/2-6)===0&&c.good(0,{speed:p.Q.speed,delay:.25,r:p.Q.width/2},.5))return c.cast(0,c.lead({speed:p.Q.speed,delay:.25}));
    if(c.on(1)&&c.isHero&&(c.go||u.energy>=120)&&c.weave&&c.d>130&&c.d<=c.range+40&&!torch(u,t)&&spare(u,1,ultSave(u)))return c.cast(1,polar(u,ang(u,t),Math.min(85,c.d*.45)));
    if(c.on(2)&&c.isHero&&K.ammo(u)>0&&spare(u,2,ultSave(u))&&!s.zones.some(z=>z.kind==='mine'&&!z.done&&dist(z,t)<130)){if(c.lock>1.2&&c.d<=p.E.range)return c.cast(2,t);if(c.tMelee&&c.d<380&&c.weave)return c.cast(2,polar(u,ang(u,t),Math.min(60,c.d*.3)));
     // 存满了就在自己和对手之间埋一颗：看得见也得绕着走
     if(K.ammo(u)>=P().E.charges&&c.weave&&c.d>200&&c.d<=p.E.range+120&&!s.zones.some(z=>z.kind==='mine'&&!z.done&&dist(z,u)<220))return c.cast(2,polar(u,ang(u,t),Math.min(p.E.range,c.d*.5)))}
    return false},
   farmAct(c){const{u,t}=c;if(t.type==='monster'){if(c.on(2)&&K.ammo(u)>1&&spare(u,2,50)&&(t.maxHp||0)>700&&c.d<=P().E.range&&!S(u).zones.some(z=>z.kind==='mine'&&!z.done))return c.cast(2,t);if(c.on(1)&&spare(u,1,60)&&(t.maxHp||0)>900&&c.inAA&&c.d>120&&!torch(u,t))return c.cast(1,polar(u,ang(u,t),Math.min(80,c.d*.45)));return c.on(0)&&spare(u,0,80)&&c.weave&&c.inAA&&(t.maxHp||0)>700&&c.cast(0,t)}
    // 阳光用不完时才拿冰豌豆收小兵
    return t.type==='minion'&&c.on(0)&&u.energy>=170&&c.weave&&!c.inAA&&c.d<=P().Q.range-60&&k.dmg(u,0,t)>=t.hp&&blockers(u,t,30)===0&&c.cast(0,t)},
   // 树桩能替自己挡下飞过来的技能
   def(c,h){const{u}=c;if(!c.on(1)||!(h.kind==='line'||h.kind==='homing')||!(h.big||h.cc)||h.blockable===false||h.t<.24)return false;const src=h.src||c.t;return c.cast(1,polar(u,ang(u,src),75))},
   flee(c){const{u,t}=c;return c.on(0)&&c.d<P().Q.range-60&&blockers(u,t,28)===0?c.cast(0,c.lead({speed:P().Q.speed,delay:.25})):c.on(1)&&c.d<330&&c.d>90?c.cast(1,polar(u,ang(u,t),60)):c.on(2)&&K.ammo(u)>0&&c.d<360&&c.cast(2,polar(u,ang(u,t),40))}};
  return H}
});
})();
