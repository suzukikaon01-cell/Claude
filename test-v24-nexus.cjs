'use strict';
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
for(const mode of ['SR','ARAM','TRAINING']){
 const h=make(),a=h.a,u=a.reset('zero',true,mode),{fountains:F}=h.C.map;
 for(const team of [0,1]){
  const n=a.units.find(v=>v.type==='nexus'&&v.team===team);
  const p=team?a.units.find(v=>v.type==='hero'&&v.team===team):u;
  const f=F[team],g={x:n.x+(n.x-f.x)*.93,y:n.y+(n.y-f.y)*.93};
  assert(n.collisionRadius>n.radius&&a.blocked(n.x,n.y,1));
  assert(!a.blocked(f.x,f.y,48));
  if(mode!=='TRAINING')assert(d(p,f)<=f.radius);
  for(const type of ['DASH','KNOCKBACK','BLINK','LEAP']){
   p.x=f.x;p.y=f.y;p.displacement=null;
   assert(a.m.core.startDisplacement(p,g,{type,duration:.35}));
   const end=p.displacement?.to||p;
   // 位移技能穿过水晶落在另一侧；被击退仍会被水晶挡住
   assert(d(end,n)>=n.collisionRadius+21.99&&(type==='KNOCKBACK'?d(end,f)<d(f,n):d(end,f)>d(f,n)),mode+type);
  }
  p.displacement=null;p.x=f.x;p.y=f.y;
  if(mode!=='TRAINING'){
   for(let i=0;i<650&&d(p,g)>5;i++){
    a.move(p,g,.02);assert(d(p,n)>=n.collisionRadius+21.99);
   }
   assert(d(p,g)<6,mode+' navigation '+d(p,g));
  }
 }
 const f=F[0],n=a.units.find(v=>v.type==='nexus'&&!v.team);
 if(mode==='SR'){
  u.x=n.x+425;u.y=n.y;u.gold=8000;
  assert(!a.canShop());assert(!a.buy('heartsteel'));
  u.hp=u.maxHp/3;u.hpRegen=0;u.mp=0;u.manaRegen=0;
  const hp=u.hp;h.step(.24);assert.equal(hp,u.hp);
  u.recall=.01;h.step(.02);assert(d(u,f)<1);assert(a.canShop());
  h.step(.51);assert(u.hp>hp+u.maxHp*.08&&u.mp>u.maxMana*.1);
  assert(a.buy('heartsteel'));
  const bad=a.units.find(v=>v.type==='hero'&&v.team===1);
  bad.x=f.x;bad.y=f.y;bad.stun=2;const bhp=bad.hp;h.step(.3);
  assert(bad.hp<bhp&&a.mode.fountainTarget(0)===bad);
 }
 u.hp=0;u.death=.01;h.step(.03);assert(d(u,f)<3);
 assert(a.canShop());
 if(mode!=='TRAINING'){
  a.clock(180);a.spawnWave();
  const wave=a.units.filter(v=>v.type==='minion'&&!v.tentacle);
  assert(wave.length>=12);
  for(let v of wave)assert(!a.blocked(v.x,v.y,v.radius));
 }
 console.log('PASS',mode,'fountains, spawn, nexus collision and displacements');
}

{
 // 摧毁守卫后，单独放一名近战兵。它需要发现水晶、走到边缘并正常出手。
 const h=make(),a=h.a;a.reset('zero',true,'SR');a.spawnWave();
 const n=a.units.find(v=>v.type==='nexus'&&v.team===1);
 for(const v of a.units)if(v.team===1&&v!==n){v.hp=0;v.death=200}
 const m=a.units.find(v=>v.team===0&&v.type==='minion');
 Object.assign(m,{x:n.x-480,y:n.y,hp:5000,maxHp:5000});n.attackCd=99;
 h.step(2,1/60);
 assert(d(n,m)>=n.collisionRadius+m.radius&&n.hp<n.maxHp);
 console.log('PASS melee minion attacks an exposed nexus from its edge');
}
