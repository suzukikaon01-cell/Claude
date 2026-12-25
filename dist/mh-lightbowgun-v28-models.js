/* 轻弩侠的外观：选人头像、3D 模型、弹道、起爆龙弹、瞄准线和伤口。造型是本作自己的设计，全部自绘，不使用任何其他游戏的形象、防具、武器外形、图片和标志。
 * 设计：戴墨绿兜帽的年轻斥候，帽侧插一支长羽，脸上两道橙色油彩，琥珀色围巾在身后拖成两条；
 * 手里是一把木托短弩枪：枪口两侧有能张开的弩臂，枪身下挂着弹匣，速射时换成会转的弹鼓。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手，武器沿手臂方向（-y）伸出，抬手后 -z 是枪的上方。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyes,mouth,eyesOf,hand,streak,poly,bell,mix,c01,eo,TAU,rgba,circle})=>{
const ID='light_bowgun',PINE='#2f5a4e',MOSS='#467a66',DARK='#1f3b35',AMBER='#f2a13c',PALE='#ffe3ae',RUST='#c2562a',WOOD='#7d4e2c',HIDE='#5a3a26',LINEN='#e6d6b6',STEEL='#8d979c',IRON='#3b444a',BRASS='#cfa04c',HOT='#ff7a34',HAIR='#5c3020';
const portrait={[ID]:wrap('lb','#6a4a1c','#0a100d',`<path d="M60 150Q20 140 4 168Q26 164 34 178Q14 180 6 204Q34 190 62 196Z" fill="#c2562a"/><path d="M62 152Q30 150 14 172Q36 170 48 184L70 190Z" fill="#f2a13c"/><path d="M18 220L38 176 78 150H122L162 176 182 220Z" fill="#2f5a4e"/><path d="M38 176L62 160 70 184 48 206Z" fill="#467a66"/><path d="M162 176L138 160 130 184 152 206Z" fill="#467a66"/><path d="M76 168L64 220H80L92 172Z" fill="#5a3a26"/><path d="M72 184L84 187M69 196L82 199M66 208L79 211" stroke="#ffcf7a" stroke-width="5" stroke-linecap="round"/><g transform="translate(-13 10)"><path d="M146 58Q178 40 184 2Q152 8 138 44Z" fill="#f4ead2"/><path d="M144 56Q166 34 180 8" stroke="#c2562a" stroke-width="2.6" fill="none"/><path d="M158 34L168 34M152 42L160 45M166 22L175 23" stroke="#a9763c" stroke-width="2.4"/></g><path d="M52 126Q40 40 100 24Q160 40 148 126Q146 146 128 150H72Q54 146 52 126Z" fill="#2f5a4e"/><path d="M52 126Q40 40 100 24Q88 46 74 60Q60 84 66 138L72 150Q54 146 52 126Z" fill="#467a66"/><path d="M100 24Q160 40 148 126Q146 146 128 150L134 138Q140 84 126 60Q112 46 100 24Z" fill="#1f3b35"/>${face('#e2ae86')}<path d="M66 104Q64 64 100 58Q136 64 134 104Q130 84 116 74Q112 86 98 84Q104 78 102 74Q88 88 72 86Q68 94 66 104Z" fill="#5c3020"/><path d="M78 80Q92 80 102 72Q110 80 122 78" stroke="#8a4a2c" stroke-width="3" fill="none"/>${eyes('#3f8f78',2)}${mouth('#8f4a38')}<path d="M73 107L88 111M75 113L87 116" stroke="#f28a2c" stroke-width="3.4" stroke-linecap="round"/><path d="M127 107L112 111M125 113L113 116" stroke="#f28a2c" stroke-width="3.4" stroke-linecap="round"/><path d="M58 136Q100 160 142 136L146 160Q100 184 54 160Z" fill="#f2a13c"/><path d="M58 146Q100 168 142 146M56 156Q100 178 144 156" stroke="#c2562a" stroke-width="3" fill="none"/><path d="M74 220L150 150 166 164 96 220Z" fill="#7d4e2c"/><path d="M104 196L176 126 184 134 114 206Z" fill="#3b444a"/><path d="M128 172L186 114 190 119 134 178Z" fill="#8d979c"/><path d="M146 113L156 147 189 158" stroke="#fff1d0" stroke-width="1.8" fill="none"/><path d="M176 125Q164 102 146 113M176 125Q199 138 189 158" stroke="#cfa04c" stroke-width="6.4" fill="none" stroke-linecap="round"/><circle cx="146" cy="113" r="4" fill="#c2562a"/><circle cx="189" cy="158" r="4" fill="#c2562a"/><circle cx="124" cy="196" r="17" fill="#3b444a" stroke="#cfa04c" stroke-width="3.4"/><circle cx="124" cy="185" r="3.6" fill="#ffb63a"/><circle cx="134" cy="192" r="3.6" fill="#ffb63a"/><circle cx="131" cy="204" r="3.6" fill="#ffb63a"/><circle cx="117" cy="204" r="3.6" fill="#ffb63a"/><circle cx="114" cy="192" r="3.6" fill="#ffb63a"/><circle cx="188" cy="116" r="4" fill="#ffd98a"/>`)};
const style={[ID]:'rifle'};
const build={[ID](b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',PINE);K.recolor(b0,'e3c983',HIDE);
 for(const a of b.arms){K.recolor(a,b.v22Color,LINEN);box(9.4,8,9.4,LINEN,0,-6,0,a);box(9.8,8,9.8,HIDE,0,-16,0,a);box(10.2,2.2,10.2,BRASS,0,-12,0,a)}
 // 皮背心、弹链、腰包、下摆和靴子
 box(24,22,17,PINE,0,42,0,b0);box(10,20,2,LINEN,0,42,-9,b0);for(const s of[-1,1])box(6.4,21,2.6,MOSS,s*7.4,42,-9.2,b0);const belt=new G;belt.position.set(0,43,-10.4);belt.rotation.z=.72;b0.add(belt);box(5.6,31,2,HIDE,0,0,0,belt);for(let k=0;k<5;k++)box(6.6,3,3,AMBER,0,-11+k*5.4,-.8,belt,0,0,0,'#a85a10');
 box(26,4.6,19,HIDE,0,30,0,b0);box(6,5,2.4,BRASS,0,30,-10,b0);box(7,8,5,WOOD,12,28,5,b0);box(7,8,5,WOOD,-12,28,5,b0);
 for(const s of[-1,1]){box(9.8,15,13,'#4a4436',s*6.2,19,0,b0);box(10.4,10,14,HIDE,s*6.2,6,-.4,b0);box(10.8,2.4,14.4,BRASS,s*6.2,11,-.4,b0);box(9,14,3,PINE,s*8.4,23,-9,b0,.1,s*.25,s*.1);box(3,14,14,MOSS,s*13,23,0,b0,0,0,s*.14)}
 box(12,6,14,MOSS,16.6,56,0,b0,0,0,-.22);box(12.4,2,14.4,BRASS,17,53,0,b0,0,0,-.22);
 // 兜帽：前沿敞开，帽尖向后垂；一缕头发、羽毛、油彩
 box(23,5.6,12,HAIR,0,72.6,-5.6,b0);box(9,5,8,HAIR,-5,75.4,-6.4,b0,.1,.3,.16);box(8,4.4,7,'#7a4630',5,75,-7,b0,.12,-.3,-.18);
 box(24.6,8,15,PINE,0,74.4,6.4,b0,.1,0,0);box(17,7,12,PINE,0,79.4,8.6,b0,.42,0,0);box(9,6,11,DARK,0,77.6,17,b0,.9,0,0);box(25.4,2.6,2.8,AMBER,0,78.4,-1.6,b0);box(24,22,5,DARK,0,62,11.8,b0);
 for(const s of[-1,1]){box(3.6,20,16,MOSS,s*12.2,63,4.4,b0);box(4,20.6,2.6,AMBER,s*12.4,66,-4,b0)}box(4,2.4,14,AMBER,0,83.4,8.8,b0,.42,0,0);
 box(18,4.6,3,HAIR,-1,68.4,-11.4,b0,0,0,.12);box(5,7,3,HAIR,6.6,66,-11.6,b0,0,0,-.3);eyesOf(K,b,'#4fae90');for(const s of[-1,1]){box(5.4,1.5,1.4,'#f28a2c',s*6,58.6,-11.6,b0,0,0,s*.22);box(4.4,1.4,1.4,'#f28a2c',s*5.8,56.2,-11.6,b0,0,0,s*.22)}
 P.feather=new G;P.feather.position.set(13.4,74,-1);b0.add(P.feather);box(1.4,24,5.6,'#f4ead2',1,11,2,P.feather,.35,0,-.3);box(1.6,9,4.4,RUST,4.4,22.6,6.4,P.feather,.5,0,-.4);box(2.6,3,4,BRASS,0,0,0,P.feather);
 // 围巾：脖子上一圈，身后两条
 box(25,7,21,AMBER,0,52.6,0,b0);box(25.6,2.4,21.6,RUST,0,50,0,b0);box(8,8,4,AMBER,-6,49,-10.4,b0,0,0,.3);
 P.ribbons=[];for(const s of[-1,1]){let par=b0;for(let k=0;k<3;k++){const g=new G;g.position.set(k?0:s*5,k?-13:53,k?1.4:11);par.add(g);box(7-k*.8,14,2.2,k===1?RUST:AMBER,0,-6.5,0,g);if(k===2)box(5.4,3,2.4,PALE,0,-14.6,0,g);if(!k)P.ribbons.push(g);par=g}}
 // 弩枪：木托、铁机匣、双层枪管、可张开的弩臂、弹匣 / 弹鼓
 const g=hand(K,b,1);g.position.y=-19;g.scale.setScalar(.88);box(5,17,8,WOOD,0,14,2.4,g,.16,0,0);box(5.4,3,8.6,BRASS,0,22.6,3.6,g,.16,0,0);box(7.4,20,8.6,IRON,0,-2,-.4,g);box(7.8,3,9,BRASS,0,-11,-.4,g);box(3.6,30,3.6,STEEL,0,-26,-2.6,g);box(3,24,3,IRON,0,-23,2.2,g);box(6,4,8.4,BRASS,0,-31,-.6,g);box(5.6,6,5.6,IRON,0,-42,-2.6,g);
 box(3,9,3,IRON,0,-4,-6.6,g);P.sight=box(3.6,2,3.6,'#ffd98a',0,-9,-6.8,g,0,0,0,AMBER);
 P.limbs=[-1,1].map(s=>{const l=new G;l.position.set(s*3,-31,-.6);g.add(l);box(15,3,4,WOOD,s*7.6,1,0,l,0,0,s*.18);box(9,2.4,3.4,BRASS,s*18,4.6,0,l,0,0,s*.5);box(2.4,2.4,4,AMBER,s*22,7,0,l,0,0,0,'#c2562a');return l});
 P.mag=new G;P.mag.position.set(0,-4,7);g.add(P.mag);box(5,8,11,HIDE,0,0,2,P.mag,.12,0,0);box(5.4,2,11.4,BRASS,0,-3,2,P.mag,.12,0,0);
 P.drum=new G;P.drum.position.set(0,-7,9);g.add(P.drum);box(6,9,6,IRON,0,0,0,P.drum);for(let k=0;k<6;k++){const a=k/6*TAU;box(5,10,5,k%2?BRASS:IRON,Math.cos(a)*5.4,0,Math.sin(a)*5.4,P.drum,0,-a,0);box(2.8,3,2.8,AMBER,Math.cos(a)*5.4,-6,Math.sin(a)*5.4,P.drum,0,-a,0,HOT)}
 P.wheels=[P.drum];P.muzzle=box(7,6,7,PALE,0,-47,-2.6,g,0,0,0,'#ff9a34');P.w=[hand(K,b,0),g];P.open=0}};
// 弩臂、弹鼓、翻滚和装填这些动作在通用姿势之后叠加
function pose(H,P,p,S,I,U){const an=S.anim,T=an?(I-an.at)/an.dur:9,on=T<1?an.kind:null,A=P.b.arms,body=P.b.body,W=P.w[1],fast=!!S.rapid,aim=S.aim,q=c01(T);
 const dt=Math.min(.1,Math.max(0,I-(P.lastT??I)));P.lastT=I;P.open+=((fast||aim?1:0)-P.open)*Math.min(1,dt*12);
 P.limbs.forEach((l,i)=>{const s=i?1:-1;l.rotation.z=s*(1.2*(1-P.open)-.12*(p.fire||0))});P.mag.visible=!fast;P.drum.visible=fast;if(!fast)P.drum.rotation.y=0;
 P.feather.rotation.x=.1*Math.sin(I*2.7)+(U.moving||U.dest?.35:0);P.sight.scale.setScalar(aim?1.8:1);P.muzzle.scale.setScalar(.55+.8*(p.fire||0));
 const shooting=U.attackTimeline?.started!=null&&I-U.attackTimeline.started<(U.attackTimeline.windup||.2)+(U.attackTimeline.recovery||.18);
 if(on==='roll'){// 抱枪前滚：绕着腰转一整圈
  const a=TAU*eo(q*1.05),c=36;body.rotation.x=-a;body.position.y+=c*(1-Math.cos(a))-9*bell(q);body.position.z+=c*Math.sin(a);A[1].rotation.set(1.9,0,-.5);A[0].rotation.set(1.9,0,.5);W.rotation.x=.9}
 else if(on==='slide'){// 侧身滑步：压低重心，枪口一直指着目标
  const k=bell(Math.min(1,q*1.1));body.position.y-=13*k;body.rotation.x=.24*k;body.rotation.z=-.2*k;A[1].rotation.set(1.62-.1*k,0,-.12);A[0].rotation.set(1.5,0,.5);W.rotation.x=.03}
 else if(aim){const c=c01((I-aim.start)/GAME_CONFIG.heroParams[ID].R.charge),sh=.012*c*Math.sin(I*46);body.position.y-=7*eo((I-aim.start)/.18);body.rotation.x=-.08+sh;A[1].rotation.set(1.6+sh,0,-.14);A[0].rotation.set(1.52,0,.52);W.rotation.x=.02}
 else if(shooting);
 else if(on==='plant'){const k=bell(q);body.position.y-=15*k;body.rotation.x=-.5*k;A[0].rotation.set(.6+.7*k,0,.15);A[1].rotation.x=.9-.5*k}
 else if(on==='reload'){// 左手抽弹匣再推回去
  const k=c01(Math.min(q/.15,(1-q)/.12)),r=Math.sin(q*TAU*1.5);A[1].rotation.set(1.25*k+.8*(1-k),0,-.2);W.rotation.x=.75*k+.45*(1-k);A[0].rotation.set(1.05+.35*r*k,0,.55);P.mag.visible=q<.25||q>.62}
 else if(on==='drum'){const k=bell(q);A[1].rotation.set(1.35*k+.8*(1-k),0,-.15);W.rotation.x=.45+.35*k;A[0].rotation.set(1.05+.3*k,0,.6)}}
const glow=(H,S,I,p)=>(S.rapid?1.1:.15)+(S.aim?1.6*c01((I-S.aim.start)/GAME_CONFIG.heroParams[ID].R.charge):0)+(S.chaser>I?.6:0)+(p.fire||0);

const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const slug=(ctx,l,w,c,hi)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-l,-w);ctx.lineTo(l*.35,-w);ctx.quadraticCurveTo(l*1.1,-w*.6,l*1.2,0);ctx.quadraticCurveTo(l*1.1,w*.6,l*.35,w);ctx.lineTo(-l,w);ctx.closePath();ctx.fill();ctx.fillStyle=hi;ctx.fillRect(-l*.7,-w*.55,l*1.1,w*.5)};
const shot={
 lbgStd(ctx,p,s){streak(ctx,44,'#ffc873',4.6,s);slug(ctx,8,3.4,BRASS,'#fff3d2')},
 rapid(ctx,p,s){streak(ctx,34,p.n%2?'#ff9a45':'#ffc04a',3.8,s);slug(ctx,6,2.5,'#ffb04a','#fff6dc')},
 slide(ctx,p,s){streak(ctx,38,'#ff9a45',4.4,s);slug(ctx,6.5,2.8,'#ffb04a','#fff6dc')},
 chaser(ctx,p,s){streak(ctx,62,HOT,7.5,s);const T=(performance.now?.()||0)/1000;for(const o of[-1,1]){ctx.strokeStyle='rgba(255,214,140,.85)';ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<=6;k++){const x=-k*7,y=o*Math.sin(T*40-k*.9)*(5+k*.7);k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}slug(ctx,10,4.4,HOT,'#ffe9b8')},
 eagle(ctx,p,s){const c=p.c??1;streak(ctx,120+70*c,'#ffc04a',15+7*c,s);streak(ctx,80,'#fff6dc',7,s);for(const o of[-1,1]){ctx.fillStyle=rgba('#ffd98a',.8);ctx.beginPath();ctx.moveTo(6,o*3);ctx.quadraticCurveTo(-16,o*(16+8*c),-52,o*(26+14*c));ctx.quadraticCurveTo(-30,o*(10+4*c),-20,o*3);ctx.closePath();ctx.fill()}slug(ctx,17,6.6,'#ffb63a','#fffbe8');circle(ctx,18,0,4,'#ffffff')}
};
const spikes=(ctx,n,r0,r1,w,c,off=0)=>{ctx.fillStyle=c;for(let j=0;j<n;j++){const a=off+j*TAU/n,k=j%2?.72:1;ctx.beginPath();ctx.moveTo(Math.cos(a-w)*r0,Math.sin(a-w)*r0);ctx.lineTo(Math.cos(a)*r1*k,Math.sin(a)*r1*k);ctx.lineTo(Math.cos(a+w)*r0,Math.sin(a+w)*r0);ctx.fill()}};
const fx={
 muzzle(ctx,f,k,c,u){const d=f.big?92:84,L=(f.big?46:26)*(1-k*.4),w=(f.big?13:7)*(1-k);ctx.translate(u.x+Math.cos(f.a)*d,u.y+Math.sin(f.a)*d-22);ctx.rotate(f.a);ctx.globalAlpha=1-k;for(const[o,q]of[[0,1],[.62,.55],[-.62,.55]]){ctx.save();ctx.rotate(o);poly(ctx,[[0,-w*q],[L*q,0],[0,w*q]],'#ffb04a');poly(ctx,[[0,-w*q*.5],[L*q*.6,0],[0,w*q*.5]],'#fff3cf');ctx.restore()}},
 drumOn(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.globalAlpha=1-k;ctx.rotate(k*2.4);for(let j=0;j<6;j++){ctx.rotate(TAU/6);line(ctx,24+20*eo(k*1.5),0,36+20*eo(k*1.5),0,j%2?AMBER:PALE,5*(1-k)+1)}},
 drumOff(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.globalAlpha=.8*(1-k);ctx.rotate(-k*1.6);for(let j=0;j<6;j++){ctx.rotate(TAU/6);line(ctx,46-18*eo(k*1.5),0,56-18*eo(k*1.5),0,'#c9b48c',4*(1-k)+1)}},
 skid(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=.75*(1-k);const L=f.len*eo(k*2.2);for(const y of[-9,7])line(ctx,0,y,L,y*.8,rgba('#e8d6ae',.6),4*(1-k)+1);for(let j=0;j<7;j++){const x=L*(j+.5)/7;circle(ctx,x,(j%2?1:-1)*(10+14*k),(6+j%3*2)*(1-k*.5),rgba('#d9c39a',.55))}},
 pop(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;spikes(ctx,6,7*(1-k),14+20*eo(k*1.8),.3,'#ffd98a',.4);circle(ctx,0,0,7*(1-k)+1,'#ffffff')},
 blastwave(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const e=eo(k*2);circle(ctx,0,0,f.r*e,rgba('#ff9a3a',.34*(1-k)),'#ffdf9c',9*(1-k)+1);circle(ctx,0,0,f.r*.62*e,rgba('#fff0c4',.5*(1-k)));spikes(ctx,10,f.r*.3*e,f.r*.92*e,.13,rgba(HOT,.85*(1-k)),(f.n||0)*.55);for(let j=0;j<9;j++){const a=j*TAU/9+(f.n||0),r=f.r*(.4+.5*((j*5%7)/7))*e;ctx.fillStyle=j%2?'#6a4a30':'#ffcf7a';ctx.fillRect(Math.cos(a)*r-3,Math.sin(a)*r-34*bell(k)-3,6,6)}},
 impact(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const e=eo(k*2);circle(ctx,0,0,f.r*e,rgba('#ffc04a',.3*(1-k)),'#fff0c4',8*(1-k)+1);ctx.rotate(f.a);spikes(ctx,8,f.r*.2*e,f.r*.85*e,.12,rgba('#ffb04a',.85*(1-k)));ctx.globalAlpha=(1-k)*.9;poly(ctx,[[0,-9*(1-k)],[f.r*1.35*e,0],[0,9*(1-k)]],'#fff6dc')},
 rupture(ctx,f,k){fx.impact(ctx,f,k);ctx.save();const e=eo(k*1.7);ctx.globalAlpha=1-k;for(let j=0;j<7;j++){const a=j*TAU/7+.3,r=f.r*(.5+.45*((j*3%5)/5))*e;ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r-30*bell(k));ctx.rotate(a+k*5+j);poly(ctx,[[-9,-4],[8,-6],[11,4],[-6,7]],j%2?'#ff5a3a':'#ffd2b0','rgba(90,20,10,.6)',1.5);ctx.restore()}ctx.lineWidth=5*(1-k)+1;ctx.strokeStyle='#ff5a3a';ctx.beginPath();ctx.arc(0,0,f.r*.55*e,0,TAU);ctx.stroke();ctx.restore()},
 tear(ctx,f,k){ctx.translate(f.x,f.y-12);ctx.globalAlpha=1-k;const e=eo(k*2);for(const a of[-.7,.75]){ctx.save();ctx.rotate(a);poly(ctx,[[-34*e,0],[0,-5*(1-k)-1],[34*e,0],[0,5*(1-k)+1]],'#ff6a4a');ctx.restore()}}
};
const zone={
 // 起爆龙弹：钉进地里的弹筒，四盏灯是剩余次数；外圈是爆炸范围，内圈走完就生效
 blast(ctx,z,T,c,ally){const left=z.until-T;if(z.done||left<=0)return;const P=GAME_CONFIG.heroParams[ID].W,arm=c01((T-z.start)/Math.max(.05,z.at-z.start)),live=arm>=1,edge=ally?AMBER:'#ff5a4a',hot=T<z.next-P.gap+.16,drop=eo((T-z.start)/.14);ctx.translate(z.x,z.y);ctx.globalAlpha=Math.min(1,left/.4);
  const g=ctx.createRadialGradient?.(0,0,6,0,0,z.r);if(g){g.addColorStop(0,rgba(edge,hot?.4:.2));g.addColorStop(1,rgba(edge,.05));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,z.r*eo((T-z.start)/.25),0,TAU);ctx.fill()}
  ctx.setLineDash?.([12,9]);ctx.lineDashOffset=-T*18;circle(ctx,0,0,z.r,null,rgba(edge,live?.85:.4),2.6);ctx.setLineDash?.([]);
  for(let j=0;j<4;j++){const a=j*TAU/4+TAU/8;line(ctx,Math.cos(a)*22,Math.sin(a)*22,Math.cos(a)*34,Math.sin(a)*34,rgba(edge,.8),3)}
  if(!live){ctx.strokeStyle=PALE;ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,27,-Math.PI/2,-Math.PI/2+TAU*arm);ctx.stroke()}
  ctx.fillStyle='rgba(20,14,8,.5)';ctx.beginPath();ctx.ellipse(0,5,17,9,0,0,TAU);ctx.fill();ctx.translate(0,-46*(1-drop));
  poly(ctx,[[-10,-22],[10,-22],[7,6],[-7,6]],IRON,'#1c2226',2);poly(ctx,[[-10,-22],[-4,-22],[-3,6],[-7,6]],'#5a666c');ctx.fillStyle=BRASS;ctx.fillRect(-11,-26,22,5);ctx.fillRect(-8.6,-4,17.2,3.4);poly(ctx,[[-7,-26],[0,-36],[7,-26]],HOT,'#7a2f10',1.6);
  for(let j=0;j<P.charges;j++){const on=j<z.left;circle(ctx,-13.5+j*9,14,3.7,on?(live?'#ffd98a':'#a8875a'):'#2b2620',on?'#a85a10':'#4a4238',1.4)}
  circle(ctx,0,-14,3.4+.8*Math.sin(T*8+z.id),live?'#ffe9b0':'#8a7450')}
};
function over(ctx,u,s,T,{seen,viewer}){if(!seen)return;ctx.save();ctx.translate(u.x,u.y);
 // 速射模式：脚下六道弹鼓刻度跟着转
 if(s.rapid&&u.hero===ID){ctx.save();ctx.rotate(T*(s.burst?9:2.6));ctx.globalAlpha=.8;for(let j=0;j<6;j++){ctx.rotate(TAU/6);line(ctx,30,0,36,0,j%2?AMBER:HOT,4)}ctx.restore()}
 if(s.aim){const r=GAME_CONFIG.heroParams[ID].R,c=c01((T-s.aim.start)/r.charge),ally=!viewer||u.team===viewer.team,col=ally?'#ffc04a':'#ff5a4a',full=c>=1,w=r.width/2,spread=mix(74,w,eo(c));ctx.rotate(s.aim.a);const g=ctx.createLinearGradient?.(30,0,r.range,0);if(g){g.addColorStop(0,rgba(col,.3+.2*c));g.addColorStop(1,rgba(col,.05+.12*c))}ctx.fillStyle=g||rgba(col,.2);ctx.fillRect(30,-w,r.range-30,w*2);
  ctx.setLineDash?.([16,10]);ctx.lineDashOffset=-T*60;for(const o of[-1,1])line(ctx,36,o*12,r.range,o*spread,rgba(col,.75),2.4);ctx.setLineDash?.([]);line(ctx,36,0,r.range,0,rgba(full?'#ffffff':col,full?.7+.3*Math.sin(T*30):.55),full?3:1.8);
  ctx.beginPath();ctx.arc(0,0,38,-Math.PI*.9*c,Math.PI*.9*c);ctx.strokeStyle=full?'#fff3cf':col;ctx.lineWidth=5;ctx.stroke()}
 ctx.restore()}
// 伤口：攒破绽时头顶一圈小刻度（只有自己看得到），裂开后身上一道发亮的裂口和剩余时间
function marks(ctx,t,T,viewer,m){if(t.type!=='hero')return;const H=m.v22?.HERO?.[ID];if(!H)return;for(const u of H.hunters()){const h=u.v22State.hurts[t.id];if(!h)continue;const r=GAME_CONFIG.heroParams[ID].R,R=t.radius||22;ctx.save();ctx.translate(t.x,t.y);
  if(h.open>T){const k=c01((h.open-T)/r.wound_time),q=.75+.25*Math.sin(T*9);ctx.globalAlpha=Math.min(1,(h.open-T)/.3);ctx.strokeStyle=rgba('#ff5a3a',.9);ctx.lineWidth=3.4;ctx.beginPath();ctx.arc(0,0,R+11,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.translate(0,-16);ctx.rotate(-.7);poly(ctx,[[-21,0],[-6,-6],[2,-2.6],[21,0],[5,6],[-3,2.6]],rgba('#ff4a2a',q),'rgba(90,16,8,.8)',1.6);poly(ctx,[[-13,0],[-3,-2.6],[13,0],[3,2.6]],rgba('#ffe2b0',q))}
  else if(viewer===u&&h.n>0){const n=r.wound_need;for(let j=0;j<n;j++){const a=-Math.PI/2+(j+.5)*TAU/n,on=j<Math.floor(h.n+1e-6);ctx.strokeStyle=on?'#ff8a4a':'rgba(255,220,180,.28)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R+10,a-TAU/n*.36,a+TAU/n*.36);ctx.stroke()}}
  ctx.restore()}}
return{portrait,style,build,shot,basic:{[ID]:'lbgStd'},fx,zone,over,marks,glow,pose,acting:()=>null,hidden:()=>false}});
})();
