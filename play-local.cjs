'use strict';
// 只发布本包的 dist 到本机。不会重新编译工作簿或访问外部联机服务。
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'dist'),port=Number(process.env.PORT||4197);
const version=fs.readFileSync(path.join(dir,'config','current.js'),'utf8').match(/"version":"([^"]+)"/)[1];
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.mp4':'video/mp4','.ogg':'audio/ogg','.woff2':'font/woff2','.wasm':'application/wasm'};
const server=http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const fail=code=>{res.writeHead(code);res.end()};
 if(!['GET','HEAD'].includes(req.method))return fail(405);
 let u;try{u=decodeURIComponent(req.url.split('?')[0])}catch{return fail(400)}
 if(u==='/api/config'){res.setHeader('Content-Type','application/json; charset=utf-8');return res.end(JSON.stringify({version}))}
 if(u==='/')u='/index.html';
 if(!u.startsWith('/')||u.includes('..')||/[\\:\x00]/.test(u))return fail(400);
 const file=path.resolve(dir,'.'+u),ext=path.extname(file).toLowerCase();
 if(!file.startsWith(dir+path.sep)||!mime[ext])return fail(404);
 fs.stat(file,(err,stat)=>{
  if(err||!stat.isFile())return fail(404);
  const text=['.html','.js','.css','.json','.svg'].includes(ext);
  res.writeHead(200,{'Content-Type':mime[ext]+(text?'; charset=utf-8':''),'Content-Length':stat.size});
  if(req.method==='HEAD')return res.end();
  fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 })
});
const open=process.argv.includes('--open');
server.once('error',err=>{
 if(open&&err.code==='EADDRINUSE')server.listen(0,'127.0.0.1');
 else throw err
});
server.once('listening',()=>{
 const url='http://127.0.0.1:'+server.address().port+'/';
 console.log('Rift Arena V41  '+url);
 if(open&&process.platform==='win32')require('node:child_process').execFile('explorer.exe',[url],{windowsHide:true},()=>{});
});
server.listen(port,'127.0.0.1');
