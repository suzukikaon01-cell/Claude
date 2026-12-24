import * as T from 'three';
// One instanced pass for cast facets, projectile vanes and on-hit glyphs.
// Burst density is bounded even for repeated damage from beams or burns.
export function skillFacets(scene){
 const cap=480,geo=new T.OctahedronGeometry(1),mat=new T.MeshBasicMaterial({transparent:true,opacity:.91,blending:T.AdditiveBlending,depthWrite:false});
 const mesh=new T.InstancedMesh(geo,mat,cap),o=new T.Object3D(),c=new T.Color(),accent=new T.Color('#fffbe6');
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
 let n=0;
 function spike(x,y,z,sx,sy,sz,yaw,pitch,roll,tint){
   if(n>=cap)return;
   o.position.set(x,y,z);o.rotation.set(pitch,yaw,roll,'YXZ');o.scale.set(sx,sy,sz);o.updateMatrix();
   mesh.setColorAt(n,tint);mesh.setMatrixAt(n++,o.matrix);
 }
 function update(t,shots,bursts,cx,cy,w,h){
   n=0;
   for(const p of shots||[]){
     if(Math.abs(p.x-cx)>w||Math.abs(p.y-cy)>h||p.life<=0||p.mini||p.invisible||p.tornado||p.kind==='tornado')continue;
     const src=p.visualSource||p.source;
     if(!src||src.type!=='hero'||p.basic||!Number.isFinite(p.x+p.y))continue;
     const a=p.target?Math.atan2(p.target.y-p.y,p.target.x-p.x):Math.atan2(p.vy||0,p.vx||0),r=Math.min(12,Math.max(4,(p.radius||9)*.55));
     c.set(src.color||'#62bfff');
     for(let j=0;j<3;j++){
       const spin=t*16+j*2.094,side=Math.cos(spin)*r;
       spike(p.x-10*Math.cos(a)-side*Math.sin(a),12+r*Math.sin(spin),p.y-10*Math.sin(a)+side*Math.cos(a),r*1.8,r*.24,r*.3,-a,spin,0,j===2?accent:c);
     }
   }
   for(const b of bursts||[]){
     if(Math.abs(b.x-cx)>w+180||Math.abs(b.y-cy)>h+180)continue;
     const q=Math.min(1,Math.max(0,(t-b.at)/.52)),k=1-q,fade=Math.sin(Math.PI*Math.pow(q,.7));
     if(!fade)continue;
     c.set(b.color);const type=b.shape,ult=type===8,cast=type>=5,points=ult?18:cast?8:6;
     const spread=(ult?106:cast?55:32)*(1-k*k);
     for(let i=0;i<points;i++){
       const a=b.phase+i*Math.PI*2/points+(type===1||type===5?0:q*1.6),x=b.x+Math.cos(a)*spread,z=b.y+Math.sin(a)*spread;
       const tint=i%3===0?accent:c;
       if(type===4||type===6||ult){
         // Guard: alternating vertical glass spires with a rim at the base.
         const high=ult?64:26;
         spike(x,4+high*fade,z,3*fade,high*(i%2?.48:.94)*fade,4*fade,-a,0,.26*k,tint);
         spike(x,5,z,2,2*fade,(ult?14:8)*fade,-a,0,0,c);
       }else if(type===1||type===5){
         spike(x,24+16*fade,z,22*fade,2*fade,2.2,-a,0,.45+(i%2)*.7,tint)
       }else{
         spike(x,8+(type===7?42:20)*fade,z,3.4*fade,4*fade,12*fade,-a,q*1.2,.3,tint)
       }
     }
   }
   mesh.count=n;mesh.visible=n>0;if(!n)return;
   for(const a of [mesh.instanceMatrix,mesh.instanceColor]){
     a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true;
   }
 }
 return {update,dispose(){mesh.dispose();geo.dispose();mat.dispose();mesh.removeFromParent()}};
}