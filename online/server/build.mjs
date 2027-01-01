// 把网页版的对战逻辑打包成服务器能跑的一个文件。
// 直接读取 dist/index.html 里的脚本顺序，新增英雄或装备脚本会自动带上，不用另外维护清单。
// 用法：node online/server/build.mjs（esbuild 随 wrangler 一起装好，见 README）
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';import {createHash} from 'node:crypto';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../..'),dist=path.join(root,'dist');
const require=createRequire(process.env.ONLINE_TOOLS?path.join(process.env.ONLINE_TOOLS,'x.js'):import.meta.url);let esbuild;
// 只负责画面、声音和菜单的脚本，服务器不需要
const SKIP=new Set(['user-item-icons','battle-readout','arena-icons','renderer','hero-pose-v20','heroes-v22-models','lol-heroes-v22-models','ow-heroes-v22-models','ow-duo-v22-models','plant-heroes-v28-models','mh-lightbowgun-v28-models','mh-huntinghorn-v28-models','dos-geopyro-v28-models','kof-kyo-v28-models','kof-iori-v28-models','kof-orochi-v28-models','dos-hydroaero-v28-models','hajimi-v41-models','v8-ui','runes-sync-v19','audio-v10','hero-voices-v22','hero-sounds-v22','fullscreen-v20','scroll-v20','scoreboard-v20','death-recap-v20','skill-fx-v21','map-debug-v14']);
// 测试用的完整版：除了 WebGL 和菜单，画面脚本也打包进来，用来核对两边画得一样
const FULL=process.env.RIFT_FULL==='1';if(FULL)for(const n of ['hero-pose-v20','audio-v10','hero-voices-v22','hero-sounds-v22','death-recap-v20','skill-fx-v21'])SKIP.delete(n);
export function scripts(){const html=fs.readFileSync(path.join(dist,'index.html'),'utf8');return [...html.matchAll(/<script src="([\w./-]+)\.js(?:\?[^"]*)?"/g)].map(m=>m[1]).filter(n=>!SKIP.has(n)&&!n.startsWith('net-'))}
const read=n=>fs.readFileSync(path.join(dist,n+'.js'),'utf8'),names=scripts(),body=(FULL?'if(window.NET_CLIENT){\n'+read('net-client')+'\n}\n':'')+names.map(n=>'// ---- '+n+'.js\n{\n'+read(n)+'\n}\n').join('');
const globals=new Set;for(const m of body.matchAll(/window\.([A-Za-z_$][\w$]*)\s*(?:=(?!=)|\?\?=|\|\|=)/g))globals.add(m[1]);if(FULL)globals.add('Rift3D');
// 各脚本之间互相引用的全局名字，在服务器上统一改成从这一局自己的 window 里取
const define=Object.fromEntries([...globals].map(g=>[g,'window.'+g]));
const HOST=['document','location','sessionStorage','localStorage','performance','requestAnimationFrame','cancelAnimationFrame','alert','navigator','matchMedia','Image','AudioContext','devicePixelRatio','setTimeout','clearTimeout','setInterval','clearInterval'];
// Math.hypot 在 V8 里比开平方慢好几倍，对战里每秒要算上百万次距离；服务器上换成等价的开平方（只在最后一位小数上有差别）
const fast=body.replaceAll('Math.hypot(','__hyp(');
const source='const __hyp=(a,b,c)=>c===undefined?Math.sqrt(a*a+b*b):Math.sqrt(a*a+b*b+c*c);\nexport function createSim(window){\nconst {'+HOST.join(',')+'}=window;\n'+fast+'\nreturn window;\n}\n';
// 网页和服务器是不是同一版：把网页里每个脚本的名字和 ?v= 版本号连起来算一个指纹，玩家的网页用同样的办法算（net-lobby.js）
export function rules(){const html=fs.readFileSync(path.join(dist,'index.html'),'utf8'),list=[...html.matchAll(/<script src="([\w./-]+\.js(?:\?[^"]*)?)"/g)].map(m=>m[1]).filter(n=>!n.startsWith('net-'));let a=2166136261;for(const c of list.join())a=Math.imul(a^c.charCodeAt(0),16777619);return (a>>>0).toString(16)}
const configVersion=JSON.parse(fs.readFileSync(path.join(dist,'config/current.json'),'utf8')).version;
export async function build({outdir=path.join(here,'dist'),minify=true,entry='worker.mjs'}={}){
 esbuild??=require('esbuild');fs.mkdirSync(outdir,{recursive:true});
 const result=await esbuild.build({entryPoints:[path.join(here,entry)],bundle:true,format:'esm',target:'es2024',platform:'neutral',external:['cloudflare:*'],outfile:path.join(outdir,path.basename(entry).replace(/\.mjs$/,'.js')),minifySyntax:minify,minifyWhitespace:minify,charset:'utf8',logLevel:'warning',logOverride:{'duplicate-object-key':'silent'},metafile:true,
  plugins:[{name:'rift-sim',setup(b){b.onResolve({filter:/^rift-sim$/},()=>({path:'rift-sim',namespace:'rift'}));b.onLoad({filter:/.*/,namespace:'rift'},async()=>{
   const t=await esbuild.transform(source,{define,loader:'js',format:'esm',charset:'utf8',logLevel:'error'});return{contents:t.code+'\nexport const CONFIG_VERSION='+JSON.stringify(configVersion)+';export const RULES='+JSON.stringify(rules())+';',loader:'js'}})}}]});
 return {files:Object.entries(result.metafile.outputs).map(([f,o])=>[f,o.bytes]),scripts:names.length};
}
// 直连用的房主程序：和服务器同一套代码，打包成网页里的后台线程 dist/net-host.js。开头记下用了哪些内容，改了没重新打包能查出来
const HOSTJS=path.join(dist,'net-host.js'),inputs=()=>{const h=createHash('sha256');for(const f of [...names.map(n=>path.join(dist,n+'.js')),...['browser-host','match','host','snapshot','browser-stub','build'].map(n=>path.join(here,n+'.mjs')),path.join(dist,'config/current.json')])h.update(fs.readFileSync(f,'utf8').replaceAll('\r\n','\n'));return h.update(rules()).digest('hex').slice(0,16)};
export const hostFresh=()=>fs.existsSync(HOSTJS)&&fs.readFileSync(HOSTJS,'utf8').slice(0,200).includes(inputs());
async function buildHost(){const out=path.join(here,'dist');await build({outdir:out,entry:'browser-host.mjs'});fs.writeFileSync(HOSTJS,'// 自动生成，不要手改：node online/server/build.mjs host　来源 '+inputs()+'\n'+fs.readFileSync(path.join(out,'browser-host.js'),'utf8'));console.log('dist/net-host.js',fs.statSync(HOSTJS).size)}
if(process.argv[2]==='rules')console.log(rules());
else if(process.argv[2]==='check'){const ok=hostFresh();console.log(ok?'dist/net-host.js 是最新的':'dist/net-host.js 过期了，请运行 node online/server/build.mjs host');if(!ok)process.exitCode=1}
else if(process.argv[2]==='host')await buildHost();
else if(process.argv[1]===fileURLToPath(import.meta.url))console.log(await build({entry:process.argv[2]||'worker.mjs',minify:process.env.RIFT_MIN!=='0'}));
