import * as T from 'three';

// Shop inspection uses the original silhouette data. Only render on selection,
// resize or drag. The match does not acquire an extra animation loop.
function outline(path,kind){
 const shape=new T.Shape();
 if(kind==='ring'){
   shape.absarc(32,33,24,0,Math.PI*2,false);
   const hole=new T.Path();hole.absarc(32,33,17,0,Math.PI*2,true);
   shape.holes.push(hole);
   return shape;
 }
 for(const [,name,values] of path.split('Z')[0].matchAll(/([MLQ])([^MLQ]+)/g)){
   const a=values.trim().split(/[ ,]+/).map(Number);
   if(name==='M')shape.moveTo(...a);
   if(name==='L')shape.lineTo(...a);
   if(name==='Q')shape.quadraticCurveTo(...a)
 }
 shape.closePath();return shape
}
function build(item){
 const {hue,kind,seed}=window.ArenaIcons.style(item),base=new T.Group();
 const core=new T.Color().setHSL(hue/360,.82,.54,T.SRGBColorSpace);
 const enamel=new T.MeshStandardMaterial({color:core,roughness:.27,metalness:.34,emissive:core,emissiveIntensity:.18,flatShading:true});
 const steel=new T.MeshStandardMaterial({color:'#e8cc91',roughness:.25,metalness:.52,flatShading:true});
 const grip=new T.MeshStandardMaterial({color:'#263142',roughness:.65,metalness:.12});
 const jewel=new T.MeshStandardMaterial({color:core.clone().lerp(new T.Color(0xffffff),.36),emissive:core,emissiveIntensity:.8,flatShading:true});
 function make(geo,material,x,y,z,rx=0,ry=0,rz=0){
   const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);base.add(m);return m
 }
 function stone(x,y,z,r){
   make(new T.CylinderGeometry(r+.8,r+1,2,8),steel,x,y,z,Math.PI/2);
   const a=make(new T.OctahedronGeometry(r),jewel,x,y,z+1.2,0,0,Math.PI/4);
   a.scale.y=1.25;
 }
 const path=window.ArenaIcons.shape(kind);
 const plate=(part,depth,m,z)=>{
   let g=new T.ExtrudeGeometry(outline(part,part===path?kind:''),{depth,curveSegments:9,bevelSegments:2,bevelSize:1,bevelThickness:1,steps:1});
   g.scale(1,-1,1);g.translate(-32,32,z-depth/2);
   const mesh=make(g,m,0,0,0);mesh.material.forEach(x=>x.side=T.DoubleSide);
 };
 const weapon=['blade','axe','spear','wand','bow','staff','gun'].includes(kind);
 const depth=weapon?3:['helm','boot','vial','book','armor'].includes(kind)?13:6;
 plate(path,depth,[enamel,steel],0);
 const parts=path.split(/Z\s*/).filter(Boolean);
 if(kind!=='ring')for(let i=1;i<parts.length;i++)plate(parts[i],weapon?3:1.1,[i%2?steel:grip,enamel],depth*.5+i*.9);
 if(kind==='blade'||kind==='spear'){
   make(new T.CylinderGeometry(2,2.4,20,8),grip,-19,-18,0,0,0,-.67);
   make(new T.BoxGeometry(29,4.5,7.5),steel,-12,-10,0,0,0,-.53);
   stone(-12,-10,4,3.8);
   for(let j=0;j<3;j++)make(new T.TorusGeometry(2.5,.6,5,12),steel,-23+2*j,-24+2.65*j,0,Math.PI/2-.66,Math.PI/2,0);
 }else if(kind==='ring')stone(0,19,4,6);
 else if(kind==='staff'||kind==='wand'||kind==='axe')stone(8,11,4,6);
 else if(kind==='bow')stone(2,4,4,4);
 else if(kind==='trine'){for(let [x,y] of [[0,14],[-14,-12],[14,-12]])stone(x,y,6,3)}
 else if(kind==='vial')stone(0,-10,9,4);
 else if(kind==='hour'){stone(0,16,4.8,3);stone(0,-16,4.8,3)}
 else{
   const x=kind==='boot'?4:0,y=kind==='crown'?-4:kind==='gun'?9:0;
   stone(x,y,depth/2+3,4+seed%3);
   if(['shield','armor','cloak','heart','book'].includes(kind))for(let s of [-1,1]){
      const ridge=make(new T.OctahedronGeometry(1),steel,12*s,3,depth/2+2.6,0,0,-s*.47);
      ridge.scale.set(2,12,2)
   }
 }
 const bounds=new T.Box3().setFromObject(base),ext=bounds.getSize(new T.Vector3()),fit=new T.Group();
 base.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-1);
 fit.add(base);fit.scale.setScalar(64/Math.max(ext.x,ext.y));return fit
}
let display;
function setup(){
 const canvas=document.createElement('canvas'),scene=new T.Scene(),cam=new T.OrthographicCamera(-76,76,41,-41,.1,400);
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});
 renderer.setSize(380,205,false);
 cam.position.z=160;
 const a=new T.DirectionalLight(0xffefd5,2.85),b=new T.DirectionalLight(0x8bc7ff,3.4);
 a.position.set(3,7,6);b.position.set(-3,1,-2);
 scene.add(a,b,new T.HemisphereLight(0xe2f0ff,0xa38699,1.4));
 let rig,active,drag;
 const redraw=()=>renderer.render(scene,cam);
 canvas.onpointerdown=e=>{
   e.stopPropagation();canvas.setPointerCapture(e.pointerId);
   drag=[e.pointerId,e.clientX,e.clientY,rig.rotation.y,rig.rotation.x]
 };
 canvas.onpointermove=e=>{
   if(drag?.[0]!==e.pointerId)return;
   rig.rotation.y=drag[3]+(e.clientX-drag[1])*.024;
   rig.rotation.x=drag[4]+(e.clientY-drag[2])*.024;
   redraw();
 };
 canvas.onlostpointercapture=()=>drag=null;
 canvas.className='armoryTurn';canvas.setAttribute('aria-label','拖动旋转装备模型');
 return (el,item)=>{
   if(active!==item.id){
     if(rig){scene.remove(rig);const mats=new Set;
       rig.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of [].concat(o.material))mats.add(m)});
       for(const m of mats)m.dispose();
     }
     rig=build(item);scene.add(rig);rig.rotation.set(-.24,.48,0);active=item.id;
   }
   el.replaceChildren(canvas);redraw()
 }
}
window.showArmoryModel=(el,item)=>{
 if(!el||!window.ArenaIcons)return;
 try{display??=setup();display(el,item)}
 catch(e){el.hidden=true;if(!window.armoryIssue){window.armoryIssue=true;console.warn('装备预览不可用',e)}}
};