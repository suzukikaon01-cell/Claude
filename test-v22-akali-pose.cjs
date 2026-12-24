'use strict';
// 阿卡丽强化普攻的动作：用网页真正的 3D 模型代码（显卡部分换成空壳），量镰刀刀尖每一刻在哪里
const assert=require('assert'),fs=require('fs'),vm=require('vm'),T=require('./test-harness.cjs')(),env=T.env,a=T.a;
for(const f of ['hero-pose-v20','heroes-v22-models','lol-heroes-v22-models','ow-heroes-v22-models','ow-duo-v22-models'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),env,{filename:f});
env.NoGPU=class{constructor(){this.shadowMap={};this.info={render:{}};this.capabilities={getMaxAnisotropy:()=>1}}setPixelRatio(){}setClearColor(){}setSize(){}compile(){}compileAsync(){return Promise.resolve()}dispose(){}render(scene){env.lastScene=scene}};env.self??=env;env.navigator??={userAgent:'node'};
vm.runInContext(fs.readFileSync('dist/renderer.js','utf8').split('new WebGLRenderer({').join('new window.NoGPU({'),env,{filename:'renderer'});
const warn=console.warn;console.warn=()=>{};const c=T.el('world3d'),R=env.Rift3D.create(c,c,T.C.map.paths);console.warn=warn;
let n=0;const test=(name,f)=>{f();n++;console.log('PASS',name)};
function fight(d){T.reset('akali',true);const p=a.p,e=a.units.find(u=>u.type==='hero'&&u.team!==p.team);p.level=11;Object.assign(p,{x:5000,y:5000,angle:0,attackCd:0,pendingAttack:null});Object.assign(e,{x:5000+d,y:5000,stun:99,maxHp:9000,hp:9000});const units=[p,e];
 const look=()=>{R.render({shots:[],units,player:p,cx:p.x,cy:p.y,w:900,h:600,scale:1,time:a.time,brushAt:()=>-1,isVisible:()=>true});let edge=null,trail=null,root=null;for(const g of env.lastScene.children)if(g.type==='Group'&&Math.hypot(g.position.x-p.x,g.position.z-p.y)<1)root=g;root.updateWorldMatrix(true,true);
  root.traverse(o=>{if(o.type!=='Group')return;const k=o.children;if(k.length===3&&k.every(m=>m.isMesh&&m.material.color.getHexString()==='6dffae'))edge=o;if(k.length===9&&k.every(m=>m.isMesh&&['6dffae','3ecf8e'].includes(m.material.color.getHexString())))trail=o});
  assert(edge&&trail,'镰刀的发光部件');const m=edge.children[2].matrixWorld.elements;return{lit:edge.visible,trail:trail.visible,x:m[12]-p.x,z:m[14]-p.y,y:m[13]}};
 const to=t=>{while(a.time<t-1e-7)a.update(Math.min(1/240,t-a.time))};return{p,e,look,to,H:a.m.v22.HERO.akali}}
// 一次出手：k=0 起手，k=1 伤害落下，k=2 收势完
function swing(f){f.p.x=5000;f.p.y=5000;assert(a.m.attack(f.p,f.e));const tl=f.p.attackTimeline,at=k=>{f.to(tl.started+(k<=1?tl.windup*k:tl.windup+Math.max(.12,tl.recovery)*(k-1)));return f.look()};return{at,hp:()=>f.e.hp}}
test('没有强化时镰刀不发光；出圈后发光转动，4 秒后停',()=>{const f=fight(90);f.look();assert(!f.look().lit);f.H.leave(f.p);const T0=a.time,seen=[];f.to(T0+.3);for(let i=0;i<8;i++){f.to(T0+.3+i*.05);const q=f.look();assert(q.lit&&q.trail);seen.push(q)}
 const span=k=>Math.max(...seen.map(q=>q[k]))-Math.min(...seen.map(q=>q[k]));assert(span('x')>12&&span('z')+span('y')>12,'刀尖在画圈 '+[span('x'),span('y'),span('z')]);f.to(T0+4.1);assert(!f.look().lit,'时间到就停')});
test('目标在平时距离以外：从右往左横扫，高度基本不变，伤害落下时刀在身前',()=>{const f=fight(210);f.look();f.H.leave(f.p);f.to(a.time+.3);const s=swing(f),wind=s.at(.4),mid=s.at(.9);assert.equal(s.hp(),9000,'前摇里没有伤害');const hit=s.at(1.01);assert(s.hp()<9000,'前摇一结束就结算');const end=s.at(1.4);
 assert(wind.z>18,'起手在右侧 '+wind.z);assert(end.z<-8,'扫到左侧 '+end.z);assert(hit.x>18,'命中时在身前 '+hit.x);assert(Math.abs(end.y-mid.y)<16,'横着走 '+[wind.y,mid.y,end.y])});
test('目标在平时距离以内：从下往上撩，伤害落下时刀在身前',()=>{const f=fight(90);f.look();f.H.leave(f.p);f.to(a.time+.3);const s=swing(f),wind=s.at(.4),hit=s.at(1.01),end=s.at(1.4);assert(wind.x<0,'起手刀在身后 '+wind.x);assert(hit.x>18,'命中时在身前 '+hit.x);assert(end.y>wind.y+35&&end.y>hit.y,'一路往上 '+[wind.y,hit.y,end.y])});
test('攻速越快动作越快，仍然和前摇同步',()=>{const f=fight(90);f.look();f.H.leave(f.p);f.p.attackSpeed=2.2;f.to(a.time+.3);f.p.attackSpeed=2.2;const s=swing(f);assert(f.p.attackTimeline.windup<.12,f.p.attackTimeline.windup+'');assert(s.at(1.01).x>18)});
console.log('阿卡丽强化普攻动作：'+n+' 项通过');
