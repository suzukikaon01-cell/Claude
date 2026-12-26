import * as T from 'three';
import {Facets,enamel,TAU} from './stonework.js';

// Radii are local: the simulation applies the same modelScale/visualScale as before.
export function buildBastion(parent,u){
 const tower=u.type==='tower',core=u.type==='nexus',radius=tower?38:core?82:65;
 const stone=0x748186,ivory=0xccc6ad,slate=0x414d57,iron=0x233043,gold=0xd6a45b,bronze=0x875e37;
 const [c,shadow,light,white]=u.team?[0xff475d,0x8f183a,0xff997c,0xffddd1]:[0x29cfff,0x195aa7,0x7efffc,0xdaffff];
 const base=new Facets(),prism=new Facets(),orbit=new Facets(),material=enamel();
 const lathe=(n,...p)=>base.loft(0,0,n,p,Math.PI/n);
 const ring=(f,r,h,w,color,n=48)=>f.loft(0,0,n,[[h,r,0],[h+.2,r-w,color]]);
 lathe(12,[0,radius,0],[4,radius,iron],[6,radius-1,stone],[7,radius-3,ivory],[8,radius-5,slate],[8,0,iron]);
 ring(base,radius-5,8.2,tower?1.5:3,c);
 ring(base,radius-8,8.3,1,gold);
 const count=tower?4:core?8:6;
 // Golden keystones and inset markings break up the dark outer stone apron.
 for(let i=0;i<12;i++){
   const a=i*TAU/12+TAU/24,d=radius*.93;
   base.loft(0,0,4,[[6,2,0,d],[8.6,2,gold,d],[9.4,0,ivory,d]],0,a);
 }
 if(core)for(let i=0;i<8;i++){
   const a=i*TAU/8;
   base.loft(0,0,5,[[14,8,0,47],[26,7,bronze,47],[30,7,gold,47],[35,5,shadow,47],[49,0,c,45]],0,a);
   base.loft(0,0,4,[[9,4,0,66],[13,4,bronze,66],[17,0,light,66]],0,a);
 }
 if(tower){
   lathe(8,[6,27,0],[13,27,stone],[17,23,ivory],[20,21,bronze],[53,14,slate],
    [56,17,gold],[60,18,iron],[68,24,stone],[71,27,ivory],[75,27,bronze],[77,26,gold],
    [78,21,iron],[78,0,shadow]);
   ring(base,20,79,2,light);
 }else{
   lathe(16,[8,radius*.81,0],[14,radius*.77,stone],[16,radius*.73,ivory],
     [17,radius*.69,bronze],[18,radius*.65,gold],[17,radius*.56,iron],[15,0,shadow]);
   ring(base,radius*.52,18,2,light);ring(base,radius*.4,18,1,c);
 }
 for(let j=0;j<count;j++){
   let a=j*TAU/count+Math.PI/count;
   const spur=(...p)=>base.loft(0,0,4,p,0,a);
   if(tower){
     // Paired flying buttresses support the crown above an inset luminous window.
     spur([6,10,0,24],[14,10,slate,24],[19,9,gold,23],[46,5,stone,18],[63,6,ivory,16],[68,0,bronze,22]);
     spur([22,2.1,0,31],[51,1.4,c,22],[57,0,light,21]);
     spur([68,7,0,20],[79,8,slate,24],[83,8,gold,25],[95,6,ivory,26],[110,0,gold,31]);
     spur([79,3,0,32],[85,3,c,33],[96,0,light,32]);
     base.loft(0,0,4,[[19,2,0,20],[44,2,c,16],[52,0,light,16]],0,a+TAU/8);
   }else{
     let high=(core?58:38)+(j%2?0:12),d=radius*.71;
     spur([8,13,0,d],[14,14,slate,d],[18,13,ivory,d],[high*.67,9,stone,d-4],[high*.7,9,gold,d-4],[high,0,ivory,d-11]);
     spur([17,4,0,d+12],[high*.61,3,c,d+5],[high*.77,0,light,d+1]);
     for(let i=-1;i<=1;i++){
       const theta=a+i*.067;
       base.loft(0,0,4,[[8,2,0,radius-4],[10,1.6,i?gold:light,radius-4]],0,theta);
     }
   }
 }
 const r=tower?13:core?26:19,h=tower?102:core?64:51;
 prism.loft(0,0,6,[[-r*1.38,0,0],[-r*.23,r*.91,shadow],[r*.38,r,c],[r*1.38,0,light]],.1);
 for(let j=0;j<6;j++){
   let a=j*TAU/6+.1;
   prism.loft(0,0,3,[[-r*.91,0,0,r*.41],[r*.35,r*.067,j%2?white:light,r],[r*1.38,0,white]],0,a);
 }
 let d=r*1.42;
 ring(orbit,d,0,tower?.82:1.5,gold,32);
 for(let j=0;j<6;j++)orbit.loft(0,0,4,[[-r*.21,0,0,d],[0,r*.094,light,d],[r*.21,0,white,d]],0,j*TAU/6);
 const gem=prism.mesh(material),halo=orbit.mesh(material);
 parent.add(base.mesh(material),gem,halo);
 halo.rotation.order='YXZ';halo.rotation.z=.42;
 gem.position.y=h;halo.position.y=h;
 const glow=new T.Sprite(new T.SpriteMaterial({color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 glow.material.onBeforeCompile=s=>{
   s.fragmentShader='varying vec2 vGlowUV;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a *= pow(max(0.,1.-length(vGlowUV-.5)*2.),2.);\n#include <opaque_fragment>');
   s.vertexShader='varying vec2 vGlowUV;\n'+s.vertexShader.replace('void main() {','void main() {\n vGlowUV=uv;');
 };
 glow.scale.setScalar(6*r);glow.position.y=h;parent.add(glow);
 const update=time=>{
   let t=time*1.65+u.id*.13||time*1.65;
   gem.position.y=h+Math.sin(t)*r*.135;gem.rotation.y=time*.55;
   halo.position.y=gem.position.y-r*.16;halo.rotation.y=-time*.8;
   glow.material.opacity=.38+.12*Math.sin(t)+(u.attackCd>.78?.3:0);
 };
 update.dispose=()=>{material.dispose();glow.material.dispose()};
 return update;
}
