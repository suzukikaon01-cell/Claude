const assert=require('node:assert/strict'),make=require('./test-fixture-v26.cjs')('chainbreaker');
const h=make(),u=h.reset('chainbreaker'),{a,step,el}=h;
let n=0;
function check(name,fn){fn();console.log('PASS',name);n++}
const layout=(width=100)=>a.healthBarLayout(u,width);
const sum=b=>b.hp+b.parts.reduce((x,p)=>x+p[0],0);
check('full HP + shield in bar and HUD',()=>{
 a.m.shield(u,u.maxHp/4,2,u);let b=layout();assert.equal(b.hp,80);
 assert.equal(b.parts[0][1],'#ffffff');h.close(b.parts[0][0],20);assert.equal(sum(b),100);
 a.updateHealthBar(u);assert.equal(el('hpFill').style.width,'80%');assert.match(el('hpShield').style.background,/#ffffff/);
 assert(el('hpText').textContent.endsWith('+132'))
});
check('typed shields stack without clipping',()=>{
 a.m.shield(u,u.maxHp/3,1,u,{damageType:'physical'});a.m.shield(u,u.maxHp/2,1,u,{damageType:'magic'});
 for(let w of [24,58,65,85,95,100]){let b=layout(w);
 assert.equal(b.parts.map(p=>p[1]).join(','),'#ffffff,#ffd24a,#5aa8ff');assert(b.parts.every(p=>p[0]>0));h.close(sum(b),w)}
});
check('small and oversized shields remain readable',()=>{
 let b=a.healthBarLayout({hp:10000,maxHp:10000,shield:1},65);assert(b.parts[0][0]>=1);h.close(sum(b),65);
 b=a.healthBarLayout({hp:5,maxHp:30,shield:9000},24);assert(b.hp>0);h.close(sum(b),24)
});
check('missing health stays empty while there is room',()=>{
 let b=a.healthBarLayout({hp:50,maxHp:100,shield:30},100);assert.equal(b.hp,50);assert.equal(sum(b),80)
});
check('individual expiry and complete removal',()=>{
 step(1.25);assert.equal(layout().parts.length,1);step(1);assert.equal(layout().parts.length,0);
 a.updateHealthBar(u);assert.equal(el('hpFill').style.width,'100%');assert.equal(el('hpShield').style.background,'none')
});
check('absorbed damage removes shield without changing full health',()=>{
 const t=a.enemy('zero',u.x+80,u.y);a.m.shield(u,100,3,u);a.m.deal(u,100,t,'true',{});
 assert.equal(u.hp,u.maxHp);assert.equal(layout().total,0)
});
check('all hero bars and non-hero units',()=>{
 for(let id of Object.keys(h.C.heroes)){let v=a.enemy(id,u.x+55,u.y);a.m.shield(v,80,2,v);
 const bar=a.healthBarLayout(v,65);h.close(sum(bar),65);assert(bar.parts.length);a.drawOverlay(v)}
 for(let type of ['minion','tower','monster','nexus'])assert(a.healthBarLayout({type,hp:99,maxHp:99,shield:90},50).hp<50)
});
console.log(n+' shield display tests passed');
