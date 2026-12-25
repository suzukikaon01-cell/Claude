// V26 quick shop: validate the rendered choices and their actual click handlers.
const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
function setup(){
 const h=make(),a=h.a,p=h.reset('garen'),I=h.env.ItemSystem,box=h.el('reservePanel'),buttons=[];
 p.items=[];p.gold=9999;const f=h.C.map.fountains[p.team];p.x=f.x;p.y=f.y;
 // Bind the mock DOM to buttons actually emitted by the quick bar.
 box.querySelectorAll=selector=>{
  assert.equal(selector,'[data-reserve-buy]');buttons.length=0;
  for(const [,id] of box.innerHTML.matchAll(/data-reserve-buy="([^"]+)"/g))buttons.push({dataset:{reserveBuy:id}});
  return buttons
 };
 const show=()=>{a.renderReserve();return [...box.innerHTML.matchAll(/data-reserve-buy="([^"]+)"[^>]*>.*?<span>(\d+)<\/span>/g)].map(m=>({id:m[1],cost:Number(m[2])}))};
 const press=(n=0)=>buttons[n].onclick({stopPropagation(){}});
 const detail=id=>{const b=h.el('detail-button');b.dataset.detail=id;h.env.document.querySelectorAll=selector=>selector==='[data-detail]'?[b]:[];a.renderShop();b.onclick()};
 return{h,a,p,I,box,show,press,detail}
}

let count=0;
function test(name,fn){fn();count++;console.log('PASS V26 shop',name)}
test('all heroes get affordable, legal choices without a reservation',()=>{
 const {h,p,I,show}=setup();
 for(const hero of Object.keys(h.C.heroes))for(const gold of [500,9999]){
  p.hero=hero;p.gold=gold;
  const xs=show();assert(xs.length>0&&xs.length<=2,hero);assert.equal(new Set(xs.map(x=>x.id)).size,xs.length);
  for(const x of xs){
   assert(x.cost<=gold);assert.equal(x.cost,I.quote(p,x.id).cost);assert(I.validatePurchase(p,x.id,{canShop:true,time:0}).ok);
  }
  if(gold===9999)assert(I.recommended(hero).includes(xs[0].id),hero)
 }
});
test('reservation button toggles and refreshes detail and quick bar',()=>{
 const {h,p,I,box,show,detail}=setup();const first=show()[0].id;assert.notEqual(first,'trinity');
 detail('trinity');const button=h.el('reserveItem');
 assert.match(h.el('itemDetails').innerHTML,/>预约<\/button>/);button.onclick();
 assert.equal(p.reservedItem,'trinity');assert.match(h.el('itemDetails').innerHTML,/>已预约<\/button>/);
 assert.equal(show()[0].id,'trinity');assert.match(box.innerHTML,/已预约/);assert(show().some(x=>I.recommended(p.hero).includes(x.id)));
 button.onclick();assert.equal(p.reservedItem,null);assert.equal(show()[0].id,first);assert.doesNotMatch(box.innerHTML,/已预约/);
 assert.match(h.el('itemDetails').innerHTML,/>预约<\/button>/);
});
test('partial gold buys a missing part then spends the remaining price and clears the reservation',()=>{
 const {p,a,I,show,press,box}=setup();p.reservedItem='trinity';p.gold=480;
 const part=show()[0];const plan=a.reservePlan(p);assert(plan.missing.some(x=>x.id===part.id));assert.equal(part.id,plan.next.id);
 press();assert.equal(p.gold,480-part.cost);assert(p.items.includes(part.id));assert.equal(p.reservedItem,'trinity');
 const rest=I.quote(p,'trinity').cost;assert.equal(rest,I.get('trinity').cost-part.cost);
 p.gold=rest;assert.deepEqual(show()[0],{id:'trinity',cost:rest});press();
 assert.equal(p.gold,0);assert(p.items.includes('trinity'));assert(!p.items.includes(part.id));
 assert.equal(p.reservedItem,null);assert.doesNotMatch(box.innerHTML,/已预约/);
});
test('one owned part covers only one of two identical recipe slots',()=>{
 const {p,a,I}=setup();p.reservedItem='heartsteel';p.items=['C_1011'];
 const q=a.reservePlan(p);assert.equal(q.direct.filter(x=>x.id==='C_1011').length,1);
 assert.equal(q.remaining,I.get('heartsteel').cost-I.get('C_1011').cost)
});
test('off-base quick click opens disabled details without spending or clearing',()=>{
 const {h,a,p,I,show,press}=setup();p.reservedItem='trinity';p.x=p.y=3000;assert(!a.canShop());
 assert.equal(show()[0].id,'trinity');press();assert.equal(p.items.length,0);assert.equal(p.gold,9999);
 assert(h.el('itemDetails').innerHTML.includes(I.get('trinity').name));assert(h.el('purchaseItem').disabled);assert.equal(p.reservedItem,'trinity')
});
test('no affordable offers and full inventory of unrelated equipment',()=>{
 const {p,show,box}=setup();p.gold=0;assert.equal(show().length,0);
 p.reservedItem='trinity';assert.equal(show().length,0);assert.equal(box.innerHTML,'');assert.equal(p.reservedItem,'trinity');
 p.reservedItem=null;p.gold=9999;p.items=['trinity','infinity','ZHONYAS_HOURGLASS','RAVENOUS_HYDRA','MERCURIAL_SCIMITAR','HEXTECH_ROCKETBELT'];
 assert.equal(show().length,0)
});
test('full inventory permits finishing a recipe by consuming an owned component',()=>{
 const {p,I,show,press}=setup();p.reservedItem='trinity';
 p.items=[I.get('trinity').components[0],'infinity','ZHONYAS_HOURGLASS','RAVENOUS_HYDRA','MERCURIAL_SCIMITAR','HEXTECH_ROCKETBELT'];
 const quote=I.quote(p,p.reservedItem);p.gold=quote.cost;assert.equal(show()[0].id,'trinity');press();assert.equal(p.items.length,6);
 assert(p.items.includes('trinity'));assert.equal(p.gold,0);assert.equal(p.reservedItem,null)
});
console.log(count+' V26 quick shop checks passed');
