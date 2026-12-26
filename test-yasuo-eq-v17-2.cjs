'use strict';
// EQ：在 E 冲刺中按 Q，冲刺结束时以亚索当时的位置出环斩（端游规则）。
const assert=require('assert'),make=require('./test-harness.cjs');let n=0;
function test(name,fn){fn();n++;console.log('PASS Yasuo EQ '+name)}
// 目标放在冲刺终点附近；dash 目标在 150 处，冲刺固定 261.25
function fixture(third=false,config){
 let h=make(config),u=h.reset('yasuo'),a=h.a.enemy('garen',u.x+150,u.y),t=h.a.enemy('lux',u.x+330,u.y);
 for(let v of [a,t]){v.hp=v.maxHp=1e5;v.armor=v.hpRegen=0}
 let z=u.championState??={};z.qStacks=third?2:0;z.qExpires=h.a.time+6;
 h.ready(u,2);assert(h.a.cast(u,2,a));assert(u.displacement,'E dashes at once');let end=u.displacement.endTime;
 h.step(.05);h.ready(u,0,5);assert(h.a.cast(u,0,{x:u.x-100,y:u.y}));assert.equal(u.castWindup||0,0,'EQ has no cast time');
 return{...h,u,t,first:a,end,get left(){return end-h.a.time},get hits(){return h.a.m.core.history().filter(e=>e.type==='DamageApplied'&&e.sourceId===u.id&&e.abilityId===0)}}}
test('slash and knock-up wait for the end of the dash',()=>{let f=fixture(true);f.step(f.left-.04);assert.equal(f.hits.length,0);assert(!f.t.airborne);f.step(.08);assert(f.hits.some(e=>e.targetId===f.t.id));assert(f.t.airborne>.75&&f.t.airborne<=.9);let c=f.hits.length;f.step(.3);assert.equal(f.hits.length,c)});
test('first and second Q stack without knock-up',()=>{let f=fixture();f.step(f.left+.04);assert.equal(f.hits.filter(e=>e.targetId===f.t.id).length,1);assert(!f.t.airborne);assert.equal(f.u.championState.qStacks,1)});
test('positions are read at the end of the dash',()=>{let f=fixture(true),b=f.a.enemy('garen',f.u.x+900,f.u.y);b.hp=b.maxHp=1e5;f.step(f.left-.05);f.t.x=f.u.x+600;b.x=f.u.x+100;f.step(.09);assert(!f.hits.some(e=>e.targetId===f.t.id));assert(f.hits.some(e=>e.targetId===b.id));assert(b.airborne>0)});
test('radius is measured to the center of the target',()=>{for(let [gap,expected]of[[117,true],[121,false]]){let f=fixture();f.t.stun=9;f.step(f.left-.02);f.t.x=f.u.displacement.to.x+gap;f.t.y=f.u.y;f.a.m.core.spatial.update(f.t);f.step(.05);assert.equal(f.hits.some(e=>e.targetId===f.t.id),expected,'gap '+gap)}});
test('Flash during the dash slashes at the new location',()=>{let f=fixture(true),b=f.a.enemy('garen',f.u.x,f.u.y+300);b.hp=b.maxHp=1e5;b.stun=9;f.u.displacement=null;f.u.y+=260;f.a.m.core.spatial.update(f.u);f.step(.03);assert(f.hits.some(e=>e.targetId===b.id));assert(!f.hits.some(e=>e.targetId===f.t.id))});
test('a stun during the dash cancels the slash but Q stays on cooldown',()=>{let f=fixture(true);f.a.m.control(f.u,'stun',.2,f.t,{});f.step(.6);assert.equal(f.hits.length,0);assert(f.u.cd[0]>0)});
test('no basic attack while dashing nor for 0.5 s after an EQ',()=>{let f=fixture();f.first.x=f.u.x+60;assert(!f.a.m.attack(f.u,f.first,{buffer:false}));f.step(f.left+.02);f.first.x=f.u.x+60;f.first.y=f.u.y;assert(!f.a.m.attack(f.u,f.first,{buffer:false}));f.step(.44);assert(!f.a.m.attack(f.u,f.first,{buffer:false}));f.step(.08);f.first.x=f.u.x+60;assert(f.a.m.attack(f.u,f.first,{buffer:false}))});
test('source reset cancels the slash',()=>{let f=fixture(true);f.a.m.clearTransient(f.u);f.u.displacement=null;f.step(.6);assert.equal(f.hits.length,0)});
test('Q outside a dash is an ordinary immediate thrust',()=>{let h=make(),u=h.reset('yasuo'),t=h.a.enemy('lux',u.x+100,u.y);h.ready(u,0,5);h.release(u,0,t);assert(h.a.m.core.history().some(e=>e.type==='DamageApplied'&&e.abilityId===0));assert(!u.championState.eqPending?.length)});
test('time stop pauses the pending slash',()=>{let f=fixture(true),d=f.a.enemy('dio',f.u.x+10,f.u.y);d.player=true;d.stun=0;let left=f.left,stop=f.a.m.temporal.begin(d,f.u,f.a.m.event(d,3));f.step(.7);assert.equal(f.hits.length,0);f.a.m.temporal.end(stop.id);f.step(left-.04);assert.equal(f.hits.length,0);f.step(.1);assert(f.hits.length>0)});
console.log('YASUO EQ V17.2: '+n+' tests passed');
