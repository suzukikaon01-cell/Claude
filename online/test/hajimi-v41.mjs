// RIFT_FULL=1 node online/server/build.mjs ../test/hajimi-v41.mjs
// node online/server/dist/hajimi-v41.js
import {createMatch} from '../server/match.mjs';
import {createWindow} from '../server/browser-stub.mjs';
import {createSim} from 'rift-sim';
const check=(x,n)=>{if(!x)throw Error(n)};
for(const team of [0,1]){
 let now=0;
 const clock=()=>now*1000;
 const match=createMatch({mode:'ARAM',seed:41,now:clock,roster:[{team,hero:'hajimi',role:'mid',human:'p',name:'p'}]});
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
 const t=host.units.find(u=>u.type==='hero'&&u.team!==team);
 p.level=11;p.skillRanks=[5,3,1,2];host.mechanics.recalc(p);
 for(const [j,v] of [p,t].entries()){
  v.x=7350+j*300;v.y=7650-j*300;v.stun=j?1:0;v.hp=v.maxHp=6000;
  host.mechanics.core.spatial.update(v)
 }
 tick(8);
 const enemy=net.recapUnit(t.id);
 g.player.manualTarget=enemy;g.cast(g.player,3,{auto:true});tick(16);
 check(p.duel?.phase==='face'&&g.player.duel?.phase==='face'&&enemy.duel?.owner===p.id,'face '+JSON.stringify([p.duel,g.player.duel,enemy.duel]));
 tick(40);
 for(const v of [p,t,g.player,enemy]){
  const d=v.duel;
  check(d?.phase==='fight'&&d.haste===.5&&Math.abs(d.end-d.fight-2.75)<.001,'fight '+v.hero)
 }
 tick(62);
 check([p,t,g.player,enemy].every(v=>v.duel?.phase==='fight'),'still rolling');
 tick(12);
 check([p,t,g.player,enemy].every(v=>v.displacement?.abilityId==='duelExit'),'exit leaps');
 tick(10);
 check([p,t,g.player,enemy].every(v=>!v.duel&&!v.displacement),'release');
 console.log('PASS Hajimi duel on team '+team+' with synchronized roll and release')
}
