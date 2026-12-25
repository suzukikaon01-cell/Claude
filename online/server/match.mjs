// 一局联机对战的服务器端流程：收真人的操作、推进对局、把每个人能看到的变化发出去。
// 不依赖 Cloudflare，可以直接在 Node 里跑，便于测试。
import {createHost,CONFIG_VERSION,RULES} from './host.mjs';import {createEncoder} from './snapshot.mjs';
export {CONFIG_VERSION,RULES};
export const HZ=60,SNAP=30;
const num=(v,lim=20000)=>typeof v==='number'&&Number.isFinite(v)?Math.max(-lim,Math.min(lim,v)):0,int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:-1,CHARGERS=new Set(['anvil','great_sword','claude']);

export function createMatch({mode='SR',difficulty='sovereign',roster=[],seed,now=()=>Date.now(),onWindow}){
 const host=createHost({hz:HZ,seed,now,onWindow}),coder=createEncoder(host),g=host.g,seats=host.start({mode,difficulty,roster,seed}),clients=new Map,errors=new Map;let ended=null;
 for(const s of seats)if(s.human){const h=host.humans.get(s.unitId);h.offsets={};clients.set(s.human,{h,seat:s,view:null,texts:[],undo:'',online:false})}
 const hero=h=>g.units.find(u=>u.id===h.unitId);
 /** 屏幕上拖出来的方向和距离是相对自己英雄的，按服务器上英雄此刻的位置换算 */
 const point=(u,x,y)=>({x:u.x+num(x,6000),y:u.y+num(y,6000),dragged:true});
 const actions={
  j(h,[x,y]){x=num(x,1);y=num(y,1);const d=Math.hypot(x,y);if(d>1){x/=d;y/=d}g.joystick={x,y}},// 摇杆
  a(h,[mode]){const m=['attack','minion','tower'][int(mode,2)]||'attack';g.attackHeld=true;g.startAttack(m)},// 按下攻击键
  u(){g.stopAttack()},// 松开攻击键
  c(h,[i,free,x,y]){i=int(i,3);const u=g.player;if(i<0||!u)return;g.aim=null;if(!g.alive(u)){if(g.mechanics.v22?.HERO[u.hero]?.deadReady?.(u,i))g.cast(u,i,u);return}g.cast(u,i,free?point(u,x,y):g.autoAim(i))},// 放技能；free=拖动瞄准
  b(h){const u=g.player,m=g.mechanics,who=u.chainState?.borrow?.hero==='claude'?'claude':u.hero;if(!CHARGERS.has(who)||!g.alive(u))return;const k=who==='great_sword'?'greatsword':who;if(!m[k]?.beginCharge?.(u)&&who==='anvil'&&g.alive(u))g.aim={i:0,charge:'blocked',dragged:false,point:{x:u.x,y:u.y}}},// 开始蓄力
  x(h){const u=g.player,m=g.mechanics;if(g.aim?.charge)g.aim=null;if(m.anvil?.state&&u.hero==='anvil'&&m.anvil.state(u).charging)m.anvil.cancelCharge(u);if((u.hero==='claude'||u.chainState?.borrow?.hero==='claude')&&m.claude?.charging(u))m.claude.cancelCharge(u)},// 取消蓄力
  z(h,[i,x,y]){const u=g.player;i=int(i,3);if(i<0||!(['zarya','great_sword'].includes(u.hero)||i===3&&['light_bowgun','vendetta','anran','kyo','peashooter'].includes(u.skills?.[3]?.stolenFrom||u.hero)&&(u.v22State?.aim||u.v22State?.big||u.v22State?.asc||u.v22State?.gat)))return;const o={x:num(x,6000),y:num(y,6000)};g.aim={i,charge:u.hero==='zarya'?'zarya':null,dragged:true,get point(){return{x:u.x+o.x,y:u.y+o.y,dragged:true}}}},// 激光、大剑蓄力跟着手指转
  q(h){if(g.aim?.charge==='zarya')g.aim=null;g.mechanics.zarya?.stopLaser(g.player)},
  l(h,[i]){i=int(i,3);if(i>=0)g.learn(g.player,i)},// 加点
  e(h,[i]){i=int(i,3);if(i>=0&&g.player.hero==='khazix')g.mechanics.evolveKhazix(g.player,i)},
  s(h,[slot,free,x,y,id]){slot=int(slot,2);const u=g.player;if(slot<0||!u.summoners[slot])return;let p=null;if(free){p=point(u,x,y)}const t=id!=null&&g.units.find(v=>v.id===id);if(t&&(t.team===u.team||g.visibleTo(u,t)))p={...(p||{x:t.x,y:t.y}),target:t};g.useSummoner(slot,p)},// 召唤师技能
  i(h,[id,free,x,y]){const u=g.player;if(typeof id!=='string'||(!['RIFT_EYE','WARD_TOTEM','WARD_CONTROL','WARD_BUY','WARD_SWAP'].includes(id)&&!u.items.includes(id)))return;g.useEquipment(id,free?point(u,x,y):{})},// 主动装备
  r(){g.recall()},p(){if(!g.modeRuntime.portal(g.player))g.toast('请靠近己方冰霜传送门，且保持可操作状态')},
  B(h,[id]){if(typeof id==='string'&&host.window.ItemSystem.get(id))g.buy(id)},S(h,[i,id]){i=int(i,9);if(i>=0&&g.player.items[i]===id)g.confirmSell(i)},U(){g.undoPurchase()},
  t(h,[id]){const u=g.player,t=id==null?null:g.units.find(v=>v.id===id);if(!t){u.manualTarget=null;return}if(g.mechanicsEnv.canTarget(u,t)){u.manualTarget=t;u.target=t}}};
 function input(id,msg){const c=clients.get(id);if(!c||!c.online||ended||!Array.isArray(msg)||!hero(c.h))return false;const f=Object.hasOwn(actions,msg[0])&&actions[msg[0]];if(!f)return false;host.as(c.h,()=>f(c.h,msg.slice(1)));return true}
 function connect(id){const c=clients.get(id);if(!c)return null;if(!c.online){c.online=true;host.toHuman(c.h)}c.view=coder.client();c.undo='';return{unitId:c.seat.unitId,team:c.seat.team,hero:c.seat.hero,mode,snap:SNAP}}
 function disconnect(id){const c=clients.get(id);if(!c?.online)return;c.online=false;c.view=null;host.toBot(c.h)}
 for(const c of clients.values())host.toBot(c.h);
 g.onEnd=null;
 /** 推进对局并返回每位在线玩家的消息 [[id,文本]…] */
 function advance(dt){
  if(!ended){try{host.step(dt)}catch(e){// 和网页版一样：一步出错只记下来，对局继续
    errors.set(e.message,(errors.get(e.message)||0)+1);if(errors.get(e.message)===1)console.error('对局出错',e.stack)}if(host.ended){const n=g.units.filter(u=>u.type==='nexus'&&!(u.hp>0))[0];ended={loser:n?n.team:0,time:g.time}}}
  for(const m of host.takeMessages())for(const c of clients.values())if(c.h===m.to&&c.online&&c.texts.at(-1)!==m.text)c.texts.push(m.text);
  const eyes=[];for(const c of clients.values())if(c.view){const u=hero(c.h);if(u)eyes.push(u)}const frame=coder.capture(HZ,eyes),out=[];
  for(const [id,c]of clients){if(!c.view)continue;const undo=c.h.control.shopUndo,key=undo.length?undo.length+'|'+undo.at(-1).name:'';let extra='';if(key!==c.undo){c.undo=key;extra+=',"y":'+JSON.stringify(undo.length)}if(ended&&!c.told){c.told=true;extra+=',"end":'+JSON.stringify(ended)}
   let text=coder.message(c.view,frame,{team:c.seat.team,unitId:c.seat.unitId,texts:c.texts.splice(0)});if(extra)text=text.slice(0,-1)+extra+'}';out.push([id,text,c.view.fast])}
  return out}
 return{host,seats,clients,errors,input,connect,disconnect,advance,get ended(){return ended},get time(){return g.time},get humansOnline(){return[...clients.values()].filter(c=>c.online).length}};
}
