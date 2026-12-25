'use strict';
// 小兵和野区的收益按英雄联盟手游的规则：两人吃线经验各 70%，三人各 46.7%；补刀的人拿全额金币，队友补刀拿 50%，没人补刀拿 40%。大乱斗不变
const assert=require('assert'),make=require('./test-harness.cjs');let n=0;const test=(name,f)=>{f();n++;console.log('PASS',name)},near=(a,b,m)=>assert(Math.abs(a-b)<.01,`${m} ${a} ≠ ${b}`);
function lane(count,mode,by){const h=make(),u=mode?h.a.reset('ashe',true,mode):h.reset('ashe'),X=u.x,Y=u.y;for(const v of h.a.units)if(v!==u&&v.type==='hero'){v.x=-9000;v.y=-9000}
 const allies=[];for(let k=1;k<count;k++)allies.push(h.a.enemy(['garen','lux','sett','darius'][k-1],X+40*k,Y,u.team));for(const v of [u,...allies]){v.level=10;v.xp=0;v.gold=0;v.questXpMult=1;v.goldFloatPending=0}
 const m={...allies[0]??h.a.enemy('garen',X,Y),id:99901,type:'minion',team:1-u.team,hero:undefined,hp:1,maxHp:100,death:0,_killedLife:undefined,gold:55,level:1,x:X+30,y:Y,items:[]};h.a.units.push(m);h.a.die(m,by===undefined?u:by);return{h,u,allies,xp:h.C.minion.xp*h.C.experienceMultiplier,gold:55*h.C.minionGoldMultiplier}}
test('一个小兵 24 金币、72 经验（原来 38.5、90）',()=>{const o=lane(1);near(o.u.xp,72,'经验');near(o.u.gold,24.2,'金币')});
test('两人吃线：经验各 70%，队友补刀拿一半金币，补刀的人拿全额',()=>{const o=lane(2);near(o.u.xp,o.xp*.7,'经验');near(o.allies[0].xp,o.xp*.7,'队友经验');near(o.u.gold,o.gold,'补刀');near(o.allies[0].gold,o.gold*.5,'没补刀')});
test('没人补刀：每人拿 40%',()=>{const o=lane(2,undefined,null);near(o.u.gold,o.gold*.4,'漏刀');near(o.allies[0].gold,o.gold*.4,'漏刀');near(lane(1,undefined,null).u.gold,24.2*.4,'单人漏刀')});
test('三人各 46.7%，五人各 28%；金币不按人数分',()=>{near(lane(3).u.xp,72*1.4/3,'三人');near(lane(5).allies[3].xp,72*.28,'五人');near(lane(5).allies[3].gold,24.2*.5,'五人金币')});
test('大乱斗照旧：每人 90 经验，补刀 38.5 金币，其他人六成',()=>{const o=lane(2,'ARAM'),g=55*.7;near(o.u.xp,90*(o.h.C.aram.kill_xp_multiplier||1),'经验');near(o.u.gold,g,'补刀');near(o.allies[0].gold,g*.6,'金币')});
test('14 分钟后小兵金币多两成（手游从 13:30 起每波都有炮车），被动金币每秒 3',()=>{const h=make(),{C}=h;assert.deepEqual(JSON.parse(JSON.stringify(C.minionGoldByMinute)),[[0,1],[14,1.2]]);assert.equal(C.passiveGold,3);const u=h.reset('ashe');for(const v of h.a.units)if(v!==u&&v.type==='hero')v.x=v.y=-9000;const g=u.gold;h.step(5);assert(Math.abs(u.gold-g-15)<.2,'5 秒 '+(u.gold-g))});
test('六种普通野怪金币 ×1.35、经验 ×1.55，河道蟹和大型目标不变',()=>{const h=make();h.a.reset('garen',true);h.a.clock(400);for(let k=0;k<3;k++)h.a.jungle.tick(.01);const defs=new Map(h.env.MONSTERS_V14.map(m=>[m.id,m])),seen=new Set;for(const v of h.a.units){if(!v.monsterId||!(v.hp>0))continue;const d=defs.get(v.monsterId),camp=h.C.map.camps.find(c=>c.campId===v.campId).campTerrainType==='JUNGLE';seen.add(v.monsterId);
 if(camp){assert.equal(v.gold,Math.round(d.gold*h.C.jungleReward.gold),v.monsterId);assert.equal(v.xp,Math.round(d.xp*h.C.jungleReward.xp*(1+.5*(v.monsterLevel-1)/11)),v.monsterId)}else if(v.monsterId!=='RIFT_SCUTTLER')assert.equal(v.gold,d.gold,v.monsterId)}assert(seen.has('GROMP')&&seen.has('BLUE_SENTINEL')&&seen.has('RIFT_SCUTTLER'),[...seen].join())});
console.log('小兵和野区收益：'+n+' 项通过');
