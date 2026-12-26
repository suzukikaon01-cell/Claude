/* Original reusable monster meshes and animation rig; no extracted game models. */
import * as THREE from 'three';
import {adorn} from './beast-detail.js';
const textureCache=new Map;
export function createMonsterModel(d){
const group=new THREE.Group(),rig={group,limbs:[],wings:[],heads:[],tail:[],baseScale:d.radius/45};
// Neutral grain is modulated by the species colour only once. Hits are per instance.
const materialCache=new Map;
let tex=textureCache.get(d.id);
if(!tex){
 const N=64,data=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   let a=x*Math.PI/32,b=y*Math.PI/32;
   const l=218+13*Math.sin(5*a+2*Math.sin(4*b))+11*Math.cos(7*b+Math.sin(3*a))+10*Math.cos(24*a+17*b);
   data.set([l,l,l,255],(y*N+x)*4);
 }
 tex=new THREE.DataTexture(data,N,N);tex.colorSpace=THREE.SRGBColorSpace;
 tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;
 textureCache.set(d.id,tex);
}
function mat(color,glow=false){
 const key=color+glow;
 if(!materialCache.has(key))materialCache.set(key,new THREE.MeshStandardMaterial({
   color,map:color===d.color?tex:null,roughness:.79,flatShading:true,emissive:glow?color:'#000000',
   emissiveIntensity:glow?.6:1
 }));
 return materialCache.get(key);
}
function mesh(geo,c,x,y,z,sx=1,sy=1,sz=1,glow=false){let a=new THREE.Mesh(geo,mat(c,glow));a.position.set(x,y,z);a.scale.set(sx,sy,sz);group.add(a);return a}
function orb(c,x,y,z,r,sx=1,sy=1,sz=1,glow=false){return mesh(new THREE.IcosahedronGeometry(r,1),c,x,y,z,sx,sy,sz,glow)}
function horn(c,x,y,z,r,h,rx=0,rz=0){let a=mesh(new THREE.ConeGeometry(r,h,6),c,x,y,z);a.rotation.set(rx,0,rz);return a}
function limb(x,y,z,c=d.color,r=7,h=25,sign=1){let p=new THREE.Group();p.position.set(x,y,z);let a=new THREE.Mesh(new THREE.CapsuleGeometry(r,h,3,6),mat(c));a.position.y=-h*.25;p.add(a);group.add(p);rig.limbs.push({object:p,sign});return p}
function eyes(y,z,space=9,color='#e0f9ff'){for(let sign of [-1,1])orb(color,sign*space,y,z,3,1,1,1,true)}
if(d.shape==='golem'){orb(d.color,0,38,0,29,1.1,1.35,.9);orb('#344e66',0,40,-23,16);orb('#6bc7ff',0,42,-30,8);orb('#7193af',0,76,0,16,1,.8,1);eyes(78,-15);for(let s of [-1,1]){limb(s*36,45,0,'#55799a',13,30,s);orb('#496887',s*40,22,-8,14);limb(s*16,13,0,'#4e6a81',11,16,s);for(let i=0;i<2;i++)horn('#79c7ef',s*(18+i*7),64+i*8,4,6,25,0,s*.4)}rig.heads.push(group.children[3]);}
else if(d.shape==='bramble'){orb(d.color,0,39,0,28,1.1,1.4,1);for(let s of [-1,1]){limb(s*30,44,0,'#664a36',10,35,s);limb(s*16,13,0,'#513f32',10,15,s);for(let i=0;i<3;i++)horn('#587740',s*(15+i*6),68+i*5,4,5,35,0,s*.6)}orb('#cf5f39',0,42,-25,11);orb('#cfa365',0,75,-2,13);eyes(78,-14,7,'#ffb756');}
else if(d.shape==='toad'){orb(d.color,0,24,0,34,1.2,.8,1);orb('#bea8b7',0,17,-18,25,1,.55,.6);for(let s of [-1,1]){orb('#8a7896',s*29,12,4,17);limb(s*22,12,-18,d.color,6,12,s);orb('#c8a649',s*18,43,-16,9);orb('#151e22',s*18,45,-23,4)}for(let i=0;i<7;i++)orb('#9870ad',Math.cos(i*2)*20,36+i%2*4,Math.sin(i*2)*15,3);}
else if(d.shape==='wolf'){orb(d.color,0,25,0,23,1,1,1.6);for(let s of [-1,1])for(let z of [-16,18])limb(s*13,14,z,d.color,5,21,s*(z<0?1:-1));let head=orb('#aebac9',0,42,-27,16);rig.heads.push(head);orb(d.color,0,36,-40,11,1,.6,1.3);horn(d.color,-10,57,-23,6,17,0,-.3);horn(d.color,10,57,-23,6,17,0,.3);eyes(46,-39,8,'#a8def6');let tail=horn(d.color,0,29,35,9,35,1.1);rig.tail.push(tail);}
else if(d.shape==='raptor'){orb(d.color,0,32,0,24,.9,1.2,1);orb('#b65b48',0,57,-9,13);horn('#cba965',0,53,-25,8,24,-Math.PI/2);eyes(61,-20,7,'#ffd087');for(let s of [-1,1]){limb(s*10,11,0,'#786044',3,18,s);let wing=orb('#826057',s*23,34,0,16,.35,1.1,1.2);rig.wings.push(wing)}for(let i=0;i<3;i++)horn('#a04b46',i*6-6,70,-4,3,18,0,(i-1)*.3);horn(d.color,0,35,27,12,37,1.1);}
else if(d.shape==='krug'){orb(d.color,0,23,0,30,1.1,.85,1);orb('#6f786c',0,40,2,20,1.15,.5,1.1);for(let s of [-1,1]){for(let z of [-13,15])limb(s*24,10,z,'#606b63',5,10,s);orb('#dfc56c',s*8,24,-29,3)}for(let x of [-13,10])horn('#a2b3a0',x,50,0,7,17);}
else if(d.shape==='crab'){orb(d.color,0,15,0,29,1.15,.6,1);for(let s of [-1,1]){for(let i=0;i<3;i++)limb(s*28,10,(i-1)*17,'#aacbb0',3,16,s);orb('#d3dc99',s*18,23,-18,7);orb('#1d3a45',s*18,26,-23,3)}orb('#3a8877',0,28,0,22,1,.4,1);}
else if(d.shape==='grub'||d.shape==='mite'){for(let i=0;i<5;i++)orb(d.color,0,10+i*3,i*11-16,20-i*2,1,.8,1);for(let s of [-1,1]){for(let i=0;i<3;i++)limb(s*16,7,i*12-16,'#6f4c91',3,10,s);horn('#dda5ec',s*12,28,-20,5,22,.7,-s*.4)}eyes(20,-35,9,'#c0f0e9');}
else if(d.shape==='herald'){orb(d.color,0,33,0,32,1.3,1,1.2);orb('#54416e',0,49,6,28,1.3,.6,1.2);orb('#daa7ec',0,47,-28,11);orb('#172e3c',0,47,-37,5);for(let s of [-1,1]){limb(s*34,24,14,d.color,8,30,s);limb(s*29,22,-16,d.color,8,25,-s);horn('#bd9bd1',s*18,64,-13,7,30,.3,s*.4)}for(let i=0;i<3;i++)horn('#a99bc4',0,55+i*3,15+i*9,5,25);}
else if(d.shape==='baron'){for(let i=0;i<7;i++){let v=orb(d.color,Math.sin(i*.6)*9,16+i*11,10-i*3,27-i*1.7,1,.85,1);rig.tail.push(v)}orb('#a594bf',0,100,-16,24,1.2,.8,1);eyes(107,-37,12,'#efc09b');for(let s of [-1,1]){horn('#d4c2b2',s*21,118,-12,6,35,-.3,s*.3);for(let i=0;i<4;i++)horn('#a58cb7',s*24,28+i*14,12,5,25,0,s*1.1);limb(s*32,75,-15,'#5c4974',5,35,s)}for(let i=0;i<5;i++)horn('#eee1bd',i*7-14,87,-38,2,12,Math.PI);}
// V18 原创史诗野怪「渊核巨像」：岩质巨躯 + 悬浮核心 + 环绕晶刺；「渊核碎晶」为二阶段召唤物。
else if(d.shape==='colossus'){orb(d.color,0,48,0,34,1.25,1.3,1.05);orb('#2c2a3c',0,30,4,30,1.3,.7,1.1);let core=orb('#7ef2e2',0,56,-26,12,1,1,1);core.material=mat('#7ef2e2',true);rig.heads.push(orb('#4a4660',0,92,-6,19,1.2,.9,1));eyes(96,-22,10,'#9ffcf0');for(let s of [-1,1]){limb(s*44,62,0,'#504b66',15,42,s);orb('#5d577a',s*48,22,-6,18,1,1.2,1);limb(s*20,20,0,'#3b3850',13,18,s);for(let i=0;i<3;i++)horn('#9ad8e8',s*(26+i*9),78+i*6,10-i*6,6,34-i*5,-.2,s*(.5+i*.15))}for(let i=0;i<6;i++){let a=i*Math.PI/3,c=horn('#7ef2e2',Math.cos(a)*58,40,Math.sin(a)*58,5,24,0,0);c.material=mat('#7ef2e2',true);rig.wings.push(c)}}
else if(d.shape==='shard'){let body=horn(d.color,0,30,0,16,52,0,0);body.material=mat(d.color,true);for(let s of [-1,1])horn('#3b3850',s*12,14,0,8,24,0,s*.5);eyes(40,-10,6,'#ffffff');}
else{let elder=d.shape==='elder';orb(d.color,0,32,0,25,1.1,1.1,1.7);for(let s of [-1,1]){limb(s*16,15,14,'#6a6876',6,20,s);limb(s*15,16,-16,d.color,5,20,-s);horn(elder?'#dad3bd':'#c0b18e',s*10,76,-30,4,elder?35:23,.4,s*.3)}orb(d.color,0,52,-28,14,1,1.4,1);orb('#c1c1b1',0,48,-43,11,1,.5,1.3);eyes(62,-38,8,elder?'#c5e8ff':'#ffe9a5');let tail=horn(d.color,0,27,43,11,55,1.2);rig.tail.push(tail);if(d.id==='HEXTECH_DRAKE')for(let s of [-1,1])orb('#70d5ff',s*20,37,-7,7);if(d.id==='CHEMTECH_DRAKE')for(let i=0;i<4;i++)orb('#c5e85d',Math.cos(i*1.8)*19,48,Math.sin(i*1.8)*16,5);if(d.id==='MOUNTAIN_DRAKE')for(let i=0;i<5;i++)horn('#bba57a',0,53,i*10-9,7,19);}
if(d.id==='OCEAN_DRAKE')for(let i=0;i<5;i++)horn('#8ed0b0',0,48+i*2,i*12-20,7,20,0,.2);if(d.id==='CLOUD_DRAKE')for(let sign of [-1,1])for(let i=0;i<4;i++)horn('#e2edf1',sign*(28+i*8),49-i*2,18,4,28,0,sign*.9);if(d.id==='INFERNAL_DRAKE')for(let i=0;i<4;i++)horn('#e8b066',0,54,i*11-14,5,26);if(d.id==='ELDER_DRAGON'){for(let sign of [-1,1])horn('#d7e4f3',sign*30,70,-10,5,42,0,sign*.6)}const details=adorn(rig,d);
rig.dispose=()=>{details.dispose();for(const m of materialCache.values())m.dispose()};
group.scale.setScalar(rig.baseScale);
rig.flashMaterials=[...materialCache.values()].filter(m=>m.emissive.getHex()===0);
return rig;
}
export function animateMonster(rig,u,time){let moving=u.monsterAnimation==='move'||Math.hypot(u.x-(u.renderPreviousX??u.x),u.y-(u.renderPreviousY??u.y))>.1,atk=u.attackTimeline,phase=atk?Math.max(0,Math.min(1,(time-atk.started)/Math.max(.01,atk.windup||.2))):0;rig.group.rotation.z=0;rig.group.rotation.y=-(u.angle||0)-Math.PI/2;rig.group.position.y=Math.sin(time*2+u.id)*1.3+(moving?Math.abs(Math.sin(time*8))*2:0);for(let {object,sign}of rig.limbs)object.rotation.x=(moving?Math.sin(time*9)*.35*sign:0)+(u.pendingAttack?phase*.6:0);for(let [i,w]of rig.wings.entries())w.rotation.z=Math.sin(time*3)*.18*(i%2?1:-1)+(u.pendingAttack?phase*.48*(i%2?-1:1):0);for(let [i,t]of rig.tail.entries())t.rotation.z=Math.sin(time*2+i*.4)*.07;if(u.monsterDeathAt!=null){let p=Math.max(0,Math.min(1,(time-u.monsterDeathAt)/.85));rig.group.rotation.z=p*Math.PI*.45;rig.group.position.y=-p*20;rig.group.scale.setScalar(rig.baseScale*(1-p*.5))}else rig.group.scale.setScalar(rig.baseScale);
 const flash=u.lastHit!=null&&u.lastHit>time-.12;
 if(rig.flash!==flash){
   rig.flash=flash;
   for(const m of rig.flashMaterials)m.emissive.set(flash?'#9a634a':'#000000');
 }
}
