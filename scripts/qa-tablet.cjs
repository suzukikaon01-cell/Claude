const path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{chromium}=require(process.env.PLAYWRIGHT||'playwright-core');
const tag=process.argv[2]||'current',dir=path.resolve(process.env.DIST||'dist'),out=path.resolve(process.env.OUT||'verification')+path.sep;
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{
 let f=decodeURIComponent(req.url.split('?')[0]).replace(/^\//,'')||'index.html';
 if(f==='api/config') f='config/current.json';
 if(f==='favicon.ico'){res.writeHead(204);return res.end()}const file=path.resolve(dir,f);
 if(!file.startsWith(dir+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.json':'application/json'})[path.extname(file)]||'application/octet-stream');
 if(f==='game.js')return res.end(fs.readFileSync(file,'utf8').replace('function frame(stamp){','function frame(stamp){if(window.testStep){window.testStep(stamp);requestAnimationFrame(frame);return}').replace('function draw(){','window.testEnv={get renderer(){return render3d},get view(){return view},get ctx(){return ctx}};function draw(){'));
 res.end(fs.readFileSync(file))
});
(async()=>{
 server.listen(0,'127.0.0.1');await require('node:events').once(server,'listening');
 const b=await chromium.launch({executablePath:process.env.EDGE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-background-timer-throttling','--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:1194,height:834},hasTouch:true,deviceScaleFactor:2,isMobile:true});
 p.on('pageerror',e=>{console.log(e.stack.slice(0,420));process.exitCode=1});
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))});
 await p.addInitScript(()=>localStorage.setItem('riftSound','0'));
 await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForFunction(()=>window.RoleQuestHost?.m);
 await p.evaluate(()=>RiftNet.game().selected='zero');
 await p.locator('#modeSR').click();await p.locator('#startBtn').click();
 await p.waitForTimeout(550);
 const info=await p.evaluate(()=>{
  const g=RiftNet.game(),us=g.units.filter(u=>u.type==='hero');g.spawnWave();
  const ms=g.units.filter(u=>u.type==='minion'&&u.lane===1);
  let px=7500,py=7500;
  for(let [i,u] of us.entries()){let a=i*Math.PI/5;
    Object.assign(u,{x:px+Math.round(295*Math.cos(a)),y:py+Math.round(216*Math.sin(a)),level:14,skillRanks:[5,5,2,2],items:['cleaver','heartsteel','trinity','deathcap'],angle:a+Math.PI});g.recalc(u);u.hp=u.maxHp=20000;u.renderPreviousX=u.x;u.renderPreviousY=u.y;
  }
  for(let [i,u] of ms.entries()){let a=i*Math.PI/6;u.x=px+170*Math.cos(a);u.y=py+145*Math.sin(a);u.renderPreviousX=u.x;u.renderPreviousY=u.y}
  g.player.x=px;g.player.y=py;g.camera.x=px;g.camera.y=py;g.updateHUD();
  const gl=document.createElement('canvas').getContext('webgl2'),dbg=gl.getExtension('WEBGL_debug_renderer_info');
  let counters={casts:0,damage:0};
  g.mechanics.core.on("AbilityCommitted",()=>counters.casts++);g.mechanics.core.on("DamageApplied",()=>counters.damage++);
  g.simulationClock.reset();g.time=0;g.state='playing';g.camera.x=px;g.camera.y=py;
  for(const u of us){u.skillPoints=0;u.cd=[0,0,0,0];u.hp=u.maxHp=9000}
  g.startAttack("hero");
  const r=testEnv.renderer,draw3d=r.render;let gpu=0;
  r.render=function(arg){let t=performance.now();draw3d.call(this,arg);gpu=performance.now()-t};
  let buf=[],last=0,i=0;
  window.testStep=stamp=>{
    const t0=performance.now();
    g.update(Math.max(0,Math.min(.05,(stamp-(last||stamp-8.33))*.001)));g.refreshRecasts();
    let t=performance.now();g.draw();let end=performance.now();
    if(g.time>1.4&&g.time<2&&!window.capture)window.capture=true;
    if(i++>=10)buf.push([stamp-last,gpu,end-t-gpu,end-t,t-t0,end-t0]);last=stamp;
    if(g.time>6||i>1800){
      let q=(col,f)=>buf.map(a=>a[col]).sort((a,b)=>a-b)[Math.floor(f*buf.length)],mean=buf.reduce((a,b)=>a+b[0],0)/buf.length;
      window.metrics={...counters,frames:i,logicP50:q(4,.5),cpuP95:q(5,.95),cpuP99:q(5,.99),engine:dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'unknown',hz:1000/mean,msP95:q(0,.95),submitP50:q(3,.5),submitP95:q(3,.95),webglP50:q(1,.5),overlayP50:q(2,.5),...r.stats()};
      window.testStep=()=>{}
    }
  };
  return [us.map(x=>x.hero),ms.length,g.time,window.innerWidth,window.innerHeight]
 });
 console.log(info);await p.waitForFunction(()=>window.metrics,null,{timeout:120000});
 let m=await p.evaluate(()=>metrics);console.log(m);fs.writeFileSync(out+tag+'.json',JSON.stringify(m,null,2));await p.screenshot({path:out+tag+'.png',scale:'css'});
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})