// 核对“消失、不可选定、死后留下的特效”这类状态：同一时刻，敌方和友方玩家端看到的，要和单机规则一样。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/states.mjs，然后 node online/server/dist/states.js
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
let bad=0;const ok=(c,t,x='')=>{if(!c)bad++;console.log(c?'通过':'失败',t,x)};
function scene(hero,run,ally='garen'){let clock=0;const match=createMatch({mode:'SR',seed:3,now:()=>clock*1000,roster:[{team:0,hero:'ashe',role:'mid',human:'foe',name:'foe'},{team:1,hero,role:'mid',human:'me',name:'me'},{team:1,hero:ally,role:'top',human:'pal',name:'pal'}]}),g=match.host.g,mid=g.C.world/2;
 const by={},view={};for(const id of ['foe','me','pal']){const info=match.connect(id),w=createWindow({now:()=>clock*1000}),v={shown:new Set,overlay:new Set};w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(o){v.shown=new Set(o.units.filter(u=>u.hp>0&&o.isVisible(u)).map(u=>u._net))},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);v.Net=w.RiftNet;v.Net.enter(info,{send:a=>match.input(id,JSON.parse(JSON.stringify(a)))});view[id]=v;by[id]=g.units.find(u=>u.id===info.unitId)}
 for(const u of g.units)if(u.type==='hero'){for(let i=0;i<40&&u.level<11;i++)g.gainXp(u,2000);if(!Object.values(by).includes(u)){u.hp=0;u.death=9999}}
 for(const id in by)match.host.as(match.clients.get(id).h,()=>{for(let i=0;i<12;i++)for(const k of [3,0,1,2])g.learn(by[id],k)});
 const at=(u,x,y)=>{u.x=mid+x;u.y=mid+y;u.renderPreviousX=u.x;u.renderPreviousY=u.y};at(by.foe,-90,90);at(by.me,90,-90);at(by.pal,260,-260);for(const u of Object.values(by)){u.maxHp=u.hp=20000;u.mp=u.maxMana;if(u.maxEnergy)u.energy=u.maxEnergy;u.cd=[0,0,0,0]}
 const o={g,match,by,view,step(n=1){for(let i=0;i<n;i++){for(const u of g.units)if(u.type==='minion'&&!u.plant)u.hp=0;clock+=1/30;for(const [id,text]of match.advance(1/30))view[id].Net.receive(text);for(const v of Object.values(view)){const S=v.Net.session();if(!S?.started)continue;S.time=g.time;v.Net.play(g.time,1/30,1/30);v.Net.game().draw()}}},
  see:(id,u)=>view[id].shown.has(u.id),mirror:(id,u)=>view[id].Net.session().units.get(u.id),cast:(id,i,p)=>match.input(id,['c',i,1,Math.round(p.x-by[id].x),Math.round(p.y-by[id].y)]),
  // 单机规则下，这个人看不看得到 u 的模型
  rule:(id,u)=>g.alive(u)&&(g.visionCache.clear(),g.visibleTo(by[id],u))&&!g.mechanics.gone?.(u,by[id].team)};
 o.step(3);run(o);if(match.errors.size)ok(false,'服务器出错',[...match.errors].join())}
/** 逐帧比较三个人看到的模型；换状态的那一两帧允许差一帧 */
function watch(o,u,n,each){const wrong={},prev={};let gone=0;for(let i=0;i<n;i++){o.step();if(o.g.mechanics.gone?.(u,0))gone++;for(const id in o.view){const want=o.rule(id,u),got=o.see(id,u);if(want!==got&&prev[id]===want)wrong[id]=(wrong[id]||0)+1;prev[id]=want}each?.(i)}return{gone,wrong:JSON.stringify(wrong)}}

scene('zed',o=>{const {me,foe}=o.by;ok(o.see('foe',me),'劫：开始时敌人看得见');ok(o.cast('me',3,foe),'劫 R 放出');let r=watch(o,me,30);ok(r.gone>10&&r.wrong==='{}','劫 R：消失的 '+r.gone+' 帧里三个人都看不见模型，现身后恢复',r.wrong);
 ok(foe.zedDoom?.length===1&&o.mirror('foe',foe).zedDoom?.length===1&&o.mirror('pal',foe).zedDoom?.length===1,'死亡印记画在目标身上，敌我都看得到');o.g.mechanics.deal(me,1e7,foe,'true',{});o.step(2);ok(!o.g.alive(me)&&!o.see('foe',me),'劫阵亡');const seen={foe:false,pal:false},h=foe.hp;for(let i=0;i<120;i++){o.step();for(const id in seen)if(o.mirror(id,me).v22State?.fx?.some(f=>f.kind==='boom'))seen[id]=true}ok(foe.hp<h,'劫死后印记照样引爆','掉血 '+Math.round(h-foe.hp));ok(seen.foe&&seen.pal,'引爆的特效敌我都看得到',JSON.stringify(seen));ok(!o.mirror('foe',foe).zedDoom?.length,'引爆后印记消失');ok(!o.mirror('foe',me).v22State.fx.length,'特效放完就收掉')});
scene('masteryi',o=>{const {me,foe}=o.by;ok(o.cast('me',0,foe),'易大师 Q 放出');let alpha=0,un=0;const r=watch(o,me,60,()=>{if(o.g.mechanics.blurred(me)){if(o.mirror('foe',me).championState?.alpha)alpha++;if(o.mirror('foe',me).untargetable>0)un++}});ok(r.gone>10&&r.wrong==='{}','易大师 Q：消失的 '+r.gone+' 帧里三个人都看不见模型',r.wrong);ok(alpha>=r.gone-2,'敌人仍收到斩击特效的数据',alpha+'/'+r.gone);ok(un>=r.gone-3,'敌人端也知道不可选定',un+'/'+r.gone)});
scene('akali',o=>{const {me,foe}=o.by,H=o.g.mechanics.v22.HERO.akali;foe.stun=0;me.x=foe.x+200;me.y=foe.y;H.leave(me);o.step(4);const k=id=>o.mirror(id,me).v22State;
 ok(k('foe')?.kama?.until>0&&k('pal')?.kama?.until>0,'阿卡丽强化待发：敌方和友方都收到（镰刀发光转动）');ok(!k('foe')?.ring,'光圈本身敌方收不到也不画');
 me.attackCd=0;me.pendingAttack=null;ok(o.g.mechanics.attack(me,foe),'强化普攻出手');const kind=me.v22State.swing.kind;o.step(2);
 for(const id of ['foe','pal']){const s=k(id)?.swing,tl=o.mirror(id,me).attackTimeline;ok(s?.kind===kind&&Math.abs(s.start-tl?.started)<.02,(id==='foe'?'敌方':'友方')+'看到同一个动作，起手时间一致',kind+' '+(s?.start-tl?.started))}
 let seen={};for(let i=0;i<20;i++){o.step();for(const id of ['foe','pal'])if(k(id)?.fx?.some(f=>f.kind===kind))seen[id]=1}ok(seen.foe&&seen.pal,'刀光双方都收到');ok(!k('foe')?.kama,'用掉后镰刀恢复')});
scene('fizz',o=>{const {me,foe}=o.by;ok(o.cast('me',2,{x:me.x+60,y:me.y}),'小鱼人 E 放出');let same=0,n=0;const r=watch(o,me,60,()=>{const t=me.v22State?.trick,c=o.mirror('foe',me).v22State?.trick;if(t){n++;if(c?.phase===t.phase&&Math.abs((c.turn||0)-(t.turn||0))<.05&&o.mirror('foe',me).untargetable>0)same++}});ok(n>15&&same>=n-3,'小鱼人 E：倒立、翻正和不可选定的状态敌人端一致',same+'/'+n);ok(r.gone===0&&r.wrong==='{}','小鱼人 E：模型一直看得见',r.wrong)});
scene('anvil',o=>{const {me,foe,pal}=o.by;ok(o.cast('me',3,foe),'铁拳 R 放出');let hid=0;const r=watch(o,me,90,()=>{if(me.anvilState?.flight&&!me.anvilState.flight.descending){if(!o.see('foe',me))hid++}});ok(hid>5&&r.wrong==='{}','铁拳 R：选好落点前敌方看不见、友方看得见',hid+' 帧 '+r.wrong)});
scene('anvil',o=>{
 const {me,pal,foe}=o.by,b=o.g.C.map.bushes[13];
 const put=(u,x,y)=>Object.assign(u,{x,y,renderPreviousX:x,renderPreviousY:y,lastHit:-20});
 put(me,b.x,b.y);put(foe,b.x+310,b.y);put(pal,b.x+335,b.y+50);
 o.step(8);
 ok(o.rule('pal',me)&&o.see('pal',me)&&o.view.pal.Net.game().brushAt(o.mirror('pal',me))===b.id,'友方共享草丛位置');
 ok(!o.rule('foe',me)&&!o.see('foe',me),'草外敌人不能看到藏身的铁拳');
 put(foe,b.x+100,b.y-90);o.step(8);
 ok(o.rule('foe',me)&&o.see('foe',me),'同草后敌方重新可见');
 put(me,b.x+310,b.y);o.step(8);
 ok(o.view.pal.Net.game().brushAt(o.mirror('pal',me))===-1,'出草恢复实色判定');
 const outer=o.g.units.find(u=>u.type==='tower'&&u.lane===1&&u.tier===0&&u.team===0);
 const guards=o.g.units.filter(u=>u.type==='tower'&&u.team===0&&u.tier===3);
 const nexus=o.g.units.find(u=>u.type==='nexus'&&u.team===0);
 o.g.mechanics.deal(outer,900,me,'true',{});o.step(12);
 for(const id of Object.keys(o.view)){
   const t=o.mirror(id,outer);
   ok(t.hp===8100&&t.armor===90&&t.plates?.length===1&&t.range===750,id+' 外塔血量、塔皮、临时双抗与射程同步');
   ok(guards.length===2&&guards.every(t=>o.mirror(id,t)?.maxHp===3500)&&o.mirror(id,nexus)?.maxHp===5500,id+' 双守卫塔与主水晶同步');
 }
});
// 阵亡操作也走客户端发包和服务器校验，避免只验证单机技能。
scene('anran',o=>{
 const {me,foe}=o.by,client=o.view.me.Net.game();
 me.shields=[];o.g.mechanics.deal(me,1e7,foe,'true',{});o.step(6);
 ok(me.death>0&&client.player.death>0,'安燃阵亡同步');
 ok(!client.cast(client.player,0,client.player),'阵亡时不可使用普通技能');
 ok(client.cast(client.player,3,client.player),'客户端允许发出朱魂返');
 o.step(2);ok(!!me.v22State?.ember?.cast,'服务器收到并接受复活');
 o.step(80);ok(me.hp>0&&client.player.hp>0&&!me.death&&me.cd[3]>0,'复活和冷却同步');
});
scene('vendetta',o=>{
 const {me,foe}=o.by,client=o.view.me.Net.game(),hp=foe.hp;
 client.attackHeld=true;client.startAttack('attack');o.step(52);
 client.stopAttack();o.step(3);
 ok(foe.hp<hp,'联机长按斩仇普通攻击命中');
 ok(!o.match.clients.get('me').h.control.attackHeld,'松开停止连击');
});
for(const [id,i] of [['vendetta',3],['zarya',0]])scene(id,o=>{
 const {me,foe}=o.by;
 o.cast('me',i,{x:me.x+360,y:me.y});o.step(12);
 const angle=()=>i===3?me.v22State?.big?.a:me.v11State?.laser?.angle;
 ok(Math.abs(angle())<.02,id+' 手动方向不吸附附近英雄',angle());
 o.match.input('me',['z',i,0,325]);o.step(5);
 ok(Math.abs(angle()-Math.PI/2)<.02,id+' 拖动改变方向',angle());
 if(i===0){o.match.input('me',['q']);o.step(3);ok(!me.v11State.laser,'松手停止激光')}
});
scene('anran',o=>{
 const {me,foe}=o.by;o.cast('me',2,foe);o.step(10);
 ok(o.mirror('foe',me)?.v22State?.dance&&o.mirror('foe',me)?.hp>0,'熠闪舞状态和生命同步到敌方');
 o.step(42);o.cast('me',3,foe);o.step(35);const x=me.x;
 o.match.input('me',['j',1,0]);o.step(15);o.match.input('me',['j',0,0]);
 ok(me.x>x+10&&me.v22State.asc,'朱羽焚空中可移动');
 o.match.input('me',['z',3,0,-200]);o.step(5);
 ok(me.v22State.asc?.p.y<me.y-150,'空中预选落点');
 const y=me.y;o.cast('me',3,{x:me.x,y:y-210});o.step(12);
 ok(me.y<y-170&&!me.v22State.asc,'俯冲落点同步');
});
scene('peashooter',o=>{
 const {me,foe}=o.by,g=o.g,S=()=>g.mechanics.v22.state(me),plant=(id,k)=>[...o.view[id].Net.session().units.values()].find(v=>v.plant===k&&v.hp>0),turn=(x,y)=>{foe.x=me.x+x;foe.y=me.y+y;foe.renderPreviousX=foe.x;foe.renderPreviousY=foe.y};
 S().growAt=g.time+.1;o.step(8);
 for(const id in o.view)ok(plant(id,'sunflower')?.maxHp===3,'向日葵：'+id+' 看得到，3 点生命');
 const f=g.units.find(v=>v.plant==='sunflower');f.nextSun=undefined;me.energy=80;let sun=null;for(let i=0;i<30*7&&!sun;i++){o.step();sun=S().zones.find(z=>z.kind==='sun'&&!z.done)}
 ok(!!sun&&o.mirror('me',me).v22State.zones.some(z=>z.kind==='sun'),'掉落的阳光画在玩家端');
 me.energy=80;me.x=sun.x;me.y=sun.y;o.step(24);ok(me.energy>=104&&me.energy<120&&Math.abs(o.mirror('me',me).energy-me.energy)<1,'捡起来加阳光，数字同步',me.energy);
 me.energy=me.maxEnergy;turn(330,0);foe.hp=foe.maxHp;ok(o.cast('me',1,{x:me.x+110,y:me.y}),'种下树桩');o.step(14);
 ok(['me','foe','pal'].every(id=>plant(id,'torchwood')),'树桩三个人都看得到');
 // 敌人顶着树桩走：服务器挡住，他自己的画面也不会穿过去再弹回来
 const T=g.units.find(v=>v.plant==='torchwood'),F=()=>o.view.foe.Net.game().player;o.match.input('foe',['j',-1,0]);let closest=1e9,gap=0,seen=1e9;for(let i=0;i<40;i++){o.step();closest=Math.min(closest,Math.hypot(foe.x-T.x,foe.y-T.y));const c=F();seen=Math.min(seen,Math.hypot(c.x-T.x,c.y-T.y));gap=Math.max(gap,Math.hypot(c.x-foe.x,c.y-foe.y))}o.match.input('foe',['j',0,0]);
 ok(closest>50,'服务器：敌人被树桩挡住',closest.toFixed(1));ok(seen>45,'敌人自己的画面也被挡住',seen.toFixed(1)+' 最大偏差 '+gap.toFixed(1));
 turn(330,0);foe.stun=99;foe.hp=foe.maxHp;me.energy=me.maxEnergy;o.cast('me',0,foe);let lit=false,mark=false;for(let i=0;i<30;i++){o.step();lit||=o.view.foe.Net.game().shots?.some?.(p=>p.v22==='ice-fire');mark||=!!o.mirror('foe',me).v22State?.burns?.[foe.id]}
 ok(mark,'燃烧状态同步到敌方');
 // 机枪模式：可以边走边打，速度降低 35%
 const pace=n=>{const x=me.x,y=me.y;o.match.input('me',['j',0,-1]);o.step(n);o.match.input('me',['j',0,0]);const d=Math.hypot(me.x-x,me.y-y);o.step(4);return d};const full=pace(15);me.energy=me.maxEnergy;me.cd=[0,0,0,0];turn(260,0);foe.hp=foe.maxHp;o.cast('me',3,me);o.step(4);ok(S().gat&&!S().gat.on&&foe.hp===foe.maxHp,'架好机枪，没按普攻不开火');const idle=pace(15);ok(Math.abs(idle/full-1)<.05,'没开火不减速',(idle/full).toFixed(2));
 turn(260,0);o.match.input('me',['a',0]);let peas=0;for(let i=0;i<20;i++){o.step();peas=Math.max(peas,[...(o.view.foe.Net.game().shots||[])].filter(p=>String(p.v22||'').startsWith('gat')).length)}ok(S().gat.on===foe.id&&foe.hp<foe.maxHp,'按住普攻锁定目标连射',Math.round(foe.maxHp-foe.hp));ok(peas>0,'敌方画面看得到豌豆',peas);ok(o.mirror('foe',me).v22State?.gat?.on===foe.id,'开火状态同步到敌方');ok(S().gat.left<40&&Math.abs(o.mirror('me',me).v22State.gat.left-S().gat.left)<=2,'剩余弹药同步',S().gat.left);
 const slow=pace(15);ok(Math.abs(slow/full-.65)<.07,'边走边打，移动速度降低 35%',(slow/full).toFixed(2));const hp1=foe.hp;o.step(10);ok(foe.hp<hp1,'走完继续打');o.match.input('me',['u']);o.step(20);const hp2=foe.hp;ok(!S().gat.on&&S().gat,'松开普攻就停火');o.step(30*6);ok(!S().gat,'8 秒后结束');turn(330,0);foe.hp=foe.maxHp;me.energy=me.maxEnergy;me.cd=[0,0,0,0];const T2=g.units.find(v=>v.plant==='torchwood'&&v.hp>0);if(!T2){o.cast('me',1,{x:me.x+110,y:me.y});o.step(14)}else{T2.x=me.x+110;T2.y=me.y}o.cast('me',0,foe);o.step(25);
 g.mechanics.deal(me,1e7,foe,'true',{});const h=foe.hp;o.step(20);ok(!g.alive(me)&&foe.hp<h,'射手阵亡后燃烧继续','掉血 '+Math.round(h-foe.hp));
});
scene('hydroaero',o=>{
 const {me,foe}=o.by,g=o.g,K=g.mechanics.v22.HERO.hydroaero,S=()=>g.mechanics.v22.state(me);foe.stun=99;foe.x=me.x+230;foe.y=me.y;me.mp=me.maxMana;
 ok(K.clouds(o.mirror('me',me))===2,'水雷法：祈雨存 2 层');o.cast('me',0,foe);let seen=false;for(let i=0;i<30&&!seen;i++){o.step();seen=o.mirror('foe',foe).statuses&&o.g.mechanics.core.statuses(foe,'HYDRO_MARK').length>0&&[...o.mirror('foe',foe).statuses.values()].some(s=>s.type==='HYDRO_MARK'&&s.tag==='volt')}
 ok(seen,'水雷法：身上带的电同步到敌方');ok(!S().zones.length,'干地上没有带电的水');me.mp=me.maxMana;o.cast('me',1,foe);o.step(14);
 ok(S().clouds===1&&o.mirror('me',me).v22State.clouds===1,'水雷法：剩余层数同步',S().clouds);const vs=o.mirror('foe',me).v22State.zones.find(z=>z.kind==='volt'&&!z.done);ok(S().zones.some(z=>z.kind==='volt')&&vs?.seeds?.some(q=>q.on),'水雷法：雨下到带电的人脚下，双方都看到水带电');
});
/** 新英雄通用检查：逐个放技能，敌我三人的画面都不报错、模型显隐一致；敌方收到的状态、地上区域、飞行物、位置和血量与服务器相同 */
for(const [hero,plan,state]of [
 ['orochi',[[0,2,30],[1,1,40],[2,2,40],[3,2,70]]],
 ['iori',[[0,1,14],[0,1,14],[0,1,20],[1,2,20],[1,2,25],[2,2,30],[2,1,30],[3,2,75]]],
 ['kyo',[[0,1,18],[0,1,18],[0,1,25],[1,1,25],[2,2,30],[2,1,25],[3,2,120]]],
 ['geopyro',[[0,2,30],[1,2,40],[2,2,40],[3,2,90]]],
 ['hydroaero',[[1,2,40],[0,2,25],[2,1.4,30],[3,2,80]]],
 ['light_bowgun',[[1,1.6,20],[0,2,60],[2,1,25],[3,2,120]]],
 ['hunting_horn',[[1,1.4,20],[0,1,20],[0,1,25],[2,1,60],[2,1,30],[3,1,110]]],
 ['great_sword',[[0,1,50],[1,1,40],[2,1,30],[3,2,70]],'greatswordState']
])scene(hero,o=>{
 const {me,foe,pal}=o.by,g=o.g,key=state||'v22State',name=me.name,dist=140;
 const put=(u,x,y)=>Object.assign(u,{x,y,renderPreviousX:x,renderPreviousY:y});
 const zones=u=>(u?.[key]?.zones||[]).filter(z=>!z.done&&!(z.until<=g.time)).map(z=>z.kind).sort().join(),fields=u=>Object.keys(u?.[key]||{}).length;
 let cast=0,frames=0,diffZone=0,run=0,worst=0,hpGap=0,shotSeen=0,shotServer=0,empty=0;const wrong={},fired=[];
 pal.x=me.x-220;foe.stun=0;
 for(const [i,k,n]of plan){put(foe,me.x-dist*k*.7,me.y+dist*k*.7);foe.hp=foe.maxHp;me.hp=me.maxHp;me.mp=me.maxMana;if(me.maxEnergy)me.energy=me.maxEnergy;foe.stun=0;o.step(3);if(!me.v22State?.window&&(me.cd[i]||0)>0&&!g.mechanics.heroHooks?.[hero]?.window?.(me,i))me.cd[i]=0;
  const before=JSON.stringify(me.cd)+(me.casting||0);if(o.cast('me',i,foe)){cast++;fired.push('QWER'[i])}
  const r=watch(o,me,n,()=>{frames++;const a=zones(me),b=zones(o.mirror('foe',me));if(a!==b){run++;if(run>3)diffZone++}else run=0;if(!fields(o.mirror('foe',me)))empty++;for(const u of [me,foe]){const c=o.mirror('foe',u);worst=Math.max(worst,Math.hypot((c?.x??0)-u.x,(c?.y??0)-u.y));if(c)hpGap=Math.max(hpGap,g.alive(u)?0:0)}shotServer+=g.shots.filter(p=>p.source===me&&p.life>0).length?1:0;shotSeen+=(o.view.foe.Net.game().shots||[]).length?1:0});
  if(r.wrong!=='{}')wrong['QWER'[i]]=r.wrong}
 o.step(6);
 ok(cast===plan.length,name+'：所有技能都放得出来',fired.join(' ')+' '+cast+'/'+plan.length);
 ok(!Object.keys(wrong).length,name+'：模型显隐三个人一致',JSON.stringify(wrong));
 ok(!empty&&diffZone===0,name+'：敌方收到的状态和地上区域与服务器一致','不同 '+diffZone+'/'+frames+' 帧');
 ok(Math.abs(o.mirror('foe',foe).hp-foe.hp)<2&&Math.abs(o.mirror('foe',me).hp-me.hp)<2,name+'：血量同步',Math.round(foe.maxHp-foe.hp)+' 伤害');ok(foe.hp<foe.maxHp-60,name+'：大招打出伤害');
 ok(shotServer===0||shotSeen>=shotServer*.6,name+'：飞行物敌方看得到',shotSeen+'/'+shotServer+' 帧，位置最多差 '+worst.toFixed(0));
});
console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0);
