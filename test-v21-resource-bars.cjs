'use strict';
// 资源条：每个英雄的资源都在头顶血条正下方，底部状态栏用同一份数据
const assert=require('assert/strict'),h=require('./test-harness.cjs')(),R=h.env.ResourceBars,{C,a}=h;let n=0;
const test=(name,fn)=>{fn();n++;console.log('PASS resource bars: '+name)};
const names=(id,edit)=>{const u=h.reset(id);h.step(.05);edit?.(u);return Array.from(R.rows(u,a.m,a.time),r=>r.name)};
const want={hajimi:['连拍'],light_bowgun:['速射槽','弹匣'],ashe:['法力','专注'],garen:[],lux:['法力'],zero:['法力'],yasuo:['剑意','旋风'],masteryi:['法力','双重打击'],khazix:['法力'],sett:['豪意'],genji:['弹药'],darius:['法力'],illaoi:['法力'],ana:['法力','弹药'],
 dva:['矩阵'],zarya:['能量','弹药'],dio:['能量'],longsword_hunter:['气刃'],herrscher_of_the_void:['律者能量'],xuefeng:[],anvil:['能量'],great_sword:['法力'],claude:['能量'],cassidy:['弹药'],chainbreaker:['法力','强化普攻'],tracer:['弹药','闪现','时间能量'],
 akali:['能量'],zed:['能量'],katarina:[],talon:['法力'],ekko:['法力'],fizz:['法力'],vayne:['法力'],jinx:['法力'],caitlyn:['法力','爆头'],ezreal:['法力','咒能'],dmon:[],hydroaero:['法力'],geopyro:['法力'],vendetta:['越战越勇'],iori:[],kyo:['火种'],anran:['扇刃'],hunting_horn:['音符','旋律'],orochi:['法力'],peashooter:['阳光','向日葵']};
test('every hero shows its own resources',()=>{for(const id of Object.keys(C.heroes)){assert(want[id],id+' 没有登记资源');assert.deepEqual(names(id),want[id],id)}});
test('values are finite and inside the bar',()=>{for(const id of Object.keys(C.heroes)){const u=h.reset(id);h.step(.05);for(const r of R.rows(u,a.m,a.time)){assert(Number.isFinite(r.value)&&r.max>0,id+' '+r.name);assert(r.value>=0&&r.value<=r.max+1e-6,`${id} ${r.name} ${r.value}/${r.max}`);assert(!/NaN|undefined/.test(R.text([r])),id+' '+R.text([r]))}}});
test('D.Mon: 机甲显示屏障和燃料，驾驶员显示弹药和充能',()=>{const u=h.reset('dmon');u.skillRanks=[1,1,1,0];h.step(.05);assert.deepEqual(names2(u),['屏障','燃料']);a.m.v22.state(u).form='pilot';assert.deepEqual(names2(u),['弹药','机甲充能']);function names2(u){return Array.from(R.rows(u,a.m,a.time),r=>r.name)}});
test('live values',()=>{let u=h.reset('sett');u.championState={grit:100,gritEntries:[]};u.grit=100;let r=R.rows(u,a.m,a.time)[0];assert.equal(r.value,100);assert.equal(r.max,u.maxHp*.5);
 u=h.reset('yasuo');u.championState={flow:100,qStacks:2,qExpires:a.time+3};r=R.rows(u,a.m,a.time);assert.equal(r[0].color,'#ffffff');assert.equal(r[1].value,2);
 u=h.reset('cassidy');u.cassidyState={ammo:0,reloadUntil:a.time+C.heroParams.cassidy.P.reload/2};r=R.rows(u,a.m,a.time)[0];assert(Math.abs(r.loading-.5)<1e-9);assert(/换弹/.test(R.text([r])));
 u=h.reset('ashe');u.focus=3;r=R.rows(u,a.m,a.time)[1];assert.equal(r.name,'专注射击');assert.equal(r.value,3)});
test('drawn directly under the health bar, same width, one row below another',()=>{const u=h.reset('tracer'),rects=[],ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:k==='fillRect'?(...v)=>rects.push([t.fillStyle,...v]):()=>{},set:(t,k,v)=>(t[k]=v,true)}),list=R.rows(u,a.m,a.time),used=R.draw(ctx,u,list,65,8,true);
 const [back,...rest]=rects;assert.deepEqual(back.slice(1,3),[-33.5,7]);assert.equal(back[3],67);assert.equal(used,list.length*(R.ROW+R.GAP));
 const ys=[...new Set(rest.map(r=>r[2]))];assert.deepEqual(ys,[8,13,18]);for(const [,x,,w] of rest)assert(x>=-32.5-1e-9&&x+w<=32.5+1e-9)});
test('other units have no resource bar',()=>{const t=a.enemy('lux',100,100);t.spiritOwner=h.reset('garen');assert.equal(R.rows(t,a.m,a.time).length,0);assert.equal(R.rows({type:'minion',hero:null},a.m,a.time).length,0)});
console.log('Resource bars: '+n+' tests passed');
