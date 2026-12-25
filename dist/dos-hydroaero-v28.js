/* 水雷法英雄包：把《神界：原罪2》水系 + 气系法师“先淋湿、再冻住或电晕”的打法搬进来。写法同 plant-heroes-v28.js，由 heroes-v22.js 接入引擎，必须排在它前面。
 * 原作规则：下雨让人潮湿；潮湿时受到寒冷变成冰冻，潮湿时受到感电变成眩晕；电会沿着水传开。
 *   被动 潮湿：水系和冰系技能让敌人潮湿。潮湿的敌人再吃冰会冻住，再吃雷会电晕，电流还会跳向附近其他潮湿的敌人。
 *        同一目标被冻住或电晕后几秒内不会再吃这两种硬控，只会减速。
 *   水面：祈雨会积水，河道本身也是水（中路石板路到两侧河口草丛之间没有水，上下两段河不相通）。雷打在水面上，整片连着的水都会带电；冰打在水面上，整片连着的水都会结冰。
 *        带电的水按固定间隔电人，同一个人吃满几下就眩晕；冰面持续冻伤并减速，残血的英雄踏上去会被冻住（一片冰面只能冻一次）。
 *        结了冰的地方不导电，电流也过不去。水从落点往外一段一段地变，走得比人快，但看得见、来得及躲。
 *   Q 连锁闪电（雷）  W 祈雨（水）  E 冰扇（冰）  R 闪电风暴（雷）
 * 数值、手感和造型都是本作自己定的。换算同 lol-heroes-v22.js：技能距离 = 端游尺度 × 0.55，普攻距离由框架换算。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),ID='hydroaero';
const DEF={
hydroaero:{name:'水雷法',title:'唤雨引雷者',role:'远程控制法师',kind:'MAGE',res:'MANA',color:'#4fc3f0',tag:'下雨积水 · 冻住水面或让它带电',magic:true,ranged:true,hit:'magic',
 stats:[575,98,480,25,53,3,21,4,30,1.1,.658,.035,5.5,.55,8,.8,214,0],attack:[525,.1754,1450],
 P:{wet:5,freeze:1,shock:.75,guard:5,slow:.3,slow_duration:1,arcs:3,arc_range:300,arc_ratio:.5,
  flow:900,reach:1200,puddle:3,volt:[9,28],volt_ap:.035,volt_tick:.25,volt_hits:3,volt_time:3,ice:[22,70],ice_ap:.09,ice_tick:.5,ice_slow:.3,ice_time:4.5,ice_hp:.5,ice_freeze:1.25},
 Q:{cooldown:[7,6.5,6,5.5,5],mana:[50,55,60,65,70],range:k(1000),width:k(120),speed:k(2200),damage:[60,90,120,150,180],ap_ratio:.55,slow:.2,slow_duration:1},
 W:{cooldown:[14,13,12,11,10],mana:[70,75,80,85,90],range:k(900),radius:369,delay:.2,duration:5,tick:.5,damage:[45,70,95,120,145],ap_ratio:.3,slow:.2,slow_duration:.75,heal:[40,60,80,100,120],heal_ap:.25,max:2},
 E:{cooldown:[10,9.5,9,8.5,8],mana:[60,65,70,75,80],range:k(850),width:k(60),speed:k(1900),cone:50*Math.PI/180,shards:5,max_hits:3,repeat:.25,damage:[50,80,110,140,170],ap_ratio:.45,slow:.35,slow_duration:1.5},
 R:{cooldown:[100,85,70],mana:100,range:k(1000),radius:k(450),delay:.5,interval:.6,bolts:8,targets:3,damage:[45,75,105],ap_ratio:.18,slow:.2,slow_duration:.8,max:2},
 passive:['潮湿与水面','淋湿的敌人再吃冰会冻住，再吃雷会电晕。水面能被冻住，也能带电。'],
 skills:[['连锁闪电','电','direction',{range:'range',width:'width',windup:.25}],['祈雨','雨','area',{range:'range',radius:'radius',windup:.25}],['冰扇','冰','direction',{range:'range',width:'width',windup:.25}],['闪电风暴','暴','area',{range:'range',radius:'radius',windup:.4}]],dashes:[]}
};
/* 河道：把中线拉直成一条路程轴，算“在哪一段河里、走到哪里、离中线多远”。中路那段没有水，把河分成互不相连的两段，水边是和河口草丛平行的直线（riverCut）。
 * 结算和画面用同一套。河道数组换了（联机红方会把地图转过来）就重算 */
const beds=new WeakMap;
const course=map=>{const r=map?.river;if(!(r?.length>1)||!(map.riverWidth>0))return null;let b=beds.get(r);if(!b){const s=[0];for(let i=1;i<r.length;i++)s.push(s[i-1]+Math.hypot(r[i].x-r[i-1].x,r[i].y-r[i-1].y));const len=s.at(-1),d=map.riverDry,cuts=window.riverCut?.(map)||[],e=map.riverWidth/2*Math.abs(Math.tan(map.riverSkew||0));beds.set(r,b=cuts.length?{r,s,len,cuts,parts:[[0,d[0]+e],[d[1]-e,len]],core:[[0,d[0]],[d[1],len]]}:{r,s,len,cuts,parts:[[0,len]],core:[[0,len]]})}b.half=map.riverWidth/2;return b};
/** 越过水边多少（负数在有水的一侧） */
const beyond=(b,k,p)=>{const c=b.cuts[k];return c?(p.x-c.x)*c.nx+(p.y-c.y)*c.ny:-1};
const along=(map,p,only)=>{const b=course(map);if(!b)return null;let off=Infinity,s=0,part=0;for(let k=0;k<b.parts.length;k++){if(only!==undefined&&k!==only)continue;const[from,to]=b.parts[k];for(let i=1;i<b.r.length;i++){const s0=b.s[i-1],l=b.s[i]-s0;if(s0>=to||b.s[i]<=from)continue;const o=b.r[i-1],q=b.r[i],dx=q.x-o.x,dy=q.y-o.y,f=Math.max(0,(from-s0)/l,Math.min(1,(to-s0)/l,((p.x-o.x)*dx+(p.y-o.y)*dy)/(l*l||1))),d=Math.hypot(p.x-o.x-dx*f,p.y-o.y-dy*f);if(d<off){off=d;s=s0+l*f;part=k}}}return{s,off,part,half:b.half,wet:off<=b.half&&beyond(b,part,p)<=0}};
const onRiver=(map,s)=>{const b=course(map);s=Math.max(0,Math.min(b.len,s));let i=1;while(i<b.s.length-1&&b.s[i]<s)i++;const f=(s-b.s[i-1])/(b.s[i]-b.s[i-1]||1),o=b.r[i-1],q=b.r[i];return{x:o.x+(q.x-o.x)*f,y:o.y+(q.y-o.y)*f}};
window.HydroaeroV28={course,along,onRiver,beyond};
(window.HERO_PACKS_V22??=[]).push({id:'dos-hydroaero',def:DEF,kits(K){
 const {m,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,lvl,S,foe,foes,hero,power,fx,anim,strike,once,zone,drop,proj}=K;
 // 缚链者借走大招时 u.hero 也会变成水雷法，参数一律直接读这份表
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u);
 const open=(u,kind)=>S(u).zones.filter(z=>z.kind===kind&&!z.done);
 HERO[ID]={
  // 阵亡后留在场上的雨和风暴照常走完
  keep:['zones'],
  // ───── 潮湿 ─────
  wet:t=>core.statuses(t,'HYDRO_WET').length>0,
  guarded:t=>core.statuses(t,'HYDRO_GUARD').length>0,
  soak(u,t){if(!alive(t)||!foe(u,t))return;const p=PP().P;core.apply(t,'HYDRO_WET',p.wet,u,{abilityId:'passive',tenacity:false,uniqueKey:'hydro-wet',refresh:true})},
  // 冰冻和电晕共用一份保护时间：保护期内只减速。返回是否真的控住了
  lock(u,t,kind,i,time){const p=PP().P;if(!alive(t))return false;
   if(!this.guarded(t)){const d=m.control(t,'stun',time??(kind==='ice'?p.freeze:p.shock),u,{abilityId:i,tag:'hydro-'+kind});if(d){core.apply(t,'HYDRO_GUARD',p.guard,u,{abilityId:'passive',tenacity:false,uniqueKey:'hydro-guard'});fx(u,{kind:kind==='ice'?'freeze':'jolt',x:t.x,y:t.y,r:(t.radius||22)+16,life:.5});core.emit(kind==='ice'?'HydroFrozen':'HydroShocked',u,t,{abilityId:i});return true}}
   m.slow(t,p.slow,p.slow_duration,u);return false},
  // 一道雷：伤害；潮湿的目标电晕，否则只减速。返回命中时目标是不是湿的，用来决定要不要继续传
  bolt(u,t,value,i,e,idx,p){const wet=!lent(u)&&this.wet(t);if(!strike(u,t,value,i,e,idx))return false;if(alive(t)){if(wet)this.lock(u,t,'volt',i);else m.slow(t,p.slow,p.slow_duration,u)}return wet},
  // 从湿的目标出发，每次跳向最近的另一个湿敌人；一次施放里每个目标只会被电一次
  arc(u,from,value,i,e,tag,done){const p=PP().P;let a=from;for(let n=0;n<p.arcs;n++){const t=foes(u,a,p.arc_range).filter(t=>!done.has(t.id)&&this.wet(t)).sort((x,y)=>dist(x,a)-dist(y,a))[0];if(!t)return;done.add(t.id);fx(u,{kind:'spark',x:a.x,y:a.y,x1:t.x,y1:t.y,seed:n+1,life:.34});this.bolt(u,t,value*p.arc_ratio,i,e,tag,PP().Q);a=t}},
  // ───── 水面 ─────
  // 场上有地面效果的水雷法（不分敌我：谁的雨都是水，谁的冰都不导电）
  casters(){const T=now();if(this._at!==T){this._at=T;this._list=units().filter(u=>u.type==='hero'&&u.hero===ID&&u.v22State)}return this._list},
  puddles(){const T=now(),out=[];for(const v of this.casters())for(const z of v.v22State.zones)if(z.kind==='puddle'&&!z.done&&T<z.until)out.push(z);return out},
  voltHit:u=>lvl(u,PP().P.volt)+PP().P.volt_ap*(u.ap||0),
  iceRate:u=>lvl(u,PP().P.ice)+PP().P.ice_ap*(u.ap||0),
  // 这片水面效果在 p 点铺到了没有；front 是电流 / 冰霜已经走过的路程
  covers(z,p,front=(now()-z.start)*PP().P.flow){const lim=Math.min(front,z.reach),T=now();let A;for(const q of z.seeds){if(!q.on&&front<Infinity||q.d>lim)continue;const left=lim-q.d;if(dist(p,q)>left)continue;
    if(q.r){if(Math.hypot(p.x-q.ox,p.y-q.oy)<=q.r&&!(z.kind==='volt'&&T>=q.e))return true;continue}
    A??=along(C.map,p);if(!A?.wet||A.part!==q.k)continue;const ds=A.s-q.s;if(Math.abs(ds)<=Math.min(left,(ds<0?q.back:q.fore)??Infinity))return true}return false},
  frozen(p,skip){for(const v of this.casters())for(const z of v.v22State.zones)if(z.kind==='ice'&&!z.done&&z!==skip&&this.covers(z,p))return true;return false},
  // p 点是不是没结冰的水面
  water(p){if(!this.puddles().some(w=>dist(w,p)<=w.r)){if(!along(C.map,p)?.wet)return false}return!this.frozen(p)},
  // 两片水相接的地方
  joint(a,b){if(!a.r)[a,b]=[b,a];if(!a.r)return null;let gap,to,reach;if(b.r){gap=dist(a,b);to=b;reach=b.r}else{const R=course(C.map),A=along(C.map,a,b.k),[lo,hi]=R.core[b.k];if(A.off>=a.r+A.half)return null;to=onRiver(C.map,Math.max(lo,Math.min(hi,A.s)));gap=dist(a,to);
    // 从河心朝水洼走，走到水边为止
    reach=0;for(let l=0;l<=gap;l+=8){if(!along(C.map,{x:to.x+(a.x-to.x)*l/(gap||1),y:to.y+(a.y-to.y)*l/(gap||1)},b.k).wet)break;reach=l}if(reach+8>gap)reach=gap}if(gap>=a.r+reach)return null;const l=(Math.max(0,gap-reach)+Math.min(gap,a.r))/2;return gap<1?{x:a.x,y:a.y}:{x:a.x+(to.x-a.x)*l/gap,y:a.y+(to.y-a.y)*l/gap}},
  // 雷或冰落在水面上：从落点开始，顺着连在一起的水洼和河道往外传
  flood(u,kind,p,e){if(lent(u)||!this.water(p))return null;const q=PP().P,T=now(),time=kind==='volt'?q.volt_time:q.ice_time;
   for(const z of open(u,kind))if((kind==='volt'||z.event===e)&&this.covers(z,p,Infinity)){if(kind==='volt')z.until=Math.max(z.until,T+time);return z}
   const A=along(C.map,p),bodies=[...this.puddles(),...(course(C.map)?.parts||[]).map((_,k)=>({k}))],seen=new Set,seeds=[],todo=bodies.filter(b=>b.r?dist(b,p)<=b.r:A.wet&&A.part===b.k).map(b=>({b,x:p.x,y:p.y,d:0,up:-1}));
   while(todo.length){todo.sort((x,y)=>x.d-y.d);const o=todo.shift();if(seen.has(o.b))continue;seen.add(o.b);const n=seeds.push({x:o.x,y:o.y,d:o.d,...(o.up<0?{on:1}:{up:o.up}),...(o.b.r?{ox:o.b.x,oy:o.b.y,r:o.b.r,e:o.b.until}:{k:o.b.k,s:along(C.map,o,o.b.k).s})})-1;
    for(const b of bodies){if(seen.has(b))continue;const c=this.joint(o.b,b),d=c&&o.d+dist(o,c);if(c&&d<q.reach)todo.push({b,...c,d,up:n})}}
   fx(u,{kind:kind==='volt'?'surge':'glaze',x:p.x,y:p.y,r:90,life:.5});return zone(u,{kind,x:p.x,y:p.y,reach:q.reach,seeds,until:T+time,event:e})},
  // 往前走一步：流进新水面之前看入口有没有结冰；河道里前方结了冰就停在那里
  flow(z){const p=PP().P,f=Math.min((now()-z.start)*p.flow,z.reach);for(const q of z.seeds){if(q.on===undefined){if(f<q.d)continue;q.on=this.covers(z,q)&&!this.frozen(q,z)?1:0}if(!q.on||q.r||f>=z.reach)continue;const l=f-q.d;if(q.back===undefined&&this.frozen(onRiver(C.map,q.s-l),z))q.back=l;if(q.fore===undefined&&this.frozen(onRiver(C.map,q.s+l),z))q.fore=l}},
  // 水面上的人：带电的水按下结算，吃满几下眩晕；冰面持续掉血并减速，残血的英雄会被冻住
  surface(u){const s=u.v22State,p=PP().P,T=now();for(const z of s.zones)if(!z.done&&z.reach){if(T>=z.until-EPS)drop(z);else this.flow(z)}
   for(const z of open(u,'puddle')){if(T>=z.until-EPS){drop(z);continue}for(const t of foes(u,z,z.r))if(!(core.statuses(t,'HYDRO_WET')[0]?.endTime>T+p.wet-.5)&&!this.frozen(t))this.soak(u,t)}
   for(const[key,kind]of[['shocks','volt'],['chills','ice']]){const live=open(u,kind);if(!live.length&&!s[key])continue;const rec=(s[key]??={}),seen=new Set;
    for(const z of live)for(const t of foes(u,z,z.reach)){/* 没在打架的野怪不会被远处的水面引过来 */if(seen.has(t.id)||t.type==='monster'&&!t.lastAttacker||!this.covers(z,t)||kind==='volt'&&this.frozen(t))continue;seen.add(t.id);const b=(rec[t.id]??={n:0,next:T+(kind==='volt'?p.volt_tick:p.ice_tick)});b.last=T;
      if(kind==='ice')m.slow(t,p.ice_slow,.2,u,null,'hydro-ice:'+u.id);
      while(b.next<=T+EPS&&alive(t)){b.next+=kind==='volt'?p.volt_tick:p.ice_tick;m.deal(t,kind==='volt'?this.voltHit(u):this.iceRate(u)*p.ice_tick,u,'magic',{delayed:true,abilityId:'passive',burn:true});if(kind==='volt'&&alive(t)&&!this.guarded(t)&&++b.n>=p.volt_hits){b.n=0;this.lock(u,t,'volt','passive')}}
      if(kind==='ice'&&!z.used&&hero(t)&&alive(t)&&t.hp<t.maxHp*p.ice_hp&&!this.guarded(t)&&this.lock(u,t,'ice','passive',p.ice_freeze))z.used=1}
    for(const id of Object.keys(rec))if(T-rec[id].last>(kind==='volt'?.6:.1))delete rec[id];if(!live.length&&!Object.keys(rec).length)delete s[key]}},
  // ───── 祈雨 ─────
  rain(u){const p=PP().W,T=now();for(const z of open(u,'rain')){while(!z.done&&T>=z.next-EPS){z.next+=p.tick;const n=z.n++,total=Math.round(p.duration/p.tick);
    for(const t of foes(u,z,p.radius))if(strike(u,t,power(u,1,p)/total,1,z.event,'w'+n)&&alive(t)){this.soak(u,t);m.slow(t,p.slow,p.slow_duration,u)}
    // 自己人站在雨里会慢慢回血
    for(const t of units())if(t.type==='hero'&&t.team===u.team&&alive(t)&&dist(t,z)<=p.radius+(t.radius||22)*.5)m.heal(t,(at(p.heal,u,1)+p.heal_ap*(u.ap||0))/total,u,{event:z.event,abilityId:1});
    if(z.n>=total)drop(z)}}},
  // ───── 闪电风暴 ─────
  // 每一轮最多劈三个目标：先英雄后小兵，英雄里先劈湿的，再按离中心的远近
  storm(u){const p=PP().R,T=now();for(const z of open(u,'storm')){while(!z.done&&T>=z.next-EPS){z.next+=p.interval;const n=z.n++,rank=t=>(hero(t)?0:2)+(this.wet(t)?0:1),list=foes(u,z,p.radius).sort((a,b)=>rank(a)-rank(b)||dist(a,z)-dist(b,z)).slice(0,p.targets),done=new Set(list.map(t=>t.id)),wet=[];
    if(!list.length){const a=n*2.4+z.id,r=p.radius*(.25+.6*((n*37%10)/10));fx(u,{kind:'strike',...polar(z,a,r),r:26,seed:n,idle:1,life:.32});this.flood(u,'volt',polar(z,a,r),z.event)}
    for(const t of list){fx(u,{kind:'strike',x:t.x,y:t.y,r:34,seed:n+t.x%7,life:.4});if(this.bolt(u,t,z.value,3,z.event,'r'+n,p))wet.push(t);this.flood(u,'volt',t,z.event)}
    for(const t of wet)this.arc(u,t,z.value,3,z.event,'r'+n,done);
    if(z.n>=p.bolts)drop(z)}}},
  // ───── 施法 ─────
  cast(u,c,e){const p=PP(),T=now(),a=c.angle;
   if(c.i===0){anim(u,'throw',.4);u.angle=a;proj(u,{x:u.x+Math.cos(a)*22,y:u.y+Math.sin(a)*22,dx:Math.cos(a),dy:Math.sin(a),index:0,event:e,v22:'volt',speed:p.Q.speed,radius:p.Q.width/2,maxRange:p.Q.range-22,color:'#ffe37a'})}
   if(c.i===1){anim(u,'raise',.6);const old=open(u,'rain');if(old.length>=p.W.max)drop(old[0]);zone(u,{kind:'rain',x:c.p.x,y:c.p.y,r:p.W.radius,next:T+p.W.delay,until:T+p.W.delay+p.W.duration-p.W.tick,n:0,event:e});zone(u,{kind:'puddle',x:c.p.x,y:c.p.y,r:p.W.radius,until:T+p.W.delay+p.W.duration+p.P.puddle})}
   if(c.i===2){anim(u,'cast',.4);u.angle=a;fx(u,{kind:'chill',x:u.x,y:u.y,a,r:120,cone:p.E.cone,life:.3});for(let n=0;n<p.E.shards;n++){const b=a+p.E.cone*(n/(p.E.shards-1)-.5);proj(u,{x:u.x+Math.cos(b)*20,y:u.y+Math.sin(b)*20,dx:Math.cos(b),dy:Math.sin(b),index:2,event:e,v22:'shard',n,speed:p.E.speed,radius:p.E.width/2,maxRange:p.E.range-20,color:'#bff0ff'})}}
   if(c.i===3){anim(u,'burst',.6);const old=open(u,'storm');if(old.length>=p.R.max)drop(old[0]);zone(u,{kind:'storm',x:c.p.x,y:c.p.y,r:p.R.radius,next:T+p.R.delay,until:T+p.R.delay+p.R.interval*(p.R.bolts-1),n:0,value:power(u,3,p.R),event:e})}},
  projectile(u,p,t){const P=PP();
   if(p.v22==='volt'){const v=power(u,0,P.Q);fx(u,{kind:'jab',x:t.x,y:t.y,r:30,seed:t.x%9,life:.3});if(this.bolt(u,t,v,0,p.event,'q',P.Q))this.arc(u,t,v,0,p.event,'q',new Set([t.id]));this.flood(u,'volt',t,p.event)}
   // 几枚冰锥打中同一个人：第一枚结算控制，后面的只补一点伤害
   if(p.v22==='shard'){const e=p.event,hit=(e.v22Hits??={}),n=hit[t.id]=(hit[t.id]||0)+1;fx(u,{kind:'chip',x:t.x,y:t.y,a:Math.atan2(p.dy,p.dx),life:.3});this.flood(u,'ice',t,e);if(n>P.E.max_hits)return;const wet=n===1&&this.wet(t);if(!strike(u,t,power(u,2,P.E)*(n===1?1:P.E.repeat),2,e,'e'+n)||n>1||!alive(t))return;if(wet)this.lock(u,t,'ice',2);else m.slow(t,P.E.slow,P.E.slow_duration,u);this.soak(u,t)}},
  // 没打中人：落在水面上一样有用
  expire(u,p){if(p.v22==='volt'||p.v22==='shard')this.flood(u,p.v22==='volt'?'volt':'ice',p,p.event)},
  // 借来的大招由施放者自己推进；自己的雨和风暴走世界时钟，阵亡也照走
  tick(u){if(lent(u))this.storm(u)},
  world(){for(const u of [...units()]){if(u.type!=='hero'||u.hero!==ID||u.clone||!u.v22State||!(u.v22State.zones.length||u.v22State.shocks||u.v22State.chills)||m.temporal?.isFrozen?.(u))continue;this.rain(u);this.storm(u);this.surface(u);if(!alive(u)&&u.v22State.zones.some(z=>z.done))u.v22State.zones=u.v22State.zones.filter(z=>!z.done)}},
  // 报给对方人机的时刻写成“散去的时间”：只要能在散掉之前走出去就值得走。编号每隔几轮换一次，没反应过来的人机会再有一次机会
  dangers(v,add,p){for(const z of S(v).zones){if(z.done)continue;if(z.kind==='storm')add({key:z.id+':'+Math.floor(z.n/2),x:z.x,y:z.y,r:p.R.radius,at:z.until,big:1});if(z.kind==='rain')add({key:z.id+':'+Math.floor(z.n/4),x:z.x,y:z.y,r:p.W.radius,at:z.until});
   if(z.kind==='volt'||z.kind==='ice'){const T=now(),f=Math.min((T-z.start)*p.P.flow+120,z.reach);for(const[j,q]of z.seeds.entries()){if(!q.on||f<=q.d)continue;const l=f-q.d;if(q.r)add({key:z.id+'p'+j,x:q.ox,y:q.oy,r:q.r,at:T,field:1});else{const A=course(C.map),[from,to]=A.parts[q.k],lo=Math.max(from,q.s-Math.min(l,q.back??Infinity)),hi=Math.min(to,q.s+Math.min(l,q.fore??Infinity));for(let s=Math.ceil(lo/500);s<=Math.floor(hi/500);s++)add({key:z.id+'r'+s,...onRiver(C.map,s*500),r:A.half,at:T,field:1})}}}}},
  // 缚链者：风暴还在时算大招进行中
  ult:u=>open(u,'storm').length>0
 };
}});
})();
