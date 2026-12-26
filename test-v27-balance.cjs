'use strict';
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
const h=make(),{C,env}=h,old=make(null,{v26:true});
const fragile=C.balance27.fragile;
const caster=h.reset('chainbreaker');
assert.equal(C.heroParams.chainbreaker.BASE.hero_name,'塞拉斯');
assert.equal(C.heroes.chainbreaker.name,'塞拉斯');
assert.equal(caster.name,'塞拉斯');
assert(h.a.m.describe(caster,2).includes('随后塞拉斯冲到'));
const fighter=h.reset('anvil');
assert.equal(C.heroParams.anvil.BASE.hero_name,'末日铁拳');
assert.equal(C.heroes.anvil.name,'末日铁拳');
assert.equal(fighter.name,'末日铁拳');
assert(h.a.m.describe(fighter,2).includes('拉向末日铁拳'));
assert.equal(Object.keys(C.heroes).length,45);
assert.equal(new Set(fragile).size,19);
const plain=(id,lv,items=[])=>{const u=h.reset(id);u.items=items;u.level=lv;h.a.recalc(u);return [u.maxHp,u.armor,u.mr]};
for(const id of Object.keys(C.heroes)){
 const sheet=C.heroes[id].stats;
 let prev=[0,0,0];
 for(let lv=1;lv<=18;lv++){
  const stats=plain(id,lv);
  assert(stats.every((n,i)=>Number.isFinite(n)&&n>=prev[i]),id+' L'+lv);
  if(lv===1)assert.deepEqual(stats,[sheet.hp,sheet.armor,sheet.mr],id);
  if(fragile.includes(id)){
   const [hp,ar,mr]=stats;
   assert(ar<=94&&mr<=49&&hp<=2340,id+' L'+lv);
   if(lv===1)assert(ar<=26&&mr<=30&&hp<=610,id);
  }
  prev=stats;
 }
 if(fragile.includes(id))assert.equal(plain(id,18,['C_1029'])[1],prev[1]+15,id+' 布甲');
 if(['dva','dmon','zarya','sett','darius','garen','great_sword'].includes(id))assert(prev[1]>100&&prev[2]>55,id);
}
assert.deepEqual(plain('lux',1),[580,21,30]);
assert.deepEqual(plain('ashe',1),[600,25,30]);
const p=C.heroParams;
assert.equal(C.heroes.zero.skills[1].root,p.zero.W.root_duration);
assert.equal(C.heroes.zero.skills[3].silence,p.zero.R.silence_duration);
for(const [id,k,key,x] of [
 ['yasuo','Q','total_ad_ratio',1.15],['dva','R','bonus_hp_ratio',.24],
 ['dva','Q','bonus_hp_ratio',.004],['zero','W','ap_ratio',.55],
 ['anvil','Q','ad_ratio',.55],['claude','E','bonus_ap',.33],
 ['chainbreaker','W','heal_ap',.45],['lux','E','ap_ratio',1.05],
 ['zarya','W','bonus_hp_ratio',.055],['zarya','E','bonus_hp_ratio',.055]
])assert.equal(p[id][k][key],x,id+' '+k+' '+key);
// V38 零：Q/W/R 基础伤害再降（含第 6 级），都是 5 或 0 结尾；加成、熵增、冷却不动；说明和人机估算跟着新数值
for(const [k,i,dmg,ap,stack] of [['Q',0,[80,115,150,180,205,230],.85,.8],['W',1,[60,90,120,150,175,200],.55,.2],['R',3,[120,205,290],.6,.24]]){
 const s=C.heroes.zero.skills[i];assert.deepEqual([...p.zero[k].damage],dmg,'零 '+k);assert.deepEqual([...s.damage],dmg,'零 技能表 '+k);
 assert(dmg.every((v,j)=>v%5===0&&(!j||v>dmg[j-1])));assert.equal(p.zero[k].ap_ratio,ap);assert.equal(s.apRatio,ap);assert.equal(s.stackRatio,stack);
}
{const u=h.a.reset('zero');u.skillRanks=[5,5,5,3];h.a.recalc(u);u.ap=100;h.env.ZeroGrowth.set(u,100,()=>{});
 for(const [i,v] of [[0,205+85+80],[1,175+55+20],[3,290+60+24]]){assert(Math.abs(h.R.rawSkill(u,i)-v)<1e-6,'零 实际 '+i);const t=h.env.SkillText.describe(u,i);assert(t.includes(String([205,175,,290][i])),t)}
 assert(!/255|340/.test(h.env.SkillText.describe(u,3)+h.env.SkillText.describe(u,0)))}
assert.equal(C.heroes.zero.stats.attack,50);
for(const id of ['yasuo','lux','fizz','akali','caitlyn','great_sword','vendetta']){
 const rec=env.ItemSystem.recommended(id);assert.equal(new Set(rec).size,6,id);
 for(const item of rec)assert(env.ItemSystem.get(item)&&!env.ItemSystem.get(item).shopHidden,id+' '+item);
}
assert.deepEqual([...env.ItemSystem.recommended('yasuo').slice(0,2)],['bork','SOVEREIGN_CROWN']);
assert.deepEqual([...C.heroes.dva.skills[0].damage],[...p.dva.Q.base_damage]);
assert.deepEqual([...C.heroes.dmon.skills[0].adRatio],[...p.dmon.Q.ad_ratio]);
assert.equal(C.heroes.dva.skills[3].bonusHpRatio,p.dva.R.bonus_hp_ratio);
assert.deepEqual([...C.heroes.yasuo.skills[0].damage],[...p.yasuo.Q.damage]);
console.log('V27 45名英雄 × 18级裸装，脆皮抗性与布甲，技能和推荐出装检查通过');
