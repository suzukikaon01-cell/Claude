'use strict';
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
let count=0;
function play(name,f,hero='hajimi',enemy='ashe'){
 const h=make(),{a,C}=h,u=a.reset(hero),m=a.m,o=C.world/2;
 Object.assign(u,{x:o,y:o,level:11,skillRanks:[5,5,5,2]});m.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;u.hpRegen=0;u.crit=0;
 const add=(x,y=0,id=enemy)=>Object.assign(a.enemy(id,o+x,o+y),{maxHp:4000,hp:4000,armor:0,stun:0,skillTimer:9999,hpRegen:0});
 const t=add(150),step=s=>h.step(s,1/60),go=(i,target=t)=>a.cast(u,i,target);
 f({a,C,m,u,t,o,add,step,go,h});assert.equal(m.core.stats().observerErrors,0);
 console.log('PASS',++count,name)
}
play('Q compares fractions before damage, cone excludes rear, cleanse stops fear',({m,u,t,add,step,go})=>{
 u.hp=u.maxHp*.75;t.hp=2850;const equal=add(145,45),high=add(140,-40),rear=add(-100);
 equal.hp=3000;high.hp=3020;rear.hp=400;
 assert(go(0));step(.15);assert(t.fear>0&&t.stun>0);assert(equal.fear&&!high.fear);assert(high.hp<3000);assert.equal(rear.hp,400);
 const x=t.x;step(.5);assert(Math.abs(t.x-x-78.25*.5)<.01);assert.equal(equal.slowAmount,.9);assert(!high.slow);m.core.cleanse(t);assert(!t.fear&&!t.stun&&!t.slow)
});
for(const rank of [1,2,3,4,5])play('Q fear 1.75 seconds at rank '+rank,({u,t,go,step,m})=>{
 u.skillRanks[0]=rank;t.hp=2000;assert(go(0));step(.2);
 const slow=m.core.statuses(t,'SLOW')[0];assert.equal(slow.amount,.9);assert.equal(slow.duration,1.75);
 assert.equal(u.skills[0].cd[rank-1],15-rank);
 const f=m.core.statuses(t,'FEAR')[0];assert(f);assert(Math.abs(f.endTime-f.startTime-1.75)<.0001);
 step(1.58);assert(t.fear>0);step(.1);assert(!t.fear)
});
play('W healing requires a rank, restarts after damage, active expires',({m,u,t,step,go})=>{
 t.stun=999;u.skillRanks[1]=0;u.hp-=500;const before=u.hp;step(4.6);assert.equal(u.hp,before);
 u.skillRanks[1]=5;step(.1);assert(u.hp>before);m.deal(u,5,t,'true');const hurt=u.hp;
 step(3.8);assert.equal(u.hp,hurt);step(.35);assert(u.hp>hurt);
 const as=u.attackSpeed;assert(go(1,u));assert(u.shield>0&&u.attackSpeed>as);step(4.1);assert.equal(u.attackSpeed,as);assert(!u.shield)
});
play('P requires three attacks on the same victim and adds exactly two hits',({m,u,t,add,o,step})=>{
 const v=add(75);t.x=o+72;t.stun=v.stun=999;
 for(const target of [v,t,t,t]){u.attackCd=0;assert(m.attack(u,target));step(.76)}
 const dmg=m.core.history().filter(e=>e.type==='DamageApplied'&&e.sourceId===u.id);
 assert.equal(dmg.length,6);assert.equal(dmg.filter(x=>x.basic).length,4);assert.deepEqual(Array.from(dmg.slice(-2),x=>x.hitIndex),['paw0','paw1'])
});
play('E lands at aimed point with one area hit and slow',({u,t,go,step,o})=>{
 const x=t.x;assert(go(2,{x:o+200,y:o,dragged:true}));step(.2);assert.equal(t.hp,4000);step(.25);
 assert(u.x>x&&t.hp<4000&&t.slow>0)
});
play('R face, pull, automatic mutual attacks, exact release',({m,u,t,step,go,o,a})=>{
 t.x=o+600;assert(!go(3));assert.equal(u.cd[3],0);t.x=o+500;const as=u.attackSpeed;assert(go(3));assert.equal(u.duel.phase,'jump');assert(u.taunt>0&&t.taunt>0);
 assert(u.shield>0&&u.attackSpeed>as);assert.equal(u.cd[1],0);assert(!m.attack(u,t));assert(!go(2));
 t.skillRanks[0]=1;assert(!a.cast(t,0,u));step(.12);assert(u.x>o&&u.x<o+500);assert(!go(0));step(.16);assert.equal(u.duel.phase,'face');assert(Math.abs(t.x-u.x)<100);step(1.2);assert.equal(t.hp,4000);assert.equal(t.x,o+500);step(.08);
 assert.equal(u.duel.phase,'fight');assert(!go(1,u));assert(t.x<o+500&&Math.abs(u.x-t.x)<80);
 step(2.65);assert(u.duel);const dmg=m.core.history().filter(e=>e.type==='DamageApplied'&&e.basic);
 assert(dmg.some(e=>e.sourceId===u.id)&&dmg.some(e=>e.sourceId===t.id));step(.08);assert(!u.duel&&!t.duel&&!u.taunt&&!t.taunt);assert(go(0))
});
play('R jumps both survivors apart after the entire 2.75s, then hands movement back',({u,t,m,go,step})=>{
 assert(go(3));step(4.23);
 const x=u.x,y=t.x;assert(u.duel&&t.duel&&!u.displacement&&!t.displacement);
 step(.08);
 for(const v of [u,t]){
  assert(!v.duel&&!v.taunt);assert.equal(v.displacement?.type,'LEAP');
  assert.equal(v.displacement.abilityId,'duelExit')
 }
 assert(u.x<x&&t.x>y);
 // 落地后才解除测试目标的晕眩，避免人机立刻迈出一步。硬控不能取消分离动作。
 t.stun=.8;step(.26);
 assert(Math.abs(u.x-x+150)<.01&&Math.abs(t.x-y-150)<.01);
 for(const v of [u,t])assert(!v.displacement&&!v.committedDash);
 assert(m.core.canMove(u)&&!m.core.canMove(t));step(.6);assert(m.core.canMove(t))
});
play('R retreat stops at the first wall while the other survivor jumps the full distance',({u,t,C,go,step})=>{
 assert(go(3));step(4.2);
 const x=u.x,y=t.x,wall=x-104;
 C.map.queryWalls=()=>[wall];C.map.wallContains=(w,px,py,r)=>Math.abs(px-w)<r+5;
 step(.12);
 assert(u.displacement.to.x>wall+22&&u.displacement.to.x<x-10);
 assert.equal(t.displacement.to.x,y+150);
 step(.25);assert(u.x>wall+22&&!u.displacement)
});
play('R automatic W does not consume or double a shield, late Q denies attacks until fear expires',({u,t,m,go,step})=>{
 t.hp=2000;assert(go(3));const amount=u.shield;step(.3);assert(go(1,u));assert.equal(u.shield,amount);
 step(.8);assert(go(0));step(.7);assert(t.fear>0&&!t.pendingAttack&&!t.attackCd);step(1.35);assert(!t.fear&&t.attackCd>0)
});
play('R ignores third-party damage, control, healing, shields, targeting and returns on death',({m,u,t,a,go,step,add})=>{
 const v=add(70);t.hp=3000;assert(go(3));assert(!a.canBeTarget(u,v));assert(!m.attack(v,u));
 assert(!m.deal(u,1000,v,'true'));assert(!m.deal(v,100,u,'true'));assert(!m.control(u,'stun',5,v));m.heal(t,400,v);m.shield(t,100,5,v);
 assert(!t.shield&&t.hp===3000);step(1.55);m.deal(t,40000,u,'true');step(.1);
 assert(!u.duel&&!t.duel);assert(!u.displacement&&!t.displacement);assert(a.canBeTarget(u,v));assert(go(0,v))
});
play('R target with hard CC cannot attack, caster can',({m,u,t,go,step})=>{
 m.control(t,'stun',5,u);assert(go(3));step(3.8);assert(t.hp<4000);
 assert(!m.core.history().some(e=>e.type==='AttackStarted'&&e.sourceId===t.id))
});
play('R without enemy hero or with CC immunity fails before spending cooldown',({t,u,m,go})=>{
 m.core.apply(t,'CC_IMMUNITY',5,t);assert(!go(3));t.type='minion';assert(!go(3));assert.equal(u.cd[3],0);assert(!u.duel)
});
play('Borrowed R runs and releases the borrowed skill',({u,t,go,step})=>{
 assert(go(3));step(.68);assert.equal(u.skills[3].stolenFrom,'hajimi');assert(go(3));step(.5);assert(u.duel&&t.duel);step(4);assert(!u.duel&&!t.duel);assert.equal(u.skills[3].name,'窃魂枷锁')
},'chainbreaker','hajimi');

for(const id of ['ashe','ana'])play('R multiplier and real attack intervals for both heroes vs '+id,({m,u,t,go,step})=>{
 const near=(a,b)=>assert(Math.abs(a-b)<.0001,[a,b].join(' / '));
 assert(go(3));step(.4);const speeds=[m.effectiveAS(u),m.effectiveAS(t)];
 step(1.2);
 for(const [j,v] of [u,t].entries()){
  near(m.effectiveAS(v),speeds[j]*1.5);
  near(v.attackTimeline.interval,1/(speeds[j]*1.5))
 }
 step(2.67);assert(!u.duel&&!t.duel);near(m.effectiveAS(t),speeds[1])
},'hajimi',id);
play('W heals once on a basic hit and P snapshots bonus AD and victim health',({u,t,m,go,step,o})=>{
 t.x=o+70;t.stun=999;u.hp-=600;assert(go(1,u));step(.1);
 u.hpRegen=0;const heals=()=>m.core.history().filter(e=>e.type==='HealingApplied'&&Math.abs(e.amount-u.maxHp*.02)<.01).length;u.attack=u.baseAttack+100;
 assert(m.attack(u,t));step(.45);assert.equal(heals(),1);
 for(let i=0;i<2;i++){u.attackCd=0;assert(m.attack(u,t));step(.25)}
 const f=u.v22State.flurry;assert(Math.abs(f.value-u.attack*.2-60)<.01);step(.42);
 assert.equal(heals(),3)
});
play('R only protects caster against non-true damage',({u,t,m,go,step})=>{
 assert(go(3));step(.4);u.shields=[];u.shield=0;u.armor=0;
 const hp=u.hp;assert.equal(t.duel.reduction,0);
 m.deal(u,100,t,'physical');assert(Math.abs(hp-u.hp-75)<.01);
 m.deal(u,100,t,'true');assert(Math.abs(hp-u.hp-175)<.01)
});
