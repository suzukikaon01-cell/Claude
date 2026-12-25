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
let ws=null,room=null,code=null,want=false,tries=0,timer=0,ping=0,pingAt=0,heard=0,game=null,sentHero=null,filter='';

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
 return'<div class="net-seat on '+(mine?'me ':'')+(p.online?'':'off')+'">'+face(p.hero)+'<span><b>'+esc(p.name)+(mine?'（你）':'')+'</b><small>'+label+' · '+(p.hero?esc(C.heroes[p.hero]?.name||p.hero):'随机英雄')+'</small></span><span class="tag">'+(p.online?(p.host?'房主':''):'掉线')+'</span></div>'}
function drawRoom(msg=''){if(!room)return drawHome(msg);const me=room.players.find(p=>p.pid===room.you),playing=room.phase==='playing',scroll=panel.scrollTop,taken=new Set(room.players.filter(p=>p.team===me?.team&&p.pid!==me.pid).map(p=>p.hero)),ranks=C.aiRanks||[];
 const opt=(sel,list)=>list.map(([k,s])=>'<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(s.name||s)+'</option>').join('');
 panel.innerHTML='<section class="panel"><div class="net-top"><h2>房间</h2><span class="net-code">'+esc(room.code)+'</span><button data-n="copy">复制邀请链接</button>'+(playing?'<b>对局进行中</b>':room.host?'<button class="net-main net-go" data-n="start">开始对局</button>':'<b>等房主开始</b>')+'<button class="net-x" data-n="leave">离开房间</button></div><p class="net-msg">'+esc(msg)+'</p>'
 +'<div class="net-row"><button data-n="mode" data-mode="SR" aria-pressed="'+(room.mode==='SR')+'" class="'+(room.mode==='SR'?'net-main':'')+'"'+(room.host?'':' disabled')+'>裂境峡谷</button><button data-n="mode" data-mode="ARAM" aria-pressed="'+(room.mode==='ARAM')+'" class="'+(room.mode==='ARAM'?'net-main':'')+'"'+(room.host?'':' disabled')+'>单路大乱斗</button><label>人机难度 <select id="netRank"'+(room.host?'':' disabled')+'>'+opt(room.difficulty,ranks)+'</select></label></div>'
 +'<div class="net-teams net-sec">'+[0,1].map(t=>'<div class="net-team t'+t+'"><h3>'+(t?'红队':'蓝队')+'</h3>'+ROLES.map((r,i)=>seat(t,r,i)).join('')+'</div>').join('')+'</div>'
 +'<div class="net-row net-sec"><label>D <select id="netD">'+opt(me?.summoners[0],SPELL())+'</select></label><label>F <select id="netF">'+opt(me?.summoners[1],SPELL())+'</select></label></div>'
 +'<div class="net-sec"><h3>选英雄</h3><p class="net-hint">不选就随机。同队不能重复。符文用你为这名英雄保存的那一页，没存过就用推荐页。</p><div class="net-heroes"><button data-n="hero" data-hero="" aria-pressed="'+!me?.hero+'"><span class="face"></span>随机</button>'+Object.entries(C.heroes).map(([k,h])=>'<button data-n="hero" data-hero="'+k+'" aria-pressed="'+(me?.hero===k)+'"'+(taken.has(k)?' disabled':'')+'>'+face(k)+esc(h.name)+'</button>').join('')+'</div></div></section>';panel.scrollTop=scroll}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b||b.disabled)return;const a=b.dataset.n;
 if(a==='close')hide();else if(a==='make'||a==='join'||a==='back'){const n=($('netName').value||'').trim().slice(0,12);put(localStorage,'riftNetName',n);const last=box(localStorage,'riftNetLast');if(a==='back'&&last?.id){id=last.id;put(sessionStorage,'riftNetId',id)}const c=a==='back'?last.code:($('netCode').value||'').replace(/\D/g,'');if(a==='join'&&c.length!==6){toast('请输入 6 位房间号');return}toast('正在连接…');connect(a==='make'?null:c)}
 else if(a==='leave')quit();else if(a==='copy'){const link=location.origin+location.pathname+'?room='+room.code;(navigator.clipboard?.writeText(link)||Promise.reject()).then(()=>toast('邀请链接已复制'),()=>prompt('复制这个链接发给朋友',link))}
 else if(a==='seat')say({k:'set',team:+b.dataset.team,role:b.dataset.role});else if(a==='mode')say({k:'mode',mode:b.dataset.mode});else if(a==='start'){b.disabled=true;toast('正在开局…');say({k:'start'})}
 else if(a==='hero')say({k:'set',hero:b.dataset.hero||null,runes:runes(b.dataset.hero)})});
panel.addEventListener('change',e=>{if(e.target.id==='netRank')say({k:'mode',difficulty:e.target.value});if(e.target.id==='netD'||e.target.id==='netF'){let d=$('netD').value,f=$('netF').value;if(d===f){const me=room.players.find(p=>p.pid===room.you);e.target.id==='netD'?f=me.summoners[0]:d=me.summoners[1]}say({k:'set',summoners:[d,f]})}});
const runes=h=>{try{return h?window.RunePages.lockFor(h):undefined}catch{return undefined}};

/* ---------- 连接 ---------- */
const say=o=>{if(ws?.readyState===1)ws.send(JSON.stringify(o))};
function connect(c){clearTimeout(timer);want=true;code=c;if(ws){ws.onclose=null;ws.close();ws=null}
 const q=new URLSearchParams({id,name:name()||'玩家',v:RULES(),p:PROTOCOL});if(c)q.set('code',c);const s=ws=new WebSocket(server.replace(/^http/,'ws')+'/play?'+q);heard=performance.now();
 s.onmessage=e=>{if(s!==ws)return;heard=performance.now();const d=e.data;if(d==='pong'){ping=heard-pingAt;Net.rtt=Net.rtt?Net.rtt*.7+ping*.0003:ping/1000;pingTag.textContent=Math.round(ping)+' ms';pingTag.style.color=ping<90?'#a7e4c4':ping<180?'#e2c389':'#ee8d8d';return}if(d.charCodeAt(2)===84&&d.startsWith('{"T"')){Net.receive(d);return}handle(JSON.parse(d))};
 s.onclose=()=>{if(s!==ws)return;ws=null;if(want)retry()}}
function retry(){tries++;if(tries>1||game)waiting('连接断开，正在重连…（第 '+tries+' 次）<br><small>这段时间你的英雄由人机接管</small>');if(tries>12){want=false;waiting('');leaveGame();room=null;drawHome('连不上服务器，请检查网络后再试');panel.classList.remove('hidden');return}timer=setTimeout(()=>code?connect(code):(want=false,waiting(''),drawHome('连不上服务器，请稍后再试')),Math.min(5000,400*tries))}
function waiting(html){wait.classList.toggle('hidden',!html);wait.innerHTML=html?'<div>'+html+'</div><button data-w="quit">放弃，回到大厅</button>':''}
wait.addEventListener('click',e=>{if(e.target.dataset.w==='quit'){waiting('');quit()}if(e.target.dataset.w==='stay')waiting('');if(e.target.dataset.w==='leave'){waiting('');quit()}});
function handle(m){
 if(m.k==='room'){tries=0;waiting('');const fresh=!room;room=m;code=m.code;label(true);put(localStorage,'riftNetLast',{code,id,at:Date.now()});if(m.phase==='lobby'&&!game||m.phase==='playing'&&!game){panel.classList.remove('hidden');drawRoom()}if(fresh&&params.get('room'))try{history.replaceState(null,'',location.pathname)}catch{}}
 else if(m.k==='start'){waiting('正在进入对局…');hide();game=m.info;Net.enter(m.info,{send:a=>{if(ws?.readyState===1)ws.send(JSON.stringify(a))}});pingTag.classList.remove('hidden')}
 else if(m.k==='stopped'){leaveGame();panel.classList.remove('hidden');drawRoom();toast(m.text)}
 else if(m.k==='notice')setTimeout(()=>toast(m.text),300);
 else if(m.k==='error'){if(m.fatal){want=false;waiting('');leaveGame();const again=m.again;room=null;if(again){connect(null);return}put(localStorage,'riftNetLast',null);panel.classList.remove('hidden');drawHome(m.text)}else{drawRoom(m.text)}}}
// 红方的画面转了 180 度，上单的路在屏幕下方、射手和辅助的路在上方，开局说一声
Net.onStart=()=>{label(true);waiting('');const me=room?.players.find(p=>p.pid===room.you),side=game?.team===1&&room?.mode==='SR'&&{top:'下',adc:'上',support:'上'}[me?.role];Net.game().toast(side?'联机对局开始 · 你的路在屏幕'+side+'方':'联机对局开始')};
Net.onMenu=()=>{if(!game)return;wait.classList.remove('hidden');wait.innerHTML='<div>联机对局不能暂停</div><button data-w="stay">继续打</button><button data-w="leave">离开对局（由人机接管）</button>'};
Net.onExit=()=>{leaveGame();if(ws&&room){panel.classList.remove('hidden');drawRoom()}};
function leaveGame(){if(!game)return;game=null;pingTag.classList.add('hidden');Net.leave();label(false)}
function quit(){want=false;clearTimeout(timer);say({k:'leave'});const s=ws;ws=null;s?.close();leaveGame();room=null;put(localStorage,'riftNetLast',null);drawHome();panel.classList.remove('hidden')}
// 心跳：量延迟；太久没有任何消息就当作断线，马上重连
let beat=0;setInterval(()=>{if(!ws)return;if(ws.readyState===1&&game&&performance.now()-beat>10000){beat=performance.now();ws.send('["k"]')}// 平台每收到一条消息才续上计算时间，挂机时也要发一声
 if(ws.readyState===1&&(game||performance.now()-pingAt>15000)){pingAt=performance.now();ws.send('ping')}if(game&&performance.now()-heard>6000){const s=ws;ws=null;s.onclose=null;s.close();retry()}},2000);
window.addEventListener('online',()=>{if(want&&!ws){clearTimeout(timer);connect(code)}});
Net.lobby={connect,open,say,quit,get room(){return room},get game(){return game},get ping(){return ping},get id(){return id}};
Net.onReady=()=>{C=window.GAME_CONFIG;if(params.get('online')==='1')open();if(params.get('room'))setTimeout(()=>{open();if(name()&&/^\d{6}$/.test(params.get('room')))connect(params.get('room'))},0)}
})();
