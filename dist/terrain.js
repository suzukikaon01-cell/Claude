// Shared atlas for the arena, tactical map and fallback renderer. No gameplay RNG.
window.createRiftGround=function(C){
 if(C.gameModeId==='ARAM')return createARAMGround(C);
 const canvas=document.createElement('canvas'),size=C.mapTextureSize;
 canvas.width=canvas.height=size;
 const g=canvas.getContext('2d');
 if(!g.canvas?.width||typeof g.createPattern!=='function'||!g.createRadialGradient)return canvas;
 const M=C.map,k=2400/C.world,T=2*Math.PI,xy=p=>[p.x*k,p.y*k],line=p=>p.map(xy);
 let seed=213143;
 const r=()=>(seed=seed*16807%2147483647)/2147483647, pick=a=>a[Math.floor(r()*a.length)];
 g.scale(size/2400,size/2400);
 g.lineCap=g.lineJoin='round';
 function poly(p,close=false){
   g.beginPath();for(const [x,y] of p)g.lineTo(x,y);if(close)g.closePath();
 }
 function fill(c){g.fillStyle=c;g.fill()}
 function stroke(w,c){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 function haze(x,y,d,c){
   const a=g.createRadialGradient(x,y,0,x,y,d);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');
   g.fillStyle=a;g.fillRect(x-d,y-d,d*2,d*2);
 }
 function circle(x,y,d,c,w=0,start=0,end=T){
   g.beginPath();g.arc(x,y,d,start,end);w?stroke(w,c):fill(c);
 }
 function between(p,fn){
   for(let i=1;i<p.length;i++){
     let [x,y]=p[i-1],dx=p[i][0]-x,dy=p[i][1]-y,l=Math.hypot(dx,dy);
     if(l>0)fn(x,y,l,dx/l,dy/l);
   }
 }
 // Layered turf, flecks of leaf litter and exposed soil.
 g.fillStyle='#426642';g.fillRect(0,0,2400,2400);
 for(let i=0;i<1700;i++)haze(r()*2400,r()*2400,28+r()*176,pick(['#94a4486a','#163f3ca9','#61873b65','#173d39ad','#9b963659','#144a4199']));
 for(let i=0;i<11000;i++){
   let x=r()*2400,y=r()*2400;g.fillStyle=pick(['#aec95544','#c3db6f38','#123f3740','#114b4040']);
   for(let j=0;j<6;j++)g.fillRect(x+r()*16,y+r()*10,1+r()*4,1+r()*1.6);
 }
 const trails=M.trails||[];
 for(const t of trails){poly(line(t));for(let i=8;i>=0;i--)stroke(26+i*9,'#b6a26e17')}
 for(const p of M.clearings||[]){
   let [x,y]=xy(p);haze(x,y,122,'#918a5a');haze(x,y,75,'#786648df');
 }
 // 河道的水面分段：riverDry 之间没有水
 const course=M.river?.length?line(M.river):[],[dry0,dry1]=(M.riverDry||[Infinity,-Infinity]).map(v=>v*k),dry=s=>s>dry0&&s<dry1,waters=[],beds=[];
 {const part=(from,to)=>{const out=[];let s=0;between(course,(x,y,d,u,v)=>{const a=Math.max(from,s),b=Math.min(to,s+d);if(b>a){if(!out.length)out.push([x+u*(a-s),y+v*(a-s)]);out.push([x+u*(b-s),y+v*(b-s)])}s+=d});return out};if(M.riverDry){waters.push(part(0,dry0),part(dry1,1e9));beds.push(part(dry0,dry1))}else if(course.length)waters.push(course)}
 // Banks taper into the river rather than ending in a hard strip of blue.
 if(M.river?.length){
   let river=line(M.river),w=M.riverWidth*k;
   // 中路一段是干河床：只铺一层浅沙土，水分成两段各画各的
   for(const p of beds){poly(p);for(let j=6;j>=0;j--)stroke(w*.3+j*11,'#a3946112')}
   for(const p of waters){poly(p);for(let j=9;j>=0;j--)stroke(w-24+j*9,'#172f343c');
   for(let j=8;j>=0;j--)stroke(w-55+j*9,'#2d868956');
   for(let j=9;j>=0;j--)stroke(w*.06+j*w*.091,'#10395469');}
   let past=0;
   between(river,(x,y,d,u,v)=>{
     const s0=past;past+=d;
     for(let i=0;i<d*.89;i++){
       const f=d*r(),side=r()>.5?1:-1,b=(r()>.7?Math.pow(r(),.18):r())*w*.48*side,
        a=x+u*f-v*b,h=y+v*f+u*b,m=3+r()*18;
       const wet=!dry(s0+f),edge=h-r()*1.6;poly([[a,h],[a+m*.6,h+1],[a+m,edge]]);
       if(!wet){r();if(Math.abs(b)>w*.418){r();r()}continue}
       stroke(.55+r()*.9,Math.abs(b)>w*.35?'#8edbc256':'#86d9df33');
       if(Math.abs(b)>w*.418)circle(a+4*side,h,1+r()*3,pick(['#45645a','#5d7d67','#2a5859']));
     }
   });
 }
 // Slabs follow the direction of each lane. Chamfered edges catch the light.
 const slabs=['#918565','#887e62','#827c64','#988b6e','#82775f','#a19370'];
 for(let [i,path] of M.paths.entries()){
   let p=line(path);poly(p);
   const w=i===1?98:100;
   for(let j=10;j>=0;j--)stroke(w-35+j*9,'#b29b6f24');
   between(p,(x,y,d,u,v)=>{
     g.save();g.translate(x,y);g.rotate(Math.atan2(v,u));
     for(let j=-2;j<=2;j++){
       let a=0;
       while(a<d-6){
         let b=Math.min(d,a+14+r()*24),h=w/5,y=j*h-h*.5,t=2+r()*5;
         if(r()>.12+.18*Math.abs(j)){
           poly([[a+1,y+5],[a+t,y+1],[b-4,y],[b-1,y+t],[b-3,y+h-3],[b-9,y+h],[a+5,y+h-2]],true);
           g.globalAlpha=.82-.16*Math.abs(j);fill(pick(slabs));stroke(1.25,'#403f30a6');
           poly([[a+2,y+5],[a+t,y+1],[b-5,y+1]]);stroke(1,'#e5d79e90');g.globalAlpha=1;
         }
         a=b;
       }
     }
     for(let a=0;a<d;a+=4+r()*9){
       let h=(w*.47+r()*20)*(r()<.5?-1:1);haze(a,h,6+17*r(),pick(['#5d813cad','#768939c5','#466332bf']));
     }
     g.restore();
   });
 }
 // Concentric paving of bases and flooded epic pits.
 function masonry(x,y,d,count,h,palette){
   for(let i=0;i<count;i++){
     let a=T*i/count,b=T*(i+1)/count;
     g.beginPath();g.arc(x,y,d,a,b);g.arc(x,y,d-h,b,a,true);g.closePath();
     fill(pick(palette));stroke(1.3,'#242f3598');
     circle(x,y,d-1,'#ffebbb55',1,a+.013,b-.013);
   }
 }
 for(let [side,p] of M.bases.entries()){
   let [x,y]=xy(p),light=side?'#ff8766':'#59f2ff',d=Math.min(322,2040*k);
   haze(x,y,d*1.42,'#46585d');circle(x,y,d,'#485956');
   for(let j=d;j>=18;j-=23)masonry(x,y,j,Math.max(5,Math.round(j/6)),23,['#556764','#60736f','#5f736d','#697c77','#596f6b']);
   for(let j of [.97,.92,.64,.31]){
     circle(x,y,d*j,'#303c48',6);circle(x,y,d*j,'#ab9162',3.2);circle(x,y,d*j,light+'97',1.35);
   }
   for(let j=0;j<12;j++){
     g.save();g.translate(x,y);g.rotate(T*j/12+T/24);
     poly([[d*.83,0],[d*.93,-9],[d*.99,0],[d*.93,9]],true);fill('#35474c');stroke(2,'#c9af7a');
     circle(d*.93,0,3.5,light);g.restore();
   }
   haze(x,y,d*.8,light+'43');
 }
 for(const [i,p] of (M.pits||[]).entries()){
   let [x,y]=xy(p),d=p.r*k,a=i?'#31dbbe':'#af63ff';
   circle(x,y,d,'#102838');haze(x,y,d,i?'#277675':'#433465');
   masonry(x,y,d*.87,28,d*.17,['#243c49','#314650','#455758','#394e59']);
   for(let j=0;j<3;j++)circle(x,y,d*(.42+.115*j),a+'55',1.6);
   for(let j=0;j<8;j++){
     let b=T*j/8;
     circle(x,y,d*.77,a+'b3',2.25,b,b+.32);
     circle(x+d*.57*Math.cos(b),y+d*.57*Math.sin(b),2.5,a+'9e');
   }
   haze(x,y,d*.5,a+'44');
 }
 // Lilies, shoreline foam and gravel near the sheltered river bends.
 let past=0;if(M.river?.length)between(line(M.river),(x,y,d,u,v)=>{
   const s0=past;past+=d;
   for(let i=0;i<d/8;i++){
     let t=r()*d,b=(r()<.5?-1:1)*(M.riverWidth*k*.51+r()*14-6),X=x+u*t-v*b,Y=y+v*t+u*b;
     if(Math.abs(X+Y-2400)<113)continue;
     haze(X,Y,9+r()*18,'#4c715673');
     if(r()>.35){
       let a=2+r()*4;circle(X,Y,a,'#264347');circle(X-.5,Y-1,a*.86,pick(['#677b6c','#566864','#50625e']));
       circle(X-.5,Y-1,a*.74,'#9cafa2',.74,3.5,5.7);
     }else for(let j=0;j<4;j++){
       let dx=r()*12,dy=r()*12,q=2+r()*2;if(dry(s0+t))continue;circle(X+dx,Y+dy,q,'#618948',0,1,6.5);
       if(!j)circle(X+dx+1,Y+dy,1.7,'#dfb5da');
     }
   }
 });
 for(const p of M.camps||[]){
   if(p.kind!=='red'&&p.kind!=='blue')continue;
   let [x,y]=xy(p),c=p.kind==='red'?'#ff7642':'#56cfff';
   haze(x,y,95,'#132829eb');haze(x,y,77,c+'75');
   for(let a=0;a<T-.01;a+=T/3){circle(x,y,37,c+'bb',1.1,a,a+1.5);circle(x,y,42,c+'73',2,a-.12,a+1.0)}
 }
 for(const w of M.walls){
   if(w.collisionType==='TRANSPARENT_COLLISION_WALL')continue;
   const p=w.polygonVertices||w.poly;
   if(!p)continue;
   poly(line(p),true);
   for(let i=12;i>0;i--)stroke(i*4.8,'#071e2923');
   fill(w.kind==='pit'?'#414656':'#253f38');
 }
 for(const b of M.bushes){
   if(!b.polygonVertices)continue;
   poly(line(b.polygonVertices),true);stroke(12,'#142d2990');fill('#205544');
 }
 // Reusable multiscale pigment grain avoids per-frame texture generation.
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const t=tile.getContext('2d'),pixels=t.createImageData(256,256);
 for(let i=0;i<pixels.data.length;i+=4){
   let l=255*r();pixels.data.set([l,l,l,255],i);
 }
 t.putImageData(pixels,0,0);
 g.globalCompositeOperation='overlay';
 for(let scale of [.85,2.9,8.1,23]){
   g.save();g.scale(scale,scale);g.globalAlpha=scale<1?.135:.108;
   g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,2400/scale,2400/scale);g.restore();
 }
 return canvas;
};
