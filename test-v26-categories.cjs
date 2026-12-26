'use strict';
const assert=require('node:assert/strict'),h=require('./test-harness.cjs')(),a=h.a;
const p=h.reset('garen'),tabs={},catalog=h.el('shopCategories'),view=h.el('shopItems');
h.env.document.querySelectorAll=sel=>sel==='[data-category]'?[...catalog.innerHTML.matchAll(/data-category="([^"]+)"/g)].map(([,category])=>(tabs[category]={dataset:{category}})):[];
a.renderShop();
function select(role){
 view.scrollTop=190;
 tabs[role].onclick();assert.equal(view.scrollTop,0);
 const ids=[...view.innerHTML.matchAll(/data-detail="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);assert(ids.every(id=>!h.env.ItemSystem.get(id).shopHidden));
 return ids
}
for(const [role,examples] of Object.entries({tank:['heartsteel','thornmail'],fighter:['cleaver','trinity'],marksman:['infinity','blood'],mage:['deathcap','luden'],support:['REDEMPTION','KNIGHTS_VOW'],assassin:['youmuu','HUBRIS']})){
 const ids=select(role);assert(examples.every(id=>ids.includes(id)));console.log(role,ids.length)
}
assert(!select('support').includes('infinity'));assert(select('fighter').includes('bork')&&select('marksman').includes('bork'));
assert(select('all').length===h.C.items.filter(d=>!d.shopHidden).length);
for(const key of ['boots','BASIC','EPIC','LEGENDARY','recommended'])assert(select(key).length>0);
assert.equal(p.items.length,0);
console.log('PASS role filters, hybrids, old categories, scroll and availability');
