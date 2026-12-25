/* 轻弩侠的人机操作：标准模式攒槽、起爆龙弹埋在对手脚下再开速射引爆、滑步拉开距离或装填、大招留给有伤口或被控的目标。写法同 plant-heroes-v28-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,ID='light_bowgun';
addBotsV22({
 order:{[ID]:[0,1,2]},
 wind:{[ID]:{}},// 起爆龙弹和瞄准线由 dangers 报告给对方人机
 est(m){const P=()=>C.heroParams[ID],at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),r=(u,i)=>u.skillRanks[i];return{
  [ID]:[u=>(at(P().Q.ad_ratio,r(u,0))*3-1)*u.attack*3,u=>3*(at(P().W.damage,r(u,1))+P().W.bonus_ad_ratio*bad(u)),u=>(u.v22State?.rapid?3*(at(P().E.damage,r(u,2))+P().E.ad_ratio*u.attack):0)+P().P.chaser_ratio*u.attack,(u,t)=>.9*(at(P().R.damage,r(u,3))+P().R.bonus_ad_ratio*bad(u))+(m.v22?.HERO[ID].wounded(u,t)?at(P().R.wound_damage,r(u,3))+P().R.wound_bonus_ad*bad(u):0)]}},
 combos(k){
  const {m,now,dist,ang,env,aaDps,blockers}=k,M=m.v22,S=u=>M.state(u),K=M.HERO[ID],P=()=>C.heroParams[ID],at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0;
  const polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r}),open=(u,p)=>!env.blocked(p.x,p.y,u.radius||22)&&!env.towerAt(u,p);
  const planted=(u,t)=>K.mines(u).some(z=>dist(z,t)<=z.r+(t.radius||22));
  // 滑步的落点：先后撤，再往两侧找；不进塔、不撞墙，也不滑进别的敌人怀里
  function slide(c,from,keep=0){const{u}=c,base=ang(from,u),r=P().E.range;let best=null;for(const off of[0,.5,-.5,1,-1,1.4,-1.4]){const p=polar(u,base+off,r);if(!open(u,p))continue;const d=dist(p,from),crowd=c.foes(230,p).length;if(keep&&d>keep)continue;const s=(keep?-Math.abs(d-keep*.85):d)-crowd*200;if(!best||s>best.s)best={...p,s}}return best}
  const wantRapid=(u,c)=>{const g=K.gauge(u),p=P();return g>=(c.stance==='kill'||c.hp<.35?p.Q.enter+at(p.Q.use,u.skillRanks[0]):planted(u,c.t)?45:70)};
  const H={};
  H[ID]={farm:{},noFarm:[0,1,2,3],gap:.9,
   // 附近没有英雄：退回标准模式攒槽
   stroll(u){const s=S(u);if(s.rapid&&!s.aim&&!u.pendingAttack&&now()>s.rapid.start+.6)env.cast(u,0,u);return null},
   combo(c){const{u,t}=c,s=S(u),p=P(),T=now(),R=t.radius||22;
    // 瞄准中：盯住目标，蓄满就开火；快打不到、快被打断或者现在就能收掉时提前开
    if(s.aim){const q=K.charge(u),full=q>=1,ready=T>=s.aim.start+p.R.early,off=Math.abs(Math.atan2(Math.sin(ang(u,t)-s.aim.a),Math.cos(ang(u,t)-s.aim.a)));if(!ready)return true;const clean=off<Math.atan2(R+p.R.width/2,Math.max(60,c.d))*.6;
     if(clean&&(full&&(c.lock>.1||T>s.aim.start+p.R.charge+.25)||k.dmg(u,3,t)*(p.R.min+(1-p.R.min)*q)>=k.ehp(t)*1.03||c.tMelee&&c.d<170||c.d>p.R.range-90))return c.cast(3,t);return true}
    if(s.slide)return true;
    if(c.isHero){
     const wound=K.wounded(u,t);
     if(c.on(3)&&c.go&&c.d<=p.R.range-140&&c.d>150&&c.mine>.28&&!(c.tMelee&&c.d<300&&c.lock<.7)&&(c.lethal([3],aaDps(u,t)*.6)||wound&&(c.hp<.75||c.foes(700).length>1)||c.lock>1.3&&c.hp<.7))return c.cast(3,t);
     // 起爆龙弹埋在对手会走到的地方，近战贴过来时埋在两人之间
     if(c.on(1)&&c.weave&&c.stance!=='flee'&&c.d<=p.W.range+p.W.radius*.5&&!planted(u,t)&&(c.inAA||c.lock>.4)){const q=c.tMelee&&c.d>140?polar(u,ang(u,t),c.d*.72):c.lead({delay:.2+p.W.arm}),a=ang(u,q),d=Math.min(p.W.range,dist(u,q));return c.cast(1,polar(u,a,d))}
     if(!s.rapid&&c.on(0)&&c.go&&c.d<=c.range-p.Q.range+20&&!u.pendingAttack&&wantRapid(u,c))return c.cast(0,u);
     if(s.rapid&&T>s.rapid.start+1.5&&(c.stance==='flee'||c.d>c.range+260)&&K.gauge(u)<60)return c.cast(0,u);
     if(c.on(2)){
      // 被贴身就拉开；速射时用滑步补三发；标准模式打空了用翻滚代替装填
      const near=c.tMelee&&c.d<230||c.taken>.12&&c.mine<.5;if(near){const q=slide(c,t);if(q)return c.cast(2,q)}
      if(c.go&&c.after&&(s.rapid&&(c.lethal([2],aaDps(u,t))||u.attackCd>.25)||!s.rapid&&K.ammo(u)<=1)&&(s.rapid||!c.tMelee||c.stance==='kill')){const q=slide(c,t,c.range-20);if(q)return c.cast(2,q)}
      if(c.stance==='kill'&&c.d>c.range+20&&c.d<c.range+P().E.range-30&&c.safe(t)&&c.hp<.35&&c.foes(450,t).length<3){const q=polar(u,ang(u,t),P().E.range);if(open(u,q))return c.cast(2,q)}}}
    return false},
   tick(c){const{u}=c,s=S(u);// 周围没有英雄可打时退回标准模式攒槽
    if(s.rapid&&!s.aim&&!(c.isHero&&c.d<c.range+260)&&now()>s.rapid.start+.6&&!u.pendingAttack)env.cast(u,0,u)},
   farmAct(c){const{u,t}=c,s=S(u);if(s.aim)return true;const big=t.type==='monster'&&(t.maxHp||0)>700;
    if(c.on(1)&&big&&c.inAA&&c.weave&&!planted(u,t)&&t.hp>u.attack*4)return c.cast(1,t);
    if(t.type==='minion'&&c.on(1)&&c.mobs&&c.inAA&&c.mobs(P().W.radius-25,t).length>=5&&!c.foes(900).length)return c.cast(1,t);
    if(big&&!s.rapid&&c.on(0)&&c.inAA&&K.gauge(u)>=P().P.gauge-1&&t.hp>u.attack*6&&!c.foes(1000).length)return c.cast(0,u);return false},
   def(c,h){const{u}=c;if(S(u).aim||!c.on(2)||!(h.big||h.cc||c.taken>.1))return false;const src=h.src||c.t;let a;if(h.kind==='line'){const side=Math.sign((u.x-h.x)*-h.dy+(u.y-h.y)*h.dx)||1;a=Math.atan2(h.dx*side,-h.dy*side)}else if(h.kind==='spot')a=ang(h,u);else a=ang(src,u);for(const off of[0,.4,-.4,.9,-.9]){const p=polar(u,a+off,P().E.range);if(open(u,p))return c.cast(2,p)}return false},
   flee(c){const{u,t}=c;if(c.on(1)&&c.d<330&&c.weave)return c.cast(1,polar(u,ang(u,t),c.d*.5));if(c.on(2)){const q=c.away(P().E.range);if(open(u,q))return c.cast(2,q)}return false}};
  return H}
});
})();
