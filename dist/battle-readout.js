// The readout is a pure observer. No stat recalculation, simulation timer or
// random number is advanced when a player opens it or inspects an icon.
(()=>{
'use strict';
const D=window.document||document,C=window.GAME_CONFIG,items=new Map(C.items.map(i=>[i.id,i]));
window.ArenaIcons?.install(C);
const runes=new Map(window.RUNE_DATA_V8.runes.map(r=>[r.key,r]));
const colors={PRECISION:'#ffd372',SORCERY:'#b19aff',DOMINATION:'#ff7565',RESOLVE:'#68e1ad',INSPIRATION:'#7edbff'};
const shards={adaptive:['AdaptiveForce','适应之力','+9 法强 / +5.4 攻击力'],attackSpeed:['AttackSpeed','攻击速度','+10% 攻速'],haste:['CDRScaling','技能急速','+8 技能急速'],moveSpeed:['MovementSpeed','移动速度','+2.5% 移速'],scalingHealth:['HealthScaling','成长生命','随等级获得 10–200 生命'],health:['HealthPlus','生命值','+65 生命'],tenacity:['Tenacity','韧性','+15% 韧性与减速抗性']};
const timed={Conqueror:'conquerorUntil',LethalTempo:'tempoUntil',HailOfBlades:'hailUntil',FirstStrike:'firstUntil',Aftershock:'aftershockUntil',SecondWind:'secondWindUntil',StormraidersSurge:'stormUntil',NimbusCloak:'nimbusUntil',FleetFootwork:'fleetUntil',ShieldBash:'shieldBashUntil',Unflinching:'unflinchingUntil',SuddenImpact:'impactUntil',BonePlating:'boneUntil',GraspOfTheUndying:'graspReadyUntil'};
const stacks={Conqueror:'conqueror',LethalTempo:'tempo',DarkHarvest:'harvest',GrislyMementos:'mementos',GraspOfTheUndying:'graspHp',LegendAlacrity:'legend',LegendBloodline:'legend',LegendHaste:'legend',ManaflowBand:'manaflow',JackOfAllTrades:'jackStacks',Overgrowth:'overgrowthHp',GatheringStorm:'gathering',BiscuitDelivery:'biscuitGranted',HailOfBlades:'hailCount',BonePlating:'boneHits',FleetFootwork:'energy'};
const fields={heartsteel:'heartsteelHp',deadman:'momentum',randuin:'randuin',nature:'nature',archangel:'tearMana',MANAMUNE:'tearMana',WHISPERING_CIRCLET:'tearMana',C_3070:'tearMana',SWORD_OF_THE_OCCULT:'gloryStacks',MEJAIS_SOULSTEALER:'gloryStacks'};
const fields22={ROD_OF_AGES:'roa',HUBRIS:'hubris',RAPID_FIRECANNON:'charge',STATIKK_SHIV:'charge',STORMRAZOR:'charge',VOLTAIC_CYCLOSWORD:'charge',REFILLABLE_POTION:'refill'};
const cd22={YUN_TAL_WILDARROWS:'yuntal',BASTIONBREAKER:'bastion',FIENDHUNTER_BOLTS:'fiend',EXPERIMENTAL_HEXPLATE:'hexplate',IMMORTAL_SHIELDBOW:'lifeline',MAW_OF_MALMORTIUS:'lifeline',PROTOPLASM_HARNESS:'lifeline',C_3155:'lifeline'};
const blade=new Set(['trinity','lich','ICEBORN_GAUNTLET','C_3057','ESSENCE_REAVER','DUSK_AND_DAWN']);
const getId=i=>typeof i==='string'?i:i?.id;
function runeView(u,id,t){
 const s=u.runeState||{},cfg=runes.get(id)?.numbers||{};
 let end=s[timed[id]]||0,count=s[stacks[id]]||0,active=false,cd=s.cooldowns?.[id]||0,unit='层';
 if(/Hunter$/.test(id))count=s.hunters?.length||0;
 if(id==='PressTheAttack')active=!!s.ptaActive;
 if(id==='LastStand')active=u.hp>0&&u.hp/u.maxHp<(cfg.healthStart||.6);
 if(id==='Transcendence')count=(cfg.hasteLevels||[5,8]).filter(l=>u.level>=l).length;
 if(id==='RelentlessHunter')active=t-(s.combatAt??-99)>8;
 if(id==='Celerity')active=!!u.speed;
 if(id==='GraspOfTheUndying'||id==='Overgrowth')unit='生命';
 if(id==='ManaflowBand')unit='法力';
 if(id==='FleetFootwork')unit='充能';
 if(id==='GatheringStorm')unit='加成';
 if(id==='AbsoluteFocus')active=!!s.absoluteFocus;
 if(id==='ApproachVelocity')active=!!s.approaching;
 if(id==='Waterwalking')active=!!s.waterwalking;
 if(id==='UnsealedSpellbook')cd=s.spellbook?.readyAt||0;
 if(id==='HextechFlashtraption')cd=s.hexReadyAt||0;
 if(id==='MagicalFootwear'){active=!!s.boots;cd=active?0:s.bootsTime||cfg.grantTime||720}
 if(id==='Conditioning'){active=t>=(cfg.triggerTime||720);cd=active?0:cfg.triggerTime||720}
 if(id==='SummonAery')active=!!s.aery;
 if(id==='TripleTonic')count=s.tonicsGranted?.length||0;
 if(id==='HailOfBlades'&&!s.hailActive||id==='BonePlating'&&end<=t)count=end=0;
 if(id==='PressTheAttack'||id==='Electrocute'||id==='Demolish'){
   const pre=id==='PressTheAttack'?'pta:':id==='Electrocute'?'electro:':'demolish:';
   for(const k in s.targets)if(k.startsWith(pre)){
     const r=s.targets[k],n=r.hits?r.hits.filter(h=>t-(h.time??h.at??h)<(cfg.window||3)).length:t-r.at<(id==='Demolish'?10:4)?r.count:0;
     count=Math.max(count,n||0);
   }
 }
 return {cd:Math.max(0,cd-t),left:Math.max(0,end-t),count:Math.floor(count),cap:Number(cfg.stacks||cfg.maxStacks||cfg.hits)||(id==='FleetFootwork'?100:0),unit,active:active||end>t}
}
function itemView(u,id,t){
 const s=u.itemState||{},d=s.v22||{},z=s.cooldowns||{},v=d.cd||{},p=s.v12||{};
 let count=s[fields[id]]||d[fields22[id]]||0,end=0,unit='层';
 if(id==='cleaver'){for(const target of Object.values(s.targets?.cleaver||{}))if(target.until>t){count=Math.max(count,target.count||0);end=Math.max(end,target.until)}}
 if(id==='KRAKEN_SLAYER')count=p.kraken||0;
 if(id==='GUINSOOS_RAGEBLADE'){end=p.rageUntil;count=end>t?p.rageStacks:0}
 if(id==='SPEAR_OF_SHOJIN'){end=p.shojinUntil;count=end>t?p.shojinStacks:0}
 if(id==='COSMIC_DRIVE')end=p.cosmicUntil;
 if(id==='ZEKES_CONVERGENCE')end=p.zekeUntil;
 if(id==='WINTERS_APPROACH'){count=p.winterMana||0;unit='法力'}
 if(id==='phantom'){end=s.phantomUntil;count=end>t?s.phantom:0}
 if(id==='TERMINUS')count=(d.lightUntil>t?d.light:0)+(d.darkUntil>t?d.dark:0);
 if(id==='CULL')count=d.cull||0;
 if(id==='CHRONO_PISTOLS')end=u.chronoUntil;
 if(id==='BEAST_SABER')end=u.beastStrikeUntil;
 if(id==='SEISMIC_GAUNTLET')end=u.gauntletPunchUntil;
 if(id==='DUSKVEIL_BLADE')end=u.duskUntil;
 const field=({HUBRIS:'hubrisUntil',ENDLESS_HUNGER:'feastUntil',PROTOPLASM_HARNESS:'protoUntil',VOLTAIC_CYCLOSWORD:'cycloUntil',ACTUALIZER:'actUntil',DORANS_SHIELD:'shieldRegenUntil',TITANIC_HYDRA:'titanUntil',UMBRAL_GLAIVE:'umbralUntil',STAFF_OF_FLOWING_WATER:'staffUntil',ARDENT_CENSER:'ardentUntil',BANDLEPIPES:'pipeUntil'})[id];
 if(field)end=d[field];
 if(id==='heartsteel')unit='生命';
 if(fields[id]==='tearMana')unit='法力';
 if(fields22[id]==='charge'||id==='deadman')unit='充能';
 if(id==='deathdance'){count=(s.bleed||[]).reduce((sum,b)=>sum+(b.remaining||0),0);unit='待结算'}
 if(id==='YUN_TAL_WILDARROWS'){end=d.yunUntil;count=(d.yuntal||0)*100;unit='暴击%'}
 if(id==='EXPERIMENTAL_HEXPLATE')end=d.hexUntil;
 if(id==='FIENDHUNTER_BOLTS'&&d.fiend){end=d.fiend.until;count=end>t?d.fiend.left:0;unit='发'}
 if(id==='guardian')end=s.revivingUntil;
 if(id==='randuin')end=s.randuinUntil;
 if(id==='nature')end=s.natureUntil;
 if(blade.has(id))end=s.spellbladeUntil;
 const cd=Math.max((id==="BEAST_SABER"?u.beastStrikeCd:id==="SEISMIC_GAUNTLET"?u.gauntletPunchCd:id==="DEFENSE_MATRIX"?u.ejectReadyAt:0)||0,z[id]||0,z['v12:'+id]||0,v['a:'+id]||0,v[cd22[id]]||0,blade.has(id)?z.spellblade||0:0);
 let note='';
 if(id==='heartsteel'){
    let charging=0,ready=0,soon=Infinity;
    for(const q of Object.values(s.targets?.heartsteel||{})){
      if(q.cooldown>t)soon=Math.min(soon,q.cooldown-t);
      else if(q.chargeAt!=null){charging++;if(t-q.chargeAt>=(window.ItemSystem?.defaults?.heartsteel?.charge||3))ready++}
    }
    if(charging)note='充能目标 '+charging+' · 可触发 '+ready;
    if(soon<Infinity)note+=(note?'   ':'')+'最近目标冷却 '+fmt(soon);
 }
 const muted=!!window.ItemPassivesV20?.suppressed?.(u,id);
 return {cd:Math.max(0,cd-t),count:Math.floor(count),unit,note,active:!muted&&end>t,left:Math.max(0,(end||0)-t),muted}
}
function describe(id,kind){
 if(kind==='shard'){const [pic,name,text]=shards[id]||[];return {name,text,icon:'assets/runes/StatMods'+pic+'Icon.png',color:'#99bece',kind,id}}
 if(kind==='rune'){const r=runes.get(id);if(!r)return;
 return {name:r.name,text:r.description,icon:'assets/runes/'+id+'.png',color:colors[r.tree]||'#93cefe',id,kind}}
 const d=items.get(id);if(!d)return;
 const a=window.ItemPassivesV20?.parse(d)||[],t=a.length?a.map(v=>[v.name,v.text].filter(Boolean).join(' · ')).join('\n'):d.passive;
 return {name:d.name,text:[d.statText,t].filter(Boolean).join('\n')||d.desc||'属性常驻生效',color:colors[{physical:'PRECISION',magic:'SORCERY',defense:'RESOLVE'}[d.category]]||'#8ecff6',icon:d.iconUrl,kind,id}
}
const fmt=t=>t>=10?Math.ceil(t)+'秒':t.toFixed(1)+'秒';
function status(row,t,verbose){
 const q=row.value||{},s=[];
 if(q.muted)return '同名被动受限';
 if(q.count)s.push(q.count+(q.cap?'/'+q.cap:'')+' '+q.unit+(q.cap&&q.count>=q.cap?' · 已叠满':''));if(verbose&&q.note)s.push(q.note);
 if(q.left>0)s.push('持续 '+fmt(q.left));else if(q.active)s.push('生效中');
 if(q.cd>0)s.push('冷却 '+fmt(q.cd));
 if(row.last>t-.9)s.push('已触发');
 if(verbose&&row.hits)s.push('本局提示 '+row.hits+' 次');
 if(verbose&&row.amount)s.push('累计伤害 '+Math.round(row.amount));
 return s.join('   ')||(row.kind==='shard'?'常驻':'已装备');
}
function makeHud(){
 const arena=D.getElementById('arena'),box=D.createElement('section');
 box.id='effectDeck';box.hidden=true;
 box.innerHTML='<div id="effectRow"><button id="effectToggle" aria-expanded="false" aria-label="查看符文与装备效果"><i></i>效果</button><div id="effectBadges"></div></div><div id="effectPanel" hidden><header><strong>战斗效果</strong><button id="effectClose" aria-label="关闭">×</button></header><div id="effectTabs"></div><div id="effectDesc"><img alt=""><div><b></b><small></small></div></div><div id="effectBody"></div><div id="effectHistory"></div><div id="effectPerf"></div></div>';
 arena.append(box);
 const el=id=>box.querySelector('#'+id),panel=el('effectPanel'),toggle=el('effectToggle'),tabs=el('effectTabs'),badges=el('effectBadges'),heading=el('effectDesc');
 let rows=[],focus=null,last='',recent=[],lastLog='',buttons=new Map,diagnostics='';
 function open(row){
   if(!row)return;
   panel.hidden=false;toggle.setAttribute('aria-expanded','true');
   focus=row;heading.querySelector('img').src=row.icon;heading.querySelector('b').textContent=row.name;el('effectBody').textContent=row.text;
   heading.style.color=row.color;
   for(const r of rows)r.btn.classList.toggle('chosen',r===row);
   heading.querySelector('small').textContent=status(row,now,true)
 }
 function close(){panel.hidden=true;toggle.setAttribute('aria-expanded','false')}
 toggle.onclick=()=>panel.hidden?open(focus||rows[0]):close();el('effectClose').onclick=close;
 box.addEventListener('pointerdown',e=>e.stopPropagation());
 D.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 function button(r){
   const b=D.createElement('button');b.className='procBadge';b.type='button';b.title=r.name;b.ariaLabel=r.name;
   b.style.setProperty('--tint',r.color);const im=D.createElement('img');im.src=r.icon;im.alt='';im.draggable=false;
   b.append(im,D.createElement('em'),D.createElement('span'));let timer;
   const cancel=()=>clearTimeout(timer);
   b.onpointerdown=()=>{cancel();timer=setTimeout(()=>open(r),360)};
   b.onpointerup=b.onpointercancel=b.onpointerleave=cancel;b.oncontextmenu=e=>e.preventDefault();
   b.onclick=()=>{cancel();open(r)};return b
 }
 function rebuild(list){
   const prev=focus;rows=list;tabs.replaceChildren();badges.replaceChildren();buttons.clear();last='';focus=null;
   let kind='';
   for(const r of rows){
     if(r.kind!==kind){
       kind=r.kind;let label=D.createElement('label');label.textContent=({rune:'符文',item:'装备',shard:'碎片'})[kind];tabs.append(label);
     }
     r.btn=button(r);tabs.append(r.btn);
   }
   if(!panel.hidden){if(rows.length)open(rows.find(r=>prev?.id===r.id)||rows[0]);else close()}
 }
 function paint(b,r){
   const v=r.value,cd=v.cd,hot=r.last>now-.85;
   b.classList.toggle('on',hot||!!v.active);
   b.classList.toggle('full',!!v.cap&&v.count>=v.cap);
   if(v.left>0){
    b.dataset.timer='1';b.style.setProperty('--remain',Math.round(360*v.left/(r.duration||v.left))+'deg');
   }else delete b.dataset.timer;
   b.title=r.name+' · '+status(r,now,false);b.ariaLabel=b.title;
   if(v.count>b._count||hot&&r.last!==b._activated){
    b.classList.remove('procPop');void b.offsetWidth;b.classList.add('procPop');
   }
   b._count=v.count;b._activated=r.last;
   b.classList.toggle('muted',!!v.muted);
   let label=cd>0?String(Math.ceil(cd)):v.left>0?String(Math.ceil(v.left)):'';
   if(b.lastElementChild.textContent!==label)b.lastElementChild.textContent=label;
   const n=v.count>0?String(v.count):'';
   if(b.children[1].textContent!==n)b.children[1].textContent=n;
   if(cd>0||b.dataset.cool)b.style.setProperty('--progress',Math.ceil(360*cd/(r.peak||cd||1))+'deg');
   if(cd>0)b.dataset.cool='1';else delete b.dataset.cool;
 }
 let now=0;
 return {box,close,rebuild,clear(){recent=[];close();lastLog='';el('effectHistory').textContent=''},
   record(r,t){
     recent.unshift(Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'  '+r.name);recent.length=Math.min(3,recent.length);
   },
   tick(t){
     now=t;
     let live=rows.filter((r,i)=>!i||r.value.active||r.last>t-1.5||r.value.cd>0||r.value.count>0)
       .sort((a,b)=>(b.last||0)-(a.last||0)||Number(b.value.active)-Number(a.value.active)).slice(0,6);
     const sig=live.map(v=>v.key).join(',');
     if(sig!==last){
       const nodes=live.map(r=>{if(!buttons.has(r.key))buttons.set(r.key,button(r));return buttons.get(r.key)});
       badges.replaceChildren(...nodes);last=sig;
     }
     for(const r of live)paint(buttons.get(r.key),r);
     if(panel.hidden||!focus)return;
     for(const r of rows)paint(r.btn,r);
     const detail=heading.querySelector('small'),line=status(focus,t,true);
     if(detail.textContent!==line)detail.textContent=line;
     const data=D.getElementById('game').dataset.diagnostics;
     if(data&&data!==diagnostics){
       diagnostics=data;
       const metrics=JSON.parse(data);
       const fps=Number(metrics.fps)||0;
       el('effectPerf').textContent=Math.round(fps)+' FPS    ·    95% 帧耗 ≤ '+(metrics.p95Ms||0).toFixed(1)+' ms    ·    绘制 '+(metrics.draw?.calls??'—')+' 次';
     }
     const log=recent.join('     ');if(lastLog!==log){el('effectHistory').textContent=log;lastLog=log}
   }
 }
}

let g,hud,owner,lastTime=-1,next=0,rows=[],signature='',byKey=new Map,visible,tracker;
const bursts=[],recent=new Map,icons=new Map;
function seen(u){return u&&(u.team===owner.team||g.visibleTo(owner,u))}
function push(u,target,key,color,icon,shape){
 if(!seen(u)||u.invisible>0&&u.team!==owner.team)return;
 const p=target&&seen(target)?target:u,t=g.time,hash=u.id+':'+key;
 if((recent.get(hash)??-2)>t-.25)return;recent.set(hash,t);
 if(bursts.length>=32)bursts.shift();
 let img=icons.get(key);
 if(!img&&icon){img=new Image();img.src=icon;icons.set(key,img)}
 bursts.push({x:p.x,y:p.y,unit:p,source:u,at:t,color,shape,img,phase:(u.angle||0)+(key.length%7)*.56});
}
function signal(u,target,id,kind,amount=0){
 const row=owner===u?byKey.get(kind+':'+id):null;
 if(!row&&(!seen(u)||!id||(recent.get(u.id+':'+kind+id)??-2)>g.time-.25))return;
 const r=row||describe(id,kind);if(!r)return;
 if(row){
   if(amount>0)row.amount=(row.amount||0)+amount;
   if((row.last??-1)>g.time-.32)return;
   row.last=g.time;row.hits=(row.hits||0)+1;hud.record(row,g.time);
 }
 const shape=kind==='rune'?({PRECISION:0,DOMINATION:1,SORCERY:2,INSPIRATION:3,RESOLVE:4}[runes.get(id)?.tree]??2):({physical:1,defense:4,magic:2}[items.get(id)?.category]??3);
 push(u,target,kind+id,r.color,r.icon,shape);
}
const mapped={RuneFootwearGranted:'MagicalFootwear',RuneSummonerSwapped:'UnsealedSpellbook',RuneSkillPointGranted:'TripleTonic',RuneProjectileStarted:'SummonAery'};
function event(e){
 if(!owner||g.state!=='playing'||g.player!==owner)return;
 if(e.type==='DamageApplied'&&!e.itemId&&!e.runeKey)return;
 if((e.type==='HealingApplied'||e.type==='ShieldApplied')&&!e.itemId&&!e.runeKey)return;
 const u=g.units.find(v=>v.id===e.sourceId);if(u?.type!=='hero')return;
 const t=e.sourceId===e.targetId?u:g.units.find(v=>v.id===e.targetId);
 if(e.type==='AbilityCommitted'){
   if(!Number.isInteger(e.abilityId)||e.abilityId<0||e.abilityId>3||u.hero==='anran'&&e.abilityId===2)return;
   const n=e.abilityId;
   push(u,null,'skill'+n,C.heroes[u.hero]?.color||'#8dedff',null,n+5);return
 }
 if(e.type==='WardPlaced'&&!e.deep)return;
 let id=e.itemId||e.runeKey||mapped[e.type]||(e.type==='WardPlaced'?'DeepWard':null);
 if(id==='GLORY')id=u.items?.map(getId).find(x=>fields[x]==='gloryStacks');
 if(!id)return;
 signal(u,t,id,e.itemId?'item':'rune',e.type==='DamageApplied'?e.amount:0);
}
function reset(u){
 owner=u;lastTime=-1;next=0;recent.clear();bursts.length=0;rows=[];byKey.clear();signature='';hud.clear();
}
function update(u,t){
 const s=u.runeState||{},page=u.runePage||{},r=s.selected||[page.keystone,...page.main||[],...page.minor||[]].filter(Boolean);
 const list=(u.items||[]).map(getId),sh=page.shards||[],sig=r.join('/')+'|'+list.join('/')+'|'+sh.join('/');
 if(signature!==sig){
   signature=sig;const old=byKey;byKey=new Map;rows=[];
   for(const [kind,ids] of [['rune',r],['item',list],['shard',sh]]){
     for(const id of ids){
       const key=kind+':'+id,entry=old.get(key)||describe(id,kind);
       if(!entry)continue;
       const row=byKey.has(key)?{...entry,key:key+rows.length}:entry;
       if(!row.key)row.key=key;
       rows.push(row);byKey.set(row.key,row);
     }
   }
   hud.rebuild(rows);
 }
 for(const r of rows){
   const v=r.kind==='shard'?{cd:0}:r.kind==='item'?itemView(u,r.id,t):runeView(u,r.id,t),p=r.value;
   if(p&&!v.muted&&(
     (v.active&&!p.active)||v.cd>p.cd+.25||
     v.count>p.count&&!['充能','待结算'].includes(v.unit)&&r.id!=='Electrocute'&&r.id!=='PressTheAttack'||
     v.unit==='充能'&&v.count>=100&&p.count<100))signal(u,null,r.id,r.kind);
   r.duration=v.left>0?Math.max(r.duration||0,v.left):0;r.peak=v.cd>0?Math.max(r.peak||0,v.cd):0;r.value=v;
 }
 hud.tick(t);
}
function prepare(game){
 if(!game||!D?.getElementById('arena')?.append)return [];
 if(!hud){
   g=game;hud=makeHud();
   for(const type of ['AbilityCommitted','DamageApplied','ShieldApplied','HealingApplied','ItemEffect','RuneFeedback','WardPlaced',...Object.keys(mapped)])g.mechanics.core.on(type,event);
 }
 const t=g.time,u=g.player;
 if(g.state!=='playing'||!u){hud.box.hidden=true;return []}
 if(owner!==u||t<lastTime-.05)reset(u);
 hud.box.hidden=false;lastTime=t;
 if(t>=next){next=t+.1;update(u,t);if(recent.size>100)for(const [key,stamp] of recent)if(t-stamp>1)recent.delete(key)}
 let n=0;
 for(const b of bursts){
   if(t-b.at>.52||!seen(b.source)||!seen(b.unit))continue;
   bursts[n++]=b;
 }
 bursts.length=n;return bursts;
}
// 小屏同一位置最多显示三种效果。使用短的几何动画区分触发类别，避免团战反复分配贴图。
function procMark(ctx,b,f){
 const r=18+24*f;
 ctx.save();ctx.translate(b.x,b.y-8);ctx.globalAlpha=(1-f)*.88;
 ctx.strokeStyle=b.color;ctx.fillStyle=b.color;ctx.lineWidth=3.1-f*2;ctx.lineCap='round';
 ctx.beginPath();
 if(b.shape===4){
  ctx.moveTo(0,-r);ctx.lineTo(r*.8,-r*.55);ctx.quadraticCurveTo(r*.84,r*.55,0,r);
  ctx.quadraticCurveTo(-r*.84,r*.55,-r*.8,-r*.55);ctx.closePath();
 }else if(b.shape===1){
  ctx.moveTo(4,-r*1.8);ctx.lineTo(-10,-r*.36);ctx.lineTo(8,-r*.44);ctx.lineTo(-3,r*.65);
 }else{
  ctx.rotate(b.phase+f*1.2);
  const n=b.shape===0?3:b.shape===2?6:4;
  for(let i=0;i<n;i++){ctx.rotate(2*Math.PI/n);ctx.moveTo(r,0);ctx.arc(0,0,r,0,Math.PI/n);ctx.lineTo(r*.70*Math.cos(Math.PI/n),r*.70*Math.sin(Math.PI/n))}
 }
 ctx.stroke();ctx.restore();
}
const marked=new Map();
function draw(ctx,t,inFrame){
 marked.clear();
 for(let i=bursts.length-1;i>=0;i--){
  const b=bursts[i],u=b.unit;if(!b.img||!inFrame(u,180))continue;
  const slot=marked.get(u.id)||0;if(slot>=3)continue;
  marked.set(u.id,slot+1);
  const f=Math.max(0,Math.min(1,(t-b.at)/.52)),sz=15+4*Math.sin(Math.PI*f);
  procMark(ctx,b,f);
  if(!b.img.naturalWidth)continue;
  ctx.save();ctx.translate(u.x+42+slot*35,u.y-94*(u.visualScale||1)-f*26);ctx.globalAlpha=Math.min(1,(1-f)*3);
  ctx.beginPath();ctx.arc(0,0,sz,0,Math.PI*2);ctx.fillStyle='#07111e';ctx.fill();ctx.strokeStyle=b.color;ctx.lineWidth=2;ctx.stroke();ctx.clip();
  ctx.drawImage(b.img,-sz+1,-sz+1,sz*2-2,sz*2-2);ctx.restore();
 }
}
window.BattleReadout={prepare,draw,describe,itemView,runeView,get rows(){return rows},bursts};
})();