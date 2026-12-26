/* V21 查莉娅。能量最多使榴弹、激光与重力弹首击翻倍。
 * 伤害整体下调约 25%、W/E 护盾下调约 40%，之后伤害再下调约 12%（按用户要求取整；生命加成取整后变化小，由基础值和 AD 加成补足）；普攻固定 0.86 攻速。
 * 激光消耗弹药，期间不能普攻或释放其他技能。 */
(function(){
 const C=window.GAME_CONFIG,h=C?.heroes?.zarya,z=C?.heroParams?.zarya;
 if(!z||z._v21)return;z._v21=true;
 // 覆盖旧版本的加成。直接写入最终值，避免两个配置入口共用子对象时重复削减。
 for(const p of new Set([z,h?.params]))if(p){
  // 能量增伤：榴弹/激光每点 1.25%（满能量 +125%），重力弹直击每点 1%；普攻固定 0.86 攻速（不受攻速加成）
  Object.assign(p.P,{aa_interval:1/.86,aa_base_min:26,aa_base_max:94,aa_ad_ratio:.55,aa_maxhp_ratio:.02,
   aa_ap_ratio:.35,damage_per_energy:.0125,decay_per_second:2});
  Object.assign(p.Q,{laser_dps:[35,53,66,84,101,119],laser_maxhp_ratio:.035,laser_ap_ratio:.42,
   laser_width_min:50,laser_width_max:140});
  Object.assign(p.R,{maxhp_ratio:.03,base_damage:[60,102,138],ap_ratio:.35,tick_damage:[7,10,13],tick_ap_ratio:.02,damage_per_energy:.01});
  for(const k of['W','E'])if(p[k])Object.assign(p[k],{shield:[85,110,130,155,180,205],ap_ratio:.15,bonus_hp_ratio:.07});
 }
 // 面板攻速同步显示固定的 0.86（实际出手间隔由 aa_interval 决定）
 if(h?.stats){h.stats.baseAS=h.stats.asRatio=.86;if(h.stats.growth)h.stats.growth.as=0}if(z.BASE)Object.assign(z.BASE,{as_base:.86,as_ratio:.86,as_growth:0});
 const pp=z.P,q=z.Q,r=z.R;
 h.passive.params=pp;
 if(h.skills?.[3]){h.skills[3].damage=r.base_damage;h.skills[3].apRatio=r.ap_ratio}
 for(const i of[1,2]){let sk=h.skills?.[i];if(!sk)continue;const v=z['QWER'[i]];Object.assign(sk,{shield:v.shield.slice(),apRatio:v.ap_ratio,bonusHpRatio:v.bonus_hp_ratio})}
 window.installZaryaV21=function(m){let h=m.heroHooks.zarya;if(!h||h._v21)return;h._v21=true;const laser=u=>!!u.v11State?.laser;
  let pb=h.prepare;h.prepare=function(u,i,p){if(laser(u)&&i!==0)return false;return pb?.call(this,u,i,p)};
  let ba=h.beforeAttack;h.beforeAttack=function(u,t){if(laser(u))return false;return ba?.call(this,u,t)}};
})();
