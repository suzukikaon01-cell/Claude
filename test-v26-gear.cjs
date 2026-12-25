// V26: exercise the same commands and simulation ticks as battle mode.
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
function setup(...items){
 const h=make(),a=h.a,m=a.m,u=h.reset('garen');u.items=[...items];a.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;
 const t=a.enemy('lux',u.x+105,u.y);t.stun=999;t.hp=t.maxHp=30000;
 const hit=(target=t)=>m.basicImpact(u,target,{damage:10,critical:false,event:m.event(u,'attack'),melee:true});
 const spell=()=>m.deal(t,11,u,'magic',{event:m.event(u,0),once:true,abilityId:0});
 const acts=id=>m.core.history().filter(e=>e.type==='ItemEffect'&&e.active&&e.itemId===id);
 const cd=id=>m.itemEffects.activeCooldown(u,id),step=(s=.21)=>h.step(s,.02);
 return{h,a,m,u,t,hit,spell,acts,cd,step}
}

let count=0;
function test(name,fn){fn();console.log('PASS V26 gear',name);count++}
const auto=['youmuu','RAVENOUS_HYDRA','LOCKET_OF_THE_IRON_SOLARI','KNIGHTS_VOW','C_3077','TITANIC_HYDRA','STRIDEBREAKER','HEXTECH_GUNBLADE','PROFANE_HYDRA','ACTUALIZER','REDEMPTION','SHURELYAS_BATTLESONG','HEALTH_POTION','REFILLABLE_POTION'];
const buttons=['ZHONYAS_HOURGLASS','HEXTECH_ROCKETBELT','C_2420','C_3140','C_4003','MERCURIAL_SCIMITAR','GHOSTWALKERS_SCIMITAR','MIKAELS_BLESSING','ELIXIR_OF_IRON','ELIXIR_OF_SORCERY','ELIXIR_OF_WRATH'];
test('automatic items are excluded from the manual slots',()=>{
 const {h,a}=setup('LOCKET_OF_THE_IRON_SOLARI','ZHONYAS_HOURGLASS','C_3140','STRIDEBREAKER');
 for(const id of auto){assert(h.env.MobileItems.automatic(id),id);assert(!h.env.MobileItems.manual(id),id);assert(h.C.itemParams[id].triggerHint,id)}
 for(const id of buttons){assert(h.env.MobileItems.manual(id),id);assert(!h.env.MobileItems.automatic(id),id)}
 a.updateEquipmentUI();const ui=h.el('itemActives').innerHTML;
 assert.deepEqual([...ui.matchAll(/data-active-item="([^"]+)"/g)].map(x=>x[1]),['ZHONYAS_HOURGLASS','C_3140']);
});
for(const id of auto)test(id+' auto activates once, ignores manual input',()=>{
 const {a,m,u,hit,spell,acts,cd,step}=setup(id);
 assert(!a.useEquipment(id));assert.equal(cd(id),0);
 const friend=a.enemy('ashe',u.x-150,u.y,u.team);friend.role='adc';friend.stun=999;
 const tank=a.enemy('garen',u.x-45,u.y,u.team);tank.role='top';tank.stun=999;
 u.hp=.2*u.maxHp;u.lastHit=0;hit();spell();step(.21);
 const before=cd(id);assert(!a.useEquipment(id));
 if(id==='KNIGHTS_VOW')assert.equal(u.itemState.v12.vowTarget,friend.id);
 else assert(before>0,id);
 if(id==='LOCKET_OF_THE_IRON_SOLARI')assert(friend.shield>0&&u.shield>0);
 if(id==='HEALTH_POTION')assert(!u.items.includes(id));
 if(id==='REFILLABLE_POTION')assert.equal(u.itemState.v22.refill,1);
 if(id==='STRIDEBREAKER')assert(u.boost>0);
 hit();spell();step(.36);
 if(id==='C_3077'){
  // Component cleave reports DamageApplied rather than ItemEffect.
  assert.equal(m.core.history().filter(e=>e.type==='DamageApplied'&&e.itemId===id).length,1);
 }else assert.equal(acts(id).length,1,id);
 if(Number.isFinite(before)&&before>0)assert(cd(id)<before);
});
for(const id of buttons)test(id+' stays manual and accepts one command',()=>{
 const {a,m,u,t,hit,spell,acts,cd,step}=setup(id);u.level=18;a.recalc(u);
 const friend=a.enemy('ashe',u.x-120,u.y,u.team);friend.stun=999;
 u.hp=u.maxHp*.2;u.lastHit=0;hit();spell();step(.3);
 assert.equal(acts(id).length,0);assert.equal(cd(id),0);assert(u.items.includes(id));
 if(['C_3140','MERCURIAL_SCIMITAR'].includes(id)){m.core.apply(u,'STUN',2,t);step(.1);assert(u.stun>0)}
 assert(a.useEquipment(id,{target:friend,x:friend.x,y:friend.y}));
 if(['C_3140','MERCURIAL_SCIMITAR'].includes(id))assert.equal(u.stun,0);
 if(id==='ZHONYAS_HOURGLASS')assert(u.invulnerable>0);
 if(id.startsWith('ELIXIR_'))assert(!u.items.includes(id));
 if(['C_4003','GHOSTWALKERS_SCIMITAR'].includes(id)){
  assert(u.itemState.v22.anchor);assert(a.useEquipment(id));assert(!u.itemState.v22.anchor)
 }
 assert(!a.useEquipment(id));
});
test('no false trigger on low health alone, high health after hit or idle spell items',()=>{
 const {u,step,cd}=setup('LOCKET_OF_THE_IRON_SOLARI','ACTUALIZER','HEXTECH_GUNBLADE');
 u.hp=u.maxHp*.3;step(.21);u.hp=u.maxHp*.7;u.lastHit=.2;step(.21);
 for(const id of u.items)assert.equal(cd(id),0)
});
test('basic attack cannot prime a spell-only amplifier',()=>{
 const {u,step,cd,hit,spell}=setup('ACTUALIZER');hit();step();assert.equal(cd(u.items[0]),0);spell();step();assert(cd(u.items[0])>0)
});
test('fountain stops potion automation',()=>{
 const {h,u,step}=setup('HEALTH_POTION');const f=h.C.map.fountains[u.team];
 u.x=f.x;u.y=f.y;u.hp=u.maxHp*.12;step();assert(u.items.includes('HEALTH_POTION'))
});
console.log(count+' V26 gear checks passed');
