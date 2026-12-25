'use strict';
// 位移技能可以穿过主水晶和召唤水晶：每个英雄、三张地图逐个试。落点不能卡在水晶或墙里；走路仍然被挡
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),heroes=Object.keys(make().C.heroes);
// 站在召唤水晶外 30 码、朝对面放，必须到另一侧的技能
const MUST=['akali2','anran1','anran3','anvil0','anvil2','cassidy1','chainbreaker2','claude2','claude3','dio2','dva2','ekko2','ezreal2','fizz2','genji2','herrscher_of_the_void2','iori2','iori3','katarina2','kyo2','khazix2','longsword_hunter1','longsword_hunter3','masteryi0','talon2','tracer1','vayne0','vendetta0','vendetta2','xuefeng3','yasuo2','zed1','zed3'];
const crossed=new Set;let tried=0;
const only=process.argv[2];// 可以只跑一张地图
for(const mode of only?[only]:['SR','ARAM','TRAINING']){const b=make().a;for(const id of heroes){
 let u=b.reset(id,true,mode);
 // 大乱斗的召唤水晶本来就没有碰撞，不用试
 const crystals=b.units.filter(v=>v.team===0&&(v.type==='nexus'||v.type==='inhibitor'&&mode==='SR'&&v.lane===1));
 assert.equal(crystals.length,mode==='SR'?2:1,mode);
 for(const n of crystals)for(let i=0;i<4;i++){
  u=b.reset(id,true,mode);const c=b.units.find(v=>v.type===n.type&&v.team===0&&v.x===n.x&&v.y===n.y);
  b.units.splice(0,b.units.length,...b.units.filter(v=>v===u||v.type==='nexus'||v.type==='inhibitor'||v.type==='tower'&&v.team===0));
  u.level=16;u.skillRanks=[5,5,5,3];b.recalc(u);u.hp=u.maxHp=9e4;u.mp=u.maxMana;if(u.maxEnergy)u.energy=u.maxEnergy;
  const R=(c.collisionRadius||c.radius)+(u.radius||22);let an=null;
  // 找一个两侧都是空地的方向
  for(let k=0;k<16&&an===null;k++){const t=-Math.PI/4+k*Math.PI/8,ok=s=>[30,90].every(g=>!b.blocked(c.x+s*Math.cos(t)*(R+g),c.y+s*Math.sin(t)*(R+g),u.radius||22));if(ok(1)&&ok(-1))an=t}
  assert(an!==null,mode+c.type+' 两侧空地');
  u.x=c.x-Math.cos(an)*(R+5);u.y=c.y-Math.sin(an)*(R+5);const from={x:u.x,y:u.y},far={x:c.x+Math.cos(an)*(R+60),y:c.y+Math.sin(an)*(R+60)};
  const e=b.enemy('garen',far.x,far.y,1);e.hp=e.maxHp=1e6;b.units.includes(e)||b.units.push(e);
  if(!b.cast(u,i,{x:far.x,y:far.y,target:e}))continue;tried++;
  for(let k=0;k<150;k++){b.update(1/60);if(k===40)b.cast(u,i,{x:u.x+Math.cos(an)*200,y:u.y+Math.sin(an)*200,target:e})}
  const tag=[mode,c.type,id,'QWER'[i]].join(' ');
  assert(!b.blocked(u.x,u.y,u.radius||22),tag+' 落点卡住');assert(D(u,c)>=R-1,tag+' 停在水晶里');
  if(D(u,from)>60&&(u.x-c.x)*Math.cos(an)+(u.y-c.y)*Math.sin(an)>0&&mode==='SR'&&c.type==='inhibitor')crossed.add(id+i);
 }
}}
if(!only||only==='SR')assert.deepEqual(MUST.filter(k=>!crossed.has(k)),[],'这些位移技能没有穿过召唤水晶');
console.log('PASS',heroes.length,'名英雄、三张地图，试放',tried,'次：穿过召唤水晶的技能',crossed.size,'个，没有落点卡住');
{ // 走路、小兵仍然绕开
 for(const mode of['SR','ARAM','TRAINING']){const {a,step}=make(),u=a.reset('garen',true,mode);for(const c of a.units.filter(v=>v.type==='nexus'||v.type==='inhibitor'&&mode!=='ARAM')){const R=(c.collisionRadius||c.radius)+22;assert(a.blocked(c.x+R-6,c.y,22)&&a.blocked(c.x,c.y,22));}
  const n=a.units.find(v=>v.type==='nexus'&&!v.team),R=n.collisionRadius+22;u.x=n.x-R-20;u.y=n.y;a.m.core.settle(u);for(let k=0;k<300;k++){a.move(u,{x:n.x+R+60,y:n.y},.02);assert(D(u,n)>=R-1.1,mode+' 走进水晶')}}
 console.log('PASS 走路仍然被水晶挡住');
}
