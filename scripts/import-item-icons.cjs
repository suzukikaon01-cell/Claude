// Copy the player's PNGs into the publication directory and rebuild the manifest.
// Example: node scripts/import-item-icons.cjs "D:\\my-icons"   (3031.png or infinity.png)
const fs=require('node:fs'),path=require('node:path');
const dist=path.resolve(__dirname,'../dist'),dst=path.join(dist,'assets/pc-items');
const src=process.argv[2]?path.resolve(process.argv[2]):dst;
if(src!==dst&&!fs.existsSync(src))throw Error('未找到图标目录');
const files=p=>fs.readdirSync(p,{withFileTypes:true}).filter(f=>f.isFile()&&/^[A-Za-z0-9_-]+\.png$/i.test(f.name)).map(f=>f.name).sort();
fs.mkdirSync(dst,{recursive:true});
if(src!==dst)for(const name of files(src)){
 const b=fs.readFileSync(path.join(src,name));
 if(b.length<33||!b.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))||b.readUInt32BE(16)!==b.readUInt32BE(20))throw Error(name+' 需要正方形 PNG');
 fs.writeFileSync(path.join(dst,name),b);
}
const index=Object.fromEntries(files(dst).map(f=>[f.slice(0,-4),'assets/pc-items/'+f]));
fs.writeFileSync(path.join(dist,'user-item-icons.js'),'window.RiftIconOverrides='+JSON.stringify(index)+';\n');
console.log('已登记 '+Object.keys(index).length+' 个装备图标');
