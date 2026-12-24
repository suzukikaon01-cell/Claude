// V21 查莉娅：普攻触发普攻特效、可攻击防御塔、伤害/能量调整、激光宽度随能量、激光期间禁止其他行动。
const make=require('./test-fixture-v26.cjs')('zarya'),assert=require('assert');let count=0;const test=(n,f)=>{f();console.log('PASS Zarya21 '+n);count++};
function fx(full=false){let h=make(),u=h.a.reset('zarya',full);for(let i=0;i<4;i++)u.skillRanks[i]=1;return{h,u,m:h.a.m,P:h.C.heroParams.zarya}}
test('grenade primary target is a basic hit (on-hit/items), splash is not',()=>{let{h,u,m}=fx();let t=h.a.enemy('garen',u.x+250,u.y);t.hp=t.maxHp=1e5;let near=h.a.enemy('lux',u.x+260,u.y+40);near.hp=near.maxHp=1e5;let ev=[];m.core.on('DamageApplied',e=>ev.push(e));u.attackCd=0;u.pendingAttack=null;assert(h.a.attack(u,t));h.step(1,.01);let prim=ev.filter(e=>e.targetId===t.id),spl=ev.filter(e=>e.targetId===near.id);assert(prim.some(e=>e.basic),'primary basic');assert(spl.length&&spl.every(e=>!e.basic),'splash not basic')});
test('heartsteel-style on-hit items now trigger from grenades',()=>{let{h,u,m}=fx();let hits=0;let ie=h.a.itemEffects;let orig=ie.basicHit;ie.basicHit=(...a)=>{hits++;return orig?.(...a)};m.itemEffects&&(m.itemEffects.basicHit=ie.basicHit);let t=h.a.enemy('garen',u.x+250,u.y);t.hp=t.maxHp=1e5;u.attackCd=0;u.pendingAttack=null;h.a.attack(u,t);h.step(1,.01);assert(hits>=1,'basicHit called '+hits)});
test('grenades and the laser damage enemy towers',()=>{let{h,u,m}=fx(true);let tw=h.a.units.find(v=>v.type==='tower'&&v.team!==u.team);u.x=tw.x-330;u.y=tw.y;tw.hp=tw.maxHp;let hp=tw.hp;u.attackCd=0;u.pendingAttack=null;assert(h.a.attack(u,tw),'can target tower');h.step(1.2,.01);assert(tw.hp<hp,'grenade hits tower');let hp2=tw.hp;u.x=tw.x-250;h.ready(u,0);assert(h.a.cast(u,0,{x:tw.x,y:tw.y,target:tw}));h.step(1,.01);assert(tw.hp<hp2,'laser hits tower')});
test('balanced grenade, beam and impact coefficients',()=>{let{P}=fx();assert.equal(P.P.aa_base_min,26);assert.equal(P.P.aa_base_max,94);assert.equal(P.P.aa_ad_ratio,.55);assert.equal(P.P.aa_maxhp_ratio,.02);assert.equal(P.P.aa_ap_ratio,.35);assert(Math.abs(P.P.aa_interval-1/.86)<1e-9);assert.equal(P.P.damage_per_energy,.0125);assert.equal(P.R.damage_per_energy,.01);assert.equal(P.W.bonus_hp_ratio,.07);assert.equal(P.E.bonus_hp_ratio,.07);assert.equal(P.W.ap_ratio,.15);assert.equal(P.E.ap_ratio,.15);for(const k of ['W','E'])assert.equal(P[k].shield.join(),'85,110,130,155,180,205');assert.equal(P.Q.laser_dps.join(),'35,53,66,84,101,119');assert.equal(P.Q.laser_maxhp_ratio,.035);assert.equal(P.Q.laser_ap_ratio,.42);assert.equal(P.R.maxhp_ratio,.03);assert.equal(P.R.base_damage.join(),'60,102,138');assert.equal(P.R.ap_ratio,.35);assert.equal(P.R.tick_damage.join(),'7,10,13');assert.equal(P.R.tick_ap_ratio,.02)});
test('laser width grows with energy in real time',()=>{let{h,u}=fx();let t=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=1e5;u.v11State.energy=0;h.ready(u,0);h.a.cast(u,0,{x:t.x,y:t.y,target:t});h.step(.1,.01);let w0=u.v11State.laser.width;u.v11State.energy=100;h.step(.1,.01);let w1=u.v11State.laser.width;assert.equal(w0,50);assert.equal(w1,140)});
test('while lasering: no other skills and no basic attacks',()=>{let{h,u}=fx();let t=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=1e5;h.ready(u,0);h.a.cast(u,0,{x:t.x,y:t.y,target:t});h.step(.1,.01);assert(u.v11State.laser);h.ready(u,1);u.v11State.laser||assert(false);assert.equal(h.a.cast(u,1,u),false,'W blocked');u.attackCd=0;assert.equal(h.a.attack(u,t),false,'attack blocked')});
// 直接把单位传给 botSkill 时，该单位的 target 指的是它自己的攻击对象。
function laserDuel(dx,dy){
 let h=make(),p=h.a.reset('zero'),bot=h.a.enemy('zarya',p.x+dx,p.y+dy);
 bot.stun=0;bot.skillTimer=0;bot.skillRanks=[1,0,0,0];bot.cd=[0,99,99,99];p.target=bot;
 assert(h.a.botSkill(bot,p,.1));h.step(.05);
 return {h,p,bot};
}
function lookingAt(bot,t){
 let l=bot.v11State.laser;
 assert(l&&l.target===t,'tracks the selected unit, never its own target');
 let bearing=Math.atan2(t.y-bot.y,t.x-bot.x);
 assert(Math.cos(l.angle-bearing)>.999,'beam points at target');
 assert(Math.cos(bot.angle-bearing)>.999,'model faces beam');
 assert(l.hitTarget===t,'collision matches beam');
}
test('bot faces a player attacking it from all four directions',()=>{
 for(let [x,y] of [[200,0],[-200,0],[0,200],[0,-200]]){
  let {p,bot}=laserDuel(x,y);lookingAt(bot,p);assert(p.hp<p.maxHp);
 }
});
test('laser follows a moving enemy even when the enemy targets another ally',()=>{
 let {h,p,bot}=laserDuel(-220,0),ally=h.a.enemy('lux',bot.x-190,bot.y);
 p.x=bot.x;p.y=bot.y-200;p.target=ally;h.step(.27);lookingAt(bot,p);assert.equal(ally.hp,ally.maxHp);
 p.x=bot.x-220;p.y=bot.y;h.step(.25);lookingAt(bot,p);
});
test('bot retargets when enemy leaves, then stops when no target is valid',()=>{
 let {h,p,bot}=laserDuel(-220,0),other=h.a.enemy('garen',bot.x,bot.y+240);
 other.team=p.team;p.x+=650;h.step(.1);lookingAt(bot,other);
 other.untargetable=1;h.step(.05);assert(!bot.v11State.laser);let left=bot.v11State.ammo;
 h.step(.25);assert.equal(bot.v11State.ammo,left);
});
test('bot tracks through a blocker but only damages the first unit',()=>{
 let {h,p,bot}=laserDuel(350,0),screen=h.a.enemy('garen',bot.x-165,bot.y);
 screen.team=p.team;screen.type='minion';p.hp=p.maxHp;let start=p.hp;h.step(.25);
 let l=bot.v11State.laser;assert(l.target===p&&l.hitTarget===screen);assert(screen.hp<screen.maxHp);assert.equal(p.hp,start);
});
test('player manual aim still overrides the laser lock',()=>{
 let {h,u,m}=fx(),t=h.a.enemy('garen',u.x+220,u.y);
 assert(h.a.cast(u,0,{x:t.x,y:t.y,target:t}));m.zaryaAimPoint=()=>({x:u.x,y:u.y-200});
 m.heroHooks.zarya.tick(u,.01);let l=u.v11State.laser;assert.equal(l.angle,-Math.PI/2);assert(!l.hitTarget);
});
test('laser DPS and gravity impact scale with energy, gravity ticks stay flat',()=>{
 for(let energy of [0,50,100]){
  for(let slot of [0,3]){
   let {h,u,m}=fx(),t=h.a.enemy('garen',u.x+200,u.y);t.hp=t.maxHp=1e5;
   h.ready(u,slot,slot?3:6);u.hp=u.maxHp=4000;u.ap=200;u.v11State.energy=energy;
   assert(h.a.cast(u,slot,{x:t.x,y:t.y,target:t}));h.step(.98);
   let hits=m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id);
   let mult=1+energy*.0125,rmult=1+energy*.01;
   if(slot===0){
    assert.equal(hits.length,4);assert.equal(hits.reduce((s,e)=>s+e.rawAmount,0),343*mult);
    assert(m.describe(u,0).includes('35/53/66/84/101/119'));
   }else{
    assert.equal(hits[0].rawAmount,328*rmult);
    assert(hits.length>=2&&hits.slice(1).every(e=>e.rawAmount===17));
   }
  }
 }
});
console.log(count+' Zarya V21 tests passed');
