// Offline bot evaluation. Build both versions via node online/test/balance-build.mjs.
// Run node online/test/balance-runner.mjs <output> <full|fight|duel> <worker> <workers> [rounds] [hz] [seed] [control|current]
const version=process.argv[9]||'current';
const {createHost,ROLES}=await import(version==='control'?'../server/dist/control/balance-v27.js':'../server/dist/balance-v27.js');
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [dir,mode,part,workers,roundCount,hz,base]=process.argv.slice(2);
const duel=mode==='duel',full=mode==='full', roundN=Number(roundCount)||(full?4:40),seed0=Number(base)||2701;
assert(['control','current'].includes(version));
assert(['full','fight','duel'].includes(mode)&&+workers>0&&+part>=0&&+part<+workers);
const roles=[
 ['garen','darius','sett','illaoi','anvil','great_sword','xuefeng','dmon','hunting_horn'],
 ['iori','kyo','masteryi','khazix','zed','talon','ekko','longsword_hunter','genji','dio'],
 ['yasuo','akali','katarina','fizz','chainbreaker','claude','zero','herrscher_of_the_void','orochi','hydroaero','geopyro'],
 ['ashe','vayne','jinx','caitlyn','ezreal','cassidy','tracer','anran','peashooter','light_bowgun'],
 ['ana','zarya','dva','lux','vendetta']
];
const names=roles.flat();
assert.equal(new Set(names).size,45);
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function shuffle(xs,random){let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Neutral range of starts. Each pair is replayed from the opposite side with the same combat seed.
const host=createHost({hz:+hz||30,seed:seed0});
assert.equal(!!host.g.C.balance27,version==='current');
assert.deepEqual(Object.keys(host.g.C.heroes).sort(),[...names].sort());
const g=host.g;fs.mkdirSync(dir,{recursive:true});
const path=dir+'/'+mode+'-'+part+'.jsonl';
fs.writeFileSync(path,'');
function run(teams,round,swap,seed,lv){
 const A=teams[swap],B=teams[1-swap];Math.random=rng(seed);
 const t=Date.now();
 host.start({mode:'SR',difficulty:'sovereign',seed,roster:[A,B].flatMap((ids,team)=>ids.map((hero,i)=>({team,hero,role:ROLES[i]})))});
 const api=g.mechanics;
 let invalid=0;
 const valid=api.temporal.validateDamage;
 api.temporal.validateDamage=function(t,n,u,type,meta,stage){
  if(!Number.isFinite(n)){
   if(!invalid)fs.appendFileSync(path+'.diagnostics',JSON.stringify({seed,swap,t:g.time,stage,source:u?.hero,items:u?.items,target:t.type,armor:t.armor,mr:t.mr,guard:t.guard,guardAmount:t.guardAmount,shred:t.itemMrReductionPct,skill:meta.skill||meta.key,type})+'\n');
   invalid++;
  }
  return valid.apply(this,arguments);
 };
 if(duel){
  g.units=g.units.filter(u=>u.type!=='hero'||u.id===undefined||u.hero===(u.team?B:A)[0]);
  if(g.units.filter(u=>u.type==='hero').length!==2)throw Error('duel roster');
  for(const u of g.units)if(u.type==='hero')u.role='mid'
 }
 const heroes=g.units.filter(u=>u.type==='hero'),nx=g.units.filter(u=>u.type==='nexus');
 const dead=u=>u.hp<=0||u.death>0;
 assert.deepEqual(heroes.map(u=>u.hero),A.concat(B));
 if(!full)stage(heroes,lv,round);
 let win=-1,reason='timeout';
 const limit=full?80*60:35;
 while(!host.ended&&g.time<limit){
  host.step(full?.2:.1);
  if(full){
   if(nx.some(dead))break;
  }else{
   for(let u of heroes)if(u.death>0)u.death=Math.max(u.death,60);
   const a=heroes.slice(0,A.length).filter(dead).length,b=heroes.slice(A.length).filter(dead).length;
   if(Math.max(a,b)>=(duel?1:3)){win=a===b?-1:a>b?1:0;reason=duel?'first':'three';break}
  }
 }
 if(nx.some(dead)){win=dead(nx[1])?0:1;reason='nexus'}
 const stats=heroes.map(u=>[u.k,u.d,u.a,u.level,Math.round(u.matchStats?.damage||0),Math.round(u.matchStats?.taken||0),Math.round(u.matchStats?.heal||0),u.items.length]);
 api.temporal.validateDamage=valid;
 const row={version,invalid,round,swap,seed,lv,A,B,win,reason,time:Math.round(g.time*10)/10,stats,errors:g.mechanics.core.stats().observerErrors,seconds:Math.round((Date.now()-t)/10)/100};
 if(!full&&round===0&&swap===0)console.log('check',JSON.stringify(row));
 host.takeMessages();fs.appendFileSync(path,JSON.stringify(row)+'\n');
}
const pairs=names.flatMap((k,i)=>names.slice(i+1).map(x=>[[k],[x]]));
for(let r=0;r<roundN;r++){
 const block=Math.floor(r/4),i=r%4;
 const teams=duel?pairs[r%pairs.length]:full?[0,1].map(side=>roles.map((list,j)=>shuffle(list,rng(seed0+block*173+j*41))[(2*i+side)%list.length])):fightTeams(r);
 for(let s=0;s<2;s++)if((r*2+s)%(+workers)===+part)run(teams,r,s,seed0+71*r,duel?[11,6,16][Math.floor(r/pairs.length)%3]:full?1:[6,11,16][Math.floor(r/160)%3]);
}

// Alternate opponents, partners and formations at each stage. No boosted damage or accelerated cooldowns.
function fightTeams(r){
 const lane=r%160,cycle=Math.floor(lane/4),tier=Math.floor(r/160);
 const a=[[],[]];
 roles.forEach((pool,j)=>{
  const mix=shuffle(pool,rng(82019*(j+1)+seed0+7919*cycle+17277*tier));
  const ix=lane%4;
  for(let side=0;side<2;side++)a[side].push(mix[(ix*2+side)%pool.length])
 });
 return a
}
function stage(heroes,lv,r){
 // Start in the actual SR mid lane. Remove ambient units, waves and respawns from the combat sample.
 g.wave=Infinity;
 g.units=g.units.filter(u=>u.type!=='monster'&&u.type!=='minion');
 const money=lv===6?2800:lv===11?7800:14300;
 const rot=r%2?1:-1,range=duel?225:[140,220,300,184,265][r%5];
 for(let [i,u] of heroes.entries()){
  const ix=i%5,side=u.team===0?1:-1;
  u.lane=1;
  const lateral=duel?0:[-100,100,0,-118,118][ix]*rot,back=duel?0:[0,0,125,156,72][ix];
  u.x=7500+side*(-range-back+lateral)/Math.SQRT2;
  u.y=7500+side*(range+back+lateral)/Math.SQRT2;
  u.skillTimer=.06;
  g.autoLearn(u);
  while(u.level<lv)g.gainXp(u,(u.level*120-u.xp+.01)/(g.C.experienceMultiplier||1)/(u.questXpMult||1));
  u.gold=money;
  g.botShop(u);g.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;
  assert.equal(u.level,lv);assert(u.items.length>0);
 }
 g.mechanics.core.spatial.rebuild(g.units);
}
