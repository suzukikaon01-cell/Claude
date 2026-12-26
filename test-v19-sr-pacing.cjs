// V19 召唤师峡谷：小兵移速125；普通营地按对局时间分批刷新；模拟时钟每帧最多补算4步。
const make=require('./test-harness.cjs'),assert=require('assert');let count=0;const test=(n,f)=>{f();console.log('PASS V19 '+n);count++};
test('minion base speed raised to 125',()=>{let h=make();h.a.reset('garen',true);assert.equal(h.C.minion.speed,125)});
test('first jungle spawns are independent of minion combat',()=>{
 const h=make();h.a.reset('garen',true);
 for(const [time,count] of [[54,0],[55,22],[66,22],[67,28],[174,28],[175,30]]){
   h.a.clock(time);h.a.jungle.tick(.01);
   assert.equal(h.a.units.filter(u=>u.monsterId&&u.hp>0).length,count,'time '+time)
 }
});
console.log(count+' V19 SR pacing tests passed');
