/* 植物英雄包：豌豆射手（远程射手）。写法同 ow-duo-v22.js，由 heroes-v22.js 接入引擎，必须排在它前面。
 * 用户 12-25 定的规则：
 *   资源是阳光。技能消耗阳光，阳光每秒恢复 10 点，走过去捡向日葵产出的阳光能补得更快。
 *   被动：每隔 18～6 秒（随等级缩短）在身边长出一株向日葵，身边最多 3 株，每株 3 点生命，会被敌方攻击；
 *        只有豌豆射手在附近时向日葵才产出阳光，阳光 6 秒后消失，捡到恢复阳光。
 *   W 火炬树桩：穿过树桩的攻击会被点燃，命中敌方后附加燃烧伤害（吃额外 AD）。树桩是实体，能替人挡伤害和卡位，但血量比较脆。
 *   E 土豆地雷：埋下后过一会儿长出来，对踩到的敌方造成高额物理伤害并减速。
 *   R 豌豆机枪：开启后持续 8 秒，期间按普攻连射，锁定目标；弹量 30/35/40 不变，攻击特效按比例结算；开火时移动速度降低。
 * Q 和没有指定的数值是自拟的。造型、图标、台词都是本作自己画的、自己写的。
 * 换算同 lol-heroes-v22.js：技能距离 = 端游 × 0.55，普攻距离由框架换算。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),ID='peashooter';
const DEF={
peashooter:{name:'豌豆射手',title:'后院第一炮手',role:'远程射手',kind:'MARKSMAN',res:'ENERGY',color:'#8ddb4a',tag:'向日葵补阳光 · 火炬点燃 · 地雷守阵地',ranged:true,hit:'shot',
 energy:{max:200,regen:10,name:'阳光',icon:'☀',color:'#ffcf3a'},
 stats:[590,98,0,0,61,4.8,24,4,30,1.1,.658,.03,3.5,.55,0,0,211,0],asRatio:.67,attack:[575,.178,1900],
 P:{grow:[18,6],max:3,hp:3,near:450,every:6,life:6,sun:25,pick:62,offset:78},
 Q:{cooldown:[8,7.25,6.5,5.75,5],energy_cost:40,range:k(1100),width:k(120),speed:k(1700),damage:[55,95,135,175,215],ad_ratio:1.1,slow:[.3,.35,.4,.45,.5],slow_duration:1.75},
 W:{cooldown:[18,17,16,15,14],energy_cost:50,range:k(600),radius:70,body:36,hp:[240,340,440,560,680],hp_bonus_ad:.6,duration:10,damage:[15,30,50,75,105],bonus_ad_ratio:[1.2,1.6,2.1,2.7,3.4],burn:3,stacks:3,tick:.5},
 E:{cooldown:[.5,.5,.5,.5,.5],charges:3,recharge:[14,13,12,11,10],energy_cost:25,range:k(700),radius:k(230),trigger:k(110),arm:1.5,life:45,max:5,damage:[100,155,210,265,320],bonus_ad_ratio:1.2,stun:1.5,slow:.5,slow_duration:2,again:1,again_ratio:.4},
 R:{cooldown:[110,95,80],energy_cost:80,duration:8,count:[30,35,40],fire_time:2.5,hold:.12,damage:[4,8,22],ad_ratio:.2,on_hit:.1,range_bonus:100,speed:k(2300),radius:8,move_slow:.35},
 passive:['向日葵','身边会长出向日葵，走过去捡它产出的阳光能更快回满。'],
 skills:[['寒冰豌豆','冰','direction',{range:'range',width:'width',windup:.25}],['火炬树桩','炬','area',{range:'range',radius:'radius',windup:.2}],['土豆地雷','雷','area',{range:'range',radius:'radius',windup:.2}],['豌豆机枪','机','self',{}]],dashes:[]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'plants',def:DEF,kits(K){
 const {m,env,C,core,now,units,shots,EPS,HERO,alive,dist,ang,polar,at,lvl,S,foe,foes,hero,bad,tad,power,fx,anim,strike,zone,drop,shoot,proj}=K;
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u);
 // 每一步都在变的倒计时放在这里，不写进单位状态：联机时状态一变就要整段重发
 const clock=new WeakMap,sunLeft=new WeakMap,firing=new WeakMap,belt=new WeakMap;
 HERO[ID]={
  // 阵亡后留在场上的东西（树桩、地雷、阳光、燃烧）照常走完
  keep:['zones','burns','ammo','mineAt'],
  own:u=>u.hero===ID&&!lent(u),
  badge(u){return'向日葵 '+this.flowers(u).filter(f=>dist(u,f)<=PP().P.near).length+'/'+PP().P.max},
  // ───── 向日葵和阳光 ─────
  flowers:u=>units().filter(v=>v.plant==='sunflower'&&v.owner===u&&alive(v)),
  growTime:u=>lvl(u,PP().P.grow),
  // 身边的空位：先身后，再两侧，避开墙和已有的向日葵
  spot(u,list){const p=PP().P,a=u.angle||0;for(const r of[p.offset,p.offset*.7,p.offset*1.35])for(const q of[2.5,-2.5,1.7,-1.7,Math.PI,.9,-.9,0]){const c=polar(u,a+q,r);if(!env.blocked(c.x,c.y,18)&&!list.some(f=>dist(f,c)<55))return c}return null},
  sprout(u){const p=PP().P,list=this.flowers(u);
   // 一共只留 3 株：身边有空位、远处还留着旧的，就让最远的那株枯掉
   if(list.length>=p.max){const far=list.filter(f=>dist(u,f)>p.near).sort((a,b)=>dist(u,b)-dist(u,a))[0];if(!far)return false;far.hp=0;fx(u,{kind:'wither',x:far.x,y:far.y,life:.5})}
   const c=this.spot(u,this.flowers(u));if(!c)return false;
   // tentacle：和俄洛伊的触手同一套规则——只吃英雄普攻，每下固定扣 1 点，不被技能、小兵和防御塔当成目标
   const f={id:'sunflower:'+u.id+':'+core.instance(u,'sunflower').castId,type:'minion',tentacle:true,plant:'sunflower',name:'向日葵',owner:u,team:u.team,x:c.x,y:c.y,hp:p.hp,maxHp:p.hp,armor:0,mr:0,attack:0,range:0,speed:0,interval:1,attackCd:0,gold:0,xp:0,death:0,angle:0,radius:18,visualScale:1,grownAt:now()};
   units().push(f);sunLeft.set(f,p.every);fx(u,{kind:'sprout',x:c.x,y:c.y,life:.5});return true},
  garden(u,dt){const s=S(u),p=PP().P,T=now(),list=this.flowers(u);
   if(alive(u)){
    const close=list.filter(f=>dist(u,f)<=p.near);
    // 身边种满时不计时，少了一株才重新开始数
    if(close.length>=p.max)s.growAt=undefined;
    else if(s.growAt===undefined){s.growFrom=T;s.growAt=T+this.growTime(u)}
    else if(T>=s.growAt-EPS){if(this.sprout(u)){s.growFrom=T;s.growAt=T+this.growTime(u)}else{s.growFrom=T;s.growAt=T+1}}
    for(const f of close){let left=(sunLeft.get(f)??p.every)-dt;if(left<=EPS){left+=p.every;this.drip(u,f)}sunLeft.set(f,left)}
   }else s.growAt=undefined;
   for(const z of s.zones){if(z.kind!=='sun'||z.done)continue;if(T>=z.until-EPS){drop(z);continue}
    if(T>=z.at&&alive(u)&&u.energy<u.maxEnergy-EPS&&dist(u,z)<=p.pick){drop(z);u.energy=Math.min(u.maxEnergy,u.energy+p.sun);fx(u,{kind:'sunup',x:z.x,y:z.y,n:p.sun,life:.7});core.emit('SunCollected',u,u,{amount:p.sun})}}},
  // 阳光朝豌豆射手这一侧蹦出来，左右轮流偏一点
  drip(u,f){const s=S(u),p=PP().P,T=now(),n=s.suns=(s.suns||0)+1,a=ang(f,u)+(n%2?.7:-.7);let to=null;for(const q of[0,-1.4,1.4,2.6]){const c=polar(f,a+(n%2?-q:q),52);if(!env.blocked(c.x,c.y,20)){to=c;break}}to??={x:f.x,y:f.y};zone(u,{kind:'sun',x0:f.x,y0:f.y,x:to.x,y:to.y,r:p.pick,at:T+.3,until:T+p.life});fx(u,{kind:'glimmer',x:f.x,y:f.y,life:.45})},
  // ───── 火炬树桩 ─────
  peas:{ice:'ice-fire',gat:'gat-fire'},
  // 自己的普攻和技能豌豆经过树桩就点燃。换成新弹道编号，联机时别人也能看到它变成火焰
  kindle(u){const s=u.v22State,T=now();let hot=null;for(const z of s.zones){if(z.kind!=='torch'||z.done)continue;const w=units().find(v=>v.id===z.tree);if(T>=z.until-EPS||!alive(w)){this.fell(u,z,w);continue}(hot??=[]).push(z)}if(!hot)return;
   for(const p of shots()){if(p.source!==u||p.lit||!(p.life>0)||!(p.basic&&!p.basic.runeProc||p.pea))continue;const z=hot.find(z=>dist(z,p)<=z.r+(p.radius||0));if(!z)continue;p.lit=true;p.v22=p.pea?this.peas[p.pea]:'fire';p.color='#ff9a3a';if(p.basic)p.basic.v22Lit=true;p._net=0;if(!(z.flare>T-.12)){z.flare=T;fx(u,{kind:'kindle',x:z.x,y:z.y,life:.35})}}},
  // 树桩本体：有血量的实体。敌方英雄的普攻能打它；挡下的每发弹道按那一发的伤害扣血
  treeHp:u=>at(PP().W.hp,u,1)+PP().W.hp_bonus_ad*bad(u),
  plantTree(u,q){const s=S(u),w=PP().W;for(const z of s.zones)if(z.kind==='torch'&&!z.done)this.fell(u,z,units().find(v=>v.id===z.tree));const hp=Math.round(this.treeHp(u)),f={id:'torchwood:'+u.id+':'+core.instance(u,'torchwood').castId,type:'minion',tentacle:true,sturdy:true,plant:'torchwood',name:'火炬树桩',owner:u,team:u.team,x:q.x,y:q.y,hp,maxHp:hp,armor:0,mr:0,attack:0,range:0,speed:0,interval:1,attackCd:0,gold:0,xp:0,death:0,angle:0,radius:w.body,visualScale:1,grownAt:now()};units().push(f);zone(u,{kind:'torch',tree:f.id,x:q.x,y:q.y,r:w.radius,until:now()+w.duration});this.brace(u)},
  fell(u,z,w){drop(z);core.solids.delete(z.tree);if(w)w.hp=0;fx(u,{kind:'puff',x:z.x,y:z.y,r:40,life:.4})},
  // 每一步重新登记实体，树桩倒了或者英雄换了就自然失效
  brace(u){const w=PP().W;for(const z of u.v22State?.zones||[]){if(z.kind!=='torch'||z.done)continue;core.solids.set(z.tree,{x:z.x,y:z.y,r:w.body,team:u.team,sourceId:u.id,until:now()+.12,onBlock:p=>this.soak(u,z,p)})}},
  soak(u,z,p){const w=units().find(v=>v.id===z.tree);if(!alive(w))return;let v=p.basic?.damage??p.value??p.itemPayload?.damage;if(!(v>0))try{v=m.raw?.(p.source,p.index)}catch{}v=Math.max(1,Math.round(v>0?v:60));w.hp=Math.max(0,w.hp-v);w.lastHit=now();env.float?.(w,String(v),'#ff6572');fx(u,{kind:'chip',x:z.x,y:z.y,a:Math.atan2(p.y-z.y,p.x-z.x),life:.3});core.emit('ProjectileBlocked',p.source,w,{amount:v});if(w.hp<=0)this.fell(u,z,w)},
  burnTotal:u=>at(PP().W.damage,u,1)+at(PP().W.bonus_ad_ratio,u,1)*bad(u),
  // 画面用：身上记着燃烧目标的豌豆射手
  burners(){const T=now();if(this._at!==T){this._at=T;this._list=units().filter(u=>u.type==='hero'&&u.v22State?.burns&&Object.keys(u.v22State.burns).length)}return this._list},
  burning:(u,t)=>(u.v22State?.burns?.[t.id]?.until||0)>now(),
  // 再次命中只刷新时间，不叠加
  burn(u,t){if(!foe(u,t))return;const s=S(u),w=PP().W,T=now(),b=(s.burns??={})[t.id];if(b&&b.until>T){b.until=T+w.burn;b.n=Math.min(w.stacks,b.n+1)}else{s.burns[t.id]={start:T,until:T+w.burn,next:T+w.tick,n:1};core.emit('IgnitionApplied',u,t,{})}},
  scorch(u){const s=u.v22State,w=PP().W,T=now();if(!s.burns)return;for(const id of Object.keys(s.burns)){const b=s.burns[id],t=units().find(v=>String(v.id)===id);if(!alive(t)){delete s.burns[id];continue}
    while(b.next<=T+EPS&&b.next<=b.until+EPS){b.next+=w.tick;m.deal(t,b.n*this.burnTotal(u)*w.tick/w.burn,u,'physical',{delayed:true,abilityId:1,burn:true});if(!alive(t))break}if(b.until<=T+EPS)delete s.burns[id]}},
  attackHit(u,t,p){if(p?.v22Lit)this.burn(u,t)},
  // ───── 土豆地雷 ─────
  // 敌方英雄和野怪走进触发圈就会炸；小兵踩不响，但会被炸到
  mines(u){const s=u.v22State,p=PP().E,T=now();for(const z of s.zones){if(z.kind!=='mine'||z.done)continue;if(T>=z.until-EPS){drop(z);continue}if(T<z.armed-EPS)continue;if(!z.up){z.up=true;fx(u,{kind:'sprout',x:z.x,y:z.y,life:.35,small:1})}
    if(!foes(u,z,p.trigger).some(t=>hero(t)||t.type==='monster'))continue;drop(z);fx(u,{kind:'spud',x:z.x,y:z.y,r:p.radius,life:.55});
    for(const t of foes(u,z,p.radius)){const last=(s.mined??={})[t.id],again=last!==undefined&&T-last<p.again;s.mined[t.id]=T;if(strike(u,t,this.mineDamage(u,z)*(again?p.again_ratio:1),2,z.event,'spud')){if(!again)m.control(t,'stun',p.stun,u,{abilityId:2});m.slow(t,p.slow,p.slow_duration,u)}}}},
  mineDamage:(u,z)=>power(u,2,PP().E),
  // 地雷存 3 颗：ammo 没有值就是满的，mineAt 是下一颗长好的时刻
  ammo:u=>(u.skillRanks?.[2]||0)>0?S(u).ammo??PP().E.charges:0,
  rearm(u){const s=u.v22State,p=PP().E,T=now();while(s.ammo!==undefined&&T>=s.mineAt-EPS){if(++s.ammo>=p.charges){s.ammo=undefined;s.mineAt=0}else s.mineAt+=m.adjustCooldown(u,2,at(p.recharge,u,2))}},
  restore(u){const s=S(u);s.ammo=undefined;s.mineAt=0},
  validate(u,i){if(i===2&&this.ammo(u)<1){if(u.player)env.toast?.('土豆地雷还没有长好');return false}},
  // ───── 豌豆机枪：开启后 8 秒内按普攻连射，锁定目标；弹匣打空就提前收枪 ─────
  // 连续按住 2.5 秒打空一匣：每秒 弹量÷2.5 颗。每按一次普攻（长按就是接着按）往后续一段火；
  // 豌豆按自己的节拍出，不受画面帧率影响，松手再按也不会提前出下一颗
  gun:u=>u.v22State?.gat||null,rate:u=>at(PP().R.count,u,3)/PP().R.fire_time,
  attackProfile(u,base){return this.gun(u)?{windup:.02,recovery:0,fixedTiming:true,rapid:true,projectileSpeed:PP().R.speed}:base},
  attackStart(u,t,p){if(this.gun(u))p.peaGun=true},
  trigger(u,t,p){const T=now();firing.set(u,{until:T+1/this.rate(u)+PP().R.hold,t,p});this.spray(u)},
  spray(u){const s=S(u),g=s.gat,c=firing.get(u),b=belt.get(u),T=now();if(!c)return;
   if(!g||T>c.until||!alive(u)||!alive(c.t)||c.t.untargetable>0||!env.canTarget(u,c.t)||core.hardLocked(u)||u.castWindup>0||dist(u,c.t)>m.attackRange(u)+(c.t.radius||15)+40){firing.delete(u);if(g&&g.on!==null)g.on=null;return}
   if(g.on!==c.t.id)g.on=c.t.id;u.angle=ang(u,c.t);
   if(b.next<T-.1)b.next=T;while(g.left>0&&b.next<=T+EPS){b.next+=1/this.rate(u);g.left--;this.pellet(u,c.t,c.p,b.n++)}},
  // 单颗伤害走大招的 AD 口径（塞拉斯借去时按比例吃法强）；每颗单独判定暴击
  pellet(u,t,p,n){const r=PP().R,a=ang(u,t),e=m.event(u,'attack'),side=Math.sin(n*2.4)*5,critical=!['tower','nexus','inhibitor'].includes(t.type)&&env.random()<(u.crit||0),damage=power(u,3,r)*(critical?ChampionRules.critBase(u)+(u.critDamageBonus||0):1);
   m.spawnProjectile({x:u.x+Math.cos(a)*24-Math.sin(a)*side,y:u.y+Math.sin(a)*24+Math.cos(a)*side,target:t,source:u,event:e,basic:{...p,event:e,damage,critical,onHitScale:r.on_hit,hitIndex:'gat'+n,impacted:false},speed:r.speed,radius:r.radius,color:'#a6ee5c',v22:'gat',pea:'gat',n,distance:0,life:Infinity,blockable:true,ignoreWalls:true,hits:new Set});m.sfx?.(u,'pea')},
  gatling(u){const s=S(u),g=s.gat;if(!g)return;this.spray(u);if(g.left<=0||now()>=g.until-EPS){firing.delete(u);s.gat=null;s.lull=now()+.7;anim(u,'settle',.3);m.sfx?.(u,'r3')}},
  // 人机估算普攻输出用：机枪模式里一次“普攻”相当于几倍攻击力
  aaScale(u){return this.gun(u)?power(u,3,PP().R)/Math.max(1,u.attack):1},
  ready(u,i){if(i===2&&!lent(u)&&(u.skillRanks?.[2]||0)>0&&this.ammo(u)<1)return Math.max(u.cd[2]||0,S(u).mineAt-now())},
  // ───── 施法 ─────
  cast(u,c,e){const s=S(u),T=now(),p=PP(),a=c.angle;
   if(c.i===0){anim(u,'shoot',.35);u.angle=a;shoot(u,c,{v22:'ice',pea:'ice',radius:p.Q.width/2,maxRange:p.Q.range})}
   if(c.i===1){anim(u,'plant',.4);const q=core.safePoint(u,c.p,22,{crossWalls:true});this.plantTree(u,q);fx(u,{kind:'kindle',x:q.x,y:q.y,life:.5})}
   if(c.i===2){anim(u,'plant',.4);const old=s.zones.filter(z=>z.kind==='mine'&&!z.done);if(old.length>=p.E.max)drop(old[0]);s.ammo=this.ammo(u)-1;if(!(s.mineAt>T))s.mineAt=T+m.adjustCooldown(u,2,at(p.E.recharge,u,2));zone(u,{kind:'mine',open:true,x:c.p.x,y:c.p.y,x0:u.x,y0:u.y,r:p.E.radius,armed:T+p.E.arm,until:T+p.E.life,event:e})}
   if(c.i===3){u.pendingAttack=null;u.attackCd=u.attackRecovery=0;firing.delete(u);belt.set(u,{next:T,n:0});anim(u,'arm',.35);fx(u,{kind:'arm',x:u.x,y:u.y,life:.45});s.gat={start:T,until:T+p.R.duration,on:null,left:at(p.R.count,u,3)}}},
  projectile(u,p,t){const P=PP();
   if(p.pea==='ice'&&strike(u,t,power(u,0,P.Q),0,p.event,'q')){m.slow(t,at(P.Q.slow,u,0),P.Q.slow_duration,u);fx(u,{kind:'frost',x:t.x,y:t.y,life:.35});if(p.lit)this.burn(u,t)}},
  // 机枪模式：可以边走边打，开火时移动速度降低（守望先锋堡垒强攻模式同为 35%）
  moveScale:u=>u.v22State?.gat?.on?1-PP().R.move_slow:1,
  tick(u){this.gatling(u)},
  // 每一步对每名豌豆射手走一次，阵亡也照走
  world(){const T=now();for(const u of [...units()]){if(u.type!=='hero'||u.hero!==ID||u.clone)continue;this.brace(u);if(m.temporal?.isFrozen?.(u))continue;const s=S(u),dt=Math.max(0,Math.min(.1,T-(clock.get(u)??T)));clock.set(u,T);this.garden(u,dt);this.kindle(u);this.mines(u);this.rearm(u);this.scorch(u);if(!alive(u)&&s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)}},
  dangers(v,add,p){const s=S(v);if(v.hero===ID)for(const z of s.zones)if(!z.done&&z.kind==='mine')add({key:z.id,x:z.x,y:z.y,r:p.E.radius*.75,at:z.armed,field:1})},
  window:u=>S(u).gat,ult:u=>{const s=S(u);return!!s.gat||s.lull>now()},
  hooks:{effectiveAS:u=>HERO[ID].gun(u)?HERO[ID].rate(u):undefined,
   // 塞拉斯是近战，借到机枪时用豌豆射手的射程
   attackRange:u=>HERO[ID].gun(u)?(lent(u)?C.heroes[ID].stats.range:u.range)+PP().R.range_bonus:undefined,
   attackRelease(u,t,p){if(!p.peaGun)return;HERO[ID].trigger(u,t,p);return true}}
 };
}});
})();
