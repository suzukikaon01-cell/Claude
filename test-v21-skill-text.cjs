// V21 统一技能说明：26 个英雄同一格式，文字里的数字等于当前参数，算出来的数值等于实际造成的伤害
const make=require('./test-harness.cjs'),h=make(),{C,a,assert}=h,m=a.m,T=h.env.SkillText,KEYS='QWER';
let n=0;const test=(name,fn)=>{fn();n++;console.log('ok',name)},near=(x,y,tol,msg)=>assert(Math.abs(x-y)<=tol,`${msg}: ${x} 应为 ${y}`);
const ids=Object.keys(C.heroes);
const fresh=(id,rank=3)=>{const u=h.reset(id);u.level=11;for(let k=0;k<4;k++)h.ready(u,k,k===3?2:rank);u.level=11;m.recalc(u);u.attack=u.baseAttack+100;u.ap=200;u.crit=0;u.hpRegen=0;return u};
const dummy=(u,dx=110,dy=0)=>{const t=a.enemy('garen',u.x+dx,u.y+dy,1);t.hp=t.maxHp=50000;t.armor=t.mr=t.shield=t.hpRegen=0;t.stun=99;return t};
const hits=(u,t)=>{const list=[];m.core.on('DamageApplied',e=>{if(e.sourceId===u.id&&e.targetId===t.id&&!e.itemEffect)list.push(e)});return list};

test('每个英雄都有五段说明，没有遗漏',()=>{assert.deepEqual([...T.heroes].sort(),[...ids].sort())});
test('格式统一：没有错误值、旧写法和多余的小数',()=>{
 for(const id of ids){const u=fresh(id);
  for(const i of ['P',0,1,2,3]){
   const fixed=i==='P'?C.heroes[id].passive.desc:C.heroes[id].skills[i].desc,live=m.describe(u,i),tip=T.html(u,i),where=id+' '+i;
   assert.equal(fixed,T.describeStatic(id,i),where+' 静态说明没有使用统一格式');
   for(const text of [fixed,live,tip.replace(/<[^>]+>/g,'')]){
    assert(!/undefined|NaN|null|Infinity|\[object|[\uE000-\uE002]/.test(text),where+' '+text);
    assert(!/总AD|总攻击力|额外攻击力|法强|法术强度|世界单位|射程\d/.test(text),where+' 旧写法 '+text);
    assert(!/\d\.\d{4,}/.test(text),where+' 小数过长 '+text);
    assert(!/\d(秒|码)/.test(text),where+' 数字和单位之间缺空格 '+text)}
   if(i==='P'){assert(!fixed.includes('冷却 '+'无'),where);continue}
   const last=fixed.split('\n').at(-1);assert(/^(冷却 .*秒|充能 .*秒|无冷却)/.test(last),where+' 末行要以冷却开头：'+last);assert(/无消耗|消耗 /.test(last),where+' 末行要写消耗：'+last);
   const chips=[...tip.matchAll(/<span>([^<]*(?:<b[^>]*>[^<]*<\/b>[^<]*)*)<\/span>/g)].map(x=>x[1]);assert(chips.length>=2,where+' 提示缺少冷却和消耗');
   assert(live.startsWith(u.skills[i].name+' · '),where)}}});
test('改了参数，文字立刻跟着变',()=>{const u=fresh('ashe'),s=u.skills[1],old=s.damage;s.damage=[1,2,777,4,5];assert(m.describe(u,1).includes('1/2/777/4/5'));assert(T.html(u,1).includes('<b class="tt-cur">777</b>'));s.damage=old;
 const q=C.heroParams.zarya.Q,was=q.laser_ap_ratio;q.laser_ap_ratio=.99;assert(m.describe(fresh('zarya'),0).includes('99% AP'));q.laser_ap_ratio=was});
test('当前等级、未学习和 6 级技能',()=>{const u=fresh('lux');u.skillRanks[0]=0;assert(m.describe(u,0).startsWith('光之束缚 · 未学习，预览 1 级'));assert.equal(u.skillRanks[0],0);
 const z=fresh('zarya');assert(m.describe(z,0).includes(C.heroParams.zarya.Q.laser_dps.slice(0,5).join('/')+' +'));z.skillRanks[0]=6;assert(m.describe(z,0).includes(C.heroParams.zarya.Q.laser_dps.join('/')+' +'))});
test('冷却显示当前技能急速下的实际值',()=>{const u=fresh('lux');u.abilityHaste=u.haste=100;assert(T.html(u,3).includes('冷却 '+ +m.abilityCooldown(u,3).toFixed(2)+' 秒'))});

// 单次命中：施放一次，第一段伤害等于对应那一行
const once=[['ashe',1,'伤害'],['ashe',3,'伤害'],['garen',3,'伤害'],['lux',0,'伤害'],['lux',3,'伤害'],['zero',0,'伤害'],['zero',1,'伤害'],['zero',3,'伤害'],['yasuo',0,'伤害'],['yasuo',2,'伤害'],['khazix',0,'对孤立目标'],['khazix',1,'伤害'],['khazix',2,'伤害'],
 ['sett',2,'伤害'],['sett',3,'落地伤害'],['genji',0,'伤害'],['genji',2,'伤害'],['darius',0,'斧柄'],['darius',3,'伤害'],['illaoi',0,'触手伤害'],['illaoi',3,'伤害'],['ana',1,'伤害'],['ana',2,'伤害'],['dva',0,'每枚直击'],['dva',2,'伤害'],['zarya',3,'命中'],['dio',0,'每拳'],['dio',1,'每把飞刀'],
 ['longsword_hunter',1,'突刺'],['longsword_hunter',2,'回砍'],['herrscher_of_the_void',0,'爆炸'],['anvil',2,'伤害'],['great_sword',2,'伤害'],['cassidy',0,'每发'],['cassidy',2,'伤害'],
 ['tracer',0,'伤害'],['tracer',3,'伤害'],['chainbreaker',0,'锁链'],['chainbreaker',1,'伤害']];
test('主动技能：说明里的当前数值等于实际伤害（'+once.length+' 个技能）',()=>{
 for(const [id,i,label] of once){const u=fresh(id),t=dummy(u,id==='chainbreaker'&&!i?200:id==='tracer'&&!i?60:110),find=()=>T.rows(u,i).find(r=>r.label===label);const first=find();assert(first,id+KEYS[i]+' 找不到 '+label);let row=null;m.core.on('DamageApplied',e=>{if(!row&&e.sourceId===u.id&&e.targetId===t.id&&e.abilityId===i&&!e.itemEffect)row=find()/* 命中那一刻的说明 */});
  const got=hits(u,t);assert(a.cast(u,i,{x:t.x,y:t.y,target:t}),id+KEYS[i]+' 放不出来');if(id==='great_sword'){/* 先架剑，再按一次才顶出去 */h.step(.2,.0125);assert(a.cast(u,i,{x:t.x,y:t.y,target:t}))}for(let k=0;k<300&&!got.some(e=>e.abilityId===i);k++)h.step(.0125,.0125);
  const e=got.find(e=>e.abilityId===i);assert(e,id+KEYS[i]+' 没有命中');/* 零命中后会立刻加一层熵增，施放时和命中时的说明有一个相等即可 */near(e.rawAmount,Math.abs(e.rawAmount-first.total)<.01?first.total:row.total,.01,id+KEYS[i]+' '+label);assert.equal(e.damageType,row.type,id+KEYS[i]+' 伤害类型')}});
// 强化普攻：开技能前后各打一下，多出来的部分等于说明里的数值
const swing=(id,i,setup)=>{const run=on=>{const u=fresh(id),t=dummy(u,60);u.maxHp=u.hp;if(id!=='masteryi')u.skillRanks[2]=0;setup?.(u,t,on);if(on&&i!=='P'){assert(a.cast(u,i,{x:t.x,y:t.y,target:t}),id+' 放不出来');h.step(.05)}u.attack=u.baseAttack+100;u.castWindup=u.castRecovery=u.attackCd=0;u.pendingCast=null;const got=hits(u,t);u.pendingAttack=null;assert(m.attack(u,t,{buffer:false}),id+' 打不出普攻');
  h.step((u.pendingAttack?.windup||.3)+.03,.01);return{sum:got.reduce((s,e)=>s+e.rawAmount,0),row:T.rows(u,i)[0],t}};
 const off=run(false),on=run(true),pct=on.row.tp?parseFloat(on.row.tp)/100*on.t.maxHp:0;near(on.sum-off.sum,on.row.total+pct,Math.max(1,pct*.01),id+' '+i+' '+on.row.label)};
test('强化普攻：多出来的伤害等于说明里的数值',()=>{swing('garen',0);swing('masteryi',2);swing('sett',0);swing('darius',1);
 swing('khazix','P',(u,t,on)=>{(u.championState??={}).unseenReady=on})});
test('缚链者借来的大招：说明和实际伤害都带上 AP 部分',()=>{const u=fresh('chainbreaker'),t=a.enemy('darius',u.x+110,u.y,1);t.hp=t.maxHp=50000;t.armor=t.mr=t.hpRegen=0;t.stun=99;assert(a.cast(u,3,{x:t.x,y:t.y,target:t}));for(let k=0;k<160&&!u.chainState.stolen;k++)h.step(.0125,.0125);assert(u.chainState.stolen,'没有夺到大招');
 u.attack=u.baseAttack+100;u.ap=200;u.castWindup=u.castRecovery=0;const row=T.rows(u,3)[0];assert(row.formula.includes('75% 额外AD + 30% AP'),row.formula);near(row.total,C.heroParams.darius.R.base_true_damage[1]+75+60,.01,'借来的断头台');assert(m.describe(u,3).includes('夺自德莱厄斯')&&m.describe(u,3).includes('夺来的大招'));
 const got=hits(u,t);assert(a.cast(u,3,{x:t.x,y:t.y,target:t}));h.step(1.2,.0125);near(got.find(e=>e.damageType==='true').rawAmount,row.total,.01,'借来的断头台实际伤害')});
console.log(`PASS skill text ${n}`);
