// 用改动前的配置作基准，检查缩放是否漏算或重复应用。
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const h=make(),{C,a,close}=h;
const unchanged={chainbreaker:505,zero:475,genji:475,ana:0,dva:575,zarya:425,dio:275,
  longsword_hunter:250,herrscher_of_the_void:400,xuefeng:300,anvil:500,great_sword:300,
  claude:700,cassidy:400,tracer:0};
const affected={
  ashe:[1,{range:500,projectileSpeed:900}],
  garen:[2,{range:325,radius:325}],
  lux:[0,{range:850,projectileSpeed:1200}],
  yasuo:[0,{range:250,width:30,tornadoRange:475,projectileSpeed:1100}],
  masteryi:[0,{range:600,chainRadius:550}],
  khazix:[1,{range:450,radius:180,projectileSpeed:1200}],
  sett:[2,{range:225,width:175}],
  darius:[0,{radius:260,innerRadius:116}],
  illaoi:[2,{range:600,width:100,projectileSpeed:1900}]
};
assert.deepEqual(Array.from(C.skillScaleV21.ids).sort(),Object.keys(affected).sort());
for(const [id,[slot,fields]] of Object.entries(affected)){
  for(const [key,before] of Object.entries(fields))close(C.heroes[id].skills[slot][key],before*.65);
}
for(const [id,range] of Object.entries(unchanged))assert.equal(C.heroes[id].skills[0].range,range,id);
assert.equal(C.heroes.ashe.stats.range,400);
assert.equal(C.heroParams.illaoi.W.tentacle_command_range,617.5);
assert.equal(C.heroParams.chainbreaker.E.speed,1350);
assert.equal(C.heroParams.chainbreaker.E.range,520);
assert.equal(C.heroes.zarya.skills[3].projectileSpeed,1000);
console.log('PASS 9 scaled kits, 15 unchanged kits, basic attack and chain speed');
// 边界判定直接走战斗循环。目标中心与旋转中心距离只相差 1 码。
const g=h.reset('garen'),t1=a.enemy('lux',g.x+211,g.y),t2=a.enemy('lux',g.x+212,g.y);
for(const t of [t1,t2]){t.stun=999;t.hp=t.maxHp=10000}
h.ready(g,2);h.release(g,2,g);h.step(.12);
assert(t1.hp<10000);assert.equal(t2.hp,10000);
assert.match(a.m.describe(g,2),/211\.25/);
console.log('PASS Garen E hits at 211, misses at 212, shows 211.25');
const u=h.reset('chainbreaker'),v=a.enemy('lux',u.x+200,u.y);
h.ready(u,3);h.release(u,3,v);h.step(.4);
assert.equal(u.skills[3].stolenFrom,'lux');
assert.equal(u.skills[3].range,1495);assert.equal(u.skills[3].width,91);
assert.equal(v.skills[3].range,u.skills[3].range);
console.log('PASS stolen R uses scaled range and width exactly once');
