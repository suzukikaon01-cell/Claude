#!/usr/bin/env node
// 推荐出装优化器：每次新增/调整装备后运行，重新生成 dist/recommended-builds-v21.js（玩家推荐与 AI 预购共用）。
// 用法：node scripts/optimize-builds.cjs            （全部英雄，4 进程并行）
//       node scripts/optimize-builds.cjs --hero ashe （单个英雄，输出 JSON）
// 评分：13级英雄按固定技能循环（技能就绪即放、穿插普攻）打 12 秒木桩（3000生命/护甲80/魔抗60），
//       score = DPS^a × 有效生命^(1-a)（输出位 a=0.7、战士 0.5、坦克 0.35）。
// 选装：候选为英雄伤害类型的传说装备 + 防御装；每一步选择"单位金币带来的评分提升"最大的装备（前3件限伤害装，刺客/射手/法师整套最多1件防御装；坦克只选防御装且首件心之钢；输出按脆皮+坦克两种木桩平均），共6件；
//       结果不如原出装时保留原出装；PINNED 里的英雄固定用人工指定的出装；英雄专属装备与其他装备一样按评分竞争（SIG 仅用于检查专属装备是否入选）。
'use strict';
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..');process.chdir(ROOT);
const SIG={genji:'DRAGON_EDGE',anvil:'SEISMIC_GAUNTLET',dva:'DEFENSE_MATRIX',ana:'NANO_RIFLE',cassidy:'PEACEKEEPER',claude:'MULTIMODAL_PRISM',tracer:'CHRONO_PISTOLS',dmon:'BEAST_SABER',longsword_hunter:'DIMENSION_BLADE'};
// 坦克/肉装英雄：只从防御装中选，第1件固定心之钢。
// 以法强爆发为主的近战英雄：按法师出装（前三件输出、整套最多一件防御装）
const AP_BURST=['chainbreaker'];
// 靠一套连招秒人的刺客：输出只算 4 秒（从技能全好开始的一套），否则 12 秒的木桩会选出一直平砍的攻速装；法术刺客固定出法术装
const BURST={akali:'magic',katarina:'magic',ekko:'magic',fizz:'magic',zed:'physical',talon:'physical'};
const TANKS=['garen','sett','dva','dmon','zarya','anvil','great_sword','illaoi'];
// 人工指定的推荐出装（按购买顺序），重新评分时不覆盖。源氏：暴击流；腕豪：生命 + 攻击力；空律：法师装；D.Mon：带专属装备，满级魔抗约 157（双生守护下架前 162；评分不计剑的护盾和回血）
const PINNED={genji:['DIMENSION_BLADE','infinity','VERDICT_SCIMITAR','DRAGON_EDGE','RECOIL_ARC','deathdance'],
 sett:['SPEAR_OF_SHOJIN','BLOOD_FIST','OVERLORDS_BLOODMAIL','TITANIC_HYDRA','trinity','SEISMIC_GAUNTLET'],
 herrscher_of_the_void:['NASHORS_TOOTH','liandry','deathcap','void','BLOODLETTERS_CURSE','ASTRAL_ORB'],
 dmon:['heartsteel','JAKSHO_THE_PROTEAN','warmog','OVERLORDS_BLOODMAIL','BEAST_SABER','DEFENSE_MATRIX'],
 // 斩仇、安燃：出手间隔固定，评分脚本不会招架和点燃，出装按单挑测试选
 vendetta:['BLOOD_FIST','infinity','LORD_DOMINIKS_REGARDS','deathdance','VERDICT_SCIMITAR','blood'],
 anran:['infinity','LORD_DOMINIKS_REGARDS','VERDICT_SCIMITAR','deathdance','SPEAR_OF_SHOJIN','BLOOD_FIST']};
// 13 级时早已叠满的装备按进化后算；叠层装按「已叠好大半」算；主动装备在循环里自动使用
const EVOLVED={MANAMUNE:'MURAMANA',archangel:'seraph'},ACTIVES=['RAVENOUS_HYDRA','PROFANE_HYDRA','TITANIC_HYDRA','STRIDEBREAKER','HEXTECH_GUNBLADE','HEXTECH_ROCKETBELT','ACTUALIZER','youmuu'];
const args=process.argv.slice(2),hi=args.indexOf('--hero');
if(hi>=0){optimizeHero(args[hi+1]);return}
const make=require(path.join(ROOT,'test-harness.cjs'));const heroes=Object.keys(make().C.heroes);
let out={},queue=[...heroes],running=0;
function next(){if(!queue.length){if(!running)finish();return}let id=queue.shift();running++;cp.execFile(process.execPath,[__filename,'--hero',id],{maxBuffer:1<<20},(err,stdout)=>{running--;try{let line=stdout.trim().split('\n').filter(l=>l.startsWith('{')).pop();let d=JSON.parse(line);out[id]=d;console.log(id.padEnd(22),String(d.cur).padStart(6),'->',String(d.score).padStart(6),d.build.join(' '))}catch(e){console.error('failed',id,err?.message||e.message)}next()})}
for(let i=0;i<4;i++)next();
function finish(){let table={};for(let id of heroes)if(PINNED[id])table[id]=PINNED[id];else if(out[id])table[id]=out[id].build;
 let js="/* V21 推荐出装（玩家商店推荐与 AI 预购共用）。由 scripts/optimize-builds.cjs 生成，新增或调整装备后重新运行即可。\n * 评分 = DPS^a × 有效生命^(1-a)（输出位 0.7 / 战士 0.5 / 坦克 0.35），每一步选「单位金币评分提升」最大的装备；不优于原出装时保留原出装；专属装备与其他装备同样按评分竞争。 */\nwindow.RECOMMENDED_BUILDS_V21="+JSON.stringify(table)+";\n(function(){const I=window.ItemSystem;if(!I?.recommended||I.recommended.v21builds)return;const rec=I.recommended;I.recommended=function(hero){let b=window.RECOMMENDED_BUILDS_V21[hero];return b?b.filter(id=>I.get(id)&&!I.get(id).shopHidden):rec.apply(this,arguments)};I.recommended.v21builds=true})();\n";
 fs.writeFileSync(path.join(ROOT,'dist/recommended-builds-v21.js'),js);console.log('wrote dist/recommended-builds-v21.js for',Object.keys(table).length,'heroes')}

function optimizeHero(id){
 const make=require(path.join(ROOT,'test-harness.cjs'));const h=make(),I=h.env.ItemSystem,C=h.C;
 const prev=window_prev(h);const cur=(prev(id)||[]).filter(x=>I.get(x)).slice(0,6);
 const role=String(C.heroes[id].role||''),tank=TANKS.includes(id),fighter=!tank&&/战士|斗士|先手/.test(role)&&!AP_BURST.includes(id);
 const dmgType=(()=>{let n={physical:0,magic:0};for(let x of cur)if(n[I.get(x)?.category]!=null)n[I.get(x).category]++;let sk=(C.heroes[id].skills||[]).filter(x=>x.damageType);if(sk.length&&sk.every(x=>x.damageType==='magic')&&C.heroes[id].stats?.mana>0)return 'magic';if(!cur.length){for(let x of sk)if(n[x.damageType]!=null)n[x.damageType]++}return n.magic>n.physical?'magic':'physical'})();
 const A=tank?.35:fighter?.5:.7;
 // 技能全是魔法伤害但没有法力值的非坦克英雄（如 Claude、虚空掌控者）：物理、法术两套都算，取评分高的
 const magicOnly=(C.heroes[id].skills||[]).filter(x=>x.damageType),types=!tank&&magicOnly.length&&magicOnly.every(x=>x.damageType==='magic')&&!(C.heroes[id].stats?.mana>0)?['physical','magic']:[dmgType];
 if(BURST[id])types.splice(0,types.length,BURST[id]);
 let out=null;for(const type of types){const r=run(type);if(!out||r.score>out.score)out=r}
 console.log(JSON.stringify(out));
 function run(dmgType){
 const all=C.items.filter(i=>i.tier==='LEGENDARY'&&!i.boots&&!i.shopHidden&&(i.availableModes||['SR']).includes('SR')&&((i.id===SIG[id]&&(types.length===1||i.category===dmgType))||(tank?i.category==='defense':(i.category===dmgType||i.category==='defense')))).map(i=>i.id);
 const group=x=>['mortal','LORD_DOMINIKS_REGARDS','SERYLDAS_GRUDGE'].includes(x)?'lastwhisper':['void','CRYPTBLOOM'].includes(x)?'voidpen':null;
 const ug=x=>(I.get(x)?.uniqueGroups||[]).filter(g=>g&&g!=='none'&&!['spellblade','tear'].includes(g));
 const pctPen=new Set(C.percentArmorPenItems||[]);
 const ok=(b,x)=>!b.includes(x)&&!(group(x)&&b.some(y=>group(y)===group(x)))&&!ug(x).some(g=>b.some(y=>ug(y).includes(g)))&&!(pctPen.has(x)&&b.some(y=>pctPen.has(y)));
 const f=I.get(cur[0]),boots=types.length>1||BURST[id]?(dmgType==='magic'?'B_3020':'B_3006'):f?.category==='magic'?'B_3020':f?.category==='defense'?'B_3047':'B_3006';
 const evalB=b=>{let r=score(h,id,[boots,...b],BURST[id]?4:12);return Math.pow(Math.max(1,r.dps),A)*Math.pow(r.ehp,1-A)};
 let build=tank?['heartsteel']:[],s0=evalB(build);
 // 惰性筛选：每件装备第一次都完整评估；之后每一步只重算上一步效率靠前的 TOP 件（装备多了以后省一半以上时间）
 const TOP=16,last=new Map;
 for(let k=build.length;k<6;k++){let best=null,bv=-Infinity,bs=s0;const ranked=[...last].sort((a,b)=>b[1]-a[1]).map(e=>e[0]),keep=new Set(ranked.slice(0,TOP));for(let x of all){if(!ok(build,x)||last.has(x)&&!keep.has(x))continue;if(!tank&&k<3&&I.get(x).category!==dmgType&&x!==SIG[id])continue;if(!tank&&!fighter&&I.get(x).category==='defense'&&build.filter(y=>I.get(y).category==='defense').length>=1)continue;let v=evalB([...build,x]),eff=(v/s0-1)/(I.get(x).cost/1000);last.set(x,eff);if(eff>bv){bv=eff;best=x;bs=v}}if(!best)break;build.push(best);s0=bs}
 // 至少好 3% 才换，避免推荐出装在几乎一样的方案之间来回变
 let sc=evalB(build),cs=cur.length>=6?evalB(cur):0;if(sc<cs*1.03)build=cur.slice();
 return{id,build,cur:Math.round(cs),score:Math.round(Math.max(sc,cs))}}
}
// 对照的原出装：现在正在用的 V21 出装；没有时取更早的推荐
function window_prev(h){const I=h.env.ItemSystem,t=h.env.RECOMMENDED_BUILDS_V21;return id=>t?.[id]||I.recommended(id)}
function score(h,id,items,secs=12){
 // 同时对脆皮和坦克两种木桩评估输出（各打 secs 秒取平均），避免穿甲/破甲装被低估
 let a=score1(h,id,items,secs,{hp:3000,armor:80,mr:60}),b=score1(h,id,items,secs,{hp:5500,armor:300,mr:200});return {dps:(a.dps+b.dps)/2,ehp:a.ehp}}
function score1(h,id,items,secs,T){
 let u=h.a.reset(id);u.level=13;u.skillRanks=[5,4,3,2];if((u.skills[3]?.maxRank||3)<2)u.skillRanks[3]=1;u.skillPoints=0;u.items=items.map(x=>EVOLVED[x]||x);const v22=h.a.m.itemEffects.state22?.(u);if(v22){v22.yuntal=.25;v22.roa=8;v22.hubris=3;v22.hubrisUntil=h.a.time+secs/2}
 for(let i=0;i<4;i++)try{h.a.m.onLearn(u,i)}catch(e){}h.a.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;if(u.resourceType==='ENERGY')u.energy=id==='claude'?0:u.maxEnergy;u.gold=0;
 // 木桩始终放在普攻够得着的距离内（近战射程短，固定 200 码会一直打不到）
 let t=h.a.enemy('garen',u.x+100,u.y);const reach=()=>Math.min(200,h.a.m.attackRange(u)+(t.radius||15)-2),near=()=>{u.x=t.x-(reach()-15);u.y=t.y};near();t.hp=t.maxHp=T.hp;t.armor=T.armor;t.mr=T.mr;t.baseArmor=T.armor;t.baseMr=T.mr;
 let dealt=0;h.a.m.core.on('DamageApplied',e=>{if(e.sourceId===u.id&&e.targetId===t.id)dealt+=e.amount||0});
 for(let k=0;k<secs/.05;k++){if(t.hp<=0||t.death>0)t.death=0;/* 木桩被秒后立刻复活，否则装备越强评分越低 */if(t.hp<T.hp*.4)t.hp=T.hp;t.armor=T.armor;t.mr=T.mr;u.hp=u.maxHp;if(u.mp<u.maxMana*.5)u.mp=u.maxMana;
  // D.Mon 的 Q/W/E 再按一次是收起：机枪打完再放，屏障只为放突进斩举起，放完就收
  const mech=id==='dmon'?u.v22State:null,V=mech&&h.a.m.v22.HERO.dmon;if(mech?.guard&&!V.strikeReady(u))V.lower(u);
  for(let i of [3,0,2,1]){if(mech&&(i===2||i===0&&(mech.gun||mech.guard)||i===1&&(mech.gun||mech.guard||!V.strikeReady(u))))continue;if(u.skillRanks[i]>0&&!u.pendingCast&&!(u.castWindup>0)){try{if((h.a.m.abilityCooldownRemaining?.(u,i)??u.cd?.[i]??0)<=0)h.a.cast(u,i,{x:t.x,y:t.y,target:t})}catch(e){}}}
  // 麦克雷大招要按普攻开火：瞄准 1.2 秒后开火，否则会一直瞄到超时
  if(u.cassidyState?.dead&&h.a.time-u.cassidyState.dead.start>1.2)h.a.m.cassidy.fireDeadeye(u);
  // 有伤害/增益的主动装备好了就用
  if(!u.pendingCast)for(const x of ACTIVES)if(items.includes(x)&&!(h.a.m.itemEffects.activeCooldown(u,x)>0)){try{h.a.m.itemEffects.activate(u,x,{x:t.x,y:t.y,target:t})}catch(e){}near()}
  if(!u.pendingAttack&&u.attackCd<=0){try{h.a.attack(u,t)}catch(e){}}
  if(Math.hypot(u.x-t.x,u.y-t.y)>reach())near();
  h.step(.05,.05)}
 return {dps:dealt/secs,ehp:u.maxHp*((1+Math.max(0,u.armor)/100)+(1+Math.max(0,u.mr)/100))/2};
}
