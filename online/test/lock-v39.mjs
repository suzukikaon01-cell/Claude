// RIFT_FULL=1 node online/server/build.mjs ../test/lock-v39.mjs
// node online/server/dist/lock-v39.js
import {createMatch} from '../server/match.mjs';
import {createWindow} from '../server/browser-stub.mjs';
import {createSim} from 'rift-sim';
const check=(x,n)=>{if(!x)throw Error(n)};
for(const team of [0,1]){
 let now=0;
 const clock=()=>now*1000;
 const match=createMatch({mode:'ARAM',seed:39,now:clock,roster:[{team,hero:'zero',role:'mid',human:'p',name:'p'}]});
 const info=match.connect('p'),host=match.host.g,p=host.units.find(v=>v.id===info.unitId);
 const w=createWindow({now:clock});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;
 w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);
 const net=w.RiftNet,g=net.game(),sent=[];
 net.enter(info,{send(o){sent.push(o);match.input('p',o)}});
 const tick=n=>{for(let i=0;i<n;i++){
  now+=1/30;
  for(const [,t] of match.advance(1/30))net.receive(t);
  if(net.session().started&&g.state==='playing')g.update(1/30)
 }};
 tick(40);
 check(net.session().started,'start');
 const foes=host.units.filter(t=>t.type==='hero'&&t.team!==team).slice(0,2);
 const tower=host.units.find(t=>t.type==='tower'&&t.team!==team&&t.tier===0);
 const c=host.mechanics.core;
 host.mechanics.deal(tower,420,p,'true');
 check(tower.plates.length===1,'server plates');
 tick(16);
 const viewTower=net.recapUnit(tower.id);
 check(viewTower?.hasPlates&&viewTower.plates?.length===1,'client plate state');
 for(const [i,u] of [p,...foes].entries()){
  u.x=7500+i*65;u.y=7500-i*65;u.stun=0;u.hp=u.maxHp;if(i)u.stun=3;
  c.spatial.update(u)
 }
 p.skillRanks[0]=1;foes[0].hp=80;
 tick(9);
 const t=net.recapUnit(foes[1].id);
 check(t&&t.hero===foes[1].hero,'identity');sent.length=0;
 g.player.manualTarget=t;g.startAttack('attack');
 check(sent[0][0]==='t'&&sent[0][1]===t._net&&sent[1][0]==='a','lock before attack');
 check(p.manualTarget===foes[1]&&p.target===foes[1],'host target');
 g.stopAttack();
 g.player.manualTarget=null;net.syncFocus();check(!p.manualTarget,'unlock');
 g.player.manualTarget=t;sent.length=0;g.cast(g.player,0,{auto:true});
 check(sent[0][0]==='t'&&sent[1][0]==='c'&&p.manualTarget===foes[1],'lock before cast');
 check(host.autoAim(0,p).target===foes[1],'server skill priority');
 console.log('PASS ARAM net team',team,'plates, identity, focus before attack and ability, unlock')
}
