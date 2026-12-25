import chromium from '@sparticuz/chromium';import {chromium as pw} from 'playwright-core';import fs from 'fs';
const T0=Date.now(),say=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(0)+'s',...a);
const b=await pw.launch({executablePath:await chromium.executablePath(),args:[...chromium.args,'--no-proxy-server','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],headless:true});
const p=await b.newPage({viewport:{width:1000,height:700}});p.on('pageerror',e=>say('ERR',e.message.slice(0,300)));p.on('console',m=>{if(m.type()==='error')say('console',m.text().slice(0,200))});
await p.route('**/*',r=>{const u=r.request().url();if(!u.startsWith('http://127.0.0.1'))return r.abort();if(/\/game\.js/.test(u)){let s=fs.readFileSync('./dist/game.js','utf8');const i=s.lastIndexOf('})();');s=s.slice(0,i)+'window.__t={get player(){return player},get units(){return units},get state(){return state},get time(){return time},start:()=>start(),sel(v){selected=v;selectedMode="SR"},get cam(){return camera},step(n){for(let i=0;i<n;i++)updateStep(1/60)},view};'+s.slice(i);return r.fulfill({body:s,contentType:'text/javascript; charset=utf-8'})}return r.continue()});
p.on('requestfailed',r=>say('fail',r.url().slice(0,90)));p.on('requestfinished',r=>{if(process.env.V)say('ok',r.url().slice(-50))});
await p.goto('http://127.0.0.1:4173/index.html',{waitUntil:'commit'});say('loaded');await p.waitForFunction(()=>window.__t,null,{timeout:60000});say('ready');
say(await p.evaluate(()=>JSON.stringify({gl:!!window.Rift3D,t:!!window.__t,st:window.__t?.state})));
const cdp=await p.context().newCDPSession(p);const shot=async n=>{const {data}=await cdp.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(n+'.png',Buffer.from(data,'base64'));say('shot',n)};
await shot('lobby');
await p.evaluate(()=>{__t.sel('garen');__t.start();window.__wide=()=>{__t.view.baseScale=(window.__bs??=__t.view.baseScale)*.42;for(const e of document.querySelectorAll('body *'))if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden';}});say('started');await p.waitForTimeout(4000);
const pts=JSON.parse(process.argv[2]||'[["corner",1700,2100]]');
for(const [n,x,y] of pts){await p.evaluate(([x,y])=>{const u=__t.player;u.x=x;u.y=y;u.dest=null;u.hp=u.maxHp;__wide()},[x,y]);await p.waitForTimeout(6000);await shot(n)}
await b.close();
