import * as T from 'three';

// Batch hand-coloured facets. Builders speak sRGB, Three's vertex colours are linear.
export const TAU=2*Math.PI;
const linear=Array.from({length:256},(_,v)=>Math.round(65535*T.ColorManagement.toWorkingColorSpace(new T.Color().setRGB(v/255,0,0),T.SRGBColorSpace).r));
export class Facets {
 constructor(){this.v=[];this.c=[]}
 tri(a,b,c,color,k=1,top=1){
   this.v.push(...a,...b,...c);
   const R=color>>16,G=color>>8&255,B=color&255;
   for(let t of [k,k,k*top])this.c.push(linear[Math.min(255,R*t|0)],linear[Math.min(255,G*t|0)],linear[Math.min(255,B*t|0)]);
 }
 // Loft a vertical profile. Rows are [height,radius,colour,radial offset,twist,depth].
 loft(x,z,n,rows,angle=0,dir=0,irregular=null){
   let prev;
   for(let [h,r,c,offset=0,twist=0,d=r] of rows){
     let points=[];
     for(let i=0;i<n;i++){
       let a=angle+twist+i*TAU/n,q=irregular?.[i]??1;
       let u=r*q*Math.cos(a)+offset,v=d*q*Math.sin(a);
       points.push([x+u*Math.cos(dir)-v*Math.sin(dir),h,z+u*Math.sin(dir)+v*Math.cos(dir)]);
     }
     if(prev)for(let i=0;i<n;i++){
       let j=(i+1)%n,a=angle+dir+(i+.5)*TAU/n+twist,light=.89+.18*Math.cos(a+2.05)+.06*(i%2);
       if(prev[i][0]!==prev[j][0]||prev[i][2]!==prev[j][2])this.tri(prev[i],prev[j],points[i],c,light*.93,1.09);
       if(r)this.tri(points[i],prev[j],points[j],c,light,1.07);
     }
     prev=points;
   }
 }
 mesh(material){
   let geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.Float32BufferAttribute(this.v,3));
   geometry.setAttribute('color',new T.Uint16BufferAttribute(this.c,3,true));
   geometry.computeBoundingSphere();
   return new T.Mesh(geometry,material);
 }
}
export function enamel(){
 const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 return m;
}
