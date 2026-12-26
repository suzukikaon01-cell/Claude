// Verify the input buffer against real combat ticks, not just skill descriptions.
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
let count=0;
function test(label,run){run();count++;console.log('PASS',label)}
function setup(hero='lux'){
 const h=make(),p=h.reset(hero),a=h.a,c=a.m.core,t=a.enemy('garen',p.x+130,p.y);
 for(let i=0;i<4;i++)h.ready(p,i);
 t.hp=t.maxHp=100000;t.armor=t.mr=0;
 return {h,p,a,c,t,aim:{x:t.x,y:t.y,dragged:true}};
}
test('every hero: two slots, repeated taps update aim, attack never displaces a skill',()=>{
 const h=make(),c=h.a.m.core;
 for(const id of Object.keys(h.C.heroes)){
  const p=h.reset(id),push=(index,x)=>c.buffer(p,{kind:'ability',index,combo:true,point:{x}},.3);
  assert(push(0,1));assert(push(1,2));assert(push(1,3));assert(push(0,4));
  assert(!c.buffer(p,{kind:'attack'},.5),id);assert.equal(p.queuedSkillMask,33);
  const result=[];for(let i=0;i<3;i++)c.drain(p,v=>{result.push(v.point.x);return true});
  assert.deepEqual(result,[4,3],id);assert.equal(p.queuedSkillMask,0);
 }
});
test('Q → E → W: no early cast, no double cost and no interruption by attack hold',()=>{
 const {h,p,a,t,aim}=setup();const mp=p.mp;
 for(const i of [0,2,1,1])assert(a.cast(p,i,aim));
 for(let i=0;i<15;i++){assert(!a.attack(p,t));h.step(.01)}
 assert.equal(p.pendingCast.i,0);assert.equal(p.queuedSkillMask,36);
 h.step(.15);assert.equal(p.pendingCast.i,2);assert.equal(p.queuedSkillMask,2);
 h.step(.30);assert(p.cd.slice(0,3).every(v=>v>0));assert.equal(p.queuedSkillMask,0);
 assert(mp-p.mp>0&&mp-p.mp<=p.skills.slice(0,3).reduce((v,s)=>v+(s.mana[0]??s.mana),0)+.01);
});
test('tap retargets when the first victim dies before attack release',()=>{
 const {h,p,a,t}=setup(),alt=a.enemy('ashe',p.x,p.y+125);
 assert(a.attack(p,alt));assert(a.cast(p,0,{x:t.x,y:t.y,target:t,auto:true}));
 t.hp=0;h.step(.28);assert.equal(p.pendingCast.i,0);
 assert.equal(p.pendingCast.p.target?.id,alt.id);assert.equal(p.attackRecovery,0);
});
test('drag preserves direction as the caster moves, ground cast retains its destination',()=>{
 for(const i of [0,2]){const {h,p,a,aim}=setup();p.castRecovery=.09;assert(a.cast(p,i,aim));
  p.y+=60;h.step(.11);assert.equal(p.pendingCast.p.y,i===0?p.y:aim.y)}
});
test('short pre-input near cooldown does not bypass the cooldown',()=>{
 const {h,p,a,aim}=setup();p.cd[0]=.6;assert(!a.cast(p,0,aim));p.cd[0]=.4;assert(a.cast(p,0,aim));h.a.m.core.cancelInput?.(p);p.cd[0]=.19;
 assert(a.cast(p,0,aim));h.step(.13);assert(!p.pendingCast);h.step(.09);assert.equal(p.pendingCast.i,0);
});
test('silence, stun, recall, death, old life and expiry discard input',()=>{
 for(const key of ['silence','stun','recall','hp','_life','expired']){
  const {h,p,a,c,aim}=setup();p.castRecovery=.11;assert(a.cast(p,0,aim));
  if(key==='expired')a.clock(a.time+1);else p[key]=key==='hp'?0:(p[key]||0)+1;
  a.m.drainInput(p);assert(!c.awaitingAbility(p),key);assert.equal(p.queuedSkillMask,0,key);
 }
});
test('manual unit lock never redirects to a new life',()=>{
 const {p,a,t}=setup('zero');p.castRecovery=.1;assert(a.cast(p,0,{x:t.x,y:t.y,target:t,dragged:true}));
 t._life=(t._life||0)+1;p.castRecovery=0;a.m.drainInput(p);
 assert(!p.pendingCast&&p.cd[0]===0&&p.queuedSkillMask===0);
});
test('blade speed is 30/40/50% for each actual cast',()=>{
 for(const rank of [1,2,3]){const {p,a,h,c}=setup('genji');h.ready(p,3,rank);assert(a.cast(p,3,p));h.step(.7);
  assert.equal(c.statuses(p).find(s=>s.uniqueKey==='genji-r').amount,[0,.3,.4,.5][rank]);}
});
test('100 AD basic attack: three separate 35 hits. Q5 +100 bonus AD: 150, 90, 60',()=>{
 for(const q of [false,true]){const {p,a,h,c,t}=setup('genji');const ev=[];
  h.ready(p,0,5);p.attack=q?p.baseAttack+100:100;p.crit=0;t.x=p.x+100;
  c.on('DamageApplied',e=>{if(e.sourceId===p.id&&e.targetId===t.id&&!e.itemEffect)ev.push(Math.round(e.rawAmount))});
  assert(q?a.cast(p,0,{x:t.x,y:t.y}):a.attack(p,t));h.step(.95);
  assert.deepEqual(ev,q?[150,90,60]:[35,35,35]);
 }
});
console.log(count+' combo and projectile checks passed');
