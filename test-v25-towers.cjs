'use strict';
const assert=require('node:assert/strict'),make=require('./test-harness.cjs');
const close=(actual,want)=>assert(Math.abs(actual-want)<1e-5,actual+' != '+want);
function fixture(mode='SR'){
 const h=make(),a=h.a;
 a.reset('zero',true,mode);
 const player=a.p,enemy=a.units.filter(t=>t.team===1);
 const tower=(tier,lane=1)=>enemy.find(t=>t.type==='tower'&&t.tier===tier&&t.lane===lane);
 const nexus=enemy.find(t=>t.type==='nexus'),inhib=enemy.find(t=>t.type==='inhibitor'&&t.lane===(mode==='ARAM'?0:1));
 const hit=(t,d=1e6)=>a.m.deal(t,d,player,'true');
 const at=t=>{a.clock(t);h.step(.02)};
 return {h,a,player,enemy,tower,nexus,inhib,hit,at};
}
{
 const {enemy,tower,inhib,nexus,hit,at,player}=fixture();
 const guards=enemy.filter(t=>t.type==='tower'&&t.tier===3);
 assert.equal(guards.length,2);
 assert.equal(enemy.filter(t=>t.type==='inhibitor').length,3);
 assert.equal(enemy.filter(t=>t.type==='tower').length,11);
 for(const t of enemy.filter(t=>t.type==='tower')){
   assert.equal(t.hp,[9000,5000,4750,3500][t.tier]);
   assert.equal(t.armor,60);assert.equal(t.mr,60);assert.equal(t.range,750);
   assert.equal(t.hasPlates,true);
 }
 for(const t of [inhib,nexus,...guards,tower(2),tower(1)]){hit(t);assert.equal(t.hp,t.maxHp)}
 const outer=tower(0);Object.assign(player,{x:outer.x-300,y:outer.y});
 let g=player.gold;
 hit(outer,900);close(player.gold-g,120);assert.equal(outer.armor,90);
 hit(outer,1);close(player.gold-g,120);
 hit(outer);close(player.gold-g,950);assert.equal(outer.plates.length,5);
 hit(tower(1));hit(tower(2));hit(guards[0]);assert.equal(guards[0].hp,3500);
 hit(inhib);assert.equal(inhib.respawnAt,300);
 hit(guards[0]);hit(nexus);assert.equal(nexus.hp,5500);
 hit(guards[1]);hit(nexus,500);assert.equal(nexus.hp,5000);
 at(179);assert.equal(guards[1].hp,0);assert(nexus.hp>5000);
 at(180);assert.equal(guards[1].hp,1400);let hp=nexus.hp;
 hit(nexus,500);assert.equal(nexus.hp,hp);
 g=player.gold;hit(guards[1]);assert.equal(guards[1].hp,0);close(player.gold,g);
 at(299);assert.equal(inhib.hp,0);
 at(300);assert.equal(inhib.hp,4000);hit(guards[0]);assert(guards[0].hp>0);
 console.log('PASS SR siege gates, team rewards, plate thresholds, both respawn timers and protection after rebuild');
}
{
 const {tower,at,hit,player}=fixture(),outer=tower(0);
 hit(outer,900);at(21);assert.equal(outer.armor,60);
 at(660);assert.equal(outer.armor,45);assert.equal(outer.attack,314);
 at(840);assert.equal(outer.armor,0);assert.equal(outer.attack,350);
 assert.equal(tower(1).attack,427);assert.equal(tower(3).attack,405);
 player.x=outer.x-300;player.y=outer.y;
 let g=player.gold;hit(outer,1350);close(player.gold-g,80);
 const high=tower(2);high.hp=high.maxHp*.3-.01;at(841);close(high.hp,high.maxHp*.3);
 console.log('PASS tower growth, outer gold decay, bulwark expiry and high ground repair cap');
}
{
 const {a,hit,tower,inhib}=fixture();
 for(let i=0;i<3;i++)hit(tower(i));
 a.spawnWave();assert(!a.units.some(t=>t.superMinion));
 hit(inhib);a.clock(100);a.spawnWave();
 const sup=a.units.filter(t=>t.superMinion);
 assert.equal(sup.length,1);assert.equal(sup[0].team,0);assert.equal(sup[0].lane,1);
 console.log('PASS super minions start only on a destroyed inhibitor lane');
}
{
 const {a,h,tower,hit,inhib,nexus}=fixture('ARAM');
 for(let i=0;i<4;i++){let t=tower(i,0);assert.equal(t.maxHp,[4000,6500,4200,4200][i]);assert(t.hasPlates);assert.equal(t.armor,75);assert.equal(t.mr,75);assert.equal(t.range,750)}
 hit(tower(0,0));hit(tower(1,0));hit(tower(2,0));assert.equal(tower(2,0).hp,4200);
 hit(inhib);hit(tower(2,0));hit(tower(3,0));hit(nexus,100);assert.equal(nexus.hp,5400);
 for(let b of h.C.map.bushes){
   assert.equal(a.brushAt(b),b.id);
   const off=d=>({x:b.x-Math.sin(b.angle)*d,y:b.y+Math.cos(b.angle)*d});
   assert.equal(a.brushAt(off(b.h/2-3)),b.id);
   assert.equal(a.brushAt(off(b.h/2+3)),-1);
 }
 a.reset('zero',true,'SR');assert.equal(h.C.tower.hp,9000);
 console.log('PASS bridge progression and rotated brush edges, mode reset');
}
{
 let h=make(),p=h.reset('anvil'),k=h.C.heroParams.anvil;
 assert.equal(p.maxHp,655);assert.equal(p.attack,69);assert.equal(p.armor,33);assert.equal(p.mr,32);
 assert.equal(k.P.shield_per_level,5);assert.equal(k.P.shield_maxhp_pct,.012);assert.equal(k.W.reduction,.4);
 for(const i of [0,2,3])assert.deepEqual([...p.skills[i].damage],[...k['QWER'[i]].damage]);
 assert.equal(k.Q.ad_ratio,k.Q.empowered_ad_ratio);assert.equal(k.Q.maxhp_ratio,k.Q.empowered_maxhp_ratio);
 assert.deepEqual([...k.Q.empowered_damage],[50,66,82,98,114,130]);
 assert.deepEqual([...k.E.damage],[60,90,120,150,180,210]);
 assert.deepEqual([...k.R.damage],[225,300,375]);
 assert(p.skills[1].desc.includes('40%'));
 console.log('PASS Anvil base stats, all ranks, empowered punches and W description');
}
{
 const {h,a,enemy,player}=fixture(),b=h.C.map.bushes[13],t=enemy.find(t=>t.type==='hero');
 Object.assign(t,{x:b.x,y:b.y,lastHit:-20});Object.assign(player,{x:b.x+310,y:b.y});
 assert.equal(a.brushAt(t),13);assert.equal(a.brushAt(player),-1);
 assert(h.C.map.lineOfSight(player,t));assert(!a.visibleTo(player,t));
 player.x=b.x+5;h.step(.02);assert(a.visibleTo(player,t));
 console.log('PASS grass visibility remains separate from rendering');
}
{
 const {a,tower}=fixture(),t=tower(0,2);
 let m={id:12345,type:'minion',hp:1000,maxHp:1000,x:t.x+135,y:t.y,team:0,range:205,armor:0,death:0};
 a.units.push(m);t.armor=0;
 for(const [kind,raw] of [['caster',700],['siege',140],['superMinion',50]]){
   m.siege=kind==='siege';m.superMinion=kind==='superMinion';
   t.attackCd=t.attackRecovery=0;t.pendingAttack=null;
   assert(a.m.attack(t,m));a.m.tickAttack(t,1);close(a.shots.at(-1).basic.damage,raw);
   assert(!t.towerRamp);
   let hp=t.hp;a.m.deal(t,100,m,'physical');close(hp-t.hp,m.siege?84:60);
 }
 console.log('PASS siege, caster, super minion shots and incoming damage');
}

{
 const {at,tower,h}=fixture(),t=tower(3);
 for(const time of [32,1500,1762]){
  at(time);assert.equal(t.armor,h.C.tower.armor);assert.equal(t.mr,h.C.tower.mr);
 }
}
