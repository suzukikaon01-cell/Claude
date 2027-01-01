/* 哈吉米 · 街巷擂主。决斗状态独立于英雄技能栏，换形、借招都不能解除擂台。 */
(()=>{
'use strict';
const id='hajimi',def={
 name:'哈吉米',title:'街巷擂主',role:'近战战士',kind:'FIGHTER',res:'NONE',color:'#ffa03a',tag:'连环猫拳 · 脊背龙 · 单挑擂台',hit:'claw',
 stats:[635,105,0,0,64,3.5,34,4.5,32,2.05,.68,.035,8,.8,0,0,223,0],attack:[150,.17],
 P:{count:3,window:4,hits:2,gap:.13,ad:.2,maxHp:.01,per100:.005},
 Q:{mana:0,cooldown:[14,13,12,11,10],range:240,cone:Math.PI*.6,damage:[65,100,135,170,205],bonus_ad_ratio:.85,fear:1.75,slow:.9,slowTime:1.75,fleeSpeed:135},
 W:{onHit:[.01,.0125,.015,.0175,.02],wait:4,interval:.5,rate:[.01,.0125,.015,.0175,.02],mana:0,cooldown:[16,15,14,13,12],duration:4,shield:[65,90,115,140,165],bonusHp:.08,as:[.25,.325,.4,.475,.55]},
 E:{mana:0,cooldown:[13,12,11,10,9],range:330,radius:115,flight:.27,damage:[55,85,115,145,175],bonus_ad_ratio:.65,slow:.35,slowTime:1.25},
 R:{mana:0,cooldown:[110,95,80],range:500,radius:170,reduction:[.2,.25,.3],face:1.25,flight:.25,duration:2.75,haste:.5,pull:24,gap:89,retreat:150,retreatTime:.26},
 passive:['吴一把！','连续普攻同一目标三次，追加两次快速拍击。'],
 skills:[['哈气','哈','direction',{range:'range',cone:'cone',windup:.08}],['脊背龙形态','脊','self',{}],
  ['空降突袭','扑','area',{range:'range',radius:'radius',windup:.09}],['王不见王','王','unit',{heroOnly:true,range:'range'}]],dashes:[2,3]
};
(window.HERO_PACKS_V22??=[]).push({id,def:{hajimi:def},kits(K){
 const {m,env,core,C,HERO,now,units,alive,dist,ang,polar,at,S,hero,foe,foes,power,fx,anim,inCone,strike,dash,rootOK}=K;
 const cfg=()=>C.heroParams.hajimi;
 const pairs=new Set();
 function ridge(u){
  const w=cfg().W;S(u).ridge=now()+w.duration;
  // R 赠送一次变身。手动再按 W 只刷新本英雄的护盾，不影响装备和队友护盾。
  if(u.shields)u.shields=u.shields.filter(x=>!x.catRidge);
  m.shield(u,at(w.shield,u,1)+w.bonusHp*Math.max(0,u.bonusHp||0),w.duration,u,{abilityId:1,catRidge:true});
  m.recalc(u);fx(u,{kind:'bristle',x:u.x,y:u.y,r:110,life:.4})
 }
 const combat=u=>{const s=S(u);s.restAt=now()+cfg().W.wait;s.regen=false;s.nextHeal=0};
 function close(pair){
  for(const u of [pair.a,pair.b])if(u.duel?.key===pair.key){
   u.duel=null;u.manualTarget=null;u.target=null;
   core.remove(u,r=>r.uniqueKey===pair.key,'duel-end');core.cancelInput(u)
  }
  pairs.delete(pair)
 }
 // 只有完整打满互殴时间才反向弹开。先解除擂台边界，再沿同一条轴线各自检查落点。
 function separate(pair){
  const {a,b}=pair,q=cfg().R,axis=ang(a,b);
  close(pair);
  for(const [v,dir] of [[a,axis+Math.PI],[b,axis]]){
   const to=polar(v,dir,q.retreat);
   core.commitDash(v,to,q.retreatTime,'duelExit','LEAP');
   fx(v,{kind:'bristle',x:v.x,y:v.y,r:61,life:.22})
  }
 }
 // 先跳到贴脸位置。墙边尝试目标周围的其它落点，避免两人被墙隔开。
 function approach(u,t){
  const q=cfg().R,a=ang(t,u),r=u.radius||22,gap=Math.max(q.gap,r+(t.radius||22)+6);
  for(const offset of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
   const pt=polar(t,a+offset*Math.PI/6,gap);
   if(!env.blocked(pt.x,pt.y,r)&&dist(core.safePoint(t,pt,r,{forced:true}),pt)<4)return pt
  }
  return polar(t,a,Math.min(gap,dist(u,t)))
 }
 function confront(u,t){
  for(const v of [u,t])Object.assign(v.duel,{x:(u.x+t.x)/2,y:(u.y+t.y)/2,phase:'face',hold:{x:v.x,y:v.y}})
 }
 function fight(pair){
  const {a:u,b:t}=pair;
  for(const v of [u,t]){
   v.duel.phase='fight';v.attackCd=0;v.attackRecovery=0;
   v.duel.hold={x:v.x,y:v.y}
  }
  const pull=Math.min(cfg().R.pull,Math.max(0,dist(u,t)-(u.radius||22)-(t.radius||22)-4));
  if(pull&&core.startDisplacement(t,polar(t,ang(t,u),pull),{type:'PULL',source:u,abilityId:3,duration:.1}))t.duel.hold=t.displacement.to;
  anim(u,'catRight',.19);fx(u,{kind:'bristle',x:t.x,y:t.y,r:105,life:.38})
 }
 // 在双方的角色更新结束后一起出手，天生攻速、弹药、前后摇、硬控仍由普通攻击结算。
 m.duelEndStep=()=>{
  for(const pair of pairs){
   const {a,b,key}=pair,d=a.duel,T=now()+1e-7;
   if(!alive(a)||!alive(b)||d?.key!==key||b.duel?.key!==key||!units().includes(a)||!units().includes(b)){close(pair);continue}
   if(T>=d.end){if(d.phase==='fight')separate(pair);else close(pair);continue}
   if(d.phase==='jump'&&T>=d.land&&!a.displacement)confront(a,b);
   if(d.phase==='face'&&T>=d.fight)fight(pair);
   for(const [u,t] of [[a,b],[b,a]]){
    if(!u.duel)break;
    u.angle=ang(u,t);u.recall=0;u.dest=null;
    const lock=u.duel.hold;
    if(lock&&d.phase!=='jump'&&u.displacement?.type!=='PULL'&&(u.x!==lock.x||u.y!==lock.y)){
     u.x=lock.x;u.y=lock.y;core.spatial.update(u)
    }
    if(d.phase==='fight'&&!core.hardLocked(u)&&!u.pendingAttack&&!(u.attackCd>0))m.attack(u,t,{buffer:false,duel:true})
   }
  }
 };
 m.leaveDuel=u=>{if(u.duel)for(const pair of pairs)if(pair.a===u||pair.b===u)close(pair)};
 m.resetDuels=()=>{for(const p of pairs)close(p)};
 function challenge(u,t){
  const q=cfg().R,T=now(),key='cat-duel:'+u.id+'@'+T,land=T+q.flight,fight=land+q.face,end=fight+q.duration;
  const opts={abilityId:3,uniqueKey:key,tenacity:false,dispelCategory:'duel'};
  if(!core.apply(t,'TAUNT',end-T,u,opts))return;
  core.apply(u,'TAUNT',end-T,u,opts);
  const to=approach(u,t),center={x:(to.x+t.x)/2,y:(to.y+t.y)/2};
  for(const [who,other] of [[u,t],[t,u]]){
   who.duel={key,owner:u.id,reduction:who===u?at(q.reduction,u,3):0,opponent:other.id,...center,radius:q.radius,haste:q.haste,phase:'jump',start:T,land,fight,end,hold:{x:who.x,y:who.y}};
   who.recall=0;who.dest=null;who.manualTarget=null;who.target=null;who.angle=ang(who,other);
   if(who.displacement){who.displacement=null;core.settle(who)}
   if(who!==u)m.interrupt(who,'TAUNT');
   m.cancelAttack(who);core.cancelInput(who);
   if(who.v22State?.flurry)who.v22State.flurry=null
  }
  core.startDisplacement(u,to,{source:u,abilityId:3,type:'LEAP',duration:q.flight});
  anim(u,'catLeap',q.flight);
  if(u.hero===id&&!m.chainbreaker?.inRole(u))ridge(u);
  pairs.add({a:u,b:t,key});fx(u,{kind:'challenge',...center,r:q.radius,life:.54})
 }
 HERO.hajimi={
  transient:['jump'],
  hooks:{afterDamage(u){combat(u)},dealtDamage(u){combat(u)}},
  attackStart(u){combat(u)},castStart(u){if(u.hero===id&&!m.chainbreaker?.inRole(u))combat(u)},
  attackHit(u,t){
   // 普攻命中才回血。追加拍击、攻击建筑均不触发。
   if(S(u).ridge>now()&&['hero','minion','monster'].includes(t.type)&&!t.spiritOwner&&!t.tentacle&&t.team!==u.team)
    m.heal(u,u.maxHp*at(cfg().W.onHit,u,1),u,{abilityId:1});
   if(!foe(u,t))return;
   fx(u,{kind:'rake',x:t.x,y:t.y,a:ang(u,t),r:48,life:.18});
   const s=S(u),p=cfg().P,T=now();
   if(s.victim!==t.id||T>=s.keepUntil)s.paws=0;
   s.victim=t.id;s.keepUntil=T+p.window;
   if(++s.paws>=p.count){
    s.paws=0;s.flurry={target:t.id,n:0,next:T+p.gap,value:u.attack*p.ad+t.maxHp*(p.maxHp+p.per100*Math.max(0,u.attack-(u.baseAttack??u.attack))/100),event:m.event(u,'passive')}
   }
  },
  validate(u,i,p){if(i===3){const t=p.target;return !!(rootOK(u)&&!u.duel&&!u.committedDash&&hero(t)&&foe(u,t)&&!t.duel&&!t.committedDash&&!t._temporalStopId&&!core.statuses(t,'CC_IMMUNITY').length&&!(t.ccImmune>0))}},
  busy(u){const s=S(u);return !!(s.jump)},
  ult(u){return !!u.duel&&u.duel.owner===u.id},
  window(u){if(this.ult(u))return{start:u.duel.start,until:u.duel.end}},
  bonusAS(u){return S(u).ridge>now()?at(cfg().W.as,u,1):0},
  badge(u){const s=S(u);return u.duel?'单挑 '+Math.ceil(u.duel.end-now()):s.ridge>now()?'脊背龙':s.regen?'回血中':'连拍 '+(s.keepUntil>now()?s.paws:0)+'/'+cfg().P.count},
  cast(u,c,e){
   const s=S(u),p=cfg();
   if(c.i===0){
    const q=p.Q;u.angle=c.angle;anim(u,'hiss',.32);
    fx(u,{kind:'hiss',x:u.x,y:u.y,a:c.angle,r:q.range,cone:q.cone,life:.36});
    // 同一声哈气按命中前血量比较。不能让这一击的掉血或吸血反过来满足条件。
    const hp=u.hp,max=u.maxHp;
    for(const t of foes(u,u,q.range))if(inCone(u,t,c.angle,q.range,q.cone)){
     const scare=t.hp*max<=hp*t.maxHp;
     if(strike(u,t,power(u,0,q),0,e,'hiss')&&scare&&alive(t)&&!t.epic&&
      m.control(t,'fear',q.fear,u,{abilityId:0,fleeSpeed:q.fleeSpeed,softFlee:true}))m.slow(t,q.slow,q.slowTime,u)
    }
   }
   if(c.i===1)ridge(u);
   if(c.i===2&&dash(u,c.p,p.E.flight,2,{type:'LEAP'})){
    u.angle=c.angle;s.jump={event:e};anim(u,'catLeap',p.E.flight);
    fx(u,{kind:'landing',...u.displacement.to,r:p.E.radius,life:p.E.flight})
   }
   if(c.i===3)challenge(u,c.p.target)
  },
  slap(u,s){
   const f=s.flurry,p=cfg().P,t=units().find(v=>v.id===f.target);
   if(!foe(u,t)||core.hardLocked(u)){s.flurry=null;return}
   anim(u,f.n?'catRight':'catLeft',p.gap);
   fx(u,{kind:'rake',x:t.x,y:t.y,a:ang(u,t),flip:!f.n,r:68,life:.16});
   // 两拍锁定原目标，只附加物理伤害，不递归触发攻击特效。
   m.deal(t,f.value,u,'physical',{event:f.event,once:true,hitIndex:'paw'+f.n,abilityId:'passive'});
   f.next+=p.gap;if(++f.n>=p.hits)s.flurry=null
  },
  interrupt(u){S(u).flurry=null},
  arrived(u,d){
   const s=S(u),p=cfg();
   if(d.abilityId===2&&s.jump){
    const e=s.jump.event;s.jump=null;
    fx(u,{kind:'bristle',x:u.x,y:u.y,r:p.E.radius,life:.3});
    for(const t of foes(u,u,p.E.radius))if(strike(u,t,power(u,2,p.E),2,e,'pounce'))m.slow(t,p.E.slow,p.E.slowTime,u)
   }
  },
  tick(u){
   if(u.hero!==id||m.chainbreaker?.inRole(u)||!alive(u))return;
   const s=S(u),T=now(),p=cfg().W;
   if(s.ridge&&T>=s.ridge){s.ridge=0;m.recalc(u)}
   if(s.flurry&&T+1e-7>=s.flurry.next)this.slap(u,s);
   if(u.duel){combat(u);return}
   if(!u.skillRanks[1]||u.hp>=u.maxHp||T<(s.restAt??p.wait)||u.pendingAttack||u.pendingCast){s.regen=false;return}
   s.regen=true;
   if(T+1e-7>=(s.nextHeal||0)){s.nextHeal=T+p.interval;m.heal(u,at(p.rate,u,1)*u.maxHp*p.interval,u,{abilityId:1,regeneration:true})}
  }
 }
}});
})();
