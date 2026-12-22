/* V20 技能说明：简洁显示 消耗 / 冷却 / 距离 / 伤害（基础 + 加成 = 当前总伤害）。
 * 伤害类型着色：物理橙色、魔法蓝色、真实白色。数值全部从当前参数和英雄实时属性计算。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C)return;
const COLOR={physical:'#ff9a3c',magic:'#5aa9ff',true:'#ffffff'},TYPE={physical:'物理',magic:'魔法',true:'真实'};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const n=v=>{v=+v;return Number.isInteger(v)?String(v):String(+v.toFixed(v<10?2:1))};
const pct=v=>n(v*100)+'%';
const at=(v,r)=>Array.isArray(v)?v[Math.min(v.length,Math.max(1,r))-1]:v;
const list=v=>Array.isArray(v)?v.map(n).join('/'):n(v);
const bonus=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0));
const rk=(u,i)=>Math.max(1,u.skillRanks?.[i]||1);
const P=id=>C.heroParams?.[id]||{};
function dmg(type,text){return '<span style="color:'+(COLOR[type]||'#fff')+';font-weight:600">'+text+'</span>'}
function colorize(t){return esc(t).replace(/(物理伤害)/g,dmg('physical','$1')).replace(/(魔法伤害)/g,dmg('magic','$1')).replace(/(真实伤害)/g,dmg('true','$1')).replace(/((?:回复|恢复|治疗)[^，。；（）]*?(?:生命|法力)?(?:值)?)(?=[，。；（）]|$)/g,m=>'<span style="color:#6ee07a;font-weight:600">'+m+'</span>')}
// 一行伤害：label：base[ + x%额外AD][ + x%AD][ + x%AP][ + extra] = total 类型伤害 [×hits]
function line(u,o){let r=o.r,base=at(o.base,r)||0,total=base,parts=o.skipZero&&!base?[]:[list(o.base)];
 for(let [k,label,val] of [['bad','额外AD',bonus(u)],['ad','AD',u.attack||0],['ap','AP',u.ap||0]])if(o[k]){let c=at(o[k],r);parts.push(Array.isArray(o[k])?o[k].map(pct).join('/')+label:pct(c)+label);total+=c*val}
 if(o.extra)parts.push(o.extra);if(o.extraVal)total+=o.extraVal;if(o.mult)total*=o.mult;
 let tail=o.hits?' ×'+o.hits:'';return '<div class="tt-line"><span class="tt-k">'+esc(o.label)+'</span> '+esc(parts.join(' + '))+' = '+dmg(o.type,n(total)+' '+TYPE[o.type]+'伤害')+esc(tail)+(o.note?' <small>'+esc(o.note)+'</small>':'')+'</div>'}
const text=t=>'<div class="tt-text">'+colorize(t)+'</div>';
// 冷却显示当前实际冷却（计入技能急速与英雄特殊冷却规则，如亚索Q随攻速缩短）；未学习时按1级计算。
const hcd=(u,v)=>n(Math.round(v*100/(100+Math.max(0,u.haste??u.abilityHaste??0))*100)/100);
function liveCd(u,i){let f=window.SkillTooltipV20?.cooldown;if(!f)return null;let old=u.skillRanks?.[i],v;try{if(u.skillRanks&&!old)u.skillRanks[i]=1;v=f(u,i)}catch{v=null}finally{if(u.skillRanks&&!old)u.skillRanks[i]=old}return Number.isFinite(v)&&v>0?n(Math.round(v*100)/100)+' 秒':null}
function header(u,i,cost,cdText){let s=u.skills[i],r=rk(u,i),cd=cdText??liveCd(u,i)??(s.cd==null?'—':(Array.isArray(s.cd)?n(at(s.cd,r)):n(s.cd))+' 秒'),range=s.range?n(s.range)+' 码':'';
 if(cost==null){let m=at(s.mana,r);cost=m>0?(u.resourceType==='ENERGY'?'能量 ':'法力 ')+n(m):'无消耗'}
 return '<div class="tt-head"><span>'+esc(cost)+'</span><span>冷却 '+esc(cd)+'</span>'+(range?'<span>距离 '+esc(range)+'</span>':'')+'<span>'+r+' 级</span></div>'}
const lvl=u=>Math.min(18,Math.max(1,u.level||1)),byLvl=(a,b,u)=>a+(b-a)*(lvl(u)-1)/17;

const SPECS={
 longsword_hunter:{
  P:u=>text('气刃槽0～100：普攻命中英雄/大型野怪+23，小兵+12，建筑+6。开刃等级决定攻击力：无刃95% · 白刃100% · 黄刃105% · 红刃110%。红刃持续50秒，W突刺时减伤50%并霸体。'),
  0:u=>{let p=P('longsword_hunter').Q,r=rk(u,0);return header(u,0,'气刃 '+list(p.stage_gauge_cost),'每段 0.5 秒')+[1,2,3,4,5].map(k=>line(u,{r,label:'Q'+k,base:p['stage'+k+'_damage'],bad:p.stage_bonus_ad_ratio_pct[k-1],type:'physical'})).join('')+text('每段朝摇杆方向移动25码；Q5命中升刃；空中按Q为兜割。')},
  1:u=>{let p=P('longsword_hunter').W,r=rk(u,1);return header(u,1)+line(u,{r,label:'突刺',base:p.thrust_damage,bad:p.thrust_bonus_ad_ratio_pct,type:'physical'})+line(u,{r,label:'兜割每段',base:p.helm_tick_base_damage,bad:p.helm_tick_bonus_ad_ratio_pct,type:'physical',hits:p.helm_tick_count,note:'消耗1层刃'})+line(u,{r,label:'普通下戳',base:0,ad:p.fallback_total_ad_ratio_pct,type:'physical',note:'3段合计'})+text('前摇'+n(p.thrust_windup||0)+'秒（先小后撤）后冲刺'+n(p.dash_distance)+'码，判定'+n(p.thrust_range)+'码；命中减速'+pct(p.slow_pct)+'并腾空。空中按Q兜割：0.1秒内摇杆定方向，只伤剑身范围内的敌方英雄；落地后摇'+n(p.helm_landing_recovery||0)+'秒。')},
  2:u=>{let p=P('longsword_hunter').E,r=rk(u,2);return header(u,2)+line(u,{r,label:'回砍',base:p.return_damage,bad:p.return_bonus_ad_ratio_pct,type:'physical'})+text('清空气刃并后撤'+n(p.backstep_distance)+'码（无敌、霸体），再回砍。成功规避敌方伤害且回砍命中：回满气刃，0.5秒内Q变为气刃派生。')},
  3:u=>{let p=P('longsword_hunter').R,q=P('longsword_hunter').RELEASE,r=rk(u,3);return header(u,3,'无消耗','成功 '+hcd(u,at(p.success_cooldown,r))+' 秒 / 失败 '+hcd(u,at(p.spirit_iai_cooldown,r))+' 秒')+line(u,{r,label:'完美居合',base:p.spirit_iai_base_damage,bad:p.spirit_iai_bonus_ad_ratio_pct,type:'physical'})+line(u,{r,label:'失败居合',base:p.spirit_iai_base_damage,bad:p.spirit_iai_bonus_ad_ratio_pct,mult:p.failed_counter_damage_pct,type:'physical',note:'半伤'})+line(u,{r,label:'小居合',base:0,ad:p.small_iai_total_ad_ratio_pct,type:'physical',note:'两刀合计'})+line(u,{r:rk(u,1),label:'解放斩每段',base:q.tick_base_damage,bad:q.tick_bonus_ad_ratio_pct,type:'physical',hits:q.damage_tick_count,note:'登龙落地后0.5秒内，消耗1层刃'})+text('收刀0.25秒，拔刀前后0.2秒内受到合法伤害=完美反击：眩晕0.5秒并升刃。红刃完美居合命中英雄/史诗野怪：回复8%已损失生命（每100额外AD +1%）。')}},
 dio:{
  P:u=>{let p=P('dio').P;return text('致命伤时倒地'+n(p.revive_delay)+'秒（免伤、不可选中），随后恢复'+pct(p.revive_hp_pct)+'最大生命，冷却'+n(p.cooldown)+'秒。普攻造成125%总AD物理伤害，攻速固定0.7。')},
  0:u=>{let p=P('dio').Q,r=rk(u,0);return header(u,0,'能量 '+n(p.energy_cost))+line(u,{r,label:'每拳',base:p.damage_per_punch,...(p.total_ad_ratio_pct!==undefined?{ad:p.total_ad_ratio_pct}:{bad:p.bonus_ad_ratio_pct}),type:'physical',hits:p.min_punch_count+'～'+p.max_punch_count})+text(n(p.cast_duration)+'秒内打完；每拳附带'+pct(p.on_hit_effectiveness_pct)+'攻击特效；范围'+n(p.range)+'×'+n(p.width)+'；对小兵和野怪×'+n(p.non_champion_damage_multiplier)+'。每拳命中英雄/大型野怪回复1%已损失生命。')},
  1:u=>{let p=P('dio').W,r=rk(u,1);return header(u,1,'能量 '+n(p.energy_cost))+line(u,{r,label:'每把飞刀',base:p.base_damage_per_knife,...(p.total_ad_ratio_pct!==undefined?{ad:p.total_ad_ratio_pct}:{bad:p.bonus_ad_ratio_pct}),type:'physical',hits:p.min_knife_count+'～'+p.max_knife_count})+text('环形飞刀0.75秒后射向圆心并穿过。时停结束后0.25秒内命中被冻结的敌人伤害×'+n(p.marked_damage_multiplier)+'。')},
  2:u=>{let p=P('dio').E;return header(u,2,'能量 '+n(p.energy_cost||0))+text('前摇'+n(p.windup)+'秒后瞬移最远'+n(p.teleport_range)+'码，可穿墙；之后'+n(p.move_speed_duration)+'秒移速+'+pct(p.move_speed_bonus_pct)+'。')},
  3:u=>{let p=P('dio').R,r=rk(u,3),base=at(p.damage_settlement_base_pct,r),m=base+bonus(u)*p.damage_settlement_pct_per_total_ad;return header(u,3,'能量 '+n(p.energy_cost))+'<div class="tt-line"><span class="tt-k">结算倍率</span> '+esc(list(Array.isArray(p.damage_settlement_base_pct)?p.damage_settlement_base_pct.map(v=>v*100):p.damage_settlement_base_pct*100))+'% + 每点额外AD 0.1% = <b>'+n(m*100)+'%</b></div>'+text('半径'+n(p.radius)+'领域内的敌人和飞行物时间停止，最长'+n(p.max_duration)+'秒（1秒后可再按R提前结束）。期间对其造成的伤害在结束时按倍率统一结算。')}},
 sett:{
  P:u=>{let p=P('sett').P;return text('左右拳交替，右拳出拳速度×'+n(p.right_punch_speed_multiplier)+'，右拳额外')+line(u,{r:1,label:'右拳额外',base:p.right_punch_damage_per_level*lvl(u),bad:p.right_punch_bonus_ad_ratio,type:'physical'})+text('生命越低回复越快。')},
  0:u=>{let p=P('sett').Q,r=rk(u,0);return header(u,0)+line(u,{r,label:'每拳',base:p.damage_flat,type:'physical',extra:pct(p.target_max_hp_pct)+'目标最大生命',hits:p.empowered_attacks})+text('冲向敌方英雄时移速+'+pct(p.bonus_ms)+'（'+n(p.duration)+'秒），强化接下来2次普攻。')},
  1:u=>{let p=P('sett').W,s=u.skills[1],r=rk(u,1),grit=u.settState?.grit??u.grit??0;return header(u,1)+line(u,{r,label:'轰拳',base:s.damage,type:'physical',extra:pct(p.center_damage_pct)+'豪意（每点额外AD +'+n(p.center_damage_bonus_ad_increment*100)+'%）',note:'中间窄条为'+'真实伤害'})+text('消耗全部豪意（当前'+n(grit)+'）转化为护盾（3秒），前方梯形区域长'+n(s.range)+'，中间造成真实伤害，两侧造成物理伤害。')},
  2:u=>{let p=P('sett').E,r=rk(u,2);return header(u,2)+line(u,{r,label:'伤害',base:p.damage,ad:p.total_ad_ratio,type:'physical'})+text('前摇0.25秒，双向拉拽两侧各'+n(u.skills[2].range)+'码（宽'+n(u.skills[2].width)+'）。两侧都拉到敌人：眩晕'+n(p.stun_duration)+'秒；否则减速'+pct(p.slow)+'。')},
  3:u=>{let p=P('sett').R,r=rk(u,3);return header(u,3)+line(u,{r,label:'落地伤害',base:p.damage,bad:p.bonus_ad_ratio,type:'physical',extra:list(p.victim_bonus_hp_ratio.map(v=>v*100))+'%被抓目标额外生命'})+text('压制敌方英雄并抱摔，落地范围伤害（边缘最低40%）并减速'+pct(p.slow)+'。')}},
 cassidy:{
  0:u=>{let p=P('cassidy').Q,r=rk(u,0),ammo=u.cassidyState?.ammo??6;return header(u,0,'无消耗')+line(u,{r,label:'每发子弹',base:p.damage,bad:p.bonus_ad_ratio,type:'physical',hits:ammo,note:'当前弹匣 '+ammo+' 发，可暴击（175%）'})+text(u.skills[0].desc)},
  3:u=>{let p=P('cassidy').R,r=rk(u,3);return header(u,3,'无消耗')+line(u,{r,label:'每个目标（×1）',base:p.damage,bad:p.bonus_ad_ratio,type:'physical',extra:list((p.missing_hp_ratio||[]).map(v=>v*100))+'%目标已损失生命值',note:'基础+额外AD部分满叠伤 ×'+n(p.charge_max_mult)+'；已损失生命值部分不叠加；不能暴击'})+text(u.skills[3].desc)}},
 yasuo:{
  // 暴击伤害实时计算，全局暴击伤害或装备改动后不用再改文字
  0:u=>{let s=u.skills[0],r=rk(u,0),crit=(C.baseCritMultiplier??1.75)+(u.critDamageBonus||0)-(P('yasuo').P.crit_damage_penalty??.1);return header(u,0)+line(u,{r,label:'伤害',base:s.damage,ad:s.adRatio,type:'physical'})+line(u,{r,label:'暴击时',base:s.damage,ad:s.adRatio*crit,type:'physical',note:'攻击力部分按暴击伤害 '+pct(crit)+' 算'})+text(short(s.desc))}},
 darius:{
  P:u=>{let p=P('darius').P;return line(u,{r:1,label:'出血（5秒）',base:+byLvl(p.bleed_base_min,p.bleed_base_max,u).toFixed(1),bad:p.bleed_bonus_ad_ratio,type:'physical',note:'每层，最多5层'})+text('叠满5层触发血怒：攻击力+'+n(byLvl(p.noxian_might_ad_min,p.noxian_might_ad_max,u))+'，持续'+n(p.noxian_might_duration)+'秒。')},
  0:u=>{let p=P('darius').Q,r=rk(u,0);return header(u,0)+text('斧柄半径 '+(+p.inner_radius.toFixed(2))+' 码，斧刃外沿 '+p.outer_radius+' 码。')+line(u,{r,label:'外圈',base:p.outer_damage,ad:p.outer_ad_ratio,type:'physical'})+line(u,{r,label:'内圈',base:p.inner_damage,ad:p.inner_ad_ratio,type:'physical'})+text('前摇'+n(p.windup)+'秒。外圈每命中一名英雄回复'+pct(p.heal_missing_hp_per_target)+'已损失生命（最多'+pct(p.heal_missing_hp_cap)+'）。')},
  1:u=>{let p=P('darius').W,r=rk(u,1);return header(u,1)+line(u,{r,label:'强化普攻额外',base:0,ad:p.total_ad_bonus_ratio,type:'physical'})+text('下次普攻减速'+pct(p.slow)+'（'+n(p.slow_duration)+'秒）；击杀返还法力和一半冷却。')},
  2:u=>{let p=P('darius').E,r=rk(u,2);return header(u,2)+text('被动：护甲穿透'+list(p.armor_penetration.map(v=>+(v*100).toFixed(2)))+'%（与装备穿透直接相加）。主动：扇形拉拽到身前，击飞'+n(p.airborne_duration)+'秒，落地减速'+pct(p.landing_slow_pct)+'。')},
  3:u=>{let p=P('darius').R,r=rk(u,3),stacks=Math.min(p.max_bleed_stacks,0);return header(u,3)+line(u,{r,label:'断头台',base:p.base_true_damage,ad:p.total_ad_ratio,type:'true',note:'每层出血+20%，5层翻倍'})+text('击杀刷新R并触发血怒。')}},
 anvil:{
  0:u=>{let p=P('anvil').Q,r=rk(u,0),mx=u.maxHp||0;return header(u,0,'能量 '+list(p.energy_cost))+line(u,{r,label:'满蓄力',base:p.damage,ad:p.ad_ratio||0,bad:p.bonus_ad_ratio,type:'physical',extra:p.maxhp_ratio?pct(p.maxhp_ratio)+'自身最大生命':'',extraVal:p.maxhp_ratio*mx,mult:p.max_damage_ratio||1,note:p.max_damage_ratio?'（满蓄力×'+pct(p.max_damage_ratio)+'）':''})+line(u,{r,label:'强化Q',base:p.empowered_damage,ad:p.empowered_ad_ratio||0,bad:p.empowered_bonus_ad_ratio,type:'physical',extra:p.empowered_maxhp_ratio?pct(p.empowered_maxhp_ratio)+'自身最大生命':'',extraVal:p.empowered_maxhp_ratio*mx,mult:p.max_damage_ratio||1,note:p.max_damage_ratio?'（满蓄力×'+pct(p.max_damage_ratio)+'）':''})+text('按住蓄力最长1秒：距离、伤害（'+pct(p.min_damage_ratio)+'→'+pct(p.max_damage_ratio||1)+'）、击退随蓄力提高。另加目标已损失生命'+pct(p.missing_hp_base_pct)+'的伤害；撞墙/塔眩晕'+n(p.wall_stun)+'秒并再受一次同等伤害。')},
  1:u=>{let p=P('anvil').W;return header(u,1,'能量 '+list(p.energy_cost))+text('朝一个方向格挡'+n(p.duration)+'秒，正面'+n(p.arc_degrees)+'°伤害-'+pct(p.reduction)+'；格挡伤害累计达到阈值获得强化Q。')},
  2:u=>{let p=P('anvil').E,r=rk(u,2);return header(u,2,'能量 '+list(p.energy_cost))+line(u,{r,label:'落地扇形',base:p.damage,bad:p.bonus_ad_ratio,type:'physical'})+text('跃向目标点，前方90°扇形伤害并减速'+pct(p.slow)+'、击飞'+n(p.knockup)+'秒；落点周围扇形外的敌人受'+pct(p.impact_damage_ratio)+'伤害。')},
  3:u=>{let p=P('anvil').R,r=rk(u,3);return header(u,3,'能量 '+n(p.energy_cost))+line(u,{r,label:'中心伤害',base:p.damage,ad:p.ad_ratio||0,bad:p.bonus_ad_ratio,type:'physical',extra:pct(p.maxhp_ratio)+'自身最大生命',extraVal:p.maxhp_ratio*(u.maxHp||0)})+text('升空最多'+n(p.flight)+'秒（不可选中），坠落范围'+n(p.radius)+'；中心'+n(p.core_radius)+'码满伤并击飞，外圈随距离衰减到'+pct(p.min_falloff)+'。')}},
 great_sword:{
  0:u=>{let p=C.heroParams.great_sword,r=rk(u,0);return header(u,0,'无消耗','连招结束后 '+(liveCd(u,0)||hcd(u,at(p.Q.cooldown,r))+' 秒'))+[1,2,3].map(k=>line(u,{r,label:'Q'+k+'（一级蓄力）',base:p['Q'+k].damage,bad:p['Q'+k].bonus_ad_ratio,type:'physical'})).join('')+text('按住蓄力、松开挥砍；蓄力倍率 一级100% · 二级145% · 三级210%（过蓄165%）。Q3分两段（20%/80%），前段命中英雄则后段+20%。')},
  1:u=>{let p=C.heroParams.great_sword.W,r=rk(u,1);return header(u,1)+line(u,{r,label:'上挑',base:p.damage,bad:p.bonus_ad_ratio,type:'physical'})+line(u,{r,label:'相杀追加',base:p.offset_bonus_damage,bad:p.offset_bonus_ad_ratio,type:'physical'})+line(u,{r,label:'十字斩两段',base:p.cross_slash_damage,bad:p.cross_slash_ratio,type:'physical',extra:'第二段 '+list(p.cross_slash_damage_2)+'+'+pct(p.cross_slash_ratio_2)+'额外AD'})+text('准备0.65秒，期间正面挡下敌方英雄攻击即相杀：抵消伤害、反击、霸体0.6秒，0.8秒内按Q出十字斩。')},
  2:u=>{let p=C.heroParams.great_sword.E,r=rk(u,2);return header(u,2)+line(u,{r,label:'肩撞',base:p.damage,bad:p.bonus_ad_ratio,type:'physical'})+text('冲撞'+n(p.dash_distance)+'码，霸体并减伤'+pct(p.damage_reduction)+'；可在Q蓄力中使用并保留蓄力。')},
  3:u=>{let p=C.heroParams.great_sword.R,r=rk(u,3);return header(u,3)+line(u,{r,label:'落剑',base:p.damage,bad:p.bonus_ad_ratio,mult:1+p.full_charge_bonus,type:'physical',note:'已含满蓄力+50%'})+text('蓄力'+n(p.charge_duration)+'秒后落剑（350×180），命中英雄额外造成其'+pct(p.max_hp_damage)+'最大生命伤害。')}},
 // V20 空之律者：W 实时斩杀线（仅 W 触发，真实伤害白色）；R 实时波数与总伤害。
 herrscher_of_the_void:{
  1:u=>{let p=P('herrscher_of_the_void'),w=p.W,pp=p.P,r=rk(u,1),f=u.hovState?.fragments||0,t3=(u.hovState?.tier||0)>=3,dur=w.duration+(t3?(pp.w_duration_bonus_180||0):0),ticks=Math.round(dur/w.damage_tick_interval),per=at(w.damage_per_tick,r)+w.damage_tick_ap_ratio_pct*(u.ap||0),mode=u.hovState?.mode?1+(p.Q.damage_bonus_pct||0):1,
   unlocked=f>=pp.execute_unlock_fragments,th=pp.execute_base_pct+Math.floor(Math.max(f,pp.execute_unlock_fragments)/pp.execute_fragments_step)*pp.execute_bonus_pct_per_100_fragments;
   return header(u,1)+line(u,{r,label:'每跳',base:w.damage_per_tick,ap:w.damage_tick_ap_ratio_pct,mult:mode,type:'magic',note:mode>1?'律者模式×'+n(mode):''})+'<div class="tt-line"><span class="tt-k">满额</span> '+ticks+' 跳 = '+dmg('magic',n(per*mode*ticks)+' 魔法伤害')+'</div>'
    +'<div class="tt-line"><span class="tt-k">斩杀</span> '+(unlocked?'生命低于 '+dmg('true',pct(th))+' 的敌方英雄、小兵、非史诗野怪受到W伤害时直接斩杀（'+dmg('true','真实伤害')+'）':'未解锁（碎片 '+n(f)+'/'+n(pp.execute_unlock_fragments)+'），解锁后斩杀线 '+dmg('true',pct(th))+'，之后每 '+n(pp.execute_fragments_step)+' 碎片 +'+pct(pp.execute_bonus_pct_per_100_fragments))+'</div>'
    +text('空间牢笼持续'+n(dur)+'秒，每'+n(w.damage_tick_interval)+'秒造成一次伤害并向中心吸引；只有W的伤害能触发斩杀。'+(t3?'已强化（第3阶）：减速'+pct(pp.w_slow_pct_180||.3)+'。':''))},
  3:u=>{let p=P('herrscher_of_the_void'),R=p.R,r=rk(u,3),f=u.hovState?.fragments||0,s=u.hovState,enh=s?Math.min(R.enhancement_charge_limit||1,Math.max(0,(s.earned||0)-(s.consumed||0)))>0:false,
   normal=R.normal_hit_count+Math.floor(f/R.normal_hit_fragments_step),strong=R.enhanced_hit_count+Math.floor(f/R.enhanced_hit_fragments_step)*(R.enhanced_hits_per_step||1),per=at(R.damage_per_hit,r)+R.damage_per_hit_ap_ratio_pct*(u.ap||0),mode=s?.mode?1+(p.Q.damage_bonus_pct||0):1,waves=enh?strong:normal;
   return header(u,3)+line(u,{r,label:'每波',base:R.damage_per_hit,ap:R.damage_per_hit_ap_ratio_pct,mult:mode,type:'magic',note:mode>1?'律者模式×'+n(mode):''})
    +'<div class="tt-line"><span class="tt-k">本次'+(enh?'（强化）':'')+'</span> '+waves+' 波 = '+dmg('magic',n(per*mode*waves)+' 魔法伤害')+'</div>'
    +'<div class="tt-line"><span class="tt-k">'+(enh?'普通':'强化')+'</span> '+(enh?normal:strong)+' 波 = '+dmg('magic',n(per*mode*(enh?normal:strong))+' 魔法伤害')+' <small>'+(enh?'':'持有强化R时')+'</small></div>'
    +text('前摇'+n(R.windup)+'秒升空开启空间，随后从空间门连续发射亚空之矛（真实飞行与碰撞，可被风墙阻挡、格挡反弹）。普通'+R.normal_hit_count+'波，每'+R.normal_hit_fragments_step+'碎片+1波；强化'+R.enhanced_hit_count+'波，每'+R.enhanced_hit_fragments_step+'碎片+1波。当前碎片 '+n(f)+'，强化R '+(enh?'可用':'未就绪')+'。')}
}
};

// 通用：其它英雄用技能对象上的 damage / adRatio / bonusAdRatio / apRatio 计算，说明取前两句。
function short(desc){let t=String(desc||'').split(/冷却 [\d./]+ ?秒 ·|\n/)[0].trim(),parts=t.split('。').filter(Boolean);return parts.slice(0,2).join('。')+(parts.length?'。':'')}
// 借招面板只展示当前大招参与转化的伤害项，避免再从原英雄的描述解析一次。
function loanDamage(u,s,r){
 const src=s.stolenFrom,p=P(src).R,c=s.adConversion;
 function scaled(label,base,ad,bad,opts={}){
  const ap=(at(ad,r)||0)*c.total+(at(bad,r)||0)*c.bonus;
  return line(u,{r,label,base:at(base,r),ad:at(ad,r),bad:at(bad,r),ap,type:s.damageType,skipZero:true,...opts})
 }
 if(src==='xuefeng'){
  const weak=p.vital_base_maxhp_true_damage_pct+(p.vital_bonus_pct_per_100_bonus_ad||0)*ChampionRules.ultimateAD(u,'bonus')/100
   +(p.vital_bonus_pct_per_100_total_ad||0)*ChampionRules.ultimateAD(u,'total')/100;
  return scaled('每段斩击',0,p.total_ad_ratio_per_strike_pct,0,{hits:p.strike_count})+text('每处弱点造成目标最大生命 '+pct(weak)+' 的真实伤害')
 }
 if(src==='longsword_hunter')return scaled('小居合合计',0,p.small_iai_total_ad_ratio_pct,0)
  +scaled('居合反击',p.spirit_iai_base_damage,0,p.spirit_iai_bonus_ad_ratio_pct);
 if(src==='dio'){
  const rate=at(p.damage_settlement_base_pct,r)+p.damage_settlement_pct_per_total_ad*ChampionRules.ultimateAD(u,c.total?'total':'bonus');
  return text('时停伤害结算倍率 '+pct(rate))
 }
 const extra=src==='anvil'?{extra:pct(p.maxhp_ratio)+'最大生命',extraVal:p.maxhp_ratio*u.maxHp}:
  src==='great_sword'?{mult:1+p.full_charge_bonus,note:'已计满蓄力'}:{};
 return scaled(src==='genji'?'每刀':'基础段',s.damage,s.adRatio,s.bonusAdRatio,extra)
}
function generic(u,i){let s=u.skills[i],r=rk(u,i),html=header(u,i);
 if(i===3&&s.stolenFrom&&s.adConversion){
  return html+loanDamage(u,s,r)+text(s.desc.split('\n').at(-1))+text(short(s.desc))
 }
 if(i===3&&u.hero==='chainbreaker'&&!s.stolenFrom)return html+text(s.desc);
 if(Array.isArray(s.damage)||(typeof s.damage==='number'&&s.damage>0)){let type=s.damageType==='magic'?'magic':s.damageType==='true'?'true':'physical';html+=line(u,{r,label:'伤害',base:s.damage,ad:s.adRatio,bad:s.bonusAdRatio,ap:s.apRatio,type})}
 if(Array.isArray(s.shield)||s.shield>0)html+='<div class="tt-line"><span class="tt-k">护盾</span> '+esc(list(s.shield))+(s.apRatio&&!s.damage?' + '+pct(at(s.apRatio,r))+'AP':'')+'</div>';
 html+=textDamage(u,i,s.desc);return html+text(short(s.desc))}
// 从技能描述中识别"基础值 + 系数"写法，按当前等级与实时属性算出具体数值，所有英雄通用。
function textDamage(u,i,desc){let r=rk(u,i),out='',seen=new Set,stat={'额外AD':bonus(u),'总AD':u.attack||0,'AD':u.attack||0,'攻击力':u.attack||0,'AP':u.ap||0,'法强':u.ap||0,'法术强度':u.ap||0,'最大生命':u.maxHp||0,'自身最大生命':u.maxHp||0,'额外生命':Math.max(0,(u.maxHp||0)-(u.baseStats?.hp||u.maxHp||0))};
 let re=/(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)*)((?:\s*[+＋]\s*(?:\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)*)%\s*(?:额外AD|总AD|AD|攻击力|AP|法术强度|法强|自身最大生命|最大生命|额外生命))+)/g,m;
 if(u.hero==='xuefeng'&&i===3)re.lastIndex=1e9; while((m=re.exec(String(desc||'').split('\n')[0]))){let key=m[0].replace(/\s/g,'');if(seen.has(key))continue;seen.add(key);let bases=m[1].split('/').map(Number),total=at(bases,r),parts=[];
  for(let c of m[2].matchAll(/(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)*)%\s*(额外AD|总AD|AD|攻击力|AP|法术强度|法强|自身最大生命|最大生命|额外生命)/g)){let v=at(c[1].split('/').map(Number),r)/100;total+=v*(stat[c[2]]||0)}
  let after=String(desc).slice(m.index+m[0].length,m.index+m[0].length+24),before=String(desc).slice(Math.max(0,m.index-14),m.index),type=/真实/.test(after)?'true':/魔法/.test(after)?'magic':/物理/.test(after)?'physical':null,heal=/(回复|恢复|治疗)/.test(before+after.slice(0,6)),shield=/护盾/.test(before+after.slice(0,6));
  let label=(before.match(/([一-龥]{1,6})[：:]?\s*$/)||[])[1]||'数值';
  out+='<div class="tt-line"><span class="tt-k">'+esc(label)+'</span> '+esc(m[0].replace(/\s+/g,''))+' = '+(heal?'<span style="color:#6ee07a;font-weight:600">'+n(total)+' 治疗</span>':shield?'<span style="color:#d9e6ee;font-weight:600">'+n(total)+' 护盾</span>':type?dmg(type,n(total)+' '+TYPE[type]+'伤害'):'<b>'+n(total)+'</b>')+'</div>'}
 if(u.hero==='illaoi'){let p=P('illaoi'),G=window.ChampionRules?.growthFactor,lv=u.level||1,base=p.P.base_tentacle_damage_min+(p.P.base_tentacle_damage_max-p.P.base_tentacle_damage_min)*(G?G(lv)/G(18):(lv-1)/17),q=u.skillRanks?.[0]?at(p.Q.damage_bonus_pct??p.Q.tentacle_damage_bonus,u.skillRanks[0]):0,raw=(base+(p.P.tentacle_total_ad_ratio_pct??p.P.total_ad_ratio)*(u.attack||0)+(p.P.tentacle_ap_ratio_pct??p.P.ap_ratio)*(u.ap||0))*(1+q);
  if(i===0||i===-1)out+='<div class="tt-line"><span class="tt-k">触手每击</span> '+n(base)+' + '+pct(p.P.tentacle_total_ad_ratio_pct??p.P.total_ad_ratio)+'AD + '+pct(p.P.tentacle_ap_ratio_pct??p.P.ap_ratio)+'AP × (1+'+pct(q)+') = '+dmg('physical',n(raw)+' 物理伤害')+'</div>';
  if(i===1){let w=p.W,rr=r;out+='<div class="tt-line"><span class="tt-k">强化普攻额外</span> '+dmg('physical','目标最大生命 '+pct(at(w.max_hp_pct,rr)+w.extra_pct_per_100_ad*(u.attack||0)/100)+'（最低 '+n(at(w.minimum_bonus_damage,rr))+'）物理伤害')+'</div>'}
  if(i===2){let e=p.E;out+='<div class="tt-line"><span class="tt-k">灵魂传导</span> '+pct(at(e.damage_transfer_base_pct??e.transfer_base_pct,r)+(e.damage_transfer_per_100_total_ad_pct??e.transfer_per_100_ad)*(u.attack||0)/100)+'</div>'}}
 if(u.hero==='zarya'){let p=P('zarya'),pp=p.P,en=u.v11State?.energy||0,mult=1+(pp.damage_per_energy||0)*en;if(i===-1&&pp.aa_interval){let lv=Math.max(0,Math.min(1,((u.level||1)-1)/17)),d=(pp.aa_base_min+(pp.aa_base_max-pp.aa_base_min)*lv+pp.aa_ad_ratio*(u.attack||0)+pp.aa_maxhp_ratio*(u.maxHp||0)+pp.aa_ap_ratio*(u.ap||0))*mult,r=pp.aa_radius_min+(pp.aa_radius_max-pp.aa_radius_min)*Math.min(1,en/pp.energy_max);out+='<div class="tt-line"><span class="tt-k">粒子榴弹</span> '+dmg('magic',n(d)+' 魔法伤害')+' · 爆炸半径 '+n(r)+'（当前能量 '+n(Math.round(en))+'）</div>'}
  if(i===3&&p.R.maxhp_ratio){out='<div class="tt-line"><span class="tt-k">含最大生命与能量</span> '+dmg('magic',n((at(p.R.base_damage,r)+p.R.ap_ratio*(u.ap||0)+p.R.maxhp_ratio*(u.maxHp||0))*(1+(p.R.damage_per_energy??pp.damage_per_energy??0)*en))+' 魔法伤害')+'</div>'}
  if(i===0&&p.Q.laser_dps){let q=p.Q,d=(at(q.laser_dps,r)+q.laser_maxhp_ratio*(u.maxHp||0)+q.laser_ap_ratio*(u.ap||0))*mult;out='<div class="tt-line"><span class="tt-k">激光每秒</span> '+dmg('magic',n(d)+' 魔法伤害')+' · 每次 '+n(d*q.laser_tick)+'（已计能量 ×'+n(mult)+'）</div>'}}
 if(u.hero==='xuefeng'&&i===-1){let p=P('xuefeng').R;if(p.vital_heal_flat){let one=p.vital_base_maxhp_true_damage_pct+p.vital_bonus_pct_per_100_bonus_ad*bonus(u)/100,lv=Math.max(0,Math.min(1,((u.level||1)-1)/17));out+='<div class="tt-line"><span class="tt-k">弱点</span> '+dmg('true',pct(one)+' 目标最大生命 真实伤害')+' · <span style="color:#6ee07a;font-weight:600">回复 '+n(p.vital_heal_flat[0]+(p.vital_heal_flat[1]-p.vital_heal_flat[0])*lv)+' 生命</span></div>'}}
 if(u.hero==='xuefeng'&&i===3){let p=P('xuefeng').R;if(p.vital_bonus_pct_per_100_bonus_ad!=null){let one=p.vital_base_maxhp_true_damage_pct+p.vital_bonus_pct_per_100_bonus_ad*bonus(u)/100,lv=Math.max(0,Math.min(1,((u.level||1)-1)/17)),hp=p.vital_heal_flat?p.vital_heal_flat[0]+(p.vital_heal_flat[1]-p.vital_heal_flat[0])*lv:0,ps=at(p.heal_per_second,r)+p.heal_per_second_bonus_ad_ratio*bonus(u);
  out+='<div class="tt-line"><span class="tt-k">每处弱点</span> '+dmg('true',pct(one)+' 目标最大生命 真实伤害')+'（4处合计 '+pct(one*4)+'）</div><div class="tt-line"><span class="tt-k">击破弱点</span> <span style="color:#6ee07a;font-weight:600">回复 '+n(hp)+' 生命</span> · 2秒内衰减的20%移速</div><div class="tt-line"><span class="tt-k">回血阵</span> <span style="color:#6ee07a;font-weight:600">每秒 '+n(ps)+'，持续2～5秒（最多 '+n(ps*5)+'）</span></div>'}}
 return out}

function html(u,i){if(!u?.skills?.[i])return null;let spec=SPECS[u.hero]?.[i];try{return '<b>'+esc(u.skills[i].name)+'</b>'+(spec?spec(u):generic(u,i))}catch(e){return null}}
function passive(u){let spec=SPECS[u.hero]?.P,h=C.heroes[u.hero];if(!h?.passive)return null;try{return '<b>被动 · '+esc(h.passive.name)+'</b>'+(spec?spec(u):textDamage(u,-1,h.passive.desc)+text(short(h.passive.desc)))}catch{return null}}
window.SkillTooltipV20={html,passive,colorize};
if(typeof document!=='undefined'&&document.head&&!document.getElementById('ttV20Style')){let st=document.createElement('style');st.id='ttV20Style';st.textContent='#skillDescription .tt-head{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#skillDescription .tt-head span{padding:2px 7px;border-radius:4px;background:#ffffff14;font-size:11px;color:#d9e6ee}#skillDescription .tt-line{margin:3px 0;line-height:1.45}#skillDescription .tt-k{color:#e9d49a;font-weight:600}#skillDescription .tt-line small{color:#9fb2bd}#skillDescription .tt-text{margin-top:6px;color:#c9d6de;line-height:1.5}';document.head.appendChild(st)}
})();
