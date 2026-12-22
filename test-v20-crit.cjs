const make=require('./test-harness.cjs'),assert=require('assert');
function ratio(hero,items){const h=make();let u=h.reset(hero),m=h.a.m;u.items=items;m.recalc(u);let t=h.a.enemy('garen',u.x+100,u.y);t.armor=0;t.hp=t.maxHp=1e6;t.stun=99;let d=[];m.core.on('DamageApplied',e=>{if(e.targetId===t.id&&e.basic&&!e.itemEffect)d.push(e.rawAmount)});
 const one=c=>{u.attackCd=0;u.castRecovery=0;u.pendingAttack=null;d.length=0;u.crit=c;h.a.attack(u,t);for(let k=0;k<40;k++){u.crit=c;h.step(1/30)}return d[0]};return one(1)/one(0)}
for(let [hero,items,want] of [['masteryi',[],1.75],['masteryi',['infinity'],2.1],['yasuo',[],1.65],['yasuo',['infinity'],2]])assert(Math.abs(ratio(hero,items)-want)<1e-6,hero+' '+items+' '+want);
// 亚索 Q：暴击只放大攻击力部分，技能说明里的暴击伤害必须与实际一致
for(let [items,want] of [[[],1.65],[['infinity'],2]]){const h=make(),u=h.reset('yasuo'),m=h.a.m,vm=require('node:vm');vm.runInContext(require('fs').readFileSync('dist/skill-tooltips-v20.js','utf8'),h.env);u.items=items;h.ready(u,0,5);m.recalc(u);let t=h.a.enemy('garen',u.x+100,u.y);t.armor=0;t.hp=t.maxHp=1e6;t.stun=99;let d=[];m.core.on('DamageApplied',e=>{if(e.targetId===t.id&&e.abilityId===0&&!e.itemEffect)d.push(e.rawAmount)});
 const s=u.skills[0],real=s.damage[4]+s.adRatio*want*u.attack,html=h.env.SkillTooltipV20.html(u,0);u.crit=1;h.release(u,0,t);h.step(.05);assert(Math.abs(d[0]-real)<1e-6,'Q crit '+d[0]+' '+real);
 assert(html.includes('按暴击伤害 '+want*100+'% 算'),html);assert(html.includes('暴击时</span>'));let shown=+html.split('暴击时</span>')[1].match(/>([\d.]+) 物理伤害/)[1];assert(Math.abs(shown-real)<.06,'tooltip '+shown+' real '+real);assert(!m.describe(u,0).includes('199.5'))}
console.log('PASS crit damage 175% base, +35% with Infinity Edge, Yasuo flat -10%');
