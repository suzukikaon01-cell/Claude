/* 八神庵的外观：选人头像、3D 模型、弹道和特效。造型是本作自己的设计，全部自绘，不使用原作的角色形象、图片、背纹和标志。
 * 设计：斜刘海遮住右眼的暗红头发、立领开襟的墨紫短外套（下摆撕成三条）、银灰高领、灰蓝长裤、缠到手肘的绷带，十指燃着紫焰。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手，手里的东西沿手臂方向（-y）伸出，手臂 rotation.x 为正 = 向前抬。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyesOf,hand,poly,bell,mix,c01,eo,TAU,rgba,circle})=>{
const VIOLET='#a855f7',DEEP='#5b21b6',LILAC='#e9d5ff',HAIR='#b3202e',HAIR2='#7d1220',HAIR3='#dc3c44',COAT='#2a2038',LINING='#5a2d6e',CLOTH='#8f97a6',PANTS='#39455c',WRAP='#d8cfc0',INK='#17121f',METAL='#c3c9d4';
const portrait={iori:wrap('io','#4c1d80','#0a0612',`<g transform="translate(-6.5 -14) scale(1.065)"><path d="M8 214Q-2 150 26 112Q22 146 40 160Q30 118 52 88Q50 128 62 150L58 220H8Z" fill="#5b21b6" opacity=".85"/><path d="M16 216Q12 166 32 136Q32 162 46 176Q42 146 54 124Q56 158 62 178L56 220Z" fill="#a855f7"/><path d="M28 218Q26 188 40 168Q42 190 52 200L48 220Z" fill="#f3e8ff"/><path d="M34 220L52 172 80 146H122L156 170 176 220Z" fill="#2a2038"/><path d="M80 146L96 220H66L56 176ZM122 146L108 220H142L150 172Z" fill="#3a2b50"/><path d="M84 142H118L114 172 101 188 88 172Z" fill="#8f97a6"/><path d="M88 158L101 166 114 158M91 170L101 177 111 170" stroke="#6c7486" stroke-width="2.4" fill="none"/><path d="M66 150L84 132 90 168 74 186ZM136 150L118 132 112 168 128 186Z" fill="#5a2d6e"/><path d="M66 150L84 132 86 142 72 158ZM136 150L118 132 116 142 130 158Z" fill="#7a4192"/><path d="M128 188L150 180M130 198L154 190" stroke="#c3c9d4" stroke-width="3"/>${face('#e8c3a4',{neck:'#cfa587'})}<path d="M79 90L95 94" stroke="#5a0f18" stroke-width="4.4" stroke-linecap="round"/><path d="M80 100Q87 95 96 101Q88 104 80 100Z" fill="#fbf7f4"/><circle cx="88.4" cy="99.8" r="3.3" fill="#a02c3a"/><circle cx="88.4" cy="99.8" r="1.5" fill="#160a10"/><path d="M82 105Q88 107 95 105" stroke="#c4927a" stroke-width="1.8" fill="none"/><path d="M98 100L95 112 100 113" stroke="#c4927a" stroke-width="2" fill="none"/><path d="M91 121Q99 119 107 122" stroke="#8a4038" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M68 112Q56 64 82 44Q104 28 126 42Q146 56 138 112L130 122Q134 98 128 84L118 126 112 96 102 112 100 78 86 86 80 74Q72 88 72 116Z" fill="#b3202e"/><path d="M100 78Q112 62 126 60Q136 76 130 122L118 126 112 96 102 112Z" fill="#dc3c44"/><path d="M82 44Q104 28 126 42Q110 42 98 56L100 78 86 86 80 74Q76 58 82 44Z" fill="#c92a36"/><path d="M68 112Q58 72 78 50Q70 76 72 116L64 126ZM126 42Q148 58 138 112L144 124Q152 70 126 42Z" fill="#7d1220"/><path d="M88 50Q98 42 110 42M112 66Q120 82 119 110" stroke="#f0686c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M168 220Q160 188 176 166Q176 184 186 192Q184 172 194 158Q200 186 196 220Z" fill="#a855f7" opacity=".9"/><path d="M176 220Q174 202 184 190Q188 204 190 220Z" fill="#f3e8ff"/></g>`)};
const style={iori:'claw'};
const build={iori(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',COAT);K.recolor(b0,'e3c983',HAIR);
 for(const a of b.arms){box(9.4,11,9.4,COAT,0,-3,0,a);box(10.2,2.4,10.2,LINING,0,-9,0,a);box(7.6,12,7.6,WRAP,0,-15,0,a);for(let i=0;i<3;i++)box(8.2,1.2,8.2,'#a89c88',0,-11.4-3.6*i,0,a,0,0,.16)}
 // 立领开襟短外套，里面是银灰高领
 box(24,21,17,COAT,0,42,0,b0);box(11,21,2,CLOTH,0,43,-8.6,b0);for(const s of[-1,1]){box(4,21,3,LINING,s*6.4,42,-9,b0,0,0,s*.07);box(4,8,13,'#7a4192',s*9,56,-1,b0,0,0,-s*.32);box(8,5,15,COAT,s*13.4,54,0,b0,0,0,-s*.2)}box(13,6,12,CLOTH,0,54,-1,b0);box(16,8,3,LINING,0,57,7.6,b0);
 box(24.6,3.6,17.6,INK,0,30.6,0,b0);box(5,4.4,2.4,METAL,3,30.6,-9.4,b0);box(1.6,12,1.4,METAL,-9,25,-8.8,b0,0,0,.42);box(1.6,9,1.4,METAL,-5.6,24.6,-8.9,b0,0,0,-.62);
 for(const s of[-1,1]){box(9.2,20,10.4,PANTS,s*6,18,0,b0);box(9.8,3,11,'#28324a',s*6,10,0,b0);box(9,7.6,13,INK,s*6,2.6,-1,b0);box(9.4,1.8,13.4,METAL,s*6,5.6,-1,b0)}
 // 撕成三条的下摆
 P.cape=[-1,0,1].map(s=>{const g=new G;g.position.set(s*7.6,31,8.6);b0.add(g);const h=s?22:27;box(7.4,h,1.8,s?COAT:'#3a2b50',0,-h/2,1.4,g,-.1,0,s*.06);box(5,5,1.6,LINING,s*.6,-h-1,2.6,g,-.1,0,Math.PI/4);return g});
 // 暗红头发：右眼被斜刘海盖住，后面几缕翘起
 box(24,6,19,HAIR,0,72,2.6,b0);box(11.4,3.4,20,HAIR3,6.6,75,1.4,b0,0,.14,.1);box(9.6,2.6,17,HAIR,-6.6,75,3.4,b0,0,-.16,-.12);box(1.5,1.2,17,HAIR2,-.6,76.2,3.6,b0,0,.1,0);box(24.6,3.4,5,HAIR2,0,71,12.4,b0,-.3);box(23,14,6,HAIR2,0,62,10.4,b0);box(8,18,4.6,HAIR3,6.6,63.6,-11.2,b0,0,0,.1);box(7,7,4,HAIR,1.2,69,-10.8,b0,0,0,.42);box(5,5,3.6,HAIR,-9,70.4,-9.4,b0,0,0,-.3);box(3.6,16,13,HAIR,11.8,63,-1,b0);box(3.6,11,13,HAIR2,-11.8,65,1,b0);
 for(const[x,y,z,r]of[[-8,75.4,8,.5],[-.6,76.6,9.6,.1],[7.4,76,8,-.4]])box(4.6,10,4.6,HAIR2,x,y,z,b0,.95,.78,r);for(const x of[-6,3,8])box(5,9,4,HAIR2,x,53.4,11.6,b0,.16,0,(x-2)*.02);
 eyesOf(K,b,'#e0445a');box(8.4,2,1.6,HAIR2,-4.6,65.6,-11.8,b0,0,0,-.16);
 // 十指的紫焰：三道向前勾的焰爪，外加一团抖动的火
 P.claws=[];P.fires=[];P.w=[0,1].map(i=>{const g=hand(K,b,i),c=new G,f=new G;g.add(c);g.add(f);box(7,6,6.6,'#e8c3a4',0,2,0,g);for(const x of[-2.8,0,2.8]){box(1.9,7,1.9,LILAC,x,-3.6,-1.2,c,.28,0,x*.04,VIOLET);box(1.5,6,1.5,VIOLET,x*1.1,-9,-3.6,c,.62,0,x*.05,DEEP)}
  for(const[x,y,z,s]of[[-3.6,2,3.4,5],[3.4,4.4,2.6,4.4],[0,7,4.4,4],[.6,-1,4,3.6]])box(s,s*1.7,s,VIOLET,x,y,z,f,.3,.4,.5,DEEP);P.claws.push(c);P.fires.push(f);return g})}};
// ───── 动作 ─────
const KINDS=new Set(['clawR','clawL','smash','uppercut','sweep','charge','slam','toss','finish','pour']);
function pose(H,P,p,S,I,U){const[L,R]=P.b.arms,body=P.b.body,an=S.anim,T=an?I-an.at:99,q=an?T/an.dur:9,base=body.rotation.y-p.yaw;
 let hot=0,ra=null,rz=.2,la=.6,lz=-.2,yaw=0,lean=0,dy=0,dz=0,wr=.4,wl=.4;
 if(S.hold){// 八稚女：左右开弓，一爪接一爪；最后双手举火引爆
  const h=S.hold,v=GAME_CONFIG.heroParams.iori.R,e=I-h.start,n=Math.floor(e/v.interval),f=c01(e/v.interval-n),last=n>=v.claws-1;hot=1;
  if(last){const w=eo((e-(v.claws-1)*v.interval)/v.finish);ra=la=1.1+1.7*w;rz=.35*w;lz=-.35*w;lean=-.2+.34*w;dy=5*w}
  else{const s=n%2?-1:1,w=eo(f*1.5),hi=2.5-1.9*w,cr=-.55+1.1*(1-w);ra=s>0?hi:.35;la=s>0?.35:hi;rz=s>0?cr:.3;lz=s>0?-.3:-cr;yaw=s*(-.75+1.5*w);lean=-.34-.1*bell(f);dz=-6;dy=-3}}
 else if(an&&T<an.dur&&KINDS.has(an.kind)){const w=eo(q*1.5),back=1-c01((q-.65)/.35);hot=back;switch(an.kind){
  case'clawR':ra=2.3-1.7*w;rz=.75-1.35*w;la=.2;lz=-.45;yaw=(-.8+1.7*w)*back;lean=-.26*bell(q);dz=-6*bell(q);break;
  case'clawL':la=2.3-1.7*w;lz=-.75+1.35*w;ra=.2;rz=.45;yaw=(.8-1.7*w)*back;lean=-.26*bell(q);dz=-6*bell(q);break;
  case'smash':{const u=c01(q/.45),d=eo((q-.4)/.2);dy=24*bell(c01(q/.55))-7*d*back;ra=la=.7+2.3*eo(u)-2.5*d;rz=.25;lz=-.25;lean=.16*u*(1-d)-.62*d*back;break}
  case'uppercut':{const u=c01((q-.14)/.5);dy=q<.14?-9*q/.14:-9+58*bell(u*.62+(q>.64?(q-.64)*1.06:0));ra=q<.14?-.3:3;rz=.06;la=.1;lz=-.55;yaw=-TAU*eo(u);lean=.08;break}
  case'sweep':ra=-.75+2*w;rz=.25-.3*w;la=.5;lz=-.6;yaw=(-.5+.9*w)*back;lean=-.46*bell(Math.min(1,q*1.15));dy=-7*bell(q);break;
  case'charge':ra=1.35;rz=.05;la=-.8;lz=-.35;yaw=-.35;lean=-.62;dy=-5;dz=-5;break;
  case'slam':ra=1.7-.25*w;rz=0;la=1.2*w;lz=-.1;yaw=.35*back;lean=-.34*back;dz=-8*back;break;
  case'toss':ra=la=1.55;rz=.15;lz=-.15;yaw=Math.PI*(1-w);lean=-.3*bell(q);dy=-3*bell(q);break;
  case'finish':ra=la=2.8-1.9*eo((q-.5)/.5);rz=.75*back;lz=-.75*back;lean=.2*back;dy=6*back;break;
  case'pour':{const u=eo(q/.3),d=eo((q-.3)/.3);ra=.6+2.2*u-2*d;rz=.35-.3*d;la=.7;lz=-.4;lean=.1*u-.5*d*back;dy=-5*d*back;break}}}
 else if(U.castWindup>0&&U.pendingCast)hot=.7;
 if(ra!==null){R.rotation.set(ra,0,rz);L.rotation.set(la,0,lz);P.w[1].rotation.x=wr;P.w[0].rotation.x=wl;body.rotation.y=base+yaw;body.rotation.x=lean;body.position.y+=dy-p.dy;body.position.z=dz}
 else{// 平时手垂得很低，微微弓背
  if(p.lean===0&&!(U.attackTimeline?.started!=null&&I-U.attackTimeline.started<.5)){R.rotation.set(.34+.05*Math.sin(I*2),0,.34);L.rotation.set(.3-.05*Math.sin(I*2),0,-.34);body.rotation.x=-.1}}
 for(let i=0;i<2;i++){const f=1+.18*Math.sin(I*13+i*2)+.55*hot;P.fires[i].scale.set(f,f*(1+.2*Math.sin(I*17+i)),f);const c=.72+.65*hot;P.claws[i].scale.set(1,c,1)}}
const glow=(H,S,I)=>S.hold?1.3:S.anim&&I-S.anim.at<S.anim.dur?1:.35;

// ───── 画笔 ─────
const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const radial=(ctx,r0,r,...stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
// 一簇紫焰：尖头朝上
const flame=(ctx,x,y,h,T,seed,a=1)=>{if(!(h>0))return;const s=Math.sin(T*9+seed*2.1)*h*.14;for(const[k,c]of[[1,rgba(DEEP,.8*a)],[.7,rgba(VIOLET,.92*a)],[.36,`rgba(250,240,255,${.95*a})`]]){const q=h*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-q*.32,y);ctx.quadraticCurveTo(x-q*.4,y-q*.45,x+s*k,y-q);ctx.quadraticCurveTo(x+q*.4,y-q*.42,x+q*.32,y);ctx.quadraticCurveTo(x,y+q*.2,x-q*.32,y);ctx.fill()}};
// 一道爪痕：两头尖、中间宽的弯月，a 是走向
const gash=(ctx,x,y,a,len,w,c,core)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);for(const[q,col]of[[1,c],[.42,core]]){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-len/2,0);ctx.quadraticCurveTo(0,-w*q-len*.12,len/2,0);ctx.quadraticCurveTo(0,w*q-len*.12,-len/2,0);ctx.fill()}ctx.restore()};
const upright=(ctx,p)=>ctx.rotate(-Math.atan2(p.dy||0,p.dx||1));
const shot={
 // 贴地紫焰波：一排火苗向前推，后面拖着渐熄的火
 ember(ctx,p){const r=p.radius||44,T=p.distance?p.distance/300:0;ctx.fillStyle=rgba(DEEP,.35);ctx.beginPath();ctx.ellipse(-16,0,52,r*.8,0,0,TAU);ctx.fill();upright(ctx,p);const dx=p.dx||1,dy=p.dy||0;for(let j=3;j>=0;j--)for(const s of j?[-.5,.5]:[-.72,0,.72]){const x=-dx*24*j-dy*r*s,y=-dy*24*j+dx*r*s;flame(ctx,x,y+10,(j?44-8*j:58)*(s?.9:1.1),T*4,j*3+s*2,1-j*.2)}},
 // 八酒杯：更高的火柱一路砸过去
 cup(ctx,p){const r=p.radius||50,T=p.distance?p.distance/300:0;ctx.fillStyle=rgba(VIOLET,.3);ctx.beginPath();ctx.ellipse(-24,0,78,r*.9,0,0,TAU);ctx.fill();upright(ctx,p);const dx=p.dx||1,dy=p.dy||0;for(let j=4;j>=0;j--)for(const s of j%2?[-.45,.45]:[-.7,0,.7]){const x=-dx*30*j-dy*r*s,y=-dy*30*j+dx*r*s;flame(ctx,x,y+12,(j?70-11*j:98)*(s?.82:1.15),T*4,j*3+s*2,1-j*.17)}}
};
const fx={
 claw(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);const half=f.cone/2,go=eo(k*2.2),out=1-k*k,s=f.flip?-1:1;ctx.globalAlpha=out;for(let j=0;j<3;j++){const r=f.r*(.98-.19*j),a0=s>0?-half:half,a1=a0+s*f.cone*go,from=Math.min(a0,a1),to=Math.max(a0,a1);for(const[w,col]of[[20-3*j,rgba(DEEP,.55)],[11-2*j,rgba(VIOLET,.9)],[4,'#fbf3ff']]){ctx.strokeStyle=col;ctx.lineWidth=w*(1-k)+1;ctx.lineCap='round';ctx.beginPath();ctx.arc(-j*6,0,r,from,to);ctx.stroke()}}ctx.rotate(-f.a);for(let j=0;j<4;j++){const a=f.a+s*(-half+f.cone*Math.min(go,.2+j*.22));flame(ctx,Math.cos(a)*f.r*.85,Math.sin(a)*f.r*.85,30*(1-k)+4,k*3,j)}},
 smash(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*2.4),out=1-k;ctx.globalAlpha=out;ctx.save();ctx.scale(1,.86);ctx.beginPath();ctx.arc(0,0,f.r*go,0,TAU);ctx.fillStyle=radial(ctx,0,f.r*go+1,[0,rgba(LILAC,.5)],[.5,rgba(VIOLET,.34)],[1,rgba(DEEP,.14)])||rgba(VIOLET,.3);ctx.fill();ctx.strokeStyle='#efdcff';ctx.lineWidth=7*out+1;ctx.stroke();ctx.restore();for(let j=-1;j<=1;j++)gash(ctx,-Math.sin(f.a)*j*34,Math.cos(f.a)*j*34,f.a+.18*j,f.r*1.75*go,13*out+3,VIOLET,'#ffffff');for(let j=0;j<8;j++){const a=j*TAU/8+.3;flame(ctx,Math.cos(a)*f.r*.78*go,Math.sin(a)*f.r*.66*go,44*out+6,k*4,j)}},
 // 鬼烧：绕着身体盘旋上升的火
 rise(ctx,f,k,c,u){ctx.translate(u.x,u.y);const go=eo(k*3),out=k<.5?1:1-(k-.5)*2;ctx.globalAlpha=out;ctx.save();ctx.scale(1,.86);circle(ctx,0,0,f.r*go,rgba(DEEP,.2),rgba(VIOLET,.9),6*out+1);ctx.restore();for(let j=0;j<16;j++){const q=(j/16+k*.35)%1,a=j*.95-k*13,r=f.r*(.92-.62*q)*go;flame(ctx,Math.cos(a)*r,Math.sin(a)*r*.5-q*135*go+16,58*(1-q*.45),k*5,j,.95)}},
 tear(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*3),out=1-k;ctx.globalAlpha=out;for(let j=-1;j<=1;j++)gash(ctx,j*15,-8+j*4,-1.02,f.r*2*go,13*out+3,j?VIOLET:'#c026d3','#ffffff');for(let j=0;j<9;j++){const a=j*TAU/9+.4,r=f.r*(.3+.85*k);circle(ctx,Math.cos(a)*r,Math.sin(a)*r-6,5*out+.5,j%3?VIOLET:'#ff5d8f')}},
 splash(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*(.4+.7*eo(k*2)),rgba(DEEP,.25),rgba(LILAC,.9),4*(1-k)+1);for(let j=0;j<7;j++){const a=j*TAU/7;flame(ctx,f.x+Math.cos(a)*f.r*(.3+.6*k),f.y+Math.sin(a)*f.r*(.25+.5*k)+6,38*(1-k)+4,k*4,j)}},
 surge(ctx,f,k,c,u){ctx.translate(f.x,f.y);const L=Math.min(f.len,Math.hypot(u.x-f.x,u.y-f.y)),n=f.big?9:6;ctx.globalAlpha=1-k;ctx.save();ctx.rotate(f.a);poly(ctx,[[0,-5],[L*.8,f.big?-34:-24],[L,0],[L*.8,f.big?34:24],[0,5]],rgba(DEEP,.4));for(const y of f.big?[-20,0,20]:[-13,13])line(ctx,L*.2,y*.6,L*.92,y,rgba(LILAC,.8),3);ctx.restore();for(let j=0;j<n;j++){const q=(j+.5)/n;flame(ctx,Math.cos(f.a)*L*q,Math.sin(f.a)*L*q+8,(f.big?52:38)*(1-k)*(.5+.5*q)+3,k*6,j)}},
 // 抓爆
 blast(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*2.4),out=1-k,r=f.r*go;ctx.globalAlpha=out;ctx.save();ctx.scale(1,.86);ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=radial(ctx,0,r+1,[0,'rgba(255,250,255,.85)'],[.4,rgba(VIOLET,.5)],[1,rgba(DEEP,.16)])||rgba(VIOLET,.4);ctx.fill();ctx.strokeStyle='#efdcff';ctx.lineWidth=8*out+1;ctx.stroke();ctx.restore();for(let j=0;j<11;j++){const a=j*TAU/11;flame(ctx,Math.cos(a)*r*.7,Math.sin(a)*r*.58+8,56*out+6,k*4,j)}},
 // 甩人：从面前到身后的弧线
 toss(ctx,f,k){const go=eo(k*2),mx=(f.x+f.x1)/2,my=(f.y+f.y1)/2-110;ctx.globalAlpha=1-k;for(const[w,col]of[[22,rgba(DEEP,.5)],[10,rgba(VIOLET,.95)],[3.5,'#ffffff']]){ctx.strokeStyle=col;ctx.lineWidth=w*(1-k)+1;ctx.lineCap='round';ctx.beginPath();for(let j=0;j<=12;j++){const q=j/12*go,x=(1-q)*(1-q)*f.x+2*q*(1-q)*mx+q*q*f.x1,y=(1-q)*(1-q)*f.y+2*q*(1-q)*my+q*q*f.y1;j?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}if(k>.4)circle(ctx,f.x1,f.y1,50*eo((k-.4)*2),null,rgba(LILAC,.9),4)},
 seize(ctx,f,k){ctx.globalAlpha=1-k*.6;circle(ctx,f.x,f.y,f.r*(1.9-1.1*eo(k*1.6)),rgba(DEEP,.16),rgba(VIOLET,.95),7*(1-k)+2);circle(ctx,f.x,f.y,f.r*(2.5-1.7*eo(k*1.6)),null,rgba(LILAC,.7),3)},
 rend(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*3),s=f.flip?1:-1;ctx.globalAlpha=1-k;for(let j=-1;j<=1;j++)gash(ctx,j*17*(f.flip?1:-1),-16+j*7,s*.95,f.r*2.3*go,14*(1-k)+3,VIOLET,'#ffffff');for(let j=0;j<4;j++)circle(ctx,s*(18+j*13)*(.5+k),-26+j*15+30*k,4.5*(1-k)+.5,j%2?'#ff5d8f':LILAC)},
 // 八稚女收尾：紫焰冲天
 blaze(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*2.2),out=1-k,r=f.r*go;ctx.globalAlpha=Math.min(1,out*1.3);ctx.save();ctx.scale(1,.86);ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=radial(ctx,0,r+1,[0,'rgba(255,250,255,.9)'],[.35,rgba(VIOLET,.55)],[1,rgba(DEEP,.2)])||rgba(VIOLET,.45);ctx.fill();ctx.strokeStyle='#f5e6ff';ctx.lineWidth=11*out+1;ctx.stroke();ctx.restore();for(let j=0;j<14;j++){const a=j*TAU/14;flame(ctx,Math.cos(a)*r*.82,Math.sin(a)*r*.68+8,74*out+8,k*4,j)}for(const[x,h]of[[-34,120],[0,185],[34,120]])flame(ctx,x*go,18,h*bell(Math.min(1,k*1.25)),k*4,x)}
};
const zone={pillar(ctx,z,T){const k=c01((T-z.start)/.15),left=c01((z.until-T)/.2),a=k*left;ctx.translate(z.x,z.y);ctx.save();ctx.scale(1,.6);circle(ctx,0,0,z.r,rgba(DEEP,.35*a),rgba(VIOLET,.95*a),4);ctx.restore();for(let j=0;j<7;j++){const q=j*TAU/7+T*2.2;flame(ctx,Math.cos(q)*z.r*.8,Math.sin(q)*z.r*.46+8,(66+14*Math.sin(T*8+j))*a,T,j,.9)}}};
function over(ctx,u,s,T,{viewer}){if(viewer!==u||u.hero!=='iori')return;
 // 只给自己看：屑风能抓到人的范围
 if(s.e2?.until>T&&!s.grab){const r=GAME_CONFIG.heroParams.iori.E.reach+20,k=c01((s.e2.until-T)/.4);ctx.save();ctx.globalAlpha=.75*k;ctx.setLineDash?.([14,10]);circle(ctx,u.x,u.y,r,null,VIOLET,3);ctx.setLineDash?.([]);ctx.restore()}}
// 目标身上的爪痕：几道就画几条，下面跟着几簇紫焰
function marks(ctx,t,T,viewer,m){const H=m.v22?.HERO?.iori;if(!H)return;for(const u of H.owners()){const b=u.v22State?.scars?.[t.id];if(!b||b.until<=T)continue;const R=t.radius||22,a=Math.min(1,(b.until-T)/.5),full=b.n>=GAME_CONFIG.heroParams.iori.P.max;ctx.save();ctx.translate(t.x,t.y);ctx.globalAlpha=a;for(let j=0;j<b.n;j++)flame(ctx,(j-(b.n-1)/2)*R*.95,R*.55,22+5*Math.sin(T*7+j*2),T,j+R,.9);for(let j=0;j<b.n;j++)gash(ctx,(j-(b.n-1)/2)*13,-R*1.05,-1.1,34,6,full?'#d946ef':VIOLET,'#ffffff');if(full){ctx.globalAlpha=a*(.55+.35*Math.sin(T*9));circle(ctx,0,-2,R+13,null,'#e879f9',3)}ctx.restore()}}
return{portrait,style,build,shot,fx,zone,over,marks,glow,pose};
});
})();
