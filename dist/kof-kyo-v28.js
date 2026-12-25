/* 草薙京（《拳皇97》）：近战战士。招式和派生关系按原作招式表，造型、台词、音效、说明文字是本作自己画的、自己写的；数值按本作近战战士的档位折算。
 * 招式表对应：
 *   Q = 百十四式·荒咬 →（再按）百二十八式·九伤 →（再按）近处 百二十七式·八锈 / 远处 百二十五式·七濑；
 *       起手指向远处时改出 百十五式·毒咬 → 四百一式·罪咏 → 四百二式·罚咏（步子大、更重、收招点燃挑飞，但每一段更慢）；
 *   W = 九百十式·鵺摘（格挡反击）；E = 二百十二式·琴月阳（突进抓住引爆）→（再按）百式·鬼烧（上升对空，短暂不可选取）；
 *   R = 里百八式·大蛇薙（可以蓄力的扇形火浪）；
 *   被动 草薙之炎：每招命中攒一层火种，三层后下一次普攻变成 七十五式·改（两段踢，挑飞、点燃、缩短 Q 冷却），被点燃的敌人多吃大蛇薙的伤害。
 * 状态：act 正在出的一招（到 at 才结算），chain Q 派生窗口，guard 鵺摘，grab / hold 琴月阳突进与抓住，rise 鬼烧窗口，big 大蛇薙蓄力（引擎按这个名字识别可拖动的大招），kfire 点燃的敌人。 */
(()=>{'use strict';
const ID='kyo',rad=d=>d*Math.PI/180;
const DEF={
kyo:{name:'草薙京',title:'焰之继承人',role:'近战战士',kind:'FIGHTER',res:'NONE',color:'#ff6a2b',tag:'两路火拳派生 · 格挡反击 · 蓄力燎原的大蛇薙',hit:'fist',
 stats:[640,106,0,0,63,3.8,35,4.6,32,2.05,.651,.03,7.5,.7,0,0,222,0],attack:[175,.2],
 P:{max:3,duration:6,range:40,kick:[20,95],kick_ad:.35,delay:.2,air:.5,refund:.35,burn:4,tick:.5,burn_base:[20,110],burn_bonus_ad:.3},
 Q:{cooldown:[9,8.3,7.6,6.9,6.2],range:340,near:190,window:1.2,gap:.16,buffer:.3,damage:[20,38,56,74,92],bonus_ad_ratio:.5,damage_end:[32,58,84,110,136],bonus_ad_end:.75,heavy:1.2,
  aragami:{step:100,time:.12,len:150,width:120},
  kono:{step:60,time:.13,radius:180,cone:rad(150)},
  yano:{step:40,time:.2,ahead:80,radius:130,stun:.5},
  nanase:{step:120,time:.16,len:210,width:110,knock:140,knock_time:.2,slow:.35,slow_duration:1.25},
  dokugami:{step:190,time:.24,len:160,width:140,slow:.25,slow_duration:1},
  tsumi:{step:100,time:.22,radius:200,cone:rad(140)},
  batsu:{step:90,time:.3,len:250,width:170,air:.5}},
 W:{cooldown:[14,13,12,11,10],duration:.6,arc:rad(200),reduction:.8,seek:350,step:200,time:.12,range:180,width:150,damage:[60,95,130,165,200],bonus_ad_ratio:.8,stun:.75,miss:.5},
 E:{cooldown:[13,12,11,10,9],range:300,speed:900,width:90,hold:.35,stun:.6,radius:130,damage:[55,85,115,145,175],bonus_ad_ratio:.65,
  window:2.5,rise_time:.1,rise_safe:.45,rise_ahead:40,rise_radius:150,damage2:[45,75,105,135,165],bonus_ad2:.55,air_bonus:.35,air:.5},
 R:{cooldown:[110,95,80],startup:.35,charge:1.5,hold:3,range:470,reach:[310,470],cone:rad(120),step:110,step_time:.16,damage:[170,280,390],bonus_ad_ratio:1.1,scale:1.6,burning:.2,slow:.4,slow_duration:1.5,air:.75,slow_self:.4,recovery:.4,turn:rad(170)},
 passive:['草薙之炎','每招命中攒一层火种，攒满后普攻变成两段踢。'],
 skills:[['荒咬 / 毒咬','咬','direction',{range:'range',width:'near'}],['鵺摘','鵺','direction',{range:'range',width:'width'}],['琴月阳 / 鬼烧','琴','direction',{range:'range',width:'width',windup:.1}],['大蛇薙','薙','direction',{range:'range',cone:'cone'}]],dashes:[0,2]}
};
DEF.kyo.skills[0][3].width=120;
for(const key of 'QWER')DEF.kyo[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'kof-kyo',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,lvl,S,rootOK,foe,foes,hero,bad,fx,anim,strike,extra,once,dash}=K;
 const PP=()=>C.heroParams.kyo,lent=u=>!!m.chainbreaker?.inRole?.(u),own=u=>u.hero===ID&&!lent(u),learned=(u,i)=>(u.skillRanks?.[i]||0)>0;
 const facing=u=>env.movementAngle?.(u)??u.angle??0,structure=t=>['tower','nexus','inhibitor'].includes(t?.type),locked=u=>core.hardLocked(u)||u.silence>0;
 const c01=x=>Math.max(0,Math.min(1,x));
 const nearest=(u,p,r)=>foes(u,p,r).filter(t=>hero(t)&&env.canTarget(u,t)).sort((a,b)=>dist(a,p)-dist(b,p))[0];
 const immune=(u,time,key,i)=>core.apply(u,'CC_IMMUNITY',time,u,{abilityId:i,tenacity:false,uniqueKey:key,refresh:true});
 // 每招属于哪个键、收招后摇多长（只管动画）
 const KEY={aragami:0,kono:0,yano:0,nanase:0,dokugami:0,tsumi:0,batsu:0,nue:1,nue0:1,oni:2};
 const NEXT={aragami:()=>'kono',kono:far=>far?'nanase':'yano',dokugami:()=>'tsumi',tsumi:()=>'batsu'};
 const heavy=k=>k==='dokugami'||k==='tsumi'||k==='batsu',finisher=k=>k==='yano'||k==='nanase'||k==='batsu';

 const Y=HERO[ID]={
  transient:['grab'],keep:['kfire'],own,
  busy(u){const s=u.v22State;return!!s&&!!(s.act||s.guard||s.grab||s.hold||s.big)},
  castable:()=>false,
  // ───── 草薙之炎：火种、七十五式·改、点燃 ─────
  embers(u){const s=u.v22State;return s&&s.emberUntil>now()?s.embers||0:0},
  badge(u){return this.embers(u)+'/'+PP().P.max},
  ready75(u){return own(u)&&this.embers(u)>=PP().P.max},
  // 每一招只攒一层，不管打中几个
  landed(u,t,i,e){if(!once(e,'ember',{id:0}))return;const s=S(u),p=PP().P;s.embers=Math.min(p.max,this.embers(u)+1);s.emberUntil=now()+p.duration;if(s.embers===p.max&&!s.lit){s.lit=true;fx(u,{kind:'kyoFull',life:.45})}},
  burning:(u,t)=>(u.v22State?.kfire?.[t.id]?.until||0)>now(),
  burnTotal(u){const p=PP().P;return lvl(u,p.burn_base)+p.burn_bonus_ad*bad(u)},
  ignite(u,t){if(!foe(u,t))return;const s=S(u),p=PP().P,T=now(),b=(s.kfire??={})[t.id];if(b&&b.until>T)b.until=T+p.burn;else{s.kfire[t.id]={start:T,until:T+p.burn,next:T+p.tick};core.emit('IgnitionApplied',u,t,{})}},
  // 点燃由世界时钟推进：京阵亡后火还会烧完
  scorch(u){const s=u.v22State,p=PP().P,T=now();for(const id of Object.keys(s.kfire)){const b=s.kfire[id],t=units().find(v=>String(v.id)===id);if(!alive(t)){delete s.kfire[id];continue}
    while(b.next<=T+EPS&&b.next<=b.until+EPS){b.next+=p.tick;m.deal(t,this.burnTotal(u)*p.tick/p.burn,u,'physical',{delayed:true,abilityId:'passive',burn:true});if(!alive(t))break}
    if(b.until<=T+EPS||!alive(t))delete s.kfire[id]}},
  world(){for(const u of units())if(u.type==='hero'&&u.v22State?.kfire&&!m.temporal?.isFrozen?.(u))this.scorch(u)},
  bonusRange(u){return this.ready75(u)?PP().P.range:0},
  // 火种攒满：对英雄和野怪的普攻变成两段踢。小兵和建筑不会用掉火种
  attackPacket(u,t,p){if(this.ready75(u)&&(hero(t)||t.type==='monster'))p.kyo75=true},
  attackStart(u,t){const s=S(u);s.jab=(s.jab||0)+1;s.kicking=this.ready75(u)&&(hero(t)||t.type==='monster')},
  attackHit(u,t,p){if(!p.kyo75||!own(u))return;const s=S(u);s.embers=0;s.emberUntil=0;s.lit=false;s.kai={id:t.id,at:now()+PP().P.delay,event:p.event};fx(u,{kind:'kyoKick',x:t.x,y:t.y,a:ang(u,t),n:0,life:.25});anim(u,'kai',.5)},
  kick75(u){const s=S(u),k=s.kai,p=PP().P,t=units().find(v=>v.id===k.id);s.kai=null;if(!foe(u,t)||dist(u,t)>u.range+p.range+140)return;u.angle=ang(u,t);
   fx(u,{kind:'kyoKick',x:t.x,y:t.y,a:ang(u,t),n:1,life:.4});if(!extra(u,t,lvl(u,p.kick)+p.kick_ad*(u.attack||0),'physical','kai',k.event))return;
   if(alive(t)){m.control(t,'airborne',p.air,u,{abilityId:'passive'});this.ignite(u,t)}
   u.cd[0]=Math.max(0,(u.cd[0]||0)*(1-p.refund));core.emit('KyoKick',u,t,{})},
  // ───── 出招 ─────
  // 迈步：前方有敌人时停在贴身的位置，不会穿过去
  stride(u,a,step,half){let d=step;const c=Math.cos(a),z=Math.sin(a);for(const t of foes(u,u,step+90)){const dx=t.x-u.x,dy=t.y-u.y,al=dx*c+dy*z,side=Math.abs(-dx*z+dy*c),r=t.radius||20;if(al>0&&side<=half+r*.6)d=Math.min(d,Math.max(0,al-r-(u.radius||22)-6))}return d},
  begin(u,k,a,e){const s=S(u),i=KEY[k],p=k==='nue'?{step:PP().W.step,time:PP().W.time}:k==='nue0'?{step:0,time:.1}:k==='oni'?{step:0,time:PP().E.rise_time}:PP().Q[k],T=now();
   s.act={k,a,event:e,start:T,at:T+p.time};s.grab=null;u.angle=a;u.pendingAttack=null;anim(u,k,p.time+(finisher(k)||k==='oni'?.36:.24));
   const d=p.step?this.stride(u,a,p.step,34):0;if(d>4)dash(u,polar(u,a,d),p.time,i);
   if(i===0)fx(u,{kind:'kyoStep',x:u.x,y:u.y,a,len:d,k,life:.26})},
  far(u,pt){if(!pt||!Number.isFinite(pt.x))return false;const t=pt.dragged?null:pt.type?pt:pt.target;return dist(u,t||pt)>PP().Q.near},
  aim:(u,pt)=>pt&&Number.isFinite(pt.x)&&dist(u,pt)>4?ang(u,!pt.dragged&&pt.target?.x!==undefined&&alive(pt.target)?pt.target:pt):u.angle??0,
  inLine(u,t,a,len,half){const r=t.radius||20,dx=t.x-u.x,dy=t.y-u.y,al=dx*Math.cos(a)+dy*Math.sin(a),side=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));return al>=-r&&al<=len+r&&side<=half+r},
  // Q 每一段的伤害：毒咬一路更重
  qDamage(u,k){const q=PP().Q,b=bad(u),f=finisher(k);return(at(f?q.damage_end:q.damage,u,0)+(f?q.bonus_ad_end:q.bonus_ad_ratio)*b)*(heavy(k)?q.heavy:1)},
  resolve(u){const s=S(u),z=s.act,{k,a,event:e}=z,T=now(),Q=PP().Q;s.act=null;
   if(k==='nue'||k==='nue0')return this.counter(u,z);
   if(k==='oni')return this.uppercut(u,z);
   const p=Q[k],v=this.qDamage(u,k),hit=[];let c=u,list;
   if(k==='yano'){c=polar(u,a,p.ahead);list=foes(u,c,p.radius)}
   else if(p.cone)list=foes(u,u,p.radius).filter(t=>K.inCone(u,t,a,p.radius,p.cone));
   else list=foes(u,u,p.len+20).filter(t=>this.inLine(u,t,a,p.len,p.width/2));
   fx(u,{kind:'kyoHit',k,x:c.x,y:c.y,a,r:p.radius||p.len,w:p.width,cone:p.cone,life:finisher(k)?.45:.3,style:finisher(k)?'kyoBig':'kyoHit'});
   for(const t of list)if(strike(u,t,v,0,e,k)){hit.push(t);if(!alive(t))continue;
    if(p.slow)m.slow(t,p.slow,p.slow_duration,u);
    if(p.stun)m.control(t,'stun',p.stun,u,{abilityId:0});
    if(p.knock&&!t.epic)core.startDisplacement(t,polar(t,a,p.knock),{type:'KNOCKBACK',duration:p.knock_time,source:u,abilityId:0});
    if(p.air)m.control(t,'airborne',p.air,u,{abilityId:0});
    if(k==='batsu')this.ignite(u,t)}
   const next=NEXT[k];s.chain=next?{k,start:T,ready:T+Q.gap,until:T+Q.window}:null;
   m.attackReset(u,'full',e?.castId);if(hit[0]&&!u.player)u.target=hit.find(hero)||hit[0]},
  // ───── 鵺摘 ─────
  // 正面 200° 内打来的伤害降低；挡到英雄或野怪的直接伤害就反击。真实伤害、持续伤害和背后来的不算
  fronted(u,source,meta={}){const g=u.v22State?.guard;if(!g||!source||source===u||source.team===u.team||meta.delayed||meta.dot||meta.periodic||meta.sourceType==='DAMAGE_OVER_TIME')return false;const shot=m.activeProjectile,from=shot&&dist(shot,u)>1?shot:source;return Math.abs(wrap(ang(u,from)-g.a))<=PP().W.arc/2},
  reduceDamage(u,value,source,type,meta={}){if(!own(u)||!(value>0)||type==='true'||!this.fronted(u,source,meta))return value;const g=u.v22State.guard;
   if(!g.by&&(hero(source)||source.type==='monster')){g.by=source.id;g.at=now();const a=ang(u,source);fx(u,{kind:'kyoCatch',x:u.x+Math.cos(a)*34,y:u.y+Math.sin(a)*34,a,life:.3});core.emit('KyoCounter',u,source,{})}return value*(1-PP().W.reduction)},
  // 鵺摘的反击；没挡到东西时收招只出一记肘击
  counter(u,z){const p=PP().W,full=z.k==='nue',v=at(p.damage,u,1)+p.bonus_ad_ratio*bad(u);fx(u,{kind:'kyoHit',k:z.k,x:u.x,y:u.y,a:z.a,r:p.range,w:p.width,life:full?.4:.25,style:full?'kyoBig':'kyoHit'});
   for(const t of foes(u,u,p.range+20))if(this.inLine(u,t,z.a,p.range,p.width/2)&&strike(u,t,v*(full?1:p.miss),1,z.event,'nue')&&full&&alive(t))m.control(t,'stun',p.stun,u,{abilityId:1});
   m.attackReset(u,'full',z.event?.castId)},
  // ───── 琴月阳 / 鬼烧 ─────
  swept(u,t,w){const s=S(u),p=PP().E,z=s.grab;if(w.i!==2||!z||s.hold)return;const v=at(p.damage,u,2)+p.bonus_ad_ratio*bad(u);
   if(t.type==='minion'){strike(u,t,v,2,z.event,'koto');return}
   u.displacement=null;s.grab=null;s.sweep=null;u.angle=ang(u,t);s.hold={id:t.id,x:t.x,y:t.y,a:u.angle,start:now(),at:now()+p.hold,event:z.event};m.control(t,'stun',p.stun,u,{abilityId:2});anim(u,'hold',p.hold+.25);fx(u,{kind:'kyoGrab',x:t.x,y:t.y,a:u.angle,life:.35})},
  arrived(u,d){const s=S(u);if(d.abilityId===2&&s.grab){s.grab=null;this.openRise(u)}},
  openRise(u){const T=now();S(u).rise={start:T,until:T+PP().E.window}},
  blast(u){const s=S(u),h=s.hold,p=PP().E,t=units().find(v=>v.id===h.id),c=alive(t)&&dist(u,t)<220?t:h,v=at(p.damage,u,2)+p.bonus_ad_ratio*bad(u);s.hold=null;fx(u,{kind:'kyoBlast',x:c.x,y:c.y,a:h.a,r:p.radius,life:.5});
   for(const q of foes(u,{x:c.x,y:c.y},p.radius))if(strike(u,q,v,2,h.event,'koto')&&alive(q))this.ignite(u,q);
   m.attackReset(u,'full',h.event?.castId);this.openRise(u)},
  // 离地：被击飞，或者自己正在跳跃、冲刺
  aloft:t=>t.airborne>0||t.displacement&&['LEAP','DASH','KNOCKBACK'].includes(t.displacement.type),
  uppercut(u,z){const p=PP().E,c=polar(u,z.a,p.rise_ahead),v=at(p.damage2,u,2)+p.bonus_ad2*bad(u);fx(u,{kind:'kyoRise',x:c.x,y:c.y,a:z.a,r:p.rise_radius,life:.55});
   for(const t of foes(u,c,p.rise_radius)){const up=this.aloft(t);if(!strike(u,t,v*(up?1+p.air_bonus:1),2,z.event,'oni')||!alive(t))continue;const D=t.displacement;if(D&&D.sourceId===t.id&&!t.committedDash&&!core.has(t,'CC_IMMUNITY'))t.displacement=null;m.control(t,'airborne',p.air,u,{abilityId:2});this.ignite(u,t)}
   m.attackReset(u,'full',z.event?.castId)},
  // ───── 大蛇薙 ─────
  power(u){const b=S(u).big,r=PP().R;return b?c01((now()-b.start-r.startup)/r.charge):0},
  reach(u){const r=PP().R;return r.reach[0]+(r.reach[1]-r.reach[0])*this.power(u)},
  unleash(u,pt){const s=S(u),b=s.big,r=PP().R;if(!b||!alive(u))return false;const q=pt&&(pt.type?pt:pt.dragged||!pt.auto?pt.target&&!pt.dragged?pt.target:pt:null),a=q&&Number.isFinite(q.x)&&dist(u,q)>6?ang(u,q):b.a;
   if(now()<b.start+r.startup-EPS){b.a=a;b.early=true;return true}
   const k=this.power(u),R=this.reach(u),full=k>=1-1e-6,v=(at(r.damage,u,3)+r.bonus_ad_ratio*bad(u,3))*(1+(r.scale-1)*k),o={x:u.x,y:u.y,radius:u.radius};
   s.big=null;s.blaze=now()+.6;u.cd[3]=m.abilityCooldown(u,3);u.attackCd=Math.max(u.attackCd||0,r.recovery);u.angle=a;anim(u,'orochi',.6);fx(u,{kind:'kyoOrochi',x:u.x,y:u.y,a,r:R,cone:r.cone,full,life:.8});m.sfx?.(u,full?'rel2':'rel');immune(u,.35,'kyo-r',3);
   for(const t of foes(u,o,R)){if(!K.inCone(o,t,a,R,r.cone))continue;const hot=this.burning(u,t);if(!strike(u,t,v*(hot?1+r.burning:1),3,b.event,'orochi')||!alive(t))continue;this.ignite(u,t);if(full)m.control(t,'airborne',r.air,u,{abilityId:3});else m.slow(t,r.slow,r.slow_duration,u)}
   const d=this.stride(u,a,r.step,34);if(d>6)dash(u,polar(u,a,d),r.step_time,3);core.emit('OrochinagiReleased',u,null,{charge:k,castId:b.event?.castId});return true},
  cancelBig(u){const s=S(u);if(!s.big)return;s.big=null;u.cd[3]=m.abilityCooldown(u,3);fx(u,{kind:'kyoFizzle',x:u.x,y:u.y,life:.45});if(u.player)env.toast('大蛇薙被打断')},
  // ───── 施法 ─────
  recast(u,i,pt){const s=S(u),T=now(),p=PP();
   if(i===3&&s.big)return this.unleash(u,pt);
   if(lent(u))return;
   if(i===0){const c=s.chain,can=c&&c.until>T,idle=!s.act&&!s.guard&&!s.grab&&!s.hold&&!s.big;
    // 上一段还没收招就按下：先记住，收招后立刻接上
    if(s.act&&NEXT[s.act.k]||can&&idle&&T<c.ready-EPS){s.press={at:T,x:pt?.x,y:pt?.y,target:pt?.dragged?null:pt?.type?pt:pt?.target||null,dragged:!!pt?.dragged};return true}
    if(!can)return;if(!idle||core.hardLocked(u)||u.castWindup>0||u.silence>0)return false;return this.derive2(u,pt)}
   if(i===2&&s.rise?.until>T){if(this.busy(u)||locked(u)||u.castWindup>0)return false;const e=m.event(u,2);s.rise=null;s.chain=null;const a=this.aim(u,pt),b=p.E;for(const type of['UNTARGETABLE','CC_IMMUNITY'])core.apply(u,type,b.rise_safe,u,{abilityId:2,castId:e?.castId,tenacity:false,uniqueKey:'kyo-e-'+type,refresh:true});this.begin(u,'oni',a,e);return true}},
  derive2(u,pt){const s=S(u),c=s.chain,k=NEXT[c.k](this.far(u,pt));s.chain=null;s.press=null;this.begin(u,k,this.aim(u,pt),m.event(u,0));return true},
  ready(u,i){const s=S(u),T=now();if(i===3&&s.big)return Math.max(0,s.big.start+PP().R.startup-T);if(lent(u))return;if(i===0&&s.chain?.until>T)return Math.max(0,s.chain.ready-T);if(i===2&&s.rise?.until>T)return 0},
  cast(u,c,e){const s=S(u),T=now(),p=PP(),a=c.angle;
   if(c.i===0){s.chain=s.press=null;this.begin(u,this.far(u,c.p)?'dokugami':'aragami',a,e)}
   if(c.i===1){s.chain=null;const by=u.player?null:hero(c.p?.target||c.p)?c.p.target||c.p:null;s.guard={start:T,until:T+p.W.duration,a:by?ang(u,by):a,event:e};u.angle=s.guard.a;u.pendingAttack=null;immune(u,p.W.duration+.05,'kyo-w',1);anim(u,'guard',p.W.duration);fx(u,{kind:'kyoGuard',a:s.guard.a,life:p.W.duration})}
   if(c.i===2){s.chain=null;s.rise=null;s.grab={a,event:e,start:T};u.angle=a;u.pendingAttack=null;fx(u,{kind:'kyoRush',x:u.x,y:u.y,a,len:p.E.range,life:.4});if(!dash(u,polar(u,a,p.E.range),p.E.range/p.E.speed,2,{sweep:{width:p.E.width,event:e}})){s.grab=null;this.openRise(u)}}
   if(c.i===3){u.cd[3]=0;if(!lent(u))s.chain=null;const lock=u.player?null:hero(c.p?.target||c.p)?c.p.target||c.p:nearest(u,polar(u,a,250),420);s.big={start:T,a,event:e,lock,until:T+p.R.startup+p.R.hold};u.pendingAttack=null;fx(u,{kind:'kyoCharge',x:u.x,y:u.y,life:.4})}},
  interrupt(u){const s=u.v22State;if(!s)return;if(s.big&&locked(u))this.cancelBig(u);if(!core.hardLocked(u)||lent(u))return;s.act=null;s.guard=null;s.grab=null;s.hold=null;s.press=null;s.kai=null},
  canMove(u){const s=S(u);return!(s.act||s.guard||s.hold)},
  moveWhileCasting:()=>false,
  moveScale:u=>u.v22State?.big?1-PP().R.slow_self:1,
  tick(u,dt){const s=S(u),T=now(),p=PP();
   if(s.big){const b=s.big,D=u.displacement;if(D&&D.sourceId!==u.id)this.cancelBig(u);else{
     if(u.player){const q=m.manualUltAim?.(u);if(q&&dist(u,q)>6)b.a=ang(u,q)}
     else{if(!(b.lock&&alive(b.lock)&&env.canTarget(u,b.lock)&&dist(u,b.lock)<p.R.range+200))b.lock=nearest(u,u,p.R.range+80)||null;const d=wrap((b.lock?ang(u,b.lock):facing(u))-b.a),lim=p.R.turn*dt;b.a=wrap(b.a+Math.max(-lim,Math.min(lim,d)))}
     u.angle=b.a;const n=Math.floor(this.power(u)*2+EPS);if(b.held!==n)b.held=n;if(b.early&&T>=b.start+p.R.startup-EPS||T>=b.until-EPS)this.unleash(u)}}
   if(!own(u))return;
   if(s.guard){const g=s.guard;u.angle=g.a;if(g.by){const t=units().find(v=>v.id===g.by),a=t&&dist(u,t)<=p.W.seek?ang(u,t):g.a;s.guard=null;immune(u,.35,'kyo-w',1);this.begin(u,'nue',a,g.event)}else if(T>=g.until-EPS){s.guard=null;this.begin(u,'nue0',g.a,g.event)}}
   if(s.act&&T>=s.act.at-EPS)this.resolve(u);
   if(s.hold&&T>=s.hold.at-EPS)this.blast(u);
   if(s.kai&&T>=s.kai.at-EPS)this.kick75(u);
   if(s.press){if(T-s.press.at>p.Q.buffer+p.Q.gap||core.hardLocked(u))s.press=null;else if(s.chain?.until>T&&T>=s.chain.ready-EPS&&!this.busy(u)&&!(u.castWindup>0)){const q=s.press;s.press=null;this.derive2(u,Number.isFinite(q.x)?q:null)}}
   if(s.chain&&T>s.chain.until)s.chain=null;
   if(s.rise&&T>s.rise.until)s.rise=null;
   if(s.embers&&!(s.emberUntil>T)){s.embers=0;s.lit=false}},
  dangers(v,add,p){const s=S(v);if(s.big)add({key:'kyo-r',cone:p.R.cone,x:v.x,y:v.y,a:s.big.a,len:this.reach(v)})},
  // 缚链者借走大招时：蓄力中可以再按 R 放出；身上的火烧完才归还
  recastR:u=>!!S(u).big,window:u=>S(u).big,
  ult(u){const s=S(u);return!!(s.big||s.blaze>now()||(u.hero!==ID||lent(u))&&s.kfire&&Object.keys(s.kfire).length)}
 };
}});
})();
