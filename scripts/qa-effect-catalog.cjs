const path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{chromium}=require(process.env.PLAYWRIGHT||'playwright-core');
const tag=process.argv[2]||'current',dir=path.resolve(process.env.DIST||'dist'),out=path.resolve(process.env.OUT||'verification')+path.sep;
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{
 let f=decodeURIComponent(req.url.split('?')[0]).replace(/^\//,'')||'index.html';
 if(f==='api/config') f='config/current.json';
if(f==="favicon.ico"){res.writeHead(204);return res.end()}const file=path.resolve(dir,f);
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
 await p.waitForTimeout(550);await p.screenshot({path:out+'fountain24.png',scale:'css'});
 const info=await p.evaluate(async()=>{
   const g=RiftNet.game(),u=g.player,k=BattleReadout;
   const res={items:0,runes:0,heroes:0,empty:[],unavailable:[],pcKeys:0,unique:new Set};
   const inspect=async(r,kind)=>{
     const id=r.id;
     if(!r.name||!r.text||!r.icon)res.empty.push(id);
     const m=new Image();m.src=r.icon;try{await m.decode()}catch{res.unavailable.push(id)}
     res[kind]++;return m;
   }
   for(const d of GAME_CONFIG.items){
     const entry=k.describe(d.id,'item');res.unique.add(entry.icon);
     if(GAME_CONFIG.itemRiotIds22?.[d.id]||d.params?.riot_id||d.riotId)res.pcKeys++;
     k.itemView(u,d.id,g.time);await inspect(entry,'items')
   }
   for(const r of RUNE_DATA_V8.runes){k.runeView(u,r.key,g.time);await inspect(k.describe(r.key,'rune'),'runes')}
   res.unique=res.unique.size;
   window.testStep=()=>{};
   const ids=Object.keys(GAME_CONFIG.heroes);
   const heroes=ids.map(id=>g.hero(id,0,1,false));
   const apply=(rows)=>{
     for(let [i,h]of rows.entries()){
       h.x=7500+(i%5-2)*235;h.y=7400+Math.floor(i/5)*230;h.renderPreviousX=h.x;h.renderPreviousY=h.y;
       h.angle=Math.PI/2;h.items=['trinity','cleaver','heartsteel','deathcap'];g.recalc(h)
     }
     const renderer=testEnv.renderer; renderer.render({units:rows,player:u,cx:7500,cy:7510,w:testEnv.view.w,h:testEnv.view.h,scale:1,time:g.time,isVisible:()=>true});
     return renderer.stats()
   };
   for(let i=0;i<heroes.length;i+=10){
     let h=heroes.slice(i,i+10),st=apply(h);if(!st.packedParts)throw Error('unbatched');res.heroes+=h.length;
   }
   for(const h of heroes)h.x=500;
   const t=g.units.find(v=>v.type==='hero'&&v.team!==u.team);
   Object.assign(t,{x:u.x+220,y:u.y+37,renderPreviousX:u.x+220,renderPreviousY:u.y+37,hp:9999,maxHp:9999});
   u.items=['heartsteel','cleaver','trinity','deathcap','infinity','ZHONYAS_HOURGLASS'];
   g.recalc(u);g.updateHUD();g.time+=.18;g.draw();
   const core=g.mechanics.core;
   core.emit('ItemEffect',u,t,{itemId:'heartsteel',permanentHp:68});
   u.itemState.heartsteelHp=68;
   u.itemState.cooldowns.spellblade=g.time+1.5;
   core.emit('AbilityCommitted',u,t,{abilityId:3});core.flush?.();g.time+=.17;g.draw();
   res.ui=k.rows.map(r=>[r.id,r.value.count]);
   res.bursts=k.bursts.length;
   return res
 });
 console.log(info);
 if(info.heroes!==37||info.empty.length||info.unavailable.length)process.exitCode=1;
 await p.waitForTimeout(200);
 await p.evaluate(()=>RiftNet.game().draw());
 await p.screenshot({path:out+'cast24.png',scale:'css'});
 await p.locator('#effectToggle').click();
 await p.locator('#effectTabs button[title="心之钢"]').click();
 await p.screenshot({path:out+'readout24.png',scale:'css'});
 console.log('panel',await p.locator('#effectPanel').innerText());
 await p.locator('#effectClose').click();
 await p.locator('#shopBtn').click();await p.waitForTimeout(200);
 await p.screenshot({path:out+'shop24.png',scale:'css'});

 await p.locator('[data-shop-sell="0"]').click();
 const turn=p.locator('#armoryModel canvas');await turn.waitFor({timeout:5000});
 const rect=await turn.boundingBox();await p.mouse.move(rect.x+60,rect.y+30);await p.mouse.down();await p.mouse.move(rect.x+55,rect.y+25,{steps:5});await p.mouse.up();
 await p.screenshot({path:out+'armory24.png',scale:'css'});
 const review=await p.evaluate(()=>{
   let el=document.getElementById('armoryModel'),n=0;
   for(const it of GAME_CONFIG.items){
     showArmoryModel(el,it);
     if(window.armoryIssue)throw Error('gear '+it.id);
     n++;
   }
   return n;
 });
 console.log('inspected gear',review);
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})