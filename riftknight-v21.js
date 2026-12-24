/* V21 新英雄「裂穹」（原创：背负重剑的流浪骑士，钢蓝色剑光）。近战战士。
 * 被动 破阵余势：技能命中敌方英雄后 4 秒内，下一次普攻挥出剑气，对前方 200 码扇形内敌人额外造成 60%AD 物理伤害。
 * Q 横斩：向前方 120° 扇形（260 码）挥剑，造成物理伤害；命中英雄减速 30%，持续 1 秒。
 * W 架剑：1.5 秒内受到的伤害降低 40%；结束时以剑震地（200 码），造成物理伤害，伤害随架剑期间承受的伤害提高。
 * E 冲阵：向前冲锋 400 码，带走路径上第一个敌人；冲锋结束时若对方被撞上墙，晕眩 1.25 秒，否则减速 40%。
 * R 断空重劈：0.4 秒后跃向 450 码内的目标点重劈（250 码），造成大量物理伤害并击飞 0.75 秒。 */
(()=>{'use strict';
const ID='riftknight',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const P={
 BASE:{hp_base:700,hp_growth:132,mana_base:0,mana_growth:0,ad_base:66,ad_growth:3.6,armor_base:38,armor_growth:5.1176,mr_base:36,mr_growth:2.4118,as_base:.625,as_ratio:.625,as_growth:.022,move_speed:218,attack_range:125,is_ranged:0,hero_name:'裂穹'},
 P:{window:4,radius:200,ad_ratio:.6,cone:Math.PI*2/3},
 Q:{cooldown:[8,7.5,7,6.5,6],range:260,cone:Math.PI*2/3,damage:[50,80,110,140,170],ad_ratio:1,slow:.3,slow_duration:1},
 W:{cooldown:[16,15,14,13,12],duration:1.5,reduction:.4,radius:200,damage:[50,80,110,140,170],bonus_ad_ratio:.6,absorb_ratio:.35},
 E:{cooldown:[14,13,12,11,10],range:400,dash_time:.4,width:90,damage:[70,110,150,190,230],bonus_ad_ratio:1,wall_stun:1.25,slow:.4,slow_duration:1},
 R:{cooldown:[110,90,70],range:450,radius:250,windup:.4,leap_time:.35,damage:[200,325,450],bonus_ad_ratio:1.5,knockup:.75}
};
C.heroParams[ID]=P;
const skill=o=>({maxRank:5,windup:0,recovery:0,damageType:'physical',heroOnly:false,mana:0,...o});
C.heroes[ID]={name:'裂穹',title:'背负重剑的流浪骑士',role:'近战战士',tagline:'重剑横斩 · 冲阵撞墙 · 跃空重劈',primaryRole:'FIGHTER',color:'#8fb4d8',resourceType:'NONE',
 stats:{hp:P.BASE.hp_base,mana:0,attack:P.BASE.ad_base,ap:0,armor:P.BASE.armor_base,mr:P.BASE.mr_base,baseAS:P.BASE.as_base,asRatio:P.BASE.as_ratio,speed:P.BASE.move_speed,range:P.BASE.attack_range,hpRegen:9,manaRegen:0,
  growth:{hp:P.BASE.hp_growth,mana:0,attack:P.BASE.ad_growth,armor:P.BASE.armor_growth,mr:P.BASE.mr_growth,as:P.BASE.as_growth,hpRegen:.8,manaRegen:0}},
 passive:{name:'破阵余势',desc:'技能命中敌方英雄后 4 秒内，下一次普攻挥出剑气：对前方 200 码扇形内的敌人额外造成 60%AD 物理伤害。',params:P.P},
 skills:[
  skill({key:'Q',name:'横斩',icon:'斩',target:'direction',cone:P.Q.cone,range:P.Q.range,cd:P.Q.cooldown,damage:P.Q.damage,adRatio:P.Q.ad_ratio,
   desc:'向前方 120° 扇形（260 码）横挥重剑，造成 50/80/110/140/170+100%AD 物理伤害；命中的英雄减速 30%，持续 1 秒。'}),
  skill({key:'W',name:'架剑',icon:'架',target:'self',radius:P.W.radius,cd:P.W.cooldown,damage:P.W.damage,bonusAdRatio:P.W.bonus_ad_ratio,
   desc:'横剑格挡 1.5 秒，期间受到的伤害降低 40%（真实伤害除外）。结束时以剑震地（200 码），造成 50/80/110/140/170+60%额外AD 物理伤害，并额外附加架剑期间承受伤害的 35%。'}),
  skill({key:'E',name:'冲阵',icon:'冲',target:'direction',range:P.E.range,width:P.E.width,cd:P.E.cooldown,damage:P.E.damage,bonusAdRatio:P.E.bonus_ad_ratio,
   desc:'持剑向前冲锋 400 码，带走路径上第一个敌人，造成 70/110/150/190/230+100%额外AD 物理伤害。冲锋结束时若对方撞上墙壁，晕眩 1.25 秒；否则减速 40%，持续 1 秒。'}),
  skill({key:'R',name:'断空重劈',icon:'劈',target:'area',range:P.R.range,radius:P.R.radius,cd:P.R.cooldown,damage:P.R.damage,bonusAdRatio:P.R.bonus_ad_ratio,maxRank:3,
   desc:'蓄力 0.4 秒后跃向 450 码内的目标点重劈（250 码），造成 200/325/450+150%额外AD 物理伤害并击飞 0.75 秒。'})]};
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;
(window.ARAM_HERO_BALANCE??={})[ID]={type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};
(C.mobilitySkills??={})[ID]=[2,3];

window.installRiftknight=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),TAU=Math.PI*2;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const S=u=>u.riftState??={charged:0,guard:null,charge:null,leap:null,anim:null,fx:[]};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.spiritOwner;
 const ccImmune=t=>core.has?.(t,'CC_IMMUNITY')||t.ccImmune>0;
 const bonusAD=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0));
 const fx=(u,f)=>{let s=S(u);s.fx.push({start:now(),...f});if(s.fx.length>50)s.fx.splice(0,s.fx.length-50)};
 const anim=(u,kind)=>{S(u).anim={kind,at:now()}};
 const inCone=(u,t,a,r,cone)=>{let d=dist(u,t);if(d>r+(t.radius||20))return false;let da=Math.atan2(t.y-u.y,t.x-u.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<=cone/2||d<(t.radius||20)+20};
 const phys=(u,t,v,e,i,idx)=>m.deal(t,v,u,'physical',{event:e,once:true,hitIndex:idx,abilityId:i});
 const heroHit=(u,t)=>{if(t.type==='hero')S(u).charged=now()+P.P.window};
 function castQ(u,a,e){let q=P.Q;anim(u,'q');fx(u,{kind:'arc',a,r:q.range,cone:q.cone,life:.3});for(let t of units()){if(!foe(u,t)||!inCone(u,t,a,q.range,q.cone))continue;if(phys(u,t,at(q.damage,u,0)+q.ad_ratio*(u.attack||0),e,0,'q')){core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:0});heroHit(u,t);if(t.type==='hero'&&!ccImmune(t))m.slow(t,q.slow,q.slow_duration,u)}}}
 function endGuard(u){let s=S(u),g=s.guard;if(!g)return;s.guard=null;anim(u,'wEnd');let w=P.W,v=at(w.damage,u,1)+w.bonus_ad_ratio*bonusAD(u)+w.absorb_ratio*g.absorbed;fx(u,{kind:'quake',r:w.radius,life:.45});for(let t of units())if(foe(u,t)&&dist(u,t)<=w.radius+(t.radius||0)){if(phys(u,t,v,g.event,1,'w')){core.emit('AbilityHit',u,t,{castId:g.event?.castId,abilityId:1});heroHit(u,t)}}}
 function stepCharge(u){let s=S(u),c=s.charge;if(!c)return;let T=now(),k=Math.min(1,(T-c.start)/P.E.dash_time);
  if(!c.victim){let best=null,bd=Infinity;for(let t of units()){if(!foe(u,t)||t.type==='minion'&&false)continue;let along=(t.x-c.x0)*Math.cos(c.a)+(t.y-c.y0)*Math.sin(c.a),side=Math.abs(-(t.x-c.x0)*Math.sin(c.a)+(t.y-c.y0)*Math.cos(c.a));if(along>=0&&along<=P.E.range*k+30&&side<=P.E.width/2+(t.radius||20)&&along<bd){bd=along;best=t}}
   if(best){c.victim=best;if(phys(u,best,at(P.E.damage,u,2)+P.E.bonus_ad_ratio*bonusAD(u),c.event,2,'e')){core.emit('AbilityHit',u,best,{castId:c.event?.castId,abilityId:2});heroHit(u,best)}}}
  if(c.victim?.untargetable>0)c.victim=null;/* 被推着走的人变成不可选定就脱手 */
  if(c.victim&&alive(c.victim)&&!ccImmune(c.victim)&&c.victim.type!=='tower'){let v=c.victim,gap=(u.radius||22)+(v.radius||22),nx=u.x+Math.cos(c.a)*gap,ny=u.y+Math.sin(c.a)*gap;if(!env.blocked?.(nx,ny,v.radius||22)){v.x=nx;v.y=ny;core.spatial?.update?.(v)}else c.wall=true}
  if(k>=1||!u.displacement){s.charge=null;let v=c.victim;if(v&&alive(v)&&!ccImmune(v)){let ahead={x:v.x+Math.cos(c.a)*((v.radius||22)+18),y:v.y+Math.sin(c.a)*((v.radius||22)+18)};let wall=c.wall||!!env.blocked?.(ahead.x,ahead.y,v.radius||22);
    if(wall){m.control(v,'stun',P.E.wall_stun,u,{abilityId:2});fx(u,{kind:'impact',x:v.x,y:v.y,life:.5,wall:true})}else{m.slow(v,P.E.slow,P.E.slow_duration,u);fx(u,{kind:'impact',x:v.x,y:v.y,life:.35})}}}}
 function landLeap(u){let s=S(u),L=s.leap;s.leap=null;anim(u,'rLand');let r=P.R;fx(u,{kind:'crater',x:L.x,y:L.y,r:r.radius,life:.7});for(let t of units()){if(!foe(u,t)||Math.hypot(t.x-L.x,t.y-L.y)>r.radius+(t.radius||0))continue;if(phys(u,t,at(r.damage,u,3)+r.bonus_ad_ratio*bonusAD(u),L.event,3,'r')){core.emit('AbilityHit',u,t,{castId:L.event?.castId,abilityId:3});heroHit(u,t);if(!ccImmune(t))m.control(t,'airborne',r.knockup,u,{abilityId:3})}}}

 m.registerBehavior(ID,(u,c,sk,e)=>{let s=S(u),a=c.angle??Math.atan2((c.p?.y??u.y)-u.y,(c.p?.x??u.x+1)-u.x);u.angle=a;
  if(c.i===0)castQ(u,a,e);
  if(c.i===1){s.guard={until:now()+P.W.duration,absorbed:0,event:e};anim(u,'w')}
  if(c.i===2){let to={x:u.x+Math.cos(a)*P.E.range,y:u.y+Math.sin(a)*P.E.range};to=core.safePoint?core.safePoint(u,to,22):to;s.charge={start:now(),a,x0:u.x,y0:u.y,victim:null,event:e,wall:false};anim(u,'e');core.startDisplacement(u,to,{type:'DASH',duration:P.E.dash_time,source:u,abilityId:2});fx(u,{kind:'trail',x:u.x,y:u.y,a,life:.5})}
  if(c.i===3){let px=c.p?.x??u.x,py=c.p?.y??u.y;s.leap={x:px,y:py,start:now(),jump:now()+P.R.windup,land:now()+P.R.windup+P.R.leap_time,event:e,jumped:false};anim(u,'r');fx(u,{kind:'mark',x:px,y:py,r:P.R.radius,life:P.R.windup+P.R.leap_time})}
 },{attackTiming:{windup:.25,recovery:.2}});

 m.heroHooks[ID]={
  isMelee:()=>true,
  validate(u,i){let s=S(u);if(s.leap)return false;if(s.charge&&i!==3)return false},
  reduceDamage(t,value,source,type){let s=S(t);if(type!=='true'&&s.guard&&s.guard.until>now()){s.guard.absorbed+=value*P.W.reduction;return value*(1-P.W.reduction)}return value},
  attackHit(u,t,p){let s=S(u);if(s.charged>now()&&t&&t.team!==u.team&&alive(t)){s.charged=0;anim(u,'cleave');let a=Math.atan2(t.y-u.y,t.x-u.x);fx(u,{kind:'arc',a,r:P.P.radius,cone:P.P.cone,life:.25,small:true});for(let v of units())if(foe(u,v)&&inCone(u,v,a,P.P.radius,P.P.cone))m.deal(v,P.P.ad_ratio*(u.attack||0),u,'physical',{event:p?.event,once:true,hitIndex:'rift-p',abilityId:'passive'})}},
  canMove(u){let L=S(u).leap;return !(L&&!L.jumped&&L.jump>now())},
  tick(u,dt){let s=S(u),T=now();if(s.guard&&s.guard.until<=T)endGuard(u);if(s.charge)stepCharge(u);
   if(s.leap){let L=s.leap;if(!L.jumped&&T>=L.jump){L.jumped=true;let to=core.safePoint?core.safePoint(u,{x:L.x,y:L.y},22,{crossWalls:true}):{x:L.x,y:L.y};core.startDisplacement(u,to,{type:'LEAP',duration:P.R.leap_time,source:u,abilityId:3})}if(L.jumped&&T>=L.land)landLeap(u)}},
  interrupt(u){let s=S(u);if(s.leap&&!s.leap.jumped)s.leap=null},
  reset(u){let s=S(u);s.guard=null;s.charge=null;s.leap=null;s.charged=0},
  describeExtra(u,i){let s=S(u);if(i===1&&s.guard)return '已承受 '+Math.round(s.guard.absorbed/P.W.reduction)+' 伤害';return ''}
 };
 const COL='143,180,216',WHITE='235,245,255';
 function draw(ctx,viewer){let T=now();for(let u of units()){if(u.hero!==ID&&!u.riftState)continue;let s=S(u),seen=!viewer||u.team===viewer.team||env.visibleTo?.(viewer,u)!==false;s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(let f of s.fx){let k=(T-f.start)/f.life;ctx.save();ctx.globalAlpha=1-k;
   if(f.kind==='arc'&&seen){ctx.translate(u.x,u.y);ctx.rotate(f.a);let sw=f.cone*Math.min(1,k*3);ctx.strokeStyle='rgba('+COL+',.9)';ctx.lineWidth=f.small?8:16;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,f.r*.85,-f.cone/2,-f.cone/2+sw);ctx.stroke();ctx.strokeStyle='rgba('+WHITE+',1)';ctx.lineWidth=f.small?3:5;ctx.stroke()}
   else if(f.kind==='quake'&&seen){ctx.strokeStyle='rgba('+COL+',.9)';ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.arc(u.x,u.y,f.r*(.3+.8*k),0,TAU);ctx.stroke();for(let i=0;i<8;i++){let a=i*TAU/8;ctx.beginPath();ctx.moveTo(u.x+Math.cos(a)*20,u.y+Math.sin(a)*20);ctx.lineTo(u.x+Math.cos(a)*f.r*k,u.y+Math.sin(a)*f.r*k);ctx.stroke()}}
   else if(f.kind==='trail'){ctx.fillStyle='rgba('+COL+',.35)';for(let j=1;j<=4;j++){ctx.beginPath();ctx.arc(f.x+Math.cos(f.a)*100*j*k,f.y+Math.sin(f.a)*100*j*k,(u.radius||22),0,TAU);ctx.fill()}}
   else if(f.kind==='impact'){ctx.strokeStyle=f.wall?'rgba(255,220,140,.95)':'rgba('+COL+',.9)';ctx.lineWidth=5;for(let i=0;i<10;i++){let a=i*TAU/10;ctx.beginPath();ctx.moveTo(f.x+Math.cos(a)*15,f.y+Math.sin(a)*15);ctx.lineTo(f.x+Math.cos(a)*(30+40*k),f.y+Math.sin(a)*(30+40*k));ctx.stroke()}}
   else if(f.kind==='mark'){ctx.globalAlpha=.4+.5*k;ctx.strokeStyle='rgba('+COL+',.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(f.x,f.y,f.r*k,0,TAU);ctx.stroke()}
   else if(f.kind==='crater'){ctx.fillStyle='rgba('+WHITE+','+(.5*(1-k))+')';ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.4+.6*k),0,TAU);ctx.fill();ctx.strokeStyle='rgba('+COL+',1)';ctx.lineWidth=8*(1-k)+2;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.5+.6*k),0,TAU);ctx.stroke();ctx.strokeStyle='rgba(40,50,60,.8)';ctx.lineWidth=4;for(let i=0;i<7;i++){let a=i*TAU/7+.3;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(a)*f.r*.8,f.y+Math.sin(a)*f.r*.8);ctx.stroke()}}
   ctx.restore()}
  if(seen&&s.guard&&s.guard.until>T){ctx.save();ctx.translate(u.x,u.y);ctx.rotate(u.angle||0);ctx.strokeStyle='rgba('+COL+','+(.6+.3*Math.sin(T*12))+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,(u.radius||22)+14,-1.1,1.1);ctx.stroke();ctx.restore()}
  if(seen&&s.charged>T){ctx.save();ctx.strokeStyle='rgba('+COL+',.7)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||22)+8,T*4,T*4+1.5);ctx.stroke();ctx.restore()}}}
 m.riftknight={state:S,draw};
};
})();
