/* V22 英雄包框架。英雄的数值、机制写在各自的包里（dist/lol-heroes-v22.js、dist/ow-heroes-v22.js），包先加载，往 HERO_PACKS_V22 里登记 {def, kits}；这里负责：
 *  1. 把 def 里的数值登记成引擎认识的英雄、技能、参数表；
 *  2. installHeroesV22：给各英雄的机制提供公用工具（突进扫掠、延时区域、弹道、伤害入口……），再接到引擎钩子上。
 * 状态统一放在 u.v22State：zones 延时/持续区域，sweep 突进扫掠，fx 特效，anim 动作，其余字段由各英雄自己管理。
 * 突进：dash 定点，chase 追踪目标；被控制打断时 transient 里的状态作废。keep 里的状态死亡后保留（如陷阱充能）。
 * hooks 里的函数原样并入引擎钩子（形态切换、免死、固定攻速等）；fresh 在状态重置之后调用；press 处理按下普攻键（没有目标时也会调用）。
 * 端游英雄用 def.attack=[端游攻击距离,前摇占比,弹速,攻速对前摇的影响]，距离换算和普攻节奏交给 lol-feel-v21.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const PACKS=window.HERO_PACKS_V22||[],K=.65,BODY=22,TAU=Math.PI*2;
const DEF=Object.assign({},...PACKS.map(p=>p.def)),IDS=Object.keys(DEF);
for(const id of IDS){const d=DEF[id];if(d.attack)d.stats[17]=d.ranged||!C.meleeReach?+(d.attack[0]*K).toFixed(4)+BODY:C.meleeReach(d.attack[0])}
window.HERO_DEFS_V22=DEF;C.heroesV22=IDS;
C.lolAttackV22=Object.fromEntries(IDS.filter(id=>DEF[id].attack).map(id=>[id,DEF[id].attack]));
C.windupPctV22=Object.fromEntries(IDS.filter(id=>DEF[id].windupPct).map(id=>[id,DEF[id].windupPct]));
/* def.stats：生命,成长, 法力,成长, 攻击力,成长, 护甲,成长, 魔抗,成长, 基础攻速,攻速成长, 生命回复/5秒,成长, 法力回复/5秒,成长, 移速, 攻击距离；asRatio 是攻速加成的基数，默认等于基础攻速 */
C.heroStatsV22=Object.fromEntries(IDS.map(id=>{const [hp,hpG,mp,mpG,ad,adG,ar,arG,mr,mrG,as,asG,r5,r5G,m5,m5G]=DEF[id].stats;return[id,[hp,hpG,mp||null,mpG,ad,adG,ar,arG,mr,mrG,as,DEF[id].asRatio||as,asG,r5,r5G,m5,m5G]]}));
for(const id of IDS){const d=DEF[id],[hp,hpG,mp,mpG,ad,adG,ar,arG,mr,mrG,as,asG,r5,r5G,m5,m5G,speed,range]=d.stats,asR=d.asRatio||as;
 const P={BASE:{resource_type:d.res,...(d.res==='ENERGY'?{max_energy:d.energy?.max??200,energy_regen:d.energy?.regen??10}:{}),hp_base:hp,hp_growth:hpG,mana_base:mp,mana_growth:mpG,ad_base:ad,ad_growth:adG,armor_base:ar,armor_growth:arG,mr_base:mr,mr_growth:mrG,as_base:as,as_ratio:asR,as_growth:asG,move_speed:speed,attack_range:range,is_ranged:d.ranged?1:0,hero_name:d.name},P:d.P,Q:d.Q,W:d.W,E:d.E,R:d.R};
 C.heroParams[id]=P;
 const skills=d.skills.map(([name,icon,target,o],i)=>{const key='QWER'[i],p=P[key],pick=v=>typeof v==='string'?p[v]:v;
  return{key,name,icon,target,cd:p.cooldown,maxRank:i===3?3:5,windup:o.windup||0,recovery:0,damageType:o.type||(d.magic?'magic':'physical'),heroOnly:!!o.heroOnly,mana:p.mana||0,
   ...(p.damage?{damage:p.damage}:{}),...(p.ad_ratio?{adRatio:p.ad_ratio}:{}),...(p.bonus_ad_ratio?{bonusAdRatio:p.bonus_ad_ratio}:{}),...(p.ap_ratio?{apRatio:p.ap_ratio}:{}),
   ...(o.range?{range:pick(o.range)}:{}),...(o.radius?{radius:pick(o.radius)}:{}),...(o.width?{width:pick(o.width)}:{}),...(o.cone?{cone:pick(o.cone)}:{}),...(p.speed>10?{projectileSpeed:p.speed}:{}),...(o.fixedCd?{ignoreHaste:true}:{}),desc:''}});
 C.heroes[id]={hitStyle:d.hit,name:d.name,title:d.title,role:d.role,tagline:d.tag,primaryRole:d.kind,color:d.color,resourceType:d.res,...(d.energy?.name?{resource:d.energy}:{}),
  stats:{hp,mana:mp,attack:ad,ap:0,armor:ar,mr,baseAS:as,asRatio:asR,speed,range,hpRegen:r5,manaRegen:m5,growth:{hp:hpG,mana:mpG,attack:adG,armor:arG,mr:mrG,as:asG,hpRegen:r5G,manaRegen:m5G}},
  passive:{name:d.passive[0],desc:d.passive[1],params:P.P},skills};
 if(window.ChampionStats)ChampionStats[id]=C.heroes[id].stats;if(window.ChampionAbilities)ChampionAbilities[id]=skills;
 (window.ARAM_HERO_BALANCE??={})[id]=d.ranged?{type:'ranged',damage_dealt_multiplier:.95,damage_taken_multiplier:1.03}:{type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};
 (C.mobilitySkills??={})[id]=d.dashes}

// 人机连招同样按包登记：{order 加点, wind 前摇躲避, est(m) 伤害估算, combos(k) 连招}，多个包合并成一份给 bot-ai-v21.js 用
window.addBotsV22=b=>{const o=window.BOT_V22;window.BOT_V22=o?{order:{...o.order,...b.order},wind:{...o.wind,...b.wind},est:m=>({...o.est(m),...b.est(m)}),combos:k=>({...o.combos(k),...b.combos(k)})}:b};

window.installHeroesV22=function(m,env){
 const core=m.core,now=env.time,units=env.units,shots=env.shots,EPS=1e-6;
 const alive=t=>!!t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
 const Pr=u=>C.heroParams[u.hero],rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(v,u,i)=>Array.isArray(v)?v[Math.min(v.length,rk(u,i))-1]:(v||0);
 const lvl=(u,[a,b])=>a+(b-a)*(Math.min(18,u.level||1)-1)/17;
 const S=u=>u.v22State??={zones:[],fx:[],anim:null,sweep:null};
 const rootOK=u=>!(u.root>0)&&!((u.groundedUntil||0)>now());
 const foe=(u,t)=>alive(t)&&window.sameDuel(u,t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.tentacle&&!t.spiritOwner;
 const foes=(u,p,r)=>units().filter(t=>foe(u,t)&&dist(t,p)<=r+(t.radius||20));
 const hero=t=>t?.type==='hero';
 // 大招的额外 AD 走公共口径，缚链者借去施放时才能按比例附带 AP
 const bad=(u,i)=>i===3&&window.ChampionRules?.ultimateAD?ChampionRules.ultimateAD(u,'bonus'):Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0));
 const tad=(u,i)=>i===3&&window.ChampionRules?.ultimateAD?ChampionRules.ultimateAD(u,'total'):u.attack||0;
 // 标准伤害 = 基础 + AD + 额外AD + AP
 const power=(u,i,p,base='damage')=>at(p[base],u,i)+at(p.ad_ratio,u,i)*tad(u,i)+at(p.bonus_ad_ratio,u,i)*bad(u,i)+at(p.ap_ratio,u,i)*(u.ap||0);
 const missing=t=>Math.max(0,1-Math.max(0,t.hp)/Math.max(1,t.maxHp));
 const fx=(u,f)=>{const s=S(u);m.sfx?.(u,'fx:'+(f.style||f.kind));s.fx.push({start:now(),life:.35,...f});if(s.fx.length>90)s.fx.splice(0,s.fx.length-90)};
 const anim=(u,kind,dur=.35)=>{S(u).anim={kind,at:now(),dur}};
 const speed=(u,amount,duration,key,i)=>core.apply(u,'MOVE_SPEED_BUFF',duration,u,{amount,abilityId:i,tenacity:false,uniqueKey:key,refresh:true});
 const hidden=u=>core.statuses(u,'STEALTH').length>0;
 const hide=(u,duration,i)=>core.apply(u,'STEALTH',duration,u,{abilityId:i,tenacity:false,uniqueKey:'v22-stealth',refresh:true});
 const reveal=u=>{if(hidden(u))core.remove(u,s=>s.type==='STEALTH','offensive-action')};
 const inCone=(u,t,a,r,cone)=>{const d=dist(u,t);return d<=r+(t.radius||20)&&(Math.abs(wrap(ang(u,t)-a))<=cone/2||d<(t.radius||20)+22)};
 const HERO={};
 /* 技能伤害统一入口：同一次施放里同一段（idx）对同一目标只结算一次；命中后通知被动 */
 function strike(u,t,value,i,e,idx,type=C.heroes[u.hero].skills[i].damageType){if(!m.deal(t,value,u,type,{event:e,once:true,hitIndex:idx,abilityId:i}))return false;core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:i});if(!m.chainbreaker?.inRole?.(u))HERO[u.hero].landed?.(u,t,i,e);return true}
 const extra=(u,t,value,type,idx,e)=>m.deal(t,value,u,type,{event:e,once:!!e,hitIndex:idx,abilityId:'passive'});
 const once=(e,key,t)=>{const k=key+':'+t.id;e.v22Seen??={};if(e.v22Seen[k])return false;return e.v22Seen[k]=true};
 // ---------- 突进 ----------
 function dash(u,to,duration,i,{type='DASH',sweep=null}={}){if(!rootOK(u))return false;if(!core.startDisplacement(u,to,{type,duration,source:u,abilityId:i}))return false;S(u).sweep=sweep?{x:u.x,y:u.y,hit:{},i,...sweep}:null;return true}
 function sweepStep(u){const s=S(u),w=s.sweep;if(!w)return;const a={x:w.x,y:w.y};w.x=u.x;w.y=u.y;for(const t of foes(u,u,w.width/2+dist(a,u)+30)){if(w.hit[t.id]||m.segmentDistance(t,a,u)>w.width/2+(t.radius||20))continue;w.hit[t.id]=1;HERO[u.hero].swept?.(u,t,w)}}
 // 追踪突进：目标移动时跟着改终点，速度不变；gap 是停在离目标中心多远
 function chase(u,t,v,i,{gap=44,type='LEAP',sweep=null,max=3}={}){const to=polar(t,ang(t,u),gap),ok=dash(u,to,Math.max(.05,dist(u,to)/v),i,{type,sweep});if(ok)S(u).chase={t,v,i,gap,until:now()+max};return ok}
 function chaseStep(u){const s=S(u),c=s.chase,D=u.displacement;if(!c)return;if(!D||D.abilityId!==c.i||now()>c.until){s.chase=null;return}if(!alive(c.t))return;const to=polar(c.t,ang(c.t,u),c.gap),left=dist(u,to);D.from={x:u.x,y:u.y};D.to=to;D.startTime=now();D.endTime=now()+Math.max(.001,left/c.v);u.angle=ang(u,c.t)}
 // 端游的“技能结束后自动普攻目标”
 const follow=(u,t)=>{if(foe(u,t)){if(!u.player)u.target=t;m.attack(u,t,{buffer:true})}};
 // 沿方向找第一堵墙：返回入口、出口距离（出口用来判断能不能翻过去）
 function wallAhead(u,a,reach,max){let entry=null;for(let d=0;d<=max;d+=6){const p=polar(u,a,d),b=env.blocked(p.x,p.y,22);if(entry===null){if(b)entry=d;else if(d>reach)return null}else if(!b)return{entry,exit:d,p}}return null}
 // ---------- 区域 ----------
 const zone=(u,z)=>{const s=S(u);z.id=s.seq=(s.seq||0)+1;z.start=now();s.zones.push(z);return z};
 const drop=z=>{z.done=true};
 // ---------- 弹道（走引擎的弹道系统，能被风墙、矩阵、格挡处理） ----------
 const shoot=(u,c,o)=>m.launch(u,c,{championProjectile:true,ignoreWalls:true,life:(o.maxRange??u.skills[c.i].range??1000)/(o.speed??u.skills[c.i].projectileSpeed??1200)+1,...o});
 const mine=(u,kind)=>shots().filter(p=>p.source===u&&p.life>0&&(!kind||p.v22===kind));
 // 按 1/6/11/16 级分档的数值
 const tier=(u,v,levels=[1,6,11,16])=>{let k=0;for(let j=0;j<v.length&&j<levels.length;j++)if((u.level||1)>=levels[j])k=j;return v[k]};
 // 逐渐消退的加速：重新开始计时
 const rush=(u,amount,duration,key,i)=>{core.remove(u,s=>s.uniqueKey===key,'refresh');return core.apply(u,'MOVE_SPEED_BUFF',duration,u,{amount,decay:{to:0,duration},abilityId:i,tenacity:false,uniqueKey:key})};
 // 技能触发普攻的攻击特效（装备部分），eff 为效果比例；key 区分同一次施放里的多次触发
 const onHit=(u,t,e,key,eff=1)=>{if(!alive(t)||!m.itemEffects?.basicHit)return;const prev=m.onHitContext;m.onHitContext={source:u,effectiveness:eff,damageOnly:false};try{m.itemEffects.basicHit(u,t,{event:e,procIndex:key+':'+t.id,critical:false,empowered:true,onHitEffectiveness:eff})}finally{m.onHitContext=prev}};
 // 从任意位置发出的弹道
 const proj=(u,o)=>m.spawnProjectile({x:u.x,y:u.y,dx:0,dy:0,source:u,index:0,radius:8,color:u.color,life:o.target?Infinity:6,distance:0,maxRange:4000,hits:new Set,championProjectile:true,ignoreWalls:true,...o});
 // 不会被控制打断的位移以外，落点统一找合法位置
 const blink=(u,to,i)=>rootOK(u)&&core.startDisplacement(u,to,{type:'BLINK',duration:0,source:u,abilityId:i});
 const clearUntarget=(u,key)=>core.remove(u,s=>s.uniqueKey===key,'end');

 const kit={m,env,C,core,now,units,shots,EPS,HERO,alive,dist,ang,wrap,polar,Pr,rk,at,lvl,tier,S,rootOK,foe,foes,hero,bad,tad,power,missing,fx,anim,speed,rush,hidden,hide,reveal,inCone,strike,extra,once,onHit,dash,chase,follow,wallAhead,blink,zone,drop,shoot,proj,mine,clearUntarget};
 for(const p of PACKS)p.kits(kit);

 // ---------- 接入引擎 ----------
 for(const id of IDS){const H=HERO[id],d=DEF[id];
  m.registerBehavior(id,(u,c,sk,e)=>{c.angle??=ang(u,c.p||u);H.casting?.(u,c);H.cast(u,c,e)},{attackTiming:d.timing||{windup:.2,recovery:.15,projectileSpeed:d.attack?.[2]?d.attack[2]*K:undefined}});
  m.heroHooks[id]={stealthActs:true,isMelee:()=>!d.ranged,
   ...(d.attack?{attackProfile(u){const L=C.lolFeelV21?.attack?.[id],base=L?{windup:L.windup,recovery:.15,modifier:L.modifier,projectileSpeed:L.projectileSpeed}:undefined;return H.attackProfile?.(u,base)||base}}:{}),
   validate(u,i,p){if(d.dashes.includes(i)&&(u.root>0||u.displacement))return false;if(H.busy?.(u)&&!H.castable?.(u,i))return false;return H.validate?.(u,i,p)},
   recast:H.recast&&((u,i,p)=>{const r=H.recast(u,i,p);if(r===true)m.sfx?.(u,'r'+i);return r}),instantCast:H.instantCast&&((u,i)=>H.instantCast(u,i)),
   prepare(u,i,p){return H.prepare?.(u,i,p)},selectTarget:H.selectTarget&&((u,i,p)=>H.selectTarget(u,i,p)),
   castStart(u,c){H.castStart?.(u,c)},interrupt(u,reason){H.interrupt?.(u,reason)},moveWhileCasting:u=>!!H.moveWhileCasting?.(u),
   windup:(u,i,base)=>H.windup?.(u,i,base)??base,recovery:(u,i,base)=>H.recovery?.(u,i,base)??base,cooldown:(u,i,base)=>H.cooldown?.(u,i,base)??base,cooldownPaused:(u,i)=>!!H.cooldownPaused?.(u,i),cost:(u,i,base)=>H.cost?.(u,i,base)??base,
   ignoreRangeAtRelease:(u,c)=>!!H.ignoreRange?.(u,c),
   cooldownRemaining(u,i,cd){const r=H.ready?.(u,i);return r===undefined?cd:r},
   canMove(u){return H.canMove?H.canMove(u):true},
   beforeAttack(u,t){if(H.busy?.(u)||H.attackBlocked?.(u))return false;return H.beforeAttack?.(u,t)},
   attackStart(u,t,p,w){H.attackStart?.(u,t,p,w)},attackPacket(u,t,p){H.attackPacket?.(u,t,p)},attackHit(u,t,p){H.attackHit?.(u,t,p)},
   ...(H.attackRequest?{attackRequest:(u,t,o)=>H.attackRequest(u,t,o)}:{}),
   bonusRange:u=>H.bonusRange?H.bonusRange(u):0,bonusAS:u=>H.bonusAS?H.bonusAS(u):0,
   reduceDamage(u,value,source,type,meta,raw){return H.reduceDamage?.(u,value,source,type,meta,raw)??value},
   derive(u,s){if(d.res==='ENERGY'){u.resourceType='ENERGY';u.maxEnergy=Pr(u).BASE.max_energy+(H.extraEnergy?.(u)||0);u.energy=Math.min(u.maxEnergy,Math.max(0,u.energy??u.maxEnergy))}H.derive?.(u,s)},
   projectileImpact(p,t){const u=p.source;if(!u||p.v22===undefined)return;H.projectile?.(u,p,t)},
   projectileWall(p){H.wall?.(p.source,p)},projectileExpire(p){H.expire?.(p.source,p)},
   displacementEnd(u,moved){if(moved.sourceId!==u.id)return;sweepStep(u);S(u).chase=null;H.arrived?.(u,moved);S(u).sweep=null},
   tick(u,dt){const s=S(u);if(d.res==='ENERGY'&&dt>0&&u.maxEnergy)u.energy=Math.min(u.maxEnergy,(u.energy??0)+Pr(u).BASE.energy_regen*dt);if(s.sweep){if(u.displacement)sweepStep(u);else s.sweep=null}if(s.chase)chaseStep(u);
    // 突进被打断（硬控、定身）：到达后的结算作废
    if(!u.displacement)for(const k of H.transient||[])s[k]=null;
    H.tick?.(u,dt);if(s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)},
   reset(u){const old=u.v22State;if(!old)return;H.reset?.(u,old);u.v22State={zones:[],fx:old.fx||[],anim:null,sweep:null};for(const k of H.keep||[])if(old[k]!==undefined)u.v22State[k]=old[k];if(d.res==='ENERGY')u.energy=u.maxEnergy;H.fresh?.(u)},
   ...(H.moveScale?{moveScale:u=>H.moveScale(u)}:{}),
   describeExtra(u,i){return H.note?.(u,i)||''},...H.hooks}}
 // 参与击杀：默认算 10 秒内造成过伤害的英雄，端游英雄的被动可以用 takedownWindow 缩短
 core.on('UnitKilled',e=>{const t=units().find(v=>v.id===e.targetId);if(!hero(t)){if(['tower','inhibitor'].includes(t?.type))for(const u of units())if(u.type==='hero'&&alive(u)&&u.team!==t.team&&HERO[u.hero]?.razed&&(u.id===e.sourceId||now()-(t.attackers?.[u.id]??-99)<3))HERO[u.hero].razed(u,t);return}for(const u of units()){if(u.type!=='hero'||!alive(u)||u.team===t.team)continue;const own=!!DEF[u.hero],id=own?u.hero:u.chainState?.borrow?.hero;if(!DEF[id])continue;const kill=u.id===e.sourceId,since=now()-(t.attackers?.[u.id]??-99),win=HERO[id].takedownWindow||10;if(!kill&&!(since<win))continue;if(own)HERO[id].takedown?.(u,t,kill);HERO[id].ultTakedown?.(u,t,kill)}});

 // 不随英雄本人推进的东西（劫的死亡印记等）：施放者死了也照样走
 const world0=m.v11WorldTick;m.v11WorldTick=(...a)=>{world0?.(...a);for(const id of IDS)HERO[id].world?.()};

 // ---------- 供外部读取：血条资源、人机躲避、二段提示、缚链者借用 ----------
 const wielder=v=>DEF[v.hero]?v.hero:v.chainState?.borrow?.hero;
 m.v22={state:S,HERO,ids:IDS,is:id=>!!DEF[id],wielder,
  ultActive:(u,id)=>!!HERO[id]?.ult?.(u),
  // 大招还能再放一次（缚链者借用时据此放行 R）
  recastReady:(u,id)=>!!u.v22State&&!!HERO[id]?.recastR?.(u),
  ultWindow(u,id){const w=u.v22State&&HERO[id]?.window?.(u);return w?.until>now()?w:null},
  // 借来的大招带来的属性（攻击力、移速、吸血）
  deriveUlt(u,id,stats){HERO[id]?.derive?.(u,stats)},
  // 人机躲避用：敌方即将落下或正在生效的区域
  dangers(v){const id=wielder(v),H=HERO[id],out=[];if(!H?.dangers||!v.v22State)return out;H.dangers(v,o=>out.push({...o,key:v.id+':'+o.key}),C.heroParams[id]);return out},
  draw:null};
 if(window.createHeroesV22Fx)m.v22.draw=createHeroesV22Fx(m,env,DEF);
};
})();
