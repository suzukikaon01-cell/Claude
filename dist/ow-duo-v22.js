/* 守望先锋英雄包（二）：斩仇（重剑近战输出）、安燃（双扇远程输出）。写法同 ow-heroes-v22.js，由 heroes-v22.js 接入引擎，必须排在 ow-heroes-v22.js 之后。
 * 技能机制、连招节奏、前后摇、持续时间、冷却、弹药、能量按《守望先锋》5v5 数值；造型、台词是本作自己画的、自己写的。
 * 换算：1 米 = 48 码；伤害、生命按本作同类英雄的档位折算，同一英雄各招之间的伤害比例和原作一致。
 * 原作击退写的是初速度，这里折成距离：初速度 × 0.15 秒。
 * 距离都从自己的中心算到目标身体边缘：横斩 4.3 米 = 206 码（近战里最长，端游 175 射程的英雄是 185），重劈 6.8 米 = 326 码。
 * 按键：斩仇 普攻 = 三连斩，Q = 旋风疾步，W = 招架姿态（举着按普攻 = 锋锐剑气），E = 飞空斩击，R = 斩地巨剑；
 *       安燃 普攻 = 朱雀扇，Q = 煽火风，W = 怒炎冲，E = 熠闪舞，R = 朱羽焚（活着）/ 朱魂返（阵亡后 5 秒内）。
 * 威能（局内二选一的升级）不做。原作没有公布、按画面估的值：横斩角度、重劈宽度、煽火风角度、锋锐剑气射程、斩地巨剑「直接命中」的宽度。 */
(()=>{'use strict';
const M=48,rad=d=>d*Math.PI/180,push=v=>Math.round(v*M*.15);
const DEF={
vendetta:{name:'斩仇',title:'琥珀重剑',role:'近战战士',kind:'FIGHTER',res:'NONE',color:'#ffab45',tag:'三连重剑 · 招架攒势 · 无视屏障的劈地一剑',hit:'heavy',
 stats:[640,108,0,0,62,4.2,36,4.8,32,2.05,1.36,.035,8,.75,0,0,216,206],
 P:{swing:[.54,.44,1.22],windup:[.2,.1,.65],recovery:[.1,.1,.5],ad_ratio:[[.42,1],[.42,1],[1.1,1.75]],ad_full:11,ad_curve:1.35,/* 用户 12-25 要求削弱：1 级到 11 级逐级提高（前几级慢一点），之后不变；原来全程 100%/100%/266.7% */window:.9,cone:rad(120),heavy_range:Math.round(6.8*M),heavy_width:96,lunge:Math.round(4.6*M),
  as_to_ad:.5,stack_max:5,stack_as:.05,stack_ms:.03,stack_duration:7.5},
 Q:{cooldown:[10,10,10,10,10],/* 用户 12-25 要求削弱范围，不再照原版的 547/312/168；冲刺速度不变 */range:440,duration:.48,width:60,radius:250,core:135,edge:.5,damage:[45,80,115,160,215],bonus_ad_ratio:.9,push_hit:push(17.7),push_spin:push(5.8),push_time:.15,recovery:.75,clash:1.7},
 W:{cooldown:[0,0,0,0,0],energy:100,raise:30,regen:9,regen_delay:.75,arc:rad(106.3),reduction:.75,absorb_hp_ratio:250/275,slow:.3,minimum:.34,again:.5,
  slash_cost:30,slash_cast:.43,slash_recovery:.35,slash_open:1.1,damage:[35,65,105,155,210],bonus_ad_ratio:.9,range:720,speed:37*M,half_width:87/* 用户 12-25 要求剑气加宽，原来 58 */},
 E:{cooldown:[7,7,7,7,7],range:580/* 用户 12-25 要求削弱，原来 720 */,sword_speed:50*M,fly_speed:25*M,follow:.1,half_width:44,damage:[35,60,90,120,150],bonus_ad_ratio:.65,air:.6},
 R:{cooldown:[110,95,80],startup:.38,step:1,hold:4,recovery:.5,damage:[400,650,900],bonus_ad_ratio:1.5,scale:[.25,.5,1],ranges:[8*M,16*M,24*M],widths:[101,134,154],direct:60,indirect:.5,slow_self:.5,steady:.6,turn:rad(150),range:24*M,width:308},
 passive:['越战越勇','命中敌人叠加攻速和移速。'],
 skills:[['旋风疾步','旋','direction',{range:'range',width:'width',windup:.1,fixedCd:false}],['招架姿态','架','direction',{range:'range',width:'half_width'}],['飞空斩击','飞','area',{range:'range',radius:'half_width',windup:.29}],['斩地巨剑','斩','direction',{range:'range',width:'width',type:'true'}]],dashes:[0,2]},
anran:{name:'安燃',title:'灯火扇舞',role:'远程射手',kind:'MARKSMAN',res:'NONE',color:'#ffb347',tag:'双扇连射 · 点燃翻倍 · 阵亡后浴火归来',ranged:true,hit:'fire',
 stats:[570,112,0,0,48,6.6,21,5,30,1.3,1/.6,.033,4,.6,0,0,224,400],
 P:{interval:.6,windup:.08,recovery:.05,ad_ratio:.5,shots:2,on_hit:.5,speed:90*M,ammo:20,wind_ammo:10,reload:1.5,idle:2.5,
  gain:.25,tank:.67,fade:4,burn:3,tick:.25,burn_base:[4,30],burn_ad_ratio:.1,hot:2},
 Q:{cooldown:[.6,.6,.6,.6,.6],range:10*M,cone:rad(50),damage:[4,7,10,13,16],ad_ratio:[.32,.345,.37,.395,.42],burning:2,gain:.25,hot_time:2},
 W:{cooldown:[15,15,15,15,15],charges:2,lockout:2,range:629,duration:1.3,speed:12.6*M*.75,start:18*M*.75,ease:.4,turn:rad(200),width:70,damage:[30,50,70,90,110],bonus_ad_ratio:.35,gain:.5},
 E:{cooldown:[8,8,8,8,8],radius:8*M,duration:.8,extend:.16,interval:.16,targets:5,damage:[40,75,110,145,180],bonus_ad_ratio:.5,heal:[25,45,65,85,105],heal_bonus_ad:.35,heal_next:.5,heal_minor:.2,gain:.5,drift:.6},
 R:{cooldown:[110,95,80],rise:1,aim:4,range:40*M,speed:40*M,width:120,damage:[170,300,540],bonus_ad_ratio:1.2,radius:10*M,core:Math.round(2.5*M),edge:90/165,pull:push(5.5),pull_time:.15,
  soul_window:5,soul_cast:2.5,soul_scale:1/3,soul_radius:7*M,soul_edge:30/55,soul_hp:1},
 passive:['焚身焰','命中积累点燃进度，攒满后敌人燃烧。'],
 skills:[['煽火风','煽','direction',{range:'range',cone:'cone',windup:.1,fixedCd:true}],['怒炎冲','冲','direction',{range:'range',width:'width',windup:.3}],['熠闪舞','舞','self',{radius:'radius',windup:.2}],['朱羽焚','羽','area',{range:'range',radius:'radius'}]],dashes:[1]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'ow-duo',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,lvl,S,rootOK,foe,foes,hero,bad,fx,anim,strike,dash,proj}=K;
 const learned=(u,i)=>(u.skillRanks?.[i]||0)>0,haste=(u,i,cd)=>m.adjustCooldown(u,i,cd),lent=u=>!!m.chainbreaker?.inRole?.(u);
 const facing=u=>env.movementAngle?.(u)??u.angle??0,structure=t=>['tower','nexus','inhibitor'].includes(t?.type);
 // 敌人离自己最近的：先英雄，再其他
 const nearest=(u,p,r,only)=>foes(u,p,r).filter(t=>(!only||hero(t))&&env.canTarget(u,t)).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,p)-dist(b,p))[0];
 const shove=(u,t,a,d,time)=>{if(d>0&&alive(t)&&!t.epic)core.startDisplacement(t,polar(t,a,d),{type:'KNOCKBACK',duration:time,source:u})};
 const locked=u=>core.hardLocked(u)||u.silence>0;

 // ═════════ 斩仇 ═════════
 const VP=()=>C.heroParams.vendetta;
 const V=HERO.vendetta={
  transient:['whirl','soar'],
  own:u=>u.hero==='vendetta'&&!lent(u),
  energy:u=>S(u).energy??VP().W.energy,
  stacks(u){const s=u.v22State;return s&&s.stackUntil>now()?s.stacks||0:0},
  badge(u){return this.stacks(u)+'/'+VP().P.stack_max},
  pace(u){return 1+VP().P.stack_as*this.stacks(u)},
  // 连击进行到第几下：0、1 横斩，2 竖直劈斩；隔太久没接上就从头来
  stage(u){const s=S(u);return s.plunge?2:(s.combo||0)&&now()<=(s.comboUntil||0)+EPS?s.combo:0},
  flying(u){const s=u.v22State;return!!(s?.throw||s?.soar)},
  busy(u){const s=u.v22State;return!!s&&!!(s.big||s.whirl||s.throw||s.soar)},
  castable:()=>false,
  // ───── 越战越勇 ─────
  gain(u,n){if(!this.own(u)||!(n>0))return;const s=S(u),p=VP().P;s.stacks=Math.min(p.stack_max,this.stacks(u)+n);s.stackUntil=now()+p.stack_duration;m.recalc(u)},
  tally(u,list){const n=list.filter(hero).length;this.gain(u,n||(list.length?1:0))},
  // ───── 三连斩 ─────
  // 横斩是面前一片扇形，竖直劈斩是更窄更远的一条直线
  inSwing(u,t,a,n){const p=VP().P,r=t.radius||20;if(n<2)return K.inCone(u,t,a,u.range,p.cone);const dx=t.x-u.x,dy=t.y-u.y,al=dx*Math.cos(a)+dy*Math.sin(a),side=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));return al>-r&&al<=p.heavy_range+r&&side<=p.heavy_width/2+r},
  cleave(u,main,a,n,value,e,crit){const hit=main?[main]:[];for(const v of foes(u,u,n<2?u.range:VP().P.heavy_range))if(v!==main&&this.inSwing(u,v,a,n)&&m.deal(v,value,u,'physical',{event:e,once:true,hitIndex:'cleave'+v.id,abilityId:'passive',critical:crit,displayCritical:crit||n===2}))hit.push(v);
   // 竖直劈斩把正在跃起的敌人打落
   if(n===2)for(const v of hit)if(v.displacement?.type==='LEAP'&&v.displacement.sourceId===v.id&&!v.committedDash&&!core.has(v,'CC_IMMUNITY')){v.displacement=null;fx(u,{kind:'cut',x:v.x,y:v.y,a:Math.PI/2,r:60,life:.25})}
   this.tally(u,hit.filter(v=>!structure(v)));fx(u,{kind:n===2?'heavy':'saber',a,r:n===2?VP().P.heavy_range+4:u.range+4,w:VP().P.heavy_width,cone:VP().P.cone,flip:n,life:n===2?.34:.22});return hit},
  advance(u,n){const s=S(u),p=VP().P;s.combo=(n+1)%3;s.comboUntil=now()+p.recovery[n]/this.pace(u)+p.window;s.plunge=false},
  // 面前没有敌人时也能挥剑，照样推进连击（先空挥两下，把竖直劈斩留给近身的敌人）
  whiff(u,a,n=this.stage(u)){const s=S(u),p=VP().P,k=this.pace(u);if(!alive(u)||core.hardLocked(u)||u.attackCd>EPS||u.pendingAttack||u.castWindup>0||s.whiff)return false;s.whiff={n,a,at:now()+p.windup[n]/k,event:m.event(u,'attack')};s.swing={n,start:now(),wind:p.windup[n]/k,dur:p.swing[n]/k};s.comboUntil=now()+p.swing[n]/k+p.window;s.combo=n;u.attackCd=p.swing[n]/k;u.angle=a;{const w=p.windup[n]/k,stand=p.swing[n]/k*(C.lolFeelV21?.plantPct?.vendetta||0);if(stand>0)m.plant?.(u,now()+w-stand,stand)}core.emit('AttackStarted',u,null,{castId:s.whiff.event.castId,windup:p.windup[n]/k,interval:p.swing[n]/k,attackForm:'MELEE'});return true},
  whiffHit(u){const s=S(u),w=s.whiff,p=VP().P;s.whiff=null;const t=foes(u,u,w.n<2?u.range:p.heavy_range).filter(v=>this.inSwing(u,v,w.a,w.n)&&env.canTarget(u,v)).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(u,a)-dist(u,b))[0];
   if(!t){this.cleave(u,null,w.a,w.n,0,w.event);this.advance(u,w.n);return}
   const crit=env.random()<(u.crit||0),packet={damage:u.attack*(crit?ChampionRules.critBase(u)+(u.critDamageBonus||0):1),critical:crit,event:w.event,melee:true,attackForm:'MELEE',combo:w.n,angle:w.a};this.attackPacket(u,t,packet);m.contactAttack(u,t,packet);m.basicImpact(u,t,packet)},
  attackStart(u,t,p,w){const s=S(u),n=p.combo=this.stage(u),k=this.pace(u),P=VP().P;s.swing={n,start:now(),wind:w,dur:P.swing[n]/k,t};s.combo=n;s.comboUntil=now()+P.swing[n]/k+P.window},
  // 三连斩每一下的攻击力倍率：1 级到 ad_full 级逐级提高，之后不变
  ratio(u,n){const p=VP().P,[a,b]=p.ad_ratio[n];return a+(b-a)*Math.min(1,((u.level||1)-1)/(p.ad_full-1))**p.ad_curve},
  attackPacket(u,t,p){const n=p.combo??=0;p.damage*=this.ratio(u,n);this.advance(u,n)},
  attackHit(u,t,p){const n=p.combo||0;this.cleave(u,t,p.angle??ang(u,t),n,p.damage,p.event,p.critical)},
  // 攻击距离：竖直劈斩更远；举着招架时按剑气的射程算；半空中再加上前跃的距离
  bonusRange(u){if(u.hero!=='vendetta')return 0;const s=u.v22State,p=VP();if(!s)return 0;if(s.guard&&this.energy(u)>=p.W.slash_cost&&!s.plunge)return Math.max(0,p.W.range-u.range);if(this.flying(u)||s.air||s.plunge)return p.P.heavy_range+p.P.lunge-u.range;return this.stage(u)===2?p.P.heavy_range-u.range:0},
  // 按下普攻键（没有目标时也会调用）
  press(u,mode){if(u.hero!=='vendetta')return false;const s=S(u);if(s.big)return this.unleash(u)||true;if(s.whirl)return true;if(this.flying(u)){s.queue={at:now()};return true}
   if(s.guard){if(s.guard.slash)return true;if(this.energy(u)>=VP().W.slash_cost)return this.slash(u,nearest(u,u,VP().W.range+60,true)||nearest(u,u,VP().W.range));this.lower(u);return false}
   if(mode!=='attack'||env.targetFor(u,m.attackRange(u),mode))return false;
   if(s.air){this.plunge(u,null);return true}return this.whiff(u,facing(u))||true},
  // 一直按着普攻、范围内没有目标：接着空挥
  hold(u,mode){const s=S(u);if(mode!=='attack'||!this.own(u)||s.big||s.guard||s.whirl||s.air||this.flying(u))return;this.whiff(u,facing(u))},
  attackRequest(u,t){if(!this.own(u))return;const s=S(u);if(s.plunge)return;if(s.big||s.whirl||s.whiff)return false;/* 蓄力时一直按着普攻不算，要重新按一下才劈下 */if(this.flying(u)){s.queue={t,at:now()};return true}
   if(s.guard){if(structure(t)||this.energy(u)<VP().W.slash_cost&&!s.guard.slash){this.lower(u);return}return!s.guard.slash&&foe(u,t)&&dist(u,t)<=VP().W.range+(t.radius||20)?this.slash(u,t):false}
   if(s.air&&foe(u,t))return this.plunge(u,t)},
  beforeAttack(u){const s=S(u);if(s.guard?.slash||s.whiff)return false},
  // ───── 招架姿态 ─────
  blocking(u){const g=u.v22State?.guard;return!!g&&!g.slash&&alive(u)},
  raise(u,a,lock=null){const s=S(u);s.guard={start:now(),angle:a,lock};fx(u,{kind:'guardUp',life:.25});anim(u,'cast',.2);u.pendingAttack=null;s.whiff=null},
  lower(u){const s=S(u);if(!s.guard)return;s.guard=null;s.guardEnd=now()},
  spend(u,n){const s=S(u);s.energy=Math.max(0,this.energy(u)-n);s.energyAt=now()},
  // 承受的伤害按未减免的数值扣剑势：满剑势能扛住 absorb_hp_ratio × 最大生命
  absorb(u,raw,from){const s=S(u),w=VP().W;this.spend(u,Math.max(0,raw)*100/(w.absorb_hp_ratio*Math.max(1,u.maxHp)));const a=from?ang(u,from):s.guard.angle;fx(u,{kind:'guardHit',x:u.x+Math.cos(a)*34,y:u.y+Math.sin(a)*34,life:.25});if(s.energy<=0){this.lower(u);fx(u,{kind:'guardBreak',a,life:.4});if(u.player)env.toast('剑势耗尽，招架被打断')}},
  fronted(u,source,meta={}){if(!this.blocking(u)||!source||source===u||source.team===u.team||meta.delayed||meta.sourceType==='DAMAGE_OVER_TIME')return false;const shot=m.activeProjectile,from=shot&&dist(shot,u)>1?shot:source;return Math.abs(wrap(ang(u,from)-u.v22State.guard.angle))<=VP().W.arc/2},
  // 近战普攻从正面打来会被完全弹开（不触发任何攻击特效）
  parry(u,source,meta){if(!this.own(u)||!meta.basic||meta.projectile||!(meta.melee||m.isMelee(source))||!this.fronted(u,source,meta))return false;this.absorb(u,source.attack||0,source);core.emit('MeleeDeflected',u,source,{});return true},
  reduceDamage(u,value,source,type,meta={},raw=value){if(!this.own(u)||!(value>0)||type==='true'||!this.fronted(u,source,meta))return value;this.absorb(u,raw,m.activeProjectile||source);return value*(1-VP().W.reduction)},
  slash(u,t){const s=S(u),w=VP().W,g=s.guard,T=now();if(!g||g.slash||!alive(u)||core.hardLocked(u)||u.castWindup>0||this.energy(u)<w.slash_cost)return false;const k=this.pace(u),a=t?ang(u,t):facing(u),e=m.event(u,1);this.spend(u,w.slash_cost);g.slash={at:T+w.slash_cast/k,open:T+w.slash_open/k,start:T,a,t,event:e};g.angle=a;u.angle=a;s.swing=null;anim(u,'edge',(w.slash_cast+w.slash_recovery)/k);core.emit('AbilityCommitted',u,t||null,{castId:e.castId,abilityId:1});return true},
  slashStep(u){const s=S(u),w=VP().W,g=s.guard,z=g.slash,T=now();if(!z.done&&T>=z.at-EPS){z.done=true;const a=alive(z.t)&&env.canTarget(u,z.t)?ang(u,z.t):z.a;g.angle=u.angle=a;m.sfx?.(u,'edge');proj(u,{x:u.x+Math.cos(a)*26,y:u.y+Math.sin(a)*26,dx:Math.cos(a),dy:Math.sin(a),index:1,event:z.event,v22:'edge',a,value:at(w.damage,u,1)+w.bonus_ad_ratio*bad(u),speed:w.speed,radius:w.half_width,pierce:true,maxRange:w.range-26,color:'#ffc873'})}if(T>=z.open-EPS){g.slash=null;if(this.energy(u)<=0)this.lower(u)}},
  // ───── 旋风疾步 ─────
  spin(u,hit){const s=S(u),w=s.whirl,q=VP().Q;if(!w)return;s.whirl=null;s.sweep=null;const base=at(q.damage,u,0)+q.bonus_ad_ratio*bad(u),got=[];
   for(const t of foes(u,u,q.radius)){const d=Math.max(0,dist(u,t)-(t.radius||20)),k=1-(1-q.edge)*Math.min(1,Math.max(0,d-q.core)/(q.radius-q.core));if(!strike(u,t,base*k,0,w.event,'spin'))continue;got.push(t);if(t===hit)shove(u,t,w.a,q.push_hit,q.push_time);else shove(u,t,ang(u,t),q.push_spin,q.push_time)}
   // 两个斩仇冲刺相撞，双方都倒地
   if(hero(hit)&&hit.hero==='vendetta'&&hit.v22State?.whirl){m.control(hit,'stun',q.clash,u,{abilityId:0});m.control(u,'stun',q.clash,hit,{abilityId:0})}
   this.tally(u,got);u.attackCd=Math.max(u.attackCd||0,q.recovery);anim(u,'whirl',.4);fx(u,{kind:'whirl',x:u.x,y:u.y,r:q.radius,core:q.core,life:.42});core.emit('WhirlwindReleased',u,hit||null,{castId:w.event?.castId})},
  // 贴在身后的敌人不挡路
  swept(u,t,w){if(w.i!==0||!S(u).whirl||t.type==='minion'||hero(t)&&Math.cos(ang(u,t)-S(u).whirl.a)<0)return;u.displacement=null;this.spin(u,t)},
  // ───── 飞空斩击 ─────
  projectile(u,p,t){if(p.v22==='edge'&&strike(u,t,p.value,1,p.event,'edge')||p.v22==='blade'&&strike(u,t,p.value,2,p.event,'blade')){if(hero(t)||!p.tallied){p.tallied=true;this.gain(u,1)}}},
  land(u){const s=S(u);s.soar=null;s.air={until:now()+VP().E.air};fx(u,{kind:'dust',x:u.x,y:u.y,r:60,life:.3});if(s.queue){const q=s.queue;s.queue=null;this.plunge(u,alive(q.t)&&env.canTarget(u,q.t)?q.t:nearest(u,u,VP().P.heavy_range+VP().P.lunge))}},
  // 半空中的普攻：向目标前跃，砸下竖直劈斩（能改变方向，不受连击进度影响）
  plunge(u,t){const s=S(u),p=VP().P,k=this.pace(u);if(!alive(u)||core.hardLocked(u))return false;s.air=null;m.attackReset(u,'full');s.whiff=null;s.plunge=true;const a=t?ang(u,t):facing(u),step=Math.min(p.lunge,t?Math.max(0,dist(u,t)-(t.radius||20)-60):p.lunge),ok=t?m.attack(u,t,{buffer:false}):this.whiff(u,a,2);
   if(!ok){s.plunge=false;return false}s.plungeEnd=now()+p.windup[2]/k+.1;if(step>10)dash(u,polar(u,a,step),p.windup[2]/k*.85,2,{type:'LEAP'});u.angle=a;fx(u,{kind:'plunge',x:u.x,y:u.y,a,life:.3});return true},
  // ───── 斩地巨剑 ─────
  level(u){const b=S(u).big,r=VP().R;return b?Math.min(2,Math.max(0,Math.floor((now()-b.start-r.startup)/r.step+EPS))):0},
  unleash(u,pt){const s=S(u),b=s.big,r=VP().R;if(!b||!alive(u))return false;if(now()<b.start+r.startup-EPS){if(pt?.dragged&&dist(u,pt)>6)b.a=ang(u,pt);b.early=true;return true}
   const n=this.level(u),aim=pt&&(pt.type?pt:pt.dragged||!pt.auto?pt.target||pt:null),a=aim&&Number.isFinite(aim.x)&&dist(u,aim)>6?ang(u,aim):b.a,len=r.ranges[n],half=r.widths[n],c=Math.cos(a),z=Math.sin(a),base=(at(r.damage,u,3)+r.bonus_ad_ratio*bad(u,3))*r.scale[n],got=[];
   s.big=null;s.quake=now()+.6;u.cd[3]=m.abilityCooldown(u,3);u.attackCd=Math.max(u.attackCd||0,r.recovery);u.angle=a;anim(u,'slam',.5);fx(u,{kind:'quake',x:u.x,y:u.y,a,len,w:half,n,life:.75});m.sfx?.(u,'r3');
   for(const t of foes(u,u,len+half)){const dx=t.x-u.x,dy=t.y-u.y,al=dx*c+dy*z,side=Math.abs(-dx*z+dy*c),R=t.radius||20;if(al<-R||al>len+R||side>half+R)continue;const direct=side<=r.direct+R*.5;
    // 先打掉护盾，再结算；无视屏障、护甲和一切减伤
    if(t.shields?.length){t.shields=[];m.refreshShield(t)}
    if(m.deal(t,base*(direct?1:r.indirect),u,'true',{event:b.event,once:true,hitIndex:'r',abilityId:3,ignoreBarrier:true,displayCritical:direct})){got.push(t);core.emit('AbilityHit',u,t,{castId:b.event?.castId,abilityId:3})}}
   this.tally(u,got);core.emit('SunderingReleased',u,null,{stage:n+1,castId:b.event?.castId});return true},
  cancelBig(u){const s=S(u);if(!s.big)return;s.big=null;u.cd[3]=m.abilityCooldown(u,3);fx(u,{kind:'guardBreak',a:u.angle,life:.4})},
  // ───── 施法 ─────
  validate(u,i){if(lent(u))return;const s=S(u);if(i===1&&this.energy(u)<VP().W.raise){if(u.player)env.toast('剑势不足 '+VP().W.raise);return false}if(i===1&&now()<(s.guardEnd??-9)+VP().W.again-EPS)return false},
  recast(u,i,pt){const s=S(u),T=now(),p=VP();
   if(i===3&&s.big)return this.unleash(u,pt);
   if(lent(u))return;
   if(i===1&&s.guard){if(T<s.guard.start+p.W.minimum-EPS)return false;this.lower(u);return true}
   // 招架可以取消正在挥的剑，其他技能取消后摇
   if(i===1&&learned(u,1)&&(u.pendingAttack||s.whiff)&&!s.plunge&&this.energy(u)>=p.W.raise&&T>=(s.guardEnd??-9)+p.W.again&&!this.busy(u)){u.pendingAttack=null;s.whiff=null;s.swing=null;u.attackAnim=0;u.attackRecovery=0;u.attackCd=Math.min(u.attackCd,.1)}},
  ready(u,i){const s=S(u),T=now(),p=VP();if(i===3&&s.big)return Math.max(0,s.big.start+p.R.startup-T);if(i===1&&!lent(u))return s.guard?0:Math.max(0,(s.guardEnd??-9)+p.W.again-T)},
  cast(u,c,e){const s=S(u),T=now(),p=VP();if(!lent(u)&&c.i!==1)this.lower(u);
   if(c.i===0){const q=p.Q,to=core.safePoint(u,polar(u,c.angle,q.range)),d=dist(u,to),time=Math.max(.02,q.duration*d/q.range);s.whirl={a:c.angle,event:e,start:T,until:T+time};u.angle=c.angle;fx(u,{kind:'surge',x:u.x,y:u.y,a:c.angle,len:d,life:.4});if(d<6||!dash(u,to,time,0,{sweep:{width:q.width,event:e}}))this.spin(u,null)}
   if(c.i===1){u.cd[1]=0;const t=c.p?.dragged?null:hero(c.p?.target)?c.p.target:nearest(u,u,750,true);this.raise(u,t?ang(u,t):c.angle,t)}
   if(c.i===2){const q=p.E,to={x:c.p.x,y:c.p.y},d=Math.max(1,dist(u,to)),a=ang(u,to);u.angle=a;s.throw={at:T+q.follow,to,event:e};s.queue=null;proj(u,{dx:Math.cos(a),dy:Math.sin(a),index:2,event:e,v22:'blade',a,value:at(q.damage,u,2)+q.bonus_ad_ratio*bad(u),speed:q.sword_speed,radius:q.half_width,pierce:true,blockable:false,maxRange:d,color:'#ffd9a0'})}
   if(c.i===3){u.cd[3]=0;const lock=u.player?null:hero(c.p?.target)?c.p.target:nearest(u,polar(u,c.angle,Math.min(500,dist(u,c.p))),420,true);s.big={start:T,a:c.angle,event:e,lock,until:T+p.R.startup+p.R.hold};u.pendingAttack=null;s.whiff=null;fx(u,{kind:'charge',x:u.x,y:u.y,life:.4})}},
  interrupt(u){const s=u.v22State;if(!s)return;if(s.big&&locked(u))this.cancelBig(u);if(!core.hardLocked(u)||lent(u))return;this.lower(u);s.throw=null;s.whiff=null;s.air=null;s.queue=null;s.plunge=false},
  arrived(u,moved){const s=S(u);if(moved.abilityId===0&&s.whirl)this.spin(u,null);else if(moved.abilityId===2&&s.soar)this.land(u)},
  canMove:u=>!S(u).throw,
  moveWhileCasting:()=>false,
  moveScale(u){const s=u.v22State,p=VP();if(!s)return 1;return(1+p.P.stack_ms*this.stacks(u))*(s.guard?1-p.W.slow:1)*(s.big?1-p.R.slow_self:1)},
  derive(u,s){if(!this.own(u))return;u.attack=(u.attack||0)+Math.max(0,u.bonusAS||0)*100*VP().P.as_to_ad;const w=VP().P.swing;u.attackSpeed=s.attackSpeed=3/(w[0]+w[1]+w[2])*this.pace(u)},
  tick(u,dt){const s=S(u),T=now(),p=VP();
   if(s.big){const b=s.big,D=u.displacement;if(D&&D.sourceId!==u.id){if(D.type==='KNOCKBACK'){if(!D.steadied){D.steadied=true;D.to={x:D.from.x+(D.to.x-D.from.x)*(1-p.R.steady),y:D.from.y+(D.to.y-D.from.y)*(1-p.R.steady)}}}else this.cancelBig(u)}}
   if(s.big){const b=s.big;if(!u.player&&!(b.lock&&alive(b.lock)&&env.canTarget(u,b.lock)&&dist(u,b.lock)<p.R.range+200))b.lock=nearest(u,u,p.R.range,true)||null;b.held=this.level(u);if(u.player){
     const q=m.manualUltAim?.(u);if(q&&dist(u,q)>6)b.a=ang(u,q);
    }else{
     const want=b.lock?ang(u,b.lock):facing(u),d=wrap(want-b.a),lim=p.R.turn*dt;b.a=wrap(b.a+Math.max(-lim,Math.min(lim,d)));
    }u.angle=b.a;if(b.early&&T>=b.start+p.R.startup-EPS||T>=b.until-EPS)this.unleash(u)}
   if(!this.own(u))return;
   if(u.pendingAttack)u.pendingAttack.rapid=true;// 举剑时照常走动，落剑前站定（plantPct）
   if(s.stacks&&!(s.stackUntil>T)){s.stacks=0;m.recalc(u)}
   if(s.whiff&&T>=s.whiff.at-EPS)this.whiffHit(u);
   if(s.plunge&&T>s.plungeEnd)s.plunge=false;
   if(s.air&&T>=s.air.until)s.air=null;
   if(s.throw&&T>=s.throw.at-EPS){const z=s.throw;s.throw=null;const d=dist(u,z.to);if(dash(u,z.to,Math.max(.05,d/p.E.fly_speed),2,{type:'LEAP'})){const time=d/p.E.fly_speed;s.soar={start:T,until:T+time,event:z.event};fx(u,{kind:'planted',x:z.to.x,y:z.to.y,from:Math.min(.95,Math.max(0,d/p.E.sword_speed-p.E.follow)/time),life:time})}}
   if(s.guard?.keep!==undefined&&!s.guard.slash&&T-s.guard.keep>1.2)this.lower(u);// 人机：没有理由再举着就放下
   if(s.guard){const g=s.guard;if(g.slash)this.slashStep(u);else{const ok=v=>v&&foe(u,v)&&hero(v)&&env.canTarget(u,v)&&dist(u,v)<900;if(!ok(g.lock))g.lock=ok(u.target)?u.target:nearest(u,u,900,true)||null;const t=g.lock;g.angle=t?ang(u,t):facing(u)}if(s.guard)u.angle=g.angle}
   else if(s.energy!==undefined&&T>=Math.max(s.energyAt??-9,s.guardEnd??-9)+p.W.regen_delay){s.energy=Math.min(p.W.energy,s.energy+p.W.regen*dt);if(s.energy>=p.W.energy)s.energy=undefined}},
  restore(u){const s=S(u);s.energy=undefined;s.guardEnd=-9},
  dangers(v,add){const s=S(v),r=VP().R;if(s.big){const n=this.level(v);add({key:'vendetta-r',line:1,x:v.x,y:v.y,a:s.big.a,len:r.ranges[n],w:r.widths[n]})}},
  // 缚链者借走大招时：蓄力中可以再按 R 放出
  recastR:u=>!!S(u).big,window:u=>S(u).big,ult:u=>!!S(u).big||S(u).quake>now(),
  hooks:{effectiveAS:u=>{const s=S(u),n=s.timing,p=VP().P,k=V.pace(u),as=3/(p.swing[0]+p.swing[1]+p.swing[2])*k;s.timing=undefined;return n===2?Math.min(as,.45*k/p.windup[2]):as},
   attackInterval:u=>VP().P.swing[V.stage(u)]/V.pace(u),
   attackProfile(u){const n=S(u).timing=V.stage(u),p=VP().P,k=V.pace(u);return{windup:p.windup[n]/k,recovery:p.recovery[n]/k,fixedTiming:true}}}
 };
 // 斩仇的招架弹开近战普攻：借用源氏格挡近战的入口，别的伤害照常往下结算
 if(m.genji){const block=m.genji.blockMelee;m.genji.blockMelee=(t,source,meta)=>t?.hero==='vendetta'&&t.v22State?.guard&&V.parry(t,source,meta)||block?.(t,source,meta)||false}
 // 斩地巨剑无视 D.Mon 的能量屏障
 if(HERO.dmon?.guards){const D=HERO.dmon,guards=D.guards;D.guards=function(u,source,meta={}){return meta.ignoreBarrier?false:guards.call(this,u,source,meta)}}

 // ═════════ 安燃 ═════════
 const AP=()=>C.heroParams.anran;
 const A=HERO.anran={
  transient:['rush','dive'],keep:['marks'],
  own:u=>u.hero==='anran'&&!lent(u),
  busy(u){const s=u.v22State;return!!s&&!!(s.rush||s.dance||s.asc||s.dive)},
  castable:()=>false,
  ammo:u=>S(u).ammo??AP().P.ammo,wind:u=>S(u).wind??AP().P.wind_ammo,
  reload(u,instant){const s=S(u),p=AP().P;if(instant){s.ammo=s.wind=undefined;s.reloadUntil=0}else if(!s.reloadUntil){s.reloadUntil=now()+p.reload;core.emit('ReloadStarted',u,u,{})}},
  // ───── 焚身焰 ─────
  tank:t=>!!t.epic||C.heroes[t.hero]?.primaryRole==='TANK',
  burning:(u,t)=>(u.v22State?.marks?.[t.id]?.burn||0)>now(),
  // 命中积累进度（100% 点燃）；已经在燃烧的目标改为延长燃烧，最多回到 3 秒
  ignite(u,t,amount,full=false){if(!alive(t)||structure(t))return;const s=S(u),p=AP().P,T=now(),k=(s.marks??={})[t.id]??={p:0,burn:0,hot:0,next:0},g=full?1:amount*(this.tank(t)?p.tank:1);k.at=T;
   if(k.burn>T){k.burn=Math.min(T+p.burn,k.burn+g*p.burn);return}k.p+=g;if(k.p>=1-1e-6){k.p=0;k.burn=T+p.burn;k.start=T;k.next=T+p.tick;fx(u,{kind:'ignite',x:t.x,y:t.y,life:.4});core.emit('IgnitionApplied',u,t,{})}},
  badge(u){const T=now();return'燃烧 '+Object.values(u.v22State?.marks||{}).filter(k=>k.burn>T).length},
  burnDps(u){const p=AP().P;return lvl(u,p.burn_base)+p.burn_ad_ratio*(u.attack||0)},
  // 燃烧由世界时钟推进：安燃阵亡后火还会烧完
  burnStep(u){const s=u.v22State,p=AP().P,T=now();for(const id of Object.keys(s.marks)){const k=s.marks[id],t=units().find(v=>String(v.id)===id);if(!alive(t)){delete s.marks[id];continue}while(k.burn>0&&k.next<=T+EPS&&k.next<=k.burn+EPS){k.next+=p.tick;m.deal(t,this.burnDps(u)*p.tick*(k.hot>T?p.hot:1),u,'physical',{delayed:true,abilityId:'passive',burn:true});if(!alive(t))break}if(k.burn>0&&k.burn<=T)k.burn=0;if(!k.burn&&T-k.at>=p.fade)delete s.marks[id]}},
  // ───── 朱雀扇 ─────
  beforeAttack(u){const s=S(u);if(s.reloadUntil||this.ammo(u)<=0||s.fanNext)return false},
  attackPacket(u,t,p){p.damage*=AP().P.ad_ratio;p.onHitScale=AP().P.on_hit},
  attackHit(u,t,p){this.ignite(u,t,AP().P.gain*(p.critical?2:1))},
  // ───── 煽火风 ─────
  fanDamage:u=>at(AP().Q.damage,u,0)+at(AP().Q.ad_ratio,u,0)*(u.attack||0),
  // 每次扇风判定一次暴击（吃暴击装备），和源氏的 Q 一样
  fan(u,c,e){const s=S(u),q=AP().Q,a=c.angle,crit=env.random()<(u.crit||0),value=this.fanDamage(u)*(crit?ChampionRules.critBase(u)+(u.critDamageBonus||0):1);s.wind=this.wind(u)-1;s.used=now();u.angle=a;u.attackCd=Math.max(u.attackCd||0,q.cooldown[0]);s.fans=(s.fans||0)+1;anim(u,'fan',.4);fx(u,{kind:'fan',a,r:q.range,cone:q.cone,flip:s.fans%2,life:.4});
   for(const t of foes(u,u,q.range)){if(!K.inCone(u,t,a,q.range,q.cone))continue;const hot=this.burning(u,t);if(m.deal(t,value*(hot?q.burning:1),u,'physical',{event:e,once:true,hitIndex:'fan',abilityId:0,critical:crit,displayCritical:crit})){core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:0});this.ignite(u,t,q.gain);const k=s.marks?.[t.id];if(k?.burn>now())k.hot=now()+q.hot_time}}},
  // ───── 怒炎冲 ─────
  charges:u=>S(u).charges??AP().W.charges,
  rushStep(u,dt){const s=S(u),r=s.rush,w=AP().W,T=now(),D=u.displacement;if(!r||!D)return;const want=env.movementAngle?.(u);if(want!==undefined){const d=wrap(want-r.a),lim=w.turn*dt;r.a+=Math.max(-lim,Math.min(lim,d))}const el=T-r.start,v=w.speed+(w.start-w.speed)*Math.max(0,1-el/w.ease),left=Math.max(.001,r.until-T);D.from={x:u.x,y:u.y};D.to=polar(u,r.a,v*left);D.startTime=T;D.endTime=r.until;u.angle=r.a},
  swept(u,t,w){if(w.i===1&&strike(u,t,at(AP().W.damage,u,1)+AP().W.bonus_ad_ratio*bad(u),1,w.event,'rush'))this.ignite(u,t,AP().W.gain);else if(w.i===3)this.ignite(u,t,1,true)},
  // ───── 熠闪舞 ─────
  // 回血不受重伤影响
  mend(u,v,e){const cut=Math.max(0,...core.statuses(u,'HEAL_REDUCTION').map(s=>s.mortalScaling?(r=>r>=.6?.4:r<=.4?.6:.4+(.6-r)/.2*.2)(u.maxHp>0?u.hp/u.maxHp:1):s.amount||0));return m.heal(u,v/Math.max(.05,1-Math.min(.95,cut)),u,{event:e,abilityId:2})},
  healing:u=>at(AP().E.heal,u,2)+AP().E.heal_bonus_ad*bad(u),
  danceStep(u){const s=S(u),z=s.dance,p=AP().E,T=now();while(z.k<z.ids.length&&T>=z.next-EPS){const t=units().find(v=>v.id===z.ids[z.k]);z.next+=p.interval;z.k++;if(!alive(t)||t.untargetable>0||dist(u,t)>p.radius+160)continue;if(strike(u,t,at(p.damage,u,2)+p.bonus_ad_ratio*bad(u),2,z.event,'dance')){this.ignite(u,t,p.gain);this.mend(u,this.healing(u)*(z.healed?p.heal_next:1)*(hero(t)||t.epic?1:p.heal_minor),z.event);z.healed=true;fx(u,{kind:'kiss',x0:u.x,y0:u.y,x:t.x,y:t.y,a:ang(u,t),life:.32})}}if(T>=z.until-EPS)s.dance=null},
  // ───── 朱羽焚 ─────
  aimPoint(u){const s=S(u),z=s.asc,r=AP().R;if(z.lock&&alive(z.lock)&&env.canTarget(u,z.lock)&&dist(u,z.lock)<=r.range)return{x:z.lock.x,y:z.lock.y};return dist(u,z.p)>r.range?polar(u,ang(u,z.p),r.range):z.p},
  launch(u,pt){const s=S(u),z=s.asc,r=AP().R;if(!z||!alive(u))return false;if(now()<z.rise-EPS){z.queued=pt?{x:pt.x,y:pt.y}:this.aimPoint(u);return true}const to=pt&&Number.isFinite(pt.x)?pt:this.aimPoint(u),a=dist(u,to)>1?ang(u,to):u.angle,d=Math.min(r.range,dist(u,to));s.asc=null;u.cd[3]=m.abilityCooldown(u,3);u.angle=a;s.dive={event:z.event,start:now()};m.sfx?.(u,'r3');
   if(!dash(u,polar(u,a,d),Math.max(.06,d/r.speed),3,{type:'LEAP',sweep:{width:r.width,event:z.event}})){s.dive=null;this.blast(u,z.event,1);}else fx(u,{kind:'comet',x:u.x,y:u.y,a,len:d,life:Math.max(.3,d/r.speed+.2)});return true},
  blast(u,e,scale,soul=false){const r=AP().R,R=soul?r.soul_radius:r.radius,edge=soul?r.soul_edge:r.edge,base=(at(r.damage,u,3)+r.bonus_ad_ratio*bad(u,3))*scale,c={x:u.x,y:u.y};S(u).glow=now()+.7;fx(u,{kind:'bloom',x:c.x,y:c.y,r:R,core:r.core,life:.7,soul});
   for(const t of foes(u,c,R)){const d=Math.max(0,dist(c,t)-(t.radius||20)),k=1-(1-edge)*Math.min(1,Math.max(0,d-r.core)/(R-r.core));if(!strike(u,t,base*k,3,e,soul?'soul':'bloom'))continue;this.ignite(u,t,1,true);if(!soul){const gap=dist(c,t);shove(u,t,ang(t,c),Math.min(r.pull,Math.max(0,gap-20)),r.pull_time)}}
   if(this.own(u))this.reload(u,true)},
  // ───── 朱魂返 ─────
  // 阵亡时如果大招可用，尸体上方留下一团火；5 秒内按 R 原地归来（真实阵亡：击杀和助攻照算）
  fresh(u){m.recalc(u);if(!(u.hp>0)&&learned(u,3)&&this.own(u)){S(u).ember={start:now(),until:now()+AP().R.soul_window,x:u.x,y:u.y,cast:null};K.zone(u,{kind:'ember',x:u.x,y:u.y})}},
  deadReady(u,i=3){const z=u?.hero==='anran'&&u.v22State?.ember;return!!z&&i===3&&!(u.hp>0)&&u.death>0&&!z.cast&&now()<=z.until+EPS&&!((u.cd?.[3]||0)>EPS)},
  // 复活提示（显示在“你已阵亡”上方）和人机的判断：附近敌人太多又没有队友时不原地归来
  deadNote(u){const z=u.v22State?.ember;if(!z)return'';if(z.cast)return`<b>朱魂返 · ${Math.max(0,z.cast.until-now()).toFixed(1)} 秒后原地归来</b><br>`;return this.deadReady(u)?`<b>按大招（R）原地归来（${Math.max(0,z.until-now()).toFixed(1)} 秒内）</b><br>`:''},
  deadThink(u){if(!this.deadReady(u))return;const z=u.v22State.ember;if(now()<z.start+.7)return;const near=units().filter(v=>v.type==='hero'&&alive(v)&&dist(v,z)<650),foesN=near.filter(v=>v.team!==u.team).length,pals=near.length-foesN;if(foesN<=pals+1||now()>z.until-.4&&foesN<=pals+2)this.rekindle(u)},
  rekindle(u){if(!this.deadReady(u))return false;const z=S(u).ember,r=AP().R,T=now();z.cast={start:T,until:T+r.soul_cast};z.event=m.event(u,3);u.death=Math.max(u.death,r.soul_cast+.5);m.sfx?.(u,'soul');core.emit('AbilityCommitted',u,u,{castId:z.event.castId,abilityId:3});return true},
  revive(u){const z=S(u).ember,r=AP().R;u.death=0;u.hp=1;m.clearTransient(u);u.x=z.x;u.y=z.y;u._life=(u._life||0)+1;delete u._killedLife;u.attackers={};u.hp=u.maxHp*r.soul_hp;u.mp=u.maxMana;core.settle(u);core.spatial.update(u);core.emit('UnitRespawned',u,u,{rekindled:true});u.cd[3]=m.abilityCooldown(u,3);S(u).reborn=now();this.blast(u,z.event,r.soul_scale,true)},
  worldTick(u){const s=u.v22State;if(s?.marks)this.burnStep(u);const z=u.hero==='anran'&&s?.ember;if(!z)return;if(!(u.death>0)){s.ember=null;s.zones=[];return}if(z.cast){u.death=Math.max(u.death,z.cast.until-now()+.1);if(now()>=z.cast.until-EPS)this.revive(u)}else if(now()>z.until){s.ember=null;s.zones=[]}},
  // ───── 施法 ─────
  validate(u,i){if(lent(u))return;const s=S(u);if(i===0&&(s.reloadUntil||this.wind(u)<=0)){if(u.player)env.toast('正在换扇');return false}if(i===1&&(this.charges(u)<1||s.rushReady>now()+EPS))return false},
  recast(u,i,pt){const s=S(u);if(i===3&&s.asc)return this.launch(u,pt&&!pt.auto?(pt.dragged?pt:pt.target||pt):null);
   // 两种扇法共用一把武器：上一次出手还没到 0.6 秒就先记下，到点马上扇出去
   if(i===0&&!lent(u)&&learned(u,0)&&!s.reloadUntil&&this.wind(u)>0&&!this.busy(u)&&!u.pendingCast&&u.attackCd>EPS&&u.attackCd<=AP().P.interval+EPS){s.fanNext={at:now(),p:pt?{x:pt.x,y:pt.y,target:pt.target,dragged:pt.dragged}:null};return true}if(i===3&&s.dive)return false},
  ready(u,i){const s=S(u);if(i===3&&s.asc)return Math.max(0,s.asc.rise-now());if(i===1&&!lent(u))return Math.max(0,(s.rushReady||0)-now(),this.charges(u)>=1?0:s.chargeLeft||0);if(i===0&&s.reloadUntil)return Math.max(0,s.reloadUntil-now())},
  cast(u,c,e){const s=S(u),T=now(),p=AP();
   if(c.i===0)this.fan(u,c,e);
   if(c.i===1){u.cd[1]=0;s.rushReady=T+p.W.lockout;s.charges=this.charges(u)-1;if(!(s.chargeLeft>0))s.chargeLeft=haste(u,1,p.W.cooldown[0]);s.rush={a:c.angle,start:T,until:T+p.W.duration,event:e};u.pendingAttack=null;if(!dash(u,polar(u,c.angle,p.W.start*p.W.duration),p.W.duration,1,{sweep:{width:p.W.width,event:e}}))s.rush=null;else fx(u,{kind:'trail',life:p.W.duration+.35})}
   if(c.i===2){const list=foes(u,u,p.E.radius).filter(t=>hero(t)||t.type==='minion'||t.type==='monster').sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(u,a)-dist(u,b)).slice(0,p.E.targets),time=p.E.duration+p.E.extend*Math.max(0,list.length-1);s.dance={start:T,until:T+time,ids:list.map(t=>t.id),k:0,next:T+.08,event:e};u.pendingAttack=null;for(const type of['UNTARGETABLE','DAMAGE_IMMUNITY','CC_IMMUNITY'])core.apply(u,type,time,u,{abilityId:2,tenacity:false,uniqueKey:'anran-e-'+type});fx(u,{kind:'dance',x:u.x,y:u.y,r:p.E.radius,life:time})}
   if(c.i===3){u.cd[3]=0;const q={x:c.p.x,y:c.p.y};s.asc={start:T,rise:T+p.R.rise,until:T+p.R.rise+p.R.aim,p:q,event:e,lock:u.player?null:hero(c.p.target)?c.p.target:nearest(u,q,260,true)||null};u.pendingAttack=null;m.sfx?.(u,'rise')}},
  interrupt(u){const s=u.v22State;if(s?.asc&&locked(u)){s.asc=null;u.cd[3]=m.abilityCooldown(u,3);fx(u,{kind:'puffout',x:u.x,y:u.y,life:.4});if(u.player)env.toast('朱羽焚被打断')}},
  arrived(u,moved){const s=S(u);if(moved.abilityId===3&&s.dive){const z=s.dive;s.dive=null;s.sweep=null;this.blast(u,z.event,1)}else if(moved.abilityId===1)s.rush=null},
  canMove(u){const s=S(u);return!s.dive},
  moveWhileCasting:u=>u.pendingCast?.i<=1,
  moveScale:u=>u.v22State?.dance?AP().E.drift:1,
  // Normal marksman attack cadence, including level, item and rune bonuses.
  tick(u,dt){const s=S(u),T=now(),p=AP();
   if(s.asc){const z=s.asc,drag=u.player&&m.manualUltAim?.(u);if(drag)z.p={x:drag.x,y:drag.y};const q=this.aimPoint(u);if(dist(u,q)>4)u.angle=ang(u,q);if(z.queued&&T>=z.rise-EPS)this.launch(u,z.queued);else if(T>=z.until-EPS)this.launch(u,null)}
   if(!this.own(u))return;
   if(s.fanNext){if(T>s.fanNext.at+p.P.interval+.1||this.busy(u)||locked(u)||s.reloadUntil)s.fanNext=null;else if(!(u.attackCd>EPS)&&!u.pendingAttack&&!(u.castWindup>0)){const z=s.fanNext;s.fanNext=null;const q=alive(z.p?.target)&&!z.p.dragged?{x:z.p.target.x,y:z.p.target.y,target:z.p.target}:z.p;m.requestCast(u,0,q,{buffer:false})}}
   if(s.rush)this.rushStep(u,dt);
   if(s.dance)this.danceStep(u);
   if(this.charges(u)<p.W.charges){s.chargeLeft=(s.chargeLeft??haste(u,1,p.W.cooldown[0]))-dt;if(s.chargeLeft<=EPS){s.charges=this.charges(u)+1;if(s.charges>=p.W.charges){s.charges=undefined;s.chargeLeft=0}else s.chargeLeft+=haste(u,1,p.W.cooldown[0])}}
   if(s.reloadUntil&&T>=s.reloadUntil-EPS){this.reload(u,true);core.emit('ReloadCompleted',u,u,{})}
   if(!s.reloadUntil&&(this.ammo(u)<=0||this.wind(u)<=0||(s.ammo!==undefined||s.wind!==undefined)&&T-(s.used||0)>p.P.idle)&&!u.pendingAttack)this.reload(u)},
  restore(u){const s=S(u);this.reload(u,true);s.charges=undefined;s.chargeLeft=0;s.rushReady=0;s.ember=null;s.zones=[]},
  dangers(v,add){const s=S(v),r=AP().R;if(s.asc){const q=this.aimPoint(v);add({key:'anran-r',x:q.x,y:q.y,r:r.radius*.6,at:Math.max(now()+.2,s.asc.rise)+dist(v,q)/r.speed,big:1})}if(s.dive&&v.displacement){const q=v.displacement.to;add({key:'anran-r',x:q.x,y:q.y,r:r.radius*.6,at:v.displacement.endTime,big:1})}},
  recastR:u=>!!S(u).asc,window:u=>S(u).asc,ult(u){const s=S(u);return!!(s.asc||s.dive||s.glow>now()||(u.hero!=='anran'||lent(u))&&s.marks&&Object.keys(s.marks).length)},
  hooks:{effectiveAS:u=>u.attackSpeed,attackProfile:()=>({windup:AP().P.windup,recovery:AP().P.recovery,projectileSpeed:AP().P.speed,fixedTiming:true}),
   // 每次两片扇刃，各算一半：一半伤害、一半攻击特效，各自积累点燃进度
   attackRelease(u,t,p){if(lent(u))return;const s=S(u),q=AP().P,a=ang(u,t);s.ammo=this_(u)-q.shots;s.used=now();s.volley=(s.volley||0)+1;for(let k=0;k<q.shots;k++){const side=k?1:-1,e=k?m.event(u,'attack'):p.event;m.spawnProjectile({x:u.x+Math.cos(a)*14-Math.sin(a)*side*13,y:u.y+Math.sin(a)*14+Math.cos(a)*side*13,target:t,source:u,event:e,basic:{...p,event:e,damage:p.damage/q.shots,hitIndex:'fan'+k,impacted:false,runeEvery:q.shots},speed:q.speed,radius:5,color:'#ffcf7a',v22:'blade-fan',side,distance:0,life:Infinity,blockable:true,ignoreWalls:true,hits:new Set})}return true}}
 };
 const this_=u=>A.ammo(u);
 // 世界时钟：燃烧和归来在安燃阵亡期间也要推进
 const areas=m.tickAreas;m.tickAreas=dt=>{areas(dt);for(const u of units())if(u.type==='hero'){if(u.hero==='anran')S(u);if(u.v22State&&(u.v22State.marks||u.v22State.ember))A.worldTick(u)}};
 // 阵亡时的 R：引擎不接受死人施法，这里单独放行
 const request=m.requestCast;m.requestCast=(u,i,p,o)=>u?.hero==='anran'&&i===3&&u.death>0?env.state()==='playing'&&A.rekindle(u):request(u,i,p,o);
}});
})();
