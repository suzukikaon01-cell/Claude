/* V21 统一技能说明：全部英雄的被动和 Q/W/E/R 都按同一种格式生成，数字全部读取当前生效的参数，改数值不用再改文字。
 * 顺序固定：冷却 · 消耗 · 距离 → 机制说明 → 每项数值一行（基础 + 加成 = 当前值 类型）→ 宽度 · 半径 · 弹速 · 前摇。
 * 四处共用：对局中的技能提示、英雄详情、按钮悬停文字、开局前的技能简介（skill.desc）。
 * 必须在所有改数值的脚本之后加载。 */
(()=>{'use strict';
const C=window.GAME_CONFIG;if(!C||window.SkillText)return;
const H=C.heroes,HP=C.heroParams,KEYS='QWER';
const COLOR={physical:'#ff9a3c',magic:'#5aa9ff',true:'#ffffff',heal:'#6ee07a',shield:'#d9e6ee',plain:'#ffe08a'};
const TYPE={physical:'物理伤害',magic:'魔法伤害',true:'真实伤害',heal:'治疗',shield:'护盾',plain:''};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const n=v=>{v=+v;const a=Math.abs(v);return String(+v.toFixed(a>=100?1:a>=10?1:2))};
const sec=v=>String(+(+v).toFixed(3));// 1 秒以内的前摇保留三位，免得 0.175 显示成 0.17
const live2=v=>n(Math.abs(v)>=100?Math.round(v*10)/10:v);
// 当前正在生成哪个技能：等级、显示几级、借用转化比例
let X={rank:1,ranks:[1,1,1,1],count:[5,5,5,3],i:0,conv:null,u:null};
const at=(v,i=X.i)=>Array.isArray(v)?v[Math.min(v.length,Math.max(1,X.ranks[i]||1))-1]:v;
// 随技能等级变化的数值写成 A/B/C；用占位符记住是哪个技能的等级，显示时把当前等级那一项标亮
const list=(v,f,i=X.i)=>{if(!Array.isArray(v))return f(v);let a=v.slice(0,X.count[i]).map(f);if(a.every(x=>x===a[0]))return a[0];return '\uE000'+i+a.join('\uE001')+'\uE002'};
const L=(v,i)=>list(v,n,i);
const PC=(v,i)=>list(v,x=>n(x*100),i)+'%';
const show=(t,f)=>String(t).replace(/\uE000(\d)([^\uE002]*)\uE002/g,(_,i,body)=>f(body.split('\uE001'),+i));
const plain=t=>show(t,a=>a.join('/'));
const html=t=>show(esc(t),(a,i)=>X.u?a.map((v,k)=>k===Math.min(a.length,Math.max(1,X.ranks[i]||1))-1?'<b class="tt-cur">'+v+'</b>':v).join('/'):a.join('/'));
const lvl=u=>Math.min(18,Math.max(1,u?.level||1)),byLvl=(a,b)=>a+(b-a)*(lvl(X.u)-1)/17;
const bonusAD=u=>Math.max(0,(u.attack||0)-(u.baseAttack??u.attack??0)),bonusHP=u=>u.bonusHp??Math.max(0,(u.maxHp||0)-(u.baseStats?.hp||u.maxHp||0));
/* 一行数值。base 基础值；pl:[基础, 每级] 随英雄等级；lv:[1级,18级] 线性成长；ad 总AD、bad 额外AD、ap AP、hp 自身最大生命、bhp 额外生命；
 * tp 只能对着目标算的百分比 {base, per 每 100 点加成, stat:'ad'|'bad', of 目标的什么}；x 其他文字，要配合 now 给出当前值；
 * mult 整体倍率；hits 次数；note 备注；slot 用哪个技能的等级 */
function D(label,o){
 const i=o.slot??X.i,u=X.u,ult=i===3&&!['heal','shield'].includes(o.type)&&window.ChampionRules?.ultimateAD,parts=[],AD=()=>ult?ChampionRules.ultimateAD(u,'total'):u.attack||0,BAD=()=>ult?ChampionRules.ultimateAD(u,'bonus'):bonusAD(u);
 if(o.lv)parts.push(n(o.lv[0])+'～'+n(o.lv[1])+'（随等级）');
 if(o.pl)parts.push((o.pl[0]?n(o.pl[0])+' + ':'')+n(o.pl[1])+'×等级');
 if(Array.isArray(o.base)?o.base.some(v=>v):o.base)parts.push(L(o.base,i));
 const add=(v,name)=>{if(Array.isArray(v)?v.some(x=>x):v)parts.push(PC(v,i)+' '+name)};
 add(o.ad,'AD');add(o.bad,'额外AD');add(o.ap,'AP');
 if(X.conv&&ult&&(o.ad||o.bad)){/* 缚链者借来的大招：AD 加成按比例附带 AP */const g=(v,k)=>(Array.isArray(v)?v[k]:v)||0;add([0,1,2].map(k=>g(o.ad,k)*X.conv.total+g(o.bad,k)*X.conv.bonus),'AP')}
 add(o.hp,'最大生命');add(o.bhp,'额外生命');
 if(o.x)parts.push(o.x);
 let tp=null;if(o.tp){const t=o.tp;parts.push(PC(t.base,i)+' '+t.of+(t.per?'（每 100 '+(t.stat==='ad'?'AD':'额外AD')+' +'+n(t.per*100)+'%）':''));if(u)tp=n((at(t.base,i)+(t.per||0)*(t.stat==='ad'?AD():BAD())/100)*100)+'% '+t.of}
 let total=null;
 if(u){total=o.now??((o.lv?byLvl(...o.lv):0)+(o.pl?o.pl[0]+o.pl[1]*(u.level||1):0)+(at(o.base,i)||0)+(at(o.ad,i)||0)*(o.ad?AD():0)+(at(o.bad,i)||0)*(o.bad?BAD():0)+(at(o.ap,i)||0)*(u.ap||0)+(at(o.hp,i)||0)*(u.maxHp||0)+(at(o.bhp,i)||0)*bonusHP(u));if(o.mult)total*=o.mult}
 return{label,formula:parts.join(' + '),total,tp,type:o.type||'physical',hits:o.hits,note:o.note}}
// 对局中显示计入技能急速后的当前等级冷却，开局前显示全部等级
const haste=v=>X.u&&api.adjust?n(api.adjust(X.u,X.i,at(v))):L(v);
const V=(label,text)=>({label,text});
const mana=v=>(Array.isArray(v)?v.some(x=>x>0):v>0)?L(v)+' 法力':'无消耗',energy=v=>L(v)+' 能量';

/* 每个函数返回 {t 机制说明, r 数值行, cd 冷却文字, cost 消耗文字, range 距离（false 不显示）, g 尺寸与时间} */
const SPEC={
ashe:{
 P:({H})=>({t:`普攻和技能命中会使敌人减速 ${PC2(H.passive.slow)}（随等级），持续 ${n(H.passive.duration)} 秒。普攻已被减速的敌人时，伤害提高到 ${n(H.passive.frostDamageBase*100)}%，每 1% 暴击几率再加 ${n(H.passive.critDamageScaling)}%。暴击不直接增加伤害，而是把减速提高到 ${PC2(H.passive.critSlow)}，${n(H.passive.strongDuration)} 秒内降回普通减速。`}),
 Q:({s})=>({t:`普攻积累专注，最多 ${s.requiredFocus} 层，4 秒没有普攻后每秒掉一层。叠满后可施放：消耗全部专注并重置普攻，${n(s.duration)} 秒内攻速提高 ${PC(s.bonusAS)}，每次普攻射出 ${s.arrows} 支箭。`,r:[D('每次强化普攻合计',{ad:s.adRatio})],cost:L(s.mana)+' 法力 + '+s.requiredFocus+' 层专注',range:false}),
 W:({s})=>({t:`向前方扇形射出 ${L(s.arrows)} 支箭，每名敌人最多中一支，命中英雄时施加暴击级别的减速。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],g:{speed:s.projectileSpeed}}),
 E:({s,u})=>({t:`放出猎鹰飞向指定地点，照亮途经区域和终点周围，视野保留 ${n(s.visionDuration)} 秒。最多储存 ${s.maxCharges} 次。`,r:u?[V('当前',`储存 ${u.charges??s.maxCharges}/${s.maxCharges} 次`+(u.chargeTimer>0?`，下一次还需 ${Math.ceil(u.chargeTimer)} 秒`:''))]:[],cd:`${n(s.cd)} 秒，充能 ${L(s.recharge)} 秒`,g:{radius:s.visionRadius,speed:s.projectileSpeed}}),
 R:({s,p})=>({t:`射出一支水晶箭，命中第一名敌方英雄时使其眩晕 ${n(s.stunMin)}～${n(s.stunMax)} 秒（飞得越远越久），并对周围敌人造成同样的伤害和减速。`,r:[D('伤害',{base:s.damage,ap:s.apRatio,type:'magic'})],g:{width:s.projectileRadius*2,radius:s.radius,speed:n(s.projectileSpeed)+'～'+n(s.maxSpeed)}})},
garen:{
 P:({H})=>({t:`${H.passive.pause} 秒内没有受到敌方英雄伤害时，每 5 秒回复 ${n(H.passive.regenPct[0]*100)}%～${n(H.passive.regenPct[1]*100)}%（随等级）最大生命。`}),
 Q:({s})=>({t:`清除自身减速并重置普攻，移速提高 ${PC(s.speedBonus)}，持续 ${L(s.speedDuration)} 秒。${n(s.empowerDuration)} 秒内的下一次普攻距离增加 ${n(s.bonusRange)} 码，命中后沉默目标 ${n(s.silence)} 秒。冷却在强化结束后开始计算。`,r:[D('普攻额外伤害',{base:s.damage,ad:s.adRatio})],range:false}),
 W:({s})=>({t:`被动：每击杀一个单位，护甲和魔抗增加 ${n(s.resistPerKill)}（最多 ${s.maxStacks} 层，叠满后双抗再提高 ${PC(s.fullStackBonus)}）。主动：${n(s.duration)} 秒内受到的伤害降低 ${PC(s.damageReduction)}，最初 ${n(s.tenacityDuration)} 秒获得护盾和 ${PC(s.tenacity)} 韧性。`,r:[D('护盾',{base:s.shield,bhp:s.bonusHpRatio,type:'shield'})],range:false}),
 E:({s,u})=>({t:`旋转 ${n(s.duration)} 秒，期间可以移动并施放 Q、W；${n(s.recastAfter)} 秒后可再按一次提前结束。基础旋转 ${s.baseSpins} 次，每 ${PC(s.asPerSpin)} 额外攻速多转一次。对最近的敌人伤害提高 ${PC(s.closestBonus)}；同一英雄被击中 ${s.shredHits} 次后护甲降低 ${PC(s.armorShred)}，持续 ${n(s.shredDuration)} 秒。冷却在旋转结束后开始计算。`,r:[D('每次旋转',{base:s.damage,ad:s.adRatio,hits:u?window.ChampionRules.spinCount(u):s.baseSpins})],range:false,g:{radius:s.radius}}),
 R:({s})=>({t:'召唤巨剑处决一名敌方英雄。起手后目标走远也会命中。',r:[D('伤害',{base:s.damage,tp:{base:s.missingHpRatio,of:'目标已损失生命'},type:'true'})]})},
lux:{
 P:({H})=>({t:`伤害技能会标记敌人 ${n(H.passive.duration)} 秒，普攻或终极闪光命中被标记的敌人时引爆标记。`,r:[D('引爆',{lv:H.passive.damage,ap:H.passive.apRatio,type:'magic'})]}),
 Q:({s})=>({t:`射出一颗光球，禁锢最多 ${s.maxHits} 名敌人 ${n(s.root)} 秒。`,r:[D('伤害',{base:s.damage,ap:s.apRatio,type:'magic'})],g:{width:s.projectileRadius*2,speed:s.projectileSpeed}}),
 W:({s})=>({t:`为自己套上护盾并掷出法杖，法杖飞到尽头后折返。去程和回程碰到友方英雄都会再给一次护盾，拉克丝接回法杖时也会再得一次。护盾持续 ${n(s.shieldDuration)} 秒，可以叠加。`,r:[D('每次护盾',{base:s.shield,ap:s.apRatio,type:'shield'})],g:{width:s.projectileRadius*2,speed:n(s.projectileSpeed)+'～'+n(s.endSpeed)}}),
 E:({s})=>({t:`在目标处留下光球，区域内的敌人减速 ${PC(s.slow)}，离开后再持续 ${n(s.linger)} 秒。再次施放立即引爆，${n(s.duration)} 秒后自动引爆。`,r:[D('引爆',{base:s.damage,ap:s.apRatio,type:'magic'})],g:{radius:s.radius,speed:s.projectileSpeed}}),
 R:({s})=>({t:'蓄力后射出激光，命中直线上的所有敌人，并引爆他们身上的标记。蓄力时可以引爆透光奇点。',r:[D('伤害',{base:s.damage,ap:s.apRatio,type:'magic'})],g:{width:s.width}})},
zero:{
 P:({H,u})=>{const z=C.zeroEvolution;return{t:`零式每命中一名敌方英雄获得 ${H.passive.skillHit} 层熵增；击杀小兵或野怪 +${H.passive.minionKill}，击杀英雄 +${H.passive.heroKill}，助攻 +${H.passive.assist}。熵增永久保留，提高全部技能的效果；达到 ${z.thresholds.join('/')} 层时依次进化 Q/W/E/R。`,r:u?[V('当前',`${n(u.entropy||0)} 层`)]:[]}},
 Q:({s,u})=>{const z=C.zeroEvolution;return{t:`向一名敌人射出追踪数据弹，减速 ${PC(s.slowBase)}（每 100 层熵增 +${n(s.slowPerStack*10000)}%，最多 ${PC(s.slowCap)}），持续 ${n(s.slowDuration)} 秒。目标正被数据乱码标记时伤害提高 ${PC(s.comboMultiplier-1)}。进化（${z.thresholds[0]} 层）：命中后对 ${z.qSplashRadius} 码内最多 ${z.qSplashTargets} 名敌人造成 ${PC(z.qSplashRatio)} 伤害。`,r:[zeroRow('伤害',s,0,u)],g:{speed:s.projectileSpeed}}},
 W:({s,u})=>{const z=C.zeroEvolution;return{t:`${n(s.delay)} 秒后引爆目标区域，禁锢敌人 ${n(s.root)} 秒并标记 ${n(s.markDuration)} 秒，被标记的敌人受到零式和 EMP 的伤害提高。进化（${z.thresholds[1]} 层）：禁锢结束后留下 ${n(z.wFieldDuration)} 秒的区域，减速 ${PC(z.wFieldSlow)}。`,r:[zeroRow('伤害',s,1,u)],g:{radius:s.radius}}},
 E:({s,u})=>{const z=C.zeroEvolution;return{t:`隐身并免疫伤害 ${n(s.durationBase)} 秒（每 100 层熵增 +${n(s.durationPerStack*100)} 秒，最多 ${n(s.durationCap)} 秒），期间只能移动，结束时回复生命。进化（${z.thresholds[2]} 层）：结束后移速提高 ${PC(z.eMoveSpeed)}，持续 ${n(z.eMoveDuration)} 秒。`,r:[D('回复',{base:s.heal,ap:s.healApRatio,x:zeroStacks(s.healStackRatio,s.healStackSoftCap,s.healStackAfterCap),now:u?at(s.heal)+s.healApRatio*u.ap+window.ZeroGrowth.soft(u.entropy,s.healStackRatio,s.healStackSoftCap,s.healStackAfterCap):null,type:'heal'})],range:false}},
 R:({s,u})=>{const z=C.zeroEvolution;return{t:`对周围所有敌人造成伤害并沉默 ${n(s.silence)} 秒。目标正被数据乱码标记时伤害提高 ${PC(s.comboMultiplier-1)}。进化（${z.thresholds[3]} 层）：命中的敌人过载 ${n(z.rMarkDuration)} 秒，下一次零式额外造成 ${n(z.rMarkDamage)} + ${PC(z.rMarkApRatio)} AP 魔法伤害；${n(z.overlimitDuration)} 秒内的下一次零式还会在 ${z.chainRadius} 码内连续传导最多 ${z.chainTargets} 名敌人，每次造成 ${PC(z.chainRatio)} 伤害。`,r:[zeroRow('伤害',s,3,u)],range:false,g:{radius:s.radius}}}},
yasuo:{
 P:({p,u})=>({t:`移动积累剑意，攒满后受到英雄或野怪伤害时获得护盾，持续 ${n(p.shield_duration)} 秒。暴击几率翻倍，但暴击伤害降低 ${PC(p.crit_damage_penalty)}；超过 100% 的暴击几率，每 1% 转化为 ${n(p.overflow_crit_to_ad)} 攻击力。`,r:[D('护盾',{lv:[p.shield_min,p.shield_max],type:'shield'})]}),
 Q:({s,p,P,u})=>{const crit=(C.baseCritMultiplier??1.75)+(u?.critDamageBonus||0)-P.P.crit_damage_penalty;return{t:`向前突刺，对第一个敌人触发攻击特效。命中获得一层斩钢闪，持续 6 秒；两层时下一次改为射出旋风，击飞 ${n(p.tornado_airborne_duration)} 秒。踏前斩途中施放时变为环形斩击，之后 ${n(p.eq_attack_lock)} 秒内不能普攻。前摇随额外攻速从 ${n(p.windup_base)} 秒缩短到 ${sec(p.windup_min)} 秒（旋风最短 ${n(p.windup_min_tornado)} 秒）；冷却从 ${L(s.cd)} 秒缩短到 ${n(p.minimum_cooldown)} 秒，不受技能急速影响。`,r:[D('伤害',{base:s.damage,ad:s.adRatio}),D('暴击时',{base:s.damage,ad:s.adRatio*crit,note:'只放大 AD 部分，按暴击伤害 '+PC(crit)+' 算'})],g:{width:s.width,extra:`旋风距离 ${n(s.tornadoRange)} 码、宽 ${n(s.projectileRadius*2)} 码 · 环斩半径 ${n(s.eqRadius)} 码`,speed:s.projectileSpeed,windup:n(p.windup_base)+'～'+sec(p.windup_min)}}},
 W:({s,p})=>({t:`生成一道风墙，${n(p.travel_time)} 秒内向前推进 ${n(p.travel_distance)} 码，之后缓慢飘移，共持续 ${n(s.duration)} 秒。风墙挡下敌方的飞行道具，防御塔的攻击除外。`,range:false,g:{width:L(s.width)}}),
 E:({s,p})=>({t:`向目标方向冲刺固定距离，会从敌人身上穿过。对同一目标有 ${L(s.targetLock)} 秒单独冷却。每次施放叠一层，持续 ${n(p.stack_duration)} 秒，最多 ${p.max_stacks} 层，每层提高后续伤害。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio,ap:s.apRatio,type:'magic'}),D('每层额外',{base:p.stack_damage,bad:p.stack_bonus_ad_ratio,ap:p.stack_ap_ratio,type:'magic'})],g:{speed:n(p.dash_speed)+' + '+PC(p.dash_speed_ms_ratio)+' 移速'}}),
 R:({s,p})=>({t:`闪到一名浮空的敌方英雄身边，使附近所有浮空的敌人继续浮空 ${n(p.extend_airborne)} 秒，获得满剑意并清空斩钢闪层数。之后 ${n(p.penetration_duration)} 秒内，暴击无视 ${PC(p.penetration_bonus_armor)} 额外护甲。踏前斩途中先按 Q 再按 R 会先记住，环斩击飞敌人后立即释放。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],g:{radius:s.radius}})},
masteryi:{
 P:({p})=>({t:`${n(p.stack_duration)} 秒内每第 ${p.trigger_attacks} 次普攻会砍两剑，第二剑同样触发攻击特效；目标已死时改砍附近的敌人。`,r:[D('第二剑',{ad:p.total_ad_ratio-1})]}),
 Q:({s,p})=>({t:`变为不可选中，依次斩击最多 ${p.max_hits} 次，每次间隔 ${n(p.mark_interval)} 秒。对同一目标的后续斩击只造成 ${PC(p.repeat_target_ratio)} 伤害。可以暴击，暴击时伤害 160%。每次普攻使剩余冷却减少 ${n(p.attack_cdr)} 秒。`,r:[D('伤害',{base:s.damage,ad:s.adRatio}),D('对小兵和野怪额外',{base:s.minionBonus})],g:{extra:`连斩搜索范围 ${n(s.chainRadius)} 码`}}),
 W:({s,p})=>({t:`重置普攻并引导最多 ${n(p.max_duration)} 秒，每秒叠一层双重打击，生命越低治疗越高（最多翻倍）。前 ${n(p.initial_duration)} 秒受到的伤害降低 ${PC(p.initial_reduction)}，之后降低 ${PC(s.reduction)}（真实伤害除外）。移动、攻击或被控制会打断。`,r:[D('每秒回复',{base:s.heal,ap:s.healApRatio,type:'heal'})],range:false}),
 E:({s,p})=>({t:`被动：无极剑道不在冷却时，攻击力提高 ${PC(p.passive_ad_bonus)}。主动：${n(p.duration)} 秒内普攻附带真实伤害。`,r:[D('普攻附带',{base:s.damage,bad:s.bonusAdRatio,type:'true'})],range:false}),
 R:({s,p})=>({t:`${n(p.duration)} 秒内移速提高 ${PC(s.speedBonus)}、攻速提高 ${PC(s.bonusAS)}，免疫减速。参与击杀英雄时延长 ${n(p.takedown_extend)} 秒，并使 Q、E 的剩余冷却减少 ${PC(p.other_basic_remaining_cd_reduction)}，W 减少 ${PC(p.w_remaining_cd_reduction)}。`,range:false})},
khazix:{
 P:({p})=>({t:`离开敌方视野后，下一次对英雄的普攻附带伤害并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。${n(p.isolation_radius)} 码内没有友军的敌人视为孤立无援。`,r:[D('普攻附带',{lv:[p.bonus_base_damage_min,p.bonus_base_damage_max],bad:p.bonus_ad_ratio,type:'magic'})]}),
 Q:({s,p})=>({t:`对目标造成伤害，对孤立无援的目标伤害提高 ${PC(p.isolation_bonus)}。进化：技能距离和普攻距离增加 ${n(p.evolve_range_bonus)} 码，命中孤立无援的目标时返还 ${PC(p.evolve_isolated_cdr)} 冷却。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio}),D('对孤立目标',{base:s.damage.map?.(v=>v*(1+p.isolation_bonus))??s.damage,bad:s.bonusAdRatio*(1+p.isolation_bonus)})]}),
 W:({s,p})=>({t:`射出一枚尖刺，命中后爆炸；卡兹克在爆炸范围内时回复生命。进化：射出 ${p.evolved_projectiles} 枚尖刺，命中的敌人减速 ${PC(p.evolved_slow)} 并暴露位置，持续 ${n(p.evolved_slow_duration)} 秒。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio}),D('回复',{base:s.heal,ap:s.healApRatio,type:'heal'})],g:{width:s.projectileRadius*2,radius:s.radius,speed:s.projectileSpeed}}),
 E:({s,p})=>({t:`跃向目标地点，落地时伤害周围敌人，并使敌方英雄减速 ${PC(p.slow_pct)}，持续 ${n(p.slow_duration)} 秒。跳跃途中可以施放 Q。进化：距离增加 ${n(p.evolve_range_bonus)} 码，参与击杀英雄时刷新冷却。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],g:{radius:s.radius}}),
 R:({s,p})=>({t:`隐身 ${n(p.stealth_duration)} 秒并提高 ${PC(p.bonus_ms)} 移速，${n(p.recast_window)} 秒内共可施放 ${p.normal_casts} 次，现身 ${n(p.recast_delay)} 秒后才能再次施放。每次升级可以进化一个技能。进化本技能：每次隐身 ${n(p.evolved_duration)} 秒，${n(p.evolved_window)} 秒内共可施放 ${p.evolved_casts} 次。`,range:false})},
sett:{
 P:({p})=>({t:`左右拳交替攻击，右拳紧跟左拳打出（出拳速度为左拳的 ${n(p.right_punch_speed_multiplier)} 倍），距离增加 ${n(p.bonus_range)} 码；${n(p.right_punch_timeout)} 秒内没有出右拳则重新从左拳开始。每损失 ${PC(p.missing_hp_step)} 生命，每秒多回复 ${n(p.regen_min)}～${n(p.regen_max)}（随等级）生命。`,r:[D('右拳额外伤害',{lv:[p.right_punch_damage_min,p.right_punch_damage_max],bad:p.right_punch_bonus_ad_ratio})]}),
 Q:({s,p,u})=>({t:`重置普攻，朝敌方英雄移动时移速提高 ${PC(p.bonus_ms)}，持续 ${n(p.duration)} 秒。接下来 ${n(p.empower_duration)} 秒内的 ${p.empowered_attacks} 次普攻附带额外伤害，对小兵和野怪每拳最多 ${p.monster_bonus_damage_cap}。冷却在强化结束后开始计算。`,r:[D('每拳额外伤害',{base:p.damage_flat,tp:{base:p.target_max_hp_pct,per:p.max_hp_pct_per_100_ad,stat:'ad',of:'目标最大生命'},hits:p.empowered_attacks})],range:false}),
 W:({s,p,u})=>({t:`被动：受到的伤害储存为豪意，上限为 ${PC(p.grit_cap_hp_pct)} 最大生命，${n(p.grit_decay_delay)} 秒没有受伤后快速衰减。主动：消耗全部豪意，获得等量护盾（${n(s.shieldDuration)} 秒内衰减），随后向前方梯形区域轰出一拳：中央的敌人受到真实伤害，两侧的敌人受到物理伤害。`,r:[D('伤害',{base:s.damage,x:`${n(p.center_damage_bonus_ad_increment*10000)}% 豪意（每 100 额外AD）`,now:u?at(s.damage)+(u.championState?.grit||0)*(p.center_damage_pct+p.center_damage_bonus_ad_increment*bonusAD(u)):null,note:(u?`当前豪意 ${n(u.championState?.grit||0)}，`:'')+'中央为真实伤害'}),D('最大伤害（豪意全满）',{base:s.damage,x:(p.center_damage_pct?PC(p.center_damage_pct*p.grit_cap_hp_pct)+' 最大生命 + ':'')+`${n(p.grit_cap_hp_pct*p.center_damage_bonus_ad_increment*10000)}% 最大生命（每 100 额外AD）`,now:u?at(s.damage)+(u.maxHp||0)*p.grit_cap_hp_pct*(p.center_damage_pct+p.center_damage_bonus_ad_increment*bonusAD(u)):null,note:u?`豪意上限 ${n((u.maxHp||0)*p.grit_cap_hp_pct)}`:''})],g:{extra:`近端宽 ${n(s.nearWidth)} 码 · 远端宽 ${n(s.width)} 码 · 中央宽 ${n(s.centerWidth)} 码`,windup:p.windup}}),
 E:({s,p})=>({t:`把身前身后两侧的敌人拉到一起，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。两侧都抓到敌人时，所有人眩晕 ${n(p.stun_duration)} 秒。`,r:[D('伤害',{base:s.damage,ad:s.adRatio})],g:{width:s.width,extra:`前后总长 ${n(s.totalLength)} 码`}}),
 R:({s,p})=>({t:`抓住一名敌方英雄向前跃起，将其压制并砸向地面，落点周围的敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。离落点越远伤害越低。`,r:[D('落地伤害',{base:s.damage,bad:s.bonusAdRatio,tp:{base:s.bonusHpRatio,of:'被抓目标额外生命'}})],g:{radius:s.radius,extra:`带飞 ${n(s.travel)} 码`}})},
genji:{
 P:({P})=>{const a=P.AA;return{t:`普攻射出 ${a.projectiles_per_attack} 枚飞镖，每枚单独结算，并触发 ${PC(a.on_hit_scale)} 效果的攻击特效。弹匣 ${a.ammo_capacity} 枚，打空或 ${n(a.auto_reload_idle_delay)} 秒没有射击时自动换弹，需要 ${n(a.reload_duration)} 秒。参与击杀敌方英雄时刷新疾影斩。`,r:[D('每枚飞镖',{ad:a.damage_per_shuriken_ad_ratio,hits:a.projectiles_per_attack})]}},
 Q:({s,p,u})=>({t:`向前方扇形射出 ${p.shuriken_count} 枚飞镖，消耗 ${p.ammo_cost} 枚弹药。同一目标中 1/2/3 枚时，总伤害为 ${n(p.one_hit_multiplier*100)}%/${n(p.two_hit_multiplier*100)}%/${n(p.three_hit_multiplier*100)}%。可以暴击，三枚共用一次判定，暴击时伤害 ${PC((C.baseCritMultiplier??1.75)+(u?.critDamageBonus||0))}。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],cost:p.ammo_cost+' 弹药',g:{extra:`夹角 ${n(p.side_angle*2)}°`,speed:s.projectileSpeed}}),
 W:({s,p})=>({t:`${n(s.duration)} 秒内反弹正面 ${n(p.front_angle)}° 射来的飞行道具，并挡下正面的近战普攻和单体技能，期间可以移动。范围爆炸和持续伤害挡不住。每枚飞行道具最多反弹 ${C.genji?.maxReflections??p.reflection_limit} 次。`,range:false}),
 E:({s,p})=>({t:'向指定方向冲刺，对沿途每名敌人造成一次伤害。',r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],g:{width:s.width,speed:s.projectileSpeed}}),
 R:({s,p})=>({t:`用 0.5 秒拔刀并刷新疾影斩，随后 ${n(s.duration)} 秒内移速提高 ${PC(p.move_speed_bonus_pct)}，普攻变为横斩，命中前方 180° 内的所有敌人，吸血效率 ${PC(p.vamp_efficiency)}，每刀间隔 ${n(1/p.attack_speed_fixed)} 秒。期间不能使用散镖。击杀敌方英雄时延长 ${n(p.kill_duration_extension)} 秒。`,r:[D('每刀',{base:s.damage,bad:s.bonusAdRatio})],range:p.attack_range})},
darius:{
 P:({p,u})=>({t:`普攻和大杀四方使敌人流血 ${n(p.stack_duration)} 秒，最多叠 ${p.max_stacks} 层，对野怪造成 ${PC(p.bleed_monster_multiplier)} 伤害。敌方英雄叠满 ${p.max_stacks} 层，或被断头台击杀时进入血怒 ${n(p.noxian_might_duration)} 秒：攻击力提高 ${n(p.noxian_might_ad_min)}～${n(p.noxian_might_ad_max)}（随等级），每次命中直接叠满流血。`,r:[D('每层流血总伤害',{lv:[p.bleed_base_min,p.bleed_base_max],bad:p.bleed_bonus_ad_ratio})]}),
 Q:({s,p})=>({t:`蓄力后横扫一圈，蓄力时可以移动，也可以直接按 W。斧刃（外圈）叠加流血；每命中一名英雄或大型野怪，回复 ${PC(p.heal_missing_hp_per_target)} 已损失生命，最多 ${PC(p.heal_missing_hp_cap)}。斧柄（内圈）伤害较低，不叠流血。`,r:[D('斧刃',{base:p.outer_damage,ad:p.outer_ad_ratio}),D('斧柄',{base:p.inner_damage,ad:p.inner_ad_ratio})],range:false,g:{extra:`外圈半径 ${n(p.outer_radius)} 码 · 内圈半径 ${n(p.inner_radius)} 码`}}),
 W:({s,p})=>({t:`重置普攻，${n(p.empower_duration)} 秒内的下一次普攻距离增加 ${n(p.range_bonus)} 码，命中后减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。击杀目标时返还全部法力和 ${PC(p.on_kill_cd_refund)} 冷却。冷却在强化结束后开始计算。`,r:[D('普攻额外伤害',{ad:p.total_ad_bonus_ratio})],range:false}),
 E:({s,p})=>({t:`被动：获得 ${PC(p.armor_penetration)} 护甲穿透，与装备穿透直接相加。主动：把前方扇形内的敌人拉到身前并击飞，落地后减速 ${PC(p.landing_slow_pct)}，持续 ${n(p.landing_slow_duration)} 秒。`,g:{extra:`夹角 ${n(p.fan_angle)}°`}}),
 R:({s,p})=>({t:`跃向一名敌方英雄处决，目标身上每层流血使伤害提高 ${PC(p.damage_bonus_per_bleed)}，最多 ${PC(p.damage_bonus_per_bleed*p.max_bleed_stacks)}。击杀目标后 ${n(p.free_recast_window)} 秒内可以免费再放一次。`,r:[D('伤害',{base:s.damage,...darR(s,p),type:'true'}),D(`${p.max_bleed_stacks} 层流血时`,{base:s.damage.map(v=>v*(1+p.damage_bonus_per_bleed*p.max_bleed_stacks)),...darR(s,p,1+p.damage_bonus_per_bleed*p.max_bleed_stacks),type:'true'})]})},
illaoi:{
 P:({p,P,u})=>({t:`周围没有触手时，每 ${n(p.spawn_cooldown_max)}～${n(p.spawn_cooldown_min)} 秒（随等级）在附近地形上长出一根，最多 ${P.R.tentacle_cap} 根，被普攻 ${p.tentacle_basic_hits} 次就会消失。触手随严酷训诫和过界信仰一起砸击，命中英雄或灵魂时俄洛伊回复 ${PC(p.heal_missing_hp)} 已损失生命。${n(p.multihit_window)} 秒内多根触手命中同一目标时，后续只造成 ${PC(p.second_hit_multiplier)} 伤害。`,r:[D('触手伤害',{lv:[p.base_tentacle_damage_min,p.base_tentacle_damage_max],ad:p.tentacle_total_ad_ratio_pct,ap:p.tentacle_ap_ratio_pct,now:tent(u,P,false)})]}),
 Q:({s,p,P,u})=>({t:`被动：所有触手伤害提高 ${PC(p.damage_bonus_pct)}。主动：触手向前砸击，命中直线上的所有敌人。`,r:[D('触手伤害',{lv:[P.P.base_tentacle_damage_min,P.P.base_tentacle_damage_max],ad:P.P.tentacle_total_ad_ratio_pct,ap:P.P.tentacle_ap_ratio_pct,now:tent(u,P,true),note:'已计入本技能的提高'})],g:{width:s.width}}),
 W:({s,p,P})=>({t:`重置普攻，${n(p.empower_duration)} 秒内的下一次普攻跃向最远 ${n(p.range_total)} 码内的目标，并命令 ${n(p.tentacle_command_range)} 码内的触手砸向该目标。对小兵和野怪最多 ${p.non_champion_cap}。冷却在强化结束后开始计算。`,r:[D('普攻额外伤害',{tp:{base:p.max_hp_pct,per:p.extra_pct_per_100_ad,stat:'ad',of:'目标最大生命'},note:'至少 '+L(p.minimum_bonus_damage)})],range:false}),
 E:({s,p})=>({t:`抽出命中英雄的灵魂 ${n(p.spirit_duration)} 秒，灵魂受到的伤害会按比例转移给本体。灵魂被击杀或本体离开 ${n(p.tether_max)} 码后，本体成为容器 ${n(p.vessel_duration)} 秒：减速 ${PC(p.vessel_slow)}，附近会不断长出触手攻击。`,r:[V('伤害转移',`${PC(p.damage_transfer_base_pct)}（每 100 AD +${n(p.damage_transfer_per_100_total_ad_pct*100)}%）`+(X.u?` = ${n((at(p.damage_transfer_base_pct)+p.damage_transfer_per_100_total_ad_pct*X.u.attack/100)*100)}%`:''))],g:{width:s.width,speed:s.projectileSpeed}}),
 R:({s,p})=>({t:`跃起砸向地面，每命中一名英雄或灵魂长出一根触手（最多 ${p.tentacle_cap} 根）。之后 ${n(p.duration)} 秒内触手无法被选中，砸击前摇缩短到 ${n(p.tentacle_windup)} 秒，严酷训诫的冷却降到 ${n(p.w_cooldown_fixed)} 秒。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],range:false,g:{radius:s.radius}})},
ana:{
 P:({p})=>({t:`普攻射出子弹，可以治疗友方英雄。攻速固定 ${n(p.fixed_attack_speed)}，弹匣 ${p.ammo_capacity} 发，打空或 ${n(p.idle_reload_delay)} 秒没有射击时自动换弹，需要 ${n(p.reload_duration)} 秒。`,r:[D('对敌人',{ad:p.enemy_physical_ad_ratio}),D(`对敌人每 ${n(p.enemy_magic_tick_interval)} 秒`,{ap:p.enemy_magic_tick_ap_ratio,type:'magic',hits:p.enemy_magic_tick_count}),D('对友方',{pl:[0,p.ally_heal_per_level],ap:p.ally_heal_ap_ratio,type:'heal'})]}),
 Q:({p})=>({t:`接下来 ${n(p.duration)} 秒内的 ${p.charges} 次普攻距离增加 ${n(p.range_bonus)} 码，伤害和治疗提高 ${PC(p.empowered_damage_multiplier-1)}。`,range:false}),
 W:({s,p})=>({t:`射出睡眠针，使命中的敌方英雄睡眠 ${n(p.sleep_duration)} 秒。敌方英雄的直接攻击会将其唤醒，持续伤害不会。`,r:[D('伤害',{base:s.damage,bad:s.bonusAdRatio})],g:{width:s.width,speed:s.projectileSpeed}}),
 E:({s,p})=>({t:`投出生化瓶：友方英雄回复生命，${n(p.duration)} 秒内受到的治疗提高 ${PC(p.healing_amp)}；敌人受到伤害，敌方英雄 ${n(p.duration)} 秒内无法被治疗。`,r:[D('伤害',{base:s.damage,ap:s.apRatio,type:'magic'}),D('回复',{base:s.heal,ap:s.healApRatio,type:'heal'})],g:{radius:s.radius,speed:s.projectileSpeed}}),
 R:({s,p})=>({t:`治疗一名友方英雄，并在 ${n(p.duration)} 秒内提高其伤害、降低其受到的伤害（真实伤害除外）：近战英雄 ${PC(p.melee_multiplier)}，远程英雄 ${PC(p.ranged_multiplier)}。`,r:[D('回复',{base:s.heal,ap:s.healApRatio,type:'heal'})],g:{speed:s.projectileSpeed}})},
dva:{
 P:({p,u})=>({t:`机甲普攻每 ${n(p.wave_interval)} 秒自动射击最近的一个目标，没有弹药限制，离得越远伤害越低。机甲被摧毁时弹出驾驶员：普攻距离 ${n(p.pilot_range)} 码，攻速固定 ${n(p.pilot_attack_speed)}，弹匣 ${p.pilot_ammo} 发，换弹 ${n(p.pilot_reload)} 秒。驾驶员造成伤害、参与击杀或脱战都会积累充能，满 ${p.charge_max} 后按 R 重新呼叫机甲。`,r:[D('机甲近距离每次',{ad:p.wave_total_ad_ratio,hits:1,note:`最远处为 ${PC(p.wave_edge_ad_ratio)} AD`}),D('驾驶员普攻',{ad:p.pilot_ad_ratio})]}),
 Q:({s,p})=>({t:`${n(p.duration)} 秒内分两排射出 ${p.missiles} 枚导弹，每枚命中时造成直击伤害并爆炸。可以和普攻同时进行。`,r:[D('每枚直击',{base:p.base_damage,ad:p.total_ad_ratio,bhp:p.bonus_hp_ratio,hits:p.missiles}),D('每枚爆炸',{base:p.explosion_damage,ad:p.explosion_total_ad_ratio,bhp:p.explosion_bonus_hp_ratio,hits:p.missiles})],g:{width:s.width,radius:p.radius,speed:s.projectileSpeed}}),
 W:({s,p,u})=>({t:`按住在机甲前方展开矩阵，吸收射入的飞行道具，把其伤害的一部分转为护盾。护盾保留 ${n(p.shield_hold_duration)} 秒，再用 ${n(p.shield_decay_duration)} 秒衰减完。矩阵能量上限 ${p.energy_max}，展开时每秒消耗 ${p.energy_drain}，至少 ${p.open_minimum} 才能展开；关闭 ${n(p.regen_delay)} 秒后每秒恢复 ${L(p.energy_regen)}。`,r:[V('转为护盾',`${PC(p.absorb_shield_ratio)} 伤害（每 100 额外生命 +${n(p.shield_ratio_per_100_bonus_hp*100)}%）`+(u?` = ${n((p.absorb_shield_ratio+p.shield_ratio_per_100_bonus_hp*bonusHP(u)/100)*100)}%`:''))],cost:'矩阵能量',g:{width:p.width}}),
 E:({s,p})=>({t:`以 ${n(p.dash_speed)} 的速度推进最多 ${n(p.duration)} 秒，撞到的每名敌人受到一次伤害并被击退。${n(p.minimum_duration)} 秒后可再按一次提前结束。`,r:[D('伤害',{base:s.damage,bhp:s.bonusHpRatio})]}),
 R:({s,p,P,u})=>({t:`机甲形态：抛出机甲并弹出，${n(p.delay)} 秒后爆炸，伤害从中心的 100% 降到边缘的 ${PC(p.edge_multiplier)}，对小兵和野怪造成 ${PC(p.nonhero_damage_multiplier)} 伤害。${n(p.core_radius)} 码以外的冲击波会被地形挡住。爆炸后立即充满呼叫机甲的充能。驾驶员形态：充能满后引导 ${n(P.P.call_duration)} 秒呼叫新机甲（被控制会打断），新机甲有 ${PC(P.P.call_hp_ratio)} 生命，落地时伤害 ${n(P.P.land_radius)} 码内的敌人。`,r:[D('自毁中心',{base:s.damage,bhp:p.bonus_hp_ratio,type:'true'}),D('机甲落地中心',{base:P.P.land_damage,bhp:P.P.land_bonus_hp_ratio,type:'magic'})],range:false,g:{radius:s.radius}})},
zarya:{
 P:({p,P,u})=>({t:`屏障吸收伤害会转化为能量，每点能量使榴弹和激光的伤害提高 ${n(p.damage_per_energy*100)}%（最多 ${n(p.damage_per_energy*p.energy_max*100)}%），重力弹提高 ${n(P.R.damage_per_energy*100)}%（最多 ${n(P.R.damage_per_energy*p.energy_max*100)}%）。${n(p.decay_delay)} 秒没有吸收伤害后每秒衰减 ${n(p.decay_per_second)} 点。普攻固定每 ${n(p.aa_interval)} 秒射出一枚榴弹，消耗 ${p.aa_ammo_cost} 弹药，爆炸半径随能量从 ${p.aa_radius_min} 增加到 ${p.aa_radius_max} 码。弹匣 ${p.ammo_capacity}，换弹 ${n(p.reload_duration)} 秒。`,r:[D('榴弹',{lv:[p.aa_base_min,p.aa_base_max],ad:p.aa_ad_ratio,ap:p.aa_ap_ratio,hp:p.aa_maxhp_ratio,mult:zen(u,p.damage_per_energy),note:zenNote(u,p.damage_per_energy),type:'magic'})]}),
 Q:({s,p,P,u})=>({t:`按住持续发射激光，只命中第一个敌人，每 ${n(p.laser_tick)} 秒结算一次。松开、弹药耗尽或被控制时停止。`,r:[D('每秒',{base:p.laser_dps,ap:p.laser_ap_ratio,hp:p.laser_maxhp_ratio,mult:zen(u,P.P.damage_per_energy),note:zenNote(u,P.P.damage_per_energy),type:'magic'})],cd:'无冷却',cost:`每秒 ${n(p.laser_ammo_per_second)} 弹药`,range:p.laser_length,g:{width:p.laser_width_min+'～'+p.laser_width_max}}),
 W:({p})=>zshield(p,'自己'),E:({p})=>zshield(p,'一名友方英雄'),
 R:({s,p,u})=>({t:`射出重力弹，落点形成引力场，${n(p.duration)} 秒内禁锢敌人并拉向中心，每 ${n(p.tick_interval)} 秒造成一次伤害。引力场的伤害不受能量影响。`,r:[D('命中',{base:p.base_damage,ap:p.ap_ratio,hp:p.maxhp_ratio,mult:zen(u,p.damage_per_energy),note:zenNote(u,p.damage_per_energy),type:'magic'}),D('引力场每次',{base:p.tick_damage,ap:p.tick_ap_ratio,hits:p.tick_count,type:'magic'})],g:{radius:p.radius,speed:p.projectile_speed}})},
dio:{
 P:({p,P})=>({t:`受到致命伤害时倒地 ${n(p.revive_delay)} 秒，期间不可选中、免疫伤害，随后以 ${PC(p.revive_hp_pct)} 最大生命和满能量站起，冷却 ${n(p.cooldown)} 秒。普攻攻速固定 ${n(P.BASE.fixed_attack_speed??P.BASE.as_base)}。`,r:[D('普攻',{ad:P.BASE.basic_attack_total_ad_ratio_pct??1.25})]}),
 Q:({p})=>({t:`${n(p.cast_duration)} 秒内连续出拳，每拳命中范围内的所有敌人，触发 ${PC(p.on_hit_effectiveness_pct)} 攻击特效伤害。每拳命中英雄或大型野怪时回复 ${n(p.energy_on_punch_hit)} 能量和 ${PC(p.missing_hp_heal_pct)} 已损失生命；对小兵和野怪造成 ${PC(p.non_champion_damage_multiplier)} 伤害。期间移速为 ${PC(p.move_speed_multiplier_pct)}，不会被控制打断。`,r:[D('每拳',{base:p.damage_per_punch,ad:p.total_ad_ratio_pct,hits:L(p.count_by_rank)})],cost:energy(p.energy_cost),g:{width:p.width}}),
 W:({p})=>({t:`在目标周围布下一圈飞刀，${n(p.launch_delay)} 秒后射向圆心并穿过，同一目标可以被多把命中。每把命中回复 ${n(p.energy_on_knife_hit)} 能量。对刚从时停中恢复的英雄（${n(p.mark_duration_after_stop)} 秒内）伤害提高 ${PC(p.marked_damage_multiplier-1)}。`,r:[D('每把飞刀',{base:p.base_damage_per_knife,ad:p.total_ad_ratio_pct,hits:L(p.count_by_rank)})],cost:energy(p.energy_cost),g:{radius:p.ring_radius,speed:p.projectile_speed}}),
 E:({p})=>({t:`瞬移到指定位置，可以穿墙，随后移速提高 ${PC(p.move_speed_bonus_pct)}，持续 ${n(p.move_speed_duration)} 秒。`,cost:energy(p.energy_cost)}),
 R:({p,u})=>({t:`停止目标区域内敌人和所有飞行物的时间，最长 ${n(p.max_duration)} 秒，${n(p.second_cast_delay)} 秒后可再按一次提前结束。期间对他们造成的伤害在结束时一次结算，并按倍率放大。`,r:[V('结算倍率',`${PC(p.damage_settlement_base_pct)}（每 100 额外AD +${n(p.damage_settlement_pct_per_total_ad*10000)}%）`+(u?` = ${n((at(p.damage_settlement_base_pct)+p.damage_settlement_pct_per_total_ad*ChampionRules.ultimateAD(u,'bonus'))*100)}%`:''))],cost:energy(p.energy_cost),g:{radius:p.radius}})},
longsword_hunter:{
 P:({p,u})=>{const z=u?.longswordState;return{t:`普攻积累气刃：命中英雄和大型野怪 +${p.gauge_on_champion_hit}，小兵 +${p.gauge_on_minion_hit}，建筑 +${p.gauge_on_structure_hit}，上限 ${p.gauge_max}；脱战 ${n(p.out_of_combat_delay)} 秒后每秒减少 ${n(p.gauge_decay_per_second)}。开刃等级决定攻击力：无刃 ${PC(p.blade_attack_multipliers[0])}、白刃 ${PC(p.blade_attack_multipliers[1])}、黄刃 ${PC(p.blade_attack_multipliers[2])}、红刃 ${PC(p.blade_attack_multipliers[3])}。红刃持续 ${n(p.red_duration)} 秒后降为黄刃。`,r:z?[V('当前',`气刃 ${n(z.gauge||0)}/${p.gauge_max}，${['无刃','白刃','黄刃','红刃'][z.level||0]}`)]:[]}},
 Q:({p,P})=>({t:`每按一次挥出一段，共五段，${n(p.combo_window)} 秒内没有接上则从头开始，每段朝移动方向踏步 ${n(p.stage_move)} 码。第五段命中时开刃提升一级。见切或完美居合成功后 ${n(P.E.q5_followup_window)} 秒内，直接变为第五段。登龙腾空时变为兜割。`,r:[1,2,3,4,5].map(k=>D('第 '+k+' 段',{base:p['stage'+k+'_damage'],bad:p.stage_bonus_ad_ratio_pct[k-1]})),cd:`每段 ${n(p.stage_internal_cooldown)} 秒`,cost:'每段 '+p.stage_gauge_cost.slice(0,5).join('/')+' 气刃',range:p.stage_range.slice(0,5).map(n).join('/'),g:{windup:p.stage_windup.slice(0,5).map(n).join('/')}}),
 W:({p,P})=>({t:`向前冲刺 ${n(p.dash_distance)} 码并突刺，命中后减速 ${PC(p.slow_pct)}，持续 ${n(p.slow_duration)} 秒，同时腾空。腾空时按 Q 消耗一层开刃使出兜割；不按则普通下戳。红刃时突刺过程减伤 ${PC(P.P.red_w_thrust_reduction)} 并免疫控制。`,r:[D('突刺',{base:p.thrust_damage,bad:p.thrust_bonus_ad_ratio_pct}),D('兜割每段',{base:p.helm_tick_base_damage,bad:p.helm_tick_bonus_ad_ratio_pct,hits:p.helm_tick_count}),D('普通下戳合计',{ad:p.fallback_total_ad_ratio_pct})],g:{width:p.thrust_width,windup:p.thrust_windup}}),
 E:({p})=>({t:`清空气刃，后撤 ${n(p.backstep_distance)} 码（期间无敌、免疫控制），随后冲回原位并回砍。成功躲开敌方伤害且回砍命中时，气刃回满，${n(p.q5_followup_window)} 秒内 Q 直接变为第五段。`,r:[D('回砍',{base:p.return_damage,bad:p.return_bonus_ad_ratio_pct})],cost:'全部气刃',g:{width:p.return_width}}),
 R:({p,P})=>{const q=P.RELEASE;return{t:`收刀 ${n(p.sheathe_windup)} 秒后进入架势（最长 ${n(p.max_sheathe_duration)} 秒，减伤 ${PC(p.sheathe_damage_reduction_pct)}），可以普攻使出小居合，或再按 R 向指定方向冲刺 ${n(p.spirit_iai_dash)} 码居合斩。拔刀前后 ${n(p.perfect_counter_window)} 秒内受到伤害即为完美居合：造成全额伤害${p.spirit_iai_stun_duration>0?`并使命中的敌人眩晕 ${n(p.spirit_iai_stun_duration)} 秒（接下控制技能时，对英雄为 ${n(p.cc_counter_stun_duration??.75)} 秒）`:''}、开刃提升一级、${n(p.success_q5_followup_window)} 秒内 Q 直接变为第五段；否则只造成 ${PC(p.failed_counter_damage_pct)} 伤害。红刃时完美居合命中英雄或史诗野怪，回复 ${PC(p.red_counter_heal_missing_pct)} 已损失生命（每 100 额外AD +${n(p.red_counter_heal_missing_pct_per_100_bonus_ad*100)}%）。兜割落地后 ${n(q.input_window)} 秒内按 R 消耗一层开刃，使出解放斩。`,r:[D('居合斩',{base:p.spirit_iai_base_damage,bad:p.spirit_iai_bonus_ad_ratio_pct}),D('小居合合计',{ad:p.small_iai_total_ad_ratio_pct}),...(X.conv?[]:[D('解放斩每段',{base:q.tick_base_damage,bad:q.tick_bonus_ad_ratio_pct,hits:q.damage_tick_count,slot:1})])],cd:`成功 ${X.u?n(at(p.success_cooldown)):L(p.success_cooldown)} 秒，失败 ${haste(p.spirit_iai_cooldown)} 秒`,g:{width:p.spirit_iai_width,extra:`斩击范围 ${n(p.spirit_iai_range)} 码`}}}},
herrscher_of_the_void:{
 P:({p,P,u})=>{const z=u?.hovState,a=P.AA;return{t:`收集空间碎片（永久保留）：击杀英雄 +${p.champion_kill_fragments}，助攻 +${p.champion_assist_fragments}，空间牢笼也会获得碎片。每 ${p.attack_speed_fragments_step} 碎片攻速提高 ${PC(p.attack_speed_per_step_pct)}，最多 ${PC(p.attack_speed_cap_pct)}；${p.milestone1} 碎片时攻击距离增加 ${n(p.attack_range_bonus_60)} 码，${p.milestone2}/${p.milestone3}/${p.milestone4} 碎片时依次强化 Q/W/E，${p.milestone5} 碎片时攻击距离和 Q、W 的距离再增加 ${n(p.attack_range_bonus_300)} 码，并解锁牢笼斩杀。每第 ${a.combo_count} 次普攻额外回复 ${a.stage5_energy_restore} 律者能量。`,r:[D('普攻附带',{ap:a.ap_onhit_ratio_pct,type:'magic'}),...(z?[V('当前',`碎片 ${n(z.fragments||0)}，进化 ${z.tier||0}/5`)]:[])]}},
 Q:({p,P,u})=>{const z=u?.hovState;return{t:`引爆目标周围的空间并开启律者模式：攻速提高 ${PC(p.attack_speed_bonus_pct)}，攻击距离增加 ${n(p.attack_range_bonus)} 码，魔法伤害提高 ${PC(p.damage_bonus_pct)}，每秒消耗 ${n(p.energy_drain_per_second)} 能量，再按一次关闭。${P.P.milestone2} 碎片后：爆炸范围扩大并减速 ${PC(P.P.q_slow_pct_120)}，持续 ${n(P.P.q_slow_duration)} 秒。`,r:[D('爆炸',{base:p.explosion_damage,ap:p.explosion_ap_ratio_pct,mult:z?.mode?1+p.damage_bonus_pct:1,note:z?.mode?'已计入律者模式':'',type:'magic'})],cost:`每秒 ${n(p.energy_drain_per_second)} 能量`,g:{radius:u?u.skills[0].radius??p.explosion_radius:p.explosion_radius}}},
 W:({p,P,u})=>{const z=u?.hovState,f=z?.fragments||0,pp=P.P,t3=(z?.tier||0)>=3,dur=p.duration+(t3?(pp.w_duration_bonus_180||0):0),th=pp.execute_base_pct+Math.floor(Math.max(f,pp.execute_unlock_fragments)/pp.execute_fragments_step)*pp.execute_bonus_pct_per_100_fragments;
  return{t:`在目标处张开空间牢笼 ${n(dur)} 秒，把敌人拉向中心，每 ${n(p.damage_tick_interval)} 秒造成一次伤害。牢笼中每击杀一个单位获得 ${p.fragments_per_unit_kill} 碎片，每困住一名英雄 1 秒获得 ${p.fragments_per_champion_second} 碎片，碎片越多范围越大。${pp.milestone3} 碎片后：持续时间延长，并减速 ${PC(pp.w_slow_pct_180)}。${pp.execute_unlock_fragments} 碎片后：牢笼伤害会斩杀低血量的英雄、小兵和非史诗野怪。`,r:[D('每次',{base:p.damage_per_tick,ap:p.damage_tick_ap_ratio_pct,mult:z?.mode?1+P.Q.damage_bonus_pct:1,note:z?.mode?'已计入律者模式':'',hits:Math.round(dur/p.damage_tick_interval),type:'magic'}),V('斩杀线',`${f>=pp.execute_unlock_fragments||!u?'':'未解锁，解锁后'}生命低于 ${PC(th)}（之后每 ${pp.execute_fragments_step} 碎片 +${PC(pp.execute_bonus_pct_per_100_fragments)}）`)],cost:'无消耗',g:{radius:u?u.skills[1].radius??p.base_radius:p.base_radius}}},
 E:({p,P})=>({t:`瞬移到目标位置，可以越过墙体，但不能停在墙内。${P.P.milestone4} 碎片后距离增加到 ${n(P.P.e_range_after_240)} 码。`,cost:'无消耗'}),
 R:({p,P,u})=>{const z=u?.hovState,f=z?.fragments||0,enh=z?Math.min(p.enhancement_charge_limit||1,Math.max(0,(z.earned||0)-(z.consumed||0)))>0:false,normal=p.normal_hit_count+Math.floor(f/p.normal_hit_fragments_step),strong=p.enhanced_hit_count+Math.floor(f/p.enhanced_hit_fragments_step)*(p.enhanced_hits_per_step||1);
  return{t:`升空并打开空间门，向前方梯形区域连续射出亚空之矛，可以被风墙和格挡挡下。基础 ${p.normal_hit_count} 波，每 ${p.normal_hit_fragments_step} 碎片多一波。每获得 ${p.enhancement_fragments_interval} 碎片强化一次：基础变为 ${p.enhanced_hit_count} 波，每 ${p.enhanced_hit_fragments_step} 碎片多一波。`,r:[D('每波',{base:p.damage_per_hit,ap:p.damage_per_hit_ap_ratio_pct,mult:z?.mode?1+P.Q.damage_bonus_pct:1,note:z?.mode?'已计入律者模式':'',hits:enh?strong:normal,type:'magic'}),...(u?[V('本次',`${enh?strong:normal} 波（${enh?'强化已就绪':'强化进度 '+n(z?.enhancementProgress||0)+'/'+p.enhancement_fragments_interval}）`)]:[])],cost:'无消耗',g:{extra:`近端宽 ${n(p.near_width)} 码 · 远端宽 ${n(p.far_width)} 码`,speed:p.projectile_speed}}}},
xuefeng:{
 P:({p,P,u})=>({t:`击杀小兵、野怪或英雄时随机获得 ${p.gold_min}～${p.gold_max} 金币。附近的敌方英雄身上会标出一处弱点，用普攻或技能从对应方向命中即可击破：造成真实伤害，回复生命，移速提高 ${PC(P.R.vital_move_speed_pct)} 并在 ${n(P.R.vital_move_speed_duration)} 秒内衰减。${n(P.R.vital_refresh_interval)} 秒没有击破或击破后出现新的弱点。`,r:[vital(P.R,'击破弱点'),D('回复',{lv:P.R.vital_heal_flat,type:'heal'})]}),
 Q:({p})=>({t:`连续踏步挥出三刀，全程免疫控制，踏步距离 ${p.step_distances.map(n).join('/')} 码。第一刀减速 ${PC(p.first_strike_slow_pct)}，持续 ${n(p.first_strike_slow_duration)} 秒；第二刀附加目标最大生命的伤害；第三刀击飞 ${n(p.third_strike_knockup_duration)} 秒。`,r:[D('每刀',{base:p.base_damage_per_strike,bad:p.bonus_ad_ratio_pct,hits:3}),D('第二刀额外',{tp:{base:p.second_strike_true_damage_base_maxhp_pct,per:p.second_strike_true_damage_pct_per_100_bonus_ad,stat:'bad',of:'目标最大生命'}})],cost:PC(p.health_cost_maxhp_pct)+' 最大生命',g:{width:p.width,extra:`每刀长 ${n(p.hit_range)} 码 · 总时长 ${n(p.total_duration)} 秒`}}),
 W:({p})=>({t:`用 ${n(p.eating_duration)} 秒吃完三根巧乐兹，期间持续回复生命。可以移动，但移速降低 ${PC(p.move_speed_penalty_pct)}，不能普攻和施放 Q、R。被控制会打断。冷却在结束后开始计算。`,r:[V('合计回复',`${PC(p.missing_hp_heal_pct)} 施放时已损失生命`)],range:false}),
 E:({p})=>({t:`被动：每损失 ${PC(p.passive_missing_health_step_pct)} 生命，攻击力提高 ${PC(p.passive_attack_per_step_pct)}，最多 ${PC(p.passive_attack_cap_pct)}。主动：移速提高 ${PC(p.move_speed_bonus_pct)}，再按一次关闭，生命低于 ${PC(p.auto_disable_hp_threshold_pct)} 时自动关闭。冷却在关闭后开始计算。`,cost:`${PC(p.activation_health_cost_maxhp_pct)} 最大生命，之后每秒 ${PC(p.health_drain_maxhp_pct_per_second)}`,range:false}),
 R:({p})=>({t:`标出目标的四处弱点，绕着目标依次斩击 ${p.strike_count} 次，期间不可选中。每刀造成普攻伤害并击破一处弱点。至少击破一处后，在原地生成 ${n(p.heal_field_radius)} 码的回血阵，治疗自己和友方英雄，持续 ${n(p.heal_field_min_duration)}～5 秒（击破越多越久）。`,r:[D('每刀',{ad:p.total_ad_ratio_per_strike_pct,hits:p.strike_count}),vital(p,'每处弱点'),D('每处弱点回复',{lv:p.vital_heal_flat,type:'heal'}),D('回血阵每秒',{base:p.heal_per_second,bad:p.heal_per_second_bonus_ad_ratio,type:'heal'})],cost:'无消耗'})},
anvil:{
 P:({p})=>({t:`技能命中敌方英雄时获得护盾，持续 ${n(p.shield_duration)} 秒，每次施法最多一次。能量上限 200，每秒回复 10；技能命中后 ${n(p.energy_attack_window)} 秒内普攻命中回复 ${p.energy_on_attack}，格挡成功回复 ${p.energy_on_block}，强化 Q 把敌人撞到墙上回复 ${p.energy_on_empowered_slam}。`,r:[D('护盾',{pl:[p.shield_base,p.shield_per_level],hp:p.shield_maxhp_pct,type:'shield'})]}),
 Q:({p})=>({t:`按住蓄力最长 ${n(p.charge_max)} 秒，松开后向前突进，可以穿过薄墙。蓄力越久，距离（${n(p.dash_range*p.min_charge_ratio)}～${n(p.dash_range)} 码）、伤害（${PC(p.min_damage_ratio)}～${PC(p.max_damage_ratio)}）和击退距离（${n(p.min_knockback)}～${n(p.knockback)} 码）越高。撞到的第一个敌人被击退，撞上墙体或防御塔时眩晕 ${n(p.wall_stun)} 秒并再受一次伤害。强化 Q（${n(p.empowered_window)} 秒内）：周围 ${n(p.splash_radius)} 码的敌人受到同样的伤害和击退。`,r:[D('满蓄力',{base:scale(p.damage,p.max_damage_ratio),ad:p.ad_ratio*p.max_damage_ratio,hp:p.maxhp_ratio*p.max_damage_ratio}),D('额外',{tp:{base:p.missing_hp_base_pct,per:p.missing_hp_pct_per_100_bonus_ad,stat:'bad',of:'目标已损失生命'},note:`对野怪最多 ${p.missing_hp_monster_cap}`})],cost:energy(p.energy_cost)}),
 W:({p})=>({t:`朝一个方向格挡 ${n(p.duration)} 秒，正面 ${n(p.arc_degrees)}° 内受到的伤害降低 ${PC(p.reduction)}（真实伤害除外），期间移速降低 ${PC(p.self_slow)}。累计挡下足够伤害时立即刷新并强化 Q。施放其他技能或被控制会结束格挡。`,r:[V('强化 Q 所需',`${p.empower_base} + ${p.empower_per_enemy_level}×敌方英雄平均等级（减伤前的伤害）`)],cost:energy(p.energy_cost),range:false}),
 E:({p})=>({t:`跃向目标地点砸击地面，前方 ${n(p.cone_degrees)}° 内的敌人被击飞 ${n(p.knockup)} 秒、减速 ${PC(p.slow)}（${n(p.slow_duration)} 秒）并拉向砧岳。落点周围其他敌人受到 ${PC(p.impact_damage_ratio)} 伤害。扇形命中 ${p.empower_heroes} 名以上英雄时强化 Q。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],cost:energy(p.energy_cost),g:{radius:p.radius,recovery:p.backswing}}),
 R:({p})=>({t:`升空最长 ${n(p.flight)} 秒，期间不可选中，移速提高 ${PC(p.move_speed_bonus)}，按普攻提前坠落；坠落用时 ${n(p.descent)} 秒。中心 ${n(p.core_radius)} 码内击飞 ${n(p.knockup)} 秒并减速 ${PC(p.core_slow)}；外圈伤害随距离降到 ${PC(p.min_falloff)}，减速 ${PC(p.outer_slow)}。减速持续 ${n(p.slow_duration)} 秒。落地后刷新并强化 Q。`,r:[D('中心伤害',{base:p.damage,ad:p.ad_ratio,bad:p.bonus_ad_ratio,hp:p.maxhp_ratio})],cost:energy(p.energy_cost),range:false,g:{radius:p.radius,recovery:p.backswing}})},
great_sword:{
 P:({p,P})=>({t:`Q 蓄力越久伤害越高：${n(p.charge_level_1_time)} 秒一级 ${PC(p.charge_multipliers[0])}、${n(p.charge_level_2_time)} 秒二级 ${PC(p.charge_multipliers[1])}、${n(p.charge_level_3_time)} 秒三级 ${PC(p.charge_multipliers[2])}；三级后再按住 ${n(p.overcharge_time)} 秒会过蓄，降到 ${PC(p.overcharge_multiplier)}。剑根/剑身/剑尖命中分别为 ${n(p.hit_root_ratio*100)}/${n(p.hit_mid_ratio*100)}/${n(p.hit_tip_ratio*100)}%。G 按住格挡：物理伤害降低 ${PC(P.GUARD.physical_reduction)}、魔法伤害降低 ${PC(P.GUARD.magic_reduction)}，每次受击消耗 ${P.GUARD.mana_per_hit} 法力；起手 ${n(P.GUARD.precision_window)} 秒内挡下英雄攻击为精准防御，完全免伤并使下一次蓄力加快 ${PC(P.GUARD.precision_charge_cut)}。V 锁定弱点，锁定时按 T 突刺。`,r:[D('T 弱点突刺',{base:P.FOCUS.strike_damage,bad:P.FOCUS.strike_bonus_ad_ratio,slot:0,note:`冷却 ${n(P.FOCUS.strike_cooldown)} 秒`})]}),
 Q:({p,P})=>({t:`按住蓄力，松开挥砍，${n(P.Q1.input_window)} 秒内再按可依次接 Q2、Q3。伤害乘以蓄力倍率。Q3 分两段，各占 ${PC(P.Q3.first_hit_ratio)} 和 ${PC(P.Q3.second_hit_ratio)}，前段命中英雄时后段提高 ${PC(P.Q3.power_hit_bonus)}。连招结束后才进入冷却；Q1 被控制打断时冷却 ${n(p.interrupt_cooldown)} 秒。`,r:[1,2,3].map(k=>D('Q'+k,{base:P['Q'+k].damage,bad:P['Q'+k].bonus_ad_ratio})),range:[1,2,3].map(k=>n(P['Q'+k].attack_range)).join('/'),cost:'无消耗',g:{width:[1,2,3].map(k=>n(P['Q'+k].attack_width)).join('/')}}),
 W:({p})=>({t:`举剑准备 ${n(p.ready_duration)} 秒后上挑。准备 ${n(p.offset_window_start)} 秒后，正面 ${n(p.offset_arc_deg)}° 内敌方英雄的攻击或技能命中你时相杀：抵消该次伤害，反击并击退对方，免疫控制 ${n(p.offset_hyper_armor)} 秒，剩余冷却减少 ${n(p.offset_cd_reduction)} 秒；${n(p.offset_followup_window)} 秒内按 Q 使出十字斩，第二段使英雄减速 ${PC(p.cross_slow)}，持续 ${n(p.cross_slow_duration)} 秒。`,r:[D('上挑',{base:p.damage,bad:p.bonus_ad_ratio}),D('相杀反击',{base:p.offset_bonus_damage,bad:p.offset_bonus_ad_ratio,note:'另加被抵消的原伤害'}),D('十字斩第一段',{base:p.cross_slash_damage,bad:p.cross_slash_ratio}),D('十字斩第二段',{base:p.cross_slash_damage_2,bad:p.cross_slash_ratio_2})],g:{width:p.attack_width}}),
 E:({p})=>({t:`向前撞击，期间免疫控制、受到的伤害降低 ${PC(p.damage_reduction)}（真实伤害除外）。蓄力途中也能使用，并保留蓄力。起手 ${n(p.precision_window)} 秒内承受英雄或大型野怪的攻击为精准肩撞：下一次蓄力加快 ${PC(p.precision_charge_cut)}，移速提高 ${PC(p.precision_speed)}，持续 ${n(p.precision_speed_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.hit_radius}}),
 R:({p})=>({t:`原地蓄力 ${n(p.charge_duration)} 秒（可以转向）后落剑。Q 已蓄到三级时蓄力缩短 ${n(p.q_link_charge_cut)} 秒；${n(p.offset_link_window)} 秒内用过十字斩时伤害提高 ${PC(p.offset_link_bonus)}。`,r:[D('伤害',{base:scale(p.damage,1+p.full_charge_bonus),bad:p.bonus_ad_ratio*(1+p.full_charge_bonus)}),D('对英雄额外',{tp:{base:p.max_hp_damage,of:'目标最大生命'},note:`大型野怪最多 ${p.large_monster_cap}`})],g:{width:p.attack_width,windup:p.charge_duration}})},
claude:{
 P:({p,P,u})=>{const f=P.FORMS;return{t:`四种形态：${['haiku','sonnet','opus','fable'].map(k=>f[k].name+' '+f[k].label+'（射程 '+n(f[k].range)+'）').join('、')}。技能命中英雄获得 ${p.context_skill_champion} 上下文，普攻命中英雄 ${p.context_attack_champion}，上限 100；${n(p.decay_delay)} 秒没有获得后每秒减少 ${n(p.decay_per_second)}。技能命中后 ${n(p.handoff_window)} 秒内切换形态为完美交接：下一个技能伤害提高 ${PC(p.handoff_damage)}，R 冷却减半。Haiku 普攻叠草稿（最多 ${p.draft_max} 层），Sonnet 每第 ${f.sonnet.volta_every} 次普攻爆开并留下韵脚，Opus 普攻固定 ${n(f.opus.fixed_interval)} 秒一次并溅射 ${n(f.opus.splash_radius)} 码，Fable 普攻弹射到第二个敌人。`,r:[...['haiku','sonnet','opus','fable'].map(k=>D(f[k].name+' 普攻',{ad:f[k].aa_ad,ap:f[k].aa_ap,type:'magic'})),D('Sonnet 爆开',{pl:[f.sonnet.volta_base,f.sonnet.volta_per_level],ap:f.sonnet.volta_ap,type:'magic'})]}},
 Q:({p,P,u})=>{const form=u?.claudeState?.form,h=p.haiku,s=p.sonnet,o=p.opus,f=p.fable,all=!form,r=[],t=[];
  if(all||form==='haiku'){t.push(`Haiku 速答：向前冲刺 ${n(h.dash)} 码，叠 ${h.drafts} 层草稿，命中英雄返还 ${PC(h.refund)} 冷却。`);r.push(D('Haiku 速答',{base:h.damage,ad:h.ad_ratio,ap:h.ap_ratio,type:'magic'}))}
  if(all||form==='sonnet'){t.push(`Sonnet 三段诗：${n(s.stage_window)} 秒内可连放三段，直线 ${n(s.line_length)} 码、扇形 ${n(s.cone_radius)} 码、落点爆破 ${n(s.burst_radius)} 码；第三段引爆草稿，每层伤害提高 ${PC(s.draft_bonus??.2)}，并留下韵脚。`);r.push(D('三段诗前两段',{base:s.line_damage,ap:s.line_ap,type:'magic'}),D('三段诗第三段',{base:s.burst_damage,ap:s.burst_ap,type:'magic'}))}
  if(all||form==='opus'){t.push(`Opus 深度思考：按住蓄力最长 ${n(o.charge_max)} 秒，伤害从 ${PC(o.min_ratio)} 提高到 100%，射程 ${n(o.range_min)}～${n(o.range_max)} 码；命中带韵脚的目标时将其眩晕并留下论据区，区内敌人受到的伤害提高 ${PC(P.P.zone_bonus)}。`);r.push(D('深度思考满蓄力',{base:o.damage,ap:o.ap_ratio,type:'magic'}))}
  if(all||form==='fable'){t.push(`Fable 伏笔：放置伏笔，最多 ${P.P.foreshadow_max} 个，持续 ${n(P.P.foreshadow_duration)} 秒，被技能触发时爆开 ${n(P.P.foreshadow_radius)} 码。`);r.push(D('伏笔',{base:f.damage,ap:f.ap_ratio,type:'magic'}))}
  const cur=form?p[form]:null;return{t:(all?'随形态变化。':'')+t.join(''),r,cd:cur?undefined:['haiku','sonnet','opus','fable'].map(k=>P.FORMS[k].name+' '+L(p[k].cooldown)).join('，')+' 秒',cost:'无消耗',range:cur?({haiku:h.dash,sonnet:s.line_length,opus:o.range_max,fable:f.place_range})[form]:false}},
 W:({p,P,u})=>{const form=u?.claudeState?.form,all=!form,t=[],r=[];
  if(all||form==='haiku')t.push(`Haiku 闪避：${n(p.parry_window)} 秒内免疫伤害，成功躲掉时刷新 Q、返还 ${PC(p.parry_refund)} 冷却并获得 ${P.P.context_parry} 上下文。`);
  if(all||form==='sonnet'){t.push(`Sonnet 护盾：保护自己和 ${n(p.ally_range)} 码内生命比例最低的友方英雄，持续 ${n(p.shield_duration)} 秒。`);r.push(D('护盾',{base:p.shield,ap:p.shield_ap,type:'shield'}))}
  if(all||form==='opus')t.push(`Opus 立论：${n(p.fortify_duration)} 秒内受到的伤害降低 ${PC(p.fortify_reduction)}（真实伤害除外）并免疫控制，蓄力时也能用。`);
  if(all||form==='fable')t.push(`Fable 退场：隐身 ${n(p.stealth_duration)} 秒，移速提高 ${PC(p.stealth_move_pct)}，并在原地留下一个伏笔。`);
  return{t:(all?'随形态变化。':'')+t.join(''),r,cost:'无消耗',range:false}},
 E:({p,P,u})=>{const form=u?.claudeState?.form,all=!form,t=[],r=[],q=P.Q;
  if(all||form==='haiku'||form==='sonnet'){t.push(all?`Haiku 冲刺 ${n(p.haiku_dash)} 码，Sonnet 闪现 ${n(p.sonnet_blink)} 码，${n(p.window)} 秒内下一次普攻附带伤害。`:form==='haiku'?`冲刺 ${n(p.haiku_dash)} 码，${n(p.window)} 秒内下一次普攻附带伤害。`:`闪现 ${n(p.sonnet_blink)} 码，${n(p.window)} 秒内下一次普攻附带伤害。`);r.push(D('普攻附带',{base:p.bonus,ap:p.bonus_ap,type:'magic'}))}
  if(all||form==='opus')t.push(`Opus 架设：原地不能移动，普攻与 Q 射程增加 ${n(p.deploy_range)} 码，Q 蓄力缩短到 ${n(q.opus.deployed_charge_max)} 秒，再次施放解除。`);
  if(all||form==='fable'){t.push(`Fable 收束：传送到 ${n(p.gather_range)} 码内最近的伏笔并引爆全部伏笔，伏笔之间的连线也造成伤害；没有伏笔时闪现 ${n(p.fable_blink)} 码。`);r.push(D('伏笔连线',{base:q.fable.link_damage,ap:q.fable.link_ap,type:'magic'}))}
  return{t:(all?'随形态变化。':'')+t.join(''),r,cost:'无消耗',range:form?({haiku:p.haiku_dash,sonnet:p.sonnet_blink,opus:false,fable:p.gather_range})[form]:false}},
 R:({p})=>({t:`切换到下一个形态（Haiku → Sonnet → Opus → Fable）。上下文满 100 时变为总结陈词：消耗全部上下文并免疫控制，依次以四种形态各攻击一次，最后停在 Fable。`,r:[D('总结陈词每击',{base:p.finisher_damage,ad:p.finisher_ad,ap:p.finisher_ap,hits:4,type:'magic'})],cost:'无消耗',range:false,g:{extra:`总结陈词最远 ${n(p.finisher_range)} 码`}})},
cassidy:{
 P:({p,u})=>({t:`左轮弹匣 ${p.magazine} 发，打空后换弹 ${n(p.reload)} 秒，${n(p.idle_reload_delay)} 秒没有开火会自动补满。基础暴击伤害为 ${PC(p.crit_multiplier)}，无尽之刃可以提高；暴击命中英雄时战术翻滚的冷却减少 ${n(p.crit_w_refund)} 秒。`,r:[D('普攻',{ad:p.aa_ad_ratio}),D('普攻暴击',{ad:+(p.aa_ad_ratio*(p.crit_multiplier+(u?.critDamageBonus||0))).toFixed(4)})]}),
 Q:({p,u})=>({t:`快速打出弹匣里剩余的全部子弹，每发间隔 ${n(p.interval)} 秒。${n(p.near)} 码内散布小，越远散布越大。每发都能暴击（${PC(HP.cassidy.P.crit_multiplier+(u?.critDamageBonus||0))}）。打空后自动换弹。`,r:[D('每发',{base:p.damage,bad:p.bonus_ad_ratio,hits:u?.cassidyState?.ammo??HP.cassidy.P.magazine})],cost:'全部弹药'}),
 W:({p})=>({t:`翻滚 ${n(p.duration)} 秒，可以穿过敌人，不能穿墙，期间受到的伤害降低 ${PC(p.damage_reduction)}（真实伤害除外）。结束时装满子弹并刷新神射手连发。`,cost:'无消耗'}),
 E:({p})=>({t:`投出闪光弹，落地爆炸，使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；敌方英雄 ${n(p.ground_duration)} 秒内无法使用位移技能，正在进行的位移会被打断。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],cost:'无消耗',g:{radius:p.radius,speed:p.speed}}),
 R:({p})=>({t:`瞄准最长 ${n(p.max_charge)} 秒，锁定前方 ${n(p.cone_deg)}° 内看得见的所有敌方英雄（每人需要 ${n(p.lock_time)} 秒）。瞄准越久伤害越高，最高 ${n(p.charge_max_mult)} 倍。按普攻开火，再按 R 取消。期间装满子弹并刷新 Q，受到的伤害降低 ${PC(p.damage_reduction)}（真实伤害除外），移速降低 ${PC(p.move_slow)}。子弹会被墙体、英雄、防御塔和大型野怪挡下；对防御塔和野怪造成 ${PC(p.pve_ratio)} 伤害。不能暴击。`,r:[D('每个目标',{base:p.damage,bad:p.bonus_ad_ratio,note:'最高 ×'+n(p.charge_max_mult)}),D('额外',{tp:{base:p.missing_hp_ratio,of:'目标已损失生命'},note:'不随瞄准时间提高'})],cost:'无消耗'})},
chainbreaker:{
 P:({p})=>({t:`每施放一个技能获得一层余震，最多 ${p.max_charges} 层，持续 ${n(p.duration)} 秒。有余震时攻速提高 ${PC(p.bonus_as)}，每次普攻消耗一层，挥舞锁链攻击周围 ${n(p.radius)} 码内的敌人。`,r:[D('对英雄和野怪',{ad:p.ad_ratio,ap:p.ap_ratio,type:'magic'}),D('对其他小兵',{ad:p.minion_ad_ratio,ap:p.minion_ap_ratio,note:`直接斩杀生命低于 ${p.minion_execute} 的小兵`,type:'magic'})]}),
 Q:({p})=>({t:`甩出两条锁链，${n(p.land)} 秒后在目标处交叉落地，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。再过 ${n(p.delay)} 秒交叉点爆炸，被炸到的敌人减速效果提高 ${PC(p.blast_slow_mult-1)}。锁链落地前不能移动和施放其他技能。`,r:[D('锁链',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('爆炸',{base:p.blast,ap:p.blast_ap,note:`对小兵和野怪 ${PC(p.blast_pve_ratio)}`,type:'magic'})],g:{width:p.width,radius:p.radius}}),
 W:({p})=>({t:`跃向一名敌人并造成伤害。命中英雄时回复生命（自身生命低于 ${PC(p.low_hp)} 时翻倍），并立即对其普攻一次。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('回复',{base:p.heal,ap:p.heal_ap,type:'heal'})]}),
 E:({p})=>({t:`向前冲刺，${n(p.recast)} 秒内可再按一次甩出锁链。锁链命中的第一个敌人眩晕 ${n(p.stun)} 秒，随后缚链者冲到其身边将其击飞 ${n(p.knockup)} 秒；目标是英雄时立即对其普攻一次。`,r:[D('锁链',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{width:p.width,extra:`锁链距离 ${n(p.range)} 码`,speed:p.speed}}),
 R:({p})=>({t:`夺取一名敌方英雄的大招，${n(p.hold)} 秒内可以施放一次，等级按自己的 R 计算，施放后才进入冷却。同一名英雄的大招有单独的夺取间隔：为其基础冷却的 ${PC(p.lockout_mult)}（受技能急速影响，至少 ${n(p.lockout_min)} 秒）。没有 AP 加成的大招会附带 AP 加成：每 100% 额外AD 附带 ${PC(p.ap_to_bonus_ad)} AP，每 100% AD 附带 ${PC(p.ap_to_total_ad)} AP。`})},
riftknight:{
 P:({p})=>({t:`技能命中英雄后 ${n(p.window)} 秒内，下一次普攻挥出剑气，伤害前方 ${n(p.radius)} 码扇形内的敌人。`,r:[D('剑气',{ad:p.ad_ratio})]}),
 Q:({p})=>({t:`横挥重剑，使命中的英雄减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}}),
 W:({p})=>({t:`格挡 ${n(p.duration)} 秒，受到的伤害降低 ${PC(p.reduction)}（真实伤害除外）。结束时震地，并附加格挡期间承受伤害的 ${PC(p.absorb_ratio)}。`,r:[D('震地',{base:p.damage,bad:p.bonus_ad_ratio})],range:false,g:{radius:p.radius}}),
 E:({p})=>({t:`向前冲锋，带走路径上第一个敌人。撞上墙壁时将其眩晕 ${n(p.wall_stun)} 秒，否则减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width}}),
 R:({p})=>({t:`蓄力后跃向目标地点重劈，击飞敌人 ${n(p.knockup)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.radius,windup:p.windup}})},
emberweaver:{
 P:({p})=>({t:`技能和焰灵造成伤害时叠加一层灼烧，最多 ${p.max_stacks} 层，持续 ${n(p.duration)} 秒。`,r:[D('每层每秒',{base:p.dps,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:'射出一枚火种，命中第一个敌人后爆开，并叠加一层灼烧。',r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{width:p.width,radius:p.radius,speed:p.speed}}),
 W:({p})=>({t:`召唤一个焰灵，持续 ${n(p.duration)} 秒，每 ${n(p.interval)} 秒向 ${n(p.reach)} 码内的敌人吐火（优先英雄），并叠加一层灼烧。`,r:[D('每次吐火',{base:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 E:({p})=>({t:`${n(p.delay)} 秒后引爆目标区域，并引爆敌人身上的灼烧，被引爆的敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'}),D('每层灼烧额外',{base:p.per_stack,ap:p.per_stack_ap,type:'magic'})],g:{radius:p.radius}}),
 R:({p})=>({t:`展开炎域 ${n(p.duration)} 秒，域内敌人减速 ${PC(p.slow)}，每 ${n(p.interval)} 秒受到一次伤害并叠加一层灼烧。`,r:[D('每次',{base:p.damage,ap:p.ap_ratio,hits:Math.round(p.duration/p.interval),type:'magic'})],g:{radius:p.radius}})},
// ── V22 原创英雄 ──
nightveil:{
 P:({p})=>({t:`每次位移留下一缕影丝，最多 ${p.max} 缕，持续 ${n(p.duration)} 秒。有影丝时普攻距离增加 ${n(p.range)} 码，命中后消耗全部影丝造成额外伤害。`,r:[D('每缕影丝',{lv:p.damage,bad:p.bonus_ad_ratio})]}),
 Q:({p})=>({t:`向前突进并划伤沿途敌人。${n(p.window)} 秒内可以再放 ${p.segments-1} 次，不消耗能量。第三段结束时旋身一斩，对周围敌人多造成 ${PC(p.final_bonus)} 伤害并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('每段伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,radius:p.final_radius}}),
 W:({p})=>({t:`在脚下铺开夜幕，持续 ${n(p.duration)} 秒，施放时移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。身在幕中时隐身；普攻或施放技能会现形 ${n(p.reveal)} 秒，之后重新隐身。`,range:false,g:{radius:p.radius}}),
 E:({p})=>({t:`掷出绫镖，标记命中的第一个英雄或野怪 ${n(p.mark)} 秒。标记期间再次施放，会冲到目标身后斩击，并重置普攻。`,r:[D('绫镖',{base:p.damage,bad:p.bonus_ad_ratio}),D('冲刺斩击',{base:p.recast_damage,bad:p.recast_bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`从一名敌方英雄身上穿过并斩击。${n(p.delay)} 秒后可以再放一次，沿指定方向突进 ${n(p.range2)} 码，目标损失的生命越多伤害越高，最多提高 ${PC(p.missing_bonus)}；第二段击杀英雄时返还 ${PC(p.refund)} 冷却并刷新叠步。第二段需在 ${n(p.window)} 秒内施放。`,r:[D('第一段',{base:p.damage,bad:p.bonus_ad_ratio}),D('第二段（目标满血）',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`第二段宽 ${n(p.width2)} 码`}})},
crimsonbell:{
 P:({p})=>({t:`技能在 ${n(p.window)} 秒内每第 ${p.hits} 次命中同一名英雄时触发余音，造成额外伤害，自己移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。`,r:[D('余音',{lv:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:`把铃铛掷到目标地点，${n(p.flight)} 秒后落地震响。铃铛在原地停留 ${n(p.stay)} 秒，最多同时存在 ${p.max} 个。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 W:({p})=>({t:`隐身 ${n(p.stealth)} 秒，移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒；普攻或施放其他技能会现形。之后 ${n(p.window)} 秒内的下一次普攻距离增加 ${n(p.range)} 码，并附带伤害。`,r:[D('普攻附带',{base:p.damage,ap:p.ap_ratio,type:'magic'})],range:false}),
 E:({p})=>({t:`冲向瞄准方向上的一枚铃铛，到达时引爆，并返还 ${PC(p.refund)} 冷却。附近没有铃铛时只向前冲 ${n(p.step)} 码。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius,speed:p.dash_speed}}),
 R:({p})=>({t:`自己和场上所有铃铛一起鸣响 ${p.waves} 次，每次间隔 ${n(p.interval)} 秒，期间可以移动。每次使敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；最后一次按目标已损失的生命提高伤害，最多 ${PC(p.missing_bonus)}。`,r:[D('每次伤害',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:p.waves})],range:false,g:{radius:p.radius,extra:`铃铛半径 ${n(p.bell_radius)} 码`}})},
sandstinger:{
 P:({p})=>({t:`普攻和技能命中叠加一层蝎毒，最多 ${p.max} 层，持续 ${n(p.duration)} 秒。`,r:[D('每层每秒',{lv:p.dps,bad:p.bonus_ad_ratio})]}),
 Q:({p})=>({t:`挥动尾钩扫过前方，并重置普攻。目标身上每层蝎毒使伤害提高 ${PC(p.per_stack)}。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}}),
 W:({p})=>({t:`潜入沙中最多 ${n(p.duration)} 秒：清除减速，不可被选中，移速提高 ${PC(p.speed)}。时间到或再次施放时破沙而出，击飞周围敌人 ${n(p.airborne)} 秒；命中英雄时刷新掠沙。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],range:false,g:{radius:p.radius}}),
 E:({p})=>({t:'贴着沙面向前掠过，伤害沿途敌人，可以穿过墙壁。',r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width}}),
 R:({p})=>({t:`扑向一名敌方英雄，把对方拖进流沙压制 ${n(p.suppress)} 秒，期间自己不可被选中。伤害分 ${p.ticks} 次造成，最后一次附加目标已损失生命的伤害。`,r:[D('总伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('最后一次附加',{tp:{base:p.missing,of:'目标已损失生命'}})]})},
headhunter:{
 P:({p})=>({t:`对生命低于 ${PC(p.threshold)} 的敌方英雄，普攻和技能伤害提高 ${PC(p.bonus)}。参与击杀英雄后移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒，并刷新锁魂钩。`}),
 Q:({p})=>({t:`扇形掷出 ${p.knives} 把飞刀。同一目标被多把命中时，第二把起只造成 ${PC(p.repeat)} 伤害。`,r:[D('第一把',{base:p.damage,bad:p.bonus_ad_ratio}),D('三把全中',{base:p.damage.map(v=>v*(1+(p.knives-1)*p.repeat)),bad:p.bonus_ad_ratio*(1+(p.knives-1)*p.repeat)})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`旋身挥斩周围敌人，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。每命中一名英雄回复一次生命。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio}),D('每名英雄回复',{base:p.heal,bad:p.heal_ad,type:'heal'})],range:false,g:{radius:p.radius}}),
 E:({p})=>({t:`掷出锁钩。钩中敌人时飞到对方身边，眩晕 ${n(p.stun)} 秒；钩中墙壁时把自己拉到墙边。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`跃向一名敌方英雄劈砍。劈砍后目标生命低于 ${PC(p.execute)} 时直接斩杀。用本技能击杀英雄后，${n(p.window)} 秒内可以再放一次。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]})},
phantommoth:{
 P:({p})=>({t:`技能命中的敌人沾上蝶粉 ${n(p.duration)} 秒，下一次普攻引爆蝶粉；目标是英雄时，回复所造成伤害 ${PC(p.heal_ratio)} 的生命。`,r:[D('引爆',{lv:p.damage,ap:p.ap_ratio,type:'magic'})]}),
 Q:({p})=>({t:`射出一对蝶翼，飞到尽头后折返，去程和回程各结算一次。同一趟被两片都命中时，第二片只造成 ${PC(p.repeat)} 伤害。`,r:[D('每趟伤害',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:2})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`化作蝶群闪现到目标地点，伤害落点周围的敌人，并在原地留下幻影。${n(p.window)} 秒内再次施放会回到幻影处，再造成一次伤害。`,r:[D('每次伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 E:({p})=>({t:`在目标地点织茧，${n(p.delay)} 秒后收紧，禁锢区域内的敌人 ${n(p.root)} 秒。`,r:[D('伤害',{base:p.damage,ap:p.ap_ratio,type:'magic'})],g:{radius:p.radius}}),
 R:({p})=>({t:`散作千蝶 ${n(p.duration)} 秒：不可被选中，移速提高 ${PC(p.speed)}，持续伤害身边 ${n(p.radius)} 码内的敌人。结束时聚拢爆开，对沾有蝶粉的敌人伤害提高 ${PC(p.mark_bonus)}。`,r:[D('蝶群每次',{base:p.damage,ap:p.ap_ratio,type:'magic',hits:p.ticks}),D('聚拢爆开',{base:p.burst,ap:p.burst_ap,type:'magic'})],range:false,g:{radius:p.burst_radius}})},
crimsonfang:{
 P:({p})=>({t:`普攻回复生命。目标生命低于 ${PC(p.double_below)} 时回复翻倍。`,r:[D('每次回复',{lv:p.heal,x:PC(p.missing)+' 自身已损失生命',now:X.u?byLvl(...p.heal)+p.missing*Math.max(0,X.u.maxHp-X.u.hp):null,type:'heal'})]}),
 Q:({p})=>({t:`重置普攻，${n(p.window)} 秒内的下两次普攻距离增加 ${n(p.range)} 码并附带伤害。第一次命中后立即重置普攻；第二次伤害翻倍，并回复等量生命。`,r:[D('第一次',{base:p.damage,bad:p.bonus_ad_ratio}),D('第二次',{base:p.damage.map(v=>v*p.second),bad:p.bonus_ad_ratio*p.second})],range:false}),
 W:({p})=>({t:`${n(p.duration)} 秒内移速提高 ${PC(p.speed)}，攻速提高 ${PC(p.attack_speed)}。附近有生命低于 ${PC(p.scent)} 的敌方英雄时，移速再提高 ${PC(p.chase_speed)}。`,range:false}),
 E:({p})=>({t:`扑向一名敌人撕咬，并重置普攻。目标生命低于 ${PC(p.below)} 时眩晕 ${n(p.stun)} 秒，否则减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。参与击杀英雄时刷新冷却。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]}),
 R:({p})=>({t:`追猎一名生命低于 ${PC(p.below)} 的敌方英雄：无视地形跃到对方身边撕咬，途中免疫控制。落地后 ${n(p.moon)} 秒内获得 ${PC(p.vamp)} 生命偷取。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})]})},
longbolt:{
 P:({p,u})=>({t:`每第 ${p.every} 次普攻射出校准重矢，造成额外伤害。重矢对绊弦定住的英雄距离增加 ${n(p.range)} 码；暴击时额外部分再提高 25%。`,r:[D('重矢额外',{x:`${n(p.damage[0]*100)}%～${n(p.damage[1]*100)}% AD（随等级）`,now:u?byLvl(...p.damage)*u.attack:null})]}),
 Q:({p})=>({t:`蓄力射出贯穿箭，穿过沿途所有敌人。第一个之后的目标只受到 ${PC(p.falloff)} 伤害。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],g:{width:p.width,speed:p.speed}}),
 W:({p})=>({t:`布下绊弦，${n(p.arm)} 秒后生效，持续 ${n(p.life)} 秒，最多同时存在 ${p.max} 个。踩中的第一个敌方英雄被禁锢 ${n(p.root)} 秒，同时校准下一次普攻。`,g:{radius:p.radius}}),
 E:({p})=>({t:`射出一张网箭，命中的第一个敌人减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；自己向反方向跃开 ${n(p.step)} 码，可以越过墙壁，并校准下一次普攻。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 R:({p})=>({t:`瞄准后射出一支超远距离的重箭，命中第一名敌方英雄。目标损失的生命越多伤害越高，最多提高 ${PC(p.missing_bonus)}。`,r:[D('伤害（目标满血）',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}})},
wheelgunner:{
 P:({p})=>({t:`普攻积攒热量，最多 ${p.max} 层，持续 ${n(p.duration)} 秒，每层攻速提高 ${PC(p.as)}。满层时子弹会弹向 ${n(p.radius)} 码内的另一名敌人。`,r:[D('弹射',{ad:p.ricochet})]}),
 Q:({p})=>({t:`向一名敌人射出跳弹，之后在 ${n(p.radius)} 码内继续弹射，最多命中 ${p.bounces} 个不同的敌人，每次弹射保留 ${PC(p.falloff)} 伤害。优先弹向英雄。`,r:[D('第一个目标',{base:p.damage,ad:p.ad_ratio})],g:{speed:p.speed}}),
 W:({p})=>({t:`热量立即叠满，${n(p.duration)} 秒内移速提高 ${PC(p.speed)}，攻速提高 ${PC(p.attack_speed)}。`,range:false}),
 E:({p})=>({t:`向前滑步并重置普攻，也可以用来中断火雨轮。每次普攻命中英雄使剩余冷却减少 ${n(p.hit_refund)} 秒，命中其他目标减少 ${n(p.other_refund)} 秒。`}),
 R:({p})=>({t:`向前方扇形连续扫射 ${n(p.duration)} 秒，共 ${p.waves} 轮。期间可以移动，移速降低 ${PC(p.drag)}，不能普攻；被控制会中断。`,r:[D('每轮伤害',{base:p.damage,ad:p.ad_ratio,hits:p.waves})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}})},
stormplume:{
 P:({p})=>({t:`每第 ${p.every} 次普攻落下雷电，并传导给 ${n(p.radius)} 码内最多 ${p.chain} 名敌人，传导伤害为 ${PC(p.chain_ratio)}。`,r:[D('雷电',{lv:p.damage,bad:p.bonus_ad_ratio,type:'magic'})]}),
 Q:({p})=>({t:`${n(p.duration)} 秒内攻速提高 ${PC(p.attack_speed)}，每次普攻向射程内另外 ${p.targets} 名敌人各射出一支飞羽。`,r:[D('每支飞羽',{ad:p.ratio})],range:false}),
 W:({p})=>({t:`射出雷羽，命中第一个敌人后传导给 ${n(p.radius)} 码内最多 ${p.chain} 名敌人，传导伤害为 ${PC(p.chain_ratio)}。被击中的敌人都减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{width:p.width,speed:p.speed}}),
 E:({p})=>({t:`跃向目标地点，可以越过墙壁。落地时伤害周围敌人，移速提高 ${PC(p.speed)}，持续 ${n(p.speed_duration)} 秒。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.radius}}),
 R:({p})=>({t:`放出一只雷鸟缓缓向前飞行，每 ${n(p.interval)} 秒伤害身边 ${n(p.radius)} 码内的敌人并减速 ${PC(p.slow)}；飞到尽头时爆开。`,r:[D('途中每次',{base:p.damage,bad:p.bonus_ad_ratio}),D('终点爆炸',{base:p.burst,bad:p.burst_ad})],g:{speed:p.speed,extra:`爆炸半径 ${n(p.burst_radius)} 码`}})},
mountaincannon:{
 P:({p})=>({t:`普攻炮弹命中后爆炸，对目标周围 ${n(p.radius)} 码内的其他敌人造成溅射伤害；对建筑的普攻伤害提高 ${PC(p.structure)}。`,r:[D('溅射',{ad:p.ratio})]}),
 Q:({p})=>({t:`抛射一枚炮弹，${n(p.flight)} 秒后落地爆炸。处于中心 ${n(p.center)} 码内的敌人多受到 ${PC(p.center_bonus)} 伤害。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{radius:p.radius}}),
 W:({p})=>({t:`撒下 ${p.mines} 枚震荡雷，${n(p.arm)} 秒后生效，持续 ${n(p.life)} 秒。敌人靠近时爆炸，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；同一目标踩中多枚时，第二枚起只造成 ${PC(p.repeat)} 伤害。`,r:[D('每枚伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`爆炸半径 ${n(p.radius)} 码`}}),
 E:({p})=>({t:`向前方扇形轰出一炮，把敌人推开 ${n(p.knockback)} 码，自己被后坐力震退 ${n(p.step)} 码，可以越过墙壁。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio})],g:{extra:`夹角 ${n(p.cone*180/Math.PI)}°`}}),
 R:({p})=>({t:`向目标区域连续落下 ${p.shells} 枚重炮：第一枚砸在中心，${n(p.delay)} 秒后落地并眩晕 ${n(p.stun)} 秒，其余每隔 ${n(p.interval)} 秒落在四周，减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒。同一目标从第二枚起只受到 ${PC(p.repeat)} 伤害。`,r:[D('每枚伤害',{base:p.damage,bad:p.bonus_ad_ratio,hits:p.shells})],g:{extra:`每枚半径 ${n(p.radius)} 码`}})},
tracer:{
 P:({p,u})=>({t:`普攻为双枪连射，弹匣 ${p.magazine} 发，固定 ${n(p.empty_time)} 秒打完，不受攻速影响；每 1% 额外攻速转化为 ${n(p.as_to_ad)} 攻击力。每发按 ${PC(p.on_hit_scale)} 效果触发攻击特效。打空或 ${n(p.idle_reload_delay)} 秒没有开火时换弹 ${n(p.reload)} 秒。对英雄造成伤害积累时间能量，满 ${p.energy_max} 时多储存一次闪现。`,r:[D('每发',{pl:[p.bullet_base,p.bullet_per_level],bad:p.bullet_bonus_ad_ratio})]}),
 Q:({p,P})=>({t:`立即挥拳攻击前方最近的一名敌人，打完后换弹 ${n(P.P.reload)} 秒。可以打断普攻连射。`,r:[D('伤害',{base:p.damage,ad:p.ad_ratio})],cost:'无消耗'}),
 W:({p,P})=>({t:`瞬间朝指定方向移动，可以越过薄墙。最多储存 ${p.charges_max} 次，可以连续使用。`,cd:`充能 ${n(p.recharge)} 秒`,cost:'无消耗'}),
 E:({p})=>({t:`用 ${n(p.anim)} 秒回到 ${n(p.rewind)} 秒前的位置，期间不可选中、免疫伤害。生命恢复到当时的数值或获得固定回复（取较高者），清除这段时间新增的减速和持续伤害，并恢复一次闪现；不回复弹药。`,r:[D('固定回复',{base:p.heal,bad:p.heal_bonus_ad_ratio,type:'heal'})],cost:'无消耗',range:false}),
 R:({p})=>({t:`投出脉冲炸弹，附着在命中的第一名敌方英雄身上，未命中则落地，${n(p.fuse)} 秒后爆炸。附着目标受到全部伤害，其他敌人随距离降到最低 ${PC(p.min_falloff)}；对建筑无效。可以被风墙和格挡挡下。`,r:[D('伤害',{base:p.damage,bad:p.bonus_ad_ratio,type:'true'})],cost:'无消耗',g:{radius:p.radius,speed:p.speed}})}
};
function PC2(v){return n(v[0]*100)+'%～'+n(v[1]*100)+'%'}
function scale(v,m){return Array.isArray(v)?v.map(x=>x*m):v*m}
function zeroStacks(rate,knee,tail){return `${n(rate)}×熵增（${knee} 层以上每层 ${n(tail)}）`}
function zeroRow(label,s,i,u){return D(label,{base:s.damage,ap:s.apRatio,x:zeroStacks(s.stackRatio,s.stackSoftCap,s.stackAfterCap),now:u?at(s.damage)+at(s.apRatio)*u.ap+window.ZeroGrowth.soft(u.entropy,s.stackRatio||0,s.stackSoftCap??Infinity,s.stackAfterCap||0):null,type:'magic'})}
function darR(s,p,k=1){return p.bonus_ad_ratio!=null?{bad:at(p.bonus_ad_ratio)*k}:{ad:(p.total_ad_ratio||0)*k}}
function tent(u,P,q){if(!u)return null;const p=P.P,g=window.ChampionRules.growthFactor,base=p.base_tentacle_damage_min+(p.base_tentacle_damage_max-p.base_tentacle_damage_min)*g(u.level)/g(18);return(base+p.tentacle_total_ad_ratio_pct*u.attack+p.tentacle_ap_ratio_pct*u.ap)*(1+(q||u.skillRanks[0]?at(P.Q.damage_bonus_pct,0):0))}
const zen=(u,k)=>1+k*(u?.v11State?.energy||0),zenNote=(u,k)=>u?.v11State?.energy>0?`已计入能量提高 ${n(k*u.v11State.energy*100)}%`:'';
const zshield=(p,who)=>({t:`为${who}套上护盾，持续 ${n(p.shield_duration)} 秒，吸收的伤害转化为能量。最多储存 ${p.max_charges} 次。`,r:[D('护盾',{base:p.shield,ap:p.ap_ratio,bhp:p.bonus_hp_ratio,type:'shield'})],cd:`充能 ${haste(p.cooldown)} 秒`,cost:'无消耗',range:p.range||false});
function vital(p,label){return D(label,{slot:3,tp:{base:p.vital_base_maxhp_true_damage_pct,per:p.vital_bonus_pct_per_100_bonus_ad||0,stat:'bad',of:'目标最大生命'},type:'true'})}

// ---------- 组装 ----------
function context(hero,i,u,skill){
 const h=H[hero],key=i==='P'?'P':KEYS[i],k=i==='P'?0:i;
 X={i:k,u,ranks:u?u.skillRanks.map((v,j)=>Math.max(1,v||0)):[1,1,1,1],count:[0,1,2].map(j=>Math.max(u?.questRank6?6:5,u?.skillRanks[j]||0)).concat(3),conv:skill?.adConversion||null};
 if(hero==='longsword_hunter')X.count[3]=Math.min(4,h.skills[3].maxRank||4);
 return{H:h,P:HP[hero]||{},p:(HP[hero]||{})[key]||{},s:skill||(i==='P'?{}:h.skills[k]),u,i,key}}
const cdOf=(s,u,i)=>{if(!u)return null;const f=api.cooldown;if(!f)return null;const old=u.skillRanks[i];let v=null;try{if(!old)u.skillRanks[i]=1;v=f(u,i)}catch{v=null}finally{if(!old)u.skillRanks[i]=old}return Number.isFinite(v)&&v>0?n(Math.round(v*100)/100)+' 秒':null};
const len=v=>typeof v==='number'?n(v)+' 码':String(v)+(/[\d\uE002]$/.test(String(v))?' 码':'');
function build(hero,i,u,skill){
 const f=SPEC[hero]?.[i==='P'?'P':KEYS[i]];if(!f)return null;
 const c=context(hero,i,u,skill),s=c.s,o=f(c),head=[],foot=[];
 const extra=u&&i!=='P'&&!skill?.stolenFrom&&api.extra?.(u,i);
 if(i!=='P'){
  const table=(Array.isArray(s.cd)?s.cd.some(v=>v>0):s.cd>0)?L(s.cd)+' 秒':'无冷却';
  head.push(['冷却',o.cd??(skill?.stolenFrom?null:u&&cdOf(s,u,i))??table]);
  head.push(['消耗',skill?.stolenFrom?'无消耗':o.cost??mana(s.mana)]);
  const range=o.range===undefined?s.range:o.range;if(range)head.push(['距离',len(range)]);
  const g=o.g||{};
  if(g.width)foot.push('宽度 '+len(g.width));if(g.radius)foot.push('半径 '+len(g.radius));if(g.extra)foot.push(g.extra);
  if(g.speed)foot.push('弹速 '+(typeof g.speed==='number'?n(g.speed):g.speed));
  const w=g.windup??s.windup,rc=g.recovery??0;if(typeof w==='string'||w>=.02)foot.push('前摇 '+(typeof w==='number'?sec(w):w)+' 秒');if(rc>0)foot.push('后摇 '+n(rc)+' 秒')}
 return{head,text:o.t,rows:[...(o.r||[]),extra?V('当前',extra):null].filter(Boolean),foot}}
// 行：标签 公式 = 当前值 类型 ×次数（备注）；只能对目标算的部分写成"当前百分比 目标最大生命"
const value=r=>[r.total>0||!r.tp?live2(r.total):'',r.tp||''].filter(Boolean).join(' + ');
// 标签已经写明护盾、回复时，后面不再重复类型
const typeOf=r=>r.type==='shield'&&/护盾/.test(r.label)||r.type==='heal'&&/回复/.test(r.label)?'':TYPE[r.type];
const chip=([k,v])=>/^(无|充能)/.test(v)?v:k+' '+v;
const hitsOf=r=>r.hits>1||typeof r.hits==='string'?' ×'+r.hits:'';
const rowPlain=(r,u)=>r.text!=null?r.label+'：'+r.text:r.label+'：'+(r.formula||'0')+(u&&r.total!=null?' = '+value(r):'')+(typeOf(r)?' '+typeOf(r):'')+hitsOf(r)+(r.note?'（'+r.note+'）':'');
function rowHtml(r){
 if(r.text!=null)return '<div class="tt-line"><span class="tt-k">'+esc(r.label)+'</span> '+html(r.text)+'</div>';
 return '<div class="tt-line"><span class="tt-k">'+esc(r.label)+'</span> '+html(r.formula||'0')+' = <span class="tt-v" style="color:'+(COLOR[r.type]||COLOR.plain)+'">'+html(value(r))+(typeOf(r)?' '+typeOf(r):'')+'</span>'+html(hitsOf(r))+(r.note?' <small>（'+html(r.note)+'）</small>':'')+'</div>'}
const heroOf=(u,i)=>{const s=i==='P'?null:u.skills[i];return s?.stolenFrom||u.hero};
const skillOf=(u,i)=>i==='P'?null:u.skills[i];
const loanNote=s=>s?.adConversion?'夺来的大招：'+[s.adConversion.bonus?'每 100% 额外AD 附带 '+n(s.adConversion.bonus*100)+'% AP':'',s.adConversion.total?'每 100% AD 附带 '+n(s.adConversion.total*100)+'% AP':''].filter(Boolean).join('，')+'。':'';
const rankText=(u,i)=>u.skillRanks[i]?u.skillRanks[i]+' 级':'未学习，预览 1 级';
const api={
 COLOR,
 // 开局前的静态简介：没有当前值
 describeStatic(hero,i){const b=build(hero,i,null);if(!b)return null;return plain([b.text,...b.rows.map(r=>rowPlain(r)),[...b.head.map(chip),...b.foot].join(' · ')].filter(Boolean).join('\n'))},
 // 对局中的纯文字版本（按钮悬停、读屏）
 describe(u,i){const s=skillOf(u,i),b=build(heroOf(u,i),i,u,s);if(!b)return s?.desc||'';const title=i==='P'?u.passive.name:s.name+' · '+rankText(u,i);return plain([title,b.head.map(chip).join(' · '),loanNote(s)+b.text,...b.rows.map(r=>rowPlain(r,u)),b.foot.join(' · ')].filter(Boolean).join('\n'))},
 // 对局中的技能提示
 html(u,i){const s=skillOf(u,i),b=build(heroOf(u,i),i,u,s);if(!b)return null;
  return '<b class="tt-title">'+(i==='P'?'被动':KEYS[i])+' · '+esc(i==='P'?u.passive.name:s.name)+(i==='P'?'':' <small>'+rankText(u,i)+'</small>')+'</b>'
   +(b.head.length?'<div class="tt-head">'+b.head.map(x=>'<span>'+html(chip(x))+'</span>').join('')+'</div>':'')
   +'<div class="tt-text">'+html(loanNote(s)+b.text)+'</div>'+b.rows.map(rowHtml).join('')
   +(b.foot.length?'<div class="tt-foot">'+b.foot.map(html).join(' · ')+'</div>':'')},
 // 供测试核对：每行的当前数值
 rows(u,i){const s=skillOf(u,i);return(build(heroOf(u,i),i,u,s)?.rows||[]).map(r=>({label:r.label,total:r.total,type:r.type,formula:plain(r.formula||r.text||''),hits:r.hits,tp:r.tp}))},
 heroes:Object.keys(SPEC),cooldown:null,adjust:null,extra:null};
window.SkillText=api;
for(const id of Object.keys(SPEC)){const h=H[id];if(!h)continue;const t=api.describeStatic(id,'P');if(t)h.passive.desc=t;for(let i=0;i<4;i++){const d=api.describeStatic(id,i);if(d)h.skills[i].desc=d}}
if(typeof document!=='undefined'&&document.head&&!document.getElementById('skillTextStyle')){const st=document.createElement('style');st.id='skillTextStyle';st.textContent='.tt-title{display:block}.tt-title small{font-size:11px;color:#8fb3b8;font-weight:400}.tt-head{display:flex;flex-wrap:wrap;gap:4px 6px;margin:6px 0}.tt-head span{background:#16384a;border-radius:4px;padding:0 7px;color:#d6ecef}.tt-text{margin:4px 0 6px}.tt-line{color:#c9dde0}.tt-k{color:#8fd8c8}.tt-line small{color:#8fa9ae}.tt-cur{color:#fff!important;font-size:inherit!important}.tt-foot{margin-top:6px;color:#7f9ca2;font-size:11px}.tt-v{font-weight:600;white-space:nowrap}'
 // 手机屏幕矮：提示加宽、行距收紧，保证最长的说明也能完整显示
 +'@media(max-height:650px) and (min-width:651px){#skillDescription{right:max(8px,calc(50vw - 235px));bottom:auto;top:36px;width:min(470px,calc(100vw - 16px));max-height:calc(100vh - 44px);line-height:1.45;padding:8px 12px}#skillDescription .tt-title{font-size:13px}#skillDescription .tt-head{margin:3px 0}#skillDescription .tt-text{margin:2px 0 3px}#skillDescription .tt-foot{margin-top:3px;font-size:10px}}'
 +'@media(max-width:650px){#skillDescription{max-height:56vh;line-height:1.5}#skillDescription .tt-title{font-size:13px}}';document.head.appendChild(st)}
})();
