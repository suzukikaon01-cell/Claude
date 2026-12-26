'use strict';
// 使用两组逐场战报，检查同一阵容、等级、随机种子与换边配对，拒绝缺失、混用或重复的记录。
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const make=require('../../test-harness.cjs');
const base=path.resolve(process.argv[2]||'reports')+'/';
function readRows(set,mode){
 let dir=base+set+'/';
 return fs.readdirSync(dir).filter(k=>k.startsWith(mode+'-')&&k.endsWith('.jsonl')).flatMap(k=>fs.readFileSync(dir+k,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)).sort((a,b)=>a.round-b.round||a.swap-b.swap)
}
function summ(set,mode){
 const stats={},rows=readRows(set,mode);let draws=0,errors=0,blue=0;
 for(const r of rows){
  if(r.win<0)draws++;if(!r.win)blue++;errors+=r.errors;
  for(let [j,id] of r.A.concat(r.B).entries()){
   let v=stats[id]??={n:0,w:0,l:0,d:0,kills:0,deaths:0,damage:0,heal:0};
   v.n++;v[r.win<0?'d':r.win===+(j>=r.A.length)?'w':'l']++;
   v.kills+=r.stats[j][0];v.deaths+=r.stats[j][1];v.damage+=r.stats[j][4];v.heal+=r.stats[j][6]
  }
 }
 for(let v of Object.values(stats)){v.wr=v.l+v.w?+(100*v.w/(v.l+v.w)).toFixed(1):null;v.score=+(100*(v.w+.5*v.d)/v.n).toFixed(1);v.dmg=Math.round(v.damage/v.n)}
 return {n:rows.length,draws,blue,errors,stats}
}
const before=make(null,{v26:true}),after=make();
const names=Object.keys(after.C.heroes);
const cols=['护甲','魔抗','生命'];
function attributes(h,id){
 const u=h.reset(id);u.items=[];const out=[];
 for(const lv of [1,18]){
  u.level=lv;h.a.recalc(u);out.push(...[u.armor,u.mr,u.maxHp].map(v=>+v.toFixed(2)));
 }
 return out
}
const sizes={fight:960,duel:3996,full:8},groups={};
for(const [mode,count] of Object.entries(sizes)){
 const a=readRows('control',mode),b=readRows('current',mode);
 let pairs=new Set();
 for(const [j,rows] of [a,b].entries()){
  assert.equal(rows.length,count,mode);
  const out=summ(j?'current':'control',mode);
  assert.equal(out.errors,0);
  assert.deepEqual(Object.keys(out.stats).sort(),[...names].sort());
  for(let i=0;i<count;i++){
   const r=rows[i],l=a[i],t=rows[i^1];
   assert.equal(r.version,j?'current':'control');
   assert.equal(r.round,Math.floor(i/2));assert.equal(r.swap,i%2);
   assert.equal(r.invalid,0);assert.equal(r.errors,0);
   assert.deepEqual(r.A,l.A);assert.deepEqual(r.B,l.B);
   assert.deepEqual(r.A,t.B);assert.equal(r.seed,t.seed);
   assert.equal(r.seed,l.seed);assert.equal(r.lv,l.lv);
   assert.equal(new Set([...r.A,...r.B]).size,mode==='duel'?2:10);
   assert([-1,0,1].includes(r.win));
   if(mode==='full'&&r.win!==-1)assert.equal(r.reason,'nexus');
   if(mode==='duel')pairs.add([r.lv,...[...r.A,...r.B].sort()].join('/'))
  }
  const v=Object.values(out.stats).filter(x=>x.wr!==null);
  out.mad=+(v.reduce((s,x)=>s+Math.abs(x.wr-50),0)/v.length).toFixed(2);
  out.inBand=v.filter(x=>x.wr>=45&&x.wr<=55).length;
  (groups[mode]??=[]).push(out)
 }
 if(mode==='duel')assert.equal(pairs.size,45*44*3/2);
}
const heroes=names.map(id=>{
 const h=after.C.heroes[id],record={id,name:h.name,light:after.C.balance27.fragile.includes(id),attributes:[attributes(before,id),attributes(after,id)]};
 for(const [k,v] of Object.entries(groups))record[k]=v.map(set=>set.stats[id]);
 return record
});
const main=groups.fight,summary=Object.fromEntries(Object.entries(groups).map(([k,row])=>[k,row.map(({stats,...s})=>s)]));
console.log(JSON.stringify(summary));
const fmt=x=>x==null?'—':x+'%';
const data=JSON.stringify({heroes,summary},null,2);
fs.writeFileSync(base+'balance.json',data);
const header=['英雄','ID','脆皮',...['调整前','调整后'].flatMap(t=>[1,18].flatMap(l=>cols.map(k=>t+l+'级'+k))),...['5v5团战','单挑','推塔'].flatMap(m=>['调整前','调整后'].flatMap(t=>['胜','负','平','有效胜率','含平局得分率'].map(k=>t+m+k)))];
const cells=heroes.map(h=>[h.name,h.id,h.light?'是':'否',...h.attributes.flat(),...['fight','duel','full'].flatMap(k=>h[k].flatMap(x=>[x.w,x.l,x.d,fmt(x.wr),fmt(x.score)]))]);
fs.writeFileSync(base+'balance.csv','\uFEFF'+[header,...cells].map(r=>r.join(',')).join('\r\n'));
const html=`<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>裂境战场 · V27 全英雄平衡报告</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0a1421;color:#ecf4ff;font:15px/1.65 system-ui,"Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums}
main{max-width:1180px;margin:auto;padding:32px 24px}small,p,footer{color:#aac1d6}a,em{color:#6be2d4;font-style:normal}header{letter-spacing:3px;font-size:12px;color:#e2bd73}h1{font-size:clamp(24px,4vw,36px);margin:9px 0 12px;letter-spacing:.5px}p{margin:9px 0}section{margin:23px 0;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}article,.box{background:#101f31;border:1px solid #243852;border-radius:12px}article{padding:15px 18px}article b{display:block;font-size:clamp(19px,3.4vw,29px);color:#f5fafc}nav{display:flex;flex-wrap:wrap;gap:7px;align-items:center}button,input{border:1px solid #314562;border-radius:8px;padding:9px 14px;color:inherit;font:inherit;background:#122338;cursor:pointer}button.on{background:#85e6d7;color:#0b2632;font-weight:700}input{margin-left:auto;max-width:162px}label{color:#c1d1e1}
.box{overflow:auto;max-height:66vh;margin:15px 0}table{border-spacing:0;width:100%;white-space:nowrap;text-align:right}th,td{border-bottom:1px solid #243852;padding:10px 12px}th{position:sticky;top:0;background:#1c3148;color:#c5d8ee;cursor:pointer;font-size:13px;z-index:1}th:first-child,td:first-child{text-align:left;position:sticky;left:0}th:first-child{z-index:2}td:first-child{background:#101f31}tr:hover td{background:#172c44}strong{color:#fad489}i{display:inline-block;background:#23364b;border-radius:3px;position:relative;width:100px;height:7px}i span{height:100%;display:block;background:#70cecc;border-radius:3px}i:after{content:"";position:absolute;left:50%;width:1px;height:13px;top:-3px;background:#edf}footer{font-size:13px}b{font-weight:620}
@media(max-width:640px){main{padding:18px 12px}section{gap:5px;margin:12px 0}article{padding:10px 7px}small{font-size:11px}article b{font-size:16px}button{padding:7px 10px}input{margin-left:0}td,th{padding:8px 9px;font-size:13px}}
</style></head><body><main>
<header>RIFT ARENA　/　V27　　平衡复测</header><h1>45 名英雄的人机对战表现</h1>
<p>两组采用相同阵容、相同种子，红蓝互换。表中按有胜负的场次计算胜率，平局单列。单挑得分率给平局计半分。</p>
<section><article><small>每组团战 · 胜负已定</small><b>${960-main[0].draws} → ${960-main[1].draws}</b></article><article><small>团战胜率在 45% 至 55%</small><b>${main[0].inBand} → ${main[1].inBand} 人</b></article><article><small>平均偏离 50% · 百分点</small><b>${main[0].mad} → ${main[1].mad}</b></article></section>
<nav><button data-mode="fight">5v5 团战</button><button data-mode="duel">单挑</button><button data-mode="full">推塔局</button><button data-mode="attributes">裸装属性</button><label><input type="checkbox" id="squishy">只看脆皮</label><input type="search" id="search" placeholder="英雄名或 ID"></nav>
<p id="explain"></p><div class="box"><table><thead></thead><tbody></tbody></table></div>
<footer>点击表头可排序。标有 <em>◆</em> 的是本轮限制基础双抗的 14 名远程输出与辅助。装备、符文和技能加成另算。<br>
模拟使用本地游戏战斗引擎与同一档最高难度 AI，组队池固定，每支队伍从五个池中各选一人。短局战斗时限 35 秒，使用推荐装备，不含兵线和野怪。实战结果还受阵容、位置、操作和经济差影响。<br>
属性分档参考 <a href="https://ddragon.leagueoflegends.com/cdn/16.24.1/data/en_US/champion.json">Riot Data Dragon 16.24.1</a>。脆皮双抗上限为本项目单独调整。</footer>
</main><script>
const heroes=${JSON.stringify(heroes)},summary=${JSON.stringify(summary)},q=k=>document.querySelector(k);
const note={fight:'每组 960 场。6、11、16 级各 320 场，先击倒三人的一方获胜。',duel:'每组 3,996 场。每位英雄对其余 36 人各打 6 场，分三个等级换边，以首次击杀定胜负。',full:'每组 8 场完整规则对局。以摧毁水晶定胜负，80 分钟超时记平。单英雄样本很少，仅用于检查推塔表现。',attributes:'调整前 → 调整后。一级和满级均未购买装备。双抗与生命值按游戏实际面板读取。'};
let mode='fight',sort=3,sign=-1;
const fmt=x=>x==null?'—':x+'%',score=x=>[x.w,x.l,x.d].join(' / '),mark=x=>x==null?'—':(x>0?'+':'')+x.toFixed(1);
function render(){
 const attr=mode==='attributes',pair=summary[mode];
 q('#explain').textContent=note[mode]+(attr?'':'　平局 '+pair[0].draws+' → '+pair[1].draws+' 场。');
 const rows=heroes.filter(h=>(!q('#squishy').checked||h.light)&&(h.name+' '+h.id).toLowerCase().includes(q('#search').value.trim().toLowerCase()));
 const titles=attr?['英雄','一级护甲','一级魔抗','一级生命','满级护甲','满级魔抗','满级生命']:['英雄','调整前 胜 / 负 / 平','原胜率','现胜率','变化（百分点）','调整后 胜 / 负 / 平','现得分率','现胜率分布'];
 const val=h=>attr?[h.name,...h.attributes[1]]:[h.name,h[mode][0].w,h[mode][0].wr,h[mode][1].wr,h[mode].some(x=>x.wr==null)?null:h[mode][1].wr-h[mode][0].wr,h[mode][1].w,h[mode][1].score,h[mode][1].wr];
 rows.sort((a,b)=>{const x=val(a)[sort],y=val(b)[sort];return x==null?+(y!=null):y==null?-1:sign*(sort?x-y:x.localeCompare(y,'zh'))});
 q('thead').innerHTML='<tr>'+titles.map((k,i)=>'<th data-id="'+i+'">'+k+(i===sort?(sign===1?' ↑':' ↓'):'')+'</th>').join('')+'</tr>';
 q('tbody').innerHTML=rows.map(h=>{
 const [a,b]=h[mode],name=(h.light?'<em>◆ </em>':'')+h.name;
 const cells=attr?[name,...b.map((n,i)=>n===a[i]?n:'<small>'+a[i]+' → </small><b>'+n+'</b>')]:[name,score(a),fmt(a.wr),'<b>'+fmt(b.wr)+'</b>',mark(val(h)[4]),score(b),fmt(b.score),b.wr==null?'—':'<i><span style="width:'+b.wr+'%;background:'+(Math.abs(b.wr-50)>5?'#eabe74':'#6ad6c7')+'"></span></i>'];
 return '<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>'}).join('')||'<tr><td>没有匹配的英雄</td></tr>';
 document.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode))
}
q('thead').onclick=e=>{if(e.target.dataset.id==null)return;const s=+e.target.dataset.id;sign=s===sort?-sign:-1;sort=s;render()};
q('nav').onclick=e=>{if(!e.target.dataset.mode)return;mode=e.target.dataset.mode;sort=mode==='attributes'?4:3;sign=-1;render()};
q('#squishy').onchange=q('#search').oninput=render;render();
</script></body></html>`;
fs.writeFileSync(base+'balance.html',html);
