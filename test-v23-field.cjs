const make=require('./test-harness.cjs'),assert=require('node:assert/strict');
const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,a+' vs '+b);
function setup(id){
 const h=make(),u=h.reset(id),a=h.a;
 Object.assign(u,{x:7500,y:7500,angle:.72,skillRanks:[1,1,1,1],hp:10000,maxHp:10000});
 let t=a.enemy('garen',7700,7500);t.hp=t.maxHp=20000;t.stun=20;
 return {h,a,u,t};
}
for(let id of ['vendetta','zarya']){
 const {h,a,u,t}=setup(id),i=id==='vendetta'?3:0,p=a.autoAim(i);
 assert(!p.target);assert(a.cast(u,i,p));h.step(.26,.01);
 const angle=()=>i===3?u.v22State.big.a:u.v11State.laser.angle;
 near(angle(),.72);t.x=u.x;t.y=u.y-100;h.step(.25,.01);near(angle(),.72);
 a.aim={i,charge:i===0?'zarya':null,dragged:true,offset:{x:0,y:200}};
 h.step(.15,.01);near(angle(),Math.PI/2);
 a.aim=null;h.step(.1,.01);near(angle(),Math.PI/2);
 if(i===3){assert(a.cast(u,i,a.autoAim(i)));assert(!u.v22State.big)}
 else {a.m.zarya.stopLaser(u);assert.equal(a.autoAim(3).target,t)}
 console.log('PASS manual direction + independent ultimate',id);
}
{
 const {h,a,u,t}=setup('anran');
 assert.equal(Object.keys(h.C.heroes).length,37);
 assert(!h.C.heroes.riftknight&&!h.C.heroes.emberweaver);
 const atk=()=>{u.attackCd=0;u.attackRecovery=0;u.pendingAttack=null;assert(a.attack(u,t));return u.attackCd};
 const slow=atk();h.step(.8,.01);u.items=['B_3006'];a.recalc(u);
 assert(atk()<slow);h.step(.7,.01);
 assert(a.cast(u,3,t));h.step(1.01,.01);assert(u.v22State.asc);
 const x=u.x;a.walk(1,0);h.step(.6,.01);assert(u.x>x+35);a.walk(0,0);
 h.step(2.8,.01);assert(u.v22State.asc);assert(a.cast(u,3,{x:7500,y:7200,dragged:true}));
 h.step(.6,.01);near(u.x,7500,4);near(u.y,7200,4);
 console.log('PASS 37 heroes, fan haste, movable R and selected landing');
}
{
 const h=make();h.reset('zero',true);const a=h.a;
 const tick=t=>{a.clock(t);a.jungle.tick(.001)};
 const all=id=>a.units.filter(v=>v.monsterId===id&&v.hp>0);
 tick(67);assert.equal(all('GROMP').length,2);
 let p=a.p,g=p.gold;const kill=t=>a.m.deal(t,1e6,p,'true');
 kill(all('GROMP')[0]);assert.equal(p.gold-g,Math.round(80*h.C.jungleReward.gold));
 let camp=all('ANCIENT_KRUG')[0].campId;g=p.gold;
 for(let id of ['ANCIENT_KRUG','KRUG','MINI_KRUG'])for(let u of all(id).filter(u=>u.campId===camp))kill(u);
 assert.equal(p.gold-g,109);
 tick(201);assert.equal(all('GROMP').length,1);tick(202);assert.equal(all('GROMP').length,2);
 tick(480);assert.equal(all('VOIDGRUB').length,3);tick(900);assert(!all('VOIDGRUB').length);
 assert.equal(all('RIFT_HERALD').length,1);tick(1200);assert(!all('RIFT_HERALD').length);
 let b=all('BARON_NASHOR')[0];assert(b);g=p.gold;kill(b);assert.equal(p.gold-g,250);
 console.log('PASS camp payout, respawn, epic scheduling and global gold');
}