'use strict';
// 默认符文：每名英雄有自己的推荐页；玩家存过的搭配刷新后还在；人机不拿玩家的搭配。
const fs=require('fs'),vm=require('vm'),assert=require('assert');let n=0;const wait=[];
const test=(name,fn)=>{const r=fn();const done=()=>{n++;console.log('PASS '+name)};if(r?.then)wait.push(r.then(done));else done()};
process.on('unhandledRejection',e=>{console.error(e);process.exit(1)});
const h=require('./test-harness.cjs')(),{a,env,C}=h,P=env.RunePages,same=(x,y,m)=>assert.equal(JSON.stringify(x),JSON.stringify(y),m);
/* 一个浏览器页面：storage 是这台设备的存档，再开一次就等于刷新 */
function open(storage,{hero='zed',cloud=null}={}){
 const els={},toasts=[],node=id=>els[id]??=(()=>{const cls=new Set(['hidden']);return{innerHTML:'',value:'',textContent:'',dataset:{},classList:{add:c=>cls.add(c),remove:c=>cls.delete(c),toggle:()=>{},contains:c=>cls.has(c)},addEventListener(){}}})();
 const page={hero},w={location:{hostname:'test'},sessionStorage:{getItem:()=>null},addEventListener(){},console,setTimeout,clearTimeout,document:{getElementById:node,querySelectorAll:()=>[]},SUMMONER_CONFIG:{}};
 if(storage==='blocked')Object.defineProperty(w,'localStorage',{get(){throw Error('SecurityError')}});else w.localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v)};
 if(cloud)w.claude={use:async k=>k==='user'?{id:async()=>'u1'}:{doc:()=>({get:async()=>{if(cloud.wait)await cloud.wait;return{exists:!!cloud.data,data:()=>JSON.parse(JSON.stringify(cloud.data))}},set:async d=>{cloud.data=JSON.parse(JSON.stringify(d))}})}};
 w.window=w;vm.createContext(w);for(const f of ['config/current','config-v9','new-heroes','rules','combat-core','runes-v8','v8-ui','runes-sync-v19'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),w);
 w.installV8UI({hero:()=>page.hero,player:()=>null,runes:()=>null,toast:t=>toasts.push(t),canShop:()=>false,center(){}});
 return{w,P:w.RunePages,$:node,toasts,page}}
const custom=(P,name='我的')=>({...P.recommended('zed'),name,keystone:'HailOfBlades'});

test('每名英雄都有自己的推荐页，全部合格',()=>{for(const id of Object.keys(C.heroes)){assert(env.RUNE_PRESETS_V22[id],id+' 没有推荐页');const v=P.validate(P.recommended(id));assert(v.valid,id+' '+v.errors);assert.equal(P.recommended(id).name,C.heroes[id].name+' 推荐')}
 const keys=new Set(Object.keys(C.heroes).map(id=>P.recommended(id).keystone));assert(keys.size>=6,'基石种类 '+[...keys])});
test('推荐页里没有带了也没用的符文：无法力不带法力类，也没有要手动操作的',()=>{const manual=['HextechFlashtraption','UnsealedSpellbook','TripleTonic','TimeWarpTonic','BiscuitDelivery','MagicalFootwear','DeepWard'];
 for(const id of Object.keys(C.heroes)){const p=P.recommended(id),all=[p.keystone,...p.main,...p.minor],u=h.reset(id);assert(!all.some(k=>manual.includes(k)),id+' '+all);if(!u.maxMana)assert(!all.includes('ManaflowBand'),id+' 没有法力');if(!u.maxMana&&u.resourceType!=='ENERGY')assert(!all.includes('PresenceOfMind'),id+' 没有法力和能量')}});
test('没写在表里的新英雄按近战 / 远程给通用页',()=>{C.heroes.__m={name:'甲',stats:{range:175}};C.heroes.__r={name:'乙',stats:{range:380}};try{assert.equal(P.recommended('__m').keystone,'Conqueror');assert.equal(P.recommended('__r').keystone,'LethalTempo');assert(P.validate(P.recommended('__r')).valid)}finally{delete C.heroes.__m;delete C.heroes.__r}});
test('存过的搭配刷新后还在，只用在存它的英雄身上',()=>{const s=new Map,one=open(s),r=one.P.save(custom(one.P));one.P.setDefault('zed',r.page.id);const two=open(s);assert.equal(two.P.forHero('zed').keystone,'HailOfBlades');assert.equal(two.P.lockFor('zed').name,'我的');assert.equal(two.P.forHero('akali').name,two.P.recommended('akali').name);
 two.P.save(custom(two.P,'第二页'));assert.equal(open(s).P.list().length,2,'编号不撞车')});
test('旧版本存下的数据照样能读',()=>{const s=new Map,one=open(s),p={...custom(one.P),id:'rune-page-7'};s.set('rift-runes-v8',JSON.stringify({revision:1,pages:[p],defaults:{zed:'rune-page-7'},seq:7}));const two=open(s);assert.equal(two.P.forHero('zed').keystone,'HailOfBlades');assert.equal(two.P.save(custom(two.P,'新')).page.id,'rune-page-8')});
test('存过的页有一格失效时只补那一格，不整页丢掉',()=>{const s=new Map,one=open(s),p={...custom(one.P),id:'rune-page-1',main:['SuddenImpact','已经没有的符文','UltimateHunter'],shards:['adaptive','旧碎片','health']};s.set('rift-runes-v8',JSON.stringify({pages:[p,{id:'坏页',primary:'没有这一系'}],defaults:{zed:'rune-page-1',akali:'坏页'},seq:1}));
 const two=open(s),q=two.P.forHero('zed');assert.equal(q.keystone,'HailOfBlades');same(q.main,['SuddenImpact','SixthSense','UltimateHunter']);assert.equal(q.shards[2],'health');assert.equal(two.P.list().length,1);assert.equal(two.P.forHero('akali').id,undefined)});
test('界面：在列表里选一页就生效并记住，选回推荐页也记住',()=>{const s=new Map,one=open(s),r=one.P.save(custom(one.P));one.$('runeOpen').onclick();one.$('runePageList').value=r.page.id;one.$('runePageList').onchange();assert(one.$('runeOpen').textContent.includes('我的'),one.$('runeOpen').textContent);
 const two=open(s);assert.equal(two.P.forHero('zed').id,r.page.id);assert(two.$('runeOpen').textContent.includes('丛刃'),'刷新后按钮上写着存过的搭配');two.$('runeOpen').onclick();two.$('runePageList').value='';two.$('runePageList').onchange();const three=open(s);assert.equal(three.P.forHero('zed').id,undefined);assert.equal(three.P.list().length,1,'页还留着')});
test('界面：改了没点保存就关掉，也会存下来；没改就不多出一页',()=>{const s=new Map,one=open(s);one.$('runeOpen').onclick();one.$('runeClose').onclick();assert.equal(open(s).P.list().length,0);
 one.$('runeOpen').onclick();one.$('runesecondary').value='RESOLVE';one.$('runesecondary').onchange();one.$('runeClose').onclick();assert(one.$('runeEditor').classList.contains('hidden'));const two=open(s),p=two.P.forHero('zed');assert.equal(p.secondary,'RESOLVE');assert.equal(p.name,two.w.GAME_CONFIG.heroes.zed?.name?two.w.GAME_CONFIG.heroes.zed.name+' 我的搭配':'zed 我的搭配')});
test('界面：保存按钮存下来并用在当前英雄上，换英雄互不影响',()=>{const s=new Map,one=open(s);one.$('runeOpen').onclick();one.$('runeprimary').value='SORCERY';one.$('runeprimary').onchange();one.$('runePageName').value='法系劫';one.$('runeSave').onclick();one.$('runeClose').onclick();one.page.hero='akali';one.$('runeOpen').onclick();one.$('runeClose').onclick();const two=open(s);assert.equal(two.P.forHero('zed').name,'法系劫');assert.equal(two.P.forHero('akali').id,undefined);
 two.$('runeOpen').onclick();two.$('runeDelete').onclick();assert.equal(open(s).P.forHero('zed').id,undefined)});
test('浏览器不许存东西时照常能玩',()=>{const one=open('blocked');assert(one.P.lockFor('zed').keystone);assert(one.P.save(custom(one.P)).ok)});
const settle=()=>new Promise(r=>setTimeout(r,30));
test('云端：新设备能取回；本地较新时以本地为准；云端没读完就先存的也不丢',async()=>{const cloud={data:null},A=open(new Map,{cloud});await settle();const r=A.P.save(custom(A.P));A.P.setDefault('zed',r.page.id);await settle();assert.equal(cloud.data.pages.length,1);
 const B=open(new Map,{cloud});await settle();assert.equal(B.P.forHero('zed').keystone,'HailOfBlades');assert(B.$('runeOpen').textContent.includes('我的'));
 const s=new Map([['rift-runes-v8',JSON.stringify({pages:[{...custom(A.P,'更新的'),id:'rune-page-1'}],defaults:{zed:'rune-page-1'},seq:1,savedAt:Date.now()+1e6})]]),D=open(s,{cloud});await settle();assert.equal(D.P.forHero('zed').name,'更新的');assert.equal(cloud.data.pages[0].name,'更新的','顺带补传到云端');
 let go;const slow={data:cloud.data,wait:new Promise(r=>go=r)},E=open(new Map,{cloud:slow});const q=E.P.save(custom(E.P,'抢先存的'));E.P.setDefault('akali',q.page.id);go();await settle();same(E.P.list().map(p=>p.name),['更新的','抢先存的']);assert.equal(E.P.forHero('akali').name,'抢先存的');assert.equal(E.P.forHero('zed').name,'更新的')});
test('对局里：玩家用自己的搭配，人机用推荐页',()=>{const r=P.save({...P.recommended('zed'),name:'玩家的',keystone:'HailOfBlades'});P.setDefault('zed',r.page.id);env.RIFT_TEST_RUNES_DISABLED=false;try{const u=h.reset('zed'),bot=a.enemy('zed',u.x+300,u.y);assert.equal(u.runePage.keystone,'HailOfBlades');assert.equal(bot.runePage.keystone,P.recommended('zed').keystone)}finally{env.RIFT_TEST_RUNES_DISABLED=true;P.delete(r.page.id)}});
test('近战判定跟着英雄走：阿卡丽、劫这些新近战打英雄每下 2 层征服者，薇恩 1 层',()=>{env.RIFT_TEST_RUNES_DISABLED=false;try{for(const [id,want] of [['akali',2],['zed',2],['chainbreaker',2],['riftknight',2],['garen',2],['vayne',1],['tracer',1]]){const u=h.reset(id),t=a.enemy('garen',u.x+60,u.y);a.m.runeEffects.init(u,P.validate({...P.recommended('garen')}).page);a.m.deal(t,20,u,'physical',{abilityId:0,event:{castId:'x'+id,index:0}});assert.equal(u.runeState.conqueror,want,id)}}finally{env.RIFT_TEST_RUNES_DISABLED=true}});
Promise.all(wait).then(()=>console.log('v22 runes: '+n+' 项通过'));
