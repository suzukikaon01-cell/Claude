// 二段键只读取战斗状态。以对局时间计算剩余值，不另启计时器，也不改技能冷却。
(()=>{
 const clamp=x=>Math.max(0,Math.min(1,x));
 const fmt=x=>Math.max(.1,Math.ceil(x*10-1e-7)/10).toFixed(1)+'秒';
 function timed(now,icon,title,start,end,stage,readyAt=0){
  if(!(end>now&&end>start&&now>=start-1e-6))return null;
  const wait=readyAt-now;
  return {icon,title,stage:wait>1e-6?fmt(wait):stage,locked:wait>1e-6,
   fraction:clamp((end-now)/(end-start)),label:fmt(end-now)};
 }
 // 没有固定截止时间的开关用真实剩余资源表示，避免显示虚假的秒数。
 function mode(icon,title,stage,fraction,label,locked=false){
  return {icon,title,stage,fraction:clamp(fraction),label,locked}
 }
 function read(u,i,t,m,shots){
  if(!u||!(u.hp>0)||u.death>0)return null;
  const loan=u.hero==='chainbreaker'?u.chainState?.borrow:null;
  const id=loan&&(i===3||loan.hero==='claude'||i===0&&loan.hero==='zero')?loan.hero:u.hero;
  const C=window.GAME_CONFIG,p=C.heroParams[id],z=u.championState,v=u.v11State;
  switch(id){
   case 'chainbreaker':
    if(i===2&&u.chainState?.eRecast>t){
     const end=u.chainState.eRecast;
     return timed(t,'chainThrow','锁链拉拽',end-p.E.recast,end,'E2')
    }break;
   case 'lux':{
    if(i!==2)return;
    if(u.pendingLuxE){
     const orb=shots.find(k=>k.luxOrb&&k.source===u&&k.life>0);
     if(!orb)return;
     const flight=Math.max(0,orb.maxRange-orb.distance)/orb.speed;
     const duration=u.detonateOnArrival?0:u.skills[2].duration;
     return mode('burst',u.detonateOnArrival?'落地即爆':'引爆奇点','E2',
      (duration+flight)/(duration+orb.maxRange/orb.speed||1),fmt(duration+flight),!!u.detonateOnArrival)
    }
    const g=u.luxEZone;
    if(g)return timed(t,'burst','引爆奇点',g.start,g.until,'E2');
    break
   }
   case 'garen':
    if(i===2&&u.spin>0)return timed(t,'halt','结束旋转',u.spinStart,u.spinStart+u.skills[2].duration,'E2',u.spinStart+u.skills[2].recastAfter);
    break;
   case 'yasuo':
    if(i===0&&z?.qStacks>0){
     const wind=z.qStacks>=p.Q.stack_cap;
     return timed(t,wind?'wind':'thrust',wind?'旋风斩':'斩钢闪 · 二段',z.qStarted??z.qExpires-6,z.qExpires,wind?'Q3':'Q2',t+u.cd[0])
    }break;
   case 'khazix':
    if(i===3&&z?.rCharges>0){
     const evolved=z.evolutions?.[3]||u.evolutions?.[3];
     const start=z.rWindowStart??(z.rWindowEnd-(evolved?p.R.evolved_window:p.R.recast_window));
     return timed(t,z.rCharges>1?'cloak2':'cloak','再次隐身',start,z.rWindowEnd,'余'+z.rCharges+'次')
    }break;
   case 'darius':{
    const end=u.v9State?.rFreeUntil;
    if(i===3&&end>t&&(loan?loan.nativeCd:u.cd[3])<=0)
     return timed(t,'execute','断头台 · 再斩',end-p.R.free_recast_window,end,'再斩');
    break
   }
   case 'dio':{
    if(i!==3||!p.R.manual_end_enabled||!p.R.second_cast_enabled)return;
    const stop=m.temporal.active(u);
    if(stop)return timed(t,'resume','结束时停',stop.started,stop.end,'R2',stop.started+p.R.second_cast_delay);
    break
   }
   case 'cassidy':{
    const a=u.cassidyState?.dead;
    if(i===3&&a)return timed(t,'cancel','取消瞄准',a.start,a.until,'R2');
    break
   }
   case 'dva':{
    if(i===2&&v?.boost)return timed(t,'brake','结束推进',v.boost.started,v.boost.until,'E2',v.boost.started+p.E.minimum_duration);
    if(i===1&&v?.matrix)return mode('shield','关闭矩阵','W2',v.matrixEnergy/p.W.energy_max,fmt(v.matrixEnergy/p.W.energy_drain));
    if(i===3&&v?.form==='pilot'){
     if(v.callUntil>t)return timed(t,'mech','召唤中',v.callUntil-p.P.call_duration,v.callUntil,'引导');
     if(v.bomb?.at>t)return timed(t,'mech','机甲自毁中',v.bomb.started,v.bomb.at,'自毁',v.bomb.at);
     const f=v.charge/p.P.charge_max;
     return mode('mech','呼叫机甲','R2',f,f>=1?'就绪':Math.floor(100*f)+'%',f<1)
    }break
   }
   case 'longsword_hunter':{
    const s=u.longswordState,a=s?.action;
    if(!s)return;
    if(i===3){
     if(a&&['IAI_SHEATH_WINDUP','IAI_STANCE'].includes(a.kind))
      return timed(t,'draw','居合反击',a.started,a.endAt,'R2',a.readyAt);
     if(!a&&s.releaseOrigin==='HELM_LANDING'&&s.level===p.RELEASE.required_spirit_level)
      return timed(t,'liberate','气刃解放斩',s.releaseReadyAt,s.releaseUntil,'派生');
    }
    if(i!==0||loan)return;
    if(a?.kind==='W_SLOW_DESCENDING'&&s.level>=p.W.helm_spirit_level_cost)
     return timed(t,'helm','气刃兜割',a.ascentEnd,a.endAt,'派生');
    if(s.followUntil>t&&s.followReadyAt<=t&&u.skillRanks[0])
     return timed(t,'sweep','气刃大回旋',s.followReadyAt,s.followUntil,'Q5',s.qReadyAt);
    if(s.combo>1&&s.comboUntil>t)
     return timed(t,'slash'+s.combo,'气刃连斩 · '+s.combo,s.comboUntil-p.Q.combo_window,s.comboUntil,'Q'+s.combo,s.qReadyAt);
    break
   }
   case 'great_sword':{
    const s=u.greatswordState;
    if(i!==0||!s||s.charging||s.swing||s.tackle)return;
    if(s.crossUntil>t)return timed(t,'cross','十字斩',s.crossUntil-p.W.offset_followup_window,s.crossUntil,'派生');
    const c=s.combo;
    if(c&&c.next>1){
     const end=Math.max(c.until,s.followUntil||0);
     return timed(t,c.next===2?'heavy':'heavy3',c.next===2?'强蓄力斩':'真蓄力斩',c.start??end-p.Q1.input_window,end,'Q'+c.next)
    }
    if(s.quickUntil>t)return timed(t,'heavy','精准反击',s.quickUntil-p.GUARD.quick_counter_window,s.quickUntil,'反击');
    break
   }
   case 'anvil':{
    const s=u.anvilState;
    if(i===0&&s?.empoweredUntil>t&&!s.charging)
     return timed(t,'fist','强化崩山冲拳',s.empoweredUntil-p.Q.empowered_window,s.empoweredUntil,'强化');
    if(i===3&&s?.flight&&!s.flight.descending)
     return timed(t,'land','普攻落地',s.flight.start,s.flight.land,'普攻');
    break
   }
   case 'zero':
    if(i===0&&u.zeroOverlimitUntil>t)return timed(t,'spark','超限 · 超导',u.zeroOverlimitUntil-C.zeroEvolution.overlimitDuration,u.zeroOverlimitUntil,'强化',t+u.cd[0]);
    break;
   case 'herrscher_of_the_void':{
    const s=u.hovState;
    if(i===0&&s?.mode&&p.Q.manual_toggle_off)
     return mode('exit','退出律者模式','Q2',s.energy/p.BASE.max_energy,Math.ceil(s.energy)+' 能量',!!s.judgement);
    break
   }
   case 'nightveil':{
    const s=u.v22State;if(!s)return;
    if(i===0&&s.q)return timed(t,'slash'+(s.q.n+1),'叠步 · '+(s.q.n+1),s.q.start,s.q.until,'Q'+(s.q.n+1),s.q.next);
    if(i===2&&s.mark)return timed(t,'thrust','冲向目标',s.mark.start,s.mark.until,'E2');
    if(i===3&&s.r)return timed(t,'execute','断绫 · 收割',s.r.start,s.r.until,'R2',s.r.ready);
    break
   }
   case 'sandstinger':{
    const b=u.v22State?.burrow;
    if(i===1&&b)return timed(t,'burst','破沙而出',b.start,b.until,'W2',b.start+.25);
    break
   }
   case 'headhunter':{
    const c=u.v22State?.chain;
    if(i===3&&c)return timed(t,'execute','斩首令 · 再斩',c.start,c.until,'再斩');
    break
   }
   case 'phantommoth':{
    const q=u.v22State?.phantom;
    if(i===1&&q)return timed(t,'cloak','回到幻影',q.start,q.until,'W2',q.start+p.W.delay);
    break
   }
   case 'crimsonfang':{
    const c=u.v22State?.claw;
    if(i===0&&c)return timed(t,'slash'+(c.n+1),c.n===2?'撕咬':'裂爪',c.until-p.Q.window,c.until,c.n===2?'第二击':'第一击');
    break
   }
   case 'xuefeng':
    if(i===2&&u.xuefengState?.eActive&&p.E.toggle_enabled){
     const floor=p.E.auto_disable_hp_threshold_pct;
     return mode('brake','结束疾跑','E2',(u.hp/u.maxHp-floor)/(1-floor),Math.ceil(100*u.hp/u.maxHp)+'%生命',u.xuefengState.action?.kind==='R')
    }break;
   case 'claude':
    if(i===2&&u.claudeState?.deployed)return mode('exit','解除架设','E2',1,u.cd[2]>0?fmt(u.cd[2]):'解除',u.cd[2]>0);
    break
  }
 }
 window.RecastPanel={read};
})();
