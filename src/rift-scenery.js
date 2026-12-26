import * as T from 'three';
import {Facets,enamel,TAU} from './stonework.js';

// Build once per terrain revision. Use the same polygons that drive vision and pathfinding.
export function createScenery(scene,C){
 const M=C.map,ice=C.gameModeId==='ARAM',tiles=new Map(),mat=enamel(),meshes=[];
 let seed=53473;
 const r=()=>(seed=seed*16807%2147483647)/2147483647;
 const pick=a=>a[Math.floor(r()*a.length)];
 const tile=(x,z)=>{
   const key=Math.floor(x/1550)*128+Math.floor(z/1550);
   if(!tiles.has(key))tiles.set(key,new Facets());
   return tiles.get(key);
 };
 function rock(x,z,y,s,h,pit=false,moss=true){
   const f=tile(x,z),n=5+(r()>.6?1:0),a=r()*TAU,q=Array.from({length:n},()=>.78+r()*.35);
   const slab=ice?0x88a7bb:pit?0x57526a:pick([0x5a6864,0x666765,0x697575,0x5b696d]);
   const rim=ice?0xc9edf7:pit?0x827990:0x989782;
   const face=moss&&r()<.68?pick([0x4b6742,0x516d46,0x698045,0x325442]):slab;
   f.loft(x,z,n,[[y,s,0],[y+h*.24,s*1.02,0x273e41],[y+h*.87,s*.82,slab,s*.08,.09],
     [y+h,s*.7,rim,s*.14,.04],[y+h*1.06,0,face,s*.18]],a,0,q);
 }
 function fir(x,z,y,h){
   let f=tile(x,z),a=r()*TAU,c=pick([0x285849,0x336257,0x245745,0x204a45,0x255755]);
   // Offset tiers and descending tips give each bough a toothed silhouette.
   for(let l=0;l<4;l++){
     const s=h*(.39-l*.06),base=y+h*(.09+l*.18),tip=[x,base+h*.4,z];
     let pts=[];
     for(let j=0;j<12;j++){
       let u=a+TAU*j/12+l*.39,t=s*(j%2?.57:.85+r()*.24);
       pts.push([x+Math.cos(u)*t,base+(j%2?.12:r()*.06)*h,z+Math.sin(u)*t]);
     }
     for(let j=0;j<12;j++)f.tri(pts[j],pts[(j+1)%12],tip,ice?0x7d9fb2:c,
       (.6+.13*l)*(j%2?1.12:.88)+Math.cos(a+TAU*j/12+2)*.15,1.4);
   }
 }
 function lantern(x,z,y,crystal){
   let f=tile(x,z);
   f.loft(x,z,6,[[y,34,0],[y+10,35,0x455459],[y+17,26,0xc3a26b],[y+55,19,0x798585],[y+61,30,0xdec48b],[y+68,29,0x594f40],[y+72,19,0xeaa853],[y+79,16,crystal],[y+118,0,crystal,5]]);
   f.loft(x,z+10,4,[[y+73,13,0],[y+99,0,0xffec98,-3]]);
 }
 function petals(x,z,y){
   let f=tile(x,z),c=pick([0xeab673,0xffdaa2,0x93cafa,0xb394f5]);
   for(let i=0;i<10;i++){
     let u=x+r()*43-20,v=z+r()*43-20;
     f.tri([u-7,y,v],[u+7,y,v],[u+r()*26-12,y+r()*16+7,v-12],0x679040,.8,1.7);
     if(i%2)f.tri([u-4,y+9,v],[u+4,y+15,v+3],[u,y+14,v-7],c);
   }
 }
 const used=new Set();
 for(let w of M.walls){
   const p=w.polygonVertices;
   if(!p||w.collisionType==='TRANSPARENT_COLLISION_WALL')continue;
   const pit=w.kind==='pit',border=w.kind==='boundary',h=pit?81:border?62:48;
   const f=tile(w.x,w.y);
   for(let [a,b,c] of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(v.x,v.y)),[]))
     f.tri(...[a,b,c].map(i=>[p[i].x,h,p[i].y]),pit?0x313849:0x294138);
   const dir=T.ShapeUtils.isClockWise(p.map(v=>new T.Vector2(v.x,v.y)))?-1:1;
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],dx=b.x-a.x,dz=b.y-a.y,d=Math.hypot(dx,dz);
     const l=[a.x,0,a.y],u=[a.x,h,a.y],v=[b.x,0,b.y],t=[b.x,h,b.y];
     f.tri(l,u,t,0x344447);f.tri(l,v,t,0x293b3f);
     // The triangular outer boundary fans overlap. Decorate just the lane-facing edge.
     if(d<22||border&&i>=2)continue;
     let count=Math.max(1,Math.round(d/(pit?87:100)));
     for(let j=0;j<count;j++){
       let t=(j+.5)/count,s=40+r()*42,x=a.x+t*dx-dir*dz/d*s*.68,z=a.y+t*dz+dir*dx/d*s*.68;
       if(x<0||z<0||x>C.world||z>C.world||!M.wallContains(w,x,z))continue;
       let key=Math.round(x/48)*500+Math.round(z/48);
       if(used.has(key))continue;used.add(key);
       let lift=h*(1.15+r()*.9);
       rock(x,z,0,s,lift,pit,!pit);
       const ex=x+dir*dz/d*s*.94,ez=z-dir*dx/d*s*.94;
       if(r()>.26)rock(ex,ez,0,13+r()*22,10+r()*26,pit);
       if(!pit&&r()<.26)petals(ex,ez,8);
       if(!pit&&r()<.055)lantern(x,z,lift*.94,0xff943b);
     }
   }
   if(!pit){
     const xs=p.map(v=>v.x),zs=p.map(v=>v.y),l=Math.max(0,Math.min(...xs)),t=Math.max(0,Math.min(...zs)),
       right=Math.min(C.world,Math.max(...xs)),bottom=Math.min(C.world,Math.max(...zs));
     const spacing=border?145:122;
     for(let i=l;i<right;i+=spacing)for(let j=t;j<bottom;j+=spacing){
       let x=i+r()*spacing,z=j+r()*spacing;
       if(!M.wallContains(w,x,z)||!M.wallContains(w,x-51,z)||!M.wallContains(w,x+51,z)||!M.wallContains(w,x,z-51)||!M.wallContains(w,x,z+51))continue;
       let key=Math.round(x/95)*500+Math.round(z/95)+500000;
       if(used.has(key))continue;used.add(key);
       if(r()>.29)fir(x,z,h-5,125+r()*154);
       else rock(x,z,h-4,74+r()*61,30+r()*85);
     }
   }
 }
 // Low paving borders at the base gates; gaps align with the three lanes.
 if(C.gameModeId==='SR')for(const [team,p] of M.bases.entries()){
   const c=team?0xff6673:0x6eeaff;
   for(let i=0;i<40;i++){
     let a=(team?Math.PI:0)-Math.PI/2+Math.PI*i/80;
     if(i<=3||i>=37||Math.abs(i-20)<4)continue;
     let x=p.x+Math.cos(a)*1965,z=p.y+Math.sin(a)*1965,f=tile(x,z);
     f.loft(x,z,4,[[0,54,0],[13,52,0x434f55],[17,49,0x9e966c],[17,0,0x6a7773]],Math.PI/4,a);
     if([4,16,24,36].includes(i)){
       f.loft(x,z,8,[[0,63,0],[20,62,0x333f4b],[32,43,0xd1b27e],[102,34,0x75918f],[114,45,0xbda577],[117,0,0x475865]]);
       lantern(x,z,109,c);
     }
   }
 }
 for(const [idx,p] of (M.pits||[]).entries()){
   const c=idx?0x64ffdf:0xc68bff;
   for(let j=0;j<=10;j++){
     let a=p.opening+.89+j*(TAU-1.78)/10,x=p.x+p.r*Math.cos(a),z=p.y+p.r*Math.sin(a);
     let f=tile(x,z);
     f.loft(x,z,6,[[0,87,0],[125,86,0x323444],[140,82,0x997959],[193,63,0x63596b],[211,42,0xb0a779],[225,0,0x3a4054]]);
     if(j%2===0)f.loft(x,z,5,[[214,19,0],[238,34,0x3a395a],[306,0,c,35]],0,a);
     if(j===0||j===10)lantern(x,z,204,c);
   }
 }
 for(const c of M.camps||[]){
   if(!['blue','red'].includes(c.kind))continue;
   let color=c.kind==='red'?0xff7341:0x46edff;
   for(let i=0;i<7;i++){
     let a=TAU*i/7,x=c.x+Math.cos(a)*235,z=c.y+Math.sin(a)*235;
     rock(x,z,0,29,33,false,false);
     tile(x,z).loft(x,z,5,[[17,14,0],[39,16,color],[53+21*r(),0,color,12]],0,a);
   }
 }
 for(const b of M.bushes){
   const f=tile(b.x,b.y);
   for(let j=0;j<b.w*b.h/535;j++){
     const dx=(r()-.5)*b.w,dz=(r()-.5)*b.h,angle=b.angle||0;
     const x=b.x+dx*Math.cos(angle)-dz*Math.sin(angle),z=b.y+dx*Math.sin(angle)+dz*Math.cos(angle);
     if(M.brushContains&&!M.brushContains(b,x,z))continue;
     const h=35+48*r(),c=ice?0x729fb0:pick([0x396d48,0x427648,0x2a6245,0x607b40,0x226248]);
     for(let i=-2;i<3;i++){
       let dx=i*11+7,dy=r()*33-18;
       f.tri([x-7,0,z+4],[x+7,0,z-4],[x+dx,h*(.7+r()*.4),z+dy],c,.55,3.34);
     }
   }
 }
 // 泉台与附近岩石合批。内侧地面保持接近零高度，避免遮挡英雄脚部。
 for(const [team,p] of (M.fountains||[]).entries()){
   const x=p.x,z=p.y,R=p.radius,f=tile(x,z),a=team?-Math.PI/4:Math.PI*.75;
   const gem=team?0xff657d:0x4beeff,water=team?0x893455:0x127394,deep=team?0x371c39:0x0f3a54;
   const gold=0xe6bd78,trim=0xb08452,steel=0x647487,shade=0x29364b;
   const at=(r,t,h)=>[x+r*R*Math.cos(t),h,z+r*R*Math.sin(t)];
   f.loft(x,z,64,[[-2,R,0],[.05,R,gold],[.1,R*.969,trim],[.12,R*.948,gem],[.15,R*.82,deep],
     [.18,R*.812,gold],[.2,R*.52,shade],[.23,R*.51,gem],[.25,R*.49,deep],[.28,0,water]]);
   for(let i=0;i<32;i++){
     const t=a+i*TAU/32,w=TAU/32;
     for(let j=0;j<2;j++){
       const inner=j?.815:.522,outer=j?.938:.807,theta=t+j*w*.5;
       let b=at(inner,theta+.006,.35),c=at(inner,theta+w-.006,.35);
       let d=at(outer,theta+.005,.35),e=at(outer,theta+w-.005,.35);
       const tone=[0x567180,0x526579,0x476072,0x617584][i%4];
       f.tri(b,c,d,j?deep:tone);f.tri(d,c,e,j?water:tone,1.05);
     }
     let q=at(.89,t,.7),b=at(.87,t-.027,.7),d=at(.87,t+.027,.7);
     f.tri(q,b,d,gold);f.tri(at(i%4?.85:.76,t,.7),b,d,i%4?gold:gem);
     if(i%4===0){
       const m=at(.19,t,1),n=at(i%8?.6:.75,t,1);
       const b=at(.46,t-.13,1),d=at(.46,t+.13,1);
       f.tri(m,b,n,gem);f.tri(m,d,n,deep);
     }
   }
   // 远边三组晶柱和半月集水槽。向战场的一侧留空。
   for(let i of [-1,0,1]){
     let t=a+i*.86,[X,,Z]=at(.91,t,0),k=R/390*(i?.68:1);
     f.loft(X,Z,8,[[0,77*k,0],[16*k,75*k,shade],[20*k,69*k,gold],[41*k,63*k,steel],[49*k,70*k,trim],[56*k,70*k,gold],[57*k,60*k,deep],[58*k,0,water]]);
     f.loft(X,Z,6,[[56*k,0,0],[98*k,31*k,water],[162*k,27*k,gem],[213*k,0,0xd8ffff]],0,t);
     for(let j of [-1,1]){
       let [U,,V]=at(.94,t+j*.106,0);
       f.loft(U,V,5,[[33*k,19*k,0],[82*k,16*k,trim],[141*k,0,gold,7*k]],0,t);
     }
   }
 }
 for(const f of tiles.values()){
   if(!f.v.length)continue;
   const m=f.mesh(mat);scene.add(m);meshes.push(m);
 }
 tiles.clear();
 return {dispose(){for(let o of meshes){scene.remove(o);o.geometry.dispose()}mat.dispose()}};
}
