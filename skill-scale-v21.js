// 已采用缚链者的距离基准。只缩放下列六人的技能（腕豪、俄洛伊按玩家要求恢复原始技能距离），不改变普攻弹速、移速、地图或其他角色。
// 在旧版本平衡补丁执行完后、创建任何对战单位之前运行。借来的大招从此处复制，不再次乘算。
(()=>{
 const C=window.GAME_CONFIG,ids=['ashe','garen','lux','yasuo','masteryi','khazix'];
 if(!C||C.skillScaleV21)return;
 const factor=C.lolSkillScale??.65,scaled=x=>+(x*factor).toFixed(6),H=C.heroes,P=C.heroParams;
 C.skillScaleV21={factor,ids};
 for(const id of ids){
  let h=H[id];if(!h)continue;
  for(const s of h.skills){
   for(const k of ['range','radius','width','centerWidth','nearWidth','totalLength','tornadoRange',
    'visionRadius','bonusRange','projectileSpeed','flightSpeed','maxSpeed','acceleration','stunDistance']){
    if(k==='bonusRange'&&typeof s[k]==='number')s[k]=+(s[k]*.65).toFixed(6); // 强化普攻加的是普攻射程，用地图比例
    else if(typeof s[k]==='number')s[k]=scaled(s[k]);
    else if(Array.isArray(s[k]))s[k]=s[k].map(scaled);
   }
  }
 }
 const skill=(id,i)=>H[id].skills[i];
 const [aQ,aW,aE,aR]=H.ashe.skills,[yQ,yW,yE,yR]=H.yasuo.skills,
  [kQ,kW,kE]=H.khazix.skills,[dQ,dW,dE,dR]=H.darius.skills,
  [iQ,iW,iE,iR]=H.illaoi.skills,[lQ,lW,lE,lR]=H.lux.skills;
 aW.projectileRadius=scaled(8);
 aR.projectileRadius=scaled(P.ashe.R.arrow_radius);
 lQ.projectileRadius=scaled(10);lW.projectileRadius=scaled(25);
 yQ.eqRadius=scaled(240);yQ.projectileRadius=scaled(51.75*P.yasuo.Q.tornado_width_multiplier);
 yW.offset=scaled(120);yR.radius=scaled(350);
 H.sett.skills[3].travel=600; // 腕豪 R 保持原始 600 码位移（不缩放）。
 skill('masteryi',0).chainRadius=scaled(550);
 kW.projectileRadius=scaled(12);
 const kBonus=scaled(P.khazix.Q.evolve_range_bonus),eBonus=scaled(P.khazix.E.evolve_range_bonus);
 // 诺手恢复缩放前的射程和位移。斧柄与总半径按端游 240/460 换算，只在显示时取两位小数。
 dQ.range=dQ.radius=P.darius.Q.outer_radius;
 dQ.innerRadius=dQ.radius*240/460;
 const pull=P.darius.E.pull_distance_in_front,land=P.darius.R.landing_target_distance;
 // 俄洛伊 R 的实际命中以英雄参数为准。旧的按钮半径与命中半径不同。
 iR.radius=P.illaoi.R.radius;
 const wRange=P.illaoi.W.range_total,command=P.illaoi.W.tentacle_command_range; // 俄洛伊恢复原始距离（不缩放）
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
 sync('darius','Q',{outer_radius:dQ.radius,inner_radius:dQ.innerRadius});
 sync('darius','E',{range:dE.range,pull_distance_in_front:pull});
 sync('darius','R',{range:dR.range,landing_target_distance:land});
})();
