// 一局联机对战：在服务器上运行完整的游戏逻辑，并让多名真人各自操作自己的英雄。
// 游戏原本只认一个玩家（game.js 里的 player、摇杆、瞄准等变量）。这里为每个真人各存一份，
// 轮到谁就换上谁的那一份，算完再换回来，所以 game.js 的对战代码不用改。
import {createSim,CONFIG_VERSION,RULES} from 'rift-sim';import {createWindow} from './browser-stub.mjs';
export {CONFIG_VERSION,RULES};
export const ROLES=['top','jungle','mid','adc','support'],LANE={top:0,jungle:1,mid:1,adc:2,support:2};
const CONTROL=['player','keys','joystick','aim','attackHeld','attackMode','shopUndo','teleportSlot','summonerAim','anvilKeyPending'];
// 与某个玩家无关、所有人都该看到的提示
const WORLD=/^(敌方|我方)?防御塔已被摧毁|^水晶兵营已被摧毁/;
const freshControl=player=>({player,keys:{},joystick:{x:0,y:0},aim:null,attackHeld:false,attackMode:'hero',shopUndo:[],teleportSlot:null,summonerAim:null,anvilKeyPending:false});

export function createHost({hz=60,seed,now,onWindow,exact=false}={}){
 const window=createWindow({now}),messages=[];let g=null,lastHuman=null,current=null,speaking=null;
 // 对战逻辑固定步长：网页版 120 次/秒，服务器默认 60 次/秒
 let Clock;Object.defineProperty(window,'CombatClock',{configurable:true,get:()=>Clock,set(Base){Clock=class extends Base{constructor(o={}){super({...o,hz,maxCatchUp:.25,maxSteps:Math.ceil(hz/4)})}}}});
 // 界面提示改成发给对应的玩家
 Object.defineProperty(window.document.getElementById('toast'),'textContent',{set(text){text=String(text);messages.push(WORLD.test(text)?{text,team:null}:{text,to:current??lastHuman})}});
 window.localStorage.getItem=k=>k==='riftSound'?'0':null;window.installV8UI=()=>{};
 // to：某个真人；team：整队；all：所有人。文字一律按 0 队（蓝方）的视角写，发给 1 队时再对调
 window.RiftNet={attach(b){g=b},equalBots:true,teamToast(text,team){messages.push({text:String(text),team:team??null,fixed:team!=null})}};onWindow?.(window);createSim(window);
 const hud0=g.updateHUD,noop=()=>{};g.updateHUD=noop;g.saveCheckpoint=()=>false;g.pause=noop;g.beep=noop;g.lobby=noop;
 const humans=new Map;// 单位 id → 真人
 const observer=freshControl(null);let active=observer;
 function swap(next){if(active===next)return;for(const k of CONTROL)active[k]=g[k];active=next;for(const k of CONTROL)g[k]=next[k]}
 /** 以某个真人的身份执行一段游戏代码 */
 function as(h,fn){const prevActive=active,prevCurrent=current;swap(h.control);current=lastHuman=h;try{return fn(g)}finally{swap(prevActive);current=prevCurrent}}
 const moving=h=>{const c=h.control===active?g:h.control,j=c.joystick;return !!(j.x||j.y)};
 // 游戏逻辑读取 u.player 时顺带记下是谁，紧跟着的提示和移动判断就知道该算到谁头上
 function markHuman(u,h){Object.defineProperty(u,'player',{configurable:true,enumerable:false,get(){lastHuman=h;return true},set:noop})}
 const env=g.mechanicsEnv;env.announcement=(u,n)=>g.feed.push({t:g.time,text:(u.team?'敌方':'我方')+'空之律者已获得强化审判！ +'+n,color:u.team?'#ff727e':'#75c4ff'});
 // 有人阵亡时游戏会替他松开攻击键；要确保松的是他自己的，不是正在操作的那个人的
 const stop0=g.stopAttack;g.stopAttack=()=>{const h=lastHuman;if(h&&h!==current&&humans.has(h.unitId))as(h,()=>stop0());else if(current||!h)stop0()};
env.movingIntent=()=>!!lastHuman&&moving(lastHuman);
 env.movementAngle=u=>{const h=humans.get(u.id);if(!h)return;const j=(h.control===active?g:h.control).joystick;return j.x||j.y?Math.atan2(j.y,j.x):undefined};
 const manual=(u,i)=>{const h=humans.get(u.id);if(!h)return null;return as(h,()=>g.aim?.i===i&&g.aim.dragged?g.aim.point:null)};
 const zaryaAim=u=>manual(u,0),ultAim=u=>manual(u,3);
 Object.defineProperty(g.mechanics,'manualUltAim',{configurable:true,get:()=>ultAim,set:noop});
 Object.defineProperty(g.mechanics,'zaryaAimPoint',{configurable:true,get:()=>zaryaAim,set:noop});
 const heroStep=g.updateHero;g.updateHero=(u,dt)=>{const h=humans.get(u.id);if(!h)return heroStep(u,dt);as(h,()=>{g.anvilChargeRetry();g.checkShopUndo();if(u.hero==='great_sword'&&g.alive(u))g.mechanics.greatsword?.steer?.(u,g.aim?g.aim.point:g.autoAim(0));heroStep(u,dt)})};

 // 附近没有英雄的小兵和闲着的野怪：隔一步算一次，每次走两步的量。人眼看不出差别，计算量少一大截
 let heroSpots=[],spotsAt=-1,beat=0;const CALM=1500*1500;
 if(!exact)g.unitPace=(u,dt)=>{if(spotsAt!==g.time){spotsAt=g.time;beat++;heroSpots=[];for(const h of g.units)if(h.type==='hero'&&h.hp>0&&!(h.death>0))heroSpots.push(h.x,h.y)}
  u._slow=0;if(u.type!=='minion'&&(u.type!=='monster'||u.lastAttacker||u.death>0)||u.displacement||u.tentacle||u.spiritOwner)return dt;
  for(let i=0;i<heroSpots.length;i+=2)if((heroSpots[i]-u.x)**2+(heroSpots[i+1]-u.y)**2<CALM)return dt;
  u._slow=1;return beat+(typeof u.id==='number'?u.id:0)&1?dt*2:0};
 function pickHeroes(taken,n){const all=Object.keys(g.C.heroes).filter(id=>!taken.has(id)),out=[];while(out.length<n&&all.length)out.push(...all.splice(Math.floor(g.rand()*all.length),1));return out}
 /** roster: 每个位置一项 {team,hero,role,human?,name,summoners,runes}；没写满的位置由人机补齐 */
 function start({mode='SR',difficulty='sovereign',roster=[],seed:s=seed}={}){
  g.selectedMode=mode;g.difficulty=difficulty;g.state='playing';swap(observer);
  g.selected=Object.keys(g.C.heroes)[0];if(mode==='ARAM')window.GameModes.prepare(()=>.5,g.selected);g.setup();g.state='playing';
  for(const u of g.units)if(u.type==='hero'){g.mechanics.clearTransient(u);u.hp=0}g.units=g.units.filter(u=>u.type!=='hero'&&!u.owner&&!u.spiritOwner&&!u.tentacle);g.shots=[];g.fx=[];g.floating=[];g.feed=[];g.mechanics.core.spatial.rebuild(g.units);
  if(s!=null)g.rngSeed=1+(Math.abs(Math.trunc(s))%2147483645);humans.clear();messages.length=0;
  const spells=window.SUMMONER_CONFIG,banned=mode==='ARAM'?['teleport','smite']:['mark','clarity'];
  for(const r of roster){// 真人的选择逐项核对，不合法就换成默认
   if(!g.C.heroes[r.hero]||roster.some(o=>o!==r&&o.team===r.team&&o.hero===r.hero&&roster.indexOf(o)<roster.indexOf(r)))r.hero=null;
   const pick=(r.summoners||[]).filter((x,i,a)=>spells[x]&&!banned.includes(x)&&a.indexOf(x)===i).slice(0,2);for(const x of ['flash','heal','ignite'])if(pick.length<2&&!pick.includes(x)&&spells[x])pick.push(x);r.summoners=pick}
  for(const r of roster)if(!r.hero)r.hero=pickHeroes(new Set(roster.filter(o=>o.team===r.team).map(o=>o.hero)),1)[0];
  const seats=[];for(const team of [0,1]){const mine=roster.filter(r=>r.team===team).slice(0,5),free=ROLES.filter(r=>!mine.some(m=>m.role===r));for(const m of mine)if(!ROLES.includes(m.role)||mine.some(o=>o!==m&&o.role===m.role&&mine.indexOf(o)<mine.indexOf(m)))m.role=free.splice(free.includes('mid')?free.indexOf('mid'):0,1)[0];
   const open=ROLES.filter(r=>!mine.some(m=>m.role===r)),picks=pickHeroes(new Set(mine.map(m=>m.hero)),open.length);seats.push(...mine,...open.map((role,i)=>({team,role,hero:picks[i]})))}
  for(const seat of seats.sort((a,b)=>a.team-b.team||ROLES.indexOf(a.role)-ROLES.indexOf(b.role))){
   const lane=mode==='ARAM'?0:LANE[seat.role];if(seat.human){g.selectedSummoners=seat.summoners.slice(0,2);if(seat.role==='jungle'&&mode!=='ARAM'&&!seat.summoners.includes('smite'))g.selectedSummoners[1]='smite'}
   const pages=window.RunePages,lock=pages.lockFor;if(seat.human&&seat.runes)pages.lockFor=(hero,id)=>{const v=pages.validate(seat.runes);return v.valid?v.page:lock.call(pages,hero,id)};
   let u;try{u=g.hero(seat.hero,seat.team,lane,!!seat.human)}finally{delete pages.lockFor}u.role=seat.role;seat.unitId=u.id;if(seat.name){u.playerName=seat.name;u.name=g.C.heroes[seat.hero].name+'（'+seat.name+'）'}
   if(!seat.human&&seat.role==='jungle'&&mode!=='ARAM'&&!u.summoners.includes('smite'))g.summoners.init(u,[u.summoners[0],'smite']);
   if(seat.human){const h={id:seat.human,unitId:u.id,control:freshControl(u),seat};humans.set(u.id,h);markHuman(u,h)}}
  observer.player=g.units.find(u=>u.type==='hero');g.player=observer.player;return seats}
 /** 真人离开：英雄交给人机继续打；回来时再接管 */
 function toBot(h){humans.delete(h.unitId);const u=g.units.find(v=>v.id===h.unitId);if(!u)return;Object.defineProperty(u,'player',{configurable:true,enumerable:true,writable:true,value:false});u.dest=null;u.target=null;u.manualTarget=null;if(lastHuman===h)lastHuman=null;g.autoLearn(u)}
 function toHuman(h){const u=g.units.find(v=>v.id===h.unitId);if(!u)return false;Object.assign(h.control,freshControl(u));humans.set(u.id,h);markHuman(u,h);u.retreat=false;u.aiDive=null;return true}
 return{g,window,hud0,humans,as,start,toBot,toHuman,step(dt){g.update(dt)},takeMessages(){return messages.splice(0)},get time(){return g.time},get ended(){return g.state==='ended'}};
}
