/* V21 新英雄「缚链者 · 维克」（近战法术战士，原创角色：挣脱青铜枷锁的流放者，青绿色灵魂锁链）。
 * 玩法与数值按玩家给的资料表设定；基础属性按资料表（生命 525、每级 +115，不套用统一血量档位）；技能距离按本项目统一比例（约 0.65）换算，近战普攻 125、移速 218。
 * 被动 枷锁余震：每施放一个技能获得 1 层（最多 3 层，4 秒）；有层数时攻速 +125%，普攻消耗 1 层并在身边 195 码挥舞锁链。
 * Q 交叉链鞭：选取 505 码内的落点，两条锁链 0.25 秒后落地交叉（伤害+减速），再过 0.25 秒交点爆炸（117 码），减速提升 50%。
 * W 汲魂一击：跃向 260 码内的敌人造成伤害；命中英雄时回复生命，生命低于 40% 时回复翻倍。
 * E 挣断枷锁：冲刺 260 码；3.5 秒内再次施放甩出 520 码锁链，命中第一个敌人造成伤害、击飞 0.35 秒并把自己拉过去。
 * R 窃魂枷锁：用锁链锁住 620 码内一名敌方英雄，夺取对方的大招（90 秒内可施放一次，等级按自己的 R 等级）；
 *   同一名敌人的大招在其大招冷却 200%（最少 20 秒）内不能再次夺取；物理加成的大招按 40% 法术强度计入额外攻击力。 */
(()=>{'use strict';
const ID='chainbreaker',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const P={
 BASE:{hp_base:525,hp_growth:115,mana_base:280,mana_growth:70,ad_base:61,ad_growth:3,armor_base:27,armor_growth:4,mr_base:32,mr_growth:1.75,as_base:.645,as_ratio:.645,as_growth:.035,move_speed:218,attack_range:125,is_ranged:0,hero_name:'缚链者'},
 P:{max_charges:3,duration:4,bonus_as:1.25,radius:195,ad_ratio:1.3,ap_ratio:.25,minion_ad_ratio:.4,minion_ap_ratio:.2,minion_execute:25},
 Q:{cooldown:[10,9,8,7,6],mana:55,range:505,width:70,spread:110,damage:[40,60,80,100,120],ap_ratio:.4,slow:[.15,.2,.25,.3,.35],slow_duration:2,land:.25,delay:.25,radius:117,blast:[60,115,170,225,280],blast_ap:.8,blast_slow_mult:1.5,blast_pve_ratio:.4},
 W:{cooldown:[13,11.5,10,8.5,7],mana:[70,80,90,100,110],range:260,leap_time:.2,damage:[70,105,140,175,210],ap_ratio:.9,heal:[70,90,110,130,150],heal_ap:.5,low_hp:.4,low_hp_mult:2},
 E:{cooldown:[14,13,12,11,10],mana:[55,60,65,70,75],dash:260,dash_time:.2,recast:3.5,range:520,speed:1800,width:60,damage:[80,130,180,230,280],ap_ratio:1,knockup:.35,pull_time:.25},
 R:{cooldown:[100,70,40],mana:75,range:620,chain_speed:2200,hold:90,lockout_mult:2,lockout_min:20,ap_to_bonus_ad:.4}
};
C.heroParams[ID]=P;
const skill=o=>({maxRank:5,windup:0,recovery:0,damageType:'magic',heroOnly:false,...o});
const R_SKILL={key:'R',name:'窃魂枷锁',icon:'窃',target:'unit',heroOnly:true,range:P.R.range,cd:P.R.cooldown,mana:P.R.mana,damage:null,maxRank:3,windup:0,recovery:0,damageType:'magic',
 desc:'向 620 码内一名敌方英雄甩出锁链，夺取对方的大招：90 秒内可施放一次，效果与原大招相同，技能等级按自己的 R 等级计算；施放后进入本技能冷却（100/70/40 秒）。夺取后，同一名敌人的大招在其大招冷却的 200%（最少 20 秒）内不能再次夺取。夺来的大招若依赖物理加成，按 40% 法术强度计入额外攻击力。'};
C.heroes[ID]={name:'缚链者',title:'挣脱枷锁的流放者',role:'近战法术战士',tagline:'锁链牵制 · 汲魂续航 · 窃取大招',primaryRole:'FIGHTER',secondaryRole:'MAGE',color:'#3fd1b0',resourceType:'MANA',
 stats:{hp:P.BASE.hp_base,mana:P.BASE.mana_base,attack:P.BASE.ad_base,ap:0,armor:P.BASE.armor_base,mr:P.BASE.mr_base,baseAS:P.BASE.as_base,asRatio:P.BASE.as_ratio,speed:P.BASE.move_speed,range:P.BASE.attack_range,hpRegen:9,manaRegen:7,
  growth:{hp:P.BASE.hp_growth,mana:P.BASE.mana_growth,attack:P.BASE.ad_growth,armor:P.BASE.armor_growth,mr:P.BASE.mr_growth,as:P.BASE.as_growth,hpRegen:.9,manaRegen:.8}},
 passive:{name:'枷锁余震',desc:'每施放一个技能获得 1 层余震（最多 3 层，4 秒内未再施放则清空）。有余震时攻击速度 +125%；普攻会消耗 1 层，在身边 195 码挥舞锁链：对敌方英雄和野怪造成 130%攻击力+25%AP 魔法伤害，对其他小兵造成 40%攻击力+20%AP，并直接斩杀生命低于 25 的小兵。',params:P.P},
 skills:[
  skill({key:'Q',name:'交叉链鞭',icon:'鞭',target:'area',range:P.Q.range,radius:P.Q.radius,width:P.Q.width,cd:P.Q.cooldown,mana:P.Q.mana,damage:P.Q.damage,apRatio:P.Q.ap_ratio,
   desc:'选取 505 码内的一个落点，两条锁链从身体两侧笔直甩出，0.25 秒后落地并在落点交叉：锁链压到的敌人受到 40/60/80/100/120+40%AP 魔法伤害，并减速 15/20/25/30/35%，持续 2 秒。锁链落地时显示爆炸范围，0.25 秒后交叉点爆炸（117 码），造成 60/115/170/225/280+80%AP 魔法伤害（对小兵和野怪 40%），被炸到的敌人减速提升 50%。'}),
  skill({key:'W',name:'汲魂一击',icon:'汲',target:'unit',range:P.W.range,cd:P.W.cooldown,mana:P.W.mana,damage:P.W.damage,apRatio:P.W.ap_ratio,heroOnly:false,
   desc:'跃向 260 码内的一名敌人，造成 70/105/140/175/210+90%AP 魔法伤害。命中敌方英雄时回复 70/90/110/130/150+50%AP 生命；自身生命低于 40% 时回复翻倍。'}),
  skill({key:'E',name:'挣断枷锁',icon:'挣',target:'direction',range:P.E.dash,cd:P.E.cooldown,mana:P.E.mana,damage:P.E.damage,apRatio:P.E.ap_ratio,
   desc:'向指定方向冲刺 260 码。3.5 秒内可再次施放：向前甩出锁链（520 码），把自己拉向命中的第一个敌人，造成 80/130/180/230/280+100%AP 魔法伤害并击飞 0.35 秒。'}),
  skill(R_SKILL)]};
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;
(window.ARAM_HERO_BALANCE??={})[ID]={type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};

window.installChainbreaker=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),TAU=Math.PI*2;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const S=u=>u.chainState??={charged:0,charges:0,q:[],w:null,eRecast:0,eChain:null,rChain:null,stolen:null,borrow:null,lockout:{},fx:[]};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.spiritOwner;
 const ccImmune=t=>core.has?.(t,'CC_IMMUNITY')||t.ccImmune>0;
 const anim=(u,kind,extra)=>{S(u).anim={kind,at:now(),...extra}};
 const fx=(u,f)=>{let s=S(u);s.fx.push({start:now(),...f});if(s.fx.length>60)s.fx.splice(0,s.fx.length-60)};
 const segHit=(u,x0,y0,x1,y1,w,t)=>{let dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,along=((t.x-x0)*dx+(t.y-y0)*dy)/L;if(along<0||along>L)return false;return Math.abs((-(t.x-x0)*dy+(t.y-y0)*dx)/L)<=w/2+(t.radius||20)};
 const magic=(u,t,v,e,i,idx)=>m.deal(t,v,u,'magic',{event:e,once:true,hitIndex:idx,abilityId:i});
 const pve=t=>t.type==='minion'||t.type==='monster';
 // ---- 被动：余震层数 ----
 // 层数变化时立即重算属性，攻速加成马上生效（并让当前普攻冷却按新攻速缩短）
 function refreshAS(u,had){let as0=u.attackSpeed||1;m.recalc?.(u);let as1=u.attackSpeed||1;if(u.attackCd>0&&as1!==as0)u.attackCd*=as0/as1}
 function gainCharge(u){let s=S(u),had=charges(u)>0;s.charges=Math.min(P.P.max_charges,(s.charges||0)+1);s.charged=now()+P.P.duration;if(!had)refreshAS(u)}
 function charges(u){let s=S(u);if(s.charged<=now()&&s.charges>0){s.charges=0;refreshAS(u)}return s.charges||0}
 // ---- Q：落点交叉 + 延迟爆炸 ----
 function castQ(u,e,px,py){let q=P.Q,a=Math.atan2(py-u.y,px-u.x),r=Math.max(60,Math.hypot(px-u.x,py-u.y)),tx=u.x+Math.cos(a)*r,ty=u.y+Math.sin(a)*r,nx=-Math.sin(a)*q.spread,ny=Math.cos(a)*q.spread,ext=.3,
   ends=[[u.x+nx,u.y+ny,tx+(tx-u.x-nx)*ext,ty+(ty-u.y-ny)*ext],[u.x-nx,u.y-ny,tx+(tx-u.x+nx)*ext,ty+(ty-u.y+ny)*ext]];
  S(u).q.push({x:tx,y:ty,ends,land:now()+q.land,at:now()+q.land+q.delay,event:e,landed:false});fx(u,{kind:'qthrow',ends,life:q.land})}
 // 锁链落地：结算锁链命中伤害与减速，并显示爆炸范围（0.25 秒后爆炸）
 function landQ(u,b){let q=P.Q,hit=new Set,e=b.event;b.landed=true;for(let [x0,y0,x1,y1] of b.ends){fx(u,{kind:'lash',x0,y0,x1,y1,life:q.delay+.1});for(let t of units())if(foe(u,t)&&!hit.has(t.id)&&segHit(u,x0,y0,x1,y1,q.width,t)){hit.add(t.id);if(magic(u,t,at(q.damage,u,0)+q.ap_ratio*(u.ap||0),e,0,'q-lash')){core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:0});if(!ccImmune(t))m.slow(t,at(q.slow,u,0),q.slow_duration,u,null,'chain-q')}}}
  fx(u,{kind:'mark',x:b.x,y:b.y,r:q.radius,life:q.delay})}
 function blastQ(u,b){let q=P.Q;fx(u,{kind:'blast',x:b.x,y:b.y,r:q.radius,life:.45});for(let t of units()){if(!foe(u,t)||dist(t,b)>q.radius+(t.radius||0))continue;let v=(at(q.blast,u,0)+q.blast_ap*(u.ap||0))*(pve(t)?q.blast_pve_ratio:1);
  if(magic(u,t,v,b.event,0,'q-blast')){core.emit('AbilityHit',u,t,{castId:b.event?.castId,abilityId:0});if(!ccImmune(t))m.slow(t,Math.min(.9,at(q.slow,u,0)*q.blast_slow_mult),q.slow_duration,u,null,'chain-q')}}}
 // ---- W：跃击 + 汲魂 ----
 function castW(u,t,e){let w=P.W;if(!foe(u,t))return false;u.angle=Math.atan2(t.y-u.y,t.x-u.x);let back=Math.atan2(u.y-t.y,u.x-t.x),gap=(t.radius||22)+(u.radius||22),to={x:t.x+Math.cos(back)*gap,y:t.y+Math.sin(back)*gap};
  if(dist(u,t)>gap+5)core.startDisplacement(u,to,{type:'LEAP',duration:w.leap_time,source:u,abilityId:1});S(u).w={t,at:now()+w.leap_time,event:e};fx(u,{kind:'dash',x:u.x,y:u.y,a:u.angle,life:.25});return true}
 function landW(u){let s=S(u),W=s.w,w=P.W;s.w=null;if(!W||!alive(W.t))return;let t=W.t;fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:t.x,y1:t.y,life:.3,thick:true});
  if(magic(u,t,at(w.damage,u,1)+w.ap_ratio*(u.ap||0),W.event,1,'w')){core.emit('AbilityHit',u,t,{castId:W.event?.castId,abilityId:1});if(t.type==='hero'){let mult=u.hp<u.maxHp*w.low_hp?w.low_hp_mult:1;m.heal?.(u,(at(w.heal,u,1)+w.heal_ap*(u.ap||0))*mult,u,{event:W.event,abilityId:1});fx(u,{kind:'drain',x:t.x,y:t.y,life:.5})}}}
 // ---- E：冲刺 / 锁链拉拽 ----
 function throwE(u,a,e){let s=S(u);s.eRecast=0;u.angle=a;anim(u,'e2');gainCharge(u);s.eChain={x:u.x,y:u.y,a,travel:0,event:e};fx(u,{kind:'throw',x:u.x,y:u.y,life:.15})}
 function stepEChain(u,dt){let s=S(u),c=s.eChain,q=P.E;if(!c)return;let x0=c.x+Math.cos(c.a)*c.travel,y0=c.y+Math.sin(c.a)*c.travel;c.travel=Math.min(q.range,c.travel+q.speed*dt);let x1=c.x+Math.cos(c.a)*c.travel,y1=c.y+Math.sin(c.a)*c.travel;
  let best=null,bd=Infinity;for(let t of units()){if(!foe(u,t)||!segHit(u,x0,y0,x1,y1,q.width,t))continue;let d=Math.hypot(t.x-c.x,t.y-c.y);if(d<bd){bd=d;best=t}}
  if(best){s.eChain=null;anim(u,'e2pull');u.angle=Math.atan2(best.y-u.y,best.x-u.x);let back=Math.atan2(u.y-best.y,u.x-best.x),gap=(best.radius||22)+(u.radius||22),to={x:best.x+Math.cos(back)*gap,y:best.y+Math.sin(back)*gap};
   core.startDisplacement(u,to,{type:'DASH',duration:q.pull_time,source:u,abilityId:2});fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:best.x,y1:best.y,life:q.pull_time+.1,thick:true});
   if(magic(u,best,at(q.damage,u,2)+q.ap_ratio*(u.ap||0),c.event,2,'e')){core.emit('AbilityHit',u,best,{castId:c.event?.castId,abilityId:2});if(!ccImmune(best))m.control(best,'airborne',q.knockup,u,{abilityId:2})}return}
  fx(u,{kind:'chainHead',x:x1,y:y1,life:.06});if(c.travel>=q.range)s.eChain=null}
 // ---- R：窃取大招 ----
 // 依赖英雄专属形态的大招无法照搬，改为按其数值释放一次「仿制」大招（伤害与范围取自原大招）
 const NO_BORROW=new Set(['dva','claude','longsword_hunter','dio','herrscher_of_the_void',ID]);
 const ownR=()=>({...R_SKILL});
 function rCooldown(u,skillDef,rank){let cd=Array.isArray(skillDef?.cd)?skillDef.cd[Math.min(skillDef.cd.length,rank)-1]:skillDef?.cd||0;let haste=u.abilityHaste||0;return cd*100/(100+Math.max(0,haste))}
 function lockedOut(u,t){return (S(u).lockout[t.id]||0)>now()}
 function castR(u,t,e){if(!alive(t)||t.type!=='hero'||t.team===u.team||lockedOut(u,t))return false;S(u).rChain={t,x:u.x,y:u.y,travel:0,event:e};return true}
 function stepRChain(u,dt){let s=S(u),c=s.rChain;if(!c)return;if(!alive(c.t)){s.rChain=null;return}c.travel+=P.R.chain_speed*dt;if(c.travel<dist(u,c.t))return;s.rChain=null;steal(u,c.t)}
 function steal(u,t){let s=S(u);s.borrow=null;let src=t.hero,sk=t.skills?.[3];if(!sk)return;let rank=rk(u,3);
  s.lockout[t.id]=now()+Math.max(P.R.lockout_min,P.R.lockout_mult*rCooldown(u,C.heroes[src]?.skills?.[3]||sk,rank));
  let clone=JSON.parse(JSON.stringify(C.heroes[src]?.skills?.[3]||sk));clone.key='R';clone.maxRank=3;clone.mana=0;clone.windup=0;clone.stolenFrom=src;clone.name='夺来的 · '+(clone.name||'大招');clone.desc='（夺自'+(C.heroes[src]?.name||src)+'）'+(clone.desc||'');
  s.stolen={hero:src,skill:clone,until:now()+P.R.hold,name:C.heroes[src]?.name||src,generic:NO_BORROW.has(src)};u.skills[3]=clone;u.cd[3]=0;
  fx(u,{kind:'steal',x:t.x,y:t.y,life:.7});anim(u,'rSlam');core.emit('UltimateStolen',u,t,{hero:src})}
 function dropStolen(u){let s=S(u);s.stolen=null;u.skills[3]=ownR()}
 // 借用施放：临时以原英雄身份、无前摇地施放原大招（同步完成），之后恢复；后续持续效果交给原英雄的 tick 推进 12 秒
 function withBorrow(u,src,fn){let saved={hero:u.hero,atk:u.attack},bonus=P.R.ap_to_bonus_ad*(u.ap||0);u.hero=src;u.attack=(u.attack||0)+bonus;try{return fn()}finally{u.hero=saved.hero;u.attack=Math.max(0,(u.attack||0)-bonus)}}
 function castStolen(u,point){let s=S(u),st=s.stolen;if(!st)return false;let ownCd=rCooldown(u,R_SKILL,rk(u,3)),ok=false;
  if(st.generic)ok=genericUlt(u,st.skill,point);
  else{u.cd[3]=0;ok=withBorrow(u,st.hero,()=>{let r=m.requestCast(u,3,point,{buffer:false});if(r&&u.pendingCast&&u.pendingCast.i===3){u.pendingCast.remaining=0;m.tickCast(u,0)}return r});if(ok)s.borrow={hero:st.hero,until:now()+12}}
  if(!ok)return false;if(st.generic)dropStolen(u);else{s.stolen=null;u.skills[3].used=true}u.cd[3]=ownCd;gainCharge(u);anim(u,'q');return true}
 function genericUlt(u,sk,point){let rank=rk(u,3),dmg=Array.isArray(sk.damage)?sk.damage[Math.min(sk.damage.length,rank)-1]:(sk.damage||200+100*rank),ap=sk.apRatio||0,bonusAd=(Array.isArray(sk.bonusAdRatio)?sk.bonusAdRatio[rank-1]:sk.bonusAdRatio)||0,adR=sk.adRatio||0;
  let v=dmg+ap*(u.ap||0)+(bonusAd+adR)*P.R.ap_to_bonus_ad*(u.ap||0),type=sk.damageType||'magic',e=m.event(u,3),px=point?.x??u.x,py=point?.y??u.y,a=Math.atan2(py-u.y,px-u.x),hits=[];
  if(sk.target==='unit'){let t=point?.target&&foe(u,point.target)?point.target:units().filter(t=>foe(u,t)&&t.type==='hero'&&dist(u,t)<=(sk.range||600)).sort((x,y)=>dist(u,x)-dist(u,y))[0];if(!t)return false;hits=[t]}
  else if(sk.target==='direction'){let L=Math.min(sk.range||800,1200),w=sk.width||sk.radius||140;hits=units().filter(t=>foe(u,t)&&segHit(u,u.x,u.y,u.x+Math.cos(a)*L,u.y+Math.sin(a)*L,w,t));fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:u.x+Math.cos(a)*L,y1:u.y+Math.sin(a)*L,life:.5,thick:true})}
  else{let r=sk.radius||300,cx=sk.target==='area'?px:u.x,cy=sk.target==='area'?py:u.y;hits=units().filter(t=>foe(u,t)&&Math.hypot(t.x-cx,t.y-cy)<=r+(t.radius||0));fx(u,{kind:'blast',x:cx,y:cy,r,life:.6})}
  for(let t of hits)if(m.deal(t,v,u,type,{event:e,once:true,hitIndex:'stolen',abilityId:3}))core.emit('AbilityHit',u,t,{castId:e.castId,abilityId:3});return true}

 m.registerBehavior(ID,(u,c,sk,e)=>{let s=S(u),a=c.angle??Math.atan2((c.p?.y??u.y)-u.y,(c.p?.x??u.x+1)-u.x);if(c.i!==3)gainCharge(u);
  if(c.i===0){u.angle=a;anim(u,'q');castQ(u,e,c.p?.x??u.x+Math.cos(a)*P.Q.range,c.p?.y??u.y+Math.sin(a)*P.Q.range)}
  if(c.i===1){let t=c.p?.target||c.p;if(castW(u,t,e))anim(u,'w')}
  if(c.i===2){let to={x:u.x+Math.cos(a)*P.E.dash,y:u.y+Math.sin(a)*P.E.dash};to=core.safePoint?core.safePoint(u,to,22):to;anim(u,'e');core.startDisplacement(u,to,{type:'DASH',duration:P.E.dash_time,source:u,abilityId:2});s.eRecast=now()+P.E.recast;s.eRecastAngle=a;s.eEvent=e;fx(u,{kind:'dash',x:u.x,y:u.y,a,life:.3})}
  if(c.i===3){let t=c.p?.target||c.p;if(castR(u,t,e)){anim(u,'r');gainCharge(u);u.cd[3]=Math.min(u.cd[3]||0,1)}}
 },{attackTiming:{windup:.22,recovery:.18}});

 m.heroHooks[ID]={
  recast(u,i,p){let s=S(u);if(i===2&&s.eRecast>now()){let a=p&&p.x!=null?Math.atan2(p.y-u.y,p.x-u.x):(s.eRecastAngle??u.angle??0);/* 第一段冲刺途中按第二段：冲刺结束立即甩出（快速 EE） */if(u.displacement&&(u.displacement.sourceId??u.id)===u.id&&u.displacement.abilityId===2){s.eQueued={p:p&&p.x!=null?{x:p.x,y:p.y,target:p.target}:null,a};return true}throwE(u,a,s.eEvent);return true}
   if(i===3&&s.stolen){if(s.stolen.until<=now()){dropStolen(u);return undefined}return castStolen(u,p)}return undefined},
  validate(u,i,p){if(i===3&&!S(u).stolen&&p?.target&&lockedOut(u,p.target))return false},
  bonusAS(u){return charges(u)>0?P.P.bonus_as:0},
  // W 跃击、E 二段甩链与拉拽期间可以普攻：射程内当场出手，射程外先记下，落地后立即打出
  attackRequest(u,t,o){let s=S(u),busy=!!s.w||!!s.eChain||!!s.eQueued||(u.displacement&&(u.displacement.sourceId??u.id)===u.id&&[1,2].includes(u.displacement.abilityId));if(!busy)return undefined;
   if(t&&t.team!==u.team&&Math.hypot(t.x-u.x,t.y-u.y)<=m.attackRange(u)+(t.radius||15))return undefined;s.queuedAttack={t,until:now()+1.2};return true},
  attackHit(u,t,p){let s=S(u);if(charges(u)<=0||!t||t.team===u.team||!alive(t))return;s.charges--;if(s.charges<=0){s.charged=0;refreshAS(u)}anim(u,'sweep');fx(u,{kind:'sweep',x:u.x,y:u.y,life:.3});
   let main=P.P.ad_ratio*(u.attack||0)+P.P.ap_ratio*(u.ap||0),minor=P.P.minion_ad_ratio*(u.attack||0)+P.P.minion_ap_ratio*(u.ap||0);
   for(let v of units()){if(!foe(u,v)||dist(u,v)>P.P.radius+(v.radius||0)&&v!==t)continue;if(v.type==='minion'&&v!==t){if(v.hp<=P.P.minion_execute){m.deal(v,v.hp+1,u,'true',{event:p?.event,once:true,hitIndex:'chain-p-exec',abilityId:'passive'});continue}m.deal(v,minor,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p',abilityId:'passive'})}else m.deal(v,main,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p',abilityId:'passive'})}},
  tick(u,dt){let s=S(u),T=now();charges(u);for(let b of s.q.slice()){if(!b.landed&&T+1e-9>=b.land)landQ(u,b);if(b.landed&&T+1e-9>=b.at){s.q.splice(s.q.indexOf(b),1);blastQ(u,b)}}
   if(s.w&&T+1e-9>=s.w.at)landW(u);
   if(s.eQueued&&!(u.displacement&&(u.displacement.sourceId??u.id)===u.id)){let q=s.eQueued;s.eQueued=null;let tp=q.p?.target&&alive(q.p.target)?q.p.target:q.p,a=tp?Math.atan2(tp.y-u.y,tp.x-u.x):q.a;s.eRecast=now()+1;throwE(u,a,s.eEvent)}
   if(s.eChain)stepEChain(u,dt);if(s.rChain)stepRChain(u,dt);
   if(s.queuedAttack){let qa=s.queuedAttack,moving=!!s.w||!!s.eChain||!!s.eQueued||(u.displacement&&(u.displacement.sourceId??u.id)===u.id);if(T>qa.until||!alive(qa.t))s.queuedAttack=null;else if(!moving&&Math.hypot(qa.t.x-u.x,qa.t.y-u.y)<=m.attackRange(u)+(qa.t.radius||15)){s.queuedAttack=null;if(u.attackRecovery>0&&!u.pendingAttack)m.attackReset?.(u,'chain-skill');m.attack(u,qa.t,{buffer:false});u.target=qa.t}}
   if(s.stolen&&s.stolen.until<=T)dropStolen(u);
   if(s.borrow){if(s.borrow.until<=T){s.borrow=null;if(!s.stolen)u.skills[3]=ownR()}else{let src=s.borrow.hero,h=m.heroHooks[src];if(h?.tick)withBorrow(u,src,()=>h.tick(u,dt))}}},
  interrupt(u){let s=S(u);s.eChain=null;s.rChain=null},
  reset(u){let s=S(u);s.q=[];s.w=null;s.eRecast=0;s.eChain=null;s.rChain=null;s.charges=0;s.charged=0;s.borrow=null;s.stolen=null;u.skills[3]=ownR()},
  describeExtra(u,i){let s=S(u);if(i===2&&s.eRecast>now())return '可再次施放：甩出锁链（剩余 '+(s.eRecast-now()).toFixed(1)+' 秒）。';if(i===3&&s.stolen)return '已夺取「'+s.stolen.name+'」的大招，剩余 '+Math.ceil(s.stolen.until-now())+' 秒。';return ''}
 };
 // 允许 E 在冷却中再次施放（与闪光等英雄的二段技能一致，由 recast 钩子处理）
 const COL='63,209,176',BRONZE='205,150,80';
 function chainLine(ctx,x0,y0,x1,y1,w,a){let L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(L/18)),ang=Math.atan2(y1-y0,x1-x0);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba('+COL+',.35)';ctx.lineWidth=w*3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  for(let i=0;i<n;i++){let k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;ctx.save();ctx.translate(x,y);ctx.rotate(ang+(i%2?Math.PI/2:0));ctx.strokeStyle=i%2?'rgba('+BRONZE+',1)':'rgba(190,255,235,1)';ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(0,0,8,i%2?3:4.5,0,0,TAU);ctx.stroke();ctx.restore()}ctx.restore()}
 function draw(ctx,viewer){let T=now();for(let u of units()){if(u.hero!==ID)continue;let s=S(u),seen=!viewer||u.team===viewer.team||env.visibleTo?.(viewer,u)!==false;s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(let f of s.fx){let k=(T-f.start)/f.life;ctx.save();
   if(f.kind==='lash')chainLine(ctx,f.x0,f.y0,f.x1,f.y1,f.thick?3.5:2.5,1-k*k);
   else if(f.kind==='qthrow'){let e2=1-Math.pow(1-k,2);for(let [x0,y0,x1,y1] of f.ends){let hx=x0+(x1-x0)*e2,hy=y0+(y1-y0)*e2;chainLine(ctx,x0,y0,hx,hy,2.5,.95);ctx.fillStyle='rgba(190,255,235,.95)';ctx.beginPath();ctx.arc(hx,hy,6,0,TAU);ctx.fill()}}
   else if(f.kind==='mark'){ctx.strokeStyle='rgba('+COL+','+(.4+.5*k)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.2-.2*k),0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(f.x,f.y,f.r*k,0,TAU);ctx.stroke()}
   else if(f.kind==='blast'){ctx.globalAlpha=1-k;ctx.fillStyle='rgba('+COL+',.35)';ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.5+.5*k),0,TAU);ctx.fill();ctx.strokeStyle='rgba(200,255,240,.95)';ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.6+.5*k),0,TAU);ctx.stroke();for(let i=0;i<8;i++){let a=i*TAU/8;chainLine(ctx,f.x,f.y,f.x+Math.cos(a)*f.r*k,f.y+Math.sin(a)*f.r*k,2,1-k)}}
   else if(f.kind==='drain'&&seen){ctx.globalAlpha=1-k;let x=f.x+(u.x-f.x)*k,y=f.y+(u.y-f.y)*k;ctx.fillStyle='rgba(120,255,200,.9)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+Math.sin(T*20+i)*10,y+Math.cos(T*17+i)*10,4,0,TAU);ctx.fill()}}
   else if(f.kind==='dash'&&seen){ctx.globalAlpha=(1-k)*.5;ctx.fillStyle='rgba('+COL+',1)';for(let j=1;j<=3;j++){ctx.beginPath();ctx.arc(f.x+Math.cos(f.a)*100*j*k,f.y+Math.sin(f.a)*100*j*k,(u.radius||22)*.8,0,TAU);ctx.fill()}}
   else if(f.kind==='sweep'&&seen){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba('+COL+',1)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(u.x,u.y,P.P.radius*.8,(u.angle||0)-1.6+3.2*k-1,(u.angle||0)-1.6+3.2*k);ctx.stroke()}
   else if(f.kind==='steal'){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba(255,215,120,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,30+50*k,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(u.x,u.y);ctx.stroke()}
   else if(f.kind==='shatter'||f.kind==='snap'){ctx.globalAlpha=1-k;ctx.fillStyle=f.kind==='snap'?'rgba(255,150,80,.5)':'rgba('+COL+',.5)';ctx.beginPath();ctx.arc(f.x,f.y,40+60*k,0,TAU);ctx.fill();for(let i=0;i<10;i++){let a=i*TAU/10;ctx.fillStyle='rgba('+BRONZE+',1)';ctx.fillRect(f.x+Math.cos(a)*70*k-3,f.y+Math.sin(a)*70*k-3,6,6)}}
   ctx.restore()}
  if(s.eChain){let c=s.eChain;chainLine(ctx,u.x,u.y,c.x+Math.cos(c.a)*c.travel,c.y+Math.sin(c.a)*c.travel,3,1)}
  if(s.rChain&&alive(s.rChain.t)){let c=s.rChain,t=c.t,L=dist(u,t),k=Math.min(1,c.travel/Math.max(1,L));chainLine(ctx,u.x,u.y,u.x+(t.x-u.x)*k,u.y+(t.y-u.y)*k,3.5,1)}
  if(seen&&alive(u)&&s.stolen){ctx.save();ctx.fillStyle='rgba(255,215,120,.95)';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('⛓ '+s.stolen.name+' · R',u.x,u.y-(u.radius||22)-74);ctx.restore()}
  if(seen&&alive(u)&&(s.charges||0)>0&&s.charged>T){ctx.save();ctx.strokeStyle='rgba('+COL+','+(.5+.3*Math.sin(T*10))+')';ctx.lineWidth=2.5;for(let i=0;i<s.charges;i++){let a=T*3+i*TAU/3;ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||22)+10,a,a+1.2);ctx.stroke()}ctx.restore()}}}
 // 技能指示器（按各技能实际判定绘制，青绿/青铜配色）：Q 落点爆炸圈 + 两条从身体两侧连到落点的直线锁链；W 跃击目标与连线；E 冲刺箭头 / 二段锁链射程条；R 锁定目标
 function aim(ctx,u,i,pt){let s=S(u),T=now(),q=P.Q,col='63,209,176',br='205,150,80',px=pt?.x??u.x+1,py=pt?.y??u.y,a=Math.atan2(py-u.y,px-u.x);ctx.save();ctx.lineCap='round';
  const ring=(x,y,r,fill)=>{ctx.beginPath();ctx.arc(x,y,r,0,TAU);if(fill){ctx.fillStyle='rgba('+col+','+fill+')';ctx.fill()}ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=2.5;ctx.stroke()};
  const pick=(range,heroOnly)=>env.targetFor?.(u,range,heroOnly?'hero':'unit',{x:px,y:py,dragged:!!pt?.dragged},!!pt?.dragged);
  if(i===0){let d=Math.min(q.range,Math.max(60,Math.hypot(px-u.x,py-u.y))),tx=u.x+Math.cos(a)*d,ty=u.y+Math.sin(a)*d,nx=-Math.sin(a)*q.spread,ny=Math.cos(a)*q.spread;
   for(let sd of[-1,1]){let x0=u.x+nx*sd,y0=u.y+ny*sd,x1=tx+(tx-x0)*.3,y1=ty+(ty-y0)*.3;ctx.strokeStyle='rgba('+col+',.22)';ctx.lineWidth=q.width;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash?.([10,8]);ctx.lineDashOffset=-T*40;ctx.strokeStyle='rgba('+br+',.95)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash?.([])}
   ring(tx,ty,q.radius,.18);ctx.strokeStyle='rgba(220,255,245,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx-10,ty-10);ctx.lineTo(tx+10,ty+10);ctx.moveTo(tx+10,ty-10);ctx.lineTo(tx-10,ty+10);ctx.stroke();ctx.restore();return true}
  if(i===1){let t=pick(P.W.range,false);if(t){ring(t.x,t.y,(t.radius||22)+14,.15);ctx.setLineDash?.([8,6]);ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.quadraticCurveTo((u.x+t.x)/2,(u.y+t.y)/2-40,t.x,t.y);ctx.stroke();ctx.setLineDash?.([])}ctx.restore();return true}
  if(i===2){if(s.eRecast>T){let L=P.E.range,w=P.E.width;ctx.translate(u.x,u.y);ctx.rotate(a);ctx.fillStyle='rgba('+col+',.16)';ctx.fillRect(0,-w/2,L,w);ctx.strokeStyle='rgba('+br+',.95)';ctx.lineWidth=2;ctx.strokeRect(0,-w/2,L,w);for(let x=20;x<L;x+=24){ctx.beginPath();ctx.ellipse(x,0,7,x/24%2?3:4.5,0,0,TAU);ctx.stroke()}}
   else{let L=P.E.dash;ctx.translate(u.x,u.y);ctx.rotate(a);ctx.fillStyle='rgba('+col+',.2)';ctx.fillRect(0,-22,L-24,44);ctx.beginPath();ctx.moveTo(L-24,-34);ctx.lineTo(L,0);ctx.lineTo(L-24,34);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=2.5;ctx.strokeRect(0,-22,L-24,44)}ctx.restore();return true}
  if(i===3&&!s.stolen){let t=pick(P.R.range,true);if(t){ring(t.x,t.y,(t.radius||22)+18,.12);let k=(T*2)%1;ctx.strokeStyle='rgba('+br+',.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+26,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.setLineDash?.([10,6]);ctx.strokeStyle='rgba('+col+',.9)';ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(t.x,t.y);ctx.stroke();ctx.setLineDash?.([]);if(lockedOut(u,t)){ctx.fillStyle='rgba(255,120,100,.95)';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText('冷却中：'+Math.ceil((S(u).lockout[t.id]||0)-T)+' 秒内不能再夺取',t.x,t.y-(t.radius||22)-34)}}ctx.restore();return true}
  ctx.restore();return false}
 m.chainbreaker={state:S,draw,aim};
};
// 推荐出装：法术战士路线
(window.HERO_DEFAULT_BUILDS??={})[ID]=['liandry','riftmaker','zhonya','SPIRIT_VISAGE','void','B_3020'];
})();
