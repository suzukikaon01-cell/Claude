// 用改动前的配置作基准，检查缩放是否漏算或重复应用。
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const h=make(),{C,a,close}=h;
const unchanged={sett:0,chainbreaker:505,zero:475,genji:475,ana:0,dva:575,zarya:425,dio:275,
  longsword_hunter:313,herrscher_of_the_void:400,xuefeng:300,anvil:500,great_sword:300,
  claude:700,cassidy:400,tracer:130,illaoi:650};
const affected={
  ashe:[1,{range:500,projectileSpeed:900}],
  garen:[2,{range:325,radius:325}],
  lux:[0,{range:850,projectileSpeed:1200}],
  yasuo:[0,{range:450,width:80,tornadoRange:1150,projectileSpeed:1200}],
  masteryi:[0,{range:600,chainRadius:550}],
  khazix:[1,{range:450,radius:180,projectileSpeed:1200}]
};
assert.deepEqual(Array.from(C.skillScaleV21.ids).sort(),Object.keys(affected).sort());
for(const [id,[slot,fields]] of Object.entries(affected)){
  for(const [key,before] of Object.entries(fields))close(C.heroes[id].skills[slot][key],before*.65);
}
{const S=C.heroes.sett.skills;assert.deepEqual([S[1].range,S[1].width,S[2].range,S[2].width,S[2].totalLength,S[3].range,S[3].radius,S[3].travel],[400,375,225,175,450,375,450,600],'sett original sizes')}
for(const [id,range] of Object.entries(unchanged))assert.equal(C.heroes[id].skills[0].range,range,id);
assert.equal(C.heroes.ashe.stats.range,400);
assert.equal(C.heroParams.illaoi.W.tentacle_command_range,950);{const I=C.heroes.illaoi.skills;assert.deepEqual([I[0].range,I[0].width,I[2].range,I[2].width,I[2].projectileSpeed,I[3].radius],[650,150,600,100,1900,450],'illaoi original sizes')}
assert.equal(C.heroParams.chainbreaker.E.speed,1350);
assert.equal(C.heroParams.chainbreaker.E.range,425);
assert.equal(C.heroes.zarya.skills[3].projectileSpeed,1000);
console.log('PASS 7 scaled kits, 16 unchanged kits, basic attack and chain speed');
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

// 诺手只沿用端游的内外圈比例，保留项目原有的施法距离。使用点碰撞体隔离目标体积补偿。
const d=h.reset('darius'),[q,w,e,r]=d.skills;
assert.equal(q.range,260);assert.equal(q.radius,260);close(q.innerRadius/q.radius,240/460);
assert.equal(w.range,0);assert.equal(e.range,330);assert.equal(r.range,330);
for(const params of [C.heroParams.darius,C.heroes.darius.params]){
  close(params.Q.inner_radius,q.innerRadius);assert.equal(params.Q.outer_radius,q.radius);
  assert.equal(params.E.range,e.range);assert.equal(params.R.range,r.range);
}
const targets=[135,136,260,261].map(offset=>{
  const t=a.enemy('lux',d.x+offset,d.y);t.radius=0;t.hp=t.maxHp=10000;t.armor=0;return t;
});
h.ready(d,0);d.hp=d.maxHp/2;
assert(a.cast(d,0,d));h.step(.7);
const hits=targets.map(t=>10000-t.hp);
assert(hits[1]>0);close(hits[0],hits[1]*.35);close(hits[2],hits[1]);assert.equal(hits[3],0);
assert.deepEqual(targets.map(t=>t.dariusBleed?.[d.id]?.stacks||0),[0,1,1,0]);
assert(a.m.describe(d,0).includes('内圈半径 135.65'));
require('node:vm').runInContext(require('node:fs').readFileSync('dist/skill-tooltips-v20.js','utf8'),h.env);
assert(h.env.SkillTooltipV20.html(d,0).includes('斧柄半径 135.65 码，斧刃外沿 260 码'));
console.log('PASS Darius Q at 135, 136, 260, 261, bleed and tooltip');
const hook=h.reset('darius'),edge=a.enemy('lux',hook.x+330,hook.y),beyond=a.enemy('lux',hook.x+331,hook.y);
edge.radius=beyond.radius=0;h.ready(hook,2);assert(a.cast(hook,2,edge));h.step(1.02);
close(edge.x-hook.x,75);close(beyond.x-hook.x,331);
const thief=h.reset('chainbreaker'),donor=a.enemy('darius',thief.x+320,thief.y);
h.ready(thief,3);h.release(thief,3,donor);h.step(.4);
assert.equal(thief.skills[3].stolenFrom,'darius');assert.equal(thief.skills[3].range,330);
console.log('PASS Darius E reaches 330 and pulls to 75, borrowed R retains 330');
