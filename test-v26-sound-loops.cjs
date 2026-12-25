'use strict';
// 音效不能卡住：持续声（旋转、光束、推进器……）在任何情况下都会停；同一个动作只响一次
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),make=require('./test-harness.cjs');let n=0;
const test=(name,fn)=>{fn();n++;console.log('PASS sound loops: '+name)};
// —— 假的声音设备：按时间推进，记住每个声音什么时候开始、什么时候结束 ——
const M={};for(const k of Object.getOwnPropertyNames(Math))M[k]=Math[k];
const w={GAME_CONFIG:make().C,setTimeout:()=>0,clearTimeout(){},Math:M,Map,Set,Array,Float32Array,Number,Object,performance:{now:()=>wall*1000},document:{hidden:false,on:{},addEventListener(t,f){(this.on[t]??=[]).push(f)}},on:{},addEventListener(t,f){(this.on[t]??=[]).push(f)}};w.window=w;
let wall=0,srcs=[],ctx=null;const param=v=>({value:v,setValueAtTime(){},linearRampToValueAtTime(){}});
w.AudioContext=class{constructor(){this.currentTime=0;this.destination={};this.state='running';ctx=this}resume(){if(!this.stuck)this.state='running'}
 createGain(){return{gain:param(1),connect(){}}}createStereoPanner(){return{pan:param(0),connect(){}}}createBuffer(c,len,rate){const b={duration:len/rate,copyToChannel(x){b.wave=x}};return b}
 createBufferSource(){const own=this,s={playbackRate:param(1),connect(){},loop:false,end:Infinity,start(at){s.at=at;if(!s.loop)s.end=Math.min(s.end,at+s.buffer.duration);srcs.push(s)},stop(t=0){s.end=Math.max(t,own.currentTime)}};return s}};
vm.createContext(w);for(const f of['hero-voices-v22','hero-sounds-v22'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),w);
const HS=w.HeroSounds,names=new Map;for(const id in HS.WATCH)for(const k in HS.RECIPES[id]){const x=HS.wave(id+'/'+k);if(x)names.set(x,id+'/'+k)}
const pass=dt=>{wall+=dt;if(ctx?.state==='running')ctx.currentTime+=dt;for(const s of srcs)if(!s.done&&ctx.currentTime>=s.end){s.done=true;s.onended?.()}};
const loops=()=>srcs.filter(s=>!s.done&&s.loop).map(s=>names.get(s.buffer.wave)),ring=()=>srcs.filter(s=>!s.done).length;
const hide=v=>{w.document.hidden=v;for(const f of w.document.on.visibilitychange||[])f({})};
// cloned：像联机那样，每帧把状态换成内容相同的新对象
const copy=(v,got=new Map)=>{if(!v||typeof v!=='object'||v.type||!['Object','Array'].includes(Object.getPrototypeOf(v)?.constructor?.name))return v;if(got.has(v))return got.get(v);const out=Array.isArray(v)?[]:{};got.set(v,out);for(const k in v)out[k]=copy(v[k],got);return out};
function scene(id,{cloned=false}={}){const h=make(),a=h.a,u=a.reset(id);u.level=16;u.skillRanks=[5,5,5,3];a.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;if(u.maxEnergy)u.energy=u.maxEnergy;const t=a.enemy('garen',u.x+110,u.y);t.hp=t.maxHp=1e6;srcs=[];ctx=null;w.document.hidden=false;
 const mirror=new Map,list=()=>cloned?a.units.map(v=>{const m=mirror.get(v)||mirror.set(v,{}).get(v);for(const k in v)m[k]=/State$/.test(k)?copy(v[k]):v[k];return m}):a.units;let shift=0,seen=true;
 const A=w.createHeroAudio({enabled:()=>true,listener:()=>cloned?mirror.get(a.p)||a.p:a.p,units:list,time:()=>a.time+shift,seen:()=>seen});A.attach(a.m);
 const o={h,a,u,t,A,cast:(i,p=t)=>a.m.requestCast(u,i,{x:p.x,y:p.y,target:p}),run(s){for(let k=0;k<s*40;k++){a.update(.025);A.tick();if(ctx)pass(.025)}},wait(s){for(let k=0;k<s*40;k++)pass(.025)},back(){shift=-a.time-5},see(v){seen=v}};return o}
const LOOPS=[['garen',2],['dio',0],['katarina',3],['xuefeng',2],['dmon',2],['zarya',0],['kyo',3],['hydroaero',1],['hydroaero',3]];
test('表里登记的每个持续声都在下面试过',()=>assert.deepEqual(Object.keys(HS.WATCH).filter(id=>HS.WATCH[id].some(x=>x.loop)).sort(),[...new Set(LOOPS.map(x=>x[0]))].sort()));
const begin=(id,i,o)=>{const s=scene(id,o);assert(s.cast(i),id+' 放不出');s.run(.5);assert.equal(loops().length,1,id+' 应该正好有一个持续声：'+loops());return s};
// 同一种持续声不能叠着响；水雷法的风暴和带电的水是两种，可以一起响
const few=id=>assert(loops().length<=(id==='hydroaero'?2:1)&&new Set(loops()).size===loops().length,id+' '+loops());
test('登记过的声音都真的合成得出来',()=>{for(const id in HS.WATCH)for(const x of HS.WATCH[id])if(typeof x.k==='string')assert(HS.wave(id+'/'+x.k)?.length>0,id+' 缺少 '+x.k)});
test('水雷法：水面带电时有电流声，电散了就停',()=>{const s=scene('hydroaero'),M=s.h.C.map,V=s.h.env.HydroaeroV28,mid=V.course(M).len/2;Object.assign(s.u,V.onRiver(M,mid+3600));Object.assign(s.t,V.onRiver(M,mid+3900));assert(s.cast(0));s.run(.8);assert.deepEqual(loops(),['hydroaero/buzz']);s.run(6);assert.deepEqual(loops(),[])});
test('技能持续时一直响，结束后停',()=>{for(const[id,i]of LOOPS){const s=begin(id,i);s.run(.6);few(id);s.run(12);assert.deepEqual(loops(),[],id+' 结束后还在响')}
 const s=begin('xuefeng',2);s.run(6);assert(s.u.xuefengState.eActive);assert.deepEqual(loops(),[],'开关技能一直开着也不能一直响');assert(s.cast(2));s.run(12);assert(!s.u.xuefengState.eActive&&s.cast(2));s.run(.5);assert.deepEqual(loops(),['xuefeng/loop'],'重新打开会再响')});
test('阵亡、离场、换英雄、进迷雾：马上停',()=>{for(const[id,i]of LOOPS){
 let s=begin(id,i);s.a.m.deal(s.u,1e9,s.t,'true',{});s.run(.5);assert.deepEqual(loops(),[],id+' 阵亡');
 s=begin(id,i);s.a.units.splice(s.a.units.indexOf(s.u),1);s.run(.5);assert.deepEqual(loops(),[],id+' 离场');
 s=begin(id,i);s.u.hero='ashe';s.run(.5);assert.deepEqual(loops(),[],id+' 换英雄')}
 const s=scene('ashe'),e=s.a.enemy('garen',s.u.x+200,s.u.y);e.stun=0;e.level=16;e.skillRanks=[5,5,5,3];s.a.m.requestCast(e,2,{x:s.u.x,y:s.u.y,target:s.u});s.run(.5);assert.deepEqual(loops(),['garen/spin']);s.see(false);s.run(.5);assert.deepEqual(loops(),[],'敌人进了迷雾')});
test('技能被眩晕打断、被沉默：状态一结束声音就停',()=>{for(const[id,i]of LOOPS)for(const type of['STUN','SILENCE']){const s=begin(id,i);s.a.m.core.apply(s.u,type,1,s.t,{tenacity:false});s.run(1.2);const on=HS.WATCH[id].some(x=>x.loop&&x.get(s.u));if(!on)assert.deepEqual(loops(),[],id+' '+type);else few(id);if(id==='katarina'&&type==='STUN')assert(!on,'卡特琳娜大招应被眩晕打断')}});
test('切到后台、画面停住：自己停；回来后技能还在就接着响',()=>{for(const[id,i]of LOOPS){let s=begin(id,i);s.wait(1);assert.deepEqual(loops(),[],id+' 画面停住后循环音还在响');s.wait(.6);assert.equal(ring(),0,id+' 画面停住后还在响');
  s=begin(id,i);hide(true);s.wait(.2);assert.equal(ring(),0,id+' 后台还在响');hide(false)}
 const s=begin('garen',2);hide(true);s.wait(2);hide(false);s.run(.3);assert.deepEqual(loops(),['garen/spin']);s.run(8);assert.deepEqual(loops(),[])});
test('暂停、重开一局：上一局的声音不留到下一局',()=>{let s=begin('garen',2);s.A.tick(false);s.wait(.2);assert.deepEqual(loops(),[]);s=begin('zarya',0);s.u.v11State.laser=null;s.back();s.A.tick();s.wait(.3);assert.deepEqual(loops(),[])});
test('缚链者借来的旋转大招：还回去之后停',()=>{const s=scene('chainbreaker'),k=s.a.enemy('katarina',s.u.x+150,s.u.y+30);k.level=16;k.skillRanks=[5,5,5,3];k.hp=k.maxHp=1e6;
 assert(s.cast(3,k));s.run(1);assert(s.cast(3,k));s.run(1);assert.deepEqual(loops(),['katarina/whirl']);s.run(8);assert(!s.u.chainState.borrow);assert.deepEqual(loops(),[],'借来的大招结束后还在响')});
test('手机锁屏、来电挂起声音：恢复时不会一口气全放出来',()=>{const s=scene('garen');s.run(.1);s.A.play(s.u,'a',{gap:0});assert(ctx);ctx.stuck=true;ctx.state='suspended';const before=srcs.length;for(let k=0;k<200;k++){s.A.play(s.u,'a',{gap:0});wall+=.05}assert(srcs.length-before<=9,'挂起时排了 '+(srcs.length-before)+' 个声音');
 ctx.stuck=false;ctx.state='running';s.A.play(s.u,'a',{gap:0});assert(srcs.length-before<=10)});
test('联机时状态对象每帧都是新的：同一个动作仍然只响一次',()=>{let any=0;for(const id in HS.WATCH)for(const i of[0,1,2,3]){const count=cloned=>{const r=M.random;M.random=()=>.5;try{const s=scene(id,{cloned});if(!s.cast(i))return null;s.run(2.5);const c={};for(const x of srcs){const k=names.get(x.buffer.wave);if(k&&!/\/v[a-z]+\d*$/.test(k))c[k]=(c[k]||0)+1}return c}finally{M.random=r}};
  const one=count(false),two=count(true);if(!one)continue;for(const k in two)assert(two[k]<=(one[k]||0)+1,id+' '+'QWER'[i]+' '+k+' 联机响了 '+two[k]+' 次，单机 '+(one[k]||0)+' 次');any++}assert(any>20,'只比较了 '+any)});
console.log('PASS',n,'项音效检查');
