'use strict';
// 英雄音效和人声：每个配方都能合成出正常的声音，战斗里的每个瞬间会播放对应的配方
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm'),make=require('./test-harness.cjs');let n=0;
const test=(name,fn)=>{fn();n++;console.log('PASS sounds: '+name)};
const M={};for(const k of Object.getOwnPropertyNames(Math))M[k]=Math[k];M.random=()=>0;// 人声的触发几率固定为必中
const w={GAME_CONFIG:make().C,setTimeout,performance:{now:()=>0},Math:M,Map,Set,Array,Float32Array,Number,Object};w.window=w;
let onStart=()=>{};
class Node{constructor(){this.gain={value:1,setValueAtTime(){},linearRampToValueAtTime(){}};this.pan={value:0};this.playbackRate={value:1};this.threshold=this.ratio=this.release={value:0}}connect(){}start(at){onStart(this,at)}stop(){}}
w.AudioContext=class{constructor(){this.currentTime=0;this.destination={};this.state='running'}createGain(){return new Node}createStereoPanner(){return new Node}createDynamicsCompressor(){return new Node}createBuffer(c,len,rate){const b={duration:len/rate,copyToChannel(x){b.wave=x}};return b}createBufferSource(){return new Node}};
vm.createContext(w);for(const f of['hero-voices-v22','hero-sounds-v22'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),w);const HS=w.HeroSounds,C=w.GAME_CONFIG,ids=Object.keys(C.heroes);
const all=[...Object.entries(HS.RECIPES),['*',{...HS.COMMON,...HS.HIT}]].flatMap(([id,set])=>Object.keys(set).map(k=>id+'/'+k)),names=new Map;
test('每个英雄都有普攻、四个技能的声音、全套人声和三句台词',()=>{for(const id of ids){for(const k of['a',0,1,2,3])assert(HS.has(id,k)||HS.has(id,{vayne1:'silver',dmon1:'fx:guardUp'}[id+k]),id+' '+k);
 for(const k of['va0','va1','va2','vs0','vs1','vs2','vu','vh0','vh1','vd','vk','vp'])assert(HS.has(id,k),id+' 人声 '+k);const L=HS.LINES[id];assert.equal(L?.length,3,id+' 台词');for(const s of L)assert(s.length>=2&&s.length<=16,id+' '+s)}
 const lines=ids.flatMap(id=>HS.LINES[id]);assert.equal(new Set(lines).size,lines.length,'台词重复')});
test('所有配方：有声、不破音、长度合理、互不相同',()=>{let count=0;const seen=new Map;for(const key of all){const l=HS.recipe(key);if(!l.length)continue;const x=HS.wave(key);names.set(x,key);let peak=0,sum=0,mean=0;for(const v of x){assert(Number.isFinite(v),key+' NaN');peak=Math.max(peak,Math.abs(v));sum+=v*v;mean+=v}
  const rms=Math.sqrt(sum/x.length),sec=x.length/HS.RATE;assert(peak>.08&&peak<=1,key+' 峰值 '+peak);assert(rms>.008,key+' 太轻 '+rms);assert(Math.abs(mean/x.length)<.03,key+' 直流');assert(sec>.03&&sec<=4,key+' 长度 '+sec);
  if(!key.startsWith('*')){const sig=JSON.stringify(l);assert(!seen.has(sig),key+' 与 '+seen.get(sig)+' 完全相同');seen.set(sig,key)}count++}assert(count>700,'共 '+count)});
// 接到真实战斗里，记录播放了哪个配方
function live(id,{level=16}={}){const h=make(),u=h.a.reset(id);u.level=level;u.skillRanks=[5,5,5,3];h.a.recalc(u);u.hp=u.maxHp;u.mp=u.maxMana;if(u.maxEnergy)u.energy=u.maxEnergy;const t=h.a.enemy('garen',u.x+110,u.y);t.hp=t.maxHp=1e6;const log=[],said=[];let on=true;onStart=(s,at)=>log.push(names.get(s.buffer.wave));
 const A=w.createHeroAudio({enabled:()=>on,listener:()=>u,units:()=>h.a.units,time:()=>h.a.time,seen:()=>true,say:(v,s)=>said.push(s)});A.attach(h.a.m);
 const o={h,u,t,log,said,A,mute(){on=false},run(s){for(let k=0;k<s*40;k++){h.step(.025,.025);A.tick()}},cast:i=>h.a.m.requestCast(u,i,{x:t.x,y:t.y,target:t}),heard:k=>log.includes(id+'/'+k)||log.includes(k)};A.tick();return o}
test('普攻、技能、人声都会响；大招显示台词；静音后不再播放',()=>{for(const id of ids){const o=live(id);o.h.a.attack(o.u,o.t);o.run(.6);assert(o.log.some(k=>k.startsWith(id+'/a')),id+' 普攻 '+o.log);/* 连射和腕豪左拳不喊 */if(!['dva','tracer','sett'].includes(id))assert(o.log.some(k=>k.startsWith(id+'/va')),id+' 普攻喝声');
  o.log.length=0;if(!o.cast(3))continue;o.run(2.4);assert(o.log.length,id+' 大招');if(id!=='chainbreaker'){assert(o.heard('vu'),id+' 大招喊声 '+o.log);assert(o.said.includes(HS.LINES[id][0]),id+' 台词 '+o.said)}
  o.mute();o.log.length=0;o.h.a.attack(o.u,o.t);o.run(.6);assert.equal(o.log.length,0,id+' 静音')}});
test('二段、蓄力、落地和爆炸：没有出手事件的瞬间也有声音',()=>{
 let o=live('great_sword');o.cast(0);o.run(.2);assert(o.heard('charge'));o.h.a.m.releaseCast?.(o.u,0);o.run(3.2);assert(o.heard('0'),'大剑出刀 '+o.log);
 o=live('garen');o.cast(2);o.run(.6);assert(o.heard('spin'));
 o=live('lux');o.cast(2);o.run(.6);o.cast(2);o.run(.2);assert(o.heard('burst'),'引爆奇点 '+o.log);
 o=live('dva');o.cast(3);o.run(4);assert(o.heard('blast'),'自毁 '+o.log);
 o=live('tracer');o.cast(3);o.run(3);assert(o.heard('blast'),'脉冲炸弹 '+o.log);
 o=live('anvil');o.cast(3);o.run(3);assert(o.heard('drop')&&o.heard('land'),'砧岳落地 '+o.log);
 o=live('riftknight');o.cast(1);o.run(2.2);assert(o.heard('quake'),'架剑震地 '+o.log);
 o=live('emberweaver');o.cast(1);o.run(3);assert(o.log.filter(k=>k==='emberweaver/puff').length>=2,'吐火 '+o.log);
 o=live('chainbreaker');o.cast(2);o.run(.5);o.cast(2);o.run(.2);assert(o.heard('r2'),'锁链拉拽 '+o.log);
 o=live('xuefeng');o.cast(2);o.run(.5);assert(o.heard('loop'));o.cast(2);o.run(.2);assert(o.heard('r2'),'结束疾跑 '+o.log);
 o=live('genji');o.cast(3);o.run(1);o.log.length=0;o.h.a.attack(o.u,o.t);o.run(.5);assert(o.heard('a2'),'龙刃挥砍 '+o.log);
 o=live('dva');o.cast(3);o.run(1);o.log.length=0;o.h.a.attack(o.u,o.t);o.run(.5);assert(o.heard('pilot'),'小手枪 '+o.log);
 o=live('talon');o.cast(1);o.run(2);assert(o.heard('back'),'斩草除根飞回 '+o.log);o=live('ekko');o.cast(0);o.run(3);assert(o.heard('back'),'时间线飞回 '+o.log);
 o=live('katarina');o.cast(3);o.run(.6);assert(o.heard('whirl'),'死亡莲华 '+o.log);o=live('dio');o.cast(0);o.run(.6);assert(o.heard('pummel'),'连打 '+o.log);
 o=live('yasuo');Object.assign(o.u.championState??={},{qStacks:2,qExpires:99,qStarted:0});o.run(.05);o.cast(0);o.run(.6);assert(o.heard('q3'),'旋风 '+o.log);
 o=live('longsword_hunter');Object.assign(o.u.longswordState??={},{});const st=o.u.longswordState;st.action={kind:'HELM_BREAKER'};o.A.tick();st.action={kind:'SPIRIT_Q4',stage:4};o.A.tick();assert(o.heard('helm')&&o.heard('q3'),'太刀 '+o.log)});
test('受击、阵亡和击杀：人声与台词',()=>{const o=live('zed'),m=o.h.a.m;m.deal(o.t,1e7,o.u,'true',{abilityId:0});o.run(.1);assert(o.t.hp<=0);assert(o.heard('garen/vd'),''+o.log);assert(o.heard('vk'));assert(o.said.includes(HS.LINES.zed[1]),''+o.said);
 const p=live('ashe');p.t.hp=p.t.maxHp=1000;p.h.a.m.deal(p.t,200,p.u,'true',{abilityId:1});p.run(.1);assert(p.log.some(k=>k.startsWith('garen/vh')),''+p.log)});
test('下一局时间归零后照样有声音，开局有台词',()=>{let T=0;const log=[],said=[];onStart=s=>log.push(names.get(s.buffer.wave));const me={id:1,x:0,y:0,type:'hero',hero:'jinx',hp:1},A=w.createHeroAudio({enabled:()=>true,listener:()=>me,units:()=>[me],time:()=>T,seen:()=>true,say:(u,s)=>said.push(s)});
 T=1;A.tick();T=900;A.play(me,1);T=0;A.tick();A.play(me,1);T=1;A.tick();assert.equal(log.filter(k=>k==='jinx/1').length,2);assert.deepEqual(said,[HS.LINES.jinx[2],HS.LINES.jinx[2]]);A.pick('jinx');A.pick('jinx');assert.equal(log.filter(k=>k==='jinx/vp').length,2)});
test('离得远听不到，迷雾里的敌人不出声',()=>{let made=0;onStart=()=>made++;const me={id:1,x:0,y:0,type:'hero',hero:'garen'},far={id:2,x:2600,y:0,type:'hero',hero:'yasuo'},near={id:3,x:300,y:0,type:'hero',hero:'yasuo'};let vis=true;const A=w.createHeroAudio({enabled:()=>true,listener:()=>me,units:()=>[me,far,near],time:()=>made+1,seen:()=>vis});A.play(far,0);assert.equal(made,0);A.play(near,0);assert.equal(made,1);vis=false;A.play(near,1);A.speak(near,'u');assert.equal(made,1)});
console.log('Sounds: '+n+' tests passed');
