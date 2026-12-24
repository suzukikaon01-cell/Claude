'use strict';
// 不可选定（劫 R、易大师 Q、菲兹 E、砧岳 R）：躲得掉技能、锁定不了、模型该消失的消失；劫死后印记照样引爆；阿卡丽烟雾的空隙
const assert=require('assert'),make=require('./test-harness.cjs'),fs=require('fs');
let pass=0,fail=0;const only=process.argv.slice(2),test=(n,f)=>{if(only.length&&!only.some(k=>n.includes(k)))return;try{f();pass++;console.log('PASS',n)}catch(e){fail++;console.error('FAIL',n,'\n   ',e.message.split('\n').slice(0,3).join(' '),(e.stack||'').split('\n').find(l=>l.includes('test-v22-untarget'))||'')}};
const near=(a,b,eps=1.5,why='')=>assert(Math.abs(a-b)<=eps,`${why} ${a} ≈ ${b}`),R=Math.SQRT1_2;
function fx(id,{level=11}={}){const h=make(),u=h.a.reset(id),O=h.C.world/2-500*R,W=(x,y=0)=>({x:O+(x+y)*R,y:h.C.world-O+(-x+y)*R});
 const full=v=>{v.level=level;v.skillRanks=[5,5,5,3];h.a.recalc(v);v.hp=v.maxHp;v.mp=v.maxMana=Math.max(v.maxMana||0,1e4);if(v.maxEnergy)v.energy=v.maxEnergy;v.cd=[0,0,0,0];v.stun=v.silence=0;return v};
 full(u);Object.assign(u,W(0));u.angle=-Math.PI/4;
 const mk=(x,y=0,hp=20000,hero='ashe',team=1)=>{const w=W(x,y),t=h.a.enemy(hero,w.x,w.y,team);full(t);t.maxHp=t.hp=hp;t.armor=t.mr=0;t.skillTimer=9999;t.items=[];t._ctl=()=>{};t.angle=Math.PI*.75;return t};
 return{h,u,m:h.a.m,C:h.C,mk,pt:W,step:(t,dt=.01)=>h.step(t,dt),cast:(v,i,p)=>{v.cd[i]=0;if(v.maxEnergy)v.energy=v.maxEnergy;return h.a.cast(v,i,p)},S:()=>h.a.m.v22.state(u)}}
const kill=(o,v,by)=>{o.m.deal(v,1e7,by,'true',{});assert(v.death>0||v.hp<=0,'没有死')};

// ───── 劫 ─────
test('劫 R：100% 总攻击力 + 印记期间伤害的 25/40/55%，没有固定基础伤害（端游现行数值）',()=>{const o=fx('zed'),P=o.C.heroParams.zed.R,t=o.mk(200);assert.deepEqual([P.ad_ratio,...P.stored],[1,.25,.4,.55]);assert(o.cast(o.u,3,t));o.step(1.2);const h=t.hp;o.m.deal(t,1000,o.u,'physical',{});o.step(P.mark);const stored=20000-(20000-h)-t.hp-1000;assert(stored>=o.u.attack+550-1,'引爆 '+stored)});
test('劫死后印记照样到时间引爆，算上死前打的伤害，击杀归他',()=>{const o=fx('zed'),t=o.mk(200),P=o.C.heroParams.zed.R;assert(o.cast(o.u,3,t));o.step(1.1);assert(t.zedDoom?.length===1,'没有印记');o.m.deal(t,1000,o.u,'physical',{});const ad=o.u.attack;kill(o,o.u,t);o.step(.2);assert(o.u.death>0);const h=t.hp;o.step(P.mark-1);assert(t.hp>=h,'提前炸了');o.step(1.1);assert(h-t.hp>=ad+550-1,'没有炸 '+(h-t.hp));assert(!t.zedDoom,'印记没清');
 const o2=fx('zed'),t2=o2.mk(200);let killer=null;o2.m.core.on('UnitKilled',e=>{if(e.targetId===t2.id)killer=e.sourceId});assert(o2.cast(o2.u,3,t2));o2.step(1.1);kill(o2,o2.u,t2);t2.hp=50;o2.step(P.mark);assert(t2.death>0||t2.hp<=0,'没有收掉');assert.equal(killer,o2.u.id)});
test('劫的印记：目标先死就作废，复活后不会补炸；冲刺前劫就死了则没有印记',()=>{const o=fx('zed'),t=o.mk(200);assert(o.cast(o.u,3,t));o.step(1.1);kill(o,t,o.u);t.death=.2;o.step(.4);assert(!t.zedDoom);t.hp=t.maxHp;const h=t.hp;o.step(3);assert(t.hp>=h-1);
 const o2=fx('zed'),t2=o2.mk(200);assert(o2.cast(o2.u,3,t2));o2.step(.3);o2.u.untargetable=0;o2.m.core.remove(o2.u,()=>true);kill(o2,o2.u,t2);o2.step(4);assert(!t2.zedDoom);assert.equal(t2.hp,20000)});
test('劫 R：从隐没到冲出都不可选定，模型、血条谁都看不到，敌方失去视野和锁定；现身后恢复',()=>{const o=fx('zed'),t=o.mk(200),{a}=o.h;t.target=o.u;assert(o.h.a.canBeTarget(t,o.u));assert(o.cast(o.u,3,t));for(let k=0;k<9;k++){o.step(.1);if(!o.S().vanish)break;assert(o.u.untargetable>0,'第 '+k);assert(!a.canBeTarget(t,o.u));assert(!a.visibleTo(t,o.u),'敌方还看得到');assert(!a.onScreen(o.u),'自己这边还画着模型');assert.equal(a.attack(t,o.u),false);assert.equal(a.targetFor(t,2000),null)}o.step(.2);assert(!o.S().vanish&&!(o.u.untargetable>0));assert(a.canBeTarget(t,o.u)&&a.onScreen(o.u))});

// ───── 易大师 ─────
test('易大师 Q：全程不可选定、模型消失，结束后马上能被选中',()=>{const o=fx('masteryi'),t=o.mk(150),{a}=o.h;assert(o.cast(o.u,0,t));let n=0;while(o.u.championState.alpha){o.step(.05);if(!o.u.championState.alpha)break;n++;assert(o.u.untargetable>0);assert(!a.canBeTarget(t,o.u)&&!a.visibleTo(t,o.u)&&!a.onScreen(o.u))}assert(n>=20,'太短 '+n);assert(!(o.u.untargetable>0));assert(a.canBeTarget(t,o.u)&&a.onScreen(o.u));assert(t.hp<20000,'没有伤害')});

// ───── 躲技能 ─────
const LIST=[['ashe',1],['ashe',3],['lux',0],['lux',2],['lux',3],['zero',1],['zero',3],['darius',0],['darius',2],['sett',1],['sett',2],['illaoi',3],['yasuo',0],['garen',2],['ana',1],['dva',0],['dva',2],['zarya',3],['ezreal',0],['ezreal',3],['caitlyn',0],['jinx',1],['jinx',3],['talon',1],['talon',3],['ekko',0],['zed',0],['akali',2],['fizz',3],['khazix',1],['khazix',2],['dio',1],['genji',0],['dmon',3]];
test('不可选定期间到达的技能都打不中：伤害、控制、减速、击退、牵引全部落空，弹道直接穿过去',()=>{const bad=[];for(const[id,i]of LIST){const o=fx('zed',{level:18}),t=o.mk(150,0,20000,id);o.u.maxHp=o.u.hp=30000;const p={x:o.u.x,y:o.u.y};assert(o.cast(t,i,{x:p.x,y:p.y,target:o.u})||o.cast(t,i,o.u),id+i+' 放不出来');
  if(!(t.castWindup>0)&&!o.h.a.shots.length&&o.u.hp<30000){bad.push(id+i+' 瞬发，换一个');continue}
  o.m.core.apply(o.u,'UNTARGETABLE',2,o.u,{tenacity:false,uniqueKey:'t'});const st=new Set;for(let k=0;k<190;k++){t.attackCd=9;t.pendingAttack=null;o.step(.01);for(const q of['stun','root','silence','airborne','suppression','sleep','slow'])if(o.u[q]>0)st.add(q)}
  const lost=30000-o.u.hp,mv=Math.hypot(o.u.x-p.x,o.u.y-p.y);if(lost>1||st.size||mv>5)bad.push(`${id}${i} 伤害${Math.round(lost)} ${[...st]} 位移${Math.round(mv)}`)}assert.deepEqual(bad,[])});
test('普攻弹道飞到一半，目标变成不可选定就落空；躲过去之后照常能被打中',()=>{const o=fx('zed'),t=o.mk(330);assert(o.h.a.attack(t,o.u));for(let k=0;k<60&&!o.h.a.shots.length;k++)o.step(.01);assert(o.h.a.shots.length);o.m.core.apply(o.u,'UNTARGETABLE',.5,o.u,{tenacity:false});const h=o.u.hp;t.attackCd=9;o.step(.45);assert(o.u.hp>=h-1);o.step(.2);t.attackCd=0;o.h.a.attack(t,o.u);o.step(.8);assert(o.u.hp<h)});
test('已经挂在身上的流血、灼烧照样掉血；之前中的控制照常计时',()=>{const o=fx('zed'),t=o.mk(80,0,20000,'darius');o.u.hp=o.u.maxHp=30000;t.attackCd=0;o.h.a.attack(t,o.u);o.step(.6);assert(o.u.dariusBleed,'没有流血');t.attackCd=9;t.pendingAttack=null;o.m.control(o.u,'root',.4,t,{});o.m.core.apply(o.u,'UNTARGETABLE',1,o.u,{tenacity:false});assert(o.u.root>0);let bleed=0;o.m.core.on('DamageApplied',e=>{if(e.targetId===o.u.id)bleed+=e.amount});o.step(.9);assert(bleed>0,'流血停了');assert(!(o.u.root>0))});
test('穿过不可选定的人继续往后飞：艾希的大招打中后面那个人',()=>{const o=fx('zed'),t=o.mk(300),b=o.mk(-150,0,20000,'garen',0);o.m.core.apply(o.u,'UNTARGETABLE',2,o.u,{tenacity:false});assert(o.cast(t,3,{x:b.x,y:b.y}));o.step(1.2);assert(b.hp<20000,'后面的人没中');assert(b.stun>0||b.hp<20000)});
test('玩家锁定的目标一变成不可选定就丢失',()=>{const o=fx('ashe'),t=o.mk(200,0,20000,'zed');o.u.target=t;o.m.core.apply(t,'UNTARGETABLE',1,t,{tenacity:false});o.step(.05);assert.equal(o.u.target,null)});

// ───── 砧岳（铁拳） ─────
test('铁拳 R：升空到选好落点前敌方看不见，友方看得见；选好落点后敌方看得见，全程不可选定',()=>{const o=fx('anvil'),t=o.mk(200),f=o.mk(-200,0,20000,'garen',0),{a}=o.h;assert(a.visibleTo(t,o.u));assert(o.cast(o.u,3,o.u));o.step(.3);const F=()=>o.u.anvilState.flight;assert(F()&&!F().descending);assert(!a.visibleTo(t,o.u),'敌方看得见');assert(a.visibleTo(f,o.u)&&a.onScreen(o.u),'自己人看不见');assert(o.u.untargetable>0&&!a.canBeTarget(t,o.u));
 const bot=o.h.a.botAI,h0=t.hp;assert(o.m.anvil.attackLand(o.u));o.step(.05);assert(F().descending);assert(a.visibleTo(t,o.u),'落点选好了还看不见');assert(o.u.untargetable>0&&!a.canBeTarget(t,o.u));o.step(1);assert(!F());assert(a.canBeTarget(t,o.u));assert(t.hp<h0)});
test('铁拳 R：敌方人机在他选好落点前不会提前躲',()=>{const src=fs.readFileSync('dist/bot-ai-v21.js','utf8');assert(/if\(F\?\.descending\)spot\('af'/.test(src))});

// ───── 菲兹 ─────
test('菲兹 E：放出去到落地都不可选定，躲得掉拉克丝 Q 和泰隆 W；模型还在，血条照画',()=>{for(const second of[false,true]){const o=fx('fizz'),t=o.mk(300,0,20000,'lux'),{a}=o.h;assert(o.cast(o.u,2,o.pt(40)));o.step(.02);let n=0;const h=o.u.hp;o.cast(t,0,{x:o.u.x,y:o.u.y});while(o.S().trick){assert(o.u.untargetable>0,'第 '+n+' 帧可以被选中');assert(!a.canBeTarget(t,o.u));assert(a.onScreen(o.u));if(second&&n===30)assert(o.cast(o.u,2,o.pt(160)));o.step(.01);n++}assert(n>(second?40:110),n+' 帧');assert(!(o.u.untargetable>0));assert(o.u.hp>=h-1&&!(o.u.root>0),'被打中了')}});
test('菲兹第一段 E：倒立、半透明；跳下来时翻正',()=>{const o=fx('fizz');global.window=o.h.env;const src=fs.readFileSync('dist/lol-heroes-v22-models.js','utf8'),packs=[];const c01=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-c01(x),3);new Function('HeroesV22Art','GAME_CONFIG',src)({add:f=>packs.push(f({wrap:()=>'',face:()=>'',eyes:()=>'',mouth:()=>'',skirt(){},eyesOf(){},hand(){},streak(){},poly(){},lw:v=>v,bell:()=>0,mix:(a,b,k)=>a+(b-a)*k,c01,eo,TAU:Math.PI*2,rgba:()=>'',circle(){},zig(){},lob(){}}))},o.C);const P=packs[0];
 assert.equal(P.flip('fizz',{},0),0);assert(o.cast(o.u,2,o.pt(40)));const S=o.S(),T=()=>o.h.a.time;assert.equal(P.acting(S,'fizz'),'handstand');o.step(.3);near(P.flip('fizz',S,T()),1,.001,'倒立');o.step(.3);near(P.flip('fizz',S,T()),1,.001);o.step(.2);assert.equal(S.trick.phase,'hop');assert(P.flip('fizz',S,T())<1);o.step(.2);near(P.flip('fizz',S,T()),0,.01,'翻正');assert.equal(P.flip('zed',S,T()),0);assert(/ghostModel\(N,\(F\.invisible>0\|\|!!F\.v22State\?\.trick\)/.test(fs.readFileSync('dist/renderer.js','utf8')),'半透明')});

// ───── 阿卡丽 ─────
test('阿卡丽 W：烟圈扩到最大时中间的空隙半径约 87（原来 169），前 1.5 秒没有空隙',()=>{const o=fx('akali'),W=o.C.heroParams.akali.W,K=o.m.v22.HERO.akali;assert(o.cast(o.u,1,o.pt(100)));o.step(.05);const z=K.smoke(o.u),hole=()=>{for(let d=0;d<400;d+=.5)if(K.inSmoke(o.u,z,{x:z.x+d,y:z.y}))return d;return 400};assert.equal(hole(),0);o.step(1.4);assert.equal(hole(),0,'太早空出来');o.step(3.5);const g=hole();assert(g>75&&g<=87.5,'空隙 '+g);near(z.r,W.radius_max,4)});

// ───── 人机 ─────
test('人机不会对着消失的劫放技能、普攻或继续追',()=>{for(const id of['lux','garen','ezreal']){const o=fx('zed'),t=o.mk(220,0,20000,id);delete t._ctl;t.skillTimer=0;t.stun=0;t.cd=[0,0,0,0];o.m.core.apply(o.u,'UNTARGETABLE',2,o.u,{tenacity:false});o.S().vanish={t,dash:false,at:o.h.a.time+9,start:o.h.a.time};let n=0;o.m.core.on('AbilityCommitted',e=>{if(e.sourceId===t.id)n++});for(let k=0;k<120;k++){o.u.untargetable=1;o.step(.01);assert(t.target!==o.u,id+' 还锁着');assert(!t.pendingAttack||t.pendingAttack.target!==o.u)}assert.equal(n,0,id+' 放了 '+n+' 次技能')}});
console.log(`\n${pass} 项通过${fail?'，'+fail+' 项失败':''}`);if(fail)process.exitCode=1;
