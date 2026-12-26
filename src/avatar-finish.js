import * as T from 'three';

// Fine metalwork follows the original pose joints, including custom hand rigs.
// No gameplay dimensions or melee contact points are derived from cosmetics.
export function finishRig(m,u){
 const body=m.body,hero=u.hero,accent=new T.Color(u.color||'#53dce5'),dark=accent.clone().multiplyScalar(.18);
 const steel=new T.Color('#96b1c1').lerp(accent,.27),edge=new T.Color('#fff1c6').lerp(accent,.16);
 const materials=new Map();
 function add(target,shape,tint,x,y,z,glow=0){
   const key=String(tint?.getHex?.()??tint)+'/'+glow;
   if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({
     color:tint,emissive:tint,emissiveIntensity:glow,roughness:.41,metalness:.34,flatShading:true
   }));
   const o=new T.Mesh(shape,materials.get(key));o.position.set(x,y,z);target.add(o);return o
 }
 function band(target,r1,r2,h,c,x,y,z,n=10){return add(target,new T.CylinderGeometry(r1,r2,h,n),c,x,y,z)}
 function lens(target,c,x,y,z,w,h,d,lit=.1){
   const o=add(target,new T.OctahedronGeometry(1),c,x,y,z,lit);o.scale.set(w,h,d);return o;
 }
 const mech=hero==='dva'&&u.v11State?.form!=='pilot',heavy=mech||['sett','anvil','garen','darius','zarya','great_sword'].includes(hero);
 const caster=['zero','lux','anran','ana','herrscher_of_the_void','ashe','zarya'].includes(hero);
 const sides=[-1,1];
 if(mech){
   for(const sign of sides){
     const h=sign*40;
     for(const z of [-42,-36])band(body,7,7,2,steel,h,40,z).rotation.x=Math.PI/2;
     lens(body,accent,h,58,-10,8,5,12,.42);
     band(body,6,4,18,dark,sign*18,48,27).rotation.x=.8;
   }
 }else{
   // A stepped collar and a split mantle break up the silhouette from above.
   for(const [y,c,r]of [[51,dark,14.6],[54,steel,13],[55,edge,11.6]]){
     const v=band(body,r-1,r,2.2,c,0,y,1,12);v.scale.z=.9;
   }
   const hood=hero==='zero';
   if(hood){
     const crown=add(body,new T.SphereGeometry(13,12,7,0,Math.PI*2,0,Math.PI*.54),dark,0,64,1);crown.scale.z=1.12;
     for(const s of sides){
       const ridge=lens(body,accent,6*s,73,0,1,3.7,11,.6);ridge.rotation.z=-s*.45;
       lens(body,'#78ffee',s*5,63,-10.6,5,1.5,1,.85);
     }
   }
   for(const s of sides){
     const arm=m.arms?.[s===-1?0:1];
     if(arm){
       const r=heavy?11:caster?7:8.6;
       const pad=band(arm,r*.56,r,6.4,steel,0,3,0,8);pad.rotation.z=s*-.19;pad.scale.z=1.23;
       const rim=band(arm,r,r-.7,2,edge,0,.2,0,8);rim.scale.z=1.26;
       lens(arm,accent,0,6,0,3,2.8,6,.4);
       band(arm,5.7,6.1,6,dark,0,-16,0,8);
       band(arm,6,6,1.5,edge,0,-19,0,8);
     }
     const leg=m.legs?.[s===-1?0:1];
     if(leg)lens(leg,steel,0,-5,-4,5,7,3);
     let trim=lens(body,steel,8*s,43,-8.4,2,11,1.5);trim.rotation.z=-s*.48;
     let tail=lens(body,accent,9*s,29,12,5,caster?21:15,2);tail.rotation.z=s*.18;tail.rotation.x=-.23;
   }
   band(body,13.3,13.8,4,dark,0,30,0,10).scale.z=.84;
   lens(body,edge,0,37,-10,5,6,2);
   lens(body,accent,0,38,-12,2.5,3.7,2,.5);
   if(hero==='khazix'||hero==='masteryi'){
     for(let i=-1;i<=1;i++){
       const p=lens(body,i?steel:accent,i*6,73,1,2.4,7,11,.14);p.rotation.x=.62;p.rotation.y=i*.33;
     }
   }
 }
 // Engraved inserts follow existing weapons in hand. Large flat faces retain
 // their full extents. Skip moving effects and concealed meshes.
 const blade=m.weapon?.userData?.blade||m.weapon;
 if(blade&&blade.visible){
   const lengths={garen:38,yasuo:47,masteryi:47,genji:47,great_sword:85,longsword_hunter:56};
   const len=lengths[hero];
   if(len){
     for(const s of sides){
       const p=lens(blade,accent,0,12+len/2,2.25*s,1.2,len/2,1,.6);
       if(hero==='yasuo')p.rotation.z=-.08;
     }
     for(const y of [-1,2.7,6.4])band(blade,3.4,3.4,1.2,edge,0,y,0,8);
     lens(blade,accent,0,10,0,5,6,5,.42);
   }else if(hero==='darius'){
     for(const s of sides){
       const e=lens(blade,edge,18,62+s*9,0,8,14,4);e.rotation.z=s*.39;
     }
     lens(blade,accent,0,63,0,6,6,6,.45);
   }else if(caster){
     if(hero==='ana'||hero==='zarya')for(const z of [-31,-39,-47])band(blade,hero==='ana'?4:9,hero==='ana'?4:9,2,edge,0,3,z).rotation.x=Math.PI/2;
     if(hero==='lux')for(const s of sides)lens(blade,steel,8*s,53,0,3,9,3).rotation.z=-s*.38;
     if(hero==='zero')for(const s of sides)lens(blade,accent,11*s,4,0,1.7,2,10,.75);
   }
 }
 // Six inlaid relics are placed on the rear gorget. Their shape and enamel
 // encode each purchased item's role and colour, without replacing a weapon.
 const sockets=Array.from({length:6},(_,i)=>{
   const a=(i-2.5)*.41,r=mech?23:15.3;
   const p=lens(body,'#ffc66e',r*Math.sin(a),mech?65:52,(mech?0:2)+r*Math.cos(a),2.4,3.6,2.6,.42);
   p.material=p.material.clone();p.visible=false;return p
 });
 let last='',next=-1;
 return {
  sync(unit,t){
   if(t<next&&t>next-.25)return;next=t+.2;
   const list=unit.items||[],sig=list.map(o=>o?.id||o).join('|');
   if(last===sig)return;last=sig;
   sockets.forEach((p,i)=>{
     const id=list[i]?.id||list[i];p.visible=!!id;if(!id)return;
     const v=window.ItemSystem?.get?.(id),s=v?.stats||v||{};
     const c=s.ap?'#b084ff':s.attack?'#ff924a':s.armor||s.mr?'#63ccff':s.hp?'#53ebae':'#ffe986';
     p.material.color.set(c);p.material.emissive.set(c);p.scale.y=s.attack?5:s.ap?4:3;
     p.scale.x=s.armor||s.mr?3.5:2.4;
   })
  },
  dispose(){for(const v of materials.values())v.dispose();for(const p of sockets)p.material.dispose()}
 }
}
