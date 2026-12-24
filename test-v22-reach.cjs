'use strict';
// 近战普攻距离：两人中心的距离按地图比例对上端游（含双方身体），比原来远；远程不变。
const assert=require('assert'),h=require('./test-harness.cjs')(),{a,C}=h;let n=0;const test=(name,fn)=>{fn();n++;console.log('PASS '+name)};
const LOL={garen:175,yasuo:175,masteryi:175,darius:175,fizz:175,anvil:175,chainbreaker:175,great_sword:175,khazix:125,sett:125,illaoi:125,akali:125,zed:125,katarina:125,talon:125,ekko:125};
test('近战射程 =（端游射程 + 双方身体 130）×0.65 − 对方身体 15，取整到 5',()=>{for(const [id,lol] of Object.entries(LOL)){const u=h.reset(id);assert.equal(u.range,Math.round(((lol+130)*.65-15)/5)*5,id);assert.equal(C.heroParams[id].BASE.attack_range,u.range,id+' 参数表同步')}});
test('没有哪个近战低于 150 码，也都还算近战；远程一个没动',()=>{for(const id of Object.keys(C.heroes)){const u=h.reset(id);if(id==='vendetta')assert.equal(u.range,206,'斩仇照原版 4.3 米 × 48 码');else if(a.m.isMelee(u))assert(u.range>=150&&u.range<=200,id+' '+u.range)}
 for(const [id,r] of [['ashe',412],['lux',379.5],['vayne',379.5],['jinx',363.25],['caitlyn',444.5],['ezreal',379.5],['tracer',285],['genji',375]])assert.equal(h.reset(id).range,r,id)});
test('站在新距离上真的能打到，再远一点打不到',()=>{for(const id of ['zed','sett','garen','anvil','chainbreaker']){const u=h.reset(id),t=a.enemy('garen',u.x+u.range+14,u.y);u.crit=0;t.stun=99;const hp=t.hp;assert(a.attack(u,t),id+' 该打得到');h.step(.8);assert(t.hp<hp,id+' 没造成伤害');
  const v=h.reset(id),far=a.enemy('garen',v.x+v.range+17,v.y);far.stun=99;assert(!a.attack(v,far),id+' 不该打得到')}});
test('泰隆在普攻距离内用 Q 一定是近身暴击那一种',()=>{const u=h.reset('talon');assert(C.heroParams.talon.Q.melee>=u.range+22)});
console.log('v22 reach: '+n+' 项通过');
