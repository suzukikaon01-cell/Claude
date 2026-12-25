/* 狩猎笛侠的外观：选人头像、3D 模型、弹道和特效。造型是本作自己的设计，全部自绘，不使用原作的防具、武器外形、图标和标志。
 * 人：赭色头巾、青绿毡斗篷、皮围裙，腰后挂一面小铜鼓；武器：一人高的木杆大笛，前端是象牙色的喇叭口，侧面三根音管，白、红、蓝各管一个音。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手，武器沿手臂方向（-y）伸出。 */
(()=>{'use strict';
const ID='hunting_horn';
HeroesV22Art.add(({wrap,face,eyes,mouth,eyesOf,hand,poly,bell,mix,c01,eo,TAU,rgba,circle})=>{
const JADE='#58d6b4',PINE='#2c6a62',MOSS='#1f4a47',OCHRE='#d29a3e',RUST='#a8562e',HIDE='#6b4830',DARK='#3a2a20',IVORY='#efe2c4',COPPER='#c07c40',WOOD='#5c3b28';
const TONE={w:'#f2f6f4',r:'#ff6d5c',b:'#5fa8ff'},SONG={power:'#ff8a4a',guard:'#6fb4ff',mend:'#7be08a',haste:'#ffe066'};
// 音符：符头、符干、符尾，全部手画
const NOTE=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-24)" fill="${c}"/><path d="M6 -2V-26Q16 -22 15 -11" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>`;
const portrait={[ID]:wrap('hh','#1f6a5c','#08100f',`<path d="M198 216L144 90 162 80 212 196Z" fill="${WOOD}"/><path d="M166 120L153 92M180 150L166 120" stroke="#8a5c3c" stroke-width="5"/><path d="M186 58L172 96" stroke="${COPPER}" stroke-width="7" stroke-linecap="round"/><path d="M152 92L116 26Q134 -4 178 8Q200 34 178 74Z" fill="${IVORY}"/><path d="M116 26Q134 -4 178 8Q160 36 116 26Z" fill="#143a36"/><path d="M116 26Q134 -4 178 8Q160 36 116 26Z" fill="none" stroke="${COPPER}" stroke-width="6"/><path d="M128 49Q160 58 188 40M140 71Q162 76 184 64" stroke="${COPPER}" stroke-width="5" fill="none"/><path d="M184 66L200 58M178 80L196 74M170 92L190 90" stroke="${TONE.w}" stroke-width="8" stroke-linecap="round"/><path d="M178 80L196 74" stroke="${TONE.r}" stroke-width="8" stroke-linecap="round"/><path d="M170 92L190 90" stroke="${TONE.b}" stroke-width="8" stroke-linecap="round"/>
<path d="M8 220Q22 164 72 146H128Q180 164 194 220Z" fill="${PINE}"/><path d="M72 146L100 190 128 146 146 156 122 220H78L54 156Z" fill="${MOSS}"/><path d="M84 160H116L110 220H90Z" fill="${HIDE}"/><path d="M54 156Q100 206 146 156" stroke="${OCHRE}" stroke-width="6" fill="none"/><path d="M30 184L56 196M24 204L52 212M170 184L144 196M176 204L148 212" stroke="${JADE}" stroke-width="4" opacity=".6"/><circle cx="100" cy="184" r="8" fill="${COPPER}"/><circle cx="100" cy="184" r="3.4" fill="${DARK}"/>${face('#c98e66')}<path d="M71 100Q70 128 88 138Q100 144 112 138Q130 128 129 100Q124 118 112 118Q100 112 88 118Q76 118 71 100Z" fill="#4a3428"/>${mouth('#e0a98a')}<path d="M62 84Q56 40 100 36Q144 40 138 84Q118 70 100 70Q82 70 62 84Z" fill="${OCHRE}"/><path d="M66 66Q100 50 134 66M64 76Q100 60 136 76" stroke="${RUST}" stroke-width="3.4" fill="none"/><path d="M64 80Q46 84 40 112L30 146 46 138 54 152 66 112Z" fill="${OCHRE}"/><path d="M58 96Q50 112 46 138" stroke="${RUST}" stroke-width="3" fill="none"/><circle cx="66" cy="84" r="7" fill="${RUST}"/>${eyes('#2f9c86',2)}<path d="M112 104L122 112" stroke="#9a6242" stroke-width="2.6"/>${NOTE(28,54,1.05,TONE.w,-8)}${NOTE(56,24,.82,TONE.r,6)}${NOTE(22,96,.72,TONE.b,-14)}`)};
const style={[ID]:'single'};
const build={[ID](b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',PINE);K.recolor(b0,'e3c983',OCHRE);
 for(const a of b.arms){box(9.6,12,9.6,PINE,0,-5,0,a);box(9.8,8,9.8,HIDE,0,-16,0,a);box(10.6,2.2,10.6,COPPER,0,-12.4,0,a)}
 // 身体：毡衣、皮围裙、铜扣
 box(24,22,17.4,MOSS,0,42,0,b0);box(13,26,2.2,HIDE,0,36,-9.4,b0);box(26,4.6,19.6,DARK,0,31,0,b0);box(6.6,6.6,2.6,COPPER,0,31,-10.6,b0);for(const y of[40,47])box(3,3,1.6,COPPER,0,y,-10.8,b0);
 for(const s of[-1,1]){box(10,16,12,DARK,s*6.2,19,0,b0);box(10.8,9,14,HIDE,s*6.2,4,-1,b0);box(11.4,2.2,14.6,COPPER,s*6.2,9,-1,b0);box(8,13,2.6,HIDE,s*7.4,21,-8.4,b0,0,s*.24,0)}
 // 毡斗篷：肩上一圈，背后两片随步子摆动
 box(35,6,24,PINE,0,54,0,b0);box(29,5,21,'#3f8a7e',0,58,0,b0);box(36,2,25,JADE,0,50.6,0,b0);for(const s of[-1,1])box(8,12,20,PINE,s*16.4,48,0,b0,0,0,s*.22);
 P.cape=[-1,1].map(s=>{const g=new G;g.position.set(s*7.4,53,10.6);b0.add(g);box(14,35,2.2,s>0?PINE:'#357a70',0,-17,1.6,g,-.1,0,s*.05);box(14,2.6,2.8,JADE,0,-33,3.4,g,-.1,0,s*.05);box(2.2,20,2.6,OCHRE,0,-20,2,g,-.1,0,s*.05);return g});
 // 左肩木甲片，腰后小铜鼓
 for(let i=0;i<2;i++)box(14-2*i,4.6,17-2*i,i?WOOD:HIDE,-17-i*2,59-i*4.4,0,b0,0,0,.3);box(3.6,3.6,18,COPPER,-19,60.6,0,b0,0,0,.3);
 box(11,11,7,COPPER,11.4,32,11.4,b0,0,-.4,0);box(9,9,8,IVORY,11.6,32,11.8,b0,0,-.4,0);
 // 头巾：额前一道结，脑后两条垂带；短须
 box(24.4,9,23.4,OCHRE,0,71,.6,b0);box(18,5,18,'#e6b256',0,77,1.4,b0);box(25,2.6,24,RUST,0,68,.6,b0);box(22,7,4,OCHRE,0,64,10.6,b0);box(5,2,22,RUST,-4.6,78.6,1,b0,0,.42,0);box(5,2.2,22,'#c4852c',4.6,78.4,1,b0,0,-.42,0);box(6,3.4,6,COPPER,0,79.4,-1,b0);box(3.4,2.4,3.4,JADE,0,81.4,-1,b0,0,.78,0,'#2f9c86');box(5,19,1.6,IVORY,-13,80,5,b0,.5,.3,.42);box(1.4,19.6,2,RUST,-13,80,5,b0,.5,.3,.42);box(5,5,1.8,JADE,-16.6,87.6,9.4,b0,.5,.3,.42);box(6,6,4,RUST,9.6,69,11.6,b0,0,0,.5);
 P.ribbons=[-1,1].map(s=>{const g=new G;g.position.set(7.6+s*2.4,67,12.6);b0.add(g);box(4.6,24-4*s,1.6,s>0?OCHRE:RUST,0,-11,1,g,-.2,0,s*.1);return g});
 box(19,5,3,'#4a3428',0,54.6,-10.4,b0);box(23,8,4,'#4a3428',0,57,-8.6,b0);box(8,1.6,1.4,'#c98e66',0,57.4,-12,b0);eyesOf(K,b,'#48c9a8');
 // 大笛：木杆、铜箍、象牙色喇叭口，侧面三根音管
 const w=hand(K,b,1);box(4,30,4,WOOD,0,9,0,w);box(5.4,3,5.4,COPPER,0,23,0,w);box(3.2,6,3.2,IVORY,0,27,0,w);box(5,2.4,5,RUST,0,1,0,w);box(5,2.4,5,RUST,0,-5,0,w);
 const H=new G;H.position.y=-6;w.add(H);box(4.6,20,4.6,WOOD,0,-9,0,H);box(8,4,8,COPPER,0,-19,0,H);
 [[10,8],[13.4,8],[17.4,8],[22,7]].forEach(([s,h],i)=>{box(s,h,s,i%2?'#e2d0a8':IVORY,0,-24.6-i*7.2,0,H);box(s+1.6,1.8,s+1.6,COPPER,0,-28.4-i*7.2,0,H)});
 box(26,3.6,26,COPPER,0,-52,0,H);P.drum=box(20,2.4,20,JADE,0,-54.2,0,H,0,0,0,'#2f9c86');box(8,3,8,IVORY,0,-55,0,H);
 P.pipes=['w','r','b'].map((n,i)=>{const g=new G;g.position.set(0,-20,0);H.add(g);const z=(i-1)*5.4,l=22-i*4;box(4,l,4,COPPER,10.6+i*.4,-l/2-2,z,g,0,0,.26);return box(5,4.6,5,TONE[n],10.6+l*.13+i*.4,-l-1.4,z,g,0,0,.26,TONE[n])});
 P.horn=H;P.w=[hand(K,b,0),w]}};
// 三个姿势：扛在肩上走、双手抡、举到嘴边吹
function pose(id,P,p,S,I,U){const[L,R]=P.b.arms,W=P.w[1],body=P.b.body,tl=U.attackTimeline,at=tl?.started!=null?I-tl.started:-1,aw=Math.max(.05,tl?.windup||.22),ar=Math.max(.12,tl?.recovery||.18),an=S.anim,T=an?I-an.at:99,q=an?c01(T/an.dur):1,base=body.rotation.y-p.yaw;
 const run=U.moving||U.dest?1:0,step=Math.sin(I*9)*.3*run;let ra=1.25+.03*Math.sin(I*2.2)-step*.2,la=.3+step,rz=-.12,lz=-.16,wr=2.72,wz=.1,yaw=0,lean=-.03,dy=0,dz=0,puff=0,hold=true;
 const blow=(k,b)=>{ra=mix(1.25,1.72,k);la=mix(.4,1.86,k);rz=-.2*k;lz=.34*k;wr=mix(2.72,.62,k)-.18*b;wz=0;lean=mix(-.03,.13,k)-.2*b;dy=-2*b;puff=b};
 if(S.slam){const k=eo((I-S.slam.start)/Math.max(.05,(S.slam.at-S.slam.start)*.72)),h=c01((I-S.slam.at+.07)/.07);ra=mix(.9,3.05,k)-2.35*h;la=mix(.7,2.85,k)-2.1*h;rz=-.06;lz=.26;wr=mix(1.2,.5,k)-.3*h;wz=0;lean=.16*k-.62*h;dy=13*bell(k)-7*h;dz=-6*h}
 else if(an?.kind==='cleave'&&T<an.dur){const u=1-c01((T-.42)/.18);ra=mix(1.25,.7,u);la=mix(.3,.75,u);wr=mix(2.72,.2,u);wz=.1*(1-u);lz=.26*u;lean=-.46*u;dy=-7*u;dz=-6*u}
 else if(an?.kind==='blow'&&T<an.dur)blow(S.perf||S.solo?1:1-c01((q-.6)/.4),bell(c01(T/.26)));
 else if(an?.kind==='finale'&&T<an.dur){const u=1-c01((q-.65)/.35);blow(u,0);wr=mix(wr,.1,u);ra=mix(ra,1.5,u);lean=-.3*bell(c01(q*1.6));dz=5*bell(c01(q*2));puff=1.4*(1-q)}
 else if(S.solo||S.perf){blow(1,.12+.12*Math.sin(I*9));lean+=.04*Math.sin(I*7)}
 else if(an?.kind==='slash0'&&T<an.dur){const s=eo(q/.6),u=1-c01((q-.75)/.25);ra=mix(1.25,1.45,u);la=mix(.3,1.3,u);rz=.12*u;lz=-.1*u;wr=mix(2.72,.1,u);wz=0;yaw=(1.45-2.9*s)*u;lean=-.2*bell(q);dz=-4*bell(q)}
 else if(an?.kind==='raise'&&T<an.dur){const u=q<.6?eo(q/.35):1-eo((q-.6)/.4);ra=mix(1.25,2.7,u);la=mix(.3,2.4,u);wr=mix(2.72,.4,u);rz=-.08;lz=.2*u;dy=3*u;puff=.6*u}
 else if(at>=0&&at<aw+ar){const k=c01(at/aw),h=at>aw?c01((at-aw)/Math.max(.08,ar*.45)):0,back=at>aw?1-eo((at-aw-ar*.5)/(ar*.5)):1,f=P.flip?1:-1;ra=mix(1.25,mix(1.3,1.5,k),back);la=mix(.3,1.2,back*k);rz=.1*f*back;wr=mix(2.72,mix(1.6,.12,h),back*eo(k*1.4));wz=0;yaw=f*(1.05*eo(k)-2.15*eo(h))*back;lean=(.06*k-.3*bell(h))*back;dz=-5*bell(h);dy=-3*bell(h)}
 else{hold=false;if(U.castWindup>0){ra=2.2;la=1.6;wr=1;lz=.2;lean=.08}}
 R.rotation.set(ra,0,rz);L.rotation.set(la,0,lz);W.rotation.set(wr,0,wz);body.rotation.y=base+yaw;body.rotation.x=lean;body.position.y+=dy-p.dy;body.position.z=dz;P.horn.scale.set(1+.12*puff,1+.05*puff,1+.12*puff);
 if(hold)(P.cape||[]).forEach(g=>g.rotation.x-=.16+.3*Math.min(1,Math.abs(yaw)));
 // 已经记下的音符，对应的音管亮得更大一点
 const notes=(I-(S.noteAt??-99)<12&&S.notes)||[];P.pipes.forEach((m,i)=>m.scale.setScalar(notes.includes('wrb'[i])?1.35:1))}
const glow=(id,S,I)=>S.solo?1.4:S.perf?1.1:.25+.25*((I-(S.noteAt??-99)<25&&S.songs?.length)||0);

const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const radial=(ctx,r0,r,...stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
const quaver=(ctx,x,y,s,c,tilt=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);for(const[col,w]of[['rgba(10,28,26,.75)',6.4],[c,3]]){ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(0,0,w>4?8.4:6.6,w>4?6.4:4.6,-.42,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(5.6,-2);ctx.lineTo(5.6,-24);ctx.quadraticCurveTo(15,-20,14,-10);ctx.stroke()}ctx.restore()};
// 声波圈：边缘带起伏，像琴弦在抖
const ripple=(ctx,r,amp,n,ph,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let j=0;j<=72;j++){const a=j*TAU/72,q=r+amp*Math.sin(a*n+ph);ctx[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.stroke()};
const shot={
 // 收尾音波：三层向前推的弧，中间带着音符
 'horn-wave'(ctx,p,s){const r=p.radius||85,T=p.traveled||p.life||0;for(const[x,k,c,w]of[[-74,.7,rgba(JADE,.35),7],[-38,.86,rgba(JADE,.65),9],[0,1,'#eafff8',8]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-26*k,-r*k);ctx.quadraticCurveTo(x+34*k,0,x-26*k,r*k);ctx.stroke()}ctx.fillStyle=rgba(JADE,.2);ctx.beginPath();ctx.moveTo(-100,-r*.6);ctx.quadraticCurveTo(-60,0,-100,r*.6);ctx.lineTo(-26,r);ctx.quadraticCurveTo(34,0,-26,-r);ctx.closePath();ctx.fill();quaver(ctx,-46,-r*.4,1.1,TONE.w,1.4);quaver(ctx,-58,r*.32,1,OCHRE,1.7)}
};
const float=(ctx,f,k,c,u)=>{ctx.globalAlpha=k<.7?1:1-(k-.7)/.3;quaver(ctx,u.x+44,u.y-44-34*eo(k),1.05+.35*bell(c01(k*3)),c,.12*Math.sin(k*9))};
const fx={
 'note-w':(ctx,f,k,c,u)=>float(ctx,f,k,TONE.w,u),'note-r':(ctx,f,k,c,u)=>float(ctx,f,k,TONE.r,u),'note-b':(ctx,f,k,c,u)=>float(ctx,f,k,TONE.b,u),
 // 凑成旋律：三个音符收拢成一枚
 tune(ctx,f,k,c,u){const col=SONG[f.song]||JADE,x=u.x-60,y=u.y-52;ctx.globalAlpha=k<.75?1:1-(k-.75)/.25;const g=eo(k*2.6);if(k<.42)['w','r','b'].forEach((n,j)=>quaver(ctx,x+(j-1)*30*(1-g),y-10*bell(c01(k*2.4)),1,TONE[n]));else{const b=1+.5*bell(c01((k-.42)*3));circle(ctx,x,y-10,26*b,rgba(MOSS,.8),col,4);quaver(ctx,x-4,y-2,1.15*b,col)}},
 sweep(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);const h=f.cone/2,go=eo(k*2.2),to=h-f.cone*go;ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(0,0,f.r,to,h);ctx.arc(5,0,f.r*.5,h,to,true);ctx.closePath();ctx.fillStyle=radial(ctx,f.r*.45,f.r,[0,rgba(JADE,0)],[.7,rgba(JADE,.4)],[1,'rgba(240,255,250,.85)'])||rgba(JADE,.45);ctx.fill();ctx.strokeStyle='#f4fffb';ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.arc(0,0,f.r,to,h);ctx.stroke();for(const q of[.82,.66])ripple2(ctx,f.r*q,to,h,rgba(IVORY,.7),2.6)},
 slam(ctx,f,k){ctx.translate(f.x,f.y);const out=k<.3?1:1-(k-.3)/.7,go=eo(k*3);ctx.globalAlpha=out;ctx.beginPath();ctx.arc(0,0,f.r*go,0,TAU);ctx.fillStyle=radial(ctx,0,f.r,[0,rgba(OCHRE,.5)],[.5,rgba(JADE,.22)],[1,rgba(JADE,.06)])||rgba(JADE,.2);ctx.fill();ripple(ctx,f.r*go,5*(1-k),14,k*20,'#eafff8',6*out+1);circle(ctx,0,0,f.core*(.6+.4*go),rgba(IVORY,.4*out),OCHRE,5*out+1);for(let j=0;j<7;j++){const a=j*TAU/7+.25+.22*Math.sin(j*4.7),q=f.core*(.5+.2*((j*37)%5)/4),e=f.r*(.55+.32*((j*53)%7)/6),n=.1+.05*(j%3),m=j%2?1:-1,P=(d,t)=>[Math.cos(a+t)*d,Math.sin(a+t)*d];poly(ctx,[P(q*.35,-.12),P(q,m*n-.07),P((q+e)/2,-m*n*.6-.03),P(e,m*.03),P((q+e)/2,-m*n*.6+.03),P(q,m*n+.07),P(q*.35,.12)],'rgba(52,38,26,.62)')}for(let j=0;j<9;j++){const a=j*2.4,q=f.r*(.3+.6*k);circle(ctx,Math.cos(a)*q,Math.sin(a)*q-34*bell(k),6*(1-k)+1,j%2?'#8a7256':OCHRE)}},
 // 演奏的一拍
 beat(ctx,f,k,c,u){ctx.translate(f.x,f.y);const go=eo(k*2),r=f.r*(.25+.75*go),out=1-k,big=f.big;ctx.globalAlpha=out;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=radial(ctx,r*.3,r,[0,rgba(JADE,0)],[1,rgba(big?OCHRE:JADE,.3)])||rgba(JADE,.18);ctx.fill();ripple(ctx,r,(big?12:8)*out,12,k*16,big?'#fff0c8':'#eafff8',(big?9:7)*out+1);for(const q of[.84,.7])ripple(ctx,r*q,6*out,12,k*16+1,rgba(big?OCHRE:JADE,.75),3*out+1);const list=['w','r','b'];for(let j=0;j<6;j++){const a=j*TAU/6+k*.8;quaver(ctx,Math.cos(a)*r*.8,Math.sin(a)*r*.8-16,.85+.2*out,TONE[list[j%3]],a*.12)}},
 song(ctx,f,k){const col=SONG[f.song]||JADE;ctx.translate(f.x,f.y);ctx.globalAlpha=(1-k)*.8;const r=f.r*eo(k*1.6);ctx.setLineDash?.([18,14]);circle(ctx,0,0,r,null,col,f.big?6:4);ctx.setLineDash?.([])},
 mend(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;for(let j=0;j<6;j++){const a=j*TAU/6,x=Math.cos(a)*24,y=Math.sin(a)*13-44*k-8*(j%2),s=6;line(ctx,x-s,y,x+s,y,SONG.mend,3.6);line(ctx,x,y-s,x,y+s,SONG.mend,3.6)}},
 // 响音珠响一声
 echo(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const go=eo(k*2.2);circle(ctx,0,0,f.r,rgba(JADE,.24*(1-k)));ripple(ctx,f.r*(.3+.7*go),9*(1-k),10,k*18,'#eafff8',(f.big?8:6)*(1-k)+1);ripple(ctx,f.r*(.15+.6*go),6*(1-k),10,k*18+1,rgba(JADE,.9),4*(1-k)+1)},
 finale(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const L=190*eo(k*2);poly(ctx,[[24,-14],[L,-86],[L+26,0],[L,86],[24,14]],rgba(OCHRE,.35));for(let j=0;j<5;j++)line(ctx,40,(j-2)*7,L*.95,(j-2)*36,j%2?JADE:'#fff6dc',5*(1-k)+1)}
};
const ripple2=(ctx,r,a0,a1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();const n=24;for(let j=0;j<=n;j++){const a=a0+(a1-a0)*j/n,q=r+4*Math.sin(j*1.6);ctx[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.stroke()};
const zone={
 // 响音珠：半透明的声泡，里面浮着三个音符；外圈表示剩余时间
 bubble(ctx,z,T,c,ally){if(z.done)return;const left=z.until-T;if(left<=0)return;const k=eo((T-z.start)/.3),a=Math.min(1,left/.6),col=ally?JADE:'#ff7a68',hit=c01(1-(T-(z.rang??-9))/.25),life=GAME_CONFIG.heroParams[ID].W.duration;ctx.translate(z.x,z.y);ctx.globalAlpha=a;const r=z.r*k;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=radial(ctx,r*.2,r+1,[0,rgba(col,.05)],[.78,rgba(col,.12+.12*hit)],[1,rgba(col,.32)])||rgba(col,.14);ctx.fill();ripple(ctx,r,2.4+5*hit,9,T*3,rgba(col,.55),2.4);ctx.strokeStyle=rgba(col,.95);ctx.lineWidth=4.5;ctx.beginPath();ctx.arc(0,0,r-7,-Math.PI/2,-Math.PI/2+TAU*c01(left/life));ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,r*.8,-2.5,-1.9);ctx.stroke();for(let j=0;j<3;j++){const q=T*.7+j*TAU/3;quaver(ctx,Math.cos(q)*r*.42,Math.sin(q)*r*.3-6+5*Math.sin(T*2.4+j),1+.25*hit,TONE['wrb'[j]],.2*Math.sin(T*2+j))}}
};
function over(ctx,u,s,T,{seen,ally}){if(!seen)return;const p=GAME_CONFIG.heroParams[ID],col=ally?JADE:'#ff6a5a';ctx.save();
 if(s.slam){const q=p.Q,x=u.x+Math.cos(s.slam.a)*q.slam_reach,y=u.y+Math.sin(s.slam.a)*q.slam_reach,k=c01((T-s.slam.start)/(s.slam.at-s.slam.start));circle(ctx,x,y,q.slam_radius,rgba(col,.1),rgba(col,.75),3);circle(ctx,x,y,q.slam_radius*k,rgba(col,.12));circle(ctx,x,y,q.slam_core,rgba(OCHRE,.2),rgba(OCHRE,.95),3)}
 if(s.solo){const r=p.R,k=c01((T-s.solo.start)/(s.solo.until-s.solo.start));ctx.save();ctx.translate(u.x,u.y);ctx.rotate(s.solo.a);ctx.fillStyle=rgba(col,.08+.1*k);ctx.fillRect(30,-r.width/2,r.range-30,r.width);ctx.strokeStyle=rgba(col,.35+.4*k);ctx.lineWidth=3;ctx.setLineDash?.([16,12]);ctx.strokeRect(30,-r.width/2,r.range-30,r.width);ctx.setLineDash?.([]);ctx.restore();circle(ctx,u.x,u.y,r.radius,null,rgba(col,.5),3)}
 // 吹奏时绕身的谱线
 if(s.perf||s.solo){ctx.translate(u.x,u.y);for(let j=0;j<3;j++)ripple(ctx,46+j*8,3,6,T*8+j,rgba(j===1?OCHRE:JADE,.7),2.2);for(let j=0;j<3;j++){const a=T*4+j*TAU/3;quaver(ctx,Math.cos(a)*54,Math.sin(a)*30-26,.9,TONE['wrb'[j]])}}
 ctx.restore()}
// 身上带着旋律增益的人：脚下几小段彩色弧，剩余越久弧越长
const BUFF={HORN_POWER:SONG.power,HORN_GUARD:SONG.guard,HORN_HASTE:SONG.haste};
function marks(ctx,t,T,viewer,m){if(t.type!=='hero'||!m.core?.statuses)return;let i=0;for(const key in BUFF){let left=0,boost=false;for(const s of m.core.statuses(t,key)){left=Math.max(left,s.endTime-T);boost||=/:2$/.test(s.uniqueKey||'')}if(!(left>0))continue;const r=(t.radius||22)+13+i*6,a0=Math.PI*.5-1.05*c01(left/8),a1=Math.PI*.5+1.05*c01(left/8);ctx.save();ctx.translate(t.x,t.y);ctx.strokeStyle='rgba(8,20,18,.55)';ctx.lineWidth=boost?7:5.5;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,r,a0,a1);ctx.stroke();ctx.strokeStyle=BUFF[key];ctx.lineWidth=boost?4.6:3;ctx.beginPath();ctx.arc(0,0,r,a0,a1);ctx.stroke();ctx.restore();i++}}
return{portrait,style,build,shot,basic:{},fx,zone,over,marks,glow,pose,swinging:()=>true,acting:()=>null,hidden:()=>false}});
})();
