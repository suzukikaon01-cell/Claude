/* V21 新英雄「焰织」（原创：以火为契的召唤师，橙红色火焰与金色符纹）。远程法师。
 * 被动 余烬：技能和焰灵的伤害会给敌人叠加灼烧（最多 3 层，3 秒）；每层每秒造成 8+6%AP 魔法伤害。
 * Q 火种弹：射出火种（700 码），命中第一个敌人后在 120 码内炸开，造成魔法伤害并叠 1 层灼烧。
 * W 召唤焰灵：在 600 码内召唤一个焰灵（5 秒），每 0.8 秒向 450 码内最近的敌人吐火，造成魔法伤害并叠灼烧。
 * E 引燃：在 650 码内点燃一片区域（200 码），造成魔法伤害，并引爆敌人身上的灼烧：每层额外造成伤害，被引爆者减速 30%。
 * R 炎域：在 650 码内展开火域（300 码，4 秒），每 0.5 秒造成魔法伤害并叠灼烧，域内敌人减速 20%。 */
(()=>{'use strict';
const ID='emberweaver',C=window.GAME_CONFIG;if(!C||!C.heroes)return;
const P={
 BASE:{hp_base:610,hp_growth:108,mana_base:380,mana_growth:30,ad_base:52,ad_growth:3,armor_base:24,armor_growth:4.9412,mr_base:30,mr_growth:2.1176,as_base:.625,as_ratio:.625,as_growth:.015,move_speed:212,attack_range:340,is_ranged:1,hero_name:'焰织'},
 P:{max_stacks:3,duration:3,tick:.5,dps:8,ap_ratio:.06},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:[50,55,60,65,70],range:700,speed:1300,width:60,radius:120,damage:[70,110,150,190,230],ap_ratio:.6},
 W:{cooldown:[18,17,16,15,14],mana:80,range:600,duration:5,interval:.8,reach:450,damage:[15,25,35,45,55],ap_ratio:.15},
 E:{cooldown:[12,11,10,9,8],mana:[60,65,70,75,80],range:650,radius:200,delay:.35,damage:[50,75,100,125,150],ap_ratio:.35,per_stack:[20,30,40,50,60],per_stack_ap:.1,slow:.3,slow_duration:1.5},
 R:{cooldown:[110,95,80],mana:100,range:650,radius:300,duration:4,interval:.5,damage:[25,40,55],ap_ratio:.1,slow:.2}
};
C.heroParams[ID]=P;
const skill=o=>({maxRank:5,windup:.15,recovery:.1,damageType:'magic',heroOnly:false,...o});
C.heroes[ID]={name:'焰织',title:'以火为契的召唤师',role:'远程法师',tagline:'叠加灼烧 · 召唤焰灵 · 引燃爆发',primaryRole:'MAGE',color:'#ff8a3d',resourceType:'MANA',
 stats:{hp:P.BASE.hp_base,mana:P.BASE.mana_base,attack:P.BASE.ad_base,ap:0,armor:P.BASE.armor_base,mr:P.BASE.mr_base,baseAS:P.BASE.as_base,asRatio:P.BASE.as_ratio,speed:P.BASE.move_speed,range:P.BASE.attack_range,hpRegen:5.5,manaRegen:8,
  growth:{hp:P.BASE.hp_growth,mana:P.BASE.mana_growth,attack:P.BASE.ad_growth,armor:P.BASE.armor_growth,mr:P.BASE.mr_growth,as:P.BASE.as_growth,hpRegen:.55,manaRegen:.8}},
 passive:{name:'余烬',desc:'技能与焰灵造成伤害时为敌人叠加 1 层灼烧（最多 3 层，持续 3 秒，重复叠加会刷新时间）。每层灼烧每秒造成 8+6%AP 魔法伤害。',params:P.P},
 skills:[
  skill({key:'Q',name:'火种弹',icon:'种',target:'direction',range:P.Q.range,width:P.Q.width,cd:P.Q.cooldown,mana:P.Q.mana,damage:P.Q.damage,apRatio:P.Q.ap_ratio,projectileSpeed:P.Q.speed,
   desc:'射出一枚火种（700 码），命中第一个敌人后在 120 码内炸开，造成 70/110/150/190/230+60%AP 魔法伤害并叠 1 层灼烧。'}),
  skill({key:'W',name:'召唤焰灵',icon:'灵',target:'area',range:P.W.range,radius:P.W.reach,cd:P.W.cooldown,mana:P.W.mana,damage:P.W.damage,apRatio:P.W.ap_ratio,
   desc:'在 600 码内召唤一个焰灵，持续 5 秒。焰灵每 0.8 秒向 450 码内最近的敌人吐火，造成 15/25/35/45/55+15%AP 魔法伤害并叠 1 层灼烧（优先攻击敌方英雄）。'}),
  skill({key:'E',name:'引燃',icon:'燃',target:'area',range:P.E.range,radius:P.E.radius,cd:P.E.cooldown,mana:P.E.mana,damage:P.E.damage,apRatio:P.E.ap_ratio,
   desc:'点燃 650 码内的一片区域（200 码），0.35 秒后爆燃：造成 50/75/100/125/150+35%AP 魔法伤害，并引爆敌人身上的灼烧，每层额外造成 20/30/40/50/60+10%AP 魔法伤害；被引爆的敌人减速 30%，持续 1.5 秒。'}),
  skill({key:'R',name:'炎域',icon:'域',target:'area',range:P.R.range,radius:P.R.radius,cd:P.R.cooldown,mana:P.R.mana,damage:P.R.damage,apRatio:P.R.ap_ratio,maxRank:3,windup:.25,
   desc:'在 650 码内展开炎域（300 码），持续 4 秒：每 0.5 秒对域内敌人造成 25/40/55+10%AP 魔法伤害并叠 1 层灼烧，域内敌人减速 20%。'})]};
if(window.ChampionStats)ChampionStats[ID]=C.heroes[ID].stats;
if(window.ChampionAbilities)ChampionAbilities[ID]=C.heroes[ID].skills;
(window.ARAM_HERO_BALANCE??={})[ID]={type:'ranged',damage_dealt_multiplier:.95,damage_taken_multiplier:1.03};

window.installEmberweaver=function(m,env){
 const core=m.core,now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),TAU=Math.PI*2;
 const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1),at=(arr,u,i)=>Array.isArray(arr)?arr[Math.min(arr.length,rk(u,i))-1]:arr;
 const S=u=>u.emberState??={shots:[],sprites:[],ignites:[],zones:[],anim:null,fx:[]};
 const foe=(u,t)=>alive(t)&&t.team!==u.team&&['hero','minion','monster'].includes(t.type)&&!(t.untargetable>0)&&!t.spiritOwner;
 const ccImmune=t=>core.has?.(t,'CC_IMMUNITY')||t.ccImmune>0;
 const fx=(u,f)=>{let s=S(u);s.fx.push({start:now(),...f});if(s.fx.length>80)s.fx.splice(0,s.fx.length-80)};
 const anim=(u,kind)=>{S(u).anim={kind,at:now()}};
 const magic=(u,t,v,e,i,idx)=>m.deal(t,v,u,'magic',{event:e,once:true,hitIndex:idx,abilityId:i});
 // ---- 灼烧（记录在目标身上，按施法者区分） ----
 const burnOf=(u,t)=>(t.emberBurn??={})[u.id];
 function addBurn(u,t){if(!alive(t)||t.team===u.team)return;let b=(t.emberBurn??={})[u.id]??={stacks:0,until:0,next:now()+P.P.tick};b.stacks=Math.min(P.P.max_stacks,(b.until>now()?b.stacks:0)+1);b.until=now()+P.P.duration}
 function burnTick(u){let T=now();for(let t of units()){let b=t.emberBurn?.[u.id];if(!b)continue;if(b.until<=T||!alive(t)){delete t.emberBurn[u.id];continue}if(T>=b.next){b.next+=P.P.tick;m.deal(t,b.stacks*(P.P.dps+P.P.ap_ratio*(u.ap||0))*P.P.tick,u,'magic',{event:null,hitIndex:'ember-burn',abilityId:'passive',dot:true,periodic:true})}}}
 // ---- Q ----
 function stepShot(u,b,dt){let q=P.Q,x0=b.x,y0=b.y;b.x+=Math.cos(b.a)*q.speed*dt;b.y+=Math.sin(b.a)*q.speed*dt;b.travel+=q.speed*dt;let best=null,bd=Infinity;
  for(let t of units()){if(!foe(u,t))continue;let dx=b.x-x0,dy=b.y-y0,L=Math.hypot(dx,dy)||1,along=((t.x-x0)*dx+(t.y-y0)*dy)/L;if(along<0||along>L)continue;if(Math.abs((-(t.x-x0)*dy+(t.y-y0)*dx)/L)>q.width/2+(t.radius||20))continue;if(along<bd){bd=along;best=t}}
  if(best||b.travel>=q.range){let cx=best?best.x:b.x,cy=best?best.y:b.y;b.done=true;fx(u,{kind:'burst',x:cx,y:cy,r:q.radius,life:.4});for(let t of units())if(foe(u,t)&&Math.hypot(t.x-cx,t.y-cy)<=q.radius+(t.radius||0)){if(magic(u,t,at(q.damage,u,0)+q.ap_ratio*(u.ap||0),b.event,0,'q')){core.emit('AbilityHit',u,t,{castId:b.event?.castId,abilityId:0});addBurn(u,t)}}}}
 // ---- W 焰灵 ----
 function stepSprite(u,sp){let T=now(),w=P.W;if(T>=sp.until){sp.done=true;fx(u,{kind:'puff',x:sp.x,y:sp.y,life:.4});return}if(T<sp.next)return;sp.next+=w.interval;
  let pool=units().filter(t=>foe(u,t)&&Math.hypot(t.x-sp.x,t.y-sp.y)<=w.reach+(t.radius||0)).sort((a,b)=>(a.type==='hero'?0:1)-(b.type==='hero'?0:1)||Math.hypot(a.x-sp.x,a.y-sp.y)-Math.hypot(b.x-sp.x,b.y-sp.y));let t=pool[0];if(!t)return;
  sp.shots=(sp.shots||0)+1;fx(u,{kind:'jet',x0:sp.x,y0:sp.y,x1:t.x,y1:t.y,life:.3});if(magic(u,t,at(w.damage,u,1)+w.ap_ratio*(u.ap||0),sp.event,1,'w'+sp.shots)){core.emit('AbilityHit',u,t,{castId:sp.event?.castId,abilityId:1});addBurn(u,t)}}
 // ---- E 引燃 ----
 function detonate(u,g){let e2=P.E;fx(u,{kind:'ignite',x:g.x,y:g.y,r:e2.radius,life:.5});for(let t of units()){if(!foe(u,t)||Math.hypot(t.x-g.x,t.y-g.y)>e2.radius+(t.radius||0))continue;let b=burnOf(u,t),stacks=b&&b.until>now()?b.stacks:0,v=at(e2.damage,u,2)+e2.ap_ratio*(u.ap||0)+stacks*(at(e2.per_stack,u,2)+e2.per_stack_ap*(u.ap||0));
  if(magic(u,t,v,g.event,2,'e')){core.emit('AbilityHit',u,t,{castId:g.event?.castId,abilityId:2});if(stacks>0){delete t.emberBurn[u.id];fx(u,{kind:'pop',x:t.x,y:t.y,n:stacks,life:.5});if(!ccImmune(t))m.slow(t,e2.slow,e2.slow_duration,u)}}}}
 // ---- R 炎域 ----
 function stepZone(u,z){let T=now(),r=P.R;if(T>=z.until){z.done=true;return}for(let t of units())if(foe(u,t)&&Math.hypot(t.x-z.x,t.y-z.y)<=r.radius+(t.radius||0)&&!ccImmune(t))m.slow(t,r.slow,.3,u,null,'ember-zone');
  if(T<z.next)return;z.next+=r.interval;z.ticks=(z.ticks||0)+1;for(let t of units()){if(!foe(u,t)||Math.hypot(t.x-z.x,t.y-z.y)>r.radius+(t.radius||0))continue;if(magic(u,t,at(r.damage,u,3)+r.ap_ratio*(u.ap||0),z.event,3,'r'+z.ticks)){core.emit('AbilityHit',u,t,{castId:z.event?.castId,abilityId:3});addBurn(u,t)}}}

 m.registerBehavior(ID,(u,c,sk,e)=>{let s=S(u),a=c.angle??Math.atan2((c.p?.y??u.y)-u.y,(c.p?.x??u.x+1)-u.x),px=c.p?.x??u.x,py=c.p?.y??u.y;u.angle=a;
  if(c.i===0){anim(u,'q');s.shots.push({x:u.x,y:u.y,a,travel:0,event:e})}
  if(c.i===1){anim(u,'w');s.sprites.push({x:px,y:py,until:now()+P.W.duration,next:now()+.3,event:e});fx(u,{kind:'summon',x:px,y:py,life:.5})}
  if(c.i===2){anim(u,'e');s.ignites.push({x:px,y:py,at:now()+P.E.delay,event:e});fx(u,{kind:'mark',x:px,y:py,r:P.E.radius,life:P.E.delay})}
  if(c.i===3){anim(u,'r');s.zones.push({x:px,y:py,until:now()+P.R.duration,next:now(),event:e,start:now()})}
 },{attackTiming:{windup:.25,recovery:.15}});

 m.heroHooks[ID]={
  tick(u,dt){let s=S(u),T=now();burnTick(u);for(let b of s.shots)stepShot(u,b,dt);s.shots=s.shots.filter(b=>!b.done);for(let sp of s.sprites)stepSprite(u,sp);s.sprites=s.sprites.filter(x=>!x.done);
   for(let g of s.ignites.slice())if(T>=g.at){s.ignites.splice(s.ignites.indexOf(g),1);detonate(u,g)}for(let z of s.zones)stepZone(u,z);s.zones=s.zones.filter(z=>!z.done)},
  reset(u){let s=S(u);s.shots=[];s.sprites=[];s.ignites=[];s.zones=[]},
  describeExtra(u,i){let s=S(u);if(i===1&&s.sprites.length)return '场上有 '+s.sprites.length+' 个焰灵';return ''}
 };
 const FIRE='255,138,61',GOLD='255,214,120',CORE='255,245,220';
 function flame(ctx,x,y,r,T,seed=0){let g=ctx.createRadialGradient?ctx.createRadialGradient(x,y,0,x,y,r):null;if(g){g.addColorStop(0,'rgba('+CORE+',1)');g.addColorStop(.4,'rgba('+GOLD+',.9)');g.addColorStop(1,'rgba('+FIRE+',0)');ctx.fillStyle=g}else ctx.fillStyle='rgba('+FIRE+',.8)';ctx.beginPath();ctx.arc(x,y,r*(.9+.1*Math.sin(T*20+seed)),0,TAU);ctx.fill()}
 function draw(ctx,viewer){let T=now();for(let u of units()){if(u.hero!==ID&&!u.emberState)continue;let s=S(u),seen=!viewer||u.team===viewer.team||env.visibleTo?.(viewer,u)!==false;s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(let z of s.zones){let k=Math.min(1,(T-z.start)/.3),fade=Math.min(1,(z.until-T)/.4);ctx.save();ctx.globalAlpha=.8*fade;let g=ctx.createRadialGradient?ctx.createRadialGradient(z.x,z.y,0,z.x,z.y,P.R.radius):null;if(g){g.addColorStop(0,'rgba('+GOLD+',.25)');g.addColorStop(1,'rgba('+FIRE+',.45)');ctx.fillStyle=g}ctx.beginPath();ctx.arc(z.x,z.y,P.R.radius*k,0,TAU);ctx.fill();ctx.strokeStyle='rgba('+GOLD+',.9)';ctx.lineWidth=3;ctx.setLineDash?.([14,8]);ctx.lineDashOffset=-T*40;ctx.stroke();ctx.setLineDash?.([]);for(let i=0;i<10;i++){let a=i*TAU/10+T*.6,r=P.R.radius*(.3+.6*((i*37)%10)/10);flame(ctx,z.x+Math.cos(a)*r,z.y+Math.sin(a)*r,14,T,i)}ctx.restore()}
  for(let sp of s.sprites){ctx.save();let bob=Math.sin(T*4)*6;flame(ctx,sp.x,sp.y-30+bob,22,T,1);ctx.fillStyle='rgba(60,20,10,.9)';ctx.beginPath();ctx.arc(sp.x-5,sp.y-32+bob,2.5,0,TAU);ctx.arc(sp.x+5,sp.y-32+bob,2.5,0,TAU);ctx.fill();ctx.globalAlpha=.25;ctx.strokeStyle='rgba('+FIRE+',1)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sp.x,sp.y,P.W.reach,0,TAU);ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(sp.x,sp.y,16,7,0,0,TAU);ctx.fill();ctx.restore()}
  for(let b of s.shots){ctx.save();for(let j=1;j<=4;j++){ctx.globalAlpha=.5/j;flame(ctx,b.x-Math.cos(b.a)*12*j,b.y-Math.sin(b.a)*12*j,12-2*j,T,j)}ctx.globalAlpha=1;flame(ctx,b.x,b.y,14,T,0);ctx.restore()}
  for(let f of s.fx){let k=(T-f.start)/f.life;ctx.save();
   if(f.kind==='burst'||f.kind==='ignite'){ctx.globalAlpha=1-k;flame(ctx,f.x,f.y,f.r*(.5+.6*k),T);ctx.strokeStyle='rgba('+GOLD+',.95)';ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(.6+.5*k),0,TAU);ctx.stroke()}
   else if(f.kind==='mark'){ctx.globalAlpha=.4+.5*k;ctx.strokeStyle='rgba('+FIRE+',.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.stroke();ctx.fillStyle='rgba('+FIRE+','+(.15*k)+')';ctx.fill()}
   else if(f.kind==='jet'){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba('+GOLD+',.95)';ctx.lineWidth=6*(1-k)+2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(f.x0,f.y0-30);ctx.lineTo(f.x1,f.y1);ctx.stroke();flame(ctx,f.x1,f.y1,16,T)}
   else if(f.kind==='summon'||f.kind==='puff'){ctx.globalAlpha=1-k;ctx.strokeStyle='rgba('+GOLD+',.9)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,20+40*k,0,TAU);ctx.stroke()}
   else if(f.kind==='pop'){ctx.globalAlpha=1-k;for(let i=0;i<f.n*3;i++){let a=i*TAU/(f.n*3);flame(ctx,f.x+Math.cos(a)*40*k,f.y+Math.sin(a)*40*k-20,8,T,i)}}
   ctx.restore()}}
  // 灼烧层数：敌人头顶的小火苗
  for(let t of units()){let total=0;for(let id in t.emberBurn||{}){let b=t.emberBurn[id];if(b.until>T)total=Math.max(total,b.stacks)}if(!total||!alive(t)||viewer&&t.team!==viewer.team&&env.visibleTo?.(viewer,t)===false)continue;ctx.save();for(let i=0;i<total;i++)flame(ctx,t.x-(total-1)*8+i*16,t.y-(t.radius||22)-46,6,T,i);ctx.restore()}}
 m.emberweaver={state:S,draw};
};
})();
