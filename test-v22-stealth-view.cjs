'use strict';
// 己方看隐身单位：模型大小不变、材质半透明，现身后换回原材质；共用材质本身不能被改动
const assert=require('assert'),fs=require('fs');
for(const [file,unit] of [['dist/renderer.js','u'],['src/renderer.js','u']]){
 const t=fs.readFileSync(file,'utf8'),a=t.indexOf('const ghostMats='),b=t.indexOf('function applyContact(',a);assert(a>0&&b>a,file);
 const {ghostModel}=new Function(t.slice(a,b)+';return{ghostModel}')();
 assert(t.includes('ghostModel(m,(u.invisible>0||!!u.v22State?.trick)&&!(u.death>0),')&&t.includes('brushAt(u)>=0)'),file+' 每帧检查隐身与进草');assert(!/invisible>0\?\.8/.test(t),file+' 隐身不缩小');
 const mat=o=>({userData:{},transparent:false,opacity:1,...o,clone(){return mat({transparent:this.transparent,opacity:this.opacity})}});
 const shared=mat(),glow=mat({transparent:true,opacity:.5}),ring={material:mat()},parts=[{material:shared},{material:shared},{material:glow},ring,{}],ringMat=ring.material;
 const model={groundRing:ring,root:{traverse:f=>parts.forEach(f)}};
 ghostModel(model,false);assert.equal(parts[0].material,shared);
 ghostModel(model,true);ghostModel(model,true);
 assert(parts[0].material!==shared&&parts[0].material.transparent&&Math.abs(parts[0].material.opacity-.38)<1e-9);assert.equal(parts[0].material,parts[1].material);assert(Math.abs(parts[2].material.opacity-.19)<1e-9);
 assert.equal(ring.material,ringMat);assert(shared.opacity===1&&!shared.transparent,'其他单位还在用的材质不变');
 ghostModel(model,false);assert.equal(parts[0].material,shared);assert.equal(parts[2].material,glow);
 ghostModel(model,false,true);assert.equal(parts[0].material.opacity,.5);assert.equal(parts[2].material.opacity,.25);
 ghostModel(model,true,true);assert.equal(parts[0].material.opacity,.38);
 ghostModel(model,false,false);assert.equal(parts[0].material,shared);
 const packed={groundRing:ring,root:model.root,skinBatch:{owns:new Set([parts[0]]),draw:{material:{opacity:1}}}};
 ghostModel(packed,false,true);assert.equal(packed.skinBatch.draw.material.opacity,.5);assert.equal(parts[0].material,shared);
 ghostModel(packed,false,false);assert.equal(packed.skinBatch.draw.material.opacity,1);assert.equal(parts[1].material,shared);
}
console.log('PASS 己方隐身半透明');
