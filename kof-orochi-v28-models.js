/* 大蛇的外观：选人头像、3D 模型、弹道、光柱和特效。造型是本作自己的设计，全部自绘，不使用原作的角色形象、服装、纹样、图片和标志。
 * 设计：离地半寸的白发神灵。骨白祭衣从肩头直垂到地，中间一道裂开的夜色内衬，胸口嵌着一枚紫色魂核；
 *       脑后悬着一圈断开的金白日轮，手腕绕着不相接的金环。白光是冷色，魂和反击是紫色。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyes,mouth,eyesOf,hand,streak,poly,bell,mix,c01,eo,TAU,rgba,circle,zig})=>{
const BONE='#eef0ea',SHADE='#c6cbd2',NIGHT='#1b2036',NAVY='#2b3358',GOLD='#e2c06a',PALEGOLD='#fff0bd',HAIR='#f4f7fb',HAIRSH='#cfd8e6',LOCK='#dbe5f5',LOCKSH='#93a6cc',SKIN='#e8d3c4',LIGHT='#dcecff',WHITE='#ffffff',SKY='#8fbcff',SOUL='#a874ff',PLUM='#5d3aa8';
const ray=(a,r0,r1,w,c)=>{const p=(q,r)=>`${(100+Math.cos(q)*r).toFixed(1)} ${(94+Math.sin(q)*r).toFixed(1)}`;return`<path d="M${p(a-w,r0)}L${p(a,r1)}L${p(a+w,r0)}Z" fill="${c}"/>`};
const arc=(a0,a1,r,w,c)=>{const p=a=>`${(100+Math.cos(a)*r).toFixed(1)} ${(94+Math.sin(a)*r).toFixed(1)}`;return`<path d="M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}" fill="none" stroke="${c}" stroke-width="${w}"/>`};
const halo=[[-2.95,-2.2],[-2.05,-1.72],[-1.42,-1.09],[-.94,-.19]].map(([a,b])=>arc(a,b,70,8,GOLD)+arc(a,b,62.5,2.4,PALEGOLD)).join('')+[-2.6,-1.88,-1.25,-.55].map((a,i)=>ray(a,76,i===1||i===2?91:90,.07,PALEGOLD)).join('');
const portrait={orochi:wrap('oro','#5f7fc4','#070914',`${halo}
<path d="M62 74Q38 130 26 220H72L78 120ZM138 74Q162 130 174 220H128L122 120Z" fill="${HAIRSH}"/>
<path d="M18 220Q28 172 72 156L100 148 128 156Q172 172 182 220Z" fill="${BONE}"/><path d="M18 220Q28 172 72 156L78 220ZM182 220Q172 172 128 156L122 220Z" fill="${SHADE}"/>
<path d="M52 174Q46 196 46 220M62 166Q58 190 60 220M148 174Q154 196 154 220M138 166Q142 190 140 220" stroke="#aab1bd" stroke-width="2.4" fill="none"/><path d="M78 152L100 146 122 152 116 220H84Z" fill="${NIGHT}"/><path d="M78 152L84 220M122 152L116 220" stroke="${GOLD}" stroke-width="4"/>
<path d="M40 176Q62 158 80 156L76 170Q56 176 42 194ZM160 176Q138 158 120 156L124 170Q144 176 158 194Z" fill="${WHITE}"/>
<circle cx="100" cy="190" r="17" fill="${PLUM}" opacity=".55"/><path d="M100 174L110 190 100 206 90 190Z" fill="${SOUL}"/><path d="M100 180L105 190 100 200 95 190Z" fill="#f0e4ff"/>
${face(SKIN)}<path d="M84 132Q100 144 116 132V146H84Z" fill="#c9ab9c"/>
${eyes('#9a6cff',-1)}<path d="M80 100Q87 104 95 100M105 100Q113 104 120 100" stroke="#8d74b8" stroke-width="1.8" fill="none"/>${mouth('#a07468')}
<path d="M58 132Q48 40 100 34Q152 40 142 132L132 150Q136 104 124 80Q116 72 104 62Q98 78 78 86Q66 108 68 150Z" fill="${HAIR}"/>
<path d="M104 62Q98 78 78 86Q68 100 67 130Q60 84 82 60ZM104 62Q124 72 128 90Q130 104 127 134L133 134Q142 88 122 62Z" fill="${HAIRSH}"/>
<path d="M100 34Q92 52 70 66M100 34Q112 50 132 64M88 38Q70 52 62 88M114 38Q134 54 139 92" stroke="#aebbd0" stroke-width="2" fill="none"/>
<path d="M68 150Q64 178 52 206L62 210Q74 182 76 152ZM132 150Q136 178 148 206L138 210Q126 182 124 152Z" fill="${HAIR}"/>
<path d="M92 71L100 62 108 71 100 82Z" fill="${GOLD}"/><path d="M96 71L100 66.500 104 71 100 76.500Z" fill="${WHITE}"/>`)};
const style={orochi:'caster'};
const build={orochi(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',BONE);K.recolor(b0,'e3c983',LOCK);
 // 宽袖：越往下越阔，袖口一道金边，手腕外悬着断开的金环
 P.cuffs=[];for(const a of b.arms){box(10,9,10,BONE,0,-3,0,a);box(12.6,9,13,BONE,0,-10,1,a);box(15.6,6,17,NAVY,0,-16,2.4,a);box(16.2,2,17.8,GOLD,0,-19.4,2.4,a);const g=new G;g.position.set(0,-25,0);a.add(g);for(let i=0;i<3;i++){const q=new G;q.rotation.y=i*TAU/3;g.add(q);box(7,1.8,1.8,PALEGOLD,0,0,7.4,q,0,0,0,GOLD)}P.cuffs.push(g)}
 // 祭衣：正中裂开，露出夜色内衬；胸口魂核
 box(24.4,23,17,BONE,0,42,0,b0);box(9,23,2.4,NIGHT,0,42,-8.6,b0);for(const s of[-1,1])box(1.8,24,3,GOLD,s*5.2,42,-8.8,b0);box(26,3.4,18.6,NAVY,0,31,0,b0);box(27,1.6,19.2,GOLD,0,32.8,0,b0);
 P.core=box(6,6,3.4,SOUL,0,47,-10,b0,0,0,Math.PI/4,SOUL);
 // 披肩：两片向外挑的薄肩
 for(const s of[-1,1]){box(12,3.4,15,BONE,s*14,54,0,b0,0,0,-s*.22);box(7,2.6,11,NAVY,s*20.500,54.4,0,b0,0,0,s*.3);box(2,2.8,11.6,GOLD,s*24,55.6,0,b0,0,0,s*.3)}
 box(15,5,14,NIGHT,0,54,0,b0);
 // 垂地下摆：八片长裾，前后分开飘
 P.robe=[];for(let i=0;i<8;i++){const a=(i+.5)*TAU/8,g=new G;g.position.set(Math.sin(a)*9.500,30,Math.cos(a)*8);g.rotation.y=a;b0.add(g);const c=new G;g.add(c);const f=i===3||i===4;box(9.500,28,2.6,f?NIGHT:i%2?BONE:NAVY,0,-13.500,1.5,c,-.1,0,0);box(9.900,2,3,GOLD,0,-26.500,2.900,c,-.1,0,0);P.robe.push(c)}
 for(const s of[-1,1])box(8,18,8,NIGHT,s*5.4,12,0,b0);
 // 及腰长发：额前中分，头顶一层层收窄，背后三束拖到腰下
 box(24,6,23,LOCKSH,0,70,1,b0);box(22,4,21,LOCK,0,74,1.5,b0);box(16,3,16,WHITE,0,77,2,b0);box(2,3.6,17,LOCKSH,0,77.4,1,b0);for(const s of[-1,1])box(1.6,3.4,15,LOCKSH,s*6.600,76.4,2,b0,0,s*.12,0);
 box(23.500,17,6,LOCKSH,0,61,10,b0);for(const s of[-1,1]){box(3.600,20,13,LOCK,s*12,61,1,b0);box(8.500,6,3,LOCK,s*6.4,69,-11.4,b0,0,0,s*.42);box(3,19,3.4,WHITE,s*11.4,55,-9,b0,0,0,s*.06)}
 P.cape=[-1,0,1].map(s=>{const g=new G;g.position.set(s*7.500,66,12);b0.add(g);const l=s?34:42;box(8,l,4,s?LOCK:WHITE,0,-l/2,1,g,-.06,0,s*.05);box(2,l-4,4.6,LOCKSH,2,-l/2,1,g,-.06,0,s*.05);box(5,9,3.4,LOCKSH,s*.6,-l-2,1.8,g,-.06,0,s*.05);return g});
 box(4.6,4.6,2.4,GOLD,0,70,-13,b0,0,0,Math.PI/4);box(2.4,2.4,3,WHITE,0,70,-13.4,b0,0,0,Math.PI/4,SKY);eyesOf(K,b,'#b58cff');
 // 断开的日轮：三段金弧加四道光芒，悬在脑后慢慢转
 const h=P.halo=new G;h.position.set(0,72,17);h.rotation.x=.25;b0.add(h);for(let i=0;i<14;i++){if(i%5===4)continue;const a=i*TAU/14,g=new G;g.rotation.z=a;h.add(g);box(11.4,3.6,2.4,GOLD,0,26,0,g,0,0,0,'#c9973a');box(10,1.4,2.8,PALEGOLD,0,23,0,g,0,0,0,GOLD);if(i%5===2||i%5===0)box(3,8,2,WHITE,0,32.500,0,g,0,0,0,SKY)}
 // 掌心的白光：施法时亮起来
 P.palm=[0,1].map(i=>{const g=hand(K,b,i);return box(5,5,5,WHITE,0,-3,0,g,.6,.7,.3,SKY)});P.w=[];P.scale=1.05}};
function pose(H,P,p,S,I,U){const[L,R]=P.b.arms,body=P.b.body,an=S.anim,T=an?I-an.at:99,run=U.moving||U.dest?1:0;let lift=1.8*Math.sin(I*1.9)+2.4,flare=.06+.04*Math.sin(I*2.1),spin=I*.28,wide=1,palm=.55+.12*Math.sin(I*5);
 if(S.rite){// 悬空张臂，日轮越转越快、越张越大
  const q=c01((I-S.rite.start)/.35),w=c01((I-S.rite.start)/2);lift+=15*eo(q);const j=.05*Math.sin(I*9);L.rotation.set(1.5+j,0,-1.15*q);R.rotation.set(1.5-j,0,1.15*q);body.rotation.x=.12*q;flare=.5*q+.08*Math.sin(I*8);spin=I*.28+(I-S.rite.start)*(I-S.rite.start)*1.4;wide=1+.35*w;palm=1.6}
 else if(an&&T<an.dur){const q=T/an.dur;
  if(an.kind==='push'){const u=bell(Math.min(1,q*1.15));R.rotation.set(.7+.95*u,0,-.06*u);L.rotation.set(.45+.35*u,0,-.45*u);body.rotation.x=-.13*u;palm=1.9*u+.5;flare+=.18*u}
  else if(an.kind==='open'){const u=1-eo((q-.55)/.45);L.rotation.set(1.45*u+.3,0,-.95*u*eo(q*4));R.rotation.set(1.45*u+.3,0,.95*u*eo(q*4));body.rotation.x=.06*u;palm=1.7*u+.4;flare+=.3*u}
  else if(an.kind==='raise'){const u=q<.7?eo(q/.35):1-eo((q-.7)/.3);R.rotation.set(.6+2.2*u,0,.2);L.rotation.set(.5+.4*u,0,-.35);lift+=5*u;palm=1.6*u+.5;flare+=.2*u}
  else if(an.kind==='seize'){const u=q<.22?eo(q/.22):1-eo((q-.45)/.55);R.rotation.set(1.62*u+.4,0,-.1);L.rotation.set(-.3*u+.3,0,-.4*u);body.rotation.x=-.34*u;lift-=2*u;palm=2.2*u+.4;flare+=.35*u;wide=1.3-.3*q}}
 else if(U.castWindup>0){const u=U.pendingCast?.i===3?1:.6;R.rotation.set(1+.9*u,0,.35*u);L.rotation.set(1+.7*u,0,-.35*u);palm=1.2;flare+=.12}
 if(S.rift&&!S.rite&&!(an&&T<an.dur)){L.rotation.set(1.2,0,-.35)}
 body.position.y+=lift-p.dy*.4;if(run&&!S.rite){body.rotation.x-=.1;flare+=.22}
 P.halo.rotation.z=spin;P.halo.scale.setScalar(wide);P.robe.forEach((g,i)=>{g.rotation.x=-flare-(run?.16:0)+.05*Math.sin(I*2.6+i*1.3)});P.cuffs.forEach((g,i)=>{g.rotation.y=(i?1:-1)*I*1.2;g.position.y=-25+.8*Math.sin(I*2+i)});
 P.palm.forEach(o=>{o.scale.setScalar(Math.max(.05,palm));o.rotation.y=I*2});P.core.scale.setScalar(1+.12*Math.sin(I*3)+(S.rift?.35:0)+(S.rite?.5:0));P.cape.forEach((g,i)=>{if(S.rite)g.rotation.x=-.55-.12*Math.sin(I*6+i)})}
const glow=(H,S,I)=>S.rite?1.3:S.rift?.9:S.anim&&I-S.anim.at<.35?.9:.4;

const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const lin=(ctx,x,y,x1,y1,...stops)=>{const g=ctx.createLinearGradient?.(x,y,x1,y1);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
const rad=(ctx,r0,r,...stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
// 紫焰：两道绕着芯子拧的火舌
const violet=(ctx,r,T,a=1)=>{for(const s of[-1,1]){ctx.strokeStyle=rgba(s>0?SOUL:PLUM,.85*a);ctx.lineWidth=r*.75;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(r*.4,0);ctx.quadraticCurveTo(-r*1.2,s*r*(1.1+.4*Math.sin(T*26)),-r*3.4,s*r*.5*Math.sin(T*19+s));ctx.stroke()}circle(ctx,0,0,r*.72,rgba('#f0e4ff',a),rgba(SOUL,a),2.4)};
const time=()=>(performance.now?.()||0)/1000;
const shot={
 'orochi-mote'(ctx,p,s){streak(ctx,44,SKY,7,s);poly(ctx,[[15,0],[0,-6.500],[-11,0],[0,6.500]],WHITE,SKY,2);circle(ctx,1,0,3,'#fffbe8')},
 // 祓：竖着推进的一道白光幕，三道依次变亮
 harae(ctx,p){const r=(p.radius||17)*1.05,n=(p.n||0),L=74+n*8;ctx.fillStyle=lin(ctx,-L,0,16,0,[0,rgba(SKY,0)],[.65,rgba(SKY,.34)],[1,'rgba(255,255,255,.95)'])||rgba(LIGHT,.6);ctx.beginPath();ctx.moveTo(-L,-r*.35);ctx.quadraticCurveTo(0,-r*1.25,20,0);ctx.quadraticCurveTo(0,r*1.25,-L,r*.35);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(-14,-r*1.1);ctx.quadraticCurveTo(26,0,-14,r*1.1);ctx.stroke();ctx.strokeStyle=rgba(GOLD,.85);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-26,-r*.95);ctx.quadraticCurveTo(10,0,-26,r*.95);ctx.stroke()},
 violet(ctx,p){violet(ctx,(p.radius||25)*.5,time()+(p.n||0))}
};
const shards=(ctx,n,r0,r1,k,size,c,edge,seed=0)=>{for(let j=0;j<n;j++){const a=j*TAU/n+seed+(j%3)*.2,r=mix(r0,r1,eo(k*1.5))*(.7+.3*((j*5%7)/7));ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r);ctx.rotate(a+k*4);poly(ctx,[[size,0],[-size*.5,-size*.45],[-size*.3,size*.5]],c,edge,1.4);ctx.restore()}};
const fx={
 shatter(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,18+46*eo(k*1.7),rgba(PLUM,.35*(1-k)),rgba(SOUL,.95),6*(1-k)+1);shards(ctx,9,10,78,k,15*(1-k*.4),SOUL,'#f0e4ff');ctx.strokeStyle='#f6eeff';ctx.lineWidth=3*(1-k)+.5;for(let j=0;j<4;j++){const a=j*TAU/4+.6;zig(ctx,0,0,Math.cos(a)*60*eo(k*2),Math.sin(a)*60*eo(k*2),4,9,j+1)}},
 riftburst(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const r=f.r*(.35+.65*eo(k*2.4)),h=f.arc/2;ctx.beginPath();ctx.moveTo(10,0);ctx.arc(0,0,r,-h,h);ctx.closePath();ctx.fillStyle=rad(ctx,16,r,[0,rgba(LIGHT,.05)],[.7,rgba(SKY,.35)],[1,'rgba(255,255,255,.85)'])||rgba(SKY,.3);ctx.fill();for(const[q,w,c]of[[1,6,WHITE],[.82,3,rgba(GOLD,.9)],[.6,3,rgba(SKY,.8)]]){ctx.strokeStyle=c;ctx.lineWidth=w*(1-k)+.6;ctx.beginPath();ctx.arc(0,0,r*q,-h*q,h*q);ctx.stroke()}},
 swallow(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,30*(1-eo(k*1.4))+3,rgba(PLUM,.7),SOUL,3);for(let j=0;j<8;j++){const a=j*TAU/8+k*3,r=44*(1-k);line(ctx,Math.cos(a)*r,Math.sin(a)*r,Math.cos(a+.3)*r*.55,Math.sin(a+.3)*r*.55,'#dcc6ff',2.600)}},
 scorch(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,14+30*eo(k*1.6),rgba(SOUL,.3*(1-k)),'#e2d0ff',4*(1-k)+.5);shards(ctx,6,8,46,k,9,PLUM,SOUL,.4)},
 // 光柱升起：地面炸开一圈，柱身由 zone 画
 pillar(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,f.r*eo(k*2.2),rgba(LIGHT,.4*(1-k)),WHITE,8*(1-k)+1);for(let j=0;j<10;j++){const a=j*TAU/10,r=f.r*(.3+.7*eo(k*1.5));line(ctx,Math.cos(a)*r,Math.sin(a)*r*.8,Math.cos(a)*r,Math.sin(a)*r*.8-70*bell(k*.9)-8,j%2?PALEGOLD:WHITE,4*(1-k)+.6)}},
 ring(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const r=f.r*eo(k*2);circle(ctx,0,0,r,rad(ctx,r*.5,Math.max(1,r),[0,rgba(SKY,0)],[1,rgba(LIGHT,.5)])||rgba(SKY,.2),WHITE,7*(1-k)+1);circle(ctx,0,0,r*.72,null,rgba(GOLD,.9),3*(1-k)+.5);circle(ctx,0,0,f.r,null,rgba(LIGHT,.5*(1-k)),2)},
 dawn(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=(1-k)*.9;circle(ctx,0,0,f.r*(1.04-.04*k),rgba(WHITE,.18*(1-k)),null);for(let j=0;j<16;j++){const a=j*TAU/16+.1,r0=f.r*(1-eo(k*1.3)*.85);line(ctx,Math.cos(a)*r0,Math.sin(a)*r0,Math.cos(a)*(r0+90*(1-k)),Math.sin(a)*(r0+90*(1-k)),j%2?PALEGOLD:WHITE,5*(1-k)+.5)}},
 // 混：满场落下的白光，位置由波次决定
 marokare(ctx,f,k,c,u){ctx.translate(f.x,f.y);const out=1-k;ctx.globalAlpha=out;circle(ctx,0,0,f.r,rgba(WHITE,.16*(1-k)*(1-k)),null);for(let j=0;j<18;j++){const a=j*2.39996+f.n*1.7,r=f.r*Math.sqrt((j+.6)/18)*.97,x=Math.cos(a)*r,y=Math.sin(a)*r,d=c01(k*1.6-(j%6)*.05);if(d<=0)continue;const h=230*(1-d*.5),w=15*(1-d)+2;ctx.fillStyle=lin(ctx,x,y-h,x,y,[0,rgba(SKY,0)],[1,'rgba(255,255,255,.92)'])||WHITE;ctx.beginPath();ctx.moveTo(x-w*.25,y-h);ctx.lineTo(x+w*.25,y-h);ctx.lineTo(x+w,y);ctx.lineTo(x-w,y);ctx.closePath();ctx.fill();ctx.strokeStyle=rgba(j%3?LIGHT:GOLD,.9);ctx.lineWidth=2.6*(1-d)+.4;ctx.beginPath();ctx.ellipse(x,y,30*eo(d*1.5),17*eo(d*1.5),0,0,TAU);ctx.stroke()}},
 omiwa(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const r=f.r*(1-.75*eo(k*1.6));circle(ctx,0,0,f.r,rgba(PLUM,.22*(1-k)),rgba(SOUL,.9),6*(1-k)+1);circle(ctx,0,0,r,null,'#f0e4ff',9*(1-k)+1);for(let j=0;j<12;j++){const a=j*TAU/12+k*1.2;line(ctx,Math.cos(a)*r,Math.sin(a)*r,Math.cos(a-.22)*r*.6,Math.sin(a-.22)*r*.6,j%2?SOUL:WHITE,6*(1-k)+.5)}},
 // 掏魂：一缕紫魂从目标身上被扯到掌心
 soulout(ctx,f,k){const q=eo(k*1.5),x=mix(f.x0,f.x,q),y=mix(f.y0,f.y,q)-34*bell(q);ctx.globalAlpha=1-k*.8;ctx.strokeStyle=rgba(SOUL,.75);ctx.lineCap='round';for(const s of[-1,1]){ctx.lineWidth=(6+3*(f.n||0))*(1-k)+1;ctx.beginPath();ctx.moveTo(f.x0,f.y0);ctx.quadraticCurveTo((f.x0+x)/2+s*18*Math.sin(k*9),(f.y0+y)/2-20,x,y);ctx.stroke()}circle(ctx,x,y,(15+4*(f.n||0))*(1-k*.6),rgba(SOUL,.85),'#f6eeff',3);circle(ctx,x-3,y-3,6*(1-k*.6),'#ffffff');if(k>.6){ctx.save();ctx.translate(f.x,f.y-20);shards(ctx,7,6,44,(k-.6)/.4,9,'#e2d0ff',SOUL);ctx.restore()}},
 ritebreak(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;shards(ctx,10,18,90,k,13,GOLD,PALEGOLD);circle(ctx,0,0,40+40*k,null,rgba(LIGHT,.8),4*(1-k)+.5)}
};
const zone={pillar(ctx,z,T,c,ally){if(z.done)return;const edge=ally?LIGHT:'#ff7a72';ctx.translate(z.x,z.y);
 if(!z.up&&T<z.at){const k=c01((T-z.start)/(z.at-z.start));circle(ctx,0,0,z.r,rgba(edge,.1+.12*k),rgba(edge,.95),3);circle(ctx,0,0,z.r*k,rgba(WHITE,.12),rgba(WHITE,.9),3);ctx.save();ctx.rotate(T*1.6);for(let j=0;j<4;j++){ctx.rotate(TAU/4);poly(ctx,[[z.r*.92,0],[z.r*.66,-9],[z.r*.5,0],[z.r*.66,9]],rgba(GOLD,.85*k+.1))}ctx.restore();line(ctx,0,0,0,-120*k,rgba(WHITE,.7*k),5*k+.5);return}
 const age=T-z.at,left=z.until-T;if(left<=0)return;const out=Math.min(1,left/.3),up=eo(age/.16),burst=1-c01(age/.45),w=z.r*(.34+.5*burst),h=(190+50*burst)*up,dim=z.rung?.55:1;ctx.globalAlpha=out;
 ctx.setLineDash?.([9,9]);circle(ctx,0,0,z.r*.55,rgba(LIGHT,.12*dim),rgba(edge,.75*dim),2.2);ctx.setLineDash?.([]);
 const g=lin(ctx,0,-h,0,6,[0,rgba(SKY,0)],[.45,rgba(LIGHT,.34*dim)],[1,`rgba(255,255,255,${.82*dim})`]);ctx.fillStyle=g||rgba(LIGHT,.5*dim);ctx.beginPath();ctx.moveTo(-w*.72,-h);ctx.lineTo(w*.72,-h);ctx.lineTo(w,0);ctx.ellipse(0,0,w,w*.42,0,0,Math.PI);ctx.closePath();ctx.fill();
 ctx.strokeStyle=rgba(GOLD,.8*dim);ctx.lineWidth=2.4;for(let j=0;j<3;j++){const y=-((T*70+j*62)%Math.max(1,h)),q=1-Math.abs(y)/Math.max(1,h);ctx.globalAlpha=out*q;ctx.beginPath();ctx.ellipse(0,y,w*(.8+.2*q),w*.32,0,0,TAU);ctx.stroke()}ctx.globalAlpha=out;ctx.strokeStyle=rgba(WHITE,.9*dim);ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(0,0,w,w*.42,0,0,TAU);ctx.stroke()}};
function over(ctx,u,s,T,{seen,ally}){if(!seen)return;const p=GAME_CONFIG.heroParams.orochi;
 // 裂隙：身前一道竖直的紫色裂口，两端收尖；吞到东西时鼓一下
 if(s.rift&&s.rift.until>T){const g=s.rift,w=p.W,q=eo((T-g.start)/.16),out=Math.min(1,(g.until-T)/.2),fed=c01(1-(T-(g.fed??-9))/.25),H=w.half_width*q;ctx.save();ctx.translate(u.x,u.y);ctx.rotate(g.a);ctx.translate(w.offset,0);ctx.globalAlpha=out;const b=11+8*fed+2.4*Math.sin(T*17);ctx.beginPath();ctx.moveTo(0,-H);ctx.quadraticCurveTo(b*1.7,0,0,H);ctx.quadraticCurveTo(-b,0,0,-H);ctx.closePath();ctx.fillStyle='rgba(24,12,52,.92)';ctx.fill();ctx.strokeStyle=ally?SOUL:'#ff6a8a';ctx.lineWidth=4+3*fed;ctx.stroke();ctx.strokeStyle='#f0e4ff';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(2,-H*.9);ctx.quadraticCurveTo(b*1.2,0,2,H*.9);ctx.stroke();for(let j=0;j<6;j++){const y=H*(((j*.37+T*.9)%1)*2-1),l=16+10*((j*3)%4)/4;line(ctx,b*.5+l,y,b*.5+l*.35,y*.9,rgba(LIGHT,.75),2.4)}
  // 还剩几次反击
  for(let j=0;j<w.bolts;j++)circle(ctx,-12,(j-(w.bolts-1)/2)*15,4.200,j<w.bolts-g.shots?SOUL:'rgba(40,28,70,.8)','#f0e4ff',1.4);ctx.restore()}
 if(s.rite){const g=s.rite,r=p.R,k=c01((T-g.start)/r.duration),c=ally?LIGHT:'#ff8078';ctx.save();ctx.translate(u.x,u.y);ctx.setLineDash?.([20,14]);ctx.lineDashOffset=T*60;circle(ctx,0,0,r.radius,rgba(WHITE,.05+.03*Math.sin(T*18)),rgba(c,.75),4);ctx.setLineDash?.([]);
  // 向内收拢的光丝：看得出在往里拽
  for(let j=0;j<20;j++){const a=j*TAU/20+(j%3)*.1,q=1-((T*.75+j*.137)%1),x=r.radius*q;if(x<70)continue;line(ctx,Math.cos(a)*x,Math.sin(a)*x,Math.cos(a)*(x+46*q),Math.sin(a)*(x+46*q),rgba(j%4?LIGHT:GOLD,.65*(1-q)+.15),3)}
  circle(ctx,0,0,r.grip,rgba(PLUM,.1+.14*k),rgba(SOUL,.9),4);ctx.strokeStyle='#f0e4ff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,r.grip,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.restore()}}
// 目标头顶的裂魂：两道时外圈亮起，提示下一下就碎
function marks(ctx,t,T,viewer,m){if(t.type!=='hero')return;const H=m.v22?.HERO?.orochi;if(!H||!m.v22.state)return;for(const u of H.wielders?.()||[]){const n=H.marks(u,t);if(!n)continue;const max=GAME_CONFIG.heroParams.orochi.P.max,left=c01((u.v22State.marks[t.id].until-T)/1),R=(t.radius||22)+13;ctx.save();ctx.translate(t.x,t.y);ctx.globalAlpha=.45+.55*left;if(n===max-1)circle(ctx,0,0,R,null,rgba(SOUL,.5+.35*Math.sin(T*9)),3);for(let j=0;j<max;j++){const a=-Math.PI/2+(j-(max-1)/2)*.62+Math.PI;ctx.save();ctx.translate(Math.cos(a)*R,Math.sin(a)*R);ctx.rotate(a);poly(ctx,[[7,0],[0,-5],[-7,0],[0,5]],j<n?SOUL:'rgba(30,20,56,.75)',j<n?'#f6eeff':'rgba(200,180,255,.6)',1.6);ctx.restore()}ctx.restore();return}}
return{portrait,style,build,shot,basic:{orochi:'orochi-mote'},fx,zone,over,marks,glow,pose,acting:()=>null,hidden:()=>false}});
})();
