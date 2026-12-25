/* D.Mon 的人机连招。写法同 lol-heroes-v22-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{dmon:[0,1,2]},
 wind:{dmon:{}},// 大招蓄力由 dangers 报告给对方人机
 est(m){const P=()=>C.heroParams.dmon,at=(v,r)=>v[Math.max(0,Math.min(v.length,r)-1)],bhp=u=>Math.max(0,u.bonusHp||0),bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack));return{
  dmon:[(u,t)=>{const q=P().Q;return 10*(at(q.damage,u.skillRanks[0])+at(q.ad_ratio,u.skillRanks[0])*u.attack+at(q.bonus_hp_ratio,u.skillRanks[0])*bhp(u))},(u,t)=>{const w=P().W;return at(w.damage,u.skillRanks[1])+at(w.bonus_ad_ratio,u.skillRanks[1])*bad(u)+at(w.bonus_hp_ratio,u.skillRanks[1])*bhp(u)},()=>0,(u,t)=>{const r=P().R;return at(r.damage,u.skillRanks[3])+at(r.bonus_ad_ratio,u.skillRanks[3])*bad(u)+at(r.bonus_hp_ratio,u.skillRanks[3])*bhp(u)}]}},
 combos(k){
  const {m,now,dist,ang,ehp,dmg,aaDps,env,hero}=k,V=m.v22,S=u=>V.state(u),D=V.HERO.dmon,P=()=>C.heroParams.dmon;
  const H={};
  H.dmon={farm:{},noFarm:[0,1,2,3],
   gap:.6,
   want(c){const s=S(c.u);return s.form==='pilot'?360:s.gun&&c.isHero&&c.tMelee&&c.mine<.45?380:0},
   combo(c){const{u,t}=c,s=S(u),T=now(),reach=P().W.range+(t.radius||22)-10;
    if(s.form==='pilot'){if(s.callUntil)return true;return(s.charge||0)>=P().P.charge_max&&c.cast(3,u)}
    if(s.slash)return true;
    if(s.boost&&(c.inAA&&c.stance!=='flee'||c.stance==='poke')&&T-s.boost.start>.5&&T>=c.b.next&&!(c.taken>.05))c.cast(2,u);                      // 贴上以后关推进器省燃料；正在挨打就开着拿减伤
    if(s.guard&&D.strikeReady(u)&&c.d<=reach&&c.go&&c.safe(t))return D.surge(u,ang(u,t));                                                          // 举盾 → 突进斩
    if(c.on(3)&&c.isHero&&c.d<=700&&!D.covered(u,t)&&(c.foes(860).length>1&&c.go||c.lethal([3],aaDps(u,t)*2.5)||c.hp<.5&&c.go||c.mine<.45&&c.taken>.05))return c.cast(3,t);
    if(!s.guard&&c.on(1)&&D.strikeReady(u)&&c.go&&c.d<=reach+30&&c.weave&&D.barrier(u)>D.barrierMax(u)*.15&&!u.pendingAttack&&(c.isHero||c.t.type==='monster')){s.botGuard=T;return c.cast(1,t)}
    if(c.on(0)&&!s.gun&&!s.guard&&c.d<=440&&(!c.inAA||c.d>c.range-20||c.lethal([0]))&&(c.isHero||c.t.epic)&&c.stance!=='flee')return c.cast(0,u);
    if(s.gun&&c.inAA&&c.d<c.range-30&&c.go&&T-s.gun.start>1.2&&!(c.tMelee&&c.mine<.4)&&T>=c.b.next)return c.cast(0,u);                               // 贴脸后收枪改用剑
    if(c.on(2)&&!s.boost&&c.go&&c.d>c.range+70&&c.d<900&&c.safe(t)&&D.fuel(u)>35)return c.cast(2,u);
    return false},
   // 有弹道或大伤害从正面来就举盾；没有威胁、突进斩也用掉了就收起来继续砍
   tick(c,list){const{u,b,t}=c,s=S(u),T=now();if(s.form==='pilot'||s.slash)return;const need=list.filter(h=>(h.blockable||h.big)&&(h.skill||h.kind==='homing'&&h.src?.type==='hero'&&!m.isMelee(h.src))&&h.t<.6),soak=c.taken>.04&&c.mine<.75&&!c.inAA&&D.barrier(u)>D.barrierMax(u)*.25;
    // 盾不会转向：威胁换到了挡不住的一侧就先收起，再朝新方向举
    if(s.guard){const from=need.find(h=>h.src)?.src||(soak?t:null);if(from&&T-s.guard.start>.3&&Math.abs(Math.atan2(Math.sin(ang(u,from)-s.guard.angle),Math.cos(ang(u,from)-s.guard.angle)))>P().W.arc/2){D.lower(u);return}
     if(need.length||soak)b.matrixAt=T;const hold=b.matrixAt&&T-b.matrixAt<.35||D.strikeReady(u)&&c.d<330&&c.go&&T-s.guard.start<.7;if(!hold&&T-s.guard.start>.3)D.lower(u)}
    else if(c.on(1)&&!u.castWindup&&!u.pendingAttack&&D.barrier(u)>D.barrierMax(u)*.12&&(soak||need.some(h=>h.big||h.cc||h.skill&&(!c.inAA||c.mine<.6)||c.mine<.4&&!c.inAA))){b.matrixAt=T;env.cast(u,1,need[0]?.src||t)}},
   farmAct(c){const{u,t}=c,s=S(u);return!s.gun&&c.on(0)&&!c.inAA&&c.d<=440&&c.mobs(200,t).length>2&&c.cast(0,u)},
   flee(c){const{u,t}=c,s=S(u);if(s.form==='pilot')return(s.charge||0)>=P().P.charge_max&&!s.callUntil&&c.cast(3,u);return c.on(2)&&!s.boost&&D.fuel(u)>15?c.cast(2,u):false}};
  return H}
});
})();
