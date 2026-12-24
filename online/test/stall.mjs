// 玩家看不看得出停顿：同一局画面同时放给两个玩家端，一个网络正常，一个每 8 秒卡住一次，逐帧比较两边看到的画面。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/stall.mjs，然后 node online/server/dist/stall.js ARAM 60 200 [单程毫秒] [抖动毫秒]
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';import {makeLate} from './late.mjs';
const [mode='ARAM',secs='60',gap='200',lag='15',jit='8']=process.argv.slice(2);let clock=0,seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,G=+gap/1000;
const match=createMatch({mode,seed:+process.env.SEED||5,now:()=>clock*1000,roster:[{team:0,hero:process.env.HERO||'ashe',role:'mid',human:'p0',name:'p0'}]});makeLate(match.host);const info=match.connect('p0');
// 让自己站在交战中间且死不了，才一直有东西可比
const G0=match.host.g,mine=()=>G0.units.find(u=>u.id===info.unitId),C0=G0.C.world/2;{const u=mine();u.x=C0-150;u.y=C0+150}const pin=()=>{const u=mine();if(u)u.hp=u.maxHp};
const make=forward=>{const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet;Net.enter({...info},{send(a){if(forward){const at=clock+(+lag)/1000;up.push([at,a])}}});Net.rtt=2*+lag/1000;return{Net,g:Net.game(),wire:[],free:0,prev:new Map,fx:new Map}};
const up=[],good=make(true),bad=make(false),oneWay=()=>(+lag+rnd()*+jit)/1000;
const out={stalls:0,seen:0,frozen:[],jump:[],off:[],selfOff:[],late:[],delay:[]};let win=null,next=8;const seenGood=new Map,seenBad=new Map;
for(let n=0;clock<+secs;n++){clock+=1/60;while(up.length&&up[0][0]<=clock)match.input('p0',JSON.parse(JSON.stringify(up.shift()[1])));
 if(G&&clock>=next){next=clock+8;win={from:clock,hold:clock+G-1/30,frozen:0,jump:0,off:0,selfOff:0};out.stalls++}
 if(n%2===0)pin();if(n%2===0)for(const [,text]of match.advance(1/30)){const d=oneWay(),a=Math.max(good.free,clock+d);good.free=a;good.wire.push([a,text]);let b=clock+d;if(win&&clock>=win.from&&clock<win.hold)b=Math.max(b,win.hold+d);b=Math.max(b,bad.free);bad.free=b;bad.wire.push([b,text])}
 for(const c of [good,bad]){while(c.wire.length&&c.wire[0][0]<=clock)c.Net.receive(c.wire.shift()[1]);if(c.Net.session().started&&c.g.state==='playing')c.g.update(1/60)}
 if(!good.Net.session().started||!bad.Net.session().started)continue;
 if(n%25===0){const m0=mine(),foe=G0.units.filter(u=>u.type==='hero'&&u!==m0&&u.hp>0&&!(u.death>0)).sort((a,b)=>Math.hypot(a.x-m0.x,a.y-m0.y)-Math.hypot(b.x-m0.x,b.y-m0.y))[1],far=foe&&Math.hypot(foe.x-m0.x,foe.y-m0.y)>450,a=far?Math.atan2(foe.y-m0.y,foe.x-m0.x):rnd()*6.283,on=far||rnd()<.75;for(const c of [good,bad])c.g.joystick=on?{x:Math.cos(a),y:Math.sin(a)}:{x:0,y:0}}if(n%90===0){const i=Math.floor(rnd()*4);good.g.cast(good.g.player,i,good.g.autoAim(i))}
 const me=good.g.player,active=win&&clock<win.from+1.2,A=new Map(good.g.units.map(u=>[u._net,u]));
 for(const u of bad.g.units){const v=A.get(u._net);if(!v||u.type==='tower')continue;const pu=bad.prev.get(u._net),pv=good.prev.get(u._net);if(pu&&pv&&active&&Math.hypot(v.x-me.x,v.y-me.y)<900){const du=Math.hypot(u.x-pu[0],u.y-pu[1]),dv=Math.hypot(v.x-pv[0],v.y-pv[1]);if(dv>1)out.seen++;
   const still=dv>1&&dv<60&&du<dv*.2;pu[2]=still?(pu[2]||0)+1:0;if(pu[2]>win.frozen)win.frozen=pu[2];if(dv<60&&du-dv>win.jump&&du<600)win.jump=du-dv;const e=Math.hypot(u.x-v.x,u.y-v.y);if(e<900){if(u._net===info.unitId)win.selfOff=Math.max(win.selfOff,e);else win.off=Math.max(win.off,e)}}}
 for(const c of [good,bad]){const m=new Map;for(const u of c.g.units)m.set(u._net,[u.x,u.y,c.prev.get(u._net)?.[2]||0]);c.prev=m}
 // 技能特效和伤害数字晚了多久才出现
 for(const [c,seen]of [[good,seenGood],[bad,seenBad]])for(const f of [...c.g.floating,...c.g.fx]){if(f._k)continue;f._k=true;const k=(f.text||f.type||f.kind)+'|'+Math.round(f.x)+'|'+Math.round(f.y);if(!seen.has(k))seen.set(k,clock)}
 if(win&&clock>=win.from+1.2&&!win.done){win.done=true;out.frozen.push(win.frozen/60*1000);out.jump.push(win.jump);out.off.push(win.off);out.selfOff.push(win.selfOff);for(const [k,t]of seenGood)if(t>=win.from-.1&&t<win.from+G+.1&&seenBad.has(k))out.late.push((seenBad.get(k)-t)*1000);out.delay.push(bad.Net.session().delay*1000)}}
const q=(a,k)=>{const b=[...a].sort((x,y)=>x-y);return Math.round(b[Math.min(b.length-1,Math.floor(b.length*k))]??0)};
console.log(mode,'停',gap,'毫秒 ×',out.stalls,'比较了',out.seen,'个移动中的单位画面',out.late.length,'个特效','｜附近单位定住不动：中位',q(out.frozen,.5),'最长',q(out.frozen,1),'毫秒｜一帧内跳动：中位',q(out.jump,.5),'90%',q(out.jump,.9),'｜和正常画面差的距离：中位',q(out.off,.5),'90%',q(out.off,.9),'｜自己英雄差',q(out.selfOff,.5),'/',q(out.selfOff,.9),'｜特效和伤害数字晚出现：中位',q(out.late,.5),'95%',q(out.late,.95),'毫秒｜缓冲',q(out.delay,.5),'毫秒');
if(process.env.RAW)process.getBuiltinModule('node:fs').writeFileSync(process.env.RAW,JSON.stringify(out));
