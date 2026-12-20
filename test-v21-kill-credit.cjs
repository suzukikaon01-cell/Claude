// Check the complete lethal / rewards pipeline, including the 10 s boundary.
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
function match(){
 const h=make(),{a,C}=h,u=h.reset('zero'),t=a.enemy('garen',u.x+120,u.y),v=a.enemy('lux',u.x+160,u.y,u.team);
 const hit=(attacker,n=10,meta={})=>a.m.deal(t,n,attacker,'true',meta);
 function finish(type,team=u.team){
  const src=type==='fountain'?null:{type,team,id:90000,name:type};
  hit(src,1e5,type==='fountain'?{mapDamage:true,delayed:true,fountain:true}:{});
  assert(t.death>0);assert.equal(t.d,1);
  const events=a.m.core.history().filter(e=>e.targetId===t.id),kills=events.filter(e=>e.type==='UnitKilled');
  assert.equal(kills.length,1);assert.equal(kills[0].finisherType,type);
  assert.equal(events.filter(e=>e.type==='DamageApplied').at(-1).sourceId,src?.id??null);
  return kills[0].sourceId
 }
 return {h,a,C,u,t,v,hit,finish}
}
for(const type of ['tower','minion','fountain']){
 const {a,C,u,t,v,hit,finish}=match(),gold=v.gold;
 hit(u);hit(v); // Equal timestamps, the second hero gets credit.
 a.clock(2);
 assert.equal(finish(type),v.id);assert.equal(v.k,1);assert.equal(v.a,0);
 assert.equal(u.a,1);assert.equal(u.k,0);
 assert.equal(v.gold,gold+C.bounty.initial+C.firstBloodBonus);assert.equal(v.xp,C.heroKillExperience*C.experienceMultiplier);
 const events=a.m.core.history().filter(e=>e.type==='ChampionTakedown'&&e.targetId===t.id);
 assert.equal(events.filter(e=>e.kind==='kill').length,1);
 assert.equal(events.filter(e=>e.kind==='assist').length,1);
 console.log('PASS',type,'last hero + first blood / XP / assist, no double rewards')
}
{
 const {a,u,v,hit,finish}=match();
 hit(v);hit(u);a.clock(10);u.hp=0;u.death=5;
 assert.equal(finish('tower'),u.id);assert.equal(u.k,1);assert.equal(u.a,0)
}
{
 const {a,u,hit,finish}=match();hit(u);a.clock(10.01);assert.notEqual(finish('minion'),u.id);assert.equal(u.k,0)
}
{
 const {a,u,v,t,hit,finish}=match();hit(u);a.clock(1);a.m.shield(t,30,4,t);hit(v,5);
 assert.equal(finish('tower'),u.id)
}
{
 const {u,v,hit}=match();hit(u);hit(v,1e5);assert.equal(v.k,1);assert.equal(u.k,0);assert.equal(u.a,1)
}
{
 const {u,hit,finish}=match();hit(u);assert.notEqual(finish('monster',2),u.id);assert.equal(u.k,0)
}
{
 const {u,t,hit,finish}=match();hit(u);t._life=(t._life||0)+1;assert.notEqual(finish('fountain'),u.id);assert.equal(u.k,0)
}
{
 const {u,finish}=match();assert.equal(finish('fountain'),null);assert.equal(u.k,0)
}
console.log('PASS 10s inclusive, expiry, shield, direct kill, neutral, new life and unassisted execution');
