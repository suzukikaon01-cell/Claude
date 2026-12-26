/* 拳皇英雄包：大蛇（远程法师）。写法同 plant-heroes-v28.js，由 heroes-v22.js 接入引擎，必须排在它前面。
 * 招式取自《拳皇97》里大蛇的打法，数值按本作法师档位自拟：
 *   Q 祓     对应原作 Harae：身前推出一道多段的白光。
 *   W 糺     对应原作 Tadasu + Utsushi Iwai：身前裂隙先震开近身的敌人，再吞掉飞来的弹道，朝出手的人射回紫焰。
 *   E 火阑降 对应原作 Ho no Susori：隔空升起光柱。白光穿过光柱会共鸣。
 *   R 混·大神 对应原作 Marokare（全屏白光）+ Oomiwa（把人拖到身前掏出魂魄），合成一个引导大招。
 *   被动 裂魂 是自拟的，把四个技能串起来：攒三道直接碎裂，或者留着让大神掏魂更疼。
 * 造型、图标、台词都是本作自己画的、自己写的。技能距离 = 端游尺度 × 0.55，普攻距离由框架换算。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),ID='orochi',rad=d=>d*Math.PI/180;
const DEF={
orochi:{name:'大蛇',title:'归无之神',role:'远程法师',kind:'MAGE',res:'MANA',color:'#cfe4ff',tag:'白光多段 · 吞弹反击 · 拖拽掏魂',ranged:true,hit:'magic',magic:true,
 stats:[585,99,440,38,53,3.1,22,4.2,30,1.1,.658,.0136,5.5,.55,8,.8,214,0],attack:[550,.19,1700],
 P:{max:3,duration:6,damage:[30,170],ap_ratio:.3,slow:.3,slow_duration:1.5},
 Q:{cooldown:[6,5.6,5.2,4.8,4.4],mana:[45,50,55,60,65],range:k(1050),width:k(125),speed:k(1900),pulses:3,gap:.11,damage:[27,42,57,72,87],ap_ratio:.24},
 W:{cooldown:[16,15,14,13,12],mana:70,range:k(700),reach:k(330),arc:rad(130),damage:[55,90,125,160,195],ap_ratio:.45,slow:.4,slow_duration:1.5,duration:1.5,half_width:74,offset:46,bolts:3,delay:.15,bolt_damage:[40,60,80,100,120],bolt_ap_ratio:.22,bolt_speed:k(2200),bolt_width:k(90)},
 E:{cooldown:[13,12,11,10,9],mana:[65,70,75,80,85],range:k(1050),radius:k(185),delay:.5,damage:[75,120,165,210,255],ap_ratio:.6,airborne:.7,stay:2.5,echo_radius:k(300),echo:[35,55,75,95,115],echo_ap_ratio:.25},
 R:{cooldown:[110,95,80],mana:100,radius:k(1000),duration:2,waves:5,damage:[35,55,75],ap_ratio:.12,pull:135,near:62,guard:.25,early:.8,grip:k(400),grip_damage:[130,210,290],grip_ap_ratio:.5,mark_bonus:.2,stun:.6},
 passive:['裂魂','技能在敌方英雄身上留下裂魂，满三道就会碎裂。'],
 skills:[['祓','祓','direction',{range:'range',width:'width',windup:.25}],['糺','糺','direction',{range:'range',width:'bolt_width',windup:.15}],['火阑降','柱','area',{range:'range',radius:'radius',windup:.25}],['混·大神','神','self',{radius:'radius',windup:.35}]],dashes:[]}
};
(window.HERO_PACKS_V22??=[]).push({id:'kof-orochi',def:DEF,kits(K){
 const {m,env,C,core,now,units,shots,EPS,HERO,alive,dist,ang,wrap,polar,at,lvl,S,foe,foes,hero,power,fx,anim,strike,extra,once,zone,drop,proj}=K;
 // 借来的大招要读大蛇自己的数值，所以不用施法者的参数表
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u),locked=u=>core.hardLocked(u)||u.silence>0;
 const front=(u,p,a,arc)=>Math.abs(wrap(ang(u,p)-a))<=arc/2;
 const H=HERO[ID]={
  keep:['zones'],// 阵亡后已经升起的光柱照常走完
  own:u=>u.hero===ID&&!lent(u),
  busy:u=>!!u.v22State?.rite,castable:()=>false,
  // ───── 被动：裂魂 ─────
  // 头像旁的小字：身上裂得最碎的那个敌人有几道印
  badge(u){let n=0;for(const q of Object.values(u.v22State?.marks||{}))if(q.until>now())n=Math.max(n,q.n);return n+'/'+PP().P.max},
  marks:(u,t)=>{const q=u.v22State?.marks?.[t.id];return q&&q.until>now()?q.n:0},
  // 画面用：身上记着裂魂的大蛇，每一步只找一次
  wielders(){const T=now();if(this._at!==T){this._at=T;this._list=units().filter(u=>u.type==='hero'&&u.hero===ID&&u.v22State?.marks&&Object.keys(u.v22State.marks).length)}return this._list},
  // 每次施放对同一个英雄最多留一道；大招不留印，只让已有的印记不消失
  landed(u,t,i,e){if(!hero(t)||t.clone||!this.own(u))return;const s=S(u),p=PP().P,T=now(),list=s.marks??={},n=this.marks(u,t);
   if(i===3){if(n)list[t.id].until=T+p.duration;return}
   if(!e||!once(e,'soul',t))return;
   if(n+1<p.max){list[t.id]={n:n+1,until:T+p.duration};return}
   delete list[t.id];if(extra(u,t,lvl(u,p.damage)+p.ap_ratio*(u.ap||0),'magic','soul',e)){m.slow(t,p.slow,p.slow_duration,u,null,'orochi-soul:'+u.id);fx(u,{kind:'shatter',x:t.x,y:t.y,life:.55});core.emit('SoulShattered',u,t,{})}},
  // ───── Q 祓：三道白光沿同一方向先后推出 ─────
  pulse(u,q){const p=PP().Q,c=Math.cos(q.a),n=Math.sin(q.a);proj(u,{x:u.x+c*20,y:u.y+n*20,dx:c,dy:n,index:0,event:q.event,v22:'harae',n:q.k,value:power(u,0,p),speed:p.speed,radius:p.width/2,pierce:true,maxRange:p.range-20,color:'#dcecff'});if(q.k)m.sfx?.(u,'pulse')},
  pulses(u){const s=S(u),q=s.harae,p=PP().Q;if(!q)return;if(!alive(u)){s.harae=null;return}while(q.k<p.pulses&&now()>=q.at+q.k*p.gap-EPS){this.pulse(u,q);q.k++}if(q.k>=p.pulses)s.harae=null},
  // ───── W 糺：裂隙 ─────
  rift:u=>{const g=u.v22State?.rift;return g&&alive(u)&&g.until>now()&&!lent(u)?g:null},
  blast(u,g){const w=PP().W;fx(u,{kind:'riftburst',x:u.x,y:u.y,a:g.a,r:w.reach,arc:w.arc,life:.4});for(const t of foes(u,u,w.reach)){if(!front(u,t,g.a,w.arc)&&dist(u,t)>(t.radius||20)+22)continue;if(strike(u,t,power(u,1,w),1,g.event,'blast'))m.slow(t,w.slow,w.slow_duration,u)}},
  // 裂隙是身前的一段直线，跟着大蛇走、朝向不变；只吞迎面飞来的弹道，从背后来的挡不住
  swallows(u,p,a,b){const g=this.rift(u);if(!g)return false;const w=PP().W,c=Math.cos(g.a),n=Math.sin(g.a),loc=v=>({x:(v.x-u.x)*c+(v.y-u.y)*n,y:-(v.x-u.x)*n+(v.y-u.y)*c}),A=loc(a),B=loc(b),r=(p.radius||0)*.5,edge=w.offset+Math.max(r,p.radius||0);
   if(A.x<=B.x||A.x<w.offset-6||B.x>edge)return false;const f=Math.min(1,Math.max(0,(A.x-w.offset)/(A.x-B.x))),y=A.y+(B.y-A.y)*f;if(Math.abs(y)>w.half_width+r)return false;
   const x=u.x+w.offset*c-y*n,q=u.y+w.offset*n+y*c;fx(u,{kind:'swallow',x,y:q,a:g.a,life:.35});g.fed=now();const src=p.source;
   if(g.shots<w.bolts&&src&&src!==u){g.shots++;(S(u).echo??=[]).push({at:now()+w.delay,x,y:q,t:src,a:Math.atan2(src.y-q,src.x-x),n:g.shots,event:g.event})}return true},
  retaliate(u){const s=S(u),w=PP().W,T=now();if(!s.echo?.length)return;if(!alive(u)){s.echo=[];return}for(const q of s.echo){if(T<q.at-EPS)continue;q.done=true;const a=alive(q.t)&&env.canTarget(u,q.t)?Math.atan2(q.t.y-q.y,q.t.x-q.x):q.a;m.sfx?.(u,'bolt');proj(u,{x:q.x,y:q.y,dx:Math.cos(a),dy:Math.sin(a),index:1,event:q.event,v22:'violet',n:q.n,value:at(w.bolt_damage,u,1)+w.bolt_ap_ratio*(u.ap||0),speed:w.bolt_speed,radius:w.bolt_width/2,maxRange:w.range,color:'#b07cff'})}s.echo=s.echo.filter(q=>!q.done)},
  // ───── E 火阑降：光柱 ─────
  pillars(u){const p=PP().E,T=now();for(const z of u.v22State?.zones||[]){if(z.kind!=='pillar'||z.done)continue;if(!z.up&&T>=z.at-EPS){z.up=true;fx(u,{kind:'pillar',x:z.x,y:z.y,r:z.r,life:.6});for(const t of foes(u,z,p.radius))if(strike(u,t,power(u,2,p),2,z.event,'pillar')&&!t.epic)m.control(t,'airborne',p.airborne,u,{abilityId:2,castId:z.event.castId})}
    if(T>=z.until-EPS){drop(z);continue}
    // 祓的白光穿过光柱：每根光柱共鸣一次
    if(z.up&&!z.rung)for(const q of shots()){if(q.source!==u||q.v22!=='harae'||!(q.life>0)||dist(q,z)>z.r*.55+(q.radius||0))continue;z.rung=true;fx(u,{kind:'ring',x:z.x,y:z.y,r:p.echo_radius,life:.5});for(const t of foes(u,z,p.echo_radius))strike(u,t,at(p.echo,u,2)+p.echo_ap_ratio*(u.ap||0),2,z.event,'echo');break}}},
  // ───── R 混·大神 ─────
  rite(u,dt){const s=S(u),g=s.rite,r=PP().R,T=now();if(!g)return;if(!alive(u)||locked(u))return this.breakRite(u);
   this.drag(u,dt);
   while(g.k<r.waves&&T>=g.start+(g.k+1)*r.duration/r.waves-EPS){g.k++;fx(u,{kind:'marokare',x:u.x,y:u.y,r:r.radius,n:g.k,life:.55});for(const t of foes(u,u,r.radius))strike(u,t,power(u,3,r),3,g.event,'wave'+g.k)}
   if(g.k>=r.waves)this.grip(u)},
  // 拖拽按距离推进：目标仍能走动和位移，只是会被拽回来
  drag(u,dt){const r=PP().R;for(const t of foes(u,u,r.radius)){if(!hero(t)||m.temporal?.isFrozen?.(t)||t.displacement||t.ccImmune>0||core.has(t,'CC_IMMUNITY'))continue;const d=dist(u,t),step=Math.min(r.pull*dt,d-r.near);if(step<=0)continue;const q=core.safePoint(t,{x:t.x+(u.x-t.x)/d*step,y:t.y+(u.y-t.y)/d*step},t.radius||20,{forced:true});t.x=q.x;t.y=q.y;core.spatial.update(t)}},
  grip(u){const s=S(u),g=s.rite,r=PP().R;s.rite=null;s.lull=now()+.6;anim(u,'seize',.5);m.sfx?.(u,'grip');let n=0;fx(u,{kind:'omiwa',x:u.x,y:u.y,r:r.grip,life:.6});
   for(const t of foes(u,u,r.grip)){if(!hero(t))continue;const k=this.own(u)?this.marks(u,t):0,v=(at(r.grip_damage,u,3)+r.grip_ap_ratio*(u.ap||0))*(1+r.mark_bonus*k);if(!strike(u,t,v,3,g.event,'grip'))continue;n++;if(k)delete s.marks[t.id];m.control(t,'stun',r.stun,u,{abilityId:3,castId:g.event.castId});fx(u,{kind:'soulout',x0:t.x,y0:t.y,x:u.x,y:u.y,n:k,life:.6})}
   core.emit('SoulGrip',u,u,{hits:n})},
  breakRite(u){const s=S(u);if(!s.rite)return;s.rite=null;s.lull=now()+.4;fx(u,{kind:'ritebreak',x:u.x,y:u.y,life:.4});if(u.player)env.toast?.('大神被打断')},
  reduceDamage:(u,v,source,type)=>u.v22State?.rite&&type!=='true'?v*(1-PP().R.guard):v,
  recast(u,i){const g=S(u).rite;if(i!==3||!g)return;if(now()<g.start+PP().R.early-EPS)return false;this.grip(u);return true},
  ready(u,i){const g=S(u).rite;if(i===3&&g)return Math.max(0,g.start+PP().R.early-now())},
  // ───── 施法 ─────
  cast(u,c,e){const s=S(u),T=now(),p=PP(),a=c.angle;
   if(c.i===0){anim(u,'push',.4);u.angle=a;s.harae={at:T,k:0,a,event:e};this.pulses(u)}
   if(c.i===1){anim(u,'open',.4);u.angle=a;s.rift={start:T,until:T+p.W.duration,a,shots:0,event:e};this.blast(u,s.rift)}
   if(c.i===2){anim(u,'raise',.45);zone(u,{kind:'pillar',x:c.p.x,y:c.p.y,r:p.E.radius,at:T+p.E.delay,until:T+p.E.delay+p.E.stay,event:e});m.sfx?.(u,'omen')}
   if(c.i===3){u.pendingAttack=null;s.rite={start:T,until:T+p.R.duration,k:0,event:e};fx(u,{kind:'dawn',x:u.x,y:u.y,r:p.R.radius,life:.6})}},
  projectile(u,p,t){if(p.v22==='harae')strike(u,t,p.value,0,p.event,'q'+p.n);if(p.v22==='violet'&&strike(u,t,p.value,1,p.event,'bolt'+p.n))fx(u,{kind:'scorch',x:t.x,y:t.y,life:.35})},
  interrupt(u){if(u.v22State?.rite&&locked(u))this.breakRite(u)},
  canMove:u=>!S(u).rite,
  tick(u,dt){const s=S(u);this.pulses(u);this.retaliate(u);if(s.rift&&s.rift.until<=now())s.rift=null;this.rite(u,dt);if(s.marks)for(const id of Object.keys(s.marks))if(s.marks[id].until<=now())delete s.marks[id]},
  // 光柱不随大蛇本人推进：阵亡了也会升起来
  world(){for(const u of[...units()]){if(u.type!=='hero'||u.hero!==ID||u.clone||!u.v22State||m.temporal?.isFrozen?.(u))continue;this.pillars(u);const s=u.v22State;if(!alive(u)&&s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)}},
  dangers(v,add,p){const s=S(v);if(v.hero===ID)for(const z of s.zones)if(z.kind==='pillar'&&!z.done&&!z.up)add({key:z.id,x:z.x,y:z.y,r:z.r,at:z.at,cc:1});if(s.rite)add({key:'orochi-r',x:v.x,y:v.y,r:p.R.grip,at:s.rite.until,big:1,cc:1})},
  recastR:u=>!!S(u).rite,window:u=>S(u).rite,ult:u=>{const s=S(u);return!!s.rite||s.lull>now()}
 };
 // 吞弹：接在 D.Va 矩阵、机甲屏障同一个入口上
 const block0=m.v11Intercept;
 m.v11Intercept=(p,a,b)=>{if(p.blockable!==false&&!p.vision&&!p.boomerang)for(const u of units())if(u.hero===ID&&u.v22State?.rift&&u.team!==p.source?.team&&H.swallows(u,p,a,b)){p.life=0;core.emit('ProjectileAbsorbed',u,p.source,{projectileId:p.projectileId});return true}return block0?.(p,a,b)||false};
}});
})();
