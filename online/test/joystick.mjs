// 摇杆一局里发多少条操作。拇指按住时方向一直有细小抖动，隔一两秒大转一次，偶尔松手。
// 用法：RIFT_FULL=1 node online/server/build.mjs ../test/joystick.mjs，然后 node online/server/dist/joystick.js [秒]
import {createMatch} from '../server/match.mjs';import {createWindow} from '../server/browser-stub.mjs';import {createSim} from 'rift-sim';
const secs=+(process.argv[2]||120);let clock=0,seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const match=createMatch({mode:'SR',seed:5,now:()=>clock*1000,roster:[{team:0,hero:'garen',role:'mid',human:'p',name:'p'}]}),info=match.connect('p');
const w=createWindow({now:()=>clock*1000});w.NET_CLIENT=true;w.installV8UI=()=>{};w.localStorage.getItem=k=>k==='riftSound'?'0':null;w.Rift3D={create:()=>({render(){},dispose(){},stats:()=>({}),groundYScale:.8})};createSim(w);const Net=w.RiftNet,g=Net.game();let sent=0;const wire=[],down=[],err=[];
Net.enter(info,{send(a){sent++;wire.push([clock+.05,a])}});Net.rtt=.1;let a=-.8,on=true,next=1;
for(let n=1;clock<secs;n++){clock=n/60;if(clock>next){next=clock+.6+rnd()*1.6;if(on&&rnd()<.15)on=false;else{on=true;a=rnd()*6.283}}a+=(rnd()-.5)*.12;if(info)g.joystick=on?{x:Math.cos(a),y:Math.sin(a)}:{x:0,y:0};
 while(wire.length&&wire[0][0]<=clock)match.input('p',JSON.parse(JSON.stringify(wire.shift()[1])));if(n%2===0){const u=match.host.g.units.find(u=>u.id===info.unitId);u.hp=u.maxHp;for(const [,t]of match.advance(1/30))down.push([clock+.05,t])}while(down.length&&down[0][0]<=clock)Net.receive(down.shift()[1]);
 if(Net.session().started&&g.state==='playing'){g.update(1/60);const u=match.host.g.units.find(u=>u.id===info.unitId);if(n%6===0)err.push(Math.hypot(u.x-g.player.x,u.y-g.player.y))}}
err.sort((x,y)=>x-y);console.log('每秒 '+(sent/secs).toFixed(1)+' 条操作；自己看到的位置和服务器差 中位 '+err[err.length>>1].toFixed(0)+'，95% '+err[err.length*.95|0].toFixed(0)+'（英雄身宽 130）');
