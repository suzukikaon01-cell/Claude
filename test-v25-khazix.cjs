'use strict';
// 卡兹克：Q 保持用户定的 V25.1 数值；默认推荐不再是攻速装（11 级单挑：攻速装 37%，黑切 + 血拳 75%）
const assert=require('assert'),h=require('./test-harness.cjs')(),{a,C}=h;let n=0;const test=(name,f)=>{f();n++;console.log('PASS',name)},near=(x,y,e=.6)=>assert(Math.abs(x-y)<e,x+' ≠ '+y);
const cast=(rank,alone)=>{const u=h.reset('khazix');u.items=['C_1038','C_1038'];a.recalc?.(u);h.a.m.recalc?.(u);const t=a.enemy('garen',u.x+90,u.y);t.stun=99;t.armor=0;t.hpRegen=0;t.hp=t.maxHp=9000;if(!alone){const m=a.enemy('ashe',t.x+60,t.y,t.team);m.stun=99}h.ready(u,0,rank);u.crit=0;const hp=t.hp;h.release(u,0,{x:t.x,y:t.y,target:t});h.step(.05);return{u,dealt:hp-t.hp,bad:u.attack-u.baseAttack}};
test('Q 75～180 + 130% 额外 AD，孤立目标 ×2.1，冷却 5～3.5 秒',()=>{for(let r=1;r<=5;r++){const q=cast(r,false),base=[75,101.25,127.5,153.75,180][r-1]+1.3*q.bad;assert(q.bad>=60,'额外 AD '+q.bad);near(q.dealt,base);const o=cast(r,true);near(o.dealt,base*2.1);near(o.u.cd[0],[5,4.625,4.25,3.875,3.5][r-1],.15)}});
test('推荐出装：前三件都不是攻速装，六件都买得到',()=>{const I=h.env.ItemSystem,rec=I.recommended('khazix');assert.equal(rec.length,6);assert.equal(new Set(rec).size,6);for(const id of rec){const i=I.get(id);assert(i,id);assert(!(i.stats?.bonusAS>0),id+' 带攻速')}});
console.log('卡兹克：'+n+' 项通过');
