/* V20 对局中面板：双方英雄的等级、KDA、补刀、经济、装备、召唤师技能、阵亡倒计时，
 * 以及双方击杀数、总经济和小龙/大龙刷新计时。按 Tab、点顶部比分条或顶栏「战绩」按钮打开，不暂停游戏。 */
(()=>{'use strict';
const doc=document,bar=doc.querySelector('.header-actions');if(!bar||doc.getElementById('scoreBtn'))return;
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const kfmt=v=>v>=10000?(v/1000).toFixed(1)+'K':String(Math.round(v));
const css=`#scorePanel{position:absolute;inset:0;z-index:12;display:flex;align-items:flex-start;justify-content:center;padding:10px;background:#050b12b8;backdrop-filter:blur(3px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y}
#scorePanel.hidden{display:none}
.sp-card{margin:auto;width:min(1180px,100%);background:linear-gradient(180deg,#101d29f5,#0a131cf7);border:1px solid #c9a24f66;border-top:2px solid #c9a24faa;border-radius:8px;box-shadow:0 18px 60px #000a;color:#dfe8ee;font-size:13px}
.sp-head{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:10px 14px;border-bottom:1px solid #c9a24f44}
.sp-timers{display:flex;flex-direction:column;gap:2px;font-weight:700;font-size:13px}.sp-timers .drag{color:#ffb15c}.sp-timers .baron{color:#c08cff}
.sp-score{text-align:center}.sp-score .nums{font:800 30px/1 Georgia,serif;letter-spacing:2px}.sp-score .blue{color:#5fb8ff}.sp-score .red{color:#ff5a5a}.sp-score .vs{color:#c9a24f;margin:0 14px;font-size:20px}
.sp-score .gold{display:flex;justify-content:center;gap:28px;margin-top:4px;font-size:13px;color:#e9d49a}
.sp-close{justify-self:end;width:38px;height:38px;border:1px solid #c9a24f88;border-radius:6px;background:#0d1a24;color:#f1e3bd;font-size:20px}
.sp-body{display:grid;grid-template-columns:1fr 1fr;gap:0}.sp-col{padding:6px}.sp-col.red{border-left:2px solid #ff5a5a55}.sp-col.blue{border-right:2px solid #5fb8ff55}
.sp-row{display:grid;grid-template-columns:auto 52px 1fr;gap:8px;align-items:center;padding:7px 8px;margin:4px 0;border-radius:6px;background:#ffffff07}
.sp-row.me{background:linear-gradient(90deg,#2f6f9a55,#ffffff07);outline:1px solid #5fb8ff66}
.sp-spells{display:flex;flex-direction:column;gap:4px}.sp-spells span{width:22px;height:22px;border-radius:4px;display:grid;place-items:center;background:#1c2d3b;border:1px solid #6d879a;font-size:12px;font-weight:700;color:#f3e7c4;position:relative}.sp-spells span i{position:absolute;inset:0;display:grid;place-items:center;background:#000a;font-style:normal;font-size:10px;color:#fff}
.sp-face{position:relative;width:52px;height:52px;border-radius:50%;overflow:visible;border:2px solid #5fb8ff;background:#152532}.sp-col.red .sp-face{border-color:#ff5a5a}.sp-face>:first-child{width:100%!important;height:100%!important;display:block;object-fit:cover;border-radius:50%;overflow:hidden}.sp-dead{border-radius:50%}
.sp-face svg{width:100%;height:100%}.sp-lv{position:absolute;left:-2px;bottom:-2px;min-width:20px;height:20px;padding:0 3px;border-radius:10px;background:#0b141d;border:1px solid #c9a24f;font-size:11px;font-weight:800;color:#f3e7c4;display:grid;place-items:center}
.sp-dead{position:absolute;inset:0;display:grid;place-items:center;background:#000b;color:#ff6b6b;font-weight:800;font-size:17px}
.sp-info{min-width:0}.sp-top{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.sp-name{font-weight:700;color:#f3e7c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:9em}.sp-sub{color:#9fb2bd;font-size:12px}
.sp-kda{font-weight:800;font-size:15px;color:#fff;margin-left:auto}.sp-gold{color:#e9d49a;font-weight:700}.sp-cs{color:#9fb2bd;font-size:12px}
.sp-items{display:flex;gap:4px;margin-top:5px}.sp-items span{width:30px;height:30px;border-radius:4px;border:1px solid #33485a;background:#0c1720;display:grid;place-items:center;overflow:hidden;font-size:14px;color:#f3e7c4}.sp-items img{width:100%;height:100%;object-fit:cover}
@media(max-width:820px),(max-height:480px){.sp-card{font-size:11px}.sp-row{grid-template-columns:auto 40px 1fr;padding:5px;gap:6px;margin:3px 0}.sp-face{width:40px;height:40px}.sp-items span{width:22px;height:22px;font-size:11px}.sp-spells span{width:18px;height:18px}.sp-score .nums{font-size:22px}.sp-head{padding:6px 10px}.sp-kda{font-size:13px}.sp-name{max-width:6em}}
@media(max-width:560px){.sp-body{grid-template-columns:1fr}.sp-col.blue{border-right:0}.sp-col.red{border-left:0;border-top:2px solid #ff5a5a55}}
.scoreboard{pointer-events:auto!important;cursor:pointer}`;
let st=doc.createElement('style');st.textContent=css+`
#scorePanel{z-index:95;background:#030b14b8;display:grid;place-items:center;backdrop-filter:none;touch-action:pan-y;overflow:hidden;--coin:#f6d68c}
#scorePanel:not(.hidden){display:flex}
#scorePanel .sp-card{position:relative;display:flex;flex-direction:column;max-height:100%;width:min(1160px,97vw);background:linear-gradient(160deg,#112637fa,#091723fa 67%);border-radius:10px;overflow:hidden}
#scorePanel .sp-topbar{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 13px;background:#09141fc9;border-bottom:1px solid #51637666}
.sp-tabs{display:flex;gap:5px}
#scorePanel button{touch-action:manipulation;border:1px solid transparent;border-radius:5px;background:transparent;color:#b2c5ce;padding:7px 14px;font-size:13px}
#scorePanel button.selected{color:var(--coin);background:linear-gradient(#d4ac5214,#d4ac522b);border-color:#cbab6360;box-shadow:inset 0 -2px #f4cb75}
#scorePanel .sp-close{width:35px;height:35px;color:white;font-size:19px;padding:0;border-color:#73adbb4d}
#scorePanel .sp-vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:9px 17px;background:linear-gradient(100deg,#133b549e,transparent 40%,transparent 60%,#60273888);border-bottom:1px solid #ffdf9730}
.sp-vs section{display:flex;align-items:center;justify-content:space-between;gap:10px}
.sp-vs section:last-child{flex-direction:row-reverse}
.sp-vs section b{font:800 26px/1.1 Georgia}.sp-vs section span{font-weight:700;font-size:14px}
.sp-vs section strong{font:700 14px/1.2 Arial;color:var(--coin)}.sp-mid{text-align:center;min-width:95px;font:700 15px monospace;color:white}
.sp-mid small{display:block;color:var(--coin);font:11px system-ui}
#scorePanel .sp-body{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;align-items:start;touch-action:pan-y;min-height:0}
#scorePanel .sp-col{min-width:0;padding:4px 6px}.sp-col.blue{--tone:#5edaff}.sp-col.red{--tone:#fc8c83}
#scorePanel .sp-row{margin:4px 0;padding:6px 10px;gap:9px;min-height:70px;border:1px solid transparent;grid-template-columns:25px 48px minmax(0,1fr)}
#scorePanel .sp-row.me{outline:none;border:1px solid #84dded8a;background:linear-gradient(115deg,#16888850,#3689c123)}
#scorePanel .sp-face{border:1px solid var(--tone);width:46px;height:46px;cursor:pointer}
#scorePanel .sp-top{flex-wrap:nowrap;gap:7px;white-space:nowrap;overflow:hidden}
#scorePanel .sp-name{color:#f5f6ec;font-size:14px}#scorePanel .sp-sub{color:#86aaba;font-size:11px}
#scorePanel .sp-kda{font:bold 15px/1.2 Arial;letter-spacing:.5px}
.sp-flex{display:flex;align-items:center;gap:7px;justify-content:space-between;margin-top:5px}
#scorePanel .sp-items{margin:0;display:flex;gap:3px}
#scorePanel .sp-items span{height:clamp(23px,2.4vw,32px);width:clamp(23px,2.4vw,32px);border-color:#4961719b}
#scorePanel [data-inspect]{cursor:pointer;touch-action:manipulation}#scorePanel [data-inspect]:hover{border-color:#eed598}
#scorePanel .sp-runes span{border-radius:50%}
.sp-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:6px}
.sp-line div{position:relative;text-align:left;color:#dcecf3;font-size:12px;padding-bottom:5px}
.sp-line small{color:#a2b7c4;margin-right:3px}
.sp-line i{position:absolute;bottom:0;left:0;height:2px;width:100%;background:linear-gradient(to right,var(--tone) var(--pct),#51616e40 var(--pct))}
.sp-resource{color:var(--coin);font-weight:700}.sp-right{text-align:right;color:#9cb6c6;white-space:nowrap;font-size:11px;line-height:1.25}
.sp-right strong{display:block;font-size:13px;color:var(--coin)}
.sp-foot{display:flex;gap:12px;align-items:center;justify-content:center;padding:6px 10px;font-size:12px;background:#050e17a8;color:#aac2cf;border-top:1px solid #374455}
.sp-foot b{color:var(--coin)}.sp-foot span{white-space:nowrap}
.sp-peek{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(390px,85%);max-height:80%;overflow-y:auto;padding:17px 21px;border-radius:7px;background:#0b1c2cfb;color:#c9e0e7;border:1px solid #d4ac58;box-shadow:0 0 0 100vmax #020b14a6;z-index:3}
.sp-peek .sp-close{float:right}.sp-peek b{display:flex;align-items:center;gap:10px;font-size:17px;color:var(--coin)}.sp-peek img{width:40px;height:40px}.sp-peek p{font-size:13px;line-height:1.7;white-space:pre-line;margin:12px 0}
@media(max-width:940px),(max-height:570px){
 #scorePanel{padding:4px}#scorePanel .sp-row{min-height:52px;grid-template-columns:18px 32px minmax(0,1fr);padding:4px;gap:5px;margin:2px 0}#scorePanel .sp-face{width:32px;height:32px}
 #scorePanel .sp-spells span{width:18px;height:18px;font-size:10px}#scorePanel .sp-name,#scorePanel .sp-kda,#scorePanel .sp-right strong{font-size:12px}
 #scorePanel .sp-topbar{padding:3px 7px}#scorePanel .sp-vs{padding:4px 9px;gap:7px}
 #scorePanel .sp-vs section b{font-size:20px}#scorePanel .sp-vs section span,#scorePanel .sp-vs section strong{font-size:12px}
 #scorePanel .sp-items span{width:22px;height:22px}#scorePanel .sp-sub,.sp-right{font-size:10px}
 #scorePanel .sp-line div{display:grid;font-size:11px}#scorePanel .sp-line small{font-size:10px}#scorePanel .sp-foot{gap:7px;font-size:10px;padding:4px 6px}
 #scorePanel button{font-size:12px;padding:6px 9px}
}
@media(max-width:690px){#scorePanel .sp-body{grid-template-columns:100%}#scorePanel .sp-col{border:0;border-left:3px solid var(--tone)}.sp-guide{display:none}#scorePanel .sp-vs section span{display:none}#scorePanel .sp-foot{flex-wrap:wrap}#scorePanel .sp-vs{gap:4px}#scorePanel button{padding:5px 7px}#scorePanel .sp-tabs{gap:2px}.sp-mid{min-width:66px}#scorePanel .sp-close{width:28px;height:28px}}

/* 让出摇杆占用的区域。仅卡片接收触摸，其他区域仍可操作。 */
#scorePanel{pointer-events:none;background:none;justify-content:flex-end;align-items:flex-start;left:var(--walk-offset,0px);bottom:var(--free-bottom,0px);padding:7px 9px 5px 5px;container-type:inline-size}
#scorePanel .sp-card{pointer-events:auto;margin:0;width:100%;max-width:1150px;box-shadow:0 7px 25px #0008}
#scorePanel .sp-peek{box-shadow:0 0 0 100vmax #020b1488}
#scorePanel .sp-items{min-width:0}#scorePanel .sp-items span{min-width:0;flex-shrink:1}
#scorePanel .sp-items img{min-width:0;min-height:0}
@container (max-width:885px){
 #scorePanel .sp-row{min-height:58px;grid-template-columns:19px 34px minmax(0,1fr);padding:4px;gap:5px;margin:3px 0}
 #scorePanel .sp-face{width:34px;height:34px}
 #scorePanel .sp-top{gap:5px}#scorePanel .sp-sub{font-size:10px}
 #scorePanel .sp-spells span{width:19px;height:19px}#scorePanel .sp-items span{width:23px;height:23px}
 #scorePanel .sp-name,#scorePanel .sp-kda,#scorePanel .sp-right strong{font-size:12px}
 #scorePanel .sp-vs{padding:5px 10px;gap:6px}#scorePanel .sp-line div{display:grid;font-size:11px}
 #scorePanel .sp-foot{flex-wrap:wrap;font-size:11px;gap:5px}#scorePanel .sp-topbar{padding:4px 7px}
 #scorePanel button{padding:6px 10px}
}
@container (max-width:625px){
 #scorePanel .sp-body{grid-template-columns:100%}#scorePanel .sp-col{border:0;border-left:3px solid var(--tone)}
 #scorePanel .sp-guide,#scorePanel .sp-vs section span{display:none}#scorePanel .sp-tabs{gap:2px}
 #scorePanel button{padding:5px 7px;font-size:12px}#scorePanel .sp-mid{min-width:64px}
}
`;doc.head.appendChild(st);
let panel=doc.createElement('div');panel.id='scorePanel';panel.className='hidden';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','对局面板');(doc.getElementById('arena')||doc.body).appendChild(panel);
let btn=doc.createElement('button');btn.id='scoreBtn';btn.textContent='战绩';btn.setAttribute('aria-label','对局面板');bar.insertBefore(btn,bar.querySelector('#helpBtn')||null);
let timer=null;
function itemCost(d,id){return d.items(id)?.cost||0}
function spells(d,u){return '<div class="sp-spells">'+(u.summoners||[]).slice(0,2).map(id=>{let s=d.summoners[id]||{},cd=u===d.player||u.team===d.player?.team?Math.max(0,id==='smite'?0:(u.summonerState?.cooldownEnds?.[id]||0)-d.time):0;return '<span data-inspect="spell" data-key="'+esc(id)+'" title="'+esc(s.name||id)+'">'+esc(s.icon||'·')+(cd>0.5?'<i>'+Math.ceil(cd)+'</i>':'')+'</span>'}).join('')+'</div>'}
const tabs=['总览','对战数据','符文技能','地图目标'];
const roleNames={top:'上单',jungle:'打野',mid:'中单',adc:'射手',bot:'下路',support:'辅助'};
const ranks=Object.keys(roleNames);
let tab=0,detail=null;
function worth(d,u){
 return u.matchStats?.worth??((u.gold||0)+(u.items||[]).reduce((n,id)=>n+itemCost(d,id),0))
}
function btnCell(kind,id,content,title){
 return '<span '+(id?'data-inspect="'+kind+'" data-key="'+esc(id)+'" title="'+esc(title)+'"':'')+'>'+content+'</span>'
}
function gear(d,u){
 const a=u.items||[];
 return '<div class="sp-items">'+Array.from({length:Math.max(6,a.length)},(_,i)=>{
 const id=typeof a[i]==='string'?a[i]:a[i]?.id,it=id&&d.items(id);
 return btnCell('item',id,it?d.itemIcon(it):'',it?.name)
 }).join('')+'</div>'
}
function runes(u){
 let rs=u.runeState?.selected||[];
 return '<div class="sp-items sp-runes">'+rs.map(id=>{let r=window.BattleReadout?.describe(id,'rune');return r?btnCell('rune',id,'<img src="'+esc(r.icon)+'" alt="'+esc(r.name)+'">',r.name):''}).join('')+(rs.length?'':'<small>暂无符文</small>')+'</div>'
}
function ratio(d,u){return Math.min(100,Math.round(((u.k||0)+(u.a||0))*100/Math.max(1,d.kills[u.team]||0)))}
function metrics(u,peaks,metrics){
 let s=u.matchStats||{};
 return '<div class="sp-line">'+metrics.map(([key,label])=>{
 let v=s[key]||0;
 return '<div><small>'+label+'</small>'+kfmt(v)+'<i style="--pct:'+Math.round(100*v/peaks[key])+'%"></i></div>'
 }).join('')+'</div>'
}
function row(d,u,peaks){
 const h=d.heroes[u.hero]||{},me=u===d.player,role=roleNames[u.role]||h.role||'',money=worth(d,u);
 const face='<div class="sp-face" data-inspect="hero" data-key="'+esc(u.id)+'">'+d.portrait(u.hero)+'<div class="sp-lv">'+(u.level||1)+'</div>'+(u.death>0?'<div class="sp-dead">'+Math.ceil(u.death)+'</div>':'')+'</div>';
 const head='<div class="sp-top"><span class="sp-name">'+esc(h.name||u.hero)+(me?' · 我':'')+'</span><span class="sp-sub">'+esc(role)+(u.playerName?' · '+esc(u.playerName):'')+'</span><span class="sp-kda">'+(u.k||0)+' / '+(u.d||0)+' / '+(u.a||0)+'</span></div>';
 const text=(a,b)=>'<div class="sp-right"><strong>'+a+'</strong>'+b+'</div>';
 const flex=(a,b)=>'<div class="sp-flex">'+a+b+'</div>';
 let body;
 if(tab===0)body=flex(gear(d,u),text('◉ '+kfmt(money),'补刀 '+(u.cs||0)));
 if(tab===1)body=metrics(u,peaks,[['damage','输出'],['taken','承伤'],['heal','治疗'],['tower','推塔']]);
 if(tab===2)body=flex(runes(u),text('参团 '+ratio(d,u)+'%','赏金 '+Math.round(u.bounty||0)));
 if(tab===3)body=metrics(u,peaks,[['tower','推塔'],['wards','插眼'],['cleared','排眼'],['worth','经济']]);
 return '<div class="sp-row'+(me?' me':'')+'">'+spells(d,u)+face+'<div class="sp-info">'+head+body+'</div></div>'
}
function objective(d,c){
 let title=c.kind==='dragon'?(c.phase==='ELDER_DRAGON'?'远古龙':'小龙'):c.kind==='colossus'?'巨像':
 (c.alive?c.phase==='RIFT_HERALD'?'先锋':c.phase==='BARON_NASHOR'?'男爵':'巢虫':c.nextSpawn>=1200?'男爵':c.nextSpawn>=900?'先锋':'巢虫');
 return '<span>'+title+' <b>'+(c.alive?'在场':Number.isFinite(c.nextSpawn)?mmss(c.nextSpawn-d.time):'—')+'</b></span>'
}
function inspect(d,heroes){
 if(!detail)return '';
 let {kind,id}=detail,v;
 if(kind==='hero'){
  const u=heroes.find(t=>String(t.id)===id);if(!u)return '';
  const s=u.matchStats||{},h=d.heroes[u.hero]||{};
  v={name:h.name+' · Lv.'+(u.level||1),text:[
   [roleNames[u.role],h.role].filter(Boolean).join('  ·  '),
   '击杀 / 阵亡 / 助攻    '+[u.k||0,u.d||0,u.a||0].join(' / ')+'　参团 '+ratio(d,u)+'%',
   '经济 '+Math.round(worth(d,u))+'　补刀 '+(u.cs||0)+'　赏金 '+Math.round(u.bounty||0),
   '对英雄伤害 '+Math.round(s.damage||0)+'　承受伤害 '+Math.round(s.taken||0),
   '有效治疗 '+Math.round(s.heal||0)+'　建筑伤害 '+Math.round(s.tower||0),
   '放置守卫 '+(s.wards||0)+'　排除守卫 '+(s.cleared||0),
   '技能　'+(h.skills||[]).map(sk=>sk.name).join(' / ')].join('\n')};
 }else if(kind==='spell'){let a=d.summoners[id];if(a)v={name:a.name,text:a.desc||a.description||'召唤师技能'}}
 else v=window.BattleReadout?.describe(id,kind);
 if(!v)return '';
 return '<aside class="sp-peek"><button class="sp-close" data-back aria-label="返回战绩">×</button><b>'+(v.icon?'<img src="'+esc(v.icon)+'" alt="">':'')+esc(v.name)+'</b><p>'+esc(v.text)+'</p></aside>'
}
function render(){
 let d=window.RiftArena?.panel?.();if(!d?.player||d.state==='lobby'){close();return}
 const session=window.RiftNet?.session?.(),camps=session?.camps||d.camps||[],me=d.player.team;
 const heroes=d.units.filter(u=>u.type==='hero'&&u.team<2&&!u.clone&&!u.isClone&&!u.dvaBomb&&!u.spiritOwner&&!u.tentacle&&!u.summoned);
 const peaks={};for(let k of ['damage','taken','heal','tower','wards','cleared','worth'])peaks[k]=Math.max(1,...heroes.map(u=>u.matchStats?.[k]||0));
 const teams=[me,1-me].map((team,i)=>{
  const own=heroes.filter(u=>u.team===team).sort((a,b)=>ranks.indexOf(a.role)-ranks.indexOf(b.role));
  const gold=own.reduce((sum,u)=>sum+worth(d,u),0);
  const towers=d.units.filter(u=>u.type==='tower'&&u.team!==team&&u.hp<=0).length;
  return {gold,towers,side:i?'red':'blue',score:'<section class="'+(i?'red':'blue')+'"><span>'+(i?'敌方':'我方')+' · 推塔 '+towers+'</span><strong>◉ '+kfmt(gold)+'</strong><b>'+(d.kills[team]||0)+'</b></section>',rows:own.map(u=>row(d,u,peaks)).join('')}
 });
 const diff=Math.round(teams[0].gold-teams[1].gold);
 const head='<div class="sp-topbar"><div class="sp-tabs">'+tabs.map((n,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'selected':'')+'">'+n+'</button>').join('')+'</div><small class="sp-guide">点头像、装备或符文查看详情</small><button class="sp-close" data-dismiss aria-label="关闭战绩">×</button></div>';
 const mid='<div class="sp-vs">'+teams[0].score+'<div class="sp-mid">'+mmss(Math.floor(d.time))+'<small>'+(diff>0?'领先 ':diff<0?'落后 ':'经济持平')+(diff?kfmt(Math.abs(diff)):'')+'</small></div>'+teams[1].score+'</div>';
 const body='<div class="sp-body">'+teams.map(t=>'<div class="sp-col '+t.side+'">'+t.rows+'</div>').join('')+'</div>';
 const hints=['经济含装备价值和余额','输出仅计对英雄伤害','点符文图标看说明','推塔包含水晶和抑制器'];
 if(window.GameModes?.isARAM()&&d.player){
  const pct=k=>{const v=Math.round(100*(GameModes.balance(d.player,k)-1));return (v>0?'+':'')+v+'%'};
  hints[0]='自身输出 '+pct('damage_dealt_multiplier')+' · 承伤 '+pct('damage_taken_multiplier')
 }
 const foot='<div class="sp-foot">'+camps.filter(c=>['void','dragon','colossus'].includes(c.kind)).map(c=>objective(d,c)).join('')+'<span class="sp-guide">'+hints[tab]+'</span></div>';
 const old=panel.querySelector('.sp-body')?.scrollTop||0;
 panel.innerHTML='<div class="sp-card">'+head+mid+body+foot+inspect(d,heroes)+'</div>';
 if(old)panel.querySelector('.sp-body').scrollTop=old
}
function open(){
 if(!window.RiftArena?.panel?.()?.player)return;
 tab=0;detail=null;panel.classList.remove('hidden');layout();render();clearInterval(timer);
 timer=setInterval(()=>{if(!detail&&!holding.size)render()},1000)
}
function layout(){
 const base=panel.parentElement.getBoundingClientRect(),pad=doc.getElementById('joystick')?.getBoundingClientRect();
 const inset=pad?.width?Math.ceil(pad.right-base.left)+5:0;
 const above=base.width-inset<355;
 panel.style.setProperty('--walk-offset',(above?0:inset)+'px');
 panel.style.setProperty('--free-bottom',(above&&pad?Math.max(0,Math.ceil(base.bottom-pad.top)+3):base.height>560?95:base.height>410?52:0)+'px')
}
window.addEventListener('resize',()=>{if(!panel.classList.contains('hidden'))layout()});
function close(){detail=null;holding.clear();panel.classList.add('hidden');clearInterval(timer);timer=null}
// 浏览器常常只为第一根手指合成 click。其他触点在抬起时单独完成短按，滑动和取消不选中。
const holding=new Set(),taps=new Map();
const clickTargets='#scoreBtn,.scoreboard,#scorePanel [data-inspect],#scorePanel button,#shopBtn,#shop button,#reservePanel button,#recallBtn,#effectToggle,#effectClose,#effectTabs button';
let handled=null;
doc.addEventListener('pointerdown',e=>{
 if(panel.contains(e.target))holding.add(e.pointerId);
 if(e.pointerType!=='touch')return;
 handled=null;
 if(e.isPrimary)return;
 const el=e.target.closest?.(clickTargets);
 if(el)taps.set(e.pointerId,{el,x:e.clientX,y:e.clientY})
},true);
function moved(e,t){return Math.hypot(e.clientX-t.x,e.clientY-t.y)>12}
doc.addEventListener('pointermove',e=>{
 const t=taps.get(e.pointerId);
 if(t&&moved(e,t))taps.delete(e.pointerId)
},true);
for(const event of ['pointerup','pointercancel'])doc.addEventListener(event,e=>{
 const t=taps.get(e.pointerId);
 holding.delete(e.pointerId);taps.delete(e.pointerId);
 if(event!=='pointerup'||!t||moved(e,t)||!t.el.isConnected||!t.el.contains(doc.elementFromPoint(e.clientX,e.clientY)))return;
 if(e.cancelable)e.preventDefault();
 handled={...t,at:performance.now()};t.el.click()
},true);
// 兼容仍会发出原生 click 的触控设备，防止重复开关或重复购买。
doc.addEventListener('click',e=>{
 if(e.isTrusted&&handled&&e.detail&&performance.now()-handled.at<420&&!moved(e,handled)){
  handled=null;e.stopImmediatePropagation();e.preventDefault()
 }
},true);
window.addEventListener('blur',()=>{holding.clear();taps.clear();handled=null});
panel.addEventListener('click',e=>{
 const t=e.target;
 if(t===panel||t.closest('[data-dismiss]')){close();return}
 if(detail){detail=null;render();return}
 const hit=t.closest('[data-inspect]'),b=t.closest('[data-tab]');
 if(b){tab=Number(b.dataset.tab);panel.querySelector('.sp-body').scrollTop=0}
 else if(hit)detail={kind:hit.dataset.inspect,id:hit.dataset.key};
 else return;
 render()
});
const toggle=()=>panel.classList.contains('hidden')?open():close();
btn.addEventListener('click',toggle);
doc.querySelector('.scoreboard')?.addEventListener('click',toggle);

doc.addEventListener('keydown',e=>{if(e.key==='Tab'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||'')){e.preventDefault();if(!e.repeat)toggle()}else if(e.key==='Escape'&&!panel.classList.contains('hidden')){if(detail){detail=null;render()}else close();e.stopImmediatePropagation()}},true);
window.ScoreboardV20={open,close,render};
})();
