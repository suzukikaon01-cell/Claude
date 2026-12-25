/* 八神庵的人机操作：暗勾手起手 → 琴月阴近身 → 葵花夹普攻 → 屑风甩人再接一套葵花；鬼烧留着对空和保命，八稚女等能收掉或对方逃不掉时再用。写法同 ow-duo-v22-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{iori:[0,2,1]},
 wind:{iori:{1:{k:'line',len:495,w:88,v:715},2:{k:'line',len:330,w:70,v:825,cc:1},3:{k:'line',len:412,w:86,v:990,cc:1,big:1}}},
 est(m){const P=()=>C.heroParams.iori,at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),r=(u,i)=>u.skillRanks[i];return{
  iori:[u=>{const q=P().Q;return 2*(at(q.damage,r(u,0))+q.bonus_ad_ratio*bad(u))+at(q.damage3,r(u,0))+q.bonus_ad_3*bad(u)+m.v22.HERO.iori.tearDamage(u)},
   u=>{const w=P().W;return at(w.damage,r(u,1))+w.bonus_ad_ratio*bad(u)+.6*(at(w.damage2,r(u,1))+w.bonus_ad_2*bad(u))},
   u=>{const e=P().E;return at(e.damage,r(u,2))+e.bonus_ad_ratio*bad(u)+.8*(at(e.damage2,r(u,2))+e.bonus_ad_2*bad(u))},
   u=>{const q=P().R;return q.claws*(at(q.damage,r(u,3))+q.bonus_ad_ratio*bad(u))+at(q.damage2,r(u,3))+q.bonus_ad_2*bad(u)}]}},
 combos(k){
  const {m,now,dist,ang,ehp,aaDps,env}=k,M=m.v22,S=u=>M.state(u),K=M.HERO.iori,P=()=>C.heroParams.iori;
  const polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r}),open=(u,p)=>!env.blocked(p.x,p.y,u.radius||22)&&!env.towerAt(u,p);
  // 冲过去的路上有没有墙
  const clear=(u,t,len)=>{const a=ang(u,t),d=Math.min(len,dist(u,t));for(let r=30;r<d;r+=30){const p=polar(u,a,r);if(env.blocked(p.x,p.y,22))return false}return true};
  const H={};
  H.iori={farm:{0:2,1:3},noFarm:[2,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),T=now(),p=P(),R=t.radius||22,full=K.scars(u,t)>=p.P.max,next=u.attackCd||0;
    if(s.hold||s.pounce||s.grab)return true;
    // 满层爪痕：先用普攻撕开
    if(full&&c.inAA&&next<=.25&&!c.lethal([0],0))return false;
    // 没抓到人：八酒杯补上
    if(s.cup?.until>T&&c.isHero&&c.d<=p.R.cup_range-40&&(c.good(3,{speed:p.R.cup_speed,delay:.05,r:p.R.cup_width/2},.5)||s.cup.until-T<1))return c.cast(3,c.lead({speed:p.R.cup_speed,delay:.05}));
    // 鬼烧：对方贴着、正在冲过来、挨打时或窗口快结束
    if(s.w2?.until>T&&c.d<=p.W.radius+R-12&&T>=s.w2.start+p.W.open&&(t.displacement&&['DASH','LEAP'].includes(t.displacement.type)||c.taken>.05||c.lethal([1])||s.w2.until-T<1.2||!s.q&&!c.on(0)&&c.lock<.15))return c.cast(1,u);
    // 屑风：葵花打完了，或者对方要跑、窗口快结束
    if(s.e2?.until>T&&c.d<=p.E.reach+R-6&&c.go&&(!s.q&&u.cd[0]>1&&c.lock<.2||s.e2.until-T<.7||c.lethal([2])))return c.cast(2,t);
    // 葵花：每段之间夹一下普攻
    if(s.q?.until>T&&c.d<=p.Q.range+p.Q.step[s.q.n]*.7+R&&(c.after||!c.inAA||next>.18||s.q.until-T<.5))return c.cast(0,t);
    if(c.on(3)&&!s.cup&&c.isHero&&c.go&&c.safe(t)&&c.d<=p.R.range*.88&&clear(u,t,p.R.range)&&(c.lethal([3],aaDps(u,t))||c.lethal([0,2,3],aaDps(u,t)*2)&&c.hp<.8||c.foes(p.R.radius,t).length>1&&c.hp<.6)&&(c.d<150||c.lock>.2||t.slow>0||c.good(3,{speed:p.R.speed,delay:.15,r:p.R.width/2},.5)))return c.cast(3,c.lead({speed:p.R.speed,delay:.15}));
    if(c.on(1)&&!s.w2&&c.d<=p.W.range-30&&c.weave&&c.good(1,{speed:p.W.speed,delay:.2,r:p.W.width/2},.5))return c.cast(1,c.lead({speed:p.W.speed,delay:.2}));
    if(c.on(2)&&!s.e2&&c.isHero&&c.go&&c.safe(t)&&c.d<=p.E.range+R-20&&(c.d>c.range+15||c.lethal([2])||!c.on(0)&&!s.q)&&clear(u,t,p.E.range)&&(t.slow>0||c.lock>.15||c.good(2,{speed:p.E.speed,delay:.08,r:p.E.width/2},.5)))return c.cast(2,c.lead({speed:p.E.speed,delay:.08}));
    if(c.on(0)&&!s.q&&c.d<=p.Q.range+p.Q.step[0]+R-15&&c.weave)return c.cast(0,t);
    return false},
   want(c){const s=S(c.u);return s.e2?.until>now()&&c.go?P().E.reach-20:0},
   farmAct(c){const{u,t}=c,s=S(u),T=now(),p=P(),R=t.radius||22;if(s.q?.until>T&&c.d<=p.Q.range+R&&(c.after||!c.inAA||s.q.until-T<.5))return c.cast(0,t);if(s.w2?.until>T&&c.d<=p.W.radius+R-10&&(t.type==='monster'||c.mobs(p.W.radius,u).length>2)&&T>=s.w2.start+p.W.open)return c.cast(1,u);return t.type==='monster'&&c.on(0)&&!s.q&&c.d<=p.Q.range+R&&c.weave&&c.cast(0,t)},
   // 躲不掉时：鬼烧硬吃伤害，或横着突进躲开
   def(c,h){const{u}=c,s=S(u),T=now(),p=P();if(s.w2?.until>T&&T>=s.w2.start+p.W.open&&(h.big||c.taken>.08))return c.cast(1,u);
    if(c.on(2)&&!s.e2&&(h.big||h.cc)&&h.kind!=='homing'){const b=h.dx!==undefined?Math.atan2(h.dy,h.dx):ang(h,u)+Math.PI/2;for(const o of[1,-1]){const q=polar(u,b+o*Math.PI/2,p.E.range);if(open(u,q)&&clear(u,q,p.E.range))return c.cast(2,q)}}return false},
   flee(c){const{u,t}=c,s=S(u),T=now();if(s.e2?.until>T&&c.isHero&&c.d<=P().E.reach+(t.radius||22)-6&&c.d<140)return false;if(s.w2?.until>T&&c.d<=P().W.radius+10)return c.cast(1,u);if(c.on(2)&&!s.e2)return c.cast(2,c.away(P().E.range));return c.on(1)&&!s.w2&&c.d<400&&c.cast(1,c.lead({speed:P().W.speed,delay:.2}))}};
  return H}
});
})();
