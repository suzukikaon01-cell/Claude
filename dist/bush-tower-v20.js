/* V25 以草丛轮廓作为渲染与藏身判定的共同边界。镜像使用中心旋转，包含不规则的切角。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,M=C?.map;if(!M?.bushes)return;
const MARGIN=60;
const polyOf=b=>b.polygonVertices?.length?b.polygonVertices:[{x:b.x-b.w/2,y:b.y-b.h/2},{x:b.x+b.w/2,y:b.y-b.h/2},{x:b.x+b.w/2,y:b.y+b.h/2},{x:b.x-b.w/2,y:b.y+b.h/2}];
function inside(poly,p){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){let a=poly[i],b=poly[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)c=!c}return c}
function segDist(p,a,b){let dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/l)):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t)}
function polyDist(poly,p){if(inside(poly,p))return 0;let d=Infinity;for(let i=0;i<poly.length;i++)d=Math.min(d,segDist(p,poly[i],poly[(i+1)%poly.length]));return d}
const violation=(b,towers)=>{let poly=polyOf(b),worst=null;for(let t of towers){let need=t.range+MARGIN-polyDist(poly,t);if(need>0&&(!worst||need>worst.need))worst={t,need}}return worst};
function srTowers(){let out=[];if(typeof M.towerPoint!=='function')return out;for(let lane=0;lane<3;lane++)for(let team=0;team<2;team++)for(let tier=0;tier<3;tier++){let p=M.towerPoint(lane,team,tier);if(!p)continue;let v={...C.tower,...(C.towerTiers?.[tier]||{})};out.push({x:p.x,y:p.y,range:v.range})}
 for(let b of M.bases||[])if(b&&Number.isFinite(b.x))out.push({x:b.x,y:b.y,range:(C.nexus?.range||0)*2.5});return out}
const srMoved=[],aramMoved=[],towers=srTowers(),S=C.world;
function crosses(a,b,c,d){
 const side=(p,q,s)=>(q.x-p.x)*(s.y-p.y)-(q.y-p.y)*(s.x-p.x);
 return side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0;
}
function overlap(A,B){
 return A.some(a=>inside(B,a))||B.some(b=>inside(A,b))||
 A.some((a,i)=>B.some((b,j)=>crosses(a,A[(i+1)%A.length],b,B[(j+1)%B.length])));
}
function reshape(src,x,y,w,h,degrees){
 const angle=degrees*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
 const polygonVertices=polyOf(src).map(v=>{
   const dx=(v.x-src.x)*w/src.w,dy=(v.y-src.y)*h/src.h;
   return {x:x+dx*c-dy*s,y:y+dx*s+dy*c};
 });
 return {x,y,w,h,angle,polygonVertices};
}
function valid(b,i,j){
 const poly=polyOf(b);
 if(violation(b,towers)||poly.some(p=>p.x<200||p.x>S-200||p.y<200||p.y>S-200))return false;
 for(const wall of M.queryWalls?.(b.x,b.y,Math.hypot(b.w,b.h))||M.walls){
   if(overlap(poly,wall.polygonVertices||wall.poly||polyOf(wall)))return false;
 }
 return !M.bushes.some((a,k)=>k!==i&&k!==j&&Math.hypot(a.x-b.x,a.y-b.y)<1500&&overlap(poly,polyOf(a)));
}
// 在塔间预留空隙。边线沿弯道排布，河口顺河岸、野区沿相邻岔口定向。
const outer=[[950,4890,255,385,9],[888,5375,265,400,4],[890,5855,250,385,-6],
 [4190,1050,490,230,-12],[4800,975,490,235,-5],[5410,950,490,225,4]];
const angles=[9,4,-6,-12,-5,4,22,-19,-25,30,-17,-30,-35,-38,32,26,-18,-25,25,16,-35,25];
for(let i=0;i<angles.length;i++){
 const j=i+angles.length,a=M.bushes[i],b=M.bushes[j];
 if(!b||Math.abs(a.x+b.x-S)>40||Math.abs(a.y+b.y-S)>40)continue;
 const [x,y,w,h,angle]=outer[i]||[a.x,a.y,a.w,a.h,angles[i]];
 let found=false;
 for(const factor of [1,.75,.5,.25,0]){
   for(let d=0;d<=(i<6?400:120)&&!found;d+=40)for(let k=0;k<(d?12:1);k++){
     const p=reshape(a,x+d*Math.cos(k*Math.PI/6),y+d*Math.sin(k*Math.PI/6),w,h,angle*factor);
     const q={...p,x:S-p.x,y:S-p.y,polygonVertices:p.polygonVertices.map(v=>({x:S-v.x,y:S-v.y}))};
     if(!valid(p,i,j)||!valid(q,i,j))continue;
     for(const [src,dst] of [[a,p],[b,q]]){
       if(src.x!==dst.x||src.y!==dst.y)srMoved.push({id:src.id,dx:dst.x-src.x,dy:dst.y-src.y});
       Object.assign(src,dst);
     }
     found=true;break;
   }
   if(found)break;
 }
}
for(const light of M.faelights||[]){
 const b=M.bushes.find(b=>b.id===light.brushId);
 if(b){light.x=b.x;light.y=b.y}
}
if(C.aram?.bushes){
 const a=C.aram,mid=a.bridge_center_y,side=a.bridge_width/2-150;
 // 冰桥原来两片塔间草已无法容纳，迁到交战区两翼。地图旋转前使用桥面坐标。
 for(let b of a.bushes){
   const sign=b.id%2?-1:1,x=S/2+(b.id<2?-1050:265)*sign,y=mid+side*sign;
   aramMoved.push({id:b.id,dx:x-b.x,dy:y-b.y});b.x=x;b.y=y;
 }
}
M.rebuildTerrainIndex?.();
C.bushTowerFixV20={srMoved,aramMoved,violation,srTowers,polyDist,polyOf,overlap};
})();