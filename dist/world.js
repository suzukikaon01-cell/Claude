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
 // 冰桥五人对五人，血量按基础值加五份敌方英雄系数。
 if(C.aram)C.aram.tower_range_multiplier=1;
 C.aramTowers={
   tower:{...common,hp:2550,attack:185},
   towerTiers:[
     {name:'桥头外塔',hp:1300+5*250,attack:185,maxAttack:293,peak:540,armor:60,mr:60,teamGold:150,teamXp:30},
     {name:'高地塔',hp:3900+5*250,attack:205,maxAttack:385,peak:540,armor:63,mr:63,teamGold:150,teamXp:70},
     {name:'水晶守卫塔',hp:1800+5*250,attack:195,maxAttack:375,peak:540,armor:60,mr:60,teamGold:150,teamXp:120}
   ],plateThresholds:[],plateGold:0,towerKillGold:0,outerTowerBonus:0
 };
 Object.assign(C,C.riftTowers);
 const bases=[[240,2160],[2160,240]],top=[bases[0],[205,1830],[190,1330],[195,840],[230,510],[360,300],[620,220],[1080,190],[1570,195],[1910,210],bases[1]];
 const bottom=top.map(([x,y])=>[2400-y,2400-x]),mid=[bases[0],[520,1880],[850,1550],[1200,1200],[1550,850],[1880,520],bases[1]];
 const river=[[230,310],[433,537],[538,695],[676,852],[829,961],[978,1030],[1200,1200],[1422,1370],[1571,1439],[1724,1548],[1862,1705],[1967,1863],[2170,2090]],paths=[top,mid,bottom].map(p=>p.map(point)),walls=[];
 function wallLine(points,width=48,kind='jungle'){for(let i=1;i<points.length;i++){let a=point(points[i-1]),b=point(points[i]);walls.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,w:Math.hypot(b.x-a.x,b.y-a.y)+12*s,h:width*s,angle:Math.atan2(b.y-a.y,b.x-a.x),kind})}}
 const mirror=points=>points.map(([x,y])=>[2400-x,2400-y]);
 // Map units below are 1/2400 of the field. Each jungle has a distinct route graph.
 const LW=62;
 const blueWoods=[
   [[291,547],[354,601],[384,704],[362,786],[309,842],[264,821],[272,685]],
   [[260,934],[308,904],[329,954],[303,1050],[316,1134],[277,1203],[254,1176]],
   [[260,1300],[312,1270],[349,1321],[327,1400],[346,1492],[311,1585],[267,1610]],
   [[415,814],[482,782],[558,855],[597,941],[565,1000],[497,963],[414,965],[384,902]],
   [[414,1144],[456,1075],[498,1064],[501,1157],[547,1202],[642,1210],[659,1256],[599,1281],[486,1242]],
   [[671,1014],[725,1001],[782,1056],[824,1167],[782,1212],[726,1179],[704,1095]],
   [[874,1100],[929,1114],[1008,1173],[975,1234],[912,1226],[863,1164]],
   [[794,1283],[891,1302],[820,1383],[720,1487],[643,1496],[654,1450],[734,1372],[736,1321]],
   [[435,1375],[490,1347],[515,1409],[594,1483],[566,1555],[475,1536],[411,1452]],
   [[316,1701],[462,1630],[592,1629],[612,1683],[545,1728],[417,1735],[328,1772]]
 ];
 const emberWoods=[
   [[674,1761],[745,1702],[797,1736],[761,1830],[725,2018],[676,2059],[646,1951]],
   [[859,1651],[949,1555],[994,1603],[970,1689],[912,1772],[853,1738]],
   [[1026,1452],[1094,1378],[1152,1381],[1212,1446],[1198,1548],[1156,1585],[1140,1470],[1087,1442]],
   [[1237,1347],[1306,1315],[1366,1356],[1362,1410],[1303,1453],[1260,1423]],
   [[1033,1715],[1084,1656],[1189,1634],[1261,1602],[1322,1628],[1334,1666],[1229,1670],[1158,1733],[1151,1815],[1083,1820]],
   [[1213,1845],[1335,1833],[1386,1808],[1450,1865],[1421,1917],[1326,1932],[1256,1919]],
   [[833,1972],[892,1884],[1039,1897],[1120,1976],[1099,2027],[999,2022],[910,2054]],
   [[1541,1931],[1616,1901],[1736,1899],[1792,1928],[1768,1963],[1688,1954],[1570,1991]],
   [[1901,1935],[1983,2015],[1969,2081],[1843,2100],[1777,2047],[1831,1982]],
   [[911,2139],[961,2100],[1115,2116],[1227,2085],[1296,2112],[1268,2143]],
   [[1386,2137],[1401,2092],[1534,2068],[1622,2024],[1678,2064],[1677,2120],[1550,2145]]
 ];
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
 const clip=([x,y])=>[Math.max(-20,Math.min(2420,x)),Math.max(-20,Math.min(2420,y))],FAR=420;
 function boundary(path){let n=[];for(let i=1;i<path.length;i++){let [ax,ay]=path[i-1],[bx,by]=path[i],dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,mx=(ax+bx)/2-1200,my=(ay+by)/2-1200;if(nx*mx+ny*my<0){nx=-nx;ny=-ny}n.push([nx,ny,dx/l,dy/l]);
   // 基地两角单独打开泉台空间，半条线后收回原来的边界。
   const wa=i===1?192:LW,wb=i===path.length-1?192:LW;
   let q=[[ax+nx*wa,ay+ny*wa],[(ax+bx)/2+nx*LW,(ay+by)/2+ny*LW],[bx+nx*wb,by+ny*wb],[bx+nx*FAR,by+ny*FAR],[(ax+bx)/2+nx*FAR,(ay+by)/2+ny*FAR],[ax+nx*FAR,ay+ny*FAR]].map(clip);block(q,'boundary')}
  for(let i=1;i<n.length;i++){let [x,y]=path[i],[n1x,n1y]=n[i-1],[n2x,n2y]=n[i],mx=(n1x+n2x)/2,my=(n1y+n2y)/2,ml=Math.hypot(mx,my)||1;mx/=ml;my/=ml;
   block([[x+n1x*LW,y+n1y*LW],[x+mx*LW,y+my*LW],[x+n2x*LW,y+n2y*LW],[x+n2x*FAR,y+n2y*FAR],[x+mx*FAR,y+my*FAR],[x+n1x*FAR,y+n1y*FAR]].map(clip),'boundary')}
  for(let [k,sign] of [[0,-1],[n.length-1,1]]){let [x,y]=path[k===0?0:path.length-1],[nx,ny,dx,dy]=n[k];dx*=sign;dy*=sign;const LW=192;
   block([[x+nx*LW,y+ny*LW],[x+nx*LW+dx*FAR*.5,y+ny*LW+dy*FAR*.5],[x+nx*LW+dx*FAR,y+ny*LW+dy*FAR],[x+nx*FAR+dx*FAR,y+ny*FAR+dy*FAR],[x+nx*FAR+dx*FAR*.5,y+ny*FAR+dy*FAR*.5],[x+nx*FAR,y+ny*FAR]].map(clip),'boundary')}}
 boundary(top);boundary(bottom);
 // 左上/右下地图角落：车道拐角外侧剩余的空地也封为边界墙（顶点保持在车道外缘之外）。
 {let seg=(p,a,b)=>{let dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)},far=p=>Math.min(...top.slice(1).map((b,i)=>seg(p,top[i],b)));
  let corner=[];for(let k=0;k<=8;k++){let a=k/8*Math.PI/2,lo=0,hi=900;for(let it=0;it<30;it++){let r=(lo+hi)/2,p=[Math.cos(a)*r,Math.sin(a)*r];if(far(p)>LW+4)lo=r;else hi=r}corner.push([Math.cos(a)*lo,Math.sin(a)*lo])}
  let poly=[[-20,-20],...corner.reverse().map(clip)];block(poly,'boundary');block(mirror(poly),'boundary')}
 const pits=[[878,745],[1522,1655]].map((p,i)=>({...point(p),r:132*s,opening:2.17+i*Math.PI}));
 for(let p of pits){let pts=[];for(let j=0;j<=12;j++){let a=p.opening+.85+j*(Math.PI*2-1.70)/12;pts.push([(p.x+Math.cos(a)*p.r)/s,(p.y+Math.sin(a)*p.r)/s])}wallLine(pts,38,'pit')}
 const camps={gromp:[398,1055],blue:[598,1115],wolves:[602,1380],krugs:[1430,2010],red:[1280,1745],raptors:[1090,1510]};
 const clearings=Object.values(camps);
 const trails=[
   [[190,876],[354,866],[391,1050],[365,1228],[387,1480],[430,1573],[649,1587],[765,1628]],
   [[388,1044],[506,1016],[602,1115],[671,1180],[696,1297],[602,1380],[528,1325],[370,1240],[186,1243]],
   [[510,620],[406,730],[391,870]],[[658,832],[635,981],[594,1125]],[[694,1293],[843,1245],[931,1294],[997,1403]],
   [[801,945],[833,1058],[828,1237]],[[397,1831],[634,1744],[717,1669],[885,1491]],
   [[744,2207],[798,2001],[844,1858],[1004,1798],[1033,1619],[1088,1519],[1006,1403]],
   [[1097,1515],[1110,1611],[1235,1567],[1392,1598],[1435,1381]],[[1283,1749],[1211,1805],[1154,1940],[1236,2012],[1438,2005],[1662,1975],[1784,1823]],
   [[1290,1741],[1386,1661],[1410,1556],[1545,1437]],[[1314,1967],[1341,2204]],[[1497,2002],[1518,1836],[1485,1766]],
   [[805,1945],[584,1897]],[[1199,1346],[1223,1501],[1172,1606]]
 ];
 const bushes=[
   [184,715,48,86],
   [171,850,49,85],
   [165,995,43,86],
   [631,202,119.7,43.2],
   [823,176,132,45],
   [1016,159,119,45],
   [417,695,66,97],
   [566,737,110,51],
   [613,1010,68,56],
   [632,1171,99,48],
   [391,1310,62,116],
   [628,1316,104,51],
   [853,1021,117,57],
   [1045,1118,122,66],
   [766,1251,109,44],
   [1074,1601,107,47],
   [1339,1715,63,72],
   [1405,1472,72,107],
   [1588,1467,118,44],
   [1542,2009,110.7,46.8],
   [1783,1985,46.9,43.6],
   [835,1815,92,59]
 ];
 const brush=bushes.concat(bushes.map(([x,y,w,h])=>[2400-x,2400-y,w,h]));
 C.map={name:'裂境峡谷 · 端游布局',bases:bases.map(point),paths,river:river.map(point),campLayout:camps,riverWidth:158*s,walls,pits,camps:[],clearings:clearings.concat(mirror(clearings)).map(point),trails:trails.concat(trails.map(mirror)).map(p=>p.map(point)),bushes:brush.map(([x,y,w,h],id)=>({id,...point([x,y]),w:w*s,h:h*s}))};
 C.map.wallContains=(w,x,y,r=0)=>{let dx=x-w.x,dy=y-w.y,c=Math.cos(w.angle||0),sn=Math.sin(w.angle||0);return Math.abs(dx*c+dy*sn)<w.w/2+r&&Math.abs(-dx*sn+dy*c)<w.h/2+r};
 // Spatial bins accelerate terrain checks without changing collision geometry.
 const originalWalls=walls,cells=new Map,cellSize=400;
 for(let w of walls){let c=Math.abs(Math.cos(w.angle)),sn=Math.abs(Math.sin(w.angle)),rx=(w.w*c+w.h*sn)/2,ry=(w.w*sn+w.h*c)/2;for(let x=Math.floor((w.x-rx)/cellSize);x<=Math.floor((w.x+rx)/cellSize);x++)for(let y=Math.floor((w.y-ry)/cellSize);y<=Math.floor((w.y+ry)/cellSize);y++){let key=x+','+y;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(w)}}
 C.map.queryWalls=(x,y,r=0)=>{if(C.map.walls!==originalWalls)return C.map.walls;let result=new Set;for(let i=Math.floor((x-r)/cellSize);i<=Math.floor((x+r)/cellSize);i++)for(let j=Math.floor((y-r)/cellSize);j<=Math.floor((y+r)/cellSize);j++)for(let w of cells.get(i+','+j)||[])result.add(w);return [...result]};
})();
