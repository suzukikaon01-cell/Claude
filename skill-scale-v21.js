// 已采用缚链者的距离基准。只缩放下列八人的技能，不改变普攻弹速、移速、地图或其他角色。
// 在旧版本平衡补丁执行完后、创建任何对战单位之前运行。借来的大招从此处复制，不再次乘算。
(()=>{
 const C=window.GAME_CONFIG,ids=['ashe','garen','lux','yasuo','masteryi','khazix','sett','illaoi'];
 if(!C||C.skillScaleV21)return;
 const factor=.65,scaled=x=>+(x*factor).toFixed(6),H=C.heroes,P=C.heroParams;
 C.skillScaleV21={factor,ids};
 for(const id of ids){
  let h=H[id];if(!h)continue;
  for(const s of h.skills){
   for(const k of ['range','radius','width','centerWidth','nearWidth','totalLength','tornadoRange',
    'visionRadius','bonusRange','projectileSpeed','flightSpeed','maxSpeed','acceleration','stunDistance']){
    if(typeof s[k]==='number')s[k]=scaled(s[k]);
    else if(Array.isArray(s[k]))s[k]=s[k].map(scaled);
   }
   // 数值说明的战斗参数由最终技能表补回，避免旧版本中的固定距离与当前值并存。
   s.desc=(s.desc||'').replace(/(?:^| · )(?:施法距离|射程|初始弹速|最高弹速|弹速|飞行速度|区域半径|侦察半径|旋转半径|光束宽|范围|Q基础距离|进化后Q距离额外加成|进化Q总距离) [\d.]+ (?:世界单位|单位\/秒)/gm,'');
  }
 }
 const skill=(id,i)=>H[id].skills[i];
 const [aQ,aW,aE,aR]=H.ashe.skills,[yQ,yW,yE,yR]=H.yasuo.skills,
  [kQ,kW,kE]=H.khazix.skills,[sQ,sW,sE,sR]=H.sett.skills,[dQ,dW,dE,dR]=H.darius.skills,
  [iQ,iW,iE,iR]=H.illaoi.skills,[lQ,lW,lE,lR]=H.lux.skills;
 aW.projectileRadius=scaled(8);
 aR.projectileRadius=scaled(P.ashe.R.arrow_radius);
 aE.desc=aE.desc.replace('全图','远程');aR.desc=aR.desc.replace('全图飞行','远距离飞行');
 lQ.projectileRadius=scaled(10);lW.projectileRadius=scaled(25);
 yQ.eqRadius=scaled(240);yQ.projectileRadius=scaled(51.75*P.yasuo.Q.tornado_width_multiplier);
 yW.offset=scaled(120);yR.radius=scaled(350);
 yW.desc=yW.desc.replace(/宽度[\d/]+，/,'');yE.desc=yE.desc.replace('位移275码','位移'+yE.range+'码');
 yR.desc=yR.desc.replace('1400码',yR.range+'码');
 skill('masteryi',0).chainRadius=scaled(550);
 kW.projectileRadius=scaled(12);
 const kBonus=scaled(P.khazix.Q.evolve_range_bonus),eBonus=scaled(P.khazix.E.evolve_range_bonus);
 kQ.desc=kQ.desc.replace('Q基础距离150，进化Q增加30=180','进化距离 '+(kQ.range+kBonus)+' 码');
 kW.desc=kW.desc.replace('射程450；','');kE.desc=kE.desc.replace(/射程[\d.]+，进化后[\d.]+；落地伤害半径[\d.]+/,'进化射程 '+(kE.range+eBonus)+' 码');
 sW.desc=sW.desc.replace(/（长度400.+?）/,'');sE.desc=sE.desc.replace(/（总长度450.+?，宽175）/,'');
 sR.travel=scaled(600);
 // 诺手恢复缩放前的射程和位移。斧柄与总半径按端游 240/460 换算，只在显示时取两位小数。
 dQ.range=dQ.radius=P.darius.Q.outer_radius;
 dQ.innerRadius=dQ.radius*240/460;
 const pull=P.darius.E.pull_distance_in_front,land=P.darius.R.landing_target_distance;
 // 俄洛伊 R 的实际命中以英雄参数为准。旧的按钮半径与命中半径不同。
 iR.radius=scaled(P.illaoi.R.radius);
 iQ.desc=iQ.desc.replace('长度650、宽度150；','');iE.desc=iE.desc.replace('射程600、弹速1900、宽100；','');
 const wRange=scaled(P.illaoi.W.range_total),command=scaled(P.illaoi.W.tentacle_command_range);
 iW.desc=iW.desc.replace('目标950内','目标'+command+'码内')+' 强化攻击距离 '+wRange+' 码。';
 const sync=(id,slot,values)=>{
  for(const p of new Set([P[id]?.[slot],H[id].params?.[slot]]))if(p)Object.assign(p,values);
 };
 sync('ashe','W',{cast_range:aW.range,projectile_speed:aW.projectileSpeed});
 sync('ashe','E',{reveal_radius:aE.visionRadius,projectile_speed:aE.projectileSpeed});
 sync('ashe','R',{arrow_radius:aR.projectileRadius,projectile_speed_initial:aR.projectileSpeed,projectile_speed_max:aR.maxSpeed});
 sync('garen','E',{radius:skill('garen',2).radius});sync('garen','R',{cast_range:skill('garen',3).range});
 sync('lux','Q',{range:lQ.range,speed:lQ.projectileSpeed});sync('lux','W',{range:lW.range});
 sync('lux','E',{range:lE.range,radius:lE.radius});sync('lux','R',{range:lR.range,width:lR.width});
 sync('yasuo','Q',{range:yQ.range,cast_range:yQ.range,width:yQ.width,tornado_range:yQ.tornadoRange});
 sync('yasuo','W',{wall_width:yW.width});sync('yasuo','E',{range:yE.range,dash_distance:yE.range});
 sync('yasuo','R',{cast_range:yR.range});
 sync('khazix','Q',{range:kQ.range,evolve_range_bonus:kBonus,evolve_range_total:kQ.range+kBonus});
 sync('khazix','E',{range:kE.range,evolve_range_bonus:eBonus});
 sync('sett','E',{width:sE.width,length:sE.totalLength});
 sync('darius','Q',{outer_radius:dQ.radius,inner_radius:dQ.innerRadius});
 sync('darius','E',{range:dE.range,pull_distance_in_front:pull});
 sync('darius','R',{range:dR.range,landing_target_distance:land});
 sync('illaoi','Q',{cast_range:iQ.range,range:iQ.range,width:iQ.width});
 sync('illaoi','W',{range_total:wRange,range_bonus:Math.max(0,wRange-H.illaoi.stats.range),tentacle_command_range:command});
 sync('illaoi','E',{range:iE.range,cast_range:iE.range,projectile_speed:iE.projectileSpeed,projectile_width:iE.width,width:iE.width});
 sync('illaoi','R',{radius:iR.radius});
 for(const id of [...ids,'darius'])for(const s of H[id].skills){
  const extra=[];
  for(const [key,title] of [['range','射程'],['radius','半径'],['width','宽度'],['nearWidth','近端宽'],['centerWidth','中心宽'],
    ['innerRadius','内圈半径'],['chainRadius','连续打击半径'],['tornadoRange','旋风距离'],['eqRadius','环斩半径'],['visionRadius','侦察半径'],
    ['projectileSpeed','弹速'],['maxSpeed','最高弹速'],['flightSpeed','飞行速度']]){
   if(s[key]&&!(key==='range'&&s.radius===s.range))extra.push(title+' '+(Array.isArray(s[key])?s[key].join('/'):key==='innerRadius'?+s[key].toFixed(2):s[key]));
  }
  if(extra.length)s.desc+='\n'+extra.join(' · ');
 }
})();
