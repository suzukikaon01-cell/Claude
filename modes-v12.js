/* Independent ARAM geometry, selection and life rules. No champion range scaling. */
(()=>{'use strict';
 const C=GAME_CONFIG,copy=o=>JSON.parse(JSON.stringify(o));let srMap=C.map,selection=null;
 C.heroKillExperience=35;C.heroAssistExperience=20;
 C.xpCatchup={grace:.5,perLevel:.10,cap:.30};
 // 在扩展英雄也完成注册后统一应用，保留已有的更大幅度修正，不重复相乘。
 const table=window.ARAM_HERO_BALANCE||{};
 for(const [id,b] of Object.entries(table)){
  if(!C.heroes[id])continue;
  const a=(C.heroParams[id]??={}).ARAM??={},ranged=b.type==='ranged';
  const dealt=b.damage_dealt_multiplier??1,taken=b.damage_taken_multiplier??1;
  b.damage_dealt_multiplier=ranged?Math.min(.95,dealt):Math.max(1.05,dealt);
  b.damage_taken_multiplier=ranged?Math.max(1.05,taken):Math.min(.95,taken);
  Object.assign(a,{v21Type:ranged?'ranged':'melee',damage_dealt_multiplier:b.damage_dealt_multiplier,damage_taken_multiplier:b.damage_taken_multiplier});
 }
 const registry=window.GameModeRegistry={TRAINING:{id:'TRAINING',name:'训练场 · 单挑地图'},SR:{id:'SR',name:'召唤师峡谷 5v5'},ARAM:{id:'ARAM',name:'极地大乱斗 5v5'}};
 const aram=()=>C.gameModeId==='ARAM',p=()=>C.aram;
 function transform(q,inverse=false){let angle=(p().orientation_degrees||0)*Math.PI/180*(inverse?-1:1),c=C.world/2,x=q.x-c,y=q.y-c;return{...q,x:c+x*Math.cos(angle)-y*Math.sin(angle),y:c+x*Math.sin(angle)+y*Math.cos(angle)}}
 function cards(random=Math.random,fixed=null){let ids=Object.keys(C.heroes),n=p().team_size;if(ids.length<n)throw Error('英雄不足，无法组成5人队伍');let shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},pool=shuffle(ids),offers=pool.slice(0,p().champion_card_count);if(offers.length<p().blessed_card_max&&pool.length>offers.length&&random()<p().blessed_card_chance)offers.push(pool[offers.length]);let chosen=fixed&&ids.includes(fixed)?fixed:offers[0],allies=shuffle(ids.filter(id=>id!==chosen&&!offers.includes(id))).concat(offers.filter(id=>id!==chosen)).slice(0,n-1),bench=pool.filter(id=>id!==chosen&&!allies.includes(id));return{offers,chosen,allies,bench,enemies:shuffle(ids).slice(0,n)}}
 function choose(id){if(!selection||![...selection.offers,...selection.bench].includes(id)||selection.allies.includes(id))return false;let old=selection.chosen;selection.chosen=id;selection.bench=selection.bench.filter(x=>x!==id);if(!selection.bench.includes(old))selection.bench.push(old);return true}
 function makeMap(){let a=p(),y=a.bridge_center_y,half=a.bridge_width/2,walls=[];let map={id:'ARAM_FROZEN_BRIDGE',name:'冰霜深渊',bases:copy(a.bases),paths:[[copy(a.bases[0]),{x:4000,y},{x:7500,y},{x:11000,y},copy(a.bases[1])]],river:[],riverWidth:0,pits:[],camps:[],clearings:[],trails:[],bushes:copy(a.bushes),walls,wallContains:srMap.wallContains,queryWalls:()=>walls,towerPoint:(lane,team,tier)=>copy(a.tower_positions[team][tier]),revision:0};
 for(let sign of [-1,1])walls.push({x:(a.bridge_min_x+a.bridge_max_x)/2,y:y+sign*(half+90),w:a.bridge_max_x-a.bridge_min_x,h:180,angle:0,kind:'ice'});
 map.bases=map.bases.map(q=>transform(q));map.paths=map.paths.map(path=>path.map(q=>transform(q)));map.bushes=map.bushes.map(q=>({...transform(q),angle:(a.orientation_degrees||0)*Math.PI/180,
   polygonVertices:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>transform({x:q.x+i*q.w/2,y:q.y+j*q.h/2}))}));
 map.brushContains=srMap.brushContains;for(let w of walls)Object.assign(w,transform(w),{angle:(a.orientation_degrees||0)*Math.PI/180});map.towerPoint=(lane,team,tier)=>transform(a.tower_positions[team][tier]);return map}

 // 单挑训练场：两塔各离中线 1150、射程 550（见 world.js 的 duelTowers），中间约 1200 码不在塔下。
 // 塔、水晶、泉水之间的间隔和原来一样，所以整张图两头各加长 300
 function makeTrainingMap(){
  let c=C.world/2,axis={x:Math.SQRT1_2,y:-Math.SQRT1_2},side={x:Math.SQRT1_2,y:Math.SQRT1_2},point=(along,across=0)=>({x:c+axis.x*along+side.x*across,y:c+axis.y*along+side.y*across}),bases=[point(-2300),point(2300)],walls=[];
  for(let across of [-1000,1000])walls.push({...point(0,across),w:5700,h:200,angle:-Math.PI/4,kind:'training-boundary'});
  for(let along of [-2850,2850])walls.push({...point(along),w:200,h:2200,angle:-Math.PI/4,kind:'training-boundary'});
  return{id:'TRAINING_DUEL_4600',name:'单挑训练场',bases,paths:[[bases[0],point(-1400),point(0),point(1400),bases[1]]],walls,bushes:[],camps:[],pits:[],river:[],riverWidth:0,trails:[],clearings:[],revision:1,axis,point,halfLength:2750,halfWidth:900,miniBounds:{x:c-2750,y:c-2750,width:5500},wallContains:srMap.wallContains,queryWalls:()=>walls,towerPoint:(lane,team)=>point(team?1150:-1150),nexusPoint:team=>point(team?1710:-1710)};
 }

 function activate(id='SR'){if(!registry[id])throw Error('未知游戏模式');C.gameModeId=id;Object.assign(C,id==='ARAM'?C.aramTowers:id==='TRAINING'?C.duelTowers:C.riftTowers);C.map=id==='ARAM'?makeMap():id==='TRAINING'?makeTrainingMap():srMap;
 // 泉台坐标独立于水晶。单挑和冰桥的路径端点本来就在出生区。
 C.map.fountains=C.map.bases.map((b,team)=>{
   const offset=id==='SR'?(team?670:-670):0;
   return {x:b.x+offset,y:b.y-offset,radius:id==='ARAM'?p().shop_radius:id==='TRAINING'?210:390};
 });
 return C.map}
 window.GameModes={registry,toWorld:q=>transform(q),toLocal:q=>transform(q,true),isARAM:aram,params:p,activate,cards,choose,get selection(){return selection},prepare(random=Math.random,fixed=null){selection=cards(random,fixed);return selection},blocked(x,y,r=20){if(C.gameModeId==='TRAINING'){let m=C.map,dx=x-C.world/2,dy=y-C.world/2;return Math.abs(dx*m.axis.x+dy*m.axis.y)+r>m.halfLength||Math.abs(-dx*m.axis.y+dy*m.axis.x)+r>m.halfWidth}if(aram()){let q=transform({x,y},true);x=q.x;y=q.y}return aram()&&(x-r<p().bridge_min_x||x+r>p().bridge_max_x||Math.abs(y-p().bridge_center_y)+r>p().bridge_width/2)},balance(u,k){return aram()?(C.heroParams[u.hero]?.ARAM?.[k]??(k.includes('multiplier')||k==='energy_regen_modifier'?1:0)):k.includes('multiplier')||k==='energy_regen_modifier'?1:0}};
 window.createModeRuntime=function(env,m){const now=env.time,units=env.units,live=u=>u&&u.hp>0&&!(u.death>0),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);let relics=[],pending=[],portals=[];
 function reset(){fountainLock.fill(null);relics=aram()?p().relic_positions.map((q,i)=>({...transform(q),id:i,readyAt:p().relic_first_spawn})):[];pending=[];portals=aram()?p().portal_positions.map((q,i)=>({...transform(q),team:i})):[]}
 function init(u){if(!aram())return;u.level=p().start_level;u.xp=0;u.skillPoints=p().start_level;u.suppressGoldFloat=true;u.gold=p().start_gold;u.suppressGoldFloat=false;u.aramShopOpen=true;u.aramPortal=null;u.lane=0;u.x=C.map.bases[u.team].x;u.y=C.map.bases[u.team].y+(units().filter(v=>v.type==='hero'&&v.team===u.team).length-2)*150;m.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana}
 function canShop(u){if(!aram())return null;return !!u&&(u.death>0||u.aramShopOpen&&distance(u,C.map.bases[u.team])<=p().shop_radius)}
 function respawn(u){Object.assign(u,C.map.bases[u.team]);u.dest=u.target=null;u.aramShopOpen=true;u.aramPortal=null;u.aramPortalReady=now()}
 function deathTime(){let curve=p().respawn_curve,i=curve.findLastIndex(x=>x.time<=now());return curve[Math.max(0,i)].seconds}
 function addRelicHeal(t){m.heal(t,(p().relic_heal_flat+(t.maxHp-t.hp)*p().relic_heal_missing_pct)*p().healing_multiplier,t,{mapRelic:true});if(t.maxMana>0)t.mp=Math.min(t.maxMana,t.mp+(t.maxMana-t.mp)*p().relic_mana_missing_pct)}
 // V19：推塔键在靠近己方传送门时变为传送键。near=在交互范围内；ready=当前确实可以传送（无冷却、未被控制）。
 function portalState(u){if(!aram()||!live(u))return{near:false,ready:false};let near=portals.some(v=>v.team===u.team&&distance(v,u)<=p().portal_interact_range);let ready=near&&!m.core.hardLocked(u)&&!(u.root>0)&&!u.pendingCast&&!(u.untargetable>0)&&!u.aramPortal&&!(u.aramPortalReady>now());return{near,ready,cooldown:Math.max(0,(u.aramPortalReady||0)-now())}}
 function portal(u){if(!aram()||!live(u)||m.core.hardLocked(u)||u.root>0||u.pendingCast||u.untargetable>0||u.aramPortal||u.aramPortalReady>now())return false;let entry=portals.find(v=>v.team===u.team&&distance(v,u)<=p().portal_interact_range);if(!entry)return false;let towers=units().filter(t=>t.type==='tower'&&t.team===u.team&&live(t)).sort((a,b)=>a.tier-b.tier),t=towers[0];if(!t)return false;let goal=(()=>{let b=C.map.bases[u.team],d=distance(t,b);return{x:t.x+(b.x-t.x)/d*p().portal_reach_radius,y:t.y+(b.y-t.y)/d*p().portal_reach_radius}})(),to=env.blocked(goal.x,goal.y,u.radius||22)?(C.map.nearestLegal?.(goal,u.radius||22)||goal):goal;// V19：防御塔有实体碰撞后，从塔中心出发的 safePoint 会立即被挡住，直接校验落点。
 if(env.blocked(to.x,to.y,22))return false;m.interrupt(u,'aram-portal');m.cancelAttack(u);u.aramPortal={start:now(),end:now()+p().portal_duration,from:{x:u.x,y:u.y},to,targetId:t.id};for(let type of ['SUPPRESSION','UNTARGETABLE','DAMAGE_IMMUNITY'])m.core.apply(u,type,p().portal_duration,u,{tag:'ARAM_PORTAL',tenacity:false});u.aramShopOpen=false;env.line(u,to,'#9be1ff',12,p().portal_duration);return true}
 function tickHero(u,dt){if(!aram())return;if(u.aramShopOpen&&distance(u,C.map.bases[u.team])>p().shop_radius)u.aramShopOpen=false;if(!live(u))return;env.gainXp(u,p().auto_xp_per_second*dt/(C.experienceMultiplier||1)/p().kill_xp_multiplier);let v=u.aramPortal;if(v&&now()>=v.end){let t=units().find(t=>t.id===v.targetId&&live(t));if(t&&!env.blocked(v.to.x,v.to.y,22)){u.x=v.to.x;u.y=v.to.y;m.core.spatial.update(u);m.core.settle(u);m.core.emit('ARAMPortalCompleted',u,t)}m.core.remove(u,s=>s.tag==='ARAM_PORTAL','portal-complete');u.aramPortal=null;u.aramPortalReady=now()+p().portal_cooldown}}
 function worldTick(){if(!aram())return;for(let r of relics){if(r.readyAt>now())continue;let who=units().filter(u=>u.type==='hero'&&live(u)&&!u.untargetable&&distance(u,r)<65).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0];if(!who)continue;r.readyAt=now()+p().relic_respawn;addRelicHeal(who);pending.push({at:now()+p().relic_aoe_delay,x:r.x,y:r.y,team:who.team});env.ring(r.x,r.y,p().relic_aoe_radius,'#a5ffd2',p().relic_aoe_delay);m.core.emit('ARAMRelicClaimed',who,null,{relicId:r.id})}for(let q of pending)if(!q.done&&now()>=q.at){q.done=true;for(let u of units())if(u.type==='hero'&&u.team===q.team&&live(u)&&distance(u,q)<=p().relic_aoe_radius)addRelicHeal(u)}pending=pending.filter(x=>!x.done);}
 // V19 泉水防御：对英雄和小兵都生效；每个泉水同一时间只锁定一个目标，直到其死亡或离开范围；每秒500真实伤害（每0.25秒结算）。
 const fountainLock=[null,null];
 function fountainTick(dt){if(C.gameModeId==='TRAINING')return;let radius=aram()?p().fountain_defense_radius:C.map.fountains[0].radius,dps=aram()?p().fountain_damage:(C.fountainDamage??500);
  C.map.fountains.forEach((b,team)=>{let valid=t=>live(t)&&t.team!==team&&['hero','minion'].includes(t.type)&&!(t.untargetable>0)&&!t.tentacle&&distance(b,t)<=radius;let t=fountainLock[team];if(!valid(t)){t=units().filter(valid).sort((a,c)=>distance(a,b)-distance(c,b))[0]||null;fountainLock[team]=t}if(!t)return;
   settleOverTime(t,'fountainDmg:'+team,dps*dt,now(),.25,v=>{m.deal(t,v,null,'true',{mapDamage:true,delayed:true,fountain:true});env.line?.(b,t,team?'#ff8a8a':'#8ad4ff',6,.2)})})}
 function structureProtected(t){if(!aram())return null;let own=units().filter(u=>u.team===t.team&&live(u));if(t.type==='tower'){if(t.tier===0)return false;if(t.tier===1)return own.some(u=>u.type==='tower'&&u.tier===0);return own.some(u=>u.type==='tower'&&u.tier<=1||u.type==='inhibitor')}
 if(t.type==='inhibitor')return own.some(u=>u.type==='tower'&&u.tier<=1);if(t.type==='nexus')return own.some(u=>u.type==='tower'||u.type==='inhibitor');return false}
 function rubble(t){if(!aram()||t.type!=='tower'||t.tier!==0||!p().tower_rubble_enabled)return;C.map.walls.push({...transform({x:transform(t,true).x,y:p().bridge_center_y+(t.team?1:-1)*(p().bridge_width/2-p().rubble_height/2)}),w:p().rubble_width,h:p().rubble_height,angle:(p().orientation_degrees||0)*Math.PI/180,kind:'rubble'});C.map.revision++;m.core.emit('ARAMTerrainChanged',t,null,{revision:C.map.revision})}
 function draw(ctx,time){if(!aram())return;for(let r of relics){ctx.strokeStyle=r.readyAt<=time?'#a5ffd2':'#657b91';ctx.lineWidth=5;ctx.beginPath();ctx.arc(r.x,r.y,40,0,Math.PI*2);ctx.stroke();ctx.fillStyle=r.readyAt<=time?'#a5ffd2':'#536477';ctx.fillRect(r.x-7,r.y-25,14,50);ctx.fillRect(r.x-25,r.y-7,50,14)}for(let r of portals){ctx.strokeStyle='#a8dfff';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(r.x,r.y,45,65,0,0,Math.PI*2);ctx.stroke()}for(let w of C.map.walls.filter(w=>w.kind==='rubble')){ctx.fillStyle='#718b9d';ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.angle||0);ctx.fillRect(-w.w/2,-w.h/2,w.w,w.h);ctx.restore()}}
 function minimap(ctx){if(!aram())return;for(let r of relics){ctx.fillStyle=r.readyAt<=now()?'#a5ffd2':'#637488';ctx.fillRect(r.x-65,r.y-65,130,130)}for(let r of portals){ctx.strokeStyle='#d7f5ff';ctx.lineWidth=30;ctx.beginPath();ctx.arc(r.x,r.y,120,0,Math.PI*2);ctx.stroke()}for(let w of C.map.walls.filter(w=>w.kind==='rubble')){ctx.fillStyle='#cad7e2';ctx.save();ctx.translate(w.x,w.y);ctx.rotate(w.angle||0);ctx.fillRect(-w.w/2,-w.h/2,w.w,w.h);ctx.restore()}}
 reset();return{fountainTick,fountainTarget:team=>fountainLock[team],init,reset,canShop,respawn,deathTime,portal,portalState,tickHero,worldTick,structureProtected,rubble,draw,minimap,relics:()=>relics,exportState:()=>({relics,pending,portals,walls:C.map.walls}),restore(s){relics=s?.relics||relics;pending=s?.pending||[];portals=s?.portals||portals;if(aram()&&s?.walls){C.map.walls.splice(0,C.map.walls.length,...s.walls);C.map.revision++}}};
 };
})();
