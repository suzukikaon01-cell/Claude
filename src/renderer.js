import {rememberDioJoints,applyDioContact} from './dio-contact-v17.js';
import {createXuefengRig,animateXuefengRig} from './xuefeng-model-v17.js';
import {createVoidPortals,animateVoidPortals,voidAttackPose} from './hov-portals-v16.js';
import {contactPose,contactTransform,longswordPose,longswordHeight,dioStandOnly} from './combat-contact.js';
import {createMonsterModel,animateMonster} from './monster-models.js';
import {createScenery} from './rift-scenery.js';
import {buildBastion} from './architecture.js';
import './armory.js';
import {skillFacets} from './skill-facets.js';
import {packRig} from './rig-batch.js';
import {finishRig} from './avatar-finish.js';
import * as THREE from 'three';
// Original, procedural 3D models. All combat remains in game.js; this module only renders.
// Pure animation curves: bounded to the combat clock and independent of render FPS.
window.Rift3DAnimation={
 airborneHeight(start,end,time,height=120){if(time<=start||time>=end||end<=start)return 0;let p=(time-start)/(end-start);return height*(p<.18?Math.sin(p/.18*Math.PI/2):Math.pow(1-(p-.18)/.82,.6))},
 ultimateHeight(start,end,time,height=140){if(time<=start||time>=end||end<=start)return 0;let elapsed=time-start,remaining=end-time;return height*Math.min(1,elapsed/.1,remaining/.22)},
 attackAmount(timeline,time){if(!timeline||timeline.phase==='Cancelled'||timeline.phase==='Ready')return 0;let elapsed=time-timeline.started,windup=Math.max(.001,timeline.windup||.2),recovery=Math.max(.001,timeline.recovery||.1);return elapsed<0?0:elapsed<windup?elapsed/windup:elapsed<windup+recovery?1-(elapsed-windup)/recovery:0}
};
window.Rift3D={create(canvas,map,paths){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1));renderer.setClearColor(GAME_CONFIG.gameModeId==='ARAM'?'#0b172b':'#102326');renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=false;renderer.shadowMap.type=THREE.PCFShadowMap;
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-800,800,500,-500,1,20000),models=new Map(),prewarm={pending:false,compiles:0},modelPool=new Map(),poolable=u=>u.type==='minion'&&!u.tentacle&&!u.spiritOwner&&!u.dvaBomb&&!u.clone&&!u.summoned;scene.add(new THREE.HemisphereLight(0xc8e9e7,0x264032,2.2));const sun=new THREE.DirectionalLight(0xffebc4,2.5);sun.position.set(600,1800,500);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1500,right:1500,top:1500,bottom:-1500,near:1,far:4500});sun.shadow.bias=-.001;scene.add(sun);scene.add(sun.target);if(GAME_CONFIG.gameModeId==='ARAM'){sun.color.set('#c3e8ff');sun.intensity=2.2;scene.fog=new THREE.FogExp2('#15273b',.000055)}
 // Pack articulated geometry after the first pose has added hero accessories.
 scene.onBeforeRender=()=>{for(const m of models.values())m.skinBatch?.update()};
 function releaseRig(m){m.skinBatch?.dispose();m.finish?.dispose()}
 const facets=skillFacets(scene);
 const world=GAME_CONFIG.world;const texture=new THREE.CanvasTexture(map);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;const ground=new THREE.Mesh(new THREE.PlaneGeometry(world,world),new THREE.MeshBasicMaterial({map:texture}));ground.rotation.x=-Math.PI/2;ground.position.set(world/2,-2,world/2);ground.receiveShadow=true;scene.add(ground);
 // A fine tile supplements the world atlas at combat zoom; one additional texture lookup.
 const relief=new Uint8Array(256*256*4);
 let pigment=98771;
 for(let i=0;i<256*256;i++){
   pigment=pigment*48271%2147483647;
   const x=i%256,y=i>>8;
   const l=128+73*(pigment/2147483647-.5)+14*Math.sin(.19635*x+Math.sin(.22*y)*2)+9*Math.sin(.172*y+.12*x);
   relief.set([l,l,l,255],4*i);
 }
 const detail=new THREE.DataTexture(relief,256,256);
 detail.wrapS=detail.wrapT=THREE.RepeatWrapping;detail.magFilter=THREE.LinearFilter;
 detail.generateMipmaps=true;detail.minFilter=THREE.LinearMipmapLinearFilter;detail.needsUpdate=true;
 ground.material.onBeforeCompile=shader=>{
   shader.uniforms.rockDust={value:detail};
   shader.fragmentShader='uniform sampler2D rockDust;\n'+shader.fragmentShader.replace('#include <map_fragment>',
    '#include <map_fragment>\n diffuseColor.rgb*=.69+.62*texture2D(rockDust,vMapUv*31.).rrr;');
 };
 // Soft, cheap contact shadows for solid objects (the shared ground plane is at -2).
 const shadeData=new Uint8Array(64*64*4);
 for(let i=0;i<4096;i++){
   const l=Math.hypot(i%64-31.5,(i>>6)-31.5)/32;
   shadeData.set([4,12,18,Math.max(0,1-l*l)**2*208],4*i);
 }
 const shade=new THREE.DataTexture(shadeData,64,64);
 shade.magFilter=shade.minFilter=THREE.LinearFilter;shade.needsUpdate=true;
 const shadowMat=new THREE.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false});
 function foot(root,r){
   const shadow=new THREE.Mesh(new THREE.PlaneGeometry(r*3.45,r*3.13),shadowMat);
   shadow.position.set(r*.16,-.16,r*.16);shadow.rotation.x=-Math.PI/2;root.add(shadow);
 }
 const matCache=new Map();function mat(color,glow=false){let key=color+glow;if(!matCache.has(key))matCache.set(key,new THREE.MeshStandardMaterial({color,roughness:glow?.35:.85,metalness:glow?.35:.12,emissive:glow?color:'#000000',emissiveIntensity:glow?.65:0,flatShading:true}));return matCache.get(key)}
 function mesh(group,geo,color,x=0,y=0,z=0,glow=false){let m=new THREE.Mesh(geo,mat(color,glow));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;group.add(m);return m}
 const box=(g,w,h,d,c,x=0,y=0,z=0,glow=false)=>mesh(g,new THREE.BoxGeometry(w,h,d),c,x,y,z,glow);
 const cylinder=(g,r1,r2,h,c,x=0,y=0,z=0,n=8)=>mesh(g,new THREE.CylinderGeometry(r1,r2,h,n),c,x,y,z);
 function crystal(g,color,x,y,z,size=15){let m=mesh(g,new THREE.OctahedronGeometry(size),color,x,y,z,true);m.scale.y=1.7;return m}
 function ring(g,r,color,y=1){let m=mesh(g,new THREE.TorusGeometry(r,1.3,4,48),color,0,y,0,true);m.rotation.x=-Math.PI/2;return m}
 function shuriken(g,color,x=0,y=0,z=0,size=8){let pivot=new THREE.Group();pivot.position.set(x,y,z);g.add(pivot);for(let i=0;i<4;i++){let blade=mesh(pivot,new THREE.ConeGeometry(size*.36,size*1.7,3),color,Math.sin(i*Math.PI/2)*size*.45,Math.cos(i*Math.PI/2)*size*.45,0);blade.rotation.z=-i*Math.PI/2;}cylinder(pivot,size*.24,size*.24,2,'#243a40').rotation.x=Math.PI/2;return pivot}
 let seed=73,rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 let scenery,polygonRevision;
 function refreshPolygons(){
   scenery?.dispose();
   scenery=createScenery(scene,GAME_CONFIG);
   polygonRevision=GAME_CONFIG.map.revision;
 }
 refreshPolygons();
 function weapon(g,id,color){let pivot=new THREE.Group();pivot.position.set(16,33,-2);g.add(pivot);
  if(id==='garen'){box(pivot,4,12,4,'#463c32',0,2,0);box(pivot,22,4,7,'#d8b469',0,9,0);let blade=box(pivot,9,43,4,'#c8e1e1',0,32,0);mesh(pivot,new THREE.ConeGeometry(6,12,4),'#e1efec',0,59,0).rotation.y=Math.PI/4;box(pivot,2,37,4.2,'#87b6c5',0,32,0);pivot.rotation.z=-.35}
  else if(id==='herrscher_of_the_void'){cylinder(pivot,2,3,64,'#d6b962',0,30,0);let tip=mesh(pivot,new THREE.OctahedronGeometry(10,0),'#f6e5a3',0,69,0,true);tip.scale.set(.5,2.1,.4);let core=mesh(pivot,new THREE.OctahedronGeometry(6,0),'#a27eea',0,43,0,true);pivot.userData.tipLength=86;}
  else if(id==='longsword_hunter'){let edge=new THREE.Group();pivot.add(edge);box(edge,4,18,5,'#3b3631',0,1,0);box(edge,18,3,9,'#d6ab58',0,12,0);for(let i=0;i<5;i++){let b=box(edge,4,15,3,'#d8e7e9',i*i*.18,23+i*13,0);b.rotation.z=-i*.035}let tip=mesh(edge,new THREE.ConeGeometry(3,13,4),'#f6ffff',5,88,0);tip.rotation.z=-.12;pivot.userData.blade=edge;pivot.userData.tipLength=95;pivot.userData.levelGlow=[];for(let c of ['#f0f5ff','#ffd15a','#ff4659']){let glow=box(edge,7,70,5,c,2,50,0,true);glow.visible=false;pivot.userData.levelGlow.push(glow)}let scabbard=box(g,7,66,7,'#273b49',-17,35,8);scabbard.rotation.z=-.35;pivot.userData.scabbard=scabbard;}
  else if(id==='yasuo'||id==='masteryi'||id==='genji'){box(pivot,3,14,4,'#423b38',0,1,0);box(pivot,17,3,8,id==='genji'?'#55dba4':'#ccb885',0,10,0);let blade=box(pivot,id==='masteryi'?8:4,57,3,id==='genji'?'#a4f9bd':id==='yasuo'?'#cedce7':'#92e3a5',0,39,0,id==='genji');blade.rotation.z=id==='yasuo'?-.09:0;mesh(pivot,new THREE.ConeGeometry(4,12,4),'#e0e9db',id==='yasuo'?2:0,73,0);pivot.rotation.z=-.4}
  else if(id==='anvil'){pivot.visible=false}
  else if(id==='great_sword'){ // 大剑侠：单刃厚背巨剑——宽剑身、亮刃口、带铆钉的剑脊、缠布长柄
   pivot.position.set(16,44,-8);cylinder(pivot,2.5,2.5,30,'#3a2a20',0,-4,0);for(let i=0;i<4;i++)box(pivot,5.8,1.6,5.8,'#7a4a32',0,-15+i*6,0);box(pivot,7,6,7,'#b88f3e',0,-21,0);box(pivot,26,5,11,'#4a515b',1,12,0);box(pivot,8,8,12,'#c9a24f',0,12,0);
   let outline=pts=>{let shape=new THREE.Shape();pts.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));return shape},plate=(pts,depth,color)=>{let geo=new THREE.ExtrudeGeometry(outline(pts),{depth,bevelEnabled:true,bevelThickness:.9,bevelSize:.9,bevelSegments:1});geo.translate(0,14,-depth/2);let b=new THREE.Mesh(geo,mat(color));b.castShadow=true;pivot.add(b);return geo};
   let geo=plate([[-9,0],[10,0],[13,22],[12,58],[15,92],[4,112],[-7,99],[-9,74],[-12,69],[-9,63]],4,'#aab6bf');plate([[10,2],[13,22],[12,58],[15,92],[4,112],[8,90],[7,58],[8,22]],2.2,'#eef4f6');
   box(pivot,6,78,7.4,'#5d6873',-5,56,0);for(let i=0;i<4;i++)box(pivot,3.4,3.4,8.6,'#c9a24f',-5,28+i*19,0);
   let glow=new THREE.Mesh(geo.clone(),new THREE.MeshBasicMaterial({color:'#fff1c0',transparent:true,opacity:0,depthWrite:false}));glow.scale.set(1.22,1.04,1.7);pivot.add(glow);pivot.userData.gsGlow=glow;pivot.userData.tipLength=126;pivot.rotation.set(.98,Math.PI/2,-.16)}
  else if(id==='darius'){cylinder(pivot,2.5,2.5,75,'#523b32',0,25,0);let head=box(pivot,33,26,6,'#b2bdc4',7,62,0);head.rotation.z=-.25;box(pivot,8,30,8,'#70343c',-5,60,0);pivot.rotation.z=-.4}
  else if(id==='illaoi'){cylinder(pivot,13,16,23,'#b6a15e',0,9,0);mesh(pivot,new THREE.TorusGeometry(12,4,6,12),'#64c1a0',0,28,0);box(pivot,9,14,14,'#5c8274',0,13,-6);pivot.rotation.x=-.3}
  else if(id==='sett'){box(pivot,15,18,15,'#d1a26a',0,2,0);for(let i=0;i<3;i++)box(pivot,4,4,16,'#ffdf94',-5+i*5,10,0,true);pivot.rotation.x=-.3}
  else if(id==='khazix'){for(let j=0;j<2;j++){let claw=mesh(pivot,new THREE.ConeGeometry(6,36,4),'#b3d5cc',j*8-5,9,-12);claw.rotation.x=-1.05;claw.rotation.z=j?.3:-.2}box(pivot,11,13,10,'#766193',0,2,0)}
  else if(id==='ashe'){let curve=new THREE.EllipseCurve(0,0,17,30,-Math.PI/2,Math.PI/2,false,0),points=curve.getPoints(20).map(p=>new THREE.Vector3(p.x,p.y,0));mesh(pivot,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),20,2.5,5,false),'#7bd5f3',0,8,0,true);box(pivot,1,60,1,'#b8e9ed',0,8,0)}
  else if(id==='ana'){box(pivot,7,8,60,'#3e5561',0,3,-20);cylinder(pivot,3,3,30,'#a6b9ca',0,3,-54).rotation.x=Math.PI/2;box(pivot,9,7,18,'#89a9bc',0,12,-22);crystal(pivot,'#c9e98e',0,7,-57,3);pivot.rotation.x=.1}
  else if(id==='zarya'){box(pivot,18,19,35,'#56647c',0,1,-11);cylinder(pivot,8,8,24,'#d592c8',0,2,-36).rotation.x=Math.PI/2;crystal(pivot,'#ef91f6',0,3,-49,7)}
  else if(id==='dva'){box(pivot,7,9,20,'#f2afcd',0,1,-6);box(pivot,4,4,13,'#f1e8f1',0,3,-20)}
  else if(id==='lux'){cylinder(pivot,1.5,1.5,65,'#c5a76c',0,18,0);crystal(pivot,'#c8a1f8',0,56,0,10)}
  else{let panel=box(pivot,20,2,16,'#16363e',0,1,0);box(pivot,16,1,12,color,0,3,0,true);for(let i=0;i<3;i++)box(pivot,12-i*2,1,1,'#dbfff5',0,4,-4+i*4)}return pivot;
 }
 const frozen=GAME_CONFIG.gameModeId==='ARAM';let snow=null,rubbleRevision=-1,rubbleMeshes=[];
 if(frozen){let a=GAME_CONFIG.aram,angle=(a.orientation_degrees||0)*Math.PI/180,left=a.bridge_min_x,right=a.bridge_max_x,center=a.bridge_center_y;
  texture.image=createARAMGround(GAME_CONFIG,true);texture.needsUpdate=true;ground.rotation.order='YXZ';ground.rotation.y=-angle;texture.repeat.set((right-left)/world,a.bridge_width/world);texture.offset.set(left/world,1-(center+a.bridge_width/2)/world);ground.geometry.dispose();ground.geometry=new THREE.PlaneGeometry(right-left,a.bridge_width);ground.position.set((left+right)/2,-2,center);
  let abyss=new THREE.Mesh(new THREE.PlaneGeometry(world,world),mat('#0b172b'));abyss.rotation.x=-Math.PI/2;abyss.position.set(world/2,-700,world/2);scene.add(abyss);
  let group=new THREE.Group(),pivot=new THREE.Group();pivot.position.set(world/2,0,world/2);pivot.rotation.y=-angle;group.position.set(-world/2,0,-world/2);pivot.add(group);scene.add(pivot);for(let x=left+200;x<right;x+=700)for(let sign of [-1,1]){let z=center+sign*(a.bridge_width/2+65);box(group,105,420,150,'#45647e',x,-190,z);box(group,125,24,170,'#bdd8e5',x,35,z);crystal(group,'#9acfee',x,80,z,18)}
  for(let x of [3100,6200,8800,11900])for(let sign of [-1,1]){let z=center+sign*(a.bridge_width/2+180);cylinder(group,60,85,80,'#56748b',x,38,z);box(group,70,130,65,'#b2cad6',x,140,z);mesh(group,new THREE.IcosahedronGeometry(34,0),'#c6dce6',x,230,z);box(group,110,30,30,'#8caabf',x,185,z);box(group,12,175,20,'#a6daf0',x+65,165,z);}
  let geo=new THREE.BufferGeometry(),positions=new Float32Array(450*3);for(let i=0;i<450;i++){positions[i*3]=(rand()-.5)*3400;positions[i*3+1]=rand()*900;positions[i*3+2]=(rand()-.5)*2600}geo.setAttribute('position',new THREE.BufferAttribute(positions,3));snow=new THREE.Points(geo,new THREE.PointsMaterial({color:'#dcefff',size:3,transparent:true,opacity:.7,depthWrite:false}));scene.add(snow);
 }

 function createUnit(u){if(u.dvaBomb)u={...u,type:'hero',hero:'dva',v11State:{form:'mech'},bombVisual:true};if(u.spiritOwner)u={...u,type:'hero',hero:u.spiritModel};let root=new THREE.Group(),body=new THREE.Group();root.add(body);let data={root,body,weapon:null,arms:[],legs:[],lastX:u.x,lastY:u.y,evolutionGems:[],wings:[],claws:[],spikes:[],baseScale:1};const team=u.team?'#eb7f8e':'#75c4ee';
  if(u.type==='hero'){
   const id=u.hero,coat=id==='dio'?'#c3a633':id==='zero'?'#183b45':id==='genji'?'#243e3d':id==='garen'?'#33537a':id==='ashe'?'#2b657e':id==='yasuo'?'#284f79':id==='masteryi'?'#496653':id==='khazix'?'#4c326f':id==='sett'?'#794546':'#776089',trim=u.color||'#69e2b7';
   cylinder(body,11,15,25,coat,0,26,0);let torso=box(body,24,22,15,coat,0,40,0);box(body,19,7,17,trim,0,49,0);let cape=box(body,24,33,3,coat,0,30,10);cape.rotation.x=-.2;
   for(let sign of [-1,1]){let leg=new THREE.Group();leg.position.set(sign*6,16,0);body.add(leg);box(leg,7,18,8,'#1c2b35',0,-6,0);box(leg,8,5,13,'#35464c',0,-15,-2);data.legs.push(leg);let arm=new THREE.Group();arm.position.set(sign*17,49,0);body.add(arm);box(arm,8,20,8,trim,0,-10,0);mesh(arm,new THREE.IcosahedronGeometry(5,0),id==='genji'?'#b5d9d0':'#d7b99c',sign,-22,0);arm.rotation.z=sign*.15;data.arms.push(arm)}
   mesh(body,new THREE.IcosahedronGeometry(11,1),id==='zero'?'#0a1d2a':'#d1b291',0,61,0);if(id==='zero'){box(body,20,4,17,'#294b58',0,64,0);box(body,14,3,1,trim,0,62,-10,true);crystal(body,trim,0,40,-9,4)}else{let hair=mesh(body,new THREE.SphereGeometry(11.4,8,5,0,Math.PI*2,0,Math.PI*.55),id==='garen'?'#433b35':id==='ashe'?'#84b9cd':'#e3c983',0,64,0)}
   if(id==='dio'){box(body,24,10,20,'#e2c755',0,72,0);box(body,22,4,23,'#74b68b',0,66,-1);let stand=new THREE.Group();body.add(stand);stand.position.set(34,8,18);cylinder(stand,14,17,28,'#d9c052',0,33,0);box(stand,33,20,22,'#dcc65e',0,49,0);box(stand,15,22,5,'#6c9f91',0,48,-13);mesh(stand,new THREE.IcosahedronGeometry(12,1),'#dbc96f',0,72,0);box(stand,26,6,24,'#638d85',0,77,0);box(stand,18,4,3,'#baffd0',0,71,-11,true);data.stand=stand;data.standArms=[];for(let sign of [-1,1]){box(stand,10,25,12,'#c0ad4b',sign*10,14,0);let arm=new THREE.Group();arm.position.set(sign*22,56,0);stand.add(arm);box(arm,12,20,13,'#dfc965',0,-10,0);box(arm,15,15,17,'#e6d47c',0,-27,-4);box(arm,17,7,18,'#6b9988',0,-19,0);data.standArms.push(arm);}}
   if(id==='anvil'){ // V19 砧岳：重装铠甲 + 右臂活塞巨拳（挂在右臂上，随出拳动画一起动）
    const iron='#3b3e46',plate='#5b5f69',bronze='#b9783a',glow='#ffb347';
    box(body,34,26,22,iron,0,41,0);box(body,30,12,24,plate,0,48,-1);box(body,22,6,25,bronze,0,36,-1);crystal(body,glow,0,44,-13,4);
    box(body,30,8,20,'#2a2c31',0,27,0);for(let sign of [-1,1]){box(body,12,14,10,plate,sign*9,22,0);box(body,13,9,16,'#2a2c31',sign*9,8,-2)}
    for(let sign of [-1,1]){let pad=box(body,17,9,20,bronze,sign*21,58,0);pad.rotation.z=sign*-.25;box(body,14,4,18,plate,sign*22,64,0).rotation.z=sign*-.25}
    mesh(body,new THREE.IcosahedronGeometry(12,1),plate,0,68,0);box(body,21,6,8,'#1c1e22',0,69,-9);box(body,16,2,2,glow,0,69,-13,true);box(body,6,10,22,bronze,0,78,0);
    let arm=data.arms[1];if(arm){let fist=new THREE.Group();fist.position.set(2,-26,0);arm.add(fist);box(fist,22,20,24,iron,0,-4,0);box(fist,25,7,27,bronze,0,7,0);for(let k=-1;k<=1;k++)box(fist,6,7,6,'#d9a35c',k*7,-15,-9);cylinder(fist,4,4,16,'#2a2c31',-11,12,6);cylinder(fist,4,4,16,'#2a2c31',11,12,6);crystal(fist,glow,0,0,-13,3.5);data.anvilFist=fist}
    if(data.arms[0])box(data.arms[0],11,12,11,plate,0,-18,0);
   }
   if(id==='great_sword'){const steel='#66717c',dark='#2b3036',gold='#c9a24f',cloth='#8c3b2b',fur='#a98d6c';box(body,27,20,19,steel,0,43,0);box(body,20,13,3,'#828e99',0,45,-10);box(body,5,14,2,gold,0,45,-12);box(body,25,6,20,dark,0,31,0);box(body,27,4,21,'#4d3527',0,28,0);box(body,8,6,3,gold,0,29,-11);
    // 左肩一整块弧形大甲（两层叠甲加一道金边），右肩只有一层，方便扛剑
    let round=(r,color,x,y,z,sx,sy,sz,tilt)=>{let o=mesh(body,new THREE.SphereGeometry(r,9,5,0,Math.PI*2,0,Math.PI*.55),color,x,y,z);o.scale.set(sx,sy,sz);o.rotation.z=tilt;return o};round(12,steel,-21,50,0,1.05,.95,1.12,.38);round(12.6,gold,-22,46.5,0,1.02,.62,1.1,.5);round(10,'#828e99',-27,43,0,.95,.8,1.1,.7);round(9.5,steel,18.5,49,0,1,.85,1.1,-.35);box(body,24,5,18,fur,0,54,1);
    for(let side of [-1,1]){box(body,10,13,3,cloth,side*7,20,-9).rotation.x=.12;box(body,4,12,15,dark,side*13,22,0).rotation.z=side*.16;box(data.legs[side<0?0:1],9,10,10,steel,0,-8,-1);let arm=data.arms[side<0?0:1];if(arm){box(arm,10,10,10,dark,0,-15,0);box(arm,11,3,11,gold,0,-11,0)}}
    // 开面圆盔：护额、护颊、后颈甲、短盔脊
    round(13.4,steel,0,63,1,1,1.02,1.04,0);box(body,3.4,5,21,gold,0,76,2.5).rotation.x=.12;box(body,21,3.4,3,gold,0,66.5,-11.6);for(let side of [-1,1])box(body,2.6,10,10,'#828e99',side*11.6,60,-3.5);box(body,18,8,3,steel,0,60,12.4).rotation.x=-.2;
    data.gsScarf=[];let hang=body;for(let i=0;i<3;i++){let g=new THREE.Group();g.position.set(i?0:-6,i?-13:56,i?0:11);hang.add(g);box(g,11-i*2,14,2,i%2?'#a54a35':cloth,0,-7,0);data.gsScarf.push(g);hang=g}}
   if(id==='herrscher_of_the_void'){box(body,25,23,18,'#382149',0,41,0);box(body,27,6,20,'#e6c675',0,29,0);box(body,28,8,20,'#e4deeb',0,68,1);for(let side of[-1,1]){let hair=box(body,12,38,6,'#ded5ec',side*15,49,11);hair.rotation.z=side*.2;let skirt=box(body,13,30,8,'#3a2154',side*10,18,2);skirt.rotation.z=side*.16;mesh(body,new THREE.ConeGeometry(5,16,4),'#ebc968',side*10,82,0,true)}data.hovGlow=mesh(body,new THREE.SphereGeometry(23,12,8),'#ffe49d',0,40,0,true);data.hovGlow.scale.set(1,1.6,1);data.hovGlow.material.transparent=true;data.hovGlow.material.opacity=.12;data.hovGlow.visible=false;data.hovSnapFinger=box(data.arms[0],2,9,2,'#f3d0b5',-1,-25,-3);data.hovSnapThumb=box(data.arms[0],5,2,2,'#f3d0b5',2,-23,-4);data.hovEvolution=mesh(body,new THREE.TorusGeometry(29,1.1,4,28),'#ab7fe3',0,40,0,true);data.hovEvolution.visible=false;data.hovPortals=[];data.hovRig=createVoidPortals(THREE,body,mat,Math.max(GAME_CONFIG.heroParams.herrscher_of_the_void.R.portal_count,GAME_CONFIG.heroParams.herrscher_of_the_void.R.enhanced_portal_count));}
   if(id==='longsword_hunter'){let flash=new THREE.Mesh(new THREE.SphereGeometry(24,12,8),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));flash.position.y=40;flash.scale.set(1,1.8,1);flash.visible=false;body.add(flash);data.successFlash=flash;box(body,28,20,20,'#40546a',0,40,0);box(body,18,13,22,'#a47c45',-19,49,0);box(body,15,11,20,'#576a78',19,49,0);box(body,23,6,22,'#d6b160',0,29,0);box(body,24,7,20,'#344557',0,68,0);data.swordAura=[];for(let i=0;i<2;i++){let aura=mesh(body,new THREE.TorusGeometry(25+i*8,1.1,4,30),'#ff4659',0,30+i*15,0,true);aura.rotation.x=Math.PI/2;aura.visible=false;data.swordAura.push(aura)}}
   if(id==='garen'){box(body,14,9,20,'#bba968',-19,49,0);box(body,14,9,20,'#bba968',19,49,0)}
   if(id==='yasuo'){data.windReady=[];for(let i=0;i<3;i++){let wind=mesh(body,new THREE.TorusGeometry(30+i*9,1.2,4,36),'#bdeefa',0,18+i*22,0,true);wind.rotation.x=Math.PI/2;wind.material.transparent=true;wind.material.opacity=.4;data.windReady.push(wind)}let tail=box(body,10,35,11,'#332e31',0,76,10);tail.rotation.x=-.7;box(body,29,17,21,'#5284aa',-18,47,0);cylinder(body,15,15,5,'#83b7c6',0,26,0);}
   if(id==='masteryi'){box(body,25,12,22,'#7f995c',0,65,0);for(let side of [-1,0,1])crystal(body,'#b8ff9b',side*7,65,-12,3);box(body,17,12,12,'#9aaf6f',-18,47,0);}
   if(id==='sett'){for(let side of [-1,1]){box(body,22,20,22,'#ceae81',side*19,50,5);let arm=data.arms[side<0?0:1];box(arm,16,17,14,'#cfa978',side,-22,-4);for(let i=0;i<3;i++)box(arm,4,4,15,'#ffdf94',-5+i*5,-28,-4,true);let ear=mesh(body,new THREE.ConeGeometry(6,13,4),'#b8665f',side*9,76,0);ear.rotation.z=side*.25;}}
   if(id==='genji'){box(body,22,19,18,'#a4c5be',0,42,0);box(body,24,10,18,'#b9d4cc',0,61,0);box(body,20,3,3,'#71ffae',0,63,-10,true);box(body,9,16,5,'#193d36',0,40,-10);for(let side of [-1,1]){box(body,12,8,16,'#a6c3b7',side*18,49,0);box(body,4,22,2,'#67d994',side*7,27,-9,true);}let scarf=box(body,8,39,3,'#518a78',-8,43,12);scarf.rotation.z=-.2;data.shuriken=shuriken(body,'#b6f2dc',19,29,-8);data.backBlade=box(body,6,67,5,'#18332e',-9,42,14);data.backBlade.rotation.z=-.5;data.deflect=new THREE.Group();body.add(data.deflect);let arc=mesh(data.deflect,new THREE.TorusGeometry(29,2,4,24,Math.PI),'#83ffcf',0,40,-19,true);arc.rotation.z=Math.PI/2;for(let i=0;i<3;i++){let spark=shuriken(data.deflect,'#baffdf',-17+i*17,26+i%2*16,-20,4);spark.rotation.z=i;}data.deflect.visible=false;
    let w=data.waki=new THREE.Group();w.position.set(8,44,-12);body.add(w);
    box(w,3,7,3,"#2a4d44",0,-3,0);box(w,2.5,30,1.5,"#e6fff4",0,17,0,true);box(w,7,2,4,"#7fe8b8",0,1.5,0);w.visible=false;}
   if(id==='khazix'){for(let side of [-1,1]){let wing=new THREE.Group();wing.position.set(side*11,44,10);body.add(wing);let panel=box(wing,23,35,3,'#6a559b',side*9,0,0);panel.rotation.z=side*.35;wing.rotation.y=side*.5;data.wings.push(wing);for(let n=0;n<3;n++){let spike=mesh(body,new THREE.ConeGeometry(4,18,4),'#bca4da',side*(10+n*3),44+n*7,15);spike.rotation.x=.8;data.spikes.push(spike)}let claw=mesh(body,new THREE.ConeGeometry(6,32,4),'#b9d8c9',side*25,24,-13);claw.rotation.x=-.9;data.claws.push(claw)}crystal(body,'#8af5b8',0,62,-11,4);}
   if(id==='ana'){let hood=box(body,28,20,24,'#536f87',0,65,5);box(body,20,10,10,'#222f41',0,61,-9);box(body,6,4,3,'#e8ca76',-5,62,-15);cape.scale.y=1.3;}
   if(id==='zarya'){torso.scale.set(1.45,1.2,1.4);box(body,25,8,20,'#e39cc9',0,72,0);for(let side of [-1,1])box(body,17,17,19,'#92b8c8',side*20,49,0);}
   if(id==='dva'&&u.v11State?.form!=='pilot'){for(let child of [...body.children])body.remove(child);box(body,61,43,50,'#d68ba9',0,43,0);mesh(body,new THREE.SphereGeometry(18,12,8),'#557987',0,50,-25).scale.set(1.15,1,0.5);for(let side of [-1,1]){box(body,20,39,24,'#c783a0',side*25,20,0);box(body,24,12,35,'#7b627d',side*25,6,-9);box(body,17,24,27,'#e7a6c6',side*40,42,-11);box(body,12,12,25,'#5b7880',side*40,40,-30);crystal(body,'#98ffcb',side*40,40,-45,6);}data.arms=[];data.legs=[];if(u.bombVisual){let glow=new THREE.Mesh(new THREE.SphereGeometry(53,12,8),new THREE.MeshBasicMaterial({color:'#ff1834',transparent:true,opacity:.3,depthWrite:false}));glow.position.y=38;body.add(glow);data.bombGlow=glow;}}
   if(id==='xuefeng'){for(let child of [...body.children]){child.traverse(o=>o.geometry?.dispose());body.remove(child)}data.xuefengRig=createXuefengRig(THREE,body,mat);data.arms=data.xuefengRig.arms;data.legs=data.xuefengRig.legs;}data.weapon=data.xuefengRig?.weapon||weapon(body,id,trim);data.groundRing=ring(root,23,u.player?'#a2ffe3':team);data.baseScale=1.18;
   data.stunStars=new THREE.Group();data.stunStars.position.y=85;root.add(data.stunStars);for(let i=0;i<3;i++){let a=i*Math.PI*2/3;mesh(data.stunStars,new THREE.OctahedronGeometry(3.5),'#ffe575',Math.cos(a)*15,0,Math.sin(a)*15,true)}data.stunStars.visible=false;
   data.redBuff=ring(root,28,'#ff6748',5);data.blueBuff=ring(root,31,'#69a9ff',7);data.redBuff.visible=data.blueBuff.visible=false;
  }else if(['tower','nexus','inhibitor'].includes(u.type)){
    if(u.type==='nexus')body.scale.setScalar(GAME_CONFIG.nexus.modelRadius/82);
    data.bastion=buildBastion(body,u);
    foot(root,u.type==='tower'?42:u.type==='nexus'?95:68);
  }
  else if(u.type==='monster'&&u.monsterId){let d=window.MONSTERS_V14.find(d=>d.id===u.monsterId);foot(root,d.radius*1.08);data.monsterRig=createMonsterModel(d);body.add(data.monsterRig.group);data.baseScale=1;}
  else if(u.type==='monster'){mesh(body,new THREE.IcosahedronGeometry(30,1),u.color||'#809a88',0,30,0);data.baseScale=1.3;}
  else if(u.plant&&window.PlantModelsV28){data.plantRig=PlantModelsV28.build(u,THREE);body.add(data.plantRig.group);data.baseScale=1;}
  else if(u.tentacle){
   let G=data.tentacleRig=new THREE.Group();body.add(G);data.tentacleSegs=[];
   let mat=new THREE.MeshStandardMaterial({color:"#5dffa0",emissive:"#22c46e",emissiveIntensity:.55,transparent:true,opacity:.55,depthWrite:false,roughness:.3,metalness:.05,flatShading:true});
   for(let j=0;j<24;j++){let m=new THREE.Mesh(new THREE.SphereGeometry(15-j*.5,10,8),mat);G.add(m);data.tentacleSegs.push(m)}
   data.baseScale=1.3;
  }
  else if(u.spiritOwner){cylinder(body,13,16,47,'#7be6c8',0,25,0);mesh(body,new THREE.IcosahedronGeometry(10,1),'#b0f7de',0,59,0);ring(root,22,'#8ae6d3');data.baseScale=1.4}
  else{cylinder(body,7,10,13,team,0,11,0);mesh(body,new THREE.IcosahedronGeometry(6,0),'#b9c6bd',0,22,0);data.weapon=box(body,2,20,3,'#bdccd0',11,17,-2);if(u.super){box(body,21,10,19,'#92847c',0,18,0);crystal(body,team,0,27,-6,4);}data.baseScale=1.1;}root.scale.setScalar(u.type==='tower'?(u.modelScale||1):data.baseScale*(u.visualScale||1));scene.add(root);if(u.hero==='dio')rememberDioJoints(data);if(u.spiritOwner)root.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.55;o.material.emissive?.set('#5bc7aa')}});return data;
 }
 const animation=window.Rift3DAnimation,living=new Set(),failed=new Map();let width=0,height=0,renderFrames=0,renderCost=0,calm=0,adaptiveRatio=Math.min(devicePixelRatio,1);
 // V19 砧岳：蓄力姿态（右臂后拉、上身后仰、拳核随蓄力变亮）与强化Q（拳核变蓝并闪烁、外圈电弧）。敌我双方都能看到。
 function animateAnvil(m,u,time){let s=u.anvilState||{},arm=m.arms[1],fist=m.anvilFist,charge=s.charging?Math.min(1,Math.max(0,(time-s.charging.start)/(GAME_CONFIG.heroParams.anvil?.Q.charge_max||1))):0,emp=(s.empoweredUntil||0)>time;
  if(!m.anvilGlow){let core=null;fist.traverse(o=>{if(o.isMesh&&o.material?.emissive&&o.material.emissiveIntensity>0&&!core)core=o});if(core){core.material=core.material.clone();m.anvilGlow=core}m.anvilArc=new THREE.Mesh(new THREE.TorusGeometry(20,1.6,6,24),new THREE.MeshBasicMaterial({color:'#bfe6ff',transparent:true,opacity:.0}));m.anvilArc.rotation.x=Math.PI/2;fist.add(m.anvilArc)}
  if(charge>0&&arm){arm.rotation.x=1.1*charge;arm.rotation.z=-.35*charge;m.body.rotation.x=-.18*charge;fist.scale.setScalar(1+.25*charge)}else{fist.scale.setScalar(emp?1.12+.06*Math.sin(time*14):1);if(!s.dash)m.body.rotation.x=0}
  if(m.anvilGlow){let c=m.anvilGlow.material;c.color.set(emp?'#7fc8ff':'#ffb347');c.emissive.set(emp?'#4aa3ff':'#ffb347');c.emissiveIntensity=emp?1.4+.8*Math.abs(Math.sin(time*9)):.6+2*charge;m.anvilGlow.scale.setScalar(1+1.4*charge+(emp?.5:0))}
  if(m.anvilArc){m.anvilArc.material.opacity=emp?.55+.4*Math.abs(Math.sin(time*11)):charge>0?.5*charge:0;m.anvilArc.material.color.set(emp?'#bfe6ff':'#ffd27a');m.anvilArc.rotation.z=time*6;m.anvilArc.scale.setScalar(1+.3*charge)}}
 // V19 大剑侠：背剑/蓄力举剑（等级越高越往后、身体下沉、剑身光越亮，过蓄闪红）/ 落剑 / 上挑相杀 / 十字斩 / 肩撞 / 格挡 / 奥义高举。
 function animateGreatSword(m,u,time){let s=u.greatswordState||{},w=m.weapon,glow=w.userData.gsGlow,body=m.body,P=GAME_CONFIG.heroParams.great_sword,H=Math.PI/2,c01=x=>Math.max(0,Math.min(1,x)),out=x=>1-Math.pow(1-c01(x),3),inn=x=>Math.pow(c01(x),2.4),mixN=(a,b,k)=>a+(b-a)*k;
  // 姿势：p 剑柄位置；r 前后倾、绕剑身自转、左右倾；a 右臂、左臂；lean 身体前后倾（负为前）；sink 下沉；twist 腰部转动
  let mix=(A,B,k)=>({p:A.p.map((v,i)=>mixN(v,B.p[i],k)),r:A.r.map((v,i)=>mixN(v,B.r[i],k)),a:A.a.map((v,i)=>mixN(v,B.a[i],k)),lean:mixN(A.lean,B.lean,k),sink:mixN(A.sink,B.sink,k),twist:mixN(A.twist,B.twist,k)});
  let CARRY={p:[16,44,-8],r:[.98,H,-.16],a:[1.15,-.12,.05,-.15],lean:0,sink:0,twist:0},RAISE={p:[13,56,-2],r:[1.35,H,-.3],a:[2.4,-.25,2.2,.6],lean:.06,sink:3,twist:-.3},FULL={p:[10,60,4],r:[1.98,H,-.22],a:[2.95,-.35,2.75,.7],lean:.18,sink:8,twist:-.55},DOWN={p:[2,30,-24],r:[-1.44,H,0],a:[1.3,-.4,1.3,.4],lean:-.28,sink:7,twist:.12},
   RIGHT={p:[7,38,-13],r:[-1.5,H*2,.1],a:[1.4,-.35,1.25,.6],lean:-.04,sink:4,twist:-1.6},LEFT={p:[2,34,-16],r:[-1.55,H*2,0],a:[1.4,-.45,1.2,.4],lean:-.1,sink:5,twist:1.35},LOW={p:[14,31,3],r:[2.0,-H,-.55],a:[-.35,.25,.55,.7],lean:-.2,sink:7,twist:-.55},UP={p:[8,58,-10],r:[5.9,-H,0],a:[2.5,-.3,2.4,.5],lean:.1,sink:0,twist:.35},
   RAM={p:[17,34,12],r:[2.0,H,-.45],a:[-.6,.15,.95,-.35],lean:-.4,sink:7,twist:-1.05},WALL={p:[19,23,-21],r:[-.1,0,.98],a:[1.15,-.15,1.4,.55],lean:-.06,sink:6,twist:0},BACK={p:[13,38,9],r:[-1.5,H,.7],a:[.1,.1,1.1,.3],lean:.05,sink:6,twist:-.7},STAB={p:[5,38,-36],r:[-1.52,H,-.1],a:[1.6,-.25,1.5,.45],lean:-.24,sink:7,twist:.25};
  let pose=CARRY,glowOn=0,glowColor='#fff1c0',hop=0,tl=u.attackTimeline;
  let rest=(from,at,end)=>{let k=(time-at)/Math.max(.05,end-at);return mix(from,CARRY,k<.55?0:out((k-.55)/.45))};// 打完定住一会儿，再把剑扛回肩上
  if(s.charging&&P){let c=s.charging,t=[P.P.charge_level_1_time,P.P.charge_level_2_time,P.P.charge_level_3_time],e=(c.bank||0)+Math.max(0,time-c.start),l=e<t[0]?0:e<t[1]?1:e<t[2]?2:3,over=e>=t[2]+P.P.overcharge_time,p=c01(e/t[2]);
   pose=mix(mix(CARRY,RAISE,out((time-c.start)/.14)),FULL,p);let shake=(over?.05:.012*l)*Math.sin(time*46);pose.twist+=shake;pose.r[0]+=shake;
   glowOn=over?(Math.sin(time*30)>0?.6:.12):[.06,.28,.48,.75][l]+(l?.08*Math.sin(time*18):0);glowColor=over?'#ff5d4a':['#c9d3dc','#f4f8ff','#ffd15a','#ffe7a0'][l]}
  else if(s.r){let r=s.r;if(r.phase==='thrust'){pose=mix(CARRY,BACK,out((time-r.start)/Math.max(.05,r.thrustAt-r.start)));glowOn=.45;glowColor='#ffb38a'}
   else{let k=c01((time-r.slamAt)/Math.max(.01,r.chargeAt-r.slamAt)),a=(time-r.slamAt)/.12;pose=a<1?mix(BACK,STAB,out(a)):mix(STAB,FULL,out(k*1.6-.2));glowOn=.4+.55*k;glowColor=k>.95?'#fff6d8':'#ffd98a';pose.twist+=.02*Math.sin(time*50)*k}}
  else if(s.swing){let sw=s.swing,hits=sw.hits||[],first=hits[0]?.at??sw.start,last=hits[hits.length-1]?.at??sw.start,start=sw.start??first,k=(time-start)/Math.max(.05,first-start);glowColor=sw.kind==='R'?'#ffe08a':'#fff1c0';
   if(sw.kind==='W'){let q=c01((time-start)/.2),e=out(q);pose=q<1?mix(LOW,UP,e):rest(UP,start+.2,sw.end);if(q<1)pose.r[2]-=1.0*Math.sin(e*Math.PI);glowOn=.3*(1-q);glowColor='#ffcf8a'}
   else if(sw.kind==='CROSS'){let A0=mix(FULL,RAISE,.4),B0=mix(FULL,RAISE,.4);A0.r[2]=-.85;B0.r[2]=.85;B0.twist=.6;let A1={...DOWN,r:[-1.3,H,.75],twist:.6},B1={...DOWN,r:[-1.3,H,-.75],twist:-.5};let k2=(time-first)/Math.max(.05,last-first);pose=time<first?mix(A0,A1,inn(k)):time<last?(k2<.45?mix(A1,B0,out(k2/.45)):mix(B0,B1,inn((k2-.45)/.55))):rest(B1,last,sw.end);glowOn=time<last?.4:.1;glowColor='#ffcf8a'}
   else if(sw.kind==='THRUST')pose=rest(STAB,start,sw.end);
   else if(hits.length>1){// 真·蓄力斩：先短促一劈，再带着身体抡起来重砸
    let mid=first+(last-first)*.5;if(time<first)pose=mix(FULL,{...DOWN,lean:-.12,twist:.5},inn(k));else if(time<mid){let q=out((time-first)/(mid-first));pose=mix({...DOWN,lean:-.12,twist:.5},FULL,q);hop=13*Math.sin(q*H)}else if(time<last){let q=inn((time-mid)/(last-mid));pose=mix(FULL,DOWN,q);hop=13*(1-q)}else pose=rest({...DOWN,sink:11},last,sw.end);glowOn=time<last?.55:.25*(1-c01((time-last)/.3));glowColor=sw.power?.length?'#ffb347':'#fff1c0'}
   else{pose=time<first?mix(FULL,DOWN,inn(k)):rest(sw.kind==='R'?{...DOWN,sink:12}:DOWN,last,sw.end);glowOn=time<first?.45:.2*(1-c01((time-last)/.25));if(sw.kind==='R'&&time<first)hop=8*Math.sin(c01(k)*Math.PI)}}
  else if(s.tackle){let k=(time-s.tackle.start)/Math.max(.05,s.tackle.end-s.tackle.start);pose=mix(CARRY,RAM,k<.7?out(k/.25):1-.4*((k-.7)/.3));if(s.tackle.precise){glowOn=.4;glowColor='#ffd15a'}}
  else if(s.offset){let o=s.offset;if(o.swung)pose=mix(LOW,UP,out(1-(o.end-time)/.15));else{pose=mix(CARRY,LOW,out((time-o.start)/.12));glowOn=time>=o.windowStart?.32+.1*Math.sin(time*22):.05;glowColor='#ffcf8a'}}
  else if(s.guard){let e=time-s.guard.start;pose=mix(CARRY,WALL,out(e/.09));if(e<=(P?.GUARD.perfect_window||.2)||s.guard.perfect){glowOn=.5;glowColor='#fff6d8'}}
  else if(tl?.started!=null&&(u.pendingAttack||u.attackAnim>0)){let e=time-tl.started,wind=Math.max(.08,tl.windup||.3),k=e/wind,wide=u.pendingAttack?.snapshot?.sweep||s.combo?.swept?1.25:1,R0={...RIGHT,twist:RIGHT.twist*wide*.8},L0={...LEFT,twist:LEFT.twist*wide*.8};pose=k<.6?mix(CARRY,R0,out(k/.6)):k<1.25?mix(R0,L0,c01((k-.6)/.65)):mix(L0,CARRY,out((e-wind*1.25)/.3));if(wide>1&&k>.6&&k<1.3){glowOn=.35;glowColor='#ffd15a'}}
  w.rotation.order='XZY';w.rotation.set(pose.r[0],pose.r[1],pose.r[2]);w.position.set(...pose.p);body.rotation.order='YXZ';body.rotation.x=pose.lean;body.rotation.z=0;body.rotation.y+=pose.twist;body.position.y=(body.position.y||0)-pose.sink+hop;
  let[L,R]=m.arms;if(R)R.rotation.set(pose.a[0],0,pose.a[1]);if(L)L.rotation.set(pose.a[2],0,pose.a[3]);if(pose.sink>2)m.legs.forEach((g,i)=>g.rotation.x=(i?-1:1)*Math.min(.5,pose.sink*.055));
  if(m.gsScarf)m.gsScarf.forEach((g,i)=>{g.rotation.x=.28+.1*Math.sin(time*3.2-i*.9)+(s.tackle||s.swing?.35:0)});
  if(glow){glow.material.opacity=glowOn;glow.visible=glowOn>.01;glow.material.color.set(glowColor)}}
 function liftHeight(u,time){
   if(u.hero==='garen'&&u.attackTimeline?.started!=null&&(u.pendingAttack?.snapshot?.silence||u.pendingAttack?.snapshot?.empowered)){
     let tl=u.attackTimeline,k=Math.max(0,Math.min(1,(time-tl.started)/Math.max(.05,tl.windup||.2)));return 70*Math.sin(k*Math.PI)
   }
   if(u.illaoiLeap&&time<u.illaoiLeap.end){let L=u.illaoiLeap,k=Math.max(0,Math.min(1,(time-L.start)/Math.max(.05,L.end-L.start)));return 150*Math.sin(k*Math.PI*.95)}
   if(u.anvilLift){let v=u.anvilLift;if(v.mode==='rise')return v.height*Math.min(1,Math.max(0,(time-v.start)/v.rise));let k=Math.max(0,Math.min(1,(time-v.start)/Math.max(.01,v.end-v.start)));return v.mode==='fall'?v.height*(1-k*k):Math.sin(Math.PI*k)*v.height}if(u.hero==='herrscher_of_the_void'||u.hovState?.judgement||u.hovState?.landing)return HOVGeometryV16.height(u,time,GAME_CONFIG.heroParams.herrscher_of_the_void);if(u.hero==='longsword_hunter'&&u.longswordLift)return longswordHeight(u,time);
  if(u.dariusLeapVisual&&time>=u.dariusLeapVisual.start&&time<u.dariusLeapVisual.end){let v=u.dariusLeapVisual;return Math.sin(Math.PI*(time-v.start)/(v.end-v.start))*v.height}let visual=u.yasuoUltVisual||u.airborneRVisual;
  if(visual&&time>=visual.start&&time<visual.end)return animation.ultimateHeight(visual.start,visual.end,time,visual.height||140);
  let height=0;if(u.hero==='dva'){let z=u.v11State;if(z?.form==='pilot'&&time<z.ejectedAt+.5)height=Math.max(0,Math.sin((time-z.ejectedAt)/.5*Math.PI)*95);if(z?.mechLandedAt&&time<z.mechLandedAt+.3)height=Math.max(0,120*(1-(time-z.mechLandedAt)/.3));}
  if(u.displacement?.type==='LEAP'){let d=u.displacement; height=Math.sin(Math.PI*Math.max(0,Math.min(1,(time-d.startTime)/(d.endTime-d.startTime))))*120;}
  if(u.statuses instanceof Map)for(let s of u.statuses.values())if(s.type==='AIRBORNE'&&s.endTime>time)height=Math.max(height,animation.airborneHeight(s.startTime,s.endTime,time,s.visualHeight||120));
  return height;
 }
 function animateHero(m,u,time,moving,lift){if(u.hero==='xuefeng'){animateXuefengRig(THREE,m.xuefengRig,m.body,u,time,moving,GAME_CONFIG.heroParams.xuefeng,contactPose(u,time,m.root.scale.x),m.root.scale.x);return;}
  let id=u.hero,z=u.championState||{},g=u.genjiState,blade=!!g&&g.bladeUntil>time,deflect=!!g&&g.deflectUntil>time,reload=!!g&&g.reloadUntil>time;
  m.body.rotation.y=-(deflect?g.deflectAngle:u.angle)-Math.PI/2;
  if(u.spin>0)m.body.rotation.y=time*12;
  if(id==='darius'&&(u.dariusSpinUntil||0)>time)m.body.rotation.y=-(u.angle||0)-Math.PI/2+(1-(u.dariusSpinUntil-time)/.35)*Math.PI*2;
  let step=moving?Math.sin(time*(id==='zero'?9:7)+u.id):0;
  for(let i=0;i<m.legs.length;i++)m.legs[i].rotation.x=step*(i?1:-1)*.45;
  m.body.position.y=moving?Math.abs(step)*2:Math.sin(time*2+u.id)*.7;
  let standOnly=dioStandOnly(u,time),tl=standOnly?null:u.attackTimeline;
  if(tl&&m.attackId!==tl.castId){m.attackId=tl.castId;m.punchRight=!!(tl.settRight??tl.rightPunch??u.pendingAttack?.snapshot?.settRight??u.pendingAttack?.snapshot?.rightPunch??z.rightReady);}
  let amount=animation.attackAmount(tl,time);
  if(!standOnly&&!tl&&u.attackAnim>0)amount=Math.sin((1-u.attackAnim/(u.attackAnimDuration||.5))*Math.PI);
  for(let i=0;i<m.arms.length;i++){let a=m.arms[i];a.rotation.set(moving?step*(i?1:-1)*.25:0,0,(i?1:-1)*.15);a.position.z=0;}
  if(m.weapon&&m.arms.length){
   m.weapon.position.set(16,33,-2);m.weapon.rotation.set(0,0,id==='garen'?-.35:0);
   if(['garen','yasuo','masteryi','darius','illaoi','longsword_hunter'].includes(id)||blade){m.weapon.rotation.set(amount*1.3,-.9+amount*1.8,-.35+amount*.7);m.arms[1].rotation.x=-amount*1.1;}
   else if(id==='sett'){
    m.weapon.visible=false;let arm=m.arms[m.punchRight?1:0];arm.rotation.x=-amount*1.6;arm.rotation.y=(m.punchRight?-1:1)*amount*.45;arm.position.z=-amount*12;
    if(z.punch){let wind=Math.max(0,1-(z.punch.at-time)/.65);m.arms[1].rotation.x=.6+wind*.5;m.arms[1].position.z=5;}
   }else{m.weapon.rotation.x=amount*(id==='lux'?-1.05:id==='ashe'?-.2:.8);m.weapon.rotation.z+=amount*(id==='ashe'?.12:.35);if(id==='zero')m.weapon.rotation.y=amount*.6;}
   if(u.castWindup>0&&!standOnly&&id!=='sett'&&id!=='yasuo')m.weapon.rotation.x=-.7;
   if(id==='darius'&&(u.dariusSpinUntil||0)>time){m.weapon.rotation.set(0,0,1.35);m.arms[1].rotation.x=-1.1;}if(id==='darius'&&u.dariusLeapVisual&&time<u.dariusLeapVisual.until){let v=u.dariusLeapVisual,p=Math.max(0,Math.min(1,(time-v.start)/(v.end-v.start)));m.weapon.rotation.set(-1.8+p*3.1,0,0);m.arms[1].rotation.x=-1.7+p*2;m.legs[0].rotation.x=-.5;m.legs[1].rotation.x=.5;}
   // First two Q casts physically thrust the katana; no fake projectile is emitted here.
   if(m.windReady)for(let [i,w]of m.windReady.entries()){w.visible=(u.championState?.qStacks||0)>=GAME_CONFIG.heroParams.yasuo.Q.stack_cap&&u.championState.qExpires>time;w.rotation.z=time*(3+i);w.rotation.y=Math.sin(time*5+i)*.25;w.position.y=18+i*22+Math.sin(time*4+i)*8}let q=u.yasuoQVisual,pending=u.pendingCast;
   if(id==='yasuo'&&(q&&q.end>time||pending?.i===0)){
    let third=q?.third??((z.qStacks||0)>=2),eq=q?.eq;
    if(!third&&!eq){let thrust=q?Math.sin(Math.PI*Math.max(0,Math.min(1,(time-q.start)/Math.max(.001,q.end-q.start)))):Math.max(0,1-u.castWindup/Math.max(.001,pending.windup||.25));m.weapon.rotation.set(-Math.PI/2,0,-.15);m.weapon.position.z=-2-thrust*29;m.arms[1].rotation.x=-1.2;}
   }
   let ult=u.yasuoUltVisual;
   if(id==='yasuo'&&ult&&ult.end>time){let p=Math.max(0,(time-ult.start)/Math.max(.001,ult.end-ult.start)),cut=Math.sin(Math.min(3,p*3)*Math.PI*2);m.weapon.rotation.set(1.2,-cut*1.6,cut*.8);m.body.rotation.z=cut*.07;}
   else m.body.rotation.z=0;
  }
  if(id==='dio'&&m.stand){let down=u.dioState?.downUntil>time,q=u.dioState?.q,pose=u.dioPunchVisual,hit=pose&&pose.until>time;m.body.rotation.z=down?Math.PI/2:0;m.body.position.y=down?-12:m.body.position.y;m.stand.visible=!down;m.stand.rotation.y=q?-(q.angle-u.angle):0;m.stand.position.set(32,8,(standOnly||amount>0)?-16:18);for(let i=0;i<2;i++){let a=m.standArms[i],phase=q?(time-q.start)*q.count/Math.max(.01,q.end-q.start)*Math.PI*2+i*Math.PI:0,strike=q?Math.max(0,Math.sin(phase)):amount*(i?1:.3);a.rotation.x=-.3-strike*1.4;a.position.z=-strike*18;}if(down)for(let a of m.arms)a.rotation.x=0;}
  if(id==='genji'){
   if(m.bladeForm!==blade){m.bladeTransition=time;m.bladeForm=blade;}
   let transition=Math.max(0,1-(time-(m.bladeTransition||-99))/.35);
   m.weapon.visible=!deflect&&(blade||transition>0);
   m.waki.visible=deflect||!!(g?.dash&&g.dash.end>time);
   if(deflect){m.waki.rotation.set(-1.1+Math.sin(time*21)*.25,0,Math.sin(time*34)*1.35);m.waki.position.set(8,44,-12)}m.shuriken.visible=!blade&&!deflect&&!reload;m.backBlade.visible=!blade;m.deflect.visible=deflect;
   if(!blade&&!deflect){m.weapon.position.set(-9,42,14);m.weapon.rotation.set(0,0,-.5);}
   if(blade){let sv=u.genjiBladeVisual,ot=sv?.right?-1:1,sk=sv&&sv.until>time?Math.min(1,Math.max(0,(time-(sv.start??sv.until-.3))/(sv.swing||.3))):1,se=1-Math.pow(1-sk,3),sw=sv&&sv.until>time;/* 源氏拔刀：挥砍时剑和右臂沿刀光弧线横扫（az 为剑相对正前方的水平角，左正右负）；不挥砍时用原来的持剑姿势，收刀后 0.18 秒内平滑过渡回去 */let rs=sw?0:Math.min(1,Math.max(0,(time-(sv?.until??-99))/.18)),az=sw?ot*(1-2*se)*1.25:-ot*1.25+(-1.25+ot*1.25)*rs*rs*(3-2*rs)/* 收刀从身前收回右侧 */,fr=Math.max(.35,Math.cos(az)),mx=(p,q)=>p+(q-p)*rs;if(rs<1){m.body.rotation.y=-(sw?sv.angle:u.angle)-Math.PI/2+az*.25*(1-rs),m.weapon.rotation.set(0,Math.PI/2+az,-Math.PI/2+.06);let q0=m.weapon.quaternion.clone();if(!sw)m.weapon.rotation.set(.35,ot*.4,-.6),m.weapon.quaternion.copy(q0.slerp(m.weapon.quaternion,rs))}else m.weapon.rotation.set(.35,ot*.4,-.6);m.weapon.position.set(mx(12-Math.sin(az)*18,6),mx(42,44),mx(-6-fr*13,12)),m.arms[1].rotation.set(mx(1.3,-.5),0,mx(-az*.9,0)),m.arms[0].rotation.set(mx(.55+.35*fr,0),0,mx(.35,0)),transition>0&&(m.arms[1].rotation.x=-transition*2)}
   else if(deflect){m.weapon.position.set(5,42,-15);m.weapon.rotation.set(.25,0,-Math.PI/2+Math.sin(time*25)*.12);m.arms[1].rotation.x=-1.5;m.arms[0].rotation.x=-.9;m.deflect.rotation.z=Math.sin(time*20)*.08;}
   else{m.arms[1].rotation.x=-amount*1.5;m.shuriken.rotation.z=time*5+amount*8;if(reload){let spin=Math.sin((g.reloadUntil-time)*Math.PI*4);m.arms[0].rotation.x=-1.35;m.arms[1].rotation.x=-.9+spin*.2;m.arms[1].rotation.z=-.55;m.shuriken.visible=true;m.shuriken.rotation.z=time*18;}}
   if(transition>0&&!deflect){m.weapon.position.z-=transition*15;m.weapon.rotation.x-=transition*1.2;}
   if(g?.dash&&g.dash.end>time){m.body.rotation.x=-.35;m.arms[0].rotation.x=.8;m.weapon.visible=!!blade;
     let k=Math.min(1,Math.max(0,(time-g.dash.started)/Math.max(.01,g.dash.end-g.dash.started)));
     m.waki.position.set(10,40,-18);m.waki.rotation.set(-1.35,0,-1.3+(1-(1-k)**2)*2.6);
     m.arms[1].rotation.x=-1.6;m.arms[1].rotation.z=-.6+k*1.2;}else m.body.rotation.x=0;
   if(u.pendingCast?.i===0){m.arms[0].rotation.x=-1.25;m.arms[1].rotation.x=-1.25;}
  }
  if(id==='ana'&&u.v11State?.reloadUntil>time){m.arms[0].rotation.x=-1.2;m.arms[1].rotation.x=-.8+Math.sin(time*12)*.2;m.weapon.rotation.z=.4;}if(id==='zarya'&&m.weapon){let energy=u.v11State?.energy||0;m.weapon.scale.setScalar(1+energy*.001);if(u.v11State?.reloadUntil>time){m.arms[0].rotation.x=-1.1;m.weapon.rotation.x=.5;}}if(id==='khazix'){let ev=z.evolutions||[];for(let claw of m.claws)claw.scale.setScalar(ev[0]?1.65:1);for(let j=0;j<m.wings.length;j++){let wing=m.wings[j];wing.scale.setScalar(ev[2]?1.4:1);wing.rotation.y=(j?1:-1)*(.5+Math.sin(time*6)*.12);}for(let spike of m.spikes)spike.visible=!!ev[1];}
  if(id==='zero'){let n=0;for(let evo of u.evolutions||[])if(evo)n++;while(m.evolutionGems.length<n){let i=m.evolutionGems.length;m.evolutionGems.push(crystal(m.body,'#bd94ff',Math.cos(i*Math.PI/2)*25,40+Math.sin(i*Math.PI/2)*12,Math.sin(i*Math.PI/2)*25,5));}}
  if(id==='herrscher_of_the_void'&&m.weapon){let s=u.hovState,a=s?.judgement,stage=u.pendingAttack?.snapshot?.hovStage||s?.attackVisual?.stage||1,active=s?.attackVisual?.until>time||!!u.pendingAttack,q=u.pendingCast?.i===0,params=GAME_CONFIG.heroParams.herrscher_of_the_void,pose=voidAttackPose(stage);m.body.position.y+=7+Math.sin(time*2)*2;m.weapon.rotation.set(pose[0]*(active?1:.1),pose[1]*(active?1:.1),pose[2]*(active?1:.1));m.hovSnapFinger.rotation.z=q?Math.sin((1-u.pendingCast.remaining/Math.max(.001,params.Q.windup))*Math.PI)*1.1:0;m.arms[0].rotation.x=q?-1.6:active?-stage*.22:0;m.arms[1].rotation.x=a?-1.1:active?-1.1+stage*.12:0;if(a)m.body.rotation.x=-.12;m.hovGlow.visible=!!s?.mode;m.hovGlow.material.opacity=.18;m.hovEvolution.visible=s?.tier>=5;m.hovEvolution.rotation.y=time*.7;let count=a?(a.enhanced?params.R.enhanced_portal_count:params.R.portal_count):active?Math.min(5,stage):s?.mode?2:0;animateVoidPortals(m.hovRig,time,a?.started||time,count,!!a);}
  if(id==='longsword_hunter'&&m.weapon){let s=u.longswordState;if(m.successFlash){let left=(s?.flashUntil||0)-time;m.successFlash.visible=left>0;m.successFlash.material.opacity=left>0?.9*Math.sin(Math.PI*Math.max(0,Math.min(1,1-left/GAME_CONFIG.heroParams.longsword_hunter.P.success_flash_duration))):0;}let pose=longswordPose(u,time);m.body.rotation.x=pose?.bodyX||0;m.body.rotation.y+=pose?.bodyY||0;if(pose){m.weapon.rotation.set(pose.x,pose.y,pose.z);if(m.arms[1])m.arms[1].rotation.x=-.8+pose.x*.4;if(pose.sheath){m.weapon.position.set(-17,35,8);m.weapon.rotation.set(0,0,-.35);m.arms[0].rotation.x=-1.2;}}if(m.weapon.userData.blade)m.weapon.userData.blade.visible=!pose?.sheath;for(let [i,g]of(m.weapon.userData.levelGlow||[]).entries())g.visible=s?.action?.kind==='SPIRIT_RELEASE_SLASH'?i===2:s?.level===i+1;for(let [i,a]of(m.swordAura||[]).entries()){a.visible=s?.level===3||s?.action?.kind==='SPIRIT_RELEASE_SLASH';a.rotation.z=time*(i?-.8:.8);a.scale.setScalar(1+Math.sin(time*6+i)*.06);}}
  m.body.scale.setScalar(u.itemModelScale||1);
  if(m.stunStars){m.stunStars.visible=u.stun>0||u.sleep>0;m.stunStars.rotation.y=time*5;m.stunStars.position.y=85+Math.sin(time*4)*2;}
  if(m.redBuff){m.redBuff.visible=(u.redBuffUntil||0)>time;m.blueBuff.visible=(u.blueBuffUntil||0)>time;m.redBuff.rotation.z=time*2;m.blueBuff.rotation.z=-time*2;}
  if(m.groundRing)m.groundRing.position.y=1-lift/Math.max(.001,m.root.scale.y);
 }
/* 己方看隐身单位：模型大小不变，换成半透明材质；现身后换回原材质 */
// 进草不改变隐身状态和目标选择。合批模型只切换一次整体透明度，不把数百个部件拆成独立绘制。
const ghostMats=new WeakMap();
function ghostOf(q,opacity){
 const base=q.userData.ghost||q;
 if(opacity===1)return base;
 let variants=ghostMats.get(base);
 if(!variants){variants=new Map();ghostMats.set(base,variants)}
 if(!variants.has(opacity)){
   const g=base.clone();g.userData={ghost:base};g.transparent=true;
   g.opacity=(base.transparent?base.opacity:1)*opacity;variants.set(opacity,g);
 }
 return variants.get(opacity);
}
function ghostModel(b,on,inBrush=false){
 const opacity=on?.38:inBrush?.5:1;
 if((b.fade??1)===opacity)return;
 const batch=b.skinBatch;
 if(batch){
   const mat=batch.draw.material;
   mat.opacity=opacity;
   if(mat.transparent!==(opacity<1)){mat.transparent=opacity<1;mat.needsUpdate=true}
 }
 b.root.traverse(o=>{
   if(!o.material||o===b.groundRing||batch?.owns.has(o))return;
   o.material=Array.isArray(o.material)?o.material.map(q=>ghostOf(q,opacity)):ghostOf(o.material,opacity);
 });
 b.fade=opacity;
}
function applyContact(m,u,time,lift){if(u.hero==='dio'){applyDioContact(m,u,time,contactPose(u,time,m.root.scale.x));return}if(m.xuefengRig)return;let scale=m.root.scale.x*(m.monsterRig?.baseScale||1),v=contactPose(u,time,scale),previous=m.contactObject;if(previous&&m.contactRest){previous.position.copy(m.contactRest);/* scale remains owned by the action and death animation */}if(m.contactLink)m.contactLink.visible=false;if(!v||v.reach<=0||u.hero==="genji"||u.hero==="great_sword"||window.HeroesV22Models?.ownStrike?.(u)||u.hero==='longsword_hunter'&&u.longswordState?.action&&!v.atContact)return;let obj=m.weapon,tip=obj?.userData.tipLength||({garen:65,yasuo:79,masteryi:79,genji:79,darius:75,illaoi:40}[u.hero]||20),fist=false,offset={x:0,y:0,z:0};if(u.hero==='sett'){obj=m.arms[(u.attackContact?.hand||'LEFT')==='RIGHT'?1:0];tip=26;fist=true}else if(u.hero==='dio'){let stand=u.attackContact?.style==='stand'&&m.standArms?.length;obj=stand?m.standArms[(u.attackContact?.hand||'RIGHT')==='RIGHT'?1:0]:m.arms[1];tip=stand?34:26;fist=true;if(stand)offset=m.stand.position}else if(u.hero==='khazix'&&m.claws?.length){obj=m.claws[1];tip=17}else if(m.monsterRig){obj=m.monsterRig.limbs[0]?.object;tip=20;fist=true;m.monsterRig.group.rotation.y=-v.angle-Math.PI/2;}if(!obj){if(m.monsterRig){let g=m.monsterRig.group;if(m.contactObject!==g){m.contactObject=g;m.contactRest=g.position.clone();m.contactScale=g.scale.clone()}g.position.z=m.contactRest.z-Math.max(0,v.distance-(u.radius||30)/scale*.5)*v.reach;}return}if(previous!==obj){m.contactObject=obj;m.contactRest=obj.position.clone();m.contactScale=obj.scale.clone()}let rest=m.contactRest;m.body.rotation.y=m.monsterRig?0:-v.angle-Math.PI/2;if(m.monsterRig)m.monsterRig.group.rotation.y=-v.angle-Math.PI/2;let transform=contactTransform(v,rest,tip,offset,lift,scale,fist);obj.rotation.set(transform.rotationX,0,0);obj.position.set(transform.x,transform.y-m.body.position.y/(m.monsterRig?.baseScale||1),transform.z);if(!m.contactLink){m.contactLink=mesh(m.body,new THREE.CylinderGeometry(2,3,1,5),'#d7d1aa',0,40,0,true);m.contactLink.rotation.x=Math.PI/2;}let length=Math.max(0,v.distance-tip-15);m.contactLink.visible=v.reach>.6&&length>5&&!m.monsterRig;m.contactLink.scale.y=length*v.reach;m.contactLink.position.set(0,v.height,-length*v.reach/2);}
  return {dispose(){facets.dispose();for(const m of models.values())releaseRig(m);for(const pool of modelPool.values())for(const m of pool){releaseRig(m);m.root.traverse(o=>o.geometry?.dispose())}detail.dispose();shade.dispose();scene.traverse(o=>{o.geometry?.dispose();if(o.material){for(let m of Array.isArray(o.material)?o.material:[o.material]){m.map?.dispose();m.dispose()}}});renderer.dispose()},groundYScale:Math.cos(Math.PI/6),render({pulses,shots,units,player,cx,cy,w,h,scale,time,brushAt=()=>-1,isVisible=()=>true,alpha=1}){let renderStarted=performance.now();if(!frozen&&polygonRevision!==GAME_CONFIG.map.revision){refreshPolygons();texture.image=createRiftGround(GAME_CONFIG);texture.needsUpdate=true;}if(snow){snow.position.set(cx,0,cy);let a=snow.geometry.attributes.position;for(let i=0;i<a.count;i++)a.array[i*3+1]=(900-((time*75+i*11)%900));a.needsUpdate=true;}if(frozen&&rubbleRevision!==GAME_CONFIG.map.revision){for(let o of rubbleMeshes){scene.remove(o);o.geometry.dispose()}rubbleMeshes=[];for(let wall of GAME_CONFIG.map.walls.filter(x=>x.kind==='rubble')){let o=new THREE.Mesh(new THREE.BoxGeometry(wall.w,90,wall.h),mat('#728fa4'));o.position.set(wall.x,35,wall.y);o.rotation.y=-(wall.angle||0);scene.add(o);rubbleMeshes.push(o)}rubbleRevision=GAME_CONFIG.map.revision;}
  if(w!==width||h!==height){renderer.setSize(w,h,false);width=w;height=h}camera.left=-w/(2*scale);camera.right=w/(2*scale);camera.top=h/(2*scale);camera.bottom=-h/(2*scale);const eye=Math.max(1800,.42*h/scale);camera.position.set(cx,eye,cy+eye/Math.sqrt(3));camera.lookAt(cx,0,cy);camera.updateProjectionMatrix();sun.position.set(cx-450,1700,cy+450);sun.target.position.set(cx,0,cy);
  try{facets.update(time,shots,pulses,cx,cy,w/scale*.52,h/scale*.62);}catch(e){window.RiftReport?.error('地面特效',e)}let displayed=units;for(let u of units){let b=u.v11State?.bomb;if(b&&!b.dvaBomb){if(displayed===units)displayed=units.slice();displayed.push({id:'bomb:'+u.id,type:'hero',hero:'dva',team:u.team,hp:1,x:b.x,y:b.y,angle:u.angle,color:u.color,visualScale:u.visualScale,v11State:{form:'mech'},bombVisual:true,_temporalStopId:b._temporalActionFrozen?u.id:null})}}living.clear();prewarm.pending=false;for(let u of displayed){try{/* 一个单位画错了只跳过它自己，不能让整个画面停住 */if(failed.get(u.id)>time){living.add(u.id);continue}if((u.hp<=0||u.death>0)&&!(u.dvaBomb&&!u.bombExpired)&&!(u.monsterId&&u.monsterDeathAt!=null&&time-u.monsterDeathAt<.9)&&!(u.type==='hero'&&u.death>0&&!u.bombVisual&&!u.spiritOwner&&!u.clone&&!u.tentacle))continue;living.add(u.id);let m=models.get(u.id),key=u.type+u.hero+'t'+u.team+(u.monsterId||'')+(u.super?'super':'')+(u.hero==='dva'?(u.v11State?.form||'mech'):'');if(m&&m.key!==key){scene.remove(m.root);releaseRig(m);if(m.bombGlow)m.bombGlow.material.dispose();if(m.successFlash)m.successFlash.material.dispose();m.xuefengRig?.dispose();m.hovRig?.dispose();m.monsterRig?.dispose();m.bastion?.dispose();m.root.traverse(o=>{if(o.geometry)o.geometry.dispose()});models.delete(u.id);m=null}let inView=Math.abs(u.x-cx)<w/scale*.6+350&&Math.abs(u.y-cy)<h/scale*.8+600;
   // V19 掉帧：英雄和建筑模型提前建好（离屏时隐藏），并在新建后预编译着色器，避免第一次进入视野时卡顿。
   let persistent=u.type==='hero'||['tower','nexus','inhibitor'].includes(u.type);if(!m&&!inView&&!persistent)continue;if(!m){let pooled=poolable(u)?modelPool.get(key)?.pop():null;if(pooled){m=pooled;scene.add(m.root);if(m.skinBatch)scene.add(m.skinBatch.draw);m.root.visible=true;m.lastX=u.x;m.lastY=u.y;m.poolable=true}else{m=createUnit(u);m.key=key;m.poolable=poolable(u);prewarm.pending=true}models.set(u.id,m)}m.root.scale.setScalar(u.type==='tower'?(u.modelScale||1):m.baseScale*(u.visualScale||1));m.root.visible=inView&&(u.type==="hero"&&u.death>0?u.team===player.team||!!m.aliveSeen:isVisible(u)||(u.monsterDeathAt!=null&&time-u.monsterDeathAt<.9&&m.root.visible))&&!(u.invisible>0&&u.team!==player.team&&!(u.death>0));if(!(u.death>0))m.aliveSeen=m.root.visible;if(u.hero==='anran'&&u.v22State?.dance)m.root.visible=false;
   if(!m.root.visible)continue;if(u._temporalStopId){m.root.position.x=u.x;m.root.position.z=u.y;continue}let lift=liftHeight(u,time);let px=u.renderPreviousX??u.x,py=u.renderPreviousY??u.y,interpolate=Math.hypot(u.x-px,u.y-py)<80;m.root.position.set(interpolate?px+(u.x-px)*alpha:u.x,lift,interpolate?py+(u.y-py)*alpha:u.y);let moving=Math.hypot(u.x-m.lastX,u.y-m.lastY)>.1;m.lastX=u.x;m.lastY=u.y;
   if(u.type==='hero')animateHero(m,u,time,moving,lift);if(u.hero==='anvil'&&m.anvilFist)animateAnvil(m,u,time);if(u.type==='hero')window.HeroPoseV20?.(m,u,time);if(u.hero==='great_sword'&&m.weapon)animateGreatSword(m,u,time);if(m.bombGlow){let k=window.DvaFxV21?.bombK?.(u,time)||0,blink=Math.abs(Math.sin(time*(8+36*k*k)));
    m.bombGlow.material.opacity=Math.min(.95,.35+.6*k*blink);
    m.bombGlow.material.color.setRGB(1,.1+.8*k*k,.2+.7*k*k);
    m.bombGlow.scale.setScalar(1+.35*k+.08*Math.sin(time*12));m.root.scale.multiplyScalar(1-.38*k);
   }else if(m.plantRig)m.plantRig.tick(u,time);else if(u.tentacle&&m.tentacleSegs){let A=u.slamAnim,sg=m.tentacleSegs,n=sg.length,sc=m.root.scale.x||1,phi=0,len=130,ang=A?.angle??u.angle??0,curl=1,t=time,R=A?.length||650;if(A){let dt=t-A.at;if(t<A.at){let w=Math.min(1,Math.max(0,(t-A.start)/Math.max(.05,A.at-A.start)));curl=1-w,len=130+170*w,phi=-.5*w}else if(dt<.12){let k=dt/.12;curl=0,len=300+(R-300)*k,phi=-.5+(Math.PI/2+.5)*k*k}else if(dt<.62){let k=(dt-.12)/.5;curl=k,len=R+(130-R)*k,phi=Math.PI/2*(1-k)}}for(let k=0;k<n;k++){let f=k/(n-1),s=len*f/sc,q=phi*(.5+.5*f),hx=Math.sin(q)*s,hy=Math.cos(q)*s+6,sw=t*1.4+u.x*.01,cx=Math.cos(f*5.5+sw)*f*22*curl,cz=Math.sin(f*5.5+sw)*f*22*curl,cy=hy*(1-curl)+(6+f*80+Math.sin(sw*1.3+f*3)*4)*curl;sg[k].position.set(Math.cos(ang)*hx*(1-curl)+cx,cy,Math.sin(ang)*hx*(1-curl)+cz),sg[k].scale.setScalar(1+1.8*(1-curl)*Math.min(1,len/R))}}
   else if(u.type==='minion'){m.body.rotation.y=-u.angle-Math.PI/2;let a=animation.attackAmount(u.attackTimeline,time);if(m.weapon)m.weapon.rotation.x=a*1.5;m.body.position.y=moving?Math.abs(Math.sin(time*9+u.id)):0;}
   else if(u.type==='monster'){if(m.monsterRig)animateMonster(m.monsterRig,u,time);else m.body.rotation.y=-u.angle-Math.PI/2;}
   applyContact(m,u,time,lift);if(u.type==='hero'&&!u.bombVisual){
     if(u.death>0||(u.itemRevivingUntil||0)>time||(u.dioState?.downUntil||0)>time){
       m.downAt??=time;let k=Math.min(1,(time-m.downAt)/.35);
       m.root.rotation.z=Math.PI/2*.94*(1-(1-k)**2);m.root.position.y=lift-6*k;
     }else{m.downAt=null;m.root.rotation.z=0}
   }
   if(u.dvaBomb&&m.stunStars){m.stunStars.visible=u.stun>0||u.sleep>0||u.suppression>0;m.stunStars.rotation.y=time*4;}m.bastion?.(time);
    if(!m.fitted&&!u.spiritOwner&&!u.bombVisual&&!u.dvaBomb&&(u.type==='hero'||m.poolable)){
      m.fitted=true;
      if(u.type==='hero')m.finish=finishRig(m,u);
      m.skinBatch=packRig(m.root,u.type==='hero');
      if(m.skinBatch)scene.add(m.skinBatch.draw);
    }
    ghostModel(m,(u.invisible>0||!!u.v22State?.trick)&&!(u.death>0),u.type==='hero'&&!(u.death>0)&&brushAt(u)>=0);
    m.finish?.sync(u,time);
  }catch(e){if(!models.has(u.id)&&u.id!=null)failed.set(u.id,time+1);window.RiftReport?.error('模型',e,u)}}for(let [id,m] of models)if(!living.has(id)&&m.poolable&&!m.bombGlow&&!m.successFlash&&!m.hovRig&&(modelPool.get(m.key)?.length||0)<40){scene.remove(m.root);m.skinBatch?.draw.removeFromParent();(modelPool.get(m.key)??modelPool.set(m.key,[]).get(m.key)).push(m);models.delete(id)}else if(!living.has(id)){scene.remove(m.root);releaseRig(m);if(m.bombGlow)m.bombGlow.material.dispose();if(m.successFlash)m.successFlash.material.dispose();m.hovRig?.dispose();m.monsterRig?.dispose();m.bastion?.dispose();m.root.traverse(o=>{if(o.geometry)o.geometry.dispose()});models.delete(id)}if(prewarm.pending&&prewarm.compiles<1){prewarm.compiles++;try{renderer.compile(scene,camera)}catch{}}renderer.render(scene,camera);renderCost+=(performance.now()-renderStarted);if(++renderFrames%90===0){let cost=renderCost/90;renderCost=0;let next=Math.max(.7,Math.min(Math.min(devicePixelRatio,1),adaptiveRatio+(cost>6?-.1:cost<3&&++calm>=8?.05:0)));if(cost>=3||next>adaptiveRatio)calm=0;/* 换倍率要重建画布，会顿一下：连续约 12 秒都轻松才调回去 */if(cost>6)calm=0;if(Math.abs(next-adaptiveRatio)>.01){adaptiveRatio=next;renderer.setPixelRatio(next);renderer.setSize(width,height,false)}}
 },stats:()=>({targetFps:120,pixelRatio:adaptiveRatio,shadows:false,models:models.size,triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,packedParts:Array.from(models.values()).reduce((n,m)=>n+(m.skinBatch?.parts||0),0)})};
}};
