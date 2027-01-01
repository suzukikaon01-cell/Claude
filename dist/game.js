(()=>{'use strict';
const escapeConfigText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=window.GAME_CONFIG,$=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d'),mini=$('minimap'),mc=mini.getContext('2d'),TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),teamColor=['#58c1ed','#ee737d'];
let paths=C.map.paths,base=C.map.bases,selectedMode='SR',modeRuntime;
function soundPref(){try{return localStorage.getItem('riftSound')!=='0'}catch{return false}}// 声音默认打开，记住上次的选择
let state='lobby',selected='zero',difficulty='normal',units=[],fx=[],shots=[],floating=[],player,uid=0,time=0,wave=-1,kills=[0,0],camera={x:1200,y:1200},view={w:1000,h:700,scale:1},pointer={x:1200,y:1200},keys={},mapCache,sound=soundPref(),heroAudio=null,audioCtx,last=0,hudAt=0,toastUntil=0,feed=[],healCd=0,joystick={x:0,y:0},shake=0;
let checkpointPending=false,minimapAt=-Infinity;let render3d=null,firstBlood=false,mechanics,summoners,itemEffects,runeEffects,checkpointAt=0,cameraOffset={x:0,y:0},cameraDrag=null;

const training={allies:1,enemies:1,ai:false,noCooldown:false,waves:false,autoRestore:false,invincible:false};let trainingSignature='';
function trainingActive(){return C.gameModeId==='TRAINING'}
// 通用占位符改为各自的图案。原英雄和窃取者使用同一套图标。
const ultArt=new Set(['yasuo','masteryi','khazix','sett','genji','darius','illaoi','ana','dva','zarya','chainThrow']);
function showUltimate(button,id,remaining=0){
 if(!button?.parentElement)return;
 let wrap=button.parentElement;
 if(button.dataset.ult!==id){
  button.dataset.ult=id;
  button.querySelector('.ult-art')?.remove();
  const hasArt=ultArt.has(id)||id.startsWith('phase-');
  button.classList.toggle('has-ult-art',hasArt);
  if(hasArt)button.insertAdjacentHTML('afterbegin','<svg class="ult-art" aria-hidden="true" viewBox="0 0 40 40"><use href="assets/ultimates.svg?v=1225r1#'+id+'"/></svg>')
 }
 wrap.classList.toggle('ult-timer',remaining>0);
 if(remaining>0)wrap.style.setProperty('--ult-turn',(remaining*360).toFixed(2)+'deg');
 else wrap.style.removeProperty('--ult-turn')
}
// 复用技能按钮与原触摸监听，仅在进入、离开派生窗口时替换图案。
let skillButtons=[],lastRecastFrame=-1;
function renderPhase(button,i,view){
 const art=view.icon==='chainThrow'?view.icon:'phase-'+view.icon;
 const changed=button.dataset.recast!==art;
 showUltimate(button,art,view.fraction);
 if(changed){
  button.dataset.recast=art;
  button.classList.add('loan-label');
  button.classList.remove('loan-ready','ls-followup','ls-release','anvil-charging','anvil-empowered');
  button.querySelector('.cd').textContent='';
  button.style.opacity='1';
  button.title=mechanics.describe(player,i);
 }
 button.classList.toggle('recast-locked',!!view.locked);
 const caption=button.parentElement.querySelector('.skill-caption');
 if(caption.textContent!==view.title||changed){
  caption.textContent=view.title;
  button.setAttribute('aria-label',view.title+' '+player.skills[i].key)
 }
 const rank=button.querySelector('.skill-rank'),label=button.querySelector('.skill-mana');
 if(rank.textContent!==view.stage)rank.textContent=view.stage;
 if(label.textContent!==view.label)label.textContent=view.label
}
function refreshRecasts(full=false){
 if(!player||!full&&time>=lastRecastFrame&&time-lastRecastFrame<1/45)return;
 lastRecastFrame=time;
 for(let i=0;i<skillButtons.length;i++){
  const b=skillButtons[i],view=RecastPanel.read(player,i,time,mechanics,shots);
  if(view){renderPhase(b,i,view);continue}
  if(b.dataset.recast){
   delete b.dataset.recast;
   b.classList.remove('loan-label','recast-locked');
   const skill=player.skills[i];
   showUltimate(b,i===3?player.hero:'base');
   b.querySelector('b').textContent=skill.icon;
   b.parentElement.querySelector('.skill-caption').textContent=skill.name;
   b.setAttribute('aria-label',skill.name+' '+skill.key)
  }else if(!full)continue;
  updateSkillButton(b,i);
 }
}
function updateSkillButton(b,i){
 b.classList.toggle('combo-next',!!(player.queuedSkillMask&(1<<i)));
 b.classList.toggle('combo-follow',!!(player.queuedSkillMask&(16<<i)));
 if(i===3&&player.hero!=='chainbreaker')showUltimate(b,player.hero);if((player.hero==='claude'||player.chainState?.borrow?.hero==='claude')&&mechanics.claude&&(i===0||i===3)){let ic=b.querySelector('b'),t=i===0?mechanics.claude.qIcon(player):mechanics.claude.rIcon(player);if(ic&&ic.textContent!==t)ic.textContent=t;b.classList.toggle('anvil-empowered',i===0?mechanics.claude.empowered(player):mechanics.claude.context(player)>=100);if(i===0)b.classList.toggle('anvil-charging',mechanics.claude.charging(player))}if(player.hero==='great_sword'&&mechanics.greatsword){let ic=b.querySelector('b'),t=mechanics.greatsword.icon(player,i);if(ic&&ic.textContent!==t)ic.textContent=t;if(i===0)b.classList.toggle('anvil-charging',!!mechanics.greatsword.state(player).charging)}if(player.hero==='anvil'&&i===0){let emp=!!mechanics.anvil?.qEmpowered(player),ic=b.querySelector('b');b.classList.toggle('anvil-empowered',emp);if(ic&&ic.textContent!==(emp?'雷':player.skills[0].icon))ic.textContent=emp?'雷':player.skills[0].icon;b.classList.toggle('anvil-charging',!!mechanics.anvil?.state(player).charging)}b.classList.toggle('hov-enhanced',player.hero==='herrscher_of_the_void'&&i===3&&mechanics.hov.available(player)>0);if(player.hero==='xuefeng'){let h=mechanics.xuefeng.button(player,i);b.querySelector('b').textContent=h.icon;b.querySelector('.cd').textContent=h.label;b.querySelector('.skill-rank').textContent=h.rank;b.querySelector('.skill-mana').textContent=h.cost;b.title=mechanics.describe(player,i);b.style.opacity=h.opacity;let caption=b.parentElement?.querySelector('.skill-caption');if(caption)caption.textContent=h.name;return}if(player.hero==='herrscher_of_the_void'){let h=mechanics.hov.button(player,i);b.querySelector('b').textContent=h.icon;b.querySelector('.cd').textContent=h.label;b.querySelector('.skill-rank').textContent=h.rank;b.querySelector('.skill-mana').textContent=h.cost;b.title=mechanics.describe(player,i);b.style.opacity=player.skillRanks[i]?'1':'.55';let caption=b.parentElement?.querySelector('.skill-caption');if(caption)caption.textContent=h.name;return}if(player.hero==='longsword_hunter'){let h=mechanics.longsword.button(player,i);b.classList.toggle('ls-followup',!!h.derived);b.classList.toggle('ls-release',!!h.release);b.querySelector('b').textContent=h.derived?'旋':h.release?'解':player.skills[i].icon;b.querySelector('.cd').textContent=h.label;b.querySelector('.skill-rank').textContent=h.rank;b.querySelector('.skill-mana').textContent=h.cost;b.title=mechanics.describe(player,i);b.style.opacity=h.opacity;let caption=b.parentElement?.querySelector('.skill-caption');if(caption)caption.textContent=h.name;return}let timeStop=player.hero==='dio'&&i===3&&mechanics.temporal?.active(player);if(timeStop){let lock=Math.max(0,timeStop.started+C.heroParams.dio.R.second_cast_delay-time);b.querySelector('.cd').textContent=lock>1e-9?lock.toFixed(1)+'s':'结束时停';b.querySelector('.skill-rank').textContent=Math.max(0,timeStop.end-time).toFixed(1)+'s';b.querySelector('.skill-mana').textContent='0';b.title=mechanics.describe(player,i);b.style.opacity='1';return}if(player.hero==='dva'&&i===2&&player.v11State?.boost){let boost=player.v11State.boost,lock=Math.max(0,boost.started+C.heroParams.dva.E.minimum_duration-time);b.querySelector('.cd').textContent=lock>1e-9?lock.toFixed(1)+'s':'结束推进';b.querySelector('.skill-rank').textContent=Math.max(0,boost.until-time).toFixed(1)+'s';b.querySelector('.skill-mana').textContent='0';b.title=mechanics.describe(player,i);b.style.opacity='1';return}let rank=player.skillRanks[i],mechState=player.hero==='dva'?player.v11State:mechanics.v22?.HERO[player.hero]?.pilot?.(player),mechP=C.heroParams[player.hero]?.P,pilot=mechState?.form==='pilot',call=pilot&&i===3&&(rank>0||!!mechP.pilot_r_auto_unlocked),charges=player.hero==='zarya'&&(i===1||i===2)?mechanics.v11.shieldCharge(player,i):null;
 const remainingCD=mechanics.abilityCooldownRemaining(player,i);b.querySelector('.cd').textContent=call?(mechState.callUntil>time?'召唤中':mechState.charge>=mechP.charge_max?'呼叫机甲':Math.floor(mechState.charge)+'%'):rank===0?'未学':pilot?'机甲限定':player.hero==='ashe'&&i===2&&player.charges===0?'充能':remainingCD>0?(remainingCD<1?Math.ceil(remainingCD*10)/10:Math.ceil(remainingCD)):player.silence>0?'沉默':player.pendingCast?.i===i?'施法':'';
 b.classList.toggle('evolved',!!player.evolutions?.[i]);b.querySelector('.skill-rank').textContent=call?'自动开放':(player.evolutions?.[i]?'◆ ':'')+'•'.repeat(rank);
 if(charges&&rank)b.querySelector('.skill-rank').textContent='•'.repeat(rank)+' '+charges.available+'/'+(C.heroParams.zarya['QWER'[i]].max_charges??1);
 b.querySelector('.skill-mana').textContent=charges&&rank?(charges.remaining>0?'充能 '+Math.ceil(charges.remaining)+'秒':''):skillValue(player,i,'mana');b.title=mechanics.describe(player,i);let ec=energyCostOf(player,i);if(player.resourceType==='ENERGY')b.querySelector('.skill-mana').textContent=ec>0?(C.heroes[player.hero]?.resource?.icon||'⚡')+ec:'';b.style.opacity=(player.resourceType==='ENERGY'?player.energy<ec:player.mp<skillValue(player,i,'mana'))?'.45':'1';
 if(player.hero==='chainbreaker'){
  let h=mechanics.chainbreaker.panel(player,i),icon=b.querySelector('b'),caption=b.parentElement?.querySelector('.skill-caption');
  if(i===3)showUltimate(b,h.source,h.remaining);
  if(i===2)showUltimate(b,h.remaining?'chainThrow':'chainbreaker',h.remaining);
  if(icon&&icon.textContent!==h.icon)icon.textContent=h.icon;
  if(caption&&caption.textContent!==h.title){caption.textContent=h.title;b.setAttribute('aria-label',h.title+' '+player.skills[i].key)}
  if(h.label)b.querySelector('.skill-mana').textContent=h.label;
  if(h.ready)b.querySelector('.cd').textContent='';
  if(i===2&&h.remaining)b.style.opacity='1';
  b.classList.toggle('loan-label',!!h.label);
  b.classList.toggle('loan-ready',h.ready||i===3&&!!player.chainState.stolen);
  if(i===0&&!player.chainState.borrow)b.classList.remove('anvil-charging','anvil-empowered')
 }
}
function renderPlayerSkills(){ $('skills').innerHTML=player.skills.map((skill,i)=>`<div class="skill-wrap" data-slot="${i}"><button class="skill ${i===3?'ultimate':''}" data-skill="${i}" title="${skill.name} [${skill.key}]\n${escapeConfigText(skill.desc)}" aria-label="${skill.name} ${skill.key}"><b>${skill.icon}</b><small>${skill.key}</small><span class="cd"></span><span class="skill-rank"></span><span class="skill-mana"></span></button><button class="upgrade" data-upgrade="${i}" aria-label="升级${skill.name}">+</button><span class="skill-caption">${skill.name}</span></div>`).join('');
 skillButtons=Array.from(document.querySelectorAll('[data-skill]'));skillButtons.forEach(bindSkillGesture);document.querySelectorAll('[data-upgrade]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();learn(player,+b.dataset.upgrade)});b.onclick=e=>{if(e.detail===0)learn(player,+b.dataset.upgrade)}});}
function spawnTrainingStructures(){for(let team=0;team<2;team++){units.push(structure(team,0,0,'nexus'));units.push(structure(team,0,0,'tower',0))}}
function trainingPlace(u,index=0){let point=C.map.point((u.team?1:-1)*(350+Math.floor(index/5)*140),(index%5-2)*90),legal=minionLegalPoint(point,u.radius||22,base[u.team],900);if(legal)Object.assign(u,legal);u.lane=0;mechanics.core.spatial.update(u)}
function trainingRemove(u){mechanics.clearTransient(u);if(u.hero==='herrscher_of_the_void')mechanics.hov.remove(u);u.hp=0;for(let p of shots)if(p.source===u||p.target===u)p.life=0;mechanics.cleanupProjectiles();for(let v of units){if(v.target===u)v.target=null;if(v.manualTarget===u)v.manualTarget=null;if(v.pendingAttack?.target===u)mechanics.cancelAttack(v);if(v.pendingCast?.p?.target===u)mechanics.interrupt(v,'training-swap');mechanics.core.remove(v,s=>s.sourceId===u.id,'training-swap');v.shields=(v.shields||[]).filter(s=>s.source!==u);v.shield=v.shields.reduce((n,s)=>n+s.amount,0)}units=units.filter(v=>v!==u&&v.owner!==u&&v.spiritSource!==u&&v.spiritOwner!==u);fx=fx.filter(f=>f.source!==u);visionCache.clear();buildingCollisionCount=-1;trainingSignature=''}
function trainingRoster(allies,enemies){if(!trainingActive())return false;training.allies=clamp(Math.trunc(Number(allies)||1),1,10);training.enemies=clamp(Math.trunc(Number(enemies)||0),0,10);mechanics.temporal?.cleanup();for(let team of [0,1]){let list=units.filter(u=>u.type==='hero'&&u.team===team).sort((a,b)=>Number(b===player)-Number(a===player)),n=team?training.enemies:training.allies;while(list.length>n)trainingRemove(list.pop());while(list.length<n){let id=Object.keys(C.heroes)[(list.length+team*3)%Object.keys(C.heroes).length];list.push(hero(id,team,0))}list.forEach((u,i)=>{if(!u.trainingPlaced){trainingPlace(u,i);u.trainingPlaced=true}})}trainingSignature='';renderTraining();return true}
function trainingSwap(unitId,heroId){if(!trainingActive()||!C.heroes[heroId])return false;let old=units.find(u=>u.type==='hero'&&u.id===Number(unitId));if(!old)return false;mechanics.temporal?.cleanup();let controlled=old===player,saved={level:old.level,xp:old.xp,gold:old.gold,items:[...old.items],ranks:[...old.skillRanks],x:old.x,y:old.y,team:old.team,k:old.k,d:old.d,a:old.a};trainingRemove(old);let next=hero(heroId,saved.team,0,controlled);Object.assign(next,{level:saved.level,xp:saved.xp,items:saved.items,k:saved.k,d:saved.d,a:saved.a,trainingPlaced:true});next.gold=saved.gold;next.skillRanks=saved.ranks.map((n,i)=>Math.min(n,next.skills[i]?.maxRank??(i===3?3:5)));if(freeSkillRanks(next))next.skillRanks[3]=Math.max(1,next.skillRanks[3]);next.skillPoints=Math.max(0,next.level+freeSkillRanks(next)-next.skillRanks.reduce((a,b)=>a+b,0));recalc(next);next.hp=next.maxHp;next.mp=next.maxMana;if(next.resourceType==='ENERGY')next.energy=next.maxEnergy;for(let i=0;i<4;i++)if(next.skillRanks[i])mechanics.onLearn(next,i);Object.assign(next,minionLegalPoint(saved,next.radius||22,base[next.team],900)||C.map.point(next.team?350:-350));if(!controlled&&saved.items.length){let refund=0;for(let it of saved.items){let id=typeof it==='string'?it:it?.id;refund+=(ItemSystem.get?.(id)||C.items.find(x=>x.id===id))?.cost||0}next.items=[];next.gold=saved.gold+refund;recalc(next);itemEffects?.cleanup?.(next);trainingEquip(next);next.hp=next.maxHp;next.mp=next.maxMana}if(controlled){player=next;selected=heroId;stopAttack();keys={};joystick={x:0,y:0};aim=null;cameraOffset={x:0,y:0};camera={x:next.x,y:next.y};$('heroName').textContent=next.name;$('hudPortrait').innerHTML=portrait(heroId);renderPlayerSkills();lastInventory=null;catalog139Signature=details139Signature=''}mechanics.core.spatial.rebuild(units);trainingSignature='';renderTraining();updateHUD();return next}
function trainingAI(enabled){if(!trainingActive())return false;training.ai=!!enabled;if(!training.ai)for(let u of units)if(u.type==='hero'&&u!==player){mechanics.cancelAttack(u);mechanics.interrupt(u,'training-ai-off');u.dest=u.target=null}return true}
function trainingGold(){if(!trainingActive())return false;player.gold+=10000;updateHUD();return true}
function trainingLevel(level){if(!trainingActive())return false;player.level=clamp(Math.trunc(level),1,18);player.xp=0;player.skillPoints=Math.max(0,player.level+freeSkillRanks(player)-player.skillRanks.reduce((a,b)=>a+b,0));recalc(player);player.hp=player.maxHp;player.mp=player.maxMana;mechanics.temporal?.restoreLedger(player);updateHUD();return true}
// Practice tools apply only to the controlled hero; enemy progression works independently of combat AI.
function trainingRestore(u=player){if(!trainingActive()||!u)return false;if(u.death>0||u.hp<=0){mechanics.clearTransient(u);u.death=0;u._life=(u._life||0)+1;delete u._killedLife;u.attackers={};mechanics.core.emit('UnitRespawned',u,u,{training:true})}u.hp=u.maxHp;u.mp=u.maxMana;if(u.resourceType==='ENERGY')u.energy=u.maxEnergy;for(let type of ['SLOW','STUN','FEAR','ROOT','SILENCE','SLEEP','SUPPRESSION','AIRBORNE','HEAL_REDUCTION'])mechanics.core.cleanse(u,type,null,{suppression:true,airborne:true});for(let k of ['slow','stun','root','silence','airborne'])u[k]=0;u.slowAmount=0;if(['STUN','ROOT','AIRBORNE','SUPPRESSION'].includes(u.displacement?.type))u.displacement=null;if(u.dioState?.downUntil){u.dioState.downUntil=0;mechanics.core.remove(u,s=>s.tag==='DIO_REVIVE','training-restore')}mechanics.v22?.HERO[u.hero]?.restore?.(u);if(u.hero==='genji'){let z=mechanics.genji.state(u);z.ammo=C.genji.ammoCapacity;z.reloadUntil=0;z.reloadForced=false}if(['ana','zarya','dva'].includes(u.hero)){let z=mechanics.v11.state(u),p=C.heroParams[u.hero];z.reloadUntil=0;z.lastAmmoUse=time;z.ammo=p.P.ammo_capacity??p.P.pilot_ammo;if(u.hero==='dva'){z.matrixEnergy=p.W.energy_max;z.charge=p.P.charge_max}if(u.hero==='zarya')z.energy=p.P.energy_max}if(u.hero==='longsword_hunter')mechanics.longsword.gauge(u,C.heroParams.longsword_hunter.P.gauge_max);if(u.hero==='herrscher_of_the_void')mechanics.hov.energy(u,C.heroParams.herrscher_of_the_void.BASE.max_energy);mechanics.temporal?.restoreLedger(u);return true}
function trainingAutoRestore(enabled){if(!trainingActive())return false;training.autoRestore=!!enabled;if(training.autoRestore)trainingRestore();renderTraining();updateHUD();return true}
function trainingInvincible(enabled){if(!trainingActive())return false;training.invincible=!!enabled;if(training.invincible)trainingRestore();renderTraining();updateHUD();return true}
// V21 AI 出装：先买适合的二级鞋，再按推荐出装逐件合成；买不起整件时买该装备里最贵的、买得起的组件；装备栏满时卖掉多余组件；钱不够就存钱。
function botShop(u){if(!u||u.player||u.type!=='hero')return;let I=ItemSystem,get=id=>I.get(id),tries=0;const opts={canShop:true,time,recalc};
 const owned=id=>u.items.filter(x=>x===id).length,isBoot=id=>!!get(id)?.boots,cap=()=>I.slotCap?.(u)??6;
 let plan=(I.recommended(u.hero)||[]).filter(id=>get(id)),first=get(plan[0]),bootId=first?.category==='magic'?'B_3020':first?.category==='defense'?'B_3047':'B_3006';
 const done=id=>u.items.includes(id);
 const buy=id=>{let r=I.buy(u,id,opts);if(r.ok){runeEffects?.onPurchase?.(u,r.item);itemEffects.cleanup(u);return true}return false};
 // 需要的组件：目标装备配方里还没拥有的部分（递归找买得起的最贵组件）
 const pickComponent=(id,depth=0)=>{let it=get(id);if(!it||depth>3)return null;let need={};for(let c of it.components||it.recipe||[])need[c]=(need[c]||0)+1;let best=null;
  for(let [c,n] of Object.entries(need)){if(owned(c)>=n)continue;let ci=get(c);if(!ci)continue;let q=I.quote?.(u,c)?.cost??ci.cost;if(q<=u.gold&&(!best||ci.cost>get(best).cost))best=c;else if(q>u.gold){let sub=pickComponent(c,depth+1);if(sub&&(!best||get(sub).cost>get(best).cost))best=sub}}return best};
 const freeSlot=keep=>{if(u.items.length<cap())return true;let comps=u.items.map((x,i)=>({x,i,it:get(x)})).filter(o=>o.it&&o.it.tier!=='LEGENDARY'&&!o.it.boots&&!keep.has(o.x)).sort((a,b)=>a.it.cost-b.it.cost);if(!comps.length)return false;I.sell(u,comps[0].i,opts);itemEffects.cleanup(u);return true};
 while(tries++<6){
  let t2=u.items.some(id=>isBoot(id)&&id!=='boots'),legends=plan.filter(done).length,target=!u.items.some(isBoot)?'boots':(!t2&&legends>=1?bootId:plan.find(id=>!done(id)));
  if(!target)return;let tIt=get(target);let keep=new Set([...(tIt.components||[]),...(tIt.components||[]).flatMap(c=>get(c)?.components||[])]);
  let q=I.quote?.(u,target);if((q?.cost??tIt.cost)<=u.gold){let v=I.validatePurchase(u,target,opts);if(!v.ok&&/满/.test(v.reason||'')&&!freeSlot(keep))return;if(buy(target))continue;return}
  let c=pickComponent(target);if(!c)return;if(u.items.length>=cap()&&!freeSlot(new Set([...keep,c])))return;if(!buy(c))return}}
function trainingEquip(u){if(!trainingActive()||u===player||u.type!=='hero')return false;autoLearn(u);let plan=ItemSystem.recommended(u.hero),changed=false;for(let id of plan){if(u.items.length>=(ItemSystem.slotCap?.(u)??6))break;if(u.items.includes(id))continue;let result=ItemSystem.buy(u,id,{canShop:true,time,recalc});if(result.ok){runeEffects?.onPurchase?.(u,result.item);itemEffects.cleanup(u);changed=true}}return changed}
function trainingEnemyBoost(kind){if(!trainingActive())return false;for(let u of units.filter(u=>u.type==='hero'&&u.team!==player.team)){if(kind==='gold')u.gold+=10000;else{let next=kind==='max'?18:Math.min(18,u.level+1);u.level=next;u.xp=0;u.skillPoints=Math.max(0,next+freeSkillRanks(u)-u.skillRanks.reduce((a,b)=>a+b,0));recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;mechanics.temporal?.restoreLedger(u)}trainingEquip(u)}trainingSignature='';renderTraining();updateHUD();return true}

function tickTraining(){if(!trainingActive())return;if(training.autoRestore)trainingRestore();if(time>=(training.nextEquipAt??0)){training.nextEquipAt=time+.5;for(let u of units)if(u.type==='hero'&&u!==player)trainingEquip(u)}if(training.noCooldown&&player){player.cd.fill(0);let s=player.summonerState;if(s){for(let k of Object.keys(s.cooldownEnds))s.cooldownEnds[k]=time;if(s.smite){s.smite.charges=2;s.smite.lastUse=time-20;s.smite.nextCharge=0}}if(player.hero==='yasuo'&&player.championState)player.championState.eTargets={};if(player.hero==='zarya')for(let i of [1,2]){let c=mechanics.v11.shieldCharge(player,i);c.available=C.heroParams.zarya['QWER'[i]].max_charges;c.remaining=0}if(player.hero==='ashe'){player.charges=2;player.chargeTimer=0}}}
function renderTraining(){let active=trainingActive();$('trainingControls').classList.toggle('hidden',!active||state!=='playing');$('trainingLobby').classList.toggle('hidden',!active);if(!active)return;$('difficultyTag').textContent='训练 · AI'+(training.ai?'开启':'关闭');let signature=units.filter(u=>u.type==='hero').map(u=>u.id+':'+u.hero).join('|')+training.allies+':'+training.enemies;if(signature===trainingSignature)return;trainingSignature=signature;let options=(id)=>Object.entries(C.heroes).map(([key,h])=>'<option value="'+key+'"'+(key===id?' selected':'')+'>'+h.name+'</option>').join('');$('trainingRoster').innerHTML=[0,1].map(team=>'<fieldset><legend>'+(team?'敌方英雄':'我方英雄（含玩家）')+'</legend>'+units.filter(u=>u.type==='hero'&&u.team===team).map(u=>'<label>'+(u===player?'玩家':C.heroes[u.hero].name)+'<select data-training-hero="'+u.id+'">'+options(u.hero)+'</select></label>').join('')+'</fieldset>').join('');document.querySelectorAll('[data-training-hero]').forEach(e=>e.onchange=()=>trainingSwap(+e.dataset.trainingHero,e.value));for(let id of ['trainingAllies','trainingLobbyAllies'])$(id).value=training.allies;for(let id of ['trainingEnemies','trainingLobbyEnemies'])$(id).value=training.enemies;$('trainingAI').checked=training.ai;$('trainingNoCD').checked=training.noCooldown;$('trainingWaves').checked=training.waves;$('trainingAutoRestore').checked=!!training.autoRestore;$('trainingInvincible').checked=!!training.invincible}
function initTrainingUI(){for(let id of ['trainingControls','trainingLobby'])$(id).addEventListener('pointerdown',e=>e.stopPropagation());$('trainingApply').onclick=()=>trainingRoster($('trainingAllies').value,$('trainingEnemies').value);for(let id of ['trainingLobbyAllies','trainingLobbyEnemies'])$(id).onchange=()=>trainingRoster($('trainingLobbyAllies').value,$('trainingLobbyEnemies').value);$('trainingAI').onchange=e=>trainingAI(e.target.checked);$('trainingNoCD').onchange=e=>{training.noCooldown=!!e.target.checked;tickTraining()};$('trainingWaves').onchange=e=>{training.waves=!!e.target.checked};$('trainingShop').onclick=()=>{if(trainingActive()){$('shop').classList.remove('hidden');renderShop()}};$('trainingAutoRestore').onchange=e=>trainingAutoRestore(e.target.checked);$('trainingInvincible').onchange=e=>trainingInvincible(e.target.checked);$('trainingEnemyLevel').onclick=()=>trainingEnemyBoost('level');$('trainingEnemyMaxLevel').onclick=()=>trainingEnemyBoost('max');$('trainingEnemyGold').onclick=()=>trainingEnemyBoost('gold');$('trainingGold').onclick=trainingGold;$('trainingMaxLevel').onclick=()=>trainingLevel(18);$('trainingLevelUp').onclick=()=>trainingLevel(player.level+1);$('trainingHeal').onclick=()=>{trainingRestore();updateHUD()}}
function minimapBounds(){return trainingActive()?C.map.miniBounds:{x:0,y:0,width:C.world}}

function aiLevel(){let index=C.aiRanks.findIndex(v=>v[0]===difficulty);return index<0?3:index}
// 没有交战目标时去支援正在打架的队友
function botTactics(u,dt){if(botRank(u)<5||time<=180||u.hp<u.maxHp*.5)return false;let ally=units.filter(v=>v!==u&&v.type==='hero'&&v.team===u.team&&alive(v)&&v.lastHit>time-2&&dist(v,u)<2400&&units.some(e=>e.type==='hero'&&e.team!==u.team&&alive(e)&&dist(e,v)<900&&visibleTo(u,e))).sort((a,b)=>b.lastHit-a.lastHit)[0];if(ally&&dist(u,ally)>700&&!botTowerAt(u,ally,40)){move(u,ally,dt);return true}return false}
function initV8UI(){if(window.RIFT_TEST_RUNES_DISABLED)return;$('difficulty').innerHTML=C.aiRanks.map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('');$('difficulty').value='sovereign';window.installV8UI({hero:()=>selected,player:()=>player,runes:()=>runeEffects,toast,canShop,center:()=>{cameraOffset={x:0,y:0}}})}
let jungle=null;function spawnBuffs(){jungle?.reset();}function legacySpawnBuffs(){for(let team=0;team<2;team++)for(let [kind,point]of [['red',{x:6062.5,y:11500}],['blue',{x:3125,y:5812.5}]]){let p=team?{x:C.world-point.x,y:C.world-point.y}:point;for(let r=0;r<15&&blocked(p.x,p.y,35);r++)p={x:p.x+100,y:p.y-100};units.push({id:++uid,type:'monster',kind,team:2,lane:1,name:kind==='red'?'绯红守卫':'苍蓝守卫',...p,home:{...p},hp:2600,maxHp:2600,attack:70,armor:30,mr:30,range:110,interval:1.5,attackCd:0,speed:140,leash:650,gold:110,xp:120,respawn:C.buff.respawn,death:0,angle:0,visualScale:1.5})}}
function tickBuffs(){for(let t of units){if(mechanics.temporal?.isFrozen(t))continue;let dot=t.redBurn;if(!dot)continue;if(mechanics.temporal?.isFrozen(dot.source)){mechanics.temporal.shift(dot,simulationClock.step);continue}if(!alive(t)||dot.until<time){t.redBurn=null;continue}while(dot.next<=time&&alive(t)){mechanics.deal(t,dot.damage,dot.source,'true',{itemEffect:true,itemId:'red-buff',delayed:true});dot.next+=.25}}}
function drawTrapezoid(length,near,far,center=false){ctx.beginPath();ctx.moveTo(0,-near/2);ctx.lineTo(length,-far/2);ctx.lineTo(length,far/2);ctx.lineTo(0,near/2);ctx.closePath();ctx.fillStyle=center?'#ffffff1e':'#ef6a5414';ctx.fill();ctx.strokeStyle=center?'#fff2c488':'#ff997c88';ctx.stroke()}
function drawV139Combat(){
 for(let u of units){if(!alive(u)||!onScreen(u))continue;
 if(u.hero==='yasuo'&&u===player){for(let [id,until]of Object.entries(u.championState?.eTargets||{})){if(until<=time)continue;let t=units.find(v=>String(v.id)===id);if(!t||!alive(t))continue;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+22,0,TAU);ctx.fillStyle='#ffffff18';ctx.fill();ctx.strokeStyle='#ffffff66';ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+22,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,(until-time)/skillValue(u,2,'targetLock')));ctx.strokeStyle='#ffffffaa';ctx.stroke()}}
 if(u.hero==='dio'){let q=u.dioState?.q,p=C.heroParams.dio.Q,v=u.dioPunchVisual;if(q){ctx.save();ctx.translate(u.x,u.y);ctx.rotate(q.angle);ctx.fillStyle='#e4d26312';ctx.strokeStyle='#f6e9a280';ctx.lineWidth=2;ctx.fillRect(0,-p.width/2,p.range,p.width);ctx.strokeRect(0,-p.width/2,p.range,p.width);for(let i=0;i<4;i++){let phase=((time-q.start)*q.count/p.cast_duration+i*.25)%1,x=phase*p.range,y=Math.sin(i*2.1)*p.width*.32;ctx.strokeStyle='#ffeeb9'+Math.round((1-phase)*180+40).toString(16).padStart(2,'0');ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(Math.max(0,x-45),y);ctx.lineTo(x,y);ctx.stroke();ctx.strokeRect(x-9,y-7,18,14)}ctx.restore()}if(v?.hit&&v.until>time){ctx.beginPath();ctx.arc(v.targetX,v.targetY,12+25*(v.until-time),0,TAU);ctx.strokeStyle='#fff6c8';ctx.lineWidth=5;ctx.stroke()}}
 }
}
// V20 黑色切割者破甲特效：每叠一层闪一次并在头顶显示层数，叠满5层后显示持续的破甲裂痕光环；敌我双方都可见（目标可见时）。
function drawCleaverShred(ctx){let per=C.itemParams?.cleaver?.armor_shred_per_stack||.06,max=C.itemParams?.cleaver?.shred_max_stacks||5;
 for(let t of units){if(t.type!=='hero'||!alive(t)||!onScreen(t))continue;let pct=t.itemArmorReductionPct||0,n=Math.round(pct/per),fx=t.cleaverFx??={n:0,flash:-9,full:-9};
  if(n>fx.n){fx.flash=time;if(n>=max)fx.full=time}fx.n=n;if(n<=0)continue;let r=t.radius||22,y0=t.y-r-64;ctx.save();
  if(time-fx.flash<.3){let k=(time-fx.flash)/.3;ctx.beginPath();ctx.arc(t.x,t.y,r+10+28*k,0,TAU);ctx.strokeStyle='rgba(255,90,70,'+(1-k)+')';ctx.lineWidth=6*(1-k)+2;ctx.stroke()}
  for(let i=0;i<max;i++){let x=t.x-(max-1)*7+i*14,on=i<n;ctx.beginPath();ctx.moveTo(x,y0-7);ctx.lineTo(x+6,y0-3);ctx.lineTo(x+5,y0+5);ctx.lineTo(x,y0+8);ctx.lineTo(x-5,y0+5);ctx.lineTo(x-6,y0-3);ctx.closePath();ctx.fillStyle=on?(n>=max?'#ff4a3a':'#ff9a6a'):'rgba(255,255,255,.12)';ctx.fill();ctx.strokeStyle=on?'#3a0d08':'rgba(255,255,255,.25)';ctx.lineWidth=1.5;ctx.stroke();if(on){ctx.beginPath();ctx.moveTo(x-1,y0-5);ctx.lineTo(x+2,y0);ctx.lineTo(x-1,y0+5);ctx.strokeStyle='#2a0805';ctx.lineWidth=1.2;ctx.stroke()}}
  if(n>=max){let pulse=.55+.45*Math.sin(time*7),burst=Math.max(0,1-(time-fx.full)/.5);ctx.beginPath();ctx.arc(t.x,t.y,r+16,0,TAU);ctx.strokeStyle='rgba(255,60,40,'+(.45+.4*pulse)+')';ctx.lineWidth=4;ctx.setLineDash([10,7]);ctx.lineDashOffset=-time*30;ctx.stroke();ctx.setLineDash([]);
   for(let k=0;k<6;k++){let a=k*TAU/6+time*.6,a2=a+.18;ctx.beginPath();ctx.moveTo(t.x+Math.cos(a)*(r+8),t.y+Math.sin(a)*(r+8));ctx.lineTo(t.x+Math.cos(a2)*(r+20),t.y+Math.sin(a2)*(r+20));ctx.lineTo(t.x+Math.cos(a)*(r+30),t.y+Math.sin(a)*(r+30));ctx.strokeStyle='rgba(255,120,90,'+(.5+.5*pulse)+')';ctx.lineWidth=2.5;ctx.stroke()}
   if(burst>0){ctx.beginPath();ctx.arc(t.x,t.y,r+20+60*(1-burst),0,TAU);ctx.strokeStyle='rgba(255,70,50,'+burst+')';ctx.lineWidth=8*burst;ctx.stroke()}
   ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ff6a55';ctx.strokeStyle='#1a0503';ctx.lineWidth=3;ctx.strokeText('破甲 -'+Math.round(pct*100)+'%',t.x,y0-14);ctx.fillText('破甲 -'+Math.round(pct*100)+'%',t.x,y0-14)}
  ctx.restore()}}
// V20 征服者特效：叠层时脚下显示层数弧，叠满12层后显示金色旋转光环、剑形光芒和“征服”字样，叠满瞬间爆开一次；敌我双方可见（单位可见时）。
function drawConquerorFx(ctx){for(let u of units){if(u.type!=='hero'||!alive(u)||!onScreen(u))continue;let rs=u.runeState;if(!rs||!rs.selected?.includes?.('Conqueror'))continue;let max=12,n=(rs.conquerorUntil||0)>time?(rs.conqueror||0):0,fx=u.conqFx??={full:false,at:-9};
  let full=n>=max-1e-6;if(full&&!fx.full)fx.at=time;fx.full=full;if(n<=0)continue;let r=(u.radius||22)+12;ctx.save();
  ctx.beginPath();ctx.arc(u.x,u.y,r,-Math.PI/2,-Math.PI/2+Math.min(1,n/max)*TAU);ctx.strokeStyle=full?'#ffd25a':'rgba(255,210,90,.75)';ctx.lineWidth=full?5:3;ctx.stroke();
  if(!full){ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe6a0';ctx.strokeStyle='#2a1a00';ctx.lineWidth=3;let t=String(Math.floor(n));ctx.strokeText(t,u.x+r+8,u.y+r);ctx.fillText(t,u.x+r+8,u.y+r)}
  else{let pulse=.5+.5*Math.sin(time*8),g=ctx.createRadialGradient(u.x,u.y,r*.4,u.x,u.y,r+26);g.addColorStop(0,'rgba(255,200,60,0)');g.addColorStop(.7,'rgba(255,190,50,'+(.18+.12*pulse)+')');g.addColorStop(1,'rgba(255,190,50,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(u.x,u.y,r+26,0,TAU);ctx.fill();
   for(let k=0;k<4;k++){let a=time*2+k*Math.PI/2,x=u.x+Math.cos(a)*(r+12),y=u.y+Math.sin(a)*(r+12);ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(3,4);ctx.lineTo(0,8);ctx.lineTo(-3,4);ctx.closePath();ctx.fillStyle='#ffe08a';ctx.fill();ctx.strokeStyle='#7a4a00';ctx.lineWidth=1.2;ctx.stroke();ctx.restore()}
   let burst=Math.max(0,1-(time-fx.at)/.5);if(burst>0){ctx.beginPath();ctx.arc(u.x,u.y,r+10+70*(1-burst),0,TAU);ctx.strokeStyle='rgba(255,215,90,'+burst+')';ctx.lineWidth=8*burst;ctx.stroke()}
   ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffd25a';ctx.strokeStyle='#2a1a00';ctx.lineWidth=3;ctx.strokeText('征服',u.x,u.y+r+22);ctx.fillText('征服',u.x,u.y+r+22)}
  ctx.restore()}}
// V20 DIO 时停预警：大招前摇期间在目标点显示半透明圈，时停范围从中心扩大，扩到圈边缘时生效；我方金色，敌方带红的金色；双方都可见。
function drawDioWorldTelegraph(ctx){for(let u of units){if((u.hero!=='dio'&&u.pendingCast?.loan?.hero!=='dio')||!alive(u))continue;let pc=u.pendingCast;if(!pc||pc.i!==3||!pc.p)continue;let w=C.heroParams?.dio?.R?.windup||.35,k=Math.max(0,Math.min(1,1-(pc.remaining??0)/w)),R=C.heroParams?.dio?.R?.radius||150,ally=!player||u.team===player.team,col=ally?'255,210,90':'255,120,60',x=pc.p.x,y=pc.p.y;
  ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,TAU);ctx.fillStyle='rgba('+col+',.07)';ctx.fill();ctx.strokeStyle='rgba('+col+',.5)';ctx.lineWidth=3;ctx.setLineDash([12,8]);ctx.lineDashOffset=-time*40;ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.arc(x,y,R*k,0,TAU);ctx.fillStyle='rgba('+col+','+(.1+.1*k)+')';ctx.fill();ctx.strokeStyle='rgba('+col+',.65)';ctx.lineWidth=3;ctx.stroke();
  for(let i=0;i<12;i++){let a=i*TAU/12;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(R-10),y+Math.sin(a)*(R-10));ctx.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);ctx.strokeStyle='rgba('+col+',.55)';ctx.lineWidth=2;ctx.stroke()}ctx.restore()}}
function drawCombatV8(){part('连线',drawV139Combat);part('雪峰',()=>mechanics.xuefeng?.draw(ctx,player));for(let u of screenUnits)if(onScreen(u))part('命中',()=>drawCombatImpact(ctx,u,time),u);if(window.CombatFxV20)part('CombatFxV20',()=>{CombatFxV20.attach(mechanics.core,()=>units,()=>time);CombatFxV20.draw(ctx,player,units,time,u=>u.team===player.team||alive(u)&&visibleTo(player,u)||!alive(u)||mechanics.blurred(u))});part('ZaryaFxV20',()=>window.ZaryaFxV20?.draw(ctx,player,units,time,u=>u.team===player.team||visibleTo(player,u)));part('LuxFxV20',()=>window.LuxFxV20?.draw(ctx,player,units,time,u=>u.team===player.team||visibleTo(player,u)));if(window.SkillFxV21)part('SkillFxV21',()=>{SkillFxV21.attach(mechanics.core,()=>units,()=>time);SkillFxV21.draw(ctx,player,units,time,u=>u.team===player.team||visibleTo(player,u)||mechanics.blurred(u))});part('longsword',()=>mechanics.longsword?.draw(ctx,player,time));part('hov',()=>mechanics.hov?.draw(ctx,player,time));part('anvil',()=>mechanics.anvil?.draw(ctx,player,time));part('claude',()=>mechanics.claude?.draw(ctx,player,time));part('v22',()=>mechanics.v22?.draw?.(ctx,player));part('cassidy',()=>mechanics.cassidy?.draw(ctx,player));part('chainbreaker',()=>mechanics.chainbreaker?.draw(ctx,player));part('tracer',()=>mechanics.tracer?.draw(ctx,player));part('DioWorldTelegraph',()=>drawDioWorldTelegraph(ctx));part('CleaverShred',()=>drawCleaverShred(ctx));part('ConquerorFx',()=>drawConquerorFx(ctx));for(let u of units){if(u.hero!=='sett'||!alive(u)||!visibleTo(player,u))continue;let sk=u.skills?.[2],pc=u.pendingCast,fx=u.settEFx,draw=(x,y,a,range,width,k,fill,stroke)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=fill;ctx.fillRect(-range,-width/2,range*2,width);ctx.fillStyle=stroke+'55';ctx.fillRect(-range*k,-width/2,range*2*k,width);ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.strokeRect(-range,-width/2,range*2,width);ctx.restore()};if(pc?.i===2&&sk){let a=pc.p&&Math.hypot(pc.p.x-u.x,pc.p.y-u.y)>5?Math.atan2(pc.p.y-u.y,pc.p.x-u.x):u.angle||0,tot=sk.windup||.25,k=Math.max(0,Math.min(1,1-pc.remaining/tot));draw(u.x,u.y,a,sk.range,sk.width,k,u.team===player.team?'#ffd27a18':'#ff6a4a20',u.team===player.team?'#ffd27a':'#ff6a4a')}if(fx&&fx.until>time){let k=(time-fx.start)/(fx.until-fx.start);ctx.save();ctx.globalAlpha=1-k;ctx.translate(fx.x,fx.y);ctx.rotate(fx.angle);ctx.strokeStyle='#fff1c0';ctx.lineWidth=6;for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(side*fx.range,0);ctx.lineTo(side*fx.range*(1-k)*.4,0);ctx.stroke()}ctx.restore()}}if(player?.hero==='great_sword'&&mechanics.greatsword){mechanics.greatsword.steer(player,aim?.i>=0&&aim.i<4?aim.point:autoAim(0));}mechanics.greatsword?.draw(ctx,player,time);mechanics.temporal?.draw(ctx);for(let t of units){if(t.type!=='hero'||!alive(t)||!visibleTo(player,t))continue;for(let mark of Object.values(t.dioTimeMarks||{})){let source=units.find(u=>u.id===mark.casterId);if(!source||!mechanics.dio.hasMark(t,source))continue;ctx.save();ctx.fillStyle='#ffe18d';ctx.strokeStyle='#554314';ctx.lineWidth=3;ctx.font='bold 23px Arial';ctx.textAlign='center';ctx.strokeText('⌛',t.x,t.y-143);ctx.fillText('⌛',t.x,t.y-143);ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+10,0,TAU);ctx.strokeStyle='#f6d66b99';ctx.lineWidth=2;ctx.stroke();ctx.restore();break}}itemEffects?.draw?.(ctx);mechanics.v11Draw?.(ctx,player,time);if(player)for(let u of units){if(!alive(u)||u.team!==player.team&&!visibleTo(player,u)){}else{if(u.hero==='darius'&&u.pendingCast?.i===2){let sk=u.skills[2],pc=u.pendingCast,R=sk.range||380,half=((C.heroParams?.darius?.E?.fan_angle||60)*Math.PI/180)/2,a0=pc.p&&Math.hypot(pc.p.x-u.x,pc.p.y-u.y)>5?Math.atan2(pc.p.y-u.y,pc.p.x-u.x):u.angle||0,k=Math.max(0,Math.min(1,1-(u.castWindup||0)/Math.max(.05,sk.windup||.25))),col=u.team===player.team?'255,210,120':'255,80,60';ctx.save();ctx.translate(u.x,u.y);ctx.rotate(a0);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-half,half);ctx.closePath();ctx.fillStyle='rgba('+col+',.12)';ctx.fill();ctx.strokeStyle='rgba('+col+',.85)';ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R*k,-half,half);ctx.closePath();ctx.fillStyle='rgba('+col+',.14)';ctx.fill();for(let j=-1;j<=1;j++){let b=j*half*.6,r1=R*(.85-.3*((time*2)%1)),r0=r1-50;ctx.save();ctx.rotate(b);ctx.beginPath();ctx.moveTo(r1,0);ctx.lineTo(r0,0);ctx.moveTo(r0+14,-10);ctx.lineTo(r0,0);ctx.lineTo(r0+14,10);ctx.strokeStyle='rgba('+col+',.9)';ctx.lineWidth=4;ctx.stroke();ctx.restore()}ctx.restore()}
  /* V20 盖伦E：旋转剑气 */if(u.hero==='garen'&&u.spin>0){let R=u.skills[2].radius||325,t=time*9;ctx.save();ctx.translate(u.x,u.y);ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.fillStyle='rgba(255,226,140,.06)';ctx.fill();ctx.lineCap='round';for(let i=0;i<3;i++){let a=t+i*TAU/3;ctx.beginPath();ctx.arc(0,0,R*.82,a,a+1.1);ctx.strokeStyle='rgba(255,236,170,.55)';ctx.lineWidth=16;ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.82,a+.75,a+1.1);ctx.strokeStyle='rgba(255,255,240,.95)';ctx.lineWidth=5;ctx.stroke()}ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.strokeStyle='rgba(255,210,110,'+(.25+.15*Math.sin(t*2))+')';ctx.lineWidth=3;ctx.stroke();ctx.restore()}
  /* V20 诺手Q：前摇时显示内外圈（外圈斧刃=红色环带，内圈斧柄=灰），出手时外圈闪一下 */if(u.hero==='darius'&&(u.pendingCast?.i===0||(u.dariusSpinUntil||0)>time)){let p=C.heroParams.darius.Q,Ro=p.outer_radius,Ri=p.inner_radius,cast=u.pendingCast?.i===0,k=cast?Math.max(0,Math.min(1,1-(u.castWindup||0)/Math.max(.05,u.pendingCast.windup||u.skills[0].windup||.65))):1,flash=cast?0:Math.max(0,(u.dariusSpinUntil-time)/.35);ctx.save();ctx.translate(u.x,u.y);ctx.beginPath();ctx.arc(0,0,Ro,0,TAU);ctx.arc(0,0,Ri,0,TAU,true);ctx.fillStyle='rgba(230,60,60,'+(.12+.1*k+.3*flash)+')';ctx.fill();ctx.beginPath();ctx.arc(0,0,Ri,0,TAU);ctx.fillStyle='rgba(190,190,200,'+(.07+.05*k)+')';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(255,140,130,'+(.45+.4*flash)+')';ctx.setLineDash?.([10,7]);ctx.lineDashOffset=-time*30;ctx.beginPath();ctx.arc(0,0,Ro,0,TAU);ctx.stroke();ctx.setLineDash?.([]);ctx.strokeStyle='rgba(220,220,230,.45)';ctx.beginPath();ctx.arc(0,0,Ri,0,TAU);ctx.stroke();if(cast){ctx.beginPath();ctx.arc(0,0,Ro,-Math.PI/2,-Math.PI/2+TAU*k);ctx.strokeStyle='rgba(255,90,80,.85)';ctx.lineWidth=5;ctx.stroke()}ctx.restore()}}}
 if(player)for(let u of units){let sw=u.settWFx;if(sw&&time-sw.start<.55&&(u.team===player.team||visibleTo(player,u))){/* V20 瑟提W 重做：拳头虚影冲出 + 梯形冲击波扫过（两侧橙色物理、中心白金真伤）+ 推进波纹 + 末端炸裂 */let k=time-sw.start,ex=Math.min(1,k/.16),E=1-Math.pow(1-ex,3),fade=k<.16?1:Math.max(0,1-(k-.16)/.39),L=sw.range,N=sw.near,F=sw.far,wAt=d=>N+(F-N)*Math.max(0,Math.min(1,d/L));ctx.save();ctx.translate(sw.x,sw.y);ctx.rotate(sw.angle);
  let reach=L*E,trap=(a,b,col)=>{ctx.beginPath();ctx.moveTo(-(sw.back||0),-a/2);ctx.lineTo(reach,-b/2);ctx.lineTo(reach,b/2);ctx.lineTo(-(sw.back||0),a/2);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
  ctx.globalAlpha=fade;trap(N,wAt(reach),'rgba(255,140,60,.30)');trap(sw.center,sw.center,'rgba(255,244,214,.55)');
  ctx.lineWidth=3;ctx.strokeStyle='rgba(255,170,90,.85)';ctx.beginPath();ctx.moveTo(0,-N/2);ctx.lineTo(reach,-wAt(reach)/2);ctx.moveTo(0,N/2);ctx.lineTo(reach,wAt(reach)/2);ctx.stroke();
  for(let i=0;i<3;i++){let d=reach-i*55;if(d<20)continue;let hw=wAt(d)/2;ctx.beginPath();ctx.moveTo(d-22,-hw);ctx.quadraticCurveTo(d+18,0,d-22,hw);ctx.strokeStyle='rgba(255,'+(220-i*40)+','+(170-i*40)+','+(.9-i*.25)+')';ctx.lineWidth=7-i*2;ctx.stroke()}
  let fx=Math.min(L,reach),fs=26+40*E;ctx.globalAlpha=fade*(k<.3?1:Math.max(0,1-(k-.3)/.25));ctx.fillStyle='rgba(255,226,170,.85)';ctx.strokeStyle='rgba(140,60,30,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(fx,0,fs*.62,fs*.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();for(let j=-1.5;j<=1.5;j++){ctx.beginPath();ctx.ellipse(fx+fs*.45,j*fs*.24,fs*.18,fs*.12,0,0,Math.PI*2);ctx.fill();ctx.stroke()}
  if(ex>=1){let q=(k-.16)/.39,R=40+q*120;ctx.globalAlpha=Math.max(0,1-q);ctx.beginPath();ctx.ellipse(L,0,R*.7,R,0,0,Math.PI*2);ctx.strokeStyle='rgba(255,236,190,.9)';ctx.lineWidth=6;ctx.stroke();for(let i=0;i<8;i++){let a=-1.2+i*.34,dd=R*.9+10;ctx.fillStyle='rgba(210,160,110,.8)';ctx.fillRect(L+Math.cos(a)*dd*.6-3,Math.sin(a)*dd-3,6,6)}}
  ctx.restore()}
 /* V20 俄洛伊 Q / 触手拍击：绿色半透明触手快速伸长拍地，末端冲击波纹 */for(let fx of [u.hero==='illaoi'&&u.illaoiQFx,u.tentacle&&u.slamFx]){if(!fx||time-fx.start>.5||!visibleTo(player,u)&&u.team!==player.team)continue;let k=time-fx.start,ext=Math.min(1,k/.12),fade=k<.12?1:Math.max(0,1-(k-.12)/.38),L=fx.length*(1-Math.pow(1-ext,3)),W=fx.width||120,n=Math.max(6,Math.round(L/28));ctx.save();ctx.translate(u.x,u.y);ctx.rotate(fx.angle);ctx.globalAlpha=fade;for(let i=0;i<=n;i++){let f=i/n,x=f*L,y=Math.sin(f*7-k*20)*W*.08*(1-f),r=W*(.42-.28*f);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='rgba(93,255,160,.16)';ctx.fill()}ctx.beginPath();for(let i=0;i<=n;i++){let f=i/n;ctx.lineTo(f*L,Math.sin(f*7-k*20)*W*.08*(1-f))}ctx.strokeStyle='rgba(150,255,195,.75)';ctx.lineWidth=W*.12;ctx.lineCap='round';ctx.stroke();ctx.strokeStyle='rgba(225,255,236,.85)';ctx.lineWidth=3;ctx.stroke();if(ext>=1){let rr=(k-.12)*260+20;ctx.beginPath();ctx.ellipse(L,0,rr,rr*.6,0,0,Math.PI*2);ctx.strokeStyle='rgba(120,255,180,.7)';ctx.lineWidth=4;ctx.stroke()}ctx.restore()}}
 if(player)for(let u of units){let zl=u.hero==='zarya'&&u.v11State?.laser;if(zl&&alive(u)&&visibleTo(player,u)&&zl.angle!=null){/* V20 查莉娅激光：持续光柱（不闪烁），止于第一个阻挡点 */let len=zl.endDist??(C.heroParams.zarya.Q.laser_length||425),en=u.v11State.energy||0,w=(zl.width??C.heroParams.zarya.Q.laser_width??80)*.5,ex=u.x+Math.cos(zl.angle)*len,ey=u.y+Math.sin(zl.angle)*len,pul=.85+.15*Math.sin(time*30);ctx.save();ctx.lineCap='round';ctx.beginPath();ctx.moveTo(u.x+Math.cos(zl.angle)*24,u.y+Math.sin(zl.angle)*24);ctx.lineTo(ex,ey);ctx.strokeStyle='rgba(238,144,255,.28)';ctx.lineWidth=w*1.9;ctx.stroke();ctx.strokeStyle='rgba(238,144,255,.85)';ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle='rgba(255,236,252,'+pul+')';ctx.lineWidth=w*.35;ctx.stroke();ctx.beginPath();ctx.arc(ex,ey,w*.75,0,Math.PI*2);ctx.fillStyle='rgba(255,220,250,.8)';ctx.fill();/* 电弧+炮口光球 */let ca=Math.cos(zl.angle),sa=Math.sin(zl.angle),nx=-sa,ny=ca;for(let arc=0;arc<2;arc++){ctx.beginPath();for(let i=0;i<=14;i++){let f=i/14,j=(Math.sin(time*57+i*2.3+arc*9)+Math.sin(time*31+i*5.1))*w*.45*(i&&i<14?1:0);ctx.lineTo(u.x+ca*(24+(len-24)*f)+nx*j,u.y+sa*(24+(len-24)*f)+ny*j)}ctx.strokeStyle='rgba(255,236,252,.75)';ctx.lineWidth=1.6;ctx.stroke()}let mx=u.x+ca*26,my=u.y+sa*26,mg=ctx.createRadialGradient?ctx.createRadialGradient(mx,my,1,mx,my,w*1.4):null;if(mg){mg.addColorStop(0,'rgba(255,255,255,.95)');mg.addColorStop(.5,'rgba(255,140,226,.7)');mg.addColorStop(1,'rgba(255,110,214,0)');ctx.fillStyle=mg}ctx.beginPath();ctx.arc(mx,my,w*1.4,0,Math.PI*2);ctx.fill();ctx.restore()}if((u.hero==='genji'||u.chainState?.borrow?.hero==='genji')&&alive(u)&&visibleTo(player,u)){/* V20 源氏 E 刀光拖尾 / W 肋差格挡刀光：我方绿、敌方红 */let ally=u.team===player.team,col=ally?'92,255,150':'255,70,70',core=ally?'225,255,235':'255,225,215',z=u.genjiState,d=u.genjiDashFx;
  if(d&&time<d.end+.45){/* V20 源氏E：半透明拖尾 + 挥刀刀光（我方绿、敌方红） */let k=Math.min(1,(time-d.start)/Math.max(.01,d.end-d.start)),fade=time<=d.end?1:1-(time-d.end)/.45,hx=d.from.x+(d.to.x-d.from.x)*k,hy=d.from.y+(d.to.y-d.from.y)*k,ang=Math.atan2(d.to.y-d.from.y,d.to.x-d.from.x);ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';let tg=ctx.createLinearGradient?ctx.createLinearGradient(d.from.x,d.from.y,hx,hy):null;if(tg){tg.addColorStop(0,'rgba('+col+',0)');tg.addColorStop(1,'rgba('+col+',.45)')}ctx.beginPath();ctx.moveTo(d.from.x,d.from.y);ctx.lineTo(hx,hy);ctx.strokeStyle=tg||'rgba('+col+',.35)';ctx.lineWidth=46;ctx.stroke();if(tg){let t2=ctx.createLinearGradient(d.from.x,d.from.y,hx,hy);t2.addColorStop(0,'rgba('+core+',0)');t2.addColorStop(1,'rgba('+core+',.8)');ctx.strokeStyle=t2}ctx.lineWidth=6;ctx.stroke();
   ctx.translate(hx,hy);ctx.rotate(ang);let sw=Math.min(1,k*1.4),a0=-1.3,a1=a0+2.6*sw;ctx.beginPath();ctx.arc(-10,0,58,a0,a1);ctx.strokeStyle='rgba('+col+',.55)';ctx.lineWidth=14;ctx.stroke();ctx.beginPath();ctx.arc(-10,0,58,Math.max(a0,a1-.6),a1);ctx.strokeStyle='rgba('+core+',.95)';ctx.lineWidth=4;ctx.stroke();ctx.restore()}
  if(z?.deflectUntil>time){let R=(u.radius||22)+(C.heroParams.genji.W.padding||25)+18,a0=z.deflectAngle;ctx.save();ctx.translate(u.x,u.y);ctx.rotate(a0);ctx.beginPath();ctx.arc(0,0,R,-Math.PI/2,Math.PI/2);ctx.strokeStyle='rgba('+col+',.55)';ctx.lineWidth=5;ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-Math.PI/2,Math.PI/2);ctx.closePath();ctx.fillStyle='rgba('+col+',.10)';ctx.fill();ctx.lineCap='round';for(let n=0;n<3;n++){let ph=time*34+n*2.1,a=Math.sin(ph)*1.35,len=R*.95;ctx.beginPath();ctx.arc(0,0,len,a-.32,a+.32);ctx.strokeStyle='rgba('+col+','+(.55+.4*Math.abs(Math.cos(ph)))+')';ctx.lineWidth=7;ctx.stroke();ctx.beginPath();ctx.arc(0,0,len,a-.25,a+.25);ctx.strokeStyle='rgba('+core+',.95)';ctx.lineWidth=2;ctx.stroke()}ctx.restore()}}
 let v=u.genjiBladeVisual;if(v&&v.until>time){/* V20 源氏拔刀横斩：我方视角绿色、敌方视角红色；从一侧扫到另一侧（左右交替），刀光拖尾随进度展开。 */let ally=u.team===player.team,R=C.genji?.bladeRange||225,k=Math.min(1,Math.max(0,(time-(v.start??v.until-.3))/(v.swing||.3))),e=1-Math.pow(1-k,3),dir=v.right?-1:1,a0=-dir*Math.PI/2,a1=a0+dir*Math.PI*e,fade=k<1?1:Math.max(0,(v.until-time)/Math.max(.01,v.until-(v.start??0)-(v.swing||.3))),col=ally?'92,255,150':'255,70,70',core=ally?'225,255,235':'255,225,215';ctx.save();ctx.translate(u.x,u.y);ctx.rotate(v.angle);ctx.globalAlpha=fade;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,Math.min(a0,a1),Math.max(a0,a1));ctx.closePath();let g=ctx.createRadialGradient?ctx.createRadialGradient(0,0,R*.25,0,0,R):null;if(g&&g.addColorStop){g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.75,'rgba('+col+',.22)');g.addColorStop(1,'rgba('+col+',.45)');ctx.fillStyle=g}else ctx.fillStyle='rgba('+col+',.25)';ctx.fill();ctx.beginPath();ctx.arc(0,0,R*.94,Math.min(a0,a1),Math.max(a0,a1));ctx.strokeStyle='rgba('+col+',.95)';ctx.lineWidth=9;ctx.lineCap='round';ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.94,Math.min(a0,a1),Math.max(a0,a1));ctx.strokeStyle='rgba('+core+',.95)';ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.moveTo(Math.cos(a1)*R*.3,Math.sin(a1)*R*.3);ctx.lineTo(Math.cos(a1)*R*1.02,Math.sin(a1)*R*1.02);ctx.strokeStyle='rgba('+core+',1)';ctx.lineWidth=5;ctx.stroke();ctx.restore()}}if(player?.hero==='khazix'){let radius=mechanics.isolationRadius(player),nearbyAlive=units.filter(alive);for(let t of nearbyAlive){if(!['hero','minion','monster'].includes(t.type)||t.team===player.team||!visibleTo(player,t))continue;if(!mechanics.isolated(t,player,nearbyAlive))continue;ctx.beginPath();ctx.arc(t.x,t.y,radius,0,TAU);ctx.fillStyle='#c2a1ef16';ctx.fill();ctx.strokeStyle='#cfb1ff88';ctx.lineWidth=2/view.scale;ctx.stroke()}}for(let u of units){if(!alive(u))continue;let w=u.championState?.punch;if(w){let s=u.skills[1];ctx.save();ctx.translate(u.x,u.y);ctx.rotate(w.angle);drawTrapezoid(s.range,s.nearWidth,s.width);drawTrapezoid(s.range,s.nearWidth*s.centerWidth/s.width,s.centerWidth,true);ctx.restore()}if(u.type==='hero')for(let source of units){let charge=source.itemState?.targets?.heartsteel?.[u.id];if(charge?.chargeAt==null||charge.cooldown>time||source.team===u.team)continue;let count=Math.min(5,Math.floor((time-charge.chargeAt)/.5));for(let n=0;n<5;n++){let a=-Math.PI/2+(n-2)*.4;ctx.beginPath();ctx.arc(u.x+Math.cos(a)*53,u.y+Math.sin(a)*53,4,0,TAU);ctx.fillStyle=n<count?'#fff0ae':'#6b737b';ctx.fill()}}}}
// 视野结果按"哪一队看哪个单位"存，反复改同一条记录；clear 只换一个编号，隔一阵才真正清掉不在场的单位
const visionCache={epoch:1,teams:new Map,clear(){if(++this.epoch%900===0)for(const m of this.teams.values())for(const [id,e] of m)if(e.epoch<this.epoch-60)m.delete(id)},entry(team,id){let m=this.teams.get(team);if(!m)this.teams.set(team,m=new Map);let e=m.get(id);if(!e)m.set(id,e={epoch:0,x:0,y:0,hit:0,visible:false});return e}},brushCache=new WeakMap;
// V18：每个模拟步只筛一次视野源，避免 visibleTo 对每个目标都 units.filter 一遍（原 O(N²)）。
const visionSources={teams:new Map,clear(){for(const s of this.teams.values())s.ready=false}};let visionSourcesKey=null;function visionSourcesFor(team){if(visionSourcesKey!==units||visionSources.unitCount!==units.length){visionSources.clear();visionSourcesKey=units;visionSources.unitCount=units.length}let s=visionSources.teams.get(team);if(!s)visionSources.teams.set(team,s={ready:false,list:[]});if(!s.ready){s.ready=true;s.list.length=0;for(const a of units)if(a.team===team&&alive(a)&&(a.type==='hero'||a.type==='minion'||a.type==='tower'||a.type==='nexus'||a.type==='ward'&&runeEffects.activeWard(a)))s.list.push(a)}return s.list}
// V18：全地图战争迷雾，仅影响画面；训练模式默认关闭。
const fogOfWar=window.createFogOfWar?createFogOfWar(C):null;function fogEnabled(){return !!fogOfWar&&C.fogOfWar!==false&&!trainingActive()}
const perf139={intervals:[],lastStamp:0,cpu:[],peaks:0};function perfSample139(stamp){if(perf139.lastStamp){let ms=stamp-perf139.lastStamp;if(ms>0&&ms<1000){perf139.intervals.push(ms);if(perf139.intervals.length>1200)perf139.intervals.shift()}}perf139.lastStamp=stamp}function performanceSummary139(){let a=perf139.intervals.slice().sort((a,b)=>a-b),n=a.length;if(!n)return{samples:0};let q=x=>a[Math.min(n-1,Math.floor(n*x))],slow=a.slice(Math.max(0,n-Math.ceil(n*.01))),mean=a.reduce((n,x)=>n+x,0)/n;return{samples:n,averageFps:1000/mean,onePercentLowFps:1000/(slow.reduce((n,x)=>n+x,0)/slow.length),p95Ms:q(.95),p99Ms:q(.99),maxFrameMs:a[n-1],heapBytes:performance.memory?.usedJSHeapSize??null,gpuMs:null,gcCount:null}}const frameMetrics={frames:0,windowStart:0,fps:0,logicMs:0,logicSteps:0};
const simulationClock=new CombatClock({hz:120,maxCatchUp:.1,maxSteps:8}),effectPool=new CombatObjectPool(512),numberPool=new CombatObjectPool(512);window.SIM_STEP=simulationClock.step;
let laneSamples=paths.map(path=>Array.from({length:41},(_,i)=>pointAt(path,i/40)));
let rngSeed=143,shopBuilt=false,lastInventory=null,aim=null,lastGesture=-1000,attackHeld=false,attackMode="hero",targetCache="",selectedSummoners=["flash","ghost"],summonerAim=null,teleportSlot=null,shopCategory="recommended",lastShopView=null,detailItem=null,sellIndex=null,delayed=[],castId=0;
function rand(){rngSeed=(rngSeed*16807)%2147483647;return(rngSeed-1)/2147483646}
function pointAt(path,t){let lengths=[],total=0;for(let i=1;i<path.length;i++){let l=dist(path[i-1],path[i]);lengths.push(l);total+=l}let n=clamp(t,0,1)*total;for(let i=0;i<lengths.length;i++){if(n<=lengths[i]){let f=n/lengths[i];return{x:path[i].x+(path[i+1].x-path[i].x)*f,y:path[i].y+(path[i+1].y-path[i].y)*f}}n-=lengths[i]}return{...path.at(-1)}}
function newHeroPortrait(id){let c=C.heroes[id].color,kh=id==='khazix',yi=id==='masteryi',sett=id==='sett';return '<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><path d="M20 220L40 135 72 111 128 111 165 140 185 220" fill="'+(kh?'#45365e':sett?'#713e42':yi?'#3e5a42':'#284e73')+'"/><path d="M65 60L76 22 121 17 140 56 132 102 115 120 84 116 66 93Z" fill="'+(kh?'#71609a':'#c5a080')+'"/><path d="M65 61L52 38 82 7 123 5 145 29 139 64 120 34 101 49 83 37Z" fill="'+(sett?'#994e51':yi?'#70854d':'#302d33')+'"/>'+ (kh?'<path d="M25 94L61 137 34 198 4 134M175 94L139 137 166 198 196 134" fill="#775a98"/><path d="M62 180L31 150 9 201 38 176M138 180L169 150 191 201 162 176" fill="#c1e3d0"/><path d="M76 66L94 75 89 85 70 75M124 66L106 75 111 85 130 75" fill="#aaffb8"/>':yi?'<path d="M62 53H141V85H62Z" fill="#8caa62"/><g fill="#bcff96"><circle cx="77" cy="68" r="7"/><circle cx="99" cy="64" r="7"/><circle cx="122" cy="68" r="7"/></g><path d="M156 210L169 40 180 14 189 43 174 213" fill="#a7dec1"/>':sett?'<path d="M55 130L22 134 8 174 53 193 75 156M145 130L178 134 192 174 147 193 125 156" fill="#d3b28c"/><path d="M12 167L32 143 60 158 51 186M188 167L168 143 140 158 149 186" fill="#ae854d"/><path d="M70 30L61 1 87 17M127 24L142 1 141 42" fill="#ad5c67"/>':'<path d="M101 18Q130-14 158 1L178 64 155 55 137 18" fill="#302d33"/><path d="M35 138L62 119 83 148 58 173 21 159Z" fill="#71a4c5"/><path d="M149 216L168 47 178 23 185 50 163 219" fill="#d2e3e7"/><path d="M140 163L181 170" stroke="#cbb681" stroke-width="7"/>')+'<path d="M65 137L99 162 137 133 145 220H57Z" fill="'+c+'" opacity=".2"/></svg>'}
// 发布站点不带个人参考照片，直接画内置头像，避免发起无效的图片请求。
function xuefengPortrait(){
 if(document.documentElement.dataset.portraits!=='vector')return '<img src="assets/heroes/xuefeng-reference.jpg" alt="雪峰" style="width:100%;height:100%;object-fit:cover;object-position:50% 12%">';
 return `<svg viewBox="0 0 200 220" role="img" aria-label="雪峰" xmlns="http://www.w3.org/2000/svg">
 <path fill="#073737" d="M0 0h200v220H0z"/><path fill="#0b5347" d="M0 20 115 0 0 129zm200 59-107 141h107z"/>
 <path fill="#132c2b" d="M0 220v-50l56-46h88l56 46v50z"/><path fill="#06915e" d="m19 220 9-54 41-31 31 19 31-19 41 31 9 54z"/>
 <path fill="#b3c9cd" d="M0 184v-27l16-24 36-8 11 18-30 24-8 30zm200 0v-27l-16-24-36-8-11 18 30 24 8 30z"/>
 <path fill="#f4ffef" d="m8 156 12-18 25-6-23 16-11 16zm184 0-12-18-25-6 23 16 11 16z"/>
 <path fill="#526978" stroke="#c9dfda" stroke-width="5" d="m62 98 38 14 38-14-4 34-34 27-34-27z"/>
 <path fill="#e8ae81" d="M50 64 61 33l76-6 13 38-8 39-25 25H83l-25-25z"/>
 <path fill="#101923" d="m46 71-4-32 13 3-7-16 27-2-2-9 26 4 22-10 2 10 33 10-8 8 10 22-12 15-8-26-15 5 4-10-31 11 4-10-38 11-7 19z"/>
 <path fill="#0c1c2a" stroke="#dceced" stroke-width="5" d="m47 68 53-6 53 6-10 23-31-2-12-13-12 13-31 2z"/>
 <path fill="#43e0cb" d="m54 70 36-4-28 9zm54-4 34 4-8 5z"/><path fill="#fff7e5" d="M78 102q22 6 44-1-18 23-44 1"/>
 <path fill="none" stroke="#8adcaa" stroke-width="5" d="m51 153 24 31m74-31-24 31M38 209l32-10m92 10-32-10"/>
 <circle cx="100" cy="190" r="25" fill="#fbd737" stroke="#e9ffe0" stroke-width="5"/><path fill="#88cf3d" d="M100 190l17-17a24 24 0 0 1-17 41z"/>
 <path stroke="#fffde8" stroke-width="3" d="M100 166v48m-24-24h48m-41-17 34 34m0-34-34 34"/></svg>`
}
function portrait(id){if(window.HERO_PORTRAITS_V22?.[id])return HERO_PORTRAITS_V22[id];if(id==='chainbreaker')return '<svg viewBox="0 0 200 220"><rect width="200" height="220" fill="#121a1c"/><path d="M18 220L38 150 76 126H124L162 150 182 220Z" fill="#2f3438"/><path d="M58 140L142 196" stroke="#3fd1b0" stroke-width="7" stroke-dasharray="10 5"/><path d="M58 140L142 196" stroke="#bff5e8" stroke-width="2"/><path d="M100 22C62 22 50 60 50 96C50 122 62 138 70 146H130C138 138 150 122 150 96C150 60 138 22 100 22Z" fill="#2a2e32"/><path d="M100 48C78 48 70 72 70 96C70 116 82 130 100 130C118 130 130 116 130 96C130 72 122 48 100 48Z" fill="#0c0f11"/><path d="M80 92L94 96M106 96L120 92" stroke="#9ffff0" stroke-width="5" stroke-linecap="round"/><circle cx="87" cy="94" r="10" fill="#3fd1b0" opacity=".25"/><circle cx="113" cy="94" r="10" fill="#3fd1b0" opacity=".25"/><rect x="30" y="176" width="30" height="14" rx="3" fill="#9a6b34"/><rect x="140" y="176" width="30" height="14" rx="3" fill="#9a6b34"/><path d="M45 190V214M155 190V214" stroke="#3fd1b0" stroke-width="5" stroke-dasharray="6 4"/></svg>';if(id==='tracer')return '<svg viewBox="0 0 200 220"><rect width="200" height="220" fill="#1a2430"/><path d="M22 220L42 150 80 130H122L158 150 178 220Z" fill="#5b3a2a"/><path d="M70 130L100 175 130 130" fill="#ff9a2e"/><circle cx="100" cy="175" r="12" fill="#5ec8ff"/><ellipse cx="100" cy="98" rx="34" ry="38" fill="#f0c8a0"/><path d="M62 92L58 50 74 62 80 34 94 54 104 26 114 52 128 36 132 60 142 50 138 92Q124 66 100 64Q76 66 62 92Z" fill="#6b3a1e"/><rect x="68" y="86" width="64" height="16" rx="8" fill="#ff9a2e"/><rect x="74" y="89" width="22" height="10" rx="4" fill="#2a1a12"/><rect x="104" y="89" width="22" height="10" rx="4" fill="#2a1a12"/></svg>';if(id==='cassidy')return '<svg viewBox="0 0 200 220"><rect width="200" height="220" fill="#2a1a12"/><path d="M20 220L40 150 78 128H124L160 150 182 220Z" fill="#7a3b22"/><path d="M66 128L100 170 134 128" fill="#c9643c"/><ellipse cx="100" cy="98" rx="36" ry="40" fill="#d9a27a"/><path d="M66 106Q100 140 134 106L130 126Q100 150 70 126Z" fill="#3a2416"/><ellipse cx="100" cy="66" rx="86" ry="16" fill="#5a3520"/><path d="M58 66Q60 18 100 16Q140 18 142 66Z" fill="#6b4026"/><rect x="58" y="52" width="84" height="9" fill="#2a1a12"/><path d="M138 176h46v12h-30l-8 22h-12z" fill="#3a3f46"/><circle cx="150" cy="182" r="9" fill="#6d737c"/></svg>';if(id==='claude')return '<svg viewBox="0 0 200 220"><defs><radialGradient id="clg" cx="50%" cy="42%" r="60%"><stop offset="0" stop-color="#3a2618"/><stop offset="1" stop-color="#140d09"/></radialGradient></defs><rect width="200" height="220" fill="url(#clg)"/><g transform="translate(100 96)" fill="#e8a26a">'+[0,30,60,90,120,150].map(a=>'<rect x="-7" y="-62" width="14" height="124" rx="7" transform="rotate('+a+')"/>').join('')+'<circle r="16" fill="#f6d2b0"/></g><g font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="34" y="200" fill="#7fd6a8">H</text><text x="78" y="200" fill="#e8a26a">S</text><text x="122" y="200" fill="#b28cff">O</text><text x="166" y="200" fill="#ffd56b">F</text></g></svg>';if(id==='xuefeng')return xuefengPortrait();if(id==='herrscher_of_the_void')return '<svg viewBox="0 0 200 220"><ellipse cx="100" cy="90" rx="86" ry="68" fill="#291841" stroke="#ddb656" stroke-width="5"/><path d="M32 220L51 136 80 116H123L155 140 176 220" fill="#38264f"/><path d="M65 49H137V96L116 124H87L65 96Z" fill="#edcfba"/><path d="M56 59L75 14 132 13 151 56 132 110 130 42 102 55 77 40 68 115Z" fill="#e5e0ef"/><path d="M73 24L100 3 132 26 119 37 82 36Z" fill="#d9ae48"/><path d="M75 71H91M111 71H129" stroke="#efc351" stroke-width="5"/><path d="M41 192L101 142 158 194 136 220H61Z" fill="#dfc877"/><path d="M20 210L25 55 33 30 40 58 33 210M165 211L166 48 173 24 181 49 181 211" fill="#d8b660"/></svg>';if(id==='longsword_hunter')return '<svg viewBox="0 0 200 220"><path d="M20 220L42 130 72 110H128L167 140 185 220" fill="#344d62"/><path d="M65 44H135V95L117 119H86L65 95Z" fill="#c8ab83"/><path d="M58 58L70 16 118 10 144 39 136 74 118 40 88 48 69 80Z" fill="#263849"/><path d="M35 156L73 137 101 178 133 137 166 162 143 220H57Z" fill="#80614c"/><path d="M147 214L163 45 174 12 179 46 157 218Z" fill="#d3e5e5"/><path d="M135 166L184 171" stroke="#e7b45d" stroke-width="8"/><path d="M40 174L64 148" stroke="#e7b45d" stroke-width="10"/></svg>';if(['ana','dva','zarya'].includes(id)){let c=C.heroes[id].color;return '<svg viewBox="0 0 200 220"><path d="M20 220L40 142 74 115H130L169 148 185 220" fill="'+c+'"/><path d="M70 42H130V105L112 125H88L70 105Z" fill="#d6b2a2"/>'+ (id==='ana'?'<path d="M58 112V40L100 15 141 40V112L125 72V42H80V72Z" fill="#46667d"/><path d="M79 67H99V80H79Z" fill="#e5cb7f"/><path d="M25 193L180 131" stroke="#536c85" stroke-width="14"/>':id==='dva'?'<path d="M30 204V104L63 83H138L173 104V204H141V165H60V204Z" fill="#d285a8"/><ellipse cx="100" cy="125" rx="36" ry="29" fill="#405970"/><path d="M25 126V167M175 126V167" stroke="#95efbd" stroke-width="17"/>':'<path d="M66 49L76 23H126L140 50H110L96 40Z" fill="#ec90c5"/><path d="M50 193L155 154" stroke="#566786" stroke-width="27"/><circle cx="156" cy="154" r="20" fill="#e2a2f9"/>')+'</svg>'}if(['yasuo','masteryi','khazix','sett'].includes(id))return newHeroPortrait(id);if(id==='genji')return '<svg viewBox="0 0 200 220"><path d="M17 220L39 140 75 115H128L166 144 187 220Z" fill="#334d54"/><path d="M66 100L57 51 78 16 121 14 145 45 137 101 113 125 87 123Z" fill="#b7c6c0"/><path d="M60 54L101 41 143 55 132 77 72 77Z" fill="#162b2b"/><path d="M70 62H133" stroke="#8dff9e" stroke-width="7"/><path d="M80 88L101 101 122 88M100 114V82" fill="none" stroke="#3b5d58" stroke-width="4"/><path d="M136 214L171 14 182 8 180 37 153 217" fill="#b4ded1"/><path d="M36 160L87 141 69 210M165 159L116 141 134 208" fill="none" stroke="#8dff9e" stroke-width="4"/></svg>';if(id==='dio')return '<svg viewBox="0 0 200 220"><path d="M24 220L43 130 73 112H128L161 140 180 220" fill="#d4b535"/><path d="M67 42H134V100L115 123H87L67 100Z" fill="#dbc097"/><path d="M61 55L62 25 84 7 140 13 147 57 125 35 102 47 84 34Z" fill="#e1c339"/><path d="M70 25L102 13 133 27 119 39 85 39Z" fill="#78ba7f"/><path d="M51 149L90 178 67 220M149 149L111 178 134 220" stroke="#172d35" stroke-width="17" fill="none"/></svg>';if(id==='zero')return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="zero-coat" x2="1" y2="1"><stop stop-color="#3c696d"/><stop offset="1" stop-color="#132532"/></linearGradient><linearGradient id="zero-face" x2="0" y2="1"><stop stop-color="#162a3c"/><stop offset="1" stop-color="#08171e"/></linearGradient></defs><g fill="none" stroke="#67f5d2" opacity=".24"><path d="M8 55H44V24H70M155 18V48H191M12 164H42V188H65M156 176H186V144"/><path d="M22 71H43M169 101H189M10 121H36"/></g><path d="M20 220L38 142 72 112 130 112 165 144 182 220Z" fill="url(#zero-coat)"/><path d="M50 150L77 130 99 159 126 129 153 150 143 220H56Z" fill="#112731"/><path d="M60 116L45 69 57 28 100 8 144 29 157 72 140 116 128 86 129 45 100 29 72 47 73 86Z" fill="#34545e"/><path d="M70 45L100 28 130 46 133 95 116 119 87 119 68 95Z" fill="url(#zero-face)" stroke="#528b8c" stroke-width="2"/><path d="M76 70H91M110 70H126" stroke="#67f5d2" stroke-width="5"/><path d="M85 89L80 95 86 101M115 89L121 95 115 101M103 88L97 103" stroke="#67f5d2" stroke-width="2" fill="none"/><path d="M47 149L61 160 68 201M153 149L139 161 131 201" fill="none" stroke="#67f5d2" stroke-width="3"/><path d="M92 157L103 149 114 157 103 169Z" fill="#67f5d2"/><g fill="#67f5d2" font-family="monospace" font-size="11"><text x="18" y="117">01</text><text x="161" y="88">&lt;/&gt;</text><text x="158" y="129">0x</text></g><path d="M25 188L39 177 52 187 39 201Z" fill="#193d45" stroke="#67f5d2"/><path d="M164 173L181 183 172 201 155 190Z" fill="#193d45" stroke="#67f5d2"/></svg>`;let color=C.heroes[id].color;let hood=id==='ashe',mage=id==='lux';return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a-${id}" x2="1" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#203342"/></linearGradient></defs><path d="M15 220L38 130 70 106 130 106 162 130 188 220" fill="#142736"/><path d="M33 220L48 139 78 123 100 154 123 123 157 139 174 220" fill="url(#a-${id})"/><path d="M60 123L41 152 19 144 33 121 63 110M139 123L159 152 184 144 167 120 138 110" fill="${color}"/><path d="M74 107L79 128 100 144 122 127 126 107" fill="#ba9377"/><path d="M67 57Q62 12 102 16Q143 14 139 61L133 96 118 117 87 117 69 94Z" fill="#d2ad8d"/><path d="M64 70Q49 24 87 11Q130-5 146 40L142 91 131 74 126 35 111 50 84 43 71 85Z" fill="${hood?'#578495':mage?'#e6c780':'#453d38'}"/><path d="M78 72L91 71M111 71L124 72" stroke="#253541" stroke-width="3"/><path d="M92 98L109 98" stroke="#926e59" stroke-width="2"/>${hood?'<path d="M62 108L48 67Q53 7 101 3Q148 9 153 66L138 111 139 52 122 22 80 22 63 56Z" fill="#315870"/><path d="M56 56L79 20 122 20 147 56" fill="none" stroke="#8ccbe3" stroke-width="4"/><path d="M164 54Q212 135 164 212M164 54L164 212" fill="none" stroke="#98d8f1" stroke-width="4"/>':mage?'<path d="M85 21L99 9 113 22 99 33Z" fill="#d9c1ff"/><path d="M28 103L46 219" stroke="#d9b97e" stroke-width="6"/><path d="M27 66L45 86 34 108 15 87Z" fill="#d0c2ff"/><circle cx="30" cy="86" r="9" fill="#f1eaff"/>':'<path d="M155 217L165 63 175 43 182 65 169 218" fill="#d5dfe0"/><path d="M148 176L185 180" stroke="#d9b466" stroke-width="6"/><path d="M56 143L79 151 75 193 54 181Z" fill="#385978"/><path d="M144 143L121 151 125 193 146 181Z" fill="#385978"/>'}<path d="M91 159L100 172 109 159 103 193 98 193Z" fill="#e7d3a2"/></svg>`}
// 视野只由模拟端创建。联机端复用已有装备输入通道及红方镜像坐标。
const trinketActions=['WARD_TOTEM','WARD_CONTROL','WARD_SWAP','WARD_BUY'];
function wardSight(a,b){
 const bush=brushAt(b);
 return (bush<0||brushAt(a)===bush||dist(a,b)<100)&&(!C.map.lineOfSight||C.map.lineOfSight(a,b))
}
function controlVisible(team,w){
 return visionSourcesFor(team).some(a=>alive(a)&&dist(a,w)<=(a.type==='hero'?1400:a.type==='minion'?850:a.visionRange||1200)&&wardSight(a,w))
}
function useVision(u,id,p){
 if(GameModes.isARAM()||!u?.runeState)return false;
 const s=u.runeState;
 if(id==='WARD_BUY'||id==='WARD_SWAP'){
  if(!canShop())return false;
  if(id==='WARD_SWAP')return runeEffects.switchKit(u);
  if(u.gold<75||(s.controlWards||0)>=2)return false;
  invalidateShopUndo();u.gold-=75;s.controlWards=(s.controlWards||0)+1;return true
 }
 if(!alive(u)||mechanics.core.hardLocked(u)||mechanics.temporal?.isFrozen(u))return false;
 if(id==='WARD_TOTEM'&&s.sweeper)return runeEffects.sweep(u);
 let x=p?.x??u.x+Math.cos(u.angle)*260,y=p?.y??u.y+Math.sin(u.angle)*260;
 if(!Number.isFinite(x)||!Number.isFinite(y))return false;
 let scale=Math.min(1,600/(Math.hypot(x-u.x,y-u.y)||1));
 return !!runeEffects.placeWard(u,{x:u.x+(x-u.x)*scale,y:u.y+(y-u.y)*scale},{control:id==='WARD_CONTROL'})
}
function botVision(u){
 if(GameModes.isARAM()||trainingActive()||!u.runeState||time<12||time<(u.nextVisionAt||0)||mechanics.core.hardLocked(u)||u.recall>0)return;
 const s=u.runeState;u.nextVisionAt=time+1.2;
 if(!s.wardCharges)return;
 if(u.role==='jungle'&&inFountain(u)&&!s.sweeper)runeEffects.switchKit(u);
 if(s.sweeper){if(Math.abs(u.x-u.y)<1500&&time>60)runeEffects.sweep(u);return}
 const near=C.map.bushes.filter(b=>dist(u,b)<600&&!blocked(b.x,b.y,12)&&
 !runeEffects.wards().some(w=>w.team===u.team&&runeEffects.activeWard(w)&&dist(w,b)<675));
 near.sort((a,b)=>Math.abs(a.x-a.y)-Math.abs(b.x-b.y));
 if(near.length)runeEffects.placeWard(u,near[0])
}
function initVisionUI(){
 if(window.RIFT_TEST_RUNES_DISABLED)return;
 const bind=(name,id)=>{
  const b=$(name);if(!b)return;
  b.addEventListener('pointerdown',e=>{
   if(state!=='playing'||!alive(player)||equipmentAim)return;
   e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);
   equipmentAim={id,pid:e.pointerId,startX:e.clientX,startY:e.clientY,ward:true,dragged:false}
  });
  function drag(e){
   const a=equipmentAim;if(!a||a.pid!==e.pointerId||id!==a.id)return;
   let dx=e.clientX-a.startX,dy=(e.clientY-a.startY)/(render3d?.groundYScale||1),n=Math.hypot(dx,dy);
   a.cancel=n>220;a.dragged=n>9;
   const f= Math.min(6,599/(n||1));
   a.point={x:player.x+dx*f,y:player.y+dy*f};return a
  }
  b.addEventListener('pointermove',drag);
  b.addEventListener('pointerup',e=>{const a=drag(e);if(!a)return;equipmentAim=null;b.wardAt=performance.now();
   if(!a.cancel)useEquipment(id,a.dragged?a.point:null)});
  for(const name of ['pointercancel','lostpointercapture'])b.addEventListener(name,e=>{if(equipmentAim?.pid===e.pointerId)equipmentAim=null});
  b.onclick=()=>{if(!b.wardAt||performance.now()-b.wardAt>500)useEquipment(id)}
 };
 bind('wardBtn','WARD_TOTEM');bind('controlWardBtn','WARD_CONTROL');
 for(const [btn,id] of [['wardSwap','WARD_SWAP'],['wardBuy','WARD_BUY']]){
  if($(btn))$(btn).onclick=()=>{useEquipment(id);updateVisionUI()}
 }
}
function updateVisionUI(){
 const s=player?.runeState;
 if(!s||!$('wardBtn'))return;
 const enabled=!GameModes.isARAM();
 $('trinkets').hidden=$('wardShop').hidden=!enabled;
 if(!enabled)return;
 const left=Math.ceil(Math.max(0,(s.wardReadyAt||0)-time)),charges=s.wardCharges??1;
 const b=$('wardBtn'),c=$('controlWardBtn'),next=s.sweeper?'黄眼':'扫描';
 const set=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
 c.hidden=!s.controlWards;set(c.querySelector('b'),s.controlWards||'');
 b.classList.toggle('scan',!!s.sweeper);b.classList.toggle('empty',!charges);
 set(b.querySelector('small'),(s.sweeper?'扫描':'黄眼')+(left?' '+left+'s':''));set(b.querySelector('b'),''+charges);
 set($('wardBuy'),'真眼 75 · '+(s.controlWards||0)+'/2');set($('wardSwap'),'换'+next+' · 免费');
 $('wardBuy').disabled=!canShop()||player.gold<75||s.controlWards>=2;
 $('wardSwap').disabled=!canShop()||player.scanUntil>time
}
function drawTrinketAim(a){
 const scan=a.id==='WARD_TOTEM'&&player.runeState?.sweeper;
 const p=scan?player:a.dragged?a.point:{x:player.x+Math.cos(player.angle)*260,y:player.y+Math.sin(player.angle)*260};
 const bad=a.cancel||!scan&&blocked(p.x,p.y,12);
 ctx.save();ctx.lineWidth=2/view.scale;ctx.strokeStyle=bad?'#ff7566':'#9bfff2';ctx.fillStyle=bad?'#ff45201e':'#63ffe51b';
 for(let [u,r] of scan?[[p,750]]:[[player,600],[p,900],[p,32]]){ctx.beginPath();ctx.arc(u.x,u.y,r,0,TAU);ctx.fill();ctx.stroke()}
 ctx.restore()
}
function drawVision(u){
 if(!onScreen(u))return;
 ctx.save();ctx.translate(u.x,u.y);
 if(u.type==='ward'){
  let c=u.team!==player.team?'#ff7d75':u.control?'#ff9ffe':'#ffe27e';
  const off=u.disabledUntil>time;
  ctx.scale(1/view.scale,1/view.scale);
  ctx.strokeStyle=off?'#94a3aa':c;ctx.lineWidth=2.2;ctx.fillStyle='#081921';
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-16);ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-19,13,8,0,0,TAU);ctx.fill();ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-19,4,0,TAU);ctx.fill();
  if(off){ctx.strokeStyle='#ff6747';ctx.beginPath();ctx.moveTo(-12,-8);ctx.lineTo(12,-29);ctx.stroke()}
  for(let n=0;n<u.maxHp;n++){ctx.fillStyle=n<u.hp?c:'#192833';ctx.fillRect(8*(n-u.maxHp/2),-36,7,4)}
  if(!u.control&&u.team===player.team){ctx.fillStyle='#fff';ctx.font='bold 11px Arial';ctx.textAlign='center';ctx.fillText(Math.ceil(u.expires-time)+'s',0,-41)}
 }else if(u.scanUntil>time){
  ctx.strokeStyle='#ff8466ad';ctx.lineWidth=2/view.scale;ctx.fillStyle='#ff816126';
  ctx.beginPath();ctx.arc(0,0,750,0,TAU);ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,750,time*4,time*4+.7);ctx.fill()
 }
 ctx.restore()
}

function initUI(){initVisionUI();if($('heraldEye'))$('heraldEye').onclick=()=>useEquipment('RIFT_EYE');
 if($('heroCount'))$('heroCount').textContent=Object.keys(C.heroes).length;
 $('heroCards').innerHTML=Object.entries(C.heroes).map(([id,h])=>`<button class="hero-card ${id===selected?'selected':''}" data-hero="${id}" aria-pressed="${id===selected}"><span class="selected-mark">◈</span><div class="art" style="--hero-color:${h.color}45">${portrait(id)}</div><div class="hero-info"><strong>${h.name}</strong><span>${h.role}</span><p>${h.title}</p><div class="traits">${id==='dio'?'世界连拳 · 飞刀 · 时间停止':id==='zero'?'熵增成长 · 锁定代码 · 数字遁形':id==='garen'?'近战突进 · 护盾 · 斩杀':id==='ashe'?'远程输出 · 减速 · 控制':id==='yasuo'?'旋风击飞 · EQ连招 · 风墙':id==='masteryi'?'双重打击 · 高速收割':id==='khazix'?'孤立刺杀 · 隐身进化':id==='sett'?'双拳连击 · 豪意轰拳':id==='genji'?'三连镖 · 反弹 · 龙刃':id==='darius'?'出血叠层 · 外圈斩击 · 处决':id==='illaoi'?'触手猛击 · 灵魂试炼 · 团战':id==='ana'?'步枪治疗 · 睡眠 · 纳米激素':id==='dva'?'机甲弹射 · 防御矩阵 · 自毁':id==='zarya'?'粒子射线 · 双屏障 · 重力场':(C.heroes[id].tagline||'远程消耗 · 护盾 · 爆发')}</div></div></button>`).join('');
 document.querySelectorAll('[data-hero]').forEach(b=>b.onclick=()=>{selected=b.dataset.hero;if(GameModes.isARAM()){GameModes.prepare(rand,selected);renderARAMSelection()}initUI();setup();heroAudio?heroAudio.pick(selected):beep(420,.05)});
 $('startBtn').onclick=()=>{if(GameModes.isARAM()&&GameModes.selection)selected=GameModes.selection.chosen;start()};$('continueBtn').onclick=resumeCheckpoint;$('shopBtn').onclick=()=>{if(player?.reservedItem){detailItem=player.reservedItem;sellIndex=null}toggleShop()};$('helpBtn').onclick=()=>toggleHelp();$('pauseBtn').onclick=()=>pause();$('resumeBtn').onclick=()=>pause();$('restartBtn').onclick=$('againBtn').onclick=()=>lobby();$('recallBtn').onclick=()=>recall();bindSummonerGesture($('summonerDBtn'),0);bindSummonerGesture($('healBtn'),1);initSummonerSelection();
 $('soundBtn').style.color=sound?'#d4b576':'#8399a9';$('soundBtn').onclick=()=>{sound=!sound;try{localStorage.setItem('riftSound',sound?'1':'0')}catch{}$('soundBtn').style.color=sound?'#d4b576':'#8399a9';if(sound){beep(600,.12);heroAudio?.warm()}};
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{let id=b.dataset.close;$(id).classList.add('hidden');if(id==='help'&&state==='help')state='playing'});
 for(let [id,mode] of [['attackTouch','attack'],['minionAttack','minion'],['towerAttack','tower']])$(id).onclick=e=>{if(e.detail===0){if(id==='towerAttack'&&tryPortalButton())return;startAttack(mode)}};
 $('heroInfoBtn').onclick=()=>showHeroInfo();$('entropyBadge').onclick=()=>showHeroInfo();
 for(const [id,mode] of [['attackTouch','attack'],['minionAttack','minion'],['towerAttack','tower']])bindAttackButton($(id),mode);
}
// 战绩只统计战斗核心已经结算的数值。服务端与单机各自记账，联机客户端不重复记回放事件。
function scoreHero(u){
 return u?.type==='hero'&&u.team<2&&!u.clone&&!u.isClone&&!u.spiritOwner&&!u.dvaBomb&&!u.tentacle&&!u.summoned&&!u._net
}
function scoreOf(u){
 return u.matchStats??={damage:0,taken:0,heal:0,tower:0,wards:0,cleared:0,worth:Math.floor(u.gold||0)}
}
function scoreDamage(u,t,e){
 // 时停伤害在解除时只记结算事件，避免重复累加基础和强化伤害。
 if(e.deferred||!(e.amount>0)||!Number.isFinite(e.amount)||!u||!t||u.team===t.team)return;
 const hero=scoreHero(u);
 if(!hero&&u.type==='hero')return;
 if(scoreHero(t)){
  scoreOf(t).taken+=e.amount;
  if(hero)scoreOf(u).damage+=e.amount
 }else if(hero&&['tower','inhibitor','nexus'].includes(t.type))scoreOf(u).tower+=e.amount
}
function scoreOther(e){
 const u=units.find(x=>x.id===e.sourceId);
 if(e.type==='TemporalDamageSettled'){scoreDamage(u,units.find(x=>x.id===e.targetId),e);return}
 if(!scoreHero(u))return;
 if(e.type==='HealingApplied'){
  if(!(e.amount>0)||!Number.isFinite(e.amount))return;
  const t=units.find(x=>x.id===e.targetId);
  if(scoreHero(t)&&u.team===t.team)scoreOf(u).heal+=e.amount
 }else scoreOf(u)[e.type==='WardPlaced'?'wards':'cleared']++
}
let scoreSecond=-1;
function refreshScoreWorth(){
 const second=Math.floor(time);
 if(second===scoreSecond&&state!=='ended')return;
 scoreSecond=second;
 // 用持有装备总价加当前余额估算经济，避免购买、合成和撤回带来的金额重复。
 for(const u of heroList())if(scoreHero(u)){
  let worth=u.gold||0;
  for(const id of u.items||[])worth+=ItemSystem.get(id)?.cost||0;
  scoreOf(u).worth=Math.floor(worth)
 }
}
function trackGold(u){let value=u.gold||0;Object.defineProperty(u,'gold',{enumerable:true,configurable:true,get:()=>value,set:n=>{let gain=n-value;value=n;if(gain>0&&!u.suppressGoldFloat){u.goldFloatPending=(u.goldFloatPending||0)+gain;if(gain>=1||time-(u.goldFloatAt||0)>=1){let amount=Math.floor(u.goldFloatPending);if(amount>0){let previous=floating.findLast(f=>f.goldOwner===u.id&&time-f.createdAt<.05);if(previous){previous.goldAmount+=amount;previous.text='◈ +'+previous.goldAmount;previous.life=1}else emitFloat({x:u.x,y:u.y-100,text:'◈ +'+amount,color:'#ffd46f',life:1,goldOwner:u.id,goldAmount:amount,createdAt:time});u.goldFloatPending-=amount;u.goldFloatAt=time}}}}});return u}
function inFountain(u){
 const p=C.map.fountains[u.team];
 return !!p && (u.x-p.x)**2+(u.y-p.y)**2<=p.radius*p.radius;
}
function homePoint(team,slot=0){
 const p=C.map.fountains[team];
 if(!slot)return {x:p.x,y:p.y};
 const angle=(slot-1)*Math.PI/2+(team?Math.PI:0),r=slot<=4?130:200;
 return {x:p.x+r*Math.cos(angle),y:p.y+r*Math.sin(angle)};
}
function returnHome(u){
 Object.assign(u,homePoint(u.team));u.dest=u.target=u.navPath=u.navKey=null;
 mechanics.core.spatial.update(u);
}
function hero(id,team,lane,isPlayer=false){
 const h=C.heroes[id];let u={id:++uid,type:'hero',hero:id,team,lane,player:isPlayer,...homePoint(team,units.filter(t=>t.type==='hero'&&t.team===team).length),level:1,xp:0,gold:C.startingGold,items:[],cd:[0,0,0,0],attackCd:0,skillTimer:2+rand()*3,death:0,k:0,d:0,a:0,shield:0,shieldTime:0,guard:0,spin:0,spinTick:0,focus:0,boost:0,stun:0,root:0,slow:0,slowAmount:0,silence:0,invisible:0,invulnerable:0,phaseDelay:0,entropy:0,skillRanks:[0,0,0,0],skillPoints:1,recall:0,lastHit:-20,target:null,dest:null,angle:-Math.PI/4,...h,skills:h.skills.slice()};if(freeSkillRanks({hero:id}))u.skillRanks[3]=1;
 u.baseStats={hp:h.stats.hp,attack:h.stats.attack,armor:h.stats.armor,mr:h.stats.mr,speed:h.stats.speed,mana:h.stats.mana,ap:h.stats.ap||0,attackSpeed:h.stats.baseAS};u.maxHp=h.stats.hp;u.maxMana=h.stats.mana;u.hp=h.stats.hp;u.mp=h.stats.mana;u.bounty=C.bounty.initial;u.visualScale=id==='anvil'?C.tankVisualScale*1.15:id==='great_sword'?C.tankVisualScale*1.08:['garen','sett','darius','illaoi','dva','zarya'].includes(id)?C.tankVisualScale:C.heroVisualScale;trackGold(u);if(!window.RIFT_TEST_RUNES_DISABLED)runeEffects?.init(u,isPlayer?RunePages.lockFor(id):RunePages.lockRecommended(id));summoners.init(u,isPlayer?selectedSummoners:['flash','heal']);recalc(u);modeRuntime?.init(u);itemEffects?.sync(u);if(!isPlayer)autoLearn(u);scoreOf(u);units.push(u);return u;
}
function towerData(tier){
 return GameModes.isARAM()?C.towerTiers[Math.min(tier,2)]:tier===3?C.nexusTurret:C.towerTiers[tier];
}
function structure(team,lane,t,kind,tier=0){
 const nexus=kind==='nexus',p=nexus?(trainingActive()?C.map.nexusPoint(team):base[team]):C.map.towerPoint(lane,team,Math.min(2,tier));
 const v=nexus?C.nexus:{...C.tower,...towerData(tier)},size=C.towerSizeMultiplier??1.75;
 const u={id:++uid,type:kind,team,lane,tier,...p,maxHp:v.hp,hp:v.hp,attack:v.attack,range:v.range,
   interval:v.interval,attackCd:0,armor:v.armor,mr:v.mr,name:nexus?'主水晶':v.name,plates:[],armorPenPct:v.armorPenPct||0,
   collisionRadius:nexus?Math.max(v.radius,v.modelRadius*v.modelScale)+12:undefined,
   radius:nexus?v.radius:v.radius*size,modelScale:nexus?v.modelScale:v.modelScale*size,visualScale:nexus?v.modelScale:1};
 if(!nexus){
   u.visionRange=v.visionRange;
   u.hasPlates=C.plateThresholds.length>0;
   u.towerRamp=0;u.statPeriod=0;
   if(!GameModes.isARAM()&&u.hasPlates&&tier===0)u.crystalAt=C.siegeRules.crystalWait;
 }
 return u;
}
function inhibitor(team,lane,p){
 const v=C.inhibitor;
 return {id:++uid,type:'inhibitor',name:'兵营水晶',team,lane,...p,hp:v.hp,maxHp:v.hp,armor:v.armor,mr:v.mr,radius:65,attack:0,range:0,attackCd:0,modelScale:1,angle:0};
}
function decaySteps(t){
 const r=C.siegeRules;
 return t.tier===0&&!GameModes.isARAM()?clamp(Math.floor(time/60)-r.startMinute+1,0,r.steps):0;
}
function towerStats(t){
 const v=towerData(t.tier),r=C.siegeRules,bridge=GameModes.isARAM(),minute=Math.floor(time/60);
 // 外塔每整分钟增加12点，其他塔由初始值和封顶时间按半分钟插值。
 const step=v.step||30,f=clamp(Math.floor(time/step)*step/v.peak,0,1);
 t.attack=v.attack+Math.round((v.maxAttack-v.attack)*f);
 let bonus=-decaySteps(t)*r.resistLoss;
 if(bridge)bonus=t.tier===0&&minute>=12?v.lateResist-v.armor:Math.min(21,3*minute);
 if(t.bulwarks?.length){
   while(t.bulwarks.length&&t.bulwarks[0]<=time)t.bulwarks.shift();
   let count=0;
   for(const h of heroList())if(alive(h)&&h.team!==t.team&&dist(h,t)<=r.localRange)count++;
   bonus+=t.bulwarks.length*r.bulwark[clamp(count-1,0,r.bulwark.length-1)];
 }
 // 主水晶守卫塔复用全局塔双抗，成长刷新与建塔时按同一规则取值。
 t.armor=(v.armor??C.tower.armor)+bonus;t.mr=(v.mr??C.tower.mr)+bonus;
}
function refreshBuildings(dt){
 for(const b of structures()){
   const tower=b.type==='tower',v=tower?towerData(b.tier):b.type==='nexus'?C.nexus:C.inhibitor;
   if(!v)continue; // 非标准的临时建筑没有分级成长表。
   if(!alive(b)){
     if(!(b.respawnAt<=time))continue;
     b.hp=b.maxHp*(v.respawnHealth||1);b._life=(b._life||0)+1;
     b._killedLife=undefined;b.respawnAt=undefined;b.attackers={};b.pendingAttack=null;b.aggro=b.heroLock=null;
     b.attackCd=b.attackRecovery=b.towerRamp=0;b.towerLastHit=undefined;b.backdoorOffUntil=0;
     navStructureRevision++;mechanics.core.spatial.update(b);
     // 重建时移开被底座覆盖的单位，防止兵线停在建筑内。
     for(const u of units)if(alive(u)&&(u.type==='hero'||u.type==='minion')&&dist(b,u)<b.radius+(u.radius||22)){
       const q=minionLegalPoint(u,u.radius||22,base[u.team],400);
       if(q){u.x=q.x;u.y=q.y;u.navKey=null;mechanics.core.spatial.update(u)}
     }
     ring(b.x,b.y,130,teamColor[b.team],.65);toast((b.team===player.team?'我方':'敌方')+b.name+'已重建');
   }
   // 只在模拟步维护无兵线保护。镜头是否看见建筑不影响判定。
   if((b.checkWaveAt||0)<=time){
     b.checkWaveAt=time+.1;
     const r=tower?b.range:v.backdoorRange;
     if(mechanics.nearby(b,r,t=>t.team===1-b.team&&t.type==='minion'&&alive(t)&&!t.tentacle&&!t.summoned&&!t.spiritOwner&&!t.dvaBomb&&dist(t,b)<=r).length)
       b.backdoorOffUntil=time+C.tower.backdoorGrace;
   }
   if(tower){
     if(b.towerRamp&&time-b.towerLastHit>=C.tower.heroRampReset)b.towerRamp=0;
     if(b.statPeriod!==Math.floor(time/30)||b.bulwarks?.length&&time>=(b.nextBulwarkCheck||0)){
       towerStats(b);b.statPeriod=Math.floor(time/30);b.nextBulwarkCheck=time+.1;
     }
   }
   if(v.regen&&b.hp<b.maxHp){
     const gate=v.gates?.find(x=>b.hp<=x*b.maxHp)??1;
     b.hp=Math.min(b.maxHp*gate,b.hp+v.regen*dt);
   }
 }
}
function rewardTower(t){
 const v=towerData(t.tier);
 if(!t.paid){
   const first=!structures().some(s=>s.type==='tower'&&s.paid);
   t.paid=true;
   if(first&&C.outerTowerBonus)splitGold(t,C.outerTowerBonus,'第一座防御塔');
   for(const u of heroList())if(u.team===1-t.team&&!u.clone&&!u.spiritOwner){
     u.gold+=v.teamGold;if(v.teamXp)gainXp(u,v.teamXp);
   }
 }
 if(v.respawnAfter)t.respawnAt=time+v.respawnAfter;
 if(GameModes.isARAM()&&t.tier===0){
   const inner=structures().find(b=>b.type==='tower'&&b.team===t.team&&b.tier===1);
   if(inner)inner.fortifiedUntil=time+60;
 }
 if(!GameModes.isARAM()&&t.hasPlates&&t.tier<2){
   const next=laneStructures(t.team,t.lane).find(b=>b.type==='tower'&&b.tier===t.tier+1);
   if(next)next.crystalAt=time+C.siegeRules.crystalWait;
 }
}
function towerPlates(t,before){
 if(!t.hasPlates)return;
 const r=C.siegeRules;
 for(const [i,threshold] of C.plateThresholds.entries()){
   if(t.plates.includes(i)||before<=t.maxHp*threshold||t.hp>t.maxHp*threshold)continue;
   t.plates.push(i);window.RoleQuestSystem?.onPlate(t);
   splitGold(t,C.plateGold-decaySteps(t)*r.goldLoss,'击破镀层');
   if(threshold>0)(t.bulwarks??=[]).push(time+r.duration);
   ring(t.x,t.y,80,'#f3d58f',.5);
 }
 if(t.bulwarks?.length)towerStats(t);
}

let aramWaveNext=0;
function activateModeMap(){GameModes.activate(selectedMode);paths=C.map.paths;base=C.map.bases;laneSamples=paths.map(path=>Array.from({length:41},(_,i)=>pointAt(path,i/40)));aramWaveNext=C.aram?.first_wave||50;if(modeRuntime){drawMap();if(render3d){render3d.dispose?.();try{render3d=Rift3D.create($('world3d'),mapCache,paths);resize()}catch(e){render3d=null;console.error(e)}}}}
function spawnARAMStructures(){for(let team=0;team<2;team++){let a=C.aram,n=structure(team,0,0,'nexus');Object.assign(n,GameModes.toWorld(a.nexus_positions[team]));units.push(n);for(let tier=0;tier<4;tier++){let t=structure(team,0,0,'tower',tier);Object.assign(t,GameModes.toWorld(a.tower_positions[team][tier]),{tier});units.push(t)}units.push(inhibitor(team,0,GameModes.toWorld(a.inhibitor_positions[team])))}}
function waveSpawnPoint(lane,team,i){
 let path=paths[lane],total=path.slice(1).reduce((n,p,j)=>n+dist(path[j],p),0),spacing=C.minionSpawnSpacing;
 // Keep the formation outside the enlarged nexus, including super-minion clearance.
 let nexus=units.find(u=>u.type==='nexus'&&u.team===team),start=(nexus?dist(path[team?path.length-1:0],nexus):0)+(nexus?.collisionRadius||nexus?.radius||0)+37.5+8,distance=start;
 for(let j=0;j<=i;j++){if(j)distance+=spacing;let p;for(let attempt=0;attempt<80;attempt++,distance+=25){p=pointAt(path,team===0?distance/total:1-distance/total);if(!blocked(p.x,p.y,37.5))break}if(j===i)return p}
}
function spawnARAMWave(){if(time<aramWaveNext)return;let a=C.aram;wave++;let ms=minionStats();aramWaveNext=time+(time>=a.late_wave_time?a.late_wave_interval:a.wave_interval);for(let team=0;team<2;team++){let superWave=units.some(u=>u.type==='inhibitor'&&u.team!==team&&!alive(u));for(let i=0;i<a.minion_count+(superWave?1:0);i++){let superMinion=i===a.minion_count,siege=!superMinion&&i===a.minion_count-1&&wave%3===0,p=waveSpawnPoint(0,team,i),hp=ms.hp*(superMinion?3:siege?1.8:1);units.push({id:++uid,type:'minion',team,lane:0,...p,hp,maxHp:hp,armor:ms.armor*(superMinion?2:1),mr:ms.mr*(superMinion?2:1),attack:ms.attack*(superMinion?3:siege?1.5:1),speed:C.minion.speed*(1+Math.min(.5,wave*a.minion_speed_growth)),range:i>=3&&!superMinion?210:65,interval:1.2,attackCd:0,gold:superMinion?120:C.minion.gold,waypoint:team===0?1:paths[0].length-2,angle:0,superMinion,siege,radius:superMinion?37.5:30,visualScale:C.minionVisualScale*(superMinion?1.25:1)})}}}
function renderARAMSelection(){let box=$('aramSelection'),s=GameModes.selection;if(!s)return;box.innerHTML='<strong>你的随机英雄卡</strong><div class="aram-cards">'+s.offers.map(id=>'<button data-aram-pick="'+id+'" aria-pressed="'+(id===s.chosen)+'">'+C.heroes[id].name+'</button>').join('')+'</div><p>已选：'+C.heroes[s.chosen].name+' · 队友：'+s.allies.map(id=>C.heroes[id].name).join('、')+'</p><strong>团队候选池</strong><div class="aram-bench">'+s.bench.map(id=>'<button data-aram-pick="'+id+'">'+C.heroes[id].name+'</button>').join('')+'</div><p>每队英雄不重复；点击候选池可与当前英雄交换。队友可在下方与候选英雄交换。</p><div class="aram-trades">'+s.allies.map((id,i)=>'<label>'+C.heroes[id].name+' 换用 <select data-aram-trade="'+i+'"><option value="">选择候选英雄</option>'+s.bench.map(x=>'<option value="'+x+'">'+C.heroes[x].name+'</option>').join('')+'</select></label>').join('')+'</div>';document.querySelectorAll('[data-aram-pick]').forEach(b=>b.onclick=()=>{if(GameModes.choose(b.dataset.aramPick)){selected=GameModes.selection.chosen;renderARAMSelection();setup()}});document.querySelectorAll('[data-aram-trade]').forEach(b=>b.onchange=()=>{let i=+b.dataset.aramTrade,id=b.value;if(!s.bench.includes(id))return;s.bench=s.bench.filter(x=>x!==id);s.bench.push(s.allies[i]);s.allies[i]=id;renderARAMSelection();setup()})}
// V19 大乱斗：靠近己方冰霜传送门时，推塔键变成发光的传送键；按下即传送。
function tryPortalButton(){if(!GameModes.isARAM()||state!=='playing'||!player)return false;let ps=modeRuntime.portalState?.(player);if(!ps?.near)return false;if(!modeRuntime.portal(player))toast(ps.cooldown>0?'传送门冷却中 · '+Math.ceil(ps.cooldown)+' 秒':'当前状态无法传送');return true}
let portalButtonState='';
function updatePortalButton(){let b=$('towerAttack');if(!b)return;let ps=GameModes.isARAM()&&player?modeRuntime.portalState?.(player):null,key=!ps?.near?'tower':ps.ready?'ready':'wait';if(key===portalButtonState)return;portalButtonState=key;b.classList.toggle('portal-ready',key==='ready');b.classList.toggle('portal-wait',key==='wait');b.innerHTML=key==='tower'?'♜<small>推塔</small>':'❖<small>传送</small>';b.setAttribute?.('aria-label',key==='tower'?'推塔：只攻击防御塔和水晶':'使用冰霜传送门')}
function updateModeHUD(){if(!modeRuntime)return;updatePortalButton();renderTraining();$('portalBtn').classList.toggle('hidden',!GameModes.isARAM());$('recallBtn').hidden=GameModes.isARAM();$('recallBtn').style?.setProperty?.('--done',player?.recall>0?(100-100*player.recall/RECALL_SECONDS)+'%':'0%');let mini=document.querySelector?.('.mini-title');if(mini)mini.textContent=trainingActive()?'单挑训练场 · 4600码':GameModes.isARAM()?'冰霜深渊 · 单路大乱斗':'裂境峡谷 · 草丛视野';if(GameModes.isARAM())$('shopHint').textContent=canShop()?'出生区域商店开放。离开后，死亡重生前无法购买装备。':'本次生命购物已锁定。死亡重生后可在出生区域购买。';updateEquipmentUI()}
function initModeUI(){if(window.RIFT_TEST_RUNES_DISABLED)return;$('modeSR').onclick=()=>setMode('SR');$('modeARAM').onclick=()=>setMode('ARAM');$('modeTRAINING').onclick=()=>setMode('TRAINING');if(!sessionStorage.getItem('rift-auto-start'))setMode('TRAINING');$('aramFixed').onchange=()=>{$('heroCards').classList.toggle('hidden',GameModes.isARAM()&&!$('aramFixed').checked)};$('portalBtn').onclick=()=>{if(!modeRuntime.portal(player))toast('请靠近己方冰霜传送门，且保持可操作状态')};function setMode(id){selectedMode=id;GameModes.activate(id);if(id==='ARAM'){selected=GameModes.prepare().chosen;renderARAMSelection()}$('aramSelection').classList.toggle('hidden',id!=='ARAM');$('heroCards').classList.toggle('hidden',id==='ARAM'&&!$('aramFixed').checked);$('modeSR').setAttribute?.('aria-pressed',String(id==='SR'));$('modeARAM').setAttribute?.('aria-pressed',String(id==='ARAM'));$('modeTRAINING').setAttribute?.('aria-pressed',String(id==='TRAINING'));$('trainingLobby').classList.toggle('hidden',id!=='TRAINING');initSummonerSelection();setup()} }


function setup(){if(attackGesture)endAttackGesture(attackGesture.id,true);targetCache=null;scoreSecond=-1;perf139.intervals.length=0;perf139.lastStamp=0;shopUndo=[];shopOwnedSignature='';training.nextEquipAt=0;buildingCollisionCount=-1;navStructureRevision++;catalog139Signature=details139Signature='';activateModeMap();lastShopView=null;visionCache.clear();visionSources.clear();fogOfWar?.reset();routeCache.clear();rngSeed=143;units=[];fx=[];shots=[];floating=[];feed=[];kills=[0,0];time=0;simulationClock.reset();hudAt=0;wave=-1;uid=0;healCd=0;keys={};joystick={x:0,y:0};aim=null;stopAttack();attackMode="hero";delayed=[];castId=0;targetCache=null;firstBlood=false;
 if(!GameModes.isARAM()&&!trainingActive())for(let team=0;team<2;team++){units.push(structure(team,1,0,'nexus'));for(let lane=0;lane<3;lane++){C.towerTiers.forEach((v,tier)=>units.push(structure(team,lane,team===0?v.position:1-v.position,'tower',tier)));let p=pointAt(paths[lane],team?.93:.07);units.push(inhibitor(team,lane,p))}}
 if(trainingActive())spawnTrainingStructures();if(GameModes.isARAM())spawnARAMStructures();modeRuntime?.reset();mechanics.reset();runeEffects?.reset();const SRROLES=['top','jungle','mid','adc','support'],ROLE_LANE={top:0,jungle:1,mid:1,adc:2,support:2},srRoles=!GameModes.isARAM()&&!trainingActive();let myRole=SRROLES.includes($('roleSelect')?.value)?$('roleSelect').value:'mid';player=hero(selected,0,srRoles?ROLE_LANE[myRole]:1,true);if(srRoles){player.role=myRole;if(myRole==='jungle'&&!player.summoners.includes('smite')){player.summoners[1]='smite';summoners.init(player,player.summoners)}}let ids=Object.keys(C.heroes).filter(id=>id!==selected);if(GameModes.isARAM()){let s=GameModes.selection||GameModes.prepare(rand,selected);for(let id of s.allies)hero(id,0,0);for(let id of s.enemies)hero(id,1,0)}else{let mk=(id,team,r)=>{let b=hero(id,team,ROLE_LANE[r]);b.role=r;if(r==='jungle')summoners.init(b,['flash','smite']);return b};SRROLES.filter(r=>r!==myRole).forEach((r,i)=>mk(ids[(i+3)%ids.length],0,r));SRROLES.forEach((r,i)=>mk(Object.keys(C.heroes)[(i+3)%Object.keys(C.heroes).length],1,r));}
 if(!GameModes.isARAM()&&!trainingActive()){for(let team=0;team<2;team++)for(let sign of [-1,1]){let p=base[team],tower=structure(team,1,0,'tower',3);Object.assign(tower,{x:p.x+(team?-1:1)*350+sign*170,y:p.y+(team?1:-1)*350+sign*170,tier:3,name:'主水晶守卫塔',radius:C.tower.radius*(C.towerSizeMultiplier??1.75)});units.push(tower)}spawnBuffs()}if(trainingActive()){jungle?.reset();trainingRoster(training.allies,training.enemies);}cameraOffset={x:0,y:0};camera={x:player.x,y:player.y};pointer=pointAt(paths[GameModes.isARAM()||trainingActive()?0:1],.5);$('heroName').textContent=player.name;$('hudPortrait').innerHTML=portrait(player.hero);
 renderPlayerSkills();updateHUD();window.refreshRuneBadge?.();
}

function start(){if(window.ConfigRuntime&&!ConfigRuntime.beforeStart(selected,$('difficulty').value))return;ConfigRuntime?.setState('playing');MatchCheckpoint.clear();checkpointAt=0;difficulty=$('difficulty').value;setup();state='playing';heroAudio?.warm();renderTraining();for(let id of ['lobby','pause','result','help','shop','heroInfo'])$(id).classList.add('hidden');$('difficultyTag').textContent=trainingActive()?('训练 · AI'+(training.ai?'开启':'关闭')):(C.aiRanks.find(v=>v[0]===difficulty)?.[1]||'黄金')+' AI';toast(player.hero==='zero'?'先点技能旁 + 学习零式 · 左侧摇杆移动':'左侧摇杆移动 · 右侧技能拖动瞄准');beep(530,.18);}
function lobby(){ConfigRuntime?.setState('lobby');state='lobby';for(let id of ['pause','result','help','shop'])$(id).classList.add('hidden');$('lobby').classList.remove('hidden');setup();}
function pause(){if(state==='playing'){state='paused';stopAttack();$('shop').classList.add('hidden');$('pause').classList.remove('hidden')}else if(state==='paused'){state='playing';$('pause').classList.add('hidden')}}
function toggleHelp(){if(!$('help').classList.contains('hidden')){$('help').classList.add('hidden');if(state==='help')state='playing'}else{if(state==='playing')state='help';$('help').classList.remove('hidden')}}
function toast(t){let el=$('toast');el.textContent=t;el.classList.add('show');toastUntil=performance.now()+2600}
function beep(f,d=.07){if(!sound)return;try{audioCtx??=new(window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.frequency.setValueAtTime(f,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(60,f*.6),audioCtx.currentTime+d);g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+d);o.start();o.stop(audioCtx.currentTime+d)}catch{}}
function recalc(u){mechanics.recalc(u)}

function maxLevel(u){return u.maxLevel||18}
function rankValue(value,rank){return Array.isArray(value)?value[Math.max(0,rank-1)]:value}
function skillValue(u,i,k){return rankValue(u.skills[i][k],u.skillRanks[i])}
// 太刀侠：1级自带1级大招（不占技能点），之后在6/11/16级升到2/3/4级。
function freeSkillRanks(u){return u?.hero==='longsword_hunter'?1:0}
function ultLevels(u){return freeSkillRanks(u)?[1,6,11,16]:[6,11,16]}
function canLearn(u,i){if(u.skillPoints<=0)return false;let rank=u.skillRanks[i];return rank<u.skills[i].maxRank&&(i===3||rank<5||u.questRank6===true)&&u.level>=(i===3?ultLevels(u)[rank]:rank*2+1)}
function learn(u,i){if(u.player&&state!=='playing')return false;if(!canLearn(u,i))return false;u.skillRanks[i]++;u.skillPoints--;mechanics.onLearn(u,i);if(u.player){beep(720,.08);updateHUD();toast(u.skills[i].name+' · '+u.skillRanks[i]+' 级')}return true}
function autoLearn(u){while(u.skillPoints>0){let i=window.botNextSkill(u,canLearn);if(i===undefined)break;learn(u,i)}}
// 小兵奖励：峡谷的数值见 balance-v22.js（金币随时间分档），大乱斗固定
function minionReward(){if(GameModes.isARAM())return{gold:C.aramMinion?.gold??C.minionGoldMultiplier,xp:C.aramMinion?.xp??C.minion.xp,ally:C.aramMinion?.miss??.6,none:C.aramMinion?.miss??.6};let k=1;for(const[m,v]of C.minionGoldByMinute||[])if(time>=m*60)k=v;return{gold:C.minionGoldMultiplier*k,xp:C.minion.xp,ally:C.minionMiss?.ally??.6,none:C.minionMiss?.none??.6}}
// 同一模拟帧的共享经验只取一次全队快照，死亡英雄照计，分身、召唤物不计。
let xpSnapshot;
function catchupXp(u){
 if(trainingActive()||!scoreHero(u))return 1;
 if(xpSnapshot?.at!==time||xpSnapshot.owner!==player||xpSnapshot.list!==units){
  const levels=[0,0],count=[0,0],rules=C.xpCatchup;
  for(const h of heroList())if(scoreHero(h)){
   const lv=h.level;
   levels[h.team]+=lv+(lv>=maxLevel(h)?0:Math.min(1,(h.xp||0)/(lv*120)));count[h.team]++;
  }
  const gap=count[0]&&count[1]?levels[1]/count[1]-levels[0]/count[0]:0;
  const factor=d=>1+Math.min(rules.cap,Math.max(0,d-rules.grace)*rules.perLevel);
  xpSnapshot={at:time,owner:player,list:units,bonus:[factor(gap),factor(-gap)]};
 }
 return xpSnapshot.bonus[u.team]??1
}
function gainXp(u,xp){if(u.level>=maxLevel(u))return;u.xp+=xp*catchupXp(u)*(u.questXpMult||1)*(C.experienceMultiplier||1)*(GameModes.isARAM()?C.aram.kill_xp_multiplier:1);let needed=u.level*120;while(u.xp>=needed&&u.level<maxLevel(u)){u.xp-=needed;u.level++;recalc(u);u.skillPoints++;if(!u.player)autoLearn(u);needed=u.level*120;if(u.player){toast('等级提升 · Lv. '+u.level+(u.skillPoints?' · 可升级技能':''));ring(u.x,u.y,100,'#e7cf83',.8)}}}
function addEntropy(u,n){if(u?.hero==='zero'&&n>0){ZeroGrowth.set(u,u.entropy+n,i=>{mechanics.core.emit('EvolutionUnlocked',u,u,{abilityId:i,threshold:C.zeroEvolution.thresholds[i]});if(u.player)toast('熵增进化 · '+'QWER'[i])});if(u.player)emitFloat({x:u.x,y:u.y-60,text:'熵增 +'+n,color:'#67f5d2',life:1})}}
function brushAt(u){let old=brushCache.get(u);if(old&&old.map===C.map&&old.x===u.x&&old.y===u.y&&old.revision===C.map.revision)return old.id;let id=C.map.bushes.find(b=>C.map.brushContains?C.map.brushContains(b,u.x,u.y):Math.abs(u.x-b.x)<b.w/2&&Math.abs(u.y-b.y)<b.h/2)?.id??-1;if(old){old.x=u.x;old.y=u.y;old.id=id;old.map=C.map;old.revision=C.map.revision}else brushCache.set(u,{x:u.x,y:u.y,id,map:C.map,revision:C.map.revision});return id}
function faelit(team,v){for(let f of C.map.faelights){let ward=runeEffects?.wards?.().some(w=>w.team===team&&runeEffects.activeWard(w)&&brushAt(w)===f.brushId);if(ward&&dist(v,f)<f.radius&&(!C.map.lineOfSight||C.map.lineOfSight(f,v)))return true}return false}
// 隐身单位要进了这一队某座塔的攻击范围才会被看见（close）；草丛仍按塔的真视范围
function towerSees(team,v,close=v.invisible>0){for(const b of structures())if(b.team===team&&b.type==='tower'&&alive(b)&&dist(b,v)<=(close?b.range:C.tower.trueSight)&&(!C.map.lineOfSight||C.map.lineOfSight(b,v)))return true;return false}
function visibleTo(u,v){if(!alive(v))return false;if(v.team===u.team)return true;if(mechanics?.gone?.(v,u.team))return false;if(u.duel?.opponent===v.id&&window.sameDuel(u,v))return true;if(v.type==='ward')return !!runeEffects?.canSeeWard(u.team,v);const seen=visionCache.entry(u.team,v.id),known=seen.epoch===visionCache.epoch&&seen.x===v.x&&seen.y===v.y&&seen.hit===v.lastHit;if(known&&seen.visible&&!(v.invisible>0))return true;if(!mechanics.veiled(v)/* 点燃照不出烟雾里的阿卡丽 */&&summoners?.reveal(u.team,v))return true;if((v.invisible>0||brushAt(v)>=0)&&towerSees(u.team,v))return true;if(v.invisible>0)return false;if(runeEffects?.reveal?.(u.team,v)||mechanics.reveal(u.team,v))return true;if(known)return seen.visible;let bush=brushAt(v),sources=visionSourcesFor(u.team),visible=false;for(let i=0;i<sources.length&&!visible;i++){const a=sources[i],reach=a.type==='hero'?1400:a.type==='minion'?850:a.visionRange||1200;if(Math.abs(a.x-v.x)>reach+1||Math.abs(a.y-v.y)>reach+1)continue;visible=dist(a,v)<reach&&(!C.map.lineOfSight||C.map.lineOfSight(a,v))&&(bush<0||brushAt(a)===bush||dist(a,v)<100||time-v.lastHit<2)}if(!visible&&bush>=0&&C.map.faelights&&faelit(u.team,v))visible=true;seen.epoch=visionCache.epoch;seen.x=v.x;seen.y=v.y;seen.hit=v.lastHit;seen.visible=visible;return visible}
let unitIndexKey=null,unitIndexCount=-1,structureUnits=[],nexusUnits=[],heroUnits=[],structureLanes=new Map;function indexUnits(){if(unitIndexKey===units&&unitIndexCount===units.length)return;unitIndexKey=units;unitIndexCount=units.length;structureUnits.length=nexusUnits.length=0;heroUnits.length=0;structureLanes.clear();for(const u of units)if(u.type==='tower'||u.type==='inhibitor'||u.type==='nexus'){structureUnits.push(u);if(u.type==='nexus')nexusUnits.push(u)}else if(u.type==='hero')heroUnits.push(u)}/* 建筑、英雄名单：同一步里要反复查找，整理一次就够，顺序和 units 相同 */function structures(){indexUnits();return structureUnits}function heroList(){indexUnits();return heroUnits}function laneStructures(team,lane){indexUnits();let k=team*8+(lane??7),list=structureLanes.get(k);if(!list)structureLanes.set(k,list=structureUnits.filter(v=>v.team===team&&(v.lane===lane||v.type==='nexus'||v.type==='tower'&&v.tier===3)));return list}
function towerProtected(u){if(GameModes.isARAM())return modeRuntime.structureProtected(u);return(u.type==='inhibitor'||u.type==='tower')&&laneProtected(u)}
function laneProtected(u){if(u.type==='inhibitor')return laneStructures(u.team,u.lane).some(v=>v.type==='tower'&&v.tier<3&&alive(v));if(u.type==='tower'&&u.tier===3)return !structures().some(v=>v.type==='inhibitor'&&v.team===u.team&&!alive(v));return u.type==='tower'&&laneStructures(u.team,u.lane).some(v=>v.type==='tower'&&v.tier<u.tier&&alive(v))}
function splitGold(target,amount,reason){let recipients=units.filter(v=>v.type==='hero'&&v.team!==target.team&&v.team<2&&!v.clone&&!v.spiritOwner&&(alive(v)&&dist(v,target)<=C.rewardRadius||time-(target.attackers?.[v.id]??-Infinity)<=10));if(!recipients.length)return;for(let h of recipients){h.gold+=amount/recipients.length;if(h.player){toast(reason+' · '+Number((amount/recipients.length).toFixed(1))+' 金币')}}}

// 画面上看不看得到：技能期间整个人消失的英雄（劫 R、易大师 Q），自己这边也不画模型和血条
function onScreen(u){return visibleTo(player,u)&&!mechanics?.gone?.(u,player.team)}
function canBeTarget(u,v){if(!window.sameDuel(u,v))return false;if(u.type==='monster'&&!u.siege)return v.team<2&&['hero','minion'].includes(v.type)&&alive(v)&&!(v.untargetable>0)&&dist(u,v)<=u.leash&&(!C.map.lineOfSight||C.map.lineOfSight(u,v));if(u.hero==='ana'&&v.type==='hero'&&v.team===u.team&&u!==v)return !(v.untargetable>0)&&alive(v);if(v.tentacle&&(u.type!=='hero'||u.team===v.team))return false;if((u.type==='tower'||u.type==='nexus'||u.type==='minion')&&v.type==='monster'&&!v.siege)return false;if(v.type==='ward')return u.type==='hero'&&v.team!==u.team&&visibleTo(u,v);return v.team!==u.team&&!(v.untargetable>0)&&visibleTo(u,v)&&!towerProtected(v)&&!(v.type==='nexus'&&nexusProtected(v.team))}
// 锁定只改变选敌优先级。弹道、射程、技能合法性依旧由战斗核心判定。
const focusRange=1100;
function lockedUnit(u){
 const t=u?.manualTarget;
 if(!t)return null;
 if(!alive(u)||!units.includes(t)||dist(u,t)>focusRange||!canBeTarget(u,t)){
  u.manualTarget=null;if(u.target===t)u.target=null;return null
 }
 return t
}
function setFocus(t){
 if(!alive(player)||t&&(!units.includes(t)||!canBeTarget(player,t)||dist(player,t)>focusRange))return false;
 player.manualTarget=t||null;player.target=t||null;
 window.RiftNet?.syncFocus?.();
 updateTargetPortraits();
 return true
}
let attackGesture=null;
function attackPreview(g){
 // 头像和拖选共用锁定半径。内圈细调近处单位，外圈允许提前锁定远处英雄。
 const length=Math.hypot(g.dx,g.dy),d=Math.min(1,length/Math.max(65,Math.min(105,g.size*.72)));
 const scale=focusRange*d*(.45+.55*d)/Math.max(1,length);
 g.point={x:player.x+g.dx*scale,y:player.y+g.dy*scale};
 g.pick=targetFor(player,focusRange,'attack',g.point,true);
}
function endAttackGesture(id,cancel){
 const g=attackGesture;if(!g||g.id!==id)return;
 attackGesture=null;g.b.classList.remove('selecting');
 if(!cancel&&g.owner===player&&alive(player)&&state==='playing'){
  if(g.dragged){attackPreview(g);setFocus(g.pick);if(g.pick){attackHeld=true;startAttack('attack')}}
  else if(!g.started){attackHeld=true;startAttack(g.mode)}
 }
 if(g.started||attackHeld)stopAttack()
}
function tickAttackGesture(){
 const g=attackGesture;if(!g)return;
 if(player!==g.owner||!alive(player)||state!=='playing'){endAttackGesture(g.id,true);return}
 if(!g.started&&!g.dragged&&time>=g.startAt)g.fire()
}
function bindAttackButton(b,mode){
 if(b.dataset.focusBound)return;
 b.dataset.focusBound='1';
 b.addEventListener('pointerdown',e=>{
  e.preventDefault();if(attackGesture||state!=='playing'||!alive(player))return;
  if(mode==='tower'&&tryPortalButton())return;
  b.setPointerCapture(e.pointerId);
  const g=attackGesture={id:e.pointerId,b,mode,owner:player,x:e.clientX,y:e.clientY,size:b.getBoundingClientRect().width};
  const fire=()=>{if(g!==attackGesture||g.owner!==player||g.dragged||!alive(player)||state!=='playing')return;g.started=true;attackHeld=true;startAttack(mode)};
  // 轻点抬手即发，长按连续攻击，给起手拖动留一小段识别时间。
  if(mode==='attack'){g.startAt=time+.11;g.fire=fire}else fire()
 });
 b.addEventListener('pointermove',e=>{
  const g=attackGesture;if(!g||g.id!==e.pointerId||g.mode!=='attack'||g.owner!==player)return;
  g.dx=e.clientX-g.x;g.dy=(e.clientY-g.y)/(render3d?.groundYScale||1);
  if(!g.dragged&&Math.hypot(g.dx,g.dy)<10)return;
  if(!g.dragged){g.dragged=true;if(g.started){stopAttack();g.started=false}b.classList.add('selecting')}
  attackPreview(g)
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>endAttackGesture(e.pointerId,type!=='pointerup'))
}
function drawFocus(){
 if(attackGesture&&window.RiftNet?.active)tickAttackGesture();
 if(!alive(player))return;
 const g=attackGesture?.dragged&&attackGesture.owner===player?attackGesture:null;
 if(g)attackPreview(g);
 const t=g?g.pick:lockedUnit(player);if(!g&&!t)return;
 const color=t?.team===player.team?'#5affc1':'#ffd577';
 ctx.save();ctx.setLineDash([]);ctx.lineWidth=2.5;ctx.strokeStyle=color;
 if(g){
  ctx.setLineDash([9,7]);ctx.beginPath();ctx.moveTo(player.x,player.y);ctx.lineTo(g.point.x,g.point.y);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.arc(g.point.x,g.point.y,15,0,TAU);ctx.stroke();
 }
 if(t){
  ctx.translate(t.x,t.y);const r=(t.radius||25)+15;
  ctx.beginPath();for(let i=0;i<4;i++){
   const a=i*Math.PI/2;ctx.moveTo(Math.cos(a-.56)*r,Math.sin(a-.56)*r);ctx.arc(0,0,r,a-.56,a+.56);
   ctx.moveTo((r+10)*Math.cos(a),(r+10)*Math.sin(a));ctx.lineTo((r-5)*Math.cos(a),(r-5)*Math.sin(a));
  }
  ctx.lineWidth=7;ctx.strokeStyle='#1b151dc9';ctx.stroke();ctx.lineWidth=3.5;ctx.strokeStyle=color;ctx.stroke();
 }
 ctx.restore()
}
function targetFor(u,range,mode='hero',point=null,dragged=false){
 let candidates=mechanics.nearby(u,range+Math.max(C.nexus.radius,C.tower.radius,150),v=>canBeTarget(u,v)&&dist(u,v)<=range+(v.radius||15));if(mode==='attack'&&u.hero==='ana'&&!dragged)candidates=candidates.filter(t=>t.team!==u.team||t.hp<t.maxHp||u.manualTarget===t);if(mode==='unit')candidates=candidates.filter(v=>v.type==='hero'||v.type==='minion'||v.type==='monster');if(mode==='minion')candidates=candidates.filter(v=>['minion','monster','ward','summon','summoned'].includes(v.type)||v.tentacle||v.spiritOwner||v.summoned);if(mode==='tower')candidates=candidates.filter(v=>['tower','inhibitor','nexus'].includes(v.type));if(mode==='attack')candidates=candidates.filter(v=>['hero','tower','nexus','inhibitor','monster','ward','minion','summon','summoned'].includes(v.type)||v.tentacle||v.spiritOwner||v.summoned);if(dragged&&mode==='attack')candidates=candidates.filter(v=>dist(u,v)<=range);
 if(point&&(mode==='unit'||mode==='hero'))candidates=candidates.filter(v=>v.team!==u.team&&!v.tentacle&&dist(u,v)<=range&&(mode!=='hero'||v.type==='hero'));
 if(!dragged&&u.manualTarget&&['attack','unit','hero'].includes(mode)){
  const lock=lockedUnit(u);
  if(lock&&candidates.includes(lock))return lock;
  if(lock&&mode==='attack')return null
 }
 if(u.hero==='zarya'&&C.heroParams?.zarya?.P?.aa_interval&&!dragged&&(mode==='attack'||mode==='hero')){let low=candidates.filter(v=>v.team!==u.team&&v.hp>0&&['hero','minion','monster','summon','summoned'].includes(v.type)).sort((a,b)=>a.hp-b.hp)[0];if(low)return low}
 if(dragged&&point){let a=Math.atan2(point.y-u.y,point.x-u.x);candidates=candidates.filter(v=>Math.cos(Math.atan2(v.y-u.y,v.x-u.x)-a)>.5);candidates.sort((a,b)=>dist(a,point)-dist(b,point));return candidates[0]||null}
 const priority=v=>v.type==='hero'?0:['tower','nexus','inhibitor'].includes(v.type)?1:v.type==='monster'?2:v.type==='ward'?3:v.tentacle?4:v.summoned||['summon','summoned'].includes(v.type)||v.spiritOwner?5:6; candidates.sort((a,b)=>(mode==='attack'?priority(a)-priority(b):mode==='hero'||mode==='unit'?((a.type==='hero'?0:1)-(b.type==='hero'?0:1)):0)||a.hp-b.hp||dist(a,u)-dist(b,u));return candidates[0]||null;
}
function applySlow(u,amount,duration){mechanics.slow(u,amount,duration,null)}

function stopAttack(){attackHeld=false;if(player)mechanics?.core.cancelInput(player,'attack',true)}
function startAttack(mode='attack'){if(state!=='playing'||!alive(player))return;player.manualAttackAt=time;let form=player.chainState?.borrow?.hero||player.hero;if(form==='cassidy'&&mechanics.cassidy?.deadeye(player)){mechanics.cassidy.fireDeadeye(player);return}if(form==='anvil'&&mechanics.anvil?.state(player).flight){mechanics.anvil.attackLand(player);return}if(form==='longsword_hunter'&&mechanics.longsword.inStance(player)){mechanics.attack(player,targetFor(player,attackRange(player),mode));return;}attackMode=mode;if(mechanics.v22?.HERO[player.hero]?.press?.(player,mode))return;summoners.cancel(player,'attack');player.recall=0;player.target=targetFor(player,attackRange(player),mode);if(player.target)mechanics.attack(player,player.target,{buffer:'tap'});if(!player.target&&!attackHeld)toast(mode==='tower'?'附近没有可攻击的防御塔或水晶':mode==='minion'?'附近没有可补刀的单位':'附近没有可攻击目标')}

function alive(u){return u.hp>0&&!(u.death>0)}
function nearestEnemy(u,range,heroesOnly=false){return mechanics.nearest(u,range,v=>v.team!==u.team&&(!heroesOnly||v.type==='hero')&&canBeTarget(u,v))}
function nexusProtected(team){
 if(GameModes.isARAM())return modeRuntime.structureProtected({type:'nexus',team});
 if(!structures().some(v=>v.type==='inhibitor'&&v.team===team))return structures().some(v=>v.team===team&&v.type==='tower'&&alive(v));
 return structures().some(v=>v.type==='tower'&&v.team===team&&v.tier===3&&alive(v))||
   !structures().some(v=>v.type==='inhibitor'&&v.team===team&&!alive(v));
}
function enemyStructures(u){if(GameModes.isARAM())return structures().filter(v=>v.team!==u.team&&alive(v)&&['tower','nexus','inhibitor'].includes(v.type)&&!modeRuntime.structureProtected(v)).sort((a,b)=>dist(u,a)-dist(u,b));let list=u.team===0||u.team===1?laneStructures(1-u.team,u.lane):structures();return list.filter(v=>v.team!==u.team&&alive(v)&&(v.type!=='nexus'&&(v.lane===u.lane||v.tier===3)&&!towerProtected(v)||v.type==='nexus'&&!nexusProtected(v.team))).sort((a,b)=>dist(u,a)-dist(u,b))}
function emitFx(data){fx.push(effectPool.acquire(data))}
function emitFloat(data){floating.push(numberPool.acquire(data))}
function compactEffects(list,pool,dt){let write=0;for(let item of list){item.life-=dt;if(item.life>0)list[write++]=item;else pool.release(item)}list.length=write}
function ring(x,y,r,color,life=.4){emitFx({type:'ring',x,y,r,color,life,max:life})}
/* 装备触发的圈和线：颜色淡、线细；同一片地方 0.6 秒内只画一次（伤害照常结算），攻速快的英雄不会一直闪 */
let itemRings=[];const pale=(color,a)=>/^#[0-9a-f]{6}$/i.test(color)?color+a:color;
function itemRing(x,y,r,color,life=.4){itemRings=itemRings.filter(o=>o.at<=time&&time-o.at<.6);if(itemRings.some(o=>o.r===r&&o.color===color&&Math.hypot(o.x-x,o.y-y)<Math.max(60,r)))return;itemRings.push({x,y,r,color,at:time});life=Math.max(.35,life);emitFx({type:'ring',x,y,r,color:pale(color,'66'),width:2,life,max:life})}
function itemLine(a,b,color,width=3,life=.18){line(a,b,pale(color,'80'),Math.max(1.5,width*.6),life)}
function line(a,b,color,width=3,life=.18){fx.push({type:'line',x:a.x,y:a.y,tx:b.x,ty:b.y,color,width,life,max:life})}
function hit(target,amount,source,magic=false,truth=false,skill=false){return mechanics.deal(target,amount,source,truth?'true':magic?'magic':'physical')}

// 只有兵线、塔和泉水补刀时才转移击杀归属。伤害记录保留实际来源，不改写致命一击。
function killCredit(u,source,meta){
 if(u.type!=='hero'||source?.type==='hero')return source;
 const laneUnit=source?.type==='minion'&&!source.tentacle&&!source.spiritOwner&&!source.dvaBomb;
 const enemyFinisher=(laneUnit||source?.type==='tower')&&source.team!==u.team;
 if(!meta.fountain&&!enemyFinisher)return source;
 const hit=u.lastChampionHit;
 if(!hit||hit.life!==(u._life||0)||time<hit.time||time-hit.time>10+1e-7)return source;
 return units.find(v=>v.type==='hero'&&v.id===hit.id&&v.team!==u.team)??source;
}
function die(u,source,meta={}){if(u.dvaBomb){u.hp=0;u.bombDestroyed=true;return}if(u.tentacle||u.spiritOwner){u.hp=0;return;}
 if(u._killedLife===(u._life||0))return;if(['tower','nexus','inhibitor'].includes(u.type))navStructureRevision++;let timeStop=mechanics.temporal?.active(u);if(timeStop)mechanics.temporal.end(timeStop.id,'FORCED_CLEANUP');u._killedLife=u._life||0;
 const finisher=source;
 if(u.type==='hero')u.manualTarget=null;
 source=killCredit(u,finisher,meta);
 if(source?.type==='hero'&&source.team!==u.team&&(u.type==='minion'||u.type==='monster')&&!u.tentacle&&!u.spiritOwner)source.cs=(source.cs||0)+1;mechanics.core.emit('UnitKilled',source,u,{finisherId:finisher?.id??null,finisherType:meta.fountain?'fountain':finisher?.type,castId:meta.event?.castId,abilityId:meta.event?.index,itemId:meta.itemId,chainSuppressed:!!meta.noDeathExplosion});
 ring(u.x,u.y,u.type==='hero'?90:45,teamColor[u.team]||u.color||'#c9b5e8',.65);
 if(u.type==='hero'){
  mechanics.clearTransient(u);u.hp=0;// V19：清理会重算属性（DVA 会重建为机甲并按比例换算生命），死亡期间生命保持 0，复活时再回满。
  u.death=GameModes.isARAM()?modeRuntime.deathTime():9+u.level*1.2;u.d++;u.dest=null;u.target=null;u.recall=0;u.phaseDelay=0;u.invisible=0;u.invulnerable=0;u.pendingPhase=null;u.pendingCast=null;u.pendingAttack=null;u.castWindup=0;u.castRecovery=0;kills[1-u.team]++;
  if(source?.type==='hero'&&source.team!==u.team){source.k++;source.gold+=u.bounty??C.bounty.initial;source.bounty=Math.min(C.bounty.maximum,(source.bounty??C.bounty.initial)+C.bounty.killBonus);let participation={killId:u.id+':'+(u._life||0),kind:'kill'};itemEffects?.onTakedown(source,u,participation);mechanics.core.emit('ChampionTakedown',source,u,participation);if(!firstBlood){firstBlood=true;source.gold+=C.firstBloodBonus;if(source.player)toast('第一滴血 · 额外 100 金币');feed.push({t:time,text:'第一滴血 · '+source.name,color:teamColor[source.team]})}addEntropy(source,source.passive?.heroKill||0);gainXp(source,C.heroKillExperience)}
  for(let h of units.filter(v=>v.type==='hero'&&v.team!==u.team&&v!==source&&((u.attackers?.[v.id]??-99)>time-(v.hero==='genji'?C.heroParams.genji.P.suggested_assist_window:8)))){h.a++;h.gold+=100;let participation={killId:u.id+':'+(u._life||0),kind:'assist'};itemEffects?.onTakedown(h,u,participation);mechanics.core.emit('ChampionTakedown',h,u,participation);addEntropy(h,h.passive?.assist||0);gainXp(h,C.heroAssistExperience)}
  u.bounty=Math.max(C.bounty.minimum,Math.floor((u.bounty??C.bounty.initial)*C.bounty.deathMultiplier));feed.push({t:time,text:(source?.name||(meta.fountain?'泉水':source?.type==='tower'?'防御塔':'小兵'))+' ⚔ '+u.name,color:teamColor[1-u.team]});if(u.player){stopAttack();beep(130,.4)}
 }else if(u.type==='minion'){
  if(source?.type==='hero'&&source.team!==u.team)addEntropy(source,source.passive?.minionKill||0);
  // 手游规则：两人以上一起吃线，经验共 140% 平分（两人各 70%）；补刀的人拿全额金币，没补到的人，队友补刀拿 50%，没人补刀拿 40%。大乱斗每人全额经验、六成金币
  const near=units.filter(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&dist(v,u)<650),laners=near.filter(v=>!v.clone&&!v.spiritOwner&&!v.dvaBomb).length,share=laners>1&&!GameModes.isARAM()?(C.minionShareTotal??1.4)/laners:1,pay=minionReward(),miss=source?.type==='hero'?pay.ally:pay.none;
  for(let h of near){gainXp(h,pay.xp*share);h.gold+=u.gold*(source===h?1:miss)*pay.gold}
 }else if(u.type==='monster'){u.death=u.respawn;if(u.monsterId)jungle?.onDeath(u,source);if(source?.type==='hero'&&!u.siege){
 if(u.monsterId&&jungle)jungle.grant(u,source);else{source.gold+=u.gold;gainXp(source,u.xp)}
 if(u.kind==='blue')source.blueBuffUntil=time+C.buff.duration;if(u.kind==='red')source.redBuffUntil=time+C.buff.duration;if(source.player)toast('击败 '+u.name+' · +'+(u.gold+(u.teamGold||0))+' 金币')}
 }else if(u.type==='inhibitor'){u.respawnAt=time+C.inhibitor.respawnAfter;toast('水晶兵营已被摧毁 · 敌方超级兵出动')}else if(u.type==='tower'){modeRuntime.rubble(u);rewardTower(u);feed.push({t:time,text:(u.team?'敌方':'我方')+'防御塔已被摧毁',color:teamColor[1-u.team]});toast(u.team?'敌方防御塔已被摧毁！':'我方防御塔已被摧毁')}
 else if(u.type==='nexus'){if(trainingActive()){u.hp=u.maxHp;delete u._killedLife;return}state='ended';mechanics.hov?.cleanup();mechanics.temporal?.reset();MatchCheckpoint.clear();$('resultTitle').textContent=u.team?'胜 利':'失 败';$('resultStats').textContent=Math.floor(time/60)+' 分 '+Math.floor(time%60)+' 秒 · '+player.k+' 击杀 / '+player.d+' 死亡 / '+player.a+' 助攻'+(player.hero==='zero'?' · 熵增 '+player.entropy+' 层':'');$('result').classList.remove('hidden');beep(u.team?750:180,.6)}
}

function attackRange(u){return mechanics.attackRange(u)}
function attack(u,t){return mechanics.attack(u,t)}
function tickAttack(u,dt){mechanics.tickAttack(u,dt)}
function cast(u,i,p){summoners.cancel(u,'ability');return mechanics.requestCast(u,i,p)}
function tickCast(u,dt){mechanics.tickCast(u,dt)}
function tickDelayed(dt){mechanics.tickAreas(dt)}

const RECALL_SECONDS=6;
function recall(){if(player?.duel){toast('王不见王期间无法回城');return}if(GameModes.isARAM()){toast('极地大乱斗无法普通回城');return}if(state!=='playing'||!alive(player)||player.invisible>0||player.phaseDelay>0)return;if(player.recall>0){player.recall=0;return}stopAttack();mechanics.core.cancelInput(player);player.dest=null;player.target=null;player.recall=RECALL_SECONDS;toast('正在回城 · 移动或受到伤害会打断')}
function heal(){useSummoner(1)}
function initSummonerSelection(){if(GameModes.isARAM())selectedSummoners=selectedSummoners.map(id=>['teleport','smite'].includes(id)?'mark':id);else selectedSummoners=selectedSummoners.map(id=>['mark','clarity'].includes(id)?'heal':id);if(selectedSummoners[0]===selectedSummoners[1])selectedSummoners[0]='flash';for(let [i,id] of ['summonerD','summonerF'].entries()){let select=$(id);select.innerHTML=Object.entries(SUMMONER_CONFIG).filter(([key])=>GameModes.isARAM()?!['teleport','smite'].includes(key):!['mark','clarity'].includes(key)).map(([key,s])=>`<option value="${key}">${s.name}</option>`).join('');select.value=selectedSummoners[i];select.onchange=()=>{let next=select.value;if(!SUMMONER_CONFIG[next])return;let old=selectedSummoners[i],other=1-i;if(selectedSummoners[other]===next){selectedSummoners[other]=old;$(['summonerD','summonerF'][other]).value=old}selectedSummoners[i]=next}}}
function useSummoner(slot,point=null){if(state!=='playing'||!alive(player))return false;let id=player.summoners[slot],s=SUMMONER_CONFIG[id];if(!s)return false;if(s.target==='ally'&&!point?.target){teleportSlot=slot;toast('传送：点击战场或小地图上的任意友方建筑、小兵或英雄');return false}if(!point){let range=s.range||600,t=targetFor(player,range,id==='smite'?'unit':'hero');point={x:player.x+Math.cos(player.angle)*(s.range||400),y:player.y+Math.sin(player.angle)*(s.range||400),target:t}}player.smiteSilent=false;if(!summoners.cast(player,slot,point)){if(!player.smiteSilent)toast('无法施放'+s.name+'：请检查冷却、目标、距离或控制');player.smiteSilent=false;return false}teleportSlot=null;beep(700,.1);updateHUD();return true}
function bindSummonerGesture(button,slot){if(button.dataset.bound)return;button.dataset.bound='true';button.addEventListener('pointerdown',e=>{if(state!=='playing'||!alive(player))return;e.preventDefault();button.setPointerCapture(e.pointerId);summonerAim={slot,x:e.clientX,y:e.clientY,dragged:false,point:null};});button.addEventListener('pointermove',e=>{let a=summonerAim;if(!a||a.slot!==slot)return;let dx=e.clientX-a.x,dy=e.clientY-a.y,d=Math.hypot(dx,dy),range=SUMMONER_CONFIG[player.summoners[slot]].range||600;if(d>9){a.dragged=true;a.point={x:player.x+dx/d*range*Math.min(1,d/90),y:player.y+dy/d*range*Math.min(1,d/90),dragged:true};let s=SUMMONER_CONFIG[player.summoners[slot]];if(s.target==='enemy'||s.target==='smite')a.point.target=targetFor(player,range,s.target==='smite'?'unit':'hero',a.point,true)}});button.addEventListener('pointerup',e=>{if(summonerAim?.slot!==slot)return;e.preventDefault();let a=summonerAim;summonerAim=null;useSummoner(slot,a.dragged?a.point:null);lastGesture=performance.now()});for(let event of ['pointercancel','lostpointercapture'])button.addEventListener(event,()=>{if(summonerAim?.slot===slot)summonerAim=null});button.onclick=e=>{if(e.detail===0)useSummoner(slot)}}
function updateSummonerHUD(){for(let [slot,id]of ['summonerDBtn','healBtn'].entries()){let key=player.summoners?.[slot],s=SUMMONER_CONFIG[key];if(!s)continue;let b=$(id);b.querySelector('b').textContent=s.icon;b.querySelector('small').textContent=['D','F'][slot]+' '+s.name;let cd=summoners.cooldown(player,key);b.querySelector('em').textContent=cd>0?Math.ceil(cd):key==='smite'?(player.summonerState?.smite?.charges||0):'';b.title=summoners.describe(player,slot);b.setAttribute?.('aria-label',s.name)}}
function updateEvolutionChoices(){let panel=$('evolutionChoices'),u=player,points=u.evolutionPoints||0;panel.classList.toggle('hidden',u.hero!=='khazix'||points<=0);if(u.hero!=='khazix'||points<=0){panel.innerHTML='';return}let signature=(u.evolutions||[]).join(',')+points;if(panel.dataset.signature===signature)return;panel.dataset.signature=signature;panel.innerHTML='<span>选择进化</span>'+u.skills.map((s,i)=>`<button data-evolve="${i}" ${u.evolutions?.[i]?'disabled':''}>${s.key} ${s.name}</button>`).join('');document.querySelectorAll('[data-evolve]').forEach(b=>b.onclick=()=>{if(mechanics.evolveKhazix(u,+b.dataset.evolve)){panel.dataset.signature='';toast(b.textContent+' · 已进化')}})}
function showSkillDescription(i){let popup=$('skillDescription');popup.innerHTML=SkillText.html(player,i);popup.classList.remove('hidden')}
function hideSkillDescription(){$('skillDescription').classList.add('hidden')}

function canShop(){if(trainingActive())return !!player;if(GameModes.isARAM())return modeRuntime.canShop(player);return player&&(player.death>0||inFountain(player))}
let equipmentAim=null,equipmentSignature='';
function useEquipment(id,point){if(player?.duel)return false;if(state!=='playing')return false;if(trinketActions.includes(id)){const ok=useVision(player,id,point);if(!ok)toast('请检查饰品次数、地形或购买位置');return !!ok}if(id==='RIFT_EYE')return jungle?.summon(player)||false;if(window.MobileItems.automatic(id))return false;let ok=itemEffects.activate(player,id,point);if(!ok)toast('装备尚未就绪或当前无法使用');else{invalidateShopUndo();beep(640,.08)}return ok}
function updateEquipmentUI(){if(!player)return;let active=player.items.filter(window.MobileItems.manual),signature=active.join('|'),box=$('itemActives');if(signature!==equipmentSignature){equipmentSignature=signature;box.innerHTML=active.map((id,i)=>'<button data-active-item="'+id+'" title="'+escapeConfigText(ItemSystem.get(id).desc)+'"><b>'+itemIcon(ItemSystem.get(id))+'</b><small>'+ItemSystem.get(id).name+'</small><em></em><kbd>'+('567890'[i])+'</kbd></button>').join('');document.querySelectorAll('[data-active-item]').forEach(b=>{let id=b.dataset.activeItem;b.addEventListener('pointerdown',e=>{if(state!=='playing')return;e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);equipmentAim={id,startX:e.clientX,startY:e.clientY,dragged:false,point:{...pointer}}});b.addEventListener('pointermove',e=>{let a=equipmentAim;if(!a||a.id!==id)return;let dx=e.clientX-a.startX,dy=e.clientY-a.startY;if(Math.hypot(dx,dy)>12){a.dragged=true;let p=C.itemParams[id],angle=Math.atan2(dy/(render3d?.groundYScale||1),dx),range=p.range||p.projectile_range||p.radius||300;a.point={x:player.x+Math.cos(angle)*range*Math.min(1,Math.hypot(dx,dy)/100),y:player.y+Math.sin(angle)*range*Math.min(1,Math.hypot(dx,dy)/100)};}});b.addEventListener('pointerup',e=>{let a=equipmentAim;if(!a||a.id!==id)return;equipmentAim=null;b.itemPointerAt=performance.now();if(Math.hypot(e.clientX-a.startX,e.clientY-a.startY)>220)return;useEquipment(id,a.dragged?a.point:id==='KNIGHTS_VOW'?{}:pointer)});b.onclick=()=>{if(b.itemPointerAt!=null&&performance.now()-b.itemPointerAt<500)return;useEquipment(id,id==='KNIGHTS_VOW'?{}:pointer)};for(let type of ['pointercancel','lostpointercapture'])b.addEventListener(type,()=>{equipmentAim=null})})}document.querySelectorAll('[data-active-item]').forEach(b=>{let cd=itemEffects.activeCooldown(player,b.dataset.activeItem);b.querySelector('em').textContent=cd>0?(Number.isFinite(cd)?Math.ceil(cd):'已耗尽'):'';b.classList.toggle('cooldown',cd>0);b.setAttribute('aria-label',ItemSystem.get(b.dataset.activeItem).name+(cd>0?' 冷却 '+Math.ceil(cd)+' 秒':' 已就绪'))});}
function drawEquipmentAim(){let a=equipmentAim;if(!a||!player)return;if(a.ward)return drawTrinketAim(a);let p=C.itemParams[a.id],range=p.range||p.radius||p.projectile_range||300;ctx.strokeStyle='#efcf85aa';ctx.lineWidth=3/view.scale;ctx.beginPath();ctx.arc(player.x,player.y,range,0,TAU);ctx.stroke();if(a.dragged){ctx.beginPath();ctx.moveTo(player.x,player.y);ctx.lineTo(a.point.x,a.point.y);ctx.stroke();ctx.beginPath();ctx.arc(a.point.x,a.point.y,35,0,TAU);ctx.stroke();}}

function toggleShop(){if(state!=='playing')return;$('shop').classList.toggle('hidden');renderShop()}
let shopUndo=[],shopOwnedSignature='';
function copyShopState(v,seen=new Map()){if(!v||typeof v!=='object'||v.type&&v.id!=null)return v;if(seen.has(v))return seen.get(v);let out=Array.isArray(v)?[]:{};seen.set(v,out);for(let[k,x]of Object.entries(v))out[k]=copyShopState(x,seen);return out}
function invalidateShopUndo(){shopUndo=[];if($('undoPurchase'))$('undoPurchase').disabled=true}
function invalidatesShopUndo(e){return player&&(e.sourceId===player.id||e.type==='DamageApplied'&&e.targetId===player.id)&&['AbilityCastStarted','AbilityCommitted','DamageApplied'].includes(e.type)&&!(e.type==='DamageApplied'&&!(e.amount>0||e.absorbed>0))}
function checkShopUndo(){let last=shopUndo.at(-1);if(last&&(!canShop()||last.player!==player||last.after!==player.items.join('|')||mechanics.core.happened(e=>e.id>last.eventId&&invalidatesShopUndo(e))))invalidateShopUndo();return shopUndo.length>0}
function undoPurchase(){if(!checkShopUndo()){toast('当前购买已无法撤回');return false}let entry=shopUndo.pop();player.items=entry.items.slice();player.gold+=entry.refund;player.itemState=copyShopState(entry.itemState);if(player.runeState){player.runeState.jackStacks=entry.jackStacks;player.runeState.jackAdaptive=entry.jackAdaptive}player.shields=entry.shields.filter(x=>x.until>time).map(x=>({...x}));sellIndex=null;recalc(player);itemEffects.cleanup(player);lastInventory=null;shopBuilt=false;updateHUD();renderShop();toast('已撤回购买 '+entry.name);return true}
function renderOwnedShop(){checkShopUndo();let key=player.items.join('|')+':'+canShop()+':'+detailItem;if(key!==shopOwnedSignature){shopOwnedSignature=key;$('shopOwnedSlots').innerHTML=Array.from({length:ItemSystem.slotCap?.(player)??6},(_,i)=>{let it=ItemSystem.get(player.items[i]);return it?'<button data-shop-sell="'+i+'" title="查看 '+escapeConfigText(it.name)+'" aria-label="查看 '+escapeConfigText(it.name)+'">'+itemIcon(it)+'<span>'+escapeConfigText(it.name)+'</span><small>售出 ◈ '+Math.floor(it.cost*(it.sellRatio??.7))+'</small></button>':'<div class="shop-owned-empty">空装备栏</div>'}).join('');document.querySelectorAll('[data-shop-sell]').forEach(b=>{let i=Number(b.dataset.shopSell);b.classList.toggle('selected',detailItem===player.items[i]);b.onclick=()=>{detailItem=player.items[i];sellIndex=null;renderShop()}})}$('undoPurchase').disabled=!shopUndo.length;$('undoPurchase').onclick=undoPurchase;$('undoHint').textContent=shopUndo.length?'可撤回最近购买；使用技能、造成/受到伤害或离开购买范围后失效':'暂无可撤回的购买'}
function buy(id){if(!trainingActive()&&runeEffects?.canBuy(player,ItemSystem.get(id))===false){toast('符文限制：目前无法购买该物品');return false}checkShopUndo();let before={player,items:player.items.slice(),itemState:copyShopState(player.itemState),shields:(player.shields||[]).map(x=>({...x})),jackStacks:player.runeState?.jackStacks,jackAdaptive:player.runeState?.jackAdaptive},goldBefore=player.gold;let result=ItemSystem.buy(player,id,{canShop:canShop(),time,recalc});if(!result.ok){toast(result.reason);return false}runeEffects?.onPurchase?.(player,result.item);shopUndo.push({...before,after:player.items.join('|'),refund:goldBefore-player.gold,name:result.item.name,eventId:mechanics.core.history().at(-1)?.id||0});if(shopUndo.length>20)shopUndo.shift();itemEffects.cleanup(player);shopBuilt=false;lastInventory=null;updateHUD();renderShop();toast('已购买 '+result.item.name);beep(800,.1);return true}
// V19 装备预约：返回预约大件的购买计划。整件买得起就买整件，否则推荐当前买得起、价值最高的缺失组件。
function reservePlan(u,id=u?.reservedItem){let it=id&&ItemSystem.get(id);if(!it)return null;if(u.items.includes(id))return{item:it,done:true,missing:[],next:null};
 let used=new Set,missing=[];const own=part=>{let n=u.items.findIndex((x,i)=>!used.has(i)&&x===part);if(n>=0){used.add(n);return true}return false};
 const walk=(part,depth)=>{if(own(part))return;let c=ItemSystem.get(part);missing.push({id:part,depth});for(let p of c?.components||[])walk(p,depth+1)};for(let p of it.components||[])walk(p,1);
 let ctx={canShop:true,time},full=ItemSystem.validatePurchase(u,id,ctx),quote=ItemSystem.quote(u,id),value=it.cost-quote.cost;
 let next=full.ok?{id,cost:quote.cost}:null;if(!next){let best=null;for(let m of missing){let q=ItemSystem.quote(u,m.id),ok=ItemSystem.validatePurchase(u,m.id,ctx).ok;if(ok&&(!best||q.cost>best.cost))best={id:m.id,cost:q.cost}}next=best}
 let direct=missing.filter(m=>m.depth===1);return{item:it,done:false,missing,direct,next,remaining:quote.cost,progress:value/it.cost}}
let reserveSignature='',quickKey='';
// 先确定唯一的合成目标，再看余额。金币不足时存钱，不能用下一件装备的小件补空位。
function quickGoal(u){
 const reserved=u.reservedItem&&ItemSystem.get(u.reservedItem);
 if(reserved&&!reserved.shopHidden&&!u.items.includes(reserved.id))return reserved;
 // 试算只忽略金币限制，保留装备唯一组、栏位、模式和符文限制。未改动真实余额。
 const funded=Object.create(u,{gold:{value:Number.MAX_SAFE_INTEGER}});
 for(const id of ItemSystem.recommended(u.hero)||[]){
  const it=ItemSystem.get(id);
  if(!it||it.shopHidden||u.items.includes(id)||runeEffects?.canBuy(u,it)===false)continue;
  if(ItemSystem.validatePurchase(funded,id,{canShop:true,time}).ok)return it
 }
 return null
}
function quickSuggestions(u){
 const goal=quickGoal(u);if(!goal||runeEffects?.canBuy(u,goal)===false)return [];
 const plan=reservePlan(u,goal.id);
 if(!plan?.next)return [];
 const offer=(item,cost)=>({id:item.id,item,cost,reserved:goal.id===u.reservedItem,goal:goal.name});
 // 能补差价时只展示成装。能买中级件时跳过它下面的低级件。
 if(plan.next.id===goal.id)return [offer(goal,plan.next.cost)];
 const choices=[],seen=new Set();
 let skipBelow=Infinity;
 for(const {id,depth} of plan.missing){
  if(depth>skipBelow)continue;
  skipBelow=Infinity;
  if(seen.has(id)){skipBelow=depth;continue}
  const item=ItemSystem.get(id);
  if(!item||item.shopHidden||runeEffects?.canBuy(u,item)===false)continue;
  const check=ItemSystem.validatePurchase(u,id,{canShop:true,time});
  if(!check.ok)continue;
  seen.add(id);skipBelow=depth;
  choices.push({...offer(item,check.cost),upgrade:check.used.length>0})
 }
 // 先合并背包里的散件，避免攒满六格。两条快捷购买都只来自这一件的配方。
 return choices.sort((a,b)=>Number(b.upgrade)-Number(a.upgrade)||b.item.cost-a.item.cost||b.cost-a.cost).slice(0,2)
}
function renderReserve(){
 const box=$('reservePanel');if(!box||!player)return;
 if(player.reservedItem&&player.items.includes(player.reservedItem)){toast('预约装备已合成：'+ItemSystem.get(player.reservedItem).name);player.reservedItem=null}
 const shop=canShop(),target=player.reservedItem&&ItemSystem.get(player.reservedItem);
 const key=[player.hero,player.items.join(','),Math.floor(player.gold),player.level,shop,player.reservedItem,Math.floor(time/5)].join('|');
 if(quickKey===key&&reserveSignature)return;quickKey=key;
 const picks=quickSuggestions(player),sig=[player.hero,target?.id,shop,...picks.map(p=>p.goal+':'+p.id+':'+p.cost)].join('|');
 if(sig===reserveSignature)return;reserveSignature=sig;
 box.classList.toggle('hidden',!picks.length);
 box.innerHTML=picks.map(p=>'<button class="quickGear" data-reserve-buy="'+p.id+'" title="'+(p.reserved?'已预约 · ':'推荐 · ')+p.goal+'"><div>'+itemIcon(p.item)+'<small>'+(p.reserved?'约':'荐')+'</small></div><strong>'+escapeConfigText(p.item.name)+'</strong><span>'+p.cost+'</span></button>').join('');
 const shopLabel=$('shopBtn')?.querySelector?.('small');if(shopLabel)shopLabel.textContent=target?'已预约':'商店 P';
 box.querySelectorAll?.('[data-reserve-buy]')?.forEach(b=>b.onclick=e=>{
  e.stopPropagation();const id=b.dataset.reserveBuy;
  if(!canShop()){detailItem=id;sellIndex=null;$('shop').classList.remove('hidden');renderShop();toast('回泉水后可购买');return}
  if(buy(id)){reserveSignature='';renderReserve()}
 });

}
function energyCostOf(u,i){let c=C.heroParams[u.hero]?.['QWER'[i]]?.energy_cost;if(Array.isArray(c))c=c[Math.min(c.length,Math.max(1,u.skillRanks?.[i]||1))-1];return Number.isFinite(c)?c:0}
function sell(i){if(i>=player.items.length)return false;sellIndex=null;detailItem=player.items[i];$('shop').classList.remove('hidden');renderShop();return true}
function confirmSell(i){if(Number.isInteger(i))sellIndex=i;if(sellIndex===null)return;let result=ItemSystem.sell(player,sellIndex,{canShop:canShop(),time,recalc});sellIndex=null;if(!result.ok){toast(result.reason);return false}itemEffects.cleanup(player);lastInventory=null;shopBuilt=false;updateHUD();renderShop();invalidateShopUndo();toast('已出售 '+result.item.name+' · +'+result.refund+' 金币');beep(470,.1);return true}
function itemIcon(it){return it?.iconUrl?'<img class="item-icon" src="'+escapeConfigText(it.iconUrl)+'" alt="'+escapeConfigText(it.name)+'" loading="lazy" decoding="async">':it?.icon||''}
let catalog139Signature='',details139Signature='',tree139=new Map;
// 定位标签仅参与展示，保留原有的分类、装备数值和出装优先顺序。
const gearRoles={
 tank:'OVERLORDS_BLOODMAIL TITANIC_HYDRA SIEGE_MAUL BLOOD_FIST DORANS_SHIELD DORANS_HELM GUARDIANS_HORN',
 fighter:'bork trinity cleaver deathdance guardian SWORD_OF_THE_OCCULT SERYLDAS_GRUDGE ECLIPSE SPEAR_OF_SHOJIN RAVENOUS_HYDRA CHOCO_ICE DIMENSION_BLADE SOVEREIGN_CROWN STARFALL_VERDICT VERDICT_SCIMITAR RENDING_SICKLE DRAGON_EDGE BEAST_SABER STORM_EDGE SIEGE_MAUL RECOIL_ARC BLOOD_FIST OVERLORDS_BLOODMAIL TITANIC_HYDRA STRIDEBREAKER MERCURIAL_SCIMITAR ENDLESS_HUNGER MAW_OF_MALMORTIUS SUNDERED_SKY BASTIONBREAKER EXPERIMENTAL_HEXPLATE HEXTECH_GUNBLADE CHEMPUNK_CHAINSWORD WITS_END PROFANE_HYDRA MANAMUNE GHOSTWALKERS_SCIMITAR ATMAS_RECKONING ICEBORN_GAUNTLET SPIRIT_VISAGE frozen SEISMIC_GAUNTLET deadman riftmaker DORANS_BLADE DORANS_SHIELD GUARDIANS_HAMMER',
 marksman:'infinity bork blood mortal guardian phantom trinity KRAKEN_SLAYER THE_COLLECTOR NAVORI_FLICKERBLADE GUINSOOS_RAGEBLADE RUNAANS_HURRICANE LORD_DOMINIKS_REGARDS BLAZE_REPEATER GALE_LONGBOW PEACEKEEPER CHRONO_PISTOLS RECOIL_ARC STORMRAZOR MERCURIAL_SCIMITAR ESSENCE_REAVER YUN_TAL_WILDARROWS TERMINUS IMMORTAL_SHIELDBOW STATIKK_SHIV MANAMUNE HEXOPTICS_C44 WITS_END FIENDHUNTER_BOLTS RAPID_FIRECANNON NASHORS_TOOTH DORANS_BLADE DORANS_BOW CULL GUARDIANS_BLADE',
 mage:'HEXTECH_GUNBLADE GUINSOOS_RAGEBLADE DORANS_RING GUARDIANS_ORB',
 support:'LOCKET_OF_THE_IRON_SOLARI KNIGHTS_VOW ZEKES_CONVERGENCE PROTOPLASM_HARNESS BANDLEPIPES ABYSSAL_MASK WINTERS_APPROACH frozen RECOIL_PLATE DEFENSE_MATRIX NANO_RIFLE PSYCHIC_FONT SURGE_CODEX DAWNCORE IMPERIAL_MANDATE REDEMPTION MIKAELS_BLESSING WHISPERING_CIRCLET STAFF_OF_FLOWING_WATER SHURELYAS_BATTLESONG ARDENT_CENSER MOONSTONE_RENEWER ECHOES_OF_HELIA UMBRAL_GLAIVE rylai morello CRYPTBLOOM DORANS_RING GUARDIANS_ORB GUARDIANS_HORN',
 assassin:'youmuu cleaver SERYLDAS_GRUDGE THE_COLLECTOR ECLIPSE SWORD_OF_THE_OCCULT SHADEFANG DUSKVEIL_BLADE RENDING_SICKLE DRAGON_EDGE DIMENSION_BLADE EDGE_OF_NIGHT VOLTAIC_CYCLOSWORD PROFANE_HYDRA UMBRAL_GLAIVE HUBRIS SERPENTS_FANG GHOSTWALKERS_SCIMITAR HEXTECH_ROCKETBELT lich STORMSURGE SHADOWFLAME'
};
for(const [role,ids] of Object.entries(gearRoles))gearRoles[role]=new Set(ids.split(' '));
for(const d of C.items){
 if(d.category==='defense')gearRoles.tank.add(d.id);
 if(d.category==='magic'&&(!gearRoles.support.has(d.id)||d.stats.ap&&!d.stats.healShieldPower&&!d.stats.baseManaRegenPct))gearRoles.mage.add(d.id)
}
function changeShopCategory(id){
 shopCategory=id;detailItem=null;sellIndex=null;renderShop();$('shopItems').scrollTop=0;
 document.querySelector?.('#shopCategories .active')?.scrollIntoView?.({block:'nearest',inline:'nearest'})
}
function renderShop(){
 renderOwnedShop();const gold=Math.floor(player.gold),location=canShop();$('shopGold').textContent='◈ '+gold;$('shopHint').textContent=(location?'泉水商店 · 可以购买':'战斗中可浏览 · 回泉水或阵亡时购买')+' · '+player.items.length+'/6 件';
 const cats=[['all','全部'],['recommended','推荐'],['tank','坦克'],['fighter','战士'],['marksman','射手'],['mage','法师'],['support','辅助'],['assassin','刺客'],['physical','物理'],['magic','法术'],['defense','防御'],['boots','鞋子'],['BASIC','基础小件'],['EPIC','中级组件'],['LEGENDARY','成装'],['STARTER','出门装备'],['CONSUMABLE','消耗品']];
 const listKey=[player.hero,shopCategory,player.items.join(',')].join('|');
 if(listKey!==catalog139Signature){catalog139Signature=listKey;$('shopCategories').innerHTML='<label class="shop-select-label">装备分类<select id="shopCategorySelect">'+cats.map(([id,n])=>'<option value="'+id+'" '+(id===shopCategory?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+cats.map(([id,n])=>'<button data-category="'+id+'" class="'+(shopCategory===id?'active':'')+'">'+n+'</button>').join('');$('shopCategorySelect').onchange=e=>changeShopCategory(e.target.value);document.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>changeShopCategory(b.dataset.category));
 let rec=ItemSystem.recommended(player.hero),items=C.items.filter(it=>!it.shopHidden&&(shopCategory==='all'||shopCategory==='recommended'&&rec.includes(it.id)||gearRoles[shopCategory]?.has(it.id)||it.category===shopCategory||it.tier===shopCategory));
 if(shopCategory==='recommended')items.sort((a,b)=>rec.indexOf(a.id)-rec.indexOf(b.id));
 $('shopItems').innerHTML=items.map(it=>'<button class="item '+(player.items.includes(it.id)?'owned ':'')+'" data-detail="'+it.id+'"><span>'+itemIcon(it)+'</span><div><strong>'+it.name+'</strong><small>'+escapeConfigText(it.statText)+'</small><b class="item-price">◈ '+ItemSystem.quote(player,it.id).cost+'</b><em>'+(it.tier==='BOOTS_T3'?'任务升级':it.tier==='EPIC'?'中级组件':it.tier==='BASIC'?'基础小件':player.items.includes(it.id)?'已拥有':'')+'</em></div></button>').join('')||'<p>此分类暂无装备</p>';document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{detailItem=b.dataset.detail;sellIndex=null;renderShop()});}
 const it=ItemSystem.get(detailItem);let key=[detailItem,player.reservedItem,player.items.join(','),sellIndex,location,ItemSystem.bootsEligibility(player)].join('|');
 function tree(id,depth=0){let x=ItemSystem.get(id);if(!x||depth>5)return'';return'<li><button class="tree-node '+(player.items.includes(id)?'owned':'')+'" data-tree="'+id+'">'+itemIcon(x)+'<span>'+x.name+'<small>'+x.cost+' 金币'+(player.items.includes(id)?' · 已拥有':'')+'</small></span></button>'+(x.components?.length?'<ul>'+x.components.map(p=>tree(p,depth+1)).join('')+'</ul>':'')+'</li>'}
 if(key!==details139Signature){details139Signature=key;if(!it){$('itemDetails').innerHTML='<h3>装备详情</h3><p>点击装备，查看属性、被动及完整合成树。</p>';$('shopActionBar')&&($('shopActionBar').innerHTML='<span class="shop-action-empty">选择装备后在这里购买、预约或出售</span>');return}let owned=player.items.indexOf(it.id);if(!tree139.has(it.id))tree139.set(it.id,it.components||[]);let statRows=Object.entries(it.stats).filter(([,n])=>Number.isFinite(n)&&n!==0).map(([k,v])=>'<li>'+escapeConfigText(({attack:'攻击力',hp:'生命值',ap:'法强',mana:'法力',armor:'护甲',mr:'魔抗',speed:'移速',bonusAS:'攻速',crit:'暴击',abilityHaste:'技能急速',baseHpRegenPct:'基础生命回复',baseManaRegenPct:'基础法力回复',healShieldPower:'治疗与护盾强度',slowResistance:'减速抗性',movePct:'移速',magicPenFlat:'固定法穿',magicPenPct:'百分比法穿',tenacity:'韧性',omnivamp:'全能吸血',lifesteal:'生命偷取',armorPenPct:'护甲穿透',magicPenPct:'法术穿透',armorPenFlat:'穿甲',magicPenFlat:'法术穿透'})[k]||k)+' <b>+'+(['bonusAS','crit','lifesteal','tenacity','omnivamp','movePct','magicPenPct','armorPenPct','slowResistance','healShieldPower','baseHpRegenPct','baseManaRegenPct'].includes(k)?Number((v*100).toFixed(2))+'%':v)+'</b></li>').join('');
 $('itemDetails').innerHTML='<div class="detail-heading">'+itemIcon(it)+'<h3>'+it.name+'</h3></div><div id="armoryModel"></div><ul class="detail-stats">'+statRows+'</ul><h4>被动与主动</h4>'+(window.ItemPassivesV20?.html(it)||'<p>'+escapeConfigText(it.passive||'无额外被动')+'</p>')+'<p>总价 '+it.cost+' · 合成费用 '+Math.max(0,it.cost-(it.components||[]).reduce((n,id)=>n+ItemSystem.get(id).cost,0))+' · 出售 '+Math.floor(it.cost*(it.sellRatio??.7))+'</p>'+(it.tier==='BOOTS_T3'?'<p class="quest-note">'+(ItemSystem.bootsEligibility(player)?'升级资格已满足':'完成中路任务后，持有对应二级鞋方可升级。ARAM不开放此任务。')+'</p>':'')+'<h4>合成路径</h4><ul class="recipe-tree">'+tree(it.id)+'</ul>'+(it.buildsInto?.length?'<h4>可合成为</h4><div class="builds-into">'+it.buildsInto.map(id=>'<button data-tree="'+id+'">'+itemIcon(ItemSystem.get(id))+'<span>'+ItemSystem.get(id).name+'</span></button>').join('')+'</div>':'')+'<div class="purchase-sticky"><p id="price139"></p>'+(sellIndex!==null?'<button id="confirmSell">确认出售 ◈ '+Math.floor(it.cost*(it.sellRatio??.7))+'</button><button id="cancelSell">取消</button>':'<button id="purchaseItem">购买</button>'+(it.components?.length&&owned<0?'<button id="reserveItem" class="reserve-btn">'+(player.reservedItem===it.id?'已预约':'预约')+'</button>':'')+(owned>=0?'<button id="selectSell">出售</button>':''))+'</div>';
 window.showArmoryModel?.($('armoryModel'),it);
 {let bar=$('shopActionBar'),st=$('itemDetails').querySelector('.purchase-sticky');if(bar&&st&&bar.replaceChildren)bar.replaceChildren(st)}document.querySelectorAll('[data-tree]').forEach(b=>b.onclick=()=>{detailItem=b.dataset.tree;sellIndex=null;renderShop()});if(sellIndex!==null){$('confirmSell').onclick=confirmSell;$('cancelSell').onclick=()=>{sellIndex=null;renderShop()}}else{$('purchaseItem').onclick=()=>buy(it.id);if($('reserveItem')){$('reserveItem').title=player.reservedItem===it.id?'再次点击取消预约':'优先推荐合成所需装备';$('reserveItem').classList.toggle('isReserved',player.reservedItem===it.id)}if($('reserveItem'))$('reserveItem').onclick=()=>{player.reservedItem=player.reservedItem===it.id?null:it.id;toast(player.reservedItem?'已预约 '+it.name+' · 屏幕左侧可快速购买':'已取消预约');reserveSignature='';renderShop();renderReserve()};if(owned>=0)$('selectSell').onclick=()=>{if(!canShop()){toast('请在泉水或阵亡时出售装备');return}sellIndex=owned;renderShop()}}}
 document.querySelectorAll('[data-detail]').forEach(b=>{let x=ItemSystem.get(b.dataset.detail),q=ItemSystem.quote(player,x.id);b.classList.toggle('unaffordable',player.gold<q.cost);b.classList.toggle('selected',detailItem===x.id)});
 if(it){let q=ItemSystem.validatePurchase(player,it.id,{canShop:location});$('price139').textContent='需付 '+q.cost+' 金币 · 组件抵扣 '+q.discount+' · 持有 '+gold+(q.ok?'':' · '+q.reason);if(sellIndex===null){$('purchaseItem').disabled=!q.ok;$('purchaseItem').textContent=q.ok?(it.tier==='BOOTS_T3'?'升级鞋子':'购买 / 合成'):q.reason}}
}

// V20 小兵成长：攻击/生命/双抗按游戏时间（分钟）与双方全部英雄的平均等级成长（参数 C.minionGrowth）。
function minionStats(){let g=C.minionGrowth||{},min=time/60,heroes=units.filter(u=>u.type==='hero'&&!u.spiritOwner&&!u.clone&&!u.tentacle),lv=heroes.length?heroes.reduce((a,u)=>a+(u.level||1),0)/heroes.length:1,L=Math.max(0,lv-1);
 return{hp:C.minion.hp+(g.hp_per_min??20)*min+(g.hp_per_level??25)*L,attack:C.minion.attack+(g.ad_per_min??1.5)*min+(g.ad_per_level??2)*L,armor:C.minion.armor+(g.armor_per_min??.5)*min+(g.armor_per_level??1.2)*L,mr:(C.minion.mr??15)+(g.mr_per_min??.5)*min+(g.mr_per_level??1)*L,avgLevel:lv,minutes:min}}
function spawnWave(){if(trainingActive()&&!training.waves)return;if(GameModes.isARAM()){spawnARAMWave();return}let n=Math.floor(time/C.waveInterval);if(n<=wave)return;wave=n;let ms=minionStats();for(let team=0;team<2;team++)for(let lane=0;lane<paths.length;lane++){let destroyed=structures().filter(u=>u.type==='inhibitor'&&u.team===1-team&&!alive(u)),supers=destroyed.length===3?2:destroyed.some(v=>v.lane===lane)?1:0;for(let i=0;i<C.minionWaveCount+supers;i++){let p=waveSpawnPoint(lane,team,i),superMinion=i>=C.minionWaveCount,hp=ms.hp*(superMinion?3:1);units.push({id:++uid,type:'minion',team,lane,...p,hp,maxHp:hp,armor:ms.armor*(superMinion?2:1),mr:ms.mr*(superMinion?2:1),attack:ms.attack*(superMinion?3:1),speed:C.minion.speed,range:i>=3&&!superMinion?210:65,interval:i>=3?1.2:1,attackCd:0,gold:superMinion?120:C.minion.gold,waypoint:trainingActive()?2:team===0?1:paths[lane].length-2,angle:0,superMinion,radius:superMinion?37.5:30,visualScale:C.minionVisualScale*(superMinion?1.25:1)})}}if(wave>0&&wave%3===0)toast('新一波兵线已出发')}
let buildingCollisionCount=-1,buildingColliders=[],buildingGrid=new Map,navStructureRevision=0;const NO_BUILDING=[];function buildingCollision(x,y,r,ghost=false){if(buildingCollisionCount!==units.length){buildingCollisionCount=units.length;buildingColliders=units.filter(u=>u.type==='tower'||u.type==='nexus'||(!GameModes.isARAM()&&u.type==='inhibitor'));buildingGrid.clear();/* 按 400 码分格登记，只和附近的建筑比较；每座建筑多登记 100 码余量 */for(const u of buildingColliders){let R=(u.collisionRadius||u.radius||40)+100;for(let i=Math.floor((u.x-R)/400);i<=Math.floor((u.x+R)/400);i++)for(let j=Math.floor((u.y-R)/400);j<=Math.floor((u.y+R)/400);j++){let k=i*4096+j,list=buildingGrid.get(k);list?list.push(u):buildingGrid.set(k,[u])}}}const near=r<=100?buildingGrid.get(Math.floor(x/400)*4096+Math.floor(y/400))||NO_BUILDING:buildingColliders;for(let i=0;i<near.length;i++){const u=near[i],R=(u.collisionRadius||u.radius||40)+r,dx=u.x-x,dy=u.y-y;if(dx*dx+dy*dy<R*R&&!(ghost&&u.type!=='tower')&&alive(u))return true}return false}/* ghost：位移技能途中，水晶不算障碍 */function blocked(x,y,r=20,ghost=false){if(GameModes.blocked(x,y,r))return true;if(x<r||y<r||x>C.world-r||y>C.world-r)return true;const walls=C.map.queryWalls(x,y,r);for(let i=0;i<walls.length;i++)if(C.map.wallContains(walls[i],x,y,r))return true;return buildingCollision(x,y,r,ghost)}
function directPath(a,b,r=20){let d=dist(a,b),n=Math.ceil(d/Math.max(8,Math.min(20,r)));for(let i=1;i<=n;i++)if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,r))return false;return true}
const navCellCaches=new WeakMap;
function navCellBlocked(x,y,size,r=24){let map=C.map,c=navCellCaches.get(map);if(!c||c.revision!==map.revision||c.walls!==map.walls||c.structures!==navStructureRevision){c={revision:map.revision,walls:map.walls,structures:navStructureRevision,cells:new Map};navCellCaches.set(map,c)}let key=((r*4096+size)*4096+y)*4096+x,v=c.cells.get(key);if(v===undefined){v=blocked((x+.5)*size,(y+.5)*size,r);c.cells.set(key,v)}return v}
function navHeapPush(a,v){a.push(v);let i=a.length-1;while(i){let p=(i-1)>>1;if(a[p].f<=v.f)break;a[i]=a[p];i=p}a[i]=v}
function navHeapPop(a){let result=a[0],last=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1].f<a[j].f)j++;if(last.f<=a[j].f)break;a[i]=a[j];i=j}a[i]=last}return result}
// V18：英雄 AI 寻路结果按「起点格→终点格」缓存 1.5 秒；地形或建筑碰撞变化时整体失效。
const routeCache=new Map;let routeCacheKey='';
function findPath(u,p){let rev=C.map.revision+':'+navStructureRevision;if(rev!==routeCacheKey){routeCache.clear();routeCacheKey=rev}let k=Math.floor(u.x/100)+','+Math.floor(u.y/100)+'>'+Math.floor(p.x/100)+','+Math.floor(p.y/100)+':'+(u.radius||30),hit=routeCache.get(k);if(hit&&time-hit.at<1.5&&(!hit.route.length||directPath(u,hit.route[0],u.radius||30)))return hit.route.map(q=>({x:q.x,y:q.y}));let route=findMinionPath(u,p);if(routeCache.size>400)routeCache.clear();routeCache.set(k,{at:time,route:route.map(q=>({x:q.x,y:q.y}))});return route}

// Minion routes validate full swept edges, not only grid centers. Reuse a route
// until its target/terrain changes; waves do not run A* on every simulation tick.
function minionLegalPoint(p,r,toward=p,max=600){
 if(!blocked(p.x,p.y,r))return{x:p.x,y:p.y};let angle=Math.atan2(toward.y-p.y,toward.x-p.x);
 for(let radius=16;radius<=max;radius+=16)for(let i=0;i<32;i++){let a=angle+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/16,q={x:p.x+Math.cos(a)*radius,y:p.y+Math.sin(a)*radius};if(!blocked(q.x,q.y,r))return q}return null;
}
const minionPathCache=new Map,navEdgeCache=new Map;let navEdgeStamp='';function navEdgeOpen(a,b,from,to,r){let stamp=C.map.id+':'+C.map.revision+':'+navStructureRevision;if(stamp!==navEdgeStamp){navEdgeStamp=stamp;navEdgeCache.clear()}let key=(a<b?a+'-'+b:b+'-'+a)+':'+r,v=navEdgeCache.get(key);if(v===undefined){v=directPath(from,to,r);if(navEdgeCache.size>400000)navEdgeCache.clear();navEdgeCache.set(key,v)}return v}function findMinionPath(u,p){let r=u.radius||30,ck=Math.floor(u.x/100)+':'+Math.floor(u.y/100)+':'+Math.round(p.x/20)+':'+Math.round(p.y/20)+':'+r+':'+C.map.revision+':'+navStructureRevision+':'+C.map.id,hit=minionPathCache.get(ck);if(hit&&time-hit.at<6&&hit.at<=time){let first=hit.route[0];if(!first||directPath(u,first,r))return hit.route.slice()}let route=findMinionPathRaw(u,p);if(minionPathCache.size>300)minionPathCache.clear();minionPathCache.set(ck,{at:time,route:route.slice()});return route}
function findMinionPathRaw(u,p){
 let r=u.radius||30,goal=minionLegalPoint(p,r,u);if(!goal)return[];if(directPath(u,goal,r))return[goal];
 const size=100,n=Math.ceil(C.world/size),key=(x,y)=>y*n+x,cell=q=>[clamp(Math.floor(q.x/size),0,n-1),clamp(Math.floor(q.y/size),0,n-1)],start=cell(u),target=cell(goal),startKey=key(...start),open=[{x:start[0],y:start[1],g:0,f:0}],best=new Map([[startKey,0]]),came=new Map;let end=null;
 for(let tries=0;open.length&&tries<30000;tries++){
  let cur=navHeapPop(open),k=key(cur.x,cur.y);if(cur.g!==best.get(k))continue;let from=k===startKey?u:{x:(cur.x+.5)*size,y:(cur.y+.5)*size};
  if(dist(from,goal)<=size*1.5&&directPath(from,goal,r)){end=cur;break}
  for(let [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   let x=cur.x+dx,y=cur.y+dy,next=key(x,y),g=cur.g+(dx&&dy?Math.SQRT2:1);if(x<0||y<0||x>=n||y>=n||g>=(best.get(next)??Infinity)||navCellBlocked(x,y,size,r))continue;
   let to={x:(x+.5)*size,y:(y+.5)*size};if(!(k===startKey?directPath(from,to,r):navEdgeOpen(k,next,from,to,r)))continue;best.set(next,g);came.set(next,cur);navHeapPush(open,{x,y,g,f:g+Math.hypot(x-target[0],y-target[1])});
  }
 }
 if(!end)return[];let route=[goal];while(end&&key(end.x,end.y)!==startKey){route.unshift({x:(end.x+.5)*size,y:(end.y+.5)*size});end=came.get(key(end.x,end.y))}return route;
}
// 已确认 A→航点 畅通后，只要单位仍在这条线段上（未被推离），剩余线段必然畅通，无需每步重新采样。
function navSegmentClear(u,w,r){let c=u.navClear;if(c&&c.w===w&&c.r===r){let ax=w.x-c.x,ay=w.y-c.y,bx=u.x-c.x,by=u.y-c.y,L=ax*ax+ay*ay,t=L>0?(ax*bx+ay*by)/L:0;if(t>=-1e-6&&t<=1+1e-6&&Math.abs(ax*by-ay*bx)<=.5*Math.sqrt(L))return true}let ok=directPath(u,w,r);u.navClear=ok?{w,r,x:u.x,y:u.y}:null;return ok}
function minionDestination(u,p){
 let r=u.radius||(u.type==='hero'?22:30);if(blocked(u.x,u.y,r)){let recovered=minionLegalPoint(u,r,p);if(!recovered)return null;u.x=recovered.x;u.y=recovered.y;u.navKey=null;mechanics.core.spatial.update(u)}
 let cell=u.type==='minion'?20:100,key=Math.floor(p.x/cell)+':'+Math.floor(p.y/cell)+':'+r+':'+C.map.revision+':'+navStructureRevision;
 if(u.navKey!==key||u.navMapId!==C.map.id||u.navWalls!==C.map.walls||u.navPath?.length&&!navSegmentClear(u,u.navPath[0],r)||!u.navPath?.length&&dist(p,u.navRequested||p)>16||!u.navPath?.length&&dist(u,u.navGoal||p)>4&&time>(u.navAt??-Infinity)+1){
  u.navRequested={x:p.x,y:p.y};u.navWalls=C.map.walls;u.navGoal=minionLegalPoint(p,r,u);u.navPath=u.navGoal?findMinionPath(u,u.navGoal):[];u.navKey=key;u.navMapId=C.map.id;u.navAt=time;
 }
 while(u.navPath?.length&&dist(u,u.navPath[0])<4)u.navPath.shift();return u.navPath?.[0]||(u.navGoal&&dist(u,u.navGoal)<4?u.navGoal:null);
}

// 只计算步行。先合并技能、加速和最强减速，再按地图比例进行一次分段修正。
function walkSpeed(u,mult=1){
 const hero=u.type==='hero';
 if(hero){
  mult*=mechanics.heroHooks[u.hero]?.moveScale?.(u)??1;if(u.hero==='dio'&&u.dioState?.q)mult*=C.heroParams.dio.Q.move_speed_multiplier_pct;
  if(!['zero','yasuo','ashe'].includes(u.hero))mult*=C.heroMovementMultiplier
 }
 const haste=u.boost>0?1+(u.boostAmount||.3)*(u.runeState?.selected?.includes('Celerity')?1.07:1):1;
 const slow=u.slow>0?clamp(1-(u.slowAmount??.4),hero?0:.05,1):1;
 const raw=(u.speed||0)*mult*haste;
 if(!hero||!C.lolFeelV21?.softSpeed)return raw*slow;
 // 100% 减速依旧有步行下限。定身等禁移由 canMove 单独处理。
 return raw>0?C.lolFeelV21.softSpeed(Math.max(Number.EPSILON,raw*slow)):0
}
function move(u,p,dt,mult=1){if(mechanics.temporal?.isFrozen(u)||mechanics.heroHooks[u.hero]?.canMove?.(u)===false)return;if(mechanics.planted?.(u,time))return;/* 普攻站定 */if(u.type==='hero'&&!u.pendingAttack&&u.attackRecovery>0)mechanics.attackReset(u,'backswing');if(u.v11State?.boost||u.v11State?.callUntil>time||u.displacement||u.championState?.alpha||u.hero==='genji'&&u.genjiState?.deflectUntil>time&&!C.heroParams.genji.W.can_move)return;if(u.summonerChannel){summoners.cancel(u,'move');return}if(!Number.isFinite(p?.x)||!Number.isFinite(p?.y)||!mechanics.core.canMove(u)||u.type==='hero'&&(u.pendingAttack&&!u.pendingAttack.rapid||u.attackRecovery>0||((u.castWindup>0||u.castRecovery>0)&&!mechanics.heroHooks[u.hero]?.moveWhileCasting?.(u)/* 只有端游允许边走边放的技能（诺手 Q） */)))return;if(u.type==='hero'&&blocked(u.x,u.y,u.radius||22))mechanics.core.settle(u);/* 万一脚下在墙里（例如水晶复活压住人），推摇杆也能走出来 */let destination=p;if(u.type==='minion'||['hero','monster'].includes(u.type)&&!(u.player&&(joystick.x||joystick.y||keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown))){// V19：英雄近距离且直线无遮挡时直接走，不经过按格子缓存的寻路（同格换点会被误判为已到达而原地等待约1秒）。
 if(u.type==='hero'&&dist(u,p)<700&&!blocked(p.x,p.y,u.radius||22)&&directPath(u,p,u.radius||22)){u.navKey=null;u.navPath=null}else{destination=minionDestination(u,p);if(!destination)return false}}
 if(mechanics.core.solids.size&&!(u.player&&(joystick.x||joystick.y||keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown)))destination=mechanics.core.around(u,destination);/* 绕开敌方的火炬树桩 */
 let dx=destination.x-u.x,dy=destination.y-u.y,d=Math.hypot(dx,dy);if(d<3)return u.type==='minion'?dist(u,u.navGoal||p)<4:true;const speed=walkSpeed(u,mult);const step=Math.min(d,speed*dt),nx=u.x+dx/d*step,ny=u.y+dy/d*step,r=u.radius||(u.type==='hero'?22:12);if(!blocked(nx,u.y,r))u.x=nx;if(!blocked(u.x,ny,r))u.y=ny;mechanics.core.spatial.update(u);u.lastMove=time;if(!(u.anvilState?.block&&time<=u.anvilState.block.until))u.angle=u.v11State?.laser?.angle??Math.atan2(dy,dx);return dist(u,u.type==='minion'?(u.navGoal||p):p)<step+4;
}

// 亚索风墙：位置与碰撞相同，出现时迅速展开，最后 0.4 秒淡出
function drawWindWall(w){let left=w.until-time;if(!w.travel||!(left>0))return;let t=w.travel,age=t.duration-left,open=Math.min(1,.35+age/.12*.65),x=(w.a.x+w.b.x)/2,y=(w.a.y+w.b.y)/2,half=t.half*open;
 ctx.save();ctx.translate(x,y);ctx.rotate(t.angle);ctx.globalAlpha=Math.min(1,left/.4);ctx.lineCap='round';ctx.shadowColor='#b4f6ff';ctx.shadowBlur=15;ctx.strokeStyle='#b4f6ffaa';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(0,-half);ctx.lineTo(0,half);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#f2feff';ctx.lineWidth=3;
 for(let k=0;k<3;k++){ctx.beginPath();for(let n=0;n<=16;n++){let v=n/16*2-1,wave=Math.sin(v*5+time*9+k*2.1)*7*(1-v*v*.6);n?ctx.lineTo(wave-k*7,v*half):ctx.moveTo(wave-k*7,v*half)}ctx.globalAlpha=Math.min(1,left/.4)*(.85-k*.25);ctx.stroke()}ctx.restore()}
function followLane(u,dt){let path=paths[u.lane];if(u.type==='minion'){let idx=u.waypoint;if(idx<0||idx>=path.length)return;if(move(u,path[idx],dt))u.waypoint+=u.team===0?1:-1}else{let closest=0,bd=Infinity;for(let i=0;i<=40;i++){let p=laneSamples[u.lane][i],d=dist(u,p);if(d<bd){bd=d;closest=i/40}}let p=pointAt(path,clamp(closest+(u.team===0?.06:-.06),0,1));move(u,p,dt)}}
// V20 人机施法条件：符合各英雄的资源、连招与斩杀逻辑（返回 false 表示这一刻不该放这个技能）。
// 人机操作逻辑（预判、躲技能、走 A、连招）在 bot-ai-v21.js；这里只负责接线、分路和防御塔判断。
let botAI=null,mechanicsEnv;const botRank=u=>u.team===1||window.RiftNet?.equalBots?aiLevel():Math.max(5,aiLevel());
function installBots(){botAI=window.createBotAI(mechanics,{walkSpeed,units:()=>units,shots:()=>shots,time:()=>time,rand,rank:botRank,aram:()=>GameModes.isARAM(),cast:(u,i,p)=>mechanics.fresh(u,p?.type?p:p?.target)?false:cast(u,i,p),attack,move,blocked,canTarget:canBeTarget,sees:visibleTo,get summoners(){return summoners},base:u=>C.map.fountains[u.team],towerAt:(u,p)=>{let tw=botTowerAt(u,p,10);return tw&&!botTowerSupported(u,tw)?tw:null},retreat:botRetreatPoint})}
// 逃离方向：先跑向最近的己方防御塔，已经在塔下就继续往基地退。
function botRetreatPoint(u){let b=C.map.fountains[u.team],home=dist(u,b),tw=units.filter(v=>v.type==='tower'&&v.team===u.team&&alive(v)&&dist(v,b)<home-150).sort((p,q)=>dist(u,p)-dist(u,q))[0];if(!tw)return b;let k=120/(dist(tw,b)||1);return{x:tw.x+(b.x-tw.x)*k,y:tw.y+(b.y-tw.y)*k}}
function botSkill(u,t,dt){return botAI.skills(u,t,dt)}
// V19 AI 防御塔判断：只有能击杀目标且扛得住塔伤时才越塔；否则不进塔、不追塔下的敌人，停在塔射程外的安全点。
// 真正的兵线小兵：排除俄洛伊触手、灵魂、分身、召唤物等同样标成 minion 类型的单位。
function isLaneMinion(v){return v.type==='minion'&&!v.tentacle&&!v.spiritOwner&&!v.summoned&&!v.clone&&!v.owner}
function botTowerAt(u,p,margin=0){return structures().find(v=>v.type==='tower'&&v.team!==u.team&&alive(v)&&dist(v,p)<v.range+(p.radius||0)+margin)}
function botTowerSupported(u,tw){return units.some(v=>isLaneMinion(v)&&v.team===u.team&&alive(v)&&dist(v,tw)<tw.range-20)&&tw.aggro!==u}
function botBurst(u,t){let total=0;for(let i=0;i<4;i++){if(!u.skillRanks?.[i]||mechanics.abilityCooldownRemaining(u,i)>0)continue;try{let v=mechanics.raw(u,i,t);if(Number.isFinite(v)&&v>0)total+=v}catch{}}let as=mechanics.effectiveAS?.(u)||u.attackSpeed||.7;return total+u.attack*as*2.5*(mechanics.v22?.HERO[mechanics.v22.wielder(u)]?.aaScale?.(u)??1)}
function botCanDive(u,t,tw){if(!tw||!alive(t)||t.type!=='hero')return false;if(u.aiDive?.id===t.id)return true;let allies=heroList().filter(v=>v.team===u.team&&alive(v)&&dist(v,t)<900&&v.hp>v.maxHp*.4),dmg=allies.reduce((n,v)=>n+botBurst(v,t)*(v===u?1:.6),0)*.7,hpT=t.hp+(t.shield||0);
 // 在塔下停留时间 = 进入射程后走到攻击距离 + 约1.5秒击杀 + 走出射程；按塔的递增伤害（每发+50%，单发上限850）估算承受的总伤害。
 let speed=Math.max(1,walkSpeed(u)),travel=botPathInside(u,t,tw,attackRange(u)*.8),stay=2*travel/speed+1.5,shots=1+Math.ceil(stay/(tw.interval||1.1));
 let armor=Math.max(0,(u.armor||0)*(1-(tw.armorPenPct||0))),mult=100/(100+armor),base=tw.attack||C.tower.attack,heat=tw.towerRamp||0,towerHit=0;for(let k=0;k<shots;k++)towerHit+=base*(1+C.tower.heroRampPct*Math.min(C.tower.maxHeat,heat+k))*mult;if(allies.length>=2)towerHit/=1.6;
 let ok=dmg>=hpT*1.1&&u.hp-towerHit>u.maxHp*.25;if(ok)u.aiDive={id:t.id,until:time+stay+1};return ok}
// 从 u 沿直线走到目标攻击距离处，这段路有多长落在塔的射程内。
function botPathInside(u,t,tw,stop){let d=dist(u,t),end=Math.max(0,d-stop),n=Math.max(4,Math.ceil(end/40)),inside=0,step=end/n;for(let k=1;k<=n;k++){let x=u.x+(t.x-u.x)/(d||1)*k*step,y=u.y+(t.y-u.y)/(d||1)*k*step;if(Math.hypot(x-tw.x,y-tw.y)<tw.range)inside+=step}return inside}
// V19 塔外等待点：每个 AI 按队内序号分配不同的横向位置（沿路宽错开），远程靠后、近战靠前；
// 等待期间每 1.5～3 秒在自己的点附近换位置走动，不原地挂机。身后有己方兵线时去与兵线会合。
function botSafeSpot(u,tw){let b=base[u.team],dx=b.x-tw.x,dy=b.y-tw.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,px=-uy,py=ux,r=u.radius||22;
 let mates=heroList().filter(v=>v.team===u.team&&!v.player&&alive(v)).sort((a,b)=>a.id-b.id),n=Math.max(1,mates.length),slot=Math.max(0,mates.indexOf(u));
 let laneHalf=GameModes.isARAM()?Math.max(60,C.aram.bridge_width/2-r-200):260,spacing=Math.min(220,2*laneHalf/Math.max(1,n-1)),lateral=n>1?(slot-(n-1)/2)*spacing:0;
 let ranged=!mechanics.isMelee(u),depth=tw.range+r+(ranged?260:120)+(slot%2)*90;
 let wave=units.filter(v=>isLaneMinion(v)&&v.team===u.team&&alive(v)&&dist(v,tw)>tw.range+60&&dist(v,tw)<tw.range+1400).sort((a,b)=>dist(a,tw)-dist(b,tw))[0];
 let along=wave?Math.max(depth,(wave.x-tw.x)*ux+(wave.y-tw.y)*uy):depth,anchor={x:tw.x+ux*along+px*lateral,y:tw.y+uy*along+py*lateral};
 let idle=u.aiIdle;if(!idle||idle.tower!==tw.id||time>=idle.until||Math.hypot(u.x-idle.x,u.y-idle.y)<30||Math.hypot(idle.ax-anchor.x,idle.ay-anchor.y)>250){let side=(rand()*2-1)*Math.min(150,spacing*.5+50),fwd=(rand()*2-1)*90;idle=u.aiIdle={tower:tw.id,ax:anchor.x,ay:anchor.y,x:anchor.x+px*side+ux*fwd,y:anchor.y+py*side+uy*fwd,until:time+1.5+rand()*1.5}}
 let p={x:idle.x,y:idle.y},minAlong=tw.range+r+60,cur=(p.x-tw.x)*ux+(p.y-tw.y)*uy,off=(p.x-tw.x)*px+(p.y-tw.y)*py;if(Math.hypot(cur,off)<minAlong){let need=Math.sqrt(Math.max(0,minAlong*minAlong-off*off));p={x:tw.x+ux*need+px*off,y:tw.y+uy*need+py*off}}
 if(blocked(p.x,p.y,r)){let o=(p.x-tw.x)*px+(p.y-tw.y)*py,c={x:p.x-px*o,y:p.y-py*o};for(let k=1;k<=10&&blocked(p.x,p.y,r);k++)p={x:p.x+(c.x-p.x)*.2,y:p.y+(c.y-p.y)*.2};if(blocked(p.x,p.y,r))p=C.map.nearestLegal?.(p,r,600)||c}return p}
// 目标在塔下，但离射程边缘够近：站在塔射程外就能打到（远程英雄消耗/补刀）。
function botReachFromOutside(u,v,tw){return tw.range+(u.radius||22)+30-dist(v,tw)<attackRange(u)+(v.radius||15)-40}
// 刚丢失视野的英雄（钻进草丛、绕过墙角）：先朝最后看到的位置追 1.2 秒，不立刻掉头，否则会在视野边缘来回抖动。残血或那里有敌塔时不追。
function botSearch(u,dt){let s=u.aiSeen;if(!s||time>=s.until||u.hp<u.maxHp*.45||dist(u,s)<40||botTowerAt(u,s,40)||!units.some(v=>v.id===s.id&&alive(v)))return false;u.aiBranch='search';move(u,s,dt);return true}
function botPickTarget(u){let range=Math.max(480,u.range+50),heroRange=u.hp>u.maxHp*.4?Math.max(900,u.range+300):range,cand=units.filter(v=>v.team!==u.team&&(v.type==='hero'||v.type==='minion'||v.type==='monster')&&dist(u,v)<(v.type==='hero'?heroRange:range)+(v.radius||0)&&canBeTarget(u,v)&&!mechanics.fresh(u,v));let ok=v=>{let tw=botTowerAt(u,v,40);if(!tw)return true;if(botReachFromOutside(u,v,tw))return true;if(v.type==='hero')return botCanDive(u,v,tw);return botTowerSupported(u,tw)};let heroes=cand.filter(v=>v.type==='hero'&&ok(v));let last=v=>v.type==='minion'&&v.hp<=u.attack*100/(100+(v.armor||0))&&dist(u,v)<=attackRange(u)+(v.radius||15)?0:1,rest=cand.filter(v=>v.type!=='hero'&&ok(v)).sort((a,b)=>last(a)-last(b)||dist(u,a)-dist(u,b));/* 先补打得死的小兵 */if(heroes[0]){let hero=botAI.pickHero(u,heroes),mob=rest[0];return botAI.farmFirst(u,hero,mob)?mob:hero}let kill=heroList().filter(v=>v.team!==u.team&&dist(u,v)<1600&&canBeTarget(u,v)&&botTowerAt(u,v,40)&&botCanDive(u,v,botTowerAt(u,v,40))).sort((a,b)=>a.hp-b.hp)[0];if(kill)return kill;
 if(u.role==='jungle'){const pit=rest.find(v=>jungle?.isMajor(v));if(pit)return pit}
 // 兵线承伤时让英雄在射程边缘就开始接近建筑。
 let s=enemyStructures(u)[0];
 if(s&&s.type==='tower'&&dist(s,u)<s.range+200&&botTowerSupported(u,s)&&s.aggro!==u)return s;
 if(rest[0])return rest[0];if(s&&dist(u,s)<(s.type==='tower'?500:700)+(s.radius||0)&&(s.type!=='tower'||botTowerSupported(u,s)))return s;return null}

// V19 AI 分路站位：不再"沿路一直往前走"然后在敌方塔前空等。
// 有己方兵线时跟在最前面的小兵后面一起推进；没有兵线时回到己方最前面的防御塔前集合；
// 位置落在敌方塔射程内且没有小兵扛塔时，沿路后撤到射程外。每个 AI 按序号沿路宽左右错开，并小范围走位。
function laneProgress(lane,p){let c=p._laneProg;if(c&&c.x===p.x&&c.y===p.y&&c.lane===lane&&c.s===laneSamples[lane])return c.v;let v=laneProgressRaw(lane,p);p._laneProg={x:p.x,y:p.y,lane,s:laneSamples[lane],v};return v}
function laneProgressRaw(lane,p){let best=0,bd=Infinity,s=laneSamples[lane];for(let i=0;i<s.length;i++){let d=dist(p,s[i]);if(d<bd){bd=d;best=i/(s.length-1)}}return best}
// V20 分路角色：打野刷己方野区（必要时惩戒大型野怪、残血敌人附近时去抓人），辅助跟随己方 AD。
function botSmite(u,t){
 if(u.role==='jungle'&&u.summoners?.includes('smite')&&t.team===2&&summoners.cooldown(u,'smite')===0&&t.maxHp>=1200&&t.hp<=600&&dist(u,t)<550)summoners.cast(u,'smite',{x:t.x,y:t.y,target:t})
}
function botJunglePlan(u){
 const epic=jungle?.objective(u);if(epic)return{x:epic.x,y:epic.y,reason:'objective'};
 let jc=botJunglePlan.ids??=new Set((C.map.camps||[]).filter(c=>c.campTerrainType==='JUNGLE').map(c=>c.campId));let mine=v=>dist(v,base[u.team])<dist(v,base[1-u.team]);
 let prey=units.filter(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&v.hp<v.maxHp*.45&&!mechanics.vanished(u,v)&&dist(u,v)<2600&&!botTowerAt(u,v,40)).sort((a,b)=>dist(u,a)-dist(u,b))[0];if(prey&&u.hp>u.maxHp*.5)return{x:prey.x,y:prey.y,reason:'gank'};
 let mons=units.filter(v=>v.monsterId&&alive(v)&&jc.has(v.campId)&&(mine(v)||time>600)).sort((a,b)=>dist(u,a)-dist(u,b));
 if(mons[0]){let m=mons[0];if(u.summoners?.includes('smite')&&summoners.cooldown(u,'smite')===0&&m.maxHp>=1200&&m.hp<600&&dist(u,m)<550)summoners.cast(u,'smite');return{x:m.x,y:m.y,reason:'farm'}}
 let camp=(C.map.camps||[]).filter(c=>jc.has(c.campId)&&mine(c.spawnPosition||c)).map(c=>c.spawnPosition||c).sort((a,b)=>dist(u,a)-dist(u,b))[0];
 let lanes=[0,1,2].map(l=>units.find(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&v.lane===l&&v.role!=='jungle'&&!mechanics.vanished(u,v))).filter(Boolean).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp);
 if(lanes[0]&&time>200&&lanes[0].hp<lanes[0].maxHp*.7)return{x:lanes[0].x,y:lanes[0].y,reason:'gank'};return camp?{x:camp.x,y:camp.y,reason:'wait-camp'}:null}
function botSupportPlan(u){let adc=units.find(v=>v.type==='hero'&&v.team===u.team&&v.role==='adc'&&alive(v)&&!(v.recall>0)&&dist(v,base[v.team])>1200);if(!adc)return null;let b=base[u.team],d=dist(adc,b)||1;return{x:adc.x+(b.x-adc.x)/d*110+(rand()*2-1)*40,y:adc.y+(b.y-adc.y)/d*110+(rand()*2-1)*40,reason:'support'}}
function botLanePlan(u){if(!GameModes.isARAM()&&!trainingActive()){let r=u.role==='jungle'?botJunglePlan(u):u.role==='support'?botSupportPlan(u):null;if(r&&!blocked(r.x,r.y,u.radius||22))return r}let lane=clamp(u.lane??0,0,paths.length-1),path=paths[lane],dir=u.team===0?1:-1,fwd=v=>dir*laneProgress(lane,v);
 let mine=v=>alive(v)&&v.team===u.team&&(GameModes.isARAM()||v.lane===lane);
 // 大乱斗：血量不满且附近有可用的回血遗迹时先去吃遗迹。
 if(GameModes.isARAM()&&u.hp<u.maxHp*.75){let r=modeRuntime.relics?.().filter(r=>r.readyAt<=time&&dist(u,r)<2200).sort((a,b)=>dist(u,a)-dist(u,b))[0];if(r)return{x:r.x,y:r.y,reason:'relic'}}
 let wave=units.filter(v=>isLaneMinion(v)&&mine(v)).sort((a,b)=>fwd(b)-fwd(a))[0],own=structures().filter(v=>v.type==='tower'&&mine(v)).sort((a,b)=>fwd(b)-fwd(a))[0];
 let target,reason;if(wave){target=laneProgress(lane,wave)-dir*.008;reason='escort'}else if(own){target=laneProgress(lane,own)+dir*.05;reason='regroup'}else{target=u.team===0?.15:.85;reason='regroup'}
 target=clamp(target,0,1);let point=()=>pointAt(path,target);let p=point();
 for(let k=0;k<60;k++){let tw=structures().find(v=>v.type==='tower'&&v.team!==u.team&&alive(v)&&dist(v,p)<v.range+(u.radius||22)+120);if(!tw||botTowerSupported(u,tw))break;target=clamp(target-dir*.01,0,1);p=point();reason+='-safe'}
 let mates=heroList().filter(v=>v.team===u.team&&!v.player&&alive(v)&&(GameModes.isARAM()||v.lane===lane)).sort((a,b)=>a.id-b.id),n=mates.length,slot=Math.max(0,mates.indexOf(u));
 let a=pointAt(path,clamp(target-.01,0,1)),b=pointAt(path,clamp(target+.01,0,1)),tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1,px=-ty/tl,py=tx/tl;
 let half=GameModes.isARAM()?Math.max(60,C.aram.bridge_width/2-(u.radius||22)-160):230,lateral=n>1?(slot-(n-1)/2)*Math.min(200,2*half/(n-1)):0,back=mechanics.isMelee(u)?0:80;
 let idle=u.aiLane;if(!idle||time>=idle.until||dist(u,idle)<30||Math.hypot(idle.bx-p.x,idle.by-p.y)>300){let side=(rand()*2-1)*90,f=(rand()*2-1)*70;idle=u.aiLane={bx:p.x,by:p.y,x:p.x+px*(lateral+side)-tx/tl*dir*(back+f),y:p.y+py*(lateral+side)-ty/tl*dir*(back+f),until:time+1.5+rand()*1.5}}
 let q={x:idle.x,y:idle.y,reason};for(let k=1;k<=10&&blocked(q.x,q.y,u.radius||22);k++){q.x+=(p.x-q.x)*.25;q.y+=(p.y-q.y)*.25}if(blocked(q.x,q.y,u.radius||22)){q.x=p.x;q.y=p.y}return q}

// V20 防御塔仇恨：默认优先小兵；敌方英雄在塔范围内伤害我方英雄时转为锁定该英雄（多名时锁定最先出手者），直至其死亡或离开塔范围。
function towerCallForHelp(src,victim,e){if(!src||!victim||src.type!=='hero'||victim.type!=='hero'||src.team===victim.team||!((e.amount||0)+(e.absorbed||0)>0))return;for(let tw of units){if(tw.type!=='tower'||dist(src,victim)>C.siegeRules.protectionRange||tw.team!==victim.team||!alive(tw)||dist(tw,src)>tw.range)continue;let lock=tw.heroLock;if(lock&&lock!==src&&alive(lock)&&dist(tw,lock)<=tw.range)continue;if(lock!==src){tw.heroLock=src;tw.aggro=src;tw.towerLockFx={target:src,until:time+.6}}}}
function updateHero(u,dt){
 summoners.tick(u,dt);mechanics.tick(u,dt);runeEffects?.update?.(u,dt);u.suppressGoldFloat=true;u.gold+=(GameModes.isARAM()?(time>=C.aram.passive_gold_start?C.aram.passive_gold_per_second:0):C.passiveGold)*dt;u.suppressGoldFloat=false;
 if(u.death>0){if(!u.player&&u.type==='hero'&&(!trainingActive()||training.ai))mechanics.v22?.HERO[u.hero]?.deadThink?.(u);if(!u.player&&u.type==='hero'&&!trainingActive()&&!GameModes.isARAM()&&u.gold>=300&&time>=(u._shopAt||0)){u._shopAt=time+1;botShop(u)}u.death-=dt;if(u.death<=0){u.death=0;returnHome(u);mechanics.clearTransient(u);if(GameModes.isARAM())modeRuntime.respawn(u);u.hp=u.maxHp;u.mp=u.maxMana;if(u.resourceType==='ENERGY')u.energy=u.maxEnergy;u.attackers={};u._life=(u._life||0)+1;mechanics.core.emit('UnitRespawned',u,u)}return}
 modeRuntime.tickHero(u,dt);tickCast(u,dt);tickAttack(u,dt);mechanics.drainInput(u);if(u.duel){
  summoners.cancel(u,'duel');
  if(!u.player&&(!trainingActive()||training.ai)&&u.hero==='hajimi'&&u.duel.phase==='face'&&u.duel.owner===u.id&&!u.pendingCast&&u.skillRanks[0]&&u.cd[0]<=0){
   const v=units.find(t=>t.id===u.duel.opponent);
   if(v&&dist(u,v)<=u.skills[0].range+(v.radius||0)&&u.duel.fight-time<.24)cast(u,0,v)
  }
  return
 }if(u.hero==='dio'&&u.dioState?.downUntil>time)return;if(!GameModes.isARAM()&&inFountain(u)){settleOverTime(u,'fountain',u.maxHp*.22*dt,time,.1,v=>mechanics.heal(u,v,u,{regeneration:true}));u.mp=Math.min(u.maxMana,u.mp+u.maxMana*.3*dt)}else{settleOverTime(u,'regen',u.hpRegen/5*dt,time,.1,v=>mechanics.heal(u,v,u,{regeneration:true}));u.mp=Math.min(u.maxMana,u.mp+u.manaRegen/5*dt)}

 if(u.blueBuffUntil>time)u.mp=Math.min(u.maxMana,u.mp+u.maxMana*C.buff.blueManaPerSecond*dt);if(u.recall>0&&u.player&&(keys.ArrowRight||keys.ArrowLeft||keys.ArrowUp||keys.ArrowDown||Math.hypot(joystick.x,joystick.y)>.05))u.recall=0;
 if(u.recall>0){if(!u.player&&units.some(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&dist(u,v)<900&&visibleTo(u,v))){u.recall=0;return}u.recall-=dt;if(u.recall<=1e-8){u.recall=0;u.questRecallAt=time;returnHome(u);ring(u.x,u.y,100,'#7bc9ed',1)}return}

 if(u.player){
  if(u.target?.untargetable>0)u.target=null;/* 目标变成不可选定：当场丢失锁定 */
  let dx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)+joystick.x,dy=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0)+joystick.y;
  // 普攻前摇中重新推摇杆会打断普攻；按住普攻键，或出手前就一直推着摇杆时不打断，出手后自动继续走
  {let moving=!!(dx||dy),p=u.pendingAttack;if(p){if(moving&&!u.moveHeld&&p.seen&&!attackHeld)mechanics.abortAttack(u);else p.seen=true}else if(moving&&!u.moveHeld&&!attackHeld&&mechanics.planted(u))mechanics.abortAttack(u);if(moving&&!u.moveHeld&&!attackHeld)mechanics.core.cancelInput(u,'attack');u.moveHeld=moving}
  if(dx||dy){u.recall=0;u.dest=null;move(u,{x:u.x+dx*120,y:u.y+dy*120},dt);if(attackHeld){let t=targetFor(u,attackRange(u),attackMode);if(t)attack(u,t);else mechanics.v22?.HERO[u.hero]?.hold?.(u,attackMode)}return}
  if(u.stun>0||(u.hero==='zero'&&u.invisible>0)||u.phaseDelay>0||aim)return;
  if(u.dest&&!attackHeld){if(move(u,u.dest,dt))u.dest=null;return}if(u.target&&!canBeTarget(u,u.target))u.target=null;
  if(attackHeld){u.target=targetFor(u,attackRange(u),attackMode)||(C.lolFeelV21?.chase&&!mechanics.v22?.HERO[u.hero]?.hold?targetFor(u,attackRange(u)+C.lolFeelV21.chase,attackMode):null);/* 端游：目标差一点够不着时走过去打 */let t=u.target;if(t){if(dist(u,t)>attackRange(u)+(t.radius||15))move(u,t,dt);else attack(u,t)}else mechanics.v22?.HERO[u.hero]?.hold?.(u,attackMode)/* 按住不放、没有目标时也继续挥（斩仇） */}
 }
 else{if(trainingActive()&&!training.ai)return;
  botVision(u);itemEffects?.botUse?.(u);if(u.stun>0||u.root>0)botAI.cleanse(u);if(u.stun>0)return;if(u.hero==='dio'&&mechanics.temporal.active(u)&&mechanics.temporal.active(u).end-time<.25)cast(u,3,u);let ownBase=C.map.fountains[u.team],retreat=u.retreat;if(GameModes.isARAM()){u.retreat=false;if(u.hp/u.maxHp<.5){let r=modeRuntime.relics().filter(r=>r.readyAt<=time&&dist(u,r)<2500&&dist(r,ownBase)<C.world/2).sort((a,b)=>dist(u,a)-dist(u,b))[0];if(r&&dist(u,r)>45){move(u,r,dt);return}}}else{if(u.hp<u.maxHp*.26)u.retreat=true;if(u.hp>u.maxHp*.9)u.retreat=false;if(u.retreat){let foe=units.filter(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&dist(u,v)<750&&canBeTarget(u,v)&&!mechanics.fresh(u,v)).sort((p,q)=>dist(u,p)-dist(u,q))[0];if(foe&&!botTowerAt(u,u,10)){u.aiBranch='retreatFight';botAI.fight(u,foe,dt);return}if(botAI.dodge(u,dt))return;/* 附近没有敌人时直接回城，不再一路走回去 */if(!trainingActive()&&!(u.recall>0)&&dist(u,ownBase)>1600&&time-(u.lastHit||-99)>3&&!botTowerAt(u,u,200)&&!units.some(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&dist(u,v)<1300&&visibleTo(u,v))&&!(u.pendingCast||u.pendingAttack)){botAI.idle(u);u.recall=RECALL_SECONDS;return}move(u,ownBase,dt,1.1);return}}if((!GameModes.isARAM()||modeRuntime.canShop(u))&&inFountain(u)&&u.gold>=300&&time>=(u._shopAt||0)){u._shopAt=time+1;botShop(u)}
  // 防守只响应团队视野内的入侵者，资源团以打野实际造成的伤害为准。
 const call=jungle?.callFor(u);
 if(call&&!botTowerAt(u,u,20)&&!botTowerAt(u,call.target,20)){
  const v=call.target;u.aiBranch=call.reason;u.aiSeen=null;
  if(botAI.dodge(u,dt))return;
  const danger=call.reason==='assist-pit'&&heroList().find(h=>h.team!==u.team&&dist(h,u)<425&&canBeTarget(u,h)&&!mechanics.fresh(u,h));
  if(danger){botAI.fight(u,danger,dt);return}
  if(dist(u,v)>Math.max(500,attackRange(u)+(v.radius||20))||!canBeTarget(u,v))move(u,v,dt);
  else{botSmite(u,v);botAI.fight(u,v,dt)}
  return;
 }
 let t=botPickTarget(u);
 if(u.role==='jungle'&&t?.type==='monster')botSmite(u,t);if(t?.type==='hero')u.aiSeen={id:t.id,x:t.x,y:t.y,until:time+1.2};else{if(botAI.dodge(u,dt)||!t&&botSearch(u,dt)||botTactics(u,dt))return;if(!t&&botAI.support(u))return}let tw=botTowerAt(u,u,10),dive=u.aiDive&&units.find(v=>v.id===u.aiDive.id);
 // 正在越塔：目标死亡/离开、自己血量过低时放弃。
 if(dive&&(!alive(dive)||u.hp<u.maxHp*.3||time>u.aiDive.until)){u.aiDive=null;dive=null}
 // 身处敌方塔下且不在越塔：没有小兵吸引火力、或者塔正在打自己，立刻退到安全点。
 if(tw&&!dive&&(!botTowerSupported(u,tw)||tw.aggro===u)){u.aiBranch='leaveTower';u.target=null;let spot=botSafeSpot(u,tw);if(t&&t.type==='hero'&&dist(u,t)<=attackRange(u)+(t.radius||15)&&!botTowerAt(u,t,40))attack(u,t);move(u,spot,dt,1.05);return}
 if(t){if(dist(u,t)>attackRange(u)+(t.radius||15)){let nextTw=botTowerAt(u,{x:u.x+(t.x-u.x)*.35,y:u.y+(t.y-u.y)*.35},20)||botTowerAt(u,t,40);if(nextTw&&!dive&&!botTowerSupported(u,nextTw)&&botReachFromOutside(u,t,nextTw)){u.aiBranch='edgeAttack';if(botSkill(u,t,dt))return;let dx=t.x-nextTw.x,dy=t.y-nextTw.y,d=Math.hypot(dx,dy)||1,R=nextTw.range+(u.radius||22)+35,q={x:nextTw.x+dx/d*R,y:nextTw.y+dy/d*R};if(dist(q,t)>attackRange(u)+(t.radius||15)-10){let k=(attackRange(u)+(t.radius||15)-20)/(dist(q,t)||1);q={x:t.x+(q.x-t.x)*k,y:t.y+(q.y-t.y)*k}}move(u,q,dt);return}
 if(nextTw&&!dive&&!botTowerSupported(u,nextTw)&&!(t.type==='hero'&&botCanDive(u,t,nextTw))){u.aiBranch='holdForTarget';if(botSkill(u,t,dt))return;let spot=botLanePlan(u);if(dist(u,spot)>25)move(u,spot,dt);return}u.aiBranch='chase'}else u.aiBranch='attack';botAI.fight(u,t,dt)
}else{botAI.idle(u);const errand=botAI.stroll?.(u);if(errand){u.aiBranch='errand';move(u,errand,dt);return}let ahead=botTowerAt(u,u,700);if(ahead&&!botTowerSupported(u,ahead)){u.aiBranch='holdNoTarget';let spot=botLanePlan(u);if(dist(u,spot)>25)move(u,spot,dt);return}u.aiBranch='lane';let plan=botLanePlan(u);if(dist(u,plan)>25)move(u,plan,dt)}}
}
function update(dt){simulationClock.advance(dt,(step,at)=>{time=at;updateStep(step)})}
let anvilKeyPending=false;
function manualAimPoint(u,i){
 if(u!==player||aim?.i!==i||!aim.dragged||aim.canceled)return null;
 return aim.offset?{x:u.x+aim.offset.x,y:u.y+aim.offset.y,dragged:true}:aim.point
}
function zaryaAimPoint(u){return manualAimPoint(u,0)}
function manualUltAim(u){return manualAimPoint(u,3)}
function anvilChargeRetry(){if(player?.hero!=='anvil'||!mechanics.anvil||!alive(player)){anvilKeyPending=false;return}if(mechanics.anvil.state(player).charging)return;if(aim?.i===0&&aim.charge==='blocked'&&!aim.released&&!aim.canceled){if(mechanics.anvil.beginCharge(player))aim.charge=true}else if(anvilKeyPending&&keys.q!==false&&mechanics.anvil.beginCharge(player))anvilKeyPending=false}
let unitPace=null;/* 联机服务器用：离英雄远的小兵隔一步算一次、每次算两步的量；单机始终为空，不起作用 */function updateStep(dt){if(attackGesture)tickAttackGesture();if(mechanics&&mechanics.manualUltAim!==manualUltAim)mechanics.manualUltAim=manualUltAim;if(mechanics&&mechanics.zaryaAimPoint!==zaryaAimPoint)mechanics.zaryaAimPoint=zaryaAimPoint;anvilChargeRetry();checkShopUndo();let logicStarted=performance.now();tickTraining();if(state==='playing')window.RoleQuestSystem?.tick(dt);mechanics.temporal?.tick(dt);visionCache.clear();visionSources.clear();unitIndexKey=null;mechanics.beginStep();refreshBuildings(dt);spawnWave();tickDelayed(dt);
 const stepDt=dt;for(let i=0,n=units.length;i<n;i++){let u=units[i];const dt=unitPace?unitPace(u,stepDt):stepDt;if(!dt)continue;u.renderPreviousX=u.x;u.renderPreviousY=u.y;if(u.type==='ward'||mechanics.temporal?.isFrozen(u))continue;u.attackCd=Math.max(0,u.attackCd-dt);if(u.type==='hero'){
   updateHero(u,dt);
   // 自己算位置的突进（机甲推进、雪峰 Q 等）可以穿过水晶。停下来时还压在水晶上，就挪到最近的可站位置
   if(alive(u)&&!u.displacement&&u.x===u.renderPreviousX&&u.y===u.renderPreviousY&&buildingCollision(u.x,u.y,u.radius||22))mechanics.core.settle(u);
   mechanics.core.spatial.update(u);continue}mechanics.tickStates(u,dt);if(u.type==='monster'&&u.death>0){u.death-=dt;if(u.death<=0){u.hp=u.maxHp;u.x=u.home.x;u.y=u.home.y;u._life=(u._life||0)+1;u.lastAttacker=null}continue}if(!alive(u)||u.dvaBomb||u.tentacle||u.spiritOwner||u.type==='inhibitor')continue;tickAttack(u,dt);if(u.type==='monster'){if(u.siege)continue;let t=u.lastAttacker&&alive(u.lastAttacker)&&dist(u.lastAttacker,u.home)<u.leash?u.lastAttacker:null;if(t&&dist(u,u.home)<u.leash){if(dist(u,t)<u.range)attack(u,t);else move(u,t,dt)}else if(dist(u,u.home)>8){move(u,u.home,dt,1.5);u.hp=Math.min(u.maxHp,u.hp+u.maxHp*.15*dt);u.lastAttacker=null}continue}if(u.type==='nexus')continue;if(u.type==='tower'){let inRange=v=>v&&alive(v)&&v.team!==u.team&&dist(u,v)<=u.range&&!['ward','tower','nexus','inhibitor'].includes(v.type)&&canBeTarget(u,v);if(u.heroLock&&!(alive(u.heroLock)&&!(u.heroLock.untargetable>0)&&dist(u,u.heroLock)<=u.range))u.heroLock=null;let t=u.heroLock||(inRange(u.aggro)?u.aggro:null);if(!t){t=mechanics.nearby(u,u.range,v=>inRange(v)).sort((a,b)=>(a.type==='hero'?1:0)-(b.type==='hero'?1:0)||dist(a,u)-dist(b,u))[0]}if(t){u.aggro=t;attack(u,t)}}else{if(u.stun>0)continue;let t=nearestEnemy(u,270);if(!t){let structure=enemyStructures(u)[0];if(structure&&dist(u,structure)<(structure.type==='nexus'?structure.radius+350:350))t=structure}if(t){if(dist(u,t)<u.range+(t.radius||14))attack(u,t);else move(u,t,dt)}else followLane(u,dt)}}
 modeRuntime.worldTick();modeRuntime.fountainTick?.(dt);jungle?.tick(dt);itemEffects?.tick?.(dt);runeEffects?.tickWorld?.(dt);tickBuffs(dt);summoners.tickWorld(dt);mechanics.tickProjectiles(dt);
 mechanics.cleanupProjectiles();compactEffects(fx,effectPool,dt);compactEffects(floating,numberPool,dt);healCd=player.summonerCooldowns?.heal||0;mechanics.endStep();refreshScoreWorth();units=units.filter(u=>!['minion','ward'].includes(u.type)||alive(u)||u.dvaBomb&&!u.bombExpired);feed=feed.filter(f=>time-f.t<5).slice(-4);units=units.filter(u=>!u.monsterId||u.hp>0||u.monsterDeathAt==null||time-u.monsterDeathAt<1);
 if(state==='playing')camera.x+=(player.x+cameraOffset.x-camera.x)*Math.min(1,dt*10),camera.y+=(player.y+cameraOffset.y-camera.y)*Math.min(1,dt*10);
 if(time-hudAt>.12){updateHUD();hudAt=time}if(state==='playing'&&time-checkpointAt>=60&&!checkpointPending){checkpointAt=time;if(window.requestIdleCallback){checkpointPending=true;window.requestIdleCallback(()=>{checkpointPending=false;saveCheckpoint()},{timeout:2000})}else saveCheckpoint()}frameMetrics.logicMs+=performance.now()-logicStarted;frameMetrics.logicSteps++;
}
function updateHUD(){if(!player)return;updateVisionUI();
 const eye=$('heraldEye'),grubs=$('grubCount');if(eye){eye.hidden=!(player.heraldEyeUntil>time);if(!eye.hidden)eye.textContent='召唤先锋 · '+Math.ceil(player.heraldEyeUntil-time)+'s'}
 if(grubs){grubs.hidden=!player.grubStacks;if(!grubs.hidden)grubs.textContent='虚空之触 '+player.grubStacks+'/3'}
 $('clock').textContent=`${String(Math.floor(time/60)).padStart(2,'0')}:${String(Math.floor(time%60)).padStart(2,'0')}`;$('blueKills').textContent=kills[0];$('redKills').textContent=kills[1];updateHealthBar(player);updateResourceBar(player);$('level').textContent=`Lv. ${player.level}`;$('xpFill').style.width=`${player.xp/(player.level*120)*100}%`;$('gold').textContent=Math.floor(player.gold);$('stats').textContent=`⚔ ${Number(player.attack.toFixed(1))}　◇ ${Number(player.armor.toFixed(1))}　✧ ${player.ap}`;$('kda').textContent=`${player.k} / ${player.d} / ${player.a}`;updateModeHUD();$('autoLabel').textContent=attackHeld?'手动连续攻击':'自动攻击关闭';
 renderReserve();refreshRecasts(true);
 document.querySelectorAll('[data-upgrade]').forEach(b=>{b.classList.toggle('hidden',!canLearn(player,+b.dataset.upgrade))});
 updateSummonerHUD();updateEvolutionChoices();$('entropyBadge').classList.remove('hidden');$('passiveLabel').textContent=player.passive.name;$('entropyBadge').title=SkillText.describe(player,'P');$('entropyCount').textContent=mechanics.v22?.HERO[player.hero]?.badge?.(player)??(player.hero==='xuefeng'?'累计随机金币 '+mechanics.xuefeng.state(player).goldEarned:player.hero==='herrscher_of_the_void'?mechanics.hov.resource(player):player.hero==='longsword_hunter'?mechanics.longsword.resource(player):player.hero==='dio'?(player.dioState?.downUntil>time?'倒地 '+(player.dioState.downUntil-time).toFixed(1)+'s':Math.max(0,(player.dioState?.reviveReady||0)-time)>0?Math.ceil(player.dioState.reviveReady-time)+'s':'就绪'):['ana','dva','zarya'].includes(player.hero)?mechanics.v11Resource(player):player.hero==='zero'?player.entropy:player.hero==='ashe'?(player.focusStacks||0)+'/4':player.hero==='garen'?(player.courageStacks||0)+'/150':player.hero==='yasuo'?Math.floor(player.championState?.flow||0)+'/100':player.hero==='masteryi'?(player.championState?.doubleStacks||0)+'/4':player.hero==='khazix'?(player.khEvolutionPoints||0)+'进化点':player.hero==='sett'?Math.floor(player.grit||0):units.filter(u=>u.luxMarks?.[player.id]>time).length);updateTargetPortraits();if(!$('heroInfo').classList.contains('hidden'))renderHeroInfo();

 $('itemStatus').textContent=[ItemSystem.own(player,'heartsteel')?'♥ +'+Math.floor(player.itemState?.heartsteelHp||0)+' 生命':'',(ItemSystem.own(player,'SWORD_OF_THE_OCCULT')||ItemSystem.own(player,'MEJAIS_SOULSTEALER'))?'荣耀 '+(player.itemState?.gloryStacks||0)+'/25':'','赏金 ◈ '+player.bounty,player.itemState?.randuinUntil>time?'兰顿 '+player.itemState.randuin+'/4':'',player.itemState?.natureUntil>time?'坚毅 '+player.itemState.nature+'/4':'',(player.itemState?.bleed||[]).length?'延迟伤害 '+Math.ceil(player.itemState.bleed.reduce((n,v)=>n+v.remaining,0)):'',player.itemState?.revivingUntil>time?'复活中 '+Math.max(0,player.itemState.revivingUntil-time).toFixed(1)+'秒':''].filter(Boolean).join(' · ');
 $('respawn').innerHTML=player.death>0?(mechanics.v22?.HERO[player.hero]?.deadNote?.(player)||'')+`你已阵亡<br><small>${Math.ceil(player.death)} 秒后复活</small>`:player.recall>0?`回城中 ${player.recall.toFixed(1)}s`:'';$('killfeed').innerHTML=feed.map(f=>`<div style="color:${f.color}">${f.text}</div>`).join('');
 let inventorySignature=player.items.join(',');if(inventorySignature!==lastInventory){lastInventory=inventorySignature;$('inventorySlots').innerHTML=Array.from({length:ItemSystem.slotCap?.(player)??6},(_,i)=>{let it=C.items.find(v=>v.id===player.items[i]);return`<button class="${it?'filled':''}" data-sell="${i}" title="${it?it.name+'：'+escapeConfigText(it.desc)+'，在泉水点击出售':'空装备栏'}" aria-label="${it?it.name:'空装备栏'}">${it?itemIcon(it):''}</button>`}).join('');document.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>sell(+b.dataset.sell))}if(!$('shop').classList.contains('hidden'))renderShop();
}
let mapCacheRevision=-1;function drawMap(){mapCache=createRiftGround(C);mapCacheRevision=C.map.revision}
// Cull presentation only. Gameplay vision and the minimap keep their full range.
const screenUnits=[],miniBase={map:null};
let screenLeft,screenRight,screenTop,screenBottom;
function inFrame(o,r=0){return o.x+r>screenLeft&&o.x-r<screenRight&&o.y+r>screenTop&&o.y-r<screenBottom}
function frameUnits(cx,cy,hw,hh){
 screenLeft=cx-hw;screenRight=cx+hw;screenTop=cy-hh;screenBottom=cy+hh;
 screenUnits.length=0;
 for(const u of units)if(alive(u)&&inFrame(u,200+2*(u.radius||0)))screenUnits.push(u);
 screenUnits.sort((a,b)=>a.y-b.y);
}
function miniGround(s,bounds){
 // A static 210px backing avoids resampling the entire terrain atlas 20 times/s.
 if(miniBase.map!==mapCache||miniBase.w!==mini.width||miniBase.h!==mini.height||miniBase.s!==s||miniBase.x!==bounds.x||miniBase.y!==bounds.y){
   const img=document.createElement('canvas');img.width=mini.width;img.height=mini.height;
   const g=img.getContext('2d');g.setTransform(s,0,0,s,-bounds.x*s,-bounds.y*s);g.drawImage(mapCache,0,0,C.world,C.world);
   Object.assign(miniBase,{img,map:mapCache,w:mini.width,h:mini.height,s,x:bounds.x,y:bounds.y})
 }
 mc.setTransform(1,0,0,1,0,0);mc.drawImage(miniBase.img,0,0);mc.setTransform(s,0,0,s,-bounds.x*s,-bounds.y*s);
}
function resize(){let r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,Math.max(1,Math.sqrt(1350000/Math.max(1,r.width*r.height))),2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);view.w=r.width;view.h=r.height;view.dpr=dpr;view.baseScale=clamp(r.width/1550,.48,.85);view.scale??=view.baseScale;if(!view.zoomed)view.scale=view.baseScale}
function worldPoint(x,y){return{x:(x-view.w/2)/view.scale+camera.x,y:(y-view.h/2)/(view.scale*(render3d?.groundYScale||1))+camera.y}}
function drawFountains(scale){
 for(const [team,p] of C.map.fountains.entries()){
   if(!inFrame(p,p.radius+90))continue;
   const own=team===player.team,R=p.radius,c=own?'#6cfde2':'#ff757e';
   ctx.save();ctx.translate(p.x,p.y);ctx.lineWidth=1.6/scale;ctx.strokeStyle=c;
   ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.stroke();
   if(!render3d){ctx.fillStyle=c+'44';ctx.fill()}
   for(let i=0;i<3;i++){
     let t=time*.35+i*TAU/3;
     ctx.beginPath();ctx.arc(0,0,R*.49,t,t+1.35);ctx.strokeStyle=c+'b0';ctx.stroke();
   }
   for(let i=0;i<22;i++){
     const t=(time*.78+i*.61)%1,a=i*2.4,r=R*(.2+.67*(i%9)/9);
     ctx.globalAlpha=Math.sin(t*Math.PI)*.85;ctx.fillStyle=c;
     ctx.fillRect(Math.cos(a)*r,Math.sin(a)*r-t*85,3,4+8*t);
   }
   ctx.globalAlpha=1;
   const text=own?(GameModes.isARAM()?'泉水 · 商店':'泉水 · 回复与商店'):'敌方泉水';
   ctx.translate(0,-R*.69);ctx.scale(1/scale,1/(scale*(render3d?.groundYScale||1)));
   ctx.font='bold 12px Microsoft YaHei, sans-serif';ctx.textAlign='center';
   ctx.lineWidth=4;ctx.strokeStyle='#071c2c';ctx.strokeText(text,0,0);ctx.fillStyle=own?'#cdfff2':'#ffabb3';ctx.fillText(text,0,0);
   ctx.restore();
 }
}
/* 画面分段画：哪一段出错只少画那一段，并记进对局记录（net-report.js），不能让整帧停在旧画面上 */
let ctxDepth=0;
function part(name,fn,u){const d=ctxDepth;try{fn()}catch(err){while(ctxDepth>d)ctx.restore();ctx.globalAlpha=1;if(window.RiftReport)window.RiftReport.error(name,err,u);else if(!part.warned){part.warned=true;console.error('draw error',err)}}}
function countSaves(){const save=ctx.save,restore=ctx.restore;ctx.save=function(){ctxDepth++;return save.call(ctx)};ctx.restore=function(){if(ctxDepth>0)ctxDepth--;return restore.call(ctx)};countSaves.on=true}
function draw(){if(!countSaves.on)countSaves();while(ctxDepth>0)ctx.restore();if(mapCacheRevision!==C.map.revision)drawMap();let {w,h,dpr}=view;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(state!=='lobby'&&view.baseScale){let tgt=view.baseScale;if(player&&mechanics?.cassidy?.deadeye?.(player)&&alive(player)){let gy=render3d?.groundYScale||1;tgt=Math.min(tgt,w/2700,h/(2700*gy))}view.zoomed=Math.abs(tgt-view.baseScale)>1e-4;view.scale+=(tgt-view.scale)*.12;if(Math.abs(view.scale-tgt)<1e-4)view.scale=tgt}let isLobby=state==='lobby',scale=isLobby?Math.max(w/C.world,h/C.world):view.scale,cx=isLobby?C.world/2:camera.x,cy=isLobby?C.world/2:camera.y;
 frameUnits(cx,cy,w/(2*scale),h/(2*scale*(render3d?.groundYScale||1)));let pulses;part('读数',()=>{pulses=window.BattleReadout?.prepare(window.RiftNet?.game?.())});if(render3d)part('3D',()=>render3d.render({pulses,shots,units,player,cx,cy,w,h,scale,time,brushAt,isVisible:u=>u.type!=='ward'&&(u.dvaBomb?mechanics.v11.bombVisible(player,u):onScreen(u)),alpha:state==='playing'?Math.max(0,Math.min(1,simulationClock.accumulator/simulationClock.step)):1}));ctx.save();ctx.translate(w/2+(shake?Math.random()*shake-shake/2:0),h/2);shake*=.88;ctx.scale(scale,scale*(render3d?.groundYScale||1));ctx.translate(-cx,-cy);if(!render3d)ctx.drawImage(mapCache,0,0,C.world,C.world);ctx.strokeStyle='#6a8070';ctx.lineWidth=15;ctx.strokeRect(0,0,C.world,C.world);if(!isLobby&&player&&fogEnabled())part('迷雾',()=>{fogOfWar.update(units,player.team,time);fogOfWar.draw(ctx)});
 if(!isLobby&&player)part('泉水',()=>drawFountains(scale));
 for(let tower of units){if(tower.type!=='tower'||!alive(tower)||Math.abs(tower.x-cx)>w/scale+tower.range||Math.abs(tower.y-cy)>h/scale+tower.range)continue;ctx.beginPath();ctx.arc(tower.x,tower.y,tower.range,0,TAU);ctx.fillStyle=tower.team===player.team?'#48e88a17':'#ff425417';ctx.fill();ctx.strokeStyle=tower.team===player.team?'#66efa565':'#ff697965';ctx.lineWidth=1.5/scale;ctx.stroke()}
 if(player&&state!=='lobby'){ctx.beginPath();ctx.arc(player.x,player.y,player.range,0,TAU);ctx.strokeStyle='#b1ddec1a';ctx.lineWidth=1.2/scale;ctx.stroke();if(player.dest){ctx.strokeStyle='#8ae2ca';ctx.lineWidth=2;let p=player.dest;ctx.beginPath();ctx.arc(p.x,p.y,12,0,TAU);ctx.moveTo(p.x-18,p.y);ctx.lineTo(p.x+18,p.y);ctx.moveTo(p.x,p.y-18);ctx.lineTo(p.x,p.y+18);ctx.stroke()}if(player.target&&alive(player.target)&&!(player.target.untargetable>0)){ctx.beginPath();ctx.arc(player.target.x,player.target.y,31,0,TAU);ctx.strokeStyle='#f5a18a';ctx.lineWidth=3;ctx.stroke()}}
 if(summonerAim){ctx.strokeStyle='#f5d99177';ctx.beginPath();ctx.arc(player.x,player.y,SUMMONER_CONFIG[player.summoners[summonerAim.slot]].range||100,0,TAU);ctx.stroke()}if(summonerAim?.point){let p=summonerAim.point;ctx.strokeStyle='#f5d991';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(player.x,player.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.beginPath();ctx.arc(p.x,p.y,32,0,TAU);ctx.stroke()}part('模式',()=>modeRuntime.draw(ctx,time));part('瞄准',drawAim);part('战斗特效',drawCombatV8);part('装备瞄准',drawEquipmentAim);part('德莱厄斯',drawDariusEffects);for(let u of screenUnits)part('血条',()=>{if(u.type==='ward'){drawVision(u);return}if(u.scanUntil>time)drawVision(u);if(render3d)drawOverlay(u);else drawUnit(u)},u);
 part('飞行物',()=>{for(let p of shots){if(!inFrame(p,Math.max(320,p.radius||0,p.width||0)))continue;if(!p.mini){drawCombatProjectile(ctx,p,view.scale);continue}/* 飓风的小子弹：同样的画法，整体缩小 */ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.mini,p.mini);ctx.translate(-p.x,-p.y);drawCombatProjectile(ctx,p,view.scale*p.mini);ctx.restore()}});
 part('区域特效',()=>{for(let a of mechanics.areas().filter(a=>a.kind!=='zeroField'||time>=a.startAt)){ctx.fillStyle=a.source.color+'20';ctx.strokeStyle=(a.kind==='zeroField'?'#bb88ef':a.source.color)+'aa';ctx.lineWidth=2;ctx.beginPath();ctx.arc(a.x,a.y,a.radius,0,TAU);ctx.fill();ctx.stroke()}for(let u of units)for(let w of u.championState?.windWalls||[])drawWindWall(w);for(let f of fx){if(f.tx==null&&!inFrame(f,f.r||160))continue;ctx.globalAlpha=f.life/f.max;ctx.strokeStyle=f.color;ctx.lineWidth=f.width||3;if(f.type==='dariusSlash'){ctx.save();ctx.translate(f.x,f.y);ctx.rotate((1-f.life/f.max)*Math.PI*2);ctx.strokeStyle='#f29a94';ctx.lineWidth=14;ctx.shadowColor='#df4545';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,f.r,0,Math.PI*1.25);ctx.stroke();ctx.restore()}else if(f.type==='warning'){ctx.save();let a=Math.atan2(f.ty-f.y,f.tx-f.x);ctx.translate(f.x,f.y);ctx.rotate(a);ctx.globalAlpha=1;ctx.fillStyle='#e8b8ff12';ctx.fillRect(0,-f.width/2,dist({x:f.x,y:f.y},{x:f.tx,y:f.ty}),f.width);ctx.strokeStyle='#efbaff66';ctx.lineWidth=2;ctx.strokeRect(0,-f.width/2,dist({x:f.x,y:f.y},{x:f.tx,y:f.ty}),f.width);ctx.restore()}else if(f.type==='area'||f.type==='emp'){ctx.fillStyle=f.color+'18';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.fill();ctx.stroke();if(f.type==='area'){ctx.font='24px monospace';ctx.textAlign='center';ctx.fillStyle=f.color;ctx.fillText('{ ERROR }',f.x,f.y)}}else if(f.type==='line'){if((f.width||3)>=40){/* V20 宽线条=技能范围预警：很淡、无发光，只留细边线，不盖住技能特效 */let w=f.width,an=Math.atan2(f.ty-f.y,f.tx-f.x),L=Math.hypot(f.tx-f.x,f.ty-f.y);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(an);ctx.globalAlpha=.16;ctx.fillStyle=f.color;ctx.fillRect(0,-w/2,L,w);ctx.globalAlpha=.4;ctx.lineWidth=2;ctx.strokeRect(0,-w/2,L,w);ctx.restore()}else{ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.tx,f.ty);let a=ctx.globalAlpha;ctx.globalAlpha=a*.19;ctx.lineWidth+=7;ctx.stroke();ctx.globalAlpha=a;ctx.lineWidth-=7;ctx.stroke();ctx.strokeStyle="#ffffed";ctx.lineWidth=1;ctx.stroke()}}else{ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1-f.life/f.max)*.7+f.r*.3,0,TAU);ctx.stroke()}}ctx.globalAlpha=1;});
 part('读数',()=>window.BattleReadout?.draw(ctx,time,inFrame));for(let f of floating){if(!inFrame(f,160)||f.hid&&f.goldOwner&&units.find(u=>u.id===f.goldOwner)?.team!==player.team)continue;ctx.globalAlpha=Math.min(1,f.life*3);ctx.fillStyle=f.color;ctx.font=f.large?'bold 27px Arial':'bold 17px Arial';ctx.textAlign='center';ctx.strokeStyle='#07131d';ctx.lineWidth=3;ctx.strokeText(f.text,f.x,f.y-(.75-f.life)*45);ctx.fillText(f.text,f.x,f.y-(.75-f.life)*45)}ctx.globalAlpha=1;ctx.restore();
 part('小地图',drawMini);
}
function drawDariusEffects(){for(const u of units){if(!alive(u)||u.team!==player.team&&!visibleTo(player,u))continue;let q=u.hero==='darius'&&u.pendingCast?.i===0;if(q){let p=C.heroParams.darius.Q;ctx.save();ctx.fillStyle='#1d20268c';ctx.strokeStyle='#bbc0c4';ctx.lineWidth=3;ctx.beginPath();ctx.arc(u.x,u.y,p.outer_radius,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#55575a99';ctx.beginPath();ctx.arc(u.x,u.y,p.inner_radius,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}if(u.hero==='darius'&&u.v9State?.rageUntil>time){ctx.save();ctx.fillStyle='#f0222d66';ctx.shadowColor='#ff2d31';ctx.shadowBlur=22;ctx.beginPath();ctx.ellipse(u.x,u.y-28,35,55,0,0,TAU);ctx.fill();ctx.restore()}let bleeds=Object.values(u.dariusBleed||{}).filter(b=>b.until>time);if(bleeds.length){let n=Math.max(...bleeds.map(b=>b.stacks));ctx.save();for(let i=0;i<n;i++){let a=time*1.5+i*TAU/n;ctx.fillStyle='#e82c3b';ctx.beginPath();ctx.arc(u.x+Math.cos(a)*35,u.y-35+Math.sin(a)*20,4,0,TAU);ctx.fill()}if(n>=5){ctx.fillStyle='#ff5252';ctx.font='bold 17px Microsoft YaHei';ctx.textAlign='center';ctx.fillText('◆ 血怒',u.x,u.y-115)}ctx.restore()}}}
function drawAntihealOutline(u,bw,top,height=9){if(u.type==='hero'&&mechanics.core.has(u,'ANA_HEAL_AMP')){ctx.strokeStyle='#ffd366';ctx.lineWidth=2/view.scale;ctx.strokeRect(-bw/2-3,top-3,bw+6,height+4)}if(u.type==='hero'&&mechanics.core.statuses(u,'HEAL_REDUCTION').some(s=>s.amount>=1)){ctx.strokeStyle='#bc65f0';ctx.lineWidth=2/view.scale;ctx.strokeRect(-bw/2-1,top-1,bw+2,height)}}
// 满血时护盾与生命共用条内空间。只改变绘制比例，实际生命、护盾吸收顺序和伤害结算不变。
function healthBarLayout(u,width){
 const max=Math.max(1,u.maxHp||1),hp=clamp(u.hp||0,0,max);
 let normal=0,physical=0,magic=0;
 for(let e of u.shields||[]){
  if(!(e.amount>0)||(e.until!=null&&e.until<=time))continue;
  if(e.damageType==='physical')physical+=e.amount;
  else if(e.damageType==='magic')magic+=e.amount;
  else normal+=e.amount
 }
 if(!u.shields?.length&&u.shield>0)normal=u.shield;
 const total=normal+physical+magic,scale=width/Math.max(max,hp+total);
 if(!total)return {hp:hp*scale,total,parts:[],scale};
 const parts=[[normal,'#ffffff'],[physical,'#ffd24a'],[magic,'#5aa8ff']].filter(([n])=>n>0);
 // 很小的剩余护盾也要可见。被挤压时先为每种盾保留一小段，再按剩余占比分配。
 const min=Math.min(1.5,width/(parts.length+1)),room=Math.min(width-(hp>0?min:0),Math.max(total*scale,parts.length*min));
 const weights=parts.map(([n])=>Math.max(0,n*scale-min)),sum=weights.reduce((a,b)=>a+b,0);
 for(let i=0;i<parts.length;i++)parts[i][0]=min+(sum?(room-parts.length*min)*weights[i]/sum:0);
 const life=Math.min(width-room,Math.max(hp>0?min:0,hp*scale));
 return {hp:life,total,parts,scale}
}
function drawHealthBar(u,width,y,height,color){
 const bar=healthBarLayout(u,width);
 let x=-width/2;
 ctx.fillStyle=color;ctx.fillRect(x,y,bar.hp,height);x+=bar.hp;
 for(let [w,c] of bar.parts){ctx.fillStyle=c;ctx.fillRect(x,y,w,height);x+=w}
 return bar
}
// 底部血条下方的资源条：与头顶资源条同一份数据。没有资源的英雄不显示。
function updateResourceBar(u){ResourceBars.hud(ResourceBars.rows(u,mechanics,time),$)}
function updateHealthBar(u){
 const bar=healthBarLayout(u,100);
 $('hpFill').style.width=bar.hp+'%';
 const overlay=$('hpShield');let x=bar.hp,stops=[];
 for(let [w,color] of bar.parts){stops.push(color+' '+x+'% '+(x+w)+'%');x+=w}
 overlay.style.background=bar.total?'linear-gradient(to right,transparent 0% '+bar.hp+'%,'+stops.join(',')+',transparent '+x+'% 100%)':'none';
 $('hpText').textContent=Math.ceil(u.hp)+' / '+Math.ceil(u.maxHp)+(bar.total?' +'+Math.ceil(bar.total):'')
}
function drawOverlay(u){if(u.team!==player.team&&!visibleTo(player,u))return;if(u.tracerState?.rewind||mechanics.gone(u,player.team))return;ctx.save();ctx.translate(u.x,u.y);let top=u.dvaBomb?-92*(u.visualScale||1):u.type==='hero'?-92*(u.visualScale||1):u.type==='tower'?-130*u.modelScale:u.type==='nexus'?-110*(u.modelScale||1):u.plant?(u.plant==='sunflower'?-62:-98):-45*(u.visualScale||1),bw=u.type==='hero'?65:u.type==='monster'?85:u.plant?(u.plant==='sunflower'?34:58):95;ctx.fillStyle='#07121ee8';ctx.fillRect(-bw/2-1,top-1,bw+2,9);drawHealthBar(u,bw,top,6,u.player?'#82e6ae':u.team===2?'#d5b881':teamColor[u.team]);drawAntihealOutline(u,bw,top);ResourceBars.draw(ctx,u,ResourceBars.rows(u,mechanics,time),bw,top+8,u.player);ctx.textAlign='center';ctx.font='12px Microsoft YaHei';ctx.strokeStyle='#06101a';ctx.lineWidth=3;let label=u.dvaBomb?'自毁机甲':u.spiritOwner?u.name:u.type==='hero'?u.name+' '+u.level:u.type==='tower'?u.name+' '+Math.ceil(u.hp):u.type==='monster'?u.name:['nexus','inhibitor'].includes(u.type)?u.name+' '+Math.ceil(u.hp):'';if(label){ctx.strokeText(label,0,top-9);ctx.fillStyle='#e3f0eb';ctx.fillText(label,0,top-9)}if(['tower','nexus','inhibitor'].includes(u.type)){
  const locked=u.type==='nexus'?nexusProtected(u.team):towerProtected(u),hint=[];
  if(locked)hint.push('前置建筑保护');
  else {
    if(mechanics.structureBackdoorProtected(u))hint.push('无兵线减伤 '+Math.round(C.structureNoMinionReduction*100)+'%');
    if(u.bulwarks?.length)hint.push('壁垒 ×'+u.bulwarks.length);
    if(u.fortifiedUntil>time||!GameModes.isARAM()&&u.hasPlates&&!u.tier&&u.lane!==2&&time<C.siegeRules.fortificationSeconds)hint.push('加固');
    if(u.crystalAt<=time)hint.push('晶化');
    if(u.towerRamp)hint.push('热度 ×'+u.towerRamp);
  }
  ctx.font='11px Microsoft YaHei';ctx.fillStyle=locked?'#ffe6a6':'#b5f5ff';ctx.strokeText(hint.join(' · '),0,top+22);ctx.fillText(hint.join(' · '),0,top+22);
 }if(u.type==='hero'&&u.bounty>300){ctx.fillStyle='#ffd374';ctx.fillText('◈ '+u.bounty,0,top-42)}if(u.hasPlates){
  const broken=u.plates||[],count=C.plateThresholds.length;
  // 细竖线标出实际血量阈值，短金条表示剩余镀层，包括拆塔时的最后一层。
  ctx.fillStyle='#ffe09a';
  for(let i=0;i<count;i++)if(!broken.includes(i)){
   const p=C.plateThresholds[i];if(p>0)ctx.fillRect(-bw/2+bw*p,top,2,7);
   ctx.fillRect(-bw/2+i*(bw/count),top-4,bw/count-2,2.5)
  }
 }if(mechanics.core.has(u,'ZERO_EMP_OVERLOAD')){ctx.fillStyle='#db9aff';ctx.fillText('EMP 过载',0,top-42)}if(u.pendingCast){ctx.fillStyle='#d4b4ff';ctx.fillText('施法中',0,top-26)}else if(u.silence>0){ctx.fillStyle='#c2b3ee';ctx.fillText('沉默',0,top-26)}if(u.player){ctx.strokeStyle='#a0f9d5';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,27,22,0,0,TAU);ctx.stroke()}if(u.root>0){ctx.strokeStyle='#67f5d2';ctx.strokeRect(-28,-50,56,55)}ctx.restore()}
function drawUnit(u){if(u.hero==='anran'&&u.v22State?.dance)return drawOverlay(u);if(u.invisible>0&&u.team!==player.team)return;let color=teamColor[u.team];ctx.save();if(u.invisible>0)ctx.globalAlpha=.28;else if(u.type==='hero'&&brushAt(u)>=0)ctx.globalAlpha=.5;ctx.translate(u.x,u.y);ctx.fillStyle='#0005';ctx.beginPath();ctx.ellipse(4,12,u.type==='nexus'?62:u.type==='tower'?35:u.type==='hero'?23:12,u.type==='hero'?12:17,0,0,TAU);ctx.fill();
 if(u.type==='nexus'){let protectedN=nexusProtected(u.team);ctx.rotate(Math.PI/4);ctx.fillStyle='#51636a';ctx.fillRect(-45,-45,90,90);ctx.strokeStyle=color+'88';ctx.lineWidth=4;ctx.strokeRect(-48,-48,96,96);ctx.shadowColor=color;ctx.shadowBlur=25;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(24,0);ctx.lineTo(0,38);ctx.lineTo(-24,0);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.rotate(-Math.PI/4);ctx.fillStyle='#e1e9e9';ctx.font='12px Arial';ctx.textAlign='center';ctx.fillText(protectedN?'水晶 · 受保护':'水晶',0,-75)}
 else if(u.type==='tower'){ctx.save();ctx.scale(u.modelScale,u.modelScale);ctx.fillStyle='#415457';ctx.beginPath();ctx.arc(0,5,34,0,TAU);ctx.fill();ctx.strokeStyle=color+'77';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#78888a';ctx.fillRect(-16,-27,32,45);ctx.fillStyle='#a0aaa0';ctx.beginPath();ctx.moveTo(-24,-25);ctx.lineTo(-16,-40);ctx.lineTo(16,-40);ctx.lineTo(24,-25);ctx.closePath();ctx.fill();ctx.shadowColor=color;ctx.shadowBlur=16;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,-59);ctx.lineTo(12,-40);ctx.lineTo(0,-22);ctx.lineTo(-12,-40);ctx.closePath();ctx.fill();ctx.shadowBlur=0;if(u.aggro&&alive(u.aggro)){ctx.beginPath();ctx.arc(0,0,u.range/u.modelScale,0,TAU);ctx.strokeStyle=color+'25';ctx.lineWidth=1;ctx.stroke()}ctx.restore()}
 else if(u.type==='hero'){
 if(u.player){ctx.strokeStyle='#c4ead3';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,10,28,16,0,0,TAU);ctx.stroke();ctx.fillStyle='#e1d89b';ctx.beginPath();ctx.moveTo(0,-70);ctx.lineTo(-5,-78);ctx.lineTo(5,-78);ctx.closePath();ctx.fill()}
 ctx.save();ctx.rotate(u.angle+Math.PI/2);ctx.fillStyle=u.hero==='garen'?'#31547a':u.hero==='ashe'?'#336381':'#6c5f88';ctx.beginPath();ctx.moveTo(-13,-5);ctx.lineTo(-20,24);ctx.lineTo(20,24);ctx.lineTo(13,-5);ctx.closePath();ctx.fill();ctx.fillStyle=u.color;ctx.fillRect(-15,-9,30,18);ctx.strokeStyle='#131e27';ctx.lineWidth=2;ctx.strokeRect(-15,-9,30,18);ctx.fillStyle='#dbb798';ctx.beginPath();ctx.arc(0,-15,9,0,TAU);ctx.fill();ctx.fillStyle=u.hero==='garen'?'#3c3533':u.hero==='lux'?'#e1cb88':'#84c5dd';ctx.beginPath();ctx.arc(0,-18,9,Math.PI,TAU);ctx.fill();ctx.strokeStyle=u.color;ctx.lineWidth=4;ctx.beginPath();if(u.hero==='garen'){ctx.moveTo(20,9);ctx.lineTo(22,-32)}else if(u.hero==='ashe'){ctx.arc(19,-5,21,-Math.PI/2,Math.PI/2);ctx.moveTo(19,-26);ctx.lineTo(19,16)}else{ctx.moveTo(21,18);ctx.lineTo(21,-24)}ctx.stroke();if(u.hero==='zero'){ctx.strokeStyle='#67f5d2';ctx.lineWidth=3;ctx.strokeRect(-11,-18,22,9);ctx.fillStyle='#67f5d2';ctx.fillRect(-7,-15,5,3);ctx.fillRect(4,-15,5,3);ctx.save();ctx.rotate(-u.angle-Math.PI/2+time);ctx.strokeRect(-34,-34,9,9);ctx.strokeRect(25,25,9,9);ctx.restore()}if(u.hero==='lux'){ctx.shadowColor='#e2cfff';ctx.shadowBlur=14;ctx.fillStyle='#e2cfff';ctx.beginPath();ctx.arc(21,-26,7,0,TAU);ctx.fill();ctx.shadowBlur=0}ctx.restore();
 if(u.spin>0){ctx.save();ctx.rotate(time*14);ctx.strokeStyle='#ead596aa';ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,u.skills[2].radius,0,Math.PI*1.5);ctx.stroke();ctx.restore()}
 if(u.shield>0){ctx.strokeStyle='#d4dcff99';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,36,0,TAU);ctx.stroke()}if(u.root>0){ctx.strokeStyle='#67f5d2';ctx.lineWidth=3;ctx.strokeRect(-27,-25,54,54)}if(u.silence>0){ctx.fillStyle='#b5bbdc';ctx.font='13px Arial';ctx.textAlign='center';ctx.fillText('沉默',0,-64)}if(u.stun>0){ctx.fillStyle='#efd59b';ctx.font='16px Arial';ctx.textAlign='center';ctx.fillText('✧',0,-55)}if(u.recall>0){ctx.strokeStyle='#64ceef';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,10,50,28,0,0,TAU);ctx.stroke()}
 ctx.font=`${u.player?'bold ':''}12px "Microsoft YaHei",sans-serif`;ctx.textAlign='center';ctx.strokeStyle='#09131e';ctx.lineWidth=3;ctx.strokeText(`${u.name} ${u.level}`,0,-48);ctx.fillStyle=u.player?'#e7dcaf':'#d8e4e7';ctx.fillText(`${u.name} ${u.level}`,0,-48);
 }else{ctx.save();ctx.rotate(u.angle+Math.PI/2);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(10,7);ctx.lineTo(0,12);ctx.lineTo(-10,7);ctx.closePath();ctx.fill();ctx.strokeStyle='#1a303c';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#d0cbc0';ctx.beginPath();ctx.arc(0,-6,4,0,TAU);ctx.fill();ctx.restore()}
 let bw=u.type==='nexus'?105:u.type==='tower'?64:u.type==='hero'?58:24,by=u.type==='hero'?-39:u.type==='nexus'?-66:u.type==='tower'?-72:-23;ctx.fillStyle='#08121cf2';ctx.fillRect(-bw/2-1,by-1,bw+2,7);let bar=drawHealthBar(u,bw,by,5,u.player?'#76d8a2':color);drawAntihealOutline(u,bw,by,7);if(u.type==='hero'){ctx.fillStyle='#0005';for(let x=Math.max(2,250*bar.scale);x<bar.hp;x+=Math.max(2,250*bar.scale))ctx.fillRect(-bw/2+x,by,1,5);ResourceBars.draw(ctx,u,ResourceBars.rows(u,mechanics,time),bw,by+7,u.player)}ctx.restore()}
// V18：小地图野怪营地状态。存活=实心点，刷新中=空心圈+剩余秒数（史诗营地更大）。
function drawCampTimers(g){let camps=jungle?.camps?.();if(!camps?.length)return;g.save();g.font='bold 420px Arial';g.textAlign='center';g.textBaseline='middle';for(let c of camps){let epic=c.campTerrainType==='EPIC_PIT'||c.kind==='colossus',r=epic?230:150;g.beginPath();g.arc(c.x,c.y,r,0,TAU);if(c.alive){g.fillStyle=epic?'#e0a6ff':'#f2d27a';g.fill();if(c.kind==='void'){g.fillStyle='#251445';g.fillText(c.phase==='VOIDGRUB'?'虫':c.phase==='RIFT_HERALD'?'锋':'龙',c.x,c.y+130)}}else{g.strokeStyle='#d8d0b0aa';g.lineWidth=40;g.stroke();let left=Math.ceil((c.nextSpawn??0)-time);if(left>0&&left<600){g.fillStyle='#fff6';g.fillText(left>=60?Math.ceil(left/60)+'m':String(left),c.x,c.y)}}}g.restore()}
// V19 小地图英雄头像：圆形头像 + 外圈血量环（队伍色）。头像由英雄立绘 SVG/图片转成位图并缓存。
const miniPortraits=new Map;
function miniPortrait(id){if(miniPortraits.has(id))return miniPortraits.get(id);let img=null;try{if(typeof Image!=='undefined'){let html=portrait(id),src;let m=/^<img[^>]*src="([^"]+)"/.exec(html);if(m)src=m[1];else{if(!/xmlns=/.test(html))html=html.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(html)}img=new Image();img.src=src}}catch{img=null}miniPortraits.set(id,img);return img}
function drawMiniHero(g,u,scale){let r=15/scale,ring=3.2/scale,ally=u.team===player.team,color=u.player?'#ffe9a0':ally?'#58c1ed':'#ee737d',hp=clamp(u.hp/u.maxHp,0,1),img=miniPortrait(u.hero);
 g.save();g.beginPath();g.arc(u.x,u.y,r+ring*1.6,0,TAU);g.fillStyle='#08121acc';g.fill();
 g.beginPath();g.arc(u.x,u.y,r+ring*.8,-Math.PI/2,-Math.PI/2+TAU*hp);g.strokeStyle=hp>.5?'#5fe08a':hp>.25?'#f0c45a':'#f0645a';g.lineWidth=ring;g.stroke();
 g.save();g.beginPath();g.arc(u.x,u.y,r,0,TAU);g.clip();if(img&&img.complete&&img.naturalWidth){g.drawImage(img,u.x-r,u.y-r*1.05,r*2,r*2.3)}else{g.fillStyle=C.heroes[u.hero]?.color||color;g.fill();g.fillStyle='#fff';g.font='bold '+(r*1.1)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText((C.heroes[u.hero]?.name||'?')[0],u.x,u.y)}g.restore();
 g.beginPath();g.arc(u.x,u.y,r,0,TAU);g.strokeStyle=color;g.lineWidth=(u.player?2.4:1.6)/scale;g.stroke();g.restore()}
function drawMini(){if(time>=minimapAt&&time-minimapAt<.05)return;minimapAt=time;let bounds=minimapBounds(),s=210/bounds.width;miniGround(s,bounds);modeRuntime.minimap(mc);if(fogEnabled()&&player){fogOfWar.update(units,player.team,time);fogOfWar.drawMini(mc)}drawCampTimers(mc);for(const [team,p] of C.map.fountains.entries()){
 mc.fillStyle=team===player.team?'#82ffe1':'#ff8585';const d=3.8/s;
 mc.fillRect(p.x-d,p.y-d*.3,d*2,d*.6);mc.fillRect(p.x-d*.3,p.y-d,d*.6,d*2)
}let miniHeroes=[];for(let u of units.filter(alive)){if(!['tower','nexus','inhibitor','minion'].includes(u.type)&&u.team!==player.team&&!visibleTo(player,u))continue;if(u.type==='hero'&&!u.dvaBomb&&!u.clone&&!u.spiritOwner&&!u.tentacle){miniHeroes.push(u);continue}if(u.type==='ward'){mc.beginPath();mc.ellipse(u.x,u.y,5/s,3.5/s,0,0,TAU);mc.fillStyle=u.team!==player.team?'#ff5e74':u.disabledUntil>time?'#81848c':u.control?'#ff95ff':'#ffe275';mc.fill();mc.strokeStyle='#0a131d';mc.lineWidth=1.3/s;mc.stroke();mc.beginPath();mc.arc(u.x,u.y,1.6/s,0,TAU);mc.fillStyle='#081526';mc.fill();continue}mc.fillStyle=u.player?'#fff2a5':(teamColor[u.team]||'#d2ba80');mc.beginPath();mc.arc(u.x,u.y,u.type==='hero'?210:u.type==='tower'?270:u.type==='inhibitor'?195:u.type==='nexus'?340:u.type==='minion'?105:130,0,TAU);mc.fill();if(u.player||['tower','nexus'].includes(u.type)){mc.strokeStyle=u.player?'#fff':'#f0d9aa';mc.lineWidth=35;mc.stroke()}}miniHeroes.sort((a,b)=>(a.player?1:0)-(b.player?1:0)||(a.team===player.team?1:0)-(b.team===player.team?1:0));for(let u of miniHeroes)drawMiniHero(mc,u,s);mc.strokeStyle='#c4e0dc88';mc.lineWidth=6;mc.strokeRect(camera.x-view.w/view.scale/2,camera.y-view.h/view.scale/(render3d?.groundYScale||1)/2,view.w/view.scale,view.h/view.scale/(render3d?.groundYScale||1))}
function command(p){if(state!=='playing'||!alive(player))return;if(teleportSlot!==null){let t=units.filter(v=>v.team===player.team&&v!==player&&alive(v)&&dist(v,p)<(p.minimap?(['tower','nexus'].includes(v.type)?350:230):Math.max(100,v.radius||25))).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(t){let slot=teleportSlot;teleportSlot=null;useSummoner(slot,{target:t,x:t.x,y:t.y})}else toast('请点击友方建筑或符合条件的友军');return;}let target=units.filter(v=>canBeTarget(player,v)&&dist(v,p)<(v.radius||25)+15).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(target){player.manualTarget=target;player.target=target;ring(target.x,target.y,40,'#f4a58b',.3)}else{player.manualTarget=null;player.target=null;player.dest=null}}
function allyForSkill(skill,p=null,actor=player){return units.filter(t=>window.sameDuel(actor,t)&&alive(t)&&t.type==='hero'&&t.team===actor.team&&!(t.untargetable>0)&&!(actor.hero==='zarya'&&t===actor)&&dist(t,actor)<=skill.range).sort((a,b)=>p?dist(a,p)-dist(b,p):a.hp-b.hp||dist(a,actor)-dist(b,actor))[0]}
function chainRecast(i,actor=player){return i===2&&actor.hero==='chainbreaker'&&actor.chainState?.borrow?.hero!=='claude'&&actor.chainState?.eRecast>time}
function autoAim(i,actor=player){let skill=actor.skills[i];
 const who=skill.stolenFrom||actor.hero;
 if(i===0&&who==='zarya'||i===3&&who==='vendetta'){
   const a=(i===3?actor.v22State?.big?.a:actor.v11State?.laser?.angle)??actor.angle??0,r=skill.range||450;
   return {x:actor.x+r*Math.cos(a),y:actor.y+r*Math.sin(a),auto:true};
 }
 // 火炬树桩：种在自己和最近的敌人之间，紧挨着身前，这样打出去的豌豆都会穿过它
 if(i===1&&who==='peashooter'){const near=mechanics.nearby(actor,700,t=>alive(t)&&t.team!==actor.team&&['hero','minion','monster'].includes(t.type)&&!t.tentacle&&canBeTarget(actor,t)).sort((a,b)=>(a.type==='hero'?0:1)-(b.type==='hero'?0:1)||dist(a,actor)-dist(b,actor))[0],a=near?Math.atan2(near.y-actor.y,near.x-actor.x):actor.angle??0,d=near?Math.min(90,dist(near,actor)*.5):90;return{x:actor.x+Math.cos(a)*d,y:actor.y+Math.sin(a)*d,auto:true}}
 if(i===3&&who==='anran'&&actor.v22State?.asc)return {...actor.v22State.asc.p,auto:true};
 if(skill.target==='self')return{x:actor.x,y:actor.y,auto:true};let supportive=skill.ally||skill.shield&&skill.target!=='self'||actor.hero==='lux'&&i===1;if(supportive){const f=lockedUnit(actor);let t=f?.team===actor.team&&dist(actor,f)<=skill.range?f:allyForSkill(skill,null,actor);return t?{x:t.x,y:t.y,target:t,auto:true}:{x:actor.x,y:actor.y,auto:true}}let range=chainRecast(i,actor)?C.heroParams.chainbreaker.E.range:actor.hero==='yasuo'&&i===0&&(actor.championState?.qStacks||0)>=C.heroParams.yasuo.Q.stack_cap?skill.tornadoRange:skill.range||skill.radius||0,candidates=mechanics.nearby(actor,range+100,t=>alive(t)&&t.team!==actor.team&&['hero','minion','monster'].includes(t.type)&&!t.tentacle&&dist(actor,t)<=range+(skill.target==='unit'||chainRecast(i,actor)?0:(t.radius||0))&&canBeTarget(actor,t));if(skill.heroOnly||actor.hero==='yasuo'&&i===3)candidates=candidates.filter(t=>t.type==='hero'&&((skill.stolenFrom||actor.hero)!=='yasuo'||i!==3||t.airborne>0));
 if(i===3&&actor.hero==='chainbreaker'&&!skill.stolenFrom)candidates=candidates.filter(t=>mechanics.chainbreaker.canSteal(actor,t));candidates.sort((a,b)=>(a.type==='hero'?0:1)-(b.type==='hero'?0:1)||a.hp-b.hp||dist(a,actor)-dist(b,actor));const focus=lockedUnit(actor);let t=focus&&candidates.includes(focus)?focus:candidates[0];if(t)return {x:t.x,y:t.y,target:t,auto:true};/* V21 点按施放：射程内没有目标时，朝附近最近的可见敌方英雄方向施放（指向技能仍需射程内目标） */if(skill.target!=='unit'){let far=Math.max(range*1.8,900),h=mechanics.nearby(actor,far,v=>alive(v)&&v.team!==actor.team&&v.type==='hero'&&canBeTarget(actor,v)).sort((a,b)=>dist(a,actor)-dist(b,actor))[0];if(h){let a=Math.atan2(h.y-actor.y,h.x-actor.x),d=Math.min(range||dist(h,actor),dist(h,actor));return {x:actor.x+Math.cos(a)*d,y:actor.y+Math.sin(a)*d,auto:true,toward:h}}}return {x:actor.x+Math.cos(actor.angle)*range*.7,y:actor.y+Math.sin(actor.angle)*range*.7,auto:true}}

// V19 砧岳Q蓄力：松手时出拳；手机系统长按导致 pointercancel 时，等手指真正抬起（document 上的 pointerup/touchend）再出拳。
// 出拳失败（冷却/能量不足等）也会清掉蓄力，避免残留的蓄力状态卡住下一次按键。
function releaseAnvilCharge(g){if(!g||g.released)return;g.released=true;clearTimeout(g.timer);hideSkillDescription();if(aim===g)aim=null;lastGesture=performance.now();$('cancelCast').classList.add('hidden');$('aimHint').classList.add('hidden');if(g.charge==='zarya'){mechanics.zarya?.stopLaser(player);return}
 if(g.charge===true&&!g.canceled)cast(player,0,g.dragged?g.point:autoAim(0));else if(g.charge==='blocked'&&!g.canceled&&player.hero!=='anvil')cast(player,0,autoAim(0));if(player.hero==='anvil'&&mechanics.anvil?.state(player).charging)mechanics.anvil.cancelCharge(player);if((player.hero==='claude'||player.chainState?.borrow?.hero==='claude')&&mechanics.claude?.charging(player))mechanics.claude.cancelCharge(player)}
for(let type of ['pointerup','touchend','touchcancel'])document.addEventListener(type,e=>{let g=aim;if(!g?.charge||g.released||state!=='playing')return;if(type==='pointerup'){if(g.pointerId!=null&&e.pointerId!==g.pointerId)return}else if(!Array.from(e.changedTouches||[]).some(t=>g.button&&(t.target===g.button||g.button.contains?.(t.target))))return;releaseAnvilCharge(g)},true);
// V19：只在文本/数字输入框里打字时拦截快捷键。勾选框、下拉框、按钮被点过后焦点会留在上面，
// 以前会导致 Q/W/E/R 和空格全部失效（空格还会去切换勾选框）；现在对局中操作完这些控件后把焦点还给游戏。
function isTypingTarget(el){if(!el)return false;if(el.tagName==='TEXTAREA'||el.isContentEditable)return true;if(el.tagName==='SELECT')return state!=='playing';if(el.tagName!=='INPUT')return false;return !['checkbox','radio','button','submit','range','color'].includes((el.type||'text').toLowerCase())}
if(typeof document!=='undefined'&&document.addEventListener){document.addEventListener('change',e=>{let t=e.target;if(state==='playing'&&t&&(t.tagName==='SELECT'||t.tagName==='INPUT'&&['checkbox','radio','range'].includes(t.type)))t.blur?.()},true);document.addEventListener('click',e=>{let t=e.target?.closest?.('button,input[type=checkbox],input[type=radio],summary');if(state==='playing'&&t&&!t.closest('#shop,#help,#heroInfo,#runeEditor'))setTimeout(()=>t.blur?.(),0)},true)}
function bindSkillGesture(b){b.addEventListener('contextmenu',e=>e.preventDefault());
 const i=+b.dataset.skill;
 b.addEventListener('pointerdown',e=>{if(state==='playing'&&mechanics.v22?.HERO[player.hero]?.deadReady?.(player,i)){/* 阵亡后还能按的技能（安燃的朱魂返）：按下就放，不用瞄准 */e.preventDefault();e.stopPropagation();cast(player,i,player);return}if(state!=='playing'||!alive(player))return;e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);let gsQ=player.hero==='great_sword'&&i===0,anvilQ=player.hero==='anvil'&&i===0,zaryaQ=player.hero==='zarya'&&i===0&&!!C.heroParams?.zarya?.Q?.laser_duration,claudeQ=(player.hero==='claude'||player.chainState?.borrow?.hero==='claude')&&i===0&&mechanics.claude?.form(player)==='opus',charge=claudeQ?(mechanics.claude.beginCharge(player)?true:false):zaryaQ?(cast(player,0,autoAim(0))?'zarya':false):gsQ?(mechanics.greatsword?.beginCharge(player)?true:'blocked'):anvilQ&&!!mechanics.anvil?.beginCharge(player);if(anvilQ&&!charge)charge='blocked';aim={i,startX:e.clientX,startY:e.clientY,point:autoAim(i),dragged:false,canceled:false,started:performance.now(),inspect:false,charge,pointerId:e.pointerId,button:b};if(!charge)aim.timer=setTimeout(()=>{if(aim?.i===i&&!aim.dragged){aim.inspect=true;showSkillDescription(i)}},450);$('cancelCast').classList.remove('hidden');$('aimHint').classList.remove('hidden');$('aimHint').textContent=zaryaQ?'拖动转向 · 松手停火':player.hero==='vendetta'&&i===3?'手动瞄准 · 再按劈下':player.hero==='anran'&&i===3&&player.v22State?.asc?'拖动选落点 · 松手俯冲':'拖动瞄准 · 松手释放';mechanics.core.cancelInput(player,'attack')});
 b.addEventListener('pointermove',e=>{if(!aim||aim.i!==i||!b.hasPointerCapture(e.pointerId))return;let dx=e.clientX-aim.startX,dy=e.clientY-aim.startY,d=Math.hypot(dx,dy);if(d>8){aim.dragged=true;aim.inspect=false;clearTimeout(aim.timer);hideSkillDescription()}let cancel=$('cancelCast').getBoundingClientRect();aim.canceled=Math.hypot(e.clientX-cancel.left-cancel.width/2,e.clientY-cancel.top-cancel.height/2)<cancel.width*.8;$('cancelCast').classList.toggle('canceling',aim.canceled);$('aimHint').textContent=aim.canceled?'松手取消':aim.charge==='zarya'?'拖动转向 · 松手停火':player.skills[i].target==='unit'?'拖动选中目标 · 松手释放':'拖动瞄准 · 松手释放';if(d>0){let range=chainRecast(i)?C.heroParams.chainbreaker.E.range:player.skills[i].range||650,amount=Math.min(1,d/85);aim.offset={x:dx/d*range*amount,y:dy/d*range*amount};aim.point={x:player.x+aim.offset.x,y:player.y+aim.offset.y,dragged:aim.dragged}}});
 b.addEventListener('pointerup',e=>{if(!aim||aim.i!==i)return;e.preventDefault();let gesture=aim;
 if(gesture.dragged&&gesture.offset)gesture.point={x:player.x+gesture.offset.x,y:player.y+gesture.offset.y,dragged:true};
 if(gesture.dragged&&gesture.offset&&i===3&&['light_bowgun','vendetta','anran','kyo'].includes(player.skills[i].stolenFrom||player.hero))gesture.point=manualUltAim(player)||gesture.point;
 clearTimeout(gesture.timer);hideSkillDescription();aim=null;lastGesture=performance.now();$('cancelCast').classList.add('hidden');$('aimHint').classList.add('hidden');if(gesture.charge){releaseAnvilCharge(gesture);return}if(!gesture.canceled&&!gesture.inspect&&!(performance.now()-gesture.started>=450&&!gesture.dragged))cast(player,i,gesture.dragged?gesture.point:autoAim(i))});
 for(let event of ['pointercancel','lostpointercapture'])b.addEventListener(event,()=>{if(aim?.i===i&&aim.charge==='zarya'){releaseAnvilCharge(aim);return}if(aim?.i===i&&aim.charge){return}if(aim?.i===i){if(aim.charge&&aim.released)return;if(aim.charge){releaseAnvilCharge(aim);return}clearTimeout(aim.timer);hideSkillDescription();aim=null;$('cancelCast').classList.add('hidden');$('aimHint').classList.add('hidden')}});
 b.onclick=()=>{if(performance.now()-lastGesture>400)cast(player,i,autoAim(i))};
}
function aimRGB(hex){let h=String(hex||'#76f6da').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');let n=parseInt(h.slice(0,6),16);if(!Number.isFinite(n))return '118,246,218';return ((n>>16)&255)+','+((n>>8)&255)+','+(n&255)}
function drawAim(){
 drawFocus();
 if(aim?.dragged&&aim.offset&&alive(player))aim.point={x:player.x+aim.offset.x,y:player.y+aim.offset.y,dragged:true};
 if(!aim||!alive(player))return;if(player.hero==='xuefeng'&&mechanics.xuefeng.aim(ctx,player,aim.i,aim.point))return;if(player.hero==='anvil'&&mechanics.anvil?.aim(ctx,player,aim.i,aim.point))return;if(player.hero==='great_sword'&&mechanics.greatsword?.aim(ctx,player,aim.i,aim.point))return;if(player.hero==='tracer'&&mechanics.tracer?.aim?.(ctx,player,aim.i,aim.point))return;if(player.hero==='cassidy'&&mechanics.cassidy?.aim?.(ctx,player,aim.i,aim.point))return;if(player.hero==='herrscher_of_the_void'&&mechanics.hov.aim(ctx,player,aim.i,{...aim.point,dragged:aim.dragged}))return;if(player.hero==='chainbreaker'&&mechanics.chainbreaker?.aim){let sk0=player.skills[aim.i];ctx.strokeStyle='rgba(235,255,250,.6)';ctx.lineWidth=1.5;ctx.setLineDash([]);ctx.beginPath();ctx.arc(player.x,player.y,chainRecast(aim.i)?C.heroParams.chainbreaker.E.range:sk0.range||100,0,TAU);ctx.stroke();ctx.setLineDash([]);if(mechanics.chainbreaker.aim(ctx,player,aim.i,{...aim.point,dragged:aim.dragged}))return}let skill=player.skills[aim.i],range=player.hero==='yasuo'&&aim.i===0&&(player.championState?.qStacks||0)>=2?skill.tornadoRange:skill.range||100,p=aim.point,base=aim.canceled?'#ef8490':(player.color||'#76f6da'),rgb=aimRGB(base),A=a=>'rgba('+rgb+','+a+')',T=performance.now()/1000;
 // V21 指示器统一样式：英雄主色；射程虚线圈 + 淡底
 ctx.save();ctx.fillStyle=A(.05);ctx.beginPath();ctx.arc(player.x,player.y,range,0,TAU);ctx.fill();ctx.strokeStyle=A(.55);ctx.lineWidth=2;ctx.setLineDash([12,9]);ctx.lineDashOffset=-T*20;ctx.beginPath();ctx.arc(player.x,player.y,range,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.restore();
 let color=base;ctx.strokeStyle=A(.9);ctx.lineWidth=2.5;
 if(player.hero==='darius'&&aim.i===0){let q=C.heroParams.darius.Q;ctx.fillStyle='#30323899';ctx.strokeStyle='#d1d1d1';ctx.beginPath();ctx.arc(player.x,player.y,q.outer_radius,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#77777788';ctx.beginPath();ctx.arc(player.x,player.y,q.inner_radius,0,TAU);ctx.fill();ctx.stroke();return}
 if(skill.target==='self'){let r=skill.radius||80,pulse=.5+.5*Math.sin(T*4);ctx.fillStyle=A(.12);ctx.beginPath();ctx.arc(player.x,player.y,r,0,TAU);ctx.fill();ctx.strokeStyle=A(.85);ctx.beginPath();ctx.arc(player.x,player.y,r,0,TAU);ctx.stroke();ctx.strokeStyle=A(.35*pulse);ctx.beginPath();ctx.arc(player.x,player.y,r*(.6+.3*pulse),0,TAU);ctx.stroke();return}
 if(skill.target==='unit'){let t=aim.dragged?(skill.ally?allyForSkill(skill,p):targetFor(player,range,skill.heroOnly?'hero':'unit',p,true)):autoAim(aim.i).target;if(t){let r=(t.radius||22)+14;ctx.save();ctx.translate(t.x,t.y);ctx.fillStyle=A(.12);ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.rotate(T*1.5);ctx.lineWidth=3.5;ctx.strokeStyle=A(.95);for(let q=0;q<4;q++){ctx.beginPath();ctx.arc(0,0,r,q*Math.PI/2+.25,q*Math.PI/2+Math.PI/2-.25);ctx.stroke()}ctx.restore();ctx.setLineDash([10,7]);ctx.lineDashOffset=-T*40;ctx.strokeStyle=A(.8);ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(player.x,player.y);ctx.lineTo(t.x,t.y);ctx.stroke();ctx.setLineDash([])}return}
 if(skill.target==='direction'){let angle=Math.atan2(p.y-player.y,p.x-player.x);ctx.save();ctx.translate(player.x,player.y);ctx.rotate(angle);ctx.fillStyle=A(.18);
  if(player.hero==='dva'&&aim.i===1&&C.heroParams.dva?.W?.width){let W=C.heroParams.dva.W,st=W.start||18;ctx.fillRect(st,-W.width/2,W.range-st,W.width);ctx.strokeRect(st,-W.width/2,W.range-st,W.width)}
  else if(skill.cone){let cone=ChampionRules.rank(skill.cone,player.skillRanks[aim.i]||1),g=ctx.createRadialGradient?ctx.createRadialGradient(0,0,0,0,0,range):null;if(g){g.addColorStop(0,A(.05));g.addColorStop(1,A(.3));ctx.fillStyle=g}ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,range,-cone/2,cone/2);ctx.closePath();ctx.fill();ctx.stroke()}
  else{let width=player.hero==='yasuo'&&aim.i===0&&(player.championState?.qStacks||0)<2?skill.width:skill.projectileRadius?skill.projectileRadius*2:ChampionRules.rank(skill.width,player.skillRanks[aim.i]||1)||(skill.radius||12)*2;
   if(player.hero==='sett'&&aim.i===1){ctx.translate(-(skill.back||0),0);drawTrapezoid(range+(skill.back||0),skill.nearWidth,width);drawTrapezoid(range+(skill.back||0),skill.centerWidth,skill.centerWidth,true);ctx.restore();return}if(player.hero==='sett'&&aim.i===2){ctx.fillRect(-range,-width/2,range*2,width);ctx.strokeRect(-range,-width/2,range*2,width);ctx.restore();return}
   let L=range,mobility=(C.mobilitySkills?.[player.hero]||[]).includes(aim.i)&&!skill.width;
   if(mobility){let w=Math.max(26,width),head=Math.min(40,L*.3);ctx.fillStyle=A(.22);ctx.beginPath();ctx.moveTo(0,-w/2);ctx.lineTo(L-head,-w/2);ctx.lineTo(L-head,-w);ctx.lineTo(L,0);ctx.lineTo(L-head,w);ctx.lineTo(L-head,w/2);ctx.lineTo(0,w/2);ctx.closePath();ctx.fill();ctx.stroke()}
   else{let g=ctx.createLinearGradient?ctx.createLinearGradient(0,0,L,0):null;if(g){g.addColorStop(0,A(.08));g.addColorStop(1,A(.32));ctx.fillStyle=g}ctx.fillRect(0,-width/2,L,width);ctx.beginPath();ctx.moveTo(0,-width/2);ctx.lineTo(L,-width/2);ctx.moveTo(0,width/2);ctx.lineTo(L,width/2);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(L,-width/2);ctx.lineTo(L,width/2);ctx.stroke();
    if(skill.centerWidth){ctx.fillStyle=A(.4);ctx.fillRect(0,-skill.centerWidth/2,L,skill.centerWidth)}
    let ch=Math.min(16,width*.45+6),step=Math.max(60,L/6);ctx.strokeStyle=A(.75);ctx.lineWidth=3;for(let x=(T*120)%step;x<L-10;x+=step){ctx.beginPath();ctx.moveTo(x-ch*.6,-ch);ctx.lineTo(x,0);ctx.lineTo(x-ch*.6,ch);ctx.stroke()}}}
  ctx.restore()}
 else{let r=skill.radius||80,d=Math.min(range,Math.hypot(p.x-player.x,p.y-player.y)),a=Math.atan2(p.y-player.y,p.x-player.x),cx=player.x+Math.cos(a)*d,cy=player.y+Math.sin(a)*d,pulse=.5+.5*Math.sin(T*5);
  ctx.setLineDash([10,7]);ctx.lineDashOffset=-T*40;ctx.strokeStyle=A(.6);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(player.x,player.y);ctx.lineTo(cx,cy);ctx.stroke();ctx.setLineDash([]);
  let g=ctx.createRadialGradient?ctx.createRadialGradient(cx,cy,0,cx,cy,r):null;if(g){g.addColorStop(0,A(.08));g.addColorStop(1,A(.32));ctx.fillStyle=g}else ctx.fillStyle=A(.2);ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();ctx.strokeStyle=A(.95);ctx.lineWidth=2.5;ctx.stroke();
  ctx.strokeStyle=A(.4*pulse+.2);ctx.beginPath();ctx.arc(cx,cy,r*(.45+.25*pulse),0,TAU);ctx.stroke();ctx.strokeStyle=A(.9);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-9,cy);ctx.lineTo(cx+9,cy);ctx.moveTo(cx,cy-9);ctx.lineTo(cx,cy+9);ctx.stroke()}
}
function updateTargetPortraits(){
 const focus=lockedUnit(player),enemies=alive(player)?units.filter(u=>u.type==='hero'&&(u.team!==player.team||player.hero==='ana')&&u!==player&&dist(player,u)<=focusRange&&canBeTarget(player,u)):[];
 const signature=enemies.map(u=>u.id+':'+u.hero+':'+u.team+':'+(focus===u)).join(',')+'|'+(focus?.id??'');
 if(signature===targetCache)return;targetCache=signature;
 const box=$('targetPortraits');
 box.innerHTML=enemies.map(u=>'<button data-lock="'+u.id+'" aria-pressed="'+(focus===u)+'" class="'+(u.team===player.team?'friend':'foe')+(focus===u?' locked':'')+'" title="'+(focus===u?'解除锁定 ':u.team===player.team?'治疗 ':'锁定 ')+u.name+'" aria-label="'+(focus===u?'解除锁定 ':u.team===player.team?'锁定友方 ':'锁定敌方 ')+u.name+'">'+portrait(u.hero)+'</button>').join('')+(focus?'<button data-clear-lock aria-label="解除锁定" title="解除锁定">×</button>':'');
 for(const b of document.querySelectorAll('[data-lock]'))b.onclick=()=>{
  const t=units.find(u=>u.id===+b.dataset.lock);
  if(t)setFocus(lockedUnit(player)===t?null:t)
 };
 if(focus)box.querySelector('[data-clear-lock]').onclick=()=>setFocus(null)
}
function renderHeroInfo(){let u=player;$('infoTitle').textContent=u.name+' · '+u.role;$('heroInfoContent').innerHTML='<div class="info-stats">'+[['攻击力',u.attack],['法强',u.ap],['移速',walkSpeed(u)],['护甲',u.armor],['魔抗',u.mr],['生命值',u.maxHp],['法力值',u.maxMana],['攻速',u.attackSpeed],['攻击距离',u.range],['基础攻速',u.stats.baseAS],['基础攻速（含成长）',u.levelAS??u.stats.baseAS],['攻速收益系数',u.asRatio??u.stats.asRatio],['站立实际攻速',mechanics.effectiveAS(u)],['护甲穿透',(u.armorPenPct||0)*100,'%']].map(([k,v,unit=''])=>'<div><span>'+k+'</span><b>'+Number(v.toFixed(3))+unit+'</b></div>').join('')+'</div><div class="passive-info">'+SkillText.html(u,'P')+'</div>'+u.skills.map((skill,i)=>'<article class="info-skill">'+SkillText.html(u,i)+'</article>').join('')+'<p class="growth-info">统一成长系数：(等级 − 1) × [0.7025 + 0.0175 × (等级 − 1)]。当前系数 '+ChampionRules.growthFactor(u.level).toFixed(4)+'。诺手 Q 挥斧期间可以移动，其他动作遵循各自前后摇。</p>'}
function showHeroInfo(){renderHeroInfo();$('heroInfo').classList.remove('hidden')}

canvas.addEventListener('pointermove',e=>{if(cameraDrag?.id===e.pointerId){let dx=e.clientX-cameraDrag.x,dy=e.clientY-cameraDrag.y;cameraOffset.x-=dx/view.scale;cameraOffset.y-=dy/(view.scale*(render3d?.groundYScale||1));cameraDrag.x=e.clientX;cameraDrag.y=e.clientY;cameraOffset.x=clamp(cameraOffset.x,-C.world,C.world);cameraOffset.y=clamp(cameraOffset.y,-C.world,C.world);return}let r=canvas.getBoundingClientRect();pointer=worldPoint(e.clientX-r.left,e.clientY-r.top)});canvas.addEventListener('pointerdown',e=>{e.preventDefault();let r=canvas.getBoundingClientRect();pointer=worldPoint(e.clientX-r.left,e.clientY-r.top);if(state==='playing'&&e.clientX-r.left>r.width/2&&e.clientY-r.top<r.height/2&&teleportSlot===null){cameraDrag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)}if(teleportSlot!==null)command(pointer)});for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{if(cameraDrag){cameraDrag=null;cameraOffset={x:0,y:0}}});canvas.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{if(isTypingTarget(e.target))return;if(e.repeat)return;keys[e.key]=true;let k=e.key.toLowerCase();if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(k==='escape'){for(let id of ['shop','heroInfo','help'])if(!$(id).classList.contains('hidden')){$(id).classList.add('hidden');if(state==='help')state='playing';return}pause();return}if(state!=='playing')return;if(k==='q'&&(player.hero==='claude'||player.chainState?.borrow?.hero==='claude')&&mechanics.claude?.form(player)==='opus'){if(!mechanics.claude.beginCharge(player))cast(player,0,autoAim(0))}else if(k==='q'&&player.hero==='zarya'&&C.heroParams?.zarya?.Q?.laser_duration){cast(player,0,autoAim(0))}else if(k==='q'&&player.hero==='great_sword'){mechanics.greatsword?.beginCharge(player)}else if(k==='q'&&player.hero==='anvil'){if(mechanics.anvil?.state(player).charging)mechanics.anvil.cancelCharge(player);if(!mechanics.anvil?.beginCharge(player))anvilKeyPending=true}else if('qwer'.includes(k)&&k.length===1)cast(player,'qwer'.indexOf(k),autoAim('qwer'.indexOf(k)));if('1234'.includes(k))learn(player,+k-1);if('567890'.includes(k)){let ids=player.items.filter(window.MobileItems.manual),id=ids['567890'.indexOf(k)];if(id)useEquipment(id,id==='KNIGHTS_VOW'?{}:pointer)}if(k==='b')recall();if(k==='d')useSummoner(0);if(k==='f')useSummoner(1);if(k==='p')toggleShop();if(k===' '){attackHeld=true;startAttack('attack')}});document.addEventListener('keyup',e=>{keys[e.key]=false;if(e.key.toLowerCase()==='q'&&state==='playing'&&(player?.hero==='claude'||player?.chainState?.borrow?.hero==='claude')&&mechanics.claude?.charging(player)){cast(player,0,autoAim(0));if(mechanics.claude.charging(player))mechanics.claude.cancelCharge(player)}if(e.key.toLowerCase()==='q'&&player?.hero==='zarya')mechanics.zarya?.stopLaser(player);if(e.key.toLowerCase()==='q'&&state==='playing'&&player?.hero==='great_sword')cast(player,0,autoAim(0));if(e.key.toLowerCase()==='q')anvilKeyPending=false;if(e.key.toLowerCase()==='q'&&state==='playing'&&player?.hero==='anvil'&&mechanics.anvil?.state(player).charging){cast(player,0,autoAim(0));if(mechanics.anvil.state(player).charging)mechanics.anvil.cancelCharge(player)}if(e.key===' ')stopAttack()});window.addEventListener('blur',()=>{keys={};if(attackHeld)stopAttack();if(player)mechanics?.core.cancelInput(player);attackHeld=false;clearTimeout(aim?.timer);hideSkillDescription();aim=null;summonerAim=null;teleportSlot=null;releaseJoy();$('cancelCast').classList.add('hidden');$('aimHint').classList.add('hidden');if(state==='playing')pause()});window.addEventListener('resize',resize);
mini.addEventListener('pointerdown',e=>{if(teleportSlot===null)return;e.preventDefault();let r=mini.getBoundingClientRect();command({x:minimapBounds().x+(e.clientX-r.left)/r.width*minimapBounds().width,y:minimapBounds().y+(e.clientY-r.top)/r.height*minimapBounds().width,minimap:true})});
// 摇杆只跟随最先按下的触点。另一只手切页、瞄准或滑回摇杆时不改变移动方向。
const joy=$('joystick');
let joyOwner=null;
joy.addEventListener('pointerdown',e=>{
 e.preventDefault();
 if(joyOwner!==null)return;
 joy.setPointerCapture(e.pointerId);joyOwner=e.pointerId;updateJoy(e)
});
joy.addEventListener('pointermove',e=>{if(joyOwner===e.pointerId)updateJoy(e)});
function updateJoy(e){let r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy),m=Math.min(d,r.width*.32);joystick={x:d?dx/d*m/(r.width*.32):0,y:d?dy/d*m/(r.width*.32):0};joy.firstElementChild.style.transform='translate('+(joystick.x*r.width*.26)+'px,'+(joystick.y*r.height*.26)+'px)'}
function releaseJoy(){joyOwner=null;joystick={x:0,y:0};joy.firstElementChild.style.transform=''}
for(const event of ['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(event,e=>{
 if(joyOwner===e.pointerId)releaseJoy()
});

function saveCheckpoint(){if(state!=='playing'&&state!=='paused')return false;return MatchCheckpoint.save({modeId:selectedMode,modeState:modeRuntime.exportState(),configVersion:window.ConfigRuntime?.version,configSnapshot:window.ConfigRuntime?.snapshot,trainingState:trainingActive()?{...training}:null,selected,difficulty,units,shots,fx,floating,feed,kills,playerId:player.id,uid,time,wave,rngSeed,firstBlood,mechanics:mechanics.exportState(),runes:runeEffects?.exportState(),jungle:jungle?.exportState(),clockTick:simulationClock.tick})}
// 兼容旧战斗存档。保留剩余生命比例，已越过的阈值不能在重建或回复后重复领奖。
function restoreTowerPlates(t){
 const data=towerData(t.tier);
 if(GameModes.isARAM()){
  Object.assign(t,GameModes.toWorld(C.aram.tower_positions[t.team][t.tier]));
  if(t.maxHp!==data.hp){t.hp=t.hp/t.maxHp*data.hp;t.maxHp=data.hp}
  delete t.crystalAt
 }else if(t.tier<3)Object.assign(t,C.map.towerPoint(t.lane,t.team,t.tier));
 t.hasPlates=true;t.plates??=[];
 C.plateThresholds.forEach((v,i)=>{if((t.paid||t.hp<=t.maxHp*v)&&!t.plates.includes(i))t.plates.push(i)});
 towerStats(t)
}
function resumeCheckpoint(){let saved=MatchCheckpoint.load();if(saved&&saved.units?.some(u=>typeof u.hp!=='number'||!Number.isFinite(u.hp)||!Number.isFinite(u.maxHp))){console.error('[CombatValidation] Rejected corrupt checkpoint health');toast('上次对局含无效生命数据，请开始新对局');return}if(saved&&window.ConfigRuntime&&!ConfigRuntime.resume(saved))return;if(!saved||!C.heroes[saved.selected]||!Array.isArray(saved.units)||!Number.isFinite(saved.time))return;selectedMode=saved.modeId||'SR';if(saved.trainingState)Object.assign(training,saved.trainingState);selected=saved.selected;difficulty=saved.difficulty;setup();units=saved.units;shots=saved.shots;fx=saved.fx;floating=saved.floating;feed=saved.feed;kills=saved.kills;player=units.find(u=>u.id===saved.playerId);if(!player){lobby();return}uid=saved.uid;time=saved.time;wave=saved.wave;rngSeed=saved.rngSeed;firstBlood=saved.firstBlood;simulationClock.tick=saved.clockTick;simulationClock.time=time;simulationClock.accumulator=0;for(let u of units)if(u.type==='tower')restoreTowerPlates(u);if(trainingActive())for(let u of units)if(u.type==='tower')u.range=C.tower.range;else if(u.type==='nexus')Object.assign(u,C.map.nexusPoint(u.team));/* 旧存档：单挑场的塔和水晶按现在的位置和射程摆 */modeRuntime.restore(saved.modeState);mechanics.restoreState(saved.mechanics);runeEffects?.restoreState(saved.runes);jungle?.restore(saved.jungle);for(let u of units)if(u.type==='hero'){trackGold(u);u.bounty??=C.bounty.initial;let h=C.heroes[u.hero];u.stats=h.stats;u.passive=h.passive;u.skills=h.skills.map(s=>({...s}));if(u.hero==='chainbreaker')mechanics.chainbreaker.restore(u);u.maxLevel=18;if(u.hero==='khazix'){if(u.championState?.evolutions?.[0])u.skills[0].range+=C.heroParams.khazix.Q.evolve_range_bonus;if(u.championState?.evolutions?.[2])u.skills[2].range+=C.heroParams.khazix.E.evolve_range_bonus}mechanics.recalc(u);if(u.hero==='zero')ZeroGrowth.sync(u)}state='paused';checkpointAt=time;camera={x:player.x,y:player.y};$('lobby').classList.add('hidden');$('pause').classList.remove('hidden');updateHUD();toast('对局已恢复 · 熵增、进化、冷却及飞行技能已还原')}
window.addEventListener('pagehide',saveCheckpoint);document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')saveCheckpoint()});
window.addEventListener('pagehide',()=>{mechanics.temporal?.cleanup();saveCheckpoint()});
function frame(stamp){perfSample139(stamp);if(!frameMetrics.windowStart)frameMetrics.windowStart=stamp;frameMetrics.frames++;if(stamp-frameMetrics.windowStart>=1000){frameMetrics.fps=frameMetrics.frames*1000/(stamp-frameMetrics.windowStart);canvas.dataset.diagnostics=JSON.stringify({...performanceSummary139(),targetFps:120,fps:Number(frameMetrics.fps.toFixed(1)),logicHz:120,meanLogicMs:frameMetrics.logicSteps?Number((frameMetrics.logicMs/frameMetrics.logicSteps).toFixed(3)):0,units:units.length,draw:render3d?.stats(),engine:mechanics.core.stats()});$('fpsStatus').textContent=Math.round(frameMetrics.fps)+' FPS';$('fpsStatus').style.color=frameMetrics.fps>=110?'#a7e4c4':frameMetrics.fps>=80?'#e2c389':'#ee8d8d';frameMetrics.frames=0;frameMetrics.windowStart=stamp;frameMetrics.logicMs=frameMetrics.logicSteps=0}let dt=last?Math.max(0,(stamp-last)/1000):0;last=stamp;const t0=performance.now();let t1=t0;/* V21：任何一帧的逻辑/绘制异常只记录一次，不能让整个游戏卡死 */try{if(state==='playing'){update(dt);refreshRecasts()}else simulationClock.accumulator=0;heroAudio?.tick(state==='playing')}catch(err){if(window.RiftReport)window.RiftReport.error('推进',err);else if(!frame._upErr){frame._upErr=1;console.error('update error',err)}}t1=performance.now();if(performance.now()>toastUntil)$('toast').classList.remove('show');try{draw()}catch(err){if(window.RiftReport)window.RiftReport.error('画面',err);else if(!frame._drawErr){frame._drawErr=1;console.error('draw error',err)}try{ctx.restore?.();ctx.setTransform?.(1,0,0,1,0,0)}catch(e){}}window.RiftReport?.frame(stamp,t1-t0,performance.now()-t1);requestAnimationFrame(frame)}
mechanics=createChampionMechanics(mechanicsEnv={nextId:()=>++uid,units:()=>units,shots:()=>shots,time:()=>time,state:()=>state,random:rand,teamColor,movingIntent:()=>!!(joystick.x||joystick.y||keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown),movementAngle:u=>{let x=joystick.x+(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),y=joystick.y+(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);return u.player&&(x||y)?Math.atan2(y,x):undefined},aimFor:(u,i)=>autoAim(i,u),canTarget:canBeTarget,teamCanSee:(team,t)=>{let ally=units.find(u=>u.type==='hero'&&u.team===team&&alive(u));return ally?visibleTo(ally,t):false},targetFor,blocked,visibleTo,entropy:addEntropy,die,plates:towerPlates,toast,line,ring,towerSees:(team,v)=>towerSees(team,v,true),float:(u,text,color,options)=>floating.push({x:u.x,y:u.y-30,text,color,life:.75,...options}),spinSlash:(u,r)=>fx.push({type:'dariusSlash',source:u,x:u.x,y:u.y,r,color:'#d94148',life:.35,max:.35}),protected:u=>trainingActive()&&training.invincible&&u===player||towerProtected(u)||u.type==='nexus'&&nexusProtected(u.team),announcement:(u,n)=>{feed.push({t:time,text:(u.team===player?.team?'我方':'敌方')+'空之律者已获得强化审判！ +'+n,color:u.team===player?.team?'#75c4ff':'#ff727e'});beep(490,.14)},warning:(u,p,range,width,life)=>{let a=Math.atan2(p.y-u.y,p.x-u.x);fx.push({type:'warning',x:u.x,y:u.y,tx:u.x+Math.cos(a)*range,ty:u.y+Math.sin(a)*range,color:'#e8b8ff',width,life,max:life,castId:u.pendingCast?.event?.castId})},areaWarning:(p,r,life,color)=>fx.push({type:'area',x:p.x,y:p.y,r,color,life,max:life})});
window.createCombatAudio?.({enabled:()=>sound,listener:()=>player,units:()=>units,time:()=>time,only:window.createHeroAudio&&['LSSpiritLevelChanged','LSForesightEvaded','UnitRespawned','BleedApplied']}).attach(mechanics.core);
// 英雄音效（自己合成）和放大招时的台词
heroAudio=window.createHeroAudio?.({enabled:()=>sound,listener:()=>player,units:()=>units,time:()=>time,seen:u=>!player||u.team===player.team||visibleTo(player,u),say:(u,text)=>emitFloat({x:u.x,y:u.y-140,text:'「'+text+'」',color:'#ffe9b8',life:1.5})});heroAudio?.attach(mechanics);
for(let kind of ['AbilityCastStarted','AbilityCommitted','DamageApplied'])mechanics.core.on(kind,e=>{if(shopUndo.length&&e.id>shopUndo.at(-1).eventId&&invalidatesShopUndo(e))invalidateShopUndo()});
for(const kind of ['HealingApplied','WardPlaced','WardDestroyed','TemporalDamageSettled'])mechanics.core.on(kind,scoreOther);
mechanics.core.on('EnergyRestored',e=>{let u=units.find(u=>u.id===e.sourceId);if(u?.player)emitFloat({x:u.x,y:u.y-125,text:'⚡ +'+Math.round(e.amount),color:'#f4d66a',life:.45})});mechanics.core.on('DamageApplied',e=>{let u=units.find(u=>u.id===e.sourceId),t=units.find(u=>u.id===e.targetId);scoreDamage(u,t,e);towerCallForHelp(u,t,e);jungle?.onDamage(u,t,e);if(u?.redBuffUntil>time&&e.basic&&t?.team!==u.team&&['hero','minion','monster'].includes(t.type)){t.redBurn={source:u,damage:(C.buff.redDamage+C.buff.redLevelDamage*u.level)*.25,next:time+.25,until:time+C.buff.redBurnDuration};mechanics.slow(t,C.buff.redSlow,2,u,null,'red:'+u.id)}});mechanics.core.on('AbilityInterrupted',e=>{for(let f of fx)if(f.castId===e.abilityInstanceId)f.life=0});
jungle=window.createJungleV14?.({seed:()=>rngSeed,move,sees:visibleTo,monsterXp:(u,n)=>gainXp(u,n/(C.experienceMultiplier||1)),open:b=>!towerProtected(b)&&(b.type!=='nexus'||!nexusProtected(b.team)),units:()=>units,time:()=>time,nextId:()=>++uid,blocked,ring,toast:(text,team)=>{if(window.RiftNet?.teamToast)return window.RiftNet.teamToast(text,team);if(player&&(team==null||team===player.team))toast(text)}},mechanics);summoners=createSummonerSpells({units:()=>units,time:()=>time,state:()=>state,canTarget:canBeTarget,blocked,toast,line,ring,areaWarning:(p,r,life,color)=>fx.push({type:'area',x:p.x,y:p.y,r,color,life,max:life}),inJungle:u=>paths.every(path=>path.every(p=>dist(p,u)>500)),teleportRestricted:(u,t)=>dist(t,base[1-u.team])<500},mechanics);installBots();
 itemEffects=window.createItemEffects?.({sees:visibleTo,onAuto:u=>{if(u===player)invalidateShopUndo()},units:()=>units,time:()=>time,visible:u=>!player||!mechanics?.gone?.(u,player.team)&&(u.team===player.team||visibleTo(player,u)),point:()=>pointer,toast,line:itemLine,ring:itemRing,seen:u=>units.some(v=>v.type==='hero'&&v.team!==u.team&&alive(v)&&visibleTo(v,u)),levelUp:u=>{if(u.level<maxLevel(u)){u.xp=0;u.level++;recalc(u);u.skillPoints++;if(!u.player)autoLearn(u);return true}return false},atShop:u=>u.death>0||(GameModes.isARAM()?!!modeRuntime?.canShop(u):inFountain(u)),itemFeedback:(id,u)=>{itemRing(u.x,u.y,50,C.heroes[u.hero].color,.5);if(u.player)beep(id==='heartsteel'?180:580,.1)}},mechanics);mechanics.itemEffects=itemEffects;
 runeEffects=window.createRuneEffects?.({units:()=>units,time:()=>time,toast,line,ring,controlVisible,wardSight,wardBlocked:p=>blocked(p.x,p.y,12),spawnWard:ward=>{ward.id=++uid;units.push(ward);visionCache.clear();visionSources.clear();mechanics.core.spatial.update(ward)},inRiver:u=>!GameModes.isARAM()&&Math.abs(u.x-u.y)<800,inEnemyJungle:(u,p)=>!GameModes.isARAM()&&Math.abs(p.x-p.y)>=800&&(u.team===0?p.x>p.y:p.x<p.y)},mechanics);mechanics.runeEffects=runeEffects;modeRuntime=createModeRuntime({time:()=>time,units:()=>units,gainXp,blocked,line,ring},mechanics);initModeUI();initUI();initTrainingUI();initV8UI();drawMap();if(window.Rift3D){try{render3d=window.Rift3D.create($('world3d'),mapCache,paths)}catch(error){console.error('3D initialization failed',error);$('world3d').style.display='none';toast('此设备无法启动 WebGL，使用简化画面')}}setup();resize();if(MatchCheckpoint.load())$('continueBtn').classList.remove('hidden');requestAnimationFrame(frame);
// Small read-only diagnostics for automated simulation checks; no gameplay dependency.
window.RoleQuestHost={gainXp:(u,x)=>gainXp(u,x),useSummoner:(s,p)=>useSummoner(s,p),recalc:u=>recalc(u),toast:m=>toast(m),beep:(f,d)=>beep(f,d),isSR:()=>!GameModes.isARAM()&&!trainingActive(),inJungle:u=>paths.every(path=>path.every(p=>dist(p,u)>500)),get m(){return mechanics},get units(){return units},get time(){return time},get player(){return player},get state(){return state}};window.RiftArena={botShop:u=>botShop(u),minionStats:()=>minionStats(),panel:()=>({state,time,player,units,recalc:u=>recalc(u),toast:(m,t)=>toast(m,t),core:mechanics.core,kills:[...kills],camps:jungle?.camps?.()||[],portrait,itemIcon,heroes:C.heroes,items:id=>ItemSystem.get(id),summoners:typeof SUMMONER_CONFIG!=='undefined'?SUMMONER_CONFIG:{},visible:u=>!player||u.team===player.team||visibleTo(player,u)}),snapshot:()=>({state,time,hero:player.hero,hp:player.hp,maxHp:player.maxHp,gold:player.gold,level:player.level,entropy:player.entropy,ranks:[...player.skillRanks],attackSpeed:player.attackSpeed,mr:player.mr,kills:[...kills],units:units.length,heroes:units.filter(v=>v.type==='hero').length,towers:units.filter(v=>v.type==='tower'&&alive(v)).length,projectiles:shots.length,renderer:render3d?.stats(),firstBlood,engine:mechanics.core.stats(),simulationTick:simulationClock.tick,droppedTime:simulationClock.droppedTime}),config:C};
// 联机对战接口：只有先加载 online 脚本（window.RiftNet）时才会用到，单机不受影响。
if(window.RiftNet)window.RiftNet.attach({set unitPace(v){unitPace=v},get gainXp(){return gainXp},get units(){return units},set units(v){units=v},get shots(){return shots},set shots(v){shots=v},get fx(){return fx},set fx(v){fx=v},get floating(){return floating},set floating(v){floating=v},get feed(){return feed},set feed(v){feed=v},get kills(){return kills},set kills(v){kills=v},get player(){return player},set player(v){player=v},get time(){return time},set time(v){time=v},get state(){return state},set state(v){state=v},get wave(){return wave},set wave(v){wave=v},get uid(){return uid},set uid(v){uid=v},get rngSeed(){return rngSeed},set rngSeed(v){rngSeed=v},get firstBlood(){return firstBlood},set firstBlood(v){firstBlood=v},get keys(){return keys},set keys(v){keys=v},get joystick(){return joystick},set joystick(v){joystick=v},get aim(){return aim},set aim(v){aim=v},get attackHeld(){return attackHeld},set attackHeld(v){attackHeld=v},get attackMode(){return attackMode},set attackMode(v){attackMode=v},get camera(){return camera},set camera(v){camera=v},get cameraOffset(){return cameraOffset},set cameraOffset(v){cameraOffset=v},get pointer(){return pointer},set pointer(v){pointer=v},get selected(){return selected},set selected(v){selected=v},get selectedMode(){return selectedMode},set selectedMode(v){selectedMode=v},get selectedSummoners(){return selectedSummoners},set selectedSummoners(v){selectedSummoners=v},get difficulty(){return difficulty},set difficulty(v){difficulty=v},get base(){return base},set base(v){base=v},get shopUndo(){return shopUndo},set shopUndo(v){shopUndo=v},get teleportSlot(){return teleportSlot},set teleportSlot(v){teleportSlot=v},get summonerAim(){return summonerAim},set summonerAim(v){summonerAim=v},get equipmentAim(){return equipmentAim},set equipmentAim(v){equipmentAim=v},get anvilKeyPending(){return anvilKeyPending},set anvilKeyPending(v){anvilKeyPending=v},get portalButtonState(){return portalButtonState},set portalButtonState(v){portalButtonState=v},get hudAt(){return hudAt},set hudAt(v){hudAt=v},get checkpointAt(){return checkpointAt},set checkpointAt(v){checkpointAt=v},get lastInventory(){return lastInventory},set lastInventory(v){lastInventory=v},get jungle(){return jungle},set jungle(v){jungle=v},get modeRuntime(){return modeRuntime},set modeRuntime(v){modeRuntime=v},get summoners(){return summoners},set summoners(v){summoners=v},get itemEffects(){return itemEffects},set itemEffects(v){itemEffects=v},get runeEffects(){return runeEffects},set runeEffects(v){runeEffects=v},get heroAudio(){return heroAudio},set heroAudio(v){heroAudio=v},get catalog139Signature(){return catalog139Signature},set catalog139Signature(v){catalog139Signature=v},get details139Signature(){return details139Signature},set details139Signature(v){details139Signature=v},get shopOwnedSignature(){return shopOwnedSignature},set shopOwnedSignature(v){shopOwnedSignature=v},get update(){return update},set update(v){update=v},get updateHero(){return updateHero},set updateHero(v){updateHero=v},get updateHUD(){return updateHUD},set updateHUD(v){updateHUD=v},get toast(){return toast},set toast(v){toast=v},get beep(){return beep},set beep(v){beep=v},get pause(){return pause},set pause(v){pause=v},get lobby(){return lobby},set lobby(v){lobby=v},get saveCheckpoint(){return saveCheckpoint},set saveCheckpoint(v){saveCheckpoint=v},get visibleTo(){return visibleTo},set visibleTo(v){visibleTo=v},get cast(){return cast},set cast(v){cast=v},get learn(){return learn},set learn(v){learn=v},get startAttack(){return startAttack},set startAttack(v){startAttack=v},get stopAttack(){return stopAttack},set stopAttack(v){stopAttack=v},get recall(){return recall},set recall(v){recall=v},get useSummoner(){return useSummoner},set useSummoner(v){useSummoner=v},get useEquipment(){return useEquipment},set useEquipment(v){useEquipment=v},get buy(){return buy},set buy(v){buy=v},get sell(){return sell},set sell(v){sell=v},get undoPurchase(){return undoPurchase},set undoPurchase(v){undoPurchase=v},get command(){return command},set command(v){command=v},get checkShopUndo(){return checkShopUndo},set checkShopUndo(v){checkShopUndo=v},get anvilChargeRetry(){return anvilChargeRetry},set anvilChargeRetry(v){anvilChargeRetry=v},get renderShop(){return renderShop},set renderShop(v){renderShop=v},get setup(){return setup},set setup(v){setup=v},get resumeCheckpoint(){return resumeCheckpoint},set resumeCheckpoint(v){resumeCheckpoint=v},get mechanics(){return mechanics},get simulationClock(){return simulationClock},get visionCache(){return visionCache},get visionSources(){return visionSources},get fogOfWar(){return fogOfWar},get C(){return C},get hero(){return hero},get structure(){return structure},get alive(){return alive},get dist(){return dist},get autoAim(){return autoAim},get targetFor(){return targetFor},get canShop(){return canShop},get canLearn(){return canLearn},get updateStep(){return updateStep},get spawnWave(){return spawnWave},get emitFloat(){return emitFloat},get ring(){return ring},get line(){return line},get renderPlayerSkills(){return renderPlayerSkills},get portrait(){return portrait},get recalc(){return recalc},get move(){return move},get blocked(){return blocked},get trackGold(){return trackGold},get spawnTrainingStructures(){return spawnTrainingStructures},get activateModeMap(){return activateModeMap},get draw(){return draw},get frameMetrics(){return frameMetrics},get refreshRecasts(){return refreshRecasts},get minionLegalPoint(){return minionLegalPoint},get autoLearn(){return autoLearn},get botShop(){return botShop},get brushAt(){return brushAt},get trainingActive(){return trainingActive},get confirmSell(){return confirmSell},set confirmSell(v){confirmSell=v},get shake(){return shake},set shake(v){shake=v},get sellIndex(){return sellIndex},set sellIndex(v){sellIndex=v},get gainXp(){return gainXp},get updateSkillButton(){return updateSkillButton},get rand(){return rand},get mechanicsEnv(){return mechanicsEnv}});
})();
