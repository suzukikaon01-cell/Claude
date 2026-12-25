/* 大剑侠：重剑战士。V28 按《怪物猎人：荒野》的大剑重做（外形、文字、音效都是自己的）。
 * 普攻  在蓄力连段里挥出「强横扫斩」：扫一大片，开伤口，下一刀从一级开始蓄。
 * Q     蓄力斩 → 强蓄力斩 → 真·蓄力斩。按住蓄力、松开挥砍；蓄力时剑会慢慢转向瞄准的方向（集中模式）。
 * W     相杀上捞斩：举剑后上捞，正面接住英雄的攻击就抵消并反击，再按 Q 接十字追击。再按 W 提前上捞。
 * E     平时是架剑格挡（起手瞬间挡住英雄为完美格挡，下一刀从二级起蓄），再按 E 顶出去；蓄力或连段里是铁山靠，扛着伤害跳到下一刀。
 * R     集中弱点攻击：向前贯穿，引爆伤口，打中就接一记自动蓄满的真·蓄力斩；再按 R 提前落剑。
 * 所有时间都用游戏时钟（env.time）。表示时刻的字段名用 start/at/until/end 或以 At/Until 结尾，DIO 时停会整体平移；表示时长、编号的字段不能用这些名字。
 * 数值默认值写在 DEFAULTS；配置表「英雄」里 GREAT_SWORD_HERO 的同名参数会覆盖。
 */
(()=>{'use strict';
const ID='great_sword',XID='GREAT_SWORD_HERO',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const lv=(a,b,n=5)=>Array.from({length:n},(_,i)=>+(a+(b-a)*i/(n-1)).toFixed(3));
const DEFAULTS={
 BASE:{hp_base:720,hp_growth:115,ad_base:68,ad_growth:4.5,armor_base:38,armor_growth:5,mr_base:32,mr_growth:2,mana_base:350,mana_growth:40,as_base:.58,as_ratio:.58,as_growth:.02,hp_regen_base:9,hp_regen_growth:.8,mana_regen_base:6,mana_regen_growth:.5,attack_range:175,move_speed:215},
 P:{charge_level_1_time:.55,charge_level_2_time:1.1,charge_level_3_time:1.75,charge_multipliers:[1,1.45,2.1],overcharge_time:.65,overcharge_multiplier:1.65,overcharge_auto_release:1,focus_turn_deg:155,input_buffer:.2,hit_root_ratio:.75,hit_mid_ratio:.9,hit_tip_ratio:1,hit_root_end:.35,hit_mid_end:.7,wound_max:2,wound_duration:8,wound_min_level:2},
 SWEEP:{damage:lv(10,45),bonus_ad_ratio:.2,radius:230,arc_deg:200,window:1},
 Q:{cooldown:lv(12,8),interrupt_cooldown:4},
 Q1:{damage:lv(80,200),bonus_ad_ratio:1,attack_range:250,attack_width:105,impact:.22,recovery:.35,input_window:1},
 Q2:{damage:lv(110,270),bonus_ad_ratio:1.25,attack_range:275,attack_width:120,impact:.28,recovery:.4,input_window:1},
 Q3:{damage:lv(150,390),bonus_ad_ratio:1.75,attack_range:300,attack_width:150,first_impact:.18,second_impact:.55,recovery:.55,first_hit_ratio:.2,second_hit_ratio:.8,power_hit_bonus:.2},
 W:{damage:lv(80,220),bonus_ad_ratio:1,ready_duration:.65,early_release:.2,offset_window_start:.15,offset_window_end_grace:.1,attack_range:225,attack_width:110,offset_bonus_damage:lv(50,150),offset_bonus_ad_ratio:.5,offset_range:450,offset_arc_deg:120,offset_knockback:50,offset_hyper_armor:.6,offset_followup_window:.8,offset_cd_reduction:3,min_cooldown:1,recovery:.3,chain_window:.8,
    cross_slash_damage:lv(75,175),cross_slash_ratio:.75,cross_slash_damage_2:lv(125,225),cross_slash_ratio_2:1,cross_range:250,cross_width:140,cross_first_impact:.2,cross_second_impact:.45,cross_recovery:.3,cross_slow:.4,cross_slow_duration:1,cross_chain_window:.8,cooldown:lv(20,16),mana:70},
 E:{damage:lv(35,95),bonus_ad_ratio:.45,dash_distance:75,duration:.35,hit_at:.15,hit_radius:175,hit_arc_deg:120,damage_reduction:.35,hyper_armor_duration:.35,perfect_window:.2,perfect_reduction:.6,perfect_speed:.1,perfect_speed_duration:1,chain_window:.8,cooldown:lv(16,12),mana:60},
 GUARD:{duration:1.1,arc_deg:200,physical_reduction:.45,magic_reduction:.3,perfect_window:.2,perfect_chain_window:.8,perfect_cc_shield:.25,perfect_cooldown:1,cooldown_refund:.5},
 R:{damage:[250,400,550],bonus_ad_ratio:2,thrust_ratio:.3,thrust_range:330,thrust_width:110,thrust_impact:.25,thrust_slow:.4,thrust_slow_duration:1.2,wound_max_hp:.025,wound_monster_cap:150,charge_duration:1.25,level_cut:.12,slam_ratio:[.8,1.2],attack_range:350,attack_width:180,impact:.2,recovery:.5,miss_refund:.5,cooldown:[110,90,70],mana:100}
};
// 配置表覆盖：CONFIG_SNAPSHOT.config.params.英雄.GREAT_SWORD_HERO.<组>.<键>
const P=JSON.parse(JSON.stringify(DEFAULTS));
try{let x=window.CONFIG_SNAPSHOT?.config?.params?.['英雄']?.[XID];if(x)for(let g of Object.keys(P))for(let k of Object.keys(P[g]))if(x[g]?.[k]!==undefined)P[g][k]=Array.isArray(P[g][k])&&!Array.isArray(x[g][k])?P[g][k].map(()=>x[g][k]):x[g][k];}catch(e){}
const skill=o=>({maxRank:5,windup:0,recovery:.05,damageType:'physical',heroOnly:false,...o});
const B=P.BASE;
C.heroes[ID]={name:'大剑侠',title:'重剑蓄势',role:'重装战士 / 战士',resource:'mana',color:'#d8b25a',
 stats:{hp:B.hp_base,mana:B.mana_base,attack:B.ad_base,ap:0,armor:B.armor_base,mr:B.mr_base,baseAS:B.as_base,asRatio:B.as_ratio,speed:B.move_speed,range:B.attack_range,hpRegen:B.hp_regen_base,manaRegen:B.mana_regen_base,
  growth:{hp:B.hp_growth,mana:B.mana_growth,attack:B.ad_growth,armor:B.armor_growth,mr:B.mr_growth,as:B.as_growth,hpRegen:B.hp_regen_growth,manaRegen:B.mana_regen_growth}},
 // 说明文字统一在 skill-text-v21.js 里按实际数值生成，这里只留一句话
 passive:{name:'集中蓄势',desc:'蓄力分三级，越久越痛；蓄力时剑会慢慢转向瞄准的方向。重斩会在英雄身上留下伤口。',params:P.P},
 skills:[
  skill({key:'Q',name:'蓄力斩',icon:'斩',target:'direction',range:300,width:150,cd:P.Q.cooldown,mana:0,damage:P.Q1.damage,desc:'按住蓄力、松开挥砍，三刀依次为蓄力斩、强蓄力斩、真·蓄力斩。'}),
  skill({key:'W',name:'相杀上捞斩',icon:'捞',target:'direction',range:225,width:110,cd:P.W.cooldown,mana:P.W.mana,damage:P.W.damage,desc:'举剑后上捞，正面接住英雄的攻击就抵消并反击。'}),
  skill({key:'E',name:'格挡 / 铁山靠',icon:'挡',target:'direction',range:75,cd:P.E.cooldown,mana:P.E.mana,damage:P.E.damage,desc:'平时架剑格挡；蓄力或连段里用肩膀顶出去，扛着伤害跳到下一刀。'}),
  skill({key:'R',name:'集中弱点攻击',icon:'贯',target:'direction',range:350,width:180,maxRank:3,cd:P.R.cooldown,mana:P.R.mana,damage:P.R.damage,desc:'向前贯穿并引爆伤口，打中就接一记自动蓄满的真·蓄力斩。'})
 ],params:P};
C.heroParams??={};C.heroParams[ID]=P;
if(C.ultimateCooldowns)C.ultimateCooldowns[ID]=P.R.cooldown;
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;

window.installGreatSword=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),eps=1e-6;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const bonusAD=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),RAD=Math.PI/180;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),angleTo=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 const S=u=>u.greatswordState??={charging:null,swing:null,combo:null,comboActive:false,bufferQ:null,tackle:null,offset:null,guard:null,r:null,crossUntil:0,perfectUntil:0,speedUntil:0,wounds:[],seq:0,visuals:[],stats:{swings:0,hits:0,offsets:0,events:0}};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.tentacle&&!t.spiritOwner;
 const champ=t=>t?.type==='hero'&&!t.clone&&!t.dvaBomb&&!t.spiritOwner;
 const epic=t=>t?.type==='monster'&&(t.epic||t.monsterType==='EPIC_MONSTER');
 const large=t=>t?.type==='monster'&&!epic(t)&&(t.monsterType==='LARGE_MONSTER'||t.large||t.monsterType==='RIFT_SCUTTLER');
 function overTime(meta={}){return !!(meta.dot||meta.sourceType==='DAMAGE_OVER_TIME'||meta.itemEffect||meta.itemId||meta.runeProc||meta.runeId||meta.mapDamage||String(meta.event?.index??meta.abilityId??'').startsWith('summoner'))}
 function legalAttack(t,source,meta,type){return source&&source.team!==t.team&&!overTime(meta)&&type!=='heal'}
 function event(u,index){let s=S(u);s.stats.events++;let e=core.instance?core.instance(u,index):{castId:'gs-'+u.id+'-'+(++s.seq),index,source:u,time:now()};e.entropy??=new Set;e.damageHits??=new Set;e.hitKeys??=new Set;return e}
 function fx(u,kind,p,data={}){let v=S(u).visuals;v.push({kind,x:p.x,y:p.y,started:now(),until:now()+(data.life||.45),...data});if(v.length>32)v.shift()}
 const locked=u=>!!core.hardLocked?.(u)||u.silence>0;
 const pending=sw=>!!sw&&sw.hits.some(h=>!h.done);
 function times(){return [P.P.charge_level_1_time,P.P.charge_level_2_time,P.P.charge_level_3_time]}
 function elapsed(c){return c?(c.bank||0)+Math.max(0,now()-c.start):0}
 function chargeLevel(c){if(!c)return 0;let e=elapsed(c)+eps,t=times();return e<t[0]?0:e<t[1]?1:e<t[2]?2:3}
 function overcharged(c){return !!c&&elapsed(c)+eps>=times()[2]+P.P.overcharge_time}
 function chargeMultiplier(c){let l=Math.max(1,chargeLevel(c));return overcharged(c)?P.P.overcharge_multiplier:P.P.charge_multipliers[l-1]}
 function busy(u){let s=S(u);return !!(s.swing||s.tackle||s.offset||s.r||s.guard)}
 function setQCooldown(u,value){u.cd[0]=Math.max(u.cd[0]||0,value)}
 function qCooldown(u){let v=at(P.Q.cooldown,u,0),h=m.abilityHaste?.(u);return h?v*100/(100+h):v}

 // ---------- 连段 ----------
 // combo：可以接下一刀的窗口。nextStage 是第几刀（编号，时停不能平移），bank 是下一刀已经攒好的蓄力等级，swept 表示这个窗口已经横扫过一次；
 // free：还没花掉 Q 的冷却（架剑顶出去得到的窗口），过期不进冷却。
 function openCombo(u,nextStage,{bank=0,free=false,window=1,swept=false}={}){let s=S(u);s.combo={start:now(),until:now()+window,nextStage,bank,swept,free};if(!free)s.comboActive=true}
 function endCombo(u,reason){let s=S(u);if(!s.combo&&!s.comboActive)return;let spent=s.comboActive;s.combo=null;s.comboActive=false;s.crossUntil=0;if(spent)setQCooldown(u,reason==='q1-interrupt'?P.Q.interrupt_cooldown:qCooldown(u))}
 // 挥砍的后摇可以被 W/E/R 取消，连段照常保留
 function cutSwing(u){let s=S(u),sw=s.swing;if(!sw||pending(sw))return;s.swing=null;finishSwing(u,sw,true)}

 // ---------- 伤口 ----------
 const woundEntry=(u,t)=>S(u).wounds.find(w=>w.unitId===t.id&&w.life===(t._life||0)&&w.until>now());
 function wounds(u,t){return woundEntry(u,t)?.count||0}
 function addWound(u,t){if(!alive(t)||!champ(t)&&!large(t))return;let w=woundEntry(u,t);if(!w)S(u).wounds.push(w={unitId:t.id,life:t._life||0,count:0,until:0});w.count=Math.min(P.P.wound_max,w.count+1);w.until=now()+P.P.wound_duration}
 function takeWounds(u,t){let n=wounds(u,t);if(n)S(u).wounds=S(u).wounds.filter(w=>w.unitId!==t.id);return n}

 // ---------- 蓄力 ----------
 function startCharge(u,stage,level=0){let s=S(u);if(u.pendingAttack)m.abortAttack?.(u);else if(u.attackRecovery>0)m.cancelAttack?.(u);endGuard(u);
  s.charging={stage,start:now(),bank:level>0?times()[Math.min(3,level)-1]:0,angle:u.angle||0,aim:u.angle||0,released:false,event:null};s.combo=null;s.comboActive=true;s.crossUntil=0;s.perfectUntil=0;u.dest=null;return true}
 function canStartQ1(u){return alive(u)&&(u.skillRanks?.[0]||0)>0&&m.abilityCooldownRemaining(u,0)<=0&&!locked(u)}
 function busyEnd(s){return s.swing?s.swing.end:s.tackle?s.tackle.end:0}
 function qPress(u){let s=S(u);if(!alive(u)||locked(u)||s.r||s.offset&&!s.offset.success)return false;
  if(s.charging)return true;
  if(now()<s.crossUntil){s.offset=null;return startCross(u)}
  if(s.offset)return false;
  if(s.tackle?.hold)return true;
  // 出招途中按住 Q：招式一结束就接着蓄力
  if(s.swing||s.tackle||u.pendingAttack?.snapshot?.sweep){s.bufferQ??={released:false,aim:null};return true}
  if(s.combo&&now()<=s.combo.until+eps)return startCharge(u,s.combo.nextStage,s.combo.bank);
  if(canStartQ1(u))return startCharge(u,1,now()<s.perfectUntil?2:0);return false}
 function release(u,c,a){c.released=true;c.event??=event(u,0);if(a!=null)c.aim=a}
 function qRelease(u,point){let s=S(u),c=s.charging,a=point&&Math.hypot(point.x-u.x,point.y-u.y)>5?angleTo(u,point):null;
  if(c){if(!c.released)release(u,c,a);return true}
  if(s.tackle?.hold){s.tackle.hold=false;return true}
  if(s.bufferQ){if(u.pendingAttack||busyEnd(s)-now()<=P.P.input_buffer+eps){s.bufferQ.released=true;s.bufferQ.aim=a}else s.bufferQ=null;return true}
  if(s.swing)return false;
  if(!qPress(u))return false;if(s.charging)release(u,s.charging,a);else if(s.bufferQ){s.bufferQ.released=true;s.bufferQ.aim=a}return true}
 function useBuffer(u){let s=S(u),b=s.bufferQ;s.bufferQ=null;if(b&&qPress(u)&&s.charging&&b.released)release(u,s.charging,b.aim)}
 function steer(u,point){let s=S(u),c=s.charging||s.r||(s.offset&&!s.offset.swung?s.offset:null)||s.guard;if(!c||!point||c.released)return;if(Math.hypot(point.x-u.x,point.y-u.y)<5)return;c.aim=angleTo(u,point)}
 function turn(u,c,dt){if(c.aim==null)return;let d=wrap(c.aim-c.angle),step=Math.min(Math.abs(d),P.P.focus_turn_deg*RAD*dt);c.angle=wrap(c.angle+Math.sign(d)*step);u.angle=c.angle}
 function tickCharge(u,dt){let s=S(u),c=s.charging;if(!c)return;turn(u,c,dt);let t=times(),e=elapsed(c);
  if(c.released&&e+eps>=t[0])return swingQ(u);
  if(e+eps>=t[2]+P.P.overcharge_time+P.P.overcharge_auto_release){release(u,c);swingQ(u)}}

 // ---------- 挥砍与碰撞 ----------
 function rectHits(u,origin,angle,range,width){let out=[],cos=Math.cos(angle),sin=Math.sin(angle);for(let t of m.nearby(origin,range+120,v=>foe(u,v))){let x=t.x-origin.x,y=t.y-origin.y,r=t.radius||20,along=x*cos+y*sin,side=-x*sin+y*cos;if(along<-r||along>range+r||Math.abs(side)>width/2+r)continue;out.push({t,frac:Math.max(0,Math.min(1,along/range))})}return out}
 function arcHits(u,angle,radius,deg){return m.nearby(u,radius+80,v=>foe(u,v)).filter(t=>{let d=dist(u,t),r=t.radius||20;return d<=radius+r&&(d<=r+25||Math.abs(wrap(angleTo(u,t)-angle))<=deg*RAD/2)})}
 function zone(frac){return frac<P.P.hit_root_end?P.P.hit_root_ratio:frac<P.P.hit_mid_end?P.P.hit_mid_ratio:P.P.hit_tip_ratio}
 function hit(u,t,amount,e,hitIndex,abilityId,extra={}){if(!(amount>0)||!Number.isFinite(amount))return false;let ok=m.deal(t,amount,u,'physical',{event:e,once:true,hitIndex,abilityId,greatSword:true,...extra});if(ok)S(u).stats.hits++;return ok}
 const blade=(u,angle)=>({x:u.x-Math.cos(angle)*15,y:u.y-Math.sin(angle)*15});
 function swingQ(u){let s=S(u),c=s.charging;s.charging=null;let stage=c.stage,g=P['Q'+stage],level=Math.max(1,chargeLevel(c)),base=(at(g.damage,u,0)+g.bonus_ad_ratio*bonusAD(u))*chargeMultiplier(c),angle=c.angle;u.angle=angle;s.stats.swings++;
  let hits=stage===3?[{at:now()+g.first_impact,ratio:g.first_hit_ratio,idx:'q3a'},{at:now()+g.second_impact,ratio:g.second_hit_ratio,idx:'q3b',power:true,wound:level>=P.P.wound_min_level}]:[{at:now()+g.impact,ratio:1,idx:'q'+stage,wound:level>=P.P.wound_min_level}];
  s.swing={start:now(),kind:'Q',stage,level,over:overcharged(c),angle,base,range:g.attack_range,width:g.attack_width,hits,end:hits[hits.length-1].at+g.recovery,event:c.event||event(u,0),power:[]};
  fx(u,'charge-release',u,{angle,level,stage,life:.3})}
 function startCross(u){let s=S(u),w=P.W,angle=u.angle||0,next=Math.max(2,s.combo?.nextStage||2);s.crossUntil=0;s.combo=null;s.comboActive=true;
  s.swing={start:now(),kind:'CROSS',next,angle,range:w.cross_range,width:w.cross_width,hits:[{at:now()+w.cross_first_impact,amount:at(w.cross_slash_damage,u,1)+w.cross_slash_ratio*bonusAD(u),idx:'x1'},{at:now()+w.cross_second_impact,amount:at(w.cross_slash_damage_2,u,1)+w.cross_slash_ratio_2*bonusAD(u),idx:'x2',slow:true,wound:true}],end:now()+w.cross_second_impact+w.cross_recovery,event:event(u,0)};s.stats.swings++;return true}
 function resolveHit(u,sw,h){for(let {t,frac} of rectHits(u,blade(u,sw.angle),sw.angle,sw.range,sw.width)){let amount=(h.amount??sw.base*(h.ratio??1))*zone(frac);
   if(h.power&&sw.power.includes(t.id))amount*=1+P.Q3.power_hit_bonus;
   if(!hit(u,t,amount,sw.event,h.idx,sw.kind==='R'?3:sw.kind==='W'?1:0))continue;
   // 真·蓄力斩：第一击打中有伤口的目标，第二击变成强击
   if(h.idx==='q3a'&&wounds(u,t))sw.power.push(t.id);
   if(h.wound)addWound(u,t);
   if(h.slow&&champ(t)&&alive(t))m.slow(t,P.W.cross_slow,P.W.cross_slow_duration,u,null,'gs-cross:'+u.id)}
  fx(u,'slash',u,{angle:sw.angle,range:sw.range,width:sw.width,swing:sw.kind,level:sw.level||0,power:!!(h.power&&sw.power.length),life:.35})}
 function tickSwing(u){let s=S(u),sw=s.swing;if(!sw)return;for(let h of sw.hits)if(!h.done&&now()+eps>=h.at){h.done=true;resolveHit(u,sw,h);if(s.swing!==sw)return}if(now()+eps<sw.end)return;s.swing=null;finishSwing(u,sw)}
 function finishSwing(u,sw,cut=false){let s=S(u);
  if(sw.kind==='Q'){if(sw.stage<3)openCombo(u,sw.stage+1,{bank:sw.stage===2?1:0,window:P['Q'+sw.stage].input_window});else endCombo(u,'q3')}
  else if(sw.kind==='CROSS')openCombo(u,sw.next,{bank:sw.next===3?1:0,window:P.W.cross_chain_window});
  else if(sw.kind==='W'&&sw.keep)openCombo(u,sw.keep.nextStage,{...sw.keep,window:P.W.chain_window});
  if(!cut)useBuffer(u)}

 // ---------- 普攻：强横扫斩 ----------
 // 连段窗口里的普攻照常走普攻流程（攻击特效、暴击都在），命中时再扫一圈。
 function sweep(u,t){let s=S(u),g=P.SWEEP,c=s.combo;if(!c||c.swept)return;let angle=angleTo(u,t),amount=at(g.damage,u,0)+g.bonus_ad_ratio*bonusAD(u),e=event(u,0);u.angle=angle;
  for(let v of arcHits(u,angle,g.radius,g.arc_deg))if(hit(u,v,amount,e,'sweep',0))addWound(u,v);
  c.swept=true;c.bank=Math.max(1,c.bank||0);c.start=now();c.until=now()+g.window;fx(u,'sweep',u,{angle,range:g.radius,arc:g.arc_deg,life:.35})}

 // ---------- E 铁山靠 / 架剑格挡 ----------
 const chained=s=>!!(s.charging||s.combo);
 function startTackle(u,angle,e){let s=S(u),g=P.E,c=s.charging,w=s.combo;
  // 蓄力中撞出去，下一刀就是下一段；连段窗口里撞出去，段数不变；架剑时顶出去，直接接强蓄力斩（Q 就绪时）
  let next=c?Math.min(3,c.stage+1):w?w.nextStage:canStartQ1(u)?2:0,free=c?false:w?w.free:true,kept=c?chargeLevel(c):w?.bank||0,hold=!!c&&!c.released;
  s.charging=null;s.combo=null;s.guard=null;u.angle=angle;u.dest=null;
  let to={x:u.x+Math.cos(angle)*g.dash_distance,y:u.y+Math.sin(angle)*g.dash_distance};if(core.safePoint)to=core.safePoint(u,to,u.radius||22);
  core.startDisplacement(u,to,{type:'DASH',duration:g.duration,source:u,abilityId:2});core.apply(u,'CC_IMMUNITY',g.hyper_armor_duration,u,{uniqueKey:'gs-tackle:'+u.id,abilityId:2,tag:'GS_HYPER_ARMOR'});
  s.tackle={start:now(),end:now()+g.duration,hitAt:now()+g.hit_at,angle,event:e,next,free,kept,hold,precise:false,hit:false};fx(u,'tackle',u,{angle,life:g.duration})}
 function tickTackle(u){let s=S(u),k=s.tackle;if(!k)return;let g=P.E;
  if(!k.hit&&now()+eps>=k.hitAt){k.hit=true;let dmg=at(g.damage,u,2)+g.bonus_ad_ratio*bonusAD(u);for(let t of arcHits(u,k.angle,g.hit_radius,g.hit_arc_deg))hit(u,t,dmg,k.event,'tackle',2)}
  if(now()+eps<k.end)return;s.tackle=null;if(!k.next){s.bufferQ=null;return}
  let bank=k.precise?k.kept:0;if(k.hold&&!locked(u)){let aim=u.angle;startCharge(u,k.next,bank);s.charging.aim=aim;return}
  openCombo(u,k.next,{bank,free:k.free,window:g.chain_window});useBuffer(u)}
 function startGuard(u,angle,e){let s=S(u);u.angle=angle;u.dest=null;s.guard={start:now(),end:now()+P.GUARD.duration,angle,aim:angle,perfect:false,event:e}}
 function endGuard(u){let s=S(u),k=s.guard;if(!k)return;s.guard=null;if(!k.perfect)u.cd[2]=Math.max(0,(u.cd[2]||0)-P.GUARD.cooldown_refund*(m.abilityCooldown?.(u,2)??at(P.E.cooldown,u,2)))}
 function guarded(t,source){let k=S(t).guard;return !!k&&(!source||Math.abs(wrap(angleTo(t,source)-k.angle))<=P.GUARD.arc_deg*RAD/2)}

 // ---------- W 相杀上捞斩 ----------
 function startOffset(u,angle,e){let s=S(u),g=P.W,c=s.charging,w=s.combo;endGuard(u);
  // 从连段里举剑：段数留着，上捞之后接着砍
  let keep=c?{nextStage:c.stage,bank:0,free:false}:w?{nextStage:w.nextStage,bank:w.bank,free:w.free}:null;s.charging=null;s.combo=null;u.angle=angle;u.dest=null;
  s.offset={start:now(),windowStart:now()+g.offset_window_start,readyAt:now()+g.ready_duration,angle,aim:angle,event:e,keep,early:false,success:false,swung:false,end:now()+g.ready_duration+g.recovery}}
 function offsetActive(t,source){let o=S(t).offset;if(!o||o.success||o.swung)return false;if(now()+eps<o.windowStart||now()>o.readyAt+P.W.offset_window_end_grace)return false;if(!champ(source)||dist(t,source)>P.W.offset_range)return false;return Math.abs(wrap(angleTo(t,source)-o.angle))<=P.W.offset_arc_deg*RAD/2}
 function offsetSuccess(u,source){let s=S(u),o=s.offset,g=P.W;o.success=o.swung=true;o.end=now()+.15;s.stats.offsets++;core.apply(u,'CC_IMMUNITY',g.offset_hyper_armor,u,{uniqueKey:'gs-offset:'+u.id,abilityId:1,tag:'GS_HYPER_ARMOR'});
  let dmg=at(g.damage,u,1)+at(g.offset_bonus_damage,u,1)+(g.bonus_ad_ratio+g.offset_bonus_ad_ratio)*bonusAD(u);
  // 伤害在下一刻结算，避免在对方伤害结算途中递归。
  s.pendingOffset={target:source,damage:dmg,at:now(),event:o.event,life:source._life||0};
  u.cd[1]=Math.max(Math.min(u.cd[1]||0,g.min_cooldown),(u.cd[1]||0)-g.offset_cd_reduction);
  if(o.keep)openCombo(u,o.keep.nextStage,{...o.keep,window:g.offset_followup_window});s.crossUntil=now()+g.offset_followup_window;u.angle=angleTo(u,source);fx(u,'offset',u,{angle:u.angle,life:.5});env.ring?.(u.x,u.y,60,'#ffcf8a',.3)}
 function tickOffset(u,dt){let s=S(u),o=s.offset,g=P.W;
  if(s.pendingOffset){let q=s.pendingOffset,t=q.target;s.pendingOffset=null;if(alive(t)&&(t._life||0)===q.life&&hit(u,t,q.damage,q.event,'offset',1)&&alive(t)){let a=angleTo(u,t),to={x:t.x+Math.cos(a)*g.offset_knockback,y:t.y+Math.sin(a)*g.offset_knockback};core.startDisplacement(t,core.safePoint?core.safePoint(t,to,t.radius||22,{forced:true}):to,{type:'KNOCKBACK',duration:.2,source:u,abilityId:1})}}
  if(!o)return;
  if(!o.swung){turn(u,o,dt);if(o.early&&now()+eps>=o.start+g.early_release)o.readyAt=Math.min(o.readyAt,now());
   if(now()+eps>=o.readyAt){s.offset=null;s.swing={start:now(),kind:'W',angle:o.angle,range:g.attack_range,width:g.attack_width,base:at(g.damage,u,1)+g.bonus_ad_ratio*bonusAD(u),hits:[{at:now(),idx:'w'}],end:now()+g.recovery,event:o.event,keep:o.keep,power:[]};s.stats.swings++}return}
  if(now()+eps>=o.end)s.offset=null}

 // ---------- R 集中弱点攻击 → 真·蓄力斩 ----------
 function startR(u,angle,e){let s=S(u),g=P.R,level=chargeLevel(s.charging);endGuard(u);s.charging=null;endCombo(u,'r');s.bufferQ=null;u.angle=angle;u.dest=null;
  s.r={start:now(),phase:'thrust',thrustAt:now()+g.thrust_impact,chargeAt:now()+g.charge_duration-level*g.level_cut,angle,aim:angle,event:e,level}}
 function thrust(u){let s=S(u),r=s.r,g=P.R,any=false;r.base=at(g.damage,u,3)+g.bonus_ad_ratio*ChampionRules.ultimateAD(u,'bonus');
  for(let {t,frac} of rectHits(u,blade(u,r.angle),r.angle,g.thrust_range,g.thrust_width)){if(!hit(u,t,r.base*g.thrust_ratio*zone(frac),r.event,'r-thrust',3))continue;any=true;if(!alive(t))continue;
   if(champ(t))m.slow(t,g.thrust_slow,g.thrust_slow_duration,u,null,'gs-thrust:'+u.id);
   let n=takeWounds(u,t);if(n){let burst=n*g.wound_max_hp*t.maxHp;hit(u,t,champ(t)?burst:Math.min(burst,n*g.wound_monster_cap),r.event,'r-wound',3,{maxHpDamage:true});fx(u,'burst',t,{count:n,life:.5})}}
  fx(u,'slash',u,{angle:r.angle,range:g.thrust_range,width:g.thrust_width,swing:'THRUST',level:2,life:.3});
  if(any){r.phase='slam';r.slamAt=now();return}
  // 没刺中：不接落剑，返还一部分冷却（偷来的大招只有一次，不返还）
  s.r=null;s.swing={start:r.start,kind:'THRUST',angle:r.angle,range:g.thrust_range,width:g.thrust_width,hits:[],end:now()+g.recovery,event:r.event,power:[]};if(!u.chainState?.borrow)u.cd[3]=(u.cd[3]||0)*(1-g.miss_refund)}
 function slamPower(r){let g=P.R,k=Math.max(0,Math.min(1,(now()-r.slamAt)/Math.max(.01,r.chargeAt-r.slamAt)));return g.slam_ratio[0]+(g.slam_ratio[1]-g.slam_ratio[0])*k}
 function tickR(u,dt){let s=S(u),r=s.r,g=P.R;if(!r)return;turn(u,r,dt);if(r.phase==='thrust'){if(now()+eps>=r.thrustAt)thrust(u);return}
  if(!r.drop&&now()+eps<r.chargeAt)return;let base=r.base*slamPower(r);s.r=null;s.stats.swings++;
  s.swing={start:now(),kind:'R',level:3,angle:r.angle,range:g.attack_range,width:g.attack_width,base,hits:[{at:now()+g.impact,idx:'r'}],end:now()+g.impact+g.recovery,event:r.event,power:[]};fx(u,'r-drop',u,{angle:r.angle,life:.6})}

 m.registerBehavior(ID,(u,c,skill,e)=>{let s=S(u),angle=c?.angle??u.angle??0;if(c.i>0)cutSwing(u);if(c.i===1)startOffset(u,angle,e);else if(c.i===2)(chained(s)?startTackle:startGuard)(u,angle,e);else if(c.i===3)startR(u,angle,e)},{attackTiming:{windup:.3,recovery:.3}});

 m.heroHooks[ID]={
  isMelee:()=>true,
  recast(u,i,point){let s=S(u);if(i===0)return qRelease(u,point);
   if(i===1&&s.offset){if(s.offset.swung)return false;return s.offset.early=true}
   if(i===2&&s.guard){startTackle(u,point&&dist(u,point)>5?angleTo(u,point):s.guard.angle,event(u,2));return true}
   if(i===3&&s.r){if(s.r.phase!=='slam')return false;return s.r.drop=true}},
  cooldown(u,i,v){return i===0?0:v},
  validate(u,i){let s=S(u);return i===0||!(s.r||s.offset||s.tackle||pending(s.swing))},
  tick(u,dt){let s=S(u);if(!alive(u))return;tickCharge(u,dt);tickTackle(u);tickOffset(u,dt);tickR(u,dt);tickSwing(u);
   if(s.guard){turn(u,s.guard,dt);if(core.hardLocked?.(u))s.guard=null;else if(now()+eps>=s.guard.end)endGuard(u)}
   let idle=!s.charging&&!s.swing&&!s.tackle&&!s.offset&&!s.r&&!u.pendingAttack;
   if(s.bufferQ&&idle)useBuffer(u);
   if(idle&&!s.charging){if(s.combo&&now()>s.combo.until+eps)endCombo(u,'timeout');else if(s.comboActive&&!s.combo&&now()>=s.crossUntil)endCombo(u,'idle')}
   if(s.speedUntil&&now()>=s.speedUntil){s.speedUntil=0;m.recalc?.(u)}
   if(s.wounds.length)s.wounds=s.wounds.filter(w=>w.until>now());
   if(s.visuals.length)s.visuals=s.visuals.filter(v=>v.until>now())},
  canMove(u){let s=S(u);return !(s.charging||busy(u))},
  beforeAttack(u){let s=S(u);return !(s.charging||busy(u))},
  attackStart(u,t,snapshot,windup){let c=S(u).combo;if(!c||c.swept||now()>c.until+eps)return;snapshot.sweep=true;c.until=Math.max(c.until,now()+windup+.1)},
  attackHit(u,t,p){if(p.sweep)sweep(u,t)},
  derive(u){if(S(u).speedUntil>now())u.speed*=1+P.E.perfect_speed},
  reduceDamage(t,value,source,type,meta={}){let s=S(t),legal=legalAttack(t,source,meta,type);
   if(legal&&offsetActive(t,source)){offsetSuccess(t,source);return 0}
   let k=s.guard;if(k&&legal&&guarded(t,source)){let g=P.GUARD;
    if(!k.perfect&&champ(source)&&now()-k.start<=g.perfect_window+eps){k.perfect=true;s.perfectUntil=now()+g.perfect_chain_window;t.cd[2]=Math.min(t.cd[2]||0,g.perfect_cooldown);core.apply(t,'CC_IMMUNITY',g.perfect_cc_shield,t,{uniqueKey:'gs-perfect:'+t.id,tag:'GS_PERFECT_GUARD'});fx(t,'perfect',t,{life:.4});return 0}
    return type==='true'?value:value*(1-(type==='magic'?g.magic_reduction:g.physical_reduction))}
   if(s.tackle&&type!=='true'){let q=s.tackle,g=P.E;
    if(legal&&!q.precise&&now()-q.start<=g.perfect_window+eps&&(champ(source)||large(source)||epic(source))){q.precise=true;s.speedUntil=now()+g.perfect_speed_duration;m.recalc?.(t);fx(t,'precise',t,{life:.4})}
    return value*(1-(q.precise?g.perfect_reduction:g.damage_reduction))}
   return value},
  interrupt(u){let s=S(u);if(s.tackle)return;let q1=s.charging?.stage===1||s.swing?.kind==='Q'&&s.swing.stage===1&&pending(s.swing);
   s.charging=s.swing=s.offset=s.r=s.guard=s.bufferQ=null;s.crossUntil=s.perfectUntil=0;endCombo(u,q1?'q1-interrupt':'interrupt')},
  reset(u){if(u.greatswordState?.comboActive)setQCooldown(u,qCooldown(u));u.greatswordState=null}
 };

 // ---------- 绘制（敌我双方可见的命中区域、蓄力状态和伤口） ----------
 const levelColor=['#c9d3dc','#f4f8ff','#ffd15a','#fff1c0'];
 function rect(ctx,x,y,angle,range,width,fill,stroke,lw=2){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();ctx.rect(-15,-width/2,range+15,width);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}ctx.restore()}
 function sector(ctx,x,y,angle,radius,deg,fill,stroke,lw=3){let h=deg*RAD/2;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,radius,angle-h,angle+h);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
 function arc(ctx,x,y,angle,radius,deg,stroke,lw){let h=deg*RAD/2;ctx.beginPath();ctx.arc(x,y,radius,angle-h,angle+h);ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}
 // 月牙形剑光：外弧到内弧，两头收尖
 function crescent(ctx,x,y,angle,radius,deg,thick,fill){let h=deg*RAD/2;ctx.beginPath();ctx.arc(x,y,radius,angle-h,angle+h);let ix=x+Math.cos(angle)*thick*.9,iy=y+Math.sin(angle)*thick*.9;ctx.arc(x-(ix-x)*.15,y-(iy-y)*.15,radius-thick,angle+h*.97,angle-h*.97,true);ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
 function drawWounds(ctx,u,viewer,t){for(let w of S(u).wounds){if(!(w.until>t))continue;let v=units().find(x=>x.id===w.unitId);if(!v||!alive(v)||viewer&&v.team!==viewer.team&&env.visibleTo?.(viewer,v)===false)continue;let r=(v.radius||22)+14,fade=Math.min(1,(w.until-t)/1.5);ctx.save();ctx.globalAlpha=.35+.65*fade;ctx.translate(v.x,v.y);ctx.lineCap='round';
   for(let i=0;i<w.count;i++){ctx.save();ctx.rotate(-.7+i*1.4);for(let [c,lw] of [['#5a1410',9],['#ff6a4a',5],['#ffe2b8',2]]){ctx.beginPath();ctx.moveTo(-r*.95,r*.18);ctx.quadraticCurveTo(0,-r*.22,r*.95,r*.18);ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.stroke()}ctx.restore()}ctx.restore()}}
 function draw(ctx,viewer){let t=now();for(let u of units())if((u.hero===ID||u.chainState?.borrow?.hero===ID)&&u.greatswordState){let s=S(u);if(alive(u))drawWounds(ctx,u,viewer,t);
   if(!alive(u)||viewer&&u.team!==viewer.team&&env.visibleTo?.(viewer,u)===false)continue;
   let c=s.charging;if(c){let l=chargeLevel(c),ov=overcharged(c),g=P['Q'+c.stage],tt=times(),e=elapsed(c),k=Math.min(1,e/tt[2]);
    rect(ctx,u.x,u.y,c.angle,g.attack_range,g.attack_width,ov?'#ff5d4a18':'#ffd15a14',ov?'#ff7a6a99':levelColor[l]+'aa',2);
    // 刀尖那一截伤害最高，单独画亮
    ctx.save();ctx.translate(u.x,u.y);ctx.rotate(c.angle);ctx.fillStyle=ov?'#ff5d4a1c':'#ffe9a62a';ctx.fillRect(g.attack_range*P.P.hit_mid_end-15,-g.attack_width/2,g.attack_range*(1-P.P.hit_mid_end)+15,g.attack_width);ctx.restore();
    arc(ctx,u.x,u.y,-Math.PI/2+k*Math.PI,58,k*360,ov?(Math.sin(t*30)>0?'#ff5d4a':'#7a2a22'):levelColor[l],6);
    for(let i=0;i<3;i++){let a=-Math.PI/2+tt[i]/tt[2]*Math.PI*2;ctx.beginPath();ctx.arc(u.x+Math.cos(a)*58,u.y+Math.sin(a)*58,4,0,Math.PI*2);ctx.fillStyle=l>i?levelColor[i+1]:'#33414b';ctx.fill()}
    ctx.save();ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#0c1216cc';ctx.fillStyle=ov?'#ff8a7a':levelColor[l];let text=['斩','强斩','真·斩'][c.stage-1]+' '+(ov?'过蓄':['蓄力','一级','二级','三级'][l]);ctx.strokeText(text,u.x,u.y-78);ctx.fillText(text,u.x,u.y-78);ctx.restore()}
   if(s.r){let r=s.r,g=P.R;if(r.phase==='thrust'){let k=Math.min(1,(t-r.start)/g.thrust_impact);rect(ctx,u.x,u.y,r.angle,g.thrust_range,g.thrust_width,'#ff8a5a18','#ffb38acc',3);rect(ctx,u.x,u.y,r.angle,g.thrust_range*k,g.thrust_width*.35,'#ffd9b055',null)}
    else{let k=Math.min(1,(t-r.slamAt)/Math.max(.01,r.chargeAt-r.slamAt));rect(ctx,u.x,u.y,r.angle,g.attack_range,g.attack_width,'#ffe08a18','#ffe08acc',3);rect(ctx,u.x,u.y,r.angle,g.attack_range*k,g.attack_width,'#fff1c044',null)}}
   if(s.offset&&!s.offset.swung){let o=s.offset,live=t>=o.windowStart;sector(ctx,u.x,u.y,o.angle,140,P.W.offset_arc_deg,live?'#ffb34733':'#ffb34714',live?'#ffcf8a':'#ffcf8a66',live?4:2)}
   if(s.guard){let g=P.GUARD,ok=t-s.guard.start<=g.perfect_window,k=Math.max(0,(s.guard.end-t)/g.duration);sector(ctx,u.x,u.y,s.guard.angle,84,g.arc_deg,ok?'#fff6d833':'#9fc6e01c',null);arc(ctx,u.x,u.y,s.guard.angle,84,g.arc_deg,ok?'#fff6d8':'#5b7688',ok?6:3);if(!ok)arc(ctx,u.x,u.y,s.guard.angle,84,g.arc_deg*k,'#9fd0ee',4)}
   if(t<s.crossUntil||t<s.perfectUntil){ctx.beginPath();ctx.arc(u.x,u.y,46+4*Math.sin(t*14),0,Math.PI*2);ctx.strokeStyle='#ffcf8acc';ctx.lineWidth=4;ctx.stroke()}
   for(let v of s.visuals){let k=Math.max(0,Math.min(1,(t-v.started)/Math.max(.01,v.until-v.started)));ctx.save();ctx.globalAlpha=1-k;
    if(v.kind==='slash'){let col=v.swing==='R'?'#fff1c0':v.swing==='THRUST'?'#ffb38a':v.power?'#ffb347':v.level>=3?'#fff1c0':v.level===2?'#ffd15a':'#f4f8ff';rect(ctx,v.x,v.y,v.angle,v.range,v.width,col+'2e',null);
     // 落剑的剑痕：中间一道亮线，两侧收尖
     ctx.translate(v.x,v.y);ctx.rotate(v.angle);let w=v.width*(v.swing==='THRUST'?.3:.42)*(1-.5*k);ctx.beginPath();ctx.moveTo(-10,0);ctx.quadraticCurveTo(v.range*.55,-w,v.range+12,0);ctx.quadraticCurveTo(v.range*.55,w,-10,0);ctx.fillStyle=col+'aa';ctx.fill();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(v.range+8,0);ctx.strokeStyle='#ffffff';ctx.lineWidth=v.power||v.swing==='R'?7:4;ctx.stroke()}
    else if(v.kind==='sweep'){crescent(ctx,v.x,v.y,v.angle,v.range,v.arc,v.range*.45,'#ffd15a66');arc(ctx,v.x,v.y,v.angle,v.range*(.97+.03*k),v.arc*.9,'#fff6d8',5)}
    else if(v.kind==='r-drop')rect(ctx,v.x,v.y,v.angle,P.R.attack_range*(.4+.6*k),P.R.attack_width,'#fff1c055','#ffe08a',6);
    else if(v.kind==='offset'||v.kind==='burst'){ctx.translate(v.x,v.y);ctx.strokeStyle=v.kind==='burst'?'#ff8a5a':'#ffcf8a';ctx.lineWidth=5;ctx.lineCap='round';let n=v.kind==='burst'?6*(v.count||1):8;for(let i=0;i<n;i++){let a=(v.angle||0)+i*Math.PI*2/n;ctx.beginPath();ctx.moveTo(Math.cos(a)*25,Math.sin(a)*25);ctx.lineTo(Math.cos(a)*(50+60*k),Math.sin(a)*(50+60*k));ctx.stroke()}}
    else if(v.kind==='perfect'||v.kind==='precise'){ctx.beginPath();ctx.arc(v.x,v.y,40+50*k,0,Math.PI*2);ctx.strokeStyle=v.kind==='perfect'?'#fff6d8':'#ffd15a';ctx.lineWidth=6;ctx.stroke()}
    else if(v.kind==='tackle')sector(ctx,v.x,v.y,v.angle,P.E.hit_radius,P.E.hit_arc_deg,'#ffd15a22','#ffd15a88',2);
    ctx.restore()}}}
 function aim(ctx,u,i,point){let a=angleTo(u,point),s=S(u);if(i===0){let g=P['Q'+(s.charging?.stage||s.combo?.nextStage||1)];rect(ctx,u.x,u.y,a,g.attack_range,g.attack_width,'#ffd15a22','#ffd15a',2);return true}
  if(i===1){sector(ctx,u.x,u.y,a,140,P.W.offset_arc_deg,'#ffb34722','#ffcf8a',2);rect(ctx,u.x,u.y,a,P.W.attack_range,P.W.attack_width,null,'#ffcf8a88',2);return true}
  if(i===2){if(chained(s)||s.guard)sector(ctx,u.x+Math.cos(a)*P.E.dash_distance,u.y+Math.sin(a)*P.E.dash_distance,a,P.E.hit_radius,P.E.hit_arc_deg,'#ffd15a22','#ffd15a',2);else sector(ctx,u.x,u.y,a,84,P.GUARD.arc_deg,'#9fd0ee22','#9fd0ee',2);return true}
  if(i===3){rect(ctx,u.x,u.y,a,P.R.thrust_range,P.R.thrust_width,'#ffb38a22','#ffb38a',2);rect(ctx,u.x,u.y,a,P.R.attack_range,P.R.attack_width,null,'#ffe08a88',2);return true}return false}
 // 按键上的字跟着能接的招式变
 function icon(u,i){let s=S(u);if(i===0)return now()<s.crossUntil?'十':['斩','强','真'][(s.charging?.stage||s.combo?.nextStage||1)-1];if(i===2)return chained(s)||s.guard||s.swing?.kind==='Q'&&s.swing.stage<3?'靠':'挡';if(i===3)return s.r?'落':'贯';return '捞'}

 m.greatsword={now,state:S,params:P,beginCharge:qPress,qPress,qRelease,cancelCharge:()=>{},steer,draw:(ctx,viewer)=>draw(ctx,viewer),aim,icon,qIcon:u=>icon(u,0),wounds,addWound,chargeLevel,chargeMultiplier,elapsed,times,overcharged,zone,rectHits,endCombo,busy,chained};
};
})();
