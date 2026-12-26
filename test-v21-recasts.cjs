// Regression tests for the combat clock, target lockout and state-derived second casts.
const make=require('./test-harness.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
const svg=fs.readFileSync('dist/assets/ultimates.svg','utf8');
function fixture(id='garen',distance=145){
 const h=make(),{a,step}=h,u=h.reset('chainbreaker'),m=a.m,t=a.enemy(id,u.x+distance,u.y);
 t.hp=t.maxHp=1e5;u.skillRanks.fill(1);
 return {h,a,u,t,m,step,K:m.chainbreaker,panel:(i,time=a.time)=>h.env.RecastPanel.read(u,i,time,m,a.shots)}
}
function drawing(){
 const log=[];
 const ctx=new Proxy({globalAlpha:1},{get:(o,k)=>o[k]??((...params)=>{log.push([k,...params]);return {addColorStop(){}}})});
 return {ctx,log}
}
{
 const {h,u,K}=fixture();
 for(const [haste,until,duration] of [[0,0,170],[50,0,170/1.5],[100,0,85],[250,0,85],[0,10,153],[250,10,85]]){
  u.abilityHaste=haste;u.blueBuffUntil=until;h.close(K.lockDuration(u,'garen'),duration)
 }
 u.skillRanks[3]=3;h.close(K.lockDuration(u,'garen'),55)
}
{
 const {h,a,u,t,m,K,step}=fixture();u.items=['RECOIL_ARC'];a.recalc(u);u.blueBuffUntil=5;
 assert.equal(u.abilityHaste,20);assert(a.cast(u,3,t));step(.4);
 const at=m.core.history().find(e=>e.type==='UltimateStolen').time,end=u.chainState.lockout[t.id];
 h.close(end-at,127.5);u.items=[];a.recalc(u);a.clock(end-.1);step(.01);
 assert(!K.canSteal(u,t));const {ctx,log}=drawing();K.aim(ctx,u,3,{x:t.x,y:t.y,dragged:true});
 assert(log.some(([kind,s])=>kind==='fillText'&&s.includes('1 秒内不能再夺取')));
 assert(!a.cast(u,3,t));a.clock(end);assert(K.canSteal(u,t));assert(a.cast(u,3,t))
}
console.log('PASS per-target haste, blue buff, 100% floor, countdown and expiry');
{
 const {a,u,t,m,step}=fixture();const x=u.x;
 assert(a.cast(u,0,t));
 for(const dt of [.1,.15,.13]){ // Q 无前摇：锁链飞行 0.4 秒内不能移动或施放其他技能
  step(dt);assert(!m.core.canMove(u));a.move(u,{x:x+140,y:u.y},.1);assert.equal(u.x,x);
  for(const i of [1,2,3])assert(!a.cast(u,i,t))
 }
 step(.07);assert(u.chainState.q[0].landed);assert(m.core.canMove(u));assert(a.cast(u,2,t))
}
{
 const {a,u,t}=fixture('chainbreaker');t.hp=1;
 const other=a.enemy('lux',u.x+225,u.y);assert.equal(a.autoAim(3).target,other);
 assert(!a.cast(u,3,t));assert(a.cast(u,3,other))
}
for(const scenario of ['success','miss','escape','stun','root','suppression','knockback','stunInFlight','qInFlight','Q','W','R','borrowedR','death','deathInFlight']){
 const {h,a,u,t,m,step,panel}=fixture('lux',scenario==='miss'?581:580);
 Object.assign(t,{stun:0,ai:false,player:true,dest:null,attackCd:99,root:3});
 if(scenario==='borrowedR'){
  const caster=a.enemy('herrscher_of_the_void',u.x,u.y+200);assert(a.cast(u,3,caster));step(.65);
  assert.equal(u.chainState.stolen.hero,'herrscher_of_the_void')
 }
 const launches=()=>m.core.history().filter(e=>e.targetId===t.id&&e.type==='StatusApplied'&&e.status==='AIRBORNE');
 h.release(u,2,t);step(.29);const e=panel(2);
 assert.equal(e.icon,'chainThrow');assert(e.fraction>.9&&e.fraction<1);
 assert(a.cast(u,2,t));step(.3);assert(!panel(2)); // E2 起手 0.25 秒

 if(scenario==='stunInFlight')m.control(u,'stun',1,t);
 if(scenario==='qInFlight')assert(a.cast(u,0,t));
 if(scenario==='deathInFlight'){
  m.deal(u,1e5,t,'true');step(.8);assert(u.death>0&&!u.chainState.eChain&&!u.committedDash);
  assert.equal(t.hp,1e5);assert.equal(launches().length,0);continue
 }
 step(.29);assert(!t.airborne);
 if(scenario==='miss'){assert(!t.stun&&!u.displacement);continue}
 assert(t.stun>.45&&t.stun<=.5&&u.committedDash,scenario); // E2 眩晕 0.5 秒
 const start=u.committedDash.startTime;
 if(['stun','root','suppression'].includes(scenario))m.control(u,scenario,1,t);
 if(scenario==='knockback')assert(!m.core.startDisplacement(u,{x:u.x-250,y:u.y},{type:'KNOCKBACK',source:t}));
 if(scenario==='escape')t.y+=450;
 if(scenario==='death')m.deal(u,1e5,t,'true');
 if(scenario==='Q')assert(a.cast(u,0,t));
 if(scenario==='R'||scenario==='borrowedR')assert(a.cast(u,3,t));
 if(scenario==='W'){step(.1);assert(a.cast(u,1,t));step(.1)}else step(.2);
 assert(!u.committedDash,scenario);
 const contact=!['death','escape'].includes(scenario);
 assert(!(t.stun>.32),'stun left '+t.stun);assert.equal(!!t.airborne,contact,scenario);
 if(contact){
  assert(t.airborne>.45&&t.airborne<=.5); // 到达时击飞 0.5 秒
  assert(Math.hypot(u.x-t.x,u.y-t.y)<50,scenario);
  h.close(launches()[0].time-start,.2,1/120+1e-6)
 }
 if(scenario==='stun')assert(u.stun>0,'stun must remain after arriving');
 if(scenario==='Q')assert(!m.core.canMove(u)&&!u.chainState.q[0].landed);
 if(scenario==='borrowedR')assert(u.hovState.judgement);
 step(.55);assert(!t.airborne);if(scenario==='R')assert.equal(u.chainState.stolen.hero,'lux');assert.equal(launches().length,Number(contact),scenario);
 if(scenario==='W')assert(m.core.history().some(e=>e.hitIndex==='w'&&e.type==='DamageApplied'));
 if(scenario==='Q')assert(m.core.canMove(u));
 assert.equal(m.core.history().filter(e=>e.type==='DamageApplied'&&e.hitIndex==='e'&&e.targetId===t.id).length,1)
}
console.log('PASS E2 survives Q/W/R, borrowed R and CC in flight and in transit, stops on death, 1 hit and 1 launch on contact');
console.log('PASS Q lock, mirror selection, E2 at 425 / 426, stun before pull and airborne on contact only');
{
 const {h,a,u,t,step}=fixture('zarya',360),{ctx,log}=drawing();
 assert(a.cast(u,3,t));step(.65);assert(a.cast(u,3,t));step(.30);
 const orb=a.shots.find(p=>p.v11Ground==='zarya-r');
 assert(orb&&!u.chainState.borrow);h.env.drawCombatProjectile(ctx,orb,1);
 assert(log.some(([k])=>k==='arc'));log.length=0;step(.45);
 assert(u.v11Gravity);h.env.ZaryaFxV20.draw(ctx,u,[u],a.time);assert(log.some(([k])=>k==='arc'));
 step(3);log.length=0;h.env.ZaryaFxV20.draw(ctx,u,[u],a.time);assert.equal(log.length,0)
}
{
 const {h,a,u,t,step,panel}=fixture('khazix');
 assert(a.cast(u,3,t));step(.65);assert(a.cast(u,3,t));step(.3);
 assert.equal(panel(3).icon,'cloak');assert(panel(3).fraction>panel(3,a.time+2).fraction);
 assert(!panel(3,a.time+11))
}
{
 const {h,m}=fixture();
 function check(id,i,fields,icon){
  const u=h.reset(id);Object.assign(u,fields);
  const read=t=>h.env.RecastPanel.read(u,i,t,m,[]);
  const b=read(1.1);assert.equal(b?.icon,icon,id);assert(svg.includes('id="phase-'+icon+'"'));
  assert(b.fraction>0&&b.fraction<=1);assert(b.label&&!b.label.includes('NaN'));
  assert(!read(100));u.hp=0;assert(!read(1.1))
 }
 check('lux',2,{luxEZone:{start:1,until:6}},'burst');
 check('garen',2,{spin:3,spinStart:1},'halt');
 check('dva',2,{v11State:{boost:{started:1,until:4}}},'brake');
 check('yasuo',0,{championState:{qStacks:2,qExpires:7,qStarted:1}},'wind');
 check('darius',3,{v9State:{rFreeUntil:5}},'execute');
 check('cassidy',3,{cassidyState:{dead:{start:1,until:6}}},'cancel');
 check('longsword_hunter',3,{longswordState:{action:{kind:'IAI_STANCE',started:1,endAt:5}}},'draw');
 check('great_sword',0,{greatswordState:{combo:{nextStage:2,start:1,until:3}}},'heavy');
 check('great_sword',0,{greatswordState:{combo:{nextStage:3,start:1,until:3}}},'heavy3');
 check('great_sword',0,{greatswordState:{crossUntil:1.5}},'cross');
 check('great_sword',1,{greatswordState:{offset:{start:1,readyAt:1.65}}},'sweep');
 check('great_sword',2,{greatswordState:{guard:{start:1,end:2.1}}},'fist');
 check('great_sword',3,{greatswordState:{r:{phase:'slam',slamAt:1,chargeAt:1.8}}},'heavy3');
 check('anvil',3,{anvilState:{flight:{start:1,land:2}}},'land');
 check('zero',0,{zeroOverlimitUntil:2},'spark')
}
console.log('PASS borrowed gravity and native / borrowed recast icons, clock and cleanup');
