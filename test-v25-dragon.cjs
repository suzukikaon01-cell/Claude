'use strict';
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' != '+b);
function testCut(types,items,crit=false,stolen=false){
 const h=make(),a=h.a,m=a.m,u=h.reset(stolen?'chainbreaker':'genji');
 u.level=16;u.items=items;u.skillRanks=[5,5,5,3];m.recalc(u);u.mp=u.maxMana;
 if(stolen){
   const donor=a.enemy('genji',u.x+140,u.y);donor.stun=99;donor.skillRanks=[1,1,1,1];
   assert(a.cast(u,3,donor));h.step(.4,.02);u.cd[3]=0;
   assert(a.cast(u,3,donor));h.step(1,.02);donor.x=u.x-1500;
 }else{assert(a.cast(u,3,u));h.step(.7,.02)}
 assert(m.genji.blade(u));
 const targets=types.map((type,i)=>{
   const t=a.enemy('garen',u.x+120,u.y+30*i);
   Object.assign(t,{hp:4000,maxHp:4000,armor:0,mr:0,stun:99,hpRegen:0});
   if(type==='clone')t.clone=true;
   else if(type!=='hero'){t.type=type;delete t.hero;if(type==='monster')t.team=2}
   return t;
 });
 m.beginStep();
 const log=[];m.core.on('DamageApplied',e=>{if(e.sourceId===u.id)log.push(e)});
 u.crit=+crit;u.omnivamp=.05;u.hp=100;u.maxHp=20000;u.hpRegen=0;
 assert(a.attack(u,targets[0]));m.tickAttack(u,1);m.core.flush();
 const losses=targets.map(t=>4000-t.hp);
 assert(losses.every(v=>v>0),'未命中全部目标 '+types+' / '+losses);
 if(crit)assert(log.some(e=>e.damageType==='true'&&e.targetId===targets[0].id),'暴击转换仍应生效');
 if(items.includes('bork'))assert(log.some(e=>e.itemId==='bork'));
 const heroes=losses.reduce((v,d,i)=>v+(types[i]==='hero'?d:0),0);
 close(u.hp-100,heroes*((u.lifesteal||0)+.05+(crit?.3:0)));
 console.log('PASS',stolen?'借用横斩':'横斩',types.join('+'),items.join('+'),Math.round(u.hp-100));
}
testCut(['minion','monster'],['blood','DRAGON_EDGE'],true);
testCut(['hero','minion','hero','monster'],['blood','DRAGON_EDGE'],true);
testCut(['minion','hero','monster'],['bork']);
testCut(['clone','minion'],['blood']);
testCut(['tower','minion'],['blood']);
testCut(['minion','monster'],['DRAGON_EDGE'],true,true);
{
 const h=make(),u=h.reset('yasuo'),m=h.a.m;
 u.items=['DRAGON_EDGE'];m.recalc(u);u.yasuoArmorPenUntil=h.a.time+5;
 for(const type of ['minion','monster','hero']){
   const t=h.a.enemy('garen',u.x+125,u.y);t.hp=t.maxHp=2000;t.armor=0;t.type=type;
   u.hp=100;u.lifesteal=.1;
   m.deal(t,500,u,'physical',{critical:true,basic:true,event:m.event(u,-1)});
   close(2000-t.hp,500);close(u.hp-100,type==='hero'?200:50);
 }
 assert(h.C.items.find(i=>i.id==='DRAGON_EDGE').passive.includes('仅对敌方英雄'));
 console.log('PASS 神龙之刃只对英雄额外吸血，其他普攻吸血保留');
}
{
 const h=make(),p=h.reset('anvil'),m=h.a.m,cd=[[11,10,9,8,7,6],[17,16,15,14,13,12],[14,13,12,11,10,9],[125,105,85]];
 for(const [i,row] of cd.entries()){
   const s=p.skills[i];
   assert.deepEqual([...s.cd],row);
   assert.deepEqual([...h.C.heroParams.anvil[s.key].cooldown],row);
   assert(s.desc.includes(row.slice(0,5).join('/')));
   for(const [k,value] of row.entries()){
     p.skillRanks[i]=k+1;p.haste=0;close(m.abilityCooldown(p,i),value);
     p.haste=50;close(m.abilityCooldown(p,i),value/1.5);
   }
 }
 assert.deepEqual([...h.C.ultimateCooldowns.anvil],cd[3]);
 console.log('PASS 铁拳所有技能各级冷却、技能急速和面板');
}
for(const [i,base] of [11,17,14,125].entries()){
 const h=make(),p=h.reset('anvil'),a=h.a;p.skillRanks=[1,1,1,1];p.energy=200;
 if(i===0){a.m.anvil.beginCharge(p);h.step(.26)}
 assert(a.cast(p,i,{x:p.x+260,y:p.y}));h.step(.1);close(p.cd[i],base-.1);
}
console.log('PASS 铁拳 QWER 实际施法后进入对应冷却');
