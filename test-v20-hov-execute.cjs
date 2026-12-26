const make=require('./test-harness.cjs'),assert=require('assert');const h=make(),m=h.a.m;
let u=h.reset('herrscher_of_the_void');u.skillRanks=[5,5,5,3];m.hov.state(u).fragments=520;
let t=h.a.enemy('garen',u.x+200,u.y);t.hp=t.maxHp=1000;
const hit=(i)=>{t.hp=80;t.death=0;let e=m.event(u,i);m.deal(t,1,u,'magic',{event:e,once:true,hitIndex:'x'+Math.random(),hovSkill:true,hovSkillIndex:i,hovAreaId:'a'});return t.hp};
assert(hit(3)>0,'R does not execute');assert(hit(0)>0,'Q does not execute');assert(hit(1)<=0,'W executes below threshold');
let W=h.env.SkillText.html(u,1);assert(/生命低于 .*10%/.test(W),'execute % in W tooltip');
let R=h.env.SkillText.html(u,3).replace(/<[^>]+>/g,'');assert(R.includes('本次 '+m.hov.hitCount(u)+' 波'),'live waves');assert(/= [0-9.]+ 魔法伤害/.test(R));
console.log('PASS HoV: execute only from W, W tooltip shows execute %, R tooltip shows live waves + total');
{let T=h.env.SkillText;let g=h.reset('garen');g.skillRanks=[1,1,1,1];g.abilityHaste=g.haste=100;let cd=T.html(g,3).match(/冷却 ([^<]*)/)[1];assert.equal(cd,Math.round(m.abilityCooldown(g,3)*100)/100+' 秒','header shows live cooldown');console.log('PASS tooltip header shows live cooldown')}
