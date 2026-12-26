import * as T from 'three';
import {Facets,enamel,TAU} from './stonework.js';

// Pack horns, fins, feather fans and armour into a single draw per body or wing.
function barb(f,p,q,r,c,edge=c){
 const a=new T.Vector3(...p),axis=new T.Vector3(...q).sub(a).normalize();
 const b=new T.Vector3(Math.abs(axis.y)>.9?1:0,Math.abs(axis.y)>.9?0:1,0).cross(axis).normalize();
 const n=axis.clone().cross(b);
 const point=t=>a.clone().addScaledVector(b,r*Math.cos(t)).addScaledVector(n,r*Math.sin(t)*.79).toArray();
 for(let i=0;i<5;i++)f.tri(point(i*TAU/5),point((i+1)*TAU/5),q,i===1?edge:c,.68+.075*i,1.4);
}
const elements={
 INFERNAL_DRAKE:[0x8e2831,0xff8e34],MOUNTAIN_DRAKE:[0x765341,0xeabb79],
 OCEAN_DRAKE:[0x19797f,0x89ffe1],CLOUD_DRAKE:[0x7286ad,0xf2ffff],
 HEXTECH_DRAKE:[0x23498a,0x53efff],CHEMTECH_DRAKE:[0x476632,0xd9ff64],
 ELDER_DRAGON:[0x4f467d,0xd8eaff]
};
function membrane(d,s,mat){
 const f=new Facets(),[skin,vein]=elements[d.id],bone=d.shape==='elder'?0xe4d2b7:0x542f35;
 const root=[0,0,0],elbow=[s*28,21,-25],wrist=[s*49,28,-28];
 const tips=[[93,6,-8],[87,1,18],[72,-5,39],[52,-9,53],[29,-12,48],[9,-8,28]].map(([x,y,z])=>[x*s,y,z]);
 f.tri(root,elbow,wrist,skin);
 barb(f,root,elbow,6,bone,vein);barb(f,elbow,wrist,5,bone,vein);
 barb(f,wrist,[s*54,36,-48],4,vein);
 for(let i=0;i<tips.length;i++){
   const a=tips[i],b=tips[i+1]||root;
   // Scalloped trailing edge and a cambered membrane stretched between the spars.
   const point=(t,v)=>{
     const dip=Math.sin(t*Math.PI),k=v*(1-.15*dip);
     return wrist.map((x,j)=>x*(1-k)+k*((1-t)*a[j]+t*b[j])+(j===1?dip*v*(7-12*v):0));
   };
   for(let t=0;t<1;t+=.2){
     const u=t+.2,mid=point(t,.58),end=point(t,1),m2=point(u,.58),e2=point(u,1);
     const tone=.8+.22*Math.cos(4*t);
     f.tri(wrist,mid,m2,skin,tone,1.12);
     f.tri(mid,end,m2,skin,tone*.95,.95);f.tri(end,e2,m2,skin,tone*.91,1.03);
     f.tri(end,e2,point(u,.93),vein,.72,1.2);
   }
   barb(f,wrist,a,i===0?5:2.5,bone,vein);
   const inset=a.map((t,j)=>.25*t+.75*wrist[j]+(j===1?2:0));
   barb(f,inset,a,1.3,vein);
   if(i<4)barb(f,a,[a[0]+s*4,a[1]-3,a[2]+4],1.65,vein);
 }
 return f.mesh(mat);
}
export function adorn(rig,d){
 const mat=enamel(),f=new Facets(),shape=d.shape,ivory=0xf8e0af,ink=0x293042,tint=parseInt(d.color.slice(1),16);
 const thorn=(...a)=>barb(f,...a);
 const plate=(x,y,z,r,h,c,edge,tilt=0,angle=0)=>f.loft(x,z,6,
   [[y-h*.5,r*.6,0],[y,r,ink],[y+h*.24,r*.93,edge],[y+h*.56,r*.68,c,tilt*.4],[y+h,0,c,tilt]],angle);
 const luminous=shape==='bramble'?0xff9535:shape==='colossus'?0x72ffed:0x71eaff;
 for(const s of [-1,1]){
   if(elements[d.id]){
     const [skin,vein]=elements[d.id];
     let wing=new T.Group();wing.position.set(s*16,43,-1);
     wing.add(membrane(d,s,mat));rig.group.add(wing);rig.wings.push(wing);
     for(let j=0;j<5;j++){
       plate(s*(14-j),48-j*2,j*11-16,10-j*.7,9,skin,vein,3*s);
       for(let k=0;k<3;k++)plate(s*(6+5*k),58-2*k-j*.8,-10+j*8,5,3,skin,tint,s*3);
       thorn([s*10,53,j*10-17],[s*(18-j),67-j*2,14+j*10],4,skin,vein);
     }
     for(let j=0;j<3;j++)thorn([s*(13+j*2.6),8,-23],[s*(12+j*4),2,-37],3,ivory);
     thorn([s*9,65,-30],[s*26,80,-7],6,skin,vein);
     thorn([s*13,55,-30],[s*25,50,-11],5,vein);
     thorn([s*6,54,-51],[s*9,46,-54],2.5,ivory);
     thorn([s*5,67,-35],[s*18,61,-38],4,skin,vein);
     thorn([s*5,55,-46],[s*6,55,-52],2,ink);
     thorn([s*3,34,60],[s*12,45,77],5,vein);
   }else if(['golem','colossus','bramble'].includes(shape)){
     const x=shape==='colossus'?47:34,y=shape==='colossus'?73:55;
     let dark=shape==='bramble'?0x512e26:shape==='colossus'?0x43375d:0x335171,cap=shape==='bramble'?0x608032:0x7b99a8;
     plate(s*x,y,0,21,16,dark,cap,s*3);
     for(let i=0;i<4;i++){
       let a=i*1.25;
       thorn([s*(x-5+9*Math.cos(a)),y+6,Math.sin(a)*13],[s*(x+13+14*Math.cos(a)),y+19+12*(i%2),12+Math.sin(a)*18],7,cap,luminous);
       thorn([s*(11+4*i),y-8,3],[s*(16+i*7),y+28+i*5,19],7,dark,luminous);
       thorn([s*(x-8+5*i),22,-10],[s*(x-8+6*i),11,-24],4,cap,ivory);
     }
     plate(s*9,y+17,-2,13,9,dark,cap,4*s);
     thorn([s*5,y+24,-13],[s*19,y+22,-8],4,luminous);
     for(let i=0;i<3;i++)thorn([s*(19-i*2),y-9-i*7,-15],[s*4,y-15-i*7,-30],4,dark,luminous);
     if(shape==='bramble'){
       for(let i=0;i<9;i++)thorn([s*(i+21),67,4],[s*(26+i*3),77+8*(i%3),i*7-28],8,0x51703c,0xa9b941);
       thorn([s*10,80,0],[s*29,103,5],5,0x684628,ivory);
     }
   }else if(shape==='wolf'){
     let dark=d.radius>40?0x3c4759:0x68758b;
     for(let i=0;i<6;i++)thorn([s*(12+i),40-i*2,-24],[s*(18+i*2),55-i*5,-5+i*4],7,dark,0xc2cbcc);
     thorn([s*7,54,-22],[s*16,67,-19],5,dark);
     thorn([s*5,37,-47],[s*7,30,-49],2,ivory);
     thorn([s*3,33,43],[s*7,50,65],6,ivory);
     plate(0,38,-51,5,3,ink,ink);
   }else if(shape==='toad'){
     for(let j=0;j<4;j++)plate(s*(10+j*6),47-j*5,j*6+1,6,6,0x9474bd,0xd5b5e5);
     for(let j=0;j<3;j++)thorn([s*22,5,-19],[s*(14+8*j),2,-34],3,0xa5a65a);
     thorn([s*29,27,-12],[s*4,19,-37],2,ink);
   }else if(shape==='raptor'){
     const red=d.id==='CRIMSON_RAPTOR';
     for(let j=0;j<6;j++)thorn([s*(18+j),41,-4+j*3],[s*(33+j*2),27-j*2,15+j*5],6,red?0x682039:0x73402b,red?0xff9862:ivory);
     for(let j=0;j<3;j++)thorn([s*(4+j*3),60,-8],[s*(6+j*5),70+j*4,13],5,red?0xf16a3d:0xc98348,ivory);
     thorn([s*9,39,13],[s*16,45,53],7,tint,0xed894f);
   }else if(shape==='krug'||shape==='crab'){
     let c=shape==='crab'?0x87cf88:0x899868;
     for(let j=0;j<3;j++)plate(s*16,shape==='crab'?26:36,j*13-10,11,7+j,c,0xb9cf90);
     if(shape==='crab'){
       plate(s*33,14,-24,10,9,0x517972,0xddc387);
       for(let j of [-1,1])thorn([s*33+j*5,16,-26],[s*34+j*6,19,-42],4,ivory);
     }else if(d.radius>30)thorn([s*13,46,3],[s*22,55+d.radius*.24,10],7,0xe8b65a,ivory);
   }else if(['herald','grub','mite','baron','shard'].includes(shape)){
     const big=shape==='baron',h=big?94:shape==='herald'?49:24;
     const glow=shape==='shard'?0x8bffff:0xf38aff;
     for(let j=0;j<(big?6:4);j++){
       let x=s*(big?19:h*.48),y=h-j*(big?11:1),z=j*8-13;
       plate(x,y,z,Math.min(12,h*.25),8,0x492a68,0x9867bb,s*4);
       thorn([x,y,z],[x*1.8,y+h*.24,z+h*.33],h*.095,0x7c53a0,glow);
     }
     if(big){
       for(let j=0;j<3;j++)thorn([s*(9+j*4),109,-24],[s*(12+j*13),142-j*4,0],7,0x352049,0xdd99ff);
       for(let j=0;j<4;j++)thorn([s*(8+j*3),96,-34],[s*(9+j*3),69+j*4,-43],2.8,ivory);
       plate(s*12,115,-19,9,4,0x743b9f,glow);
     }else thorn([s*h*.45,h*.64,-18],[s*h*.25,h*.43,-43],5,0xc395d5,ivory);
   }
 }
 if(['golem','colossus','bramble'].includes(shape)){
   const y=shape==='colossus'?100:80;
   plate(0,y,0,12,9,0x2b3f55,luminous);plate(0,y+7,0,7,7,luminous,ivory);
   plate(0,y-31,-31,10,12,luminous,ivory);
 }
 rig.group.add(f.mesh(mat));return mat;
}
