// V21 原创英雄「焰织」：灼烧叠层法师
const make=require('./test-harness.cjs'),assert=require('assert');let n=0;const test=(s,f)=>{f();n++;console.log('PASS '+s)};
const fx=()=>{let h=make(),u=h.a.reset('emberweaver');u.skillRanks=[1,1,1,1];u.mp=u.maxMana;let t=h.a.enemy('garen',u.x+400,u.y);t.hp=t.maxHp=1e5;t.mr=0;t.stun=99;return{h,u,t}};
const dmg=(h,t,idx)=>h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&(!idx||e.hitIndex===idx)).reduce((a,e)=>a+e.amount,0);
const stacks=(t,u)=>t.emberBurn?.[u.id]?.stacks||0;
test('registered as a ranged mana mage',()=>{let{u}=fx();assert.equal(u.name,'焰织');assert.equal(u.range,340);assert(u.maxMana>=380)});
test('Q fireball hits and applies a burn stack that ticks',()=>{let{h,u,t}=fx();h.ready(u,0);assert(h.a.cast(u,0,{x:t.x,y:t.y}));h.step(.6,.02);assert(dmg(h,t,'q')>=70);assert.equal(stacks(t,u),1);h.step(1.2,.02);assert(dmg(h,t,'ember-burn')>0,'burn ticks')});
test('W sprite shoots repeatedly and stacks burn up to 3',()=>{let{h,u,t}=fx();h.ready(u,1);assert(h.a.cast(u,1,{x:u.x+200,y:u.y}));h.step(3,.02);assert(dmg(h,t,'w1')>0&&dmg(h,t,'w3')>0,'shots');assert.equal(stacks(t,u),3)});
test('E detonates burn stacks for bonus damage and slows',()=>{let a=fx();a.h.ready(a.u,2);a.h.a.cast(a.u,2,{x:a.t.x,y:a.t.y});a.h.step(.5,.02);let plain=dmg(a.h,a.t,'e');
 let b=fx();for(let i=0;i<3;i++){b.h.ready(b.u,0);b.h.a.cast(b.u,0,{x:b.t.x,y:b.t.y});b.h.step(.55,.02)}assert.equal(stacks(b.t,b.u),3);b.h.ready(b.u,2);b.h.a.cast(b.u,2,{x:b.t.x,y:b.t.y});b.h.step(.5,.02);let boosted=dmg(b.h,b.t,'e');
 assert(boosted-plain>=59,'3 stacks bonus '+(boosted-plain));assert.equal(stacks(b.t,b.u),0,'consumed');assert(b.h.a.m.core.statuses(b.t,'SLOW').length>0)});
test('R zone ticks every 0.5s for 4s and slows',()=>{let{h,u,t}=fx();h.ready(u,3);assert(h.a.cast(u,3,{x:t.x,y:t.y}));h.step(.5,.02);assert(h.a.m.core.statuses(t,'SLOW').length>0,'slowed');h.step(4,.02);let ticks=h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.targetId===t.id&&/^r\d+$/.test(e.hitIndex||'')).length;assert(ticks>=8&&ticks<=9,'ticks '+ticks)});
console.log(n+' emberweaver tests passed');
