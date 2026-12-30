/* 联机对战 · 房间界面：建房、用房间码加入、选队伍和英雄、开局、掉线重连。对局本身在 net-client.js。 */
(()=>{'use strict';
const Net=window.RiftNet,cfg=window.RIFT_ONLINE||{};let C=null;if(!Net)return;// C：游戏配置，游戏脚本加载完才有
const local=['localhost','127.0.0.1'].includes(location.hostname),params=new URLSearchParams(location.search),server=(local&&params.get('server')||cfg.server||'').replace(/\/$/,'');
if(!server||!('WebSocket'in window)||!local&&location.protocol!=='rift:'&&!(cfg.hosts||[]).includes(location.hostname))return;// rift:// 是 iOS App
// 公开房间只接受发布站点的连接。本地试玩从显式按钮进入官网，开发联调通过 ?server= 指向本机服务。
if(local&&!params.get('server')&&cfg.site){
 const b=document.createElement('button');b.id='modeONLINE';b.textContent='联机对战 ↗';b.onclick=()=>window.open(cfg.site,'_blank','noopener');
 document.querySelector('.mode-picker')?.insertBefore(b,document.getElementById('modeTRAINING')||null);return;
}
// 网页的版本指纹：所有游戏脚本的名字和版本号，算法和服务器打包时一样（online/server/build.mjs）
const RULES=(()=>{let a=2166136261;for(const c of [...document.scripts].map(s=>s.getAttribute('src')).filter(n=>n&&/^[\w./-]+\.js(\?.*)?$/.test(n)&&!n.startsWith('net-')).join())a=Math.imul(a^c.charCodeAt(0),16777619);return(a>>>0).toString(16)});
const PROTOCOL=1,ROLES=['top','jungle','mid','adc','support'],ROLE={top:'上单',jungle:'打野',mid:'中单',adc:'AD',support:'辅助'},$=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const box=(area,key)=>{try{return JSON.parse(area.getItem(key)||'null')}catch{return null}},put=(area,key,v)=>{try{v===null?area.removeItem(key):area.setItem(key,JSON.stringify(v))}catch{}};
const newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
let id=box(sessionStorage,'riftNetId');if(!id){id=newId();put(sessionStorage,'riftNetId',id)}
const D=Net.direct;let ws=null,room=null,code=null,want=false,tries=0,timer=0,ping=0,pingAt=0,heard=0,game=null,sentHero=null,edge=0,starting=0,way='';const seen=new Map;// edge：到 Cloudflare 入口的往返；seen：每个人什么时候进的房间

/* ---------- 样式和骨架 ---------- */
const css=document.createElement('style');css.textContent=`
#netPanel{z-index:32}#netPanel .panel{width:min(980px,96vw);text-align:left}#netPanel h2{margin:0}.net-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px}.net-top .net-x{margin-left:auto}
.net-code{font:700 30px/1 ui-monospace,Menlo,monospace;letter-spacing:5px;color:#ffe0a0}.net-home{display:grid;gap:14px;max-width:420px}.net-home label{display:grid;gap:6px;color:#aac4d0}.net-home input{font:inherit;font-size:18px;padding:12px;border-radius:6px;border:1px solid #5f8b9c;background:#0f1f2a;color:#e8f3f7;width:100%}.net-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.net-row>*{min-height:44px}.net-row label{display:inline-flex;align-items:center;gap:6px}.net-row select{font:inherit;min-height:40px;padding:0 8px;border-radius:6px;background:#12242f;color:#e8f3f7;border:1px solid #5f8b9c}.net-main{background:#2f6376;border-color:#b3edff;font-weight:700}
.net-teams{display:grid;grid-template-columns:1fr 1fr;gap:12px}.net-team{border:1px solid #35566a;border-radius:10px;padding:10px;background:#0f1f2a}.net-team h3{margin:0 0 8px;font-size:15px}.net-team.t0 h3{color:#66c7ed}.net-team.t1 h3{color:#f07981}
.net-seat{display:flex;align-items:center;gap:9px;width:100%;min-height:50px;padding:5px 8px;margin-top:6px;border:1px dashed #40606f;border-radius:8px;background:#12242f;text-align:left}.net-seat.on{border-style:solid;border-color:#6f97a8}.net-seat.me{border-color:#ffe0a0;background:#1d3340}.net-seat .face{width:38px;height:38px;border-radius:50%;overflow:hidden;flex:none;background:#0a161e;display:grid;place-items:center;color:#5f7f8e}.net-seat .face>*{width:100%!important;height:100%!important;object-fit:cover}.net-seat b{display:block}.net-seat small{color:#93b0bd}.net-seat .tag{margin-left:auto;font-size:11px;color:#ffe0a0}.net-seat.off{opacity:.55}
.net-heroes{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:7px;margin-top:8px}.net-heroes button{padding:4px 2px 6px;border-radius:8px;display:grid;justify-items:center;gap:3px;font-size:11px;line-height:1.2;min-height:76px}.net-heroes .face{width:46px;height:46px;border-radius:8px;overflow:hidden;background:#0a161e}.net-heroes .face>*{width:100%!important;height:100%!important;object-fit:cover}.net-heroes button[aria-pressed=true]{border-color:#ffe0a0;background:#3a4a3f}.net-heroes button:disabled{opacity:.35}
.net-sec{margin-top:14px}.net-sec>h3{font-size:14px;margin:0 0 4px;color:#d6bb87}.net-go{min-height:48px;padding:0 26px;font-size:16px}#netPanel .net-msg{margin:0 0 8px}.net-msg{color:#ffcf80;min-height:18px}.net-hint{color:#93b0bd;font-size:12px;margin:4px 0}
#netPing{position:absolute;right:8px;top:4px;z-index:9;font:11px/1.4 ui-monospace,Menlo,monospace;color:#a7e4c4;pointer-events:none;text-shadow:0 1px 2px #000}#netWait{position:absolute;inset:0;z-index:33;display:grid;place-content:center;justify-items:center;gap:14px;background:#050b12cc;font-size:18px;text-align:center;padding:20px}#netWait.hidden,#netPing.hidden{display:none}
.mode-picker #modeONLINE{border-color:#ffe0a0;color:#ffe9c0}@media(max-width:650px){.net-teams{gap:7px}.net-team{padding:7px}.net-seat{padding:4px 5px;gap:6px}.net-seat .face{width:32px;height:32px}.net-code{font-size:24px}}`;document.head.appendChild(css);
const host=$('arena')||$('lobby').parentElement,make=(tag,id,cls)=>{const e=document.createElement(tag);e.id=id;e.className=cls||'';host.appendChild(e);return e};
const panel=make('div','netPanel','overlay hidden'),wait=make('div','netWait','hidden'),pingTag=make('div','netPing','hidden');
{const b=document.createElement('button');b.id='modeONLINE';b.textContent='联机对战';b.onclick=()=>{open()};document.querySelector('.mode-picker')?.insertBefore(b,$('modeTRAINING')||null)}
const hide=()=>{label(false);panel.classList.add('hidden')}, toast=t=>{Net.game()?.toast(t);const m=panel.querySelector('.net-msg');if(m)m.textContent=t};
const name=()=>box(localStorage,'riftNetName')||'';

/* ---------- 界面 ---------- */
function label(active){
 const title=$('matchKind');if(title)title.textContent=active?'联机对战':'人机对战';
 if(active&&game&&$('difficultyTag'))$('difficultyTag').textContent='联机 · '+(room?.players.filter(p=>p.online).length||1)+' 人';
}
function open(){label(true);panel.classList.remove('hidden');room?drawRoom():drawHome()}
function drawHome(msg=''){const last=box(localStorage,'riftNetLast'),back=last&&Date.now()-last.at<90*60000?last:null;
 panel.innerHTML='<section class="panel"><div class="net-top"><h2>联机对战</h2><button class="net-x" data-n="close" aria-label="关闭">×</button></div><div class="net-home"><label>你的名字<input id="netName" maxlength="12" autocomplete="off" placeholder="队友会看到" value="'+esc(name())+'"></label><button class="net-main" data-n="make">创建房间</button><label>房间号<input id="netCode" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="6 位数字" value="'+esc(params.get('room')||'')+'"></label><button data-n="join">加入房间</button>'+(back?'<button data-n="back">回到房间 '+esc(back.code)+'</button>':'')+'<p class="net-msg">'+esc(msg)+'</p><p class="net-hint">最多 10 个人，空位由人机补上。中途离开的人由人机接管，回来可以继续。</p></div></section>'}
const SPELL=()=>Object.entries(SUMMONER_CONFIG).filter(([k])=>room.mode==='ARAM'?!['teleport','smite'].includes(k):!['mark','clarity'].includes(k));
const face=h=>h&&C.heroes[h]?'<span class="face">'+(Net.game()?.portrait(h)||'')+'</span>':'<span class="face">?</span>';
function seat(team,role,i){const p=room.players.find(p=>p.team===team&&p.role===role),mine=p?.pid===room.you,label=room.mode==='ARAM'?(i+1)+' 号位':ROLE[role];
 if(!p)return'<button class="net-seat" data-n="seat" data-team="'+team+'" data-role="'+role+'"><span class="face">＋</span><span><b>人机</b><small>'+label+' · 点击坐这里</small></span></button>';
 return'<div class="net-seat on '+(mine?'me ':'')+(p.online?'':'off')+'">'+face(p.hero)+'<span><b>'+esc(p.name)+(mine?'（你）':'')+'</b><small>'+label+' · '+(p.hero?esc(C.heroes[p.hero]?.name||p.hero):'随机英雄')+'</small><small class="net-link" data-pid="'+p.pid+'">'+linkText(p)+'</small></span><span class="tag">'+(p.online?(p.host?'房主':''):'掉线')+'</span></div>'}
/** 直连状态。房主看得到每个人的，其他人只看得到自己的 */
function linkText(p){if(!D?.supported||!p.online||p.host||!(room.host||p.pid===room.you))return'';const s=D.state(p.pid);return s.open?'直连'+(s.rtt?' '+Math.round(s.rtt)+' ms':''):Date.now()-(seen.get(p.pid)||0)<12000?'正在试直连…':'连不上房主，会走服务器'}
function routeText(){const a=[];if(edge)a.push('你到 Cloudflare 入口'+(room.via?'（'+esc(room.via)+'）':'')+' '+Math.round(edge)+' ms');if(ping)a.push('到房间'+(room.where?'（'+esc(room.where)+'）':'')+' '+Math.round(ping)+' ms');const me=room.players.find(p=>p.pid===room.you);if(me&&!me.host&&D?.supported){const s=D.state(me.pid);if(s.open&&s.rtt)a.push('直连房主 '+Math.round(s.rtt)+' ms')}return way=a.join(' · ')}
function refreshLinks(){if(!room||panel.classList.contains('hidden'))return;for(const e of panel.querySelectorAll('.net-link')){const p=room.players.find(p=>p.pid===+e.dataset.pid);if(p)e.textContent=linkText(p)}const r=$('netRoute');if(r)r.textContent=routeText()}
const lineMode=()=>box(localStorage,'riftNetLine')==='server'?'server':'auto';
function drawRoom(msg=''){if(!room)return drawHome(msg);const me=room.players.find(p=>p.pid===room.you),playing=room.phase==='playing',scroll=panel.scrollTop,taken=new Set(room.players.filter(p=>p.team===me?.team&&p.pid!==me.pid).map(p=>p.hero)),ranks=C.aiRanks||[];
 const opt=(sel,list)=>list.map(([k,s])=>'<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(s.name||s)+'</option>').join('');
 panel.innerHTML='<section class="panel"><div class="net-top"><h2>房间</h2><span class="net-code">'+esc(room.code)+'</span><button data-n="copy">复制邀请链接</button>'+(playing?'<b>对局进行中</b>':room.host?'<button class="net-main net-go" data-n="start">开始对局</button>':'<b>等房主开始</b>')+'<button class="net-x" data-n="leave">离开房间</button></div><p class="net-msg">'+esc(msg)+'</p>'
 +'<div class="net-row"><button data-n="mode" data-mode="SR" aria-pressed="'+(room.mode==='SR')+'" class="'+(room.mode==='SR'?'net-main':'')+'"'+(room.host?'':' disabled')+'>裂境峡谷</button><button data-n="mode" data-mode="ARAM" aria-pressed="'+(room.mode==='ARAM')+'" class="'+(room.mode==='ARAM'?'net-main':'')+'"'+(room.host?'':' disabled')+'>单路大乱斗</button><label>人机难度 <select id="netRank"'+(room.host?'':' disabled')+'>'+opt(room.difficulty,ranks)+'</select></label>'+(room.host&&D?.supported?'<label>线路 <select id="netLine">'+opt(lineMode(),[['auto','优先直连'],['server','只用服务器']])+'</select></label>':'')+'</div><p class="net-hint" id="netRoute">'+routeText()+'</p>'+(room.host&&lineMode()==='auto'&&D?.supported?'<p class="net-hint">直连时对局在你这台设备上算：打的时候别切到后台或锁屏，不然全场会停住等你；你离开本局就结束。直连的玩家之间能看到彼此的网络地址。</p>':'')
 +'<div class="net-teams net-sec">'+[0,1].map(t=>'<div class="net-team t'+t+'"><h3>'+(t?'红队':'蓝队')+'</h3>'+ROLES.map((r,i)=>seat(t,r,i)).join('')+'</div>').join('')+'</div>'
 +'<div class="net-row net-sec"><label>D <select id="netD">'+opt(me?.summoners[0],SPELL())+'</select></label><label>F <select id="netF">'+opt(me?.summoners[1],SPELL())+'</select></label></div>'
 +'<div class="net-sec"><h3>选英雄</h3><p class="net-hint">不选就随机。同队不能重复。符文用你为这名英雄保存的那一页，没存过就用推荐页。</p><div class="net-heroes"><button data-n="hero" data-hero="" aria-pressed="'+!me?.hero+'"><span class="face"></span>随机</button>'+Object.entries(C.heroes).map(([k,h])=>'<button data-n="hero" data-hero="'+k+'" aria-pressed="'+(me?.hero===k)+'"'+(taken.has(k)?' disabled':'')+'>'+face(k)+esc(h.name)+'</button>').join('')+'</div></div></section>';panel.scrollTop=scroll}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b||b.disabled)return;const a=b.dataset.n;
 if(a==='close')hide();else if(a==='make'||a==='join'||a==='back'){const n=($('netName').value||'').trim().slice(0,12);put(localStorage,'riftNetName',n);const last=box(localStorage,'riftNetLast');if(a==='back'&&last?.id){id=last.id;put(sessionStorage,'riftNetId',id)}const c=a==='back'?last.code:($('netCode').value||'').replace(/\D/g,'');if(a==='join'&&c.length!==6){toast('请输入 6 位房间号');return}toast('正在连接…');connect(a==='make'?null:c)}
 else if(a==='leave')quit();else if(a==='copy'){const link=location.origin+location.pathname+'?room='+room.code;(navigator.clipboard?.writeText(link)||Promise.reject()).then(()=>toast('邀请链接已复制'),()=>prompt('复制这个链接发给朋友',link))}
 else if(a==='seat')say({k:'set',team:+b.dataset.team,role:b.dataset.role});else if(a==='mode')say({k:'mode',mode:b.dataset.mode});else if(a==='start'){b.disabled=true;startMatch()}
 else if(a==='hero')say({k:'set',hero:b.dataset.hero||null,runes:runes(b.dataset.hero)})});
panel.addEventListener('change',e=>{if(e.target.id==='netLine'){put(localStorage,'riftNetLine',e.target.value);drawRoom()}if(e.target.id==='netRank')say({k:'mode',difficulty:e.target.value});if(e.target.id==='netD'||e.target.id==='netF'){let d=$('netD').value,f=$('netF').value;if(d===f){const me=room.players.find(p=>p.pid===room.you);e.target.id==='netD'?f=me.summoners[0]:d=me.summoners[1]}say({k:'set',summoners:[d,f]})}});
const runes=h=>{try{return h?window.RunePages.lockFor(h):undefined}catch{return undefined}};

/* 开局走哪条线：所有人都直连上了房主就直连；有人连不上，全房间改走服务器。刚进来的人最多等 8 秒 */
function startMatch(){clearTimeout(starting);if(!room?.host||game||room.phase!=='lobby')return;const others=room.players.filter(p=>p.online&&!p.host),missing=others.filter(p=>!D?.state(p.pid).open);
 if(lineMode()==='auto'&&D&&!D.broken){if(D.ready&&!missing.length){toast('正在开局（直连）…');say({k:'direct'});return}
  const since=Math.min(...missing.map(p=>Date.now()-(seen.get(p.pid)||0)),Date.now()-(seen.get(room.you)||0));if(since<8000){toast(missing.length?'正在试直连：'+missing.map(p=>p.name).join('、')+'…':'正在准备直连…');starting=setTimeout(startMatch,300);return}
  toast(missing.length?missing.map(p=>p.name).join('、')+' 直连不上，这局走服务器…':'正在开局（服务器）…')}else toast('正在开局（服务器）…');say({k:'start'})}
/** 到入口的往返：单独量，和“到房间”对比就知道慢在哪段。只在进房间时量几次 */
async function measureEdge(){let best=0;for(let i=0;i<4;i++){const t=performance.now();try{const r=await fetch(server.replace(/^ws/,'http')+'/ping',{cache:'no-store'});if(r.status!==204)return}catch{return}const d=performance.now()-t;best=best?Math.min(best,d):d}edge=best;refreshLinks()}

/* ---------- 连接 ---------- */
const say=o=>{if(ws?.readyState===1)ws.send(JSON.stringify(o))};
function connect(c){clearTimeout(timer);want=true;code=c;if(ws){ws.onclose=null;ws.close();ws=null}
 const q=new URLSearchParams({id,name:name()||'玩家',v:RULES(),p:PROTOCOL});if(c)q.set('code',c);const s=ws=new WebSocket(server.replace(/^http/,'ws')+'/play?'+q);heard=performance.now();
 s.onmessage=e=>{if(s!==ws)return;heard=performance.now();const d=e.data;if(d==='pong'){ping=heard-pingAt;if(!D?.active){Net.rtt=Net.rtt?Net.rtt*.7+ping*.0003:ping/1000;showPing('服务器 ',ping)}refreshLinks();return}if(d.charCodeAt(2)===84&&d.startsWith('{"T"')){if(!D?.active)Net.receive(d);return}handle(JSON.parse(d))};
 s.onclose=()=>{if(s!==ws)return;ws=null;if(want)retry()}}
function showPing(line,ms){pingTag.textContent=line+Math.round(ms)+' ms';pingTag.style.color=ms<90?'#a7e4c4':ms<180?'#e2c389':'#ee8d8d'}
function retry(){tries++;if(D?.active){clearTimeout(timer);timer=setTimeout(()=>connect(code),Math.min(5000,400*tries));return}// 直连对局不靠房间服务器，悄悄重连就行
 if(tries>1||game)waiting('连接断开，正在重连…（第 '+tries+' 次）<br><small>这段时间你的英雄由人机接管</small>');if(tries>12){want=false;waiting('');leaveGame();room=null;D?.room(null);drawHome('连不上服务器，请检查网络后再试');panel.classList.remove('hidden');return}timer=setTimeout(()=>code?connect(code):(want=false,waiting(''),drawHome('连不上服务器，请稍后再试')),Math.min(5000,400*tries))}
function waiting(html){wait.classList.toggle('hidden',!html);wait.innerHTML=html?'<div>'+html+'</div><button data-w="quit">放弃，回到大厅</button>':''}
wait.addEventListener('click',e=>{if(e.target.dataset.w==='quit'){waiting('');quit()}if(e.target.dataset.w==='stay')waiting('');if(e.target.dataset.w==='leave'){waiting('');quit()}});
function handle(m){
 if(m.k==='room'){tries=0;if(!D?.active)waiting('');const fresh=!room;room=m;code=m.code;for(const p of m.players)if(p.online){if(!seen.has(p.pid))seen.set(p.pid,Date.now())}else seen.delete(p.pid);if(fresh)measureEdge();D?.room(m);
  if(m.phase==='playing'&&m.direct&&m.host&&!D?.hosting&&!game){say({k:'over',text:'房主刷新了页面，上一局没能保留下来。'});return}// 房主的对局在内存里，刷新就没了
  if(m.phase==='lobby'&&D?.active&&!D.hosting)Net.session()?.ended?D.stop():endDirect();label(true);put(localStorage,'riftNetLast',{code,id,at:Date.now()});if(m.phase==='lobby'&&!game||m.phase==='playing'&&!game){panel.classList.remove('hidden');drawRoom()}if(fresh&&params.get('room'))try{history.replaceState(null,'',location.pathname)}catch{}}
 else if(m.k==='sig')D?.signal(m);
 else if(m.k==='host'){if(!D?.host(m.setup))say({k:'over',text:'直连没有准备好，请再开一次。'})}
 else if(m.k==='start')enter(m.info,a=>{if(ws?.readyState===1)ws.send(JSON.stringify(a))});
 else if(m.k==='stopped'){D?.stop();waiting('');leaveGame();panel.classList.remove('hidden');drawRoom();toast(m.text)}
 else if(m.k==='notice')setTimeout(()=>toast(m.text),300);
 else if(m.k==='error'){if(m.fatal){want=false;waiting('');D?.stop();leaveGame();const again=m.again;room=null;D?.room(null);if(again){connect(null);return}put(localStorage,'riftNetLast',null);panel.classList.remove('hidden');drawHome(m.text)}else{drawRoom(m.text)}}}
function enter(info,send){if(game)leaveGame(true);waiting('正在进入对局…');hide();game=info;Net.rtt=0;Net.enter(info,{send});pingTag.textContent='';pingTag.classList.remove('hidden')}
/* ---------- 直连对局 ---------- */
let quiet=false;// 房主那边没画面时的提示正显示着
function endDirect(){D.stop();quiet=false;waiting('');leaveGame()}
D?.init({say,rules:RULES,start:info=>enter(info,a=>D.send(a)),text:t=>{Net.lastText=performance.now();if(quiet){quiet=false;waiting('')}Net.receive(t)},motion:t=>Net.receiveMotion(t),change:()=>refreshLinks(),away:gone=>{quiet=gone;waiting(gone?'房主切到了后台，对局先停着，等他回来接着打':'')},
 ended:ok=>{say({k:'over',ended:ok});D.stop()},failed:text=>{say({k:'over',text});endDirect()}});
setInterval(()=>{if(!D?.active||!game||Net.session()?.ended)return;if(D.hosting){pingTag.textContent='房主'+(D.cost?' · 每秒算 '+Math.round(D.cost)+' ms，最慢一步 '+Math.round(D.worst)+' ms':'');pingTag.style.color=D.cost<500?'#a7e4c4':D.cost<800?'#e2c389':'#ee8d8d';return}
 Net.rtt=D.rtt;if(D.open)showPing('直连 ',D.rtt*1000);const gone=performance.now()-(Net.lastText||0);if(gone>2500&&!quiet){quiet=true;waiting('暂时收不到房主的画面，正在重连…<br><small>房主可能切到了后台，或者网络断了</small>')}},500);
// 红方的画面转了 180 度，上单的路在屏幕下方、射手和辅助的路在上方，开局说一声
Net.onStart=()=>{label(true);waiting('');const me=room?.players.find(p=>p.pid===room.you),side=game?.team===1&&room?.mode==='SR'&&{top:'下',adc:'上',support:'上'}[me?.role];Net.game().toast(side?'联机对局开始 · 你的路在屏幕'+side+'方':'联机对局开始')};
Net.onMenu=()=>{if(!game)return;wait.classList.remove('hidden');const solo=D?.hosting;wait.innerHTML='<div>联机对局不能暂停'+(solo?'<br><small>对局在你这台设备上算，你离开就会结束</small>':'')+'</div><button data-w="stay">继续打</button><button data-w="leave">'+(solo?'离开并结束本局':'离开对局（由人机接管）')+'</button>';const copy=window.RiftReport?.button();if(copy)wait.append(copy)};
Net.onExit=()=>{leaveGame();if(ws&&room){panel.classList.remove('hidden');drawRoom()}};
function leaveGame(silent){if(!game)return;game=null;pingTag.classList.add('hidden');Net.leave(silent);label(false)}
function quit(){want=false;clearTimeout(starting);D?.stop();seen.clear();clearTimeout(timer);say({k:'leave'});const s=ws;ws=null;s?.close();leaveGame();room=null;D?.room(null);edge=ping=0;put(localStorage,'riftNetLast',null);drawHome();panel.classList.remove('hidden')}
// 心跳：量延迟；太久没有任何消息就当作断线，马上重连
let beat=0;setInterval(()=>{if(!ws)return;if(ws.readyState===1&&game&&performance.now()-beat>10000&&!D?.active){beat=performance.now();ws.send('["k"]')}// 平台每收到一条消息才续上计算时间，挂机时也要发一声
 if(ws.readyState===1&&(game&&!D?.active||performance.now()-pingAt>(room&&!panel.classList.contains('hidden')&&!ping?0:15000))){pingAt=performance.now();ws.send('ping')}if(game&&performance.now()-heard>(D?.active?40000:6000)){const s=ws;ws=null;s.onclose=null;s.close();retry()}},2000);
window.addEventListener('online',()=>{if(want&&!ws){clearTimeout(timer);connect(code)}});
Net.lobby={connect,open,say,quit,get room(){return room},get game(){return game},get ping(){return ping},get way(){return way},get id(){return id}};
Net.onReady=()=>{C=window.GAME_CONFIG;if(params.get('online')==='1')open();if(params.get('room'))setTimeout(()=>{open();if(name()&&/^\d{6}$/.test(params.get('room')))connect(params.get('room'))},0)}
})();
