'use strict';
// 端游的分经验规则：一个人吃线拿全额，两个人各 65%，三个人各 43.3%；没补到刀的金币同样分，补刀的人照拿全额。大乱斗不变
const assert=require('assert'),make=require('./test-harness.cjs');let n=0;const test=(name,f)=>{f();n++;console.log('PASS',name)},near=(a,b,m)=>assert(Math.abs(a-b)<.01,`${m} ${a} ≠ ${b}`);
function lane(count,mode){const h=make(),u=mode?h.a.reset('ashe',true,mode):h.reset('ashe'),X=u.x,Y=u.y;for(const v of h.a.units)if(v!==u&&v.type==='hero'){v.x=-9000;v.y=-9000}
 const allies=[];for(let k=1;k<count;k++)allies.push(h.a.enemy(['garen','lux','sett','darius'][k-1],X+40*k,Y,u.team));for(const v of [u,...allies]){v.level=10;v.xp=0;v.gold=0;v.questXpMult=1;v.goldFloatPending=0}
 const m={...allies[0]??h.a.enemy('garen',X,Y),id:99901,type:'minion',team:1-u.team,hero:undefined,hp:1,maxHp:100,death:0,_killedLife:undefined,gold:55,level:1,x:X+30,y:Y,items:[]};h.a.units.push(m);h.a.die(m,u);return{h,u,allies,xp:h.C.minion.xp*h.C.experienceMultiplier,gold:55*h.C.minionGoldMultiplier}}
test('单人吃线：经验和金币全额',()=>{const o=lane(1);near(o.u.xp,o.xp,'经验');near(o.u.gold,o.gold,'金币')});
test('两人吃线：经验各 65%，没补刀的金币也只有原来的 65%，补刀全额',()=>{const o=lane(2);near(o.u.xp,o.xp*.65,'经验');near(o.allies[0].xp,o.xp*.65,'队友经验');near(o.u.gold,o.gold,'补刀');near(o.allies[0].gold,o.gold*.6*.65,'没补刀')});
test('三人：各 43.3%；五人：各 26%',()=>{near(lane(3).u.xp,90*1.3/3,'三人');near(lane(5).allies[3].xp,90*.26,'五人')});
test('大乱斗照旧：每人全额经验，小兵金币还是 55×0.7，被动按大乱斗自己的',()=>{const o=lane(2,'ARAM'),g=55*.7;near(o.u.xp,o.xp*(o.h.C.aram.kill_xp_multiplier||1),'经验');near(o.u.gold,g,'补刀');near(o.allies[0].gold,g*.6,'金币')});
test('峡谷小兵金币对齐端游：一波 6 个平均每个约 21，14/25/30 分钟后 25/29/32',()=>{const h=make(),{C}=h;assert.equal(C.minionGoldMultiplier,.38);
 // 端游每分钟满刀：0～14 分 30 秒一波、三波一炮车；14～25 分 25 秒一波、两波一炮车（炮车波少一个近战）；25～30 分每波炮车；30 分后 20 秒一波、远程也少一个
 const pc=[(105+20)*2,(105+(60-21)/2)*60/25,(105-21+60)*60/25,(105-21-14+60)*3],mine=C.minionGoldByMinute.map(([,k])=>55*C.minionGoldMultiplier*k*12);mine.forEach((v,i)=>assert(Math.abs(v/pc[i]-1)<.05,i+' 档 '+v+' 端游 '+pc[i]))});
test('被动金币：1:05 才开始，每 10 秒 20.4',()=>{const h=make(),u=h.reset('ashe');for(const v of h.a.units)if(v!==u&&v.type==='hero')v.x=v.y=-9000;const gain=(t,s)=>{h.a.clock(t);const g=u.gold;h.step(s);return u.gold-g};assert.equal(h.C.passiveGoldStart,65);near(gain(10,5),0,'开局');const g=gain(200,10);assert(Math.abs(g-20.4)<.3,'10 秒 '+g)});
console.log('下路分经验：'+n+' 项通过');
