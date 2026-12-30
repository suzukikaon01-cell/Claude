/* 联机对战 · 玩家端
 * 对局在服务器上算，这里只做三件事：把操作发给服务器；把服务器发来的变化还原成 game.js 认识的单位和特效；平滑播放。
 * 画面、技能说明、商店等界面全部沿用单机代码。没有进入联机时，本文件不改动任何单机行为。 */
(()=>{'use strict';
const Net=window.RiftNet=window.RiftNet||{};
let g=null,S=null;// g：game.js 提供的接口；S：当前联机对局
const uiListeners=[];// 只负责画面、音效、阵亡回放的事件监听（不含会改数值的战斗逻辑）
const COUNTDOWN=new Set(['attackCd','stun','root','silence','slow','airborne','sleep','suppression','invisible','untargetable','invulnerable','ccImmune','healReduction','boost','asBuff','attackAnim','attackRecovery','castWindup','castRecovery','death','recall','shieldTime','tenacityTime','armorShredTime','guard','focus','empowered','spin','phaseDelay','chargeTimer']);
const STRUCTURE=new Set(['tower','nexus','inhibitor']);

// 音效在 game.js 初始化时就挂好了监听，这里先记下来，联机时由服务器转发的事件来触发
for(const name of ['createHeroAudio','createCombatAudio']){let make=window[name];const wrapped=(...args)=>{const api=make(...args);if(!api?.attach)return api;const attach=api.attach;
 api.attach=target=>{const isCore=typeof target?.on==='function',core=isCore?target:target?.core;if(!core)return attach.call(api,target);const spy=new Proxy(core,{get(o,k){if(k!=='on')return o[k];return(type,fn)=>{uiListeners.push([type,fn]);return o.on(type,fn)}}});return attach.call(api,isCore?spy:new Proxy(target,{get:(o,k)=>k==='core'?spy:o[k]}))};return api};
 // 本文件比音效脚本先加载，等它们定义好再包一层
 Object.defineProperty(window,name,{configurable:true,enumerable:true,get:()=>make&&wrapped,set(v){make=v}})}

Net.attach=b=>{g=b;const core=g.mechanics.core,on=core.on;
 // game.js 之后才挂上来的监听：分路任务会改数值，要排除；其余都是画面用的
 core.on=(type,fn)=>{const quest=/enabled\(\)/.test(String(fn));if(!quest)uiListeners.push([type,fn]);return on.call(core,type,fn)};Net.ready=true;Net.onReady?.()};

/* ---------- 进入和离开 ---------- */
const REBIND=['update','cast','learn','startAttack','stopAttack','recall','useSummoner','useEquipment','buy','confirmSell','undoPurchase','checkShopUndo','anvilChargeRetry','pause','lobby','saveCheckpoint','visibleTo'];
/** conn：{send(数组)}；info：{mode,team,unitId,hero,snap} */
Net.enter=(info,conn)=>{if(S)Net.leave(true);
 const saved=Object.fromEntries(REBIND.map(k=>[k,g[k]])),m=g.mechanics;
 S={info,conn,saved,mine:info.team,flip:info.team===1,names:[],units:new Map,all:[],shots:new Map,queue:[],waiting:new Map,offset:null,offs:[],lastT:0,lastAt:0,ahead:{on:false,x:0,y:0,log:[]},pace:{avg:0,owed:0},tickAt:0,busy:0,delay:.1,time:0,started:false,me:null,undo:0,joy:'0,0',joyAt:0,laser:'',ended:null,areas:[],hud:0,targets:null,stats:{bytes:0,messages:0,snaps:0},undoList:[],methods:[]};
 for(const k of ['pause','result','help','shop','heroInfo','lobby'])document.getElementById(k)?.classList.add('hidden');
 g.selectedMode=info.mode;g.selected=info.hero;window.GameModes.activate(info.mode);if(info.mode==='ARAM')window.GameModes.prepare(Math.random,info.hero);
 window.ConfigRuntime?.setState?.('playing');{const modes=window.GameModes,activate=modes.activate;if(S.flip)modes.activate=id=>turnMap(activate(id));try{g.setup()}finally{modes.activate=activate}}
 if(S.flip){const ms=g.modeRuntime.exportState();ms.portals?.splice(0,2,...ms.portals.map(p=>({...spot(p),team:1-p.team})).reverse())}
 g.units=[];g.shots=[];g.fx=[];g.floating=[];g.feed=[];g.kills=[0,0];const old=g.player;old.hp=0;m.core.spatial.rebuild([]);
 override();g.state='waiting';Net.active=true;return S};
Net.leave=silent=>{if(!S)return;const s=S;S=null;Net.active=false;for(const k of REBIND)g[k]=s.saved[k];for(const undo of s.methods.reverse())undo();s.unturn?.();g.units=[];g.shots=[];g.fx=[];g.joystick={x:0,y:0};if(!silent)g.lobby()};
Net.session=()=>S;Net.game=()=>g;

const send=(...a)=>S?.conn.send(a);
function patch(obj,key,fn){if(!obj)return;const had=Object.getOwnPropertyDescriptor(obj,key),old=obj[key];try{Object.defineProperty(obj,key,{configurable:true,writable:true,enumerable:true,value:fn})}catch{return}S.methods.push(()=>{if(had)Object.defineProperty(obj,key,had);else{delete obj[key];if(obj[key]!==old)obj[key]=old}})}
const offset=(p,u)=>[S.flip?Math.round(u.x-p.x):Math.round(p.x-u.x),S.flip?Math.round(u.y-p.y):Math.round(p.y-u.y)];

/* ---------- 红方视角 ----------
 * 和手游一样，红方玩家看到的整张地图绕中心转 180 度：自己的基地也在左下角。
 * 做法是把收到的坐标、方向全部转过来，把发出去的方向转回去，地图数据也转一份；
 * 于是镜头、小地图、摇杆、瞄准、预测、特效都照蓝方原来的代码跑，不用各改一遍。服务器始终用同一套坐标。
 * 新英雄的状态里如果用了新的坐标或角度字段名，要加到下面三张表里；online/test/red-view.mjs 会查出漏掉的。 */
const POINT=new Set(['x','y','x0','y0','x1','y1','tx','ty','ox','oy','px','py','targetX','targetY']),ARROW=new Set(['dx','dy','vx','vy']),ANGLE=new Set(['a','aim','angle','facing','eRecastAngle','deflectAngle','matrixAngle','want']);
const spot=p=>({...p,x:g.C.world-p.x,y:g.C.world-p.y}),half=a=>a>0?a-Math.PI:a+Math.PI;
function turn(k,v){if(typeof v!=='number')return v;if(POINT.has(k))return g.C.world-v;if(ARROW.has(k))return -v;if(ANGLE.has(k))return half(v);return k==='direction'?(v+2)%4:v}// direction：雪峰弱点的四个朝向
const turnRow=r=>{r[1]=g.C.world-r[1];r[2]=g.C.world-r[2];r[3]=-r[3];r[4]=-r[4];r[5]=half(r[5])};
/** 把地图数据转 180 度，离开对局时用 S.unturn 换回原来的 */
function turnMap(map){if(S.unturn)return map;const old={...map},all=list=>list?.map(spot),swap=list=>all(list).reverse();
 const shape=o=>({...spot(o),...(o.poly?{poly:all(o.poly)}:{}),...(o.polygonVertices?{polygonVertices:all(o.polygonVertices)}:{}),bounds:undefined});
 Object.assign(map,{bases:swap(old.bases),fountains:swap(old.fountains),paths:old.paths.map(swap),walls:old.walls.map(shape),bushes:old.bushes.map(shape),river:all(old.river),clearings:all(old.clearings),trails:old.trails?.map(all),pits:old.pits?.map(p=>({...spot(p),opening:half(p.opening)})),faelights:all(old.faelights),
  camps:old.camps?.map(c=>({...spot(c),...(c.spawnPosition?{spawnPosition:spot(c.spawnPosition)}:{}),...(c.sites?{sites:all(c.sites)}:{}),...(c.monsterPositions?{monsterPositions:all(c.monsterPositions)}:{}),team:c.team<2?1-c.team:c.team})),towerPoint:(lane,team,tier)=>spot(old.towerPoint(lane,1-team,tier))});
 const refresh=()=>map.rebuildTerrainIndex?map.rebuildTerrainIndex():map.revision=(map.revision||0)+1;
 if(!map.rebuildTerrainIndex)map.queryWalls=()=>map.walls;refresh();
 S.unturn=()=>{const {revision,...data}=old;Object.assign(map,data);refresh();g.base=map.bases};return map}
/** 文字是往屏幕上方飘的，高度不能跟着转：找到它属于哪个单位，仍放在头顶同样的高度 */
function liftText(f){let best=null,near=70;for(const u of S.all){const h=f.y-u.y;if(h<0||h>240||!(u._shown||u.team===0))continue;const d=Math.abs(f.x-u.x)+h*.05;if(d<near){near=d;best=u}}f.y=best?2*best.y-f.y:f.y-60}
/** 盖伦、德莱厄斯的大招是从天上劈下来的一条竖线，同样要保持在目标上方 */
const FALL={'#ffe6a1':180,'#f48b8e':160};
function liftLine(f){if(f.type==='line'&&f.x===f.tx&&Math.abs(f.y-f.ty-FALL[f.color])<1)f.y=2*f.ty-f.y}

/* ---------- 操作 ---------- */
function override(){const m=g.mechanics,playing=()=>S?.started&&g.state==='playing'&&g.player,ok=()=>playing()&&g.alive(g.player);
 g.update=tick;g.visibleTo=(u,v)=>g.alive(v)&&(v.team===u.team||!m.gone?.(v,u.team)&&(v._net?v._shown:true));
 g.saveCheckpoint=()=>false;g.checkShopUndo=()=>S.undo>0;g.pause=()=>{if(document.hasFocus?.()!==false)Net.onMenu?.()};g.lobby=()=>Net.onExit?Net.onExit():Net.leave();
 // 安燃阵亡后的复活仍交给服务器判定，其他技能沿用存活检查。
 g.cast=(u,i,p)=>{if(!playing()||u!==g.player||(!g.alive(u)&&!m.v22?.HERO[u.hero]?.deadReady?.(u,i)))return false;if(p&&p.dragged)send('c',i,1,...offset(p,u));else send('c',i);if(!S.ask&&!(u.cd?.[i]>0)&&!u.pendingCast&&!(u.castRecovery>0)&&!u.pendingAttack)S.ask={at:performance.now(),i,mp:u.mp};return true};
 g.learn=(u,i)=>{if(u!==g.player)return S.saved.learn(u,i);if(!playing()||!g.canLearn(u,i))return false;send('l',i);u.skillRanks=u.skillRanks.slice();u.skillRanks[i]++;u.skillPoints--;recheck('skillRanks','skillPoints');g.beep(720,.08);return true};
 g.startAttack=(mode='attack')=>{if(!ok())return;send('a',['attack','minion','tower'].indexOf(mode));g.player.recall=0};
 g.stopAttack=()=>{if(!S)return;const held=g.attackHeld;g.attackHeld=false;if(held)send('u')};
 g.recall=()=>{if(window.GameModes.isARAM()){g.toast('极地大乱斗无法普通回城');return}if(ok())send('r')};
 g.useSummoner=(slot,point=null)=>{if(!ok())return false;const u=g.player,s=SUMMONER_CONFIG[u.summoners[slot]];if(!s)return false;if(s.target==='ally'&&!point?.target){g.teleportSlot=slot;g.toast('传送：点击战场或小地图上的任意友方建筑、小兵或英雄');return false}g.teleportSlot=null;if(point)send('s',slot,1,...offset(point,u),point.target?._net??null);else send('s',slot);return true};
 g.useEquipment=(id,point)=>{if(!playing())return false;if(point&&Number.isFinite(point.x))send('i',id,1,...offset(point,g.player));else send('i',id);return true};
 g.buy=id=>{if(!playing())return false;send('B',id);return true};
 g.undoPurchase=()=>{send('U');return true};
 g.confirmSell=i=>{const u=g.player,index=Number.isInteger(i)?i:g.sellIndex;g.sellIndex=null;if(!Number.isInteger(index)||!u.items[index])return false;send('S',index,u.items[index]);g.renderShop();return true};
 // 蓄力类技能：先在本地判断能不能蓄（按钮立刻有反应），同时告诉服务器
 for(const key of ['anvil','greatsword','claude']){const api=m[key];if(!api)continue;const begin=api.beginCharge,cancel=api.cancelCharge;if(begin)patch(api,'beginCharge',u=>{if(u!==g.player||!ok()||!quiet(()=>begin.call(api,u)))return false;send('b');recheck(STATE[key]);return true});if(cancel)patch(api,'cancelCharge',u=>{if(u!==g.player)return false;send('x');quiet(()=>cancel.call(api,u));recheck(STATE[key]);return true})}
 patch(m.zarya,'stopLaser',u=>{if(u===g.player)send('q')});patch(m,'evolveKhazix',(u,i)=>{send('e',i);return true});patch(g.modeRuntime,'portal',()=>{if(ok())send('p');return true});
 patch(m,'areas',()=>S.areas)}
const STATE={anvil:'anvilState',greatsword:'greatswordState',claude:'claudeState'};
/** 本地试算时不要触发任何战斗事件 */
function quiet(fn){const core=g.mechanics.core,emit=core.emit;try{core.emit=()=>null;return fn()}catch(e){console.warn('[net] 本地预演失败',e);return false}finally{core.emit=emit}}
/** 本地先行改动的字段，稍后以服务器为准核对一次 */
function recheck(...keys){const u=g.player,s=S;setTimeout(()=>{if(S!==s||g.player!==u)return;for(const [k,raw]of u._raw)if(keys.some(x=>k===x||k.startsWith(x+'/')))assign(u,k,raw)},600)}
function sendInputs(now){const u=g.player,k=g.keys;if(!u)return;
 let x=g.joystick.x+(k.ArrowRight?1:0)-(k.ArrowLeft?1:0),y=g.joystick.y+(k.ArrowDown?1:0)-(k.ArrowUp?1:0);const d=Math.hypot(x,y);if(d>1){x/=d;y/=d}
 // 方向取 64 份、力度取 5 档；变化时才发，每秒最多 12 次；只偏一点点（不到 12 度、力度没变）时每秒最多 6 次；松手立刻发
 let key='0,0',qx=0,qy=0,slight=false;if(d>.05){const a=Math.round(Math.atan2(y,x)/Math.PI*32)*Math.PI/32,r=Math.max(.2,Math.round(Math.min(1,d)*5)/5);qx=Math.round(Math.cos(a)*r*1000)/1000;qy=Math.round(Math.sin(a)*r*1000)/1000;key=qx+','+qy;slight=S.joyR===r&&Math.cos(a-S.joyA)>.978;if(key!==S.joy&&now-S.joyAt>=(slight?165:80)||S.joy==='0,0'){S.joyA=a;S.joyR=r}}
 if(key!==S.joy&&(key==='0,0'||S.joy==='0,0'||now-S.joyAt>=(slight?165:80))){S.joy=key;S.joyAt=now;S.flip?send('j',-qx,-qy):send('j',qx,qy)}
 S.joyOn=key!=='0,0';
 const a=g.aim,follow=a&&a.dragged&&!a.canceled&&(u.hero==='great_sword'?[0,1,3].includes(a.i):a.i===0&&a.charge==='zarya'||a.i===3&&['light_bowgun','vendetta','anran','kyo'].includes(u.skills[3]?.stolenFrom||u.hero)&&!!(u.v22State?.aim||u.v22State?.big||u.v22State?.asc));// 蓄力时跟着手指转向的技能
 if(follow){const o=[a.i,...offset(a.offset&&u.hero!=='great_sword'?{x:u.x+a.offset.x,y:u.y+a.offset.y}:a.point,u)].join();if(o!==S.laser&&now-(S.laserAt||0)>=80){S.laser=o;S.laserAt=now;send('z',...o.split(',').map(Number))}}else S.laser='';
 if(u.manualTarget!==S.targets){S.targets=u.manualTarget;send('t',u.manualTarget?._net??null)}}

/* ---------- 还原服务器消息 ---------- */
const TEAM=v=>S.flip&&(v===0||v===1)?1-v:v;
function ref(id,holder,key){const u=S.units.get(id);if(u)return u;if(holder){const list=S.waiting.get(id)||[];if(list.length<20)list.push([holder,key]);S.waiting.set(id,list)}return null}
function dec(v,holder=null,key=null){if(v===null||typeof v!=='object')return v;if(Array.isArray(v)){const out=[];for(let i=0;i<v.length;i++)out[i]=dec(v[i],out,i);return out}
 if('$u'in v)return ref(v.$u,holder,key);if('$p'in v)return S.shots.get(v.$p)||null;if('$s'in v)return new Set(v.$s.map(x=>dec(x)));if('$m'in v)return new Map(v.$m.map(([k,x])=>[dec(k),dec(x)]));if('$'in v)return v.$===1?Infinity:v.$===-1?-Infinity:undefined;
 const out={};for(const k in v)out[k]=k==='team'?TEAM(v[k]):S.flip&&typeof v[k]==='number'?turn(k,v[k]):S.flip&&k==='ends'?ends(v[k]):dec(v[k],out,k);return out}
const ends=v=>Array.isArray(v)?v.map(ends):typeof v==='number'?g.C.world-v:v;// 钩索两端：[[x,y],[x,y]]
function assign(u,k,raw){// 单个字段
 if(k==='team'){u.team=TEAM(raw);return}if(k==='cd'){u._cd=raw;return}if(COUNTDOWN.has(k)&&typeof raw==='number'){u._until[k]=raw;return}
 const cut=k.indexOf('/');if(cut>0){const a=k.slice(0,cut),b=k.slice(cut+1),v=raw&&typeof raw==='object'&&raw.$===0?undefined:raw;if(!u[a]||typeof u[a]!=='object'){if(v===undefined)return;u[a]={}}if(v===undefined)delete u[a][b];else u[a][b]=S.flip&&typeof v==='number'?turn(b,v):dec(v,u[a],b);return}
 if(raw&&typeof raw==='object'&&raw.$===0){delete u._until[k];if(COUNTDOWN.has(k))u[k]=0;else delete u[k];return}
 if(COUNTDOWN.has(k))delete u._until[k];
 if(FLAT.has(k)&&raw&&typeof raw==='object'&&!Object.keys(raw).length){u[k]&&typeof u[k]==='object'||(u[k]={});return}
 u[k]=dec(raw,u,k);
 if(k==='fallenFx'){if(Array.isArray(raw))(u.v22State??={zones:[],fx:[],anim:null,sweep:null}).fx=dec(raw);return}
 if(k==='v22look'&&u._net!==S.info.unitId)(u.itemState??={}).v22=u.v22look;
 if(k==='manualTarget'&&u===S.me)S.targets=u.manualTarget}
const FLAT=new Set(['itemState','runeState','roleQuest','championState','v9State','v11State','v22State','dioState','genjiState','hovState','longswordState','greatswordState','anvilState','xuefengState','claudeState','cassidyState','tracerState','chainState','riftState','emberState','illaoiState','summonerState']);
function create(id,fields){const type=fields.get('type'),heroId=fields.get('hero'),team=TEAM(fields.get('team')??2);let u;
 if(type==='hero'&&g.C.heroes[heroId]&&team<2){const list=g.units;g.units=[];u=g.hero(heroId,team,0,false);g.units=list;const gold=u.gold;Object.defineProperty(u,'gold',{value:gold,writable:true,enumerable:true,configurable:true})}
 else{const h=g.C.heroes[heroId];u={type,angle:0,...(h?{title:h.title,color:h.color,stats:h.stats,passive:h.passive,params:h.params,skills:h.skills.map(x=>({...x})),skillRanks:[1,1,1,1]}:{})}}// 灵魂、分身：外形和技能表照抄本体
 u.id=id;u._net=id;u._shown=false;u._until={};u._raw=new Map;u._cd=null;u._seg=[];S.units.set(id,u);S.all.push(u);
 const wait=S.waiting.get(id);if(wait){S.waiting.delete(id);for(const [o,k]of wait)if(o[k]===null)o[k]=u}return u}
function become(u){// 找到自己的英雄：界面换成他的技能和头像
 S.me=u;u.player=true;g.player=u;g.lastInventory=null;const $=id=>document.getElementById(id);$('heroName').textContent=u.name;$('hudPortrait').innerHTML=g.portrait(u.hero);g.renderPlayerSkills();g.catalog139Signature=g.details139Signature=g.shopOwnedSignature='';g.portalButtonState=''}
/** 按时间排好。直连时同一段会来两份，也可能后发先到：同一时刻的只留一份，比手里都早的不要 */
function motion(o,x,y,vx,vy,a,t){const seg=o._seg;let i=seg.length;while(i&&seg[i-1].t>t)i--;if(i?seg[i-1].t===t:seg.length)return;seg.splice(i,0,{x,y,vx,vy,a,t});if(seg.length>8)seg.shift()}

function apply(q){const m=q.m,t=m.T;S.applied=t;
 if(m.u){const fresh=[];for(const row of m.u){const id=row[0];let u=S.units.get(id);if(!u){const f=new Map;for(let i=1;i<row.length;i+=2)f.set(S.names[row[i]],row[i+1]);u=create(id,f)}fresh.push([u,row])}
  for(const [u,row]of fresh)for(let i=1;i<row.length;i+=2){const k=S.names[row[i]];if(k==='type'||k==='id')continue;if(u._net===S.info.unitId)u._raw.set(k,row[i+1]);assign(u,k,row[i+1])}
  const me=S.units.get(S.info.unitId);if(me&&S.me!==me)become(me)}
 if(m.v)for(const id of m.v){const u=S.units.get(id);if(u){u._shown=true;u._jump=true}}if(m.h)for(const id of m.h){const u=S.units.get(id);if(u)u._shown=false}
 if(m.x)for(const id of m.x){const u=S.units.get(id);if(u){S.units.delete(id);u.hp=0;u._gone=true}}if(m.x)S.all=S.all.filter(u=>!u._gone);
 if(m.s)for(const [id,o]of m.s){const p=dec(o);p._net=id;p.life=99;p._seg=[];p.x??=0;p.y??=0;S.shots.set(id,p);for(const [k,n]of q.shotMotion||[])if(k===id)motion(p,n.x,n.y,n.vx,n.vy,n.a,n.t)}
 if(m.sx)for(const id of m.sx){const p=S.shots.get(id);if(p){p.life=0;S.shots.delete(id)}}
 if(q.skip)return tail(m);
 if(m.f)for(const f of m.f){const o=dec(f);if(!(o.life>0))continue;if(S.flip)liftLine(o);g.fx.push(o)}if(m.l)for(const f of m.l){const o=dec(f);if(S.flip)liftText(o);g.floating.push(o)}
 if(m.e)for(const e of m.e)event(e,t);tail(m)}
function tail(m){if(m.d)for(const d of m.d){g.feed.push({t:S.time,text:d.text,color:d.color})}if(m.t)for(const text of m.t)g.toast(text);
 if(m.a)S.areas=dec(m.a);if(m.z)g.mechanics.temporal?.restoreState?.({stops:dec(m.z),sequence:0});
 if(m.i){const fx=g.itemEffects?.netFx,d=dec(m.i);if(fx)for(const k of ['blessings','bolts'])fx[k].splice(0,fx[k].length,...d[k]||[])}
 if(m.o){if(S.flip)m.o=dec(m.o);const old=g.modeRuntime.exportState(),walls=[...g.C.map.walls.filter(w=>w.kind!=='rubble'),...m.o.walls||[]];g.modeRuntime.restore({relics:m.o.relics||old.relics,pending:[],portals:old.portals,walls:walls.length===g.C.map.walls.length?undefined:walls})}
 if(m.j)S.camps=S.flip?dec(m.j):m.j;if(m.k)g.kills=S.flip?[m.k[1],m.k[0]]:m.k.slice();
 if('y'in m){S.undo=m.y;g.shopUndo=Array.from({length:m.y},()=>({player:g.player}));g.shopOwnedSignature=''}
 if(m.end)S.ended=m.end}
let eventId=1e9;
function event(e,t){const {s,t:to,...rest}=e,d=dec(rest);d.id=++eventId;d.time=t;d.sourceId=s;d.targetId=to;if(e.type==='AbilityInterrupted')for(const f of g.fx)if(f.castId===d.abilityInstanceId)f.life=0;
 for(const [type,fn]of uiListeners)if(type===d.type)try{fn(d)}catch(err){if(!event.warned){event.warned=true;console.error('[net] 事件显示出错',err)}}}

/** 对局走到 T 的画面第一次到手：同一时刻的第二份不算，不然补发得晚的会把缓冲越拉越长 */
function arrive(T,now){if(T<=S.lastT&&S.offs.length)return;if(now-S.lastAt>1)S.offs.length=0;S.lastT=T;S.lastAt=now;
 /* 自己这台设备刚卡过一下时，画面其实早就到了，只是没空收。这不是网络抖动，不能算进缓冲：以前卡 0.3 秒，之后十来秒按技能都要慢 200 多毫秒 */
 if((now<S.busy||now-S.tickAt>Math.max(.06,S.pace.avg*2.5))&&T-now<S.offset&&S.offs.length)return;S.offs.push(T-now);if(S.offs.length>(S.info.snap||30)*3)S.offs.shift();S.offset=Math.max(...S.offs)}
/** 直连的快速通道：只有位置，可能丢、可能乱序。不认识的单位先不管，保证送达的那一份会带来 */
Net.receiveMotion=text=>{if(!S?.started)return;let m;try{m=JSON.parse(text)}catch{return}if(typeof m.T!=='number')return;S.stats.fast=(S.stats.fast||0)+1;arrive(m.T,performance.now()/1000);
 for(const p of m.b?[m.b,m]:[m])for(const [list,rows]of [[S.units,p.m],[S.shots,p.sm]])for(const r of rows||[]){const o=list.get(r[0]);if(!o)continue;if(S.flip)turnRow(r);motion(o,r[1],r[2],r[3],r[4],r[5],p.T)}};
/** 收到一条服务器消息（文本或已解析的对象） */
Net.receive=text=>{if(!S)return;const m=typeof text==='string'?JSON.parse(text):text,now=performance.now()/1000;if(typeof m.T!=='number')return;S.stats.messages++;if(typeof text==='string')S.stats.bytes+=text.length;
 if(m.n)S.names.push(...m.n);
 if(S.flip){m.m?.forEach(turnRow);m.sm?.forEach(turnRow)}
 // 时钟：最近约 3 秒里“最快到达”的那次作为基准，晚到多少就需要多少缓冲。
 // 只看最近的：服务器停久了、房主切到后台时，对局会比现实少走一截，拿很早以前的基准会一直等不到画面
 arrive(m.T,now);
 const q={m,at:m.T,shotMotion:null};
 // 位置提前登记，播放到那一刻时前后两段才能平滑衔接
 if(m.m)for(const row of m.m)push(row,m.T,q);if(m.sm){q.shotMotion=[];for(const r of m.sm){const p=S.shots.get(r[0]),n={x:r[1],y:r[2],vx:r[3],vy:r[4],a:r[5],t:m.T};if(p)motion(p,n.x,n.y,n.vx,n.vy,n.a,n.t);else q.shotMotion.push([r[0],n])}}
 S.queue.push(q);
 if(document.hidden||S.queue.length>(S.info.snap||30)*3){S.time=Math.max(S.time,m.T-.05);flush(S.time,S.queue.length>(S.info.snap||30)*3)}
 if(!S.started){S.started=true;S.time=m.T;flush(m.T);g.state='playing';g.renderPlayerSkills();const me=S.me;if(me){place(me,m.T,0);g.camera={x:me.x,y:me.y}}g.updateHUD();Net.onStart?.()}};
function push(row,t,q){const u=S.units.get(row[0]);if(u)motion(u,row[1],row[2],row[3],row[4],row[5],t);else(q.unitMotion??=[]).push([row,t])}
function flush(until,skip=false){while(S.queue.length&&S.queue[0].at<=until){const q=S.queue.shift();q.skip=skip;apply(q);if(q.unitMotion)for(const [row,t]of q.unitMotion){const u=S.units.get(row[0]);if(u)motion(u,row[1],row[2],row[3],row[4],row[5],t)}}}

/* ---------- 每帧播放 ---------- */
const lerpAngle=(a,b,k)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k};
/** 按时间 t 求位置：沿当前这段匀速走，快到下一段起点时平滑接上去；瞬移则直接跳 */
function place(o,t){const seg=o._seg;while(seg.length>1&&seg[1].t<=t)seg.shift();const a=seg[0];if(!a)return;const dt=Math.max(0,Math.min(t,S.lastT+.25)-a.t);// 收不到新消息时最多再往前推 0.25 秒
 let x=a.x+a.vx*dt,y=a.y+a.vy*dt,an=a.a;const b=seg[1];
 if(b){const span=Math.min(b.t-a.t,.07),left=b.t-t;if(left<span&&span>0){const ex=a.x+a.vx*(b.t-a.t),ey=a.y+a.vy*(b.t-a.t),dx=b.x-ex,dy=b.y-ey,k=1-left/span;if(dx*dx+dy*dy<300*300){x+=dx*k;y+=dy*k}an=lerpAngle(a.a,b.a,k)}}
 o.x=x;o.y=y;if((o.angle!==undefined||a.a)&&!(S.flip&&STRUCTURE.has(o.type)))o.angle=an}
/* 停顿时单位先按原方向推算着走；新消息到了，推算和实际有出入就用约 0.15 秒滑过去，不要一下子跳过去。
 * 差得很远的是闪现、传送一类，直接到位。 */
function settle(u,ox,oy,caught,dt){if(u._jump){u._jump=false;u._ex=u._ey=0;return}
 if(caught){const ex=ox-u.x,ey=oy-u.y,d=Math.hypot(ex,ey);u._ex=d>3&&d<220?ex:0;u._ey=d>3&&d<220?ey:0}
 if(!u._ex&&!u._ey)return;const k=Math.exp(-dt*16);u._ex*=k;u._ey*=k;if(Math.abs(u._ex)+Math.abs(u._ey)<.5){u._ex=u._ey=0;return}u.x+=u._ex;u.y+=u._ey}
/* 自己的英雄先走一步：推摇杆立刻动，不等服务器来回。
 * 位置 = 服务器最新确认的位置 + 还在路上的那段操作走出的距离；有出入时慢慢靠拢，看不出跳动。
 * 能不能走、走多快、撞不撞墙都用游戏本身的 move()，在一个影子上算，不改动英雄状态。 */
function predict(u,dt){const now=performance.now()/1000,P=S.ahead,seg=u._seg,last=seg[seg.length-1];if(!last)return;
 const free=g.alive(u)&&!u.displacement&&!u.committedDash&&!u.summonerChannel&&!u.aramPortal&&!(u.recall>0&&!S.joyOn)&&Math.hypot(last.vx,last.vy)<900&&S.lastAt&&now-S.lastAt<.6;
 if(!free){P.on=false;P.log.length=0;return}
 const ahead=S.lastT-last.t,sx=last.x+last.vx*ahead,sy=last.y+last.vy*ahead;if(!P.on){P.on=true;P.x=u.x;P.y=u.y;P.log.length=0}
 const x=P.x,y=P.y;let turned=false;const j=g.joystick,k=g.keys,dx=j.x+(k.ArrowRight?1:0)-(k.ArrowLeft?1:0),dy=j.y+(k.ArrowDown?1:0)-(k.ArrowUp?1:0);
 if((dx||dy)&&dt>0){const ghost=Object.create(u,{x:{value:x,writable:true},y:{value:y,writable:true},angle:{value:u.angle,writable:true},attackRecovery:{value:u.pendingAttack?u.attackRecovery:0,writable:true},lastMove:{value:0,writable:true}});try{for(let left=Math.min(dt,.25);left>1e-4;left-=.05)g.move(ghost,{x:ghost.x+dx*120,y:ghost.y+dy*120},Math.min(left,.05))}catch(e){if(!predict.warned){predict.warned=true;console.warn('[net] 预测移动失败',e)}}if(ghost.x!==x||ghost.y!==y){P.x=ghost.x;P.y=ghost.y;turned=true;u.angle=ghost.angle;P.log.push(now,P.x-x,P.y-y)}}
 // 服务器还没来得及体现的操作：最近一个来回加上消息在手里放了多久
 const from=now-(now-S.lastAt)-Math.min(.5,Math.max(0,(Net.rtt||0)))-.02;while(P.log.length&&P.log[0]<from-.2)P.log.splice(0,3);let ox=0,oy=0;for(let i=0;i<P.log.length;i+=3)if(P.log[i]>=from){ox+=P.log[i+1];oy+=P.log[i+2]}
 const ex=sx+ox-P.x,ey=sy+oy-P.y,e=Math.hypot(ex,ey);if(e>240){P.x=sx;P.y=sy;P.log.length=0}else{let c=1-Math.exp(-dt*(turned?6:12));if(turned)c*=e/(e+24);/* 走路时差几个单位是快照间隔造成的，硬拉回去每帧步子就忽长忽短 */P.x+=ex*c;P.y+=ey*c}
 u.x=P.x;u.y=P.y}
/* 出帧时刻忽早忽晚时（高刷新率屏幕上常见，一帧 8 毫秒、下一帧 25 毫秒），画面其实还是一格一格均匀换的。
 * 照着时刻走就会一小步一大步，看着像重复了一帧；这里把步子匀开，总时间不变。真的漏了一帧（隔了两格）照实走。 */
function steady(dt){const P=S.pace;if(!(dt>0))return 0;if(dt>.1||!P.avg){if(dt<=.1)P.avg=dt;const all=dt+P.owed;P.owed=0;return Math.max(0,all)}
 P.avg+=(Math.min(dt,P.avg*2)-P.avg)*.04;P.owed+=dt;const odd=Math.abs(dt-P.avg)<P.avg*.85;let out=odd?P.avg+(P.owed-P.avg)*.2:P.owed;out=Math.max(0,P.owed-P.avg*.8,Math.min(out,P.owed+P.avg*.6));P.owed-=out;return out}
/** 按下技能到画面有反应隔了多久，记进对局记录：连网络、对局计算、缓冲都算在内。没放出来的（没蓝、被控制）不算 */
function answered(){const A=S.ask,u=g.player;if(!A)return;const ms=performance.now()-A.at;if(u?.cd?.[A.i]>0||u?.pendingCast){S.ask=null;window.RiftReport?.react?.(ms)}else if(ms>1000||!u||!g.alive(u))S.ask=null}
function tick(raw){if(!S?.started)return;const now=performance.now()/1000;if(now-S.tickAt>Math.max(.06,S.pace.avg*2.5))S.busy=now+.1;S.tickAt=now;const dt=steady(raw);
 // 缓冲：平时约 1.5 个快照，网络抖动大时自动加长
 const sorted=S.offs.map(o=>S.offset-o).sort((a,b)=>a-b),jitter=sorted[Math.floor(sorted.length*.95)]||0,want=Math.min(.4,1.3/(S.info.snap||20)+jitter+.008);S.delay+=(want-S.delay)*Math.min(1,dt*(want>S.delay?4:.9));
 const goal=now+S.offset-S.delay,gap=goal-S.time;let step=dt;if(gap>.6)step=gap;else if(gap<-.6)step=0;else step=Math.max(0,dt+Math.max(-dt*(gap<-.1?.5:.12),Math.min(dt*.25,gap*Math.min(1,dt*3))));
 step=Math.max(0,Math.min(step,S.lastT+.25-S.time));// 收不到新画面时最多往前推 0.25 秒，然后原地等
 S.time+=step;sendInputs(performance.now());play(S.time,step,dt);answered();
 if(S.ended&&!S.shownEnd&&!S.queue.length){S.shownEnd=true;finish()}}
function play(t,step,dt){g.time=t;for(const f of g.fx)f.life-=step;for(const f of g.floating)f.life-=step;flush(t);
 const my=g.player,list=[],caught=S.guess&&S.lastT!==S.guessT;S.guess=t>S.lastT+.02;S.guessT=S.lastT;// 刚才在推算、现在收到了新消息
 for(const u of S.all){
  for(const k in u._until){const e=u._until[k];u[k]=e===-1?Infinity:Math.max(0,e-t)}if(u._cd){const c=u.cd?.length===u._cd.length?u.cd:u.cd=u._cd.slice();for(let i=0;i<c.length;i++)c[i]=Math.max(0,u._cd[i]-t)}
  const left=u.v22State?.fx;if(left?.length&&left.some(f=>t-f.start>=f.life))u.v22State.fx=left.filter(f=>t-f.start<f.life);// 放完的特效自己收掉，不等服务器
  if(u.team===my?.team||u._shown||STRUCTURE.has(u.type)){u._team=u.team===my?.team;const ox=u.x,oy=u.y;place(u,t);if(u===S.me)predict(u,dt);else settle(u,ox,oy,caught,dt);u.renderPreviousX=u.x;u.renderPreviousY=u.y;if(u.pendingAttack&&u.pendingAttack.remaining===undefined)u.pendingAttack.remaining=u.attackAnim||0;if(u.pendingCast)u.pendingCast.remaining=u.castWindup||0;list.push(u)}else if(u.type==='hero'){u.x=u.y=-99999;list.push(u)}}
 g.units=list;const shots=[];for(const p of S.shots.values()){place(p,t);if(p._seg.length)shots.push(p)}g.shots=shots;
 g.fx=g.fx.filter(f=>f.life>0);g.floating=g.floating.filter(f=>f.life>0);g.feed=g.feed.filter(f=>t-f.t<5).slice(-4);
 {const burns=g.itemEffects?.netFx?.burns,dots=g.itemEffects?.v20Dots;if(burns){burns.clear();for(const u of list)if(u.black22)burns.add(u)}if(dots?.clear){dots.clear();for(const u of list)if(u.emberBurn)dots.add(u)}}
 g.visionCache.clear();g.visionSources.clear();g.mechanics.core.spatial.rebuild(list);
 if(my){const k=1-Math.exp(-10*dt);g.camera.x+=(my.x+g.cameraOffset.x-g.camera.x)*k;g.camera.y+=(my.y+g.cameraOffset.y-g.camera.y)*k;if(t-S.hud>.12||t<S.hud){S.hud=t;g.updateHUD()}}
 g.anvilChargeRetry()}
Net.play=play;
function finish(){const e=S.ended,win=e.loser!==S.info.team,me=S.me,$=id=>document.getElementById(id);g.state='ended';$('resultTitle').textContent=win?'胜 利':'失 败';$('resultStats').textContent=Math.floor(e.time/60)+' 分 '+Math.floor(e.time%60)+' 秒 · '+me.k+' 击杀 / '+me.d+' 死亡 / '+me.a+' 助攻';$('result').classList.remove('hidden');g.beep(win?750:180,.6);Net.onEnd?.(win)}
// 看帮助时单机会暂停；联机不能停，继续播放
setInterval(()=>{if(S?.started&&g.state==='help')g.state='playing'},100);
})();
