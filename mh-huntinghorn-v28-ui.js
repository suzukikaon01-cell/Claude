/* 狩猎笛侠的界面部分：技能说明、头顶资源条、二段键提示。写法同 plant-heroes-v28-ui.js，必须在 skill-text / resource-bars / recast-ui 之前加载。 */
(()=>{'use strict';
const ID='hunting_horn',GLYPH={w:'白',r:'红',b:'蓝'},NAME={power:'鼓劲曲',guard:'护身曲',mend:'回气曲',haste:'快步曲'},SHORT={power:'劲',guard:'护',mend:'气',haste:'步'};
(window.HERO_UI_V22??=[]).push({id:'mh-huntinghorn',
 text:({D,V,L,PC,n})=>{const score=(P,id)=>`${NAME[id]}（${P.score[id].map(x=>GLYPH[x]).join('')}）`;return{
[ID]:{
 P:({p,P})=>({t:`普攻命中记一个白音，横抡叩地每一段记一个红音，放响音珠记一个蓝音，技能打空也算；打建筑不记音。最近 ${p.notes} 个音按顺序对上谱子，就存下一支旋律并清空音符：\n${score(p,'power')}：自己和附近队友造成的伤害提高。\n${score(p,'guard')}：自己和附近队友受到的伤害降低，真实伤害除外。\n${score(p,'mend')}：自己和附近队友回复生命。\n${score(p,'haste')}：自己的攻速和移速提高。\n最多存 ${p.songs} 支，同一支只存一份。${n(p.note_life)} 秒没有新音符，音符消失；${n(p.song_life)} 秒没有新音符，旋律也消失。旋律要用演奏或满堂回响放出来，${n(p.near)} 码内的队友都能听到。`,r:[]}),
 Q:({p})=>({t:`抡起大笛横扫面前的敌人，并重置普攻。${n(p.again)} 秒内再按一次，向前踏一步叩地：伤害落点周围的敌人并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；被砸在正中的敌人眩晕 ${n(p.stun)} 秒。两段各记一个红音。`,r:[D('横抡',{base:p.damage,bad:p.bonus_ad_ratio}),D('叩地',{base:p.slam_damage,bad:p.slam_bonus_ad})],cost:'无消耗',range:n(p.range),g:{radius:p.slam_radius}}),
 W:({p})=>({t:`在地上放一颗响音珠，先伤害落点的敌人，之后留 ${n(p.duration)} 秒，最多同时 ${p.max} 颗。自己离它 ${n(p.radius+p.reach)} 码以内时，每次普攻命中、横抡、叩地和演奏的每一拍，都会让它响一声，伤害珠子里的敌人，每颗间隔至少 ${n(p.gap)} 秒。自己和队友站在珠子里时移速提高 ${PC(p.haste)}。记一个蓝音。`,r:[D('放置',{base:p.damage,bad:p.bonus_ad_ratio}),D('每声音波',{base:p.echo_damage,bad:p.echo_bonus_ad})],cost:'无消耗',range:n(p.range),g:{radius:p.radius}}),
 E:({p,P})=>({t:`吹响大笛，震伤周围的敌人。存着的旋律会依次奏出，每支一拍，间隔 ${n(p.beat)} 秒，第二拍起伤害为 ${PC(p.beat_ratio)}；没有旋律时只有一拍。演奏时移速降低 ${PC(p.slow_self)}，不能普攻和放其他技能；被眩晕、击飞或沉默会打断，没奏到的旋律还留着。\n只要奏出过旋律，奏完后 ${n(p.window)} 秒内再按一次就是追加演奏：范围更大，伤害为 ${PC(p.encore_ratio)}，减速 ${PC(p.encore_slow)}，持续 ${n(p.encore_slow_duration)} 秒，并把刚才的旋律再奏一遍，增益变为 ${n(P.P.encore)} 倍，回气曲再回复 ${PC(p.heal_encore)}。\n增益持续 ${n(P.P.duration)} 秒，追加演奏的持续 ${n(P.P.encore_duration)} 秒；同一种增益不叠加，只算最强的一份。`,
  r:[D('第一拍',{base:p.damage,bad:p.bonus_ad_ratio}),D('追加演奏',{base:p.damage.map(v=>v*p.encore_ratio),bad:p.bonus_ad_ratio*p.encore_ratio}),V('鼓劲曲',`造成的伤害提高：自己 ${PC(p.power[0])}，队友 ${PC(p.power[1])}`),V('护身曲',`受到的伤害降低：自己 ${PC(p.guard[0])}，队友 ${PC(p.guard[1])}`),V('快步曲',`攻速 ${PC(p.attack_speed)}，移速 ${PC(p.move)}`),D('回气曲',{base:p.heal,hp:p.heal_max_hp,bad:p.heal_bonus_ad,type:'heal',note:`队友 ${PC(p.heal_ally)}`})],cost:'无消耗',range:false,g:{radius:p.radius}}),
 R:({p,P})=>({t:`连吹 ${p.beats} 拍，每拍震伤周围的敌人并减速 ${PC(p.slow)}，持续 ${n(p.slow_duration)} 秒；最后朝前方放出一道穿透的音波，把碰到的敌人击飞 ${n(p.airborne)} 秒。开场时把存着的旋律全部奏出，增益按追加演奏的 ${n(P.P.encore)} 倍和 ${n(P.P.encore_duration)} 秒计算。\n演奏中受到的伤害降低 ${PC(p.reduction)}（真实伤害除外），移速降低 ${PC(p.slow_self)}。音波默认对准最近的敌方英雄；拖动施放就固定方向，再按一次可以提前收尾并重新选方向。被眩晕、击飞或沉默会打断。`,r:[D('每拍',{base:p.damage,bad:p.bonus_ad_ratio}),D('收尾音波',{base:p.wave_damage,bad:p.wave_bonus_ad}),D('全部命中',{base:p.damage.map((v,i)=>v*p.beats+p.wave_damage[i]),bad:p.bonus_ad_ratio*p.beats+p.wave_bonus_ad})],cost:'无消耗',range:n(p.range),g:{radius:p.radius,speed:p.speed,width:p.width}})}
 }},
 bars:({P})=>({
  [ID]:(u,m,t)=>{const p=P(ID).P,H=m?.v22?.HERO?.[ID],notes=H?H.notes(u):[],songs=H?H.songs(u):[];return[{name:'音符',short:'音',value:notes.length,max:p.notes,color:'#e9f4f0',pips:true,tag:notes.length?notes.map(x=>GLYPH[x]).join(''):''},{name:'旋律',short:'曲',value:songs.length,max:p.songs,color:'#58d6b4',pips:true,tag:songs.length?'存 '+songs.map(x=>SHORT[x]).join(''):''}]}
 }),
 recast:{[ID]({u,i,p,s,t,m,timed}){if(i===3&&s?.solo)return timed(t,'heavy','提前收尾',s.solo.start,s.solo.until,'R2',s.solo.start+p.R.early);if(i===0&&s?.again)return timed(t,'heavy','叩地',s.again.at-p.Q.gap,s.again.until,'Q2',s.again.at);if(i===2&&s?.encore)return timed(t,'heavy','追加演奏',s.encore.start,s.encore.until,'E2',s.encore.start)}},
 dead:{}
});
})();
