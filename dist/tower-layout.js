// V26：外塔和二塔按端游坐标定位（换算到本图坐标，单位码），高地塔和基地不动。红方由中心旋转 180° 得到。
// 端游来源：docs.bayesesports.com 的塔坐标表；本图 x = 端游 x + 77，y = 14973 - 端游 y。
(()=>{'use strict';const C=GAME_CONFIG,M=C.map,S=C.world;
function point(path,t){let lengths=path.slice(1).map((p,i)=>Math.hypot(p.x-path[i].x,p.y-path[i].y)),left=t*lengths.reduce((a,b)=>a+b,0);for(let i=0;i<lengths.length;i++){if(left<=lengths[i])return{x:path[i].x+(path[i+1].x-path[i].x)*left/lengths[i],y:path[i].y+(path[i+1].y-path[i].y)*left/lengths[i]};left-=lengths[i]}return path.at(-1)}
function segment(p,a,b){let dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t)}
function riverDistance(p){return Math.min(...M.river.slice(1).map((b,i)=>segment(p,M.river[i],b)))}
const HIGH=.11,blue=[[[1060,4530],[1590,8270]],[[5920,8580],[5125,10160]],[[10600,13900],[7000,13410]]];
// 塔可以偏在路边，towerPositions 记的是它对应的沿路位置（0 蓝方基地，1 红方基地）。
function along(path,p){let best=0,distance=Infinity;for(let n=0;n<=2000;n++){let q=point(path,n/2000),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<distance){distance=d;best=n/2000}}return best}
const at=(lane,team,tier)=>{if(tier===2)return point(M.paths[lane],team?1-HIGH:HIGH);let [x,y]=blue[team?2-lane:lane][tier];return team?{x:S-x,y:S-y}:{x,y}};
M.towerPoint=at;
M.towerPositions=M.paths.map((path,lane)=>[0,1].map(team=>[0,1,2].map(tier=>tier===2?(team?1-HIGH:HIGH):along(path,at(lane,team,tier)))));
M.riverDistance=riverDistance;
})();
