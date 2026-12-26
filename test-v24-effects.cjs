'use strict';
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const h=require('./test-harness.cjs')(),{env,C}=h;
const u=h.reset('zero');
for(const name of ['arena-icons','battle-readout'])vm.runInContext(fs.readFileSync('dist/'+name+'.js','utf8'),env);
const v=env.BattleReadout,ic=env.ArenaIcons,seen=new Set;
assert(C.items.length>=242);
for(const d of C.items){
 const r=v.describe(d.id,'item');assert(r.name&&r.text&&r.icon,d.id);
 assert(ic.shape(ic.style(d).kind));assert(!seen.has(r.icon),d.id);seen.add(r.icon);
}
for(const r of env.RUNE_DATA_V8.runes){
 const d=v.describe(r.key,'rune');assert(d.name&&d.text&&fs.existsSync('dist/'+d.icon),r.key);
}
const pc={items:[{id:'new',params:{riot_id:'123'},name:'测试装备',stats:{}}]};
env.RiftIconOverrides={'123':'assets/pc-items/123.png'};ic.install(pc);
assert.equal(pc.items[0].iconUrl,'assets/pc-items/123.png');
u.items=['trinity','heartsteel','GUINSOOS_RAGEBLADE','KRAKEN_SLAYER'];
u.itemState={cooldowns:{spellblade:12},heartsteelHp:25,targets:{heartsteel:{99:{cooldown:15}}},v12:{kraken:2,rageStacks:4,rageUntil:20}};
u.runeState={selected:['Conqueror','Electrocute'],conqueror:9,conquerorUntil:13,cooldowns:{Electrocute:17},targets:{}};
const snap=JSON.stringify([u.runeState,u.itemState]);
assert.equal(v.runeView(u,'Conqueror',10).left,3);assert.equal(v.runeView(u,'Conqueror',10).count,9);
assert.equal(v.runeView(u,'Electrocute',10).cd,7);assert.equal(v.runeView(u,'Electrocute',18).cd,0);
assert.equal(v.itemView(u,'trinity',10).cd,2);assert.equal(v.itemView(u,'trinity',13).cd,0);
assert.equal(v.itemView(u,'heartsteel',10).count,25);assert(v.itemView(u,'heartsteel',10).note.includes('5.0秒'));
assert.equal(v.itemView(u,'GUINSOOS_RAGEBLADE',10).count,4);assert.equal(v.itemView(u,'GUINSOOS_RAGEBLADE',21).count,0);
assert.equal(v.itemView(u,'KRAKEN_SLAYER',10).count,2);assert.equal(JSON.stringify([u.runeState,u.itemState]),snap);
const caster=h.reset('zero'),target=h.a.enemy('zero');
const feedback=[];
h.a.m.core.on('DamageApplied',e=>{if(e.runeKey)feedback.push(e)});
h.a.m.deal(target,51,caster,'magic',{runeProc:true,rune:'Electrocute'});
h.a.m.core.flush();
assert.equal(feedback.length,1);assert.equal(feedback[0].runeKey,'Electrocute');assert(feedback[0].amount>0);
console.log('PASS V24 icon coverage, PC mapping, stacks, timers, read-only inspection, proc attribution');