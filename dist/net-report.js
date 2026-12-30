/* 对局记录：画面出错、画面停顿、收不到数据，都记在这里，打完可以一键复制发回来。单机和联机都用。
 * 只记英雄名、报错位置和时间，不记玩家名字、房间号和网络地址。不发到任何地方，只有玩家自己点复制才会带走。 */
(()=>{'use strict';
const now=()=>performance.now(),errs=new Map,stalls=[],secs=[],reacts=[];let last=0,cur=null,began=now(),bad=0;const KEEP=60,SLOW=100;
const game=()=>window.RiftNet?.game?.(),sess=()=>window.RiftNet?.session?.(),clock=()=>{const t=game()?.time||0;return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+Math.floor(t%1*10)};
const where=e=>String(e?.stack||'').split('\n').filter(s=>/\.js/.test(s)).slice(0,4).map(s=>s.trim().replace(/https?:\/\/[^\s)]*\//g,'').replace(/\?v=[\w.]+/g,'')).join(' < ');
/** 记一次出错。同一处只留一条，记次数。what：哪一段；u：正在画的单位 */
function error(what,e,u){bad++;const text=String(e?.message||e),key=what+'|'+(u?.hero||u?.type||'')+'|'+text;let r=errs.get(key);if(!r){if(errs.size>=30)return;errs.set(key,r={what,who:u?(u.hero||u.type)+(u.pendingCast?' 技能'+(u.pendingCast.i+1):''):'',text,at:clock(),where:where(e),n:0});console.error('['+what+'] '+(r.who||''),e)}r.n++;r.last=clock()}
/** 每帧画完调一次：stamp 是这一帧的时刻，up/dr 是推进和绘制各用了多少毫秒 */
function frame(stamp,up,dr){const S=sess(),g=game();if(!g||g.state!=='playing'){last=0;return}const t=now();
 if(!cur||t-cur.t0>=1000){if(cur){secs.push(cur);if(secs.length>1200)secs.shift()}cur={t0:t,n:0,gap:0,up:0,dr:0,top:0,hold:0,twin:0,gaps:[0,0,0,0,0],bad:0,slow:0}}
 cur.n++;cur.up+=up;cur.dr+=dr;cur.top=Math.max(cur.top,up+dr);cur.bad+=bad;bad=0;
 cur.rtt=window.RiftNet?.active?(window.RiftNet.rtt||0)*1000:0;if(last){const d=stamp-last;cur.gap=Math.max(cur.gap,d);if(d<4)cur.twin++;cur.gaps[d<10?0:d<14?1:d<20?2:d<30?3:4]++;if(d>=SLOW&&!document.hidden)stall('本机掉帧',d)}last=stamp;
 if(S?.started&&S.lastAt){const quiet=t-S.lastAt*1000;cur.hold=Math.max(cur.hold,quiet);if(quiet>250){if(!frame.wait)frame.wait={from:S.lastAt*1000};}else if(frame.wait){const D=window.RiftNet.direct;stall(!D?.active?'服务器没有画面':D.hosting?'本机对局线程停住':'房主没有画面',S.lastAt*1000-frame.wait.from);frame.wait=null}}}
/** 按下技能到画面有反应隔了多少毫秒 */
function react(ms){reacts.push(ms);if(reacts.length>300)reacts.shift()}
function stall(kind,ms){stalls.push({at:clock(),kind,ms:Math.round(ms)});if(stalls.length>KEEP)stalls.shift()}
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&game()?.state==='playing')stall('切到后台',0)});
const diag=()=>{try{return JSON.parse(document.querySelector('canvas[data-diagnostics]')?.dataset.diagnostics||'{}')}catch{return{}}};
const pick=(k,p)=>{const a=secs.map(s=>s[k]/(['up','dr'].includes(k)?s.n:1)).sort((x,y)=>x-y);return a.length?Math.round(a[Math.min(a.length-1,Math.floor(a.length*p))]*10)/10:0};
function text(){const g=game(),D=window.RiftNet?.direct,S=sess(),d=diag(),line=!window.RiftNet?.active?'单机':!D?.active?'服务器':D.hosting?'直连，我是房主':'直连，我不是房主',sum=k=>secs.reduce((n,s)=>n+s[k],0),by={};for(const s of stalls)(by[s.kind]??=[]).push(s);
 const out=['裂境战场 对局记录','版本 '+(/V\d+/.exec(document.getElementById('fpsStatus')?.parentElement?.textContent||'')||[''])[0]+' '+[...document.scripts].filter(s=>/net-client|renderer/.test(s.src)).map(s=>s.src.split('v=')[1]).join('/'),
  '设备 '+navigator.userAgent.replace(/Mozilla\/5\.0 |\(KHTML, like Gecko\) /g,'')+'，屏幕 '+innerWidth+'×'+innerHeight+' ×'+devicePixelRatio,
  '线路 '+line+(window.RiftNet?.rtt?'，来回 '+Math.round(window.RiftNet.rtt*1000)+' ms':'')+(S?'，缓冲 '+Math.round(S.delay*1000)+' ms':''),
  '英雄 '+(g?.player?.hero||'')+'，对局 '+clock()+'，记录 '+secs.length+' 秒',
  '帧数 中位 '+pick('n',.5)+'，最低 5% 的秒 '+pick('n',.05)+'；每帧推进 '+pick('up',.5)+' ms，绘制 '+pick('dr',.5)+' ms，最忙的帧 '+pick('top',.99)+' ms',
  '相邻两帧的间隔（毫秒） '+['<10','10-14','14-20','20-30','>30'].map((k,i)=>k+'：'+secs.reduce((n,s)=>n+s.gaps[i],0)).join('，'),
  '挨在一起的两帧 '+sum('twin')+' 次；最久没收到画面 '+Math.round(Math.max(0,...secs.map(s=>s.hold)))+' ms；出错的帧里共跳过 '+sum('bad')+' 处'];
{const at=(a,p)=>{a=[...a].sort((x,y)=>x-y);return Math.round(a[Math.floor((a.length-1)*p)])},net=secs.map(s=>s.rtt).filter(x=>x>0),way=window.RiftNet?.lobby?.way;
  if(reacts.length)out.push('按技能到有反应 中位 '+at(reacts,.5)+' ms，慢的 5% '+at(reacts,.95)+' ms（'+reacts.length+' 次）');if(net.length)out.push('网络来回 中位 '+at(net,.5)+' ms，慢的 5% '+at(net,.95)+' ms');if(way)out.push('建房时 '+way)}
 if(D?.hosting)out.push('房主计算 每秒 '+Math.round(D.cost)+' ms，最慢一步 '+Math.round(D.worst)+' ms');
 if(d.draw)out.push('画面 倍率 '+d.draw.pixelRatio+'，模型 '+d.draw.models+'，绘制次数 '+d.draw.calls);
 out.push('停顿 '+(stalls.length?Object.entries(by).map(([k,a])=>k+' '+a.length+' 次').join('，'):'没有'));for(const s of stalls.slice(-25))out.push('  '+s.at+' '+s.kind+(s.ms?' '+s.ms+' ms':''));
 out.push('出错 '+(errs.size?errs.size+' 种':'没有'));for(const r of errs.values())out.push('  '+r.at+(r.last!==r.at?'～'+r.last:'')+' ×'+r.n+' ['+r.what+'] '+r.who+' '+r.text+(r.where?'\n    '+r.where:''));
 return out.join('\n')}
async function copy(){const s=text();try{await navigator.clipboard.writeText(s);return true}catch{}
 // 有的浏览器不给用剪贴板：弹出文字框让人自己选
 const box=document.createElement('div');box.className='overlay';box.style.zIndex=60;box.innerHTML='<section class="panel small-panel"><p>长按下面的文字，全选后复制</p><textarea readonly style="width:100%;height:40vh;font:11px ui-monospace,monospace"></textarea><button class="primary">关闭</button></section>';const a=box.querySelector('textarea');a.value=s;box.querySelector('button').onclick=()=>box.remove();(document.getElementById('arena')||document.body).appendChild(box);a.focus();a.select();return false}
function reset(){errs.clear();stalls.length=secs.length=reacts.length=0;cur=null;last=0;bad=0;frame.wait=null}
window.addEventListener('error',e=>{if(e.error)error('页面',e.error)});
window.addEventListener('unhandledrejection',e=>{if(e.reason instanceof Error)error('页面',e.reason)});
window.RiftReport={error,frame,stall,react,text,copy,reset,get errors(){return [...errs.values()]},get stalls(){return stalls},get seconds(){return secs}};
// 复制按钮：暂停菜单、结算页
function button(){const b=document.createElement('button');b.type='button';b.textContent='复制对局记录';b.className='rift-report';b.onclick=async e=>{e.stopPropagation();const ok=await copy();if(ok){b.textContent='已复制，可以粘贴发出去';setTimeout(()=>{b.textContent='复制对局记录'},2500)}};return b}
window.RiftReport.button=button;const place=()=>{for(const id of ['pause','result'])document.querySelector('#'+id+' .panel')?.appendChild(button())};
// 这个脚本排在暂停菜单和结算页前面，要等页面读完才放得进去
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place,{once:true});else place()
})();
