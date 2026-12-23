// 技能尺寸：LoL 英雄 = 端游数值 ×0.65；其他英雄保留项目原值。直接走战斗循环验证边界和借来的大招。
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const h=make(),{C,a,close}=h;
const unchanged={chainbreaker:505,zero:475,genji:475,ana:0,dva:575,zarya:425,dio:275,
  longsword_hunter:250,herrscher_of_the_void:400,xuefeng:300,anvil:500,great_sword:300,claude:700,cassidy:400,tracer:130};
// [技能序号, 端游数值]
const live={
  ashe:[1,{range:1200,projectileSpeed:2000}],
  garen:[2,{range:325,radius:325}],
  lux:[0,{range:1240,projectileSpeed:1200}],
  yasuo:[0,{range:450,width:80,tornadoRange:1150,projectileSpeed:1200}],
  masteryi:[0,{range:600}],
  khazix:[1,{range:1025,radius:275,projectileSpeed:1700}],
  sett:[2,{range:450,width:280,totalLength:900}],
  darius:[0,{range:460,radius:460,innerRadius:240}],
  illaoi:[2,{range:950,width:100,projectileSpeed:1900}]
};
for(const [id,[slot,fields]] of Object.entries(live))for(const [key,lol] of Object.entries(fields)){const got=C.heroes[id].skills[slot][key];assert(Math.abs(got-lol*.65)<.01,`${id} ${slot} ${key}: ${got} 应为 ${lol*.65}`)}
for(const [id,range] of Object.entries(unchanged))assert.equal(C.heroes[id].skills[0].range,range,id);
assert.equal(C.heroParams.chainbreaker.E.speed,1350);assert.equal(C.heroParams.chainbreaker.E.range,425);assert.equal(C.heroes.zarya.skills[3].projectileSpeed,1000);
console.log('PASS 9 live-size kits, 15 unchanged kits');
const g=h.reset('garen'),t1=a.enemy('lux',g.x+211,g.y),t2=a.enemy('lux',g.x+212,g.y);
for(const t of [t1,t2]){t.stun=999;t.hp=t.maxHp=10000}
h.ready(g,2);h.release(g,2,g);h.step(.12);assert(t1.hp<10000);assert.equal(t2.hp,10000);
console.log('PASS Garen E hits at 211, misses at 212');
const u=h.reset('chainbreaker'),v=a.enemy('lux',u.x+200,u.y);
h.ready(u,3);h.release(u,3,v);h.step(.4);
assert.equal(u.skills[3].stolenFrom,'lux');assert.equal(u.skills[3].range,2210);assert.equal(v.skills[3].range,u.skills[3].range);assert.equal(v.skills[3].width,u.skills[3].width);
console.log('PASS stolen R uses scaled range and width exactly once');
// 诺手 Q：内圈 156、外圈 299，按目标中心判定
const d=h.reset('darius'),[q,w,e,r]=d.skills;
close(q.radius,299);close(q.innerRadius,156);assert.equal(w.range,0);close(e.range,347.75);close(r.range,308.75);
const targets=[155,157,298,300].map(offset=>{const t=a.enemy('lux',d.x+offset,d.y);t.hp=t.maxHp=10000;t.armor=0;return t});
h.ready(d,0);d.hp=d.maxHp/2;assert(a.cast(d,0,d));h.step(.8);
const hits=targets.map(t=>10000-t.hp);assert(hits[1]>0);close(hits[0],hits[1]*.35);close(hits[2],hits[1]);assert.equal(hits[3],0);
assert.deepEqual(targets.map(t=>t.dariusBleed?.[d.id]?.stacks||0),[0,1,1,0]);
console.log('PASS Darius Q at 155, 157, 298, 300 and bleed');
const hook=h.reset('darius'),edge=a.enemy('lux',hook.x+347,hook.y),beyond=a.enemy('lux',hook.x+349,hook.y);
edge.radius=beyond.radius=0;h.ready(hook,2);assert(a.cast(hook,2,edge));h.step(1.02);close(edge.x-hook.x,97.5);close(beyond.x-hook.x,349);
const thief=h.reset('chainbreaker'),donor=a.enemy('darius',thief.x+305,thief.y);
h.ready(thief,3);h.release(thief,3,donor);h.step(.4);assert.equal(thief.skills[3].stolenFrom,'darius');close(thief.skills[3].range,308.75);
console.log('PASS Darius E reaches 347.75 and pulls to 97.5, borrowed R keeps 308.75');
