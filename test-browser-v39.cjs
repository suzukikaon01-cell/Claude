'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),make=require('./test-harness.cjs');
let n=0;
const near=(a,b)=>assert(Math.abs(a-b)<.001,a+' vs '+b);
function test(name,fn){fn();console.log('PASS',++n,name)}
function recapHarness(h){
 const d=h.env.document;
 d.head={appendChild(){}};
 d.getElementById('arena').appendChild=()=>{};
 h.env.setInterval=()=>{};
 vm.runInContext(fs.readFileSync('dist/death-recap-v20.js','utf8'),h.env);
 return h.env.DeathRecapV20
}
test('同一核心与复用编号的两场战斗，回放、击杀者和输出各自独立',()=>{
 const h=make(),{a}=h;let p=a.reset('zero'),t=a.enemy('lux');const core=a.m.core,r=recapHarness(h);
 function log(second){a.clock(second);core.emit('DamageApplied',p,t,{amount:27});core.emit('DamageApplied',t,p,{amount:80});core.emit('UnitKilled',t,p);core.flush()}
 log(90);assert.equal(r.last().killerHero,'lux');assert.equal(r.last().dealt.length,1);
 const prevId=t.id;p=a.reset('zero');t=a.enemy('ashe');assert.equal(t.id,prevId);assert.equal(core,a.m.core);assert.equal(r.last(),null);
 log(3);assert.equal(r.last().killerHero,'ashe');assert.equal(r.last().taken.length,1);assert.equal(r.last().dealt.length,1);assert.equal(r.last().taken[0].src.hero,'ashe');
 core.emit('UnitRespawned',p,p);core.flush();t=a.enemy('garen');log(6);
 assert.equal(r.last().taken.length,1);assert.equal(r.last().taken[0].src.hero,'garen');
 a.clock(1);assert.equal(r.last(),null);
});
test('联机事件取当前对局实体，排除未来事件和同号的本地英雄',()=>{
 const h=make(),p=h.a.reset('zero'),t=h.a.enemy('lux'),r=recapHarness(h);
 h.env.RiftNet={active:true,recapUnit:id=>id===p.id?p:{...t,hero:'ashe'}};
 const e={time:1,sourceId:t.id,targetId:p.id,amount:15};
 r._record({...e,time:15});r._record(e);r._killed(e);assert.equal(r.last().killerHero,'ashe');assert.equal(r.last().taken.length,1);assert.equal(r.last().taken[0].src.hero,'ashe');
});
test('训练场替换掉的英雄不混入下一次回放，小兵离场后仍保留伤害',()=>{
 const h=make(),p=h.a.reset('zero',false,'TRAINING'),t=h.a.enemy('garen'),r=recapHarness(h);
 const minion={id:9999,type:'minion',team:1};h.a.units.push(minion);
 for(const sourceId of [minion.id,t.id])r._record({time:1,sourceId,targetId:p.id,amount:15});
 h.a.units.pop();h.a.trainingSwap(t.id,'ashe');
 const killer=h.a.units.find(u=>u.hero==='ashe');assert(killer);
 const e={time:2,sourceId:killer.id,targetId:p.id,amount:80};
 r._record(e);r._killed(e);assert.equal(r.last().taken.length,2);
 assert.equal(r.last().taken[0].src.kind,'minion');assert.equal(r.last().taken[1].src.hero,'ashe')
});
test('击杀和助攻经验降低，未参战英雄不获经验',()=>{
 const {a}=make(),p=a.reset('zero'),e=a.enemy('lux'),ally=a.enemy('garen',3500,3600,0),idle=a.enemy('ashe',3400,3600,0);
 e.attackers={[ally.id]:0};a.die(e,p);near(p.xp,70);near(ally.xp,40);near(idle.xp,0);
});
test('经验追赶按团队平均等级，排除分身，包含已阵亡队员，最高 30%，训练场关闭',()=>{
 for(const [mode,gap,bonus] of [['SR',0,1],['SR',1,1.05],['SR',3,1.25],['SR',9,1.3],['TRAINING',8,1],['ARAM',2,1.15]]){
  const {a,C}=make(),p=a.reset('zero',false,mode),t=a.enemy('lux'),b=a.enemy('ashe'),copy=a.enemy('garen');
  copy.clone=true;copy.level=18;b.death=4;b.hp=0;
  p.level=t.level=3;b.level=3+gap*2;if(b.level>18)b.level=t.level=3+gap;
  const mult=C.experienceMultiplier*(mode==='ARAM'?C.aram.kill_xp_multiplier:1);
  a.gainXp(p,10);a.gainXp(t,10);near(p.xp,10*mult*bonus);near(t.xp,10*mult)
 }
});
test('所有在册英雄的近远程判定和大乱斗专属修正，峡谷不受影响',()=>{
 const {a,C,env}=make();a.reset('zero',true,'ARAM');
 for(const hero of Object.keys(C.heroes)){
  const u={hero,type:'hero'},melee=a.m.isMelee(u),out=env.GameModes.balance(u,'damage_dealt_multiplier'),inc=env.GameModes.balance(u,'damage_taken_multiplier');
  assert(melee?out>=1.05&&inc<=.95:out<=.95&&inc>=1.05,hero+' '+out+' '+inc)
 }
 console.log('ARAM hero count',Object.keys(C.heroes).length);
 const towers=a.units.filter(t=>t.type==='tower');assert.equal(towers.length,8);
 // 普通塔覆盖全桥宽，偏置的水晶守卫塔允许部分射程超出桥面。
 let centered=0;
 for(const t of towers){
  const pos=env.GameModes.toLocal(t),cy=C.aram.bridge_center_y;
  assert(!env.GameModes.blocked(t.x,t.y,40));
  if(Math.abs(pos.y-cy)>1)continue;
  centered++;
  for(const side of [-1,1]){
   const edge=d=>env.GameModes.toWorld({x:pos.x,y:cy+side*d});
   const inner=edge(t.range-41),outer=edge(t.range-39);
   assert(!env.GameModes.blocked(inner.x,inner.y,40));assert(env.GameModes.blocked(outer.x,outer.y,40))
  }
 }
 assert(centered>=4);
 a.reset('ashe');for(const hero of Object.keys(C.heroes))for(const key of ['damage_dealt_multiplier','damage_taken_multiplier'])near(env.GameModes.balance({hero},key),1)
});
test('双方法师和战士使用实际物理、魔法伤害结算',()=>{
 for(const [hero,enemy] of [['hydroaero','sett'],['garen','geopyro']]){
  const {a,env}=make(),p=a.reset(hero,false,'ARAM'),t=a.enemy(enemy,p.x+120,p.y);
  t.armor=t.mr=t.guard=0;t.hp=t.maxHp=5000;
  for(const type of ['physical','magic']){
   const before=t.hp;
   a.m.deal(t,100,p,type,{});
   near(before-t.hp,100*env.GameModes.balance(p,'damage_dealt_multiplier')*env.GameModes.balance(t,'damage_taken_multiplier'))
  }
 }
});
test('水雷冰冻和电晕交替递减，保护期不叠层，免疫不计，12 秒后重置',()=>{
 const {a}=make(),p=a.reset('hydroaero'),t=a.enemy('lux'),other=a.enemy('garen'),k=a.m.v22.HERO.hydroaero;
 const hit=(at,unit,kind,scale)=>{a.clock(at);const ok=k.lock(p,unit,kind,2);assert.equal(!!ok,scale>0);
 if(scale)near(a.m.core.statuses(unit,'STUN').at(-1).duration,(kind==='ice'?1:.75)*scale)};
 hit(0,t,'ice',1);hit(2,t,'volt',0);hit(5.1,t,'volt',.65);hit(5.3,other,'ice',1);hit(10.2,t,'ice',.4);hit(15.3,t,'volt',.4);hit(27.4,t,'ice',1);
 a.m.core.apply(other,'CC_IMMUNITY',1,other);hit(27.5,other,'volt',0);hit(29,other,'volt',1)
});
function ready(){
 const h=make(),{a,env}=h,p=a.reset('zero'),low=a.enemy('lux',p.x-130,p.y),focus=a.enemy('ashe',p.x+155,p.y);
 low.hp=40;focus.hp=500;
 const b=env.document.getElementById('attackTouch');b.getBoundingClientRect=()=>({width:130});
 const fire=(evt,x=0,y=0,id=1)=>{for(const cb of b.listeners[evt]||[])cb({pointerId:id,clientX:x,clientY:y,preventDefault(){}})};
 return {...h,p,low,focus,fire}
}
test('拖普攻选中高血量英雄，点按普攻、指向技、范围技共用，拖动可越过锁定',()=>{
 const {p,low,focus,fire,a}=ready();
 assert.equal(a.autoAim(0).target,low);fire('pointerdown');fire('pointermove',25);a.drawAim();fire('pointerup',25);
 assert.equal(p.manualTarget,focus);assert.equal(a.targetFor(p,375,'attack'),focus);assert.equal(p.pendingAttack?.target,focus);
 assert.equal(a.autoAim(0).target,focus);assert.equal(a.autoAim(1).target,focus);
 assert.equal(a.targetFor(p,375,'unit',low,true),low);
 const minion={id:1500,type:'minion',hp:10,maxHp:100,team:1,radius:20,x:p.x+110,y:p.y};
 const tower={...minion,id:1501,type:'tower',lane:0,tier:0,x:p.x+120};a.units.push(minion,tower);
 assert.equal(a.targetFor(p,375,'minion'),minion);assert.equal(a.targetFor(p,375,'tower'),tower);
 assert.equal(p.manualTarget,focus);focus.x=p.x+600;assert.equal(a.targetFor(p,375,'attack'),null);
 focus.untargetable=1;assert.equal(a.targetFor(p,375,'attack'),low);assert.equal(p.manualTarget,null)
});
test('取消拖动不攻击，其他手指抬起不会解除，点取消后恢复默认优先级',()=>{
 const {p,a,fire,focus,low,env}=ready();
 fire('pointerdown');fire('pointermove',26);fire('pointercancel');assert(!p.manualTarget&&!p.pendingAttack);
 fire('pointerdown');fire('pointermove',26);fire('pointerup',26,0,2);assert(!p.manualTarget);fire('pointerup',26);assert.equal(p.manualTarget,focus);
 env.document.getElementById('targetPortraits').querySelector('[data-clear-lock]').onclick();assert(!p.manualTarget);assert.equal(a.autoAim(0).target,low);
});
test('隐身或死亡的锁定目标失效，强制手动瞄准的技能保留原规则',()=>{
 const {p,a,focus,low}=ready();
 p.manualTarget=focus;focus.hp=0;assert.equal(a.autoAim(0).target,low);assert(!p.manualTarget);
 const z=a.reset('zarya'),e=a.enemy('lux',z.x+100,z.y+100);z.manualTarget=e;z.angle=0;
 assert(!a.autoAim(0).target);near(a.autoAim(0).y,z.y);
});
test('三地图全部防御塔有五层镀层，非塔建筑不挂层，每层只发一次，超额伤害逐层结算',()=>{
 for(const [mode,count] of [['SR',22],['ARAM',8],['TRAINING',2]]){
  const {a,C}=make(),p=a.reset('zero',true,mode),ts=a.units.filter(v=>v.type==='tower');
  assert.equal(ts.length,count);assert(ts.every(t=>t.hasPlates&&t.plates.length===0));assert(a.units.filter(v=>['nexus','inhibitor'].includes(v.type)).every(v=>!v.hasPlates));
  assert.deepEqual([...C.plateThresholds],[.9,.75,.55,.3,0]);const t=ts.find(t=>t.team===1&&t.tier===0);
  const ally=a.enemy('garen',t.x-170,t.y,0);
  for(const u of a.units.filter(u=>u.type==='hero'&&u.team===0&&u!==ally&&u!==p)){u.x=0;u.y=0}
  p.x=t.x-200;p.y=t.y;const start=p.gold,other=ally.gold;
  const hit=amt=>a.m.deal(t,amt,p,'true');
  hit(t.maxHp*.46);near(p.gold-start,180);near(ally.gold-other,180);assert.equal(t.plates.length,3);
  assert.equal(t.bulwarks.length,3);near(t.armor,(mode==='ARAM'?75:60)+3*35);near(t.mr,t.armor);
  t.hp=t.maxHp;hit(t.maxHp*.46);near(p.gold-start,180);assert.equal(t.plates.length,3);
  hit(1e7);assert.equal(t.plates.length,5);near(p.gold-start,300+C.outerTowerBonus/2+C.towerTiers[0].teamGold);
 }
});
test('桥上守卫塔各有独立的镀层，掉层后的临时双抗 20 秒到期，外塔 12 分钟双抗 60',()=>{
 const h=make(),{a}=h,p=a.reset('zero',true,'ARAM'),tower=tier=>a.units.find(t=>t.type==='tower'&&t.team===1&&t.tier===tier);
 const hit=(t,v=1e6)=>a.m.deal(t,v,p,'true');
 const outer=tower(0);hit(outer,400);near(outer.armor,105);assert.equal(outer.crystalAt,undefined);
 a.clock(21);h.step(.05);near(outer.armor,75);a.clock(720);h.step(.05);near(outer.armor,60);near(outer.mr,60);
 hit(outer);assert.equal(tower(1).crystalAt,undefined);hit(tower(1));hit(a.units.find(t=>t.type==='inhibitor'&&t.team===1));
 hit(tower(2),420);assert.equal(tower(2).plates.length,1);assert.equal(tower(3).plates.length,0);hit(tower(3),420);assert.equal(tower(3).plates.length,1)
});
test('拖动能预选射程外的英雄，满血队友可手动选中，不增加普攻射程',()=>{
 const {a,env}=make(),p=a.reset('ana'),t=a.enemy('zero',p.x+635,p.y),ally=a.enemy('zero',p.x-90,p.y,0);
 const b=env.document.getElementById('attackTouch'),fire=(type,x)=>b.listeners[type].forEach(cb=>cb({pointerId:8,clientX:x,clientY:0,preventDefault(){}}));
 fire('pointerdown',0);fire('pointermove',87);fire('pointerup',87);assert.equal(p.manualTarget,t);assert(!p.pendingAttack);
 fire('pointerdown',0);fire('pointermove',-20);fire('pointerup',-20);assert.equal(p.manualTarget,ally)
});
console.log(n+' checks passed');
