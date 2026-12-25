/* 大蛇的人机操作：光柱起手接白光，攒裂魂留给大神，迎着弹道开裂隙。写法同 plant-heroes-v28-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0;
addBotsV22({
 order:{orochi:[0,2,1]},
 wind:{orochi:{0:{k:'line',len:578,w:34,v:1045},2:{k:'spot',r:102,cc:1}}},// 光柱升起前、掏魂范围由 dangers 报告给对方人机
 est(m){const P=()=>C.heroParams.orochi,r=(u,i)=>u.skillRanks[i],ap=u=>u.ap||0;return{
  orochi:[u=>P().Q.pulses*(at(P().Q.damage,r(u,0))+P().Q.ap_ratio*ap(u)),u=>.6*(at(P().W.damage,r(u,1))+P().W.ap_ratio*ap(u)),u=>at(P().E.damage,r(u,2))+P().E.ap_ratio*ap(u),
   u=>P().R.waves*(at(P().R.damage,r(u,3))+P().R.ap_ratio*ap(u))+at(P().R.grip_damage,r(u,3))+P().R.grip_ap_ratio*ap(u)]}},
 combos(k){
  const {m,now,dist,ang,env,aaDps,units}=k,M=m.v22,S=u=>M.state(u),K=M.HERO.orochi,P=()=>C.heroParams.orochi,polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
  const line=()=>({speed:P().Q.speed,delay:.25,r:P().Q.width/2}),spot=()=>({delay:.25+P().E.delay,r:P().E.radius});
  // 已经升起、还没共鸣的光柱：白光打过去能多震一次
  const lit=(u,t)=>S(u).zones.find(z=>z.kind==='pillar'&&!z.done&&!z.rung&&(z.up||z.at-now()<.2)&&dist(z,t)<=P().E.echo_radius&&dist(u,z)<=P().Q.range);
  // 大神要能拖得到、掏得到：看目标离掏魂范围还差多远
  const reach=(u,t,lock)=>P().R.grip+(P().R.pull*P().R.duration)*(lock>.8?1:.55);
  const H={};
  H.orochi={farm:{0:3},gap:.88,
   combo(c){const{u,t}=c,p=P(),s=S(u);
    if(s.rite){// 目标要跑出掏魂范围、或者现在就能掏死：提前收
     const r=p.R,T=now(),inside=c.foes(r.grip-14),wave=T-s.rite.start;if(wave<r.early||!inside.length)return true;const grip=v=>(at(r.grip_damage,u.skillRanks[3])+r.grip_ap_ratio*(u.ap||0))*(1+r.mark_bonus*K.marks(u,v))*100/(100+Math.max(0,v.mr||0));
     if(inside.some(v=>grip(v)>=k.ehp(v)*1.03)||c.mine<.18||inside.some(v=>dist(u,v)>r.grip-40&&!(v.stun>0||v.airborne>0||v.root>0))&&wave>1.2)return c.cast(3,u);return true}
    if(c.on(3)&&c.isHero&&c.mine>.22&&!(c.t.ccImmune>0)){const lock=c.lock,near=c.foes(p.R.grip+90).length,ok=c.d<=reach(u,t,lock)-20,burst=c.lethal([3],k.dmg(u,0,t)*(c.on(0)?1:0)),marks=K.marks(u,t);
     if(ok&&(c.go||c.stance==='kill')&&(burst||near>1&&c.hp<.85||marks>=1&&lock>.4&&c.hp<.75||lock>1&&c.hp<.7))return c.cast(3,u)}
    // 光柱：被控住的直接扣，走动的看把握；近战贴脸时放在脚下
    if(c.on(2)&&c.d<=p.E.range+p.E.radius*.4){if(c.lock>.45)return c.cast(2,t);if(c.isHero&&c.tMelee&&c.d<230&&c.weave)return c.cast(2,polar(u,ang(u,t),Math.max(30,c.d-40)));if(c.weave&&(c.mana>.3||c.lethal([0,2]))&&c.good(2,spot(),.55))return c.cast(2,c.lead(spot()))}
    if(c.on(0)&&c.d<=p.Q.range-20){const z=lit(u,t);if(z&&z.up)return c.cast(0,c.lock>.3?t:z);if(c.lock>.2)return c.cast(0,t);const wait=S(u).zones.some(q=>q.kind==='pillar'&&!q.up&&!q.done&&dist(q,t)<q.r+50);if(!wait&&c.weave&&(c.mana>.22||c.lethal([0]))&&(c.d>c.range||c.after||c.lethal([0]))&&c.good(0,line(),.5))return c.cast(0,c.lead(line()))}
    // 裂隙：贴脸时震开并减速，或者第三道裂魂正好补上
    if(c.on(1)&&c.isHero&&c.d<=p.W.reach-15&&c.weave&&(c.tMelee||K.marks(u,t)===2||c.stance==='kill'||c.lethal([1])))return c.cast(1,t);
    return false},
   farmAct(c){const{u,t}=c,p=P();if(t.type!=='monster')return false;if(c.on(2)&&c.mana>.45&&(t.maxHp||0)>700&&c.d<=p.E.range)return c.cast(2,t);const z=S(u).zones.find(z=>z.kind==='pillar'&&z.up&&!z.rung&&!z.done);return c.on(0)&&c.mana>.4&&c.weave&&(t.maxHp||0)>500&&c.d<=p.Q.range-40&&c.cast(0,z||t)},
   // 迎面来的弹道：开裂隙吞掉并还手
   def(c,h){const{u}=c;if(S(u).rite)return false;if(!c.on(1)||!(h.kind==='line'||h.kind==='homing')||!h.skill||h.blockable===false||h.t<.16||h.t>.16+P().W.duration)return false;if(!(h.big||h.cc||c.mine<.5))return false;return c.cast(1,polar(u,ang(u,h.src||c.t),120))},
   flee(c){const{u,t}=c,p=P();if(S(u).rite)return false;return c.on(1)&&c.d<=p.W.reach?c.cast(1,t):c.on(2)&&c.d<360?c.cast(2,polar(u,ang(u,t),Math.max(40,c.d-70))):c.on(0)&&c.d<p.Q.range-80&&c.good(0,line(),.55)&&c.cast(0,c.lead(line()))}};
  return H}
});
})();
