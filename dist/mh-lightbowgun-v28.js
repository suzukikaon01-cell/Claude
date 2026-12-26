/* 怪物猎人英雄包：轻弩侠（远程射手）。写法同 plant-heroes-v28.js，由 heroes-v22.js 接入引擎，必须排在它前面。
 * 打法参考《怪物猎人：荒野》的轻弩：
 *   标准模式一发一发地打，命中攒速射槽，弹匣打空要装填；速射模式消耗速射槽，一次连打三发，可以边走边射。
 *   放完技能后的下一次普攻会补上一发追击弹，速射槽回得更快。
 *   起爆龙弹埋在地上，被子弹引爆；滑步在标准模式下是翻滚装填，在速射模式下边滑边打；
 *   集中弱点射击要蓄力，打在已经打出来的伤口上会破坏伤口，让目标倒地。
 * 数值是本作按射手档位自定的；造型、图标、台词都是本作自己画的、自己写的。
 * 换算同 lol-heroes-v22.js：技能距离 = 端游 × 0.55，普攻距离由框架换算。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),ID='light_bowgun';
const DEF={
light_bowgun:{name:'轻弩侠',title:'疾风猎手',role:'远程射手',kind:'MARKSMAN',res:'NONE',color:'#f2a13c',tag:'攒槽速射 · 翻滚装填 · 起爆龙弹',ranged:true,hit:'shot',
 stats:[600,101,0,0,60,3.4,24,4.1,30,1.1,.658,.033,3.75,.55,0,0,214,0],attack:[550,.17,2300],
 P:{magazine:6,reload:1,idle:2.5,gauge:100,gain:12,gain_minor:6,regen:1,regen_every:.5,chaser_ratio:.6,chaser_gauge:18,chaser_window:4,chaser_delay:.13},
 Q:{cooldown:[2,2,2,2,2],bullets:3,gap:.07,ad_ratio:[.4,.425,.45,.475,.5],on_hit:.4,use:[14,13,12,11,10],enter:20,range:32},
 W:{cooldown:[14,13,12,11,10],range:k(650),radius:k(220),arm:.35,duration:8,charges:4,gap:.3,damage:[20,35,50,65,80],bonus_ad_ratio:.25,slow:.3,slow_duration:1},
 E:{cooldown:[18,16.5,15,13.5,12],range:k(420),duration:.3,rapid_cd:.5,bullets:3,damage:[15,25,35,45,55],ad_ratio:.3},
 R:{cooldown:[100,85,70],range:k(1300),width:k(80),speed:k(3000),early:.35,charge:1.25,hold:1,min:.6,radius:[60,125],splash:.5,minion:.5,damage:[175,300,425],bonus_ad_ratio:1.1,turn:240*Math.PI/180,slow_self:.45,cancel_cooldown:10,
  wound_need:8,wound_window:5,wound_time:8,wound_damage:[100,175,250],wound_bonus_ad:.6,down:.9,wound_gauge:40},
 passive:['轻弩术','标准射击攒速射槽，放完技能会补上追击弹。'],
 skills:[['速射模式','速','self',{fixedCd:true}],['起爆龙弹','爆','area',{range:'range',radius:'radius',windup:.2}],['滑步射击','滑','direction',{range:'range'}],['集中弱点射击','鹰','direction',{range:'range',width:'width'}]],dashes:[2]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'mh-lightbowgun',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,S,foe,foes,hero,bad,power,fx,anim,strike,extra,zone,drop,dash,proj}=K;
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u),locked=u=>core.hardLocked(u)||u.silence>0;
 const structure=t=>['tower','nexus','inhibitor'].includes(t?.type);
 // 最近的敌人：先英雄，再其他
 const nearest=(u,r,only)=>foes(u,u,r).filter(t=>(!only||hero(t))&&env.canTarget(u,t)).sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(u,a)-dist(u,b))[0]||null;
 const L=HERO[ID]={
  own:u=>u.hero===ID&&!lent(u),velocity:()=>C.lolFeelV21?.attack?.[ID]?.projectileSpeed||1495,
  busy:u=>!!u.v22State?.aim,castable:()=>false,
  // ───── 弹匣和速射槽 ─────
  ammo:u=>S(u).mag??PP().P.magazine,
  gauge:u=>S(u).gauge??PP().P.gauge,
  rapid:u=>!!u.v22State?.rapid,
  badge(u){return'速射槽 '+Math.floor(this.gauge(u))+'/'+PP().P.gauge},
  addGauge(u,n){if(!this.own(u)||!(n>0))return;const s=S(u),max=PP().P.gauge,v=Math.min(max,this.gauge(u)+n);s.gauge=v>=max-EPS?undefined:v},
  refill(u){const s=S(u);s.mag=undefined;s.reloadUntil=0},
  reload(u){const s=S(u);if(s.reloadUntil||s.mag===undefined)return;s.reloadUntil=now()+PP().P.reload;anim(u,'reload',PP().P.reload);core.emit('ReloadStarted',u,u,{})},
  toggle(u,on){const s=S(u);if(!!s.rapid===on)return;s.rapid=on?{start:now()}:null;s.burst=null;this.refill(u);anim(u,'drum',.3);fx(u,{kind:on?'drumOn':'drumOff',x:u.x,y:u.y,life:.4});core.emit('RapidFireChanged',u,u,{active:on});if(!on)u.cd[0]=Math.max(u.cd[0]||0,PP().Q.cooldown[0])},
  // 技能后的下一次普攻带一发追击弹
  arm(u){if(this.own(u))S(u).chaser=now()+PP().P.chaser_window},
  // ───── 伤口：自己的子弹持续打在同一名英雄身上，攒够就裂开 ─────
  wounded:(u,t)=>(u.v22State?.hurts?.[t.id]?.open||0)>now(),
  wear(u,t,n){if(!this.own(u)||!hero(t)||!((u.skillRanks?.[3]||0)>0)||!alive(t))return;const s=S(u),r=PP().R,T=now(),h=(s.hurts??={})[t.id]??={n:0,at:T,open:0};if(h.open>T)return;if(T-h.at>r.wound_window)h.n=0;h.at=T;h.n+=n;if(h.n>=r.wound_need-EPS){h.n=0;h.open=T+r.wound_time;fx(u,{kind:'tear',x:t.x,y:t.y,life:.45});core.emit('WoundOpened',u,t,{})}},
  hunters:()=>units().filter(u=>u.hero===ID&&u.type==='hero'&&u.v22State?.hurts),
  // ───── 普攻 ─────
  beforeAttack(u){const s=S(u);if(s.rapid)return;if(s.reloadUntil||this.ammo(u)<=0){this.reload(u);return false}},
  bonusRange:u=>u.hero===ID&&u.v22State?.rapid?-PP().Q.range:0,
  attackPacket(u,t,p){if(!this.own(u))return;const s=S(u),q=PP().Q;p.lbgFull=p.damage;if(s.chaser>now()&&!structure(t)){s.chaser=0;p.lbgChase=true}if(s.rapid){p.lbg='rapid';p.damage*=at(q.ad_ratio,u,0);p.onHitScale=q.on_hit}else p.lbg='std'},
  bullet(u,t,p,n){const q=PP().Q,a=ang(u,t),e=n?m.event(u,'attack'):p.event,side=n%2?1:-1;fx(u,{kind:'muzzle',a,life:.12,n});m.spawnProjectile({x:u.x+Math.cos(a)*26-Math.sin(a)*side*4,y:u.y+Math.sin(a)*26+Math.cos(a)*side*4,target:t,source:u,event:e,basic:{...p,event:e,hitIndex:'rapid'+n,impacted:false,runeEvery:q.bullets},speed:L.velocity(),radius:4,color:'#ffd27a',v22:'rapid',n,distance:0,life:Infinity,blockable:true,ignoreWalls:true,hits:new Set})},
  chase(u,t,p){const c=PP().P,a=ang(u,t);fx(u,{kind:'muzzle',a,life:.16,big:1});m.sfx?.(u,'chaser');anim(u,'shoot',.28);proj(u,{x:u.x+Math.cos(a)*26,y:u.y+Math.sin(a)*26,target:t,homing:true,index:0,event:m.event(u,'passive'),v22:'chaser',value:p.lbgFull*c.chaser_ratio,critical:p.critical,speed:L.velocity()*1.1,radius:6,color:'#ff8a3a'})},
  // 三连发剩下的子弹和追击弹：目标没了就转向最近的敌人
  burstStep(u){const s=S(u),b=s.burst,T=now();if(!b)return;if(!alive(u)||core.hardLocked(u)){s.burst=null;return}
   while(s.burst&&b.k<b.n&&T>=b.next-EPS){if(!alive(b.t)||b.t.untargetable>0)b.t=nearest(u,m.attackRange(u)+20);if(!b.t){s.burst=null;return}this.bullet(u,b.t,b.p,b.k);m.sfx?.(u,'rapid');b.k++;b.next+=b.gap}
   if(b.chase!==undefined&&T>=b.chase-EPS){b.chase=undefined;if(alive(b.t)&&!(b.t.untargetable>0)&&!structure(b.t))this.chase(u,b.t,b.p)}
   if(b.k>=b.n&&b.chase===undefined)s.burst=null},
  attackHit(u,t,p){if(!p?.lbg||!this.own(u))return;const c=PP().P;if(p.lbg==='std')this.addGauge(u,t.type==='minion'?c.gain_minor:c.gain);this.wear(u,t,p.lbg==='std'?1:.5)},
  // ───── 起爆龙弹 ─────
  mines:u=>(u.v22State?.zones||[]).filter(z=>z.kind==='blast'&&!z.done),
  // 子弹打中爆炸范围内的敌人就引爆一次，一共四次
  spark(u,t){const T=now(),w=PP().W;for(const z of this.mines(u)){if(T<z.at-EPS||T<z.next-EPS||T>=z.until-EPS||dist(z,t)>z.r+(t.radius||20))continue;const n=w.charges-z.left;z.left--;z.next=T+w.gap;fx(u,{kind:'blastwave',x:z.x,y:z.y,r:z.r,n,life:.42});for(const v of foes(u,z,z.r))if(strike(u,v,power(u,1,w),1,z.event,'w'+n)){m.slow(v,w.slow,w.slow_duration,u);this.wear(u,v,.5)}core.emit('MineDetonated',u,t,{left:z.left});if(z.left<=0)drop(z)}},
  // ───── 滑步射击 ─────
  slideStep(u){const s=S(u),z=s.slide,T=now(),p=PP().E;if(!z)return;if(!alive(u)||core.hardLocked(u)){s.slide=null;return}while(z.k<z.n&&T>=z.next-EPS){const n=z.k++;z.next+=p.duration/z.n;const t=nearest(u,u.range+40);if(!t)continue;const a=ang(u,t);u.angle=a;fx(u,{kind:'muzzle',a,life:.12,n});m.sfx?.(u,'rapid');proj(u,{x:u.x+Math.cos(a)*26,y:u.y+Math.sin(a)*26,target:t,homing:true,index:2,event:z.event,v22:'slide',n,value:power(u,2,p),speed:L.velocity(),radius:5,color:'#ffd27a'})}if(z.k>=z.n)s.slide=null},
  // ───── 集中弱点射击 ─────
  charge:u=>{const a=S(u).aim;return a?Math.min(1,Math.max(0,(now()-a.start)/PP().R.charge)):0},
  aimStep(u,dt){const s=S(u),a=s.aim,r=PP().R,T=now();if(!a)return;if(!alive(u)||locked(u))return this.lapse(u);
   // 拖动 R 时跟着手指转；不拖就自己盯住目标，优先盯有伤口的。转向速度有上限
   const q=u.player?m.manualUltAim?.(u):null;let want=a.a;if(q&&dist(u,q)>6){a.want=ang(u,q);a.hand=T}if(a.hand!==undefined)want=a.want;
   else{const ok=t=>t&&alive(t)&&env.canTarget(u,t)&&dist(u,t)<=r.range+60;if(!ok(a.lock))a.lock=foes(u,u,r.range).filter(t=>hero(t)&&env.canTarget(u,t)).sort((x,y)=>(this.wounded(u,y)?1:0)-(this.wounded(u,x)?1:0)||dist(u,x)-dist(u,y))[0]||null;if(a.lock)want=ang(u,a.lock)}
   const d=wrap(want-a.a),lim=r.turn*dt;a.a=wrap(a.a+Math.max(-lim,Math.min(lim,d)));u.angle=a.a;if(T>=a.until-EPS||a.fire&&T>=a.start+r.early-EPS&&Math.abs(wrap(a.want-a.a))<.02)this.release(u)},
  release(u){const s=S(u),a=s.aim,r=PP().R;if(!a)return false;const c=this.charge(u),x=Math.cos(a.a),y=Math.sin(a.a);s.aim=null;s.lull=now()+.7;u.attackCd=Math.max(u.attackCd||0,.25);anim(u,'shoot',.45);m.sfx?.(u,'eagle');fx(u,{kind:'muzzle',a:a.a,life:.22,big:1});
   proj(u,{x:u.x+x*28,y:u.y+y*28,dx:x,dy:y,index:3,event:a.event,v22:'eagle',c,value:power(u,3,r)*(r.min+(1-r.min)*c),blast:r.radius[0]+(r.radius[1]-r.radius[0])*c,speed:r.speed,radius:r.width/2,pierce:true,maxRange:r.range-28,color:'#ffe08a'});this.arm(u);return true},
  lapse(u){const s=S(u);if(!s.aim)return;s.aim=null;u.cd[3]=Math.min(u.cd[3]||0,PP().R.cancel_cooldown);if(u.player&&alive(u))env.toast?.('集中射击被打断')},
  recast(u,i,pt){const s=S(u),T=now();if(i===3&&s.aim){if(pt?.dragged){if(dist(u,pt)>6){s.aim.want=ang(u,pt);s.aim.hand=T}s.aim.fire=true;return true}if(T<s.aim.start+PP().R.early-EPS)return false;this.release(u);return true}
   if(i===0&&s.rapid&&this.own(u)&&!s.aim&&T>=s.rapid.start+.25-EPS&&!core.hardLocked(u)){this.toggle(u,false);return true}},
  ready(u,i){const s=S(u);if(i===3&&s.aim)return Math.max(0,s.aim.start+PP().R.early-now());if(i===0&&s.rapid)return Math.max(0,s.rapid.start+.25-now())},
  // ───── 施法 ─────
  validate(u,i){if(lent(u))return;if(i===0&&!S(u).rapid&&this.gauge(u)<PP().Q.enter){if(u.player)env.toast?.('速射槽不足 '+PP().Q.enter);return false}},
  cooldown(u,i,base){return i===2&&u.v22State?.rapid&&this.own(u)?base*PP().E.rapid_cd:base},
  cast(u,c,e){const s=S(u),T=now(),p=PP();
   if(c.i===0){u.cd[0]=0;this.toggle(u,true)}
   if(c.i===1){for(const z of this.mines(u))drop(z);anim(u,'plant',.35);zone(u,{kind:'blast',x:c.p.x,y:c.p.y,x0:u.x,y0:u.y,r:p.W.radius,at:T+p.W.arm,until:T+p.W.arm+p.W.duration,left:p.W.charges,next:0,event:e});this.arm(u)}
   if(c.i===2){const face=u.angle,to=core.safePoint(u,polar(u,c.angle,p.E.range)),d=dist(u,to);fx(u,{kind:'skid',x:u.x,y:u.y,a:c.angle,len:Math.max(20,d),life:.45});if(d>4)dash(u,to,Math.max(.05,p.E.duration*d/p.E.range),2);
    if(s.rapid){s.slide={k:0,n:p.E.bullets,next:T+.04,event:e};u.angle=face}else{this.refill(u);m.attackReset(u,'full');m.sfx?.(u,'reload')}
    anim(u,s.rapid?'slide':'roll',p.E.duration+.08);this.arm(u)}
   if(c.i===3){u.pendingAttack=null;s.burst=null;s.aim={start:T,until:T+p.R.charge+p.R.hold,a:c.angle,event:e,lock:!u.player&&hero(c.p?.target)?c.p.target:null}}},
  projectile(u,p,t){const P=PP();
   if(p.v22==='chaser'){if(extra(u,t,p.value,'physical','chaser',p.event)){this.addGauge(u,P.P.chaser_gauge);this.wear(u,t,1);this.spark(u,t);fx(u,{kind:'pop',x:t.x,y:t.y,life:.25})}}
   if(p.v22==='slide'&&strike(u,t,p.value,2,p.event,'e'+p.n)){this.wear(u,t,.5);this.spark(u,t)}
   // 重弹穿过小兵，打到第一名敌方英雄或野怪就炸开
   if(p.v22==='eagle'&&!p.spent){if(t.type==='minion'){strike(u,t,p.value*P.R.minion,3,p.event,'r');return}p.spent=true;p.life=0;const r=P.R,open=hero(t)&&this.wounded(u,t);fx(u,{kind:open?'rupture':'impact',x:t.x,y:t.y,r:p.blast,a:Math.atan2(p.dy,p.dx),life:open?.7:.5});
    if(strike(u,t,p.value,3,p.event,'r')&&open){delete S(u).hurts[t.id];m.deal(t,at(r.wound_damage,u,3)+r.wound_bonus_ad*bad(u,3),u,'physical',{event:p.event,once:true,hitIndex:'wound',abilityId:3});m.control(t,'stun',r.down,u,{abilityId:3});this.addGauge(u,r.wound_gauge);core.emit('WoundBroken',u,t,{})}
    for(const v of foes(u,t,p.blast))if(v!==t)strike(u,v,p.value*r.splash,3,p.event,'r');if(this.own(u))this.spark(u,t)}},
  interrupt(u){if(u.v22State?.aim&&locked(u))this.lapse(u)},
  moveScale:u=>u.v22State?.aim?1-PP().R.slow_self:1,
  tick(u,dt){const s=S(u),T=now(),p=PP();this.aimStep(u,dt);if(!this.own(u))return;
   // 速射时边走边打：前摇里照常走动
   if(s.rapid&&u.pendingAttack)u.pendingAttack.rapid=true;
   this.burstStep(u);this.slideStep(u);
   if(s.rapid&&!s.burst&&!u.pendingAttack&&this.gauge(u)<at(p.Q.use,u,0)-EPS)this.toggle(u,false);
   if(!s.rapid){if(s.gauge!==undefined){s.regenAt??=T+p.P.regen_every;if(T>=s.regenAt-EPS){s.regenAt=T+p.P.regen_every;this.addGauge(u,p.P.regen)}}
    if(s.reloadUntil){if(T>=s.reloadUntil-EPS){this.refill(u);core.emit('ReloadCompleted',u,u,{})}}
    else if(s.mag!==undefined&&!u.pendingAttack&&(s.mag<=0||T-(s.used??-9)>p.P.idle))this.reload(u)}
   if(s.hurts)for(const id of Object.keys(s.hurts)){const h=s.hurts[id];if(!(h.open>T)&&(h.open||T-h.at>p.R.wound_window))delete s.hurts[id]}
   for(const z of s.zones)if(z.kind==='blast'&&T>=z.until-EPS)drop(z)},
  restore(u){const s=S(u);s.mag=s.gauge=undefined;s.reloadUntil=0;s.rapid=null},
  dangers(v,add,p){const s=S(v);if(v.hero===ID)for(const z of s.zones)if(!z.done&&z.kind==='blast')add({key:z.id,x:z.x,y:z.y,r:z.r,at:z.at,field:1});if(s.aim)add({key:'lbg-r',line:1,x:v.x,y:v.y,a:s.aim.a,len:p.R.range,w:p.R.width/2+10})},
  recastR:u=>!!S(u).aim,window:u=>S(u).aim,ult:u=>{const s=S(u);return!!s.aim||s.lull>now()||K.mine(u,'eagle').length>0},
  hooks:{attackRelease(u,t,p){if(!p.lbg||lent(u))return;const s=S(u),q=PP().Q,T=now();s.used=T;
   if(p.lbg==='std'){s.mag=L.ammo(u)-1;fx(u,{kind:'muzzle',a:ang(u,t),life:.14});if(p.lbgChase)s.burst={t,p,k:0,n:0,chase:T+PP().P.chaser_delay};return}
   const v=Math.max(0,L.gauge(u)-at(q.use,u,0));s.gauge=v;s.regenAt=T+1;L.bullet(u,t,p,0);s.burst={t,p,k:1,n:q.bullets,next:T+q.gap,gap:q.gap,chase:p.lbgChase?T+q.gap*q.bullets+.05:undefined};return true}}
 };
 // 起爆龙弹谁打都会炸：自己和队友的普攻命中范围内的敌人都算
 core.on('AttackHit',e=>{if(!e.basic)return;const a=units();let list=null;for(const u of a)if(u.hero===ID&&u.type==='hero'&&u.v22State?.zones?.length&&L.mines(u).length)(list??=[]).push(u);if(!list)return;const t=a.find(v=>v.id===e.targetId),src=a.find(v=>v.id===e.sourceId);if(!t||src?.type!=='hero')return;for(const u of list)if(u.team===src.team&&t.team!==u.team&&alive(u))L.spark(u,t)});
}});
})();
