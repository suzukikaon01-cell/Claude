/* 狩猎笛侠（id hunting_horn）：近战战士，边打边攒音符，凑成旋律后演奏，给自己和队友加增益。写法同 plant-heroes-v28.js，由 heroes-v22.js 接入引擎。
 * 打法按《怪物猎人：荒野》的狩猎笛：
 *   三种音符凑旋律 → 演奏（存着几支就连奏几拍）→ 最后一拍之后追加演奏，增益更强、更久；
 *   响音珠放在地上，附近出手会触发音波，友军站进去加移速；叩地可以接追打，正中打晕；
 *   大招是连续多拍、最后放出一道贯穿音波的特殊演奏，演奏中有减伤。
 * 对应关系：普攻命中 = 白音，Q = 红音，W = 蓝音；玩家只管决定出招顺序和什么时候演奏。
 * 没做的：踩拍加伤、相杀、集中模式打伤口。
 * 数值是自拟的，造型、图标、台词、笛声都是本作自己画的、自己写的。技能距离 = 端游尺度 × 0.55，普攻距离由框架换算。 */
(()=>{'use strict';
const k=v=>Math.round(v*.55),ID='hunting_horn',rad=d=>d*Math.PI/180;
const DEF={
hunting_horn:{name:'狩猎笛侠',title:'裂谷号手',role:'近战战士',kind:'FIGHTER',res:'NONE',color:'#58d6b4',tag:'边打边谱曲 · 演奏强化全队 · 叩地打晕',hit:'heavy',
 stats:[645,108,0,0,62,4.5,36,4.8,32,2.05,.625,.0175,8,.6,0,0,218,0],attack:[175,.22],
 // 旋律要按顺序凑：w 白、r 红、b 蓝。amount 是 [自己, 队友]，按 E 的等级取值
 P:{notes:3,note_life:12,songs:3,song_life:25,near:k(750),
  score:{power:['w','w','r'],guard:['b','w','r'],mend:['b','r','w'],haste:['r','r','w']},duration:8,encore:1.5,encore_duration:10},
 Q:{cooldown:[9,8.5,8,7.5,7],range:k(375),cone:rad(170),damage:[40,65,90,115,140],bonus_ad_ratio:.8,again:3,gap:.3,
  slam_windup:.3,slam_step:70,slam_reach:125,slam_radius:135,slam_core:62,slam_damage:[60,95,130,165,200],slam_bonus_ad:1.1,stun:.8,slow:.35,slow_duration:1.5},
 W:{cooldown:[16,15,14,13,12],range:k(600),radius:140,duration:12,max:2,damage:[40,65,90,115,140],bonus_ad_ratio:.5,reach:110,gap:.35,echo_damage:[20,30,40,50,60],echo_bonus_ad:.25,haste:[.1,.12,.14,.16,.18]},
 E:{cooldown:[12,11.25,10.5,9.75,9],radius:240,damage:[50,85,120,155,190],bonus_ad_ratio:.8,beat:.4,beat_ratio:.5,slow_self:.35,window:1.6,encore_windup:.25,encore_radius:280,encore_ratio:.6,encore_slow:.3,encore_slow_duration:1,
  power:[[.06,.07,.08,.09,.1],[.03,.035,.04,.045,.05]],guard:[[.06,.07,.08,.09,.1],[.03,.035,.04,.045,.05]],attack_speed:[.2,.25,.3,.35,.4],move:.12,heal:[40,60,80,100,120],heal_max_hp:.03,heal_bonus_ad:.2,heal_ally:.6,heal_encore:.6},
 R:{cooldown:[110,95,80],radius:260,beats:4,beat:.4,damage:[35,55,75],bonus_ad_ratio:.25,slow:.4,slow_duration:.6,reduction:.3,slow_self:.6,early:.4,range:k(1050),width:170,speed:k(1700),wave_damage:[150,250,350],wave_bonus_ad:.9,airborne:.75},
 passive:['三音谱','出招就会攒下音符，三个音符凑成一支旋律。'],
 skills:[['横抡叩地','抡','direction',{range:'range',cone:'cone',windup:.25}],['响音珠','珠','area',{range:'range',radius:'radius',windup:.2}],['演奏','奏','self',{radius:'radius',windup:.2}],['满堂回响','响','direction',{range:'range',width:'width',windup:.3}]],dashes:[]}
};
for(const d of Object.values(DEF))for(const key of 'QWER')d[key].mana=0;
(window.HERO_PACKS_V22??=[]).push({id:'mh-huntinghorn',def:DEF,kits(K){
 const {m,env,C,core,now,units,EPS,HERO,alive,dist,ang,wrap,polar,at,S,foe,foes,hero,bad,power,fx,anim,strike,zone,drop,dash,proj}=K;
 const PP=()=>C.heroParams[ID],lent=u=>!!m.chainbreaker?.inRole?.(u),locked=u=>core.hardLocked(u)||u.silence>0;
 const nearest=(u,p,r)=>foes(u,p,r).filter(t=>hero(t)&&env.canTarget(u,t)).sort((a,b)=>dist(a,p)-dist(b,p))[0]||null;
 const pulse=new WeakMap;// 响音珠上一次给加速的时刻；不放在珠子上，免得联机时每次都重发
 const TYPE={power:'HORN_POWER',guard:'HORN_GUARD',haste:'HORN_HASTE'};
 // 同一种增益只取最强的一份：重奏和普通演奏各记各的时间，互相不叠加，换一个号手来吹也一样
 const best=(u,key)=>{let v=0;for(const s of core.statuses(u,TYPE[key]))v=Math.max(v,s.amount||0);return v};
 const H=HERO[ID]={
  // 阵亡后，留在地上的响音珠照常走完
  keep:['zones'],
  own:u=>u.hero===ID&&!lent(u),
  busy(u){const s=u.v22State;return!!s&&!!(s.perf||s.solo||s.slam)},castable:()=>false,
  names:{power:'鼓劲曲',guard:'护身曲',mend:'回气曲',haste:'快步曲'},short:{power:'劲',guard:'护',mend:'气',haste:'步'},glyph:{w:'白',r:'红',b:'蓝'},
  notes(u){const s=u.v22State;return s?.notes?.length&&now()-(s.noteAt??-99)<=PP().P.note_life?s.notes:[]},
  songs(u){const s=u.v22State;return s?.songs?.length&&now()-(s.noteAt??-99)<=PP().P.song_life?s.songs:[]},
  badge(u){return'旋律 '+this.songs(u).length+'/'+PP().P.songs},
  best,
  // ───── 音符和旋律 ─────
  // 记下一个音符；最后三个音符和谱子对上，就存成一支旋律，音符清空重来
  sound(u,note){if(!this.own(u))return;const s=S(u),p=PP().P,list=[...this.notes(u),note].slice(-p.notes),songs=[...this.songs(u)];s.noteAt=now();
   const got=Object.keys(p.score).find(id=>list.length===p.notes&&p.score[id].every((x,i)=>x===list[i]));
   if(!got){s.notes=list;s.songs=songs;fx(u,{kind:'note-'+note,note,x:u.x,y:u.y,life:.6});return}
   // 同一支只存一份，存满了挤掉最早的
   s.notes=[];s.songs=[...songs.filter(x=>x!==got),got].slice(-p.songs);fx(u,{kind:'tune',song:got,x:u.x,y:u.y,life:.9});core.emit('MelodyReady',u,u,{song:got})},
  // 听得到演奏的人：自己和附近的友方英雄
  crowd:u=>units().filter(v=>v.type==='hero'&&v.team===u.team&&alive(v)&&!v.dvaBomb&&!v.spiritOwner&&dist(u,v)<=PP().P.near),
  play(u,song,encore,e){const p=PP(),E=p.E,time=encore?p.P.encore_duration:p.P.duration,k=encore?p.P.encore:1;fx(u,{kind:'song',song,x:u.x,y:u.y,r:p.P.near,big:encore?1:0,life:.7});
   if(song==='mend'){const v=(at(E.heal,u,2)+E.heal_max_hp*u.maxHp+E.heal_bonus_ad*bad(u))*(encore==='again'?E.heal_encore:1);for(const t of this.crowd(u)){m.heal(t,v*(t===u?1:E.heal_ally),u,{event:e});fx(u,{kind:'mend',x:t.x,y:t.y,life:.6})}}
   else for(const t of song==='haste'?[u]:this.crowd(u)){const amount=(song==='haste'?at(E.attack_speed,u,2):at(E[song][t===u?0:1],u,2))*k;core.apply(t,TYPE[song],time,u,{amount,abilityId:2,tenacity:false,refresh:true,uniqueKey:'horn:'+song+(encore?':2':':1')});
    if(song==='haste'){core.apply(t,'MOVE_SPEED_BUFF',time,u,{amount:E.move*k,abilityId:2,tenacity:false,refresh:true,uniqueKey:'horn:step'+(encore?':2':':1')});m.recalc(t)}}
   core.emit('MelodyPlayed',u,u,{song,encore:!!encore})},
  // ───── 响音珠 ─────
  bubbles:u=>(u.v22State?.zones||[]).filter(z=>z.kind==='bubble'&&!z.done),
  // 在响音珠附近出手，珠子跟着响一声，伤害里面的敌人
  echo(u){if(!this.own(u))return;const w=PP().W,T=now();for(const z of this.bubbles(u)){if(dist(u,z)>z.r+w.reach||T<(z.rang??-9)+w.gap-EPS)continue;z.rang=T;const e=m.event(u,1);fx(u,{kind:'echo',x:z.x,y:z.y,r:z.r,life:.45});for(const t of foes(u,z,z.r))strike(u,t,at(w.echo_damage,u,1)+w.echo_bonus_ad*bad(u),1,e,'echo')}},
  attackHit(u,t){if(!foe(u,t))return;this.sound(u,'w');this.echo(u)},
  beforeAttack(u){if(this.busy(u))return false},
  // ───── 叩地 ─────
  slam(u){const s=S(u),z=s.slam,q=PP().Q;if(!z||now()<z.at-EPS)return;s.slam=null;const p=polar(u,z.a,q.slam_reach),v=at(q.slam_damage,u,0)+q.slam_bonus_ad*bad(u);fx(u,{kind:'slam',x:p.x,y:p.y,a:z.a,r:q.slam_radius,core:q.slam_core,life:.5});
   for(const t of foes(u,p,q.slam_radius)){if(!strike(u,t,v,0,z.event,'slam'))continue;m.slow(t,q.slow,q.slow_duration,u);if(dist(t,p)<=q.slam_core+(t.radius||20))m.control(t,'stun',q.stun,u,{abilityId:0})}
   this.sound(u,'r');this.echo(u)},
  // ───── 演奏 ─────
  blast(u,e,k,r,key){const p=PP().E,v=power(u,2,p)*k,hit=[];fx(u,{kind:'beat',x:u.x,y:u.y,r,big:key==='encore'?1:0,life:.45});anim(u,'blow',.38);for(const t of foes(u,u,r))if(strike(u,t,v,2,e,key))hit.push(t);this.echo(u);return hit},
  perform(u){const s=S(u),z=s.perf,p=PP().E,T=now();if(!z)return;if(!alive(u)||locked(u)){this.hush(u);return}
   if(z.encore){if(T<z.at-EPS)return;s.perf=null;for(const t of this.blast(u,z.event,p.encore_ratio,p.encore_radius,'encore'))m.slow(t,p.encore_slow,p.encore_slow_duration,u);for(const id of z.list)this.play(u,id,'again',z.event);return}
   while(z.k<z.n&&T>=z.next-EPS){const i=z.k++,song=z.list[i];z.next+=p.beat;this.blast(u,z.event,i?p.beat_ratio:1,p.radius,'beat'+i);if(song){this.play(u,song,null,z.event);s.songs=(s.songs||[]).filter(x=>x!==song);z.done.push(song)}}
   // 最后一拍之后留一小段时间接重奏
   if(z.k>=z.n){s.perf=null;s.encore=z.done.length?{start:T,until:T+p.window,list:z.done,event:z.event}:null}},
  // 被打断：没奏到的旋律还留着
  hush(u){const s=S(u);if(!s.perf)return;s.perf=null;s.encore=null;if(u.player)env.toast?.('演奏被打断')},
  // ───── 满堂回响 ─────
  concert(u,dt){const s=S(u),z=s.solo,r=PP().R,T=now();if(!z)return;if(!alive(u)||locked(u)){s.solo=null;s.lull=T+.3;if(u.player)env.toast?.('满堂回响被打断');return}
   // 没有手动指方向时，一直对着最近的敌方英雄
   if(!z.hand){if(!(z.lock&&alive(z.lock)&&env.canTarget(u,z.lock)&&dist(u,z.lock)<=r.range+60))z.lock=nearest(u,u,r.range);if(z.lock)z.a=ang(u,z.lock)}u.angle=z.a;
   while(z.k<r.beats&&T>=z.next-EPS){const i=z.k++;z.next+=r.beat;fx(u,{kind:'beat',x:u.x,y:u.y,r:r.radius,big:1,life:.4});anim(u,'blow',.38);for(const t of foes(u,u,r.radius))if(strike(u,t,power(u,3,r),3,z.event,'beat'+i))m.slow(t,r.slow,r.slow_duration,u);this.echo(u)}
   if(z.k>=r.beats&&T>=z.next-EPS)this.finale(u)},
  finale(u){const s=S(u),z=s.solo,r=PP().R;if(!z)return;s.solo=null;s.lull=now()+.7;u.angle=z.a;anim(u,'finale',.5);fx(u,{kind:'finale',x:u.x,y:u.y,a:z.a,life:.4});
   proj(u,{x:u.x+Math.cos(z.a)*30,y:u.y+Math.sin(z.a)*30,dx:Math.cos(z.a),dy:Math.sin(z.a),index:3,event:z.event,v22:'horn-wave',a:z.a,value:at(r.wave_damage,u,3)+r.wave_bonus_ad*bad(u,3),speed:r.speed,radius:r.width/2,pierce:true,maxRange:r.range-30,color:'#9af0d8'})},
  projectile(u,p,t){if(p.v22==='horn-wave'&&strike(u,t,p.value,3,p.event,'wave'))m.control(t,'airborne',PP().R.airborne,u,{abilityId:3})},
  // ───── 施法 ─────
  recast(u,i,pt){const s=S(u),T=now(),p=PP();
   if(i===3&&s.solo){if(T<s.solo.start+p.R.early-EPS)return false;if(pt?.dragged&&dist(u,pt)>6){s.solo.hand=true;s.solo.a=ang(u,pt)}this.finale(u);return true}
   if(lent(u)||this.busy(u)||u.castWindup>0||locked(u))return;
   if(i===0&&s.again?.until>T){if(T<s.again.at-EPS)return false;const q=p.Q,t=pt?.dragged?null:hero(pt?.target)&&foe(u,pt.target)?pt.target:null,to=t||(pt&&Number.isFinite(pt.x)&&dist(u,pt)>6?pt:null),a=to?ang(u,to):u.angle||0,step=Math.min(q.slam_step,to?Math.max(0,dist(u,to)-q.slam_reach):q.slam_step);
    s.again=null;s.slam={start:T,at:T+q.slam_windup,a,event:m.event(u,0)};u.pendingAttack=null;u.angle=a;anim(u,'cleave',q.slam_windup+.25);if(step>10)dash(u,core.safePoint(u,polar(u,a,step)),q.slam_windup*.8,0);core.emit('AbilityCommitted',u,t,{castId:s.slam.event.castId,abilityId:0});return true}
   if(i===2&&s.encore?.until>T){const z=s.encore;s.encore=null;s.perf={encore:true,start:T,at:T+p.E.encore_windup,list:z.list,event:m.event(u,2)};u.pendingAttack=null;anim(u,'raise',p.E.encore_windup+.1);core.emit('AbilityCommitted',u,u,{castId:s.perf.event.castId,abilityId:2});return true}},
  ready(u,i){const s=S(u),T=now();if(i===3&&s.solo)return Math.max(0,s.solo.start+PP().R.early-T);if(lent(u))return;if(i===0&&s.again?.until>T)return Math.max(0,s.again.at-T);if(i===2&&s.encore?.until>T)return 0},
  cast(u,c,e){const s=S(u),T=now(),p=PP();
   if(c.i===0){const q=p.Q;u.angle=c.angle;anim(u,'slash0',.36);fx(u,{kind:'sweep',a:c.angle,r:q.range+8,cone:q.cone,life:.3});for(const t of foes(u,u,q.range))if(K.inCone(u,t,c.angle,q.range,q.cone))strike(u,t,power(u,0,q),0,e,'q');s.again={at:T+q.gap,until:T+q.again};m.attackReset(u,'full');this.sound(u,'r');this.echo(u)}
   if(c.i===1){const w=p.W,old=this.bubbles(u);if(old.length>=w.max)drop(old[0]);anim(u,'raise',.35);const z=zone(u,{kind:'bubble',x:c.p.x,y:c.p.y,r:w.radius,until:T+w.duration,rang:T,event:e});fx(u,{kind:'echo',x:z.x,y:z.y,r:z.r,big:1,life:.5});for(const t of foes(u,z,z.r))strike(u,t,power(u,1,w),1,e,'w');this.sound(u,'b')}
   if(c.i===2){const list=this.songs(u);u.pendingAttack=null;s.encore=null;s.perf={start:T,k:0,n:Math.max(1,list.length),next:T,list:[...list],done:[],event:e};this.perform(u)}
   if(c.i===3){const own=this.own(u),list=own?[...this.songs(u)]:[];u.pendingAttack=null;s.encore=null;s.solo={start:T,until:T+p.R.beat*p.R.beats,a:c.angle,hand:!!c.p?.dragged,lock:hero(c.p?.target)?c.p.target:null,k:0,next:T,event:e};if(own)s.songs=[];for(const id of list)this.play(u,id,'solo',e);this.concert(u,0)}},
  interrupt(u){const s=u.v22State;if(!s||!locked(u))return;if(s.solo)this.concert(u,0);if(lent(u))return;s.slam=null;this.hush(u)},
  canMove:u=>!u.v22State?.slam,
  moveScale(u){const s=u.v22State,p=PP();return!s?1:s.solo?1-p.R.slow_self:s.perf?1-p.E.slow_self:1},
  bonusAS:u=>best(u,'haste'),
  tick(u,dt){const s=S(u),T=now();if(s.solo)this.concert(u,dt);if(!this.own(u))return;this.slam(u);this.perform(u);
   const quick=best(u,'haste');if((s.quick||0)!==quick){s.quick=quick;m.recalc(u)}
   if(s.encore&&!(s.encore.until>T))s.encore=null;if(s.again&&!(s.again.until>T))s.again=null;
   if(s.notes?.length&&!this.notes(u).length)s.notes=[];if(s.songs?.length&&!this.songs(u).length)s.songs=[]},
  // 每一步对每名狩猎笛侠走一次，阵亡也照走：响音珠给里面的友军加移速
  world(){const T=now();for(const u of units()){if(u.type!=='hero'||u.hero!==ID||u.clone||!u.v22State?.zones.length)continue;const s=u.v22State,w=PP().W;if(m.temporal?.isFrozen?.(u))continue;for(const z of s.zones){if(z.kind!=='bubble'||z.done)continue;if(T>=z.until-EPS){drop(z);continue}if(T<(pulse.get(z)??-9)+.3)continue;pulse.set(z,T);for(const t of units())if(t.type==='hero'&&t.team===u.team&&alive(t)&&!t.spiritOwner&&dist(t,z)<=z.r+(t.radius||20))core.apply(t,'MOVE_SPEED_BUFF',.5,u,{amount:at(w.haste,u,1),abilityId:1,tenacity:false,refresh:true,uniqueKey:'horn:bubble'})}if(!alive(u)&&s.zones.some(z=>z.done))s.zones=s.zones.filter(z=>!z.done)}},
  note(u){const list=this.songs(u);return list.length?'已存旋律：'+list.map(x=>this.names[x]).join('、'):''},
  dangers(v,add,p){const s=S(v),T=now();if(s.slam){const c=polar(v,s.slam.a,p.Q.slam_reach);add({key:'horn-slam',x:c.x,y:c.y,r:p.Q.slam_radius,at:s.slam.at,cc:1})}if(s.solo){add({key:'horn-solo',x:v.x,y:v.y,r:p.R.radius,at:s.solo.next,field:1});if(s.solo.until-T<.7)add({key:'horn-wave',line:1,x:v.x,y:v.y,a:s.solo.a,len:p.R.range,w:p.R.width/2})}},
  recastR:u=>!!S(u).solo,window:u=>S(u).solo,ult:u=>{const s=S(u);return!!s.solo||s.lull>now()}
 };
 // 全队增益走伤害总入口：谁来结算都算得到，对真实伤害不起作用
 const base=m.v11Damage;m.v11Damage=(t,amount,source,type,meta)=>{amount=base?.(t,amount,source,type,meta)??amount;if(type==='true')return amount;const up=source?.type==='hero'?best(source,'power'):0,down=t?.type==='hero'?best(t,'guard'):0,solo=t?.v22State?.solo&&(DEF[t.hero]||t.chainState?.borrow?.hero===ID)?PP().R.reduction:0;return amount*(1+up)*(1-down)*(1-solo)};
}});
})();
