/* 十名端游英雄的人机连招。写法和 bot-ai-v21.js 里的 H 表相同：combo 对英雄出招、farm 清兵、def 躲不掉时的保命手段、flee 逃跑、move/want/gap 站位。
 * 上下文 c 的方法见 bot-ai-v21.js 的 context()。noFarm 是清兵打野时不用的技能（位移、控制留给对英雄）。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
const g=v=>v*(C.lolSkillScale??.65)/.65;// 技能距离按地图比例写，再换算成联盟技能比例
addBotsV22({
 order:{akali:[0,2,1],zed:[0,2,1],katarina:[0,2,1],talon:[1,0,2],ekko:[0,2,1],fizz:[2,1,0],vayne:[1,0,2],jinx:[0,1,2],caitlyn:[0,1,2],ezreal:[0,2,1]},
 // 正在前摇的技能：别人的人机据此提前躲
 wind:{akali:{0:{k:'line',len:g(325),w:g(150)},2:{k:'line',len:g(536),w:g(78),v:g(1170)}},zed:{0:{k:'line',len:g(601),w:g(65),v:g(1105)}},talon:{1:{k:'line',len:g(585),w:g(210),v:g(1671)}},ekko:{0:{k:'line',len:g(455),w:g(78),v:g(1072)}},fizz:{3:{k:'line',len:g(845),w:g(98),v:g(845),big:1,cc:1}},
  jinx:{1:{k:'line',len:g(975),w:g(78),v:g(2145)},3:{k:'line',len:2600,w:g(182),v:1105,big:1}},caitlyn:{0:{k:'line',len:g(845),w:g(78),v:g(1430)},2:{k:'line',len:g(520),w:g(91),v:g(1040)}},ezreal:{0:{k:'line',len:g(780),w:g(78),v:g(1300)},1:{k:'line',len:g(780),w:g(104),v:g(1105)},3:{k:'line',len:2600,w:g(208),v:1300,big:1}}},
 // 一套技能实际能打出的伤害（多段、第二段、依附普攻的部分在这里换算；没写的按技能表的单次伤害）
 est(m){const raw=(u,i,t)=>m.raw(u,i,t),at=(v,r)=>v[Math.max(0,Math.min(v.length,r)-1)],rk=(u,i)=>u.skillRanks[i],P=id=>C.heroParams[id],bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),ap=u=>u.ap||0,low=t=>1-t.hp/Math.max(1,t.maxHp),lv=(u,v)=>v[Math.min(v.length,Math.max(1,u.level||1))-1];return{
  akali:[null,()=>0,(u,t)=>{const e=P('akali').E;return raw(u,2,t)+at(e.recast_damage,rk(u,2))+e.recast_ad_ratio*u.attack+e.recast_ap_ratio*ap(u)},(u,t)=>{const r=P('akali').R;return raw(u,3,t)+(at(r.damage2,rk(u,3))+r.ap_ratio2*ap(u))*(1+r.missing_bonus*Math.min(1,(low(t)+.2)/r.missing_cap))}],
  zed:[(u,t)=>raw(u,0,t)*(m.v22.HERO.zed.shadows(u,true).length?1.6:1),()=>0,null,(u,t)=>{const r=P('zed').R;return u.attack+at(r.stored,rk(u,3))*(raw(u,0,t)*1.5+raw(u,2,t)+u.attack*2)}],
  katarina:[null,(u,t)=>lv(u,P('katarina').P.damage)+.6*bad(u)+.9*ap(u),null,(u,t)=>{const r=P('katarina').R;return 9*(at(r.damage,rk(u,3))+r.ap_ratio*ap(u)+r.ad_part*(1+r.as_scale*((u.growthBonusAS||0)+(u.bonusAS||0)))*bad(u))}],
  talon:[(u,t)=>raw(u,0,t)*1.25,(u,t)=>{const w=P('talon').W;return raw(u,1,t)+at(w.damage_back,rk(u,1))+w.bonus_ad_back*bad(u)},()=>0,(u,t)=>raw(u,3,t)*1.8],
  ekko:[(u,t)=>{const q=P('ekko').Q;return raw(u,0,t)+(at(q.damage_back,rk(u,0))+q.ap_back*ap(u))*.6},()=>0,null,null],
  fizz:[(u,t)=>raw(u,0,t)+u.attack,null,null,(u,t)=>raw(u,3,t)*1.2],
  vayne:[(u,t)=>{const q=P('vayne').Q;return at(q.ad_ratio,rk(u,0))*u.attack+q.ap_ratio*ap(u)},()=>0,null,()=>0],
  jinx:[()=>0,null,null,(u,t)=>{const r=P('jinx').R,f=Math.min(1,r.start+(1-r.start)*Math.hypot(t.x-u.x,t.y-u.y)/r.ramp);return(at(r.damage,rk(u,3))+r.bonus_ad_ratio*bad(u))*f+at(r.missing,rk(u,3))*(t.maxHp-t.hp)}],
  caitlyn:[null,()=>0,null,(u,t)=>raw(u,3,t)*(1+Math.min(1,u.crit||0)*P('caitlyn').R.crit)],
  ezreal:[null,null,null,null]}},
 combos(k){
  const {m,now,dist,ang,ehp,dmg,aaDps,blockers,wallBehind,env,units,near,lead,sure,hero}=k,V=m.v22,S=u=>V.state(u),P=u=>C.heroParams[u.hero],at=(v,r)=>v[Math.max(0,Math.min(v.length,r)-1)];
  const polar=(p,a,r)=>({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r});
  // 能量英雄：技能表不检查能量，这里自己看够不够
  const pay=(u,...list)=>(u.energy??0)>=list.reduce((n,i)=>n+at(P(u)['QWER'[i]].energy_cost,u.skillRanks[i]),0);
  const open=(u,p)=>!env.blocked(p.x,p.y,22)&&!env.towerAt(u,p);
  // 横着躲开一条直线：垂直方向里选没有墙的一侧
  const side=(c,h,r)=>{const u=c.u,b=h.dx!==undefined?Math.atan2(h.dy,h.dx):ang(h,u)+Math.PI/2;for(const s of env.rand()<.5?[1,-1]:[-1,1]){const p=polar(u,b+s*Math.PI/2,r);if(open(u,p))return p}return null};
  const dodge=(c,i,h,r)=>{if(!c.on(i)||h.kind==='homing')return false;const p=side(c,h,r);return p?c.cast(i,p):false};
  // 视野内能被这个技能收掉的敌方英雄
  const snipe=(c,i,o,ok)=>units().filter(v=>hero(v)&&v.team!==c.u.team&&v.hp>0&&!(v.death>0)&&env.canTarget(c.u,v)&&env.sees(c.u,v)&&ok(v)&&dmg(c.u,i,v)*.95>=ehp(v)&&sure(c.u,v,o)>=(c.k.r>=4?.34:.15)).sort((a,b)=>ehp(a)-ehp(b))[0];
  const H={};
  H.akali={farm:{0:2},noFarm:[1,2,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),T=now();if(s.kama&&c.inAA&&u.attackCd<=.2)return false;                                                     // 强化普攻先打出去
    if(s.r?.until>T){if(T>=s.r.ready&&c.d<=g(500)){const q=C.heroParams.akali.R,v=(at(q.damage2,u.skillRanks[3])+q.ap_ratio2*(u.ap||0))*(1+q.missing_bonus*Math.min(1,(1-t.hp/t.maxHp)/q.missing_cap))*.65;if(v>=ehp(t)||s.r.until-T<1.4||c.hp<.3)return c.cast(3,lead(u,t,{delay:.1}))}} // 第二段留着收头
    else if(c.on(3)&&c.isHero&&c.go&&c.d<=g(430)&&c.safe(t)&&(c.lethal([0,2,3],aaDps(u,t)*2)||c.hp<.5))return c.cast(3,t);
    if(s.mark?.until>T){if(s.mark.t===t&&c.go&&c.safe(t)&&(c.d>c.range+25||s.mark.until-T<.6||c.lethal([2])||c.after))return c.cast(2,t)}
    else if(c.on(2)&&pay(u,2)&&c.d<=g(515)&&blockers(u,t,g(42))===0&&(c.d>150||c.taken>.05)&&c.good(2,{speed:g(1170),delay:.25,r:g(39)},.55))return c.cast(2,c.lead({speed:g(1170),delay:.25}));
    if(c.on(0)&&pay(u,0)&&c.d<=g(325)+(t.radius||22)*.5&&c.weave&&c.good(0,{delay:.17,r:g(70)},.5))return c.cast(0,c.lead({delay:.17}));
    if(c.on(1)&&(u.energy<=100&&c.d<340&&c.go||c.taken>.07))return c.cast(1,u);return false},
   // 潜龙印：技能命中后先走出光圈，再回头打强化普攻
   move(c){const{u,t}=c,r=V.HERO.akali.ringOf(u);if(!r||S(u).kama||!c.isHero||u.attackCd<.3&&c.inAA)return null;const p=polar(r,ang(t,u),r.r+14);return env.blocked(p.x,p.y,22)?null:p},
   def(c,h){return c.on(1)&&c.taken>.06&&c.cast(1,c.u)||(h.big||h.cc)&&!S(c.u).mark&&pay(c.u,2)&&c.on(2)&&c.cast(2,{x:h.x??c.t.x,y:h.y??c.t.y})},
   flee(c){const{u,t}=c,s=S(u);return s.r&&now()>=s.r.ready?c.cast(3,c.away(g(500))):c.on(1)?c.cast(1,c.away(150)):c.on(2)&&!s.mark&&pay(u,2)&&c.cast(2,t)}};     // E 会向后跳，所以朝着敌人放
  H.zed={farm:{0:3,2:2},noFarm:[1,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),Z=V.HERO.zed,w=Z.shadows(u,true).find(z=>z.i===1&&!z.used),reach=z=>dist(z,t)<=g(188)+(t.radius||22);
    if(s.vanish)return true;
    if(c.on(3)&&!Z.window(u)&&c.isHero&&c.go&&c.d<=g(400)&&c.safe(t)&&(c.lethal([0,2,3],aaDps(u,t)*2.5)||c.hp<.45))return c.cast(3,t);
    if(c.on(1)&&!w&&c.go&&c.d<=g(680)&&(c.on(0)||c.on(2))&&pay(u,1,c.on(0)?0:2)&&(c.d>120||s.doom)){const p=c.lead({speed:g(1625)}),d=dist(u,p);return c.cast(1,d>g(422)?polar(u,ang(u,p),g(420)):p)}  // 影子贴到对方身上，再接鬼斩和手里剑
    if(c.on(2)&&pay(u,2)&&(c.d<=g(200)+(t.radius||22)||Z.shadows(u,true).some(reach)))return c.cast(2,u);
    if(c.on(0)&&pay(u,0)&&(c.d<=g(590)||Z.shadows(u,true).some(z=>dist(z,t)<=g(560)))&&c.weave&&(c.lock>.2||t.slow>0||c.good(0,{speed:g(1105),delay:.25,r:g(33)},.5)))return c.cast(0,c.lead({speed:g(1105),delay:.25}));
    if(w?.landed&&c.go&&c.safe(w)&&c.d>c.range+70&&dist(w,t)<130&&(c.lethal([0,2],aaDps(u,t)*2)||c.hp<.45))return c.cast(1,u);return false},
   def(c,h){const u=c.u,w=V.HERO.zed.shadows(u).find(z=>z.i===1&&!z.used);if(w&&dist(w,u)>150&&(h.big||h.cc))return c.cast(1,u);return false},
   flee(c){const{u,t}=c,Z=V.HERO.zed,w=Z.shadows(u).find(z=>z.i===1&&!z.used),r=Z.window(u);if(r&&now()>=r.ready&&dist(r.z,t)>c.d+120)return c.cast(3,u);if(w)return dist(w,t)>c.d+90&&c.cast(1,u);return c.on(1)&&!w&&pay(u,1)&&c.cast(1,c.away(g(420)))}};
  H.katarina={farm:{0:3},noFarm:[1,2,3],gap:.55,
   combo(c){const{u,t}=c,s=S(u),K=V.HERO.katarina,T=now(),soon=K.daggers(u).filter(z=>z.at-T<.12);
    if(s.lotus){if(c.foes(g(350)).length)return true;if(!c.on(2))return false}                                                                   // 莲华期间不动，人跑光了再用瞬步追
    const z=soon.filter(z=>dist(z,t)<=g(205)+(t.radius||22)&&dist(u,z)<=g(540)).sort((a,b)=>dist(a,t)-dist(b,t))[0];
    if(c.on(2)&&z&&c.go&&c.safe(z))return c.cast(2,{x:z.x+(t.x-z.x)*.25,y:z.y+(t.y-z.y)*.25});                                                // 瞬步到匕首上：斩击并刷新
    if(c.on(0)&&c.d<=g(400))return c.cast(0,t);
    if(c.on(1)&&c.d<=g(200)&&c.weave)return c.cast(1,u);
    if(c.on(3)&&c.isHero&&c.go&&c.d<=g(270)&&!c.on(0)&&!c.on(1)&&(!c.on(2)||c.lethal([3]))&&(c.hp<.65||c.foes(g(330)).length>1))return c.cast(3,u);
    if(c.on(2)&&c.go&&c.safe(t)&&c.d<=g(455)&&c.d>c.range&&(c.lethal([0,1,2,3],aaDps(u,t)*2)||c.on(1)&&c.hp<.6&&c.mine>.4))return c.cast(2,polar(t,ang(u,t),60));return false},
   move(c){const{u,t}=c,z=V.HERO.katarina.daggers(u).filter(z=>dist(u,z)<=300&&z.at-now()<dist(u,z)/215+.3&&(c.go||dist(z,t)>c.d)).sort((a,b)=>dist(a,u)-dist(b,u))[0];return z&&!S(u).lotus&&c.safe(z)?{x:z.x,y:z.y}:null},
   farmAct(c){const{u,t}=c,z=V.HERO.katarina.daggers(u).find(z=>z.landed&&dist(u,z)<260&&c.mobs(g(200),z).length>1);if(z&&near(u,900,u.team).length===0){env.move(u,z,c.dt);return true}return c.on(1)&&c.mobs(g(200),u).length>3&&near(u,900,u.team).length===0&&c.cast(1,u)},
   flee(c){const{u,t}=c;if(!c.on(2))return c.on(1)&&c.cast(1,u);const p=c.away(g(440)),a=V.HERO.katarina.anchor(u,p);return a&&dist(a.at,t)>c.d+140&&c.cast(2,{x:a.at.x,y:a.at.y})}};
  H.talon={farm:{1:3},noFarm:[0,2,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),n=V.HERO.talon.stacks(u,t);if(n>=3&&c.inAA&&u.attackCd<=.25)return false;                                       // 三层伤口用普攻引爆
    if(c.on(1)&&c.d<=g(560)&&c.weave&&c.good(1,{speed:g(1671),delay:.25,r:g(70)},.5))return c.cast(1,c.lead({speed:g(1671),delay:.25}));
    if(c.on(3)&&!s.assault&&c.isHero&&c.go&&c.d<=g(290)&&(c.lethal([0,1,3],aaDps(u,t)*2.5)||c.hp<.45||c.foes(g(340)).length>1))return c.cast(3,u);
    if(c.on(0)&&c.go&&c.safe(t)&&c.d<=g(370)&&c.weave&&!(s.assault&&!s.assault.back&&now()<s.assault.ready))return c.cast(0,t);return false},
   farmAct(c){return c.on(0)&&c.t.type==='monster'&&c.inAA&&c.after&&c.mana>.4&&c.cast(0,c.t)},
   def(c,h){return c.on(3)&&!S(c.u).assault&&h.big&&c.mine<.45&&c.cast(3,c.u)},
   flee(c){const{u,t}=c,a=ang(u,c.away(300));if(c.on(2))for(const o of [0,.35,-.35,.7,-.7,1.1,-1.1]){const w=V.HERO.talon.wall(u,a+o);if(w&&dist(w.p,t)>c.d+90&&!(S(u).walls||[]).some(v=>v.until>now()&&dist(v,w.mid)<150))return c.cast(2,polar(u,a+o,200))}return c.on(3)&&!S(u).assault&&c.mine<.4&&c.cast(3,u)}};
  H.ekko={farm:{0:3},noFarm:[1,2,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),ghost=V.HERO.ekko.ghost(u),T=now();
    if(c.on(3)&&ghost){const hit=near(ghost,g(235),u.team),kill=hit.find(v=>dmg(u,3,v)>=ehp(v));if(kill||hit.length>1&&c.mine<.5||c.mine<.22&&c.taken>.08&&dist(ghost,t)>c.d-60)return c.cast(3,u)}
    if(s.dive&&c.inAA)return false;                                                                                                          // 俯冲后的强化普攻
    if(c.on(1)&&c.isHero&&c.go&&c.d<=g(700)&&c.mana>.35&&(c.lock>.8||c.pals(800,t).length>1||c.d<420&&c.hp<.8))return c.cast(1,c.lead({delay:.7}));
    if(c.on(0)&&c.d<=g(445)&&c.weave&&c.good(0,{speed:g(1072),delay:.25,r:g(39)},.5))return c.cast(0,c.lead({speed:g(1072),delay:.25}));
    if(c.on(2)&&c.go&&c.safe(t)&&c.d<=g(400)&&c.d>50&&c.weave&&(c.d>c.range||c.after||!c.on(0)))return c.cast(2,c.d>240?lead(u,t,{delay:.2,exact:true}):polar(t,ang(t,u)+1.9,60));return false},
   // 力场快展开时走进去引爆
   move(c){const{u,t}=c,z=S(u).zones?.find(z=>z.kind==='chrono'&&!z.done&&!z.used&&z.at-now()<Math.max(.3,(dist(u,z)-z.r)/200)&&dist(u,z)<620);return z&&dist(u,z)>z.r-20&&(dist(z,t)<=z.r||c.mine<.4)&&c.safe(z)?{x:z.x,y:z.y}:null},
   def(c,h){return dodge(c,2,h,g(205))||c.on(3)&&h.big&&c.mine<.3&&c.cast(3,c.u)},
   flee(c){const ghost=V.HERO.ekko.ghost(c.u);return c.on(3)&&ghost&&c.mine<.25&&dist(ghost,c.t)>c.d?c.cast(3,c.u):c.on(2)?c.cast(2,c.away(g(211))):c.on(1)&&c.cast(1,c.away(300))}};
  H.fizz={farm:{2:3},noFarm:[0,1,3],gap:.6,
   combo(c){const{u,t}=c,s=S(u),k=s.trick,T=now();
    if(k){if(k.phase==='jump'&&T>=k.start+.15&&c.d>g(215)&&c.go)c.cast(2,lead(u,t,{delay:.3,exact:true}));return true}                            // 够不着就接第二跳
    if(s.trident&&c.inAA&&u.attackCd<=.2)return false;
    if(c.on(3)&&c.isHero&&c.go&&c.d<=g(800)&&!blockers(u,t,g(55),{heroesOnly:true})&&(c.lethal([0,1,2,3],aaDps(u,t)*2)||c.hp<.6)&&c.good(3,{speed:g(845),delay:.25,r:g(49)},.5))return c.cast(3,c.lead({speed:g(845),delay:.25}));
    if(c.on(1)&&c.inAA&&(c.after||u.attackCd>.15))return c.cast(1,u);
    if(c.on(0)&&c.go&&c.safe(t)&&c.d<=g(350)&&c.weave)return c.cast(0,t);
    if(c.on(2)&&c.go&&c.safe(t)&&!c.on(0)&&c.d<=g(430)&&(c.lethal([2],aaDps(u,t))||c.mine>.35&&c.hp<.7&&c.weave))return c.cast(2,lead(u,t,{delay:.5,exact:true}));return false},
   farmAct(c){return c.on(1)&&c.inAA&&c.after&&(c.t.type==='monster'||c.mana>.7)&&c.cast(1,c.u)},
   def(c,h){return c.on(2)&&!S(c.u).trick&&(h.big||h.cc||c.taken>.12)&&c.cast(2,c.go?c.t:c.away(g(240)))},
   flee(c){const k=S(c.u).trick;return k?k.phase==='jump'&&now()>=k.start+.4&&c.cast(2,c.away(g(195))):c.on(2)&&c.cast(2,c.away(g(260)))}};
  H.vayne={farm:{},noFarm:[0,1,2,3],gap:.92,
   combo(c){const{u,t}=c,wall=p=>wallBehind(t,ang(p,t),g(295));
    if(c.on(2)&&c.d<=g(350)&&(c.isHero&&wall(u)||c.tMelee&&c.d<170&&c.mine<.45||dmg(u,2,t)>=ehp(t)))return c.cast(2,t);                           // 身后有墙就钉
    if(c.on(3)&&c.isHero&&c.go&&c.d<=c.range+140&&(c.hp<.7||c.foes(650).length>1))return c.cast(3,u);
    if(c.on(0)&&(c.after||u.attackCd>.2&&c.inAA||!c.inAA&&c.d<=c.range+g(150)&&c.go)){
     const pts=[];for(let j=0;j<12;j++){const p=polar(u,j*Math.PI/6,g(195));if(!open(u,p))continue;const d=dist(p,t);if(d>c.range-8)continue;pts.push([(c.on(2)&&c.isHero&&d<=g(345)&&wall(p)?400:0)+(c.tMelee?Math.min(d,c.range-20):-Math.abs(d-c.range*.8))-c.foes(230,p).length*90,p])}
     pts.sort((a,b)=>b[0]-a[0]);if(pts[0])return c.cast(0,pts[0][1])}return false},
   farmAct(c){const{u,t}=c;if(!c.on(0)||!c.after||c.mana<.5)return false;const p=polar(t,ang(t,u)+.5,Math.min(c.range-20,c.d));return open(u,p)&&c.cast(0,p)},
   def(c,h){return dodge(c,0,h,g(195))},flee(c){return c.on(2)&&c.d<=g(350)&&c.tMelee&&c.d<220?c.cast(2,c.t):c.on(0)&&c.cast(0,c.away(g(195)))}};
  // 金克丝：近处用机枪叠攻速，够不着或能溅射多人时换火箭
  const swapGun=(c,n)=>{const{u,t}=c,s=S(u),base=u.range+(u.itemRange||0)+(t.radius||15),reach=at(P(u).Q.range_bonus,u.skillRanks[0]);if(!c.on(0)||!(u.skillRanks[0]>0))return false;const want=c.mana>.2&&(c.d>base+4&&c.d<=base+reach+20||n>1&&c.mana>.4);return want!==!!s.fish&&(want||c.d<base-12)&&c.cast(0,u)};
  H.jinx={farm:{},noFarm:[0,1,2,3],gap:.92,
   combo(c){const{u,t}=c,ks=c.on(3)&&snipe(c,3,{speed:1250,delay:.6,r:g(91)},v=>dist(u,v)>380&&dist(u,v)<3200&&!blockers(u,v,g(95),{heroesOnly:true}));if(ks)return c.cast(3,lead(u,ks,{speed:1250,delay:.6}));
    if(c.on(2)&&c.isHero&&c.d<=g(600)&&(c.lock>.6||c.tMelee&&c.d<240||c.good(2,{delay:.9,r:g(75)},.7)))return c.cast(2,c.lock>.6?t:c.tMelee&&c.d<240?polar(u,ang(u,t),c.d*.45):c.lead({delay:.8}));
    if(swapGun(c,c.foes(g(150),t).length))return true;
    if(c.on(1)&&c.d<=g(940)&&(c.d>c.range||c.lock>.5||c.after&&c.d>260)&&!(c.tMelee&&c.d<230)&&blockers(u,t,g(45))===0&&(c.mana>.3||c.hp<.35)&&c.good(1,{speed:g(2145),delay:.5,r:g(39)},.5))return c.cast(1,c.lead({speed:g(2145),delay:.5}));return false},
   farmAct(c){return !!swapGun(c,c.mana>.6?c.mobs(g(150),c.t).length-1:0)},
   def(c,h){return false},flee(c){return c.on(2)&&c.d<420&&c.cast(2,polar(c.u,ang(c.u,c.t),Math.min(140,c.d*.4)))}};
  H.caitlyn={farm:{0:4},noFarm:[1,2,3],gap:.94,
   combo(c){const{u,t}=c,K=V.HERO.caitlyn,s=S(u);if(s.aim)return true;if(K.marked(u,t)&&u.attackCd<=.4&&c.d<=C.heroParams.caitlyn.P.range)return false;             // 被夹住或网住：先补爆头
    if(c.on(3)&&!c.foes(420).length){const ks=snipe(c,3,{speed:4000,r:g(200)},v=>dist(u,v)>c.range+60&&dist(u,v)<=g(2200)&&!blockers(u,v,g(40),{heroesOnly:true}));if(ks)return c.cast(3,ks)}
    if(c.on(1)&&c.isHero&&c.d<=g(510)&&K.ammo(u)>0&&(c.lock>.9||c.tMelee&&c.d<280||K.ammo(u)>1&&c.weave&&!S(u).zones.some(z=>z.kind==='trap'&&!z.done&&dist(z,t)<130)&&c.good(1,{delay:1,r:g(45)},.6)))return c.cast(1,c.lock>.9?t:c.tMelee&&c.d<280?polar(u,ang(u,t),Math.min(90,c.d*.5)):c.lead({delay:.9}));
    if(c.on(2)&&c.isHero&&c.d<=g(490)&&(c.tMelee&&c.d<230||c.lethal([0,2],aaDps(u,t)*1.5))&&blockers(u,t,g(48))===0&&c.good(2,{speed:g(1040),delay:.15,r:g(45)},.5))return c.cast(2,c.lead({speed:g(1040),delay:.15}));
    if(c.on(0)&&c.d<=g(830)&&!(c.tMelee&&c.d<220)&&(c.d>c.range||c.lock>.5||t.slow>0&&c.after||c.after&&c.mana>.5||c.lethal([0]))&&(c.mana>.3||c.hp<.3)&&c.good(0,{speed:g(1430),delay:.62,r:g(39)},.5))return c.cast(0,c.lead({speed:g(1430),delay:.62}));return false},
   def(c,h){return c.on(2)&&(h.big||h.cc)&&h.kind!=='homing'&&(()=>{const p=side(c,h,250);return p&&c.cast(2,polar(c.u,ang(p,c.u),300))})()},          // 绳网向后弹开
   flee(c){return c.on(2)&&c.d<450?c.cast(2,c.t):c.on(1)&&c.d<330&&c.cast(1,polar(c.u,ang(c.u,c.t),60))}};
  H.ezreal={farm:{0:1},noFarm:[1,2,3],gap:.94,
   combo(c){const{u,t}=c,o={speed:g(1300),delay:.25,r:g(39)},e=V.HERO.ezreal.essence(u,t);
    if(c.on(3)&&!(c.d<260&&c.tMelee)){const ks=snipe(c,3,{speed:1300,delay:1,r:g(104)},v=>dist(u,v)>330&&dist(u,v)<3600);if(ks)return c.cast(3,lead(u,ks,{speed:1300,delay:1}));if(c.isHero&&c.lock>1&&c.go)return c.cast(3,t)}
    if(e&&c.inAA&&u.attackCd<=.15)return false;
    if(c.on(1)&&c.isHero&&!e&&c.d<=g(760)&&(c.on(0)||c.inAA)&&c.mana>.25&&c.weave&&c.good(1,{speed:g(1105),delay:.25,r:g(52)},.5))return c.cast(1,c.lead({speed:g(1105),delay:.25}));
    if(c.on(0)&&c.d<=g(760)&&c.weave&&blockers(u,t,g(43))===0&&(c.mana>.15||c.hp<.3)&&c.good(0,o,.5))return c.cast(0,c.lead(o));
    if(c.on(2)&&c.go&&c.isHero&&c.d>220&&c.d<=g(600)&&c.mine>.4&&c.lethal([0,2],aaDps(u,t)*1.5)){const p=polar(u,ang(u,t),Math.max(60,Math.min(g(305),c.d-250)));if(open(u,p)&&c.foes(260,p).length<2)return c.cast(2,p)}return false},
   farmAct(c){const{u,t}=c;return c.on(0)&&t.type==='minion'&&c.mana>.4&&c.d<=g(700)&&!c.inAA&&dmg(u,0,t)>=t.hp&&blockers(u,t,g(43))===0&&c.cast(0,t)},
   def(c,h){return dodge(c,2,h,g(300))},flee(c){return c.on(2)?c.cast(2,c.away(g(305))):c.on(0)&&c.d<g(600)&&blockers(c.u,c.t,43)===0&&c.cast(0,c.lead({speed:g(1300),delay:.25}))}};
  return H}
});
})();
