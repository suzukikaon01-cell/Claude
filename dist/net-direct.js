/* 联机对战 · 玩家直连（WebRTC）。整局由房主浏览器的后台线程 net-host.js 计算，玩家和房主之间直接收发，不绕服务器。
 * 房间服务器只负责候场和替两边递连接信息。连不通时 net-lobby.js 会退回原来的服务器对局。
 * 约定：由其他玩家向房主发起连接；数据通道保证顺序、不丢，长消息切段。
 * 另有一条 fast 通道不保证送达：位置和摇杆各多发一份。丢包时不用排队等重传，画面和走路不会停；丢了的内容由保证送达的那条补上。 */
(()=>{'use strict';
const Net=window.RiftNet;if(!Net)return;
const ICE=[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun.l.google.com:19302'}],PIECE=15000,MAX=4e6,DIAL_WAIT=9000,TRIES=4;
const supported='RTCPeerConnection'in window&&'Worker'in window;
let say=()=>{},on={},room=null,isHost=false,hostPid=null,active=false;// active：正在打直连的对局
const now=()=>performance.now();

/* ---------- 一条连接 ---------- */
function link(pid,tag){const pc=new RTCPeerConnection({iceServers:ICE}),l={pid,tag,pc,dc:null,fast:null,joyN:0,open:false,dead:false,rtt:0,born:now(),heard:now(),buf:'',early:[],n:0,rateAt:0};
 pc.onicecandidate=e=>{if(e.candidate&&!l.dead)say({k:'sig',to:pid,d:{tag,c:e.candidate.toJSON()}})};
 pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))drop(l)};return l}
function wireFast(l,dc){l.fast=dc;dc.onmessage=e=>{const s=e.data;if(l.dead||!l.open||typeof s!=='string'||s.length>4000)return;l.heard=now();if(isHost){if(s.length<200)received(l,s)}else if(active&&s.startsWith('~{"T"')&&!s.includes('<'))on.motion?.(s.slice(1))}}
function quick(l,text){const d=l?.fast;if(d?.readyState==='open'&&d.bufferedAmount<20000)try{d.send(text)}catch{}}
function wire(l,dc){if(dc.label==='fast'){wireFast(l,dc);return}l.dc=dc;dc.onopen=()=>{if(l.dead)return;l.open=true;l.heard=now();opened(l)};dc.onclose=()=>drop(l);
 dc.onmessage=e=>{if(l.dead||typeof e.data!=='string')return;l.heard=now();const more=e.data[0]==='+';l.buf+=e.data.slice(1);if(l.buf.length>MAX){drop(l);return}if(more)return;const text=l.buf;l.buf='';received(l,text)}}
function put(l,text){if(!l?.open||l.dc.readyState!=='open')return;try{if(l.dc.bufferedAmount>2e6){drop(l);return}let i=0;for(;text.length-i>PIECE;i+=PIECE)l.dc.send('+'+text.slice(i,i+PIECE));l.dc.send('.'+text.slice(i))}catch{drop(l)}}
function drop(l){if(!l||l.dead)return;l.dead=true;const was=l.open;l.open=false;try{l.pc.close()}catch{}
 if(isHost){if(peers.get(l.pid)===l)peers.delete(l.pid);if(was&&engine&&active)engine.postMessage({k:'drop',id:String(l.pid)})}else if(up===l){up=null;if(was)tries=0;redialAt=now()+Math.min(4000,500*++tries)}
 on.change?.()}
async function answer(l,d){// 收到对方的连接信息；候选地址可能比描述先到
 try{if(d.sdp){await l.pc.setRemoteDescription(d.sdp);if(d.sdp.type==='offer'){await l.pc.setLocalDescription(await l.pc.createAnswer());say({k:'sig',to:l.pid,d:{tag:l.tag,sdp:{type:l.pc.localDescription.type,sdp:l.pc.localDescription.sdp}}})}for(const c of l.early.splice(0))await l.pc.addIceCandidate(c)}
  else if(d.c){if(l.pc.remoteDescription)await l.pc.addIceCandidate(d.c);else if(l.early.length<60)l.early.push(d.c)}}catch(e){console.warn('[net] 直连信息无效',e)}}

/* ---------- 其他玩家：连房主 ---------- */
let up=null,tries=0,redialAt=0;
async function dial(){const l=up=link(hostPid,Math.random().toString(36).slice(2,10));wire(l,l.pc.createDataChannel('game'));wire(l,l.pc.createDataChannel('fast',{ordered:false,maxRetransmits:0}));
 try{await l.pc.setLocalDescription(await l.pc.createOffer());say({k:'sig',to:hostPid,d:{tag:l.tag,sdp:{type:l.pc.localDescription.type,sdp:l.pc.localDescription.sdp}}})}catch(e){console.warn('[net] 直连发起失败',e);drop(l)}}

/* ---------- 房主：收连接、跑对局 ---------- */
const peers=new Map;let engine=null,ready=false,loading=false,broken=false;
/** 后台线程一定要和网页是同一版规则，不然不用它 */
async function load(){if(loading||ready||broken)return;loading=true;try{const r=await fetch('net-host.js',{cache:'no-cache'});if(!r.ok)throw Error(r.status);const url=URL.createObjectURL(new Blob([await r.text()],{type:'text/javascript'})),w=new Worker(url);
  w.onerror=e=>{console.error('[net] 房主程序出错',e.message);if(!ready)broken=true;w.terminate();if(engine===w)engine=null;ready=false;if(active)on.failed?.('房主那边的程序出错，本局已中断。');on.change?.()};
  w.onmessage=({data:m})=>{if(m.k==='ready'){URL.revokeObjectURL(url);if(m.rules!==on.rules()){console.warn('[net] net-host.js 和网页不是同一版，直连先不用');broken=true;w.terminate();return}engine=w;ready=true;on.change?.()}else if(engine===w)fromEngine(m)};
 }catch(e){console.warn('[net] 房主程序没有下载成功',e);setTimeout(()=>{loading=false},5000);return}loading=false}
function fromEngine(m){if(m.k==='out'){for(const [id,text,packs]of m.out){if(id===String(room?.you)){on.text(text);continue}const l=peers.get(+id);if(packs)for(const p of packs)quick(l,p);put(l,text)}}
 else if(m.k==='start')m.id===String(room?.you)?on.start(m.info):put(peers.get(+m.id),JSON.stringify({k:'start',info:m.info}));
 else if(m.k==='cost'){Direct.cost=m.ms;Direct.worst=m.worst}
 else if(m.k==='ended')on.ended?.(m.ended);else if(m.k==='failed')on.failed?.('对局出错，本局已中断。')}

function opened(l){if(isHost){if(active&&engine)engine.postMessage({k:'join',id:String(l.pid)})}else{tries=0;beat(true)}on.change?.()}
function received(l,text){
 if(text==='ping'){put(l,'pong');return}if(text==='pong'){const r=now()-l.pingAt;l.rtt=l.rtt?l.rtt*.6+r*.4:r;put(l,JSON.stringify({k:'rtt',ms:Math.round(l.rtt)}));on.change?.(true);return}
 if(isHost){if(text.length>2000)return;let m;try{m=JSON.parse(text)}catch{return}
  if(Array.isArray(m)){if(m[0]==='j'&&m.length>3){if(!(m[3]>l.joyN))return;l.joyN=+m[3]||0}const t=now();if(t-l.rateAt>1000){l.rateAt=t;l.n=0}if(++l.n<=60&&active)engine?.postMessage({k:'in',id:String(l.pid),m});return}
  if(m?.k==='rtt'){l.rtt=Math.max(0,Math.min(9999,+m.ms||0));on.change?.(true)}return}
 // 画面数据由房主的网页发来，不像服务器那样可信：里面不该有网页标签，有就换掉
 if(text.includes('<')||text.includes('\\"'))text=text.replaceAll('<','＜').replaceAll('\\"','”');
 if(text.startsWith('{"T"')){if(active)on.text(text);return}
 let m;try{m=JSON.parse(text)}catch{return}if(m.k==='away'){on.away?.(!!m.on);return}if(m.k==='start'&&m.info&&['SR','ARAM'].includes(m.info.mode)){active=true;on.start(m.info)}}

let beatAt=0;function beat(force){const t=now();if(!force&&t-beatAt<1000)return;beatAt=t;if(up?.open){up.pingAt=t;put(up,'ping')}}
setInterval(()=>{if(!room||!supported)return;const t=now();
 if(isHost){for(const l of peers.values())if(l.open?t-l.heard>15000:t-l.born>20000)drop(l);return}
 if(up){if(up.open){beat();if(t-up.heard>8000)drop(up)}else if(t-up.born>DIAL_WAIT)drop(up)}
 else if(hostPid&&t>=redialAt&&(active||tries<TRIES))dial()},250);
// 房主切到后台或锁屏：浏览器会停住整局。先告诉大家，回来再接着打；打的时候尽量不让屏幕自己变暗
let lock=null;const awake=()=>{if(active&&isHost&&!document.hidden&&!lock)navigator.wakeLock?.request('screen').then(l=>{lock=l;l.onrelease=()=>{lock=null}},()=>{})};
document.addEventListener('visibilitychange',()=>{if(active&&isHost){for(const l of peers.values())put(l,JSON.stringify({k:'away',on:document.hidden}));awake()}
 if(!document.hidden&&!isHost){redialAt=0;if(up&&!up.open)drop(up)}});

function reset(){for(const l of [...peers.values()])drop(l);peers.clear();if(up){const l=up;up=null;drop(l)}tries=0;redialAt=0}
const Direct=Net.direct={supported,
 init(o){say=o.say;on=o},
 /** 房间有变化：换了房主就重连；有别人在、自己是房主就先把对局程序下载好 */
 room(r){const me=r?.players.find(p=>p.pid===r.you),h=r?.players.find(p=>p.host),host=!!r?.host;if(!r||!me){if(room){reset();room=null;hostPid=null;isHost=false}return}
  const first=!room;room=r;if(!supported)return;if(first||host!==isHost||!host&&hostPid!==h?.pid){reset();isHost=host;hostPid=host?null:h?.pid??null}
  if(host){load();for(const l of [...peers.values()])if(!r.players.some(p=>p.pid===l.pid))drop(l)}},
 signal(m){const d=m.d;if(!room||!supported||!d||typeof d.tag!=='string')return;if(isHost){let l=peers.get(m.from);if(d.sdp?.type==='offer'&&l?.tag!==d.tag){if(l)drop(l);if(peers.size>=9)return;l=link(m.from,d.tag);l.pc.ondatachannel=e=>wire(l,e.channel);peers.set(m.from,l)}if(l?.tag===d.tag)answer(l,d)}else if(up&&m.from===hostPid&&d.tag===up.tag)answer(up,d)},
 /** 房主：服务器给了名单，开打 */
 host(setup){if(!engine)return false;active=true;const online=[String(room.you),...[...peers.values()].filter(l=>l.open).map(l=>String(l.pid))];engine.postMessage({k:'setup',setup,online});awake();return true},
 send(a){if(isHost)engine?.postMessage({k:'in',id:String(room.you),m:a});else{if(a[0]==='j'){a=[...a,up?++up.joyN:0];quick(up,JSON.stringify(a))}put(up,JSON.stringify(a))}},
 cost:0,worst:0,stop(){active=false;lock?.release?.();lock=null;Direct.cost=Direct.worst=0;if(isHost)engine?.postMessage({k:'stop'})},
 state(pid){const l=isHost?peers.get(pid):up;return{open:!!l?.open,rtt:l?.rtt||0}},
 get ready(){return ready},get broken(){return broken||!supported},get active(){return active},get hosting(){return active&&isHost},get rtt(){return isHost?0:(up?.rtt||0)/1000},get open(){return isHost||!!up?.open},get heard(){return up?.heard||0},get gaveUp(){return !isHost&&!up&&tries>=TRIES}};
})();
