// full 5v5 bot match. usage: sim.cjs repo seed swap(0/1) maxMin
const [,,root,seedS,swapS,maxS]=process.argv;process.chdir(root);const Module=require('module'),fs=require('fs');
let src=fs.readFileSync(root+'/test-harness.cjs','utf8').replace('window.test={','window.test={__seed(v){rngSeed=v},get __kills(){return kills},__hero:(id,t,l)=>hero(id,t,l),__init:(u,s)=>summoners.init(u,s),__units(v){units=v},__player(v){player=v},get __wave(){return wave},');
const rf=fs.readFileSync;fs.readFileSync=(f,...r)=>{let s=rf(f,...r);if(String(f)==='dist/game.js'){const rep=(a,b)=>{if(s.split(a).length!==2)throw Error('patch '+a);s=s.replace(a,()=>b)};rep('hz:120,','hz:'+(process.env.HZ||30)+',');rep('if(time-hudAt>.12){','if(false){');rep("if(state==='playing'&&time-checkpointAt>=60&&!checkpointPending)",'if(false)')}return s};
const m=new Module(root+'/zz.cjs');m.filename=root+'/zz.cjs';m.paths=[];m._compile(src,root+'/zz.cjs');
const seed=+seedS,swap=+swapS,max=(+maxS||40)*60;let s=seed*7919+17;const rnd=()=>{s=(s*48271)%2147483647;return s/2147483647};
Math.hypot=(a,b,c)=>c===undefined?Math.sqrt(a*a+b*b):Math.sqrt(a*a+b*b+c*c);const h=m.exports(),a=h.a,C=h.C;Math.random=rnd;h.env.RiftNet={equalBots:true};
a.reset('garen',true);a.setDifficulty('sovereign');
const P={top:['garen','darius','sett','illaoi','yasuo'],jungle:['khazix','masteryi','zed','talon','ekko'],mid:['lux','fizz','akali','katarina','zero'],adc:['caitlyn','jinx','ashe','vayne','ezreal'],support:['ana','zarya','dva','lux','garen']},R=Object.keys(P),L=[0,1,1,2,2];
const pick=o=>R.map((r,i)=>P[r].filter(x=>C.heroes[x])[(seed*(i+2)+o*(i+1)+o)%P[r].filter(x=>C.heroes[x]).length]);
let A=pick(0),B=pick(1);if(swap)[A,B]=[B,A];
a.__units(a.units.filter(u=>u.type!=='hero'));const hs=[];[A,B].forEach((T,t)=>T.forEach((id,i)=>{let u=a.__hero(id,t,L[i]);u.role=R[i];if(R[i]==='jungle')a.__init(u,['flash','smite']);u.player=false;hs.push(u)}));a.__player(hs[0]);a.__seed(seed*1009+swap*13+1);
const out={seed,swap,A,B,first:{},towers:[],meet:{},camps:0,stuck:0,errs:0};let T0=Date.now();const alive=u=>u.hp>0&&!(u.death>0);const tw=a.units.filter(u=>u.type==='tower'),nx=a.units.filter(u=>u.type==='nexus');let done=new Set,lastPos=new Map,stuck=new Map;
let next=1;const lvl={};
while(a.time<max&&a.state==='playing'&&nx.every(n=>n.hp>0)){try{a.update(1/30)}catch(e){out.errs++;out.err=String(e.stack).slice(0,300);if(out.errs>5)break}
 if(a.time>=next){next+=1;if(process.env.PROG&&next%60===0)console.error(Math.round(a.time/60),Math.round((Date.now()-T0)/1000)+'s','units',a.units.length,'min',a.units.filter(u=>u.type==='minion').length,'tl',[0,1].map(t=>tw.filter(u=>u.team===t&&u.hp>0).length).join(),'k',hs.map(u=>u.k).join());
  if(a.time<90)for(let l=0;l<3;l++)if(!out.meet[l]){let b=a.units.filter(u=>u.type==='minion'&&u.lane===l&&u.team===0&&alive(u)),r=a.units.filter(u=>u.type==='minion'&&u.lane===l&&u.team===1&&alive(u));for(const x of b){let y=r.find(y=>Math.hypot(x.x-y.x,x.y-y.y)<600);if(y){out.meet[l]=[Math.round(a.time),Math.round((x.x+y.x)/2),Math.round((x.y+y.y)/2)];break}}}
  for(const t of tw)if(!done.has(t)&&t.hp<=0){done.add(t);out.towers.push([Math.round(a.time),t.team,t.lane,t.tier])}
  for(const u of a.units)if((u.type==='hero'||u.type==='minion'&&!u.tentacle)&&alive(u)){if(h.C.map.queryWalls(u.x,u.y,1).some(w=>h.C.map.wallContains(w,u.x,u.y)))out.inWall=(out.inWall||0)+1;
   if(u.type==='minion'){let p=lastPos.get(u.id);if(p&&Math.hypot(p.x-u.x,p.y-u.y)<5&&!a.units.some(v=>v.team!==u.team&&v.team<2&&v.hp>0&&Math.hypot(v.x-u.x,v.y-u.y)<1100)){let n=(stuck.get(u.id)||0)+1;stuck.set(u.id,n);if(n===15){out.stuck++;(out.stuckAt??=[]).push([Math.round(u.x),Math.round(u.y),Math.round(a.time)])}}else stuck.set(u.id,0);lastPos.set(u.id,{x:u.x,y:u.y})}}
  for(const mm of[5,10,15,20])if(a.time>=mm*60&&!lvl[mm])lvl[mm]=hs.map(u=>[u.team,u.role,u.level,Math.round(u.cs||0),u.k])}
}
out.len=Math.round(a.time);out.win=nx[1].hp<=0?0:nx[0].hp<=0?1:-1;out.kills=[0,1].map(t=>hs.filter(u=>u.team===t).reduce((n,u)=>n+u.k,0));out.lvl=lvl;out.tl=[0,1].map(t=>tw.filter(u=>u.team===t&&u.hp>0).length);out.sec=Math.round((Date.now()-T0)/1000);out.obs=a.m.core.stats().observerErrors;console.log(JSON.stringify(out));
