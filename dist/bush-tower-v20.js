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
// V26：草丛的位置、尺寸和朝向都写在 world.js 的布局表里，这里只按朝向旋转轮廓并核对。
// 核对不过的草丛会就近挪一点（两边一起挪，保持中心对称），挪动记录在 srMoved。
const half=M.bushes.length/2,flat=M.bushes.map(b=>({...b}));
const pair=(i,dx=0,dy=0)=>{const a=flat[i],p=reshape(a,a.x+dx,a.y+dy,a.w,a.h,a.degrees??0);return[p,{...p,x:S-p.x,y:S-p.y,polygonVertices:p.polygonVertices.map(v=>({x:S-v.x,y:S-v.y}))}]};
// 先把所有草丛转到位再逐片核对，否则会拿还没转的轮廓比较，误判重叠
for(let i=0;i<half;i++){const [p,q]=pair(i);Object.assign(M.bushes[i],p);Object.assign(M.bushes[i+half],q)}
for(let i=0;i<half;i++){
 const j=i+half,a=M.bushes[i],b=M.bushes[j];
 let found=false;
 for(let d=0;d<=240&&!found;d+=20)for(let k=0;k<(d?12:1);k++){
   const [p,q]=pair(i,d*Math.cos(k*Math.PI/6),d*Math.sin(k*Math.PI/6));
   if(!valid(p,i,j)||!valid(q,i,j))continue;
   if(d)for(const [src,dst] of [[a,p],[b,q]])srMoved.push({id:src.id,dx:dst.x-src.x,dy:dst.y-src.y});
   Object.assign(a,p);Object.assign(b,q);found=true;break;
 }
 if(!found)srMoved.push({id:a.id,failed:true});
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