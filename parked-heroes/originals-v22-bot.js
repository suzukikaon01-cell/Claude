/* 十名原创英雄的人机连招（已停用，见 README.md）。写法和 bot-ai-v21.js 里的 H 表相同：combo 对英雄出招、farm 清兵、def 躲不掉时的保命手段、flee 逃跑、want/gap 站位距离。
 * 上下文 c 的方法见 bot-ai-v21.js 的 context()。noFarm 是清兵打野时不用的技能（位移、控制留给对英雄）。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{nightveil:[0,2,1],crimsonbell:[0,2,1],sandstinger:[0,2,1],headhunter:[0,2,1],phantommoth:[0,2,1],crimsonfang:[0,1,2],longbolt:[0,2,1],wheelgunner:[0,1,2],stormplume:[1,0,2],mountaincannon:[0,2,1]},
 // 正在前摇的技能：别人的人机据此提前躲
 wind:{nightveil:{2:{k:'line',len:520,w:44,v:1250}},crimsonbell:{0:{k:'spot',r:115},3:{k:'self',r:310,big:1}},sandstinger:{0:{k:'line',len:215,w:200}},headhunter:{0:{k:'line',len:480,w:90,v:1300},1:{k:'self',r:195},2:{k:'line',len:560,w:50,v:1450,cc:1}},
  phantommoth:{0:{k:'line',len:510,w:120,v:1050},2:{k:'spot',r:112,cc:1}},longbolt:{0:{k:'line',len:850,w:72,v:1430},3:{k:'line',len:2400,w:66,v:2000,big:1}},wheelgunner:{3:{k:'line',len:490,w:300,big:1}},stormplume:{1:{k:'line',len:620,w:62,v:1300},3:{k:'line',len:900,w:340,v:540,big:1}},mountaincannon:{0:{k:'spot',r:130},3:{k:'spot',r:290,big:1,cc:1}}},
 // 技能打满时的伤害（多段技能在这里换算；没写的按技能表的单次伤害）
 est(m){const raw=(u,i,t)=>m.raw(u,i,t),at=(v,u,i)=>v[Math.max(0,Math.min(v.length,u.skillRanks[i])-1)],bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack));return{
  nightveil:[(u,t)=>raw(u,0,t)*2.6,()=>0,(u,t)=>raw(u,2,t)+at(C.heroParams.nightveil.E.recast_damage,u,2)+.8*bad(u),(u,t)=>raw(u,3,t)*(2.1+1.2*(1-t.hp/t.maxHp))],
  crimsonbell:[null,null,null,(u,t)=>raw(u,3,t)*(3+(1-t.hp/t.maxHp))],
  sandstinger:[null,null,null,(u,t)=>raw(u,3,t)+at([.08,.12,.16],u,3)*(t.maxHp-t.hp)],
  headhunter:[(u,t)=>raw(u,0,t)*1.3,null,null,(u,t)=>raw(u,3,t)+at([.12,.15,.18],u,3)*t.maxHp],
  phantommoth:[(u,t)=>raw(u,0,t)*1.8,null,null,(u,t)=>raw(u,3,t)*3+at([120,210,300],u,3)+.7*(u.ap||0)],
  crimsonfang:[(u,t)=>raw(u,0,t)*3,()=>0,null,null],
  longbolt:[null,()=>0,null,(u,t)=>raw(u,3,t)*(1+.35*(1-t.hp/t.maxHp))],
  wheelgunner:[null,()=>0,()=>0,(u,t)=>raw(u,3,t)*8],
  stormplume:[()=>0,null,null,(u,t)=>raw(u,3,t)*2.5+at([100,175,250],u,3)+.6*bad(u)],
  mountaincannon:[null,null,null,(u,t)=>raw(u,3,t)*1.8]}},
 combos(k){
  const {m,now,dist,ang,ehp,dmg,aaDps,cdOf,blockers,wallBehind,env,units,near,lead,sure,hero}=k,V=m.v22,S=u=>V.state(u),P=id=>C.heroParams[id],at=(v,r)=>v[Math.max(0,Math.min(v.length,r)-1)];
  const pay=(u,i)=>(u.energy??0)>=at(P('nightveil')['QWER'[i]].energy_cost,u.skillRanks[i]);
  // 横着躲开一条直线：垂直方向里选没有墙的一侧
  const side=(c,h,r)=>{const u=c.u,b=h.dx!==undefined?Math.atan2(h.dy,h.dx):ang(h,u)+Math.PI/2;for(const s of env.rand()<.5?[1,-1]:[-1,1]){const a=b+s*Math.PI/2,p={x:u.x+Math.cos(a)*r,y:u.y+Math.sin(a)*r};if(!env.blocked(p.x,p.y,22)&&!env.towerAt(u,p))return p}return null};
  const dodge=(c,i,h,r)=>{if(!c.on(i)||h.kind==='homing')return false;const p=side(c,h,r);return p?c.cast(i,p):false};
  const H={};
  H.nightveil={farm:{0:3},noFarm:[1,2],gap:.6,
   combo(c){const{u,t}=c,s=S(u),n=V.HERO.nightveil.threads(u);
    if(s.r&&c.on(3)&&c.d<=430){const hit=dmg(u,3,t)*.55;if(hit>=ehp(t)||s.r.until-now()<1.6||c.hp<.45&&!c.on(0))return c.cast(3,lead(u,t,{delay:.12}))}      // 第二段留到能收头
    if(s.mark?.t===t&&c.on(2)&&c.go&&c.safe(t)&&(c.d>c.range+20||c.lethal([2])||s.mark.until-now()<.7||c.after))return c.cast(2,t);
    if(c.on(3)&&!s.r&&c.isHero&&c.go&&c.d<=420&&c.safe(t)&&(c.lethal([0,2,3],aaDps(u,t)*2)||c.hp<.5))return c.cast(3,t);
    if(n>0&&c.inAA&&u.attackCd<=.15)return false;                                                     // 有影丝先普攻
    if(s.q&&c.on(0)){if(c.d<330||c.stance==='kill')return c.cast(0,lead(u,t,{delay:.1,exact:true}));return false}
    if(c.on(2)&&!s.mark&&pay(u,2)&&c.d<=510&&blockers(u,t,40)===0&&c.good(2,{speed:1250,delay:.2,r:22},.55))return c.cast(2,c.lead({speed:1250,delay:.2}));
    if(c.on(0)&&pay(u,0)&&c.go&&c.d<=(c.stance==='kill'?420:260)&&c.safe(t)&&c.weave)return c.cast(0,lead(u,t,{delay:.1,exact:true}));
    if(c.on(1)&&pay(u,1)&&c.d<240&&(c.taken>.05||c.go&&!s.q&&!c.on(0)))return c.cast(1,u);return false},
   def(c,h){return (h.big||h.cc)&&(S(c.u).q||pay(c.u,0))&&dodge(c,0,h,165)||c.on(1)&&pay(c.u,1)&&c.taken>.06&&c.cast(1,c.u)},
   flee(c){return c.on(0)&&(S(c.u).q||pay(c.u,0))?c.cast(0,c.away(165)):c.on(1)&&pay(c.u,1)&&c.d<320&&c.cast(1,c.u)}};
  H.crimsonbell={farm:{0:3},noFarm:[1,2],gap:.6,
   combo(c){const{u,t}=c,s=S(u),G=V.HERO.crimsonbell;if(s.strike>now()&&c.inAA&&u.attackCd<=.15)return false;
    const bell=G.bells(u).filter(z=>dist(z,t)<=165).sort((a,b)=>dist(a,t)-dist(b,t))[0];
    if(c.on(3)&&c.go&&c.d<=280&&(c.hp<.65||c.foes(300).length>1||c.lethal([0,2,3])))return c.cast(3,u);
    if(c.on(0)&&c.d<=590&&c.good(0,{delay:.47,r:115},.45)){const p=c.lead({delay:.47}),d=dist(u,p);return c.cast(0,d>500?{x:u.x+(p.x-u.x)*500/d,y:u.y+(p.y-u.y)*500/d}:p)}
    if(c.on(2)&&c.go&&c.safe(t)&&(bell&&dist(u,bell)<=620||c.d<=350&&(c.d>c.range||!c.on(0))))return c.cast(2,bell||lead(u,t,{delay:.15,exact:true}));          // 铃铛在对方脚下就赴铃
    if(c.on(1)&&c.go&&(c.d>220&&c.d<640||c.after||c.taken>.06))return c.cast(1,u);return false},
   def(c,h){return dodge(c,2,h,240)||c.on(1)&&(h.big||c.taken>.06)&&c.cast(1,c.u)},
   flee(c){return c.on(1)?c.cast(1,c.u):c.on(2)&&c.cast(2,c.away(240))}};
  H.sandstinger={farm:{0:2,1:4},noFarm:[2],gap:.6,
   combo(c){const{u,t}=c,s=S(u);if(s.coffin||s.drag)return true;
    if(s.burrow){if(c.on(1)&&(c.d<=95||c.d<=150&&s.burrow.until-now()<.15))c.cast(1,u);return true}
    if(c.on(3)&&c.isHero&&c.go&&c.d<=405&&c.safe(t)&&(c.lethal([0,1,2,3],aaDps(u,t)*2.5)||c.hp<.45))return c.cast(3,t);
    if(c.on(0)&&c.d<=215&&(c.after||!c.inAA))return c.cast(0,t);
    if(c.on(2)&&c.go&&c.d>c.range+15&&c.d<=390&&c.safe(t))return c.cast(2,lead(u,t,{delay:.2,exact:true}));
    if(c.on(1)&&c.go&&c.d<=280&&c.weave&&c.safe(t))return c.cast(1,u);return false},
   def(c,h){return c.on(1)&&!S(c.u).burrow&&(h.big||h.cc)?c.cast(1,c.u):dodge(c,2,h,300)},
   flee(c){return c.on(2)?c.cast(2,c.away(310)):c.on(1)&&!S(c.u).burrow&&c.cast(1,c.u)}};
  H.headhunter={farm:{0:3,1:3},noFarm:[2],gap:.6,
   combo(c){const{u,t}=c,s=S(u);if(s.chop||s.reel)return true;
    if(c.on(3)&&c.isHero&&c.d<=325&&(dmg(u,3,t)>=ehp(t)||c.go&&c.safe(t)&&(c.lethal([0,1,3],aaDps(u,t))||s.chain&&c.hp<.55)))return c.cast(3,t);           // 算进斩杀线
    if(c.on(2)&&c.go&&c.d>c.range+30&&c.d<=570&&blockers(u,t,50)===0&&c.safe(t)&&c.good(2,{speed:1450,delay:.2,r:25},.55))return c.cast(2,c.lead({speed:1450,delay:.2}));
    if(c.on(1)&&c.d<=195&&(c.after||!c.inAA))return c.cast(1,u);
    if(c.on(0)&&c.d<=480&&c.weave&&blockers(u,t,20)===0&&c.good(0,{speed:1300,delay:.2,r:60},.55))return c.cast(0,c.lead({speed:1300,delay:.2}));return false},
   flee(c){const{u}=c;if(c.on(2)){const p=c.away(500),a=ang(u,p),w=wallBehind(u,a,540,4);if(w>220)return c.cast(2,p)}return c.on(1)&&c.d<195&&c.cast(1,u)}};
  H.phantommoth={farm:{0:3,2:4},noFarm:[1],gap:.92,want:c=>S(c.u).swarm?40:0,
   combo(c){const{u,t}=c,s=S(u);if(s.swarm)return true;
    if(s.phantom&&c.on(1)){const back=dist(s.phantom,t);if(c.taken>.06&&back>c.d||c.mine<.35||s.phantom.until-now()<.35&&!c.on(3)&&c.stance!=='kill'||back<130&&c.d>200)return c.cast(1,u)}
    if(c.on(3)&&c.d<=250&&(c.go&&(c.hp<.6||c.lethal([0,3]))||c.foes(240).length>1||c.mine<.35&&c.taken>.06))return c.cast(3,u);
    if(c.on(2)&&c.d<=540&&(c.lock>.3||c.good(2,{delay:.8,r:112},.42)))return c.cast(2,c.lead({delay:.75}));
    if(c.on(0)&&c.d<=500&&c.weave&&c.good(0,{speed:1050,delay:.2,r:60},.5))return c.cast(0,c.lead({speed:1050,delay:.2}));
    if(c.on(1)&&!s.phantom&&c.go&&c.d>150&&c.d<=440&&c.safe(t)&&(c.stance==='kill'||c.lethal([0,1,2,3],aaDps(u,t))||c.on(3)&&c.hp<.55&&c.mine>.45))return c.cast(1,c.toward(Math.min(320,Math.max(60,c.d-30))));return false},
   def(c,h){const s=S(c.u);return c.on(1)&&(h.big||h.cc)?s.phantom?dist(s.phantom,c.u)>200&&c.cast(1,c.u):c.cast(1,c.away(320)):c.on(3)&&h.big&&c.mine<.5&&c.d<300&&c.cast(3,c.u)},
   flee(c){return c.on(1)&&!S(c.u).phantom&&c.cast(1,c.away(320))}};
  H.crimsonfang={farm:{},gap:.6,
   combo(c){const{u,t}=c,s=S(u);if(s.pounce)return true;if(s.claw&&c.inAA)return false;
    if(c.on(3)&&c.isHero&&c.hp<.59&&c.d>c.range&&c.go&&c.safe(t)&&(c.lethal([0,2,3],aaDps(u,t)*2)||c.hp<.4))return c.cast(3,t);
    if(c.on(0)&&!s.claw&&(c.inAA?c.after:c.d<250&&c.go))return c.cast(0,u);
    if(c.on(1)&&c.go&&c.d<520&&!s.scent)return c.cast(1,u);
    if(c.on(2)&&c.go&&c.d<=400&&c.safe(t)&&(c.d>c.range+10||c.hp<.5||c.weave&&!s.claw))return c.cast(2,t);return false},
   farmAct(c){const{u,t}=c,s=S(u);if(c.on(0)&&!s.claw&&c.after)return c.cast(0,u);return c.on(1)&&t.type==='monster'&&t.maxHp>700&&c.inAA?c.cast(1,u):false},
   flee(c){return c.on(1)&&c.cast(1,c.u)}};
  H.longbolt={farm:{0:4},noFarm:[1,2],gap:.95,
   combo(c){const{u,t}=c,close=c.d<270&&c.tMelee;
    if(c.on(3)&&!close){const o={delay:1,speed:2000,r:33},ks=units().filter(v=>hero(v)&&v.team!==u.team&&v.hp>0&&!(v.death>0)&&dist(u,v)<2350&&env.sees(u,v)&&dmg(u,3,v)>=ehp(v)&&sure(u,v,o)>=(c.k.r>4?.3:.1)&&blockers(u,v,33,{heroesOnly:true})===0)[0];if(ks)return c.cast(3,lead(u,ks,o));if(c.lock>.8&&c.hp<.6)return c.cast(3,t)}
    if(c.on(2)&&(close||c.d<320&&c.taken>.06))return c.cast(2,c.lead({speed:1300}));
    if(c.on(1)&&(c.lock>.9&&c.d<=520||c.tMelee&&c.d<420&&c.mana>.25))return c.cast(1,c.lock>.9?t:c.toward(c.d*.55));                                    // 近战冲过来时把陷阱放在两人之间
    if(c.on(1)&&c.go&&c.d<=500&&c.mana>.45&&!c.on(0)&&c.weave&&S(u).zones.length<3)return c.cast(1,c.lead({delay:.9}));                                // Q 冷却时在对方脚下预放陷阱
    if(c.on(0)&&!close&&c.d<=850&&c.mana>.25&&c.weave&&(c.d>c.range||c.lock>.4||c.hp<.4||c.mana>.6)&&c.good(0,{speed:1430,delay:.55,r:36},.5))return c.cast(0,c.lead({speed:1430,delay:.55}));return false},
   def(c,h){if(!c.on(2)||!(h.big||h.cc)||h.kind==='homing')return false;const p=side(c,h,260);return p?c.cast(2,{x:2*c.u.x-p.x,y:2*c.u.y-p.y}):false},
   flee(c){return c.on(2)?c.cast(2,c.t):c.on(1)&&c.d<500&&c.cast(1,c.u)}};
  H.wheelgunner={farm:{0:3},noFarm:[2],gap:.88,want:c=>S(c.u).barrage?300:0,
   combo(c){const{u,t}=c,s=S(u);if(s.barrage){if(c.on(2)&&(c.mine<.35&&c.taken>.06||Math.abs(Math.atan2(Math.sin(ang(u,t)-s.barrage.a),Math.cos(ang(u,t)-s.barrage.a)))>.7))return c.cast(2,c.d<230?c.away(240):c.toward(200));return true}
    if(c.on(3)&&c.go&&c.d<=430&&c.d>120&&(c.lock>.4||c.hp<.55||c.foes(200,t).length>1||c.lethal([0,3])))return c.cast(3,c.lead({delay:.4}));
    if(c.on(1)&&c.go&&c.inAA)return c.cast(1,u);
    if(c.on(0)&&c.d<=440&&c.weave&&(c.mana>.3||c.hp<.4))return c.cast(0,t);
    if(c.on(2)&&c.after&&c.go){const back=c.d<230&&c.tMelee,p=back?c.away(240):c.stance==='kill'&&c.d>300?c.toward(200):null;if(p&&c.safe(p))return c.cast(2,p)}return false},
   def(c,h){return dodge(c,2,h,240)},flee(c){return c.on(2)?c.cast(2,c.away(240)):c.on(1)&&c.cast(1,c.u)}};
  H.stormplume={farm:{1:3},noFarm:[0,2],gap:.92,
   combo(c){const{u,t}=c;
    if(c.on(3)&&c.go&&c.d<=850&&(c.lock>.5||c.hp<.6||c.foes(300,t).length>1)&&c.good(3,{speed:540,delay:.3,r:170},.4))return c.cast(3,c.lead({speed:540,delay:.3}));
    if(c.on(0)&&c.go&&c.inAA&&(c.after||u.attackCd>.1))return c.cast(0,u);
    if(c.on(1)&&c.d<=610&&c.weave&&c.mana>.2&&blockers(u,t,31)===0&&c.good(1,{speed:1300,delay:.25,r:31},.52))return c.cast(1,c.lead({speed:1300,delay:.25}));
    if(c.on(2)&&c.stance==='kill'&&c.d>c.range&&c.d<620&&c.hp<.35&&c.safe(t))return c.cast(2,c.toward(Math.min(330,c.d-200)));
    if(c.on(2)&&c.d<200&&c.tMelee&&(c.taken>.06||c.mine<.5))return c.cast(2,c.away(330));return false},
   farmAct(c){return c.on(0)&&c.inAA&&c.after&&c.mana>.6&&c.mobs(300,c.t).length>3?c.cast(0,c.u):false},
   def(c,h){return (h.big||h.cc)&&dodge(c,2,h,320)},flee(c){return c.on(2)&&c.cast(2,c.away(330))}};
  H.mountaincannon={farm:{0:4},noFarm:[1,2],gap:.94,
   combo(c){const{u,t}=c;
    if(c.on(2)&&c.d<=225&&(c.tMelee||c.hp<.3||c.taken>.06))return c.cast(2,t);                                                                                     // 近身时一炮推开
    if(c.on(3)&&c.go&&c.d<=1100&&(c.lock>.5||c.foes(290,t).length>1||c.hp<.5)&&c.good(3,{delay:1.3,r:170},.36))return c.cast(3,c.lead({delay:1.1}));
    if(c.on(1)&&(c.lock>.5&&c.d<=480||c.tMelee&&c.d<430)&&c.mana>.25)return c.cast(1,c.lock>.5?t:c.toward(Math.max(80,c.d*.6)));
    if(c.on(0)&&c.d<=740&&c.weave&&c.mana>.25&&c.good(0,{delay:.95,r:130},.42))return c.cast(0,c.lead({delay:.95}));return false},
   def(c,h){if(!c.on(2)||!(h.big||h.cc)||h.kind==='homing')return false;const p=side(c,h,260);return p?c.cast(2,{x:2*c.u.x-p.x,y:2*c.u.y-p.y}):false},
   flee(c){return c.on(2)&&c.d<320?c.cast(2,c.t):c.on(1)&&c.d<420&&c.cast(1,c.u)}};
  return H}});
})();
