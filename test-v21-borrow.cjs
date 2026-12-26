// Verify gameplay through the public combat loop. No mock ultimate handlers.
const old=require('./test-fixture-v26.cjs'),make=old(...Object.keys(old.OLD)),assert=require('node:assert/strict');
const cases=new Map(),extra=[];
function hero(id,fn){assert(!cases.has(id));cases.set(id,fn)}
function test(name,fn){extra.push([name,fn])}
function setup(id,prepare){
 const h=make(),{a,step}=h,u=h.reset('chainbreaker'),m=a.m,S=u.chainState;
 u.level=11;u.skillRanks=[4,3,2,2];m.recalc(u);u.mp=u.maxMana;u.hp=u.maxHp;
 const t=a.enemy(id,u.x+145,u.y);t.skillRanks=[1,1,1,1];t.hp=t.maxHp=100000;t.armor=t.mr=0;
 const go=(point=t)=>a.cast(u,3,point),events=type=>m.core.history().filter(e=>e.type===type&&e.sourceId===u.id);
 const f={h,u,t,a,m,S,go,step,events};
 prepare?.(f);
 assert(go(),'steal request');step(.65,.02);
 assert.equal(S.stolen?.hero,id==='chainbreaker'?'lux':id);
 assert.equal(u.skills[3].stolenFrom,S.stolen.hero);
 assert.equal(h.C.heroes.chainbreaker.skills[3].name,'窃魂枷锁');
 assert.equal(u.cd[3],0);assert.match(m.describe(u,3),/夺自/);
 return f
}
function owner({u,m,h}){
 assert.equal(u.hero,'chainbreaker');assert.equal(u.resourceType,'MANA');
 for(let k of ['hp','maxHp','mp','maxMana','attack','attackSpeed','armor','mr','speed'])assert(Number.isFinite(u[k]),k);
 assert(u.cd.every(n=>Number.isFinite(n)&&n>=0));
 assert.equal(h.C.heroes.chainbreaker.skills[3].name,'窃魂枷锁');
 assert(!m.temporal.diagnostics.length,JSON.stringify(m.temporal.diagnostics));
}
function returned(f){
 owner(f);assert.equal(f.S.borrow,null);assert.equal(f.S.stolen,null);
 assert.equal(f.u.skills[3].name,'窃魂枷锁');assert.equal(f.u.skills[0].name,'交叉链鞭');
 assert(f.u.cd[3]>0,'own cooldown must survive the borrowed cast')
}
hero('ashe',f=>{
 const {u,t,go,step,a}=f;t.x=u.x+1250;assert(go());step(.3);
 assert.equal(t.hp,1e5);assert(a.shots.some(p=>p.crystalArrow));returned(f);
 step(2.2);assert.equal(t.hp,99600);assert(t.stun>0);assert(t.frostUntil>a.time)
});
hero('garen',({t,go,step})=>{t.hp=99000;t.lastGarenBreak=0;assert(go());step(.5);assert.equal(t.hp,98500)});
hero('lux',({t,go,step,a,u})=>{
 const other=a.enemy('garen',u.x+550,u.y);other.mr=0;
 const hp=other.hp;assert(go());step(.9);assert.equal(t.hp,1e5);
 step(.2);assert.equal(t.hp,99525);assert(other.hp<hp);assert(t.luxMarks[u.id]>a.time)
});
test('evolved EMP provides a single overlimit Q, its projectile chains after returning',()=>{
 let f=setup('zero',({t})=>{t.entropy=250;t.evolutions=[true,true,true,true]});
 let {a,u,t,go,step,m}=f;assert(go());step(1);assert.equal(u.skills[0].name,f.h.C.heroes.zero.skills[0].name);
 let other=a.enemy('lux',t.x+60,t.y);other.stun=99;
 assert(a.cast(u,0,t));step(.9);assert(other.hp<other.maxHp);
 assert(!m.core.statuses(t,'ZERO_EMP_OVERLOAD').length);returned(f);
});
test('saved held ultimate restores its target mode and native release',()=>{
 const {h,a,u,t}=setup('ashe');let buf;h.env.localStorage={setItem:(k,v)=>buf=v,getItem:()=>buf};
 assert(a.saveCheckpoint());assert(buf);a.resumeCheckpoint();a.pause();
 let v=a.units.find(x=>x.id===u.id),target=a.units.find(x=>x.id===t.id);assert(v!==u);
 assert.equal(v.skills[3].stolenFrom,'ashe');assert.equal(v.skills[3].target,h.C.heroes.ashe.skills[3].target);
 assert(a.cast(v,3,target));h.step(.7);assert(target.stun>0)
});
hero('zero',({t,go,step})=>{assert(go());step(.7);assert(t.silence>0);assert.equal(t.hp,99750)});
hero('yasuo',({u,t,m,go,step,S,a})=>{
 assert(!go());assert(S.stolen);let v=a.enemy('lux',t.x+90,t.y);let hp=v.hp;
 for(let x of [v,t])m.control(x,'airborne',.6,u);
 assert(go());step(.2);assert(u.airborne>0);assert(t.airborne>0);assert.equal(t.hp,1e5);
 step(1.6);assert.equal(t.hp,99650);assert(v.hp<hp);assert(u.yasuoArmorPenUntil>a.time)
});
hero('masteryi',({u,t,m,go,step,a,S})=>{
 let speed=u.attackSpeed;assert(go());step(.1);assert(u.attackSpeed>speed);u.cd[1]=10;
 m.deal(t,2e5,u,'true',{});step(.1);assert(u.cd[1]<2);step(12.2,.05);
 assert.equal(S.borrow?.hero,'masteryi');assert(u.championState.highlanderUntil>a.time);
 step(2,.05);assert(!S.borrow)
});
hero('khazix',({go,step,S,u,a,t})=>{
 assert(go());step(.15);assert(u.invisible>0);assert.equal(u.championState.rCharges,1);
 t.x=u.x+100;assert(a.attack(u,t));step(.55);assert(!u.invisible);assert(!go(),'现身 2 秒内不能再次施放');step(1.9);assert(go());step(.1);assert(u.invisible>0);assert(!go());step(1.5);assert(!S.borrow)
});
hero('sett',({t,go,step})=>{
 const x=t.x;assert(go());step(.5);assert(t.suppression>0);assert(t.x>x);assert.equal(t.hp,1e5);
 step(1);assert(t.hp<1e5);assert(t.slow>0)
});
hero('genji',({u,a,t,m,go,step,S})=>{
 let next=a.enemy('lux',t.x,t.y+45);next.hp=next.maxHp=1e5;u.cd[2]=6;assert(go());assert.equal(u.cd[2],0);
 assert(!a.attack(u,t));step(.6);assert(m.attackRange(u)>185);assert(a.attack(u,t));step(.4);
 assert(next.hp<1e5&&t.hp<1e5);assert(!a.cast(u,0,t));
 for(let i=0;i<2;i++){m.deal(a.enemy('lux',u.x+500,u.y+200),1e5,u,'true',{});step(.1)}
 step(12.1,.05);assert.equal(S.borrow?.hero,'genji');assert(m.attackRange(u)>185);
 step(4,.05);assert.equal(m.attackRange(u),185)
});
hero('darius',({t,go,step,a,u,m})=>{
 t.hp=40;let v=a.enemy('lux',t.x+30,t.y);v.hp=v.maxHp=1e5;
 assert(go());step(.85);assert(t.hp<=0);assert.equal(m.abilityCooldownRemaining(u,3),0);
 step(12,.05);assert(go(v));step(1);assert(v.hp<1e5);assert(!go(v))
});
hero('illaoi',({u,t,go,step,a,m})=>{
 assert(go());step(2.4);let tent=a.units.find(v=>v.tentacle&&v.owner===u);
 assert(tent&&tent.hp>0);assert(a.cast(u,1,t));step(.3);assert(tent.slam);assert(u.cd[1]<=2);
 let hp=t.hp;step(.6);assert(t.hp<hp);step(6,.05);assert(tent.hp<=0)
});
hero('ana',({a,u,t,m,go,step})=>{
 const v=a.enemy('zero',u.x+200,u.y,0);v.hp=100;assert(!go());assert(go(v));step(.5);
 assert.equal(v.hp,250);assert(m.core.has(v,'ANA_NANO'));assert.equal(t.hp,1e5)
});
hero('dva',({u,t,a,m,go,step,S})=>{
 let max=u.maxHp;assert(go());step(.6);assert(u.v11State.bomb);assert.equal(u.v11State.form,'pilot');
 assert(u.maxHp<max);assert(!m.isMelee(u));assert(!go());assert(!a.cast(u,0,t));
 assert(a.attack(u,t));step(.5);assert(t.hp<1e5);let hp=t.hp;step(1.6);
 assert(t.hp<hp);assert.equal(u.v11State.charge,100);assert(go());step(.2);
 m.control(u,'stun',.35,t);step(.45);assert(!u.v11State.callUntil);assert(go());step(1.5);
 assert.equal(u.maxHp,max);assert(!S.borrow);assert(m.isMelee(u))
});
hero('zarya',({u,t,a,go,step})=>{
 assert(go({x:t.x+105,y:t.y}));let x=t.x;step(.65);assert(u.v11Gravity&&t.root>0);assert(t.x>x);
 let hp=t.hp;step(2.6);assert(t.hp<hp);assert(!u.v11Gravity)
});
hero('dio',({u,t,a,go,step,m})=>{
 assert(go());step(.45);assert(m.temporal.isFrozen(t));assert(!go());
 m.deal(t,100,u,'true',{});assert.equal(t.hp,1e5);step(1);assert(go());step(.1);
 assert(!m.temporal.isFrozen(t));assert(t.hp<=99900);assert(!go())
});
hero('longsword_hunter',({u,t,m,go,step,events})=>{
 t.attackCd=99;assert(go());step(.35);let hp=u.hp;
 m.deal(u,100,t,'physical',{event:m.event(t,0)});assert(go());step(1.1);
 assert.equal(u.hp,hp);assert(t.hp<1e5);assert.equal(events('LSPerfectCounter').length,1);assert(u.cd[3]>50,'cd '+u.cd[3]) // 缚链者 R 2级冷却 55 秒
});
hero('herrscher_of_the_void',({u,t,go,step,events,h,m,a})=>{
 assert(go());step(.8);assert.equal(t.hp,1e5);assert.equal(u.hovState.judgement.phase,'WINDUP');
 assert(!m.core.canMove(u));const x=u.x;
 assert(h.env.HOVGeometryV16.height(u,a.time,h.C.heroParams.herrscher_of_the_void)>0);
 a.move(u,{x:x+140,y:u.y},.1);assert.equal(u.x,x);
 step(2.4);assert(m.core.canMove(u));assert.equal(events('HOVJudgementImpact').length,6);assert.equal(t.hp,99820)
});
hero('xuefeng',({u,t,a,go,step})=>{
 let v=a.enemy('zero',t.x,t.y+30,0);v.hp=50;assert(go());step(1.4);assert(t.hp<95000,'hp '+t.hp);assert(u.xuefengState.fields.length);
 step(1);assert(v.hp>50);step(5,.05)
});
hero('anvil',({u,t,a,m,go,step})=>{
 let speed=u.speed;assert(go());step(.3);assert(u.untargetable>0&&u.speed>speed);assert(a.attack(u,t));step(1.3);
 assert(!u.untargetable);assert(t.hp<1e5);assert.equal(u.speed,speed)
});
hero('great_sword',({u,t,go,step})=>{assert(go());step(.1);assert(u.greatswordState.r);assert.equal(t.hp,1e5);step(3);assert(t.hp<1e5)});
hero('claude',({u,t,a,m,go,step})=>{
 assert(go());step(.1);assert(!m.isMelee(u));assert.equal(m.claude.form(u),'opus');
 assert.notEqual(u.skills[0].name,'交叉链鞭');assert(!go());assert(a.cast(u,0,t));step(3.2);assert(go());step(.1);
 assert.equal(m.claude.form(u),'fable');u.energy=100;step(3.2);u.energy=100;let hp=t.hp;assert(go());assert(u.claudeState.finisher);
 step(1.6);assert(t.hp<hp);assert(m.isMelee(u));assert(!u.claudeState)
});
hero('cassidy',({t,a,u,go,step})=>{assert(go());step(.6);assert(u.cassidyState.dead.locks.length);assert(a.attack(u,t));step(.4);assert(t.hp<1e5)});
hero('tracer',({t,u,go,step})=>{assert(go());step(.3);assert(u.tracerState.bomb);let hp=t.hp;t.x+=50;step(2);assert(t.hp<hp)});
// V22 端游英雄与 D.Mon
hero('akali',({u,t,m,go,step})=>{assert(go());step(.5);let hp=t.hp;assert(hp<1e5,'first dash');assert(!go(),'locked for 2.5s');step(2.6);assert(m.chainbreaker.panel(u,3).ready);assert(go());step(.4);assert(t.hp<hp,'second dash')});
hero('zed',({u,t,go,step})=>{assert(go());step(.4);assert(u.untargetable>0);step(.9);assert(!(u.untargetable>0));let hp=t.hp;step(3.3);assert(t.hp<hp,'mark pops')});
hero('katarina',({t,go,step})=>{assert(go());step(1);let hp=t.hp;assert(hp<1e5);step(1.7);assert(t.hp<hp)});
hero('talon',({u,t,go,step})=>{assert(go());step(.1);assert(u.invisible>0);step(.4);let hp=t.hp;assert(hp<1e5);step(2.8);assert(t.hp<hp,'blades return');assert(!(u.invisible>0))});
hero('ekko',({u,t,go,step})=>{step(1);t.x=u.x+100;assert(go());step(1.2);assert(t.hp<1e5)});
hero('fizz',({t,go,step})=>{assert(go({x:t.x+60,y:t.y}));step(1);assert.equal(t.hp,1e5,'lure first');step(2);assert(t.hp<1e5)});
hero('vayne',({u,go,step})=>{const v=u.attack;assert(go());step(.3);assert(u.attack>v+20,'final hour');step(13);assert(u.attack<v+5)});
hero('jinx',({t,go,step})=>{assert(go());step(1.2);assert(t.hp<1e5)});
hero('caitlyn',({t,go,step})=>{assert(go());step(.8);assert.equal(t.hp,1e5,'aiming');step(.9);assert(t.hp<1e5)});
hero('ezreal',({t,go,step})=>{assert(go());step(.8);assert.equal(t.hp,1e5,'windup');step(.6);assert(t.hp<1e5)});
hero('dmon',({u,t,m,go,step})=>{assert(go());assert(u.shield>200,'overhealth on cast');step(1.3);assert.equal(t.hp,1e5,'windup');step(.5);let hp=t.hp;assert(hp<1e5);assert(m.core.statuses(t,'DAMAGE_TAKEN_UP').length);m.deal(t,1000,u,'true',{});assert(hp-t.hp>1040&&hp-t.hp<1200,'amplified')});
hero('iori',({u,t,go,step,m})=>{assert(go());step(.5);assert(t.suppression>0,'seized');assert(t.hp<1e5);step(1.3);assert(!(t.suppression>0),'released');assert(!m.v22.state(u).scars,'no passive')});
hero('vendetta',({u,t,go,step})=>{assert(go());step(1);assert.equal(t.hp,1e5,'charging');assert(!u.cd[1],'own W free');step(1.5);assert(go());step(.1);assert(t.hp<1e5);const hp=t.hp;step(3);assert.equal(t.hp,hp,'one slash')});
hero('geopyro',({u,t,go,step})=>{assert(go());step(1);assert.equal(t.hp,1e5,'falling');step(.4);assert(t.hp<1e5-110,'meteor');const hp=t.hp;step(7);assert(t.hp<hp,'shards');assert(!u.v22State?.zones.some(z=>!z.done),'no surfaces')});
hero('anran',({u,t,go,step})=>{assert(go());step(.8);assert.equal(t.hp,1e5,'rising');step(.3);assert(go());step(.6);assert(t.hp<1e5);const hp=t.hp;step(1);assert(t.hp<hp,'burning')});
hero('peashooter',({u,t,m,go,step})=>{assert(go());for(let k=0;k<120;k++){m.attack(u,t);step(1/60)}assert(t.hp<1e5-250);assert(!u.cd[0],'own Q free');step(7);assert(!u.v22State?.gat);const hp=t.hp;step(1);assert.equal(t.hp,hp,'mode over')});
hero('hydroaero',({u,t,m,go,step})=>{m.core.apply(t,'HYDRO_WET',9,u,{tenacity:false,uniqueKey:'hydro-wet'});assert(go());step(.8);assert.equal(t.hp,1e5,'gathering');step(.2);assert.equal(t.hp,99925);assert.equal(m.core.statuses(t,'STUN').length,0,'the passive stays with its owner');step(4.6);assert.equal(t.hp,99400)});
hero('orochi',({u,t,go,step})=>{t.x=u.x+300;assert(go());step(.8);assert(u.v22State.rite,'channel');assert(t.hp<1e5,'first wave');assert(t.x<u.x+290,'dragged');step(1.7);assert(!u.v22State.rite);assert(t.hp<1e5-300,'soul grip');assert(!Object.keys(u.v22State.marks||{}).length,'no passive')});
hero('kyo',({u,t,go,step})=>{assert(go());step(1);assert.equal(t.hp,1e5,'charging');step(1.2);assert(go());step(.1);assert(t.hp<1e5);assert(!u.v22State.embers,'no embers');const hp=t.hp;step(1);assert(t.hp<hp,'burning');step(5)});
hero('hunting_horn',({u,t,m,go,step})=>{const near=(a,b)=>assert(Math.abs(a-b)<1,a+' vs '+b);t.x=u.x+100;t.y=u.y;assert(go());step(.35);const one=1e5-t.hp;assert(one>0,'first beat');assert(!u.v22State.notes?.length&&!u.v22State.songs?.length&&!u.v22State.zones.length,'no notes, melodies or bubbles');assert.equal(m.core.statuses(u,'HORN_POWER').length,0);assert(!u.cd[0]&&!u.cd[2],'own skills untouched');step(1.2);near(1e5-t.hp,one*4);assert(u.cd[3]>0);step(.5);assert(t.airborne>0||1e5-t.hp>one*4.5,'sound wave');step(1);assert(!u.v22State?.solo)});
hero('light_bowgun',({u,t,S,go,step})=>{assert(go());step(.2);assert.equal(t.hp,1e5,'aiming');step(1.1);assert(!u.cd[0]&&!u.cd[1],'own skills free');assert.equal(u.v22State.gauge,undefined);assert(go());step(.4);assert(t.hp<1e5);const hp=t.hp;step(3);assert.equal(t.hp,hp,'one shot, no rapid fire or mine')});
hero('chainbreaker',({u,t,a,S,go,step})=>{
 assert.equal(t.skills[3].stolenFrom,'lux');assert.notEqual(u.skills,t.skills);t.hp=t.maxHp=1e5;t.armor=t.mr=t.hpRegen=0;assert(go());step(1.15);
 assert(Math.abs(t.hp-99525)<1);assert.equal(t.chainState.stolen.hero,'lux');assert(!S.borrow)
});

test('healing field persists without keeping borrowed Xuefeng controls',()=>{
 let f=setup('xuefeng'),{u,t,go,step,a}=f;
 assert(go());step(.35);assert(!a.cast(u,0,t));step(.95);returned(f);
 let ally=a.enemy('lux',t.x,t.y,0);ally.hp=10;
 assert(a.cast(u,0,t));step(.25);assert(!a.cast(u,1,t),'chains still in flight');
 step(.41);assert(a.cast(u,1,t),'Q has landed, healing field must not block W');step(.32);
 assert(a.cast(u,2,t));step(.32);assert(u.cd.slice(0,3).every(x=>x>0));
 assert(ally.hp>40);assert(u.xuefengState?.fields.length);
 step(5);assert(!u.xuefengState)
});
test('early departure of Xuefeng target releases all casting locks',()=>{
 let f=setup('xuefeng'),{u,t,a,step,go}=f;assert(go());step(.35);t.hp=0;step(.1);
 returned(f);assert.equal(u.untargetable,0);assert(a.cast(u,0,{x:u.x+80,y:u.y}))
});
test('R timer uses game clock and switches to the actual recast window',()=>{
 const f=setup('dio'),{u,m,step,go}=f,info=()=>m.chainbreaker.panel(u,3);
 assert(info().remaining>.98);assert.equal(info().icon,f.h.C.heroes.dio.skills[3].icon);
 step(45,.05);assert(Math.abs(info().remaining-.5)<.01);assert(go());step(.45);
 assert(info().remaining>.8);step(1);assert(info().ready);assert(info().remaining<.8);
 assert(go());step(.3);assert.equal(info().remaining,0);assert.equal(info().icon,'窃')
});
test('dual',()=>{
 const f=setup('lux'),{u,a,t,step,h}=f;
 let other=a.enemy('chainbreaker',u.x+45,u.y,0),d=a.enemy('ashe',u.x+80,u.y);
 other.stun=0;other.skillRanks[3]=2;other.skillTimer=100;
 assert(a.cast(other,3,d));step(.55);other.stun=999;
 assert.equal(other.skills[3].stolenFrom,'ashe');assert.equal(u.skills[3].stolenFrom,'lux');
 assert.equal(h.C.heroes.chainbreaker.skills[3].name,'窃魂枷锁');assert.equal(t.skills[3].name,'终极闪光');
 assert(f.go());step(1.3);assert.equal(other.skills[3].stolenFrom,'ashe');returned(f)
});
test('emptyMirror',()=>{
 let h=make(),{a}=h,u=h.reset('chainbreaker'),t=a.enemy('chainbreaker',u.x+120,u.y);
 u.skillRanks[3]=1;const mp=u.mp;
 assert(!a.cast(u,3,t));h.step(.3);assert(!u.chainState.stolen);assert(!u.cd[3]);
 assert.equal(u.mp,mp);assert.equal(u.chainState.charges,0);assert(!u.chainState.lockout[t.id]);
 assert(!a.m.core.history().some(e=>e.type==='UltimateStolen'));
 assert(!a.cast(u,3,t));assert(a.cast(u,3,a.enemy('garen',u.x+110,u.y)));h.step(.55);assert.equal(u.chainState.stolen.hero,'garen')
});
test('expiry',()=>{
 let {u,S,step,a}=setup('dva');a.clock(S.stolen.until+.01);step(.04);
 assert(!S.stolen);assert(!S.borrow);assert.equal(u.skills[3].name,'窃魂枷锁')
});
test('controlRetry',()=>{
 let f=setup('herrscher_of_the_void'),{go,u,t,m,S,step}=f;
 assert(go());step(.3);m.control(u,'stun',.2,t);step(.35);assert(!u.pendingCast);
 assert(!u.hovState.judgement);assert(S.stolen);assert.equal(t.hp,1e5);assert(go());step(3);returned(f)
});
test('enhanced',()=>{
 let f=setup('herrscher_of_the_void',({t,m})=>Object.assign(m.hov.state(t),{fragments:301,earned:1,consumed:0}));
 assert(f.go());f.step(3);assert.equal(f.events('HOVJudgementImpact').length,12);assert.equal(f.t.hovState.consumed,0);returned(f)
});
test('evolved',()=>{
 let f=setup('khazix',({t})=>{t.championState={evolutions:[false,false,false,true]}});
 assert(f.go());f.step(4.1);assert(f.go());f.step(4.1);assert(f.go());assert(!f.go());f.step(2.3);returned(f)
});
test('bladeAA',()=>{
 const f=setup('longsword_hunter');assert(f.go());f.step(.4);assert(f.a.attack(f.u,f.t));f.step(.5);
 assert(f.t.hp<1e5);returned(f)
});
test('cancelDeadeye',()=>{
 let f=setup('cassidy');assert(f.go());f.step(.8);assert(f.go());f.step(1);
 assert.equal(f.t.hp,1e5);returned(f)
});
test('naturalStop',()=>{
 let f=setup('dio'),{u,m,t,go,step}=f;assert(go());step(.6);assert(m.temporal.isFrozen(t));step(3);
 assert(!m.temporal.isFrozen(t));assert.equal(t.hp,1e5);returned(f)
});
test('defeat',()=>{
 let f=setup('dva'),{u,m,t,go,step}=f;assert(go());step(.7);m.deal(u,99999,t,'true',{});step(2.5);
 assert(t.hp<1e5);assert(!u.v11State?.bomb);returned(f)
});
test('recalc',()=>{
 let f=setup('anvil'),{u,m,t,go,step}=f;
 u.items=['void'];m.recalc(u);assert(u.ap>0);let before=[u.attack,u.maxMana,u.maxHp,u.ap];assert(go());step(.3);
 for(let i=0;i<5;i++)m.recalc(u);step(3);assert.deepEqual([u.attack,u.maxMana,u.maxHp,u.ap],before);returned(f)
});
test('stolenScaling',()=>{
 for(const id of ['darius','sett','yasuo','genji','illaoi','anvil','longsword_hunter','xuefeng','lux','claude']){
  const f=setup(id),{h,u,m,t,a,go,step}=f;
  u.items=['void','RECOIL_ARC'];m.recalc(u);
  const ad=u.attack,ap=u.ap,bonus=ad-u.baseAttack,total=ad+.6*ap,extra=bonus+.4*ap,hp=u.maxHp;
  assert(bonus>0&&ap>0);
  const description=m.describe(u,3);
  if(['lux','claude'].includes(id)){
   assert(!u.skills[3].adConversion);assert(!description.includes('夺来的大招'))
  }else{
   assert(description.includes('夺来的大招'),id);
   if(['xuefeng','longsword_hunter'].includes(id))assert(description.includes('40%')&&description.includes('60%'))
  }
  assert(!h.C.heroes[id].skills[3].adConversion);
  const tip=h.env.SkillText.html(u,3);
  assert(tip&&!tip.includes('NaN'),id);
  if(id==='darius')assert(tip.includes('30% AP'));
  if(id==='anvil')assert(tip.includes('60% AP'));
  if(id==='xuefeng')assert(tip.includes('60% AP')&&tip.includes('每处弱点'));
  if(id==='claude'||id==='lux')assert(!tip.includes('夺来的大招'));
  if(id==='yasuo')m.control(t,'airborne',2,u);
  assert(go());step(.4);h.close(u.attack,ad);
  if(id==='genji'){step(.25);assert(a.attack(u,t))}
  if(id==='longsword_hunter')assert(a.attack(u,t));
  if(id==='claude'){
   step(3);assert(go());step(3.3);u.energy=100;assert(go());assert(u.claudeState.finisher)
  }
  step(id==='anvil'?3.3:1.7);
  const hits=m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&e.sourceId===u.id);
  const expected={darius:250+.75*extra,sett:300+1.2*extra,yasuo:350+1.5*extra,genji:160+1.5*extra,
   illaoi:250+.5*extra,anvil:400+total+.12*hp,longsword_hunter:1.5*total/2,xuefeng:total,
   lux:475+1.3*ap,claude:85+.3*ad+.3*ap};
  assert(hits.length,id);h.close(hits[0].rawAmount,expected[id]);
  if(id==='genji')h.close(hits.find(e=>e.hitIndex==='chain-p').rawAmount,1.3*ad+.3*ap);
  if(id==='xuefeng'){
   const strikes=hits.filter(e=>e.hitIndex===0);assert.equal(strikes.length,4);
   for(const strike of strikes)h.close(strike.rawAmount,total);
   h.close(hits.find(e=>e.hitIndex==='vital:r:0').rawAmount,t.maxHp*(.02+.01*extra/100))
  }
  h.close(u.attack,ad)
 }
});
test('stolenDamage',()=>{
 let f=setup('darius'),{u,m,t,go,step}=f;u.items=['void'];m.recalc(u);let ad=u.attack;assert(u.ap>0);assert(go());step(1.5);
 assert.equal(u.attack,ad);assert(Math.abs((1e5-t.hp)-(250+.75*(ad-u.baseAttack+.4*u.ap)))<.01);returned(f)
});
const mirror=({u,t,a,step})=>{
 let donor=a.enemy('lux',u.x+210,u.y,0);t.stun=0;t.skillTimer=100;t.mp=t.maxMana;
 assert(a.cast(t,3,donor));step(.3);t.stun=999;t.hpRegen=0;t.hp=t.maxHp=1e5;t.mr=0;t.x=u.x+145;t.y=u.y
};
test('borrowedBasic',()=>{
 for(let id of ['genji','dva','claude','masteryi','khazix','dio']){
  const {u,t,a,S,m,go,step}=setup(id);t.x=u.x+95;
  const other=a.enemy('lux',t.x,t.y+20);other.hp=other.maxHp=1e5;
  assert(go());step(.65);const before=S.charges;assert(before>0);
  assert(a.attack(u,t));step(.55);assert.equal(S.charges,before-1,id);
  assert.equal(m.core.history().filter(e=>e.type==='DamageApplied'&&e.hitIndex==='chain-p').length,2,id)
 }
});
let passed=0,failed=0;
function check(name,fn){
 if(process.argv.length>2&&!process.argv.includes(name))return;
 try{fn();console.log('PASS',name);passed++}
 catch(e){failed++;console.error('FAIL',name,e.stack.split('\n').slice(0,8).join('\n').slice(0,580))}
}
assert.deepEqual([...cases.keys()].sort(),Object.keys(make().C.heroes).sort(),'new heroes need a borrowed R test');
for(let [id,fn] of cases)check(id,()=>{
 let f=setup(id,id==='chainbreaker'?mirror:undefined);fn(f);f.step(.2);owner(f);
 assert(f.events('BorrowedUltimateCast').length>0,'cast recorded');assert(f.u.cd[3]>0);
 if(!f.S.borrow)returned(f)
});
for(let [name,fn] of extra)check(name,fn);
console.log({passed,failed});process.exitCode=Number(failed>0)
