/* 守望先锋英雄包：D.Mon（MEKA 小队的近战坦克，机甲「野兽」）。写法同 lol-heroes-v22.js，由 heroes-v22.js 接入引擎。
 * 换算：1 米 = 48 码（D.Va 的推进器 24 米 = 1200 码）；持续时间、挥剑间隔、射速、燃料消耗与原作相同；
 * 屏障耐久 = 按 W 等级的固定数值 + 额外生命百分比（都随技能等级成长），按未减免的伤害扣；释放技能时机甲受到的伤害降低 25%；
 * 伤害、生命按本作的坦克档位折算；近战挥剑距离 4 米，突进斩 5 米，大招 20 米。
 * 按键：普攻 = 等离子剑（举盾时 = 突进斩），Q = 聚变连射，W = 能量屏障，E = 推进器，R = 极限突破。
 * 机甲被摧毁时弹出驾驶员（和 D.Va 一样），攒满充能后按 R 重新召唤机甲。 */
(()=>{'use strict';
const M=48,rad=d=>d*Math.PI/180;
const DEF={
dmon:{name:'D.Mon',title:'MEKA 野兽',role:'近战坦克',kind:'TANK',res:'NONE',color:'#ff5470',tag:'等离子剑横扫 · 举盾突进斩 · 破甲增伤大招',hit:'heavy',
 stats:[720,137,0,0,62,3.6,38,4.95,32,2.05,1.524,0,8,.8,0,0,212,170],windupPct:.2,
 P:{swing:[.72,.592],cone:rad(115),/* 普攻倍率固定，不随等级变 */ad_ratio:1,bonus_hp_ratio:.015,fuel_on_hit:10,cast_reduction:.25,eject_duration:.5,mech_radius:35,pilot_radius:20,pilot_hp:260,pilot_hp_growth:35,pilot_item_hp_ratio:.25,
  pilot_range:400,pilot_interval:.256,/* 每发子弹的倍率，一次射击打出两发 */pilot_ad_ratio:.75,pilot_on_hit:.3,pilot_ammo:30,pilot_reload:1.5,pilot_speed:1700,
  charge_max:100,charge_hero:4,charge_minion:1,charge_takedown:25,charge_delay:4,charge_regen:2,call_duration:1.25,call_hp_ratio:1,pilot_r_auto_unlocked:1,
  land_radius:5*M,land_core:3*M,land_damage:[50,75,100],land_bonus_hp_ratio:[.1,.1,.1],land_edge:.5,land_push:90},
 Q:{cooldown:[8,7.25,6.5,5.75,5],duration:4,startup:.2,range:470,interval:.224,damage:[5,10,15,20,25],ad_ratio:[.25,.3,.36,.43,.5],bonus_hp_ratio:[.01,.01,.01,.01,.01],on_hit:.15,speed:1900,minimum:.4},
 W:{cooldown:[0,0,0,0,0],barrier:[120,250,385,520,650],barrier_bonus_hp_ratio:[.1,.14,.18,.22,.26],regen:.1,broken:5,half_width:82,offset:50,arc:rad(120),slow:.3,minimum:.25,seek:750,
  strike_cooldown:[7,6.5,6,5.5,5],range:5*M,width:120,dash_time:.2,damage:[50,85,125,165,210],ad_ratio:[.75,.85,.95,1.05,1.15],bonus_hp_ratio:[.05,.05,.05,.05,.05],lifesteal:1.25,lifesteal_minor:.25,knockback:3*M,knockback_time:.25},
 E:{cooldown:[1,1,1,1,1],fuel:100,drain:30,regen:[15,17,19,21,23],regen_delay:1,/* 泉水里、有蓝 Buff 时每秒额外恢复，推进时也恢复 */fountain_regen:50,blue_regen:10,open:12,speed:[.5,.55,.6,.65,.7],burst:1.55,burst_time:.28,minimum:.2},
 R:{cooldown:[110,95,80],range:20*M,cone:rad(180),turn:rad(70),windup:1.6,slow_self:.3,damage:[120,320,520],ad_ratio:[1,1.3,1.6],bonus_hp_ratio:[.05,.05,.05],
  shield:[200,300,400],shield_bonus_hp:.1,shield_hit:[50,75,100],shield_hit_bonus_hp:.05,shield_hold:3,shield_decay:3,amp:[.05,.1,.15],amp_duration:5,slow:.5,slow_duration:2.5},
 passive:['弹射！','机甲被摧毁时弹出驾驶员继续作战，充能满后重新召唤机甲。'],
 skills:[['聚变连射','连','self',{fixedCd:false}],['能量屏障','盾','direction',{range:'range',width:'width'}],['推进器','推','self',{fixedCd:true}],['极限突破','破','direction',{range:'range',cone:'cone',windup:1.6}]],dashes:[]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'ow',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,S,rootOK,foe,foes,hero,bad,tad,fx,anim,speed,strike,onHit,dash,proj}=K;
 const P=()=>C.heroParams.dmon,learned=(u,i)=>(u.skillRanks?.[i]||0)>0,bhp=u=>Math.max(0,u.bonusHp||0);
 const pilot=u=>u.v22State?.form==='pilot',busyCast=u=>u.castWindup>0&&!!u.pendingCast,haste=(u,cd)=>cd*100/(100+Math.max(0,m.runeEffects?.abilityHaste?.(u,1)??u.abilityHaste??0));
 const home=u=>{const f=C.map.fountains?.[u.team];return!!f&&dist(u,f)<=f.radius};
 const clear=(u,key)=>core.remove(u,s=>s.uniqueKey===key,'end');
 const near=(u,p,r)=>foes(u,p,r).filter(t=>env.canTarget(u,t)).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,p)-dist(b,p))[0];
 const H=HERO.dmon={
  // ───── 读取状态 ─────
  pilot:u=>pilot(u)?S(u):null,
  barrierMax:u=>at(P().W.barrier,u,1)+at(P().W.barrier_bonus_hp_ratio,u,1)*bhp(u),
  barrier(u){const s=S(u);return s.barrier===undefined?this.barrierMax(u):Math.min(s.barrier,this.barrierMax(u))},
  fuel:u=>S(u).fuel??P().E.fuel,
  // 正在释放技能：机枪展开、举盾（含突进斩）、推进器开启、大招蓄力
  casting(u){const s=u.v22State;return!!s&&!pilot(u)&&!!(s.gun||s.guard||s.boost||s.slash)},
  strikeReady:u=>!pilot(u)&&learned(u,1)&&!((S(u).strikeAt||0)>now()+EPS),
  // ───── 举盾 ─────
  // 盾固定在举起时的方向：走动、转身、突进斩都不会带动它，要换方向就收起再举
  // 点按朝目标或最近的敌方英雄举，拖动朝拖动方向举
  guardAngle(u,c){const w=P().W,ok=v=>foe(u,v)&&hero(v)&&env.canTarget(u,v)&&dist(u,v)<=w.seek;if(u.player&&!c.p?.dragged&&!(c.p?.target&&hero(c.p.target))){const t=ok(u.target)?u.target:units().filter(ok).sort((a,b)=>dist(u,a)-dist(u,b))[0];if(t)return ang(u,t)}return c.p&&dist(u,c.p)>4?c.angle:u.angle},
  raise(u,a){const s=S(u);this.stopGun(u);s.guard={start:now(),angle:a};fx(u,{kind:'guardUp',life:.25});anim(u,'cast',.2);u.pendingAttack=null;m.recalc(u)},
  lower(u){const s=S(u);if(!s.guard)return;s.guard=null;s.guardEnd=now();m.recalc(u)},
  // 返回屏障没挡住的伤害（减免前），由机甲自己承担
  hurtBarrier(u,value,x,y){const s=S(u),w=P().W,over=Math.max(0,value-this.barrier(u));s.barrier=this.barrier(u)-Math.max(0,value);s.barrierHit=now();fx(u,{kind:'guardHit',x,y,life:.3});if(s.barrier<=0){s.barrier=0;s.broken=now()+w.broken;this.lower(u);fx(u,{kind:'guardBreak',a:u.angle,life:.5});if(u.player)env.toast('能量屏障被击碎')}return over},
  // 屏障是机甲正前方的一段直线，挡住迎面飞来的弹道，也能替身后的队友挡。
  // 普攻和装备弹道整发挡下，附带效果不生效；技能弹道不会被屏障吃掉，撞上屏障算打中机甲：伤害由屏障扣，减速、眩晕、标记等照样生效；落地才爆开的（查莉娅 R 等）当场爆开；穿透弹道继续往前飞。返回 'pass' 表示弹道留着，由原来的流程处理。
  blocks(u,p,a,b){const s=u.v22State,g=s?.guard;if(!g||pilot(u)||!alive(u))return false;const w=P().W,c=Math.cos(g.angle),n=Math.sin(g.angle),loc=v=>({x:(v.x-u.x)*c+(v.y-u.y)*n,y:-(v.x-u.x)*n+(v.y-u.y)*c}),A=loc(a),B=loc(b),r=(p.radius||0)*.5,front=w.offset+Math.max(r,p.radius||0)/* 大弹道在碰到机甲之前先碰到屏障 */;
   if(A.x<=B.x||A.x<w.offset-6||B.x>front)return false;const k=A.x===B.x?0:Math.min(1,Math.max(0,(A.x-w.offset)/(A.x-B.x))),y=A.y+(B.y-A.y)*k;if(Math.abs(y)>w.half_width+r)return false;
   const x=u.x+w.offset*c-y*n,yy=u.y+w.offset*n+y*c;if(p.basic||p.itemRocket){const over=this.hurtBarrier(u,m.v11?.incomingProjectileDamage?.(p)||0,x,yy);if(over>0)m.deal(u,over,p.source,p.itemPayload?.type||'physical',{event:p.event||p.basic?.event,barrierOverflow:true});return true}
   if(p.pierce&&p.hits?.has?.(u.id))return false;const ox=p.x,oy=p.y;p.x=x;p.y=yy;if(p.v11Ground||p.luxOrb){p.maxRange=p.distance;return'pass'}if(!p.hits?.has?.(u.id))m.resolveProjectile(p,u);
   if(!p.pierce||!p.hits||p.maxHits)return true;/* 穿透弹道继续飞（泰隆 W 的刀要飞回来），但不再伤到屏障身后的队友 */p.x=ox;p.y=oy;p.hits.add(u.id);for(const f of units())if(f!==u&&f.team===u.team){const q=loc(f);if(q.x<w.offset&&Math.abs(q.y)<=w.half_width+(f.radius||20))p.hits.add(f.id)}return'pass'},
  // ───── 突进斩 ─────
  surge(u,a){const s=S(u),w=P().W;if(!s.guard||!this.strikeReady(u)||!rootOK(u)||u.displacement||busyCast(u)||core.hardLocked(u)||!alive(u))return false;
   const e=m.event(u,1);if(!dash(u,polar(u,a,w.range),w.dash_time,1,{sweep:{width:w.width,event:e,a}}))return false;
   s.strikeAt=now()+haste(u,at(w.strike_cooldown,u,1));u.angle=a;s.surge={a,start:now(),until:now()+w.dash_time+.1};anim(u,'lunge',.32);fx(u,{kind:'surge',x:u.x,y:u.y,a,len:w.range,life:.35});core.emit('AbilityCommitted',u,null,{castId:e.castId,abilityId:1});return true},
  swept(u,t,w){const p=P().W,left=()=>t.hp+(t.shield||0),raw=at(p.damage,u,1)+at(p.ad_ratio,u,1)*tad(u)+at(p.bonus_hp_ratio,u,1)*bhp(u),had=left(),ok=strike(u,t,raw,1,w.event,'surge');if(ok&&had>left()&&!['tower','nexus','inhibitor'].includes(t.type))m.heal(u,raw/* 减免前的伤害 */*(hero(t)?p.lifesteal:p.lifesteal_minor),u,{event:w.event,abilityId:1});if(ok&&!['tower','nexus','inhibitor'].includes(t.type)&&!t.epic){const to=polar(t,w.a,p.knockback);core.startDisplacement(t,to,{type:'KNOCKBACK',duration:p.knockback_time,source:u})}fx(u,{kind:'cut',x:t.x,y:t.y,a:w.a,r:62,life:.25,big:1})},
  // ───── 聚变连射 ─────
  stopGun(u){const s=S(u);if(!s.gun)return;s.gun=null;u.cd[0]=m.abilityCooldown(u,0)},
  // 先打范围里的英雄（普攻目标优先），再打普攻目标，再打最近的小兵、野怪，最后打防御塔和水晶
  gunTarget(u){const q=P().Q,t=u.target,build=v=>alive(v)&&v.team!==u.team&&['tower','inhibitor','nexus'].includes(v.type),ok=v=>v&&(foe(u,v)||build(v))&&env.canTarget(u,v)&&dist(u,v)<=q.range+(v.radius||20);if(ok(t)&&hero(t))return t;const n=near(u,u,q.range);if(n&&hero(n))return n;if(ok(t))return t;return n||units().filter(v=>build(v)&&ok(v)).sort((a,b)=>dist(u,a)-dist(u,b))[0]},
  gunDamage:u=>at(P().Q.damage,u,0)+at(P().Q.ad_ratio,u,0)*tad(u)+at(P().Q.bonus_hp_ratio,u,0)*bhp(u),
  // ───── 推进器 ─────
  stopBoost(u){const s=S(u);if(!s.boost)return;s.boost=null;s.boostEnd=now();clear(u,'dmon-e');clear(u,'dmon-e0');u.cd[2]=P().E.cooldown[0]??1},
  // ───── 弹射与召唤 ─────
  eject(u){const s=S(u),p=P().P;if(s.form==='pilot')return false;this.lower(u);this.stopGun(u);this.stopBoost(u);if(s.slash)this.slashOff(u);Object.assign(s,{form:'pilot',ejectedAt:now(),charge:0,ammo:p.pilot_ammo,reloadUntil:0,callUntil:0,sweep:null});
   u.pendingCast=null;u.castWindup=0;u.displacement=null;u.pendingAttack=null;u.attackRecovery=0;u.hp=Math.max(1,u.hp);m.recalc(u);u.hp=u.maxHp;for(const type of['UNTARGETABLE','DAMAGE_IMMUNITY'])core.apply(u,type,p.eject_duration,u,{tenacity:false});fx(u,{kind:'eject',x:u.x,y:u.y,a:u.angle,life:1});core.emit('MechEjected',u,u,{});return true},
  mount(u){const s=S(u),p=P().P;Object.assign(s,{form:'mech',callUntil:0,charge:0,landedAt:now(),barrier:undefined,broken:0,fuel:P().E.fuel});m.recalc(u);u.hp=u.maxHp*p.call_hp_ratio;const e=m.event(u,3),base=at(p.land_damage,u,3)+at(p.land_bonus_hp_ratio,u,3)*bhp(u);fx(u,{kind:'boom',x:u.x,y:u.y,r:p.land_radius,life:.5,big:1});
   for(const t of foes(u,u,p.land_radius)){const d=Math.max(0,dist(u,t)-(t.radius||20)),k=1-(1-p.land_edge)*Math.min(1,Math.max(0,d-p.land_core)/Math.max(1,p.land_radius-p.land_core));m.deal(t,base*k*(hero(t)?1:.6),u,'true',{event:e,once:true,hitIndex:'mech-land'});if(!t.epic)core.startDisplacement(t,polar(t,ang(u,t),p.land_push),{type:'KNOCKBACK',duration:.2,source:u})}core.emit('MechCalled',u,u,{})},
  // ───── 极限突破 ─────
  slashOff(u){S(u).slash=null;clear(u,'dmon-r-armor');m.recalc(u)},
  inSlash(u,t,a){const r=P().R,d=dist(u,t);return d<=r.range+(t.radius||20)&&(d<70||Math.abs(wrap(ang(u,t)-a))<=r.cone/2+Math.min(.4,(t.radius||20)/Math.max(40,d)))},
  // 剑气会被墙体、建筑和敌方的能量屏障挡住。返回 'wall'、挡住它的机甲，或 null
  shieldAt(v,a,b){const s=v.v22State,g=s?.guard;if(!g||pilot(v)||!alive(v))return null;const w=P().W,c=Math.cos(g.angle),n=Math.sin(g.angle),loc=q=>({x:(q.x-v.x)*c+(q.y-v.y)*n,y:-(q.x-v.x)*n+(q.y-v.y)*c}),A=loc(a),B=loc(b);if(A.x<=w.offset||B.x>=w.offset)return null;const k=(A.x-w.offset)/(A.x-B.x);return Math.abs(A.y+(B.y-A.y)*k)<=w.half_width?k:null},
  covered(u,t){const d=dist(u,t),n=Math.ceil(d/10);for(let j=1;j<n;j++)if(env.blocked(u.x+(t.x-u.x)*j/n,u.y+(t.y-u.y)*j/n,1))return'wall';
   for(const v of units())if(v.v22State?.guard&&v.team!==u.team&&(v===t?this.guards(v,u,{}):this.shieldAt(v,u,t)!==null))return v;return null},
  // 各个方向上剑气能推多远，画剑气时按这个裁掉被挡住的部分
  reachOut(u,a){const r=P().R,N=60,out=[];const vs=units().filter(v=>v.v22State?.guard&&v.team!==u.team);for(let i=0;i<=N;i++){const q=a-r.cone/2+r.cone*i/N,e=polar(u,q,r.range);let far=r.range;for(const v of vs){const k=this.shieldAt(v,u,e);if(k!==null)far=Math.min(far,k*r.range)}for(let d=20;d<far;d+=20)if(env.blocked(u.x+Math.cos(q)*d,u.y+Math.sin(q)*d,1)){far=d;break}out.push(Math.round(far))}return out},
  over(u,value){const r=P().R,T=now();m.shield(u,value,r.shield_hold+r.shield_decay,u,{dmonShield:true,decayAt:T+r.shield_hold,decayFor:r.shield_decay})},
  castStart(u,c){if(c.i!==3||pilot(u))return;const s=S(u),r=P().R;if(u.hero==='dmon'){this.lower(u);this.stopGun(u);this.stopBoost(u)}this.over(u,at(r.shield,u,3)+r.shield_bonus_hp*bhp(u));core.apply(u,'CC_IMMUNITY',r.windup+.1,u,{uniqueKey:'dmon-r-armor',abilityId:3,tenacity:false});// 蓄力到斩出为止霸体
   s.slash={start:now(),until:now()+r.windup,cast:c,lock:near(u,polar(u,c.angle,Math.min(r.range*.5,dist(u,c.p))),r.range*.4)};m.recalc(u)},
  windup:(u,i,base)=>i===3&&pilot(u)?0:base,
  // ───── 施法 ─────
  busy:u=>pilot(u)&&!!S(u).callUntil,
  moveWhileCasting:u=>u.pendingCast?.i===3,
  moveScale(u){const s=u.v22State;return(s?.guard?1-P().W.slow:1)*(s?.slash?1-P().R.slow_self:1)},
  validate(u,i){if(u.hero!=='dmon')return;const s=S(u);if(pilot(u))return i===3&&(s.charge||0)>=P().P.charge_max-EPS&&!s.callUntil?undefined:false;if(i===1&&s.broken>now()){if(u.player)env.toast('屏障修复中');return false}if(i===2&&this.fuel(u)<P().E.open){if(u.player)env.toast('燃料不足');return false}if(i===2&&!rootOK(u))return false},
  prepare(u,i){if(u.hero==='dmon'&&pilot(u)&&i!==3)return false},
  recast(u,i,pt){if(u.hero!=='dmon'||pilot(u))return;const s=S(u),T=now(),p=P();
   if(i===0&&s.gun){if(T<s.gun.start+p.Q.minimum)return false;this.stopGun(u);return true}
   if(i===1&&s.guard){if(T<s.guard.start+p.W.minimum)return false;this.lower(u);return true}
   if(i===2&&s.boost){if(T<s.boost.start+p.E.minimum)return false;this.stopBoost(u);return true}},
  ready(u,i){if(u.hero!=='dmon')return;const s=S(u),T=now();if(pilot(u))return i===3?0:undefined;if(i===1)return s.guard?0:Math.max(0,(s.broken||0)-T);if(i===0&&s.gun||i===2&&s.boost)return 0},
  cast(u,c,e){const s=S(u),T=now(),p=P();
   if(u.hero==='dmon'&&pilot(u)){u.cd[3]=e.previousCooldown||0;s.callUntil=T+p.P.call_duration;m.control(u,'ROOT',p.P.call_duration,u,{tenacity:false,uniqueKey:'dmon-call'});fx(u,{kind:'call',x:u.x,y:u.y,life:p.P.call_duration});return}
   if(c.i===0){this.lower(u);s.gun={start:T,until:T+p.Q.startup+p.Q.duration,next:T+p.Q.startup,event:e,n:0};u.cd[0]=0;u.pendingAttack=null;anim(u,'cast',.2)}
   if(c.i===1){u.cd[1]=0;this.raise(u,this.guardAngle(u,c))}
   if(c.i===2){u.cd[2]=0;s.boost={start:T};speed(u,at(p.E.speed,u,2),30,'dmon-e',2);core.apply(u,'MOVE_SPEED_BUFF',p.E.burst_time,u,{amount:p.E.burst,decay:{to:at(p.E.speed,u,2),duration:p.E.burst_time},abilityId:2,tenacity:false,uniqueKey:'dmon-e0'});fx(u,{kind:'ring',x:u.x,y:u.y,r:60,life:.25})}
   if(c.i===3){const r=p.R,a=c.angle;this.slashOff(u);u.angle=a;anim(u,'limit',.5);fx(u,{kind:'limit',x:u.x,y:u.y,a,r:r.range,cone:r.cone,cut:this.reachOut(u,a),life:.55});let n=0;const value=at(r.damage,u,3)+at(r.ad_ratio,u,3)*tad(u,3)+at(r.bonus_hp_ratio,u,3)*bhp(u);
    const hits=foes(u,u,r.range).filter(t=>this.inSlash(u,t,a)).map(t=>[t,this.covered(u,t)]);/* 先判断谁被挡住，再结算：屏障被这一剑打碎，身后的人也不吃这一剑 */
    for(const v of new Set(hits.map(q=>q[1])))if(v&&v!=='wall'){const w=p.W,g=v.v22State.guard,over=this.hurtBarrier(v,value,v.x+Math.cos(g.angle)*w.offset,v.y+Math.sin(g.angle)*w.offset);if(over>0)m.deal(v,over,u,'physical',{event:e,abilityId:3,barrierOverflow:true})}
    for(const[t,cov]of hits){if(cov)continue;if(!strike(u,t,value,3,e,'r'))continue;if(hero(t))n++;core.apply(t,'DAMAGE_TAKEN_UP',r.amp_duration,u,{amount:at(r.amp,u,3),abilityId:3,castId:e.castId,tenacity:false,uniqueKey:'dmon-r:'+u.id,refresh:true});m.slow(t,r.slow,r.slow_duration,u,{to:0,duration:r.slow_duration})}
    if(n)this.over(u,n*(at(r.shield_hit,u,3)+r.shield_hit_bonus_hp*bhp(u)))}},
  interrupt(u){const s=S(u);if(s.slash){this.slashOff(u);if(u.hero==='dmon')u.cd[3]=m.abilityCooldown(u,3)}if(u.hero!=='dmon')return;if(core.hardLocked(u)||u.silence>0){this.stopGun(u);this.stopBoost(u)}if(core.hardLocked(u)){this.lower(u);if(s.callUntil){s.callUntil=0;s.charge=0;core.remove(u,x=>x.uniqueKey==='dmon-call','interrupted')}}},
  // ───── 普攻 ─────
  // 按下普攻键：举盾时放突进斩（没有目标也能朝面前冲）；突进斩还没好时放下盾牌改为挥剑
  press(u){if(u.hero!=='dmon'||pilot(u))return false;const s=S(u);if(!s.guard)return false;if(this.strikeReady(u)){const t=near(u,u,P().W.range+70);return this.surge(u,t?ang(u,t):u.angle)}this.lower(u);return false},
  attackRequest(u,t){if(u.hero!=='dmon')return;const s=S(u);if(!s.guard||pilot(u))return;return this.strikeReady(u)&&t&&foe(u,t)&&dist(u,t)<=P().W.range+(t.radius||20)?this.surge(u,ang(u,t)):false},
  bonusRange(u){const s=u.v22State;return s?.guard&&this.strikeReady(u)?Math.max(0,P().W.range-u.range):0},
  beforeAttack(u,t){const s=S(u);if(pilot(u))return s.callUntil||s.reloadUntil||(s.ammo??1)<=0?false:undefined;if(s.gun&&['hero','minion','monster'].includes(t?.type))return false},
  attackPacket(u,t,p){const q=P().P,s=S(u);if(pilot(u)){p.damage*=2*q.pilot_ad_ratio;p.onHitScale=q.pilot_on_hit;p.runeEvery=3;return}const crit=u.attack>0?p.damage/u.attack:1;p.damage=p.damage*q.ad_ratio+q.bonus_hp_ratio*bhp(u)*crit;s.swing=(s.swing||0)+1},
  attackHit(u,t,p){const q=P().P,s=S(u);if(pilot(u)){s.charge=Math.min(q.charge_max,(s.charge||0)+(hero(t)?q.charge_hero:t.type==='minion'?q.charge_minion:0));return}
   s.fuel=Math.min(P().E.fuel,this.fuel(u)+q.fuel_on_hit);
   const a=ang(u,t);fx(u,{kind:'saber',a,r:u.range+30,cone:q.cone,flip:s.swing%2,life:.24});for(const v of foes(u,u,u.range))if(v!==t&&K.inCone(u,v,a,u.range,q.cone))m.deal(v,p.damage,u,'physical',{event:p.event,once:true,hitIndex:'cleave'+v.id,abilityId:'passive',critical:p.critical,displayCritical:p.critical})},
  takedown(u){if(pilot(u))S(u).charge=Math.min(P().P.charge_max,(S(u).charge||0)+P().P.charge_takedown)},
  projectile(u,p,t){if(p.v22==='slug'&&strike(u,t,p.gun,0,p.event,p.shot))onHit(u,t,p.event,p.shot,P().Q.on_hit)},
  // ───── 面板与结算 ─────
  derive(u,s){if(u.hero!=='dmon')return;const p=P().P,on=pilot(u);u.radius=on?p.pilot_radius:p.mech_radius;u.attackSpeed=s.attackSpeed=on?1/p.pilot_interval:2/(p.swing[0]+p.swing[1]);if(on){s.hp=p.pilot_hp+p.pilot_hp_growth*ChampionRules.growthFactor(u.level)+p.pilot_item_hp_ratio*(s.bonusHp||0);u.range=p.pilot_range}},
  // 举盾时，正面打来的伤害由屏障承受，按减免前的数值扣耐久；近战普攻会穿过屏障，持续伤害、背后和侧面不受保护
  // 没被屏障挡住的伤害，在释放技能期间降低 25%（真实伤害和驾驶员除外）
  guards(u,source,meta){const g=u.v22State?.guard;if(!g||!source||source===u||meta.delayed||meta.sourceType==='DAMAGE_OVER_TIME'||meta.basic&&(meta.melee||m.isMelee(source)))return false;const shot=m.activeProjectile,from=shot&&dist(shot,u)>1?shot:source;/* 弹道按飞来的方向算，不按射手的位置 */return Math.abs(wrap(ang(u,from)-g.angle))<=P().W.arc/2},
  reduceDamage(u,value,source,type,meta={},raw=value){if(u.hero!=='dmon'||!(value>0)||pilot(u))return value;const w=P().W,g=u.v22State?.guard;if(this.guards(u,source,meta)){const over=this.hurtBarrier(u,raw,u.x+Math.cos(g.angle)*w.offset,u.y+Math.sin(g.angle)*w.offset);return raw>0?value*over/raw:0}return type!=='true'&&this.casting(u)?value*(1-P().P.cast_reduction):value},
  tick(u,dt){const s=S(u),T=now(),p=P();
   for(const h of u.shields||[])if(h.dmonShield&&T>=h.decayAt){h.full??=h.amount;h.amount=Math.min(h.amount,h.full*Math.max(0,1-(T-h.decayAt)/h.decayFor))}
   if(s.slash){const z=s.slash,c=z.cast;if(u.pendingCast!==c)this.slashOff(u);else{if(z.lock&&alive(z.lock)&&env.canTarget(u,z.lock)){const d=wrap(ang(u,z.lock)-c.angle),lim=p.R.turn*dt;c.angle+=Math.max(-lim,Math.min(lim,d))}u.angle=c.angle}}
   if(u.hero!=='dmon')return;
   if(pilot(u)){const q=p.P;if(s.reloadUntil&&T>=s.reloadUntil){s.reloadUntil=0;s.ammo=q.pilot_ammo}if((s.ammo??q.pilot_ammo)<=0&&!s.reloadUntil)s.reloadUntil=T+q.pilot_reload;if(T>s.ejectedAt+q.charge_delay)s.charge=Math.min(q.charge_max,(s.charge||0)+q.charge_regen*dt);if(s.callUntil&&T>=s.callUntil)this.mount(u);return}
   const w=p.W,max=this.barrierMax(u);
   if(s.guard)s.barrier=this.barrier(u);
   else if(s.barrier!==undefined&&T>(s.guardEnd||-9)+.5){s.barrier=Math.min(max,s.barrier+max*w.regen*dt);if(s.barrier>=max)s.barrier=undefined}
   if(s.boost){s.fuel=Math.max(0,this.fuel(u)-p.E.drain*dt);if(s.fuel<=0||!rootOK(u))this.stopBoost(u)}else if(s.fuel!==undefined&&T>(s.boostEnd||-9)+p.E.regen_delay)s.fuel=Math.min(p.E.fuel,s.fuel+at(p.E.regen,u,2)*dt);
   const extra=(!window.GameModes?.isARAM?.()&&home(u)?p.E.fountain_regen:0)+(u.blueBuffUntil>T?p.E.blue_regen:0);if(extra&&s.fuel!==undefined)s.fuel=Math.min(p.E.fuel,s.fuel+extra*dt);
   if(s.gun){const g=s.gun;if(T>=g.until-EPS)this.stopGun(u);else if(T>=g.next-EPS&&!s.guard&&!u.displacement){g.next=Math.max(g.next+p.Q.interval,T);const t=this.gunTarget(u);if(t){g.t=t;g.a=ang(u,t);g.fired=T;const gun=this.gunDamage(u),b=polar(polar(u,g.a+Math.PI/2,-24),g.a,30);g.n++;m.sfx?.(u,'gun');for(let k=0;k<2;k++)proj(u,{x:b.x-Math.cos(g.a)*k*26,y:b.y-Math.sin(g.a)*k*26,target:t,index:0,event:g.event,v22:'slug',gun,shot:'g'+g.n,speed:p.Q.speed,radius:3,color:'#ffd27a'})}}}},
  fresh(u){m.recalc(u)},
  // 训练场的「恢复全部状态」
  restore(u){const s=S(u);s.barrier=undefined;s.broken=0;s.fuel=P().E.fuel;s.strikeAt=0;s.ammo=P().P.pilot_ammo;s.reloadUntil=0;if(pilot(u))s.charge=P().P.charge_max},
  dangers(v,add){const s=S(v);if(s.slash)add({key:'dmon-r',cone:P().R.cone,x:v.x,y:v.y,a:s.slash.cast.angle,len:P().R.range})},
  ult:u=>!!S(u).slash,
  hooks:{
   lethal:u=>H.eject(u),canCastUnlearned:(u,i)=>i===3&&pilot(u)&&!!P().P.pilot_r_auto_unlocked,isMelee:u=>!pilot(u),
   effectiveAS:u=>pilot(u)?1/P().P.pilot_interval:2/(P().P.swing[0]+P().P.swing[1]),
   attackInterval:u=>pilot(u)?P().P.pilot_interval:P().P.swing[(S(u).swing||0)%2],
   attackProfile:u=>pilot(u)?{windup:.03,recovery:.02,fixedTiming:true}:{windup:.13,recovery:.12,fixedTiming:true},
   attackRelease(u,t,p){if(!pilot(u))return;const s=S(u),q=P().P,a=ang(u,t);s.ammo=(s.ammo??q.pilot_ammo)-2;for(let k=0;k<2;k++)m.spawnProjectile({x:u.x+Math.cos(a)*(18-k*22),y:u.y+Math.sin(a)*(18-k*22),target:t,source:u,event:p.event,basic:{...p,damage:p.damage/2,hitIndex:'slug'+k,impacted:false},speed:q.pilot_speed,radius:3,color:'#7ff0c8',distance:0,life:Infinity,blockable:true,ignoreWalls:true,hits:new Set});return true}
  }
 };
 // 屏障拦弹道；极限突破命中的敌人受到的所有伤害提高
 const block0=m.v11Intercept,amp0=m.v11Damage;
 m.v11Intercept=(p,a,b)=>{let hit;if(p.blockable!==false&&!p.vision&&!p.boomerang)for(const u of units())if(u.hero==='dmon'&&u.v22State?.guard&&u.team!==p.source?.team&&(hit=H.blocks(u,p,a,b))){if(hit==='pass')return false;p.life=0;core.emit('ProjectileAbsorbed',u,p.source,{projectileId:p.projectileId});return true}return block0?.(p,a,b)||false};
 m.v11Damage=(t,amount,source,type,meta)=>{const v=amp0?.(t,amount,source,type,meta)??amount,list=t.statuses?.size?core.statuses(t,'DAMAGE_TAKEN_UP'):[];return list.length&&source&&source.team!==t.team?v*(1+Math.max(...list.map(s=>s.amount||0))):v};
}});
})();
