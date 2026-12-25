/* 豌豆射手的外观：选人头像、3D 模型、弹道、阳光 / 树桩 / 地雷的地面画法。造型是本作自己的设计，全部自绘，不使用任何其他游戏的形象、图片和标志。
 * 设计：一只会走路的红陶花盆，盆沿下伸出树根当脚；茎上横着一条裂开的豆荚当炮管，里面一排发亮的豆子就是弹仓，炮口是一朵喇叭花。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手。向日葵和树桩本体的 3D 模型在 renderer.js。 */
(()=>{'use strict';
// ═════════ 场上的植物：向日葵和火炬树桩（renderer.js 按 u.plant 调用） ═════════
window.PlantModelsV28={build(u,THREE){
 const {Group,Mesh,BoxGeometry,CylinderGeometry,MeshStandardMaterial}=THREE,group=new Group,mats={};
 const mat=(c,e,i=.5)=>mats[c+(e||'')]??=new MeshStandardMaterial({color:c,emissive:e||'#000000',emissiveIntensity:e?i:0,roughness:.75,metalness:.02,flatShading:true});
 const put=(o,x,y,z,parent,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;parent.add(o);return o};
 const box=(w,h,d,c,x,y,z,p,rx,ry,rz,e)=>put(new Mesh(new BoxGeometry(w,h,d),mat(c,e)),x,y,z,p,rx,ry,rz);
 const cyl=(a,b,h,c,x,y,z,p,n=9,e)=>put(new Mesh(new CylinderGeometry(a,b,h,n),mat(c,e)),x,y,z,p);
 const born=u.grownAt??0,TAU=Math.PI*2;
 if(u.plant==='torchwood'){
  // 一截粗木桩：年轮顶面烧得通红，树皮上裂开几道火缝，两侧伸着断枝
  cyl(27,33,44,'#7a4a2a',0,22,0,group,10);cyl(30,30,5,'#5c3620',0,42,0,group,10);cyl(24,24,3,'#ff8a3a',0,45.4,0,group,10,'#ff5a1a');cyl(14,14,3.6,'#ffe0a0',0,45.8,0,group,8,'#ffb040');
  for(let i=0;i<5;i++){const a=i*TAU/5+.3;box(10,9,20,'#5c3620',Math.sin(a)*31,4,Math.cos(a)*31,group,0,a,0)}
  const cracks=[];for(const[a,h,y]of[[.2,24,22],[1.7,16,28],[3.1,26,20],[4.4,18,25],[5.5,13,16]])cracks.push(box(4,h,3,'#ffb347',Math.sin(a)*30.4,y,Math.cos(a)*30.4,group,0,a,.14,'#ff6a1a'));
  box(9,20,9,'#7a4a2a',-33,30,4,group,0,0,.95);box(8,7,8,'#c08a54',-41.5,36,4,group,0,0,.95);box(8,15,8,'#7a4a2a',31,34,-6,group,0,0,-.8);
  return{group,tick(v,T){const k=Math.min(1,Math.max(.05,(T-born)/.22)),hurt=T-(v.lastHit??-9)<.12;group.scale.set(1,k,1);group.position.x=hurt?Math.sin(T*90)*2.4:0;const f=.8+.35*Math.sin(T*9)+(1-v.hp/Math.max(1,v.maxHp))*.8;for(const c of cracks)c.material.emissiveIntensity=f}}
 }
 // 向日葵：两节茎、三片叶、两圈花瓣；每少一点生命就掉一片区域的花瓣
 const stem=new Group;group.add(stem);cyl(3.4,4.6,26,'#3f8a34',0,13,0,stem,7);const head=new Group;head.position.set(0,26,0);stem.add(head);cyl(3,3.4,20,'#4f9c3c',0,9,0,head,7);
 for(const[s,y,l]of[[-1,8,17],[1,13,19],[-1,20,13]]){box(l,2,9,'#5fae3a',s*l*.6,y,1,stem,0,s*.3,s*.5);box(l*.5,2.2,6,'#7cc744',s*l*1.15,y+l*.34,1,stem,0,s*.3,s*.75)}
 const face=new Group;face.position.set(0,24,0);face.rotation.x=.72;head.add(face);cyl(11,9,6,'#6a3f1e',0,0,0,face,12);cyl(8.4,8.4,7.4,'#8a5426',0,0,0,face,12);cyl(3.4,3.4,8.4,'#c98a3a',0,0,0,face,8);
 const petals=[];for(let i=0;i<18;i++){const a=i*TAU/18,o=i%2,g=new Group;g.rotation.y=a;face.add(g);box(o?6.2:7.4,2,o?13:16,o?'#ffb02e':'#ffd44a',0,o?-1.4:.6,o?15:16.5,g,o?.2:.08,0,0,'#c98a10');petals.push(g)}
 box(22,3,22,'#5c3c24',0,1,0,group,0,.5,0);
 return{group,tick(v,T){const age=T-born,k=age<.6?Math.max(.05,1-Math.pow(1-Math.min(1,age/.6),3)*(1+.6*Math.sin(age*14))):1,w=T*1.5+(v.x||0)*.02;group.scale.set(k,k,k);stem.rotation.z=Math.sin(w)*.07;stem.rotation.x=Math.cos(w*.8)*.05;head.rotation.z=Math.sin(w-.7)*.1;face.rotation.x=.72+.08*Math.sin(w*1.3);const left=Math.ceil(18*v.hp/Math.max(1,v.maxHp));petals.forEach((g,i)=>g.visible=i<left)}}
}};
HeroesV22Art.add(({wrap,streak,poly,lw,bell,mix,c01,eo,TAU,rgba,circle})=>{
const LEAF='#5fae3a',DEEP='#2f6b2c',LIME='#a6ee5c',POD='#7cc744',CLAY='#b8633c',RIM='#d98a58',SOIL='#4a3022',PETAL='#f4e3ff',PLUM='#a56fd0',SUN='#ffcf3a',FLAME='#ffb347',EMBER='#ff7a3a',ICE='#9fe6ff',ROOT='#7a5636';
const portrait={peashooter:wrap('ps','#5a7a24','#0a1208',`<path d="M8 220Q30 150 78 176L70 220ZM192 220Q170 150 122 176L130 220Z" fill="#2f6b2c"/><path d="M14 214Q40 166 76 178M186 214Q160 166 124 178" stroke="#7cc744" stroke-width="3" fill="none"/><path d="M58 182H142L132 220H68Z" fill="#b8633c"/><path d="M50 166H150V184H50Z" fill="#d98a58"/><path d="M50 166H150V171H50Z" fill="#f0b088"/><path d="M66 192L74 220H68L58 190ZM134 192L126 220H132L142 190Z" fill="#8f4628"/><path d="M92 206L100 196 108 206 100 216Z" fill="#ffcf3a"/><path d="M92 168Q86 142 98 124H112Q104 146 110 168Z" fill="#2f6b2c"/><path d="M22 82Q44 34 104 36Q156 38 172 72Q150 120 98 124Q44 126 22 82Z" fill="#2f6b2c"/><path d="M30 82Q50 46 104 46Q150 48 162 72Q142 108 98 112Q50 114 30 82Z" fill="#7cc744"/><path d="M44 80Q62 60 104 60Q138 62 148 76Q132 94 98 98Q60 98 44 80Z" fill="#214a1e"/><circle cx="66" cy="79" r="12" fill="#a6ee5c"/><circle cx="92" cy="78" r="15" fill="#c6f98a"/><circle cx="121" cy="77" r="12.5" fill="#a6ee5c"/><circle cx="62" cy="75" r="3.6" fill="#f4ffe2"/><circle cx="87" cy="72" r="4.6" fill="#f4ffe2"/><circle cx="117" cy="73" r="3.8" fill="#f4ffe2"/><path d="M22 82Q8 62 20 42Q42 44 48 62Z" fill="#5fae3a"/><path d="M20 44Q28 58 42 64" stroke="#2f6b2c" stroke-width="2.6" fill="none"/><path d="M70 40Q74 12 104 10Q100 34 90 42Z" fill="#5fae3a"/><path d="M76 38Q84 22 98 16" stroke="#2f6b2c" stroke-width="2.6" fill="none"/><path d="M150 62Q152 32 178 30Q182 46 174 58Q196 54 198 76Q188 88 174 84Q186 104 168 116Q150 108 152 88Z" fill="#f4e3ff"/><path d="M152 66Q160 50 172 44M156 76Q172 72 186 74M154 84Q164 94 168 104" stroke="#a56fd0" stroke-width="3" fill="none"/><circle cx="160" cy="75" r="13" fill="#a56fd0"/><circle cx="160" cy="75" r="7.4" fill="#2b1638"/><path d="M108 50L142 56 138 62 110 58Z" fill="#214a1e"/>`)};
const style={peashooter:'cannon'};
const build={peashooter(b,K,P){const{box,G}=K,b0=b.body,man=new G,pl=new G;for(const o of[...b0.children])man.add(o);man.visible=false;b0.add(man);b0.add(pl);P.b=b;P.pl=pl;
 // 树根：四条，两节，走路时前后迈
 P.roots=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,z])=>{const g=new G;g.position.set(x*10,13,z*10);pl.add(g);box(6,11,6,ROOT,x*3,-4,z*3,g,z*.35,0,-x*.35);box(5,9,5,'#5f4128',x*7,-9,z*7,g,-z*.2,0,x*.2);box(9,3.4,5,ROOT,x*10,-12,z*8,g);return g});
 // 花盆：下窄上宽，盆沿、裂纹、阳光徽记
 box(25,9,25,'#9c5030',0,15,0,pl);box(29,10,29,CLAY,0,23,0,pl);box(34,6.4,34,RIM,0,31,0,pl);box(35,2,35,'#f0b088',0,33.6,0,pl);box(29,2.4,29,SOIL,0,35,0,pl);box(8,8,2,SUN,0,22,-15,pl,0,0,Math.PI/4,'#c98a1a');box(2,9,1.4,'#8f4628',9,23,-14.8,pl,0,0,.5);
 for(const[x,z]of[[-10,8],[9,10],[11,-7]])box(5,3,5,LEAF,x,37,z,pl,0,.6,0);
 // 茎和两片当手用的叶子
 P.stem=new G;P.stem.position.set(0,35,0);pl.add(P.stem);box(7,13,7,DEEP,0,6,1,P.stem,.08,0,0);box(6,12,6,LEAF,0,16,1,P.stem,-.1,0,0);
 P.leaf=[-1,1].map(s=>{const g=new G;g.position.set(s*3,8,0);P.stem.add(g);box(13,2.4,8,LEAF,s*9,0,0,g,0,0,s*.25);box(12,2.2,11,POD,s*19,4,0,g,0,0,s*.4);box(9,2,7,LIME,s*27,8.4,0,g,0,0,s*.55);return g});
 // 豆荚炮：下壳、两侧张开的上壳、一排豆子
 const h=P.pod=new G;h.position.set(0,23,0);P.stem.add(h);box(17,8,42,DEEP,0,2,2,h);box(20,6,34,POD,0,5,2,h);box(12,7,9,DEEP,0,4,26,h);box(7,6,8,LEAF,0,5,33,h);
 for(const s of[-1,1]){box(4,14,36,POD,s*10.6,12,2,h,0,0,-s*.36);box(3,10,22,LIME,s*13.4,16,2,h,0,0,-s*.36);box(3.4,8,8,DEEP,s*9.4,10,22,h,0,-s*.5,-s*.3)}
 P.peas=[-9,2,13].map((z,i)=>box(i===1?12:10,i===1?12:10,i===1?12:10,LIME,0,12,z,h,.4,.7,.2,'#5aa81e'));
 // 眼睛在炮口上方两侧，眉毛是叶片
 for(const s of[-1,1]){box(6.4,6.4,3,'#fbfff2',s*6.6,13.6,-18,h);box(3,4,1.4,'#1d2a14',s*6,13.2,-20,h);box(9,2.6,5,DEEP,s*7,18.2,-18,h,0,0,s*.3)}
 // 喇叭花炮口：六片花瓣向外翻
 const f=P.flower=new G;f.position.set(0,5,-21);h.add(f);box(9,9,12,PLUM,0,0,-2,f);for(let i=0;i<6;i++){const a=i*TAU/6,g=new G;g.rotation.z=a;f.add(g);box(8.6,11,3,i%2?PETAL:'#e2c4ff',0,9.4,-9,g,-.62,0,0);box(3,8,1.4,PLUM,0,8.4,-11,g,-.62,0,0)}
 box(6,6,2,'#2b1638',0,0,-9,f);P.muzzle=box(9,9,5,LIME,0,0,-14,f,0,0,Math.PI/4,'#7ad12c');
 // 头顶一根新芽
 const t=P.sprig=new G;t.position.set(0,17,14);h.add(t);box(2.4,12,2.4,DEEP,0,5,0,t);for(const s of[-1,1])box(9,2,6,LIME,s*5,12,0,t,0,0,s*.5);
 P.w=[];P.scale=1.06}};
function pose(H,P,p,S,I,U){const body=P.b.body,gun=S.gat,g=gun?.on?gun:null,an=S.anim,T=an?I-an.at:99,run=(U.moving||U.dest)&&!g?1:0,step=Math.sin(I*11)*run,br=Math.sin(I*2.4);
 let pitch=.03*br,kick=p.dz*.9,lean=0,dip=0,leaf=.12*br,open=1;
 if(g){const q=c01((I-g.start)/.2),k=Math.sin(I*15.7);kick=2.4+2.2*Math.abs(k);pitch=-.04*k*q;lean=.07*q;dip=-3*q;leaf=.5*q+.1*k;open=1.35;p.fire=.6+.4*k}
 // 机枪架好但没有开火：豆荚压低，花口张开，两片叶子撑住
 else if(gun&&!(an?.kind==='shoot'||an?.kind==='plant')){const q=eo((I-gun.start)/.3);pitch=.05*q+.02*br;lean=.05*q;dip=-2.4*q;leaf=.42*q+.06*br;open=1+.28*q;kick=1.2*q}
 else if(an?.kind==='plant'&&T<an.dur){const q=bell(T/an.dur);dip=-7*q;pitch=-.5*q;leaf=-1*q}
 else if(an?.kind==='shoot'&&T<an.dur){const q=T/an.dur;kick=7*bell(c01(q/.5));open=1+.5*bell(q);pitch=.1*bell(q)}
 else if(U.castWindup>0)open=.72;
 if(!g&&p.tilt<0)open=1+p.tilt*3;// 普攻前摇：花口先收一下
 body.position.y+=dip-p.dy;body.rotation.x=lean;body.position.z=0;P.pl.position.y=Math.abs(step)*2.2;
 P.roots.forEach((r,i)=>{const s=(i===0||i===3?1:-1);r.rotation.x=s*step*.55;r.position.y=13+Math.max(0,s*step)*2.4});
 P.stem.rotation.x=.05*br+.05*run+kick*.012;P.stem.rotation.z=.04*Math.sin(I*1.7)+step*.05;P.pod.position.z=kick;P.pod.rotation.x=pitch;
 P.leaf.forEach((l,i)=>{const s=i?1:-1;l.rotation.z=s*(leaf+.12*step*s)});
 P.flower.scale.set(open,open,1);P.muzzle.scale.setScalar(.35+1.5*p.fire);
 P.peas.forEach((o,i)=>{const w=g?Math.sin(I*30+i*2.1):Math.sin(I*(gun?9:3)+i*1.4);o.position.y=12+w*(g?1.8:gun?1:.5)});
 P.sprig.rotation.x=.12*br-.35*run+.2*(g?Math.sin(I*24):0)}
const glow=(H,S,I)=>S.gat?(S.gat.on?1.3:.85):S.anim&&I-S.anim.at<.3?.9:.35;

const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
// 一簇火苗：尖头朝上，seed 让每簇摆动不同
const flame=(ctx,x,y,h,T,seed,a=1)=>{const s=Math.sin(T*9+seed*2.1)*h*.14;for(const[k,c]of[[1,rgba(EMBER,.75*a)],[.66,rgba(FLAME,.9*a)],[.34,`rgba(255,244,214,${.95*a})`]]){const q=h*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-q*.34,y);ctx.quadraticCurveTo(x-q*.4,y-q*.45,x+s*k,y-q);ctx.quadraticCurveTo(x+q*.42,y-q*.45,x+q*.34,y);ctx.quadraticCurveTo(x,y+q*.2,x-q*.34,y);ctx.fill()}};
const leafAt=(ctx,x,y,l,a,c)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(l*.5,-l*.42,l,0);ctx.quadraticCurveTo(l*.5,l*.42,0,0);ctx.fill();ctx.restore()};
const pea=(ctx,r,c,hi)=>{circle(ctx,0,0,r,c,'rgba(20,50,16,.6)',1.6);circle(ctx,-r*.25,-r*.35,r*.34,hi)};
// 着火的豌豆：身后拖三条火舌
const burning=(ctx,r,s,seed)=>{const T=(performance.now?.()||0)/1000,w=Math.sin(T*38+seed)*3;for(const[l,y,h,c]of[[52,0,r*1.7,rgba(EMBER,.55)],[38,w,r*1.25,rgba(FLAME,.8)],[24,-w*.6,r*.8,'rgba(255,244,214,.95)']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-l,y);ctx.quadraticCurveTo(-l*.4,-h,r*.4,-h*.8);ctx.quadraticCurveTo(r*1.5,0,r*.4,h*.8);ctx.quadraticCurveTo(-l*.4,h,-l,y);ctx.fill()}circle(ctx,0,0,r*.75,'#fff0b8',EMBER,2)};
const seedOf=p=>(p.n||0)*1.7+(p.x||0)*.01;
const shot={
 pea(ctx,p,s){streak(ctx,26,LIME,5,s);pea(ctx,6.4,'#86d63e','#e6ffc4')},
 fire(ctx,p,s){burning(ctx,8,s,seedOf(p))},
 ice(ctx,p,s){streak(ctx,58,ICE,12,s);for(let i=0;i<3;i++){ctx.save();ctx.rotate((performance.now?.()||0)/240+i*TAU/6);line(ctx,-17,0,17,0,'rgba(232,250,255,.9)',3);ctx.restore()}pea(ctx,11,'#6fcdf0','#f2fdff')},
 'ice-fire'(ctx,p,s){burning(ctx,14,s,seedOf(p));pea(ctx,7.5,'#6fcdf0','#f2fdff')},
 gat(ctx,p,s){streak(ctx,34,LIME,5,s);pea(ctx,6.2,'#9be84e','#f0ffd6')},
 'gat-fire'(ctx,p,s){burning(ctx,7.6,s,seedOf(p))}
};
const sunDisk=(ctx,r,T)=>{ctx.save();ctx.rotate(T*.8);for(let i=0;i<8;i++){ctx.rotate(TAU/8);poly(ctx,[[r*.95,-r*.3],[r*1.65,0],[r*.95,r*.3]],i%2?'#ffb02e':SUN)}ctx.restore();circle(ctx,0,0,r,'#ffe27a','#ffb02e',2.4);circle(ctx,-r*.28,-r*.3,r*.3,'rgba(255,255,255,.9)')};
const fx={
 sprout(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const n=f.small?6:10,R=f.small?26:42;for(let j=0;j<n;j++){const a=j*TAU/n+.3,r=R*eo(k*1.6);circle(ctx,Math.cos(a)*r,Math.sin(a)*r*.7-16*bell(k),4*(1-k)+1,j%2?'#6a4a30':'#8a6a44')}if(!f.small)for(const a of[-2.3,-.8])leafAt(ctx,0,0,24*eo(k*2),a,LIME)},
 wither(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;for(let j=0;j<8;j++){const a=j*TAU/8,r=10+30*k;leafAt(ctx,Math.cos(a)*r,Math.sin(a)*r*.7-24*(1-k),12,a+k*3,'#b08a3a')}},
 glimmer(ctx,f,k){ctx.translate(f.x,f.y-34);ctx.globalAlpha=1-k;circle(ctx,0,0,10+26*eo(k*1.6),rgba(SUN,.3*(1-k)),SUN,3*(1-k)+.5)},
 arm(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const r=22+46*eo(k*1.5);circle(ctx,0,0,r,rgba(LIME,.22*(1-k)),'#e6ffc4',6*(1-k)+1);for(let j=0;j<8;j++){const a=j*TAU/8+k*1.6;leafAt(ctx,Math.cos(a)*r*.7,Math.sin(a)*r*.7,20*(1-k*.5),a,j%2?LEAF:LIME)}},
 sunup(ctx,f,k){ctx.save();ctx.globalAlpha=1-k;ctx.translate(f.x,f.y-34*eo(k*1.3));sunDisk(ctx,13*(1-.5*k),k*4);ctx.restore();ctx.globalAlpha=1-k;ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#4a2f00';ctx.fillStyle='#ffe27a';ctx.strokeText('+'+f.n,f.x+30,f.y-30*k);ctx.fillText('+'+f.n,f.x+30,f.y-30*k)},
 kindle(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;for(let j=0;j<5;j++){const a=j*TAU/5+f.x;flame(ctx,Math.cos(a)*22*eo(k*1.4),Math.sin(a)*14*eo(k*1.4)-18-16*k,24*(1-k*.5),k*2+j,j,1-k)}},
 chip(ctx,f,k){ctx.translate(f.x+Math.cos(f.a)*30,f.y+Math.sin(f.a)*30-14);ctx.globalAlpha=1-k;for(let j=0;j<6;j++){const a=f.a-1+j*.4,r=30*eo(k*1.4);ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r-10*bell(k));ctx.rotate(a+k*6+j);poly(ctx,[[-6,-2],[6,-1],[5,2],[-5,3]],j%2?'#8a5a34':'#c08a54');ctx.restore()}},
 frost(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const r=16+30*eo(k*1.6);circle(ctx,0,0,r,rgba(ICE,.25*(1-k)),'#e8fbff',3*(1-k)+.5);for(let j=0;j<6;j++){ctx.save();ctx.rotate(j*TAU/6);line(ctx,r*.4,0,r,0,ICE,4*(1-k)+.5);line(ctx,r*.7,0,r*.85,-7,ICE,2);line(ctx,r*.7,0,r*.85,7,ICE,2);ctx.restore()}},
 spud(ctx,f,k){ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,f.r*eo(k*2.2),rgba('#ffb35a',.4*(1-k)),'#ffe2a0',8*(1-k)+1);circle(ctx,0,0,f.r,null,rgba('#ffe2a0',.6*(1-k)),2);for(let j=0;j<14;j++){const a=j*TAU/14+.4*(j%3),r=f.r*(.55+.4*((j*7%5)/5))*eo(k*1.6),y=-46*bell(k)*(.5+.5*((j*3)%4)/4);ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r*.85+y);ctx.rotate(a+k*7);poly(ctx,[[9,-5],[5,7],[-8,6],[-9,-4],[0,-9]],j%3===0?SOIL:j%3===1?'#d9a860':'#f0cf8a','rgba(60,34,16,.7)',1.5);ctx.restore()}ctx.restore()}
};
const zone={
 // 阳光：先跳出来，最后一秒闪烁；圆环表示剩余时间
 sun(ctx,z,T,c,ally){const k=c01((T-z.start)/Math.max(.05,z.at-z.start)),left=z.until-T;if(left<=0||z.done)return;const x=mix(z.x0,z.x,k),y=mix(z.y0,z.y,k)-46*bell(k)*(k<1?1:0),bob=k<1?0:Math.sin(T*3.4+z.id)*3;ctx.globalAlpha=(ally?1:.55)*(left<1.2?.45+.55*Math.abs(Math.sin(T*9)):1);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,z.y+4,13,6,0,0,TAU);ctx.fill();const g=ctx.createRadialGradient?.(x,y-12,2,x,y-12,38);if(g){g.addColorStop(0,'rgba(255,226,122,.55)');g.addColorStop(1,'rgba(255,207,58,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-12,38,0,TAU);ctx.fill()}if(ally&&k>=1){ctx.strokeStyle='rgba(255,226,122,.85)';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(x,z.y,20,-Math.PI/2,-Math.PI/2+TAU*c01(left/(z.until-z.at)));ctx.stroke()}ctx.translate(x,y-12+bob);sunDisk(ctx,12,T+z.id)},
 // 树桩：点燃范围和火焰；木桩本体是 3D 模型
 torch(ctx,z,T,c,ally){const left=z.until-T;if(left<=0||z.done)return;const k=eo((T-z.start)/.25),a=Math.min(1,left/.5);ctx.translate(z.x,z.y);ctx.globalAlpha=a;const g=ctx.createRadialGradient?.(0,0,8,0,0,z.r);if(g){g.addColorStop(0,rgba(EMBER,.3));g.addColorStop(1,rgba(EMBER,.04));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,z.r*k,0,TAU);ctx.fill()}ctx.setLineDash?.([10,8]);ctx.lineDashOffset=-T*22;circle(ctx,0,0,z.r*k,null,ally?rgba(FLAME,.8):'rgba(255,90,80,.8)',2.4);ctx.setLineDash?.([]);const h=(44+(T-(z.flare??-9)<.15?18:0))*k;for(const[x,y,q,s]of[[-13,-34,.62,1],[13,-34,.66,2],[0,-40,1,3]])flame(ctx,x,y,h*q,T,s+z.id,a)},
 mine(ctx,z,T,c,ally){if(z.done)return;const r=GAME_CONFIG.heroParams.peashooter.E,p=c01((T-z.start)/(z.armed-z.start)),up=T>=z.armed;ctx.translate(z.x,z.y);/* 触发圈：长好之前很淡，长好后走进来就会炸 */const tr=r.trigger+20;if(ally){ctx.setLineDash?.([9,9]);circle(ctx,0,0,tr,null,rgba(SUN,up?.5:.18),2);ctx.setLineDash?.([])}else circle(ctx,0,0,tr,rgba('#ff463c',up?.13:.05),rgba('#ff5a50',up?.8:.3),2.5);
  ctx.fillStyle='#4a3022';ctx.beginPath();ctx.ellipse(0,4,19,10,0,0,TAU);ctx.fill();ctx.fillStyle='#6a4a30';for(let j=0;j<7;j++){const a=j*TAU/7;ctx.beginPath();ctx.ellipse(Math.cos(a)*17,4+Math.sin(a)*9,6,4,a,0,TAU);ctx.fill()}
  if(!up){leafAt(ctx,0,0,12+4*p,-2.2,LEAF);leafAt(ctx,0,0,12+4*p,-.9,LIME);ctx.strokeStyle=rgba(ally?'#a6ee5c':'#ff6a5a',.9);ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,2,25,-Math.PI/2,-Math.PI/2+TAU*p);ctx.stroke();return}
  // 长出来的土豆：鼓着脸，头上一根红芽一闪一闪
  const pop=eo((T-z.armed)/.25),b=Math.sin(T*2.6+z.id);ctx.save();ctx.scale(1+.03*b,pop*(1-.03*b));ctx.fillStyle='#d9a860';ctx.strokeStyle='#7a5028';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-16,5);ctx.quadraticCurveTo(-20,-16,-4,-19);ctx.quadraticCurveTo(16,-21,17,-2);ctx.quadraticCurveTo(17,9,0,10);ctx.quadraticCurveTo(-12,10,-16,5);ctx.fill();ctx.stroke();for(const[x,y]of[[-10,-10],[9,-13],[12,1]])circle(ctx,x,y,1.8,'#a87838');line(ctx,-9,-6,-3,-4,'#4a2c14',2.6);line(ctx,9,-7,3,-4,'#4a2c14',2.6);circle(ctx,-5,-1,2,'#2a180a');circle(ctx,5,-1,2,'#2a180a');line(ctx,-4,5,4,4.4,'#4a2c14',2);line(ctx,2,-19,4,-27,LEAF,3);circle(ctx,4,-29,3.6+.8*Math.abs(Math.sin(T*4+z.id)),Math.sin(T*8+z.id)>0?'#ff5a3a':'#ffb0a0','#7a1f10',1.4);ctx.restore();
  if(ally){ctx.setLineDash?.([5,9]);circle(ctx,0,0,r.radius,null,'rgba(166,238,92,.28)',2);ctx.setLineDash?.([])}}
};
function over(ctx,u,s,T,{seen,viewer,units}){ctx.save();
 // 机枪模式：脚下一圈剩余时间，自己能看到射程；锁定的目标身上套准星
 if(seen&&s.gat){const g=s.gat,r=GAME_CONFIG.heroParams.peashooter.R,ally=!viewer||u.team===viewer.team,c=ally?LIME:'#ff6a5a',left=c01((g.until-T)/r.duration),reach=viewer===u?(u.hero==='peashooter'?u.range:GAME_CONFIG.heroes.peashooter.stats.range)+r.range_bonus:0;
  ctx.save();ctx.translate(u.x,u.y);circle(ctx,0,0,36,null,rgba(c,.22),5);ctx.strokeStyle=rgba(c,.95);ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,36,-Math.PI/2,-Math.PI/2+TAU*left);ctx.stroke();if(reach){ctx.setLineDash?.([14,12]);ctx.lineDashOffset=-T*24;circle(ctx,0,0,reach,null,rgba(c,.4),2.5);ctx.setLineDash?.([])}ctx.restore();
  const t=g.on!==null&&g.on!==undefined?units().find(v=>v.id===g.on&&v.hp>0):null;if(t){const R=(t.radius||22)+13+2*Math.sin(T*16);ctx.save();ctx.translate(t.x,t.y);ctx.rotate(T*1.4);ctx.strokeStyle=c;ctx.lineWidth=4;for(let j=0;j<4;j++){ctx.beginPath();ctx.arc(0,0,R,j*TAU/4+.25,j*TAU/4+1.05);ctx.stroke()}ctx.restore()}}
 // 自己的向日葵：走出范围时画出边界，提醒要站回来
 if(viewer===u&&units().some(f=>f.plant==='sunflower'&&f.owner===u&&f.hp>0&&Math.hypot(f.x-u.x,f.y-u.y)>GAME_CONFIG.heroParams.peashooter.P.near))for(const f of units())if(f.plant==='sunflower'&&f.owner===u&&f.hp>0){const d=Math.hypot(f.x-u.x,f.y-u.y),R=GAME_CONFIG.heroParams.peashooter.P.near;if(d<=R||d>R*2)continue;ctx.setLineDash?.([14,12]);circle(ctx,f.x,f.y,R,null,'rgba(255,207,58,.4)',3);ctx.setLineDash?.([])}
 ctx.restore()}
// 被点燃的目标：身上的火苗和剩余时间
function marks(ctx,t,T,viewer,m){for(const u of m.v22?.HERO?.peashooter?.burners?.()||[]){const b=u.v22State?.burns?.[t.id];if(!b||b.until<=T)continue;const R=(t.radius||22),a=Math.min(1,(b.until-T)/.4);ctx.save();ctx.translate(t.x,t.y);for(let j=0;j<4;j++){const q=j*TAU/4+T*1.6;flame(ctx,Math.cos(q)*R*.75,Math.sin(q)*R*.4-8,13+5*(b.n||1)+4*Math.sin(T*7+j),T,j+R,a*.9)}ctx.strokeStyle=rgba(EMBER,.8*a);ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R+9,-Math.PI/2,-Math.PI/2+TAU*c01((b.until-T)/3));ctx.stroke();ctx.restore();return}}
return{portrait,style,build,shot,basic:{peashooter:'pea'},fx,zone,over,marks,glow,pose,acting:()=>null,hidden:()=>false}});
})();
