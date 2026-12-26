/* V22 新英雄的外观引擎：头像工具、3D 模型的姿势与动作、弹道、地面特效。只影响画面，不参与战斗结算。
 * 具体英雄的画法由外观包提供（lol-heroes-v22-models.js），用 HeroesV22Art.add(工具=>外观包) 登记。
 * 模型坐标：正面朝 -z；手臂 rotation.x 为正 = 向前抬；身体 rotation.x 为负 = 前倾。
 * 武器挂在手上，沿手臂方向（-y）伸出，rotation.x 为正 = 武器向前上方翘。 */
(()=>{'use strict';
const TAU=Math.PI*2,c01=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-c01(x),3),bell=x=>Math.sin(c01(x)*Math.PI),mix=(a,b,k)=>a+(b-a)*c01(k);

// ═════════ 头像 ═════════
const face=(skin,o={})=>`<path d="M84 122H116V146H84Z" fill="${o.neck||skin}"/><ellipse cx="100" cy="96" rx="29" ry="35" fill="${skin}"/>`;
const eyes=(c,slant=0)=>`<path d="M79 ${88+slant}L94 ${90-slant}M106 ${90-slant}L121 ${88+slant}" stroke="#2a1c1c" stroke-width="3" stroke-linecap="round"/><path d="M80 98Q87 92 95 98Q87 103 80 98ZM105 98Q113 92 120 98Q113 103 105 98Z" fill="#fbf7f4"/><circle cx="87.6" cy="97.6" r="3.6" fill="${c}"/><circle cx="112.6" cy="97.6" r="3.6" fill="${c}"/><circle cx="87.6" cy="97.6" r="1.6" fill="#1a1518"/><circle cx="112.6" cy="97.6" r="1.6" fill="#1a1518"/>`;
const mouth=(c='#8a4a3e')=>`<path d="M92 118Q100 121 108 118" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const wrap=(id,a,b,body)=>`<svg viewBox="0 0 200 220"><defs><radialGradient id="p22${id}" cx="50%" cy="46%" r="50%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${a}" stop-opacity=".5"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><rect width="200" height="220" fill="url(#p22${id})"/>${body}</svg>`;
const PORTRAIT={},STYLE={},BUILD={},SHOT={},BASIC={},FXX={},ZONE={},OWNER={};
window.HERO_PORTRAITS_V22=PORTRAIT;

// ═════════ 3D 模型 ═════════
const skirt=(K,b,n,c1,c2,h=18,y=19,r=11)=>{for(let i=0;i<n;i++){const a=i/n*TAU;K.box(10,h,3.5,i%2?c1:c2,Math.sin(a)*r,y,Math.cos(a)*r,b.body,0,a,0)}};
const eyesOf=(K,b,c)=>{for(const s of[-1,1])K.box(4,2.2,1.5,c,s*4.5,63,-11.4,b.body,0,0,0,c)};
const hand=(K,b,i)=>{const g=new K.G;g.position.set(0,-22,-1);b.arms[i].add(g);return g};

// 各风格的待机姿势
const IDLE={dual:{ra:.5,la:.5,rz:.2,lz:-.2,wr:.95,wl:.95},claw:{ra:.6,la:.6,rz:.28,lz:-.28,wr:.35,wl:.35},single:{ra:.5,la:.35,rz:.15,lz:-.15,wr:1.5,wl:.2},caster:{ra:.55,la:.55,rz:.18,lz:-.18,wr:-.4,wl:-.4},bow:{ra:.7,la:.95,rz:-.1,lz:.05,wr:0,wl:.1},guns:{ra:.75,la:.75,rz:.1,lz:-.1,wr:.65,wl:.65},cannon:{ra:1.75,la:1.2,rz:.12,lz:.45,wr:0,wl:0},rifle:{ra:.8,la:1.05,rz:-.12,lz:.5,wr:.45,wl:0},wrist:{ra:.62,la:.4,rz:.16,lz:-.14,wr:0,wl:0}};
// 技能动作：q 为 0～1 的进度，直接改写姿势 p
const swing=(p,q,s)=>{const w=eo(q/.75);p.ra=1.45;p.la=1.3;p.rz=.1;p.lz=-.1;p.wr=.3;p.wl=.3;p.yaw=s*(-1.15+2.4*w);p.lean=-.18*bell(q);p.dy=-3*bell(q)};
const ACT={
 slash0:(p,q)=>swing(p,q,1),slash1:(p,q)=>swing(p,q,-1),
 spin(p,q){p.yaw=-TAU*eo(q);p.ra=p.la=1.45;p.rz=1.05;p.lz=-1.05;p.wr=p.wl=.15;p.dy=-4*bell(q)},
 lunge(p,q){const b=bell(Math.min(1,q*1.1));p.lean=-.55*b;p.ra=q<.5?-.7*b:1.6*b+.4;p.la=-.6*b+.3;p.dz=-7*b;p.dy=-4*b},
 throw(p,q){if(q<.35){const w=eo(q/.35);p.ra=.5+2.1*w;p.rz=.35;p.lean=.08*w}else{const w=eo((q-.35)/.3);p.ra=2.6-1.5*w;p.rz=.35-.3*w;p.lean=-.16*bell((q-.35)/.65);p.wr=.6}},
 raise(p,q){const u=q<.75?eo(q/.3):1-eo((q-.75)/.25);p.ra=p.la=.5+2.4*u;p.rz=.2+.25*u;p.lz=-.2-.25*u;p.dy=3*u},
 cast(p,q){const u=bell(q);p.ra=p.la=.55+1.1*u;p.rz=.05;p.lz=-.05;p.lean=-.1*u},
 fade(p,q){const u=bell(q);p.dy=-7*u;p.ra=p.la=1.5*u+.4;p.rz=-.6*u;p.lz=.6*u;p.lean=-.12*u},
 roar(p,q){const u=bell(q);p.ra=p.la=.3+.5*u;p.rz=.3+.9*u;p.lz=-.3-.9*u;p.lean=.22*u;p.dy=2*u},
 tail(p,q){p.tail=eo(q/.5)*(1-eo((q-.6)/.4));p.yaw=-.7+1.5*eo(q/.7);p.lean=-.28*bell(q);p.dy=-3*bell(q);p.ra=p.la=.2},
 sink(p,q){p.dy=-46*eo(q);p.ra=p.la=1.2},
 burst(p,q){const u=bell(q);p.dy=16*u;p.ra=p.la=.6+2*u;p.rz=.3+.6*u;p.lz=-.3-.6*u;p.lean=.1*u},
 cleave(p,q){p.dy=26*bell(Math.min(1,q/.8));if(q<.6){const w=eo(q/.4);p.ra=.5+2.6*w;p.la=.4+2*w;p.lean=.14*w;p.wr=.4}else{const w=eo((q-.6)/.2);p.ra=3.1-2.6*w;p.la=2.4-1.8*w;p.lean=-.45*w*(1-eo((q-.85)/.15));p.wr=.4}},
 pounce(p,q){p.dy=24*bell(q);p.lean=-.55*bell(q);if(q<.55){p.ra=p.la=.6+1.9*eo(q/.4)}else{p.ra=p.la=2.5-1.9*eo((q-.55)/.3)}p.rz=.35;p.lz=-.35},
 swarm(p){p.hide=true},
 shoot(p,q,st){const r=bell(Math.min(1,q/.5));if(st==='guns'){p.ra=1.55+.35*r;p.la=1.3;p.wr=p.wl=0;p.lean=.08*r}else if(st==='rifle'){p.ra=1.52+.12*r;p.la=1.5;p.rz=-.12;p.lz=.5;p.wr=.03;p.lean=.09*r;p.dz=4*r;p.fire=1-c01(q/.45)}else if(st==='wrist'){p.ra=1.55+.3*r;p.rz=0;p.la=.2;p.lz=-.4;p.lean=.05*r;p.dz=2.5*r;p.fire=1-c01(q/.45)}else if(st==='bow'){p.la=1.55;p.ra=1.5-.8*eo(q/.25);p.rz=-.35+.6*eo(q/.25);p.wl=0;p.loose=1;p.lean=.06*r}else{p.lean=.1*r;p.dz=4*r;p.fire=1-q}},
 barrage(p,q,st,T){const k=Math.sin(T*42);p.ra=1.5+.12*k;p.la=1.5-.12*k;p.rz=.12;p.lz=-.12;p.wr=p.wl=0;p.lean=.07;p.dz=1.6*Math.abs(k);p.wheel=3},
 leap(p,q){p.dy=30*bell(q);p.lean=-.3*bell(q);p.ra=.9;p.la=1.2;p.cape=1.2*bell(q)},
 mortar(p,q){const u=q<.35?eo(q/.35):1-eo((q-.6)/.4);p.tilt=.75*u;const k=q>.35?bell((q-.35)/.4):0;p.dz=5*k;p.dy=-3*k;p.lean=.12*k;p.fire=q>.33?1-c01((q-.33)/.35):0},
 aim(p,q){p.ra=1.54;p.la=1.52;p.rz=-.12;p.lz=.5;p.wr=.02;p.lean=-.07;p.dy=-6*eo(q/.15);p.aim=1},
 // 菲兹 E：双手撑着三叉戟倒立
 handstand(p){p.ra=p.la=Math.PI;p.rz=.12;p.lz=-.12;p.wr=p.wl=0;p.tail=.4},
 recoil(p,q){p.dy=22*bell(q);p.lean=.35*bell(q);p.dz=4*bell(q);p.fire=1-c01(q/.4);p.ra=2;p.la=1.6}
};
// 普攻动作：k<1 前摇，1～2 后摇
function strikePose(p,st,k,flip){const w=k<1?eo(k):0,r=k>=1?eo(k-1):0,b=k>=1?bell(k-1):0;
 if(st==='dual'||st==='claw'){const m=flip?'la':'ra',z=flip?'lz':'rz',s=flip?-1:1;if(k<1){p[m]=.6+1.9*w;p[z]=s*(.25+.35*w);p.yaw=s*.3*w;p.lean=.05*w}else{p[m]=2.5-1.9*r;p[z]=s*(.6-.75*r);p.yaw=s*(.3-.75*b);p.lean=.05-.25*b;p.dz=-6*b}p.wr=p.wl=.35}
 else if(st==='single'){if(k<1){p.ra=.5+2.2*w;p.wr=1.5-1*w;p.lean=.06*w}else{p.ra=2.7-2*r;p.wr=.5;p.lean=.06-.3*b;p.dz=-6*b}}
 else if(st==='caster'){if(k<1){p.ra=.55+.3*w;p.rz=.18+.3*w}else{p.ra=.85+.8*b;p.rz=.48-.4*b;p.lean=-.1*b;p.wr=.6*b}}
 else if(st==='bow'){p.la=1.55;p.wl=0;p.yaw=.25;if(k<1){p.ra=1.5;p.rz=-.35+.25*w;p.draw=w}else{p.ra=1.5-.5*r;p.rz=-.1+.35*b;p.loose=1;p.lean=.05*b}}
 else if(st==='guns'){const m=flip?'la':'ra',n=flip?'la':'ra';p.ra=p.la=1.45;p.wr=p.wl=.05;if(k>=1)p[n]=1.45+.35*b;p.lean=.04*b;p.wheel=1.5}
 else if(st==='rifle'){const w2=k<1?eo(k/.5):1-eo((k-1.45)/.55);p.ra=.8+.72*w2;p.la=1.05+.45*w2;p.wr=.45-.42*w2;p.lean=.06*b;p.dz=3*b;p.fire=k>=1?1-c01((k-1)/.45):0;p.wheel=1.5}
 else if(st==='wrist'){const w2=k<1?eo(k/.6):1-eo((k-1.5)/.5);p.ra=.62+.93*w2+.18*b;p.rz=.16*(1-w2);p.lz=-.14-.25*w2;p.yaw=.18*w2;p.lean=.04*b;p.dz=1.5*b;p.fire=k>=1?1-c01((k-1)/.45):0;p.draw=w2}
 else if(st==='cannon'){if(k<1){p.tilt=-.05*w;p.dy=-2*w}else{p.dz=6*b;p.lean=.13*b;p.dy=-2*b;p.fire=1-r}}}
function apply(b,U,I){const H=U.hero,A=b.arms||[],body=b.body;if(!body||!A[1])return;
 if(!b.v22P){const K=window.HeroPoseV20.kit(b);if(!K)return;const P=b.v22P={glow:K.glow};b.v22Color=(GAME_CONFIG.heroes[H].color||'').slice(1).toLowerCase();BUILD[H](b,K,P);if(b.weapon)b.weapon.visible=false;if(P.scale)body.scale.setScalar(P.scale)}
 const P=b.v22P,st=STYLE[H],S=U.v22State||{},an=S.anim,T=an?I-an.at:99,fy=body.rotation.y,br=Math.sin(I*2.2),W=P.w||[];
 if(b.weapon)b.weapon.visible=false;
 const p={rz:0,lz:0,wr:0,wl:0,lean:0,yaw:0,dy:0,dz:0,tail:0,cape:0,wheel:0,draw:0,tilt:0,fire:0,...IDLE[st]};p.ra+=.04*br;p.la-=.04*br;
 const own=OWNER[H];
 if(own.hidden?.(S)){if(b.root)b.root.visible=false;return}
 const tl=U.attackTimeline,at=tl&&tl.started!=null?I-tl.started:-1,aw=Math.max(.05,tl?.windup||.22),ar=Math.max(.12,tl?.recovery||.18);
 const act=own.acting?.(S,H);
 if(act&&ACT[act])ACT[act](p,.5,st,I);
 else if(an&&T<an.dur&&ACT[an.kind])ACT[an.kind](p,T/an.dur,st,I);
 else if(U.castWindup>0&&U.pendingCast&&(st==='rifle'||st==='wrist')&&own.level?.(H,U.pendingCast.i)!==false){p.ra=1.52;p.rz=st==='rifle'?-.12:0;p.la=st==='rifle'?1.5:.2;p.lz=st==='rifle'?.5:-.4;p.wr=.03;p.draw=1}
 else if(U.castWindup>0&&U.pendingCast&&(st==='bow'||st==='cannon')){p.la=1.55;p.wl=0;p.yaw=st==='bow'?.25:0;if(st==='bow'){p.ra=1.5;p.rz=-.3;p.draw=1}else p.tilt=U.pendingCast.i===2?0:.6}
 else if(U.castWindup>0&&U.pendingCast){p.ra=1.9;p.rz=.3;p.lean=.06}
 else if(at>=0&&at<aw+ar){if(P.key!==tl.started){P.key=tl.started;P.flip=!P.flip}const k=at<aw?at/aw:1+(at-aw)/ar;if(!own.strike?.(H,p,S,k,tl,I))strikePose(p,st,k,P.flip)}
 else own.ready?.(H,p,S,I);/* 强化普攻待发时的架势 */
 const flip=own.flip?.(H,S,I)||0;/* 倒立：0 正着，1 头朝下，整个人抬高到手里的武器正好点地 */
 body.rotation.x=p.lean*(1-flip);body.rotation.z=Math.PI*flip;body.rotation.y=fy+p.yaw;body.position.set(0,body.position.y+.7*br+p.dy*(1-flip)+(P.flipLift||80)*flip,p.dz);
 A[1].rotation.set(p.ra,0,p.rz);A[0].rotation.set(p.la,0,p.lz);
 if(W[1])W[1].rotation.set(p.wr,p.wy||0,0);if(W[0])W[0].rotation.set(p.wl,0,0);
 // 随身部件
 const run=U.moving||U.dest?1:0,sway=Math.sin(I*3)*.12;
 (P.ribbons||[]).forEach((g,i)=>{g.rotation.x=-.15-.35*run+Math.sin(I*3.4+i)*.16;g.rotation.z=Math.sin(I*2.3+i*1.4)*.12});
 if(P.pony)P.pony.rotation.x=sway-.3*run;
 (P.bells||[]).forEach((g,i)=>{g.rotation.x=-(i?p.ra:p.la)*.75+Math.sin(I*5+i)*.15;g.rotation.z=Math.sin(I*4+i)*.12});
 if(P.tail)P.tail.forEach((g,k)=>{g.rotation.x=(k?-.42:.25)-p.tail*(k?.32:1.3)+Math.sin(I*2.4+k*.6)*.05;g.rotation.z=Math.sin(I*1.8+k*.5)*.06});
 if(P.tailF){P.tailF.rotation.y=Math.sin(I*3.2)*.3;P.tailF.rotation.x=.1*Math.sin(I*2)}
 (P.wings||[]).forEach(w=>{const f=Math.sin(I*(U.displacement?22:6))*.35;w.g.rotation.y=w.s*(.35+f)});
 (P.orbs||[]).forEach((g,i)=>{g.rotation.y=I*3;g.scale.setScalar(1+.18*Math.sin(I*7+i)+(an&&T<.3?.7:0))});
 (P.cape||[]).forEach((g,i)=>{g.rotation.x=-.12-.35*run-p.cape*.7+Math.sin(I*2.6+i)*.07});
 if(P.wheels){P.spin=(P.spin||0)+(p.wheel||(S.blaze||S.rev?1:.08))*.35;P.wheels.forEach((g,i)=>g.rotation.y=P.spin*(i?1:-1))}
 if(P.string){const d=p.draw*13;P.string.position.y=13+d;if(P.bolt){P.bolt.visible=!p.loose;P.bolt.position.y=-6+d}}
 if(P.cannon){P.cannon.rotation.x=p.tilt;P.cannon.position.z=2+p.dz}
 if(P.muzzle)P.muzzle.scale.setScalar(.4+1.9*p.fire);
 const hot=own.glow?own.glow(H,S,I,p,U):.4;own.pose?.(H,P,p,S,I,U);
 for(const g of P.glow)g.emissiveIntensity=.45+hot+.1*Math.sin(I*4)}
// 自己带整套挥击动作的普攻，不再套用“武器伸到目标身上”的通用贴合
window.HeroesV22Models={has:id=>!!BUILD[id],apply,ownStrike:u=>!!OWNER[u.hero]?.swinging?.(u)};

// ═════════ 弹道 ═════════
const lw=(v,s)=>Math.max(v/s,v*.6);
function streak(ctx,len,c,w,s){const g=ctx.createLinearGradient?.(-len,0,0,0);if(g){g.addColorStop(0,c+'00');g.addColorStop(1,c)}ctx.strokeStyle=g||c;ctx.lineWidth=lw(w,s);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(0,0);ctx.stroke()}
const poly=(ctx,pts,fill,stroke,w=1.5)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const circle=(ctx,x,y,r,fill,stroke,w=3)=>{ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
const zig=(ctx,x,y,x1,y1,n,amp,seed)=>{ctx.beginPath();ctx.moveTo(x,y);const dx=x1-x,dy=y1-y,l=Math.hypot(dx,dy)||1;for(let k=1;k<n;k++){const j=Math.sin(seed*7.3+k*2.9)*amp;ctx.lineTo(x+dx*k/n-dy/l*j,y+dy*k/n+dx/l*j)}ctx.lineTo(x1,y1);ctx.stroke()};
const lob=(z,T,at,h=150)=>{const k=c01((T-z.start)/Math.max(.05,at-z.start));return{x:mix(z.x0,z.x,k),y:mix(z.y0,z.y,k)-h*bell(k),k}};
const prev=window.drawCombatProjectile;
window.drawCombatProjectile=function(ctx,p,scale=1){const src=p.visualSource||p.source,basic=p.basic?BASIC[src?.hero]:null,kind=p.v22||(typeof basic==='function'?basic(p):basic);const paint=kind&&(OWNER[src?.hero]?.shot?.[kind]||SHOT[kind]);if(!paint)return prev?.(ctx,p,scale);if(p.life<=0)return;ctx.save();
 if(kind==='hook'&&src){ctx.strokeStyle='#8a9099';ctx.lineWidth=lw(5,scale);ctx.setLineDash?.([10,6]);ctx.beginPath();ctx.moveTo(src.x,src.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.setLineDash?.([])}
 ctx.translate(p.x,p.y);ctx.rotate(p.target?Math.atan2(p.target.y-p.y,p.target.x-p.x):Math.atan2(p.dy||0,p.dx||1));paint(ctx,p,scale,src);ctx.restore()};

// ═════════ 地面特效 ═════════
window.createHeroesV22Fx=function(m,env,DEF){
 const now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0);
 const FX={
  trail(ctx,f,k,c){const g=ctx.createLinearGradient?.(0,0,f.len,0);if(g){g.addColorStop(0,rgba(c,0));g.addColorStop(1,rgba(c,.75))}ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;ctx.fillStyle=g||c;const w=(f.big?46:26)*(1-k*.6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(f.len,-w);ctx.lineTo(f.len+20,0);ctx.lineTo(f.len,w);ctx.closePath();ctx.fill()},
  cut(ctx,f,k,c){ctx.translate(f.x,f.y);ctx.rotate(f.a+.6);ctx.globalAlpha=1-k;for(const[w,col]of[[f.big?16:11,c],[f.big?6:4,'#ffffff']]){ctx.strokeStyle=col;ctx.lineWidth=w*(1-k);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-f.r*(.4+.6*eo(k*3)),-6);ctx.quadraticCurveTo(0,14,f.r*(.4+.6*eo(k*3)),-6);ctx.stroke()}},
  ring(ctx,f,k,c){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*(.55+.45*eo(k*2)),rgba(c,.16*(1-k)),rgba(c,.95),(f.big?9:5)*(1-k)+1)},
  puff(ctx,f,k,c){ctx.globalAlpha=(1-k)*.8;for(let j=0;j<7;j++){const a=j*TAU/7;circle(ctx,f.x+Math.cos(a)*f.r*k,f.y+Math.sin(a)*f.r*k*.7,16*(1-k*.4),rgba(c,.45))}},
  mark(ctx,f,k,c){ctx.globalAlpha=.4+.6*k;circle(ctx,f.x,f.y,f.r*(1.5-.5*k),rgba(c,.12),rgba(c,.95),4)},
  web(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.translate(f.x,f.y);ctx.strokeStyle='#e8fbff';ctx.lineWidth=2.4;const R=f.r*(1.15-.3*eo(k*2));for(let j=0;j<8;j++){const a=j*TAU/8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R);ctx.stroke()}for(const q of[.35,.65,1]){ctx.beginPath();for(let j=0;j<=8;j++){const a=j*TAU/8;ctx[j?'lineTo':'moveTo'](Math.cos(a)*R*q,Math.sin(a)*R*q)}ctx.strokeStyle=rgba(c,.95);ctx.stroke()}},
  boom(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*eo(k*1.8),`rgba(255,140,50,${.5*(1-k)})`,'rgba(255,214,140,.95)',(f.big?9:5)*(1-k)+1);for(let j=0;j<9;j++){const a=j*TAU/9+.4*j,r=f.r*.8*eo(k*1.4);circle(ctx,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r-14*bell(k),(f.big?14:9)*(1-k),j%2?'#ffb35a':'#6a5038')}},
  burst(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.translate(f.x,f.y);ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=7*(1-k);for(let j=0;j<10;j++){const a=j*TAU/10;ctx.beginPath();ctx.moveTo(Math.cos(a)*f.r*k,Math.sin(a)*f.r*k);ctx.lineTo(Math.cos(a)*f.r*(.5+k),Math.sin(a)*f.r*(.5+k));ctx.stroke()}},
  line(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.strokeStyle='#ffe0a8';ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x1,f.y1);ctx.stroke()},
  arc(ctx,f,k,c,u){ctx.translate(f.x??u.x,f.y??u.y);ctx.globalAlpha=1-k;const half=f.cone/2,a0=f.a-half,sw=f.cone*eo(k*2.4);ctx.beginPath();ctx.arc(0,0,f.r,a0,a0+sw);ctx.arc(0,0,f.r*.45,a0+sw,a0,true);ctx.closePath();const g=ctx.createRadialGradient?.(0,0,f.r*.4,0,0,f.r);if(g){g.addColorStop(0,rgba(c,0));g.addColorStop(1,rgba(c,.7))}ctx.fillStyle=g||rgba(c,.5);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.arc(0,0,f.r,a0,a0+sw);ctx.stroke()},
  flash(ctx,f,k,c,u){ctx.translate(u.x+Math.cos(f.a)*34,u.y+Math.sin(f.a)*34);ctx.globalAlpha=1-k;circle(ctx,0,0,30*(1-k),rgba(c,.6),'#ffffff',3)},
  fan(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;if(f.big){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,f.r*eo(k*2.4),-f.cone/2,f.cone/2);ctx.closePath();ctx.fillStyle='rgba(255,160,70,.55)';ctx.fill()}ctx.lineCap='round';for(let j=0;j<(f.big?11:5);j++){const a=(Math.sin((f.seed||0)*5.1+j*2.7))*f.cone/2,r0=f.r*(.15+.7*c01(k*1.2)),r1=r0+f.r*.22;ctx.strokeStyle=j%2?'#fff1d0':'#ff8f3a';ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke()}}
 };

 return function draw(ctx,viewer){const T=now();for(const u of units()){const s=u.v22State;if(!s)continue;const id=DEF[u.hero]?u.hero:u.chainState?.borrow?.hero,c=(DEF[id]||DEF[u.hero])?.color||'#ffffff',ally=!viewer||u.team===viewer.team,seen=ally||!!m.blurred?.(u)/* 人消失了，留下的特效还看得到 */||env.visibleTo?.(viewer,u)!==false,near=p=>ally||Math.hypot(p.x-viewer.x,p.y-viewer.y)<1100+(p.reach||0)/* 顺着水面铺开的效果，中心可能在很远处 */;
  s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(const z of s.zones){if(!near(z)||(z.kind==='mine'||z.kind==='trap')&&!z.open&&!ally&&Math.hypot(z.x-viewer.x,z.y-viewer.y)>420)continue;ctx.save();((OWNER[id]||OWNER[u.hero])?.zone?.[z.kind]||ZONE[z.kind])?.(ctx,z,T,c,ally,u);ctx.restore()}
  if(seen||!alive(u))for(const f of s.fx){if(!seen&&!near(f.x===undefined?u:f))continue;const draw=(FXX[id]||FXX[u.hero])?.[f.kind]||FX[f.kind];if(!draw)continue;ctx.save();draw(ctx,f,(T-f.start)/f.life,c,u,FX);ctx.restore()}
  if(alive(u))(OWNER[id]||OWNER[u.hero])?.over?.(ctx,u,s,T,{id,near,seen,ally,alive,viewer,c,units})}
  // 目标身上的层数和标记
  for(const t of units()){if(!alive(t)||viewer&&t.team!==viewer.team&&env.visibleTo?.(viewer,t)===false)continue;for(const p of PACKS)p.marks?.(ctx,t,T,viewer,m)}}};
// 登记外观包：portrait 头像、style 姿势风格、build 模型、shot 弹道、basic 普攻弹道、fx/zone 特效、over 英雄身上的状态、marks 目标身上的标记、glow 发光强度、pose 部件微调
const PACKS=[];
const HELP={wrap,face,eyes,mouth,skirt,eyesOf,hand,streak,poly,lw,bell,mix,c01,eo,TAU,rgba,circle,zig,lob};
window.HeroesV22Art={add(make){const p=make(HELP);PACKS.push(p);Object.assign(PORTRAIT,p.portrait);Object.assign(STYLE,p.style);Object.assign(BUILD,p.build);Object.assign(SHOT,p.shot);Object.assign(BASIC,p.basic);Object.assign(ZONE,p.zone);for(const id in p.build){OWNER[id]=p;FXX[id]=p.fx}}};
})();
