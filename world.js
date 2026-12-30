// Original PC Rift inspired terrain; shared by physics, minimap and 3D rendering.
(()=>{
 const C=GAME_CONFIG,s=C.world/2400,point=([x,y])=>({x:x*s,y:y*s});
 // 峡谷、训练和冰桥各用独立的塔表。冰桥宽度已在地图配置中确定，射程不再二次乘缩放。
 const resist=60,common={modelScale:C.tower.modelScale,radius:C.tower.radius,
   range:750,interval:1.2,projectileSpeed:1200,armor:resist,mr:resist,visionRange:1350,trueSight:1100,
   heroRampPct:C.tower.heroRampPct,maxHeat:3,heroRampReset:5,armorPenPct:.3,backdoorGrace:3,
   meleeBonus:.2,minionMultiplier:.6,siegeMultiplier:.84,againstMinions:{melee:.45,caster:.70,super:.05,siege:[.14,.11,.08,.08]}};
 C.nexus={...C.nexus,hp:5500,armor:20,mr:0,attack:0,range:0,regen:20,backdoorRange:900};
 C.inhibitor={hp:4000,armor:20,mr:0,regen:15,respawnAfter:300,backdoorRange:900};
 C.rewardRadius=1200;C.firstBloodBonus=100;C.mageTowerApRatio=.6;
 C.siegeRules={startMinute:11,steps:4,resistLoss:15,goldLoss:10,bulwark:[30,35,40,45,50],duration:20,
   fortificationSeconds:300,fortificationReduction:.5,protectionRange:1400,localRange:1200,
   crystalWait:90,crystalHold:60,crystalGrow:240,crystalMin:[.02,.088],crystalMax:[.033,.189]};
 C.riftTowers={
   tower:{...common,hp:9000,attack:182},
   towerTiers:[
     {name:'外塔',position:.36,hp:9000,attack:182,maxAttack:350,peak:840,step:60,teamGold:50},
     {name:'二塔',position:.22,hp:5000,attack:187,maxAttack:427,peak:810,teamGold:25},
     {name:'高地塔',position:.10,hp:4750,attack:187,maxAttack:427,peak:810,teamGold:25,regen:3,gates:[.30,.75,1]}
   ].map(t=>({...t,armor:resist,mr:resist})),
   nexusTurret:{name:'主水晶守卫塔',hp:3500,attack:165,maxAttack:405,peak:810,teamGold:50,
     regen:6,gates:[.4,.7,1],respawnAfter:180,respawnHealth:.4},
   plateThresholds:[.90,.75,.55,.30,0],plateGold:120,towerKillGold:0,outerTowerBonus:300
 };
 // 单挑训练场的塔只缩短射程，其余和峡谷外塔相同
 C.duelTowers={...C.riftTowers,tower:{...C.riftTowers.tower,range:550}};
 // 冰桥各塔单独加固，镀层沿用峡谷，不继承峡谷外塔的晶化和开局减伤。
 if(C.aram)C.aram.tower_range_multiplier=1;
 C.aramTowers={
   tower:{...common,hp:4000,attack:185,armor:75,mr:75},
   towerTiers:[
     {name:'桥头外塔',hp:4000,attack:185,maxAttack:293,peak:540,armor:75,mr:75,lateResist:60,teamGold:150,teamXp:30},
     {name:'高地塔',hp:6500,attack:205,maxAttack:385,peak:540,armor:75,mr:75,teamGold:150,teamXp:70},
     {name:'水晶守卫塔',hp:4200,attack:195,maxAttack:375,peak:540,armor:75,mr:75,teamGold:150,teamXp:120}
   ],plateThresholds:[...C.riftTowers.plateThresholds],plateGold:C.riftTowers.plateGold,towerKillGold:0,outerTowerBonus:0
 };
 // 用实际塔射程和最偏的守卫塔算桥面，给英雄碰撞半径留出通行余量。
 if(C.aram){
  const a=C.aram,cy=a.bridge_center_y;
  const reach=Math.max(...a.tower_positions.flat().map(t=>Math.abs(t.y-cy)+C.aramTowers.tower.range));
  const width=2*Math.ceil((reach+80)/50)*50;
  for(const q of [...a.relic_positions,...a.portal_positions])q.y=cy+(q.y-cy)*width/a.bridge_width;
  a.bridge_width=width;
 }
 Object.assign(C,C.riftTowers);
 // V26 峡谷重排：以下坐标单位都是码（地图 15000×15000，左上角为原点），布局对照端游峡谷量取，轮廓自行绘制。
 // 只写蓝方一半，红方由中心旋转 180° 得到。G 把码换成 2400 网格。
 const G=points=>points.map(([x,y])=>[x/6.25,y/6.25]);
 const bases=[[240,2160],[2160,240]];
 // 小兵路线走在路中央；上路两座外塔之间绕过左上角的开阔地。
 const top=[bases[0],[205,1830],...G([[1240,10400],[1240,4300],[1330,3480],[1700,2620],[2620,1700],[3480,1330],[4300,1240],[10400,1240]]),[1830,205],bases[1]];
 const bottom=top.map(([x,y])=>[2400-y,2400-x]),mid=[bases[0],[520,1880],[850,1550],[1200,1200],[1550,850],[1880,520],bases[1]];
 const riverHalf=G([[2480,2600],[2800,3000],[3250,3650],[3600,4400],[3950,4950],[4550,5450],[5350,5900],[6300,6500]]);
 const river=[...riverHalf,[1200,1200],...riverHalf.map(([x,y])=>[2400-x,2400-y]).reverse()],paths=[top,mid,bottom].map(p=>p.map(point)),walls=[];
 function wallLine(points,width=48,kind='jungle'){for(let i=1;i<points.length;i++){let a=point(points[i-1]),b=point(points[i]);walls.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,w:Math.hypot(b.x-a.x,b.y-a.y)+12*s,h:width*s,angle:Math.atan2(b.y-a.y,b.x-a.x),kind})}}
 const mirror=points=>points.map(([x,y])=>[2400-x,2400-y]);
 // 蓝 buff 半区：上路与河道、中路之间。
 const blueWoods=[
   // 河口岩台，背面是魔沼蛙入口的凹口
   [[1950,3520],[2520,3780],[2830,4040],[3060,4450],[3390,5040],[3220,5080],[2870,4460],[2370,4460],[2170,4700],[2120,5060],[1720,5220],[1720,4200],[1810,3760]],
   // 魔沼蛙靠路一侧的弯墙
   [[1720,5650],[2190,5350],[2270,5700],[2190,6030],[1950,6230],[1870,6540],[2060,6840],[2600,6840],[2790,7230],[2590,7470],[2240,7160],[1720,6980]],
   // 魔沼蛙与蓝 buff 之间的立石
   [[2600,4990],[2760,4980],[2910,5330],[3010,5850],[3390,6400],[2950,6630],[2610,6540],[2490,6200],[2610,5750]],
   // 河岸月牙
   [[3620,5330],[3980,5650],[4480,5910],[4880,6110],[4760,6260],[4300,6250],[3850,6070],[3560,5770],[3490,5480]],
   // 蓝 buff 营地，开口朝西
   [[3790,6430],[4280,6530],[4450,6760],[4540,7330],[4150,7560],[3650,7600],[3130,7490],[3430,7170],[3630,7330],[3930,7340],[4130,7120],[4120,6850],[3970,6680],[3790,6630]],
   // 二塔内侧墙
   [[1720,7400],[2060,7490],[2430,7840],[2380,8250],[2450,8740],[2640,9150],[2480,9420],[1720,9360]],
   // 三狼外圈与高地口
   [[2850,7890],[3000,7920],[3070,8290],[3270,8640],[3620,9010],[4060,9210],[4650,9130],[4810,9330],[4100,10040],[3640,9760],[3010,9540],[3070,9240],[2980,8900],[2790,8610],[2770,8290]],
   // 三狼营地，开口朝西南
   [[3490,8180],[3700,7900],[4050,7790],[4410,7930],[4620,8260],[4590,8600],[4370,8870],[3990,8970],[4190,8720],[4220,8430],[4040,8150],[3750,8080]],
   // 基地围墙：上路口与中路口之间
   [[1975,10640],[2890,10190],[3700,10180],[3820,10520],[3400,10800],[2600,10850],[2050,11080]],
   // 中路一侧的长石
   [[4980,7550],[5170,7690],[5340,8050],[5380,8420],[5230,8950],[5050,8990],[4940,8830],[5030,8400],[5010,7950],[4910,7690]],
   // 中路河口立石
   [[5330,6590],[5800,6890],[6310,7270],[6300,7870],[5960,8170],[5480,7680],[5390,7300]]
 ].map(G);
 // 红 buff 半区：下路与河道、中路之间。
 const emberWoods=[
   // 中路河口长墙
   [[7520,8290],[7990,8820],[8610,9220],[8250,9190],[7760,8890],[7340,8460]],
   // 锋喙鸟营地，开口朝东南
   [[7030,8780],[7360,9090],[7890,9430],[7890,9770],[7590,9770],[7510,9500],[7160,9320],[6810,9430],[6680,9710],[6900,10180],[6660,10180],[6520,9900],[6120,9650]],
   // 基地围墙：中路口与下路口之间
   [[4150,11350],[4480,11020],[4700,11250],[4560,11800],[4330,12900],[4020,13150],[3860,12450]],
   // 中路二塔外侧
   [[6000,10080],[6170,10220],[5860,10680],[5710,11210],[5380,11390],[4950,10760],[5500,10230],[5800,10220]],
   // 红 buff 西侧弯石
   [[6620,10510],[6690,10930],[6840,11300],[7150,11560],[7210,11780],[7050,11960],[6800,11950],[6470,11680],[6290,11300],[6310,10950],[6440,10700]],
   // 红 buff 营地，开口朝西南
   [[7200,10600],[7600,10340],[8200,10270],[8680,10340],[8710,10560],[8640,10760],[8720,11040],[8440,11420],[8040,11550],[8270,11260],[8260,10900],[8040,10700],[7740,10670],[7480,10850],[7380,11170],[7230,10930]],
   // 石甲虫西侧立石
   [[5550,11780],[6000,11570],[6150,11890],[6440,12270],[6110,12620],[6030,12900],[6080,13280],[5760,13280],[5700,12400]],
   [[6900,12460],[7110,12460],[7450,12780],[7940,13030],[7940,13280],[6460,13280],[6400,12950],[6610,12600]],
   // 石甲虫营地，开口朝南
   [[7760,11890],[8500,11910],[9150,11690],[9540,11970],[10160,12150],[10140,12360],[9750,12270],[9300,12330],[8890,12490],[8720,12230],[8440,12150],[8170,12320],[8120,12650],[7730,12500],[7650,12250]],
   [[8330,13090],[8700,13060],[9010,12940],[9220,13280],[8330,13280]],
   [[9420,12800],[9750,12690],[10050,12770],[10230,12900],[10600,12900],[10780,13020],[10880,13280],[9730,13280],[9620,13060]],
   // 下路河口岩台
   [[11220,11740],[11870,12250],[11810,12720],[11620,13010],[11370,13180],[11200,12700],[10780,12080],[10950,11840]]
 ].map(G);
 // Clip sharp corners without using the bounding rectangle as the hitbox.
 const bevel=poly=>poly.flatMap(([x,y],i)=>[-1,1].map(d=>{
   const [a,b]=poly[(i+d+poly.length)%poly.length],t=Math.min(.18,13/Math.hypot(a-x,b-y));
   return [x+(a-x)*t,y+(b-y)*t];
 }));
 function inside(pts,x,y){let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){let a=pts[i],b=pts[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c}
 // 墙的 x/y 取多边形内部的点（细长弯墙的外接矩形中心可能落在墙外）。
 function block(poly,kind='jungle'){let pts=poly.map(point),xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),cx=(x0+x1)/2,cy=(y0+y1)/2;
  if(!inside(pts,cx,cy)){let best=null;for(let i=1;i<20&&!best;i++)for(let j=1;j<20;j++){let x=x0+(x1-x0)*i/20,y=y0+(y1-y0)*j/20;if(inside(pts,x,y)){let d=Math.hypot(x-cx,y-cy);if(!best||d<best.d)best={x,y,d}}}if(best){cx=best.x;cy=best.y}}
  walls.push({x:cx,y:cy,w:x1-x0,h:y1-y0,angle:0,kind,poly:pts})}
 for(const p of [...blueWoods,...emberWoods]){let q=bevel(p);block(q);block(mirror(q))}
 // 史诗坑：上为虚空/男爵，下为巨龙。坑壁一圈，外面包着整块山体，出口朝河道。
 const pits=[[5050,4400],[9950,10600]].map(([x,y],i)=>({x,y,r:730,opening:(130-180*i)*Math.PI/180}));
 {const p=pits[1],lip=38*Math.PI/180,arc=(r,from,to,n)=>Array.from({length:n+1},(_,i)=>{const a=p.opening+from+(to-from)*i/n;return [p.x+Math.cos(a)*r,p.y+Math.sin(a)*r]});
  const mass=G([[9060,9580],[9500,9660],[9960,9830],...arc(745,-lip,lip-Math.PI*2,14),[10760,10380],[11000,10750],[11270,11190],[11190,11310],[10850,11350],[10600,11480],[10460,11790],[10050,11710],[9600,11430],[9270,11050],[9120,10600],[9050,10250],[8800,9850]]);
  block(mass);block(mirror(mass));
  const ring=G(arc(730,lip,Math.PI*2-lip,14));wallLine(mirror(ring),27,'pit');wallLine(ring,27,'pit')}
 const clip=([x,y])=>[Math.max(-20,Math.min(2420,x)),Math.max(-20,Math.min(2420,y))],FAR=420;
 // 上下路外缘：直线段贴路，拐角外扩成弧形开阔地并留一个小凹湾，三片草沿外缘排开。
 const rimHalf=G([[306,13625],[1006,12506],[896,11480],[776,10400],[776,3900],[800,3350],[930,2850],[1200,2330],[1000,1900],[1100,1460]]);
 const rim=[...rimHalf,...rimHalf.map(([x,y])=>[y,x]).reverse()];
 function boundary(line){for(let i=1;i<line.length;i++){let a=line[i-1],b=line[i],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],out=([x,y])=>{let dx=x-1200,dy=y-1200,k=1220/Math.max(Math.abs(dx),Math.abs(dy));return [1200+dx*k,1200+dy*k]};
   block([a,m,b,out(b),out(m),out(a)],'boundary')}}
 // 基地外角：泉台后方封口。
 function baseCap(path){for(let [x,y,ax,ay] of [[...path[0],...path[1]],[...path.at(-1),...path.at(-2)]]){let l=Math.hypot(ax-x,ay-y),dx=(x-ax)/l,dy=(y-ay)/l,nx=-dy,ny=dx,wide=192;if(nx*(x-1200+(ax-x)/2)+ny*(y-1200+(ay-y)/2)<0){nx=-nx;ny=-ny}
   block([[x+nx*wide,y+ny*wide],[x+nx*wide+dx*FAR*.5,y+ny*wide+dy*FAR*.5],[x+nx*wide+dx*FAR,y+ny*wide+dy*FAR],[x+nx*FAR+dx*FAR,y+ny*FAR+dy*FAR],[x+nx*FAR+dx*FAR*.5,y+ny*FAR+dy*FAR*.5],[x+nx*FAR,y+ny*FAR]].map(clip),'boundary')}}
 boundary(rim);boundary(mirror(rim));baseCap(top);baseCap(bottom);
 const camps=Object.fromEntries(Object.entries({gromp:[2230,6470],blue:[3750,6970],wolves:[3850,8420],krugs:[8440,12470],red:[7870,11010],raptors:[7120,9720]}).map(([k,p])=>[k,G([p])[0]]));
 const clearings=[...Object.values(camps),...G([[1700,1750],[2150,2150]])];
 const trails=[
   [[1240,5430],[2150,5230],[2430,5150],[2420,5750],[2330,6150],[2230,6500],[2950,6900],[3750,6970]],
   [[3400,3900],[3100,5250],[3280,5950],[3650,6330],[4900,6480]],[[2520,4650],[2350,5200]],
   [[1240,7200],[2050,7270],[2630,7700],[3300,7780],[4650,7680],[4950,7150],[4930,6400],[5100,6000]],
   [[2630,7700],[2580,8300],[2820,9100],[2820,9700]],[[3300,7780],[3300,8250],[3850,8420],[4080,9080],[4800,8900],[4780,8200],[4650,7680]],[[5000,9200],[5650,8400],[5150,7300],[4950,7150]],
   [[6230,13760],[6250,13000],[6500,12250],[7300,12180],[7440,11900],[7050,11300],[6950,10450],[7120,9720]],
   [[7440,11900],[7870,11010],[8000,11650],[8900,11550],[8900,10700],[8650,9900],[8200,9650],[8800,9350]],
   [[6330,9950],[6200,10650],[6050,11350],[6500,12250]],[[6300,9000],[7100,8400],[7800,9150],[8200,9650]],[[8200,9950],[7100,10250],[6950,10450]],
   [[8130,13760],[8130,12900],[8440,12470],[9250,12600],[10250,12550],[11000,13000],[11200,13760]],[[9250,12600],[9450,13760]],
   [[8900,11550],[9700,11870],[10500,12050],[10750,11650],[11300,11520]],[[10500,12050],[10250,12550]]
 ].map(G);
 // [x,y,宽,高,朝向角度]。前三片在上路外塔之间的外缘；之后依次是边路二塔旁、河道、蓝区、红区，最后一片横跨中路旁的河口。
 const bushes=[
   [1160,2860,260,440,20],[1560,1960,300,420,45],[2860,1160,260,440,70],
   [920,7050,240,520,2],[7850,14070,520,240,-2],
   [2760,3200,300,460,-35],[4980,6400,440,230,32],[6060,6620,440,260,34],
   [2520,4690,330,300,3],[2000,5290,380,230,-30],[3230,5480,230,420,-14],[2960,7330,250,420,28],[4740,7760,220,440,6],
   [6930,10470,250,360,8],[8900,10760,250,420,-8],[8400,11720,460,230,-12],[5610,11570,430,230,-26],[7000,12200,440,220,14],[10530,12060,420,230,-35],[9400,13090,240,380,-28],
   [6750,6845,1240,240,-43]
 ].map(([x,y,w,h,a])=>[x/6.25,y/6.25,w/6.25,h/6.25,a]);
 const brush=bushes.concat(bushes.map(([x,y,w,h,a])=>[2400-x,2400-y,w,h,a]));
 // 河道在中路断开：石板路和它两边到河口草丛为止都是干地，水从草丛那里才开始。riverDry 是沿河中线的路程（起、止），
 // riverSkew 是水边和河道垂直线的夹角：水边是一条直线，和草丛平行，正好压在草丛靠中路的一侧
 const riverLine=river.map(point),riverLength=riverLine.slice(1).reduce((v,p,i)=>v+Math.hypot(p.x-riverLine[i].x,p.y-riverLine[i].y),0),RIVER_DRY=[riverLength/2-890,riverLength/2+890],RIVER_SKEW=Math.PI*47/180-Math.atan2(1000,1200);
 /** 两处水边：每处一个点和朝向中路（干地）的单位方向。地面贴图、传导结算和画面都用它；地图转 180 度后照样成立 */
 window.riverCut=map=>{const r=map?.river,d=map?.riverDry;if(!d||!(r?.length>1))return[];return d.map((at,k)=>{let s=0,i=1;for(;i<r.length;i++){const l=Math.hypot(r[i].x-r[i-1].x,r[i].y-r[i-1].y);if(s+l>=at||i===r.length-1){const f=(at-s)/l,a=Math.atan2(r[i].y-r[i-1].y,r[i].x-r[i-1].x)+(map.riverSkew||0),q=k?-1:1;return{x:r[i-1].x+(r[i].x-r[i-1].x)*f,y:r[i-1].y+(r[i].y-r[i-1].y)*f,nx:Math.cos(a)*q,ny:Math.sin(a)*q}}s+=l}})};
 C.map={name:'裂境峡谷 · 端游布局',bases:bases.map(point),paths,river:river.map(point),riverDry:RIVER_DRY,riverSkew:RIVER_SKEW,campLayout:camps,riverWidth:150*s,walls,pits,camps:[],clearings:clearings.concat(mirror(clearings)).map(point),trails:trails.concat(trails.map(mirror)).map(p=>p.map(point)),bushes:brush.map(([x,y,w,h,degrees],id)=>({id,...point([x,y]),w:w*s,h:h*s,degrees}))};
 C.map.wallContains=(w,x,y,r=0)=>{let dx=x-w.x,dy=y-w.y,c=Math.cos(w.angle||0),sn=Math.sin(w.angle||0);return Math.abs(dx*c+dy*sn)<w.w/2+r&&Math.abs(-dx*sn+dy*c)<w.h/2+r};
 // Spatial bins accelerate terrain checks without changing collision geometry.
 const originalWalls=walls,cells=new Map,cellSize=400;
 for(let w of walls){let c=Math.abs(Math.cos(w.angle)),sn=Math.abs(Math.sin(w.angle)),rx=(w.w*c+w.h*sn)/2,ry=(w.w*sn+w.h*c)/2;for(let x=Math.floor((w.x-rx)/cellSize);x<=Math.floor((w.x+rx)/cellSize);x++)for(let y=Math.floor((w.y-ry)/cellSize);y<=Math.floor((w.y+ry)/cellSize);y++){let key=x+','+y;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(w)}}
 C.map.queryWalls=(x,y,r=0)=>{if(C.map.walls!==originalWalls)return C.map.walls;let result=new Set;for(let i=Math.floor((x-r)/cellSize);i<=Math.floor((x+r)/cellSize);i++)for(let j=Math.floor((y-r)/cellSize);j<=Math.floor((y+r)/cellSize);j++)for(let w of cells.get(i+','+j)||[])result.add(w);return [...result]};
})();
