/* V21 人机操作逻辑。
 * 分三层：
 *  1. 感知：记录每名英雄的移动速度（预判弹道）、最近受到的伤害，并列出即将命中自己的技能（弹道、延迟落点、蓄力动作）。
 *  2. 走位：躲技能 → 逃离 → 走 A（普攻好了就打，间隔里移动）→ 按自己与对手的射程保持距离。
 *  3. 连招：每个英雄一套按技能机制写的出招条件（重置普攻、控制后衔接、斩杀线、资源管理、保命技能的使用时机）。
 * 难度（黑铁～至尊王者）只影响反应时间、出手间隔、瞄准误差、预判和躲技能的成功率，不改数值。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
// 学技能：1～3 级每个小技能先点一级，之后按各英雄的主升顺序；大招能点就点。默认 Q→W→E
const SKILL_ORDER={garen:[2,0,1],lux:[2,0,1],dio:[1,0,2],anvil:[2,0,1],sett:[2,0,1],genji:[2,0,1],darius:[0,2,1],masteryi:[0,2,1],yasuo:[0,2,1],illaoi:[0,2,1],claude:[0,2,1],cassidy:[0,2,1],...window.BOT_V22?.order};
window.botNextSkill=(u,can)=>{let o=SKILL_ORDER[u.hero]||[0,1,2],fresh=o.filter(i=>!(u.skillRanks[i]>0));return[3,...fresh,...o].find(i=>can(u,i))};
window.createBotAI=function(m,env){
 const core=m.core,now=env.time,units=env.units,TAU=Math.PI*2,PR=id=>C.heroParams[id]||{};
 const alive=t=>!!t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const hero=t=>t?.type==='hero'&&!t.clone&&!t.dvaBomb,at=(v,r)=>Array.isArray(v)?v[clamp(r,1,v.length)-1]:(v||0),bonusAD=u=>Math.max(0,u.attack-(u.baseAttack??u.attack));
 const building=t=>['tower','nexus','inhibitor'].includes(t?.type);
 // 大脑放在 WeakMap 里，不进存档
 const brains=new WeakMap,tracks=new WeakMap;let tracked=-1;
 function brain(u){let b=brains.get(u);if(!b){b={next:0,last:[-99,-99,-99,-99],castAt:-99,aaAt:-99,pending:false,stance:'fight',stanceAt:-99,seen:new Map,strafe:1,strafeAt:0,hold:[0,0,0,0]};brains.set(u,b)}return b}
 function level(u){let r=env.rank(u);return{r,react:Math.max(.08,.46-.038*r),gap:Math.max(.03,.26-.023*r),err:Math.max(0,72-7.2*r),dodge:Math.min(.92,.12+.08*r),lead:Math.min(1,.2+.085*r),trick:r>=6}}
 // ---------- 感知 ----------
 function observe(){let t=now();if(t>=tracked&&t-tracked<.08)return;tracked=t;for(let u of units()){if(u.type!=='hero')continue;let k=tracks.get(u);if(!k){tracks.set(u,k={x:u.x,y:u.y,t,vx:0,vy:0,hp:u.hp,taken:[]});continue}
   let dt=t-k.t;if(dt<=0){k.t=t;continue}let vx=(u.x-k.x)/dt,vy=(u.y-k.y)/dt,v=Math.hypot(vx,vy);if(v>620){vx=k.vx;vy=k.vy}/* 位移不算走路速度 */k.vx=k.vx*.35+vx*.65;k.vy=k.vy*.35+vy*.65;if(v<4){k.vx=k.vy=0}
   if(u.hp<k.hp)k.taken.push({t,n:k.hp-u.hp});while(k.taken.length&&t-k.taken[0].t>1.2)k.taken.shift();k.x=u.x;k.y=u.y;k.t=t;k.hp=u.hp}}
 const vel=t=>tracks.get(t)||{vx:0,vy:0,taken:[]};
 function taken(u){let k=tracks.get(u);return k?k.taken.reduce((n,e)=>n+e.n,0)/Math.max(1,u.maxHp):0}
 // 目标还会被定住多久
 function locked(t){return Math.max(t.stun||0,t.root||0,t.airborne||0,t.sleep||0,t.suppression||0,0)}
 function still(t){return Math.max(locked(t),m.planted?.(t)?t.plantUntil-now():0,t.pendingAttack&&!t.pendingAttack.rapid?t.pendingAttack.remaining||0:0,t.castWindup>0&&!m.heroHooks[t.hero]?.moveWhileCasting?.(t)?t.castWindup:0)}
 const ehp=t=>t.hp+(t.shield||0);
 function mit(u,t,type){if(type==='true')return 1;if(type==='magic')return 100/(100+Math.max(0,(t.mr||0)*(1-(u.magicPenPct||0))-(u.magicPenFlat||0)));return 100/(100+Math.max(0,(t.armor||0)*(1-(u.armorPenPct||0))-(u.armorPenFlat||0)))}
 // 一个技能打满时的减免后伤害（自带公式的英雄在 EST 里给出）
 const EST={
  great_sword:[u=>{let P=PR('great_sword'),r=u.skillRanks[0],f=k=>at(P[k].damage,r)+P[k].bonus_ad_ratio*bonusAD(u);return f('Q1')+f('Q2')*.8},u=>{let w=PR('great_sword').W;return at(w.damage,u.skillRanks[1])+w.bonus_ad_ratio*bonusAD(u)},u=>{let e=PR('great_sword').E;return .5*(at(e.damage,u.skillRanks[2])+e.bonus_ad_ratio*bonusAD(u))},(u,t)=>{let g=PR('great_sword').R;return(g.thrust_ratio+g.slam_ratio[1])*(at(g.damage,u.skillRanks[3])+g.bonus_ad_ratio*bonusAD(u))+(m.greatsword?.wounds(u,t)||0)*g.wound_max_hp*t.maxHp}],
  longsword_hunter:[u=>{let q=PR('longsword_hunter').Q,r=u.skillRanks[0];return at(q.stage5_damage,r)*1.6+1.3*bonusAD(u)},(u)=>at(PR('longsword_hunter').W.thrust_damage,u.skillRanks[1])+3*bonusAD(u)+u.attack,()=>0,u=>at(PR('longsword_hunter').R.spirit_iai_base_damage,u.skillRanks[3])+2.4*bonusAD(u)],
  herrscher_of_the_void:[u=>20*(u.skillRanks[0]+1)+.35*u.ap,u=>10*(at([2,4,6,8,10,12],u.skillRanks[1])+.015*u.ap),()=>0,u=>5*(at([20,30,40],u.skillRanks[3])+.15*u.ap)],
  xuefeng:[(u,t)=>2.5*(25+25*u.skillRanks[0]+bonusAD(u))+.05*t.maxHp,()=>0,()=>0,(u,t)=>4*u.attack+.06*t.maxHp],
  claude:[u=>40+35*u.skillRanks[0]+.7*u.ap+.2*u.attack,()=>0,u=>15+25*u.skillRanks[2]+.4*u.ap,u=>(u.energy||0)>=100?3*(20+40*u.skillRanks[3]+.3*u.attack+.35*u.ap):0],
  dio:[u=>9*(at(PR('dio').Q.damage_per_hit||PR('dio').Q.base_damage_per_hit||[5,8,11,14,17,20],u.skillRanks[0])+.3*u.attack),u=>7*(at(PR('dio').W.base_damage_per_knife,u.skillRanks[1])+.25*u.attack),()=>0,()=>0],
  illaoi:[u=>10+9*u.level+1.2*u.attack,(u,t)=>Math.max(20,.045*t.maxHp),()=>0,null],
  dva:[u=>{let q=PR('dva').Q,r=u.skillRanks[0],hp=Math.max(0,u.maxHp-(u.baseStats?.hp||u.maxHp));return 12*(at(q.base_damage,r)+at(q.explosion_damage,r)+(q.total_ad_ratio+q.explosion_total_ad_ratio)*u.attack+(q.bonus_hp_ratio+q.explosion_bonus_hp_ratio)*hp)},()=>0,null,u=>.6*(200+100*u.skillRanks[3]+.3*Math.max(0,u.maxHp-(u.baseStats?.hp||u.maxHp)))],
  zarya:[u=>{let q=PR('zarya').Q;return 1.5*(at(q.laser_dps,u.skillRanks[0])+q.laser_ap_ratio*u.ap+q.laser_maxhp_ratio*u.maxHp)},()=>0,()=>0,null],
  cassidy:[(u,t)=>{let q=PR('cassidy').Q;return(u.cassidyState?.ammo??6)*(at(q.damage,u.skillRanks[0])+q.bonus_ad_ratio*bonusAD(u))*.85},()=>0,null,u=>2.2*(50+50*u.skillRanks[3]+bonusAD(u))],
  genji:[(u,t)=>m.raw(u,0,t)*(dist(u,t)<190?2:1.3),()=>0,null,u=>3*(75+25*u.skillRanks[3]+1.35*bonusAD(u))],
  garen:[null,()=>0,(u,t)=>m.raw(u,2,t)*Math.max(5,m.spinCount?.(u)||7)*.8,(u,t)=>{let r=PR('garen').R,k=u.skillRanks[3];return at(r.base_true_damage,k)+at(r.missing_hp_ratio,k)*Math.max(0,t.maxHp-t.hp)}]};
 function dmg(u,i,t){if(!(u.skillRanks[i]>0))return 0;let f=EST[u.hero]?.[i],v=0;try{v=f?f(u,t):m.raw(u,i,t)}catch{v=0}if(!Number.isFinite(v)||v<0)v=0;return v*mit(u,t,u.skills[i].damageType)}
 function aaDps(u,t){let as=m.effectiveAS?.(u)||u.attackSpeed||.7,crit=1+(u.crit||0)*((window.ChampionRules?.critBase?.(u)??C.baseCritMultiplier??1.75)-1);return u.attack*as*crit*mit(u,t,'physical')*(u.hero==='tracer'?.8:u.hero==='cassidy'?PR('cassidy').P.aa_ad_ratio:m.v22?.HERO[m.v22.wielder(u)]?.aaScale?.(u)??1)}
 if(m.v22&&window.BOT_V22){Object.assign(EST,BOT_V22.est(m))}
 const cdOf=(u,i)=>m.abilityCooldownRemaining(u,i);
 function canPay(u,i){if(C.heroes[u.hero]?.resource&&(u.energy||0)+1e-6<at(PR(u.hero)['QWER'[i]]?.energy_cost,u.skillRanks[i]))return false;/* 豌豆射手的阳光回得慢，付不起就先不放 */let cost=at(u.skills[i].mana,u.skillRanks[i]);return !u.maxMana||u.resourceType==='ENERGY'||(u.mp??0)>=(cost||0)}
 function burst(u,t,seconds=2.5){let total=aaDps(u,t)*seconds;for(let i=0;i<4;i++)if(u.skillRanks[i]>0&&cdOf(u,i)<=.3&&canPay(u,i))total+=dmg(u,i,t);return total}
 // ---------- 预判 ----------
 function lead(u,t,{speed=0,delay=0,exact=false}={}){let k=level(u),v=vel(t),p={x:t.x,y:t.y},hold=still(t);for(let n=0;n<3;n++){let time=Math.max(0,delay+(speed?dist(u,p)/speed:0)-hold);p={x:t.x+v.vx*time*k.lead,y:t.y+v.vy*time*k.lead}}
  if(env.blocked(p.x,p.y,t.radius||22))for(let f=.75;f>=0;f-=.25){p={x:t.x+(p.x-t.x)*f,y:t.y+(p.y-t.y)*f};if(!env.blocked(p.x,p.y,t.radius||22))break}
  if(!exact&&k.err&&!(hold>.2)){let e=k.err*Math.min(1.5,dist(u,t)/450),a=env.rand()*TAU,r=env.rand()*e;p.x+=Math.cos(a)*r;p.y+=Math.sin(a)*r}
  return{x:p.x,y:p.y,target:t}}
 // 命中把握：目标在技能飞到之前最多能走开多远，和技能宽度相比（1 = 走不掉）
 function sure(u,t,{speed=0,delay=0,r=40}={}){let time=Math.max(0,delay+(speed?dist(u,t)/speed:0)-still(t));if(time<=.05)return 1;let sp=Math.max(80,(t.speed||215)*(1-(t.slow>0?t.slowAmount||0:0)));return clamp((r+(t.radius||22))/(sp*Math.max(.05,time-.12)),0,1)}
 // 直线上挡在目标前面的敌方单位
 function blockers(u,t,width,{heroesOnly=false,ignoreMinions=false}={}){let a=ang(u,t),d=dist(u,t),cos=Math.cos(a),sin=Math.sin(a);return units().filter(v=>v!==t&&v.team!==u.team&&alive(v)&&['hero','minion','monster'].includes(v.type)&&(!heroesOnly||hero(v))&&!(v.untargetable>0)&&!unseen(u.team,v)).filter(v=>{let x=v.x-u.x,y=v.y-u.y,al=x*cos+y*sin;return al>0&&al<d-10&&Math.abs(-x*sin+y*cos)<width+(v.radius||18)}).length}
 const los=(a,b)=>!C.map?.lineOfSight||C.map.lineOfSight(a,b);
 function wallBehind(p,a,max,r=22){for(let s=30;s<=max;s+=30)if(env.blocked(p.x+Math.cos(a)*s,p.y+Math.sin(a)*s,r))return s;return 0}
 // 已经隐身、这一队又看不见的英雄：人机当作不知道他在哪
 const unseen=(team,v)=>v.invisible>0&&!env.sees({team},v);
 const near=(p,r,team)=>units().filter(v=>hero(v)&&v.team!==team&&alive(v)&&!(v.untargetable>0)&&!unseen(team,v)&&dist(v,p)<=r+(v.radius||22));
 const mates=(p,r,team)=>units().filter(v=>hero(v)&&v.team===team&&alive(v)&&dist(v,p)<=r);
 const mobs=(p,r,team)=>units().filter(v=>v.team!==team&&(v.type==='minion'||v.type==='monster')&&!v.tentacle&&!v.spiritOwner&&alive(v)&&dist(v,p)<=r+(v.radius||15));

 // ---------- 威胁 ----------
 // 敌方正在前摇的技能：k 形状，len 距离，w 宽度，r 半径，big 需要用保命技能躲，cc 带控制
 const WIND={sett:{1:{k:'line',len:468,w:330,big:1},2:{k:'line',len:292,w:182,cc:1}},darius:{0:{k:'ring',r:299,inner:150},2:{k:'line',len:348,w:200,cc:1},3:{k:'unit',big:1}},garen:{3:{k:'unit',big:1}},illaoi:{0:{k:'line',len:522,w:130},2:{k:'line',len:617,w:65,v:1235,cc:1},3:{k:'self',r:325,big:1}},lux:{0:{k:'line',len:806,w:91,v:780,cc:1},2:{k:'spot',r:201},3:{k:'line',len:2210,w:130,big:1}},ana:{1:{k:'line',len:500,w:44,v:1000,cc:1}},ashe:{1:{k:'line',len:600,w:260,v:1300},3:{k:'line',len:1800,w:168,v:1100,big:1,cc:1}},zero:{3:{k:'self',r:675,big:1}},dio:{1:{k:'spot',r:150},3:{k:'spot',r:150,big:1,cc:1}},zarya:{3:{k:'spot',r:270,big:1,cc:1}},genji:{2:{k:'line',len:375,w:110}},yasuo:{0:{k:'line',len:292,w:60}},herrscher_of_the_void:{1:{k:'spot',r:165,cc:1},3:{k:'line',len:650,w:620,big:1}},khazix:{1:{k:'line',len:666,w:91,v:1105}},great_sword:{}};
 // 联盟英雄的技能距离按 lolSkillScale 换算（表里写的是地图比例 ×0.65 的数值；艾希大招射程和弹速不变）
 const rg=v=>v*(C.lolSkillScale??.65)/.65;for(const id of ['ashe','garen','lux','yasuo','khazix','sett','darius','illaoi'])for(const i in WIND[id]){const w=WIND[id][i];for(const k of ['len','w','v','r','inner'])if(w[k]&&!(id==='ashe'&&+i===3&&k!=='w'))w[k]=rg(w[k])}
 if(window.BOT_V22)Object.assign(WIND,BOT_V22.wind);
 function threats(u){let out=[],T=now(),R=u.radius||22,add=o=>out.push(o);
  for(let p of env.shots()){let src=p?.source;if(!src||src.team===u.team||p.dead||p.healing&&!p.damage)continue;let d=dist(p,u);if(d>1300)continue;
   if(p.target===u||p.homing&&p.target===u){add({key:'s'+(p.projectileId||p.id),kind:'homing',src,t:d/Math.max(200,p.speed||1000),blockable:p.blockable!==false,skill:p.index>=0,x:p.x,y:p.y});continue}
   if(p.dx===undefined||p.target)continue;let n=Math.hypot(p.dx,p.dy)||1,dx=p.dx/n,dy=p.dy/n,al=(u.x-p.x)*dx+(u.y-p.y)*dy,side=Math.abs((u.x-p.x)*dy-(u.y-p.y)*dx),left=(p.maxRange??900)-(p.distance||0);if(al<-20||al>left+R+20||side>(p.radius||10)+R+70)continue;
   add({key:'s'+(p.projectileId||p.id),idx:p.index,kind:'line',src,x:p.x,y:p.y,dx,dy,len:left,w:(p.radius||10),t:Math.max(0,al)/Math.max(200,p.speed||1000),blockable:p.blockable!==false,skill:p.index>=0,big:p.index===3,cc:p.index===3})}
  let spot=(key,src,x,y,r,when,o={})=>{if(dist(u,{x,y})<r+R+90)add({key,kind:'spot',src,x,y,r,t:Math.max(0,when-T),skill:true,...o})};
  for(let v of units()){if(v.type!=='hero'||v.team===u.team||!alive(v)||dist(u,v)>2300)continue;let c=v.pendingCast,w=c&&!unseen(u.team,v)&&WIND[v.hero]?.[c.i];
   if(w){let a=c.angle??v.angle??0,o={big:!!w.big,cc:!!w.cc,skill:true},key='c'+v.id+':'+(c.event?.castId??c.i),when=T+(c.remaining??v.castWindup??.2);if(w.k==='unit'){if(c.p?.target===u)add({key,idx:c.i,kind:'homing',src:v,x:v.x,y:v.y,t:when-T,...o})}else if(w.k==='spot')spot(key,v,c.p?.x??v.x,c.p?.y??v.y,w.r,when,o);else if(w.k==='self')spot(key,v,v.x,v.y,w.r,when,o);else if(w.k==='ring'){if(dist(u,v)<w.r+R+40)add({key,kind:'ring',src:v,x:v.x,y:v.y,r:w.r,inner:w.inner,t:when-T,...o})}else{let al=(u.x-v.x)*Math.cos(a)+(u.y-v.y)*Math.sin(a),side=Math.abs(-(u.x-v.x)*Math.sin(a)+(u.y-v.y)*Math.cos(a));if(al>-30&&al<w.len+R+40&&side<w.w/2+R+60)add({key,idx:c.i,kind:'line',src:v,x:v.x,y:v.y,dx:Math.cos(a),dy:Math.sin(a),len:w.len,w:w.w/2,t:when-T+(w.v?Math.max(0,al)/w.v:0),...o})}}
   for(let q of v.claudeState?.pending||[])spot('cl'+v.id+':'+q.at,v,q.x,q.y,q.radius,q.at,{cc:q.kind==='opus'});
   for(let q of v.cassidyState?.flash||[])spot('ca'+v.id+':'+q.land,v,q.x,q.y,PR('cassidy').E.radius,q.land);
   for(let q of v.hovState?.areas||[])if(q.kind==='cage')spot('hc'+v.id+':'+q.id,v,q.x,q.y,q.radius,T,{field:1});
   let j=v.hovState?.judgement;if(j&&dist(u,j)<j.range+120)add({key:'hj'+v.id+':'+j.started,kind:'cone',src:v,x:j.x,y:j.y,a:j.angle,near:j.near/2,far:j.far/2,len:j.range,t:Math.max(0,(j.activeAt||T)-T),big:1,skill:true,blockable:true});
   if(v.v22State)for(let q of m.v22.dangers(v)){if(q.cone){if(dist(u,q)<q.len+120)add({key:q.key,kind:'cone',src:v,x:q.x,y:q.y,a:q.a,near:30,far:q.len*Math.tan(Math.min(1.2,q.cone/2)),half:q.cone>=2.8,len:q.len,t:0,big:1,skill:true})}
    else if(q.line){if(dist(u,q)<q.len+q.w+120)add({key:q.key,kind:'line',src:v,x:q.x-Math.cos(q.a)*q.w,y:q.y-Math.sin(q.a)*q.w,dx:Math.cos(q.a),dy:Math.sin(q.a),len:q.len+q.w,w:q.w,t:0,big:1,skill:true,field:1})}else spot('v22'+q.key,v,q.x,q.y,q.r,q.at,{cc:q.cc,big:q.big,field:q.field})}
   let F=v.anvilState?.flight;/* 选好落点之前看不见他，也就无从躲起 */if(F?.descending)spot('af'+v.id+':'+F.start,v,F.x,F.y,300,F.land,{big:1,cc:1});
   let G=v.greatswordState;if(G?.r||G?.swing){let R=PR('great_sword').R,r=G.r,sw=r?null:G.swing,h=sw?.hits.find(h=>!h.done),slam=r?.phase==='slam',o=r?{key:r.start+(slam?'s':''),a:r.angle,len:slam?R.attack_range:R.thrust_range,w:slam?R.attack_width:R.thrust_width,at:slam?r.chargeAt+R.impact:r.thrustAt,big:slam?1:0}:h&&sw.kind!=='W'?{key:sw.start,a:sw.angle,len:sw.range,w:sw.width,at:h.at,big:sw.kind==='R'||sw.stage===3?1:0}:null;
    if(o)add({key:'gr'+v.id+':'+o.key,kind:'line',src:v,x:v.x,y:v.y,dx:Math.cos(o.a),dy:Math.sin(o.a),len:o.len+10,w:o.w/2,t:Math.max(0,o.at-T),big:o.big,skill:true})}
   let B=v.tracerState?.bomb;if(B&&B.target!==u&&B.state!=='fly')spot('tb'+v.id,v,B.x,B.y,PR('tracer').R.radius,B.fuseAt||T+1,{big:1});
   let D=v.v11State?.bomb;if(D&&dist(u,D)<760&&los(u,D))add({key:'db'+v.id+':'+D.started,kind:'spot',src:v,x:D.x,y:D.y,r:640,t:Math.max(0,D.at-T),big:1,skill:true,bomb:1})}
  for(let a of m.areas?.()||[]){if(!a.source||a.source.team===u.team)continue;if(a.kind==='zeroW')spot('zw'+a.event?.castId,a.source,a.x,a.y,a.radius,a.activateAt,{cc:1});else if(a.kind==='luxE')spot('le'+a.event?.castId,a.source,a.x,a.y,a.radius,T+.35)}
  return out}
 function inside(h,x,y,R){let dx=x-h.x,dy=y-h.y;if(h.kind==='spot')return Math.hypot(dx,dy)<h.r+R*.6;if(h.kind==='ring'){let d=Math.hypot(dx,dy);return d<h.r+R&&d>h.inner-R*.3}if(h.kind==='line'){let al=dx*h.dx+dy*h.dy;return al>-R&&al<h.len+R&&Math.abs(-dx*h.dy+dy*h.dx)<h.w+R}if(h.kind==='cone'){let al=dx*Math.cos(h.a)+dy*Math.sin(h.a);if(h.half)return al>-R&&Math.hypot(dx,dy)<h.len+R;let s=Math.abs(-dx*Math.sin(h.a)+dy*Math.cos(h.a));return al>-R&&al<h.len+R&&s<h.near+(h.far-h.near)*clamp(al/h.len,0,1)+R}return false}
 // 需要处理的威胁：看见的时间超过反应时间，并且这一次判定为“躲得到”
 // skillTimer 大于 100 表示该单位的技能被锁定（练习用假人）：只走路和普攻，不放技能也不躲避
 const locked0=u=>(u.skillTimer||0)>100;
 function noticed(u,b){if(locked0(u))return[];let k=level(u),T=now(),list=threats(u);for(let[id,s]of b.seen)if(T-s.last>1)b.seen.delete(id);return list.filter(h=>{let s=b.seen.get(h.key);if(!s){let was=h.src&&b.src?.get(h.src.id+':'+h.idx);/* 已经看到对方抬手，弹道出来后不用重新反应 */s=was&&T-was.last<.4?{at:was.at,last:T,ok:was.ok}:{at:T,last:T,ok:env.rand()<k.dodge};b.seen.set(h.key,s);if(h.src&&h.idx!==undefined)(b.src??=new Map).set(h.src.id+':'+h.idx,s)}s.last=T;return s.ok&&T-s.at>=k.react})}
 function speedOf(u){return Math.max(60,(u.speed||215)*(C.heroMovementMultiplier||1)*(u.slow>0?1-(u.slowAmount||0):1))}
 // 找最近的安全落脚点：返回方向；走不出去时 late=true，交给保命技能
 function escapeStep(u,list,prefer){let b0=brain(u),keep=b0.esc&&now()-b0.esc.t<.25?b0.esc.a:null;let R=(u.radius||22)+6,bad=list.filter(h=>h.kind!=='homing'&&inside(h,u.x,u.y,R));if(!bad.length)return null;let sp=speedOf(u),t=Math.min(...bad.map(h=>h.field?1:h.t)),best=null;
  for(let n=0;n<20;n++){let a=n*TAU/20;for(let r of [25,40,55,70,85,100,120,150,190,240,300,380]){let x=u.x+Math.cos(a)*r,y=u.y+Math.sin(a)*r;if(env.blocked(x,y,u.radius||22))break;if(list.some(h=>h.kind!=='homing'&&inside(h,x,y,R)))continue;if(env.towerAt(u,{x,y}))break;let cost=r+(prefer==null?0:14*(1-Math.cos(wrap(a-prefer))))+(keep==null?0:45*(1-Math.cos(wrap(a-keep))));if(!best||cost<best.cost)best={x,y,a,r,cost};break}}
  let big=bad.some(h=>h.big||h.cc);if(best)b0.esc={a:best.a,t:now()};return best?{...best,late:best.r/sp>t+.06,hopeless:best.r/sp>t+.4,big,bad}:{late:true,big,bad,x:u.x,y:u.y,none:true}}

 // ---------- 局势 ----------
 function assess(u,t){let foes=near(u,1000,u.team).filter(v=>env.sees(u,v)),own=mates(u,900,u.team),fo=0,ow=0,fh=0,oh=0;for(let v of own){oh+=ehp(v);ow+=burst(v,t,3)*(v===u?1:.75)}for(let v of foes){fh+=ehp(v);fo+=burst(v,u,3)*.85}if(!foes.length)return{adv:2,foes,own};return{adv:(ow/Math.max(1,fh))/Math.max(.02,fo/Math.max(1,oh)),foes,own}}
 function stance(c){let{u,t,b}=c,T=now();if(T-b.stanceAt<.35)return b.stance;b.stanceAt=T;let s=assess(u,t),mine=c.mine,kill=burst(u,t,1.6)>=ehp(t)*1.05,was=b.stance;b.adv=s.adv;let next='fight';
  if(kill&&mine>.12)next='kill';else if(mine<(was==='flee'?.36:.24)&&s.adv<1.35)next='flee';else if(s.adv<(c.melee?(was==='poke'?.4:.3):(was==='poke'?.62:.48))&&!env.aram())next='poke';else if(s.adv<(c.melee?.22:.34))next='poke';
  if(next==='flee'&&env.aram()&&!s.foes.some(v=>dist(v,u)<650))next='poke';b.kill=kill;return b.stance=next}

 // ---------- 上下文 ----------
 // 每个人机每步都要一份“当前局面”。方法放在类上共用，不为每一份重新生成一遍函数
 class Context{
  constructor(u,t,dt){this.u=u;this.t=t;this.b=brain(u);this.k=level(u);this.d=dist(u,t);this.dt=dt;this.T=now();this.mine=u.hp/Math.max(1,u.maxHp);this.hp=t.hp/Math.max(1,t.maxHp);this.mana=u.maxMana?(u.mp||0)/u.maxMana:1;this.isHero=hero(t);this.taken=taken(u)}
  on(i){let u=this.u;return u.skillRanks[i]>0&&cdOf(u,i)<=1e-6&&canPay(u,i)}
  rangeOf(i){return this.u.skills[i].range}
  cast(i,p){let{u,t,b,T}=this;if(T<b.next&&!this.free)return false;if(!env.cast(u,i,p??t))return false;b.next=T+this.k.gap;b.last[i]=T;b.castAt=T;b.hold[i]=0;return true}
  lead(o){return lead(this.u,this.t,o)}
  sure(o){return sure(this.u,this.t,o)}
  // 技能把握不够时先等机会（对方普攻、放技能、被控），等得越久要求越低
  good(i,o,want=.62){let{b,T,k}=this,s=this.sure(o);if(!b.hold[i])b.hold[i]=T;let need=Math.max(.24,want-(T-b.hold[i])*.13)*(k.r>=4?1:.5);return s>=need}
  dmg(i){return dmg(this.u,i,this.t)}
  lethal(list,extra=0){let n=0;for(let i of list)n+=this.on(i)?dmg(this.u,i,this.t):0;return n+extra>=ehp(this.t)}
  foes(r,p=this.u){return near(p,r,this.u.team)}
  pals(r,p=this.u){return mates(p,r,this.u.team)}
  mobs(r,p=this.u){return mobs(p,r,this.u.team)}
  away(r=260){let{u,t}=this,base=env.base(u),a=this.isHero?ang(t,u):ang(u,base),h=ang(u,base);a=Math.abs(wrap(a-h))>2?h:a+wrap(h-a)*.35;return{x:u.x+Math.cos(a)*r,y:u.y+Math.sin(a)*r}}
  toward(r,p=this.t){let u=this.u,a=ang(u,p);return{x:u.x+Math.cos(a)*r,y:u.y+Math.sin(a)*r,target:p}}
  safe(p){return !env.towerAt(this.u,p)||!!this.u.aiDive}
 }
 function context(u,t,dt){let c=new Context(u,t,dt),{b,d,T}=c;
  c.range=m.attackRange(u)+(t.radius||15);c.inAA=d<=c.range;c.melee=m.isMelee(u);c.tMelee=c.isHero&&m.isMelee(t);
  c.after=T-b.aaAt<.32&&u.attackCd>.1;/* 刚打出一次普攻：接重置普攻或取消后摇的技能 */
  c.weave=!c.inAA||u.attackCd>.12||!attackReady(u,t);/* 普攻好了就先普攻 */
  c.lock=locked(t);
  c.stance=c.isHero?stance(c):'fight';c.go=c.stance==='fight'||c.stance==='kill';return c}
 function attackReady(u,t){if(u.pendingAttack||u.castWindup>0||u.castRecovery>0||u.spin>0)return false;let z=u.v11State;if(u.hero==='zarya'&&(z?.reloadUntil||(z?.ammo??99)<(PR('zarya').P.aa_ammo_cost||0)||z?.laser))return false;if(u.hero==='ana'&&(z?.reloadUntil||z?.ammo<=0))return false;if(u.hero==='genji'&&u.genjiState&&!m.genji?.blade?.(u)&&(u.genjiState.reloadUntil>now()||u.genjiState.ammo<3))return false;if(u.hero==='cassidy'&&(u.cassidyState?.reloadUntil||u.cassidyState?.dead||u.cassidyState?.fan))return false;if(u.hero==='tracer'&&u.tracerState?.reloadUntil)return false;return u.attackCd<=.02}

 // ---------- 每个英雄的连招 ----------
 // combo：对英雄；farm：清兵/打野允许使用的技能 {i: 最少命中数}；def：躲不掉时的保命手段；gap：贴近/保持的距离
 const H={};
 const LoL=C.heroes;
 H.ashe={farm:{1:3},gap:.92,
  combo(c){let{u,t}=c;
   if(c.on(0)&&(u.focusStacks||0)>=(u.skills[0].requiredFocus||4)&&c.inAA&&(c.after||u.attackCd>.1))return c.cast(0,u);
   if(c.on(3)&&c.lock<.3&&!blockers(u,t,rg(70),{heroesOnly:true})){let o={speed:1100,delay:.25,r:rg(84)},peel=c.d<240&&c.tMelee&&c.mine<.5;if(peel||c.d>280&&c.d<1500&&(c.lethal([1,3],aaDps(u,t)*2)||c.go&&c.hp<.6||c.pals(900,t).length>1&&c.hp<.8)&&c.good(3,o,.55))return c.cast(3,c.lead(o))}
   if(c.on(1)&&c.d<=rg(760)&&c.weave&&(c.d>c.range||c.after||c.stance==='flee'||c.d<230)&&(c.mana>.3||c.hp<.4))return c.cast(1,c.lead({speed:rg(1300),delay:.25}));return false}};
 H.garen={farm:{2:2},gap:.55,
  combo(c){let{u,t}=c,r=c.dmg(3);
   if(u.spin>0){if(c.on(3)&&r>=ehp(t)&&c.d<=u.skills[3].range+(t.radius||22)){c.cast(2,u)}return true}
   if(c.on(3)&&r>=ehp(t)&&c.d<=u.skills[3].range+(t.radius||22))return c.cast(3,t);
   if(c.on(0)&&!(u.empowered>0)&&(c.inAA?c.after:c.d<620&&c.go))return c.cast(0,u); // Q：追人加速，贴身时当重置普攻
   if(c.on(2)&&c.d<=rg(185)&&!(u.empowered>0)&&c.weave)return c.cast(2,u);           // 沉默打出去之后再转
   if(c.on(1)&&c.d<420&&c.taken>.06)return c.cast(1,u);return false},
  def(c,h){return c.on(1)&&(h.big||h.cc||c.taken>.08)&&c.cast(1,c.u)},
  flee(c){return c.on(0)?c.cast(0,c.u):c.on(1)&&c.taken>.04&&c.cast(1,c.u)}};
 H.lux={farm:{2:3},gap:.9,
  combo(c){let{u,t}=c,own=(m.areas?.()||[]).find(a=>a.source===u&&a.kind==='luxE');
   if(own&&now()>=c.b.next){let inIt=dist(own,t)<=own.radius+(t.radius||22)*.5,v=vel(t),f={x:t.x+v.vx*.2,y:t.y+v.vy*.2};if(inIt&&(dist(own,f)>own.radius-10||c.lock>0||c.lethal([2])||u.pendingCast?.i===3))return c.cast(2,u)}
   if(u.pendingCast)return false;
   if(c.on(3)){let ks=units().filter(v=>hero(v)&&v.team!==u.team&&alive(v)&&dist(u,v)<rg(2100)&&env.sees(u,v)&&dmg(u,3,v)>=ehp(v)&&sure(u,v,{delay:1,r:rg(65)})>=(c.k.r>4?.34:.1))[0];if(ks)return c.cast(3,lead(u,ks,{delay:1}));if(c.lock>=.85&&(c.hp<.65||c.lethal([2,3],aaDps(u,t)))&&!c.on(2))return c.cast(3,t)} // 定住 → E → R
   if(c.on(2)&&!own&&c.d<=rg(700)){if(c.lock>.3)return c.cast(2,t);if((!c.on(0)||c.mana>.6)&&c.mana>.35&&c.good(2,{speed:rg(780),delay:.25,r:rg(190)},.6))return c.cast(2,c.lead({speed:rg(780),delay:.25}))}
   if(c.on(0)&&c.lock<.2&&c.d<=rg(780)&&blockers(u,t,rg(46))<2&&c.good(0,{speed:rg(780),delay:.25,r:rg(45)},.6))return c.cast(0,c.lead({speed:rg(780),delay:.25}));
   if(c.on(1)&&(c.taken>.05||c.stance==='flee'))return c.cast(1,c.pals(700).filter(v=>v!==u).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]||t);return false},
  def(c,h){return c.on(1)&&(h.big||h.skill)&&c.cast(1,c.u)}};
 H.zero={farm:{1:4},last:0,gap:.92,
  combo(c){let{u,t}=c,mark=!!m.zeroCombo?.(u,t),mine=(m.areas?.()||[]).find(a=>a.source===u&&a.kind==='zeroW'),soon=mine&&dist(mine,t)<mine.radius+40;
   if(c.on(3)&&(mark||!c.on(1))&&!soon){let n=c.foes(620);if(n.includes(t)&&(c.lethal([0,3],aaDps(u,t))||n.length>1&&(mark||c.pals(900).length>1)||c.stance==='kill'))return c.cast(3,u)}
   if(c.on(1)&&c.d<=590){let o={delay:.8,r:130};if(c.lock>.5||c.good(1,o,.62))return c.cast(1,c.lead(o))}
   if(c.on(0)&&c.d<=475+20&&!soon&&c.weave&&(mark||c.mana>.25||c.lethal([0])))return c.cast(0,t);           // 被标记时先打 1.25 倍 Q
   return false},
  def(c,h){return c.on(2)&&(h.big||h.cc&&c.mine<.6||c.mine<.3)&&h.t>.2&&h.t<.5&&c.cast(2,c.u)},
  flee(c){return c.on(2)&&c.taken>.05&&c.cast(2,c.u)}};
 H.yasuo={gap:.6,
  combo(c){let{u,t}=c,z=u.championState||{},T=now(),third=(z.qStacks||0)>=PR('yasuo').Q.stack_cap,dash=u.displacement?.abilityId===2&&u.displacement.type==='DASH',free=v=>!(((z.eTargets||{})[v.id]||0)>T);
   if(c.on(3)){let up=near(u,rg(900),u.team).filter(v=>v.airborne>0).sort((a,b)=>a.hp-b.hp)[0];if(up&&(c.go||c.foes(300,up).filter(v=>v.airborne>0).length>1||dmg(u,3,up)>=ehp(up))&&(!env.towerAt(u,up)||dmg(u,3,up)+aaDps(u,up)*1.5>=ehp(up)))return c.cast(3,up)}
   if(dash){let D=u.displacement,to=D.to||D.end||{x:D.x??u.x,y:D.y??u.y};if(c.on(0)&&dist(to,t)<=(u.skills[0].eqRadius||140)+(t.radius||22)*.5){c.free=true;return c.cast(0,t)}return false} // E 途中接环斩（两层时环斩击飞）
   if(c.go&&c.on(2)&&c.d<=u.skills[2].range+(t.radius||22)&&free(t)){let a=ang(u,t),land={x:u.x+Math.cos(a)*u.skills[2].range,y:u.y+Math.sin(a)*u.skills[2].range};if(c.safe(land)&&(third&&cdOf(u,0)<.25||c.d>c.range+20||c.after&&c.on(0)||c.lethal([2])))return c.cast(2,t)}
   if(c.go&&c.on(2)&&c.d>c.range+90){let best=null;for(let v of units()){if(v.team===u.team||!['minion','monster','hero'].includes(v.type)||!alive(v)||v.untargetable>0||v===t||!free(v)||dist(u,v)>u.skills[2].range+(v.radius||15))continue;let a=ang(u,v),p={x:u.x+Math.cos(a)*u.skills[2].range,y:u.y+Math.sin(a)*u.skills[2].range},left=dist(p,t);if(left<c.d-90&&c.safe(p)&&(!best||left<best.left))best={v,left}}if(best)return c.cast(2,best.v)} // 踩兵接近
   if(c.on(0)){if(third){let o={speed:rg(780),delay:.3,r:rg(58)};if(c.d<=rg(700)&&!(c.go&&c.on(2)&&free(t)&&c.d<rg(300))&&c.good(0,o,.55))return c.cast(0,c.lead(o))}else if(c.d<=rg(285)+(t.radius||22)*.5&&c.weave)return c.cast(0,c.lead({delay:.25}))}
   if(!third&&c.on(0)&&c.d>rg(330)){let mob=c.mobs(rg(270))[0];if(mob)return c.cast(0,mob)}                    // 用小兵攒旋风
   return false},
  farmAct(c){let{u,t}=c;if(c.on(0)&&c.d<=rg(280)&&(u.championState?.qStacks||0)<2)return c.cast(0,t);let e=u.championState?.eTargets||{};return c.on(2)&&t.type==='minion'&&dmg(u,2,t)>=t.hp&&!((e[t.id]||0)>now())&&c.d<=rg(300)&&!env.towerAt(u,c.toward(rg(300)))&&near(u,900,u.team).length===0&&c.cast(2,t)},
  def(c,h){return c.on(1)&&h.blockable&&(h.skill||c.mine<.35)&&h.t>.05&&c.cast(1,h.src)}};
 H.masteryi={farm:{},gap:.6,
  combo(c){let{u,t}=c,z=u.championState||{};
   if(z.alpha)return c.on(2)?(c.free=true,c.cast(2,u)):false;
   if(z.meditate){let fast=c.b.reset&&now()-c.b.reset<.5;if(fast||c.mine>.92||now()-z.meditate.start>1.2&&c.taken<.02||c.lethal([],aaDps(u,t)*1.2)){c.b.reset=0;return false}c.b.keep=now()+.1;return true}
   if(c.on(3)&&c.go&&c.d<620&&c.hp>.08)return c.cast(3,u);
   if(c.on(2)&&c.inAA)return c.cast(2,u);
   if(c.on(0)&&c.d<=u.skills[0].range+(t.radius||22)&&(c.lethal([0],aaDps(u,t))||c.go&&c.d>c.range+70||c.mine<.35&&c.taken>.08))return c.cast(0,t);
   if(c.on(1)&&c.mine<.42&&c.taken>.06&&!c.on(0)&&c.stance!=='kill')return c.cast(1,u);
   if(c.on(1)&&c.k.trick&&c.after&&c.inAA&&c.mine>.55&&c.go&&c.mana>.45){c.b.reset=now();return c.cast(1,u)}      // W 取消后摇重置普攻
   return false},
  def(c,h){let q=c.on(0)&&(c.d<=c.u.skills[0].range+20?c.t:c.mobs(c.u.skills[0].range)[0]);return(h.big||h.cc)&&(q&&h.t<.35?c.cast(0,q):c.on(1)&&h.big&&h.t<.3&&c.cast(1,c.u))}};
 H.khazix={farm:{1:2},gap:.7,
  combo(c){let{u,t}=c,iso=!!m.isolated?.(t,u),z=u.championState||{},q=u.skills[0].range+(t.radius||22),kill=c.lethal([0,1,2],dmg(u,0,t)*(iso?1.1:0)+aaDps(u,t)*1.4);
   if(z.leap)return c.on(0)&&c.d<=q?(c.free=true,c.cast(0,t)):false;                              // 跃击途中出 Q
   if(c.on(0)&&c.d<=q&&c.weave)return c.cast(0,t);
   if(c.on(1)&&c.d<=rg(640)&&!u.invisible&&blockers(u,t,rg(46))===0&&(c.d<200?c.after||!c.inAA:c.good(1,{speed:rg(1105),delay:.25,r:rg(45)},.6)))return c.cast(1,c.lead({speed:rg(1105),delay:.25}));
   if(c.on(2)&&c.d>q&&c.d<=u.skills[2].range+90&&c.go&&(kill||iso&&(c.hp<.75||c.b.adv>1)||c.hp<.35)&&c.safe(t))return c.cast(2,c.lead({delay:.35}));
   if(c.on(3)&&!(u.invisible>0)&&c.go&&(kill&&c.d>q&&c.d<800&&!c.on(2)||c.d<260&&!c.on(0)&&cdOf(u,0)>1&&(iso||c.taken>.08)))return c.cast(3,u); // Q 冷却时隐身，刷新被动再出手
   return false},
  def(c,h){return c.on(3)&&!(c.u.invisible>0)&&c.mine<.4&&h.big&&c.cast(3,c.u)},
  flee(c){return c.on(2)&&c.taken>.04?c.cast(2,c.away(c.u.skills[2].range)):c.on(3)&&!(c.u.invisible>0)&&c.cast(3,c.u)}};
 H.sett={farm:{2:3},gap:.65,
  combo(c){let{u,t}=c,z=u.championState||{},grit=z.grit||0,cap=u.maxHp*(PR('sett').W.grit_cap_hp_pct||.5),punch=PR('sett').Q;
   if(z.slam)return true;
   if(c.on(1)&&c.d<=rg(400)){let raw=dmg(u,1,t)+grit*.2*bonusAD(u)/100,firm=c.lock>=.45||c.lock<=0&&c.d<150&&t.slow>0,ready=grit>=cap*.55||c.mine<.4&&grit>=cap*.25||raw>=ehp(t);if(ready&&(firm||c.mine<.32||raw>=ehp(t)&&c.d<rg(260)||grit>=cap*.92&&c.d<rg(240)))return c.cast(1,c.lead({delay:.75}))} // 豪意攒够、对方被晕时用中线命中
   if(c.on(3)&&c.d<=u.skills[3].range+(t.radius||22)){let many=c.foes(rg(420),c.toward(rg(390))).length;if(c.lethal([1,3],aaDps(u,t))||c.go&&(c.hp<.5||many>1))return c.cast(3,many>1?c.foes(u.skills[3].range).sort((a,b)=>b.maxHp-a.maxHp)[0]||t:t)}
   if(c.on(2)&&c.d<=rg(290)+(t.radius||22)*.5&&c.weave){let a=ang(u,t),back=units().some(v=>v!==t&&v.team!==u.team&&alive(v)&&['hero','minion','monster'].includes(v.type)&&dist(u,v)<rg(290)&&Math.abs(wrap(ang(u,v)-a))>2.2);if(back||c.d>c.range+15||c.after)return c.cast(2,c.lead({delay:.25}))} // 身后有兵就能两侧夹晕
   if(c.on(0)&&!(z.qAttacks>0)&&(c.inAA?c.after:c.go&&c.d<520))return c.cast(0,u);return false},
  def(c,h){let z=c.u.championState||{};return c.on(1)&&h.big&&(z.grit||0)>c.u.maxHp*.15&&c.d<rg(420)&&c.cast(1,c.t)}};
 H.genji={farm:{0:3},gap:.88,want:c=>m.genji.blade(c.u)?150:c.on(0)&&(c.stance==='kill'||c.go&&!c.tMelee&&c.mine>.5)?165:0, // 贴脸时 Q 的飞镖全中
 
  combo(c){let{u,t}=c,z=m.genji.state(u),blade=m.genji.blade(u);
   if(z.deflectUntil>now()||z.dash)return false;
   if(blade){if(c.on(2)&&c.d>230&&c.d<=560&&c.safe(t))return c.cast(2,c.lead({speed:1400,delay:.1}));return false}               // 拔刀：砍不到就冲过去继续砍
   if(c.on(3)&&c.d<430&&c.go&&(c.hp<.72&&ehp(t)<dmg(u,3,t)*1.9+dmg(u,2,t)||c.foes(600).length>1))return c.cast(3,u);
   if(c.on(2)&&c.d<=375&&(c.lethal([2])||c.lethal([0,2],aaDps(u,t)*.8)||c.hp<.28)&&c.safe(t))return c.cast(2,c.lead({speed:1400,delay:.1})); // E 留着收割，击杀后会刷新
   if(c.on(2)&&c.stance==='kill'&&c.d>375&&c.d<640&&c.safe(t))return c.cast(2,c.toward(375));
   if(c.on(0)&&c.d<=450&&(z.ammo>=3||z.reloadUntil>now())&&c.weave&&(c.d<210||c.lethal([0])||c.sure({speed:1000,delay:.15,r:30})>.4))return c.cast(0,c.lead({speed:1000,delay:.15}));return false},
  def(c,h){return c.on(1)&&(h.blockable&&(h.skill||c.mine<.4||c.taken>.08)||h.kind==='homing'&&h.big)&&h.t<.55&&c.cast(1,h.src)},
  flee(c){return c.on(2)&&c.d<430?c.cast(2,c.away(375)):c.on(1)&&c.taken>.05&&c.cast(1,c.t)}};
 H.darius={farm:{0:3},gap:.6,
  combo(c){let{u,t}=c,b=t.dariusBleed?.[u.id],n=b&&b.until>now()?b.stacks||0:0,r=dmg(u,3,t)*(1+(PR('darius').R.bonus_per_bleed_stack||.2)*Math.min(5,n));
   if(u.pendingCast?.i===0)return c.on(1)&&c.inAA&&(c.free=true,c.cast(1,u));
   if(c.on(3)&&c.d<=u.skills[3].range+(t.radius||22)&&r>=ehp(t))return c.cast(3,t);
   if(c.on(2)&&c.d>c.range+10&&c.d<=rg(330)&&c.go&&c.good(2,{delay:.25,r:rg(80)},.5))return c.cast(2,c.lead({delay:.25}));
   if(c.on(1)&&c.after&&!(u.v9State?.wUntil>now()))return c.cast(1,u);
   if(c.on(0)&&c.d<=rg(330)&&c.weave&&!(u.v9State?.wUntil>now()&&c.inAA)&&(c.d>120||c.mine<.7||!c.on(1)))return c.cast(0,u);return false},
  move(c){if(c.u.pendingCast?.i!==0)return null;let a=ang(c.t,c.u),v=vel(c.t),k=.25;return{x:c.t.x+v.vx*k+Math.cos(a)*rg(225),y:c.t.y+v.vy*k+Math.sin(a)*rg(225)}}}; // Q 蓄力时走到斧刃距离
 H.illaoi={farm:{0:3},gap:.7,
  combo(c){let{u,t}=c,z=u.v9State||{},sp=z.spirit&&alive(z.spirit)?z.spirit:null,near1=c.foes(rg(325));
   if(c.on(3)&&near1.length&&c.go&&(near1.length+(sp&&dist(u,sp)<rg(325)?1:0)>1||c.hp<.7||c.mine<.6))return c.cast(3,u);
   if(c.on(2)&&!sp&&c.d<=rg(600)&&blockers(u,t,rg(34))===0&&c.good(2,{speed:rg(1235),delay:.25,r:rg(33)},.6))return c.cast(2,c.lead({speed:rg(1235),delay:.25}));
   if(c.on(1)&&!(z.wUntil>now())&&(c.inAA?c.after:c.d<=rg(245)))return c.cast(1,u);
   let aim=sp&&dist(u,sp)<=rg(520)&&(c.d>rg(520)||c.sure({delay:.75,r:rg(65)})<.35)?sp:t;if(c.on(0)&&dist(u,aim)<=rg(520)&&c.weave&&(aim===sp||c.good(0,{delay:.75,r:rg(65)},.5)))return c.cast(0,aim===sp?sp:c.lead({delay:.75}));return false},
  pick(c){let sp=c.u.v9State?.spirit;return sp&&alive(sp)&&c.d>c.range&&dist(c.u,sp)<=m.attackRange(c.u)+20?sp:null}};
 H.ana={gap:.92,
  combo(c){let{u,t}=c,hurt=c.pals(520).filter(v=>v!==u&&v.hp<v.maxHp*.9).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0],low=hurt?hurt.hp/hurt.maxHp:1;
   if(c.on(1)&&c.isHero&&c.lock<.2&&c.d<=480&&blockers(u,t,24)===0){let diving=c.tMelee&&c.d<240,o={speed:1000,delay:.5,r:20};if(diving&&c.sure(o)>.3||t.castWindup>.3||c.good(1,o,.6))return c.cast(1,c.lead(o))}
   if(c.on(2)){if(low<.62||hurt&&c.mine<.5)return c.cast(2,hurt);if(c.mine<.45&&c.taken>.03)return c.cast(2,u);if(c.isHero&&c.d<=480&&c.hp<.6&&c.pals(700,t).length>1&&c.good(2,{speed:950,delay:.2,r:165},.6))return c.cast(2,c.lead({speed:950,delay:.2}))} // 禁疗收割
   if(c.on(3)){let best=c.pals(470).filter(v=>v!==u&&near(v,520,u.team).length).sort((a,b)=>(b.attack+b.ap)*(b.hp/b.maxHp)-(a.attack+a.ap)*(a.hp/a.maxHp))[0]||c.pals(470).filter(v=>v!==u&&v.hp<v.maxHp*.35&&taken(v)>.05)[0];if(best&&c.isHero)return c.cast(3,best)}
   if(c.on(0)&&u.attackCd<.3&&(c.d<=c.range+35||low<.85)&&!(u.v11State?.scoped>0))return c.cast(0,u);return false},
  pick(c){let hurt=c.pals(m.attackRange(c.u)+15).filter(v=>v!==c.u&&v.hp<v.maxHp*.82).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];return hurt&&!(c.stance==='kill'&&c.inAA)?hurt:null},
  def(c,h){return false}};
 H.dva={farm:{0:3},gap:.62,
  combo(c){let{u,t}=c,z=u.v11State||{};
   if(z.form==='pilot'){if((z.charge||0)>=PR('dva').P.charge_max&&!z.callUntil&&(c.d>260||c.lock>.8||c.mine<.5))return c.cast(3,u);return!!z.callUntil}
   if(z.boost){let T=now();if(c.d<150&&T-z.boost.started>=PR('dva').E.minimum_duration&&c.stance!=='flee'&&now()>=c.b.next)c.cast(2,u);if(c.on(0)&&c.d<420)return c.cast(0,t);if(c.on(3)&&c.foes(420).length>1&&c.go){c.free=true;return c.cast(3,u)}return false}
   if(c.on(3)&&(c.mine<.24&&c.taken>.04||c.go&&c.foes(430).length>1&&(c.lock>.6||c.foes(430).some(v=>v.hp<v.maxHp*.5))))return c.cast(3,u);          // 快被打爆时抛机甲脱身
   if(c.on(0)&&c.d<=430)return c.cast(0,c.lead({speed:1250}));
   if(c.on(2)&&c.go&&c.d>330&&c.d<1000&&c.safe(t))return c.cast(2,c.lead({speed:400}));return false},
  tick(c,list){let{u,b}=c,z=u.v11State;if(!z||z.form==='pilot')return;let need=list.filter(h=>h.blockable&&(h.skill||h.kind==='homing'&&h.src?.type==='hero')&&h.t<.7);
   if(z.matrix){if(need.length)b.matrixAt=now();else if(now()-(b.matrixAt||0)>.35)env.cast(u,1,c.t)}else if(need.some(h=>h.skill||h.big)&&z.matrixEnergy>=PR('dva').W.open_minimum&&c.on(1)&&!u.castWindup){b.matrixAt=now();env.cast(u,1,need[0].src)}}, // 有弹道飞来才开矩阵，没了就关
  flee(c){return c.on(2)&&!c.u.v11State?.boost&&c.cast(2,c.away(1000))}};
 H.zarya={farm:{0:2},gap:.9,want:c=>c.go&&c.isHero?(c.tMelee&&c.mine<.5?380:335):0,       // 激光射程 400，平时就站在激光够得到的位置
 
  combo(c){let{u,t}=c,z=m.zarya?.state?.(u)||u.v11State||{},laser=!!z.laser,stop=()=>{if(laser)m.zarya?.stopLaser?.(u);return true},cost=PR('zarya').P.aa_ammo_cost||25;
   let ally=c.pals(475).filter(v=>v!==u&&(taken(v)>.05||v.hp<v.maxHp*.55&&near(v,520,u.team).length)).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0],hurt=ally||c.pals(475).find(v=>v!==u&&v.hp<v.maxHp*.3);
   if(c.on(1)&&(c.taken>.045||c.stance==='flee'&&c.d<500)&&stop())return c.cast(1,u);
   if(c.on(2)&&hurt&&stop())return c.cast(2,hurt);
   if(c.on(3)&&c.isHero&&c.d<=520){let o={speed:1000,delay:.25,r:250},n=c.foes(270,t).length;if((n>1||c.go&&(c.hp<.55||c.lethal([0,3],aaDps(u,t)*2))&&(z.energy>30||c.pals(900).length>1))&&c.good(3,o,.6)&&stop())return c.cast(3,c.lead(o))} // 重力弹后面接激光
   if(laser)return false;
   if(c.on(0)&&c.d<=400&&!z.reloadUntil&&(z.ammo||0)>12&&(u.attackCd>.15||(z.ammo||0)<cost||c.d<372))return c.cast(0,t);return false},
  tick(c){let z=c.u.v11State;if(z?.laser&&c.isHero&&c.d>470)m.zarya?.stopLaser?.(c.u)},
  def(c,h){if(!c.on(1)||!(h.skill||c.taken>.03)||h.t>.6)return false;if(c.u.v11State?.laser)m.zarya?.stopLaser?.(c.u);return c.cast(1,c.u)}};
 H.dio={farm:{1:3,0:3},gap:.62,
  combo(c){let{u,t}=c,stop=m.temporal.active(u),q=!!u.dioState?.q;
   if(q)return false;
   if(stop){if(c.on(0)&&c.d<=230)return c.cast(0,t);if(c.on(1)&&c.d<=380)return c.cast(1,t);return false}               // 时停里：Q → 飞刀 → 普攻，等时间到结算
   if(c.on(3)&&c.go&&c.d<=400&&(c.on(0)||c.on(1))&&(c.hp<.75||c.foes(170,t).length>1)&&u.energy>=135&&c.good(3,{delay:.35,r:150},.55))return c.cast(3,c.lead({delay:.35}));
   if(c.on(2)&&c.go&&c.d>c.range+90&&c.d<=480&&(c.on(0)||c.on(3))&&c.safe(t)){let v=vel(t),a=Math.hypot(v.vx,v.vy)>40?Math.atan2(v.vy,v.vx):ang(u,t);return c.cast(2,{x:t.x+Math.cos(a)*70,y:t.y+Math.sin(a)*70})}                                // 瞬移到对方退路上
   if(c.on(1)&&c.d<=380&&c.weave&&(c.lock>.4||c.good(1,{delay:1,r:150},.6)))return c.cast(1,c.lead({delay:.9}));
   if(c.on(0)&&c.d<=225&&c.weave)return c.cast(0,c.lead({delay:.3}));return false},
  def(c,h){return c.on(2)&&(h.big||c.mine<.3)&&h.t>.2&&c.cast(2,c.away(350))},
  flee(c){return c.on(2)&&c.cast(2,c.away(350))}};
 H.longsword_hunter={gap:.75,
  combo(c){let{u,t}=c,L=m.longsword,s=L.state(u),a=s.action,Q=PR('longsword_hunter').Q,T=now(),stage=s.followUntil>=T&&s.followUntil>0?5:(s.comboUntil>=T?s.combo:1)||1,reach=Q.stage_range[stage-1],free=(i,p)=>{c.free=true;return c.cast(i,p)};
   if(a?.kind==='W_SLOW_DESCENDING')return s.level>=1&&c.d<260&&free(0,t);
   if(s.releaseOrigin==='HELM_LANDING'&&s.releaseUntil>=T&&s.releaseUntil>0&&!a&&s.level>=1&&c.d<430)return free(3,t);                          // 兜割落地接解放斩
   if(L.inStance(u)){let hit=c.list?.some(h=>h.t<.18)||t.pendingAttack&&t.pendingAttack.target===u&&t.pendingAttack.remaining<.16;if(T>=a.readyAt){if(hit)return free(3,t);if(T-a.readyAt>1.1&&c.d<240)return env.attack(u,t);if(T-a.readyAt>1.6)return free(3,t)}return true} // 架势：等对方出手那一下再拔刀
   if(a)return false;
   if(s.followUntil>=T&&s.followUntil>0&&c.d<=reach+20)return free(0,t);
   let coming=t.pendingAttack?.target===u&&t.pendingAttack.remaining<.3||c.list?.some(h=>h.t<.35);
   if(c.on(2)&&coming&&c.d<300&&(c.k.trick||c.taken>.05))return free(2,t);                             // 见切躲开伤害再回砍
   if(c.on(3)&&coming&&c.d<330&&c.stance!=='flee'&&!c.on(2))return free(3,t);
   if(c.on(1)&&c.go&&c.d<=340&&(s.level>=1&&(t.slow>0||c.lock>0||c.hp<.6)||c.d>c.range+60||c.lethal([1])))return c.cast(1,c.lead({delay:.25}));
   if(c.on(0)&&s.gauge>=(Q.stage_gauge_cost[stage-1]||0)&&c.d<=reach*.95&&(stage>1||s.gauge>=62||!c.inAA||c.after))return c.cast(0,c.lead({delay:.15}));return false}, // 攒够一整套再起手，中途不断连
  flee(c){return c.on(1)?c.cast(1,c.away(235)):c.on(2)&&c.taken>.04&&c.cast(2,c.t)}};
 H.herrscher_of_the_void={farm:{1:3},gap:.92,
  combo(c){let{u,t}=c,s=m.hov.state(u);if(s.judgement)return true;
   if(s.mode&&(s.energy<8||c.d>c.range+260&&!c.lock))return c.cast(0,u);
   if(c.on(1)&&c.d<=490&&(c.lock>.3||c.good(1,{delay:.25,r:140},.6)))return c.cast(1,c.lead({delay:.25}));
   let caged=s.areas.some(a=>a.kind==='cage'&&dist(a,t)<a.radius);if(c.on(3)&&c.d<=600&&c.d>130&&(c.foes(330,t).length>1||(caged||c.lock>.8||t.slow>0)&&(c.hp<.7||c.stance==='kill')))return c.cast(3,t); // 牢笼困住再开审判
   if(c.on(0)&&!s.mode&&s.energy>=45&&c.d<=c.range+20)return c.cast(0,t);
   if(c.on(2)&&c.stance==='kill'&&c.d>c.range+30&&c.d<620&&c.safe(t))return c.cast(2,c.toward(275));return false},
  def(c,h){return c.on(2)&&(h.big||h.cc)&&h.t>.2&&c.cast(2,c.away(275))},
  flee(c){return c.on(2)&&c.d<380&&c.cast(2,c.away(275))}};
 H.xuefeng={gap:.72,
  combo(c){let{u,t}=c,s=m.xuefeng.state(u),pay=i=>m.healthCosts.canPay(u,m.xuefeng.cost(u,i).amount,m.xuefeng.cost(u,i).minimum);if(s.action)return true;
   if(c.on(3)&&c.d<=u.skills[3].range+(t.radius||22)&&(c.hp<.6||c.mine<.5&&c.d<330||c.stance==='kill'||c.go&&c.lethal([0,3],aaDps(u,t)*3)||c.go&&c.d>250&&(vel(t).vx*(t.x-u.x)+vel(t).vy*(t.y-u.y))/(c.d||1)>120)&&pay(3))return c.cast(3,t);                 // R 期间不可选中，也用来反打
   if(c.on(0)&&c.d<=290&&c.weave&&c.stance!=='flee'&&(c.sure({delay:.25,r:85})>.35||c.d<190)&&pay(0))return c.cast(0,c.lead({delay:.2}));
   if(s.eActive){if(c.inAA&&!(t.speed>u.speed)||c.mine<.18)return c.cast(2,u)}else if(c.on(2)&&c.d>c.range+60&&c.d<800&&(c.go||c.stance==='flee')&&c.mine>.25&&pay(2))return c.cast(2,u);
   if(c.on(1)&&c.mine<.6&&!c.inAA&&(c.d>330||c.stance==='flee')&&!c.on(0))return c.cast(1,u);return false},
  move(c){if(!c.go||c.d>420)return null;let v=m.xuefeng.state(c.u).vitals?.get?.(c.t.id);if(!v?.active)return null;let[dx,dy]=[[0,-1],[1,0],[0,1],[-1,0]][v.direction]||[0,0],r=Math.min(c.range*.75,130);return{x:c.t.x+dx*r,y:c.t.y+dy*r}}, // 绕到弱点那一侧
  flee(c){return c.on(1)&&c.d>260&&c.cast(1,c.u)}};
 H.anvil={farm:{2:3},gap:.65,
  combo(c){let{u,t}=c,A=m.anvil,s=A.state(u),q=A.params.Q;
   if(s.flight){u.dest={x:t.x+vel(t).vx*.4,y:t.y+vel(t).vy*.4};if(!s.flight.descending&&(c.sure({delay:.6,r:200})>=.8&&c.d<130||now()-s.flight.start>2))A.attackLand(u);return true}
   if(s.leap||s.dash)return true;
   if(s.charging){let a=ang(u,t),ratio=A.chargeRatio(u),reach=q.dash_range*Math.max(q.min_charge_ratio,ratio),push=q.min_knockback+(q.knockback-q.min_knockback)*ratio,wall=wallBehind(t,a,push);if(c.d<=reach*.95&&(wall||ratio>=(s.botCharge||.6))||ratio>=1||c.d>q.dash_range*1.2){c.free=true;return c.cast(0,c.lead({delay:.2}))}return true} // 目标身后有墙时按能撞墙的蓄力松手
   let landing=c.list?.some(h=>h.t<.5)||t.pendingAttack?.target===u;
   if(c.on(1)&&c.d<520&&landing&&!c.on(0)&&u.energy>=A.costOf(u,1))return c.cast(1,t);                      // 格挡来换强化 Q
   if(c.on(3)&&c.go&&c.d<=480&&(c.hp<.55||c.foes(400,t).length>1)&&u.energy>=100)return c.cast(3,u);
   if(c.on(2)&&c.d<=510&&u.energy>=A.costOf(u,2)&&c.go&&c.good(2,{delay:.45,r:170},.5))return c.cast(2,c.lead({delay:.4}));
   if(c.on(0)&&c.d<=q.dash_range*.95&&c.weave&&u.energy>=A.costOf(u,0)){let a=ang(u,t),wall=wallBehind(t,a,q.knockback);s.botCharge=wall?clamp((wall-q.min_knockback)/(q.knockback-q.min_knockback)+.08,.15,1):clamp(c.d/q.dash_range+.1,.25,.7);if(m.anvil.qEmpowered(u)){c.free=true;s.botCharge=.2}if(A.beginCharge(u)){c.b.next=c.T+c.k.gap;return true}}
   return false}};
 // 大剑侠：蓄力时跟着目标转剑，按目标能走多远决定蓄几级；看准对方出手用相杀或完美格挡接，来不及就用铁山靠扛着跳到下一刀；伤口攒够或对方跑不掉才交大招
 const GS={
  // 最近一下会打到自己的攻击：t 还有多久，src 谁打的，front 是不是从剑的正面来
  incoming(c){let{u}=c,best=null,see=(t,src,o={})=>{if(src&&(!best||t<best.t))best={t,src,...o}};for(let v of near(u,600,u.team)){let p=v.pendingAttack;if(p?.target===u)see(p.remaining+(m.isMelee(v)?0:Math.max(0,dist(u,v)-20)/(p.profile?.projectileSpeed||1500)),v)}for(let h of c.list||[])if(h.kind==='homing'||inside(h,u.x,u.y,u.radius||22))see(h.t,h.src,{big:h.big||h.cc});return best},
  front(u,src,deg){return Math.abs(wrap(ang(u,src)-(u.angle||0)))<deg*Math.PI/360},
  mana(u,i){return(u.mp??999)>=(PR('great_sword')['QWER'[i]].mana||0)},
  // 出刀的瞬间目标大概在多远
  away(c,time,swing=time){let{u,t}=c,v=vel(t),apart=(v.vx*(t.x-u.x)+v.vy*(t.y-u.y))/(c.d||1),side=Math.abs(-v.vx*(t.y-u.y)+v.vy*(t.x-u.x))/(c.d||1);return{d:c.d+apart*Math.max(0,time-c.lock),side:side*Math.max(0,swing-c.lock)*.6,apart}},
  // time 秒后打得到吗：蓄力时剑会跟着转，只有挥出去之后的 swing 秒里横向走位才躲得开（出手时已经带了提前量，所以打六折）
  hits(c,range,width,time,swing=time){let q=GS.away(c,time,swing);return q.d<=range+(c.t.radius||20)*.6&&q.d>-20&&q.side<=width/2+(c.t.radius||20)*.8}};
 H.great_sword={gap:.95,
  tick(c){let{u,t}=c,G=m.greatsword,s=G.state(u),P=G.params;if(s.charging||s.r||s.offset||s.guard){let hit=s.offset||s.guard?GS.incoming(c):null;G.steer(u,hit?.src||lead(u,t,{delay:s.charging?.stage===3?P.Q3.second_impact*.8:.25,exact:true}))}},
  combo(c){let{u,t}=c,G=m.greatsword,s=G.state(u),P=G.params,T=now(),free=(i,p)=>{c.free=true;return c.cast(i,p??t)},hit=c.isHero?GS.incoming(c):null,trick=c.k.trick;
   if(s.r){// 举剑：目标要走出落点、或者现在落下去就能收掉，就提前落剑
    let g=P.R;if(s.r.phase==='slam'&&T-s.r.slamAt>.12&&GS.hits(c,g.attack_range,g.attack_width,g.impact)){let k=clamp((T-s.r.slamAt)/Math.max(.01,s.r.chargeAt-s.r.slamAt),0,1),power=(s.r.base||0)*(g.slam_ratio[0]+(g.slam_ratio[1]-g.slam_ratio[0])*k)*.85*mit(u,t,'physical');if(power>=ehp(t)||!GS.hits(c,g.attack_range,g.attack_width,s.r.chargeAt-T+g.impact,g.impact)&&!c.lock)free(3)}return true}
   if(s.charging){let ch=s.charging,g=P['Q'+ch.stage],imp=ch.stage===3?P.Q3.second_impact:g.impact,tt=G.times(),e=G.elapsed(ch),l=G.chargeLevel(ch),want=s.botLevel||2,next=l<3?tt[l]-e:1e9,ok=GS.hits(c,g.attack_range,g.attack_width,imp),later=GS.hits(c,g.attack_range,g.attack_width,next+imp,imp);
    if(hit&&!ch.released&&c.d<g.attack_range+120){
     // 贴到起手那一瞬扛下来是精准铁山靠，蓄力等级留着；离出手还早就举剑相杀
     if(trick&&c.on(1)&&hit.t>.16&&hit.t<.5&&hero(hit.src)&&dist(u,hit.src)<430&&!(ok&&l>=2)&&free(1,hit.src))return true;
     if(c.on(2)&&hit.t<(trick?.17:.3)&&!(ok&&l>=want)&&free(2,t))return true}
    if(c.on(3)&&c.isHero&&l>=2&&GS.hits(c,P.R.thrust_range,P.R.thrust_width,P.R.thrust_impact)&&c.lethal([3])&&!c.lethal([0])&&free(3,t))return true;
    if(ch.stage<3&&c.on(2)&&l>=1&&!ok&&!ch.released&&c.d>g.attack_range*.9&&c.d<g.attack_range+95&&c.go&&free(2,t))return true;      // 差一步够不着：顶上去，直接接下一刀
    if(c.d>g.attack_range+130||!ok&&!later&&l>=1&&e>.5||ok&&l>=1&&(l>=want||!later||c.isHero&&dmg(u,0,t)*.5>=ehp(t)||c.stance==='flee')||l>=3&&(ok||e>=tt[2]+P.P.overcharge_time-.12))G.qRelease(u,lead(u,t,{delay:imp,exact:true}));
    return true}
   if(s.offset){// 骗不到相杀、目标又要走远时提前上捞
    if(!s.offset.swung&&!(hit&&hit.t<.45)&&T-s.offset.start>.32&&c.d<=P.W.attack_range&&!GS.hits(c,P.W.attack_range,P.W.attack_width,s.offset.readyAt-T,0))free(1);return true}
   if(s.guard){let e=T-s.guard.start;if(s.guard.perfect){u.angle=ang(u,t);return G.qPress(u)||free(2,t)}
    if(hit&&hit.t<.5)return true;if(e>.22&&c.d<P.E.hit_radius+40&&free(2,t))return true;if(e>.3&&c.on(0)&&c.d<P.Q1.attack_range)return start(1);return true}
   if(s.swing||s.tackle)return true;
   function start(stage){let reach=P['Q'+stage].attack_range,q=GS.away(c,.4);s.botLevel=c.lock>.9||!c.isHero&&c.mobs(200,t).length>2?3:c.lock>.4||q.apart<40&&c.taken<.08&&c.d<reach*.85?(trick&&!hit?3:2):q.apart>90?1:2;if(!c.isHero)s.botLevel=t.hp<900?1:2;u.angle=ang(u,t);return G.qPress(u)}
   if(T<s.crossUntil||T<s.perfectUntil&&c.on(0)&&c.d<P.Q1.attack_range){u.angle=ang(u,t);s.botLevel=2;return G.qPress(u)}
   let stage=s.combo?.nextStage||1,g=P['Q'+stage],reach=g.attack_range,chain=!!s.combo;
   if(hit&&c.go||hit?.big){let src=hit.src,close=hero(src)&&dist(u,src)<P.W.offset_range-20;
    if(c.on(1)&&close&&hit.t>.15&&hit.t<P.W.ready_duration-.02&&(c.d<=260||hit.big)&&(trick||hit.t>.22))return c.cast(1,src);   // 看准对方出手再相杀
    if(c.on(2)&&hit.t<(trick?.18:.32)&&(chain||c.cast(2,src)))return chain?c.cast(2,t):true}
   if(c.on(3)&&c.isHero&&c.go&&GS.hits(c,P.R.thrust_range*.92,P.R.thrust_width*.8,P.R.thrust_impact)){let n=G.wounds(u,t),pals=c.foes(260,t).length;
    if(c.lethal([3])&&!(chain&&c.d<=reach&&c.lethal([0]))||n>=P.P.wound_max&&(c.hp<.62||c.lock>.5||pals>1)||c.lock>.9&&c.hp<.75)return c.cast(3,c.lead({delay:P.R.thrust_impact}))}
   if(c.stance==='flee')return false;
   // 连段里普攻转好了就先横扫一次：开伤口，下一刀也少蓄一级
   if(chain&&!s.combo.swept&&c.inAA&&attackReady(u,t)&&!(stage===3&&s.combo.bank&&G.wounds(u,t)>=1&&c.hp<.35))return false;
   if(chain&&u.pendingAttack)return true;
   let imp=stage===3?P.Q3.second_impact:g.impact;if((chain||c.on(0))&&GS.hits(c,reach*(chain?1:.94),g.attack_width,(s.combo?.bank?.1:P.P.charge_level_1_time)+imp,imp))return start(stage);
   if(chain&&c.on(2)&&c.d>reach*.9&&c.d<=reach+85&&c.go)return c.cast(2,t);return false},
  def(c,h){let{u}=c,G=m.greatsword,s=G.state(u),src=h.src;if(!src||s.swing||s.offset||s.r||s.guard)return false;c.free=true;
   if(c.on(1)&&hero(src)&&h.t>.15&&h.t<.6&&dist(u,src)<G.params.W.offset_range-15)return c.cast(1,src);
   return h.t<(h.big||h.cc?.22:.18)&&c.on(2)?c.cast(2,src):false},
  flee(c){let hit=GS.incoming(c);if(!hit)return false;if(c.on(1)&&hit.t>.15&&hit.t<.55&&hero(hit.src)&&dist(c.u,hit.src)<430)return c.cast(1,hit.src);return hit.t<.2&&c.on(2)?c.cast(2,hit.src):false}};
 H.claude={farm:{0:2},gap:.88,
  combo(c){let{u,t}=c,A=m.claude,s=A.state(u),T=now(),P=PR('claude'),recent=T-s.lastSkillHit<=(P.P.handoff_window||.5)*.9;
   if(s.finisher)return true;
   if(s.form==='opus'&&s.charging){let r=A.chargeRatio(u),q=P.Q.opus,reach=q.range_min+(q.range_max-q.range_min)*r+(s.deployed?P.E.deploy_range:0);if(c.d<=reach&&(r>=1||c.lock>.2&&c.lock<.6||c.lethal([0]))||r>=1||c.d<190){c.free=true;return c.cast(0,c.lead({delay:q.land_delay||.3}))}return true}
   if(c.on(3)&&(u.energy||0)>=100&&c.d<=640&&(c.go||c.mine<.35))return c.cast(3,u);                              // 上下文满：总结陈词
   if(c.on(3)&&recent&&!(s.form==='sonnet'&&s.stage>0)&&!c.on(0))return c.cast(3,u);                              // 技能命中 0.5 秒内换形态 = 完美交接
   if(s.form==='haiku'){if(c.on(0)&&c.d<=290&&c.weave)return c.cast(0,c.lead({}));if(c.on(2)&&c.go&&c.d>c.range+30&&c.d<520)return c.cast(2,c.toward(325));if(c.on(3)&&!c.on(0)&&cdOf(u,0)>1.2&&c.d>300)return c.cast(3,u)}
   else if(s.form==='sonnet'){if(c.on(0)){let st=s.stage||0;if(st===0&&c.d<=570&&c.weave&&c.sure({delay:.05,r:35})>.3)return c.cast(0,c.lead({}));if(st===1&&c.d<=380)return c.cast(0,t);if(st===2&&c.d<=(P.Q.sonnet.burst_range||500)+80)return c.cast(0,c.lead({delay:P.Q.sonnet.burst_delay||.3}))}if(c.on(1)&&(c.taken>.05||c.pals(650).some(v=>v!==u&&taken(v)>.08)))return c.cast(1,u);if(c.on(2)&&c.d<200&&c.tMelee)return c.cast(2,c.away(350));if(c.on(3)&&!c.on(0)&&cdOf(u,0)>1.5&&!s.stage)return c.cast(3,u)}
   else if(s.form==='opus'){if(c.on(0)&&c.d>200&&c.d<=780&&c.weave){if(A.beginCharge(u)){c.b.next=T+c.k.gap;return true}}if(c.on(1)&&c.taken>.06)return c.cast(1,u);if(c.on(3)&&(c.d<210&&c.tMelee||!c.on(0)&&cdOf(u,0)>1.5))return c.cast(3,u)}
   else{let n=s.foreshadows.length,hot=s.foreshadows.filter(f=>dist(f,t)<(P.P.foreshadow_radius||180)).length;if(c.on(2)&&n&&hot&&(n>1||c.lethal([0,2])||!c.on(0))&&(c.go||c.stance==='kill'))return c.cast(2,t);if(c.on(0)&&c.d<=640&&hot<3)return c.cast(0,c.lead({delay:.2}));if(c.on(1)&&(c.stance==='flee'||c.d<220&&c.taken>.05))return c.cast(1,u);if(c.on(3)&&!c.on(0)&&cdOf(u,0)>1.2&&!hot)return c.cast(3,u)}
   return false},
  def(c,h){let f=c.u.claudeState?.form;return c.on(1)&&(f==='haiku'?h.t<.3:f==='opus'?h.big||h.cc:f==='sonnet'?h.skill:h.big&&c.mine<.5)&&c.cast(1,c.u)},
  flee(c){let f=c.u.claudeState?.form;return f==='fable'&&c.on(1)?c.cast(1,c.u):f!=='opus'&&c.on(2)&&!(f==='fable'&&c.u.claudeState.foreshadows.length)&&c.cast(2,c.away(350))}};
 H.cassidy={farm:{},gap:.88,want:c=>c.go&&c.on(0)&&(c.u.cassidyState?.ammo??0)>=4&&!c.u.cassidyState?.reloadUntil&&(c.t.slow>0||c.lock>0||!c.tMelee||c.b.adv>1.15||c.stance==='kill')?205:0, // 对方被闪光弹减速、或局势占优时贴近倾泻
 
  combo(c){let{u,t}=c,s=m.cassidy.state(u);
   if(s.dead){let L=s.dead.locks.filter(l=>!l.lost),kills=L.filter(l=>m.cassidy.lethal(u,l.t,l)).length,held=now()-s.dead.start,danger=c.mine<.35&&c.taken>.06||c.d<200&&held>1;if(kills&&(kills>=L.length||held>2.4)||danger&&held>.6||held>5.2||held>.8&&!L.length)m.cassidy.fireDeadeye(u);return true} // 锁定的人都能击杀、或自己有危险时开枪
   if(s.fan||s.volley||s.roll)return false;
   if(c.on(3)&&c.isHero){let L=c.foes(1100).filter(v=>los(u,v)&&env.sees(u,v)),safe=!c.foes(330).length;if(safe&&L.length&&(L.some(v=>dmg(u,3,v)*1.6>=ehp(v))||L.length>1&&L.some(v=>v.hp<v.maxHp*.6)))return c.cast(3,L.sort((a,b)=>a.hp-b.hp)[0])}
   if(c.on(2)&&c.isHero&&c.d<=440&&(c.go&&c.on(0)||c.tMelee&&c.d<230||t.displacement)&&c.good(2,{speed:1100,r:160},.6))return c.cast(2,c.lead({speed:1100}));                  // 先闪光减速，再贴近倾泻
   if(c.on(0)&&c.d<=(c.isHero?255:200)&&s.ammo>=(c.lethal([0])?1:4)&&!s.reloadUntil&&c.weave)return c.cast(0,c.lead({delay:.12}));
   if(c.on(1)&&!c.on(0)&&c.isHero&&(s.ammo<=1||s.reloadUntil)&&c.d<420){let p=c.stance==='flee'||c.tMelee&&c.d<200?c.away(262):c.d>240?c.toward(Math.min(262,c.d-120)):{x:u.x+(t.y-u.y),y:u.y-(t.x-u.x)};if(c.safe(p))return c.cast(1,p)}    // 打空后翻滚：装填 + 刷新 Q，接第二轮
   return false},
  def(c,h){let a=Math.atan2(h.dy??c.u.y-h.y,h.dx??c.u.x-h.x)+(h.dx!==undefined?Math.PI/2:0);return c.on(1)&&(h.big||h.cc)&&!c.u.cassidyState?.dead&&c.cast(1,{x:c.u.x+Math.cos(a)*262,y:c.u.y+Math.sin(a)*262})},
  flee(c){return c.on(1)?c.cast(1,c.away(262)):c.on(2)&&c.d<400&&c.cast(2,c.t)}};
 H.chainbreaker={farm:{0:3},gap:.75,
  combo(c){let{u,t}=c,s=m.chainbreaker.state(u),T=now(),passive=(s.charges||0)>0&&c.inAA&&attackReady(u,t)&&!c.lethal([0,1,2]);
   if(passive)return false;                                                                       // 每个技能后先打一下余震普攻
   if(c.on(3)&&c.isHero){let b=m.chainbreaker.active?.(u);if(b){let R=u.skills[3],ally=['ana'].includes(b.hero),self=['garen','masteryi','khazix','genji','illaoi','dva','zero','anvil','xuefeng','claude'].includes(b.hero);if(ally){let v=c.pals(470).filter(v=>v!==u)[0];if(v&&c.go)return c.cast(3,v)}else if(c.d<=(self?(['dva','zero','anvil','xuefeng','claude','genji'].includes(b.hero)?330:rg(330)):Math.min(600,LoL[b.hero]?.skills[3]?.range||rg(330)))&&(c.hp<.65||c.foes(400,t).length>1||c.stance==='kill'))return c.cast(3,t)}
    else{let v=c.foes(rg(620)).filter(v=>m.chainbreaker.canSteal?.(u,v)!==false&&v.skillRanks[3]>0).sort((a,b)=>b.level-a.level)[0];if(v&&c.d>150)return c.cast(3,v)}}
   if(s.eRecast>T){let o={speed:rg(1350),r:rg(30)};if(c.d<=rg(410)&&blockers(u,t,rg(34))===0&&(c.good(2,o,.55)||s.eRecast-T<.5)){c.free=true;return c.cast(2,c.lead(o))}}
   else if(c.on(2)&&c.go&&c.d>150&&c.d<=rg(620)&&c.safe(t))return c.cast(2,c.d>rg(330)?c.toward(rg(260)):{x:u.x+(t.y-u.y)*.8,y:u.y-(t.x-u.x)*.8});
   if(c.on(0)&&c.d<=rg(490)&&(c.lock>.35||c.good(0,{delay:.4,r:rg(80)},.6)))return c.cast(0,c.lock>.35?t:c.lead({delay:.4}));       // 眩晕期间甩链，爆炸点必中
   if(c.on(1)&&c.d<=u.skills[1].range+(t.radius||22)&&c.weave&&(c.mine<.45||c.go))return c.cast(1,t);return false},
  flee(c){return c.on(2)&&!(m.chainbreaker.state(c.u).eRecast>now())&&c.cast(2,c.away(rg(260)))}};
 H.tracer={gap:.8,want:c=>c.on(3)&&c.go&&c.hp<.75?220:0,
 
  combo(c){let{u,t}=c,s=m.tracer.state(u),n=m.tracer.charges(u);if(s.rewind)return true;
   if(c.on(3)&&c.isHero&&c.d<=330&&c.hp<.75&&(dmg(u,3,t)+aaDps(u,t)>=ehp(t)||c.foes(260,t).length>1)&&c.sure({speed:750,r:40})>=.45)return c.cast(3,c.lead({speed:750}));  // 贴脸粘炸弹
   if(c.on(0)&&c.d<=125+(t.radius||22)&&(s.ammo<=12||s.reloadUntil||c.lethal([0])))return c.cast(0,t);          // 快打空时挥拳，顺带换弹
   if(!c.isHero)return false;
   if(n>0&&now()-c.b.last[1]>.35){if(c.go&&c.d>c.range+40&&c.d<720&&(n>1||c.stance==='kill')&&c.safe(t)){let p=c.d>560?c.toward(300):lead(u,t,{exact:true}),a=ang(u,p),r=Math.min(300,Math.max(120,c.d-110));return c.cast(1,{x:u.x+Math.cos(a)*r,y:u.y+Math.sin(a)*r})}
    if(c.d<170&&s.reloadUntil&&c.tMelee&&n>1){let a=ang(u,t);return c.cast(1,{x:u.x+Math.cos(a)*300,y:u.y+Math.sin(a)*300})}}   // 换弹时穿到身后
   let old=s.history?.[0];if(c.on(2)&&(c.mine<.34&&c.taken>.04||old&&old.hp-u.hp>u.maxHp*.42))return c.cast(2,u);return false},
  def(c,h){if(m.tracer.charges(c.u)>0&&(h.big||h.cc)&&h.kind!=='homing'){let a=(h.dx!==undefined?Math.atan2(h.dy,h.dx)+Math.PI/2*(env.rand()<.5?1:-1):ang(h,c.u));return c.cast(1,{x:c.u.x+Math.cos(a)*300,y:c.u.y+Math.sin(a)*300})}return c.on(2)&&h.big&&c.mine<.5&&c.cast(2,c.u)},
  flee(c){return m.tracer.charges(c.u)>0&&c.d<420&&now()-c.b.last[1]>.4?c.cast(1,c.away(300)):c.on(2)&&c.cast(2,c.u)}};
 if(m.v22&&window.BOT_V22)Object.assign(H,BOT_V22.combos({m,now,dist,ang,ehp,dmg,aaDps,cdOf,blockers,wallBehind,env,units,near,lead,sure,hero}));
 const DEFAULT={gap:.85,combo(c){for(let i of [3,2,0,1])if(c.on(i)&&c.d<=(c.u.skills[i].range||c.range)&&(i<3||c.isHero&&c.hp<.6))return c.cast(i,c.u.skills[i].target==='self'?c.u:c.lead({delay:c.u.skills[i].windup||0}));return false}};

 // ---------- 清兵 / 打野 / 推塔 ----------
 const RESET={garen:0,sett:0,illaoi:1,darius:1,masteryi:2};
 function farm(c){let{u,t}=c,h=H[u.hero]||DEFAULT;if(!t)return false;let s=RESET[u.hero];
  if(s!==undefined&&c.on(s)&&c.after&&(building(t)||t.type==='monster'&&t.maxHp>900)&&!(u.empowered>0))return c.cast(s,u);
  if(u.hero==='ashe'&&c.on(0)&&(u.focusStacks||0)>=4&&c.inAA&&(building(t)||t.type==='monster'))return c.cast(0,u);
  if(building(t))return false;
  if(u.hero==='zero'&&c.on(0)&&c.d<=475&&dmg(u,0,t)>=t.hp&&c.mana>.35)return c.cast(0,t);                          // 用零式收残血攒熵增
  // 普攻来不及补的残血小兵，用点名技能收掉
  if(t.type==='minion'&&c.k.r>=4&&(c.mana>.6||!u.maxMana)&&(!c.inAA||u.attackCd>.3))for(let i of [0,1])if(c.on(i)&&u.skills[i].target==='unit'&&!['chainbreaker:1','masteryi:1','lux:1','zarya:1','yasuo:1'].includes(u.hero+':'+i)&&c.d<=u.skills[i].range+(t.radius||15)&&dmg(u,i,t)>=t.hp&&!(near(u,900,u.team).length&&u.hero==='masteryi'))return c.cast(i,t);
  if(h.farmAct?.(c))return true;let big=t.type==='monster'&&t.maxHp>700;if(!big&&c.mana<.45)return false;if(big&&c.mana<.2)return false;
  if(t.type==='monster'||big||['longsword_hunter','great_sword','anvil','xuefeng','herrscher_of_the_void','dva','zarya','dio','claude'].includes(u.hero)&&c.mobs(260,t).length>2){
   if(u.hero==='great_sword'||u.hero==='longsword_hunter')return h.combo(c);
   for(let i of [0,1,2]){if(!c.on(i)||h.noFarm?.includes(i))continue;let k=u.skills[i];if(!(dmg(u,i,t)>0)||['khazix:2','genji:2','cassidy:2','dva:2','anvil:0','chainbreaker:2','chainbreaker:1','xuefeng:2','xuefeng:1','illaoi:2','ana:1','ana:2','herrscher_of_the_void:0','tracer:1','claude:2','yasuo:2'].includes(u.hero+':'+i))continue;
    if(u.hero==='xuefeng'&&c.mine<.6||c.d>(k.range||k.radius||c.range)+(t.radius||15)*.5||!c.weave)continue;if(u.hero==='masteryi'&&i===1)continue;if(u.hero==='garen'&&i===1)continue;if(u.hero==='claude'&&u.claudeState?.form==='opus')continue;return c.cast(i,k.target==='self'?u:t)}
   return false}
  for(let i in h.farm||{}){i=+i;if(!c.on(i)||!c.weave)continue;let k=u.skills[i],r=k.radius||(k.width?k.width/2+30:120),line=k.target==='direction',count;
   if(k.target==='self')count=c.mobs(k.radius||k.range||200).length;else if(line){let a=ang(u,t);count=mobs(u,k.range||300,u.team).filter(v=>Math.abs(wrap(ang(u,v)-a))<(k.cone?k.cone/2:Math.atan2((k.width||80)/2+15,Math.max(60,dist(u,v))))).length}else count=c.mobs(r,t).length;
   if(count>=h.farm[i]&&c.d<=(k.range||k.radius||300))return c.cast(i,k.target==='self'?u:t)}
  return false}

 // ---------- 召唤师技能 ----------
 function spells(c){let{u,t}=c,S=env.summoners;if(!S||locked0(u))return;let can=id=>u.summoners?.includes(id)&&S.cooldown(u,id)===0,r=c.k.r;if(r<4)return;
  if(c.mine<.3&&c.taken>.05){for(let id of ['barrier','heal'])if(can(id)){S.cast(u,id);return}}
  if(can('heal')&&c.pals(800).some(v=>v!==u&&v.hp<v.maxHp*.2&&taken(v)>.08)){S.cast(u,'heal');return}
  if(!c.isHero)return;
  if(can('ignite')&&c.d<590&&c.stance==='kill'&&c.hp<.4)S.cast(u,'ignite',{target:t});
  if(can('exhaust')&&c.d<600&&(c.mine<.45&&c.taken>.1||c.stance==='kill'))S.cast(u,'exhaust',{target:t});
  if(can('ghost')&&(c.stance==='kill'&&c.d>300||c.stance==='flee'))S.cast(u,'ghost');
  if(r<6||!can('flash')||u.root>0)return;
  if(c.stance==='flee'&&c.mine<.2&&c.taken>.06&&c.d<340&&c.d>40){let p=c.away(200);if(!env.blocked(p.x,p.y,22))S.cast(u,'flash',p);return}
  // 闪现收割：差一步的距离，并且手上的伤害足够
  let reach=Math.max(c.range,...[0,1,2].map(i=>c.on(i)&&['unit','self'].includes(u.skills[i].target)&&dmg(u,i,t)>0?Math.min(300,(u.skills[i].range||u.skills[i].radius||0)):0));if(c.stance==='kill'&&c.mine>.3&&c.d>reach+30&&c.d<reach+190&&c.hp<.3&&c.lethal([0,1,2],aaDps(u,t))&&!env.towerAt(u,t)){let p=c.toward(200);if(!env.blocked(p.x,p.y,22))S.cast(u,'flash',p)}}

 // ---------- 走位 ----------
 function step(u,a,r,tower=true){for(let k of [0,.45,-.45,.9,-.9,1.4,-1.4]){let x=u.x+Math.cos(a+k)*r,y=u.y+Math.sin(a+k)*r;if(env.blocked(x,y,u.radius||22))continue;if(tower&&!u.aiDive&&env.towerAt(u,{x,y}))continue;return{x,y}}return null}
 function go(c,p,mult=1){if(p&&dist(c.u,p)>6)env.move(c.u,p,c.dt,mult);return true}
 function kiteTo(c,a){let p=step(c.u,a,150);if(p)go(c,p);return true}
 function strafe(c){let b=c.b,T=now();if(T>=b.strafeAt){b.strafe=env.rand()<.72?-b.strafe:b.strafe;b.strafeAt=T+.35+env.rand()*.6}return ang(c.u,c.t)+b.strafe*Math.PI/2}
 function position(c){let{u,t,b}=c,h=H[u.hero]||DEFAULT,own=h.move?.(c);if(own)return go(c,own);
  let mine=m.attackRange(u),theirs=c.isHero?m.attackRange(t):0;
  if(!c.isHero){if(!c.inAA)return go(c,t);if(!c.melee&&!building(t)&&c.k.r>=5&&u.attackCd>.35&&c.d<mine*.8)return kiteTo(c,strafe(c)+.5*b.strafe);return true}
  if(c.stance==='poke'){let pk=c.melee?Math.min(620,theirs+190):mine*.97;if(c.d<pk-20)return kiteTo(c,ang(t,u)+b.strafe*.35);if(c.d>(c.melee?pk+90:c.range-4))return go(c,t);return kiteTo(c,strafe(c))}
  if(!c.melee){let close=h.want?.(c),ideal=close||mine*(h.gap||.9)+(t.radius||15)*.5;if(close){if(c.d>close+12)return go(c,lead(u,t,{delay:.2,exact:true}));if(c.d<close-45)return kiteTo(c,ang(t,u)+b.strafe*.6);return kiteTo(c,strafe(c))}if(c.tMelee&&c.stance!=='kill')ideal=Math.max(ideal,Math.min(mine+5,theirs+230));else if(theirs>mine+40)ideal=mine*.8;if(locked(t)>.4)ideal=Math.min(ideal,mine*.8);
   if(c.d>c.range-6)return go(c,lead(u,t,{delay:.2,exact:true}));if(c.d<ideal-45)return kiteTo(c,ang(t,u)+b.strafe*.4);if(c.d>ideal+30&&c.stance==='kill')return go(c,t);return kiteTo(c,strafe(c)+(c.d<ideal?.35*b.strafe:-.25*b.strafe))}
  let hug=Math.max(46,mine*(h.gap||.65));if(c.d>hug+8){let p=lead(u,t,{delay:Math.min(.45,c.d/900),exact:true});return go(c,p)}
  if(c.k.r>=5&&u.attackCd>.15)return kiteTo(c,strafe(c)+.5*b.strafe);return true}                    // 近战在普攻间隔里绕着目标小步走动

 // ---------- 入口 ----------
 function sync(u){observe();let b=brain(u);if(b.pending&&!u.pendingAttack&&u.attackCd>0)b.aaAt=now();b.pending=!!u.pendingAttack;return b}
 function skills(u,t,dt){let b=sync(u);if(!t)return false;let c=b.ctx&&b.ctx.T===now()&&b.ctx.t===t?b.ctx:context(u,t,dt);c.list??=c.isHero?noticed(u,b):[];
  if(u.hero==='khazix')for(let j of [0,2,3,1])if(m.evolveKhazix?.(u,j))break;
  if(now()<b.next||locked0(u))return false;let h=H[u.hero]||DEFAULT,holding=u.pendingAttack&&!u.pendingAttack.rapid;
  if(holding&&!['longsword_hunter'].includes(u.hero))return false;
  if(u.pendingCast&&!['darius','lux'].includes(u.hero))return false;
  if(c.isHero||h===H.ana&&c.pals(520).length>1)return!!h.combo(c);return!!farm(c)}
 // 与目标交战时的完整一帧：返回 true 表示这一帧的移动和普攻已经处理
 function fight(u,t,dt){let b=sync(u),c=context(u,t,dt),h=H[u.hero]||DEFAULT;b.ctx=c;c.list=noticed(u,b);h.tick?.(c,c.list);
  if(m.core.hardLocked(u))return true;spells(c);
  let busy=u.castWindup>0||u.pendingAttack&&!u.pendingAttack.rapid||!!m.planted?.(u),meditating=u.championState?.meditate&&u.hero==='masteryi',esc=escapeStep(u,c.list,ang(t,u));
  // 1. 躲技能：走得出去就走；走不出去或是点名技能，用保命手段
  let point=c.list.filter(x=>x.kind==='homing'&&(x.big||x.skill&&x.t<.45)),urgent=esc?.late?esc.bad.sort((p,q)=>(q.big?1:0)-(p.big?1:0)||p.t-q.t)[0]:point[0];
  if(urgent&&h.def&&now()>=b.next&&!busy&&h.def(c,urgent))return true;
  if(meditating&&skills(u,t,dt))return true;
  let committed=u.spin>0||u.dioState?.q||u.v11State?.boost||u.greatswordState?.charging||u.anvilState?.charging||u.v22State?.barrage||c.stance==='kill'&&!(esc?.big);
  if(esc&&!esc.none&&!esc.hopeless&&!committed&&!busy){skills(u,t,dt);if(u.attackRecovery>0||!u.pendingAttack)env.move(u,esc,dt);return true}
  // 2. 逃离
  if(c.stance==='flee'&&!env.aram()||c.stance==='flee'&&c.d<520){if(!busy&&!locked0(u)&&now()>=b.next&&h.flee?.(c))return true;skills(u,t,dt);if(!busy){if(c.inAA&&(c.melee?(t.speed||0)>=(u.speed||0)*.95:c.d>260)&&attackReady(u,t)&&env.attack(u,t))return true;env.move(u,env.retreat(u),dt)}return true}
  // 3. 出招
  if(skills(u,t,dt)&&(u.pendingCast||u.displacement||u.championState?.meditate))return true;
  if(u.castWindup>0){let p=h.move?.(c);if(p)env.move(u,p,dt);return true}
  // 4. 普攻：优先打得到的主目标，其次是射程内的其他英雄
  let aa=h.pick?.(c)||null;if(!aa){if(c.inAA)aa=t;else if(c.isHero){aa=near(u,m.attackRange(u),u.team).filter(v=>env.canTarget(u,v)&&env.sees(u,v)).sort((x,y)=>ehp(x)-ehp(y))[0]||null}}
  if(aa&&u.hero==='ana'&&aa.team!==u.team&&aa.sleep>0&&c.stance!=='kill')aa=null;                                     // 不把睡着的人打醒
  let spacing=false;if(aa&&!spacing&&dist(u,aa)<=m.attackRange(u)+(aa.radius||15)&&attackReady(u,aa)&&env.attack(u,aa)){if(!u.pendingAttack)b.aaAt=now();return true}
  if(u.pendingAttack&&!u.pendingAttack.rapid)return true;
  // 5. 走位
  return position(c)}
 // 没有对手时的收尾：关闭持续技能
 function idle(u){sync(u);let z=u.v11State;if(u.hero==='zarya'&&z?.laser)m.zarya?.stopLaser?.(u);if(u.hero==='dva'&&z?.matrix&&now()-(brain(u).matrixAt||0)>.3)env.cast(u,1,u);let s=u.hovState;if(u.hero==='herrscher_of_the_void'&&s?.mode)env.cast(u,0,u);let x=u.xuefengState;if(u.hero==='xuefeng'){if(x?.eActive)env.cast(u,2,u);else if(!x?.action&&u.hp<u.maxHp*.6&&u.skillRanks[1]&&u.cd[1]<=0)env.cast(u,1,u)}if(u.hero==='claude'&&u.claudeState?.deployed)env.cast(u,2,u)}
 // 没有对手时顺路去做的事（豌豆射手捡阳光）：返回要走去的位置
 const stroll=u=>H[u.hero]?.stroll?.(u)||null;
 // 被控时净化：等级够高才会用
 function cleanse(u){let S=env.summoners;if(!S||level(u).r<4||!u.summoners?.includes('cleanse')||S.cooldown(u,'cleanse')>0)return;if((u.stun>.5||u.root>.7)&&near(u,650,u.team).length)S.cast(u,'cleanse')}
 // 没有敌人时安娜给残血队友打治疗枪
 function support(u){if(u.hero!=='ana')return false;let v=mates(u,m.attackRange(u)+20,u.team).filter(v=>v!==u&&v.hp<v.maxHp*.85).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(!v)return false;if(attackReady(u,v))env.attack(u,v);return true}
 // 是否先补兵：没有优势、对手也不在射程里时，打安全位置的小兵；快死的小兵在射程内就顺手收掉
 function farmFirst(u,v,mob){if(!mob)return false;let b=brain(u),d=dist(u,v),r=m.attackRange(u);if(taken(u)>.04&&d<450)return false;let last=mob.type==='minion'&&mob.hp<=u.attack*mit(u,mob,'physical')*1.02&&dist(u,mob)<=r+(mob.radius||15);if(b.stance==='kill'&&d<650)return false;if(last&&d>r+(v.radius||22)&&u.attackCd<.05)return true;let mr=m.attackRange(v),risky=dist(mob,v)<mr+110;return b.stance==='poke'&&!risky&&d>Math.max(r,mr)+(v.radius||22)+30||b.stance!=='kill'&&d>700&&!risky}
 // 躲避（没有交战目标、只是在走路时也生效）
 function dodge(u,dt){let b=sync(u);if(u.pendingCast||u.pendingAttack)return false;let list=noticed(u,b),e=escapeStep(u,list,null);if(!e||e.none||e.hopeless)return false;env.move(u,e,dt);return true}
 // 目标选择：能击杀的 > 打得到的残血 > 近的；尽量不频繁换人
 function score(u,v){let d=dist(u,v),r=m.attackRange(u)+(v.radius||22),s=-d*.9;if(d<=r+30)s+=220;let k=burst(u,v,1.6)/Math.max(1,ehp(v));s+=Math.min(1.2,k)*380;s+=(1-v.hp/v.maxHp)*160;if(v===brain(u).focus)s+=130;if(v.sleep>0)s-=300;if(v.invulnerable>0)s-=500;return s}
 function pickHero(u,list){let v=list.map(v=>({v,s:score(u,v)})).sort((a,b)=>b.s-a.s)[0]?.v||null;brain(u).focus=v;return v}
 return{escapeStep,inside,fight,skills,idle,stroll,dodge,cleanse,support,farmFirst,pickHero,threats,assess,heroes:H,brain,lead,sure,dmg,level}};
})();
