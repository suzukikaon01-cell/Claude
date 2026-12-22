/* V21 查莉娅。能量最多使榴弹、激光与重力弹首击翻倍。
 * 伤害整体下调约 25%、W/E 护盾下调约 40%（按用户要求取相近的整数）；普攻固定 0.86 攻速。
 * 激光消耗弹药，期间不能普攻或释放其他技能。 */
(function(){
 const C=window.GAME_CONFIG,h=C?.heroes?.zarya,z=C?.heroParams?.zarya;
 if(!z||z._v21)return;z._v21=true;
 // 覆盖旧版本的加成。直接写入最终值，避免两个配置入口共用子对象时重复削减。
 for(const p of new Set([z,h?.params]))if(p){
  // 能量增伤：榴弹/激光每点 1.25%（满能量 +125%），重力弹直击每点 1%；普攻固定 0.86 攻速（不受攻速加成）
  Object.assign(p.P,{aa_interval:1/.86,aa_base_min:30,aa_base_max:115,aa_ad_ratio:.7,aa_maxhp_ratio:.02,
   aa_ap_ratio:.4,damage_per_energy:.0125,decay_per_second:2});
  Object.assign(p.Q,{laser_dps:[40,60,75,95,115,135],laser_maxhp_ratio:.04,laser_ap_ratio:.48,
   laser_width_min:50,laser_width_max:140});
  Object.assign(p.R,{maxhp_ratio:.03,base_damage:[75,130,180],ap_ratio:.4,tick_damage:[8,11,15],tick_ap_ratio:.02,damage_per_energy:.01});
  for(const k of['W','E'])if(p[k])Object.assign(p[k],{shield:[85,110,130,155,180,205],ap_ratio:.15,bonus_hp_ratio:.07});
 }
 // 面板攻速同步显示固定的 0.86（实际出手间隔由 aa_interval 决定）
 if(h?.stats){h.stats.baseAS=h.stats.asRatio=.86;if(h.stats.growth)h.stats.growth.as=0}if(z.BASE)Object.assign(z.BASE,{as_base:.86,as_ratio:.86,as_growth:0});
 const pp=z.P,q=z.Q,r=z.R,pct=x=>+(x*100).toFixed(2)+'%';
 h.passive.params=pp;
 if(h.skills?.[3]){h.skills[3].damage=r.base_damage;h.skills[3].apRatio=r.ap_ratio}
 for(const i of[1,2]){let sk=h.skills?.[i];if(!sk)continue;const v=z['QWER'[i]];Object.assign(sk,{shield:v.shield.slice(),apRatio:v.ap_ratio,bonusHpRatio:v.bonus_hp_ratio});sk.desc=`${i===1?'保护自己':'保护另一名友方英雄'}，获得 ${v.shield.slice(0,5).join('/')}+${pct(v.ap_ratio)}AP+${pct(v.bonus_hp_ratio)}额外生命的 ${v.shield_duration} 秒护盾；独立储存 ${v.max_charges} 次，实际吸收的伤害会转成能量。`}
 h.passive.desc=`普攻固定 0.86 攻速（每 ${(+pp.aa_interval).toFixed(2)} 秒发射 1 枚粒子榴弹，不受攻速加成），消耗 ${pp.aa_ammo_cost} 弹药，攻击出手时的目标位置。造成 ${pp.aa_base_min}～${pp.aa_base_max}（随等级）+${pct(pp.aa_ad_ratio)}AD+${pct(pp.aa_maxhp_ratio)}最大生命+${pct(pp.aa_ap_ratio)}AP 魔法伤害，爆炸半径随能量从 ${pp.aa_radius_min} 增至 ${pp.aa_radius_max}。\n屏障吸收伤害获得能量，每点能量使榴弹和激光增伤 ${pct(pp.damage_per_energy)}（最多 +${pct(pp.energy_max*pp.damage_per_energy)}），使重力弹直击增伤 ${pct(r.damage_per_energy)}（最多 +${pct(pp.energy_max*r.damage_per_energy)}）。${pp.decay_delay} 秒未吸收伤害后每秒衰减 ${pp.decay_per_second} 点能量。`;
 h.skills[0].desc=`按住持续扫射，每秒消耗 ${q.laser_ammo_per_second} 弹药。每秒造成 ${q.laser_dps.join('/')}+${pct(q.laser_maxhp_ratio)}最大生命+${pct(q.laser_ap_ratio)}AP 魔法伤害，每 ${q.laser_tick} 秒结算一次，享受能量增伤。只命中首个敌人，受地形及建筑阻挡。松开、弹药耗尽或受控制时结束。\n长度 ${q.laser_length} · 宽度随能量从 ${q.laser_width_min} 增至 ${q.laser_width_max}`;
 h.skills[3].desc=`重力弹命中造成 ${r.base_damage.join('/')}+${pct(r.ap_ratio)}AP+${pct(r.maxhp_ratio)}最大生命魔法伤害，享受能量增伤。随后形成 ${r.duration} 秒引力场，禁锢并持续牵引敌人，每 ${r.tick_interval} 秒造成 ${r.tick_damage.join('/')}+${r.tick_ap_ratio*100}%AP 魔法伤害，最多 ${r.tick_count} 次。持续伤害不受能量加成。\n射程 ${r.range} · 半径 ${r.radius} · 弹道速度 ${r.projectile_speed}`;
 window.installZaryaV21=function(m){let h=m.heroHooks.zarya;if(!h||h._v21)return;h._v21=true;const laser=u=>!!u.v11State?.laser;
  let pb=h.prepare;h.prepare=function(u,i,p){if(laser(u)&&i!==0)return false;return pb?.call(this,u,i,p)};
  let ba=h.beforeAttack;h.beforeAttack=function(u,t){if(laser(u))return false;return ba?.call(this,u,t)}};
})();
