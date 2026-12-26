'use strict';
const assert=require('node:assert/strict');
const make=require('./test-harness.cjs');
let passed=0;
function test(name,fn){
 const h=make(),a=h.a,r=a.m.runeEffects;
 const init=u=>{r.init(u,h.env.RunePages.lockRecommended(u.hero));return u};
 const reset=(full=false,mode='SR')=>{
  const p=init(mode==='SR'?h.reset('garen',full):a.reset('garen',true,mode));
  if(full)a.units.splice(0,a.units.length,p);
  return p;
 };
 fn({a,h,r,reset,enemy:(x,y)=>init(a.enemy('lux',x,y)),use:a.useEquipment});
 console.log('PASS vision',name);passed++;
}
test('黄眼施放限距、视野边界、隐身与到期清理',({h,a,r,reset,enemy,use})=>{
 const p=reset(),t=enemy(5090,3600);
 assert(!a.visibleTo(p,t));assert(use('WARD_TOTEM',{x:4900,y:3600}));
 const [w]=r.wards();assert.equal(w.x,4200);assert.equal(w.expires,90);assert(a.visibleTo(p,t));
 t.x=5101;assert(!a.visibleTo(p,t));t.x=5090;t.invisible=1;assert(!a.visibleTo(p,t));t.invisible=0;
 a.clock(91);h.step(.05);assert(!a.visibleTo(p,t));assert.equal(r.wards().length,0);assert(!a.units.includes(w));
});
test('真实草丛内守卫提供视野，草外不能透视',({a,reset,enemy,use,r})=>{
 const p=reset(true);p.x=1500;p.y=2860;
 const t=enemy(1160,2860);assert(a.brushAt(t)>=0);assert.equal(a.brushAt(p),-1);
 assert(use('WARD_TOTEM',p));assert(!a.visibleTo(p,t));
 a.clock(1);p.runeState.wardCharges=1;
 assert(use('WARD_TOTEM',t));assert(a.visibleTo(p,t));assert.equal(r.wards().length,2);
});
test('不能插在峡谷墙内或透墙照亮，失败不扣次数',({a,reset,enemy,use,r})=>{
 const p=reset(true);p.x=1560;p.y=4520;
 const t=enemy(2440,4520);assert(a.blocked(1800,4520,12));
 assert(!use('WARD_TOTEM',{x:1800,y:4520}));assert.equal(r.wards().length,0);
 assert(use('WARD_TOTEM',p));assert(!a.visibleTo(p,t));
});
test('饰品攒两次、逐次冷却，调换不刷新',({a,r,reset,use})=>{
 const p=reset(true);r.visionKit(p);const s=p.runeState;
 assert.equal(s.wardCharges,1);a.clock(120);assert(use('WARD_SWAP'));assert.equal(s.wardReadyAt,170);
 assert(use('WARD_SWAP'));assert.equal(s.wardReadyAt,240);
 a.clock(240);r.visionKit(p);assert.equal(s.wardCharges,2);
 assert(use('WARD_TOTEM',p));assert(!use('WARD_TOTEM',p));a.clock(241);assert(use('WARD_TOTEM',p));
 assert.equal(s.wardCharges,0);a.clock(479);assert(!use('WARD_TOTEM',p));a.clock(480);r.visionKit(p);assert.equal(s.wardCharges,1);
});
test('扫描让隐藏的眼可见并禁用其视野，结束后恢复',({a,h,r,reset,enemy,use})=>{
 const p=reset(true);assert(use('WARD_SWAP'));p.x=7400;p.y=7400;
 const t=enemy(7610,7460),w=r.placeWard(t,{x:7510,y:7420});assert(w);assert(!a.visibleTo(p,w));
 assert(use('WARD_TOTEM'));assert(a.visibleTo(p,w));assert(!r.activeWard(w));assert(!use('WARD_TOTEM'));
 a.clock(7);h.step(.05);assert(!a.visibleTo(p,w));assert(r.activeWard(w));
});
test('技能不会打眼，三次实际普攻排眼并获得30金币',({a,h,r,reset,enemy,use})=>{
 const p=reset(),t=enemy(3890,3600),w=r.placeWard(t,{x:3690,y:3600});
 assert(!a.canBeTarget(p,w));r.switchKit(p);assert(use('WARD_TOTEM'));assert(a.canBeTarget(p,w));
 a.m.deal(w,1000,p,'true',{abilityId:'Q'});assert.equal(w.hp,3);
 const start=p.gold;
 for(let n=1;n<=3;n++){assert(a.attack(p,w));h.step(1.8);assert.equal(w.hp,3-n)}
 assert(!a.units.includes(w));h.close(p.gold-start-h.C.passiveGold*a.time,30);
});
test('真眼花费、携带上限、地图上限与回城限制',({a,r,reset,enemy,use})=>{
 const p=reset(true),s=p.runeState,g=p.gold;
 assert(use('WARD_BUY'));assert(use('WARD_BUY'));assert(!use('WARD_BUY'));assert.equal(p.gold,g-150);assert.equal(s.controlWards,2);
 p.x=7400;p.y=7400;assert(!use('WARD_BUY'));assert(!use('WARD_SWAP'));
 const t=enemy(7610,7460),w=r.placeWard(t,{x:7510,y:7420});assert(w);
 assert(use('WARD_CONTROL',p));const v=r.wards()[1];assert.equal(v.hp,4);assert(v.control);assert(a.visibleTo(t,v));assert(a.visibleTo(p,w));assert(!r.activeWard(w));
 a.clock(1);assert(use('WARD_CONTROL',p));assert.equal(v.hp,0);assert.equal(s.controlWards,0);a.clock(2);assert(!use('WARD_CONTROL',p));
});
test('极地大乱斗禁用视野道具',({reset,use,r})=>{
 const p=reset(true,'ARAM');for(const id of ['WARD_BUY','WARD_SWAP','WARD_CONTROL','WARD_TOTEM'])assert(!use(id,p));assert.equal(r.wards().length,0);
});
console.log(passed+' ward checks passed');
