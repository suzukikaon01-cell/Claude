/* 狩猎笛侠的人机：按谱子决定下一下是普攻、叩地还是放响音珠，攒够旋律就在人多的地方演奏，再接追加演奏。写法同 plant-heroes-v28-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,ID='hunting_horn';
addBotsV22({
 order:{[ID]:[0,2,1]},
 wind:{[ID]:{0:{k:'line',len:210,w:190},1:{k:'spot',r:140},2:{k:'self',r:240},3:{k:'self',r:260}}},// 叩地、满堂回响的每一拍和收尾音波由 dangers 报告给对方人机
 est(m){const at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),P=()=>C.heroParams[ID],songs=u=>m.v22?.HERO?.[ID]?.songs(u).length||0;return{[ID]:[
  u=>{const p=P().Q,r=u.skillRanks[0],q=at(p.damage,r)+p.bonus_ad_ratio*bad(u),s=at(p.slam_damage,r)+p.slam_bonus_ad*bad(u);return u.v22State?.again?s:q+.8*s},
  u=>{const p=P().W,r=u.skillRanks[1];return at(p.damage,r)+p.bonus_ad_ratio*bad(u)+2*(at(p.echo_damage,r)+p.echo_bonus_ad*bad(u))},
  u=>{const p=P().E,v=at(p.damage,u.skillRanks[2])+p.bonus_ad_ratio*bad(u),n=songs(u);return u.v22State?.encore?v*p.encore_ratio:v*(1+Math.max(0,n-1)*p.beat_ratio+(n?p.encore_ratio*.8:0))},
  u=>{const p=P().R,r=u.skillRanks[3];return .8*(p.beats*(at(p.damage,r)+p.bonus_ad_ratio*bad(u))+at(p.wave_damage,r)+p.wave_bonus_ad*bad(u))}]}},
 combos(k){
  const {m,now,dist,ang,env,aaDps}=k,M=m.v22,S=u=>M.state(u),H=M.HERO[ID],P=()=>C.heroParams[ID];
  const polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
  const pals=(c,r)=>c.pals(r).filter(v=>v!==c.u);
  // 现在最想要哪一支：缺血要回气，人多要鼓劲和护身，存过的不再要
  function wish(c){const{u}=c,have=H.songs(u),near=pals(c,P().P.near),low=Math.max(1-c.mine,...near.map(v=>1-v.hp/Math.max(1,v.maxHp)));const v={mend:.25+1.5*low,power:.75+.15*near.length,guard:.5+.15*near.length+Math.min(.5,c.taken*4),haste:.6+(c.d>c.range?.15:0)};for(const id of have)v[id]=.05;return v}
  // 接上音符 n 之后离谱子有多近
  function worth(c,n,want=wish(c)){const score=P().P.score,list=[...H.notes(c.u),n].slice(-3);let best=0;for(const id in score){const s=score[id];if(list.length===3&&s.every((x,i)=>x===list[i])){best=Math.max(best,want[id]*1.6);continue}for(let l=Math.min(2,list.length);l>0;l--)if(list.slice(-l).every((x,i)=>x===s[i])){best=Math.max(best,want[id]*l/3);break}}return best}
  const bots={};
  bots[ID]={farm:{0:3,2:4},noFarm:[1,3],gap:.62,
   // 旋律存好了、演奏也快好了，但队友不在能听到的范围：往队友那边靠一点再演奏
   move(c){const{u}=c,s=S(u);if(!c.isHero||c.stance==='kill'||s.solo||s.perf||!H.songs(u).some(x=>x!=='haste')||m.abilityCooldownRemaining(u,2)>1)return null;const r=P().P.near;if(pals(c,r-30).length)return null;const mate=pals(c,r+260).sort((a,b)=>dist(a,u)-dist(b,u))[0];if(!mate||c.inAA&&c.hp<.4)return null;const p=polar(mate,ang(mate,u),r-90);return env.blocked(p.x,p.y,u.radius||22)||env.towerAt(u,p)?null:p},
   combo(c){const{u,t}=c,s=S(u),p=P(),T=now(),R=t.radius||22,songs=H.songs(u);
    if(s.solo){// 目标跑出拍子的范围就提前收尾，把音波对着人放出去
     if(T>=s.solo.start+p.R.early&&c.isHero&&(c.d>p.R.radius+R+15||c.mine<.15)&&c.d<p.R.range-20){const q=c.lead({speed:p.R.speed,delay:0});return c.cast(3,{x:q.x,y:q.y,target:t,dragged:true})}return true}
    if(s.perf||s.slam)return true;
    if(s.encore&&(c.d<=p.E.encore_radius+R-10||pals(c,p.P.near).length||c.mine<.85)&&(T>s.encore.start+.1))return c.cast(2,u);
    if(c.on(3)&&c.isHero&&c.go&&c.d<=p.R.radius-20&&c.mine>.22&&(c.lethal([3],aaDps(u,t)*1.2)||c.foes(p.R.radius+60).length>1&&(songs.length||c.hp<.6)||c.lock>.5&&c.hp<.6))return c.cast(3,t);
    // 叩地：把人套进正中的圈里
    if(s.again&&c.on(0)){const q=c.lead({speed:Infinity,delay:p.Q.slam_windup,exact:true});if(dist(u,q)<=p.Q.slam_reach+p.Q.slam_step+R*.8&&(c.weave||c.lock>0||s.again.until-T<.7))return c.cast(0,{x:q.x,y:q.y,target:null})}
    const want=wish(c),w=worth(c,'w',want),aa=c.inAA&&u.attackCd<.55,ok=(i,n)=>{const b=c.b;b.horn??=[0,0];if(!c.on(i)){b.horn[i]=0;return false}b.horn[i]||=T;return!aa||worth(c,n,want)>=w-.04||T-b.horn[i]>1.6};
    // 演奏：旋律够多、残血要奶、或者能收人头
    if(c.on(2)&&!s.encore&&c.isHero&&c.weave){const in2=c.d<=p.E.radius+R-12,hurt=songs.includes('mend')&&(c.mine<.6||pals(c,p.P.near).some(v=>v.hp<v.maxHp*.55)),crowd=pals(c,p.P.near).length;
     if(songs.length&&!c.b.hornN)c.b.hornE=T;c.b.hornN=songs.length;if(songs.length&&(hurt||in2&&(songs.length>1||c.hp<.4||c.taken>.1||T-(c.b.hornE||=T)>1.6)||crowd&&songs.length>1&&c.d<620)||in2&&(c.lethal([2],aaDps(u,t)*.4)||T-(c.b.hornE||=T)>7)){c.b.hornE=0;return c.cast(2,u)}}
    if(c.d<=p.W.range+40&&(c.go||c.stance==='poke')&&(c.isHero||t.type==='monster'&&(t.maxHp||0)>700)&&(c.weave||c.d>c.range)&&ok(1,'b'))return c.cast(1,c.lead({speed:Infinity,delay:.25}));
    if(c.d<=p.Q.range+R*.6&&c.weave&&!s.again&&ok(0,'r'))return c.cast(0,c.lead({delay:.2}));
    return false},
   farmAct(c){const{u,t}=c,s=S(u),p=P();if(s.perf||s.slam)return true;if(t.type!=='monster'||!(t.maxHp>700))return false;if(s.encore)return c.cast(2,u);if(s.again&&c.on(0)&&c.weave&&c.d<200)return c.cast(0,{x:t.x,y:t.y,target:null});if(c.on(2)&&c.weave&&H.songs(u).length&&c.d<=p.E.radius)return c.cast(2,u);return c.on(0)&&c.weave&&c.d<=p.Q.range&&c.cast(0,t)},
   flee(c){const{u,t}=c,s=S(u),p=P();if(s.solo||s.perf)return true;if(s.encore)return c.cast(2,u);if(c.on(2)&&(H.songs(u).some(x=>x==='mend'||x==='guard'||x==='haste')))return c.cast(2,u);if(c.on(1)&&c.d<520)return c.cast(1,c.away(80));return c.on(0)&&c.d<=(s.again?200:p.Q.range-10)&&c.taken>.03&&c.cast(0,{x:t.x,y:t.y,target:null})}};
  return bots}
});
})();
