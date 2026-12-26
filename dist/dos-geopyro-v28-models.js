/* 地火法的外观：选人头像、3D 模型、弹道、地表 / 飞石 / 流星的画法。造型是本作自己的设计，全部自绘，不使用任何其他游戏的形象、图片和标志。
 * 设计：披赭石长袍的火山隐士。左臂裹着一层长了苔的岩甲，管土；右手托着一枚裂开的熔核，管火；肩后插着三根玄武岩柱，岩缝里透着火光；灰白长辫的辫梢还在烧。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手。 */
HeroesV22Art.add(({wrap,face,eyes,mouth,skirt,eyesOf,hand,streak,poly,lw,bell,mix,c01,eo,TAU,rgba,circle,zig})=>{
const ROCK='#57504c',DARK='#35302f',PALE='#867b72',ROBE='#8f4a26',DEEP='#5a2c1c',SASH='#d9a24a',MOSS='#7c9a3a',LAVA='#ff7a2a',HOT='#ffd27a',EMBER='#ff5a22',ASH='#cfc6bb',SKIN='#b98262',OIL='#241a14',VENOM='#8fd13a',BILE='#4f8a22';
const portrait={geopyro:wrap('gp','#7a3216','#0c0706',`
<path d="M80 80L84 14 100 4 116 14 120 80Z" fill="#474039"/><path d="M84 14L100 4 116 14 100 24Z" fill="#9a8d82"/><path d="M106 26L98 34 104 42" stroke="#ff7a2a" stroke-width="3.6" fill="none"/>
<path d="M22 156L36 66 48 56 62 64 58 156Z" fill="#5c544f"/><path d="M36 66L48 56 62 64 50 76Z" fill="#9a8d82"/><path d="M50 76L46 156H58L62 64Z" fill="#474039"/><path d="M178 156L164 62 152 50 138 60 142 156Z" fill="#5c544f"/><path d="M164 62L152 50 138 60 150 72Z" fill="#9a8d82"/><path d="M150 72L154 156H142L138 60Z" fill="#474039"/>
<path d="M40 88L45 102 36 114 42 134M160 84L154 98 164 110 158 130" stroke="#ff7a2a" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M40 88L45 102 36 114 42 134M160 84L154 98 164 110 158 130" stroke="#ffd27a" stroke-width="1.5" fill="none"/>
<path d="M12 220Q22 168 78 150H122Q178 168 188 220Z" fill="#8f4a26"/><path d="M78 150L100 208 122 150 114 142H86Z" fill="#5a2c1c"/><path d="M78 150L60 220H76L100 208 86 150ZM122 150L140 220H124L100 208 114 150Z" fill="#d9a24a"/>
<path d="M8 214Q8 166 44 154L70 168 60 200 26 220H8Z" fill="#57504c"/><path d="M22 172L44 156 66 168 50 182Z" fill="#867b72"/><path d="M14 196L34 186 56 198 40 214Z" fill="#6a605a"/><path d="M24 170Q36 160 50 160L44 170ZM12 194Q20 186 32 186L26 196Z" fill="#7c9a3a"/><path d="M36 184L44 194 38 206" stroke="#ff7a2a" stroke-width="3" fill="none"/>
<path d="M66 128Q46 60 74 40 100 24 128 40 154 60 134 128L126 132Q132 96 124 76H76Q68 96 74 132Z" fill="#a49a8e"/>
${face('#b98262')}
<path d="M69 92Q66 58 86 50 100 44 116 50 134 60 131 92 126 78 114 70 98 82 84 72 74 80 69 92Z" fill="#cfc6bb"/><path d="M86 50Q92 60 84 72M112 50Q108 62 114 70M100 47V79" stroke="#a49a8e" stroke-width="2.4" fill="none"/>
<path d="M68 78L84 70 100 80 116 70 132 78 130 86 116 79 100 89 84 79 70 86Z" fill="#35302f"/><path d="M100 72L107 81 100 91 93 81Z" fill="#ff7a2a"/><path d="M100 76L103.6 81 100 86.4 96.4 81Z" fill="#ffd27a"/>
${eyes('#ff8a3a',1)}${mouth('#7a3f30')}
<path d="M76 104L84 108 80 116M80 110L88 114" stroke="#ff7a2a" stroke-width="2" fill="none"/><path d="M122 106L118 112" stroke="#8a5a44" stroke-width="2"/>
<path d="M126 118Q144 134 138 160 134 178 144 192L134 200Q122 180 126 160 130 140 118 128Z" fill="#cfc6bb"/><path d="M128 134L138 140M126 150L139 154M125 166L137 170M129 182L140 182" stroke="#8a8076" stroke-width="2.6"/><path d="M134 196Q124 206 136 220 152 214 148 200 146 194 143 190 142 198 134 196Z" fill="#ff7a2a"/><path d="M137 202Q134 210 140 216 146 210 142 200Z" fill="#ffd27a"/>
<circle cx="166" cy="176" r="24" fill="#ff7a2a" opacity=".28"/><path d="M152 170L160 158 174 160 182 172 176 188 160 190Z" fill="#35302f"/><path d="M158 164L166 176 160 188M166 176L180 172M168 160L166 176" stroke="#ffb35a" stroke-width="3" fill="none"/><path d="M166 156Q158 144 168 132 170 142 178 146 178 154 172 158Z" fill="#ff7a2a"/><path d="M168 154Q164 148 169 141 172 148 172 154Z" fill="#ffd27a"/>`)};
const style={geopyro:'caster'};
const build={geopyro(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',ROBE);K.recolor(b0,'e3c983',ASH);
 // 长袍：两层下摆、斜襟和腰带
 skirt(K,b,9,ROBE,DEEP,20,18,11.5);skirt(K,b,7,DEEP,'#4a2216',9,9,13.4);
 box(25,4.4,18,SASH,0,31,0,b0);box(5,17,2,SASH,-4,40,-9.6,b0,0,0,.42);box(5,17,2,SASH,4,40,-9.8,b0,0,0,-.42);box(7,7,3,DARK,0,31,-10,b0,0,0,Math.PI/4);box(3.6,3.6,3.6,LAVA,0,31,-10.6,b0,0,0,Math.PI/4,EMBER);
 for(const s of[-1,1])box(4.6,18,2,SASH,s*4.6,20,-13,b0,0,0,s*.06);
 // 左肩：叠起来的岩板和青苔；右肩：小一块，裂缝发亮
 box(16,9,17,ROCK,-15,54,0,b0,0,.2,.34);box(12,8,13,PALE,-17,60,1,b0,.1,.5,.42);box(8,6,9,ROCK,-20,65,2,b0,.2,.2,.6);box(10,2.4,10,MOSS,-16,64.4,0,b0,.1,.5,.42);box(3,2.4,14,LAVA,-15,58,0,b0,0,.2,.34,EMBER);
 box(12,7,13,ROCK,14,54,0,b0,0,-.2,-.34);box(2.4,2.4,13.4,LAVA,14,58,0,b0,0,-.2,-.34,EMBER);
 // 背后三根玄武岩柱，岩缝透火
 P.pillars=[[-9,46,.34,26],[0,52,0,34],[9,45,-.34,24]].map(([x,y,r,h],i)=>{const g=new G;g.position.set(x,y,12);g.rotation.z=r;b0.add(g);box(8,h,8,i===1?DARK:ROCK,0,h*.3,0,g,0,Math.PI/4,0);box(6,5,6,PALE,0,h*.8+1,0,g,.2,Math.PI/4,.2);box(2,h*.5,9.6,LAVA,1,h*.3,0,g,0,.3,.16,EMBER);return g});
 // 头：额环、熔石额饰、鬓发，脑后长辫，辫梢带火
 eyesOf(K,b,'#ff9a45');box(20,3.2,2.4,DARK,0,69,-10.8,b0);for(const s of[-1,1])box(2.4,3.2,15,DARK,s*10.6,69,-3,b0);box(5,5,3,LAVA,0,69,-11.6,b0,0,0,Math.PI/4,EMBER);for(const s of[-1,1]){box(4,15,6,ASH,s*10.6,62,-5,b0,0,0,s*.06);box(3.4,2,3.6,SASH,s*10.8,55,-5,b0)}
 box(3,1.4,1.4,LAVA,-6,58.4,-11.6,b0,0,0,-.5,EMBER);
 P.braid=[];let at=new G;at.position.set(3,66,11);b0.add(at);for(let i=0;i<5;i++){const g=i?new G:at;if(i){g.position.set(0,-8,0);at.add(g);at=g}box(8-i*.7,8.6,7-i*.6,i%2?'#b8ada0':ASH,0,-4,1.5,g);P.braid.push(g)}
 box(6,2.4,6,SASH,0,-8.6,1.4,at);P.tip=[box(6,8,6,LAVA,0,-13,1.4,at,0,.6,0,EMBER),box(3.6,6,3.6,HOT,0,-18,1.4,at,0,.3,0,'#ffb040')];
 // 左臂岩甲
 const L=b.arms[0],R=b.arms[1];box(11,13,11,ROCK,0,-13,0,L,0,.2,0);box(12.6,5,12.6,PALE,0,-7.6,0,L,0,.5,0);box(5,2.4,11.6,MOSS,-3.6,-5,0,L,0,.2,0);box(2,9,11.8,LAVA,2.4,-13,0,L,0,.2,.2,EMBER);box(11,8,11,DARK,0,-21,0,L,0,.1,0);for(const x of[-3.4,0,3.4])box(3,6,4,ROCK,x,-26,-3,L,.4,0,0);
 // 右臂：缠布，手里托着熔核
 for(const y of[-9,-13,-17])box(9.4,2.6,9.4,y===-13?SASH:DEEP,0,y,0,R,0,.1,.08);
 const h=hand(K,b,1),core=P.core=new G;core.position.set(0,-9,-3);h.add(core);P.shell=[[0,0,0],[4,3,1],[-4,2,-1],[1,-4,3],[-1,3,-4]].map(([x,y,z],i)=>box(i?7:9,i?7:9,i?7:9,i?DARK:LAVA,x,y,z,core,i*.7,i*1.1,i*.5,i?undefined:EMBER));
 P.flames=[[0,8,0,7],[2.4,12,1,5],[-1.6,15,0,3.4]].map(([x,y,z,w],i)=>box(w,w*1.7,w,i===2?HOT:i?'#ffa040':LAVA,x,y,z,core,0,i*.6,.1,i===2?'#ffb040':EMBER));
 // 绕身的三块浮石
 P.stones=[0,1,2].map(i=>{const g=new G;b0.add(g);box(7.4-i,6,6.4,i===1?PALE:ROCK,0,0,0,g,.4,i,.3);box(2,6.4,2,i===2?VENOM:LAVA,1.4,0,-1.6,g,.4,i,.3,i===2?'#6fb01e':EMBER);return g});
 P.w=[hand(K,b,0),h];P.scale=1.04}};
function pose(H,P,p,S,I,U){const an=S.anim,T=an?I-an.at:99,run=U.moving||U.dest?1:0,casting=U.castWindup>0,act=an&&T<an.dur?bell(T/an.dur):0,rain=S.zones?.some(z=>z.kind==='gp-shower'&&!z.done);
 P.braid.forEach((g,i)=>{g.rotation.x=(i?.05:.2)+.16*run+Math.sin(I*3-i*.7)*(.05+.05*run);g.rotation.z=Math.sin(I*2.1-i*.8)*.07});
 P.tip.forEach((o,i)=>o.scale.set(1+.12*Math.sin(I*11+i),1+.3*Math.sin(I*9+i*2),1));
 P.core.rotation.y=I*(1.2+3*act);P.flames.forEach((o,i)=>{o.scale.y=1+.35*Math.sin(I*(10+i*3)+i)+.9*act+(casting?.6:0);o.rotation.y=I*2+i});
 P.shell.forEach((o,i)=>{if(i)o.scale.setScalar(1-.22*act)});
 const ray=S.zones?.some(z=>z.kind==='gp-ray'&&!z.done);if(ray){P.flames.forEach((o,i)=>o.scale.y*=1.5);P.core.rotation.y=I*9}const wide=30+8*act+(casting?-7:0),lift=rain?16:0;P.stones.forEach((g,i)=>{const a=I*(rain?3.2:1.1)+i*TAU/3;g.position.set(Math.cos(a)*wide,40+lift+Math.sin(I*2+i*2)*4+10*act,Math.sin(a)*wide);g.rotation.y=I*1.6+i;g.rotation.x=I+i});
 P.pillars.forEach((g,i)=>{g.position.y=[46,52,45][i]+(casting||rain?3+2*Math.sin(I*20+i):0)})}
const glow=(H,S,I,p,U)=>(U.castWindup>0?.9:0)+(S.anim&&I-S.anim.at<S.anim.dur?1:.45)+(S.zones?.some(z=>z.kind==='gp-shower'&&!z.done)?.6:0);

// ═════════ 通用小工具 ═════════
const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
const clockT=()=>(performance.now?.()||0)/1000;
// 一簇火苗：尖头朝上，seed 让每簇摆动不同
const flame=(ctx,x,y,h,T,seed,a=1)=>{const s=Math.sin(T*9+seed*2.1)*h*.14;for(const[k,c]of[[1,rgba(EMBER,.7*a)],[.66,rgba('#ff9a3a',.9*a)],[.34,`rgba(255,240,196,${.95*a})`]]){const q=h*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-q*.34,y);ctx.quadraticCurveTo(x-q*.42,y-q*.45,x+s*k,y-q);ctx.quadraticCurveTo(x+q*.44,y-q*.45,x+q*.34,y);ctx.quadraticCurveTo(x,y+q*.2,x-q*.34,y);ctx.fill()}};
// 不规则的一摊：边缘起伏由编号决定，同一片每帧形状一致
// 地表的边：略有起伏，但始终贴着 r，也就是真正算伤害和爆炸的那一圈
const blob=(ctx,r,seed,grow=1,wob=0)=>{const pts=[];for(let j=0;j<14;j++){const a=j*TAU/14,q=r*grow*(1.01+.015*Math.sin(seed*3.7+j*2.3)+wob*Math.sin(j*1.9+seed));pts.push([Math.cos(a)*q,Math.sin(a)*q])}ctx.beginPath();const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];let s=mid(pts[13],pts[0]);ctx.moveTo(...s);pts.forEach((p,j)=>ctx.quadraticCurveTo(...p,...mid(p,pts[(j+1)%14])));ctx.closePath()};
const radial=(ctx,r0,r1,stops)=>{const g=ctx.createRadialGradient?.(0,0,r0,0,0,r1);if(!g)return stops[0][1];for(const[k,c]of stops)g.addColorStop(k,c);return g};
const chunk=(ctx,r,seed,fill,edge)=>{const pts=[];for(let j=0;j<7;j++){const a=j*TAU/7+seed,q=r*(.8+.24*Math.sin(seed*5+j*2.7));pts.push([Math.cos(a)*q,Math.sin(a)*q])}poly(ctx,pts,fill,edge,Math.max(1.2,r*.09))};
const seedAt=j=>{const v=Math.sin(j*12.9898)*43758.5453;return v-Math.floor(v)};

// ═════════ 弹道 ═════════
const shot={
 // 普攻：一小块烧红的碎岩
 'gp-ember'(ctx,p,s){const T=clockT();streak(ctx,46,EMBER,13,s);streak(ctx,28,'#ffd27a',6,s);ctx.save();ctx.rotate(T*9);chunk(ctx,11,1.3,DARK,LAVA);ctx.restore();circle(ctx,0,0,5,'#ffd27a')},
 // Q：淬毒的石镖，后面甩着毒液
 'gp-dart'(ctx,p,s){const T=clockT();streak(ctx,66,VENOM,15,s);for(let j=0;j<4;j++)circle(ctx,-20-j*14,Math.sin(T*22+j*2)*7,5.4-j,rgba(VENOM,.85-j*.15));poly(ctx,[[30,0],[6,-9.5],[-16,-6.5],[-9,0],[-16,6.5],[6,9.5]],ROCK,'#1c2a10',2.4);poly(ctx,[[30,0],[6,-9.5],[4,0]],PALE);poly(ctx,[[24,0],[8,-3.4],[-6,0],[8,3.4]],VENOM);circle(ctx,8,0,2.4,'#efffc8')}
};
// 光束扫过的地面：两侧发暗、中间烧红
const scorch=(ctx,len,w,a)=>{const g=ctx.createLinearGradient?.(0,-w/2,0,w/2);if(g){g.addColorStop(0,'rgba(60,20,8,0)');g.addColorStop(.25,`rgba(90,28,10,${.5*a})`);g.addColorStop(.5,`rgba(255,120,40,${.7*a})`);g.addColorStop(.75,`rgba(90,28,10,${.5*a})`);g.addColorStop(1,'rgba(60,20,8,0)')}ctx.fillStyle=g||rgba(LAVA,.4*a);ctx.beginPath();ctx.moveTo(20,-w*.2);ctx.lineTo(70,-w/2);ctx.lineTo(len,-w/2);ctx.lineTo(len+w*.3,0);ctx.lineTo(len,w/2);ctx.lineTo(70,w/2);ctx.lineTo(20,w*.2);ctx.closePath();ctx.fill()};
// ═════════ 地面特效 ═════════
const fx={
 'gp-splat'(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;for(let j=0;j<11;j++){const a=j*TAU/11+seedAt(j)*.5,r=f.r*(.35+.6*seedAt(j+5))*eo(k*1.7);circle(ctx,Math.cos(a)*r,Math.sin(a)*r*.85-26*bell(k)*(.5+seedAt(j)),8*(1-k)+1.4,j%3?VENOM:'#d8ff8a')}circle(ctx,0,0,f.r*eo(k*1.8),null,rgba(VENOM,.8*(1-k)),4*(1-k)+1)},
 'gp-crash'(ctx,f,k){ctx.translate(f.x,f.y);const a=1-k;
  ctx.globalAlpha=a;circle(ctx,0,0,f.r*eo(k*2.4),`rgba(150,124,96,${.3*a})`,'rgba(232,206,164,.9)',9*a+1);circle(ctx,0,0,f.core,null,rgba('#ffe2b0',.8*a),3);
  // 地刺：从正中往外顶出来，再缩回去
  const up=k<.2?eo(k/.2):1-c01((k-.55)/.45);for(let j=0;j<11;j++){const q=j*TAU/11+.3*seedAt(j),r=j%2?f.r*.66:f.core*.62,h=(j%2?34:54)*up,x=Math.cos(q)*r,y=Math.sin(q)*r*.9;ctx.globalAlpha=Math.min(1,a*1.8);poly(ctx,[[x-10,y+4],[x+Math.cos(q)*9,y-h],[x+10,y+5]],j%2?ROCK:PALE,'#1d1816',2);poly(ctx,[[x-10,y+4],[x+Math.cos(q)*9,y-h],[x-1,y+4]],j%2?PALE:'#a99c90')}
  ctx.globalAlpha=a;for(let j=0;j<10;j++){const q=seedAt(j)*TAU,r=f.r*(.4+.7*seedAt(j+9))*eo(k*1.5);ctx.save();ctx.translate(Math.cos(q)*r,Math.sin(q)*r-60*bell(k)*(.4+seedAt(j+3)));ctx.rotate(k*8+j);chunk(ctx,9*(1-k*.5),j,j%3?DARK:OIL,'#1d1816');ctx.restore()}},
 // 油爆：比毒爆更大更沉，火球翻着黑烟往上冲，油滴带着火四处飞，边上留一圈火苗
 'gp-burst'(ctx,f,k){ctx.save();ctx.translate(f.x,f.y);const a=1-k,R=f.r*eo(k*2.4);ctx.globalAlpha=a;ctx.fillStyle=radial(ctx,0,Math.max(1,R),[[0,'rgba(255,252,226,.98)'],[.28,'rgba(255,190,70,.92)'],[.62,'rgba(240,92,24,.78)'],[.86,'rgba(70,30,18,.6)'],[1,'rgba(30,16,12,.1)']]);ctx.beginPath();ctx.arc(0,0,Math.max(1,R),0,TAU);ctx.fill();circle(ctx,0,0,Math.max(0,R-5.5*a),null,rgba('#ffd27a',.95),11*a+1);circle(ctx,0,0,f.r,null,rgba('#ff9a3a',.45*a),2);
  for(let j=0;j<12;j++){const q=j*TAU/12,r=f.r*eo(k*1.8)*.86;flame(ctx,Math.cos(q)*r,Math.sin(q)*r,58*(1-k*.4),k*2+j,j,a)}
  for(let j=0;j<14;j++){const q=j*TAU/14+seedAt(j),r=f.r*(.3+.55*seedAt(j+4))*eo(k*1.4),y=-96*bell(k)*(.35+.65*seedAt(j+7));circle(ctx,Math.cos(q)*r,Math.sin(q)*r+y,(26-9*seedAt(j))*(1-k*.55),j%3?rgba('#2b211d',.72):rgba('#ff8a2a',.88))}
  for(let j=0;j<9;j++){const q=seedAt(j+20)*TAU,r=f.r*(.5+.42*seedAt(j+2))*eo(k*1.5);circle(ctx,Math.cos(q)*r,Math.sin(q)*r-70*bell(k)*(.4+seedAt(j+5)),7*(1-k*.5),rgba('#1d1512',.9),rgba('#ffb347',.95),2.5)}ctx.restore()},
 // 毒爆：先是一团绿火，再翻成橙色烟浪
 'gp-blast'(ctx,f,k){ctx.save();ctx.translate(f.x,f.y);const a=1-k,R=f.r*eo(k*2.2);ctx.globalAlpha=a;ctx.fillStyle=radial(ctx,0,Math.max(1,R),[[0,'rgba(255,250,210,.95)'],[.34,'rgba(255,176,60,.85)'],[.72,'rgba(140,214,50,.7)'],[1,'rgba(80,130,30,.12)']]);ctx.beginPath();ctx.arc(0,0,Math.max(1,R),0,TAU);ctx.fill();circle(ctx,0,0,Math.max(0,R-4*a),null,rgba('#d8ff8a',.95),8*a+1);circle(ctx,0,0,f.r,null,rgba('#d8ff8a',.45*a),2);
  for(let j=0;j<13;j++){const q=j*TAU/13+seedAt(j),r=f.r*(.4+.42*seedAt(j+4))*eo(k*1.5),y=-58*bell(k)*(.4+.6*seedAt(j+7));circle(ctx,Math.cos(q)*r,Math.sin(q)*r+y,(17-6*seedAt(j))*(1-k*.7),j%3===0?rgba('#5a4a3a',.7):j%3===1?rgba('#ffa040',.85):rgba(VENOM,.8))}ctx.restore()},
 'gp-meteor'(ctx,f,k){ctx.save();ctx.translate(f.x,f.y);const a=1-k,R=f.r*eo(k*2.4);ctx.globalAlpha=a;ctx.fillStyle=radial(ctx,0,Math.max(1,R),[[0,`rgba(255,252,224,${a})`],[.4,`rgba(255,170,60,${.85*a})`],[.8,`rgba(230,70,20,${.5*a})`],[1,'rgba(120,20,0,0)']]);ctx.beginPath();ctx.arc(0,0,Math.max(1,R),0,TAU);ctx.fill();circle(ctx,0,0,Math.max(0,R-6.5*a),null,'#ffe2a0',13*a+1);
  ctx.strokeStyle=rgba(LAVA,.95);ctx.lineWidth=5*a+1;for(let j=0;j<7;j++){const q=j*TAU/7+.2;zig(ctx,Math.cos(q)*f.r*.2,Math.sin(q)*f.r*.2,Math.cos(q)*f.r*.95,Math.sin(q)*f.r*.95,4,12,j+f.x)}
  for(let j=0;j<16;j++){const q=seedAt(j)*TAU,r=f.r*(.45+.5*seedAt(j+3))*eo(k*1.4);ctx.save();ctx.translate(Math.cos(q)*r,Math.sin(q)*r-90*bell(k)*(.4+seedAt(j+8)));ctx.rotate(k*9+j);chunk(ctx,(12-5*seedAt(j+2))*(1-k*.4),j,j%3?DARK:LAVA,LAVA);ctx.restore()}ctx.restore()},
 // 光束扫过之后：地上一道烧红的焦痕，火苗慢慢熄灭
 'gp-scorch'(ctx,f,k){if(!(f.len>10))return;ctx.translate(f.x,f.y);ctx.rotate(f.a);const a=1-k;scorch(ctx,f.len,f.w,a);ctx.rotate(-f.a);const n=Math.round(f.len/70);for(let j=1;j<=n;j++){const d=f.len*j/n;flame(ctx,Math.cos(f.a)*d,Math.sin(f.a)*d+6,34*a,k*3+j,j,a)}}
};
// ═════════ 地表 ═════════
const edgeOf=(ally,c)=>ally?c:'#ff5a4a';
const zone={
 // 油：深褐色的一滩，带虹彩反光，边缘清楚
 oil(ctx,z,T,c,ally){const left=z.until-T;if(left<=0||z.done)return;const grow=.25+.75*eo((T-z.start)/.3),a=Math.min(1,left/.6),lit=z.fuse!==undefined;ctx.translate(z.x,z.y);ctx.globalAlpha=a;blob(ctx,z.r,z.id,grow);ctx.fillStyle=radial(ctx,z.r*.1,z.r,[[0,'rgba(24,16,11,.42)'],[.7,'rgba(34,22,14,.52)'],[1,'rgba(52,32,16,.6)']]);ctx.fill();ctx.strokeStyle=rgba(edgeOf(ally,'#c08a4a'),.85);ctx.lineWidth=3.4;ctx.stroke();
  ctx.save();blob(ctx,z.r*.96,z.id,grow);ctx.clip();for(let j=0;j<5;j++){const q=seedAt(z.id*3+j)*TAU,d=z.r*(.2+.55*seedAt(z.id+j*7)),x=Math.cos(q)*d,y=Math.sin(q)*d,w=z.r*(.2+.13*seedAt(j)),s=Math.sin(T*1.3+j*2);ctx.strokeStyle=['rgba(150,120,220,.42)','rgba(80,170,190,.4)','rgba(230,170,80,.42)'][j%3];ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x+s*4,y,w,w*.42,.3+j,0,TAU);ctx.stroke()}ctx.fillStyle='rgba(255,236,200,.2)';ctx.beginPath();ctx.ellipse(-z.r*.3,-z.r*.36,z.r*.3,z.r*.1,-.5,0,TAU);ctx.fill();ctx.restore();
  if(lit)circle(ctx,0,0,z.r*.6*bell((T*6)%1),null,rgba(LAVA,.8),5)},
 // 毒：荧绿的池子，冒泡
 venom(ctx,z,T,c,ally){const left=z.until-T;if(left<=0||z.done)return;const grow=.3+.7*eo((T-z.start)/.25),a=Math.min(1,left/.6);ctx.translate(z.x,z.y);ctx.globalAlpha=a;blob(ctx,z.r,z.id,grow,.012*Math.sin(T*3));ctx.fillStyle=radial(ctx,z.r*.1,z.r,[[0,rgba(VENOM,.26)],[.7,rgba(BILE,.36)],[1,rgba('#2f5a16',.46)]]);ctx.fill();ctx.strokeStyle=rgba(edgeOf(ally,'#d0ff7a'),.9);ctx.lineWidth=3.2;ctx.stroke();
  for(let j=0;j<8;j++){const t=(T*(.6+.4*seedAt(j))+seedAt(z.id+j))%1,q=seedAt(z.id*5+j+Math.floor(T*(.6+.4*seedAt(j))+seedAt(z.id+j)))*TAU,d=z.r*.78*Math.sqrt(seedAt(j*3+z.id)),r=(4+5*seedAt(j))*t;ctx.globalAlpha=a*(1-Math.pow(t,4));circle(ctx,Math.cos(q)*d,Math.sin(q)*d-6*t,r,rgba('#e4ffa0',.45),'rgba(236,255,190,.9)',1.8)}},
 // 火：烧着的油，火苗铺满，最后半秒变小
 blaze(ctx,z,T,c,ally){const left=z.until-T;if(left<=0||z.done)return;const k=eo((T-z.start)/.2),a=Math.min(1,left/.5);ctx.translate(z.x,z.y);ctx.globalAlpha=a;blob(ctx,z.r,z.id,.6+.4*k);ctx.fillStyle=radial(ctx,z.r*.1,z.r,[[0,'rgba(255,180,80,.3)'],[.6,'rgba(255,100,32,.34)'],[1,'rgba(120,26,8,.44)']]);ctx.fill();ctx.strokeStyle=rgba(ally?'#ffcf7a':'#ff3a2a',.9);ctx.lineWidth=3.4;ctx.stroke();
  const n=Math.max(7,Math.min(15,Math.round(z.r/10))),list=[];for(let j=0;j<n;j++){const q=j*2.4,d=z.r*.86*Math.sqrt((j+.5)/n);list.push([Math.cos(q)*d,Math.sin(q)*d,j])}list.sort((p,q)=>p[1]-q[1]);for(const[x,y,j]of list)flame(ctx,x,y+8,(34+16*seedAt(j+z.id))*k*(.5+.5*a),T,j+z.id,a);
  ctx.globalAlpha=a*.8;for(let j=0;j<6;j++){const t=(T*.9+seedAt(j+z.id))%1;circle(ctx,(seedAt(j*2+z.id)-.5)*z.r*1.4,(seedAt(j*5)-.5)*z.r-70*t,2.4*(1-t)+.6,'#ffd27a')}},
 // 飞石：落点圈里标出正中的眩晕范围，石头从空中砸下来
 'gp-rock'(ctx,z,T,c,ally){if(z.done||T>z.at+.1)return;const k=c01((T-z.start)/Math.max(.05,z.at-z.start)),col=ally?'#e0b070':'#ff5a4a';ctx.save();ctx.translate(z.x,z.y);circle(ctx,0,0,z.r,rgba(col,.12),rgba(col,.9),3);circle(ctx,0,0,z.r*k,rgba(col,.12));ctx.setLineDash?.([9,7]);circle(ctx,0,0,z.core,rgba(col,.16),rgba('#fff0cc',.85),2.4);ctx.setLineDash?.([]);ctx.fillStyle=`rgba(0,0,0,${.18+.3*k})`;ctx.beginPath();ctx.ellipse(0,0,20+34*k,12+20*k,0,0,TAU);ctx.fill();ctx.restore();
  const x=mix(z.x0,z.x,k),y=mix(z.y0,z.y,k)-230*bell(Math.pow(k,.8))-24*(1-k);ctx.translate(x,y);ctx.save();ctx.rotate(z.id+T*5);ctx.scale(1.3,1.3);chunk(ctx,34,.4,ROCK,'#1d1816');chunk(ctx,23,2.6,PALE);ctx.fillStyle=OIL;for(const[a,b,r]of[[-14,8,8],[12,-10,7],[6,16,6]]){ctx.beginPath();ctx.ellipse(a,b,r,r*.7,a,0,TAU);ctx.fill()}ctx.strokeStyle='#e6d8bc';ctx.lineWidth=3;ctx.beginPath();for(let j=0;j<16;j++){const q=j*.42,r=2+j*.62;ctx[j?'lineTo':'moveTo'](Math.cos(q)*r-2,Math.sin(q)*r-3)}ctx.stroke();ctx.restore();for(let j=1;j<5;j++)circle(ctx,(z.x0-z.x)*.02*j,-12*j+Math.sin(T*20+j)*4,6-j,OIL)},
 // 射线留下的火：和结算同一段、同样宽，从身前那头开始熄。画面不把边缘画到外面
 'gp-trail'(ctx,z,T,c,ally){const E=GAME_CONFIG.heroParams.geopyro.E,w=E.width/2,far=z.end??E.range-w,t=T-z.start,from=Math.max(0,(t-E.trail_time)*E.speed),to=Math.min(far,t*E.speed);if(z.done||to<1||from>=to)return;ctx.translate(z.x,z.y);ctx.rotate(z.a);
  ctx.beginPath();ctx.arc(from,0,w,Math.PI/2,Math.PI*1.5);ctx.arc(to,0,w,-Math.PI/2,Math.PI/2);ctx.closePath();const g=ctx.createLinearGradient?.(0,-w,0,w);if(g){g.addColorStop(0,'rgba(120,26,8,.4)');g.addColorStop(.3,'rgba(255,100,32,.32)');g.addColorStop(.5,'rgba(255,180,80,.32)');g.addColorStop(.7,'rgba(255,100,32,.32)');g.addColorStop(1,'rgba(120,26,8,.4)')}ctx.fillStyle=g||'rgba(255,100,32,.32)';ctx.fill();ctx.strokeStyle=rgba(ally?'#ffcf7a':'#ff3a2a',.85);ctx.lineWidth=3;ctx.stroke();
  for(let j=0;j*46<=far;j++){const l=j*46,age=t-l/E.speed;if(age<0||age>E.trail_time)continue;const a=Math.min(1,(E.trail_time-age)/.4),k=eo(age/.2),s=(j%3-1)*w*.52;ctx.save();ctx.translate(l,s);ctx.rotate(-z.a);flame(ctx,0,8,(28+12*seedAt(j+z.id))*k*(.5+.5*a),T,j+z.id,a*.9);ctx.restore()}},
 // 激光射线：从手里的熔核连到落点，落点贴着地面一路往前烧。光束跟着施法者的手走，落点走的是出手时定好的直线
 'gp-ray'(ctx,z,T,c,ally,u){const p=GAME_CONFIG.heroParams.geopyro.E,len=Math.min(p.range-p.width/2,(T-z.start)*p.speed);if(z.done||T>z.until+.05||len<1)return;const w=p.width,cs=Math.cos(z.a),sn=Math.sin(z.a),tx=z.x+cs*len,ty=z.y+sn*len;
  ctx.save();ctx.translate(z.x,z.y);ctx.rotate(z.a);scorch(ctx,len,w,1);ctx.strokeStyle=rgba(ally?'#ffcf7a':'#ff5a4a',.7);ctx.lineWidth=2.4;ctx.setLineDash?.([16,12]);ctx.strokeRect(len,-w/2,Math.max(0,p.range-len),w);ctx.setLineDash?.([]);ctx.restore();
  for(let j=1;j<=Math.floor(len/80);j++){const d=j*80,s=(j%2?1:-1)*w*.18;flame(ctx,z.x+cs*d-sn*s,z.y+sn*d+cs*s+6,26*c01(1-(len-d)/900),T+j,j,.9)}
  const x0=u.x+Math.cos(z.a+1.2)*16,y0=u.y+Math.sin(z.a+1.2)*16-10,b=Math.atan2(ty-y0,tx-x0),l=Math.hypot(tx-x0,ty-y0),k=.92+.08*Math.sin(T*47);
  ctx.save();ctx.translate(x0,y0);ctx.rotate(b);for(const[q,col]of[[1,'rgba(255,84,24,.38)'],[.62,'rgba(255,150,60,.72)'],[.3,'rgba(255,250,226,.98)']]){const h=w*.42*q*k;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,-5*q-2);ctx.lineTo(l,-h);ctx.quadraticCurveTo(l+h*1.4,0,l,h);ctx.lineTo(0,5*q+2);ctx.closePath();ctx.fill()}ctx.strokeStyle=rgba('#ffd27a',.9);ctx.lineWidth=2.4;for(const s of[-1,1])zig(ctx,8,s*4,l,s*w*.34,Math.max(4,Math.round(l/60)),8,s*3+Math.floor(T*24));ctx.restore();
  // 落点：一团贴地的白炽火球，外面一圈飞溅
  ctx.save();ctx.translate(tx,ty);ctx.fillStyle=radial(ctx,0,w*.95,[[0,'rgba(255,255,236,.98)'],[.35,'rgba(255,196,90,.9)'],[.7,'rgba(255,96,30,.55)'],[1,'rgba(255,60,10,0)']]);ctx.beginPath();ctx.arc(0,0,w*.95,0,TAU);ctx.fill();circle(ctx,0,0,w/2,null,rgba(ally?'#fff0cc':'#ff5a4a',.95),4);for(let j=0;j<9;j++){const q=(T*3+j*.37)%1,e=j*2.4+Math.floor(T*3+j*.37),r=w*(.3+.8*q);circle(ctx,Math.cos(e)*r,Math.sin(e)*r*.8-50*bell(q),6*(1-q)+1,j%3?'#ffb35a':'#5a4438')}ctx.restore()},
 // 流星雨：先亮出整片范围，再按同一张落点表画出每颗流星
 'gp-shower'(ctx,z,T,c,ally){const p=GAME_CONFIG.heroParams.geopyro.R,list=GeopyroV28.meteors(p,z.a),end=z.at+list[list.length-1].dt;if(T>end+.1)return;const col=ally?'#ffb35a':'#ff4a3a',k=c01((T-z.start)/Math.max(.05,z.at-z.start)),a=Math.min(1,(end+.1-T)/.3);ctx.translate(z.x,z.y);ctx.save();ctx.globalAlpha=a;ctx.fillStyle=radial(ctx,z.r*.2,z.r,[[0,rgba(col,.05)],[1,rgba(col,.22)]]);ctx.beginPath();ctx.arc(0,0,z.r,0,TAU);ctx.fill();circle(ctx,0,0,z.r,null,rgba(col,.95),4);ctx.setLineDash?.([18,12]);ctx.lineDashOffset=-T*40;circle(ctx,0,0,z.r*.93,null,rgba(col,.5),2.4);ctx.setLineDash?.([]);if(k<1)circle(ctx,0,0,z.r*k,null,rgba('#fff0cc',.6),3);ctx.restore();
  for(const q of list){const at=z.at+q.dt,lead=q.core?.8:.5,t=(T-(at-lead))/lead;if(t<0)continue;
   if(t<1){const R=q.core?46:23,h=(1-t)*(q.core?640:460),x=q.x+(1-t)*(q.core?210:150),y=q.y-h;ctx.save();ctx.globalAlpha=.4+.5*t;circle(ctx,q.x,q.y,q.r*(.35+.65*t),rgba(col,.1+.14*t),rgba(col,.8),2.4);ctx.restore();
    ctx.save();ctx.globalAlpha=Math.min(1,t*4);ctx.translate(x,y);const dir=Math.atan2(h,-(x-q.x));ctx.rotate(dir);const g=ctx.createLinearGradient?.(-R*5.2,0,R,0);if(g){g.addColorStop(0,'rgba(255,80,20,0)');g.addColorStop(.6,'rgba(255,130,40,.7)');g.addColorStop(1,'rgba(255,236,170,.98)')}ctx.fillStyle=g||rgba(LAVA,.6);ctx.beginPath();ctx.moveTo(-R*5.2,0);ctx.quadraticCurveTo(-R*1.4,-R*1.25,R*.6,-R*.95);ctx.quadraticCurveTo(R*1.6,0,R*.6,R*.95);ctx.quadraticCurveTo(-R*1.4,R*1.25,-R*5.2,0);ctx.fill();ctx.rotate(T*6+q.dt*9);chunk(ctx,R*.82,1+q.dt*3,'#3a2420',LAVA);for(let j=0;j<3;j++){const b=j*2.1+q.dt;ctx.strokeStyle=j?LAVA:HOT;ctx.lineWidth=R*.13;zig(ctx,Math.cos(b)*R*.1,Math.sin(b)*R*.1,Math.cos(b)*R*.68,Math.sin(b)*R*.68,3,R*.14,j+q.dt)}ctx.restore()}
   else{const s=T-at;if(s>1.6)continue;ctx.save();ctx.translate(q.x,q.y);ctx.globalAlpha=a*.7*(1-s/1.6);circle(ctx,0,0,q.r*.46,'rgba(36,18,12,.8)',rgba(LAVA,.75),2.4);if(q.core)for(let j=0;j<5;j++){const b=j*TAU/5+q.dt*5;zig(ctx,0,0,Math.cos(b)*q.r*.48,Math.sin(b)*q.r*.48,3,6,j+q.dt)}
    // 落地的一下：火光、冲击圈、溅起的碎块
    const k=s/.5;if(k<1&&!q.core){const b=1-k,R=q.r*eo(k*2.4);ctx.globalAlpha=a*b;ctx.fillStyle=radial(ctx,0,Math.max(1,R),[[0,'rgba(255,248,210,.95)'],[.45,'rgba(255,150,50,.65)'],[1,'rgba(200,50,10,0)']]);ctx.beginPath();ctx.arc(0,0,Math.max(1,R),0,TAU);ctx.fill();circle(ctx,0,0,R,null,'#ffcf8a',6*b+1);for(let j=0;j<5;j++){const e=seedAt(j+q.dt*31)*TAU,r=q.r*(.4+.6*seedAt(j+3))*eo(k*1.5);circle(ctx,Math.cos(e)*r,Math.sin(e)*r-40*bell(k),5*b+1,j%2?'#ffb35a':'#5a4438')}}ctx.restore()}}}
};
// 目标身上：中毒冒绿泡，燃烧冒火苗
function marks(ctx,t,T,viewer,m){let sick=0,fire=0;for(const u of m.v22?.HERO?.geopyro?.casters?.()||[]){sick=Math.max(sick,u.v22State?.sick?.[t.id]?.until||0);fire=Math.max(fire,u.v22State?.burns?.[t.id]?.until||0)}if(sick<=T&&fire<=T)return;const R=t.radius||22;ctx.save();ctx.translate(t.x,t.y);
 if(sick>T){const a=Math.min(1,(sick-T)/.4);for(let j=0;j<5;j++){const k=(T*1.1+j*.2)%1,x=Math.sin(j*2.4+Math.floor(T*1.1+j*.2))*R*.8;ctx.globalAlpha=a*(1-k);circle(ctx,x,-8-44*k,3+3.4*k,rgba(VENOM,.7),'#e4ffa0',1.6)}ctx.globalAlpha=a*.8;circle(ctx,0,0,R+5,null,rgba(VENOM,.75),2.6)}
 if(fire>T){const a=Math.min(1,(fire-T)/.4);ctx.globalAlpha=1;for(let j=0;j<4;j++){const q=j*TAU/4+T*1.6;flame(ctx,Math.cos(q)*R*.75,Math.sin(q)*R*.4-8,22+5*Math.sin(T*7+j),T,j+R,a*.9)}}
 ctx.restore()}
return{portrait,style,build,shot,basic:{geopyro:'gp-ember'},fx,zone,over:()=>{},marks,glow,pose,acting:()=>null,hidden:()=>false}});
