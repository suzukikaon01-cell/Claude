'use strict';
// V34 全英雄手感：通用操作规则（预输入、点一下就打、边普攻边放技能、打不断的强化普攻、移速软上限、收招）和逐英雄的改动
const assert=require('assert'),make=require('./test-harness.cjs'),DT=1/60;let n=0;
const test=(name,f)=>{f();n++;console.log('PASS V34 feel '+name)},near=(a,b,e,m)=>assert(Math.abs(a-b)<=e,m+': '+a+' vs '+b);
const H=make(),C=H.C,L=C.lolFeelV21;
function duel(id,gap=90,o={}){const h=H,a=h.a,u=a.reset(id);a.walk(0,0);u.level=o.level||11;for(let i=0;i<4;i++)h.ready(u,i,i===3?2:3);a.m.recalc(u);u.crit=0;u.hpRegen=0;u.x=2000;u.y=2000;a.m.core.spatial.update(u);const t=a.enemy('garen',2000+gap,2000);t.hp=t.maxHp=1e6;t.stun=999;t.armor=t.mr=0;h.step(DT,DT);u.attackCd=0;return{h,a,u,t,m:a.m}}
const btn=down=>H.el('attackTouch').listeners[down?'pointerdown':'pointerup'].forEach(f=>f({preventDefault(){},pointerId:1}));
const until=(h,fn,max=4)=>{let s=0;while(!fn()&&s<max){h.step(DT,DT);s+=DT}assert(fn(),'等待超时');return s};

test('冷却剩 0.5 秒以内就能先按技能，转好立即放出；还差更多时不记',()=>{
 const{h,a,u}=duel('garen');u.cd[1]=.45;assert(a.cast(u,1,u));assert(!(u.guard>0));until(h,()=>u.guard>0,.6);
 const b=duel('garen');b.u.cd[1]=.8;b.a.cast(b.u,1,b.u);b.h.step(1,DT);assert(!(b.u.guard>0),'0.8 秒前按的不该记住');
 const e=duel('ezreal',300);e.u.cd[0]=.3;e.a.cast(e.u,0,e.t);e.h.step(.6,DT);assert(!e.u.pendingCast&&e.u.cd[0]<1,'伊泽瑞尔 Q 仍是 0.2 秒')});
test('普攻冷却中点一下（马上松手）：转好就打一次，只打一次；推摇杆或放别的技能会取消',()=>{
 let{h,a,u,t}=duel('ashe',200),hits=0;const off=[];a.m.core.on('AttackStarted',e=>{if(e.sourceId===u.id)hits++});
 u.attackCd=.9;btn(true);btn(false);h.step(.8,DT);assert.equal(hits,0);h.step(3,DT);assert.equal(hits,1,'次数 '+hits);
 ({h,a,u,t}=duel('ashe',200));hits=0;a.m.core.on('AttackStarted',e=>{if(e.sourceId===u.id)hits++});u.attackCd=.9;btn(true);btn(false);h.step(.2,DT);a.walk(0,.9);h.step(.1,DT);a.walk(0,0);h.step(2,DT);assert.equal(hits,0,'走开后不该再打')});
test('按住普攻再松手，不会多打一下',()=>{const{h,a,u}=duel('ashe',200);let hits=0;a.m.core.on('AttackStarted',e=>{if(e.sourceId===u.id)hits++});btn(true);h.step(.6,DT);until(h,()=>u.attackCd>0&&u.attackCd<.08,3);const k=hits;btn(false);h.step(2,DT);assert.equal(hits,k)});
test('按住普攻、目标差一点够不着：自己走过去打；离得远就不动',()=>{
 let{h,u,t}=duel('ashe',560),x=u.x,hp=t.hp;btn(true);h.step(3,DT);btn(false);assert(u.x>x+50&&t.hp<hp,'x '+u.x);
 ({h,u,t}=duel('ashe',900));x=u.x;btn(true);h.step(1,DT);btn(false);assert.equal(u.x,x)});
test('不打断普攻的技能：前摇中按下立即生效，这一下普攻照常打出去',()=>{
 for(const [id,slots] of Object.entries(L.weave))for(const i of slots){if(id==='zarya'&&i===2)continue;/* 要有队友 */const{h,a,u,t}=duel(id,80);assert(a.attack(u,t),id);const p=u.pendingAttack,hp=t.hp;h.step(DT*2,DT);const left=p.remaining,cd=u.attackCd;assert(a.cast(u,i,t),id+i+' 没放出来');assert.equal(u.pendingAttack,p,id+i+' 普攻被打断');near(p.remaining,left,1e-9,id+i);near(u.attackCd,cd,1e-9,id+i);assert(u.cd[i]>0||a.m.abilityCooldownRemaining(u,i)>=0);h.step(left+DT*2+.4,DT);assert(t.hp<hp,id+i+' 普攻没打到')}});
test('打不断的强化普攻：起手后被眩晕、推摇杆都照样打出去；普通普攻仍会被打断',()=>{
 const prep={garen:u=>H.a.cast(u,0,u),darius:u=>H.a.cast(u,1,u),illaoi:u=>H.a.cast(u,1,u),fizz:u=>H.a.cast(u,1,u),chainbreaker:u=>{const s=H.a.m.chainbreaker.state(u);s.charges=1;s.charged=H.a.time+4}};
 for(const id of Object.keys(prep)){for(const how of ['stun','walk']){const{h,a,u,t}=duel(id,60);prep[id](u);h.step(DT,DT);u.attackCd=0;assert(a.m.attack(u,t,{buffer:false}),id);assert(u.pendingAttack.snapshot.locked,id+' locked');const hp=t.hp;h.step(DT*2,DT);if(how==='stun')a.m.control(u,'stun',1,t);else a.walk(0,.9);h.step(.6,DT);a.walk(0,0);assert(t.hp<hp,id+' '+how+' 没打出去')}}
 const{h,a,u,t}=duel('garen',60);a.m.attack(u,t,{buffer:false});h.step(DT*2,DT);const hp=t.hp;a.m.control(u,'stun',1,t);h.step(.6,DT);assert.equal(t.hp,hp)});
test('英雄步行、属性面板和技能倍率使用同一分段',()=>{
 const {a,u,h}=duel('garen',900);
 u.speed=350*.65;u.boost=3;u.boostAmount=1;
 near(a.walkSpeed(u),580*.65,1e-6,'haste');
 near(a.walkSpeed(u,.5),350*.65,1e-6,'skill before caps');
 u.slow=2;u.slowAmount=.9;near(a.walkSpeed(u),145*.65,1e-6,'slow');
 u.slowAmount=1;near(a.walkSpeed(u),110*.65,1e-6,'floor');
 u.slow=0;const x=u.x;a.walk(1,0);h.step(.2,DT);a.walk(0,0);
 near(u.x-x,580*.65*.2,.2,'distance')
});
test('移速软上限和减速下限（端游公式）',()=>{const s=v=>L.softSpeed(v*.65)/.65;near(s(340),340,1e-9,'340');near(s(415),415,1e-9,'415');near(s(450),443,1e-9,'450');near(s(490),475,1e-9,'490');near(s(700),580,1e-9,'700');near(s(100),160,1e-9,'100');near(s(220),220,1e-9,'220');assert.equal(L.softSpeed(0),0);
 const{h,a,u}=duel('jinx',900);u.speed=600*.65;a.walk(0,.999);h.step(DT*2,DT);const y=u.y;h.step(.5,DT);near((u.y-y)/.5,530*.65,3,'实际速度');a.walk(0,0)});
test('非端游英雄放完技能马上能动：不再有通用收招',()=>{for(const id of ['zero','genji','ana','zarya','dio','herrscher_of_the_void','xuefeng','anvil','great_sword','claude'])C.heroes[id].skills.forEach((s,i)=>assert.equal(s.recovery,0,id+i));
 const{h,a,u,t}=duel('ana',200);assert(a.cast(u,1,t));until(h,()=>!u.pendingCast);const y=u.y;a.walk(0,.9);h.step(DT*3,DT);assert(u.y>y+5);a.walk(0,0)});
test('普攻前摇占比＝参照的端游英雄',()=>{const want={genji:.2193,ana:.17708,dio:.19737,great_sword:.19737,longsword_hunter:.13793,xuefeng:.13793,herrscher_of_the_void:.19355,anvil:.21875,claude:.18727,cassidy:.15,chainbreaker:.16774,zero:.18};
 for(const id in want){const{a,u,t}=duel(id,60);assert(a.m.attack(u,t,{buffer:false}),id);near(u.pendingAttack.windup/u.attackCd,want[id],1e-6,id)}});
test('卡特琳娜 E 有 0.15 秒施法，之后照样重置普攻',()=>{const{h,a,u,t}=duel('katarina',300);u.attackCd=1;const x=u.x;assert(a.cast(u,2,t));assert(u.pendingCast);h.step(.1,DT);assert.equal(u.x,x);h.step(.1,DT);assert(u.x>x+150);assert(u.attackCd<=0||u.pendingAttack)});
test('阿卡丽：W 立即出烟，0.25 秒内能走但不能接别的；R 一段 0.25 秒起手；Q 总施法时间 0.25→0.175 秒',()=>{
 let{h,a,u,t}=duel('akali',150);assert(a.cast(u,1,t));assert(a.m.v22.HERO.akali.smoke(u));near(u.castRecovery,.25,1e-6,'W');const y=u.y;a.walk(0,.9);h.step(.1,DT);assert(u.y>y+5,'W 时能走');a.walk(0,0);
 ({h,a,u,t}=duel('akali',250));assert(a.cast(u,3,t));near(u.castWindup,.25,1e-6,'R');h.step(.2,DT);assert(!u.displacement);h.step(.1,DT);assert(u.displacement||u.x>2000);
 ({h,a,u,t}=duel('akali',150));a.cast(u,0,t);const w=u.castWindup;until(h,()=>!u.pendingCast);near(w+u.castRecovery,.2,DT,'Q（11 级）')});
test('凯特琳爆头弹速 3000',()=>{const{h,a,u,t}=duel('caitlyn',300);u.v22State.shots=9;a.m.attack(u,t,{buffer:false});until(h,()=>a.shots.some(s=>s.basic&&s.source===u));near(a.shots.find(s=>s.basic&&s.source===u).speed,1950,1,'爆头')});
test('菲兹 Q 之后约 0.5 秒才能接 E，提前按会记住',()=>{const{h,a,u,t}=duel('fizz',200);assert(a.cast(u,0,t));h.step(.3,DT);a.cast(u,2,t);assert(!u.v22State.trick);h.step(.35,DT);assert(u.v22State.trick,'记住的 E 没放')});
test('塞拉斯：E 一段 1450 速度、二段 0.25 秒起手（被控打断），R 0.25 秒起手',()=>{
 let{h,a,u,t}=duel('chainbreaker',200);const s=()=>a.m.chainbreaker.state(u);assert(a.cast(u,2,{x:2000,y:2300}));near(u.displacement.endTime-u.displacement.startTime,.276,1e-6,'E');h.step(.4,DT);assert(a.cast(u,2,t));assert(!s().eChain);h.step(.2,DT);assert(!s().eChain);h.step(.1,DT);assert(s().eChain||t.airborne>0||u.committedDash);
 ({h,a,u,t}=duel('chainbreaker',200));a.cast(u,2,{x:2000,y:2300});h.step(.4,DT);a.cast(u,2,t);h.step(.1,DT);a.m.control(u,'stun',.5,t);h.step(.4,DT);assert(!s().eChain&&!s().eWind);
 near(C.heroes.chainbreaker.skills[3].windup,.25,1e-9,'R')});
test('站着普攻也按满攻速：和走着打一样快',()=>{
 assert.equal(C.stationaryAttackMultiplier,1);for(const id of ['ashe','vayne','jinx','caitlyn','cassidy','genji','garen','zero']){const iv=mv=>{const{h,a,u,t}=duel(id);a.walk(mv,0);u.attackCd=0;assert(a.m.attack(u,t,{buffer:false}),id);const v=u.attackCd;a.walk(0,0);return v};near(iv(0),iv(1),1e-6,id)}});
console.log('PASS V34 手感 '+n+' 组');
