'use strict';
// 攻速：额外攻速乘基础攻速（含成长）再乘系数 0.5，各来源只相加；上限 2.5，只有带致命节奏能到 3；后续加成按端游加进额外攻速，不再乘总攻速
const assert=require('assert/strict'),make=require('./test-harness.cjs');let n=0;const near=(a,b,e=.002,m='')=>assert(Math.abs(a-b)<=e,`${m} ${a} != ${b}`),test=(name,fn)=>{fn();n++;console.log('PASS attack speed: '+name)};
const h0=make(),C=h0.C,ids=Object.keys(C.heroes);
const unit=(id,items=[],level=18)=>{const h=make(),u=h.a.reset(id);u.level=level;u.skillRanks=[5,5,5,3];u.items=items;h.a.recalc(u);return{h,u,a:h.a,m:h.a.m}};
test('额外攻速只乘基础攻速（含成长）和统一系数，基础攻速和成长不变',()=>{assert.equal(C.attackSpeedGain,.5);near(C.heroes.ashe.stats.baseAS,.658);
 for(const id of ['ashe','garen','yasuo','khazix','darius','caitlyn','illaoi'])for(const level of [1,9,18]){const st=C.heroes[id].stats,{u}=unit(id,[],level),base=st.baseAS+st.asRatio*st.growth.as*h0.R.growthFactor(level);near(u.levelAS,base,1e-6,id);near(u.asRatio,base*.5,1e-6,id);near(u.attackSpeed,base+u.asRatio*u.bonusAS,1e-6,id)}});
test('装备之间只相加：两件一起的收益等于各自收益之和',()=>{const d=items=>{const{u}=unit('garen',items,11);return u.attackSpeed};const o=d([]),a=d(['B_3006'])-o,b=d(['bork'])-o,ab=d(['B_3006','bork'])-o;assert(a>.05&&b>.03);near(ab,a+b,1e-6)});
test('上限 2.5：叠再多攻速、再加后续加成也不会超过',()=>{assert.equal(C.maxAttackSpeed,2.5);for(const id of ids){const{u,a}=unit(id,['phantom','GALE_LONGBOW','YUN_TAL_WILDARROWS','STORM_EDGE','SOVEREIGN_CROWN','bork']);u.gale={stacks:99,until:1e9};u.crownTakedowns=99;a.recalc(u);assert(u.attackSpeed<=2.5+1e-9,id+' '+u.attackSpeed)}});
test('带致命节奏上限 3，丛刃等其他符文仍是 2.5',()=>{const R=h0.env.ChampionRules;const run=sel=>{const{u,h}=unit('ashe');h.a.m.recalc(u);const out=R.derive('ashe',18,[],{bonusAS:20});h.env.RuneStatsResolver.resolve(out,'ashe',{runeState:{selected:sel,now:0,tempo:0,hailActive:sel.includes('HailOfBlades'),hunters:[]},runePage:{shards:[],selected:sel},level:18});return out.runeMaxAttackSpeed||C.maxAttackSpeed};assert.equal(run(['LethalTempo']),3);assert.equal(run(['HailOfBlades']),2.5);assert.equal(run(['Conqueror']),2.5)});
test('易大师大招、疾风长弓按加法计入额外攻速',()=>{const{u,h}=unit('masteryi');const before=u.attackSpeed;assert(h.a.cast(u,3,u));h.step(.3);near(u.attackSpeed-before,u.asRatio*C.heroes.masteryi.skills[3].bonusAS.at(-1),.02,'易大师');
 const g=unit('ashe',['GALE_LONGBOW']),b0=g.u.attackSpeed;g.u.gale={stacks:4,until:1e9};g.a.recalc(g.u);near(g.u.attackSpeed-b0,g.u.asRatio*C.itemParams.GALE_LONGBOW.as_per_stack*4,.002,'疾风长弓')});
test('霸业王冠、金克丝被动同样按加法计入',()=>{const j=unit('jinx',[]),b=j.u.attackSpeed;j.m.v22.state(j.u).excited={n:2,until:1e9};j.a.recalc(j.u);near(j.u.attackSpeed-b,j.u.asRatio*2*(C.heroParams.jinx?.P||C.heroes.jinx.params.P).attack_speed,1e-6,'金克丝');
 const c=unit('ashe',['SOVEREIGN_CROWN','phantom']);near(c.u.attackSpeed,c.u.levelAS+c.u.asRatio*(c.u.bonusAS+.12),1e-6,'霸业王冠')});
test('猎空射速固定，攻速转攻击力的比例同步下调',()=>{const p=C.heroParams.tracer.P;near(p.as_to_ad,.35);const{u}=unit('tracer',['B_3006']);near(u.tracerAsAd,u.bonusAS*100*.35,.01)});
console.log('Attack speed: '+n+' tests passed');
