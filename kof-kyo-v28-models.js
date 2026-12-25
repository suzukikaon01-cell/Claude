/* 草薙京的外观：选人头像、3D 模型、火焰特效。造型是本作自己的设计，全部自绘，不使用原作的立绘、图片、校服细节和标志。
 * 设计：炭黑短夹克翻着橘红里衬，米白内搭，宽布腰带，烟灰工装裤，露指手套；乱翘的深褐短发，一条拖着长尾的朱红头带。双手随出招燃起红焰。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyes,eyesOf,hand,poly,bell,mix,c01,eo,TAU,rgba,circle})=>{
const RED='#d8321a',FIRE='#ff6a2b',GOLD='#ffc04a',PALE='#fff1c8',COAL='#262a33',ASH='#4a5260',CREAM='#efe4d2',HAIR='#3b231c',HAIR2='#6d3f2a',BAND='#e8452a',LEATHER='#6e3a22';
const portrait={kyo:wrap('ky','#c2481a','#1a0a08',`<path d="M118 214Q96 150 130 112Q128 138 146 140Q136 84 160 26Q162 66 180 78Q176 46 190 30Q190 92 200 126V220H118Z" fill="#e23a1c"/><path d="M136 216Q122 168 146 136Q146 156 158 156Q150 104 166 66Q170 104 186 116Q196 170 192 220H136Z" fill="#ff8232"/><path d="M152 218Q142 184 160 158Q162 174 172 172Q168 136 176 116Q190 170 184 220H152Z" fill="#ffd561"/><path d="M0 60Q32 78 66 62L68 76Q36 98 4 82Q12 70 0 60ZM4 104Q36 108 66 72L72 80Q50 120 12 124Q18 114 4 104Z" fill="#d63a20"/><path d="M0 60Q32 78 66 62L67 68Q36 86 6 72Z" fill="#ff7a52"/><path d="M4 104Q36 108 66 72L69 76Q44 112 10 114Z" fill="#f2583a"/><path d="M12 220L30 170 74 144H126L166 166 186 220Z" fill="#2b303c"/><path d="M30 170L50 158 56 182 38 220H12Z" fill="#434a58"/><path d="M78 142L100 172 122 142 134 152 116 220H84L66 152Z" fill="#f3e9d8"/><path d="M84 148L100 168 116 148 100 156Z" fill="#cdbfa8"/><path d="M74 144L62 140 58 176 84 220H92L70 158ZM126 144L138 140 142 176 116 220H108L130 158Z" fill="#ff7434"/><path d="M74 144L62 126 48 160 66 178ZM126 144L138 126 152 160 134 178Z" fill="#4a5262"/><path d="M74 144L62 126 58 136 68 158ZM126 144L138 126 142 136 132 158Z" fill="#646e80"/><path d="M60 108Q48 58 72 40H128Q152 58 140 108L128 96H72Z" fill="#4a2a1f"/>${face('#edbb92',{neck:'#cf9670'})}<path d="M71 92Q64 66 66 58L52 56 64 42 56 26 78 30 84 10 100 24 116 8 122 28 146 24 136 42 150 54 134 60Q136 70 129 92L124 72H76Z" fill="#6b3b28"/><path d="M78 30L84 10 100 24 96 44 84 36ZM116 8L122 28 114 46 108 28ZM56 26L78 30 72 46Z" fill="#94563a"/><path d="M136 42L150 54 134 60ZM52 56L64 42 68 58Z" fill="#4a2a1f"/><path d="M67 62Q100 48 133 62L132 78Q100 64 68 78Z" fill="#e8452a"/><path d="M67 62Q100 48 133 62V67Q100 53 67 67Z" fill="#ff8a62"/><path d="M68 78Q100 64 132 78L131 82Q100 68 69 82Z" fill="#a34a2c" opacity=".45"/><path d="M86 34Q82 60 92 90Q98 72 98 52ZM112 36Q114 58 107 82Q124 70 124 52ZM74 44Q66 66 73 96Q82 78 84 60Z" fill="#6b3b28"/><path d="M88 40Q86 58 92 78Q95 66 95 52ZM75 52Q70 68 74 84Q79 72 80 60Z" fill="#94563a"/><path d="M68 62L56 58 58 84 69 80Z" fill="#b02a16"/>${eyes('#b8561c',-3)}<path d="M91 117Q101 122 112 114" stroke="#8a3f2e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M97 104L101 109 96 110" stroke="#c98d68" stroke-width="2" fill="none"/><path d="M134 184Q136 172 148 170H172Q184 172 184 186L180 206Q176 216 166 220H146Q136 214 134 204Z" fill="#7a4028"/><path d="M132 186Q132 174 143 174 152 174 152 186V196H132ZM150 184Q150 171 160 171 169 171 169 184V196H150ZM168 186Q168 174 177 174 186 176 186 188L184 198H168Z" fill="#edbb92"/><path d="M151 178V195M168.5 176V196" stroke="#b5764e" stroke-width="2.400"/><path d="M130 192Q158 202 188 192L184 206Q158 214 134 206Z" fill="#7a4028"/><path d="M146 200L176 196Q182 202 176 208L150 211Q142 208 146 200Z" fill="#edbb92"/><path d="M138 214Q160 222 180 212L176 220H142Z" fill="#ff9a45"/>`)};
const style={kyo:'claw'};
const build={kyo(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',COAL);K.recolor(b0,'e3c983',HAIR);
 // 尖发：把方块的上端捏成一个尖
 const spike=(w,h,d,c,x,y,z,rx,rz)=>{const o=box(w,h,d,c,x,y,z,b0,rx,0,rz),v=o.geometry?.attributes?.position;if(v){for(let i=0;i<v.count;i++)if(v.getY(i)>0){v.setX(i,v.getX(i)*.12);v.setZ(i,v.getZ(i)*.12)}else{v.setX(i,v.getX(i)*.72);v.setZ(i,v.getZ(i)*.72)}v.needsUpdate=true;o.geometry.computeVertexNormals?.()}return o};
 // 短夹克：敞开的前襟、翻出来的橘红里衬、立领、背后的斜向撞色
 box(17,22,15,CREAM,0,43,0,b0);for(const s of[-1,1]){box(8,23,17.6,COAL,s*9.4,43.5,.4,b0);box(2.2,21,2,FIRE,s*5.4,43,-8.9,b0,0,0,s*.06);box(8,9,4,ASH,s*7,53,-7.4,b0,0,s*.35,s*.18)}
 box(24,22,4,COAL,0,43.5,8.6,b0);box(5,24,1.2,FIRE,-3,43,10.8,b0,0,0,.5);box(18,5,5,ASH,0,55,8,b0);
 // 腰带和工装裤
 box(21,5.4,18,LEATHER,0,30,0,b0);box(21.6,2,18.6,RED,0,30,0,b0);box(6,6,3,GOLD,0,30,-9.4,b0);P.tails=[-1,1].map(s=>{const g=new G;g.position.set(-9,29,6+s*2);b0.add(g);box(4,15,1.6,s>0?RED:'#a82a18',0,-7,1,g,-.14,0,s*.12);return g});
 (b.legs||[]).forEach((l,i)=>{box(8.4,17,9,ASH,0,-5,0,l);box(9,3,9.6,COAL,0,-7,0,l);box(9,5.6,13.6,'#2a1a16',0,-15,-2,l);box(9.4,2,14,RED,0,-17.4,-2,l);box(3,5,8,'#5c6675',(i?1:-1)*4.8,-1,0,l)});
 // 头带和乱翘的头发
 box(20,6,19,HAIR,0,72.5,1,b0);box(14,4,13,HAIR,0,76.5,1,b0);box(20,13,6,HAIR,0,64,10.4,b0);for(const s of[-1,1])box(3.2,11,13,HAIR,s*11.2,65,3,b0);
 for(const[x,y,z,rx,rz,h,w,c]of[[0,83,3,-.35,0,13,11,HAIR2],[-6,81,-1,.2,.5,13,10,HAIR],[6,81,-1,.2,-.5,13,10,HAIR2],[-10,77,4,-.2,.95,13,10,HAIR2],[10,77,4,-.2,-.95,13,10,HAIR],[-5,79,9,-.9,.35,14,10,HAIR],[5,79,9,-.9,-.35,14,10,HAIR2],[0,73,12,-1.4,0,14,11,HAIR],[-7,70,11,-1.3,.7,12,9,HAIR],[7,70,11,-1.3,-.7,12,9,HAIR],
  [0,80,-6,.75,.12,12,9,HAIR],[-6.5,71,-12,2.95,.16,12,6.5,HAIR2],[1,71,-12.6,3,-.14,13,6,HAIR],[7,71.5,-12,2.95,-.2,10,6,HAIR2],[-11,67,-8,3.05,-.1,13,5,HAIR],[11,67,-8,3.05,.1,13,5,HAIR]])spike(w,h,w*.85,c,x,y,z,rx,rz);
 box(23.6,4.2,22.6,BAND,0,68.6,.4,b0);box(6,6,3,'#b02a16',0,68.6,13.4,b0);eyesOf(K,b,'#ffb24d');box(5,1.4,1.4,'#9c4a34',1,55,-11.6,b0);
 P.band=[-1,1].map(s=>{const g=new G;g.position.set(s*2.2,68,14);b0.add(g);box(4.2,17,1.4,s>0?BAND:'#c4331c',0,-8,1.6,g,-.16,0,s*.1);const g2=new G;g2.position.set(0,-16,3);g.add(g2);box(3.6,15,1.3,s>0?'#ff6a44':BAND,0,-7,1,g2,-.1,0,s*.16);g.tail=g2;return g});
 // 袖子、露指手套和拳头上的火
 P.flames=[];P.w=[0,1].map(i=>{const a=b.arms[i];box(10.4,14,11,COAL,0,-4,0,a);box(11,3,11.6,ASH,0,3.2,0,a,0,0,i?-.18:.18);box(10.2,3,10.2,FIRE,0,-11,0,a);box(8,6,8,'#e9b58d',0,-14.6,0,a);box(9,7.4,9,LEATHER,0,-20,0,a);box(9.4,2,9.4,GOLD,0,-17,0,a,0,0,0,'#c4622f');
  const g=hand(K,b,i),F=new G;g.add(F);F.position.y=2;for(const[w,h,c,e,x,z,r]of[[15,11,RED,'#ff3a10',0,0,0],[11,15,FIRE,'#ff6a1a',0,2,.5],[7,12,GOLD,'#ffb030',1,-2,1.1]])box(w,h,w,c,x,0,z,F,0,r,0,e);const lick=[];for(let j=0;j<4;j++){const q=new G;q.position.set(Math.cos(j*1.57)*5,0,Math.sin(j*1.57)*5);F.add(q);box(5,13,5,j%2?FIRE:GOLD,0,4,0,q,.2,j,.2,j%2?'#ff5a1a':'#ffb030');lick.push(q)}F.scale.setScalar(.01);P.flames[i]={F,lick,v:0};return g})}};

// 姿势：每一招一套，q 是这一招的进度；k75 / 鬼烧 / 七濑 抬腿
const MOVES={
 // 荒咬：左拳直进
 aragami(o,q){const w=eo(q/.38),b=1-eo((q-.6)/.4);o.la=mix(.4,1.62,w);o.lz=mix(-.5,.12,w);o.ra=.9-1.2*w*b;o.rz=.3;o.yaw=(.7-1.5*w)*b;o.lean=-.28*b;o.dz=-7*w*b;o.dy=-3*b;o.fl=1;o.lr=-.5*b;o.ll=.5*b},
 // 九伤：转身右肘横扫
 kono(o,q){const w=eo(q/.42),b=1-eo((q-.62)/.38);o.ra=1.5;o.rz=mix(.9,-.75,w);o.la=.7;o.lz=-.5;o.yaw=(-1.1+2.5*w)*b;o.lean=-.18*b;o.dy=-4*b;o.fr=1},
 // 八锈：双拳过顶砸地
 yano(o,q){const u=eo(q/.34),w=eo((q-.36)/.14),b=1-eo((q-.72)/.28);o.ra=o.la=.5+2.3*u-2.35*w;o.rz=.12;o.lz=-.12;o.lean=(.2*u-.85*w)*b;o.dy=(12*u-20*w)*b;o.dz=-6*w*b;o.fr=o.fl=1},
 // 七濑：侧身长踢
 nanase(o,q){const w=eo(q/.36),b=1-eo((q-.62)/.38);o.rx=1.75*w*b;o.yaw=.75*w*b;o.lean=.42*w*b;o.ra=.2;o.rz=.9*b;o.la=1.1;o.lz=-.6;o.dy=5*w*b;o.dz=-9*w*b;o.kick=1},
 // 毒咬：右拳蓄满再送出去
 dokugami(o,q){const u=eo(q/.3),w=eo((q-.3)/.22),b=1-eo((q-.7)/.3);o.ra=mix(.3-1.1*u,1.62,w);o.rz=.25-.2*w;o.la=1.1-1.3*w;o.lz=-.35;o.yaw=(-.8*u+1.7*w)*b;o.lean=(.1*u-.42*w)*b;o.dz=-9*w*b;o.dy=-5*b;o.fr=1.35;o.ll=.6*w*b;o.lr=-.6*w*b},
 // 罪咏：压低身体的勾拳
 tsumi(o,q){const w=eo((q-.2)/.35),b=1-eo((q-.68)/.32);o.la=mix(-.6,2.1,w);o.lz=mix(-.9,.25,w);o.ra=.8;o.rz=.4;o.yaw=(.9-1.9*w)*b;o.lean=(-.35+.35*w)*b;o.dy=(-9+13*w)*b;o.fl=1.35},
 // 罚咏：双手合推出一大团火
 batsu(o,q){const u=eo(q/.36),w=eo((q-.4)/.16),b=1-eo((q-.76)/.24);o.ra=mix(.5-1*u,1.6,w);o.la=mix(.5-1*u,1.6,w);o.rz=mix(.5,-.18,w);o.lz=mix(-.5,.18,w);o.lean=(.2*u-.55*w)*b;o.dz=-8*w*b;o.dy=-4*b;o.fr=o.fl=1.6;o.ll=.6*w*b;o.lr=-.5*w*b},
 // 鵺摘：架臂，反击时右拳钉出去
 guard(o,q){const u=eo(q/.12);o.ra=1.5*u+.3;o.la=1.75*u+.2;o.rz=-.55*u;o.lz=.5*u;o.lean=.04;o.dy=-4*u;o.yaw=-.35*u;o.fl=.75;o.fr=.5},
 nue(o,q){const w=eo(q/.3),b=1-eo((q-.62)/.38);o.ra=mix(.1,1.65,w);o.rz=.02;o.la=1.5;o.lz=.4;o.yaw=(-.5+1.6*w)*b;o.lean=-.36*b;o.dz=-9*w*b;o.dy=-4*b;o.fr=1.5},
 nue0(o,q){const w=eo(q/.4),b=1-eo((q-.6)/.4);o.ra=1.4;o.rz=.7-1.2*w;o.la=.8;o.lz=-.3;o.yaw=(-.4+1*w)*b;o.lean=-.15*b;o.fr=.5},
 // 琴月阳：抓住后右掌按住对方
 hold(o,q){const w=eo(q/.18),b=1-eo((q-.8)/.2);o.ra=1.62*w;o.rz=0;o.la=.2;o.lz=-.6;o.yaw=.45*w*b;o.lean=-.24*b;o.dy=-3*b;o.fr=.8+1.6*c01((q-.2)/.4);o.sh=1},
 // 鬼烧：带着火柱向上的升龙拳
 oni(o,q){const w=eo(q/.3),b=1-eo((q-.72)/.28);o.ra=mix(.4,2.95,w)*b+.6*(1-b);o.rz=.05;o.la=-.5*b;o.lz=-.35;o.yaw=(-.6+TAU*eo(q/.8))*b;o.lean=.14*w*b;o.dy=46*bell(Math.min(1,q*1.05));o.rx=1.1*b;o.fr=1.7;o.fl=.5},
 // 七十五式·改：左脚起跳点踢，右脚追加上挑
 kai(o,q){const a=bell(c01(q/.42)),u=bell(c01((q-.36)/.64));o.lx=1.6*a;o.rx=2.1*u;o.lean=.3*a+.5*u;o.yaw=.4*a-.35*u;o.dy=7*a+17*u;o.dz=-7*a-6*u;o.ra=.3;o.la=.5;o.rz=.7;o.lz=-.7;o.kick=1},
 // 大蛇薙：腰间的火向前扇开
 orochi(o,q){const w=eo(q/.26),b=1-eo((q-.66)/.34);o.ra=1.55;o.rz=mix(-1,1.15,w);o.la=1.2;o.lz=mix(.2,-1,w);o.yaw=(1.3-2.3*w)*b;o.lean=-.34*w*b;o.dz=-9*w*b;o.dy=-4*b;o.fr=2.1*b+.3;o.fl=1.6*b;o.ll=.6*b;o.lr=-.5*b}
};
// 夹克自己有肩线和领子：收起通用的金属护肩、护领
const METAL=/Cylinder|Octahedron/;
function pose(H,P,p,S,I,U){const[L,R]=P.b.arms,[LL,LR]=P.b.legs||[],body=P.b.body,an=S.anim,t=an?I-an.at:99,o={fr:0,fl:0},base=body.rotation.y-p.yaw;let own=true;
 if(!P.bare&&[L,R].some(a=>a.children.some(o=>METAL.test(o.geometry?.type||'')))){P.bare=true;for(const a of[L,R])for(const o of a.children)if(METAL.test(o.geometry?.type||''))o.visible=false;for(const o of body.children)if(o.geometry?.type==='CylinderGeometry'&&o.position.y>50)o.visible=false}
 const run=U.moving||U.dest?1:0;
 if(S.big){const k=c01((I-S.big.start-.35)/1.5),j=Math.sin(I*46)*.03*(.4+k);o.ra=.35-.75*eo((I-S.big.start)/.3)+j;o.rz=-.75;o.la=1.05+j;o.lz=.75;o.yaw=.75;o.lean=-.1-.08*k;o.dy=-5-2*k;o.fr=1+1.5*k;o.fl=.5+.9*k}
 else if(S.grab||U.displacement?.abilityId===2&&S.grab){o.ra=1.5;o.rz=.05;o.la=-.7;o.lz=-.4;o.lean=-.62;o.dy=-6;o.fr=1.3;o.ll=.8;o.lr=-.8}
 else if(an&&MOVES[an.kind]&&t<an.dur)MOVES[an.kind](o,t/an.dur);
 else own=false;
 if(own){R.rotation.set(o.ra??.6,0,o.rz??.28);L.rotation.set(o.la??.6,0,o.lz??-.28);body.rotation.y=base+(o.yaw||0);body.rotation.x=o.lean||0;body.position.y+=(o.dy||0)-p.dy;body.position.z=o.dz||0}
 if(LL&&LR){const kick=own&&(o.lx||o.rx);LL.rotation.z=LR.rotation.z=0;if(own&&(o.lx!==undefined||o.rx!==undefined||o.ll!==undefined||o.lr!==undefined||kick)){LL.rotation.x=o.lx??o.ll??0;LR.rotation.x=o.rx??o.lr??0}LR.position.y=LL.position.y=16}
 // 拳头上的火：出招时一下子蹿起来，收招后慢慢熄；火种越多，平时的余火越旺
 const ember=S.emberUntil>I?S.embers||0:0,idle=ember>=3?.55:ember*.13;
 P.flames.forEach((f,i)=>{const want=Math.max(idle,own?i?o.fr:o.fl:0),dt=Math.min(.1,Math.max(0,I-(f.t??I)));f.t=I;f.v+=(want-f.v)*Math.min(1,dt*(want>f.v?22:7));const v=f.v<.03?.01:f.v*(.92+.12*Math.sin(I*23+i*2));f.F.scale.set(v*.8,v,v*.8);f.F.rotation.y=I*4+i;f.lick.forEach((q,j)=>{q.position.y=2+3*Math.sin(I*13+j*1.7);q.scale.y=1+.45*Math.sin(I*17+j*2.3)})});
 const drag=own?.5:0;P.band.forEach((g,i)=>{g.rotation.x=-.35-.65*run-drag*.8+Math.sin(I*4+i)*.13;g.rotation.z=Math.sin(I*2.7+i*1.3)*.16+(i?.12:-.12);g.tail.rotation.x=-.18+Math.sin(I*5+i+1)*.22;g.tail.rotation.z=Math.sin(I*3.6+i)*.18});
 P.tails.forEach((g,i)=>{g.rotation.x=-.15-.45*run-drag*.4+Math.sin(I*3.3+i)*.1})}
const glow=(H,S,I)=>S.big?.9+.5*Math.sin(I*20)*.3:S.act||S.hold||S.grab||S.anim&&I-S.anim.at<S.anim.dur?1:S.emberUntil>I&&S.embers>=3?.8:.35;

// ═════════ 画火的工具 ═════════
const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const lin=(ctx,x,y,x1,y1,...stops)=>{const g=ctx.createLinearGradient?.(x,y,x1,y1);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
const radial=(ctx,r0,r,...stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r);if(g)for(const[k,c]of stops)g.addColorStop(k,c);return g};
const flame=(ctx,x,y,h,T,seed,a=1)=>{const s=Math.sin(T*9+seed*2.1)*h*.12;for(const[k,c]of[[1,rgba(RED,.8*a)],[.7,rgba(FIRE,.9*a)],[.36,`rgba(255,226,140,${.95*a})`]]){const q=h*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-q*.34,y);ctx.quadraticCurveTo(x-q*.42,y-q*.42,x+s*k,y-q);ctx.quadraticCurveTo(x+q*.44,y-q*.42,x+q*.34,y);ctx.quadraticCurveTo(x,y+q*.2,x-q*.34,y);ctx.fill()}};
// 在旋转过的坐标里画一簇始终朝上的火
const upright=(ctx,a,x,y,h,T,seed,al)=>{ctx.save();ctx.translate(x,y);ctx.rotate(-a);flame(ctx,0,0,h,T,seed,al);ctx.restore()};
const sparks=(ctx,n,r,k,seed=0)=>{for(let j=0;j<n;j++){const a=j*2.4+seed,d=r*(.25+.75*((j*.618)%1))*eo(k*1.6);circle(ctx,Math.cos(a)*d,Math.sin(a)*d-24*k*((j%3)+1)/2,(4-j%3)*(1-k)+.6,j%2?GOLD:PALE)}};
// 火拳直线：从身前喷出去的一条火舌，前端最粗
const jet=(ctx,L,w,k,a,seed,rich)=>{const go=eo(k*3.2),out=1-k*k,l=L*(.35+.65*go);ctx.globalAlpha*=out;for(const[s,c0,c1]of[[1,rgba(RED,.05),rgba(RED,.78)],[.72,rgba(FIRE,.1),rgba(FIRE,.9)],[.38,rgba(GOLD,.2),PALE]]){const h=w*.5*s;ctx.fillStyle=lin(ctx,0,0,l+1,0,[0,c0],[1,c1])||rgba(FIRE,.6);ctx.beginPath();ctx.moveTo(14,-h*.25);ctx.quadraticCurveTo(l*.55,-h*(.7+.25*Math.sin(k*22+seed)),l*.86,-h);ctx.quadraticCurveTo(l*1.1+12*s,-h*.35,l*(1+.1*s)+10,0);ctx.quadraticCurveTo(l*1.1+12*s,h*.35,l*.86,h);ctx.quadraticCurveTo(l*.55,h*(.7-.25*Math.sin(k*22+seed)),14,h*.25);ctx.closePath();ctx.fill()}for(let j=0;j<rich;j++){const x=l*(.35+.65*((j*.618+.2)%1)),y=w*.5*(((j*.377)%1)*2-1);upright(ctx,a,x,y,(30+12*(j%3))*(1-k)+4,k*4,j+seed,.9)}};
// 火弧：身前扫过的一片
const sweep=(ctx,r,cone,k,flip,a,rich)=>{const h=cone/2,go=eo(k*2.8),out=1-k,a0=flip?h:-h,a1=a0+(flip?-1:1)*cone*go,f=Math.min(a0,a1),t=Math.max(a0,a1);ctx.globalAlpha*=out;for(const[r0,r1,c]of[[.42,1,rgba(RED,.5)],[.58,.98,rgba(FIRE,.7)],[.78,.95,rgba(GOLD,.85)]]){ctx.beginPath();ctx.arc(0,0,r*r1,f,t);ctx.arc((flip?-1:1)*0+r*.06,0,r*r0,t,f,true);ctx.closePath();ctx.fillStyle=c;ctx.fill()}ctx.strokeStyle=PALE;ctx.lineWidth=5*out+1;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,r*.97,f,t);ctx.stroke();for(let j=0;j<rich;j++){const q=f+(t-f)*((j+.5)/rich),d=r*(.7+.25*((j*.618)%1));upright(ctx,a,Math.cos(q)*d,Math.sin(q)*d,(26+14*(j%3))*out+5,k*4,j,.9)}};
const shot={};
const fx={
 kyoStep(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const L=Math.max(30,f.len)*c01(k*3);poly(ctx,[[-6,-7],[L,-15],[L+16,0],[L,15],[-6,7]],lin(ctx,0,0,L+1,0,[0,rgba(RED,0)],[1,rgba(FIRE,.6)])||rgba(FIRE,.4));for(const y of[-14,0,14])line(ctx,L*.15,y*.8,L*.8,y,'rgba(255,226,170,.55)',2.4)},
 kyoHit(ctx,f,k){ctx.translate(f.x,f.y);const n=f.k;
  if(n==='yano'){// 八锈：砸地，火从裂缝里冒出来
   const go=eo(k*3),out=1-k;ctx.globalAlpha=out;ctx.beginPath();ctx.arc(0,0,f.r*go,0,TAU);ctx.fillStyle=radial(ctx,0,f.r*go+1,[0,rgba(GOLD,.75)],[.5,rgba(FIRE,.5)],[1,rgba(RED,.12)])||rgba(FIRE,.4);ctx.fill();circle(ctx,0,0,f.r*go,null,PALE,7*out+1);for(let j=0;j<7;j++){const a=j*TAU/7+.4,r=f.r*(.55+.4*((j*.618)%1));ctx.strokeStyle='rgba(50,18,8,.85)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(Math.cos(a)*12,Math.sin(a)*12);ctx.lineTo(Math.cos(a+.16)*r*.55,Math.sin(a+.16)*r*.55);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);ctx.stroke();flame(ctx,Math.cos(a)*r*.8,Math.sin(a)*r*.8,54*out+6,k*4,j)}sparks(ctx,12,f.r,k);return}
  ctx.rotate(f.a);
  if(f.cone){sweep(ctx,f.r,f.cone,k,n==='tsumi',f.a,n==='tsumi'?9:6);return}
  if(n==='nanase'){// 七濑：腿扫出的一道长弧加火痕
   const out=1-k,L=f.r*eo(k*3);ctx.globalAlpha=out;poly(ctx,[[10,-6],[L*.7,-f.w*.42],[L+26,0],[L*.7,f.w*.42],[10,6]],lin(ctx,0,0,L+1,0,[0,rgba(RED,.05)],[.7,rgba(FIRE,.65)],[1,PALE])||rgba(FIRE,.5));for(const y of[-f.w*.3,0,f.w*.3])line(ctx,L*.3,y*.5,L*.98,y,'#fff6dc',4*out+.5);ctx.translate(L,0);circle(ctx,0,0,18+46*k,null,rgba(GOLD,.9),6*out+1);sparks(ctx,10,70,k,1);return}
  jet(ctx,f.r,f.w,k,f.a,n.length,{aragami:3,dokugami:7,batsu:13,nue:9,nue0:0}[n]??4);
  if(n==='batsu'||n==='nue'){ctx.translate(f.r*.86,0);circle(ctx,0,0,20+f.w*.5*eo(k*2),null,rgba(PALE,.9),7*(1-k)+1);sparks(ctx,14,f.w*.75,k,2)}},
 kyoKick(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;if(!f.n){ctx.rotate(f.a);for(let j=-1;j<=1;j++)line(ctx,-34+20*k,j*13,20+22*k,j*7,j?rgba(FIRE,.9):PALE,(j?5:7)*(1-k)+1);return}
  // 第二脚：自下而上的火弧
  for(const[r,w,c]of[[58,22,rgba(RED,.7)],[54,13,rgba(FIRE,.95)],[50,5,PALE]]){ctx.strokeStyle=c;ctx.lineWidth=w*(1-k)+1;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-18-34*k,r,Math.PI*.42,Math.PI*(.42-1.05*eo(k*2.6)),true);ctx.stroke()}for(let j=0;j<6;j++)flame(ctx,(j-2.5)*15,8-46*k*((j%3+1)/3),44*(1-k)+5,k*4,j);sparks(ctx,8,60,k,3)},
 kyoFull(ctx,f,k,c,u){ctx.globalAlpha=1-k;circle(ctx,u.x,u.y,24+38*eo(k*1.6),null,rgba(GOLD,.95),5*(1-k)+1);for(let j=0;j<6;j++){const a=j*TAU/6+k;flame(ctx,u.x+Math.cos(a)*(24+26*k),u.y+Math.sin(a)*(18+18*k),26*(1-k)+4,k*4,j)}},
 kyoGuard(ctx,f,k,c,u){const T=k*f.life;ctx.translate(u.x,u.y);ctx.rotate(f.a);ctx.globalAlpha=k<.12?k/.12:k>.85?(1-k)/.15:1;const h=1.745;ctx.beginPath();ctx.arc(0,0,60,-h,h);ctx.arc(0,0,38,h,-h,true);ctx.closePath();ctx.fillStyle=radial(ctx,36,62,[0,rgba(RED,0)],[1,rgba(FIRE,.55)])||rgba(FIRE,.35);ctx.fill();ctx.strokeStyle=PALE;ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,0,61,-h,h);ctx.stroke();for(let j=0;j<7;j++){const q=-h+.25+(2*h-.5)*j/6;upright(ctx,f.a,Math.cos(q)*56,Math.sin(q)*56,20+5*Math.sin(T*24+j),T,j,.85)}},
 kyoCatch(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;circle(ctx,0,0,10+26*eo(k*2),rgba(PALE,.6*(1-k)));for(let j=0;j<9;j++){const a=j*TAU/9;line(ctx,Math.cos(a)*(10+18*k),Math.sin(a)*(10+18*k),Math.cos(a)*(22+42*k),Math.sin(a)*(22+42*k),j%2?GOLD:'#ffffff',3.4*(1-k)+.6)}},
 kyoRush(ctx,f,k,c,u){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const L=Math.min(f.len,Math.hypot(u.x-f.x,u.y-f.y));poly(ctx,[[0,-5],[L*.8,-30],[L+18,0],[L*.8,30],[0,5]],lin(ctx,0,0,L+1,0,[0,rgba(RED,0)],[1,rgba(FIRE,.75)])||rgba(FIRE,.4));for(let j=0;j<6;j++)upright(ctx,f.a,L*(.2+.14*j),(j%2?1:-1)*(8+j*2),30*(1-k)+5,k*4,j,.85)},
 kyoGrab(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=.4+.6*k;const r=54*(1-k)+12;circle(ctx,0,0,r,rgba(FIRE,.25*k),rgba(GOLD,.95),4);for(let j=0;j<8;j++){const a=j*TAU/8+k*3;line(ctx,Math.cos(a)*(r+30*(1-k)),Math.sin(a)*(r+30*(1-k)),Math.cos(a)*r,Math.sin(a)*r,PALE,2.6)}},
 kyoBlast(ctx,f,k){ctx.translate(f.x,f.y);const go=eo(k*2.6),out=1-k;ctx.globalAlpha=out;ctx.beginPath();ctx.arc(0,0,f.r*go,0,TAU);ctx.fillStyle=radial(ctx,0,f.r*go+1,[0,'rgba(255,244,206,.9)'],[.4,rgba(FIRE,.65)],[1,rgba(RED,.2)])||rgba(FIRE,.5);ctx.fill();circle(ctx,0,0,f.r*go,null,rgba(GOLD,.95),8*out+1);for(let j=0;j<11;j++){const a=j*TAU/11+.2,r=f.r*(.45+.4*((j*.618)%1))*go;flame(ctx,Math.cos(a)*r,Math.sin(a)*r+8,(46+18*(j%3))*out+6,k*4,j)}sparks(ctx,14,f.r*1.1,k)},
 // 鬼烧：冲天的火柱
 kyoRise(ctx,f,k){ctx.translate(f.x,f.y);const out=1-k*k,go=eo(k*3),H=250*go;ctx.globalAlpha=out;ctx.beginPath();ctx.ellipse(0,0,f.r*go,f.r*.62*go,0,0,TAU);ctx.fillStyle=rgba(FIRE,.24);ctx.fill();ctx.strokeStyle=rgba(GOLD,.9);ctx.lineWidth=5*out+1;ctx.stroke();for(const[w,h,c0,c1]of[[74,1,rgba(RED,.85),rgba(RED,0)],[50,.86,rgba(FIRE,.95),rgba(FIRE,.05)],[25,.66,PALE,rgba(GOLD,.1)]]){const q=H*h,s=Math.sin(k*26)*8;ctx.fillStyle=lin(ctx,0,10,0,-q-1,[0,c0],[1,c1])||rgba(FIRE,.5);ctx.beginPath();ctx.moveTo(-w,8);ctx.quadraticCurveTo(-w*.75+s,-q*.5,-w*.16,-q);ctx.quadraticCurveTo(w*.7+s,-q*.55,w,8);ctx.quadraticCurveTo(0,26,-w,8);ctx.fill()}for(let j=0;j<9;j++){const y=-H*((j*.618+k*1.4)%1),x=Math.sin(j*2.1+k*9)*46*(1+y/330);flame(ctx,x,y,34*(1-k)+8,k*4,j,.9)}},
 kyoCharge(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,130*(1-k)+20,null,rgba(FIRE,.85),4)},
 kyoFizzle(ctx,f,k){ctx.globalAlpha=(1-k)*.7;for(let j=0;j<8;j++){const a=j*TAU/8;circle(ctx,f.x+Math.cos(a)*50*k,f.y-24*k+Math.sin(a)*32*k,15*(1-k*.4),'rgba(64,50,48,.6)')}},
 // 大蛇薙：贴地扑出去的扇形火墙，三层浪头往外推
 kyoOrochi(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);const h=f.cone/2,out=k<.35?1:1-(k-.35)/.65,go=eo(k*2.6),r=f.r*(.2+.8*go);ctx.globalAlpha=out;ctx.beginPath();ctx.moveTo(10,0);ctx.arc(0,0,r,-h,h);ctx.closePath();ctx.fillStyle=radial(ctx,10,r+1,[0,rgba(GOLD,.25)],[.45,rgba(FIRE,.5)],[.85,rgba(RED,.72)],[1,rgba(RED,.25)])||rgba(FIRE,.45);ctx.fill();
  for(const[q,w,c]of[[.99,14,rgba(RED,.9)],[.95,8,rgba(GOLD,.95)],[.93,3,'#ffffff']]){ctx.strokeStyle=c;ctx.lineWidth=w*out+1;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,r*q,-h,h);ctx.stroke()}
  for(let ring=0;ring<3;ring++){const d=r*(.92-.27*ring),n=(f.full?13:10)-ring*3;for(let j=0;j<n;j++){const a=-h+(j+.5)/n*f.cone+Math.sin(j*3.1+ring)*.04;upright(ctx,f.a,Math.cos(a)*d,Math.sin(a)*d,((f.full?92:70)-16*ring+16*Math.sin(j*2.7))*out*(.45+.55*go)+6,k*5,j+ring*5,.92)}}
  for(let j=0;j<18;j++){const a=-h+f.cone*((j*.618)%1),d=r*(.3+.8*((j*.377)%1));circle(ctx,Math.cos(a)*d,Math.sin(a)*d,4*(1-k)+.6,j%2?GOLD:PALE)}}
};
const zone={};
function over(ctx,u,s,T,{id,seen,units,alive}){if(!seen)return;const p=GAME_CONFIG.heroParams[id];ctx.save();
 // 脚下的火种
 const n=s.emberUntil>T?s.embers||0:0;if(n&&u.hero==='kyo'){const left=c01((s.emberUntil-T)/p.P.duration),full=n>=p.P.max;for(let j=0;j<n;j++){const a=j*TAU/3-Math.PI/2+T*(full?2.6:1.1),r=36;flame(ctx,u.x+Math.cos(a)*r,u.y+Math.sin(a)*r*.7+4,(full?25:18)*(.55+.45*left)+2*Math.sin(T*12+j),T,j,.95)}if(full)circle(ctx,u.x,u.y,38,null,rgba(GOLD,.5+.3*Math.sin(T*9)),3)}
 // 蓄力：现在放出能烧到的范围，和蓄满后的边界
 if(s.big){const b=s.big,r=p.R,k=c01((T-b.start-r.startup)/r.charge),h=r.cone/2,R=mix(r.reach[0],r.reach[1],k);ctx.save();ctx.translate(u.x,u.y);ctx.rotate(b.a);if(k<1){ctx.strokeStyle=rgba(GOLD,.35);ctx.lineWidth=3;ctx.setLineDash?.([14,12]);ctx.beginPath();ctx.arc(0,0,r.reach[1],-h,h);ctx.stroke();ctx.setLineDash?.([])}ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,-h,h);ctx.closePath();ctx.fillStyle=radial(ctx,20,R,[0,rgba(FIRE,.05)],[1,rgba(FIRE,.16+.2*k)])||rgba(FIRE,.18);ctx.fill();ctx.strokeStyle=k>=1?PALE:rgba(FIRE,.95);ctx.lineWidth=k>=1?6:4;ctx.stroke();ctx.restore();
  for(let j=0;j<6+Math.round(8*k);j++){const q=(T*1.9+j*.37)%1,a=j*2.4,d=(1-q)*(70+50*k);circle(ctx,u.x+Math.cos(a)*d,u.y+Math.sin(a)*d-18*q,3.6*q+1,j%2?GOLD:PALE)}for(let j=0;j<4+Math.round(4*k);j++){const a=j*2.1+T*3;flame(ctx,u.x+Math.cos(a)*26,u.y+Math.sin(a)*17+4,22+26*k,T,j,.9)}
  ctx.strokeStyle='rgba(30,12,8,.6)';ctx.lineWidth=7;ctx.beginPath();ctx.arc(u.x,u.y,50,-Math.PI/2,Math.PI*1.5);ctx.stroke();ctx.strokeStyle=k>=1?PALE:GOLD;ctx.lineWidth=5;ctx.beginPath();ctx.arc(u.x,u.y,50,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke()}
 // 被点燃的敌人
 if(s.kfire)for(const t of units()){const b=s.kfire[t.id];if(!b||!(b.until>T)||!alive(t))continue;const R=(t.radius||20)+6;for(let j=0;j<4;j++){const a=j*TAU/4+T*.9;flame(ctx,t.x+Math.cos(a)*R*.7,t.y+Math.sin(a)*R*.5+4,24+5*Math.sin(T*8+j),T,j,.85)}ctx.strokeStyle=rgba(FIRE,.9);ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(t.x,t.y,R+4,-Math.PI/2,-Math.PI/2+TAU*c01((b.until-T)/p.P.burn));ctx.stroke()}
 ctx.restore()}
return{portrait,style,build,shot,basic:{},fx,zone,over,marks:null,glow,pose,swinging:u=>u.hero==='kyo'&&u.v22State?.anim?.kind==='kai',acting:()=>null,hidden:()=>false}});
})();
