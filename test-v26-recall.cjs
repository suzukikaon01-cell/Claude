'use strict';
const assert=require('node:assert/strict');
const make=require('./test-harness.cjs');
let passed=0;
function test(name,fn){
 const h=make(),a=h.a,p=h.reset('garen');
 const recall=()=>h.el('recallBtn').onclick();
 fn({h,a,p,recall});
 console.log('PASS recall',name);passed++;
}
function atHome(h,u){
 const f=h.C.map.fountains[u.team];
 return Math.hypot(f.x-u.x,f.y-u.y)<=f.radius;
}
test('玩家完整引导6秒后返回己方泉水',({h,p,recall})=>{
 recall();assert.equal(p.recall,6);h.step(5.95);h.close(p.recall,.05);assert(!atHome(h,p));
 h.step(.05);assert.equal(p.recall,0);h.close(p.questRecallAt,6);assert(atHome(h,p));
});
test('摇杆打断回城，松开后不再传送',({h,p,recall})=>{
 recall();h.step(1);assert(p.recall>0);h.a.walk(1,0);h.step(.1);assert.equal(p.recall,0);
 h.a.walk(0,0);h.step(5);assert(!atHome(h,p));
});
test('受到敌方伤害时立即打断',({h,a,p,recall})=>{
 const t=a.enemy('lux',3700,3600);recall();h.step(1);
 const before=p.hp;a.m.deal(p,30,t,'true');assert(p.hp<before);assert.equal(p.recall,0);
 h.step(5);assert(!atHome(h,p));
});
test('再次点击可以取消并从头引导',({h,p,recall})=>{
 recall();h.step(2);recall();assert.equal(p.recall,0);recall();assert.equal(p.recall,6);
});
test('低生命值AI自动回城也需6秒',({h,a})=>{
 const bot=a.enemy('garen',7300,7300);bot.stun=0;bot.hp=40;bot.retreat=true;
 h.step(1/120);const started=a.time;assert.equal(bot.recall,6);
 h.step(5.95);h.close(bot.recall,.05);assert(!atHome(h,bot));
 h.step(.05);assert.equal(bot.recall,0);h.close(bot.questRecallAt-started,6);assert(atHome(h,bot));
});
test('极地大乱斗禁用普通回城',({a,recall})=>{
 const u=a.reset('garen',true,'ARAM');recall();assert.equal(u.recall,0);
});
console.log(passed+' recall checks passed');
