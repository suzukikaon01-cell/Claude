// V21 端游手感：八个英雄与亚索普攻的距离、前后摇和操作规则（普攻距离 = 端游 ×0.65，技能距离 = 端游 × lolSkillScale，时间 = 端游秒数）
const h=require('./test-harness.cjs')(),{C,a,assert,close}=h,TAU=Math.PI*2;
const P=C.heroParams,H=C.heroes,k=v=>v*C.lolSkillScale,g=v=>v*.65,near=(x,y,tol,msg='')=>assert(Math.abs(x-y)<=tol,`${msg}: ${x} 应为 ${y}`);
const fresh=(id,rank=3)=>{const u=h.reset(id);a.walk(0,0);u.level=18;for(let i=0;i<4;i++)h.ready(u,i,i===3?3:rank);u.x=2000;u.y=2000;a.m.core.spatial.update(u);return u};
const walk=(dx,dy,t)=>{a.walk(dx,dy);h.step(t,.01);a.walk(0,0)};
const foe=(dx,dy=0,id='garen')=>{const t=a.enemy(id,2000+dx,2000+dy,1);t.hp=t.maxHp=99999;t.stun=99;return t};
const until=(fn,limit=5,dt=.005)=>{const t0=a.time;while(!fn()&&a.time-t0<limit)h.step(dt,dt);assert(fn(),'等待超时');return a.time-t0};
let n=0;const test=(name,fn)=>{fn();n++;console.log('ok',name)};

test('普攻距离与前摇',()=>{
 const want={ashe:[600,.2193],garen:[175,.18],lux:[550,.15625],yasuo:[175,.22],masteryi:[175,.24375],khazix:[125,.2005],sett:[125,.2143],darius:[175,.2],illaoi:[125,.375/1.75]};
 for(const [id,[range,pct]] of Object.entries(want)){const u=fresh(id);u.skillRanks=[0,0,0,0];a.m.recalc(u);u.attackSpeed=u.baseAS;
  near(u.range,range<=200?C.meleeReach(range):g(range)+22,1e-6,id+' 普攻距离');/* 近战换算见 config-v9.js 的 meleeReach */
  const t=foe(u.range+21);t.radius=22;u.crit=0;assert(a.m.attack(u,t,{buffer:false}),id+' 射程内打不出普攻');near(u.pendingAttack.windup,pct/u.baseAS,.002,id+' 前摇');
  u.pendingAttack=null;u.attackCd=0;t.x=2000+u.range+23;assert(!a.m.attack(u,t,{buffer:false}),id+' 射程外不该打出普攻')}
});
test('攻速翻倍时，盖伦和诺手的前摇只缩短一半',()=>{for(const [id,pct,left] of [['garen',.18,.75],['darius',.2,.75],['masteryi',.24375,.5]]){const u=fresh(id);u.skillRanks=[0,0,0,0];a.m.recalc(u);const t=foe(50);u.attackSpeed=u.baseAS*2;a.m.attack(u,t,{buffer:false});near(u.pendingAttack.windup,pct/u.baseAS*left,.002,id)}});
test('技能距离、前后摇',()=>{
 const rows={ashe:[[,0,0],[1200,.25,0],[,.25,0],[,.25,0]],garen:[[,0,0],[,0,0],[325,0,0],[400,.435,0]],lux:[[1240,.25,0],[1175,0,.25],[1100,.25,0],[3400,1,0]],masteryi:[[600,0,0],[,0,0],[,0,0],[,0,0]],
  khazix:[[325,.25,0],[1025,.25,0],[700,0,0],[,0,0]],sett:[[,0,0],[720,0,.75],[450,.25,.25],[400,0,0]],darius:[[460,.75,0],[,0,0],[535,.25,0],[475,.3667,0]],illaoi:[[802.75,.75,0],[,0,0],[950,.25,0],[,.5,0]]};
 for(const [id,list] of Object.entries(rows))list.forEach(([range,windup,recovery],i)=>{const s=H[id].skills[i];if(range)near(s.range,k(range),.001,id+i+' 射程');near(s.windup,windup,1e-9,id+i+' 前摇');near(s.recovery,recovery,1e-9,id+i+' 后摇')});
 near(H.lux.skills[2].radius,k(310),.001,'lux E');near(H.sett.skills[3].radius,k(600),.001,'sett R');near(H.darius.skills[0].innerRadius,k(240),.001,'darius Q');near(P.khazix.P.isolation_radius,k(375),.001,'孤立');near(P.illaoi.W.tentacle_command_range,k(950),.001,'触手指挥');
});
test('艾希 W 每支箭间隔 4.625°，R 眩晕按距离阶梯增加',()=>{let u=fresh('ashe',5);a.cast(u,1,{x:2300,y:2000});h.step(.26,.01);let w=a.shots.filter(s=>s.volley).map(s=>Math.atan2(s.dy,s.dx)).sort((x,y)=>x-y);assert.equal(w.length,11);for(let i=1;i<w.length;i++)near(w[i]-w[i-1],4.625*Math.PI/180,1e-6,'间隔');
 for(const [dist,stun] of [[400,1],[g(800)+g(200)*3+120,1.75]]){u=fresh('ashe');const t=foe(dist,0);let got=0;const old=a.m.core.apply;a.m.core.apply=function(v,type,d,...r){if(v===t&&String(type).toLowerCase()==='stun')got=d;return old.call(this,v,type,d,...r)};a.cast(u,3,{x:2300,y:2000});until(()=>got>0||!a.shots.some(s=>s.crystalArrow)&&u.castWindup<=0,6);a.m.core.apply=old;near(got,stun,1e-9,'眩晕 '+dist)}});
test('艾希专注 4 秒不普攻后每秒掉一层',()=>{const u=fresh('ashe');u.focusStacks=4;h.step(3.9,.05);assert.equal(u.focusStacks,4);h.step(.2,.05);assert.equal(u.focusStacks,3);h.step(1,.05);assert.equal(u.focusStacks,2)});
test('盖伦：E 期间可放 Q 不可普攻，E 冷却在转完后才走，R 立即结束 E',()=>{const u=fresh('garen'),t=foe(60);a.cast(u,2,t);const cd=u.cd[2];h.step(1,.02);near(u.cd[2],cd,1e-9,'E 冷却应暂停');assert(a.cast(u,0,t)&&u.empowered>0);assert(!a.m.attack(u,t,{buffer:false}));assert(a.cast(u,3,t));assert.equal(u.spin,0);h.step(.1,.02);assert(u.cd[2]<cd)});
test('拉克丝：放 Q/W/E 时不能走动；W 起手就有盾；R 吟唱时能引爆 E',()=>{let u=fresh('lux');for(const i of [0,2]){u=fresh('lux');a.cast(u,i,{x:2300,y:2000});let x=u.x;walk(0,1,.05);assert(u.y===2000,'施法中不该移动 '+i)}
 u=fresh('lux');a.cast(u,1,{x:2300,y:2000});assert(u.shield>0,'W 起手护盾');walk(0,1,.05);assert.equal(u.y,2000);
 u=fresh('lux');const t=foe(300);a.cast(u,2,t);until(()=>u.luxEZone);const hp=t.hp;a.cast(u,3,{x:2300,y:2300});h.step(.2,.02);assert(a.cast(u,2,t));assert(!u.luxEZone&&t.hp<hp,'E 应引爆');assert(u.pendingCast?.i===3,'R 应继续')});
test('拉克丝 E：离开区域后减速再持续 1 秒',()=>{const u=fresh('lux'),t=foe(300);a.cast(u,2,t);until(()=>t.slow>0);t.x=2900;h.step(.03,.01);near(t.slow,1,.06,'残留减速')});
test('易大师 Q：0.231 秒一次标记，约 1.09 秒现身，现身时结算主伤害；期间可放 E、R 不可放 W',()=>{const u=fresh('masteryi'),t=foe(300);u.crit=0;t.armor=0;let hp=t.hp;a.cast(u,0,t);h.step(.24,.005);assert.equal(t.hp,hp,'首次标记不立即伤害');h.step(.24,.005);const small=hp-t.hp;assert(small>0);assert(!a.cast(u,1,t));assert(a.cast(u,2,t)&&u.championState.bladesUntil>a.time);assert(a.cast(u,3,t)&&u.championState.highlanderUntil>a.time);assert(u.untargetable>0);
 h.step(.45,.005);const before=t.hp;const wait=until(()=>!u.championState.alpha,1);near(.93+wait,1.09,.02,'总时长');near((before-t.hp)/small,4,.02,'主伤害是重复伤害的 4 倍');near(Math.hypot(u.x-t.x,u.y-t.y),k(75),.5,'现身距离');assert(u.x<t.x,'落在目标面前');assert(u.pendingAttack?.target===t,'现身后自动普攻英雄')});
test('易大师：第 4 次普攻双击；4 秒不打清空层数；E 不再重置普攻',()=>{const u=fresh('masteryi'),t=foe(60);t.armor=0;u.crit=0;u.skillRanks[2]=0;const z=u.championState??={};let hits=[];a.m.core.on('AttackHit',e=>{if(e.sourceId===u.id)hits.push(e.hitIndex||'')});const swing=()=>{u.attackCd=0;u.attackRecovery=0;assert(a.m.attack(u,t,{buffer:false}));until(()=>!u.pendingAttack);h.step(.12,.02)};
 for(let i=0;i<3;i++)swing();assert(!hits.includes('double'));swing();assert(hits.includes('double'),'第 4 下应双击');assert.equal(u.championState.doubleStacks,1);h.step(4.1,.05);assert.equal(u.championState.doubleStacks,0);
 u.skillRanks[2]=3;u.attackCd=.5;u.cd[2]=0;a.cast(u,2,t);assert(u.attackCd>.4)});
test('卡兹克：起手后目标走远 Q 仍命中；跃击中 W 先记住；R 现身 2 秒后才能再放',()=>{let u=fresh('khazix'),t=foe(170),hp=t.hp;a.cast(u,0,t);t.x+=80;h.step(.27,.01);assert(t.hp<hp);
 u=fresh('khazix');t=foe(420);a.cast(u,2,t);h.step(.1,.01);assert(!a.shots.length);a.cast(u,1,t);until(()=>u.pendingCast?.i===1,1);assert(!u.championState.leap,'落地后才出 W');
 u=fresh('khazix');foe(900);a.cast(u,3,u);near(u.cd[3],3.25,.01,'再次施放等待');u.player=true;h.step(3.3,.02);assert(a.cast(u,3,u),'应能再次施放')});
test('腕豪：W 起手给盾、0.75 秒出拳、中间等宽长条真伤；E 拉到 82.5 码后自动普攻',()=>{let u=fresh('sett'),t=foe(300),side=foe(300,90);(u.championState??={}).gritEntries=[{at:a.time,amount:500}];u.championState.grit=500;let types={};a.m.core.on('DamageApplied',e=>{if(e.sourceId===u.id)types[e.targetId]=e.damageType});a.cast(u,1,t);assert(u.shield>400);const wait=until(()=>types[t.id],1.2);near(wait,.75,.02,'出拳');assert.equal(types[t.id],'true');assert.equal(types[side.id],'physical');
 u=fresh('sett');t=foe(230);a.cast(u,2,t);h.step(.42,.01);near(Math.hypot(t.x-u.x,t.y-u.y),k(150),1,'拉到身前');until(()=>u.pendingAttack,.4);assert(u.pendingAttack.target===t)});
test('腕豪右拳和 Q 的普攻距离 +32.5，两者不叠加；Q 后固定先左拳',()=>{const u=fresh('sett');const base=a.m.attackRange(u);(u.championState??={}).rightReady=true;near(a.m.attackRange(u)-base,32.5,1e-9,'右拳');a.cast(u,0,u);assert(!u.championState.rightReady);near(a.m.attackRange(u)-base,32.5,1e-9,'Q');u.championState.rightReady=true;near(a.m.attackRange(u)-base,32.5,1e-9,'不叠加');const cd=u.cd[0];h.step(.5,.02);near(u.cd[0],cd,1e-9,'Q 冷却应暂停')});
test('腕豪 R：满距离 1.23 秒落地、1.5 秒结束，总位移约 220+330+137.5',()=>{const u=fresh('sett'),t=foe(k(400)-1);let landed=0;const hp=t.hp;a.cast(u,3,t);const down=until(()=>t.hp<hp,2);const run=k(400)-1-44;near(down,.3*run/k(400)+.93,.03,'落地');near(u.x-2000,run+k(600),4,'落点');near(t.x,u.x,3,'目标被带过去');const rest=until(()=>!u.championState.slam,1);near(rest,.27,.03,'滑行');near(u.x-2000,run+k(600)+k(250),5,'终点')});
test('诺手：Q 期间能走、能按 W，按目标中心判定；E 后 0.4 秒不能移动；冷却在 W 用掉后才走',()=>{let u=fresh('darius'),t=foe(k(460)-2),out=foe(0,k(460)+3);const a0=t.hp,b0=out.hp;a.cast(u,0,u);walk(0,-1,.02);assert(u.y<2000,'Q 期间可以走');u.y=2000;assert(a.cast(u,1,u),'Q 期间可以按 W');assert(u.pendingCast?.i===0);const cd=u.cd[1];h.step(.76,.01);assert(t.hp<a0&&out.hp===b0);near(u.cd[1],cd,1e-9,'W 冷却应暂停');near(a.m.attackRange(u)-u.range,g(25),1e-9,'W 距离');
 u=fresh('darius');t=foe(k(535)-5);a.cast(u,2,t);h.step(.26,.01);let y=u.y;walk(0,1,.02);assert.equal(u.y,y,'E 后不能移动');assert(!a.cast(u,0,u)||u.pendingCast===null);h.step(.45,.01);near(Math.hypot(t.x-u.x,t.y-u.y),k(150),2,'拉到身前')});
test('俄洛伊：W 跃到目标身边；E 拉灵魂时不能动；R 触手按 0/60/-60 度 385 码站位且不可选取',()=>{let u=fresh('illaoi'),t=foe(200);u.skillRanks[0]=0;a.cast(u,1,u);assert(a.m.attack(u,t,{buffer:false}));until(()=>!u.pendingAttack,1);near(Math.hypot(t.x-u.x,t.y-u.y),u.range+(t.radius||15),2,'跃到身边');
 u=fresh('illaoi');t=foe(400);t.stun=0;a.cast(u,2,t);until(()=>u.v9State.spirit,2);assert(!a.m.attack(u,t,{buffer:false}));let y=u.y;walk(0,1,.05);assert.equal(u.y,y);near(Math.hypot(u.v9State.spirit.x-u.x,u.v9State.spirit.y-u.y),k(100),1,'灵魂位置');h.step(.8,.02);walk(0,1,.05);assert(u.y>y);u.cd[2]=0;assert(!a.cast(u,2,t),'灵魂还在时不能再放 E');
 u=fresh('illaoi');const ts=[foe(150),foe(0,150),foe(0,-150)];a.cast(u,3,{x:2300,y:2000});h.step(.52,.01);const list=u.v9State.tentacles.filter(v=>v.hp>0&&v.expires<Infinity).map(v=>({d:Math.hypot(v.x-u.x,v.y-u.y),g:Math.round(Math.atan2(v.y-u.y,v.x-u.x)*180/Math.PI),u:v.untargetable}));assert.equal(list.length,3);assert.deepEqual([...list.map(v=>v.g)].sort((x,y)=>x-y),[-60,0,60]);for(const v of list){near(v.d,k(700),1,'触手距离');assert(v.u>0)}});
console.log('LoL feel tests passed',n);
