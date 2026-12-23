// V21 全局规则：所有百分比穿透直接相加（装备+技能被动），封顶 100%；先算百分比，再减固定穿透。
const make=require('./test-harness.cjs'),assert=require('assert');let count=0;const test=(n,f)=>{f();console.log('PASS AdditivePen '+n);count++};
const near=(a,b,m,e=1e-6)=>assert(Math.abs(a-b)<e,m+': '+a+' vs '+b);
function fx(hero,items=[],ranks=[5,5,5,3]){const h=make(),m=h.a.m,u=h.reset(hero);u.level=18;u.skillRanks=[...ranks];u.items=[...items];m.recalc(u);const t=h.a.enemy('garen',u.x+100,u.y);t.maxHp=t.hp=1e6;t.stun=99;t.hpRegen=0;
 const hit=(type='physical',meta={})=>{const hp=t.hp;m.deal(t,1000,u,type,{event:m.event(u,-1),...meta});return hp-t.hp};return{h,m,u,t,hit}}
const left=resist=>1000*100/(100+resist);
test('Darius E adds to items at every rank',()=>{for(let r=1;r<=5;r++){const e=fx('darius',[],[5,5,r,3]).u.armorPenPct;near(e,.1+.05*r,'E rank '+r,1e-3);near(fx('darius',['DIMENSION_BLADE'],[5,5,r,3]).u.armorPenPct,e+.35,'with item, rank '+r)}near(fx('darius',['DIMENSION_BLADE'],[5,5,0,3]).u.armorPenPct,.35,'E not learned')});
test('Darius: 35% item + 35% passive = 70%, then flat penetration is subtracted; Genji only gets the item',()=>{near(fx('genji',['DIMENSION_BLADE']).u.armorPenPct,.35,'Genji has no passive penetration');const f=fx('darius',['DIMENSION_BLADE']);near(f.u.armorPenPct,.7,'sum');f.t.armor=200;f.u.armorPenFlat=0;near(f.hit(),left(60),'percent only');f.u.armorPenFlat=18;near(f.hit(),left(42),'200 x 30% - 18')});
test('item magic penetration adds up too, then flat',()=>{const f=fx('lux',['void','B_3175']);near(f.u.magicPenPct,.57,'45% + 12%');f.t.mr=200;f.u.magicPenFlat=0;near(f.hit('magic'),left(86),'percent only');f.u.magicPenFlat=16;near(f.hit('magic'),left(70),'percent, then flat')});
test('Yasuo R: 60% on bonus armor adds to item penetration on that part, capped at 100%',()=>{const f=fx('yasuo');f.t.baseArmor=100;f.t.armor=300;f.u.armorPenFlat=0;f.u.yasuoArmorPenUntil=f.h.a.time+15;const crit={critical:true};
 for(const [pen,want] of [[0,100+200*.4],[.35,65+200*.05],[.4,60],[.5,50]]){f.u.armorPenPct=pen;near(f.hit('physical',crit),left(want),'crit with '+pen);near(f.hit(),left(300*(1-pen)),'no crit with '+pen)}
 f.u.armorPenPct=.35;f.u.armorPenFlat=15;near(f.hit('physical',crit),left(60),'flat last')});
test('never goes past 100% or below zero resist',()=>{const f=fx('darius',['DIMENSION_BLADE','C_3035','mortal']);f.u.armorPenPct=1.4;f.t.armor=300;f.u.armorPenFlat=50;near(f.hit(),1000,'full penetration');for(const [hero,items] of [['darius',['DIMENSION_BLADE','mortal','LORD_DOMINIKS_REGARDS']]])near(fx(hero,items).u.armorPenPct,1,hero+' capped')});
test('armor reduction still comes first and is not merged with penetration',()=>{const f=fx('genji',['DIMENSION_BLADE']);f.u.armorPenFlat=0;f.t.armor=200;f.t.itemArmorReductionPct=.3;near(f.hit(),left(200*.7*.65),'reduce, then penetrate')});
test('skill texts say it adds up',()=>{const H=make().C.heroes;assert(H.darius.skills[2].desc.includes('护甲穿透，与装备穿透直接相加'));assert(!H.genji.skills[3].desc.includes('护甲穿透'))});
console.log(count+' additive penetration tests passed');
