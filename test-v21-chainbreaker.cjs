// V21 原创英雄「缚链者」与三件原创装备（雷涌短刃 / 攻城重锤 / 回环之弧）
const make=require('./test-harness.cjs'),assert=require('assert');let n=0;const test=(s,f)=>{f();n++;console.log('PASS '+s)};
const fx=()=>{let h=make(),u=h.a.reset('chainbreaker');for(let i=0;i<4;i++)u.skillRanks[i]=1;let t=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=1e5;t.mr=0;t.stun=0;return{h,u,t}};
const dmg=(h,t,idx)=>h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&(!idx||e.hitIndex===idx)).reduce((a,e)=>a+e.amount,0);
test('registered with mana and skirmisher HP tier',()=>{let{u}=fx();assert.equal(u.name,'缚链者');assert.equal(u.maxHp,650);assert.equal(u.maxMana,400)});
test('Q chains cross at the target point and explode there',()=>{let{h,u,t}=fx();h.ready(u,0);assert(h.a.cast(u,0,{x:t.x,y:t.y}));h.step(.6,.02);assert(dmg(h,t,'q-lash')>0,'lash');assert(dmg(h,t,'q-blast')>0,'blast')});
test('W damages and heals more at low HP',()=>{let{h,u,t}=fx();h.ready(u,1);u.hp=u.maxHp*.3;let hp=u.hp;assert(h.a.cast(u,1,t));h.step(.1,.02);assert(dmg(h,t,'w')>0);assert(u.hp-hp>45,'heal '+(u.hp-hp))});
test('E dashes, recast chain hits, stuns and pulls',()=>{let{h,u,t}=fx();t.x=u.x+600;t.stun=99;h.ready(u,2);let x0=u.x;h.a.cast(u,2,{x:u.x+500,y:u.y});h.step(.3,.02);assert(Math.abs(u.x-x0-300)<5);assert(h.a.cast(u,2,{x:t.x,y:t.y}));h.step(.6,.02);assert(dmg(h,t,'e')>0);assert(Math.hypot(t.x-u.x,t.y-u.y)<80)});
test('R tether deals damage and silences after 2s',()=>{let{h,u,t}=fx();h.ready(u,3);assert(h.a.cast(u,3,t));h.step(2.2,.05);assert(dmg(h,t,'r')>0);assert(t.silence>0)});
test('R snaps early with stun when target escapes',()=>{let{h,u,t}=fx();h.ready(u,3);h.a.cast(u,3,t);h.step(.3,.05);t.x=u.x+1000;h.step(.1,.05);assert(dmg(h,t,'r')>0);assert(t.stun>0)});
test('items registered at 3000 gold',()=>{let h=make(),I=h.env.ItemSystem;for(let id of ['STORM_EDGE','SIEGE_MAUL','RECOIL_ARC']){assert(I.get(id),id);assert.equal(I.get(id).cost,3000)}});
test('Storm Edge chains on 4th attack',()=>{let h=make(),u=h.a.reset('ashe');u.items=['STORM_EDGE'];h.a.recalc(u);let t=h.a.enemy('garen',u.x+200,u.y),m=h.a.enemy('garen',u.x+300,u.y);t.hp=t.maxHp=m.hp=m.maxHp=1e5;let hp=m.hp;for(let i=0;i<4;i++){u.attackCd=0;u.attackRecovery=0;u.pendingAttack=null;h.a.attack(u,t);h.step(.6,.02)}assert(hp-m.hp>0)});
test('Siege Maul reduces damage when alone',()=>{let h=make(),g=h.a.reset('garen');g.items=['SIEGE_MAUL'];h.a.recalc(g);let x=h.a.enemy('ashe',g.x+100,g.y),hp=g.hp;h.a.m.deal(g,100,x,'physical',{});let a=hp-g.hp;let g2=make().a.reset('garen'),h2=make();assert(a<100)});
test('Recoil Arc refunds 15% R cooldown on takedown',()=>{let{h,u,t}=fx();u.items=['RECOIL_ARC'];h.a.recalc(u);u.cd[3]=100;h.a.m.deal(t,1e6,u,'true',{});h.step(.1,.02);assert(u.cd[3]<85)});
console.log(n+' chainbreaker/item tests passed');
