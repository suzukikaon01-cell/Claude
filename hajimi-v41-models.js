/* 哈吉米。形体、纹路、动作和技能图案均在本地生成。正面朝 -Z，俯视时抬起头。 */
(()=>{
'use strict';
HeroesV22Art.add(({wrap,TAU,c01,bell,eo,circle,rgba})=>{
const fur='#ed8022',cream='#fff2ce',dark='#48201e',stripe='#ae451b',jade='#0a6460',gold='#ffd063';
const portrait={hajimi:wrap('hj','#238980','#092438',`
 <defs><linearGradient id="catFur" x2="0" y2="1"><stop stop-color="#ffce63"/><stop offset="1" stop-color="#ef650f"/></linearGradient></defs>
 <g fill="none" stroke="#ffdb86"><circle cx="100" cy="107" r="88" opacity=".6"/><circle cx="100" cy="107" r="83" opacity=".22"/></g>
 <path fill="#dc5a18" d="M31 214Q39 156 100 149Q162 160 171 214"/>
 <path fill="#087266" stroke="#082933" stroke-width="4" d="M42 134L8 165 48 166 21 182 55 186 97 205 163 165 153 132Z"/>
 <g stroke="#452326" stroke-width="4" stroke-linejoin="round"><path fill="#ff9d2a" d="M28 92Q13 42 30 24Q48 23 71 51Q98 43 126 51Q153 21 171 26Q181 53 169 94L188 114 174 116 185 134 167 132Q155 169 100 173Q48 170 32 134L14 137 25 117 12 116Z"/>
 <circle fill="#ffb627" cx="103" cy="185" r="15"/><path fill="none" d="M90 183H116M103 191V200"/><circle cx="103" cy="191" r="2"/></g>
 <path fill="#e67768" d="M34 40L60 61 35 81Q30 55 34 40M166 40L140 61 165 81Q170 55 166 40"/>
 <path fill="#fff1cc" d="M28 114Q55 130 79 111L100 92 123 114Q151 130 171 114Q160 163 100 171Q42 164 28 114"/>
 <path fill="#b34817" d="M86 50L100 80 111 49M59 59L82 80 74 51M126 51L117 80 143 57M28 93L48 105 26 102M174 96L151 106 174 102"/>
 ${[1,-1].map(s=>`<g transform="translate(100 0) scale(${s} 1)"><path d="M12 98Q34 100 52 85Q50 122 19 114Z" fill="#261622"/><path d="M20 104L31 102 35 113 38 100 45 96Q44 120 20 110" fill="#8ce5c4"/><circle cx="26" cy="105" r="3" fill="white"/><path d="M40 125L89 117M40 132L85 141" stroke="#532329" fill="none" stroke-width="2.5"/></g>`).join('')}
 <path d="M91 117Q100 114 109 117L100 127Z" fill="#86383d"/><path d="M80 130Q92 139 100 126Q108 138 120 130" fill="none" stroke="#412125" stroke-width="4" stroke-linecap="round"/>
 <path fill="white" d="M83 133L91 135 86 143M109 135L117 133 114 143"/>`)};
const build={hajimi(b,K,P){
 const {G,Box,Mesh,box,mat}=K,base=b.body;
 for(const o of base.children)o.visible=false;
 const joint=(parent,x,y,z)=>{const g=new G;parent.add(g);g.position.set(x,y,z);return g};
 const coat=new Map();
 // 在同一只猫身上复用圆润的体块几何和材质，尾节、前爪、下颌单独绑定。
 const geo=new Box(2,2,2,5,5,5),v=geo.attributes.position;
 for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i),z=v.getZ(i),r=Math.hypot(x,y,z);v.setXYZ(i,x/r,y/r,z/r)}
 // 球面法线在各面的接缝处保持连续。耳朵从宽耳根逐渐收尖。
 const normals=geo.attributes.normal;
 for(let i=0;i<v.count;i++)normals.setXYZ(i,v.getX(i),v.getY(i),v.getZ(i));
 const wedge=geo.clone(),wv=wedge.attributes.position;
 for(let i=0;i<wv.count;i++){
  const y=wv.getY(i),t=(y+1)/2;
  wv.setXYZ(i,wv.getX(i)*(1.38-t*1.17),y,wv.getZ(i)*(1.2-t*.8))
 }
 wedge.computeVertexNormals();
 function oval(g,x,y,z,w,h,l,c,tilt=0){
  if(!coat.has(c))coat.set(c,mat(c));
  const o=new Mesh(geo,coat.get(c));g.add(o);o.position.set(x,y,z);o.scale.set(w,h,l);o.rotation.z=tilt;return o
 }
 const root=P.cat=joint(base,0,0,0),spine=P.back=joint(root,0,24,2);
 root.scale.set(.77,.78,.8);
 oval(spine,0,0,0,12,12,36,fur);
 P.hips=joint(spine,0,0,22);
 oval(P.hips,0,0,0,13,13,16,fur);
 oval(spine,0,1,-19,13,14,17,fur);
 for(let i=-2;i<=2;i++){
  const mark=oval(spine,0,12-Math.abs(i)*.25,i*9,8-Math.abs(i),1.55,1.55,stripe);
  mark.rotation.y=.1*Math.sin(i*2)
 }oval(spine,0,-2,-19,12.7,13,17,cream);
 const head=P.head=joint(root,0,38,-30);head.rotation.x=.55;
 oval(head,0,0,0,21,18,18,fur);oval(head,0,-6,-7,20,12,14,cream);
 P.legs=[];P.ears=[];P.eyes=[];
 for(const s of [-1,1]){
  const ear=joint(head,s*15,13,0);P.ears.push(ear);
  for(const [z,w,h,c] of [[0,9,12,stripe],[-1,8.4,11,fur],[-4,5.5,8,'#f58d82']]){
   oval(ear,0,4,z,w,h,3.6,c).geometry=wedge
  }
  const eye=joint(head,s*9,1,-15);P.eyes.push(eye);
  oval(eye,0,0,0,5.4,5.7,3,dark);oval(eye,0,0,-2.5,4.4,4.8,1.4,'#50d3ac');
  oval(eye,0,0,-3.7,2,4.2,.8,'#121828');oval(eye,-1.4,2,-4.4,1.3,1.3,.6,'#fffefa');
  oval(head,s*10,6,-15,5.8,1,1.4,dark,s*.25);
  oval(head,s*14,-5,-10,7,6,6,cream);
  oval(head,s*6,-7,-18,7,6,5,cream);
  for(let i=0;i<2;i++)box(13,.7,1,cream,s*19,-6-i*3,-18,head,0,s*.3,s*(.1-i*.22));
  for(let i=0;i<2;i++)oval(head,s*20,2+i*5,-7,3.5,1.65-i*.3,5,stripe,s*.38);
  oval(head,s*7,14,-11,2,5.7,2,stripe,-s*.35);
  for(const front of [true,false]){
   const leg=joint(root,s*8,23,front?-21:24),shin=joint(leg,0,-10,0),paw=joint(shin,0,-10,0);
   P.legs.push({s,front,leg,shin,paw});
   oval(leg,0,-3,0,front?5.6:7,10,front?6:9,fur);
   oval(shin,0,-3,0,4.8,8,5.2,fur);oval(shin,0,-7,0,4.9,5.4,5,cream);
   oval(paw,0,1,-2,6,4.1,7,cream);
   oval(paw,0,-2,-3,3.4,1.15,3,'#d67763');
   for(let j=-1;j<=1;j++)oval(paw,j*3.2,.5,-7+Math.abs(j),2.2,3,3.7,cream)
  }
 }
 oval(head,0,14,-12,2.3,6,2.6,stripe);oval(head,0,-4,-22,3.1,2.1,1.8,'#803333');
 P.jaw=oval(head,0,-11,-17,5,2.6,3,dark);
 oval(root,0,28,-23,15,5,15,jade);oval(root,0,24,-37,5.6,6,5,gold);
 const tail=P.segments=[];let g=joint(P.hips,0,2,11);
 for(let k=0;k<10;k++){const w=5.7-.2*k;tail.push(g);oval(g,0,3,0,w,5.8,w,k>=8?cream:k%3===1?stripe:fur);g=joint(g,0,5,0)}
 P.ridge=joint(spine,0,10,0);
 for(let k=-2;k<=2;k++){
  const y=6-1.7*Math.abs(k);
  box(7,14,14,stripe,0,y,k*9,P.ridge,.785);
  box(5,10,10,gold,0,y+5,k*9,P.ridge,.785,0,0,'#ff792a');
  for(const s of [-1,1])oval(spine,s*8,8.5-.5*Math.abs(k),10*k,3.6,5,2.5,stripe,s*.75)
 }
}};
function pose(h,P,p,s,T,u){
 const rise=s.ridge>T,face=u.duel?.phase==='face',roll=u.duel?.phase==='fight',d=u.displacement;
 const leap=d?.type==='LEAP',back=leap&&d.abilityId==='duelExit';
 const arc=leap?Math.sin(Math.PI*c01((T-d.startTime)/(d.endTime-d.startTime))):0;
 // 步相跟随实际移动距离，避免原地踏步或速度变化时滑脚。
 const dt=Math.min(.08,Math.max(0,T-(P.last??T))),ds=Math.hypot(u.x-(P.x??u.x),u.y-(P.y??u.y));
 P.x=u.x;P.y=u.y;P.last=T;
 const travel=!d&&!u.duel&&ds<70&&ds>.01?ds:0;
 P.phase=((P.phase||0)+travel*TAU/104)%TAU;
 P.run=travel?1:Math.max(0,(P.run||0)-dt*8);
 const run=P.run,phase=P.phase,breath=Math.sin(T*3),stride=Math.sin(phase*2)*run;
 const an=s.anim,f=an?bell(c01((T-an.at)/an.dur)):0,hiss=an?.kind==='hiss'?f:0;
 const swing=u.attackTimeline,elapsed=T-swing?.started,wind=swing?.windup||.2;
 const hit=elapsed>=0?Math.max(0,1-Math.abs(elapsed-wind)/(elapsed<wind?wind*.65:.16)):0;
 const pulse=an?.kind==='catLeft'||an?.kind==='catRight'?f:0,rear=face?.5:Math.max(hit,pulse);
 P.cat.rotation.x=rear*.31+arc*(back?.31:-.13);
 P.cat.rotation.y=(P.flip?-1:1)*hit*.16;
 P.cat.position.set(0,Math.abs(stride)*1.7+rear*3,-rear*11);
 P.back.scale.y=rise?1.34:1+.025*breath;P.back.position.y=rise?28:24+breath*.55;P.ridge.visible=rise;
 P.hips.position.y=-stride*1.8;P.hips.position.x=run*Math.cos(phase)*1.6;
 P.head.position.y=36+(rise?2:0)+hiss*3+stride*.8;
 P.head.rotation.x=.57-rear*.23-hiss*.42-arc*.16;
 P.head.rotation.y=face||roll?0:Math.sin(T*1.9)*.13*(1-run);
 P.jaw.scale.y=2+hiss*5+(face?5*bell(c01((T-u.duel.land)*1.8)):0);
 const blink=Math.max(0,1-Math.abs(T%3.76-1.57)/.09);
 for(let i=0;i<2;i++){
  P.eyes[i].scale.y=1-.95*blink;
  P.ears[i].rotation.z=(i?1:-1)*(-.32-(rise||face?.43:0)-hiss*.4+.22*Math.pow(Math.max(0,Math.sin(T*4+i)),18))
 }
 for(const {leg,shin,paw,s:sign,front} of P.legs){
  const swipe=front&&sign===(pulse?(an.kind==='catLeft'?-1:1):P.flip?-1:1)?Math.max(hit,pulse):0;
  const phaseLeg=phase+(sign===1?Math.PI:0)+(front?0:Math.PI+.24);
  const lift=Math.max(0,Math.sin(phaseLeg))*run;
  const bend=(front?1:-1)*(.19+lift*.57+arc*.29);
  const stretch=arc*(front?1.22:-.96)*(back?-.65:1);
  leg.rotation.x=-bend+run*Math.cos(phaseLeg)*.68+stretch+(front?.55*rear:0)+swipe*1.45;
  leg.position.y=23+(front?6*rear:0)-run*3*Math.cos(phaseLeg)**2;
  leg.position.z=(front?-21:24)-swipe*14;
  shin.rotation.x=bend*2-swipe*.44;
  paw.rotation.x=-(leg.rotation.x+shin.rotation.x)*.76+lift*.6
 }
 P.segments.forEach((o,i)=>{
  o.rotation.x=i?-.16+.075*Math.sin(T*3-i*.5):rise?.55:.93+run*.59;
  o.rotation.z=(i?.09:.29)*Math.sin(T*3.2-i*.38)+.055*Math.cos(phase-i*.36)*run
 })
}

const fx={
 hiss(ctx,f,k){
  ctx.translate(f.x,f.y);ctx.rotate(f.a);
  const r=f.r*eo(k*1.6),w=f.cone/2;
  ctx.globalAlpha=1-k;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,-w,w);ctx.closePath();
  const grad=ctx.createRadialGradient(0,0,0,0,0,Math.max(1,r));grad.addColorStop(0,'#fffcdf00');grad.addColorStop(.8,'#ffd56844');grad.addColorStop(1,'#ffb741aa');ctx.fillStyle=grad;ctx.fill();
  for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(0,0,r*(1-j*.16),-w+j*.14,w-j*.14);ctx.strokeStyle=j===0?'#fff9c6':'#ffdc8e';ctx.lineWidth=6-1.5*j;ctx.stroke()}
  for(let j=-4;j<=4;j++){ctx.save();ctx.rotate(j*.21);ctx.fillStyle=cream;ctx.fillRect(r*.83,0,r*.17,1.8);ctx.restore()}
 },
 rake(ctx,f,k){
  ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.scale(1,f.flip?-1:1);ctx.globalAlpha=1-k;
  for(let i=-1;i<=1;i++){
   ctx.beginPath();ctx.arc(0,0,f.r*(.72+.09*i),-1.12+.64*k,-.6+1.65*eo(k*2.8));
   ctx.strokeStyle='#ff8629';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle=cream;ctx.lineWidth=3;ctx.stroke()
  }
 },
 landing(ctx,f,k){circle(ctx,f.x,f.y,f.r,'#ffa82724','#ffd17c',2.3);circle(ctx,f.x,f.y,f.r*(1-k),'#00000000',cream,2)},
 bristle(ctx,f,k){
  ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*eo(k),'#ff80232a','#ffdf78',5);
  ctx.translate(f.x,f.y);
  for(let j=0;j<14;j++){ctx.rotate(TAU/14);ctx.fillStyle=j%2?cream:'#ff9133';ctx.fillRect(f.r*eo(k)*.85,0,6+18*(1-k),3)}
 },
 challenge(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*(.7+.3*eo(k)),'#f5a62315','#fff9c6',5)}
};
function over(ctx,u,s,T,{seen}){
 if(!seen||u.hero!=='hajimi')return;
 ctx.save();ctx.translate(u.x,u.y);
 if(s.regen){
  const g=ctx.createRadialGradient(0,-20,10,0,-20,79);g.addColorStop(0,'#72ff967a');g.addColorStop(1,'#68ff7800');
  ctx.fillStyle=g;ctx.fillRect(-80,-100,160,160);
  for(let i=0;i<4;i++){
   const t=(T*.84+i*.25)%1,x=(i%2?1:-1)*(34+9*Math.sin(T*2+i)),y=8-t*93;
   ctx.globalAlpha=bell(t);ctx.fillStyle='#98ff93';ctx.strokeStyle='#197c3f';ctx.lineWidth=1.5;
   ctx.fillRect(x-2,y-8,4,16);ctx.fillRect(x-8,y-2,16,4)
  }
  ctx.globalAlpha=.92;ctx.beginPath();for(let j=0;j<=28;j++){const a=j*TAU/28,r=46+7*Math.sin(j*5+Math.floor(T*13));ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r-16)}
  ctx.strokeStyle='#a4ff92';ctx.lineWidth=2;ctx.stroke()
 }

 ctx.restore()
}
function marks(ctx,u,T,viewer){
 if(u.fear>0){
  ctx.save();ctx.translate(u.x+Math.sin(T*27)*4,u.y-94);ctx.fillStyle='#c8a5ff';ctx.strokeStyle='#251932';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(0,0,13,Math.PI,TAU);ctx.lineTo(13,13);ctx.lineTo(6,7);ctx.lineTo(0,14);ctx.lineTo(-6,7);ctx.lineTo(-13,13);ctx.closePath();ctx.fill();ctx.stroke();
  for(const x of [-5,5])circle(ctx,x,0,2.7,'#22163c','#22163c',1);
  ctx.restore()
 }
 const d=u.duel;if(!d)return;
 // 两声喊话按对局时间轮流出现，不依赖本机帧率或是否打开声音。
 const cry=T-d.land-(d.owner===u.id?0:(d.fight-d.land)/2);
 if(d.phase==='face'&&cry>=0&&cry<.61){
  const side=Math.abs(u.x-d.x)<3?(d.owner===u.id?-1:1):Math.sign(u.x-d.x);
  ctx.save();ctx.translate(u.x+side*106,u.y-65-10*eo(cry/.6));
  const k=.94+.15*bell(cry*3.5);ctx.scale(k,k);ctx.globalAlpha=c01((.61-cry)*10);
  ctx.fillStyle=d.owner===u.id?'#ffdb82':'#b5f1fb';ctx.strokeStyle='#311c22';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(-50,-18);ctx.lineTo(50,-18);ctx.lineTo(45,15);ctx.lineTo(-side*22,15);ctx.lineTo(-side*63,34);ctx.lineTo(-side*38,15);ctx.lineTo(-48,15);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#291920';ctx.font='900 23px sans-serif';ctx.textAlign='center';ctx.fillText('老吴！',4,7);ctx.restore()
 }
 if(d.owner!==u.id)return;
 const face=d.phase==='face',r=face?d.radius:146,k=c01(face?(d.fight-T)/(d.fight-d.land):(d.end-T)/(d.end-d.fight));
 ctx.save();ctx.translate(d.x,d.y);
 if(d.phase==='fight'){
  // 同一时间轴生成尘团和击打星芒，联机不会因帧率不同而改变节奏。
  const sec=T-d.fight;ctx.save();
  for(let i=0;i<14;i++){
   const t=(sec*2+i/14)%1,a=i*2.4+sec*2.1,l=33+t*71;
   ctx.globalAlpha=.43*bell(t);circle(ctx,Math.cos(a)*l,Math.sin(a)*l*.74,7+t*10,'#ffe8b5','#fff2d5',1)
  }
  const flash=(sec*4.8)%1;ctx.rotate(Math.floor(sec*4.8)*2.4);ctx.translate(54+flash*34,0);
  ctx.globalAlpha=1-flash;ctx.fillStyle='#fff095';ctx.beginPath();
  for(let i=0;i<12;i++){const len=i%2?5:19;ctx.lineTo(len*Math.cos(i*TAU/12),len*Math.sin(i*TAU/12))}
  ctx.closePath();ctx.fill();ctx.restore();
 }
 circle(ctx,0,0,r,'#1c0b171c','#522b21',6);circle(ctx,0,0,r,'#00000000','#ffbd53',2.2);
 ctx.beginPath();ctx.arc(0,0,r-7,-Math.PI/2,TAU*k-Math.PI/2);ctx.lineWidth=4;ctx.strokeStyle='#fff0c0';ctx.stroke();
 for(let i=0;i<12;i++){ctx.rotate(TAU/12);ctx.fillStyle=gold;ctx.fillRect(-1.5,r-11,3,12)}
 ctx.font='bold 19px sans-serif';ctx.lineWidth=5;ctx.textAlign='center';ctx.strokeStyle='#2e1820';ctx.fillStyle=cream;
 const text='王不见王  ·  '+(face?'对峙':d.phase==='jump'?'飞扑':'攻速 +'+Math.round(d.haste*100)+'%')+' '+Math.max(0,(face?d.fight:d.phase==='jump'?d.land:d.end)-T).toFixed(1);
 ctx.strokeText(text,0,r+28);ctx.fillText(text,0,r+28);
 ctx.restore()
}
return{portrait,style:{hajimi:'claw'},build,pose,fx,over,marks,swinging:()=>true,glow:(_,s,T)=>s.ridge>T?1.2:.4}
});
})();
