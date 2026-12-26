/* V22 端游装备的效果。数据在 items-live-v22.js（C.items / C.itemParams），这里只写逻辑，数值一律从参数表读取。
 * 必须在其他装备层之后加载：createItemEffects 最外层，治疗/护盾强度按“谁给出的”结算。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,I=window.ItemSystem,create=window.createItemEffects;if(!C?.newItems22||!I||!create||create.live22)return;
const P=id=>C.itemParams[id]||{},idOf=v=>typeof v==='string'?v:v?.id,sup=(u,id)=>!!window.ItemPassivesV20?.suppressed?.(u,id);
const has=(u,id)=>(u?.items||[]).some(v=>idOf(v)===id),own=(u,id)=>has(u,id)&&!sup(u,id);
const NEW=new Set(C.newItems22),X=u=>I.state(u).v22??={cd:{},recent:{},sun:{},charge:0,roa:0,yuntal:0,hubris:0,dyn:{}};
// 复用装备原有的结算、唯一被动和冷却。只有这些类型由手机操作层自动触发。
const AUTO=Object.freeze({
 youmuu:'与英雄交战且正在追击或低血撤退时加速',
 hydra:'近身普攻命中后自动血斩', component_cleave:'近身普攻命中后自动新月',
 profane:'近身普攻命中后自动斩击',stride:'近身普攻命中英雄后自动减速',
 titanic:'普攻命中后强化下一次攻击', gunblade:'命中射程内敌方英雄时自动发射',
 actualizer:'技能命中敌方英雄后自动强化',vow:'自动绑定附近友方英雄，优先射手',
 locket:'附近队友或自己受伤且生命降至 50% 时自动护盾',
 redemption:'附近队友或自己受伤且生命降至 35% 时自动救赎',
 shurelya:'附近队友或自己受伤且生命降至 45% 时全队加速',
 potion:'生命降至 55% 且离开商店后自动饮用'
});
const automatic=id=>AUTO[P(id).active_type];
window.MobileItems={automatic,manual:id=>!!P(id).active_type&&P(id).active_type!=='none'&&!automatic(id)};
for(const it of C.items){
 const help=automatic(it.id);if(!help)continue;
 const format=s=>s.replace(/（主动）/g,'（自动）').replace('；主动对','；自动对');
 for(const k of ['desc','passive'])if(typeof it[k]==='string')it[k]=format(it[k]);
 P(it.id).triggerHint=help;
}
const ENERGY=['STORMRAZOR','RAPID_FIRECANNON','STATIKK_SHIV','VOLTAIC_CYCLOSWORD'],LIFE=['IMMORTAL_SHIELDBOW','MAW_OF_MALMORTIUS','PROTOPLASM_HARNESS','C_3155'],FLOW=['archangel','MANAMUNE','WHISPERING_CIRCLET'],ETERNAL=['ROD_OF_AGES','C_3803'],ENCHANT=new Set(['MOONSTONE_RENEWER','ECHOES_OF_HELIA']);
const HARD=['SLEEP','STUN','ROOT','AIRBORNE','SUPPRESSION'],lerp=(a,b,l)=>a+(b-a)*(Math.max(1,Math.min(18,l||1))-1)/17;

// —— 属性 ——
const resolve0=window.ItemStatsResolver.resolve;
window.ItemStatsResolver.resolve=function(base,hero,items,e={}){
 const out=resolve0(base,hero,items,e),list=(items||[]).map(v=>I.get(idOf(v))).filter(Boolean),ids=new Set(list.map(i=>i.id)),st=e.itemState||{},s=st.v22||{},d=s.dyn||{},probe={items},on=id=>ids.has(id)&&!sup(probe,id);
 const flat=k=>list.reduce((n,i)=>n+(i.stats?.[k]||0),0),apMul=ids.has('deathcap')?1+P('deathcap').total_ap_multiplier:1,ap=n=>{out.ap+=n*apMul},hp=n=>{out.hp+=n;out.bonusHp+=n},mana=out.mana>0;
 out.healShieldPower=out.healShieldPower||0;
 if(on('warmog')&&P('warmog').item_hp_amp)hp(flat('hp')*P('warmog').item_hp_amp);
 if(on('ROD_OF_AGES')&&s.roa>0){const p=P('ROD_OF_AGES');hp(p.hp*s.roa);if(mana)out.mana+=p.mana*s.roa;ap(p.ap*s.roa)}
 if(mana&&(ids.has('MANAMUNE')||ids.has('WHISPERING_CIRCLET')))out.mana+=st.tearMana||0;
 for(const id of ['MANAMUNE','MURAMANA'])if(mana&&on(id))out.attack+=out.mana*P(id).mana_ad;
 for(const id of ['WHISPERING_CIRCLET','DIADEM_OF_SONGS'])if(mana&&on(id))out.healShieldPower+=Math.max(0,out.mana-base.mana)*P(id).power_per_mana;
 if(on('DAWNCORE')){const k=flat('baseManaRegenPct');ap(P('DAWNCORE').ap_per*k);out.healShieldPower+=P('DAWNCORE').power_per*k}
 if(d.hp)hp(d.hp);if(d.ad)out.attack+=d.ad;if(d.ap)ap(d.ap);if(d.as)out.bonusAS+=d.as;if(d.omnivamp)out.omnivamp=(out.omnivamp||0)+d.omnivamp;
 if(d.haste){out.abilityHaste+=d.haste;out.itemHaste=(out.itemHaste||0)+d.haste;out.haste=(out.haste||0)+d.haste}
 if(d.speed||d.movePct){const k=1+(out.movePct||0);out.speed=Math.min(C.maximumMoveSpeed||700,(out.speed/k+(d.speed||0))*(k+(d.movePct||0)))}
 if(d.tenacity)out.itemTenacity=1-(1-(out.itemTenacity||0))*(1-d.tenacity);if(d.manaRegen)out.manaRegen*=1+d.manaRegen;
 if(on('YUN_TAL_WILDARROWS'))out.crit+=Math.min(P('YUN_TAL_WILDARROWS').crit_max,s.yuntal||0);
 if(on('ATMAS_RECKONING'))out.crit+=Math.min(P('ATMAS_RECKONING').cap,out.bonusHp/100*P('ATMAS_RECKONING').per_100);
 let scale=d.scale||1;if(on('heartsteel')&&P('heartsteel').size_per_1000)scale*=1+Math.min(P('heartsteel').size_cap,out.hp/1000*P('heartsteel').size_per_1000);if(scale!==1)out.itemModelScale=(out.itemModelScale||1)*scale;
 return out;
};
const cleanup0=I.cleanupRemoved;I.cleanupRemoved=(u,id)=>{cleanup0(u,id);const s=I.state(u);if(id==='MANAMUNE'||id==='WHISPERING_CIRCLET')s.tearMana=0;if(!s.v22)return;if(id==='YUN_TAL_WILDARROWS')s.v22.yuntal=0;if(id==='ROD_OF_AGES'){s.v22.roa=0;s.v22.roaNext=null}if(id==='CULL')s.v22.cull=0;if(ENERGY.includes(id)&&!ENERGY.some(k=>has(u,k)))s.v22.charge=0};

window.createItemEffects=function(env,m){
 const base=create(env,m),core=m.core,now=env.time,units=env.units,live=u=>u&&u.hp>0&&!(u.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const champ=t=>t?.type==='hero'&&!t.tentacle,epic=t=>t?.type==='monster'&&(t.epic||t.monsterType==='EPIC_MONSTER'),structure=t=>['tower','nexus','inhibitor'].includes(t?.type);
 const foe=(u,t)=>live(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!t.tentacle&&!(t.untargetable>0),near=(p,r,f)=>m.nearby(p,r,f);
 const foes=(u,p,r)=>near(p,r+80,t=>foe(u,t)&&dist(p,t)<=r+(t.radius||0)),allies=(u,p,r)=>units().filter(t=>champ(t)&&t.team===u.team&&live(t)&&dist(p,t)<=r);
 const ability=a=>!a.itemEffect&&!a.runeProc&&!a.basic&&Number.isInteger(a.event?.index)&&a.event.index>=0&&a.event.index<=3;
 const part=a=>a.onHitEffectScale??a.onHitStackEffectiveness??a.onHitEffectiveness??1,bonusAD=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0)),isMelee=(u,a={})=>a.melee??m.isMelee(u);
 const item=(id,extra={})=>({itemEffect:true,itemId:id,...extra}),hasNew=u=>(u.items||[]).some(v=>NEW.has(idOf(v)));
 const haste=u=>1+(m.runeEffects?.itemHaste?.(u)||0)/100,left=(u,k)=>Math.max(0,(X(u).cd[k]||0)-now()),ready=(u,k)=>left(u,k)<=0,start=(u,k,t)=>{X(u).cd[k]=now()+t/haste(u)};
 const rush=(u,amount,duration,key)=>core.apply(u,'MOVE_SPEED_BUFF',duration,u,{amount,tenacity:false,refresh:true,uniqueKey:'item22:'+key});
 const fx=(id,u,t,extra={})=>{core.emit('ItemEffect',u,t||u,{itemId:id,...extra});env.itemFeedback?.(id,u,t,extra)};
 const burns=new Set,marked=new Set,blessings=[],bolts=[];

 // —— 临时属性：统一汇总，变化时才重新计算 ——
 function gather(u){const s=X(u),T=now(),d={},add=(k,v)=>{if(v)d[k]=(d[k]||0)+v};
  if(s.yunUntil>T&&own(u,'YUN_TAL_WILDARROWS'))add('as',P('YUN_TAL_WILDARROWS').as);
  if(s.hexUntil>T&&own(u,'EXPERIMENTAL_HEXPLATE'))add('as',m.isMelee(u)?P('EXPERIMENTAL_HEXPLATE').as_melee:P('EXPERIMENTAL_HEXPLATE').as_ranged);
  if(s.fiend?.until>T&&s.fiend.left>0&&own(u,'FIENDHUNTER_BOLTS'))add('as',P('FIENDHUNTER_BOLTS').as);
  if(s.ardentUntil>T)add('as',P('ARDENT_CENSER').as);
  if(s.pipeUntil>T)add('as',s.pipeAS);if(s.pipeMoveUntil>T)add('speed',P('BANDLEPIPES').move);
  if(s.staffUntil>T){add('ap',P('STAFF_OF_FLOWING_WATER').ap_buff);add('haste',P('STAFF_OF_FLOWING_WATER').haste)}
  if(s.hubrisUntil>T&&own(u,'HUBRIS')){const p=P('HUBRIS');add('ad',(p.base+p.per*(s.hubris||0))*(m.isMelee(u)?1:p.ranged))}
  if(s.feastUntil>T&&own(u,'ENDLESS_HUNGER'))add('omnivamp',P('ENDLESS_HUNGER').vamp);
  if(s.mawVamp&&own(u,'MAW_OF_MALMORTIUS'))add('omnivamp',P('MAW_OF_MALMORTIUS').vamp);
  if(s.protoUntil>T){const p=P('PROTOPLASM_HARNESS');add('hp',s.protoHp);add('movePct',p.move);add('tenacity',p.tenacity);d.scale=(d.scale||1)*1.15}
  if(s.elixir&&s.elixirUntil>T){if(s.elixir==='ELIXIR_OF_IRON'){add('hp',300);d.tenacity=1-(1-(d.tenacity||0))*.75;d.scale=(d.scale||1)*1.1}else if(s.elixir==='ELIXIR_OF_SORCERY'){add('ap',50);add('manaRegen',.15)}else add('ad',30)}
  if(own(u,'TERMINUS')){d.light=s.lightUntil>T?s.light||0:0;d.dark=s.darkUntil>T?s.dark||0:0}
  if(s.cycloUntil>T&&own(u,'VOLTAIC_CYCLOSWORD'))d.leth=m.isMelee(u)?P('VOLTAIC_CYCLOSWORD').leth_melee:P('VOLTAIC_CYCLOSWORD').leth_ranged;
  if(own(u,'BLACKFIRE_TORCH')){let n=0;for(const t of burns)if(t.black22?.[u.id]?.until>T&&(champ(t)||epic(t)||t.type==='monster'&&(t.large||(t.maxHp||0)>=1200)))n++;if(n)d.fire=n}
  if(own(u,'OVERLORDS_BLOODMAIL')){const p=P('OVERLORDS_BLOODMAIL');d.rage=Math.round(100*p.missing_ad*Math.min(1,(1-u.hp/Math.max(1,u.maxHp))/p.missing_cap))/100}
  return d}
 function sync(u){if(!u||u.type!=='hero')return;const s=X(u),d=gather(u),key=JSON.stringify(d);if(key===(s.key??'{}'))return;const before=s.dyn?.hp||0,hp=u.hp;s.key=key;s.dyn=d;m.recalc(u);
  /* 临时最大生命到期：只收回上限，不会因此把人扣死 */if((d.hp||0)<before&&live(u)!==false&&hp>0)u.hp=Math.max(1,Math.min(u.maxHp,hp))}
 function deriveStats(u,s,ratio){base.deriveStats?.(u,s,ratio);const x=I.state(u).v22,d=x?.dyn||{};
  if(own(u,'OVERLORDS_BLOODMAIL')){u.attack+=Math.max(0,s.bonusHp||0)*P('OVERLORDS_BLOODMAIL').hp_to_ad;if(d.rage)u.attack*=1+d.rage}
  if(d.light){const p=P('TERMINUS'),r=p.res[u.level>=14?2:u.level>=11?1:0]*d.light;u.armor+=r;u.mr+=r;u.bonusArmor=(u.bonusArmor||0)+r;u.bonusMr=(u.bonusMr||0)+r}
  if(d.dark){const v=P('TERMINUS').pen*d.dark;u.armorPenPct=(u.armorPenPct||0)+v;u.magicPenPct=(u.magicPenPct||0)+v}
  if(d.leth)u.armorPenFlat=(u.armorPenFlat||0)+d.leth;if(d.fire)u.ap*=1+P('BLACKFIRE_TORCH').ap_pct*d.fire;
  if(own(u,'ENDLESS_HUNGER')){const p=P('ENDLESS_HUNGER'),h=p.haste_base+(m.isMelee(u)?p.haste_melee:p.haste_ranged)*bonusAD(u);u.abilityHaste=(u.abilityHaste||0)+h;u.haste=(u.haste||0)+h;u.itemHaste=(u.itemHaste||0)+h}
  u.crit=Math.min(1,u.crit||0)}

 // —— 盈能 ——
 function discharge(u,t,a){const s=X(u),melee=isMelee(u,a);s.charge=0;const tag=id=>item(id,{event:a.event,hitIndex:'energy:'+id+':'+t.id});
  if(own(u,'STORMRAZOR')){const p=P('STORMRAZOR');m.deal(t,p.damage,u,'magic',tag('STORMRAZOR'));rush(u,p.move,p.move_duration,'stormrazor')}
  if(own(u,'RAPID_FIRECANNON'))m.deal(t,P('RAPID_FIRECANNON').damage,u,'magic',tag('RAPID_FIRECANNON'));
  if(own(u,'VOLTAIC_CYCLOSWORD')&&live(t)){const p=P('VOLTAIC_CYCLOSWORD'),v=t.hp*(melee?p.melee_pct:p.ranged_pct);m.deal(t,champ(t)?v:Math.min(p.cap,v),u,'physical',tag('VOLTAIC_CYCLOSWORD'));s.cycloUntil=now()+p.leth_duration;sync(u)}
  if(own(u,'STATIKK_SHIV')){const p=P('STATIKK_SHIV'),n=p.targets.reduce((k,[lv,c])=>u.level>=lv?c:k,p.targets[0][1]),hit=new Set;let cur=t,from=u;
   for(let i=0;i<n&&cur;i++){hit.add(cur.id);bolts.push({x0:from.x,y0:from.y,x1:cur.x,y1:cur.y,until:now()+.22});m.deal(cur,champ(cur)?p.damage:p.minion_damage,u,'magic',item('STATIKK_SHIV',{event:a.event,hitIndex:'shiv:'+cur.id}));from=cur;let best=null,bd=p.range;for(const v of foes(u,from,p.range))if(!hit.has(v.id)){const d=dist(from,v);if(d<bd){bd=d;best=v}}cur=best}}
  env.ring?.(t.x,t.y,46,'#8fd4ff',.25)}

 // —— 法力流（炽天使系列、魔宗、耳语头环）——
 function manaflow(u,t,key,isAbility){const id=FLOW.find(k=>has(u,k));if(!id||!(u.maxMana>0))return;const p=P(id);if(p.ability_only&&!isAbility||!p.cap)return;const s=X(u),T=now(),st=I.state(u),f=s.flow??={n:p.charges,next:0,seen:null};
  while(f.n<p.charges&&f.next<=T){f.n++;f.next+=p.charge_time}if(f.n<=0||f.seen===key)return;f.seen=key;if(f.n===p.charges)f.next=T+p.charge_time;f.n--;
  st.tearMana=Math.min(p.cap,(st.tearMana||0)+p.mana_per*(champ(t)?p.champ_mult:1));if(st.tearMana>=p.cap&&p.evolve){st.tearMana=0;u.items=u.items.map(v=>idOf(v)===id?p.evolve:v);fx(p.evolve,u,u,{upgraded:true});if(u.player)env.toast?.(I.get(id).name+' 进化为 '+I.get(p.evolve).name)}m.recalc(u)}

 // —— 普攻特效 ——
 function onhit(u,t,a,again){const s=X(u),tag=(id,k)=>item(id,{event:a.event,hitIndex:'on22:'+id+(k||'')+(again?':'+(s.again=(s.again||0)+1):''),attackOnHit:true});
  if(own(u,'WITS_END'))m.deal(t,P('WITS_END').damage,u,'magic',tag('WITS_END'));
  if(own(u,'TERMINUS')){const p=P('TERMINUS');m.deal(t,p.base+p.bonus_ad*bonusAD(u)+p.ap*(u.ap||0),u,'magic',tag('TERMINUS'))}
  if(s.ardentUntil>now())m.deal(t,P('ARDENT_CENSER').damage,u,'magic',tag('ARDENT_CENSER'));
  if(champ(t)&&u.maxMana>0&&own(u,'MURAMANA'))m.deal(t,u.maxMana*P('MURAMANA').hit_mana,u,'physical',tag('MURAMANA'))}
 function cleave(u,t,a,id){const p=P(id),k=isMelee(u,a)?p.cleave:p.ranged_cleave;for(const v of foes(u,t,p.radius))if(v!==t)m.deal(v,u.attack*k,u,'physical',item(id,{event:a.event,hitIndex:'cleave:'+v.id,attackOnHit:true}));env.ring?.(t.x,t.y,p.radius,id==='PROFANE_HYDRA'?'#9be15d':'#e0a040',.18)}
 function titanic(u,t,a){const p=P('TITANIC_HYDRA'),s=X(u),k=(isMelee(u,a)?1:p.ranged)*u.maxHp,hot=s.titanUntil>now();if(hot)s.titanUntil=0;m.deal(t,k*(hot?p.active_hit_hp:p.hit_hp),u,'physical',item('TITANIC_HYDRA',{event:a.event,hitIndex:'titan',attackOnHit:true}));
  const ang=Math.atan2(t.y-u.y,t.x-u.x);for(const v of foes(u,t,p.radius)){if(v===t)continue;let da=Math.atan2(v.y-t.y,v.x-t.x)-ang;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>Math.PI/4&&dist(v,t)>(v.radius||20))continue;m.deal(v,k*(hot?p.active_splash_hp:p.splash_hp),u,'physical',item('TITANIC_HYDRA',{event:a.event,hitIndex:'titan:'+v.id,attackOnHit:true}))}
  u.giantMawVisual={x:t.x,y:t.y,angle:ang,until:now()+.25}}
 function spellblade(u,t,a){const id=['ESSENCE_REAVER','DUSK_AND_DAWN'].find(k=>own(u,k)),st=I.state(u);if(!id||a.sideShot||!(st.spellbladeUntil>now())||(st.cooldowns.spellblade||0)>now())return;const p=P(id),half=structure(t)?I.defaults.spellblade.buildingMultiplier:1;st.spellbladeUntil=0;st.cooldowns.spellblade=now()+1.5/haste(u);
  if(id==='ESSENCE_REAVER'){const v=p.base_ad*u.baseAttack+p.crit_scale*Math.min(1,u.crit||0);m.deal(t,v*half,u,'physical',item(id,{event:a.event,hitIndex:'blade'}));if(u.maxMana>0)u.mp=Math.min(u.maxMana,u.mp+v*p.mana_ratio)}
  else{m.deal(t,(p.base_ad*u.baseAttack+p.ap*(u.ap||0))*half,u,'magic',item(id,{event:a.event,hitIndex:'blade'}));m.heal(u,p.heal_ap*(u.ap||0)+p.heal_hp*(u.bonusHp||0),u,{itemId:id});if(!structure(t)&&live(t))base.onHitAgain?.(u,t,a,'dusk')}
  fx(id,u,t)}
 function basicHit(u,t,a={}){base.basicHit?.(u,t,a);if(!u||u.type!=='hero'||!t||a.itemEffect||t.team===u.team||!live(u))return;const x=I.state(u).v22;if(!x&&!hasNew(u)&&!has(u,'archangel'))return;const s=X(u),T=now(),k=part(a),alive=live(t);
  spellblade(u,t,a);
  if(alive&&t.type==='minion')for(const id of ['DORANS_RING','DORANS_SHIELD','DORANS_HELM'])if(has(u,id)){m.deal(t,P(id).minion,u,'physical',item(id,{event:a.event,hitIndex:'help',attackOnHit:true}));break}
  if(alive&&own(u,'TITANIC_HYDRA'))titanic(u,t,a);
  if(alive&&(s.sabotageUntil||0)>T&&(t.type==='tower'||epic(t))&&own(u,'BASTIONBREAKER')){const p=P('BASTIONBREAKER'),v=(p.sabotage+p.sabotage_leth*(u.armorPenFlat||0))*(isMelee(u,a)?1:p.sabotage_ranged);s.sabotageUntil=0;t.sabotage22={source:u,until:T+p.sabotage_duration,next:T+.25,per:v*.25/p.sabotage_duration};burns.add(t);fx('BASTIONBREAKER',u,t)}
  if(structure(t)||t.tentacle)return;
  onhit(u,t,a,false);
  for(const id of ['STRIDEBREAKER','PROFANE_HYDRA'])if(own(u,id))cleave(u,t,a,id);
  if(ENERGY.some(id=>has(u,id))){if(s.charge>=100&&live(t)){if(!a.sideShot)discharge(u,t,a)}else s.charge=Math.min(100,s.charge+(6+(own(u,'STATIKK_SHIV')?P('STATIKK_SHIV').bonus_stacks:0))*k)}
  if(own(u,'YUN_TAL_WILDARROWS')){const p=P('YUN_TAL_WILDARROWS'),old=s.yuntal;s.yuntal=Math.min(p.crit_max,old+p.crit_stack*(isMelee(u,a)?1:p.ranged)*k);if(s.cd.yuntal>T)s.cd.yuntal-=(a.critical?2:1)*k;if(champ(t)&&ready(u,'yuntal')){start(u,'yuntal',p.cooldown);s.yunUntil=T+p.as_duration}if(Math.floor(old*100)!==Math.floor(s.yuntal*100))m.recalc(u)}
  if(champ(t)){
   if(own(u,'TERMINUS')){const p=P('TERMINUS'),side=(s.termN=(s.termN||0)+k)%2<1?'light':'dark',step=k<1?Math.min(1,s.termAcc=(s.termAcc||0)+k):1;if(step>=1-1e-9){s.termAcc=0;s[side]=Math.min(p.max_stacks,(s[side+'Until']>T?s[side]||0:0)+1)}if(s[side])s[side+'Until']=T+p.duration}
   if(own(u,'UMBRAL_GLAIVE')&&!a.sideShot&&s.umbralUntil>T){const p=P('UMBRAL_GLAIVE');s.umbralUntil=0;s.unseenAt=null;m.deal(t,p.damage+p.leth_ratio*(u.armorPenFlat||0),u,'true',item('UMBRAL_GLAIVE',{event:a.event,hitIndex:'umbral'}));fx('UMBRAL_GLAIVE',u,t)}
  }
  if(has(u,'CULL')&&live(u))m.heal(u,P('CULL').heal*k,u,{itemId:'CULL',regeneration:true});
  manaflow(u,t,'hit:'+(a.event?.castId??T),false);sync(u)}

 // —— 伤害 ——
 function modifyOutgoing(u,t,v,type,a={}){if(u?.type==='hero'&&t&&v>0&&(I.state(u).v22||hasNew(u))&&!a.itemEffect&&!a.runeProc){const s=X(u),T=now();
   if(a.basic&&type==='physical'&&!structure(t)){const M=(window.ChampionRules?.critBase?.(u)??C.baseCritMultiplier??1.75)+(u.critDamageBonus||0),cast=a.event?.castId;let forced=false;
    if(s.fiend&&own(u,'FIENDHUNTER_BOLTS')&&s.fiend.until>T&&(s.fiend.left>0||s.fiend.cast===cast)){const p=P('FIENDHUNTER_BOLTS');if(s.fiend.cast!==cast){s.fiend.cast=cast;s.fiend.left--}if(a.critical)a.fiendTrue=p.true_pct;else{v*=M*p.crit_mod;a.critical=forced=true}}
    if(champ(t)&&own(u,'SUNDERED_SKY')){const p=P('SUNDERED_SKY'),q=s.sun[t.id];if(!q||q.at<=T||q.cast===cast){if(q?.cast!==cast||q.at<=T)s.sun[t.id]={at:T+p.cooldown/haste(u),cast};a.sundered22=true;if(!a.critical&&!forced){v*=M*p.crit_mod;a.critical=true}}}
    if(own(u,'HEXOPTICS_C44'))v*=1+P('HEXOPTICS_C44').amp*Math.min(1,dist(u,t)/P('HEXOPTICS_C44').max_range)}
   else if(ability(a)&&s.actUntil>T&&own(u,'ACTUALIZER'))v*=1+amplify(u)}
  return base.modifyOutgoing?.(u,t,v,type,a)??v}
 const amplify=u=>{const p=P('ACTUALIZER');return p.amp+p.mana_scale*Math.max(0,(u.maxMana||0)-(C.heroes[u.hero]?.stats?.mana||0))};
 function modifyIncoming(t,v,u,type,a={}){v=base.modifyIncoming?.(t,v,u,type,a)??v;if(t?.type!=='hero'||!u)return v;
  if(t.mandate22&&t.mandate22.until>now()&&t.mandate22.team===u.team)v*=1+P('IMPERIAL_MANDATE').amp;
  if(type!=='true'&&u.type==='hero'&&u.team!==t.team&&!a.itemEffect&&has(t,'GUARDIANS_HORN')){const p=P('GUARDIANS_HORN');v=Math.max(0,v-p.block*(a.dot||a.delayed?p.dot_mod:1))}return v}
 function afterDamage(u,t,amount,type,a={}){base.afterDamage?.(u,t,amount,type,a);if(!u||!t||u.team===t.team||!(amount>0))return;const T=now();remember(u,t,a,T);
  if(champ(t)&&u.type==='hero'&&live(t)){const y=I.state(t).v22;if(y||hasNew(t)){const e=ETERNAL.find(k=>own(t,k));if(e&&t.maxMana>0)t.mp=Math.min(t.maxMana,t.mp+amount*P(e).mana_restore);X(t).fightUntil=T+5;if(has(t,'DORANS_SHIELD'))X(t).shieldRegenUntil=T+P('DORANS_SHIELD').regen_duration}}
  if(u.type!=='hero'||!live(u)||!I.state(u).v22&&!hasNew(u)&&!has(u,'archangel'))return;const s=X(u),hero=champ(t),alive=live(t);
  if(hero){s.recent[t.id]=T;s.fightUntil=T+5}
  if(a.fiendTrue&&alive){const k=a.fiendTrue;a.fiendTrue=0;m.deal(t,amount*k,u,'true',item('FIENDHUNTER_BOLTS',{event:a.event,hitIndex:'fiend'}))}
  if(a.sundered22){a.sundered22=false;const p=P('SUNDERED_SKY');m.heal(u,(p.heal_base_ad*u.baseAttack+p.heal_missing*Math.max(0,u.maxHp-u.hp))*(isMelee(u,a)?1:p.ranged)*(a.onHitScale??1),u,{itemId:'SUNDERED_SKY'});fx('SUNDERED_SKY',u,t)}
  if(hero&&type==='physical'&&own(u,'CHEMPUNK_CHAINSWORD')){const p=P('CHEMPUNK_CHAINSWORD');core.apply(t,'HEAL_REDUCTION',p.gw_duration,u,{amount:p.gw,uniqueKey:'item-grievous22:'+u.id,tenacity:false})}
  if(hero&&type==='magic'&&!a.reflection&&own(u,'BLOODLETTERS_CURSE')){const p=P('BLOODLETTERS_CURSE'),b=t.letter22&&t.letter22.until>T?t.letter22:{n:0,next:0};if(b.next<=T){b.n=Math.min(p.max_stacks,b.n+1);b.next=T+p.icd}b.until=T+p.duration;t.letter22=b;t.itemMrReductionPct=b.n*p.per_stack;marked.add(t)}
  if(hero&&own(u,'SERPENTS_FANG')){const p=P('SERPENTS_FANG'),k=m.isMelee(u)?p.melee:p.ranged,fresh=!(t.fang22?.until>T);t.fang22={until:T+p.duration,pct:Math.max(k,fresh?0:t.fang22.pct)};if(fresh&&t.shields?.length){for(const e of t.shields)e.amount*=1-k;m.refreshShield?.(t)}}
  if(s.elixirUntil>T&&!a.itemEffect){if(s.elixir==='ELIXIR_OF_SORCERY'&&(hero||t.type==='tower')&&(!hero||ready(u,'sorcery'))){if(hero)s.cd.sorcery=T+P('ELIXIR_OF_SORCERY').cooldown;m.deal(t,P('ELIXIR_OF_SORCERY').damage,u,'true',item('ELIXIR_OF_SORCERY',{hitIndex:'sorcery'}))}else if(s.elixir==='ELIXIR_OF_WRATH'&&hero&&type==='physical')m.heal(u,amount*P('ELIXIR_OF_WRATH').vamp,u,{omnivamp:true,itemId:'ELIXIR_OF_WRATH'})}
  if(!ability(a))return;const cast=a.event?.castId;
  if(own(u,'BASTIONBREAKER')&&(hero||epic(t))&&alive&&ready(u,'bastion')){const p=P('BASTIONBREAKER');start(u,'bastion',p.cooldown);m.deal(t,(p.damage+p.leth_ratio*(u.armorPenFlat||0))*(m.isMelee(u)?1:p.ranged),u,'true',item('BASTIONBREAKER',{event:a.event,hitIndex:'bastion'}));fx('BASTIONBREAKER',u,t)}
  if(own(u,'VOLTAIC_CYCLOSWORD')&&s.charge>=100&&alive&&foe(u,t))discharge(u,t,a);
  if(own(u,'BLACKFIRE_TORCH')&&alive&&foe(u,t)&&!a.dot){const p=P('BLACKFIRE_TORCH'),b=(t.black22??={}),q=b[u.id];b[u.id]={source:u,until:T+p.duration,next:q&&q.until>T?q.next:T+.25};burns.add(t)}
  if(hero&&alive&&u.maxMana>0&&own(u,'MURAMANA')&&!a.dot){const seen=(s.shock??={});if(seen[t.id]!==cast){seen[t.id]=cast;m.deal(t,u.maxMana*(m.isMelee(u)?P('MURAMANA').ability_melee:P('MURAMANA').ability_ranged),u,'physical',item('MURAMANA',{event:a.event,hitIndex:'shock:'+t.id}))}}
  manaflow(u,t,'cast:'+cast,true);sync(u)}

 // —— 生命线 ——
 function afterShield(t,v,u,type,a={}){let rest=base.afterShield?.(t,v,u,type,a)??v;if(!(rest>0)||!champ(t)||!live(t)||!I.state(t).v22&&!hasNew(t))return rest;const id=LIFE.find(k=>own(t,k));if(!id||!ready(t,'lifeline'))return rest;const p=P(id),magicOnly=id==='MAW_OF_MALMORTIUS'||id==='C_3155';if(magicOnly&&type!=='magic'||t.hp-rest>=t.maxHp*p.threshold)return rest;
  const s=X(t),lv=t.level||1,k=m.isMelee(t)?1:p.ranged??1;start(t,'lifeline',p.cooldown);fx(id,t,t);env.ring?.(t.x,t.y,(t.radius||28)+34,'#ffe08a',.45);
  if(id==='PROTOPLASM_HARNESS'){s.protoHp=lerp(p.hp_min,p.hp_max,lv);s.protoUntil=now()+p.duration;s.protoRate=(lerp(p.heal_min,p.heal_max,lv)+p.res_ratio*((t.bonusArmor||0)+(t.bonusMr||0)))/p.duration;sync(t);return rest}
  const amount=id==='IMMORTAL_SHIELDBOW'?(p.shield+p.per_level*Math.max(0,lv-p.from_level+1))*k:id==='C_3155'?lerp(p.shield_min,p.shield_max,lv)*k:(p.shield+p.bonus_ad*bonusAD(t))*k,n=t.shields?.length||0;
  m.shield(t,amount,p.duration,t,{itemId:id,...(magicOnly?{damageType:'magic'}:{})});if(id==='MAW_OF_MALMORTIUS'){s.mawVamp=true;s.fightUntil=now()+5;sync(t)}
  const e=t.shields?.length>n?t.shields.at(-1):null;if(!e)return rest;const used=Math.min(rest,e.amount);e.amount-=used;m.refreshShield?.(t);return rest-used}
 const power=(src,meta)=>src?.type==='hero'&&!meta?.lifesteal&&!meta?.omnivamp&&!meta?.regeneration&&meta?.itemId!=='blood'?(1+(src.healShieldPower||0))*(I.state(src).v22?.actUntil>now()&&own(src,'ACTUALIZER')&&!meta?.itemId?1+amplify(src):1):1;
 function healAmount(u,v,src,meta={}){return (base.healAmount?.(u,v,src,meta)??v)*power(src,meta)}
 function shieldAmount(u,v,src,meta={}){v=(base.shieldAmount?.(u,v,src,meta)??v)*power(src,meta);return u?.fang22?.until>now()?v*(1-u.fang22.pct):v}

 // —— 施法、击杀 ——
 function abilityCast(u,cost,e){base.abilityCast?.(u,cost,e);if(!hasNew(u))return;const s=X(u),st=I.state(u),T=now();
  if((own(u,'ESSENCE_REAVER')||own(u,'DUSK_AND_DAWN'))&&(st.cooldowns.spellblade||0)<=T)st.spellbladeUntil=T+10;
  const et=ETERNAL.find(k=>own(u,k));if(et&&cost>0&&ready(u,'eternal')){const p=P(et);s.cd.eternal=T+p.cast_cd;m.heal(u,Math.min(p.heal_cap,cost*p.heal_ratio),u,{itemId:et})}
  if(s.actUntil>T&&cost>0)u.mp=Math.max(0,u.mp-cost);
  if(e?.index===3){if(own(u,'EXPERIMENTAL_HEXPLATE')&&ready(u,'hexplate')){const p=P('EXPERIMENTAL_HEXPLATE');start(u,'hexplate',p.cooldown);s.hexUntil=T+p.duration;rush(u,m.isMelee(u)?p.move_melee:p.move_ranged,p.duration,'hexplate');fx('EXPERIMENTAL_HEXPLATE',u,u)}
   if(own(u,'FIENDHUNTER_BOLTS')&&ready(u,'fiend')){const p=P('FIENDHUNTER_BOLTS');start(u,'fiend',p.cooldown);s.fiend={left:p.attacks,until:T+p.duration,cast:null};fx('FIENDHUNTER_BOLTS',u,u)}sync(u)}}
 function onTakedown(u,t,a={}){base.onTakedown?.(u,t,a);if(!u||!champ(t)||!['kill','assist'].includes(a.kind)||!hasNew(u))return;const s=X(u),T=now(),key=a.killId??t.id+':'+(t._life||0);if(s.lastKill===key)return;s.lastKill=key;const fresh=w=>T-(s.recent[t.id]??-1e9)<=w;
  if(own(u,'ENDLESS_HUNGER')&&fresh(P('ENDLESS_HUNGER').window))s.feastUntil=T+P('ENDLESS_HUNGER').vamp_duration;
  if(own(u,'HUBRIS')&&fresh(P('HUBRIS').window)){s.hubris=(s.hubris||0)+1;s.hubrisUntil=T+P('HUBRIS').duration}
  if(own(u,'HEXOPTICS_C44')&&fresh(P('HEXOPTICS_C44').window))s.scopeUntil=T+P('HEXOPTICS_C44').duration;
  if(own(u,'BASTIONBREAKER')&&fresh(P('BASTIONBREAKER').window))s.sabotageUntil=T+25000;sync(u)}
 function additionalHaste(u,i){let h=base.additionalHaste?.(u,i)||0;if(!hasNew(u))return h;if(i===3)for(const id of ['EXPERIMENTAL_HEXPLATE','FIENDHUNTER_BOLTS'])if(own(u,id))h+=P(id).ult_haste;if(own(u,'IMPERIAL_MANDATE')&&C.ccSkills22?.[u.hero]?.[i])h+=P('IMPERIAL_MANDATE').haste;return h}

 // —— 事件：控制、治疗/护盾队友、击杀小兵 ——
 if(core?.on&&!core.live22){core.live22=true;const by=id=>id==null?null:units().find(v=>v.id===id);
  core.on('StatusApplied',e=>{const hard=HARD.includes(e.status);if(!hard&&e.status!=='SLOW')return;const u=by(e.sourceId),t=by(e.targetId);if(!champ(u)||!champ(t)||u.team===t.team)return;
   if(hard&&Number.isInteger(e.abilityId)&&e.abilityId>=0&&e.abilityId<=3)((C.ccSkills22??={})[u.hero]??={})[e.abilityId]=true;if(!live(u))return;
   if(hard&&own(u,'IMPERIAL_MANDATE'))t.mandate22={team:u.team,until:now()+P('IMPERIAL_MANDATE').duration};
   if(own(u,'BANDLEPIPES')){const p=P('BANDLEPIPES'),d=p.duration*(m.isMelee(u)?1:p.ranged_duration);X(u).pipeMoveUntil=now()+d;for(const v of allies(u,u,p.radius)){const y=X(v);y.pipeUntil=now()+d;y.pipeAS=p.as*(m.isMelee(u)?1:p.ranged_as);sync(v)}}});
  const support=(e,shield)=>{if(e.vamp||ENCHANT.has(e.itemId))return;const u=by(e.sourceId),t=by(e.targetId);if(!champ(u)||!champ(t)||u===t||u.team!==t.team||!live(t)||!hasNew(u))return;const T=now();
   if(own(u,'STAFF_OF_FLOWING_WATER'))for(const v of [u,t]){X(v).staffUntil=T+P('STAFF_OF_FLOWING_WATER').duration;sync(v)}
   if(own(u,'ARDENT_CENSER'))for(const v of [u,t]){X(v).ardentUntil=T+P('ARDENT_CENSER').duration;sync(v)}
   if(own(u,'MOONSTONE_RENEWER')){const p=P('MOONSTONE_RENEWER'),v=allies(u,t,p.radius).filter(v=>v!==u&&v!==t).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]||t;if(shield)m.shield(v,e.amount*p.shield,e.duration||2.5,u,{itemId:'MOONSTONE_RENEWER'});else m.heal(v,e.amount*p.heal,u,{itemId:'MOONSTONE_RENEWER'});if(v!==t)env.line?.(t,v,'#c9d6ff',3,.25)}
   if(own(u,'ECHOES_OF_HELIA')){const s=X(u);if((s.soul||0)>=P('ECHOES_OF_HELIA').min){const n=s.soul;s.soul=0;m.heal(t,n,u,{itemId:'ECHOES_OF_HELIA'})}}};
  core.on('HealingApplied',e=>support(e,false));core.on('ShieldApplied',e=>support(e,true));
  core.on('DamageApplied',e=>{if(!(e.rawAmount>0))return;const u=by(e.sourceId);if(u?.type!=='hero'||!own(u,'ECHOES_OF_HELIA'))return;const t=by(e.targetId);if(champ(t)&&t.team!==u.team){const p=P('ECHOES_OF_HELIA'),s=X(u);s.soul=Math.min(p.cap_base+p.cap_per_level*(u.level||1),(s.soul||0)+e.rawAmount*p.store)}});
  core.on('UnitKilled',e=>{const u=by(e.sourceId);if(!champ(u)||!has(u,'CULL'))return;const t=by(e.targetId);if(t?.type!=='minion'||t.team===u.team)return;const p=P('CULL'),s=X(u);if((s.cull||0)>=p.max)return;s.cull=(s.cull||0)+1;u.gold+=p.gold;if(s.cull>=p.max){u.gold+=p.bonus;if(u.player)env.toast?.('萃取完成 · +'+p.bonus+' 金币')}})}

 // —— 主动 ——
 const TYPES=new Set(['cleanse','titanic','stride','gunblade','profane','anchor','actualizer','redemption','mikael','shurelya','potion','elixir','youmuu','randuin']);
 function purge(u){core.remove(u,v=>['STUN','ROOT','SILENCE','SLOW','SLEEP'].includes(v.type)&&!['permanent','suppression','airborne'].includes(v.dispelCategory),'cleansed');for(const k of ['stun','root','silence','slow','sleep'])if(!core.statuses(u,k).length)u[k]=0}
 function pick(u,list,point){const p=Number.isFinite(point?.x)?point:u;return point?.target&&list.includes(point.target)?point.target:list.sort((a,b)=>dist(a,p)-dist(b,p))[0]}
 function ally(u,id){return allies(u,u,P(id).range).map(v=>({v,cc:(v.stun>0||v.sleep>0||v.root>0||v.silence>0?1:0),r:v.hp/v.maxHp})).sort((a,b)=>b.cc-a.cc||a.r-b.r)[0]?.v}
 function consume(u,id){const i=u.items.findIndex(v=>idOf(v)===id);if(i<0)return;u.items=u.items.filter((v,k)=>k!==i);m.recalc(u)}
 function activate(u,id,point={}){const p=P(id),type=p.active_type;if(!TYPES.has(type))return base.activate?.(u,id,point)??false;const s=X(u),T=now(),use=type==='potion'||type==='elixir';
  if(!live(u)||!has(u,id)||!use&&type!=='cleanse'&&sup(u,id)||(u.itemRevivingUntil||0)>T||core.has?.(u,'SUPPRESSION')||m.temporal?.isFrozen?.(u))return false;
  if(type==='anchor'&&s.anchor){return returnToAnchor(u)}
  if(!use&&!ready(u,'a:'+id))return false;if(type!=='cleanse'&&core.hardLocked(u))return false;
  if(type==='cleanse'){if(u.airborne>0)return false;purge(u);if(p.move)rush(u,p.move,p.move_duration,'mercurial')}
  else if(type==='titanic'){m.attackReset?.(u,'full');s.titanUntil=T+5}
  else if(type==='profane'){for(const t of foes(u,u,p.active_radius))m.deal(t,u.attack*p.active_ratio,u,'physical',item(id,{lifestealEligible:true,hitIndex:'heresy:'+t.id}));env.ring?.(u.x,u.y,p.active_radius,'#9be15d',.35)}
  else if(type==='stride'){let n=0;for(const t of foes(u,u,p.active_radius)){m.deal(t,u.attack*p.active_ratio,u,'physical',item(id,{lifestealEligible:true,hitIndex:'shock:'+t.id}));m.slow(t,p.slow,p.slow_duration,u,null,'item:stride:'+u.id);if(champ(t))n++}if(n)core.apply(u,'MOVE_SPEED_BUFF',p.move_duration,u,{amount:p.move*n,decay:{to:0,duration:p.move_duration},tenacity:false,refresh:true,uniqueKey:'item22:stride'});env.ring?.(u.x,u.y,p.active_radius,'#e0a040',.35)}
  else if(type==='randuin'){for(const t of foes(u,u,p.active_radius))m.slow(t,p.active_slow,p.active_duration,u,null,'item:randuin:'+u.id);env.ring?.(u.x,u.y,p.active_radius,'#9fc3d8',.4)}
  else if(type==='gunblade'){const t=pick(u,units().filter(t=>champ(t)&&foe(u,t)&&!(t.invisible>0)&&dist(u,t)<=p.range+(t.radius||0)),point);if(!t)return false;m.deal(t,lerp(p.damage_min,p.damage_max,u.level)+p.ap_ratio*(u.ap||0),u,'magic',item(id,{hitIndex:'gunblade'}));m.slow(t,p.slow,p.slow_duration,u,null,'item:gunblade:'+u.id);bolts.push({x0:u.x,y0:u.y,x1:t.x,y1:t.y,until:T+.25})}
  else if(type==='anchor'){s.anchor={x:u.x,y:u.y,until:T+p.duration}}
  else if(type==='actualizer'){s.actUntil=T+p.duration;env.ring?.(u.x,u.y,90,'#5b86ff',.5)}
  else if(type==='redemption'){const q=Number.isFinite(point?.x)?point:u,d=Math.min(p.range,dist(u,q)),g=Math.atan2(q.y-u.y,q.x-u.x);blessings.push({owner:u,team:u.team,x:u.x+Math.cos(g)*d,y:u.y+Math.sin(g)*d,start:T,at:T+p.delay,heal:lerp(p.heal_min,p.heal_max,u.level),p})}
  else if(type==='mikael'){const t=point?.target&&champ(point.target)&&point.target.team===u.team&&dist(u,point.target)<=p.range?point.target:ally(u,id);if(!t)return false;purge(t);m.heal(t,lerp(p.heal_min,p.heal_max,u.level),u,{itemId:id});env.ring?.(t.x,t.y,60,'#bff5d8',.5)}
  else if(type==='shurelya'){for(const t of allies(u,u,p.radius))core.apply(t,'MOVE_SPEED_BUFF',p.duration,u,{amount:p.move,tenacity:false,refresh:true,uniqueKey:'item22:shurelya'});env.ring?.(u.x,u.y,p.radius,'#f0b35a',.5)}
  else if(type==='youmuu'){const near=m.isMelee(u);rush(u,near?p.melee_move:p.ranged_move,near?p.melee_duration:p.ranged_duration,'youmuu')}
  else if(type==='potion'){if(u.hp>=u.maxHp||s.potion?.until>T)return false;if(p.charges){s.refill??=p.charges;if(s.refill<=0)return false;s.refill--}s.potion={until:T+p.duration,rate:p.heal/p.duration};if(p.consume)consume(u,id)}
  else if(type==='elixir'){if((u.level||1)<p.level)return false;s.elixir=id;s.elixirUntil=T+p.duration;consume(u,id);sync(u)}
  if(!use)start(u,'a:'+id,p.active_cooldown);fx(id,u,u,{active:true});return true}
 function returnToAnchor(u){const s=X(u),q=s.anchor;s.anchor=null;if(!q||!live(u)||core.hardLocked(u))return false;return !!core.startDisplacement(u,{x:q.x,y:q.y},{type:'BLINK',duration:.05,abilityId:'item:anchor'})}
 function activeCooldown(u,id){const p=P(id);if(!TYPES.has(p.active_type))return base.activeCooldown?.(u,id)||0;if(p.active_type==='elixir')return 0;if(p.active_type==='potion')return p.charges&&(I.state(u).v22?.refill??p.charges)<=0?Infinity:Math.max(0,(I.state(u).v22?.potion?.until||0)-now());if(p.active_type==='anchor'&&I.state(u).v22?.anchor)return 0;return left(u,'a:'+id)}
 // 装备栏里显示被动的剩余冷却
 function passiveCooldown22(u,id){if(LIFE.includes(id))return left(u,'lifeline');const k={YUN_TAL_WILDARROWS:'yuntal',BASTIONBREAKER:'bastion',FIENDHUNTER_BOLTS:'fiend',EXPERIMENTAL_HEXPLATE:'hexplate'}[id];if(k)return left(u,k);if(['EDGE_OF_NIGHT','BANSHEES_VEIL','ECLIPSE','CRYPTBLOOM','STORMSURGE'].includes(id))return Math.max(0,(I.state(u).cooldowns?.['v12:'+id]||0)-now());if(id==='seraph'||id==='luden')return Math.max(0,(I.state(u).cooldowns?.[id]||0)-now());return 0}

 // —— 人机使用主动装备 ——
  // 伤害回调中只记录目标，等出手完成后再触发，避免附伤递归或打断动作。
 const contact=new WeakMap();
 function remember(u,t,a,T){
  if(!champ(u)||!t||a.itemId||a.runeKey||a.itemEffect||a.dot||structure(t)||t.team===u.team)return;
  if(!a.basic&&!Number.isInteger(a.abilityId)&&!Number.isInteger(a.event?.index))return;
  if(!u.items?.some(x=>automatic(idOf(x))))return;
  const c=contact.get(u)||{};
  if(a.basic){c.basic=t;c.swing=T}
  if(champ(t)){c.foe=t;c.at=T;if(!a.basic)c.spell=T}
  contact.set(u,c);
 }
 function autoItems(u,T){
  if(!champ(u)||!live(u)||!u.items?.length||!u.items.some(i=>automatic(idOf(i)))||u.recall>0||m.temporal?.isFrozen?.(u))return;
  const c=contact.get(u)||{},r=u.hp/u.maxHp;
  const foe=c.foe&&T-c.at<1.5&&live(c.foe)&&!c.foe.invisible&&env.sees(u,c.foe)?c.foe:null;
  const d=foe?dist(u,foe):Infinity;
  for(const x of u.items){
   const id=idOf(x);if(!automatic(id)||sup(u,id)||activeCooldown(u,id)>0)continue;
   const p=P(id),k=p.active_type;let t=null;
   if(k==='potion'){if(r>.55||env.atShop?.(u))continue}
   else if(k==='vow'){
    const prior=I.state(u).v12?.vowTarget;
    if(prior&&units().some(v=>v.id===prior&&live(v)&&dist(u,v)<1400))continue;
    t=allies(u,u,p.range).filter(v=>v!==u).sort((a,b)=>Number(b.role==='adc')-Number(a.role==='adc')||dist(a,u)-dist(b,u))[0];
    if(!t)continue;
   }else if(k==='locket'||k==='redemption'||k==='shurelya'){
    const limit=k==='locket'?.5:k==='redemption'?.35:.45;
    t=allies(u,u,k==='redemption'?Math.min(p.range,2200):p.radius).filter(h=>T-(h.lastHit??-99)<1.5&&h.hp/h.maxHp<=limit).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
    if(!t)continue;
   }else if(k==='youmuu'){if(!(d<900&&(r<.35||d>m.attackRange(u)+25)))continue}
   else if(k==='gunblade'){if(!(d<=p.range+(foe?.radius||0)&&T-c.at<.5))continue;t=foe}
   else if(k==='actualizer'){if(!foe||!(T-c.spell<.5))continue}
   else{
    if(!(T-c.swing<.55)||!c.basic||!live(c.basic))continue;
    if(k==='stride'&&!champ(c.basic))continue;
    if(k!=='titanic'&&dist(u,c.basic)>(p.active_radius||p.radius||250)+(c.basic.radius||0))continue;
   }
   if(activate(u,id,t?{x:t.x,y:t.y,target:t}:{})){env.onAuto?.(u);return}
  }
 }
function botUse(u){const s=X(u),T=now();if((s.botNext||0)>T||!live(u))return false;s.botNext=T+.2+Math.random()*.1;const list=(u.items||[]).map(idOf).filter(window.MobileItems.manual);if(!list.length)return false;
  const enemies=units().filter(t=>champ(t)&&foe(u,t)&&!(t.invisible>0)&&dist(u,t)<=1200).sort((a,b)=>dist(u,a)-dist(u,b)),e=enemies[0],d=e?dist(u,e):Infinity,r=u.hp/u.maxHp,locked=['stun','sleep','root','silence'].some(k=>u[k]>.45),hurt=T-(u.lastHit??-99)<1.5;
  for(const id of list){if(!((itemApi.activeCooldown(u,id)||0)<=0))continue;const p=P(id),type=p.active_type;let go=false,point=e?{x:e.x,y:e.y,target:e}:{};
   if(type==='cleanse')go=locked&&d<900;
   else if(id==='ZHONYAS_HOURGLASS'||id==='C_2420')go=r<.28&&d<650&&hurt;
   else if(id==='KNIGHTS_VOW'){go=!I.state(u).v12?.vowTarget;point={}}
   else if(id==='LOCKET_OF_THE_IRON_SOLARI')go=d<900&&allies(u,u,p.radius).some(v=>v.hp/v.maxHp<.55&&T-(v.lastHit??-99)<1.5);
   else if(id==='RAVENOUS_HYDRA'||type==='profane'||id==='C_3077'||type==='stride')go=d<=(p.active_radius||p.radius||350)*.9;
   else if(id==='HEXTECH_ROCKETBELT')go=d>150&&d<650&&r>.45&&e.hp/e.maxHp<.6;
   else if(type==='titanic')go=!!e&&d<=m.attackRange(u)+(e.radius||20)&&u.attackCd>.15&&!u.pendingAttack;
   else if(type==='randuin')go=d<=p.active_radius*.85&&(enemies.length>1||r<.5||d>150);
   else if(type==='gunblade')go=d<=p.range&&(e.hp/e.maxHp<.6||r<.6);
   else if(type==='youmuu'||type==='shurelya')go=d<900&&(d>m.attackRange(u)+60&&r>.4||r<.3);
   else if(type==='actualizer')go=d<700&&u.mp>u.maxMana*.3;
   else if(type==='redemption'){const v=allies(u,u,p.range).filter(v=>v.hp/v.maxHp<.5&&T-(v.lastHit??-99)<2).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];go=!!v;if(v)point={x:v.x,y:v.y}}
   else if(type==='mikael'){const v=ally(u,id);go=!!v&&(v.stun>.4||v.sleep>.4||v.root>.4||v.hp/v.maxHp<.35&&T-(v.lastHit??-99)<2);point={target:v}}
   else if(type==='potion')go=r<.65;
   else if(type==='elixir')go=u.level>=p.level;
   if(go&&itemApi.activate(u,id,point))return true}
  return false}

 // —— 逐帧 ——
 let seenAt=0;
 function tick(dt){base.tick?.(dt);const T=now(),look=T>=seenAt||T<seenAt-1;if(look){seenAt=T+.14;for(const h of units())if(h.type==='hero')autoItems(h,T)}
  for(const t of burns){const ok=live(t);let any=false;for(const [k,b] of Object.entries(t.black22||{})){if(!ok||T>b.until+1e-6||!b.source){delete t.black22[k];continue}any=true;while(b.next<=T+1e-9&&b.next<=b.until+1e-6){const p=P('BLACKFIRE_TORCH');m.deal(t,((t.type==='monster'?p.monster_dps:p.dps)+p.ap_ratio*(b.source.ap||0))*.25,b.source,'magic',item('BLACKFIRE_TORCH',{dot:true}));b.next+=.25}}
   const q=t.sabotage22;if(q){if(!ok||T>q.until+1e-6)t.sabotage22=null;else{any=true;while(q.next<=T+1e-9&&q.next<=q.until+1e-6){m.deal(t,q.per,q.source,'true',item('BASTIONBREAKER',{dot:true}));q.next+=.25}}}if(!any)burns.delete(t)}
  for(const t of marked)if(!(t.letter22?.until>T)||!live(t)){t.letter22=null;t.itemMrReductionPct=0;marked.delete(t)}
  for(const b of blessings)if(T>=b.at){b.done=true;for(const t of units()){if(!champ(t)||!live(t)||dist(t,b)>b.p.radius+(t.radius||0))continue;if(t.team===b.team)m.heal(t,b.heal,b.owner,{itemId:'REDEMPTION'});else m.deal(t,t.maxHp*b.p.enemy_hp,b.owner,'true',item('REDEMPTION',{hitIndex:'redemption'}))}env.ring?.(b.x,b.y,b.p.radius,'#ffe9a8',.6)}
  for(let i=blessings.length-1;i>=0;i--)if(blessings[i].done)blessings.splice(i,1);for(let i=bolts.length-1;i>=0;i--)if(bolts[i].until<=T)bolts.splice(i,1);
  for(const u of units()){if(u.type!=='hero'||m.temporal?.isFrozen?.(u))continue;const st=I.state(u);if(!st.v22&&!hasNew(u))continue;const s=X(u);
   if(!live(u)){s.pos=null;s.anchor=null;s.potion=null;s.protoUntil=0;s.mawVamp=false;s.titanUntil=0;s.umbralUntil=0;s.unseenAt=null;s.fiend=null;for(const k of ['yunUntil','hexUntil','ardentUntil','pipeUntil','pipeMoveUntil','staffUntil','cycloUntil','lightUntil','darkUntil','actUntil','feastUntil'])s[k]=0;u.itemRange=0;continue}
   if(ENERGY.some(id=>has(u,id))){if(s.pos){const d=dist(u,s.pos);if(d<400)s.charge=Math.min(100,s.charge+d/15.5)}s.pos={x:u.x,y:u.y}}
   let range=0;if(s.charge>=100&&own(u,'RAPID_FIRECANNON')){const p=P('RAPID_FIRECANNON');range+=Math.min(p.range_max,(u.range||0)*p.range_pct)}if(s.scopeUntil>T&&own(u,'HEXOPTICS_C44'))range+=P('HEXOPTICS_C44').range_bonus;u.itemRange=range;
   if(own(u,'ROD_OF_AGES')){const p=P('ROD_OF_AGES');s.roaNext??=T+p.period;while(s.roa<p.max_stacks&&s.roaNext<=T){s.roa++;s.roaNext+=p.period;const hp=u.hp;m.recalc(u);u.hp=Math.max(u.hp,hp);if(s.roa===p.max_stacks&&!s.roaLevel){s.roaLevel=true;if(env.levelUp?.(u)){fx('ROD_OF_AGES',u,u,{levelUp:true});if(u.player)env.toast?.('时光之杖叠满 · 等级 +1')}}}}
   if(s.actUntil>T)for(let i=0;i<3;i++)if(u.cd?.[i]>0)u.cd[i]=Math.max(0,u.cd[i]-dt*P('ACTUALIZER').cd_rate);
   if(s.anchor&&T>=s.anchor.until)returnToAnchor(u);
   if(s.mawVamp&&!(s.fightUntil>T))s.mawVamp=false;
   if(own(u,'UMBRAL_GLAIVE')&&look){const p=P('UMBRAL_GLAIVE'),seen=env.seen?env.seen(u):!(u.invisible>0)&&units().some(v=>v.type==='hero'&&v.team!==u.team&&live(v)&&dist(u,v)<1000);if(seen)s.unseenAt=null;else{s.unseenAt??=T;if(T-s.unseenAt>=p.unseen)s.umbralUntil=T+p.ready}}
   const regen=(key,rate)=>window.settleOverTime(u,'item22:'+key,rate*dt,T,.1,v=>m.heal(u,v,u,{itemId:key,regeneration:true}));
   if(s.potion){if(s.potion.until<=T)s.potion=null;else regen('potion',s.potion.rate)}if(s.protoUntil>T)window.settleOverTime(u,'item22:proto',s.protoRate*dt,T,.1,v=>m.heal(u,v,u,{itemId:'PROTOPLASM_HARNESS'}));
   if(s.refill!=null&&s.refill<(P('REFILLABLE_POTION').charges||2)&&look&&env.atShop?.(u))s.refill=P('REFILLABLE_POTION').charges;
   if(has(u,'DORANS_SHIELD')){const p=P('DORANS_SHIELD');regen('dshield',p.regen5/5+(s.shieldRegenUntil>T?p.regen_max/p.regen_duration*Math.min(1,(1-u.hp/u.maxHp)/.75)*(m.isMelee(u)?1:p.regen_ranged):0))}
   if(own(u,'DORANS_RING')){const p=P('DORANS_RING'),v=s.fightUntil>T?p.combat_mana:p.mana;if(u.maxMana>0)u.mp=Math.min(u.maxMana,u.mp+v*dt);else regen('dring',v*p.hp_ratio)}
   if(has(u,'GUARDIANS_HORN'))regen('ghorn',P('GUARDIANS_HORN').regen5/5);if(has(u,'GUARDIANS_ORB')){const p=P('GUARDIANS_ORB');if(u.maxMana>0)u.mp=Math.min(u.maxMana,u.mp+p.mana5/5*dt);else regen('gorb',p.hp5/5)}
   if(s.elixir==='ELIXIR_OF_IRON'&&s.elixirUntil>T&&look)(s.path??=[]).push({x:u.x,y:u.y,until:T+3});if(s.path){s.path=s.path.filter(q=>q.until>T);if(look)for(const v of allies(u,u,900))if(v!==u&&s.path.some(q=>dist(q,v)<90))core.apply(v,'MOVE_SPEED_BUFF',.35,u,{amount:.15,tenacity:false,refresh:true,uniqueKey:'item22:iron'})}
   sync(u)}}

 function draw(ctx){base.draw?.(ctx);const T=now(),vis=env.visible||(()=>true);
  for(const b of blessings){const k=Math.min(1,(T-b.start)/(b.at-b.start));ctx.save();ctx.globalAlpha=.12+.18*k;ctx.fillStyle='#ffe9a8';ctx.beginPath();ctx.arc(b.x,b.y,b.p.radius*k,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.5;ctx.strokeStyle='#ffd866';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,b.p.radius,0,Math.PI*2);ctx.stroke();ctx.restore()}
  for(const b of bolts){ctx.save();ctx.globalAlpha=.45*Math.max(0,(b.until-T)/.22);ctx.strokeStyle='#bfe9ff';ctx.shadowColor='#59c1f0';ctx.shadowBlur=5;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x0,b.y0);for(let i=1;i<5;i++){const k=i/5,j=Math.sin(i*7.3+b.x1)*14,a=Math.atan2(b.y1-b.y0,b.x1-b.x0)+Math.PI/2;ctx.lineTo(b.x0+(b.x1-b.x0)*k+Math.cos(a)*j,b.y0+(b.y1-b.y0)*k+Math.sin(a)*j)}ctx.lineTo(b.x1,b.y1);ctx.stroke();ctx.restore()}
  for(const t of burns)if(t.black22&&live(t)&&vis(t)){ctx.save();ctx.globalAlpha=.22+.08*Math.sin(T*6);ctx.strokeStyle='#7b5cff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||24)+9,0,Math.PI*2);ctx.stroke();ctx.restore()}
  for(const u of units()){const s=u.type==='hero'?u.itemState?.v22:null;if(!s||!live(u)||!vis(u))continue;const r=(u.radius||28);
   if(s.charge>=100){ctx.save();ctx.strokeStyle='#8fd4ff';ctx.lineWidth=2;ctx.globalAlpha=.4;for(let i=0;i<3;i++){const a=T*4+i*2.094;ctx.beginPath();ctx.arc(u.x,u.y,r+8,a,a+.7);ctx.stroke()}ctx.restore()}
   if(s.anchor){ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#77c7b0';ctx.lineWidth=4;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(s.anchor.x,s.anchor.y,r+6,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(s.anchor.x,s.anchor.y);ctx.lineTo(u.x,u.y);ctx.stroke();ctx.restore()}
   if(s.actUntil>T||s.protoUntil>T||s.titanUntil>T){ctx.save();ctx.globalAlpha=.55;ctx.strokeStyle=s.actUntil>T?'#5b86ff':s.protoUntil>T?'#6fbf8f':'#d07a35';ctx.lineWidth=5;ctx.beginPath();ctx.arc(u.x,u.y,r+12+3*Math.sin(T*9),0,Math.PI*2);ctx.stroke();ctx.restore()}
   if(u.mandate22?.until>T){ctx.save();ctx.globalAlpha=.8;ctx.strokeStyle='#d2a24a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(u.x-10,u.y-r-16);ctx.lineTo(u.x,u.y-r-6);ctx.lineTo(u.x+10,u.y-r-16);ctx.stroke();ctx.restore()}}}
 const resetWorld=()=>{base.resetWorld?.();burns.clear();marked.clear();blessings.length=0;bolts.length=0};
 const itemApi={...base,netFx:{burns,blessings,bolts},basicHit,extraOnHit:(u,t,a={})=>{if(live(u)&&live(t)&&!structure(t)&&(I.state(u).v22||hasNew(u)))onhit(u,t,a,true)},afterDamage,modifyOutgoing,modifyIncoming,afterShield,healAmount,shieldAmount,abilityCast,onTakedown,additionalHaste,deriveStats,activate,activeCooldown,passiveCooldown22,botUse,tick,draw,resetWorld,sync22:sync,state22:X};
 return itemApi};
window.createItemEffects.live22=true;
})();
