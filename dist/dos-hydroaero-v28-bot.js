/* 水雷法的人机操作：先用雨或冰扇淋湿，再冻或电；借潮湿的小兵把电流传到后排；大招留给能连上控制的时机。写法同 plant-heroes-v28-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{hydroaero:[0,2,1]},
 wind:{hydroaero:{0:{k:'line',len:550,w:66,v:1210,cc:1},1:{k:'spot',r:C.heroParams.hydroaero.W.radius},2:{k:'line',len:467,w:240,v:1045,cc:1},3:{k:'spot',r:248,big:1}}},// 落下之后的雨和风暴由 dangers 报告给对方人机
 est(m){const P=()=>C.heroParams.hydroaero,at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,raw=(u,i,q)=>at(q.damage,u.skillRanks[i])+q.ap_ratio*(u.ap||0);return{
  hydroaero:[u=>raw(u,0,P().Q),u=>.6*raw(u,1,P().W),(u,t)=>raw(u,2,P().E)*(t&&Math.hypot(t.x-u.x,t.y-u.y)<150?1.5:1),u=>.6*P().R.bolts*raw(u,3,P().R)]}},
 combos(k){
  const {m,now,dist,ang,ehp,aaDps,blockers,units,env}=k,M=m.v22,S=u=>M.state(u),K=M.HERO.hydroaero,P=()=>C.heroParams.hydroaero;
  const polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r}),raining=(u,t)=>S(u).zones.some(z=>z.kind==='rain'&&!z.done&&dist(z,t)<z.r-10);
  const ultSave=u=>u.skillRanks[3]>0&&m.abilityCooldownRemaining(u,3)<5?100:0,spare=(u,i,keep=0)=>(u.mp||0)>=(u.skills[i].mana?.[Math.max(0,u.skillRanks[i]-1)]??u.skills[i].mana??0)+keep;
  const qo=()=>({speed:P().Q.speed,delay:.25,r:P().Q.width/2}),wide=()=>P().Q.width/2-4;
  // 目标湿了但打不到：找一个湿着的小兵当导体，把电流引过去
  function conduct(u,t){const p=P();if(!K.wet(t))return null;return units().filter(v=>v!==t&&v.team!==u.team&&v.hp>0&&['minion','monster','hero'].includes(v.type)&&dist(u,v)<p.Q.range-30&&dist(v,t)<p.P.arc_range-25&&K.wet(v)&&blockers(u,v,wide())===0).sort((a,b)=>dist(a,t)-dist(b,t))[0]||null}
  // 直接打不到人，但人和闪电的落点在同一片水里：顺着水面电过去。返回该往哪里放
  const lane=(u,p,x)=>polar(u,ang(u,p),x);
  function through(u,t,i){const p=P(),q=i?p.E:p.Q;if(!K.water(t))return null;const base=ang(u,t);let best=null;for(const d of[0,.25,-.25,.5,-.5,.8,-.8]){const a=base+d,end=polar(u,a,q.range),hit=units().filter(v=>v!==u&&v.team!==u.team&&v.hp>0&&['minion','monster','hero'].includes(v.type)&&m.segmentDistance(v,u,end)<q.width/2+(v.radius||20)&&dist(u,v)<q.range).sort((x,y)=>dist(u,x)-dist(u,y))[0],spot=hit||end;if(!K.water(spot))continue;const l=dist(spot,t);if(l<p.P.reach*.75&&joined(spot,t)&&(!best||l<best.l))best={l,p:lane(u,end,Math.min(q.range,dist(u,spot)))}}return best?.p||null}
  // 两点是不是在同一片水里：都在河道，或者都在同一片积水
  const joined=(a,b)=>{const V=k.env?.HydroaeroV28||window.HydroaeroV28,A=V.along(C.map,a),B=V.along(C.map,b);return!!(A?.wet&&B?.wet&&A.part===B.part)||K.puddles().some(w=>dist(w,a)<=w.r&&dist(w,b)<=w.r)};
  // 身上的电还够不够等到雨落下来
  const charged=(u,t)=>{const s=K.marked(u,t);return s?.tag==='volt'&&s.endTime-now()>.35};
  const H={};
  H.hydroaero={farm:{1:4,2:3},noFarm:[0,1,2,3],gap:.92,
   combo(c){const{u,t}=c,p=P(),wet=K.wet(t),free=!K.guarded(t),low=c.isHero&&t.hp<t.maxHp*p.P.ice_hp&&K.water(t),near=c.tMelee&&c.d<260,keep=c.stance==='kill'||c.hp<.3||near?0:ultSave(u);
    // 雷云：目标已经湿了、被控着，或者能一次罩住两个人时才放；残血自保也用
    if(c.on(3)&&c.isHero&&c.go&&c.d<=p.R.range+40&&c.mine>.2){const crowd=c.foes(p.R.radius-30,t).length,setup=wet&&free||c.lock>.5||raining(u,t);if(setup&&(c.lethal([0,2,3],aaDps(u,t)*2)||crowd>1||c.hp<.55)||crowd>2)return c.cast(3,c.lead({delay:.7}))}
    // 残血的人站在水里：把水冻住，踩上去就动不了
    if(low&&free&&c.on(2)&&c.d<=p.E.range+p.E.cone*60){if(c.d<=p.E.range-50)return c.cast(2,c.lead({speed:p.E.speed,delay:.25}));const v=through(u,t,2);if(v)return c.cast(2,v)}
    // 旁边的水正带着电，或者他身上还带着电，人站在岸上：把雨下到他脚下，水就会带电
    if(c.isHero&&c.on(1)&&free&&c.d<=p.W.range+60&&spare(u,1,0)&&!K.water(t)&&(K.linked(u,t)||charged(u,t)))return c.cast(1,c.lead({delay:.45}));
    // 人在水里、但直接打不到：借水面把电传过去
    if(c.isHero&&c.on(0)&&free&&spare(u,0,keep)&&(c.go||c.mana>.55)&&(c.d>p.Q.range-20||blockers(u,t,wide())>0)&&c.d<p.Q.range+p.P.reach*.6){const v=through(u,t,0);if(v)return c.cast(0,v)}
    // 湿着、还能被控：近处先冻，远处先电；站在积水里时先电，免得冰把水冻住就不导电了
    if(wet&&free){
     if(c.on(2)&&c.d<=p.E.range-50&&blockers(u,t,p.E.width/2)===0&&(near||c.d<330&&!K.water(t)||!c.on(0)))return c.cast(2,c.lead({speed:p.E.speed,delay:.25}));
     if(c.on(0)&&spare(u,0,0)){if(c.d<=p.Q.range-20&&blockers(u,t,wide())===0&&c.good(0,qo(),.45))return c.cast(0,c.lead(qo()));const v=c.isHero&&conduct(u,t);if(v)return c.cast(0,v)}
     if(c.on(2)&&c.d<=p.E.range-50&&blockers(u,t,p.E.width/2)===0)return c.cast(2,c.lead({speed:p.E.speed,delay:.25}))}
    // 还没湿：有后手时先下雨；被贴脸就直接用冰扇淋湿并减速，接着电
    if(!wet&&c.isHero){
     if(near&&c.on(2)&&spare(u,2,c.on(0)?40:0))return c.cast(2,c.lead({speed:p.E.speed,delay:.25}));
     if(c.on(1)&&c.d<=p.W.range+60&&spare(u,1,60+keep)&&(c.on(0)||c.on(2))&&!raining(u,t)&&(c.go||c.mana>.5)&&c.good(1,{delay:.45,r:p.W.radius*.7},.5))return c.cast(1,c.lead({delay:.45}));
     if(c.on(2)&&c.on(0)&&c.d<=p.E.range-60&&spare(u,2,60+keep)&&c.weave&&blockers(u,t,p.E.width/2)===0&&c.good(2,{speed:p.E.speed,delay:.25,r:40},.5))return c.cast(2,c.lead({speed:p.E.speed,delay:.25}))}
    // 保护期内或者没有淋湿手段时，Q 当普通消耗用；冰扇快好了就再等等
    const soon=!wet&&(c.on(1)||c.on(2))&&c.d<p.W.range&&c.mana>.35;
    if(c.on(0)&&!soon&&c.weave&&c.d<=p.Q.range-20&&spare(u,0,keep)&&(c.mana>.3||c.lethal([0]))&&blockers(u,t,wide())===0&&c.good(0,qo(),.5))return c.cast(0,c.lead(qo()));
    if(c.on(2)&&c.isHero&&c.weave&&c.d<=p.E.range*.7&&(c.lethal([2],aaDps(u,t)*.5)||near||c.go&&c.mana>.4&&!free)&&blockers(u,t,p.E.width/2)===0)return c.cast(2,c.lead({speed:p.E.speed,delay:.25}));
    // 友军在挨打、自己法力充足：雨下在他脚下，既回血又淋湿贴着他的人
    if(c.on(1)&&c.isHero&&c.mana>.55){const f=c.pals(p.W.range).find(v=>v.hp/v.maxHp<.55&&c.foes(p.W.radius,v).length);if(f)return c.cast(1,f)}
    return false},
   farmAct(c){const{u,t}=c,p=P();if(t.type==='monster'){if(!((t.maxHp||0)>700)||c.mana<.35)return false;if(c.on(1)&&c.d<=p.W.range&&c.mana>.5&&!raining(u,t))return c.cast(1,t);if(c.on(2)&&c.weave&&c.d<200)return c.cast(2,t);return c.on(0)&&c.weave&&c.d<=p.Q.range-40&&c.cast(0,t)}
    // 法力宽裕时用电流收一片湿着的小兵
    return t.type==='minion'&&c.mana>.6&&c.on(0)&&c.weave&&c.d<=p.Q.range-60&&(K.wet(t)&&c.mobs(p.P.arc_range,t).filter(v=>K.wet(v)).length>2||!c.inAA&&k.dmg(u,0,t)>=t.hp)&&blockers(u,t,28)===0&&c.cast(0,t)},
   // 逃跑：冰扇往回放，雨下在两人中间，湿了就电
   flee(c){const{u,t}=c,p=P(),wet=K.wet(t),free=!K.guarded(t);if(!c.isHero)return false;
    if(wet&&free&&c.on(0)&&c.d<p.Q.range-60&&blockers(u,t,wide())===0)return c.cast(0,c.lead(qo()));
    if(c.on(2)&&c.d<330&&blockers(u,t,p.E.width/2)===0)return c.cast(2,c.lead({speed:p.E.speed,delay:.25}));
    if(c.on(1)&&c.d<420)return c.cast(1,polar(u,ang(u,t),Math.min(120,c.d*.5)));
    return c.on(3)&&c.d<300&&c.mine<.3&&c.foes(500).length>0&&(c.foes(500).length>1||ehp(t)<ehp(u)*3)&&c.cast(3,polar(u,ang(u,t),Math.min(90,c.d*.5)))}};
  return H}
});
})();
