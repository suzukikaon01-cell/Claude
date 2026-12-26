/* 斩仇、安燃的外观：选人头像、3D 模型、弹道和特效。造型是本作自己的设计，全部自绘，不使用原作的角色形象、图片和标志。
 * 斩仇：青灰长衣、铜色短发、单边青铜肩甲、半边黄铜目镜，一把琥珀刃口的锻钢重剑。
 * 安燃：靛青舞衣、齐颈黑发、纸灯笼发簪、铜腕铃，两把燃着灯火的格纹扇。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手，武器沿手臂方向（-y）伸出。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyes,mouth,eyesOf,hand,skirt,streak,poly,bell,mix,c01,eo,TAU,rgba,circle})=>{
const AMBER='#ffab45',PALE='#ffe9c4',SLATE='#2f4a55',NIGHT='#1c2b33',BRONZE='#b0743a',BRASS='#e0b45a',STEEL='#aab6bf',COPPER='#c4622f';
const FLAME='#ffb347',EMBER='#ff7a3a',INDIGO='#27407a',TEAL='#2f8f94',INK='#1d1a26',PAPER='#ffe6b0',GOLD='#f2c35a';
const portrait={
vendetta:wrap('vd','#6e4318','#0c0906',`<path d="M150 6L176 30 92 214 66 214Z" fill="#8b98a2"/><path d="M150 6L163 18 79 214 66 214Z" fill="#c3ced6"/><path d="M176 30L182 36 100 214 92 214Z" fill="#ffab45"/><path d="M14 220L34 168 76 140H124L166 168 186 220Z" fill="#2f4a55"/><path d="M76 140L100 188 124 140 136 150 116 220H84L64 150Z" fill="#1c2b33"/><path d="M92 176L100 188 108 176 104 220H96Z" fill="#e0b45a"/><path d="M118 146Q160 134 182 172Q176 196 152 198Q126 188 118 146Z" fill="#b0743a"/><path d="M126 152Q154 146 172 172M124 164Q148 162 162 186" stroke="#e0b45a" stroke-width="4" fill="none"/><path d="M34 168L58 152 66 178 44 204Z" fill="#3f6070"/>${face('#d9a27c')}<path d="M64 104Q54 46 92 40Q126 30 140 58Q148 84 136 106Q136 82 122 68Q98 82 78 70Q68 84 64 104Z" fill="#c4622f"/><path d="M92 40Q126 30 140 58Q124 50 108 60Q96 50 92 40Z" fill="#e07c40"/><path d="M64 104Q58 78 74 62L80 74Q70 86 70 108Z" fill="#9c4820"/>${eyes('#c98a2e',4)}<path d="M100 84L136 80 138 104 118 110 102 102Z" fill="#7a5a2a"/><path d="M104 88L132 85 133 100 118 105 106 99Z" fill="#ffc873"/><path d="M108 92L128 90" stroke="#fff3d8" stroke-width="3"/><path d="M136 80L144 70M138 104L146 112" stroke="#e0b45a" stroke-width="4"/>${mouth('#8a4436')}<path d="M76 104L88 110" stroke="#a8654a" stroke-width="2.6"/>`),
anran:wrap('an','#7a4a16','#080a14',`<path d="M16 150Q-2 96 30 62L72 146ZM184 150Q202 96 170 62L128 146Z" fill="#f2c35a"/><path d="M22 142Q10 104 34 76L66 142ZM178 142Q190 104 166 76L134 142Z" fill="#ff9a45"/><path d="M30 62L72 146M20 92L72 146M16 122L72 146M170 62L128 146M180 92L128 146M184 122L128 146" stroke="#7a4a16" stroke-width="3"/><path d="M18 220L40 170 80 144H120L160 170 182 220Z" fill="#27407a"/><path d="M80 144L112 220H78L54 162ZM120 144L104 176 112 192 146 162Z" fill="#2f8f94"/><path d="M80 144L100 178 120 144 112 140H88Z" fill="#ffe6b0"/><path d="M60 196Q100 184 140 196V208Q100 196 60 208Z" fill="#c4622f"/>${face('#f0ceb0')}<path d="M60 130Q50 44 100 38Q150 44 140 130L126 128Q132 88 122 72Q100 80 78 72Q68 88 74 128Z" fill="#1d1a26"/><path d="M78 72Q100 80 122 72Q126 80 127 90Q100 80 73 90Q74 80 78 72Z" fill="#2b2738"/>${eyes('#2f8f94',1)}${mouth('#c0504a')}<circle cx="80" cy="110" r="5" fill="#f09a80" opacity=".5"/><circle cx="120" cy="110" r="5" fill="#f09a80" opacity=".5"/><path d="M118 50L158 30" stroke="#b0743a" stroke-width="4"/><path d="M150 34Q172 36 170 56Q166 72 150 70Q138 64 140 48Q142 36 150 34Z" fill="#ff9a45"/><path d="M147 38Q143 52 148 68M158 36Q162 52 156 70" stroke="#ffe6b0" stroke-width="2.6" fill="none"/><path d="M153 70V86M149 86H157" stroke="#c4622f" stroke-width="4"/>`)
};
const style={vendetta:'single',anran:'dual'};
const build={
vendetta(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',SLATE);K.recolor(b0,'e3c983',COPPER);
 for(const a of b.arms){box(9.6,13,9.6,SLATE,0,-5,0,a);box(10,9,10,NIGHT,0,-16,0,a);box(10.6,2.4,10.6,BRASS,0,-11.6,0,a)}
 box(25,22,17.6,SLATE,0,42,0,b0);box(12,21,2,NIGHT,0,42,-9.2,b0);box(3,21,2.4,BRASS,0,42,-9.6,b0);box(27,4.6,20,NIGHT,0,30,0,b0);box(7,5.4,3,BRASS,0,30,-10,b0);box(22,7,20,NIGHT,0,53,1,b0);
 // 长衣下摆：前面开衩，后面两片随步子摆动
 for(const s of[-1,1]){box(10,16,13,NIGHT,s*6.2,20,0,b0);box(10.6,8,14,'#4a3524',s*6.2,3,-1,b0);box(8,17,3,SLATE,s*9.6,20,-8,b0,0,s*.5,0);box(3.5,18,15,'#3f6070',s*12.6,20,0,b0,0,0,s*.08)}
 P.cape=[-1,1].map(s=>{const g=new G;g.position.set(s*6,30,9);b0.add(g);box(11,30,2.4,s>0?'#3f6070':SLATE,0,-14,2,g,-.12,0,s*.04);box(11,2.4,2.8,BRASS,0,-28,3.6,g,-.12,0,s*.04);return g});
 // 右肩的青铜肩甲：三层错开的甲片
 for(let i=0;i<3;i++)box(17-2*i,5.4,18-2*i,i%2?BRASS:BRONZE,17+i*2.4,59-i*4.6,0,b0,0,0,-.34);box(5,11,5,BRONZE,24,63,0,b0,0,0,-.5);box(9,5,14,'#3f6070',-16,56,0,b0,0,0,.24);
 // 铜色短发向后梳、半边目镜
 box(24,7,23,COPPER,0,72,1,b0);box(23,10,6,'#9c4820',0,64,10.4,b0);box(17,5,7,'#e07c40',3,76,-5,b0,.12,0,-.14);for(const s of[-1,1])box(3.4,12,14,'#9c4820',s*11.6,65,2,b0);box(8,4,3,COPPER,-7,69,-11,b0,0,0,.25);
 eyesOf(K,b,'#c98a2e');box(11,6.6,3,'#7a5a2a',5.6,63,-12,b0);box(8,4,1.4,'#ffc873',5.6,63,-13.6,b0,0,0,0,AMBER);box(2,2.4,20,BRASS,11.8,63,-2,b0);
 // 重剑：宽钢剑身，一侧琥珀刃口
 const w=hand(K,b,1);box(3.4,17,3.4,'#4a3524',0,3,0,w);box(6,5,6,BRASS,0,13,0,w);box(19,4.4,6,BRONZE,0,-6.4,0,w);box(6,6,7,AMBER,0,-6.4,0,w,0,0,Math.PI/4,'#c4622f');
 const B=new G;B.position.y=-8;w.add(B);box(10.5,50,2.6,STEEL,-1,-26,0,B);box(3,46,3.2,'#d8e2ea',-1,-25,0,B);P.edge=box(2.8,52,3.4,AMBER,5.4,-27,0,B,0,0,0,EMBER);box(7.4,11,2.6,STEEL,-.4,-54,0,B,0,0,0);box(7.2,7.2,2.5,'#d8e2ea',.8,-58.6,0,B,0,0,Math.PI/4);P.blade=B;P.w=[hand(K,b,0),w]},
anran(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',INDIGO);K.recolor(b0,'e3c983',INK);
 P.bells=[];for(const a of b.arms){box(9.4,12,9.4,INDIGO,0,-5,0,a);const g=new G;g.position.set(0,-11,0);a.add(g);box(15,13,13,TEAL,0,-5,3,g);box(15.6,2.4,13.6,GOLD,0,-11,3,g);P.bells.push(g);box(9.4,3,9.4,BRONZE,0,-19,0,a);box(3,3,3,BRASS,4,-21,0,a,0,0,0,EMBER)}
 box(23,21,16.6,INDIGO,0,42,0,b0);box(9,21,2,TEAL,-4,42,-8.8,b0,0,0,-.34);box(9,14,2,TEAL,5,46,-8.8,b0,0,0,.4);box(15,5,17.6,PAPER,0,53,0,b0);box(24.6,7,18,'#c4622f',0,31,0,b0);box(25,2,18.6,GOLD,0,31,0,b0);box(8,8,3,'#c4622f',0,32,9.8,b0);
 skirt(K,b,8,INDIGO,TEAL,19,19,12);for(const s of[-1,1]){box(8,16,9,INK,s*5.4,12,0,b0);box(8.6,5,11,'#c4622f',s*5.4,1.6,-1.4,b0)}
 P.ribbons=[-1,1].map(s=>{const g=new G;g.position.set(s*4,31,11);b0.add(g);box(5,28,1.4,s>0?'#ff9a45':PAPER,0,-13,2,g,-.22,0,s*.12,s>0?EMBER:undefined);return g});
 // 齐颈短发、灯笼发簪
 box(24,8,23,INK,0,71,1,b0);box(24,19,8,INK,0,60,9,b0);for(const s of[-1,1])box(4,19,15,INK,s*11.4,60,1,b0);box(21,5,3,'#2b2738',0,68.5,-11,b0);eyesOf(K,b,'#5fd0c8');box(5,1.6,1.4,'#c0504a',0,55,-11.4,b0);
 box(20,1.8,1.8,BRONZE,10,75,5,b0,0,.2,.32);P.lamp=new G;P.lamp.position.set(19,77,4);b0.add(P.lamp);box(8,9,8,'#ff9a45',0,-6,0,P.lamp,0,0,0,EMBER);box(5,2,5,BRONZE,0,-.6,0,P.lamp);box(5,2,5,BRONZE,0,-11.4,0,P.lamp);box(1.6,6,1.6,'#c4622f',0,-15,0,P.lamp);
 // 两把格纹扇：七根扇骨，外缘一圈灯火
 P.w=[0,1].map(i=>{const g=hand(K,b,i),f=new G;f.position.y=-1;g.add(f);for(let k=-3;k<=3;k++){const a=k*.3,r=new G;r.rotation.z=a;f.add(r);box(1.8,24,1.6,BRONZE,0,-12,0,r);box(6.4,8,1.2,k%2?PAPER:GOLD,0,-15,0,r);box(7.4,4.4,1.8,'#ffcf7a',0,-23,0,r,0,0,0,EMBER)}box(4,4,4,BRASS,0,0,0,f);(P.fans??=[])[i]=f;return g})}
};
// 斩仇：横斩转身平挥，竖直劈斩双手过顶
function vendettaPose(P,p,S,I,U){const[L,R]=P.b.arms,W=P.w[1],body=P.b.body,sw=S.swing,t=sw?I-sw.start:99,base=body.rotation.y-p.yaw;let hold=true,ra=.5,la=.35,rz=.15,lz=-.15,wr=1.5,wz=0,yaw=0,lean=0,dy=0,dz=0,grow=1;
 const run=U.moving||U.dest?1:0,step=Math.sin(I*9)*.35*run;
 const slam=(k,q)=>{ra=mix(.6,2.95,k)-2.25*q;la=mix(.4,2.8,k)-2.05*q;rz=.05;lz=-.28;wr=mix(1.2,.5,k)-.35*q;lean=.16*k-.62*q;dz=-7*q;dy=4*k-9*q;grow=1+.12*k};
 if(S.big){const k=c01((I-S.big.start)/.35),n=Math.min(2,Math.max(0,Math.floor(I-S.big.start-.38)));slam(k,0);dy=2*k+Math.sin(I*40)*.5*n;grow=1+.22*n+.05*Math.sin(I*22)}
 else if(S.anim?.kind==='slam'&&I-S.anim.at<S.anim.dur){const q=(I-S.anim.at)/S.anim.dur;slam(1,eo(q/.22)*(1-.55*c01((q-.7)/.3)));grow=1.5-.5*q}
 else if(S.guard?.slash){const g=S.guard.slash,k=c01((I-g.start)/(g.at-g.start)),q=c01((I-g.at)/.16),back=1-c01((I-g.at-.2)/.3);ra=mix(1.1,1.5,k);la=1.1;rz=.1;wr=mix(1.4,.12,k);yaw=(-1.35*eo(k)+2.6*eo(q))*back;lean=-.12*bell(q)}
 else if(S.guard){const k=c01((I-S.guard.start)/.14),hit=c01(1-(I-(S.energyAt??-9))/.15);ra=mix(.5,1.2,k);la=mix(.35,1.35,k);rz=-.32*k;lz=.42*k;wr=mix(1.5,1.72,k);wz=.72*k;lean=-.07+.07*hit;dy=-3*k;dz=3*hit}
 else if(S.anim?.kind==='whirl'&&I-S.anim.at<S.anim.dur){const q=(I-S.anim.at)/S.anim.dur;yaw=-TAU*eo(q);ra=1.5;la=1.2;rz=.35;lz=-.9;wr=.08;dy=-5*bell(q)}
 else if(S.whirl){ra=-.6;la=.9;rz=.2;wr=.3;lean=-.5;dy=-5}
 else if(S.throw||S.soar){ra=S.throw?1.6:2.5;la=S.throw?.6:-.5;wr=.2;lean=-.45;dy=S.soar?34:4;grow=S.soar&&I>S.soar.until-.07?1:.01}// 剑插在落点，飞到跟前才拔起来
 else if(sw&&t<sw.wind+.34){const k=c01(t/sw.wind),q=t>sw.wind?c01((t-sw.wind)/.13):0,back=1-c01((t-sw.wind-.13)/.21);if(sw.n===2){slam(eo(k),eo(q)*back);if(S.plungeEnd>I||S.air)dy+=26*(1-q)}else{const s=sw.n?-1:1;ra=mix(1.1,1.5,k);la=mix(.8,1.25,k);rz=.1+.2*(1-k);wr=mix(.8,.1,k);yaw=s*(-1.15*eo(k)+2.35*eo(q))*back;lean=-.2*bell(q);dy=-3*bell(q);dz=-5*bell(q)}}
 else{hold=false;ra+=.04*Math.sin(I*2.2)-step*.3;la+=step;if(U.castWindup>0){ra=2;lean=.08}}
 R.rotation.set(ra,0,rz);L.rotation.set(la,0,lz);W.rotation.set(wr,0,wz);body.rotation.y=base+yaw;body.rotation.x=lean;body.position.y+=dy-p.dy;body.position.z=dz;P.blade.scale.set(grow>1.3?1.25:1,grow,1);
 (P.cape||[]).forEach((g,i)=>{if(hold)g.rotation.x-=.25+.3*Math.abs(Math.sin(yaw))+(S.soar||S.whirl?.7:0)})}
function anranPose(P,p,S,I,U){const[L,R]=P.b.arms,body=P.b.body,an=S.anim,T=an?I-an.at:99,open=x=>P.fans.forEach(f=>f.children.forEach((r,k)=>{if(k<7)r.rotation.z=(k-3)*.3*x}));let wide=S.reloadUntil>I?.25:1;
 if(S.asc){const k=c01((I-S.asc.start)/1);body.position.y+=103*eo(k)+3*Math.sin(I*5);L.rotation.set(.6+1.9*k,0,-.75*k);R.rotation.set(.6+1.9*k,0,.75*k);P.w.forEach(w=>w.rotation.x=0);body.rotation.x=.06}
 else if(S.dive){body.position.y+=34;body.rotation.x=-.95;L.rotation.set(-.7,0,-.5);R.rotation.set(-.7,0,.5)}
 else if(S.rush){body.rotation.x=-.62;body.position.y+=6+2*Math.sin(I*24);L.rotation.set(-.8,0,-.55);R.rotation.set(-.8,0,.55);wide=1.1}
 else if(S.dance){body.rotation.y-=(I-S.dance.start)*13;body.position.y+=14+5*Math.sin(I*11);const w=1.35+.35*Math.sin(I*13);L.rotation.set(w,0,-.9);R.rotation.set(2.7-w,0,.9);P.w.forEach(x=>x.rotation.x=.1);wide=1.15}
 else if(an?.kind==='fan'&&T<an.dur){const q=T/an.dur,s=(S.fans||0)%2?1:-1,w=eo(q/.45);body.rotation.y+=s*(-.6+1.3*w)*(1-c01((q-.7)/.3));L.rotation.set(1.5,0,-.7+.9*w);R.rotation.set(1.5,0,.7-.9*w);P.w.forEach(x=>x.rotation.x=.25);body.rotation.x=-.14*bell(q);wide=1.2}
 if(P.fw!==wide){P.fw=wide;open(wide)}
 P.lamp.rotation.x=Math.sin(I*3)*.18-(S.rush||S.dive?.9:0);P.lamp.rotation.z=Math.sin(I*2.3)*.14}
const pose=(H,P,p,S,I,U)=>H==='vendetta'?vendettaPose(P,p,S,I,U):anranPose(P,p,S,I,U);
const glow=(H,S,I)=>H==='vendetta'?(S.big?.5+.55*Math.min(3,I-S.big.start):S.guard?.5:.15+.12*(S.stackUntil>I?S.stacks||0:0)):(S.asc||S.dive||S.dance||S.rush?1.2:S.anim&&I-S.anim.at<.35?.9:.45);

const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const lin=(ctx,x,y,x1,y1,...stops)=>{const g=ctx.createLinearGradient?.(x,y,x1,y1);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
const radial=(ctx,r0,r,...stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
// 一簇火苗：尖头朝上，seed 让每簇摆动不同
const flame=(ctx,x,y,h,T,seed,a=1)=>{const s=Math.sin(T*9+seed*2.1)*h*.12;for(const[k,c]of[[1,rgba(EMBER,.75*a)],[.66,rgba(FLAME,.9*a)],[.34,`rgba(255,244,214,${.95*a})`]]){const q=h*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-q*.34,y);ctx.quadraticCurveTo(x-q*.4,y-q*.45,x+s*k,y-q);ctx.quadraticCurveTo(x+q*.42,y-q*.45,x+q*.34,y);ctx.quadraticCurveTo(x,y+q*.2,x-q*.34,y);ctx.fill()}};
// 沿弧线扫过的剑光
const crescent=(ctx,r,cone,k,flip,out)=>{const half=cone/2,go=eo(k*2.4),a1=flip?half-cone*go:-half+cone*go,a0=flip?half:-half,from=Math.min(a0,a1),to=Math.max(a0,a1);ctx.globalAlpha*=out;ctx.beginPath();ctx.arc(0,0,r,from,to);ctx.arc(flip?-4:4,0,r*.52,to,from,true);ctx.closePath();ctx.fillStyle=radial(ctx,r*.5,r,[0,rgba(AMBER,0)],[.7,rgba(AMBER,.45)],[1,'rgba(255,240,210,.9)'])||rgba(AMBER,.5);ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(0,0,r,from,to);ctx.stroke()};
const shot={
 // 剑气：竖着推进的宽月牙
 edge(ctx,p){const r=p.radius||58;ctx.beginPath();ctx.moveTo(-10,-r);ctx.quadraticCurveTo(46,0,-10,r);ctx.quadraticCurveTo(14,0,-10,-r);ctx.closePath();ctx.fillStyle=rgba(AMBER,.75);ctx.fill();ctx.strokeStyle='#fff3da';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-10,-r);ctx.quadraticCurveTo(46,0,-10,r);ctx.stroke();for(const y of[-r*.55,0,r*.55])line(ctx,-46,y*1.04,-8,y,rgba(AMBER,.4),4)},
 // 掷出的重剑：剑尖朝前
 blade(ctx){line(ctx,-120,0,-40,0,rgba(AMBER,.35),16);poly(ctx,[[-34,-9],[34,-9],[52,1],[34,8],[-34,8]],STEEL,'#eef4f8',2);poly(ctx,[[-34,4],[34,4],[50,2],[34,10],[-34,10]],AMBER);poly(ctx,[[-40,-17],[-33,-17],[-33,17],[-40,17]],BRONZE);line(ctx,-58,0,-41,0,'#4a3524',6)},
 'blade-fan'(ctx,p,s){streak(ctx,40,EMBER,6,s);const f=p.side||1;ctx.beginPath();ctx.moveTo(12,0);ctx.quadraticCurveTo(-2,f*15,-16,f*8);ctx.quadraticCurveTo(-4,f*3,12,0);ctx.fillStyle='#ffcf7a';ctx.fill();ctx.strokeStyle='#fff6dc';ctx.lineWidth=2;ctx.stroke()}
};
const fx={
 // 插在落点的重剑，等斩仇飞过来
 planted(ctx,f,k){if(k<f.from)return;ctx.translate(f.x,f.y);const q=Math.min(1,(k-f.from)*14);ctx.beginPath();ctx.ellipse(0,0,24*q,11*q,0,0,TAU);ctx.fillStyle=rgba(AMBER,.28);ctx.fill();ctx.rotate(.16);poly(ctx,[[-6,-4],[6,-4],[6,-52],[-6,-52]],STEEL,'#eef4f8',2);poly(ctx,[[2,-3],[7,-3],[7,-52],[2,-52]],AMBER);poly(ctx,[[-15,-58],[15,-58],[15,-51],[-15,-51]],BRONZE);line(ctx,0,-58,0,-74,'#4a3524',6)},
 // ───── 斩仇 ─────
 saber(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);crescent(ctx,f.r,f.cone,k,f.flip,1-k)},
 heavy(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const L=f.r*(.55+.45*eo(k*4)),w=f.w/2;poly(ctx,[[16,-w*.35],[L*.8,-w],[L+16,0],[L*.8,w],[16,w*.35]],lin(ctx,0,0,L,0,[0,rgba(AMBER,.05)],[.6,rgba(AMBER,.5)],[1,'rgba(255,240,210,.9)'])||rgba(AMBER,.5));line(ctx,20,0,L+8,0,'#ffffff',9*(1-k)+1);for(let j=0;j<7;j++){const x=L*(.35+.1*j),s=j%2?1:-1;line(ctx,x,s*w*.4,x+14,s*(w*.6+40*k),rgba(PALE,.8),3)}},
 cut(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;line(ctx,-f.r,0,f.r,0,AMBER,14*(1-k));line(ctx,-f.r,0,f.r,0,'#fff',5*(1-k))},
 surge(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const L=f.len*c01(k*2.4);poly(ctx,[[0,-10],[L,-30],[L+30,0],[L,30],[0,10]],lin(ctx,0,0,L+1,0,[0,rgba(SLATE,0)],[1,rgba(AMBER,.6)])||rgba(AMBER,.4));for(const y of[-18,0,18])line(ctx,L*.3,y*.7,L*.95,y,'rgba(255,240,214,.7)',2.5)},
 whirl(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const go=eo(k*1.7),a=TAU*go;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,f.r,0,a);ctx.closePath();ctx.fillStyle=radial(ctx,f.core*.4,f.r,[0,rgba(AMBER,0)],[.55,rgba(AMBER,.38)],[1,rgba(AMBER,.12)])||rgba(AMBER,.25);ctx.fill();ctx.strokeStyle='#fff3da';ctx.lineWidth=7*(1-k)+1;ctx.beginPath();ctx.arc(0,0,f.r,Math.max(0,a-1.9),a);ctx.stroke();ctx.strokeStyle=rgba(AMBER,.9);ctx.lineWidth=12*(1-k)+1;ctx.beginPath();ctx.arc(0,0,f.core,Math.max(0,a-2.6),a);ctx.stroke()},
 plunge(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=(1-k)*.8;for(const y of[-22,0,22])line(ctx,10+120*k,y,70+170*k,y*.6,PALE,4*(1-k)+.5)},
 dust(ctx,f,k){ctx.globalAlpha=(1-k)*.6;for(let j=0;j<8;j++){const a=j*TAU/8+.2;circle(ctx,f.x+Math.cos(a)*f.r*(.4+.8*k),f.y+Math.sin(a)*f.r*(.3+.55*k),11*(1-k*.5),'#9a8c78')}},
 guardUp(ctx,f,k,c,u){ctx.globalAlpha=1-k;circle(ctx,u.x,u.y,38+26*k,null,rgba(AMBER,.8),4*(1-k)+1)},
 guardHit(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,6+18*k,rgba(PALE,.5));for(let j=0;j<7;j++){const a=j*TAU/7+f.x;line(ctx,f.x+Math.cos(a)*(8+14*k),f.y+Math.sin(a)*(8+14*k),f.x+Math.cos(a)*(16+30*k),f.y+Math.sin(a)*(16+30*k),'#ffe2a8',2.4)}},
 guardBreak(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a||0);ctx.globalAlpha=1-k;for(let j=0;j<9;j++){const a=(j/8-.5)*1.86,r=52+60*k+(j*31%17);ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r);ctx.rotate(j*1.9+k*5);poly(ctx,[[9,0],[-5,-6],[-6,5]],rgba(AMBER,.85),PALE,1.5);ctx.restore()}},
 charge(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,150*(1-k),null,rgba(AMBER,.8),4)},
 quake(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);const out=k<.25?1:1-(k-.25)/.75,L=f.len*eo(k*5),w=f.w;ctx.globalAlpha=out;poly(ctx,[[0,-w*.35],[L*.12,-w],[L,-w],[L+30,0],[L,w],[L*.12,w],[0,w*.35]],lin(ctx,0,0,L+1,0,[0,rgba(EMBER,.25)],[1,rgba(AMBER,.35)])||rgba(AMBER,.3));poly(ctx,[[0,-14],[L*.9,-52*out-6],[L+46,0],[L*.9,52*out+6],[0,14]],'rgba(255,236,196,.75)');line(ctx,10,0,L+30,0,'#ffffff',16*out+1);// 地面裂纹
  for(let j=0;j<4+f.n*4;j++){const x=L*(.1+.85*((j*.618)%1)),s=j%2?1:-1,r=w*(.45+.55*((j*.37)%1));ctx.strokeStyle='rgba(60,34,16,.85)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,s*10);ctx.lineTo(x+18,s*r*.5);ctx.lineTo(x+6,s*r);ctx.stroke()}for(let j=0;j<8+f.n*5;j++){const x=L*((j*.7548)%1),s=(j%2?1:-1)*(12+w*((j*.57)%1));circle(ctx,x,s-60*bell(k)*((j%3+1)/3),7*(1-k)+1,j%3?'#8a6a48':'#ffcf8a')}},
 // ───── 安燃 ─────
 fan(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);const h=f.cone/2,r=f.r*(.3+.7*eo(k*2.2)),out=1-k;ctx.globalAlpha=out;ctx.beginPath();ctx.moveTo(18,0);ctx.arc(0,0,r,-h,h);ctx.closePath();ctx.fillStyle=radial(ctx,20,r,[0,rgba(EMBER,.1)],[.6,rgba(EMBER,.35)],[1,rgba(FLAME,.75)])||rgba(EMBER,.4);ctx.fill();for(const q of[1,.78,.55]){ctx.strokeStyle=q===1?'#fff0c8':rgba(FLAME,.8);ctx.lineWidth=(q===1?7:4)*out+1;ctx.beginPath();ctx.arc(0,0,r*q,-h*(f.flip?1:.86),h*(f.flip?.86:1));ctx.stroke()}for(let j=0;j<9;j++){const a=(j/8-.5)*f.cone*.95,q=r*(.5+.5*((j*.618)%1));ctx.save();ctx.translate(Math.cos(a)*q,Math.sin(a)*q);ctx.rotate(-f.a);flame(ctx,0,0,26*out+6,k*3,j,.9);ctx.restore()}},
 ignite(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,20+44*eo(k*1.6),rgba(EMBER,.3),'#ffe2a0',5*(1-k)+1);for(let j=0;j<8;j++){const a=j*TAU/8;flame(ctx,f.x+Math.cos(a)*(16+30*k),f.y+Math.sin(a)*(12+22*k),26*(1-k)+5,k*4,j)}},
 trail(ctx,f,k,c,u,FX){f.path??=[];const l=f.path[f.path.length-1];if(u.v22State?.rush&&(!l||Math.hypot(l.x-u.x,l.y-u.y)>18))f.path.push({x:u.x,y:u.y,k});for(let j=0;j<f.path.length;j++){const q=f.path[j],age=c01((k-q.k)/.45);if(age>=1)continue;flame(ctx,q.x+((j*13)%17-8),q.y+((j*7)%13-4),40*(1-age)+8,k*6,j,1-age)}},
 dance(ctx,f,k,c,u){const out=k>.8?1-(k-.8)/.2:1;ctx.globalAlpha=out*.9;circle(ctx,f.x,f.y,f.r,rgba(EMBER,.07),rgba(FLAME,.55),3);ctx.translate(u.x,u.y);for(let j=0;j<2;j++){const a=k*TAU*2.4+j*Math.PI;ctx.strokeStyle=j?rgba(EMBER,.8):'rgba(255,236,190,.85)';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,62+14*Math.sin(k*20),a,a+1.9);ctx.stroke()}},
 kiss(ctx,f,k){
   // A fan of fire crosses the target, then breaks into sparks at the hit point.
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
   const x=f.x,y=f.y,l=1-k;
   for(let j=-1;j<=1;j++){
     const h=.24+j*.16;
     ctx.globalAlpha=l*.85;ctx.strokeStyle=j===0?'#fff3a8':'#f45621';ctx.lineWidth=(j===0?6:12)*l+1;
     ctx.beginPath();ctx.moveTo(f.x0,f.y0);
     ctx.quadraticCurveTo((f.x0+x)*.5-(y-f.y0)*h,(f.y0+y)*.5+(x-f.x0)*h,x,y);ctx.stroke();
   }
   ctx.translate(x,y);ctx.rotate(f.a+k*.65);
   for(let j=0;j<2;j++){
     ctx.rotate(1.6);
     for(const [w,col] of [[21,'#cf300a'],[11,'#ff7935'],[4,'#fffde1']]){
       ctx.globalAlpha=l;ctx.strokeStyle=col;ctx.lineWidth=w*l+.5;
       ctx.beginPath();ctx.moveTo(-72-18*k,-17);ctx.quadraticCurveTo(5,23,65+26*k,-29);ctx.stroke();
     }
   }
   for(let j=0;j<13;j++){let a=j*2.4,d=10+(j%4*16+42)*k;
     ctx.rotate(a);poly(ctx,[[d,0],[d+18*l,-3],[d+24*l,0],[d+10*l,3]],j%2?'#fff1a2':'#ff6719');
   }
   ctx.restore();
 },
 comet(ctx,f,k,c,u){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k*k;const L=Math.min(f.len,Math.hypot(u.x-f.x,u.y-f.y));poly(ctx,[[0,-6],[L*.85,-40],[L+20,0],[L*.85,40],[0,6]],lin(ctx,0,0,L+1,0,[0,rgba(EMBER,0)],[.7,rgba(EMBER,.5)],[1,'rgba(255,240,200,.9)'])||rgba(EMBER,.5));for(const y of[-26,0,26])line(ctx,L*.35,y*.8,L*.95,y,'rgba(255,240,206,.7)',3)},
 // 落点炸开：花瓣一样张开的火浪
 bloom(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*2),r=f.r*go,out=1-k;ctx.globalAlpha=out;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=radial(ctx,0,r+1,[0,'rgba(255,246,216,.7)'],[.35,rgba(FLAME,.36)],[1,rgba(EMBER,.12)])||rgba(EMBER,.35);ctx.fill();const n=f.soul?10:14;for(let j=0;j<n;j++){const a=j*TAU/n+k*.5;ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(r*.28,0);ctx.quadraticCurveTo(r*.65,-r*.17,r*.98,0);ctx.quadraticCurveTo(r*.65,r*.17,r*.28,0);ctx.fillStyle=rgba(j%2?FLAME:EMBER,.34);ctx.fill();ctx.restore()}ctx.strokeStyle='#fff0c8';ctx.lineWidth=9*out+1;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke();for(let j=0;j<12;j++){const a=j*TAU/12+.3;flame(ctx,Math.cos(a)*r*.82,Math.sin(a)*r*.82,48*out+8,k*4,j)}},
 puffout(ctx,f,k){ctx.globalAlpha=(1-k)*.7;for(let j=0;j<7;j++){const a=j*TAU/7;circle(ctx,f.x+Math.cos(a)*46*k,f.y-20*k+Math.sin(a)*30*k,14*(1-k*.4),'rgba(70,62,66,.6)')}}
};
// 阵亡后尸体上方的火：所有人都看得到；归来时火越烧越旺并收拢成人形
const zone={ember(ctx,z,T,c,ally,u){const e=u.v22State?.ember;if(!e||!(u.death>0)||(u.cd?.[3]||0)>0&&!e.cast)return;const r=GAME_CONFIG.heroParams.anran.R;ctx.translate(e.x,e.y);
 if(e.cast){const k=c01((T-e.cast.start)/(e.cast.until-e.cast.start));circle(ctx,0,0,r.soul_radius,rgba(EMBER,.06+.1*k),rgba(FLAME,.9),4);circle(ctx,0,0,r.soul_radius*(1-k),null,'rgba(255,240,206,.8)',3);for(let j=0;j<10;j++){const a=j*TAU/10+T*1.6,q=130*(1-k)+20;flame(ctx,Math.cos(a)*q,Math.sin(a)*q*.7,30+34*k,T,j)}flame(ctx,0,14,70+60*k,T,3)}
 else{const k=c01((T-e.start)/(e.until-e.start));flame(ctx,0,6,46*(1-.45*k)+5*Math.sin(T*8),T,1);ctx.strokeStyle=rgba(FLAME,.95);ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,34,-Math.PI/2,-Math.PI/2+TAU*(1-k));ctx.stroke()}}};
function over(ctx,u,s,T,{id,seen,units,alive}){if(!seen)return;const p=GAME_CONFIG.heroParams[id];ctx.save();
 if(id==='vendetta'){
  if(s.guard){const g=s.guard,a=p.W.arc/2,off=!!g.slash,e=(s.energy??p.W.energy)/p.W.energy,k=c01((T-g.start)/.12),r=58;ctx.save();ctx.translate(u.x,u.y);ctx.rotate(g.angle);ctx.globalAlpha=off?.25:1;ctx.beginPath();ctx.arc(0,0,r+8,-a*k,a*k);ctx.arc(0,0,r-20,a*k,-a*k,true);ctx.closePath();ctx.fillStyle=radial(ctx,r-20,r+8,[0,rgba(AMBER,0)],[1,rgba(AMBER,.55)])||rgba(AMBER,.35);ctx.fill();ctx.strokeStyle='#fff0d0';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,r+8,-a*e,a*e);ctx.stroke();ctx.restore();
   if(off&&!g.slash.done){const q=c01((T-g.slash.start)/(g.slash.at-g.slash.start));ctx.save();ctx.translate(u.x,u.y);ctx.rotate(g.slash.a);ctx.fillStyle=lin(ctx,0,0,p.W.range,0,[0,rgba(AMBER,.22*q)],[1,rgba(AMBER,0)])||rgba(AMBER,.12);ctx.fillRect(20,-p.W.half_width,p.W.range,p.W.half_width*2);ctx.restore()}}
  // 大招蓄力：当前这一段会劈到的范围，正中那条是全额伤害
  if(s.big){const b=s.big,r=p.R,el=T-b.start-r.startup,n=Math.min(2,Math.max(0,Math.floor(el/r.step))),k=n>=2?1:c01(el-n),L=r.ranges[n],w=r.widths[n],full=r.ranges[2];ctx.save();ctx.translate(u.x,u.y);ctx.rotate(b.a);if(n<2){ctx.strokeStyle=rgba(AMBER,.3);ctx.lineWidth=3;ctx.setLineDash?.([14,12]);ctx.strokeRect(0,-r.widths[2],full,r.widths[2]*2);ctx.setLineDash?.([])}ctx.fillStyle=rgba(AMBER,.13+.05*n);ctx.fillRect(0,-w,L,w*2);ctx.fillStyle=rgba(EMBER,.2+.06*n);ctx.fillRect(0,-r.direct,L,r.direct*2);ctx.strokeStyle=rgba(AMBER,.95);ctx.lineWidth=4;ctx.strokeRect(0,-w,L,w*2);if(n<2){const L2=mix(L,r.ranges[n+1],k);line(ctx,L2,-w,L2,w,'rgba(255,240,210,.7)',4)}ctx.restore();for(let j=0;j<5+n*3;j++){const q=(T*1.8+j*.37)%1,a=j*2.4;circle(ctx,u.x+Math.cos(a)*(1-q)*(70+30*n),u.y+Math.sin(a)*(1-q)*(70+30*n)-20*q,4*q+1,'#ffe2a8')}for(let j=0;j<=n;j++)poly(ctx,[[u.x-22+j*22,u.y-122],[u.x-14+j*22,u.y-114],[u.x-22+j*22,u.y-106],[u.x-30+j*22,u.y-114]],AMBER,'#fff3da',2)}
  // 连战层数：脚下的短弧
  const st=s.stackUntil>T?s.stacks||0:0;if(st){const left=c01((s.stackUntil-T)/p.P.stack_duration);ctx.strokeStyle=rgba(EMBER,.35+.6*left);ctx.lineWidth=4;for(let j=0;j<st;j++){const a=j*TAU/5-Math.PI/2+T*.6;ctx.beginPath();ctx.arc(u.x,u.y,34,a,a+.85);ctx.stroke()}}
  if(s.air){circle(ctx,u.x,u.y,40,null,rgba(AMBER,.8*c01((s.air.until-T)/p.E.air)),4)}}
 if(id==='anran'){const H=p.R;
  if(s.asc){const z=s.asc,q=z.lock&&alive(z.lock)?z.lock:z.p,k=c01((T-z.start)/H.rise);circle(ctx,q.x,q.y,H.radius,rgba(EMBER,.05+.07*k),rgba(FLAME,.8),4);circle(ctx,q.x,q.y,H.core,rgba(FLAME,.14),rgba(PAPER,.9),3);ctx.setLineDash?.([18,14]);line(ctx,u.x,u.y,q.x,q.y,rgba(FLAME,.45),4);ctx.setLineDash?.([]);for(let j=0;j<8;j++){const a=j*TAU/8+T*2.4;flame(ctx,u.x+Math.cos(a)*40,u.y+Math.sin(a)*26,24+14*k,T,j)}if(k>=1){ctx.strokeStyle='#fff0c8';ctx.lineWidth=5;ctx.beginPath();ctx.arc(u.x,u.y,54,-Math.PI/2,-Math.PI/2+TAU*c01((z.until-T)/H.aim));ctx.stroke()}}
  if(s.dive){for(let j=0;j<5;j++)flame(ctx,u.x+Math.cos(j*1.3)*18,u.y+Math.sin(j*1.3)*12,44,T,j)}
  if(s.reborn&&T-s.reborn<1.2){const k=(T-s.reborn)/1.2;for(let j=0;j<9;j++){const a=j*TAU/9;flame(ctx,u.x+Math.cos(a)*34,u.y+Math.sin(a)*22,38*(1-k)+4,T,j,1-k)}}
  // 目标身上的点燃进度和火焰
  if(s.marks)for(const t of units()){const m=s.marks[t.id];if(!m||!alive(t))continue;const R=(t.radius||20)+9;if(m.burn>T){const n=m.hot>T?7:4,h=m.hot>T?34:24;for(let j=0;j<n;j++){const a=j*TAU/n+T*.8;flame(ctx,t.x+Math.cos(a)*R*.72,t.y+Math.sin(a)*R*.5+4,h+5*Math.sin(T*7+j),T,j+t.x%7,.85)}ctx.strokeStyle=rgba(EMBER,.95);ctx.lineWidth=4;ctx.beginPath();ctx.arc(t.x,t.y,R,-Math.PI/2,-Math.PI/2+TAU*c01((m.burn-T)/p.P.burn));ctx.stroke()}else if(m.p>0){ctx.strokeStyle='rgba(20,14,10,.55)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(t.x,t.y,R,0,TAU);ctx.stroke();ctx.strokeStyle=rgba(FLAME,.95);ctx.beginPath();ctx.arc(t.x,t.y,R,-Math.PI/2,-Math.PI/2+TAU*c01(m.p));ctx.stroke()}}}
 ctx.restore()}
return{portrait,style,build,shot,basic:{},fx,zone,over,marks:null,glow,pose,acting:()=>null,hidden:()=>false}});
})();
