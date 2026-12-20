/* V21 新英雄「缚链者 · 维克」（近战法术战士，原创角色：挣脱青铜枷锁的流放者，青绿色灵魂锁链）。
 * 被动 枷锁余震：每次施放技能后，下一次普攻（4 秒内）挥动锁链横扫，对目标造成额外魔法伤害，并对其周围 200 码敌人造成 60% 伤害。
 * Q 交叉链鞭：向目标点（最远 650 码）甩出两条锁链，在目标点交叉，沿途造成魔法伤害；0.4 秒后在交点处炸开（180 码），造成更高魔法伤害并减速。
 * W 汲魂一击：以锁链抽击 400 码内的敌人，造成魔法伤害并回复生命；自身已损失生命越多，回复越多（最高 2 倍）。
 * E 挣断枷锁：向指定方向冲刺 300 码；3 秒内可再次施放，向前抛出锁链（800 码），命中第一个敌人造成魔法伤害、眩晕 0.5 秒，并把自己拉到其身边。
 * R 断魂枷锁：锁住 650 码内一名敌方英雄 2 秒，结束时造成大量魔法伤害并沉默 1 秒；若目标挣脱到 900 码外，锁链提前崩断，改为造成同等伤害并眩晕 1 秒。 */
(()=>{'use strict';
const ID='chainbreaker',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const P={
 BASE:{hp_base:650,hp_growth:120,mana_base:400,mana_growth:60,ad_base:61,ad_growth:3.1,armor_base:30,armor_growth:4.6,mr_base:32,mr_growth:2.05,as_base:.645,as_ratio:.645,as_growth:.02,move_speed:217,attack_range:175,is_ranged:0,hero_name:'缚链者'},
 P:{window:4,damage:[20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,105],ap_ratio:.4,splash_radius:200,splash_ratio:.6},
 Q:{cooldown:[9,8,7,6,5],mana:[55,60,65,70,75],range:650,width:70,spread:120,damage:[40,60,80,100,120],ap_ratio:.4,delay:.4,radius:180,blast:[60,105,150,195,240],blast_ap:.6,slow:.3,slow_duration:1.5},
 W:{cooldown:[13,11.5,10,8.5,7],mana:[60,65,70,75,80],range:400,damage:[65,100,135,170,205],ap_ratio:.7,heal:[30,45,60,75,90],heal_ap:.45,max_heal_mult:2},
 E:{cooldown:[16,14.5,13,11.5,10],mana:[65,70,75,80,85],dash:300,dash_time:.18,recast:3,range:800,speed:1800,width:60,damage:[60,100,140,180,220],ap_ratio:1,stun:.5,pull_time:.25},
 R:{cooldown:[120,95,70],mana:[100,100,100],range:650,duration:2,break_range:900,damage:[150,250,350],ap_ratio:.75,silence:1,stun:1}
};
C.heroParams[ID]=P;
const skill=o=>({maxRank:5,windup:0,recovery:0,damageType:'magic',heroOnly:false,...o});
C.heroes[ID]={name:'缚链者',title:'挣脱枷锁的流放者',role:'近战法术战士',tagline:'锁链牵制 · 汲魂续航 · 拉扯控制',primaryRole:'FIGHTER',secondaryRole:'MAGE',color:'#3fd1b0',resourceType:'MANA',
 stats:{hp:P.BASE.hp_base,mana:P.BASE.mana_base,attack:P.BASE.ad_base,ap:0,armor:P.BASE.armor_base,mr:P.BASE.mr_base,baseAS:P.BASE.as_base,asRatio:P.BASE.as_ratio,speed:P.BASE.move_speed,range:P.BASE.attack_range,hpRegen:8,manaRegen:8,
  growth:{hp:P.BASE.hp_growth,mana:P.BASE.mana_growth,attack:P.BASE.ad_growth,armor:P.BASE.armor_growth,mr:P.BASE.mr_growth,as:P.BASE.as_growth,hpRegen:.7,manaRegen:.6}},
 passive:{name:'枷锁余震',desc:'每次施放技能后，4 秒内下一次普攻挥动锁链横扫：对目标额外造成 20～105（随等级）+40%AP 魔法伤害，并对其周围 200 码内其他敌人造成 60% 的伤害。',params:P.P},
 skills:[
  skill({key:'Q',name:'交叉链鞭',icon:'鞭',target:'direction',range:P.Q.range,width:P.Q.width,cd:P.Q.cooldown,mana:P.Q.mana,damage:P.Q.damage,apRatio:P.Q.ap_ratio,
   desc:'向目标点（最远 650 码）甩出两条锁链并在该点交叉，沿途敌人受到 40/60/80/100/120+40%AP 魔法伤害；0.4 秒后锁链在交点处炸开（180 码），造成 60/105/150/195/240+60%AP 魔法伤害并减速 30%，持续 1.5 秒。'}),
  skill({key:'W',name:'汲魂一击',icon:'汲',target:'unit',range:P.W.range,cd:P.W.cooldown,mana:P.W.mana,damage:P.W.damage,apRatio:P.W.ap_ratio,heroOnly:false,
   desc:'以锁链抽击 400 码内的一名敌人，造成 65/100/135/170/205+70%AP 魔法伤害，并回复 30/45/60/75/90+45%AP 生命；自身已损失生命越多，回复越多（最多 2 倍）。'}),
  skill({key:'E',name:'挣断枷锁',icon:'挣',target:'direction',range:P.E.dash,cd:P.E.cooldown,mana:P.E.mana,damage:P.E.damage,apRatio:P.E.ap_ratio,
   desc:'向指定方向冲刺 300 码。3 秒内可再次施放：向前抛出锁链（800 码），命中第一个敌人造成 60/100/140/180/220+100%AP 魔法伤害并眩晕 0.5 秒，同时把自己拉到其身边。'}),
  skill({key:'R',name:'断魂枷锁',icon:'锁',target:'unit',heroOnly:true,range:P.R.range,cd:P.R.cooldown,mana:P.R.mana,damage:P.R.damage,apRatio:P.R.ap_ratio,maxRank:3,
   desc:'锁住 650 码内的一名敌方英雄 2 秒。结束时造成 150/250/350+75%AP 魔法伤害并沉默 1 秒；若目标挣脱到 900 码外，锁链提前崩断，改为造成同等伤害并眩晕 1 秒。'})]};
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;
(window.ARAM_HERO_BALANCE??={})[ID]={type:'fighter',damage_dealt_multiplier:1,damage_taken_multiplier:1};

window.installChainbreaker=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),TAU=Math.PI*2;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const S=u=>u.chainState??={charged:0,q:[],eRecast:0,eChain:null,pull:null,r:null,fx:[]};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.spiritOwner;
 const ccImmune=t=>core.has?.(t,'CC_IMMUNITY')||t.ccImmune>0;
 const anim=(u,kind,extra)=>{S(u).anim={kind,at:now(),...extra}};
 const fx=(u,f)=>{let s=S(u);s.fx.push({start:now(),...f});if(s.fx.length>60)s.fx.splice(0,s.fx.length-60)};
 const segHit=(u,x0,y0,x1,y1,w,t)=>{let dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,along=((t.x-x0)*dx+(t.y-y0)*dy)/L;if(along<0||along>L)return false;return Math.abs((-(t.x-x0)*dy+(t.y-y0)*dx)/L)<=w/2+(t.radius||20)};
 const magic=(u,t,v,e,i,idx)=>m.deal(t,v,u,'magic',{event:e,once:true,hitIndex:idx,abilityId:i});
 function castQ(u,a,e,d){let q=P.Q,r=Math.max(200,Math.min(q.range,d??q.range)),tx=u.x+Math.cos(a)*r,ty=u.y+Math.sin(a)*r,nx=-Math.sin(a)*q.spread,ny=Math.cos(a)*q.spread,ext=.3,ends=[[u.x+nx,u.y+ny,tx+(tx-u.x-nx)*ext,ty+(ty-u.y-ny)*ext],[u.x-nx,u.y-ny,tx+(tx-u.x+nx)*ext,ty+(ty-u.y+ny)*ext]],hit=new Set;
  for(let [x0,y0,x1,y1] of ends){fx(u,{kind:'lash',x0,y0,x1,y1,life:.35});for(let t of units())if(foe(u,t)&&!hit.has(t.id)&&segHit(u,x0,y0,x1,y1,q.width,t)){hit.add(t.id);if(magic(u,t,at(q.damage,u,0)+q.ap_ratio*(u.ap||0),e,0,'q-lash'))core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:0})}}
  let cx=tx,cy=ty;S(u).q.push({x:cx,y:cy,at:now()+q.delay,event:e});fx(u,{kind:'mark',x:cx,y:cy,r:q.radius,life:q.delay})}
 function blastQ(u,b){let q=P.Q;fx(u,{kind:'blast',x:b.x,y:b.y,r:q.radius,life:.45});for(let t of units()){if(!foe(u,t)||dist(t,b)>q.radius+(t.radius||0))continue;if(magic(u,t,at(q.blast,u,0)+q.blast_ap*(u.ap||0),b.event,0,'q-blast')){core.emit('AbilityHit',u,t,{castId:b.event?.castId,abilityId:0});if(!ccImmune(t))m.slow(t,q.slow,q.slow_duration,u)}}}
 function castW(u,t,e){let w=P.W;if(!foe(u,t)||dist(u,t)>w.range+(t.radius||0)+20)return false;u.angle=Math.atan2(t.y-u.y,t.x-u.x);fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:t.x,y1:t.y,life:.3,thick:true});
  if(magic(u,t,at(w.damage,u,1)+w.ap_ratio*(u.ap||0),e,1,'w')){core.emit('AbilityHit',u,t,{castId:e?.castId,abilityId:1});let miss=1-Math.max(0,u.hp)/Math.max(1,u.maxHp),mult=1+(w.max_heal_mult-1)*Math.min(1,miss/.6);m.heal?.(u,(at(w.heal,u,1)+w.heal_ap*(u.ap||0))*mult,u,{event:e,abilityId:1});fx(u,{kind:'drain',x:t.x,y:t.y,life:.5})}return true}
 function throwE(u,a,e){let s=S(u),q=P.E;s.eRecast=0;u.angle=a;anim(u,'e2');s.eChain={x:u.x,y:u.y,a,travel:0,event:e};fx(u,{kind:'throw',x:u.x,y:u.y,life:.15})}
 function stepEChain(u,dt){let s=S(u),c=s.eChain,q=P.E;if(!c)return;let step=q.speed*dt,x0=c.x+Math.cos(c.a)*c.travel,y0=c.y+Math.sin(c.a)*c.travel;c.travel=Math.min(q.range,c.travel+step);let x1=c.x+Math.cos(c.a)*c.travel,y1=c.y+Math.sin(c.a)*c.travel;
  let best=null,bd=Infinity;for(let t of units()){if(!foe(u,t)||!segHit(u,x0,y0,x1,y1,q.width,t))continue;let d=Math.hypot(t.x-c.x,t.y-c.y);if(d<bd){bd=d;best=t}}
  if(best){s.eChain=null;if(magic(u,best,at(q.damage,u,2)+q.ap_ratio*(u.ap||0),c.event,2,'e')){core.emit('AbilityHit',u,best,{castId:c.event?.castId,abilityId:2});if(!ccImmune(best))m.control(best,'stun',q.stun,u,{abilityId:2})}
   anim(u,'e2pull');u.angle=Math.atan2(best.y-u.y,best.x-u.x);let back=Math.atan2(u.y-best.y,u.x-best.x),to={x:best.x+Math.cos(back)*((best.radius||22)+(u.radius||22)),y:best.y+Math.sin(back)*((best.radius||22)+(u.radius||22))};core.startDisplacement(u,to,{type:'DASH',duration:q.pull_time,source:u,abilityId:2});fx(u,{kind:'lash',x0:u.x,y0:u.y,x1:best.x,y1:best.y,life:q.pull_time+.1,thick:true});return}
  fx(u,{kind:'chainHead',x:x1,y:y1,life:.06});if(c.travel>=q.range)s.eChain=null}
 function castR(u,t,e){let r=P.R;if(!alive(t)||t.type!=='hero'||t.team===u.team||dist(u,t)>r.range+(t.radius||0)+20)return false;S(u).r={t,start:now(),until:now()+r.duration,event:e};return true}
 function finishR(u,broke){let s=S(u),R=s.r;if(!R)return;s.r=null;anim(u,broke?'rSnap':'rSlam');let t=R.t,r=P.R;if(!alive(t))return;fx(u,{kind:broke?'snap':'shatter',x:t.x,y:t.y,x0:u.x,y0:u.y,life:.6});
  if(magic(u,t,at(r.damage,u,3)+r.ap_ratio*(u.ap||0),R.event,3,'r')){core.emit('AbilityHit',u,t,{castId:R.event?.castId,abilityId:3});if(!ccImmune(t))m.control(t,broke?'stun':'silence',broke?r.stun:r.silence,u,{abilityId:3})}}

 m.registerBehavior(ID,(u,c,sk,e)=>{let s=S(u),a=c.angle??Math.atan2((c.p?.y??u.y)-u.y,(c.p?.x??u.x+1)-u.x);s.charged=now()+P.P.window;
  if(c.i===0){u.angle=a;anim(u,'q');castQ(u,a,e,c.p?.x!=null?Math.hypot(c.p.x-u.x,c.p.y-u.y):undefined)}
  if(c.i===1){let t=c.p?.target||c.p;if(castW(u,t,e))anim(u,'w')}
  if(c.i===2){let to={x:u.x+Math.cos(a)*P.E.dash,y:u.y+Math.sin(a)*P.E.dash};to=core.safePoint?core.safePoint(u,to,22):to;anim(u,'e');core.startDisplacement(u,to,{type:'DASH',duration:P.E.dash_time,source:u,abilityId:2});s.eRecast=now()+P.E.recast;s.eRecastAngle=a;s.eEvent=e;fx(u,{kind:'dash',x:u.x,y:u.y,a,life:.3})}
  if(c.i===3){let t=c.p?.target||c.p;if(castR(u,t,e))anim(u,'r')}
 },{attackTiming:{windup:.22,recovery:.18}});

 m.heroHooks[ID]={
  // E 二段：冷却中且处于再施放窗口时，按方向甩出锁链
  recast(u,i,p){let s=S(u);if(i===2&&s.eRecast>now()){let a=p&&p.x!=null?Math.atan2(p.y-u.y,p.x-u.x):(s.eRecastAngle??u.angle??0);throwE(u,a,s.eEvent);return true}return undefined},
  attackHit(u,t,p){let s=S(u);if(s.charged>now()&&t&&t.team!==u.team&&alive(t)){s.charged=0;anim(u,'sweep');let lv=Math.max(1,Math.min(18,u.level||1)),v=P.P.damage[lv-1]+P.P.ap_ratio*(u.ap||0);m.deal(t,v,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p',itemEffect:false,abilityId:'passive'});fx(u,{kind:'sweep',x:u.x,y:u.y,life:.3});
   for(let v2 of units())if(v2!==t&&foe(u,v2)&&dist(v2,t)<=P.P.splash_radius)m.deal(v2,v*P.P.splash_ratio,u,'magic',{event:p?.event,once:true,hitIndex:'chain-p-splash',abilityId:'passive'})}},
  tick(u,dt){let s=S(u),T=now();for(let b of s.q.slice())if(T+1e-9>=b.at){s.q.splice(s.q.indexOf(b),1);blastQ(u,b)}
   if(s.eChain)stepEChain(u,dt);
   if(s.r){let R=s.r;if(alive(R.t))u.angle=Math.atan2(R.t.y-u.y,R.t.x-u.x);if(!alive(R.t)||!alive(u)){s.r=null}else if(dist(u,R.t)>P.R.break_range)finishR(u,true);else if(T>=R.until)finishR(u,false)}},
  interrupt(u){let s=S(u);s.eChain=null},
  reset(u){let s=S(u);s.q=[];s.eRecast=0;s.eChain=null;s.r=null;s.charged=0},
  describeExtra(u,i){let s=S(u);if(i===2&&s.eRecast>now())return '可再次施放：甩出锁链（剩余 '+(s.eRecast-now()).toFixed(1)+' 秒）。';if(i===3&&s.r)return '锁链剩余 '+Math.max(0,s.r.until-now()).toFixed(1)+' 秒。';return ''}
 };
 // 允许 E 在冷却中再次施放（与闪光等英雄的二段技能一致，由 recast 钩子处理）
 const COL='63,209,176',BRONZE='205,150,80';
 function chainLine(ctx,x0,y0,x1,y1,w,a){let L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(L/18)),ang=Math.atan2(y1-y0,x1-x0);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba('+COL+',.35)';ctx.lineWidth=w*3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
  for(let i=0;i<n;i++){let k=i/n,x=x0+(x1-x0)*k,y=y0+(y1-y0)*k;ctx.save();ctx.translate(x,y);ctx.rotate(ang+(i%2?Math.PI/2:0));ctx.strokeStyle=i%2?'rgba('+BRONZE+',1)':'rgba(190,255,235,1)';ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(0,0,8,i%2?3:4.5,0,0,TAU);ctx.stroke();ctx.restore()}ctx.restore()}
 function draw(ctx,viewer){let T=now();for(let u of units()){if(u.hero!==ID)continue;let s=S(u),seen=!viewer||u.team===viewer.team||env.visibleTo?.(viewer,u)!==false;s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(let f of s.fx){let k=(T-f.start)/f.life;ctx.save();
   if(f.kind==='lash')chainLine(ctx,f.x0,f.y0,f.x1,f.y1,f.thick?3.5:2.5,1-k*k);
   else if(f.kind==='mark'){ctx.strokeStyle='rgba('+COL+','+(.4+.5*k)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.2-.2*k),0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(f.x,f.y,f.r*k,0,TAU);ctx.stroke()}
   else if(f.kind==='blast'){ctx.globalAlpha=1-k;ctx.fillStyle='rgba('+COL+',.35)';ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.5+.5*k),0,TAU);ctx.fill();ctx.strokeStyle='rgba(200,255,240,.95)';ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.6+.5*k),0,TAU);ctx.stroke();for(let i=0;i<8;i++){let a=i*TAU/8;chainLine(ctx,f.x,f.y,f.x+Math.cos(a)*f.r*k,f.y+Math.sin(a)*f.r*k,2,1-k)}}
   else if(f.kind==='drain'&&seen){ctx.globalAlpha=1-k;let x=f.x+(u.x-f.x)*k,y=f.y+(u.y-f.y)*k;ctx.fillStyle='rgba(120,255,200,.9)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+Math.sin(T*20+i)*10,y+Math.cos(T*17+i)*10,4,0,TAU);ctx.fill()}}
   else if(f.kind==='dash'&&seen){ctx.globalAlpha=(1-k)*.5;ctx.fillStyle='rgba('+COL+',1)';for(let j=1;j<=3;j++){ctx.beginPath();ctx.arc(f.x+Math.cos(f.a)*100*j*k,f.y+Math.sin(f.a)*100*j*k,(u.radius||22)*.8,0,TAU);ctx.fill()}}
   else if(f.kind==='sweep'&&seen){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba('+COL+',1)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(u.x,u.y,P.P.splash_radius*.7,(u.angle||0)-1.6+3.2*k-1,(u.angle||0)-1.6+3.2*k);ctx.stroke()}
   else if(f.kind==='shatter'||f.kind==='snap'){ctx.globalAlpha=1-k;ctx.fillStyle=f.kind==='snap'?'rgba(255,150,80,.5)':'rgba('+COL+',.5)';ctx.beginPath();ctx.arc(f.x,f.y,40+60*k,0,TAU);ctx.fill();for(let i=0;i<10;i++){let a=i*TAU/10;ctx.fillStyle='rgba('+BRONZE+',1)';ctx.fillRect(f.x+Math.cos(a)*70*k-3,f.y+Math.sin(a)*70*k-3,6,6)}}
   ctx.restore()}
  if(s.eChain){let c=s.eChain;chainLine(ctx,u.x,u.y,c.x+Math.cos(c.a)*c.travel,c.y+Math.sin(c.a)*c.travel,3,1)}
  if(s.r&&alive(s.r.t)){let t=s.r.t,k=(T-s.r.start)/P.R.duration,strain=Math.min(1,dist(u,t)/P.R.break_range);chainLine(ctx,u.x,u.y,t.x,t.y,3+2*strain,1);ctx.save();ctx.strokeStyle='rgba('+(strain>.8?'255,120,80':COL)+',.9)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+14,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,k));ctx.stroke();ctx.restore()}
  if(seen&&alive(u)&&s.charged>T){ctx.save();ctx.strokeStyle='rgba('+COL+','+(.5+.3*Math.sin(T*10))+')';ctx.lineWidth=2.5;for(let i=0;i<3;i++){let a=T*3+i*TAU/3;ctx.beginPath();ctx.arc(u.x,u.y,(u.radius||22)+10,a,a+1.2);ctx.stroke()}ctx.restore()}}}
 m.chainbreaker={state:S,draw};
};
// 推荐出装：法术战士路线
(window.HERO_DEFAULT_BUILDS??={})[ID]=['liandry','riftmaker','zhonya','SPIRIT_VISAGE','void','B_3020'];
})();
