// V21：基础数值对齐端游（lol-stats-v21.js）。1 级 / 18 级生命、攻击、双抗按端游成长公式计算，缚链者沿用玩家资料表。
// V26 全英雄平衡在这张底表上再微调 10 名非联盟英雄，微调后的数字见 test-v26-balance.cjs；这里先设回底表再核对成长公式。
const fixture=require('./test-fixture-v26.cjs'),make=fixture(...Object.keys(fixture.OLD)),assert=require('assert');const h=make(),S=h.C.lolBaseStats;
assert(S,'lol stats table loaded');const f=n=>(n-1)*(.7025+.0175*(n-1));
for(let id of Object.keys(h.C.heroes)){if(id==='chainbreaker')continue;let v=S[id];assert(v,id+' has an LoL-level stat line');
 for(let lv of [1,18]){let u=h.reset(id);u.items=[];u.level=lv;h.a.m.recalc(u);let k=f(lv);
  assert(Math.abs(u.maxHp-(v[0]+v[1]*k))<1,id+' hp L'+lv+' '+u.maxHp);if(id!=='longsword_hunter')assert(Math.abs(u.attack-(v[4]+v[5]*k))<1,id+' ad L'+lv);// 猎剑者的攻击力由自身被动换算
  assert(Math.abs(u.armor-(v[6]+v[7]*k))<1,id+' armor L'+lv+' '+u.armor);assert(Math.abs(u.mr-(v[8]+v[9]*k))<1,id+' mr L'+lv)}}
let ashe=h.reset('ashe');ashe.items=[];ashe.level=18;h.a.m.recalc(ashe);assert.equal(Math.round(ashe.maxHp),2327);
console.log('PASS base stats: every hero on LoL-level base stats and growth (Ashe L18 2327 HP)');
