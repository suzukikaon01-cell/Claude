/* 斩仇、安燃的人机连招。写法同 ow-heroes-v22-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{vendetta:[0,2,1],anran:[0,2,1]},
 wind:{vendetta:{0:{k:'line',len:560,w:90},2:{k:'line',len:700,w:90,v:2400}},anran:{0:{k:'line',len:480,w:300}}},// 两个大招的蓄力和落点由 dangers 报告给对方人机
 est(m){const at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),V=()=>C.heroParams.vendetta,A=()=>C.heroParams.anran;return{
  vendetta:[u=>at(V().Q.damage,u.skillRanks[0])+V().Q.bonus_ad_ratio*bad(u),u=>at(V().W.damage,u.skillRanks[1])+V().W.bonus_ad_ratio*bad(u),u=>at(V().E.damage,u.skillRanks[2])+V().E.bonus_ad_ratio*bad(u)+(m.v22?.HERO.vendetta.ratio(u,2)??V().P.ad_ratio[2][1])*u.attack,u=>.75*(at(V().R.damage,u.skillRanks[3])+V().R.bonus_ad_ratio*bad(u))],
  anran:[(u,t)=>{const q=A().Q,hot=m.v22?.HERO.anran.burning(u,t);return(hot?2.5:1.4)*(at(q.damage,u.skillRanks[0])+at(q.ad_ratio,u.skillRanks[0])*u.attack)*(hot?q.burning:1)},u=>at(A().W.damage,u.skillRanks[1])+A().W.bonus_ad_ratio*bad(u),u=>at(A().E.damage,u.skillRanks[2])+A().E.bonus_ad_ratio*bad(u),u=>.85*(at(A().R.damage,u.skillRanks[3])+A().R.bonus_ad_ratio*bad(u))]}},
 combos(k){
  const {m,now,dist,ang,ehp,aaDps,env,lead}=k,M=m.v22,S=u=>M.state(u),V=M.HERO.vendetta,A=M.HERO.anran,vp=()=>C.heroParams.vendetta,ap=()=>C.heroParams.anran;
  const open=(u,p)=>!env.blocked(p.x,p.y,u.radius||22)&&!env.towerAt(u,p),polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
  const H={};
  H.vendetta={farm:{0:4},noFarm:[0,1,2,3],gap:.62,
   combo(c){const{u,t}=c,s=S(u),T=now(),R=t.radius||22,p=vp();
    if(s.big){const n=V.level(u),len=p.R.ranges[n]-20,need=c.lock>.2||c.hp<.35?0:1;if(T>=s.big.start+p.R.startup&&c.d<=len+R&&(n>=2||n>=need&&(ehp(t)<=.9*p.R.scale[n]*V_full(u)||c.taken>.12||c.d<200&&T-s.big.start>1.7)||T>s.big.until-.4))return c.cast(3,{x:t.x,y:t.y,target:t,dragged:true});return true}
    if(V.flying(u)||s.air){if(c.d<=p.P.heavy_range+p.P.lunge+R-10)m.attack(u,t);return true}
    if(s.guard?.slash)return true;
    if(c.on(3)&&c.isHero&&c.go&&c.d<900&&c.mine>.3&&!(c.tMelee&&c.d<220&&c.lock<.5)&&(c.lethal([3],aaDps(u,t))||c.lock>1.2||c.foes(760).length>2)){return c.cast(3,t)}
    if(c.on(2)&&c.go&&c.safe(t)&&c.d>c.range+50&&c.d<=p.E.range+150&&(c.mine>.35||c.stance==='kill')&&!u.pendingAttack){const q=lead(u,t,{speed:p.E.fly_speed,delay:.4}),a=ang(u,q),d=Math.min(p.E.range,Math.max(120,dist(u,q)-70)),to=polar(u,a,d);if(open(u,to))return c.cast(2,to)}
    if(c.on(0)&&c.go&&c.safe(t)&&c.weave&&(c.isHero||t.type==='monster')&&(c.d>c.range&&c.d<p.Q.range+120||c.after&&V.stage(u)===0&&c.d<220||c.lethal([0])&&c.d<p.Q.range+100))return c.cast(0,c.lead({speed:900,delay:.1}));
    // 够不着时举剑放剑气
    if(c.isHero&&c.d>c.range+30&&c.d<p.W.range-40&&V.energy(u)>=55&&c.stance!=='flee'&&(c.lethal([1],0)||c.stance==='poke'||V.energy(u)>=90)){if(s.guard){s.guard.keep=T;return V.slash(u,t)}if(c.on(1)&&c.cast(1,t)){S(u).guard.keep=T;return true}}
    return false},
   tick(c,list){const{u,t}=c,s=S(u),T=now(),w=vp().W;if(V.flying(u)&&!s.queue&&c.d<=vp().E.range+100)m.attack(u,t);if(s.big||V.flying(u)||s.whirl)return;const need=list.some(h=>(h.big||h.cc||h.skill)&&h.t<.4&&!h.field),soak=c.taken>.07&&c.mine<.6&&!c.inAA&&c.isHero,rest=c.isHero&&c.taken>.03&&c.d<420&&!u.pendingAttack&&V.stage(u)===0&&u.attackCd>(s.guard?.06:.3);// 劈完第三下，用招架取消后摇
    if(s.guard){if(s.guard.slash)return;if(need||soak||rest)s.guard.keep=T;else if(T-s.guard.start>w.minimum+.05&&T-(s.guard.keep??-9)>(u.attackCd>.06||!c.inAA?.3:0))V.lower(u)}
    else if((need&&(!u.pendingAttack||c.mine<.5)||rest||soak&&!u.pendingAttack)&&V.energy(u)>=w.raise+8&&c.on(1)&&!(u.castWindup>0)&&env.cast(u,1,t)&&s.guard)s.guard.keep=T},
   def(c,h){const s=S(c.u);if(s.big||s.guard||V.energy(c.u)<vp().W.raise)return false;const ok=c.on(1)&&c.cast(1,h.src||c.t);if(ok&&s.guard)s.guard.keep=now();return ok},
   flee(c){const{u}=c;return c.on(2)?c.cast(2,c.away(560)):c.on(0)&&c.cast(0,c.away(500))}};
  const V_full=u=>{const r=vp().R;return r.damage[Math.max(0,Math.min(3,u.skillRanks[3])-1)]+r.bonus_ad_ratio*Math.max(0,u.attack-(u.baseAttack??u.attack))};
  H.anran={farm:{0:3},noFarm:[1,2,3],gap:.86,
   want(c){const{u,t}=c;return A.burning(u,t)&&c.on(0)&&c.go?390:0},
   combo(c){const{u,t}=c,s=S(u),T=now(),p=ap(),R=t.radius||22;
    if(s.asc){if(T>=s.asc.rise)return c.cast(3,c.lead({speed:p.R.speed,delay:0}));return true}
    if(s.rush||s.dance||s.dive)return true;
    if(c.on(3)&&c.isHero&&c.go&&c.d>200&&c.d<1500&&c.mine>.35&&!(c.tMelee&&c.d<320)&&c.safe(t)&&(c.lethal([3,0],aaDps(u,t)*1.5)||c.foes(420,t).length>1&&c.hp<.75||c.lock>1.4))return c.cast(3,t);
    if(c.on(2)&&c.isHero&&c.d<=p.E.radius+R-15&&c.weave&&(c.taken>.08||c.lethal([2],aaDps(u,t)*.5)||c.mine<.6&&c.d<300||c.foes(p.E.radius).length>1))return c.cast(2,u);
    if(c.on(0)&&c.d<=p.Q.range+R-20&&(A.burning(u,t)||A.ammo(u)<2||c.d>c.range)&&(c.isHero||t.type==='monster'))return c.cast(0,c.lead({delay:.1,exact:true}));
    // 冲刺：追残血；被近战贴住时拉开
    if(c.on(1)&&c.isHero&&c.go&&c.safe(t)&&c.d>c.range+90&&c.d<900&&c.stance==='kill'&&c.hp<.4&&c.foes(500,t).length<3)return c.cast(1,t);
    if(c.on(1)&&c.isHero&&c.tMelee&&c.d<230&&c.taken>.08&&c.hp>.2&&!c.on(2)){const q=c.away(620);if(open(u,q))return c.cast(1,q)}
    return false},
   farmAct(c){const{u,t}=c;return t.type==='monster'&&c.on(0)&&c.d<=440&&A.burning(u,t)&&c.cast(0,t)},
   def(c,h){return c.on(2)&&(h.big||h.cc||c.taken>.1)?c.cast(2,c.u):c.on(1)&&h.big&&c.cast(1,c.away(400))},
   flee(c){return c.on(1)?c.cast(1,c.away(600)):c.on(2)&&c.d<360&&c.taken>.04&&c.cast(2,c.u)}};
  return H}
});
})();
