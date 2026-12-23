// Shared arithmetic; combat and UI consume the same unrounded results.
// 攻速 = 基础攻速（含成长）×（1 + 收益系数 × 各来源额外攻速之和）。levelAS 是基础攻速（含成长），asRatio 是每 100% 额外攻速换来的攻速；各来源只相加，不互相乘。
window.ChampionRules={
 damageColor(type,critical=false){return type==='true'?'#ffffff':type==='magic'?'#67b8ff':critical?'#ffd154':'#ff6572'},
 cooldown(base,haste=0){return base*100/(100+Math.max(0,haste||0))},
 // 由当前攻速反推额外攻速百分比（含成长），亚索按它缩短 Q
 extraAS(u){return (u.growthBonusAS||0)+Math.max(0,(u.attackSpeed-(u.levelAS??u.baseAS))/(u.asRatio||u.baseAS))},
 growthFactor(level){let n=Math.max(1,Math.min(18,Math.trunc(level)))-1;return n*(.7025+.0175*n)},
 rank(value,rank){return Array.isArray(value)?value[Math.max(0,rank-1)]:value},
 resistanceMultiplier(resist){return resist>=0?100/(100+resist):2-100/(100-resist)},
 derive(id,level,items=[],effects={}){
  const h=GAME_CONFIG.heroes[id],b=h.stats,g=b.growth,f=this.growthFactor(level),out={};
  for(let k of ['hp','mana','attack','armor','mr','hpRegen','manaRegen'])out[k]=b[k]+(g[k]||0)*f;
  Object.assign(out,{speed:b.speed,range:b.range,ap:b.ap,bonusAS:0,crit:0,critDamageBonus:0,lifesteal:0,bonusHp:0,bonusArmor:0,bonusMr:0});
  if(window.ItemStatsResolver)Object.assign(out,ItemStatsResolver.resolve(out,id,items,effects));else for(let value of items){const it=typeof value==='string'?GAME_CONFIG.items.find(v=>v.id===value):value;if(!it)continue;for(let k of ['attack','armor','mr','speed','ap','crit','critDamageBonus','lifesteal'])out[k]+=it[k]||0;out.hp+=it.hp||0;out.bonusHp+=it.hp||0;out.bonusArmor+=it.armor||0;out.bonusMr+=it.mr||0;out.bonusAS+=it.bonusAS||0}
  if(id==='garen'){let stacks=Math.min(150,effects.courageStacks||0),bonus=stacks*.2*(effects.itemState?.dynamic?.twinguardFull?1.3:1);out.armor+=bonus;out.mr+=bonus;out.bonusArmor+=bonus;out.bonusMr+=bonus;if(stacks>=150){let armor=out.bonusArmor*.1,mr=out.bonusMr*.1;out.armor+=armor;out.mr+=mr;out.bonusArmor+=armor;out.bonusMr+=mr}}
  if(!window.ItemStatsResolver){out.hpRegen*=GAME_CONFIG.regenerationMultiplier??1;out.manaRegen*=GAME_CONFIG.regenerationMultiplier??1}
  out.runeMaxAttackSpeed=0;out.growthBonusAS=(g.as||0)*f;out.spinBonusAS=out.growthBonusAS+out.bonusAS;out.bonusAS+=effects.bonusAS||0;out.levelAS=b.baseAS+b.asRatio*out.growthBonusAS;out.asRatio=out.levelAS*(GAME_CONFIG.attackSpeedGain??1);out.attackSpeed=Math.min(GAME_CONFIG.maxAttackSpeed,(out.levelAS+out.asRatio*out.bonusAS)*(out.attackSpeedMultiplier??1));out.baseAttack=b.attack+(g.attack||0)*f;out.baseAS=b.baseAS;return out;
 },
 // 转化只在借来的大招计算 AD 伤害时生效，不改面板、普攻、回复或装备特效。
 ultimateAD(u,kind){
  const attack=u.attack||0,base=kind==='bonus'?Math.max(0,attack-(u.baseAttack??attack)):attack;
  const skill=u.skills?.[3],ratio=skill?.stolenFrom&&skill.adConversion?.[kind];
  return base+(ratio||0)*(u.ap||0)
 },
 // 基础暴击伤害：默认 175%，英雄可以在 P.crit_multiplier 里写自己的值（麦克雷 150%）；无尽之刃的加成另外相加
 critBase(u){return GAME_CONFIG.heroParams?.[u?.hero]?.P?.crit_multiplier??GAME_CONFIG.baseCritMultiplier??1.75},
 rawSkill(u,index){let a=u.skills[index],rank=u.skillRanks[index];return (this.rank(a.damage,rank)||0)+(this.rank(a.apRatio,rank)||0)*u.ap+(this.rank(a.adRatio,rank)||0)*(index===3?this.ultimateAD(u,'total'):u.attack)+(this.rank(a.bonusAdRatio,rank)||0)*(index===3?this.ultimateAD(u,'bonus'):Math.max(0,u.attack-u.baseAttack))+(u.hero==='zero'?ZeroGrowth.stackDamage(u,index):Math.min((a.stackRatio||0)*(u.entropy||0),a.stackCap??Infinity))},
 spinCount(u){let s=u.skills[2];return s.baseSpins+Math.floor((u.spinBonusAS+1e-10)/s.asPerSpin)}
};
