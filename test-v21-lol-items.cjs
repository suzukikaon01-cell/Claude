const assert=require('assert'),make=require('./test-harness.cjs');
const h=make(),C=h.C,item=id=>C.items.find(i=>i.id===id);
for(const[id,stats]of Object.entries(C.lolItemStats.MAGE))for(const[k,v]of Object.entries(stats))assert(item(id).stats[k]>=v,id+' '+k);
const hs=item('heartsteel'),p=C.itemParams.heartsteel;
assert.equal(hs.stats.hp,900);assert.equal(hs.stats.baseHpRegenPct,1);assert(!hs.stats.abilityHaste);
assert.deepEqual([p.charge_duration,p.damage_flat,p.max_hp_damage_pct,p.permanent_hp_from_proc_damage,p.per_target_cd,p.proc_range],[3,70,.06,.1,30,700]);
for(const[id,v]of Object.entries(C.lolItemStats.MAGE_PASSIVES))for(const[k,x]of Object.entries(v))assert.equal(C.itemParams[id][k],x,id+' '+k);
assert(hs.cost>=2200&&hs.cost<=3700);
console.log('PASS LoL mage items and Heartsteel');
