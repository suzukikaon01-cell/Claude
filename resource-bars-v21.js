/* V21 资源条：所有英雄的法力、能量、豪意、剑意、气刃、弹药、充能统一画在头顶血条正下方，底部状态栏共用同一份数据。
 * rows(u,m,time) 返回从上到下的资源行：{name,value,max,color,pips?,loading?,loadingText?}
 *   pips：一格一格显示（数量少的弹药、层数）；loading：换弹进度 0～1。 */
(function(){'use strict';
const C=window.GAME_CONFIG;if(!C||window.ResourceBars)return;
const BLUE='#4b9bd6',YELLOW='#edc542',AMMO='#ffd27a',EMPTY='#3a3f46',BACK='#07121ee8',ROW=4,GAP=1;
const P=id=>C.heroParams?.[id]||{},clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ammo=(value,max,until,duration,time,extra={})=>({name:'弹药',value,max,color:AMMO,pips:max<=14,loading:until>time?clamp(1-(until-time)/duration,0,1):null,loadingText:until>time?'换弹 '+(until-time).toFixed(1)+' 秒':'',...extra});
const BLADE=['#b9c4cc','#ffffff','#ffd34d','#ff4d4d'];
const HERO={
 ashe:(u,m,t)=>[u.focus>0?{name:'专注射击',value:u.focus,max:u.skills[0].duration||6,color:'#9fe0ff',unit:'秒'}:{name:'专注',value:u.focusStacks||0,max:4,color:'#9fe0ff',pips:true}],
 yasuo:(u,m,t)=>{let z=u.championState||{},flow=z.flow||0,cap=P('yasuo').Q?.stack_cap||2;return[{name:'剑意',value:flow,max:100,color:flow>=100?'#ffffff':'#9fb4c2'},{name:'旋风',value:z.qExpires>t?z.qStacks||0:0,max:cap,color:'#7fd6ff',pips:true}]},
 masteryi:(u,m,t)=>{let z=u.championState||{},max=(P('masteryi').P?.trigger_attacks||4)-1;return[{name:'双重打击',value:z.doubleUntil>t?Math.min(max,z.doubleStacks||0):0,max,color:'#d6ffb2',pips:true}]},
 sett:u=>[{name:'豪意',value:u.grit||0,max:u.maxHp*(P('sett').W?.grit_cap_hp_pct||.5),color:'#ff9d3c'}],
 genji:(u,m,t)=>{let z=u.genjiState||{},c=C.genji;return[ammo(z.ammo??c.ammoCapacity,c.ammoCapacity,z.reloadUntil||0,c.reloadDuration,t)]},
 ana:(u,m,t)=>{let z=u.v11State||{},p=P('ana').P;return[ammo(z.ammo??p.ammo_capacity,p.ammo_capacity,z.reloadUntil||0,p.reload_duration,t)]},
 dva:(u,m,t)=>{let z=u.v11State||{},p=P('dva');return z.form==='pilot'?[ammo(z.ammo??p.P.pilot_ammo,p.P.pilot_ammo,z.reloadUntil||0,p.P.pilot_reload,t),{name:'机甲充能',value:z.charge||0,max:p.P.charge_max,color:'#ff8ac0'}]:[{name:'矩阵',value:z.matrixEnergy??p.W.energy_max,max:p.W.energy_max,color:'#ff8ac0'}]},
 zarya:(u,m,t)=>{let z=u.v11State||{},p=P('zarya').P;return[{name:'能量',value:z.energy||0,max:p.energy_max,color:'#ff7ad9'},ammo(z.ammo??p.ammo_capacity,p.ammo_capacity,z.reloadUntil||0,p.reload_duration,t)]},
 longsword_hunter:(u,m,t)=>{let z=u.longswordState||{},level=z.level||0;return[{name:'气刃',value:z.gauge||0,max:P('longsword_hunter').P?.gauge_max||100,color:BLADE[level],border:level?BLADE[level]:null,tag:['无刃','白刃','黄刃','红刃'][level]+(level===3?' '+Math.max(0,(z.redUntil||0)-t).toFixed(0)+' 秒':'')}]},
 herrscher_of_the_void:(u,m)=>{let z=u.hovState||{};return[{name:'律者能量',value:z.energy||0,max:P('herrscher_of_the_void').BASE.max_energy,color:z.mode?'#ffd76a':'#ab85ea',tag:'碎片 '+(z.fragments||0)+(m?.hov?' · 强化R '+m.hov.available(u):'')}]},
 cassidy:(u,m,t)=>{let z=u.cassidyState||{},p=P('cassidy').P;return[ammo(z.ammo??p.magazine,p.magazine,z.reloadUntil||0,p.reload,t)]},
 tracer:(u,m,t)=>{let z=u.tracerState||{},p=P('tracer'),extra=z.bonusBlink||0;return[ammo(z.ammo??p.P.magazine,p.P.magazine,z.reloadUntil||0,p.P.reload,t),{name:'闪现',value:(z.charges??p.W.charges_max)+extra,max:p.W.charges_max+extra,color:'#5ec8ff',pips:true},{name:'时间能量',short:'能量',value:z.energy||0,max:p.P.energy_max,color:'#ffb347'}]},
 nightveil:(u,m,t)=>{let z=u.v22State||{};return[{name:'影丝',value:z.threadUntil>t?z.threads||0:0,max:P('nightveil').P.max,color:'#b9a2ff',pips:true}]},
 longbolt:(u,m,t)=>{let z=u.v22State||{},max=P('longbolt').P.every-1;return[{name:'校准',value:z.tuned?max:Math.min(max,z.shots||0),max,color:'#b8f0bd',pips:true}]},
 wheelgunner:(u,m,t)=>{let z=u.v22State||{};return[{name:'热量',value:z.heatUntil>t?z.heat||0:0,max:P('wheelgunner').P.max,color:'#ff8f3a',pips:true}]},
 stormplume:(u,m,t)=>{let z=u.v22State||{};return[{name:'静电',value:z.count||0,max:P('stormplume').P.every-1,color:'#9fd0ff',pips:true}]},
 chainbreaker:(u,m,t)=>{let z=u.chainState||{};return[{name:'强化普攻',value:z.charged>t?z.charges||0:0,max:P('chainbreaker').P.max_charges,color:'#ffb347',pips:true}]}
};
function rows(u,m,time){
 if(!u||u.type!=='hero'||u.dvaBomb||u.spiritOwner||u.tentacle||!C.heroes[u.hero])return[];
 let list=[];
 if(u.resourceType==='ENERGY')list.push({name:'能量',value:u.energy||0,max:u.maxEnergy||100,color:YELLOW});
 else if(u.maxMana>0)list.push({name:'法力',value:u.mp||0,max:u.maxMana,color:BLUE,mana:true});
 list.push(...(HERO[u.hero]?.(u,m,time)||[]));
 let borrowed=u.chainState?.borrow?.hero;if(['cassidy','genji'].includes(borrowed)&&u[borrowed+'State'])list.push(...HERO[borrowed](u,m,time));
 return list.filter(r=>r.max>0)}
const num=(v,max)=>max<=14&&!Number.isInteger(v)?v.toFixed(1):String(Math.floor(v+1e-6));
const label=r=>r.loadingText||num(r.value,r.max)+(r.unit?' '+r.unit:'/'+Math.round(r.max));
// 底部状态栏文字：法力 200 / 400 · 专注 2 / 4
const text=list=>list.map(r=>r.name+' '+(r.loadingText||num(r.value,r.max)+(r.unit?' '+r.unit:' / '+Math.round(r.max)))+(r.tag?' · '+r.tag:'')).join(' · ');
// 头顶：top 是血条底边。每行同宽同高，自己的英雄在右侧显示非法力资源的数字。返回资源条占用的高度。
function draw(ctx,u,list,width,top,own){
 if(!list.length)return 0;let x=-width/2,y=top;ctx.save();
 ctx.fillStyle=BACK;ctx.fillRect(x-1,y-1,width+2,list.length*(ROW+GAP)+1);
 for(const r of list){
  const k=clamp(r.value/r.max,0,1);
  if(r.loading!=null){ctx.fillStyle=EMPTY;ctx.fillRect(x,y,width,ROW);ctx.fillStyle='#7fd6ff';ctx.fillRect(x,y,width*r.loading,ROW)}
  else if(r.pips){const w=(width-2*(r.max-1))/r.max;for(let i=0;i<r.max;i++){ctx.fillStyle=i<Math.floor(r.value+1e-6)?r.color:EMPTY;ctx.fillRect(x+i*(w+2),y,w,ROW)}}
  else{ctx.fillStyle=r.color;ctx.fillRect(x,y,width*k,ROW)}
  if(r.border){ctx.strokeStyle=r.border;ctx.lineWidth=1;ctx.strokeRect(x-.5,y-.5,width+1,ROW+1)}
  y+=ROW+GAP}
 const side=own?list.filter(r=>!r.mana).map(r=>label(r)):[];
 if(side.length){ctx.font='bold 11px Arial';ctx.textAlign='left';ctx.strokeStyle='#06101a';ctx.lineWidth=3;ctx.fillStyle='#f3ead0';const line=side.join(' · '),ty=top+list.length*(ROW+GAP)/2+3;ctx.strokeText(line,width/2+5,ty);ctx.fillText(line,width/2+5,ty)}
 const tags=list.filter(r=>r.tag).map(r=>r.tag);
 if(tags.length){ctx.font='bold 10px "Microsoft YaHei",sans-serif';ctx.textAlign='center';ctx.strokeStyle='#06101a';ctx.lineWidth=3;ctx.fillStyle='#eed389';ctx.strokeText(tags.join(' · '),0,y+9);ctx.fillText(tags.join(' · '),0,y+9);y+=11}
 ctx.restore();return y-top}
// 底部状态栏：血条正下方一条，多种资源左右等分，各自带数字。没有资源的英雄不显示。
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hud(list,$){
 const bar=$('mpBar'),shown=list.length?'':'none';for(const id of['mpBar','mpFill','mpText'])$(id).style.display=shown;
 if(!list.length){$('mpText').innerHTML='';return}
 const share=100/list.length,stops=[];
 list.forEach((r,i)=>{const from=i*share,k=r.loading??clamp(r.value/r.max,0,1),end=from+share*k-(i<list.length-1?.6*k:0),color=r.loading!=null?'#7fd6ff':r.color;stops.push(color+' '+from+'% '+end+'%','#05080cd9 '+end+'% '+(from+share)+'%')});
 $('mpFill').style.width='100%';$('mpFill').style.background='linear-gradient(to right,'+stops.join(',')+')';
 const one=list.length===1,html=list.map(r=>'<b>'+esc(r.loadingText||(r.short&&!one?r.short:r.name)+' '+(one?num(r.value,r.max)+(r.unit?' '+r.unit:' / '+Math.round(r.max)):num(r.value,r.max)+(r.unit?' '+r.unit:list.length>2?'':'/'+Math.round(r.max)))+(r.tag&&one?' · '+r.tag:''))+'</b>').join('');
 if(bar._html!==html){bar._html=html;$('mpText').innerHTML=html}
 bar.title=text(list)}
if(typeof document!=='undefined'&&document.head&&!document.getElementById('resourceBarStyle')){const st=document.createElement('style');st.id='resourceBarStyle';st.textContent='.bar.hp{margin-bottom:1px}#mpBar{height:11px}#mpFill{transition:none}#mpText{display:flex;font:8px/9px Arial,"Microsoft YaHei",sans-serif;color:#fff;text-shadow:0 1px 2px #07121e,0 -1px 2px #07121e,1px 0 1px #07121e,-1px 0 1px #07121e}#mpText b{flex:1 1 0;min-width:0;text-align:center;white-space:nowrap;overflow:hidden;font-weight:600}';document.head.appendChild(st)}
window.ResourceBars={rows,draw,text,hud,ROW,GAP};
})();
