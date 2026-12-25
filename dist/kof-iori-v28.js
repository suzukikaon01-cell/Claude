/* 八神庵（《拳皇97》）：近战战士，贴身撕抓、紫焰流血、指令投。写法同 ow-duo-v22.js，由 heroes-v22.js 接入引擎，必须排在它之前。
 * 招式名和打法取自原作，造型、台词、说明是本作自己画、自己写的；格斗游戏的帧数和血量没法照搬，伤害、距离、冷却按本作近战英雄的档位定。
 * 按键：Q 葵花（三段，多段再按），W 暗勾手（贴地紫焰）→ 再按 鬼烧（对空上升），E 琴月阴（突进抓爆）→ 再按 屑风（指令投，甩到身后），
 *       R 八稚女（冲过去锁定后连续撕抓，最后引爆）；没抓到人时可以再按一次放 八酒杯（贴地火柱，把人定住）。
 * 被动 紫焰缠身：技能每次命中留下一道爪痕，爪痕持续灼烧；普攻满三道的目标会撕开爪痕，回复生命并缩短 Q、W、E 的冷却，整套连招靠它循环。
 * 距离：端游尺度 ×0.55，从自己的中心算到目标身体边缘。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),rad=d=>d*Math.PI/180,ID='iori';
const DEF={
iori:{name:'八神庵',title:'紫焰狂爪',role:'近战战士',kind:'FIGHTER',res:'NONE',color:'#a855f7',tag:'三段葵花 · 爪痕灼烧 · 指令投接连段',hit:'blade',
 stats:[640,105,0,0,64,3.4,34,4.6,32,2.05,.625,.035,8.5,.8,0,0,220,0],attack:[150,.18],
 P:{max:3,duration:4,tick:.5,burn:[4,12],burn_ad:.05,tear:[20,95],tear_ad:.45,heal:[18,75],heal_ad:.12,heal_minor:.3,refund:1},
 Q:{cooldown:[9,8.25,7.5,6.75,6],range:k(340),cone:rad(130),radius:k(240),ahead:k(150),step:[k(115),k(115),k(180)],step_time:.16,delay:[.12,.12,.2],gap:.3,window:2.2,
  damage:[20,35,50,65,80],bonus_ad_ratio:.35,damage3:[45,70,95,125,155],bonus_ad_3:.65,airborne:.45},
 W:{cooldown:[12,11,10,9,8],range:k(900),width:k(160),speed:k(1300),damage:[50,80,110,140,170],bonus_ad_ratio:.55,slow:.3,slow_duration:1.5,
  window:3.5,open:.25,rise:.4,rise_delay:.1,radius:k(300),damage2:[60,95,130,165,200],bonus_ad_2:.65,airborne:.5,air_extra:.25,reduction:.4},
 E:{cooldown:[15,14,13,12,11],range:k(600),width:k(120),speed:k(1500),damage:[60,95,130,165,200],bonus_ad_ratio:.7,radius:k(240),stun:.35,
  window:3,reach:k(320),toss:k(300),toss_time:.3,damage2:[40,60,80,100,120],bonus_ad_2:.35,stun2:.6},
 R:{cooldown:[110,95,80],range:k(750),width:k(150),speed:k(1800),claws:8,interval:.16,damage:[10,17,24],bonus_ad_ratio:.1,finish:.24,damage2:[100,160,220],bonus_ad_2:.7,radius:k(280),splash:.5,leash:170,
  cup_window:4,cup_range:k(1000),cup_width:k(180),cup_speed:k(1200),cup_damage:[80,140,200],cup_ad:.6,cup_root:1.25},
 passive:['紫焰缠身','技能命中留下灼烧的爪痕，普攻撕开满层爪痕。'],
 skills:[['葵花','葵','direction',{range:'range',cone:'cone'}],['暗勾手','焰','direction',{range:'range',width:'width',windup:.2}],['琴月阴','琴','direction',{range:'range',width:'width',windup:.08}],['八稚女','稚','direction',{range:'range',width:'width',windup:.15}]],dashes:[2,3]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'kof-iori',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,polar,at,lvl,S,foe,foes,hero,bad,fx,anim,strike,extra,dash,proj,zone,mine,inCone}=K;
 // 缚链者借走大招时 u.hero 不是八神庵，参数一律从这里取
 const P=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u),own=u=>u.hero===ID&&!lent(u),KEY=u=>'iori-r:'+u.id;
 const heavy=t=>hero(t)||t.epic||t.large||t.type==='monster'&&(t.maxHp||0)>=1200;
 const locked=u=>core.hardLocked(u)||u.silence>0;
 const clock={};
 HERO.iori={
  transient:['grab','pounce'],keep:['scars'],
  // ───── 紫焰缠身 ─────
  scars(u,t){const b=u.v22State?.scars?.[t.id];return b&&b.until>now()?b.n:0},
  scar(u,t,n=1){if(!own(u)||!foe(u,t))return;const s=S(u),p=P().P,T=now(),b=(s.scars??={})[t.id];if(b&&b.until>T){b.n=Math.min(p.max,b.n+n);b.until=T+p.duration}else s.scars[t.id]={n:Math.min(p.max,n),until:T+p.duration,next:T+p.tick}},
  landed(u,t){this.scar(u,t)},
  // 画爪痕用：身上有爪痕记录的八神庵（每一帧只找一次）
  // 界面上的被动计数：目标身上最多的爪痕层数
  badge(u){const T=now();let n=0;for(const b of Object.values(u.v22State?.scars||{}))if(b.until>T)n=Math.max(n,b.n);return'爪痕 '+n+'/'+P().P.max},
  owners(){const T=now();if(clock.seen!==T){clock.seen=T;clock.list=units().filter(u=>u.type==='hero'&&u.v22State?.scars)}return clock.list},
  // 每道爪痕每秒的灼烧伤害
  burnRate(u){const p=P().P;return lvl(u,p.burn)+p.burn_ad*bad(u)},
  tearDamage(u){const p=P().P;return lvl(u,p.tear)+p.tear_ad*bad(u)},
  // 撕开爪痕：附加伤害、回复生命、缩短 Q W E 的冷却
  tear(u,t,e){const s=S(u),p=P().P;delete s.scars?.[t.id];fx(u,{kind:'tear',x:t.x,y:t.y,a:ang(u,t),r:62,life:.4});extra(u,t,this.tearDamage(u),'physical','tear',e);
   m.heal(u,(lvl(u,p.heal)+p.heal_ad*bad(u))*(hero(t)||t.epic?1:p.heal_minor),u,{event:e,abilityId:'passive'});for(let i=0;i<3;i++)u.cd[i]=Math.max(0,u.cd[i]-p.refund)},
  attackHit(u,t,p){if(!own(u)||!foe(u,t))return;const n=this.scars(u,t);if(n>=P().P.max)this.tear(u,t,p.event);else if(n)S(u).scars[t.id].until=now()+P().P.duration},
  smolder(u){const s=u.v22State,p=P().P,T=now();if(!s?.scars)return;for(const id of Object.keys(s.scars)){const b=s.scars[id],t=units().find(v=>String(v.id)===id);if(!alive(t)){delete s.scars[id];continue}
   while(b.next<=T+EPS&&b.next<=b.until+EPS){b.next+=p.tick;m.deal(t,b.n*this.burnRate(u)*p.tick,u,'physical',{delayed:true,abilityId:'passive',burn:true,dot:true,periodic:true});if(!alive(t))break}if(b.until<=T+EPS||!alive(t))delete s.scars[id]}},
  // ───── 连段的输入 ─────
  // 现在能不能出下一段；差一点点就先记住这次按键，能出的时候立刻放出
  free(u,i,pt,readyAt=0){const T=now(),wait=Math.max(readyAt-T,u.displacement?u.displacement.endTime-T:0,u.castWindup||0,u.castRecovery||0,u.pendingAttack?.remaining||0,(S(u).rise?.until||0)-T);
   if(wait<=EPS)return true;if(wait<.6)core.buffer(u,{kind:'ability',index:i,point:pt?.type?{x:pt.x,y:pt.y,target:pt}:pt?{...pt}:pt},wait+.12);return false},
  aim:(u,pt)=>{const q=pt?.target&&alive(pt.target)&&!pt.dragged?pt.target:pt;return q&&Number.isFinite(q.x)&&dist(u,q)>4?ang(u,q):u.angle||0},
  busy(u){const s=u.v22State;return!!s&&!!(s.hold||s.pounce||s.grab)},
  canMove(u){const s=u.v22State;return!(s&&(s.hold||s.rise?.until>now()))},
  // ───── Q 葵花 ─────
  claw(u,n,a,e){const s=S(u),q=P().Q,T=now();u.angle=a;
   // 往前小跨一步，但不会越过面前的敌人；被定身时原地出爪
   const block=foes(u,u,q.step[n]+60).filter(t=>Math.cos(ang(u,t)-a)>.6).reduce((v,t)=>Math.min(v,dist(u,t)-(t.radius||20)-26),q.step[n]),step=Math.max(0,block);
   if(step>6)dash(u,polar(u,a,step),q.step_time,0,{type:n===2?'LEAP':'DASH'});u.angle=a;
   s.claw={n,at:T+q.delay[n],a,event:e};s.q=n<2?{n:n+1,start:T,until:T+q.window,next:T+q.gap}:null;anim(u,n===2?'smash':n?'clawL':'clawR',n===2?.42:.3)},
  clawHit(u,c){const q=P().Q,hits=[];let list,value;
   if(c.n<2){list=foes(u,u,q.range).filter(t=>inCone(u,t,c.a,q.range,q.cone));value=at(q.damage,u,0)+q.bonus_ad_ratio*bad(u);fx(u,{kind:'claw',a:c.a,r:q.range,cone:q.cone,flip:c.n,life:.28})}
   else{const p=polar(u,c.a,q.ahead);list=foes(u,p,q.radius);value=at(q.damage3,u,0)+q.bonus_ad_3*bad(u);fx(u,{kind:'smash',x:p.x,y:p.y,a:c.a,r:q.radius,life:.45})}
   for(const t of list)if(strike(u,t,value,0,c.event,'q'+c.n)){hits.push(t);if(c.n===2&&alive(t)&&!t.epic)m.control(t,'airborne',q.airborne,u,{abilityId:0})}
   if(c.n===2)m.attackReset(u,'full',c.event.castId+':q');return hits},
  // ───── W 暗勾手 / 鬼烧 ─────
  uppercut(u){const s=S(u),w=P().W,T=now(),e=m.event(u,1);s.w2=null;s.rise={start:T,at:T+w.rise_delay,until:T+w.rise,event:e};m.cancelAttack(u);anim(u,'uppercut',.5);fx(u,{kind:'rise',r:w.radius,life:.55})},
  uppercutHit(u,z){const w=P().W,value=at(w.damage2,u,1)+w.bonus_ad_2*bad(u);z.done=true;
   for(const t of foes(u,u,w.radius)){const D=t.displacement,air=!!D&&D.sourceId===t.id&&['DASH','LEAP'].includes(D.type)&&!t.committedDash;if(!strike(u,t,value,1,z.event,'w2')||!alive(t)||t.epic)continue;
    // 正在冲刺、跳跃的敌人被打落，浮空更久
    if(m.control(t,'airborne',w.airborne+(air?w.air_extra:0),u,{abilityId:1})&&air&&t.displacement===D){t.displacement=null;fx(u,{kind:'tear',x:t.x,y:t.y,a:-Math.PI/2,r:50,life:.3})}}},
  reduceDamage(u,value,source,type){return type!=='true'&&own(u)&&S(u).rise?.until>now()?value*(1-P().W.reduction):value},
  projectile(u,p,t){const w=P().W,r=P().R;
   if(p.v22==='ember'){if(strike(u,t,p.value,1,p.event,'w1'))m.slow(t,w.slow,w.slow_duration,u);if(heavy(t)){p.life=0;fx(u,{kind:'splash',x:t.x,y:t.y,r:46,life:.35})}}
   if(p.v22==='cup'){const ok=strike(u,t,p.value,3,p.event,'cup');if(!hero(t))return;p.life=0;if(!ok||!alive(t))return;const d=m.control(t,'root',r.cup_root,u,{abilityId:3});if(d)zone(u,{kind:'pillar',x:t.x,y:t.y,r:46,until:now()+d})}},
  // ───── E 琴月阴 / 屑风 ─────
  slam(u,t,e){const s=S(u),q=P().E,value=at(q.damage,u,2)+q.bonus_ad_ratio*bad(u);u.displacement=null;s.sweep=null;s.grab=null;u.angle=ang(u,t);anim(u,'slam',.35);fx(u,{kind:'blast',x:t.x,y:t.y,a:u.angle,r:q.radius,life:.42});
   for(const v of foes(u,t,q.radius))if(strike(u,v,value,2,e,'e')&&v===t&&alive(t)&&!t.epic)m.control(t,'stun',q.stun,u,{abilityId:2});
   if(s.e2)s.e2.until=now()+q.window},
  // 屑风能抓的人：伸手够得着的英雄或大型野怪；优先指着的那个
  prey(u,pt){const q=P().E,list=foes(u,u,q.reach).filter(t=>heavy(t)&&env.canTarget(u,t)),pick=pt?.type?pt:pt?.target;if(pick&&list.includes(pick))return pick;const p=pt&&Number.isFinite(pt.x)?pt:u;return list.sort((a,b)=>(hero(b)?1:0)-(hero(a)?1:0)||dist(a,p)-dist(b,p))[0]},
  toss(u,t){const s=S(u),q=P().E,e=m.event(u,2),a=ang(t,u),to=polar(u,a,q.toss);s.e2=null;m.cancelAttack(u);anim(u,'toss',.4);fx(u,{kind:'toss',x:t.x,y:t.y,x1:to.x,y1:to.y,a,life:.4});
   if(strike(u,t,at(q.damage2,u,2)+q.bonus_ad_2*bad(u),2,e,'e2')&&alive(t)&&!t.epic){if(m.control(t,'stun',q.stun2,u,{abilityId:2}))core.startDisplacement(t,to,{type:'KNOCKBACK',duration:q.toss_time,source:u,abilityId:2})}
   u.angle=a;s.q=null;s.claw=null;u.cd[0]=0;m.attackReset(u,'full',e.castId)},
  // ───── R 八稚女 / 八酒杯 ─────
  miss(u){const r=P().R,T=now();S(u).cup={start:T,until:T+r.cup_window}},
  seize(u,t,e){const s=S(u),r=P().R,T=now(),total=(r.claws-1)*r.interval+r.finish;u.displacement=null;s.sweep=null;s.pounce=null;u.angle=ang(u,t);
   if(!strike(u,t,this.rendDamage(u),3,e,'r0'))return this.miss(u);/* 被法术护盾挡下或免疫伤害：没抓住 */
   if(!alive(t))return;m.cancelAttack(u);core.cancelInput(u);
   const d=m.control(t,'suppression',total+.04,u,{abilityId:3,tenacity:false,uniqueKey:KEY(u)});
   s.hold={t,event:e,start:T,n:1,next:T+r.interval,end:T+total,tied:!!d};fx(u,{kind:'seize',x:t.x,y:t.y,r:60,life:.35});fx(u,{kind:'rend',x:t.x,y:t.y,a:u.angle,r:52,flip:0,life:.24})},
  rendDamage(u){const r=P().R;return at(r.damage,u,3)+r.bonus_ad_ratio*bad(u,3)},
  // 松手：目标死亡、不可选中、被拉远、解除压制，或自己被硬控、被推开时提前结束，不再引爆
  letGo(u,h){if(h?.t)core.remove(h.t,x=>x.uniqueKey===KEY(u),'released')},
  rend(u){const s=S(u),h=s.hold,r=P().R,T=now(),t=h.t;
   if(!alive(t)||!foe(u,t)||core.hardLocked(u)||u.displacement||dist(u,t)>r.leash+(t.radius||20)||h.tied&&!core.statuses(t,'SUPPRESSION').some(x=>x.uniqueKey===KEY(u))){s.hold=null;this.letGo(u,h);return}
   u.angle=ang(u,t);
   while(h.n<r.claws&&T>=h.next-EPS){const n=h.n++;h.next+=r.interval;fx(u,{kind:'rend',x:t.x,y:t.y,a:u.angle,r:52,flip:n%2,life:.24});strike(u,t,this.rendDamage(u),3,h.event,'r'+n);if(!alive(t)){s.hold=null;return}}
   if(T<h.end-EPS)return;s.hold=null;this.letGo(u,h);const v=at(r.damage2,u,3)+r.bonus_ad_2*bad(u,3);anim(u,'finish',.5);fx(u,{kind:'blaze',x:t.x,y:t.y,a:u.angle,r:r.radius,life:.65});
   for(const x of foes(u,t,r.radius))if(strike(u,x,v*(x===t?1:r.splash),3,h.event,'rf')&&x===t&&alive(t)&&own(u)&&this.scars(u,t)>=P().P.max)this.tear(u,t,h.event);m.attackReset(u,'full',h.event.castId+':r')},
  pour(u,pt){const s=S(u),r=P().R,a=this.aim(u,pt),e=m.event(u,3);s.cup=null;u.angle=a;anim(u,'pour',.4);fx(u,{kind:'splash',x:u.x+Math.cos(a)*34,y:u.y+Math.sin(a)*34,r:40,life:.3});
   proj(u,{x:u.x+Math.cos(a)*26,y:u.y+Math.sin(a)*26,dx:Math.cos(a),dy:Math.sin(a),index:3,event:e,v22:'cup',value:at(r.cup_damage,u,3)+r.cup_ad*bad(u,3),speed:r.cup_speed,radius:r.cup_width/2,pierce:true,maxRange:r.cup_range-26,color:DEF.iori.color});return true},
  // ───── 出招 ─────
  cast(u,c,e){const s=S(u),T=now(),a=c.angle,p=P();
   if(c.i===0)this.claw(u,0,a,e);
   if(c.i===1){const w=p.W;anim(u,'sweep',.32);proj(u,{x:u.x+Math.cos(a)*24,y:u.y+Math.sin(a)*24,dx:Math.cos(a),dy:Math.sin(a),index:1,event:e,v22:'ember',value:at(w.damage,u,1)+w.bonus_ad_ratio*bad(u),speed:w.speed,radius:w.width/2,pierce:true,maxRange:w.range-24,color:DEF.iori.color});s.w2={start:T,until:T+w.window}}
   if(c.i===2){const q=p.E,time=q.range/q.speed;s.grab={a,event:e};u.angle=a;anim(u,'charge',time+.05);fx(u,{kind:'surge',x:u.x,y:u.y,a,len:q.range,life:.4});s.e2={start:T,until:T+time+q.window};if(!dash(u,polar(u,a,q.range),time,2,{sweep:{width:q.width,event:e}}))s.grab=null;u.angle=a}
   if(c.i===3){const r=p.R;s.cup=null;s.pounce={a,event:e};u.angle=a;anim(u,'charge',r.range/r.speed+.05);fx(u,{kind:'surge',x:u.x,y:u.y,a,len:r.range,big:1,life:.5});if(!dash(u,polar(u,a,r.range),r.range/r.speed,3,{sweep:{width:r.width,event:e}})){s.pounce=null;this.miss(u)}u.angle=a}},
  swept(u,t,w){const s=S(u);if(w.i===2&&s.grab){if(heavy(t))this.slam(u,t,w.event);else strike(u,t,at(P().E.damage,u,2)+P().E.bonus_ad_ratio*bad(u),2,w.event,'e')}
   if(w.i===3&&s.pounce&&hero(t))this.seize(u,t,w.event)},
  arrived(u,d){const s=S(u);if(d.abilityId===3&&s.pounce){s.pounce=null;this.miss(u)}if(d.abilityId===2)s.grab=null},
  recast(u,i,pt){const s=S(u),T=now();if(s.hold||s.pounce)return false;
   if(i===3)return s.cup?.until>T?this.free(u,3,pt)&&this.pour(u,pt):undefined;
   if(!own(u))return;
   if(i===0&&s.q?.until>T){if(!this.free(u,0,pt,s.q.next))return false;this.claw(u,s.q.n,this.aim(u,pt),m.event(u,0));return true}
   if(i===1&&s.w2?.until>T){if(!this.free(u,1,pt,s.w2.start+P().W.open))return false;this.uppercut(u);return true}
   if(i===2&&s.e2?.until>T){if(s.grab||!this.free(u,2,pt))return false;const t=this.prey(u,pt);if(!t){if(u.player)env.toast?.('屑风只能抓住身边的英雄或大型野怪');return false}this.toss(u,t);return true}},
  tick(u){const s=S(u),T=now();
   if(s.q&&s.q.until<=T)s.q=null;if(s.w2&&s.w2.until<=T)s.w2=null;if(s.e2&&s.e2.until<=T)s.e2=null;if(s.cup&&s.cup.until<=T)s.cup=null;
   if(s.claw){if(locked(u))s.claw=null;else if(T>=s.claw.at-EPS){const c=s.claw;s.claw=null;this.clawHit(u,c)}}
   if(s.rise){if(core.hardLocked(u)&&!s.rise.done)s.rise=null;else{if(!s.rise.done&&T>=s.rise.at-EPS)this.uppercutHit(u,s.rise);if(T>=s.rise.until-EPS)s.rise=null}}
   if(s.hold)this.rend(u);
   for(const z of s.zones)if(z.kind==='pillar'&&z.until<=T)K.drop(z)},
  world(){const T=now();if(clock.at===T)return;clock.at=T;for(const u of units())if(u.type==='hero'&&u.hero===ID&&u.v22State?.scars&&!m.temporal?.isFrozen?.(u))this.smolder(u)},
  reset(u,old){if(old.hold)this.letGo(u,old.hold)},
  // ───── 给外部看的状态 ─────
  ready(u,i){const s=S(u),T=now(),dt=u.displacement?Math.max(0,u.displacement.endTime-T):0;if(i===3)return s.cup?.until>T?0:undefined;if(!own(u))return;
   return i===0&&s.q?.until>T?Math.max(0,s.q.next-T):i===1&&s.w2?.until>T?Math.max(0,s.w2.start+P().W.open-T):i===2&&s.e2?.until>T?dt:undefined},
  recastR:u=>S(u).cup?.until>now(),window:u=>S(u).cup,ult:u=>{const s=S(u);return!!(s.hold||s.pounce||s.cup?.until>now())||mine(u,'cup').length>0},
  dangers(v,add,p){const s=v.v22State,T=now();if(s.pounce)add({key:'r',line:1,x:v.x,y:v.y,a:s.pounce.a,len:p.R.range,w:p.R.width/2,at:T+.05});if(s.claw?.n===2){const q=polar(v,s.claw.a,p.Q.ahead);add({key:'q3',x:q.x,y:q.y,r:p.Q.radius,at:s.claw.at})}}
 };
}});
})();
