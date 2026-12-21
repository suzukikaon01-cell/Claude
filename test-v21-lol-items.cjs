const assert=require('assert'),make=require('./test-harness.cjs');
const h=make(),C=h.C,item=id=>C.items.find(i=>i.id===id);
for(const[id,stats]of Object.entries(C.lolItemStats.MAGE))for(const[k,v]of Object.entries(stats))assert(item(id).stats[k]>=v,id+' '+k);
const hs=item('heartsteel'),p=C.itemParams.heartsteel;
assert.equal(hs.stats.hp,900);assert.equal(hs.stats.baseHpRegenPct,1);assert(!hs.stats.abilityHaste);
assert.deepEqual([p.charge_duration,p.damage_flat,p.max_hp_damage_pct,p.permanent_hp_from_proc_damage,p.per_target_cd,p.proc_range],[3,70,.06,.1,30,700]);
for(const[id,v]of Object.entries(C.lolItemStats.MAGE_PASSIVES))for(const[k,x]of Object.entries(v))assert.equal(C.itemParams[id][k],x,id+' '+k);
assert(hs.cost>=2200&&hs.cost<=3700);
const pen=id=>item(id).stats;
assert.deepEqual(['mortal','LORD_DOMINIKS_REGARDS','SERYLDAS_GRUDGE','C_3035','DIMENSION_BLADE'].map(id=>pen(id).armorPenPct),[.35,.4,.4,.23,.35]);
assert.deepEqual(['void','CRYPTBLOOM','C_4630','B_3175'].map(id=>pen(id).magicPenPct),[.45,.35,.18,.12]);
assert.equal(C.itemParams.DIMENSION_BLADE.revive_invuln,.75);
{let u=h.a.reset('ashe');u.items=['infinity'];h.a.recalc(u);assert(Math.abs(u.criticalDamage-(C.baseCritMultiplier+.35))<1e-9);assert(!/230%/.test(item('infinity').desc))}
console.log('PASS LoL mage items, Heartsteel, +5% pen items, Dimension Blade 0.75s');
