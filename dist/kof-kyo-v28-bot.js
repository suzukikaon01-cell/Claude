/* 草薙京的人机连招。写法同 ow-duo-v22-bot.js。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;
addBotsV22({
 order:{kyo:[0,2,1]},
 wind:{kyo:{0:{k:'line',len:320,w:120},2:{k:'line',len:320,w:90}}},// 大蛇薙的蓄力范围由 dangers 报告给对方人机
 est(m){const at=(v,r)=>Array.isArray(v)?v[Math.max(0,Math.min(v.length,r)-1)]:v||0,bad=u=>Math.max(0,u.attack-(u.baseAttack??u.attack)),P=()=>C.heroParams.kyo,H=()=>m.v22?.HERO.kyo;return{
  // Q 按能接完整一轮的七成算；R 按蓄到一半算
  kyo:[u=>{const q=P().Q,r=u.skillRanks[0];return .7*(2*(at(q.damage,r)+q.bonus_ad_ratio*bad(u))+at(q.damage_end,r)+q.bonus_ad_end*bad(u))},u=>at(P().W.damage,u.skillRanks[1])+P().W.bonus_ad_ratio*bad(u),
   u=>{const e=P().E,r=u.skillRanks[2];return at(e.damage,r)+at(e.damage2,r)+(e.bonus_ad_ratio+e.bonus_ad2)*bad(u)},(u,t)=>{const r=P().R;return(at(r.damage,u.skillRanks[3])+r.bonus_ad_ratio*bad(u))*1.25*(H()?.burning(u,t)?1+r.burning:1)}]}},
 combos(k){
  const {m,now,dist,ang,ehp,aaDps,env}=k,M=m.v22,S=u=>M.state(u),Y=M.HERO.kyo,P=()=>C.heroParams.kyo,H={};
  const open=(u,p)=>!env.blocked(p.x,p.y,u.radius||22)&&!env.towerAt(u,p),polar=(o,a,r)=>({x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r});
  // 指定出近招还是远招：给一个固定距离的瞄准点
  const point=(u,t,far)=>({...polar(u,ang(u,t),far?300:110),dragged:true});
  const reachQ=(u,far)=>{const q=P().Q,z=far?q.dokugami:q.aragami;return z.step+z.len};
  // 接下一段：眩晕 / 挑飞能留住人就用近招，追人、逃跑时用远处的七濑
  const next=c=>{const{u,t}=c,s=S(u),far=s.chain?.k==='kono'&&(c.d>205||c.stance==='flee'||c.tMelee&&c.mine<.3);return c.cast(0,point(u,t,far))};
  H.kyo={farm:{0:3},noFarm:[1,2,3],gap:.62,
   combo(c){const{u,t}=c,s=S(u),T=now(),p=P(),R=t.radius||22;
    if(s.big){const b=s.big,k=Y.power(u),reach=Y.reach(u)+R-8,facing=Math.abs(Math.atan2(Math.sin(ang(u,t)-b.a),Math.cos(ang(u,t)-b.a)))<p.R.cone/2-.15;
     if(T<b.start+p.R.startup)return true;
     const dying=c.mine<.25||c.taken>.14,leaving=c.d>reach-70&&c.lock<.1,kill=ehp(t)<=c.dmg(3)*(.8+.45*k)&&c.lock<.3;
     if(c.d<=reach&&facing&&(k>=1||leaving||dying||kill||c.lock>0&&c.lock<.14)||T>b.until-.15)return c.cast(3,{x:t.x,y:t.y,target:t,dragged:true});return true}
    if(Y.busy(u))return true;
    const melee=c.inAA&&!u.pendingAttack,ready=Y.ready75(u)&&(c.isHero||t.type==='monster');
    // 火种满了先踢出七十五式·改
    if(ready&&c.inAA&&(u.attackCd<=.12||u.pendingAttack))return false;
    // 对方离地时用鬼烧追打；没机会就在窗口结束前用掉，或者拿来躲伤害
    if(s.rise?.until>T&&c.d<=p.E.rise_ahead+p.E.rise_radius+R-14){if(Y.aloft(t)||c.taken>.1&&c.mine<.55||s.rise.until-T<.45||c.lethal([2]))return c.cast(2,t)}
    if(s.chain?.until>T){const left=s.chain.until-T,q=p.Q,k=s.chain.k==='kono'?'yano':s.chain.k==='aragami'?'kono':s.chain.k==='dokugami'?'tsumi':'batsu',z=q[k],r=(z.step||0)+(z.len||z.radius)+(z.ahead||0);
     // 每段之间插一下普攻
     if(melee&&u.attackCd<=.05&&left>.55&&c.isHero)return false;if(u.pendingAttack&&left>.35)return false;
     if(c.d<=r+R-15||k==='yano'&&c.d<=q.nanase.step+q.nanase.len+R-15)return next(c);if(left<.2&&c.d<420)return next(c);return false}
    if(c.on(3)&&c.isHero&&c.go&&c.mine>.25&&c.d<p.R.reach[1]-60&&(c.lethal([3],aaDps(u,t)*.6)||c.lock>.45&&(c.hp<.6||Y.burning(u,t)&&c.hp<.75)||c.foes(400).length>2&&c.lock>.2))return c.cast(3,t);
    if(c.on(2)&&c.go&&c.isHero&&c.safe(t)&&(c.mine>.3||c.stance==='kill')&&c.d<=p.E.range+R-20&&(c.d>c.range+15||c.after||c.lock>.2)&&c.weave){const o={speed:p.E.speed,delay:.1,r:p.E.width/2};if(c.lock>.2||c.d<190||c.good(2,o,.55)){const q=c.lead(o);if(open(u,polar(u,ang(u,q),Math.min(c.d,p.E.range))))return c.cast(2,{x:q.x,y:q.y,target:t})}}
    // 起手：普攻范围里用荒咬，够不着、对方被定住、或者已经着火时用更重的毒咬
    if(c.on(0)&&(c.isHero||t.type==='monster')&&c.weave&&(c.isHero?c.stance!=='flee':true)){const heavy=c.lock>.3||c.d>235;if(c.d<=reachQ(u,heavy)+R-20)return c.cast(0,point(u,t,heavy))}
    return false},
   // 对方抬手普攻或放技能的瞬间开鵺摘
   tick(c,list){const{u,t}=c;if(!c.isHero||c.stance==='flee'||Y.busy(u)||!c.on(1)||u.castWindup>0||u.displacement||c.d>330)return;const p=t.pendingAttack,hit=p&&t.target===u||p?.target===u,left=p?.remaining??.15;
    if(hit&&c.k.r>=3&&c.d<300&&left<.3&&(c.taken>.05||c.mine<.75)&&!S(u).chain&&!Y.ready75(u))c.cast(1,t)},
   farmAct(c){const{u,t}=c,s=S(u);if(s.chain?.until>now()&&c.d<220)return c.cast(0,point(u,t,false));return t.type==='monster'&&c.on(0)&&c.d<=230&&c.cast(0,point(u,t,t.epic))},
   def(c,h){const{u}=c,s=S(u);if(s.rise?.until>now()&&!Y.busy(u)&&(h.big||h.cc)&&h.t<.3)return c.cast(2,h.src||c.t);if(s.big||!c.on(1)||h.field||!(h.t<.45))return false;return(h.big||h.cc||h.skill&&c.taken>.05)&&c.cast(1,h.src||c.t)},
   flee(c){const{u}=c,s=S(u);if(s.chain?.until>now()&&!Y.busy(u))return c.cast(0,{...c.away(300),dragged:true});if(c.on(2)&&!(s.rise?.until>now())){const q=c.away(300);if(open(u,q))return c.cast(2,q)}return c.on(0)&&c.d<420&&c.cast(0,{...c.away(300),dragged:true})}};
  return H}
});
})();
