// 主 Q 副 W。血线占优先哈气，距离拉开再跳，进擂台保留近战连拍节奏。
(()=>{
'use strict';
const p=GAME_CONFIG.heroParams.hajimi;
addBotsV22({
 order:{hajimi:[0,1,2]},wind:{hajimi:{0:{k:'cone',len:p.Q.range,cone:p.Q.cone,cc:1},2:{k:'circle',r:p.E.radius}}},
 est(){
  const hit=(s,i)=>u=>s.damage[Math.max(0,u.skillRanks[i]-1)]+s.bonus_ad_ratio*Math.max(0,u.attack-u.baseAttack);
  return {hajimi:[hit(p.Q,0),()=>0,hit(p.E,2),u=>u.attack*u.attackSpeed*p.R.duration]}
 },
 combos(){
  return {hajimi:{farm:{0:2},noFarm:[1,2,3],gap:.45,
   combo(c){
    const {u,t,d}=c;
    if(u.displacement)return true;
    if(c.isHero&&!u.duel&&!t.duel&&c.on(3)&&d<=p.R.range&&c.go&&u.hp/u.maxHp+.15>t.hp/t.maxHp)return c.cast(3,t);
    if(c.on(1)&&d<190&&(c.isHero||c.hp<.6))return c.cast(1,u);
    if(c.on(0)&&d<=p.Q.range&&c.weave)return c.cast(0,t);
    return c.on(2)&&d>145&&d<=p.E.range&&c.go&&(u.duel||c.safe(t))&&c.cast(2,t)
   },
   farmAct(c){return c.on(0)&&c.d<p.Q.range&&c.weave&&c.cast(0,c.t)},
   def(c,h){return c.on(1)&&(h.big||h.cc)&&c.cast(1,c.u)},
   flee(c){return c.on(1)&&c.cast(1,c.u)||c.on(2)&&c.cast(2,c.away(p.E.range))}
  }}
 }
});
})();
