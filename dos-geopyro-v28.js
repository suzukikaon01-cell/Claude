/* 地火法（远程法师）：土系铺油和毒，火系点燃和引爆。写法同 plant-heroes-v28.js，由 heroes-v22.js 接入引擎，必须排在它前面。
 * 玩法来自《神界：原罪2》土系 + 火系的地表反应，数值是按本作法师的水平自拟的：
 *   油：按《神界：原罪2》的迟缓做：移动慢一半，站在油里一直刷新，离开（或油烧掉、到时间消失）后再留 1 回合，折成 2 秒。标 65% 是因为移速有下限，实际走路正好慢五成左右；碰到火就爆炸，炸完原地烧成火焰。油和毒的爆炸伤害一样。
 *   毒：持续伤害；碰到火就爆炸。
 *   油和毒的爆炸各算各的：同一种短时间内只算一次，两种一起炸时两下都吃。爆炸只伤到站在那片地表上的人，范围和油、毒本身一样。
 *   火：持续伤害；会顺着碰到的油和毒继续蔓延，所以先铺后点、先点后铺都行。每蔓延一次，连在一起的火焰都重新计时。
 *   身上着火的敌人踩到油或毒，也会把脚下那片点着。
 *   激光射线扫过的地方留下一条火：每一处从被扫到起烧 2 秒，和射线一样宽。规则和火一样，只是不占地表名额，也不会被重新计时，固定 2 秒。
 *   同类地表重叠时效果不叠加；地表总数有上限，超出时最早的那片消失。
 *   伤害重心在反应上：油和毒遇火爆炸、油炸完燃烧占大头，技能本身的伤害只是小头。
 *   化石打击存 2 层。激光射线像原作那样从身前往远处推过去，比别的技能远得多。
 * 地表、飞石、流星都存在 v22State.zones，在 world() 里推进，阵亡后照样走完。
 * 造型、图标、台词都是本作自己画的、自己写的。技能距离按 端游 × 0.55 的尺度定。 */
(()=>{'use strict';
const ID='geopyro';
const DEF={
geopyro:{name:'地火法',title:'岩油与余烬',role:'远程法师',kind:'MAGE',res:'MANA',color:'#ff8a3a',tag:'铺油洒毒 · 一点即燃 · 靠爆炸打伤害',ranged:true,magic:true,hit:'magic',
 stats:[580,100,470,26,53,3,21,4.2,30,1.1,.681,.02,5.5,.55,8,.8,211,0],asRatio:.625,attack:[550,.1875,2000],
 P:{cap:6,oil_slow:.65,oil_slow_time:2,poison:[10,35],poison_ap:.05,linger:1.5,tick:.5,burn:[10,40],burn_ap:.05,burn_time:4,blast:[40,240],blast_ap:.35,blast_gap:.6,spread:.15},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:[45,50,55,60,65],range:620,width:66,speed:1050,damage:[15,20,25,30,40],ap_ratio:.1,pool:134,pool_time:6},
 W:{cooldown:[.8,.8,.8,.8,.8],charges:2,recharge:[13,12.25,11.5,10.75,10],mana:[60,65,70,75,80],range:520,radius:212,core:108,delay:.6,damage:[15,30,35,50,55],ap_ratio:.1,stun_near:1,stun_far:2.5,again:4,again_ratio:.5,pool:212,pool_time:7},
 E:{cooldown:[8,7.5,7,6.5,6],mana:[55,60,65,70,75],range:1000,width:120,speed:700,damage:[15,30,35,50,55],ap_ratio:.1,trail_time:2},
 R:{cooldown:[105,90,75],mana:100,range:700,radius:604,delay:.8,waves:10,count:14,first:.5,every:.6,stagger:.05,core:180,core_damage:[50,75,100],core_ap:.2,small:130,damage:[15,25,30],ap_ratio:.1},
 passive:['地表反应','油减速、毒蚀血；碰到火都会爆炸，油炸完还会烧起来。'],
 skills:[['毒镖','毒','direction',{range:'range',width:'width',windup:.25}],['化石打击','岩','area',{range:'range',radius:'radius',windup:.25}],['激光射线','焰','direction',{range:'range',width:'width',windup:.3}],['流星雨','陨','area',{range:'range',radius:'radius',windup:.4}]],dashes:[]}
};
/* 流星雨的落点表：第一颗大陨石砸在正中，之后一波一波地落，每波按黄金角铺满整片区域，每波转一个角度，波内先后打散。结算和画面用同一张表 */
const GOLD=Math.PI*(3-Math.sqrt(5));
const TABLE=new Map;
window.GeopyroV28={meteors(p,a=0){const key=[a,p.radius,p.waves,p.count].join();let list=TABLE.get(key);if(list)return list;list=[{dt:0,x:0,y:0,r:p.core,core:true,wave:-1}];for(let w=0;w<p.waves;w++)for(let n=0;n<p.count;n++){const j=(n*5+3)%p.count,d=p.radius*.94*Math.sqrt((j+.35)/p.count),q=a+j*GOLD+w*.5;list.push({dt:p.first+w*p.every+(n%7)*p.stagger,x:Math.cos(q)*d,y:Math.sin(q)*d,r:p.small,wave:w})}list.sort((x,y)=>x.dt-y.dt);if(TABLE.size>12)TABLE.clear();TABLE.set(key,list);return list}};
(window.HERO_PACKS_V22??=[]).push({id:'dos-geopyro',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,at,lvl,S,foe,foes,power,fx,anim,strike,extra,zone,drop,shoot}=K;
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u);
 const SOIL={oil:1,venom:1},SURFACE={oil:1,venom:1,blaze:1};
 // 最近一次被爆炸伤到的时间，只用于结算，不写进单位状态
 const blasted=new WeakMap;
 // 每道射线推到哪里、扫到过谁；每名地火法的石头最近一次砸晕谁
 const swept=new WeakMap,stoned=new WeakMap,showered=new WeakMap;
 HERO[ID]={
  // 阵亡后地上的东西（地表、飞石、流星）和目标身上的毒、火照常走完
  keep:['zones','sick','burns','stones','stoneAt'],
  surfaces:u=>(u.v22State?.zones||[]).filter(z=>!z.done&&SURFACE[z.kind]),
  badge(u){return'地表 '+this.surfaces(u).length+'/'+PP().P.cap},
  // ───── 地表 ─────
  poisonRate:u=>lvl(u,PP().P.poison)+PP().P.poison_ap*(u.ap||0),
  burnRate:u=>lvl(u,PP().P.burn)+PP().P.burn_ap*(u.ap||0),
  // 油和毒的爆炸伤害一样
  blastDamage:u=>lvl(u,PP().P.blast)+PP().P.blast_ap*(u.ap||0),
  lay(u,kind,q,r,time,event){
   // 同一种地表几乎铺在同一处：只刷新，不多占名额
   for(const z of this.surfaces(u))if(z.kind===kind&&dist(z,q)<28&&z.r<=r+1)drop(z);
   const list=this.surfaces(u);for(let n=list.length-PP().P.cap+1,j=0;j<n;j++)drop(list[j]);
   return zone(u,{kind,x:q.x,y:q.y,r,until:now()+time,event})},
  // 碰到火：油和毒都当场爆炸，油炸完原地烧成火焰
  light(u,z,event){if(z.done||!SOIL[z.kind])return false;const p=PP().P,oil=z.kind==='oil';drop(z);if(oil)this.lay(u,'blaze',z,z.r,p.burn_time,event);this.stoke(u,z);
   const T=now(),r=z.r,both=blasted.get(u)||{},seen=both[z.kind]??={};blasted.set(u,both);fx(u,{kind:oil?'gp-burst':'gp-blast',x:z.x,y:z.y,r,life:oil?.75:.6});core.emit('SurfaceIgnited',u,u,{surface:z.kind});
   for(const t of foes(u,z,r)){if(T-(seen[t.id]??-9)<p.blast_gap-EPS)continue;if(extra(u,t,this.blastDamage(u),'magic',(oil?'oilblast':'blast')+z.id,event))seen[t.id]=T}
   // 挨在一起的油和毒接着点着，标准和火焰蔓延一样
   for(const o of[...S(u).zones])if(!o.done&&SOIL[o.kind]&&dist(o,z)<r+o.r-10)this.fuse(o,event);
   return true},
  // 火传到 z：和它连在一起的火焰都重新计时
  stoke(u,z){const until=now()+PP().P.burn_time,rest=new Set(this.surfaces(u).filter(o=>o.kind==='blaze')),todo=[z];while(todo.length){const b=todo.pop();for(const o of rest)if(dist(b,o)<b.r+o.r-10){rest.delete(o);todo.push(o);o.until=Math.max(o.until,until)}}},
  fuse(z,event){if(z.fuse===undefined){z.fuse=now()+PP().P.spread;z.spark=event}},
  // 毒和火的持续伤害：离开后再留一会儿，再次沾上只刷新时间，不叠加
  taint(u,key,t,first){const s=S(u),p=PP().P,T=now(),b=(s[key]??={})[t.id];if(b&&b.until>T){if(b.until<T+p.linger-.2)b.until=T+p.linger}else s[key][t.id]={start:T,until:T+p.linger,next:T+first}},
  ache(u,key,rate,index){const s=u.v22State,p=PP().P,T=now(),rec=s[key];if(!rec)return;for(const id of Object.keys(rec)){const b=rec[id],t=units().find(v=>String(v.id)===id);if(!alive(t)){delete rec[id];continue}
    while(b.next<=T+EPS&&b.next<=b.until+EPS){b.next+=p.tick;m.deal(t,rate*p.tick,u,'magic',{delayed:true,abilityId:index,burn:true});if(!alive(t))break}if(b.until<=T+EPS)delete rec[id]}},
  // 画面用：身上记着中毒 / 燃烧目标的地火法
  casters(){const T=now();if(this._at!==T){this._at=T;const any=o=>o&&Object.keys(o).length;this._list=units().filter(u=>u.type==='hero'&&(any(u.v22State?.sick)||any(u.v22State?.burns)))}return this._list},
  oiled:(u,t)=>m.core.statuses(t,'SLOW').some(s=>s.uniqueKey==='geopyro-oil:'+u.id),
  poisoned:(u,t)=>(u.v22State?.sick?.[t.id]?.until||0)>now(),
  burning:(u,t)=>(u.v22State?.burns?.[t.id]?.until||0)>now(),
  ground(u){const s=u.v22State,p=PP().P,T=now();
   for(const z of[...s.zones])if(!z.done&&SURFACE[z.kind]&&T>=z.until-EPS)drop(z);
   // 火顺着碰到的油和毒蔓延
   for(const b of s.zones)if(b.kind==='blaze'&&!b.done)for(const z of s.zones)if(!z.done&&SOIL[z.kind]&&dist(b,z)<b.r+z.r-10)this.fuse(z,b.event);
   for(const z of[...s.zones])if(!z.done&&z.fuse!==undefined&&T>=z.fuse-EPS)this.light(u,z,z.spark);
   for(const z of[...s.zones]){if(z.done||!SURFACE[z.kind])continue;for(const t of foes(u,z,z.r)){/* 身上着火的人把脚下的油和毒点着 */if(SOIL[z.kind]&&this.burning(u,t))this.fuse(z,z.event);if(z.kind==='oil')m.slow(t,p.oil_slow,p.oil_slow_time,u,null,'geopyro-oil:'+u.id);else if(z.kind==='venom')this.taint(u,'sick',t,p.tick);else this.taint(u,'burns',t,0)}}
   // 射线留下的火放在最后结算：同时站在普通的火里时，按普通的火算
   for(const z of[...s.zones])if(z.kind==='gp-trail'&&!z.done)this.trail(u,z)},
  // ───── 射线留下的火 ─────
  // 此刻还在烧的一段：从 from 到 to（离起点的距离）。射线推到哪里点到哪里，每一处烧满 trail_time 就熄；被打断时 end 记下停在哪里，扫过的部分照常烧完
  burnt(z,T=now()){const p=PP().E,far=z.end??this.far(p),t=T-z.start;return{from:Math.max(0,(t-p.trail_time)*p.speed),to:Math.min(far,t*p.speed),far,over:(t-p.trail_time)*p.speed>=far-EPS}},
  trail(u,z){const p=PP(),b=this.burnt(z);if(b.over)return drop(z);if(b.to<=0)return;const pt=l=>({x:z.x+Math.cos(z.a)*l,y:z.y+Math.sin(z.a)*l}),A=pt(b.from),B=pt(b.to),w=p.E.width/2,near=o=>m.segmentDistance(o,A,B);
   for(const o of S(u).zones)if(!o.done&&SOIL[o.kind]&&near(o)<o.r+w-10)this.fuse(o,z.event);
   // 刚着火的人半秒后才跳第一下，免得和射线本身的伤害挤在一起
   for(const t of foes(u,pt((b.from+b.to)/2),(b.to-b.from)/2+w+60))if(near(t)<=w+(t.radius||20))this.taint(u,'burns',t,p.P.tick)},
  // ───── 化石打击 ─────
  // 存 2 层：stones 没有值就是满的，stoneAt 是下一块备好的时刻
  stones:u=>(u.skillRanks?.[1]||0)>0?S(u).stones??PP().W.charges:0,
  reload(u){const s=u.v22State,p=PP().W,T=now();while(s.stones!==undefined&&T>=s.stoneAt-EPS){if(++s.stones>=p.charges){s.stones=undefined;s.stoneAt=0}else s.stoneAt+=m.adjustCooldown(u,1,at(p.recharge,u,1))}},
  restore(u){const s=S(u);s.stones=undefined;s.stoneAt=0},
  validate(u,i){if(i===1&&!lent(u)&&this.stones(u)<1){if(u.player)env.toast?.('石头还没有备好');return false}},
  ready(u,i){if(i===1&&!lent(u)&&(u.skillRanks?.[1]||0)>0&&this.stones(u)<1)return Math.max(u.cd[1]||0,S(u).stoneAt-now())},
  // 正中的眩晕按扔出去的距离算：脚下 1 秒，最远处 2.5 秒，中间按比例
  stunTime:d=>{const p=PP().W;return p.stun_near+(p.stun_far-p.stun_near)*Math.max(0,Math.min(1,d/p.range))},
  rocks(u){const s=u.v22State,p=PP().W,T=now();for(const z of[...s.zones]){if(z.kind!=='gp-rock'||z.done||T<z.at-EPS)continue;drop(z);fx(u,{kind:'gp-crash',x:z.x,y:z.y,r:z.r,core:p.core,life:.7});for(const t of foes(u,z,z.r)){const hit=dist(t,z)<=p.core+(t.radius||20)*.5;if(strike(u,t,power(u,1,p),1,z.event,'w')&&hit){/* 两块石头连着砸中同一个人：第二次眩晕减半 */const seen=stoned.get(u)||{},again=T-(seen[t.id]??-99)<p.again;stoned.set(u,seen);seen[t.id]=T;m.control(t,'stun',this.stunTime(Math.hypot(z.x-z.x0,z.y-z.y0))*(again?p.again_ratio:1),u)}}this.lay(u,'oil',z,p.pool,p.pool_time,z.event)}},
  // ───── 激光射线 ─────
  // 光束从身前慢慢往远处推，推到哪里就打到哪里、点着哪里；被眩晕或阵亡会中断
  far:p=>p.range-p.width/2,
  beam(u){const s=u.v22State,p=PP().E,T=now();for(const z of[...s.zones]){if(z.kind!=='gp-ray'||z.done)continue;const rec=swept.get(z)||{len:0,hit:new Set};swept.set(z,rec);
    const stop=!alive(u)||core.hardLocked(u);if(stop){drop(z);for(const o of s.zones)if(o.kind==='gp-trail'&&o.ray===z.ray)o.end=rec.len;fx(u,{kind:'gp-scorch',x:z.x,y:z.y,a:z.a,len:rec.len,w:p.width,life:.5});continue}
    const len=Math.min(this.far(p),(T-z.start)*p.speed),pt=l=>({x:z.x+Math.cos(z.a)*l,y:z.y+Math.sin(z.a)*l}),from=pt(rec.len),end=pt(len),near=o=>m.segmentDistance(o,from,end),{hit}=rec;rec.len=len;
    for(const t of foes(u,end,p.width+60))if(!hit.has(t.id)&&near(t)<=p.width/2+(t.radius||20)){hit.add(t.id);strike(u,t,power(u,2,p),2,z.event,'e')}
    for(const o of[...s.zones])if(!o.done&&SOIL[o.kind]&&near(o)<=o.r+p.width/2-8)this.light(u,o,z.event);
    if(len>=this.far(p)-EPS){drop(z);fx(u,{kind:'gp-scorch',x:z.x,y:z.y,a:z.a,len,w:p.width,life:.7})}}},
  // ───── 流星雨 ─────
  rain(u,own){const s=u.v22State,p=PP().R,T=now();for(const z of[...s.zones]){if(z.kind!=='gp-shower'||z.done)continue;const list=GeopyroV28.meteors(p,z.a);while(z.n<list.length&&T>=z.at+list[z.n].dt-EPS){const n=z.n++,q=list[n],c={x:z.x+q.x,y:z.y+q.y};if(q.core)fx(u,{kind:'gp-meteor',x:c.x,y:c.y,r:q.r,n,life:.8});
     // 同一波里每个人最多挨一颗
     let hit=showered.get(z);if(!hit||hit.wave!==q.wave){showered.set(z,hit={wave:q.wave,ids:new Set});if(!q.core)fx(u,{kind:'gp-wave',x:z.x,y:z.y,r:z.r,life:.3})}
     const value=q.core?at(p.core_damage,u,3)+p.core_ap*(u.ap||0):power(u,3,p);for(const t of foes(u,c,q.r))if(!hit.ids.has(t.id)){hit.ids.add(t.id);strike(u,t,value,3,z.event,'r'+q.wave)}
     // 第一颗把整片区域里的油和毒一起点着，后面的谁砸到谁点；借用的大招没有地表
     if(own)for(const o of[...s.zones])if(!o.done&&SOIL[o.kind]&&(q.core?dist(o,z)<=z.r+o.r*.5:dist(o,c)<=q.r+o.r*.6))this.light(u,o,z.event)}
    if(z.n>=list.length&&T>=z.at+list.at(-1).dt+.55)drop(z)}},
  raining:u=>(u.v22State?.zones||[]).some(z=>z.kind==='gp-shower'&&!z.done),
  // ───── 施法 ─────
  cast(u,c,e){const T=now(),p=PP(),a=c.angle;u.angle=a;
   if(c.i===0){anim(u,'throw',.35);shoot(u,c,{v22:'gp-dart',radius:p.Q.width/2,maxRange:p.Q.range})}
   if(c.i===1){anim(u,'raise',.55);const s=S(u);s.stones=this.stones(u)-1;if(!(s.stoneAt>T))s.stoneAt=T+m.adjustCooldown(u,1,at(p.W.recharge,u,1));zone(u,{kind:'gp-rock',x:c.p.x,y:c.p.y,x0:u.x,y0:u.y,r:p.W.radius,core:p.W.core,at:T+p.W.delay,event:e})}
   if(c.i===2){anim(u,'beam',p.E.range/p.E.speed);const ray=e?.castId??T;zone(u,{kind:'gp-trail',x:u.x,y:u.y,a,ray,reach:p.E.range,until:T+p.E.range/p.E.speed+p.E.trail_time,event:e});zone(u,{kind:'gp-ray',x:u.x,y:u.y,a,ray,until:T+p.E.range/p.E.speed,event:e})}
   if(c.i===3){anim(u,'roar',.8);zone(u,{kind:'gp-shower',x:c.p.x,y:c.p.y,r:p.R.radius,a,at:T+p.R.delay,n:0,event:e})}},
  pool(u,q,e){this.lay(u,'venom',q,PP().Q.pool,PP().Q.pool_time,e)},
  projectile(u,p,t){if(p.v22!=='gp-dart')return;strike(u,t,power(u,0,PP().Q),0,p.event,'q');fx(u,{kind:'gp-splat',x:t.x,y:t.y,r:PP().Q.pool,life:.4});this.pool(u,t,p.event)},
  expire(u,p){if(p.v22!=='gp-dart')return;fx(u,{kind:'gp-splat',x:p.x,y:p.y,r:PP().Q.pool,life:.4});this.pool(u,p,p.event)},
  // 借去的流星雨由借用者自己推进
  tick(u){if(lent(u))this.rain(u,false)},
  // 每一步对每名地火法走一次，阵亡也照走
  world(){for(const u of[...units()]){if(u.type!=='hero'||u.hero!==ID||u.clone||!u.v22State||m.temporal?.isFrozen?.(u))continue;const s=u.v22State;if(s.zones.length){this.rocks(u);this.beam(u);this.rain(u,true);this.ground(u)}if(s.stones!==undefined)this.reload(u);this.ache(u,'sick',this.poisonRate(u),0);this.ache(u,'burns',this.burnRate(u),'passive');if(!alive(u)&&s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)}},
  dangers(v,add){const T=now();for(const z of S(v).zones){if(z.done)continue;
    if(z.kind==='gp-ray'){const p=PP().E,x=Math.min(this.far(p),(T-z.start)*p.speed);add({key:z.id,line:1,x:z.x+Math.cos(z.a)*x,y:z.y+Math.sin(z.a)*x,a:z.a,len:p.range-x,w:p.width/2+4,at:T})}
    else if(z.kind==='gp-trail'){const p=PP().E,b=this.burnt(z,T),l=b.to-b.from;if(l>1)add({key:z.id,line:1,x:z.x+Math.cos(z.a)*b.from,y:z.y+Math.sin(z.a)*b.from,a:z.a,len:l,w:p.width/2,at:T})}
    else if(z.kind==='gp-rock')add({key:z.id,x:z.x,y:z.y,r:z.r,at:z.at,cc:1});
    else if(z.kind==='gp-shower')add({key:z.id,x:z.x,y:z.y,r:z.r,at:Math.max(T,z.at),big:1,field:T>=z.at?1:0});
    else if(SURFACE[z.kind])add({key:z.id,x:z.x,y:z.y,r:z.r,at:T,field:1,big:z.kind==='blaze'?1:0})}},
  ult(u){return this.raining(u)}
 };
}});
})();
