// Real SR simulation. Skip to spawn boundaries, but use the normal combat and AI event pipeline.
const assert=require('node:assert/strict');
const h=require('./test-harness.cjs')(),a=h.a,j=a.jungle;
let p,n=0;
function test(name,fn,full=false){
 p=h.reset('garen',full);
 fn();console.log('PASS V26 field',++n,name);
}
const tick=t=>{a.clock(t);j.tick(.01)};
const live=id=>a.units.filter(v=>v.monsterId===id&&v.hp>0&&!v.summoned);
const kill=v=>a.m.deal(v,100000,p,'true');
const near=(x,y)=>assert.ok(Math.abs(x-y)<.001,x+' vs '+y);
const camp=id=>j.camps().find(c=>c.campId===id);
test('camp thresholds, normal payout and buff respawn',()=>{
 tick(54.99);assert.equal(live('BLUE_SENTINEL').length,0);
 tick(55);assert.equal(live('BLUE_SENTINEL').length,2);assert.equal(live('GROMP').length,0);
 const g=p.gold;p.role='mid';kill(live('BLUE_SENTINEL')[0]);near(p.gold-g,90);near(p.xp,95);
 tick(67);assert.equal(live('GROMP').length,2);kill(live('GROMP')[0]);
 tick(201.99);assert.equal(live('GROMP').length,1);tick(202);assert.equal(live('GROMP').length,2);
 tick(354.99);assert.equal(live('BLUE_SENTINEL').length,1);tick(355);assert.equal(live('BLUE_SENTINEL').length,2);
});
test('first large camp awards one jungler bonus only',()=>{
 p.role='jungle';tick(55);kill(live('BLUE_SENTINEL')[0]);assert.equal(p.jungleFirstKill,true);
 assert.equal(p.level,2);near(p.xp,95+80+150-120);
 kill(live('RED_BRAMBLEBACK')[0]);assert.equal(p.level,3);near(p.xp,205+95+80-240);
});
test('split krugs retain their camp level and orphaned small monsters despawn without rewards',()=>{
 tick(67);const t=live('ANCIENT_KRUG')[0];p.level=8;kill(t);
 const children=live('MINI_KRUG');assert.equal(children.length,4);
 for(const k of children)assert.equal(k.monsterLevel,t.monsterLevel);
 const gold=p.gold;tick(76);assert.equal(live('MINI_KRUG').length,4);
 tick(77);assert.equal(live('MINI_KRUG').length,0);near(p.gold,gold);
 assert.equal(camp(t.campId).nextSpawn,77+135);
});
test('two initial scuttlers become one alternating river spawn',()=>{
 tick(174);assert.equal(live('RIFT_SCUTTLER').length,0);tick(175);
 assert.equal(live('RIFT_SCUTTLER').length,2);live('RIFT_SCUTTLER').forEach(kill);
 tick(324.9);assert.equal(live('RIFT_SCUTTLER').length,0);tick(325);
 const [v]=live('RIFT_SCUTTLER');assert.equal(live('RIFT_SCUTTLER').length,1);kill(v);
 tick(475);assert.equal(live('RIFT_SCUTTLER').length,1);assert.notEqual(live('RIFT_SCUTTLER')[0].campId,v.campId);
});
test('three grubs give team stacks, local split XP and killer gold',()=>{
 tick(479.9);assert.equal(live('VOIDGRUB').length,0);tick(480);
 const grubs=live('VOIDGRUB');assert.equal(grubs.length,3);
 p.x=grubs[0].x;p.y=grubs[0].y;
 const ally=a.enemy('ashe',p.x+350,p.y,0),far=a.enemy('lux',p.x+3200,p.y,0),enemy=a.enemy('lux',p.x+90,p.y,1);
 const gold=p.gold;grubs.forEach(kill);
 near(p.gold-gold,90);near(p.xp,97.5);near(ally.xp,97.5);near(far.xp,0);
 for(const u of [p,ally,far])assert.equal(u.grubStacks,3);
 assert(!enemy.grubStacks);assert.equal(camp('BARON_PIT').nextSpawn,900);
});
test('pit transitions pay nothing on despawn and respect combat grace',()=>{
 const g=p.gold;tick(480);tick(884);live('VOIDGRUB')[0].engagedAt=884;
 tick(885);assert.equal(live('VOIDGRUB').length,3);tick(895);assert.equal(live('VOIDGRUB').length,0);
 tick(900);assert.equal(live('RIFT_HERALD').length,1);tick(1185);assert.equal(live('RIFT_HERALD').length,0);
 tick(1200);assert.equal(live('BARON_NASHOR').length,1);near(p.gold,g);assert(!p.heraldEyeUntil);
});
test('herald kill grants single-use eye and actual charge damages enemy outer tower',()=>{
 tick(900);const t=live('RIFT_HERALD')[0];p.x=t.x;p.y=t.y;
 const gold=p.gold;kill(t);near(p.gold-gold,100);near(p.heraldEyeUntil,1140);
 const tower=a.units.find(v=>v.team===1&&v.type==='tower'&&v.tier===0&&v.lane===1);
 p.x=tower.x-450;p.y=tower.y+450;
 assert(a.useEquipment('RIFT_EYE'));assert(!a.useEquipment('RIFT_EYE'));
 const v=a.units.find(x=>x.siege);assert(v.summoned);assert.equal(v.goalId,tower.id);
 const hp=tower.hp;
 for(let i=1;i<=20;i++)tick(900+i*.05);
 assert(v.ram>901);near(tower.hp,hp);
 for(let i=21;i<=160;i++)tick(900+i*.05);
 near(hp-tower.hp,3000);near(v.hp,v.maxHp*.34);assert(v.chargeReady>a.time);
},true);
test('baron rewards allies globally and returns after six minutes',()=>{
 tick(1200);const t=live('BARON_NASHOR')[0],ally=a.enemy('ashe',1000,12000,0),enemy=a.enemy('lux',9000,6000);
 const gold=p.gold,ga=ally.gold,ge=enemy.gold;kill(t);
 near(p.gold-gold,250);near(ally.gold-ga,150);near(enemy.gold,ge);near(ally.baronBuffUntil,1380);assert(!enemy.baronBuffUntil);
 tick(1559.9);assert.equal(live('BARON_NASHOR').length,0);tick(1560);assert.equal(live('BARON_NASHOR').length,1);
});
test('only visible enemy jungler triggers defense and loss of vision cancels it',()=>{
 const c=camp('BLUE_BLUE');p.x=c.x+30;p.y=c.y;
 const q=a.enemy('ashe',c.x+900,c.y,0);q.role='top';q.stun=0;
 const foe=a.enemy('garen',c.x,c.y);foe.role='mid';assert(!j.callFor(q));
 foe.role='jungle';a.clock(.3);assert.equal(j.callFor(q)?.reason,'defend-jungle');
 foe.invisible=3;assert(!j.callFor(q));assert(!j.callFor(p));
});
for(const [id,time] of [['VOIDGRUB',480],['RIFT_HERALD',900],['BARON_NASHOR',1200],['dragon',300]]){
 test('AI reacts to jungle damage and drops stale call: '+id,()=>{
  tick(time);const v=id==='dragon'?a.units.find(t=>t.category==='巨龙'):live(id)[0];
  p.x=v.x+80;p.y=v.y;p.role='mid';
  const q=a.enemy('ashe',v.x+900,v.y,0);q.role='top';q.stun=0;
  a.m.deal(v,2,p,'true');h.step(.25);assert(!j.callFor(q));
  p.role='jungle';a.m.deal(v,2,p,'true');h.step(.31);
  assert.equal(j.callFor(q)?.reason,'assist-pit');assert.equal(q.aiBranch,'assist-pit');
  q.hp=.2*q.maxHp;assert(!j.callFor(q));q.hp=q.maxHp;
  a.clock(time+4);assert(!j.callFor(q));
 });
}
console.log(n+' V26 field checks passed');
