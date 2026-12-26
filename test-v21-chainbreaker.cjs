// V21 锁链战士与三件原创装备（雷涌短刃 / 攻城重锤 / 回环之弧）
const make=require('./test-harness.cjs'),assert=require('assert');let n=0;const test=(s,f)=>{f();n++;console.log('PASS '+s)};
const fx=()=>{let h=make(),u=h.a.reset('chainbreaker');for(let i=0;i<4;i++)u.skillRanks[i]=1;let t=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=1e5;t.mr=0;t.stun=0;return{h,u,t}};
const dmg=(h,t,idx)=>h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&(!idx||e.hitIndex===idx)).reduce((a,e)=>a+e.amount,0);
test('registered with mana and scaled stats',()=>{let{u}=fx();assert.equal(u.name,'塞拉斯');assert.equal(u.maxHp,525);assert.equal(u.maxMana,280);assert.equal(u.range,185)});
test('Q: no windup, 0.40s animated flight, 0.60s explosion delay',()=>{
 const {h,u,t}=fx();t.x=u.x+400;t.stun=99;h.ready(u,0);
 const start=h.a.time;assert(h.a.cast(u,0,{x:t.x,y:t.y}));
 h.step(.02);const q=u.chainState.q[0],flight=u.chainState.fx.find(f=>f.kind==='qthrow');assert(q,'thrown immediately');
 assert(flight.start-start<.03,'no windup '+(flight.start-start));h.close(flight.life,.4);h.close(q.land,flight.start+flight.life);
 h.close(q.at-q.land,.6);assert(!q.landed);
 h.step(.36);assert.equal(dmg(h,t,'q-lash'),0);assert(!h.a.m.core.canMove(u));
 h.step(.04);assert(dmg(h,t,'q-lash')>0);assert(h.a.m.core.canMove(u));
 h.step(.57);assert.equal(dmg(h,t,'q-blast'),0);
 h.step(.04);assert(dmg(h,t,'q-blast')>0);
 const hits=h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id);
 for(const [name,at] of [['q-lash',.4],['q-blast',1.0]]){
  const events=hits.filter(e=>e.hitIndex===name);assert.equal(events.length,1);assert(Math.abs(events[0].time-start-at)<.03,name+' at '+(events[0].time-start))
 }
});
test('Q: clicked point beyond range is clamped to its range',()=>{let{h,u,t}=fx();t.x=u.x+u.skills[0].range;t.stun=99;h.ready(u,0);h.a.cast(u,0,{x:u.x+900,y:u.y});h.step(1.3,.02);assert(dmg(h,t,'q-blast')>0)});
test('W leaps to the target; heals only from heroes, doubled under 40% HP',()=>{let{h,u,t}=fx();t.x=u.x+210;t.stun=99;h.ready(u,1);u.hp=u.maxHp*.3;let hp=u.hp;assert(h.a.cast(u,1,t));h.step(.4,.02);assert(dmg(h,t,'w')>0);assert(Math.hypot(t.x-u.x,t.y-u.y)<80,'leapt');assert(u.hp-hp>=2*h.C.heroParams.chainbreaker.W.heal[0]-1,'doubled heal '+(u.hp-hp))});
test('E dashes 220, recast chain knocks up and pulls',()=>{let{h,u,t}=fx();t.x=u.x+508;t.stun=99;h.ready(u,2);let x0=u.x;h.a.cast(u,2,{x:u.x+500,y:u.y});h.step(.3,.02);assert(Math.abs(u.x-x0-220)<5);assert(h.a.cast(u,2,{x:t.x,y:t.y}));h.step(.24,.01);assert(!u.chainState.eChain,'E2 起手 0.25 秒');h.step(.16,.01);assert.equal(dmg(h,t,'e'),0);assert(Math.abs(u.chainState.eChain.travel-180.8)<1);h.step(.15,.01);assert(u.displacement&&u.x<x0+380);h.step(.32,.01);assert(dmg(h,t,'e')>0);assert(Math.hypot(t.x-u.x,t.y-u.y)<80)});
test('passive: skills grant charges (max 3), +125% AS, attack spends one',()=>{let{h,u,t}=fx();let as0=u.attackSpeed;let K=h.a.m.chainbreaker;for(let i=0;i<4;i++){h.ready(u,0);h.a.cast(u,0,{x:t.x,y:t.y});h.step(.77,.01)}assert.equal(K.state(u).charges,3);h.step(.05,.02);assert(u.attackSpeed>as0*1.5,'as');t.x=u.x+100;u.attackCd=0;u.attackRecovery=0;u.pendingAttack=null;h.a.attack(u,t);h.step(.6,.02);assert.equal(K.state(u).charges,2);assert(dmg(h,t,'chain-p')>0)});
test('R steals the enemy ultimate and casts it with own rank',()=>{let{h,u,t}=fx();let v=h.a.enemy('lux',u.x+400,u.y);for(let i=0;i<4;i++)v.skillRanks[i]=1;h.ready(u,3);assert(h.a.cast(u,3,v));h.step(.65,.02);let K=h.a.m.chainbreaker;assert.equal(K.state(u).stolen?.hero,'lux');t.x=u.x+400;t.y=u.y;t.stun=99;let hp=t.hp;assert(h.a.cast(u,3,{x:t.x,y:t.y}));h.step(.5,.02);assert.equal(t.hp,hp,'preserve laser windup');h.step(.6,.02);assert(hp-t.hp>0,'lux beam hit');assert.equal(u.hero,'chainbreaker');assert(u.cd[3]>30,'own R cooldown')});
test('R: same enemy locked out for 200% of its ult cooldown',()=>{let{h,u}=fx();let v=h.a.enemy('garen',u.x+300,u.y);for(let i=0;i<4;i++)v.skillRanks[i]=1;h.ready(u,3);h.a.cast(u,3,v);h.step(.65,.02);let K=h.a.m.chainbreaker;K.state(u).stolen=null;u.skills[3]=h.C.heroes.chainbreaker.skills[3];h.ready(u,3);assert.equal(h.a.cast(u,3,v),false,'locked out')});
test('E2 aims at a hero 420 away before a closer minion and expires after 3.5s',()=>{
 let {h,u,t}=fx();t.x=u.x+578;t.stun=99;h.ready(u,2);
 assert(h.a.cast(u,2,t));h.step(.3,.01);assert(Math.abs(t.x-u.x-358)<4);
 let min=h.a.enemy('lux',u.x,u.y+90);min.type='minion';min.hp=10;min.stun=99;
 let info=()=>h.a.m.chainbreaker.panel(u,2);assert(info().remaining>.9);assert.equal(info().icon,'链');assert(h.a.autoAim(2).target===t);h.step(3.4,.02);assert(h.a.autoAim(2).target===min);assert.equal(info().icon,'挣');assert.equal(info().remaining,0)
});
test('fast EE tracks the enemy even when they are attacking the caster',()=>{
 let {h,u,t}=fx();t.x=u.x-573;t.stun=99;t.target=u;h.ready(u,2);
 assert(h.a.cast(u,2,t));assert(h.a.cast(u,2,t));h.step(.6,.01);
 let c=u.chainState.eChain;assert(c&&Math.cos(c.a)<-.99);
 assert(h.a.attack(u,t));h.step(.94,.01);assert(dmg(h,t,'e')>0);assert(dmg(h,t,'chain-p')>0)
});
test('Q rejects W through windup and flight; W is available before the explosion',()=>{
 let {h,u,t}=fx();t.x=u.x+130;t.stun=99;t.target=u;
 assert(h.a.cast(u,0,t));assert(!h.a.cast(u,1,t));h.step(.25);
 assert(!h.a.cast(u,1,t));h.step(.41);assert(!u.cd[1]);assert(h.a.cast(u,1,t));h.step(.32);
 assert(dmg(h,t,'w')>0);assert(t.hp<=t.maxHp-70)
});
test('combo E E A W A Q A flows without stalls (<3s, 3 basics)',()=>{let h=make(),u=h.a.reset('chainbreaker');u.level=11;u.skillRanks=[3,3,3,1];h.a.recalc(u);u.mp=u.maxMana;let t=h.a.enemy('garen',u.x+474,u.y);t.hp=t.maxHp=1e5;t.stun=999;let basics=0;h.a.m.core.on('DamageApplied',e=>{if(e.sourceId===u.id&&e.targetId===t.id&&e.basic)basics++});
 const steps=[()=>h.a.cast(u,2,{x:t.x,y:t.y}),()=>h.a.cast(u,2,{x:t.x,y:t.y}),'A',()=>h.a.cast(u,1,t),'A',()=>h.a.cast(u,0,{x:t.x,y:t.y}),'A'];let T0=h.a.time;
 for(const f of steps){let st=h.a.time;if(f==='A'){let b0=basics;while(basics===b0&&h.a.time-st<2){h.a.attack(u,t);h.step(.02,.01)}assert(basics>b0,'attack landed')}else{let ok=false;while(!ok&&h.a.time-st<2){ok=f();if(!ok)h.step(.02,.01)}assert(ok,'cast');h.step(.02,.01)}}
 assert(h.a.time-T0<3,'combo took '+(h.a.time-T0).toFixed(2));assert.equal(basics,3)});
test('passive attack speed bonus applies upon completion of windup (+125%)',()=>{let{h,u,t}=fx();let as0=u.attackSpeed;h.ready(u,0);h.a.cast(u,0,{x:t.x,y:t.y});h.step(.16,.01);assert(Math.abs(u.attackSpeed-as0-u.asRatio*1.25)<.01,'as '+as0+'→'+u.attackSpeed)});
test('items registered at 3000 gold',()=>{let h=make(),I=h.env.ItemSystem;for(let id of ['STORM_EDGE','SIEGE_MAUL','RECOIL_ARC']){assert(I.get(id),id);assert.equal(I.get(id).cost,3000)}});
test('Storm Edge chains on 4th attack',()=>{let h=make(),u=h.a.reset('ashe');u.items=['STORM_EDGE'];h.a.recalc(u);let t=h.a.enemy('garen',u.x+200,u.y),m=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=m.hp=m.maxHp=1e5;let hp=m.hp;for(let i=0;i<4;i++){u.attackCd=0;u.attackRecovery=0;u.pendingAttack=null;h.a.attack(u,t);h.step(.6,.02)}assert(hp-m.hp>0)});
test('Siege Maul reduces damage when alone',()=>{let h=make(),g=h.a.reset('garen');g.items=['SIEGE_MAUL'];h.a.recalc(g);let x=h.a.enemy('ashe',g.x+100,g.y),hp=g.hp;h.a.m.deal(g,100,x,'physical',{});let a=hp-g.hp;let g2=make().a.reset('garen'),h2=make();assert(a<100)});
test('Recoil Arc refunds 15% R cooldown on takedown',()=>{let{h,u,t}=fx();u.items=['RECOIL_ARC'];h.a.recalc(u);let c0=h.C.heroParams.chainbreaker.R.cooldown[0];u.cd[3]=c0;h.a.m.deal(t,1e6,u,'true',{});h.step(.1,.02);assert(u.cd[3]<c0*.86,'cd '+u.cd[3])});
test('stolen R survives death and respawn; only expiry removes it',()=>{let{h,u}=fx();let v=h.a.enemy('lux',u.x+400,u.y);for(let i=0;i<4;i++)v.skillRanks[i]=1;h.ready(u,3);assert(h.a.cast(u,3,v));h.step(.65,.02);let K=h.a.m.chainbreaker,b=K.state(u).stolen;assert.equal(b?.hero,'lux');
 let skill=u.skills[3];u.hp=0;h.a.die(u,v);assert(!(u.hp>0),'dead');assert.equal(K.state(u).stolen,b,'kept after death');assert.equal(u.skills[3],skill);
 u.death=.01;h.step(.1,.02);assert(u.hp>0,'respawned');assert.equal(K.state(u).stolen,b,'kept after respawn');assert.equal(u.skills[3],skill);
 h.step(Math.max(0,b.until-h.a.time)+.1,.05);assert.equal(K.state(u).stolen,null,'expired');assert.notEqual(u.skills[3],skill)});
test('W leaps in 0.1s and auto-attacks a hit hero; minions are not auto-attacked',()=>{let{h,u,t}=fx();t.x=u.x+200;const basic=()=>h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&e.basic).length;
 u.attackCd=1;h.ready(u,1);assert(h.a.cast(u,1,t));h.step(.09,.01);assert.equal(dmg(h,t,'w'),0);h.step(.02,.01);assert(dmg(h,t,'w')>0,'W lands at 0.1s');h.step(.2,.01);assert.equal(basic(),1,'auto basic on hero');
 let{h:h2,u:u2}=fx(),mn=h2.a.enemy('garen',u2.x+200,u2.y);mn.type='minion';mn.hp=mn.maxHp=1e5;u2.attackCd=1;h2.ready(u2,1);assert(h2.a.cast(u2,1,mn));h2.step(.3,.01);assert.equal(h2.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===mn.id&&e.basic).length,0,'no auto basic on minion')});
test('E2 auto-attacks the hero it slams into',()=>{let{h,u,t}=fx();t.x=u.x+300;u.attackCd=1;h.ready(u,2);h.release(u,2,{x:u.x,y:u.y-100});h.step(.25);assert(h.a.cast(u,2,{x:t.x,y:t.y}));h.step(1.13,.01);
 assert(dmg(h,t,'e')>0);assert(t.airborne>0||h.a.m.core.history().some(e=>e.targetId===t.id&&e.status==='AIRBORNE'));assert.equal(h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&e.basic).length,1,'auto basic after slam')});
console.log(n+' chainbreaker/item tests passed');
