/* 水雷法的外观：选人头像、3D 模型、弹道、雨和雷云的地面画法。造型是本作自己的设计，全部自绘，不使用任何其他游戏的形象、图片和标志。
 * 设计：披着浪花形披肩的唤雨者，银蓝短发一侧编着辫子；右手握一根铜音叉，两齿之间跳着电火花；左手托一团水球；肩后总跟着一小朵自己的雨云。
 * 绘制工具由 heroes-v22-models.js 提供；模型坐标：正面朝 -z，+x 是右手。 */
(()=>{'use strict';
HeroesV22Art.add(({wrap,face,eyes,mouth,skirt,eyesOf,hand,streak,poly,lw,bell,mix,c01,eo,TAU,rgba,circle,zig})=>{
const NAVY='#22406c',DEEP='#172c4e',TEAL='#2f8fb4',FOAM='#dff5fc',AQUA='#6fd3f2',COPPER='#c98a4a',BRONZE='#8a5a30',VOLT='#ffe37a',HOT='#fffbe0',ICE='#bdeeff',HAIR='#d3e6f1',CLOUD='#7f93ad',GLOOM='#50627d',FOE='#ff6a5a';
const portrait={hydroaero:wrap('ha','#1f7ca6','#060c18',`
<path d="M20 22L6 74M46 12L26 88M14 104L4 142M182 104L170 150M196 60L184 104M72 6L66 30" stroke="#a9e6ff" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>
<path d="M112 46Q104 26 124 20Q130 2 152 8Q168 -2 180 14Q200 16 196 34Q198 50 180 50H124Q114 52 112 46Z" fill="#50627d"/><path d="M120 40Q114 26 130 24Q136 10 152 16Q166 8 174 20Q188 22 186 34Q184 42 174 42H128Q122 44 120 40Z" fill="#7f93ad"/><path d="M130 30Q138 18 152 22M160 22Q170 20 176 28" stroke="#b9cbdc" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M160 48L148 74H158L150 98L176 66H165L172 48Z" fill="#ffe37a" stroke="#fffbe0" stroke-width="1.6"/>
<path d="M58 92Q50 44 100 42Q150 44 142 94Q150 126 138 150H62Q48 124 58 92Z" fill="#a9c6da"/>
<path d="M10 220Q16 168 64 152L100 172L136 152Q184 168 190 220Z" fill="#22406c"/>
<path d="M76 150L100 196L124 150L114 140H86Z" fill="#172c4e"/><path d="M86 146L100 176L114 146Z" fill="#dff5fc"/>
<path d="M4 214Q10 170 38 164Q34 176 46 180Q46 164 64 156Q62 170 76 174Q76 160 82 152L100 192L94 220H4Z" fill="#2f8fb4"/><path d="M196 214Q190 170 162 164Q166 176 154 180Q154 164 136 156Q138 170 124 174Q124 160 118 152L100 192L106 220H196Z" fill="#2f8fb4"/>
<path d="M8 204Q14 174 38 164Q34 176 46 180Q46 164 64 156Q62 170 76 174Q76 160 82 152M192 204Q186 174 162 164Q166 176 154 180Q154 164 136 156Q138 170 124 174Q124 160 118 152" stroke="#dff5fc" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 214Q40 192 62 206Q80 192 92 210M180 214Q160 192 138 206Q120 192 108 210" stroke="#6fd3f2" stroke-width="3" fill="none" opacity=".8"/>
<circle cx="100" cy="196" r="9" fill="#c98a4a"/><path d="M100 188Q107 197 100 202Q93 197 100 188Z" fill="#dff5fc"/>
${face('#e9b793',{neck:'#cf9873'})}
<path d="M72 100Q70 116 84 128Q92 134 100 134L100 131Q84 128 76 106Z" fill="#cf9873" opacity=".5"/>
${eyes('#1f9fd0',-1)}${mouth('#9a5146')}<path d="M100 104L97 111H102" stroke="#c98d6a" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M100 70Q105 77 100 81Q95 77 100 70Z" fill="#6fd3f2" stroke="#fff" stroke-width=".8"/>
<path d="M66 104Q56 60 86 50Q120 36 136 66Q140 82 134 106Q132 84 122 74Q104 78 88 68Q92 78 84 84Q74 86 72 96Z" fill="#d3e6f1"/>
<path d="M86 50Q100 60 122 74M80 56Q84 66 88 68M112 48Q128 58 132 76" stroke="#9dbdd2" stroke-width="2.4" fill="none"/>
<path d="M66 98Q58 126 66 148L76 140Q70 120 74 96Z" fill="#d3e6f1"/><path d="M64 134Q62 150 70 160L77 140Z" fill="#6fd3f2"/>
<path d="M132 96Q142 104 138 114Q146 122 140 132Q146 142 138 152Q132 160 130 170Q124 158 130 150Q124 140 131 132Q125 122 131 114Q126 104 132 96Z" fill="#d3e6f1"/><path d="M128 114Q134 118 139 114M127 132Q134 137 141 132M128 150Q133 154 139 151" stroke="#8fb2c9" stroke-width="2.4" fill="none"/><path d="M129 158Q134 162 137 156Q134 176 128 182Q126 168 129 158Z" fill="#6fd3f2"/><path d="M127 152H140V157H127Z" fill="#c98a4a"/>
<path d="M44 220L38 158H46L52 220Z" fill="#8a5a30"/><path d="M36 162Q18 156 20 130L18 92H26L28 128Q30 146 42 148Q54 146 56 128L56 88H64L64 130Q66 156 48 162Z" fill="#c98a4a"/><path d="M22 94L24 130Q28 150 42 152" stroke="#f0c38a" stroke-width="2.4" fill="none"/>
<path d="M24 104L36 96 34 106 48 98 45 108 60 100" stroke="#ffe37a" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M24 104L36 96 34 106 48 98 45 108 60 100" stroke="#fffbe0" stroke-width="1.6" fill="none"/><path d="M24 122L34 116 40 124 58 116" stroke="#ffe37a" stroke-width="2.4" fill="none"/>`)};
const style={hydroaero:'caster'};
const build={hydroaero(b,K,P){const{box,G}=K,b0=b.body;P.b=b;K.recolor(b0,'776089',NAVY);K.recolor(b0,'e3c983',HAIR);
 // 袖子：上臂深蓝，喇叭袖口镶浪花边
 P.bells=[];for(const a of b.arms){box(9.6,12,9.6,NAVY,0,-5,0,a);const g=new G;g.position.set(0,-10,0);a.add(g);box(13,11,12,TEAL,0,-4,2.4,g);box(14,2.6,13,FOAM,0,-9.6,2.6,g);P.bells.push(g)}
 // 长袍：胸前深色内衬，铜腰带挂水滴扣，下摆两层
 box(24,22,17,NAVY,0,42,0,b0);box(9,22,2,DEEP,0,43,-8.8,b0);for(const s of[-1,1])box(3,22,2.4,AQUA,s*5.6,43,-9,b0,0,0,s*.06);box(25.4,5,18.6,COPPER,0,31,0,b0);box(6.4,6.4,3,AQUA,0,31,-10,b0,0,0,Math.PI/4,'#2aa6d8');
 skirt(K,b,8,NAVY,DEEP,24,18,12.4);skirt(K,b,8,TEAL,FOAM,4,6.4,13.6);for(const s of[-1,1])box(5.4,22,2,TEAL,s*4.6,18,-14,b0,0,0,s*.05);
 // 浪花披肩：一圈卷起来的浪头
 box(31,6,22,TEAL,0,54,1,b0);box(33,2.4,24,FOAM,0,50.8,1,b0);for(const s of[-1,1]){box(9,8,17,TEAL,s*16,55,1,b0,0,0,s*-.3);box(6,3.4,18,FOAM,s*20.6,52.6,1,b0,0,0,s*-.5)}for(let i=-2;i<=2;i++)box(5,5,3,FOAM,i*6.2,48.4,-11+Math.abs(i)*.6,b0,0,0,Math.PI/4);
 box(4,9,17,TEAL,-9.6,58,2,b0,0,0,.28);box(4,9,17,TEAL,9.6,58,2,b0,0,0,-.28);box(19,9,3,TEAL,0,58,9.6,b0,.2,0,0);
 // 银蓝短发：斜刘海，右侧一条编到胸前的辫子
 box(24,6,23,'#a9cadd',0,71,1,b0);box(25,17,7,'#b9d6e6',0,61,10,b0);
 for(const[x,z,w,d,ry,rz,c]of[[-7.5,-3,11,17,.12,.16,HAIR],[1.5,-4,8,18,-.1,.05,'#e6f3fa'],[8.4,-1,8,19,-.16,-.2,'#c2dcea'],[-3,7,12,9,.35,.1,'#c2dcea'],[6,8.6,10,7,-.3,-.12,HAIR]])box(w,5,d,c,x,74.6-Math.abs(x)*.16,z,b0,0,ry,rz);
 box(3,5.6,17,AQUA,-2.8,75,-3,b0,0,.1,.1);box(2.4,5.2,13,'#8fd0ea',5.4,74.6,-3,b0,0,-.12,-.08);
 box(22,6,4,HAIR,-1,68.6,-11.4,b0,-.12,0,-.13);box(9,8,3.4,'#e8f4fa',-6,66.6,-12.4,b0,0,0,.3);box(4,20,14,HAIR,-12,60,1,b0);box(4.4,6,12,AQUA,-12,49.4,1,b0);box(4,13,13,HAIR,12,63,2,b0);
 // 铜额环，后脑一个小发髻插着细叉
 box(26,2.4,3,COPPER,0,71.4,-11.6,b0);for(const s of[-1,1])box(2.4,2.4,20,COPPER,s*12.8,71.4,-1,b0);box(9,8,8,'#c2dcea',0,72,14,b0,.3,.4,0);box(20,1.6,1.6,COPPER,0,75,14.4,b0,0,0,.35);
 const br=P.pony=new G;br.position.set(12.6,57,-4);b0.add(br);for(let i=0;i<4;i++)box(5.6-i*.5,6,5.6-i*.5,i%2?'#b9d2e2':HAIR,.6*Math.sin(i*2),-3-i*5.2,-2-i*.7,br,0,0,i%2?.35:-.35);box(5,2.4,5,COPPER,0,-23,-4.6,br);box(4,7,4,AQUA,0,-27.5,-5,br,.1,0,0,'#2aa6d8');
 eyesOf(K,b,'#35c2f0');box(3,3,1.6,AQUA,0,70.4,-13.4,b0,0,0,Math.PI/4,'#35c2f0');
 // 背后两条水袖一样的飘带
 P.ribbons=[-1,1].map(s=>{const g=new G;g.position.set(s*7,51,11);b0.add(g);box(6,20,1.4,TEAL,0,-9,2,g,-.12,0,s*.08);box(5,16,1.3,AQUA,s*1.4,-26,4.6,g,-.2,0,s*.12,'#1c7fb0');return g});
 // 右手铜音叉，左手水球
 const r=hand(K,b,1);box(3.4,26,3.4,BRONZE,0,3,0,r);box(5.2,3.4,5.2,COPPER,0,-10,0,r);box(17,3.6,4,COPPER,0,-13,0,r);for(const s of[-1,1]){box(3.6,24,4,COPPER,s*7,-26,0,r);box(4.4,3,4.8,'#f0c38a',s*7,-38,0,r)}box(5,5,5,COPPER,0,17,0,r,0,0,Math.PI/4);
 P.arcs=[-19,-26,-33].map((y,i)=>box(12,1.6,1.6,VOLT,0,y,0,r,0,0,i%2?.35:-.35,'#ffc42a'));
 const l=hand(K,b,0),o=new G;o.position.set(0,-9,-2);l.add(o);box(11,11,11,'#8fe0fa',0,0,0,o,.6,.6,0,'#1c86bc');box(6,6,6,FOAM,0,0,0,o,.2,.9,.4,'#7fdcff');for(const[x,y,z]of[[9,3,2],[-8,-4,4],[2,9,-5]])box(2.6,2.6,2.6,AQUA,x,y,z,o,.4,.4,0,'#2aa6d8');P.orbs=[o];P.w=[l,r];
 // 肩后的小雨云：云团、下面三道雨丝、偶尔闪一下
 const c=P.cloud=new G;c.position.set(-33,72,14);b0.add(c);for(const[x,y,z,w,h,d,col]of[[0,0,0,20,9,14,CLOUD],[-8,3,1,12,10,12,'#94a7bf'],[7,4,-1,13,12,12,'#a7b8cc'],[-1,7,2,12,8,10,'#c3d0de'],[0,-4,0,22,4,12,GLOOM]])box(w,h,d,col,x,y,z,c);
 P.drops=[-7,0,7].map((x,i)=>box(1.4,7,1.4,AQUA,x,-12,i-1,c,0,0,0,'#35b6ea'));const z=P.zap=new G;z.position.set(2,-6,-5);c.add(z);box(2.6,7,2,VOLT,0,-3,0,z,0,0,.5,'#ffc42a');box(6,2,2,VOLT,1,-6,0,z,0,0,-.2,'#ffc42a');box(2.6,8,2,VOLT,1.4,-10,0,z,0,0,.5,'#ffc42a')}};
function pose(H,P,p,S,I,U){const an=S.anim,T=an?I-an.at:99,busy=an&&T<an.dur,storm=(S.zones||[]).some(z=>z.kind==='storm'),rain=(S.zones||[]).some(z=>z.kind==='rain');
 const pow=busy?bell(T/an.dur):U.castWindup>0?.6:0;
 P.cloud.position.y=72+2.2*Math.sin(I*1.7)+5*pow;P.cloud.position.x=-33+1.4*Math.sin(I*1.1);P.cloud.rotation.y=.12*Math.sin(I*.9);P.cloud.scale.setScalar(1+.05*Math.sin(I*2.1)+.35*pow);
 P.drops.forEach((d,i)=>{const q=(I*(rain?2.6:1.5)+i*.37)%1;d.position.y=-9-20*q;d.scale.setScalar(1-.55*q)});
 P.zap.visible=storm?Math.sin(I*17)>-.2:pow>.2||(I%3.1)<.16;
 P.arcs.forEach((a,i)=>{a.rotation.z=(i%2?.35:-.35)+.5*Math.sin(I*(23+i*5)+i);a.visible=pow>.1||p.wr>.1||Math.sin(I*(9+i*3)+i*2)>.1;a.scale.set(1,1+1.6*pow,1+1.6*pow)})}
const glow=(H,S,I)=>S.anim&&I-S.anim.at<.35?1:.35+(S.zones?.length?.25:0);

// ═════════ 画法 ═════════
const clockNow=()=>(performance.now?.()||0)/1000;
const line=(ctx,x,y,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()};
// 三层闪电：外光、主干、白芯。seed 随时间跳变，看起来在抖
const volt=(ctx,x,y,x1,y1,w,seed,a=1,amp=11)=>{const n=Math.max(3,Math.round(Math.hypot(x1-x,y1-y)/26));ctx.lineJoin='round';ctx.lineCap='round';for(const[c,q]of[[rgba('#59b8ff',.35*a),3.2],[rgba(VOLT,.95*a),1.4],[rgba('#ffffff',.95*a),.55]]){ctx.strokeStyle=c;ctx.lineWidth=w*q;zig(ctx,x,y,x1,y1,n,amp,seed)}};
const drop=(ctx,x,y,r,c,a=1)=>{ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.quadraticCurveTo(x+r*1.5,y-r*.1,x,y+r);ctx.quadraticCurveTo(x-r*1.5,y-r*.1,x,y-r*2);ctx.fill()};
const glowDisk=(ctx,x,y,r,c,a)=>{const g=ctx.createRadialGradient?.(x,y,1,x,y,r);if(!g)return;g.addColorStop(0,rgba(c,a));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};
const shot={
 // 普攻：一滴拉长的水，尾巴带泡
 drop(ctx,p,s){streak(ctx,40,AQUA,7,s);const T=clockNow();for(let i=0;i<3;i++)circle(ctx,-14-i*10,Math.sin(T*18+i*2)*4,3.2-i*.7,rgba(FOAM,.8));ctx.fillStyle='#3fb8e6';ctx.beginPath();ctx.moveTo(-18,0);ctx.quadraticCurveTo(-2,-9,6,-6.4);ctx.quadraticCurveTo(14,0,6,6.4);ctx.quadraticCurveTo(-2,9,-18,0);ctx.fill();ctx.strokeStyle='rgba(14,60,92,.7)';ctx.lineWidth=1.6;ctx.stroke();circle(ctx,4,-2,2.8,'#f4fdff')},
 volt(ctx,p,s){const T=clockNow(),q=Math.floor(T*28);glowDisk(ctx,0,0,46,'#59b8ff',.5);volt(ctx,-92,0,0,0,lw(4.4,s),q,1,15);volt(ctx,-64,Math.sin(q)*14,-6,0,lw(2.4,s),q+5,.8,10);circle(ctx,0,0,11,VOLT,'#ffffff',3);circle(ctx,0,0,5,'#ffffff');for(let i=0;i<4;i++){const a=q*1.9+i*TAU/4;line(ctx,Math.cos(a)*11,Math.sin(a)*11,Math.cos(a+.3)*22,Math.sin(a+.3)*22,HOT,2.2)}},
 shard(ctx,p,s){streak(ctx,44,ICE,9,s);poly(ctx,[[-20,0],[-7,-7.5],[24,0],[-7,7.5]],'#7fd6f6','rgba(20,84,124,.85)',1.8);poly(ctx,[[-14,-1],[-5,-5.4],[21,0]],'#effcff');line(ctx,-24,5,-10,3,rgba(FOAM,.8),2)}
};
const fx={
 // 扇形寒气
 chill(ctx,f,k){ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;const r=f.r*eo(k*2),g=ctx.createRadialGradient?.(0,0,8,0,0,r+10);if(g){g.addColorStop(0,rgba(FOAM,.75));g.addColorStop(1,rgba(AQUA,0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r+10,-f.cone/2-.1,f.cone/2+.1);ctx.closePath();ctx.fill()}},
 chip(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;for(let j=0;j<6;j++){const a=f.a-1.1+j*.44,r=12+30*eo(k*1.5);ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r-10*bell(k));ctx.rotate(a+k*4+j);poly(ctx,[[-6,0],[0,-3.4],[8,0],[0,3.4]],j%2?ICE:FOAM,'rgba(40,120,160,.6)',1);ctx.restore()}},
 // 雷 / 冰落在水面上的那一下
 surge(ctx,f,k){ctx.translate(f.x,f.y);const a=1-k,q=Math.floor(k*9);glowDisk(ctx,0,0,f.r*(1+k),VOLT,.55*a);circle(ctx,0,0,f.r*eo(k*1.8),null,rgba(HOT,.9*a),6*a+1);for(let j=0;j<8;j++){const b=j*TAU/8+q*.4;volt(ctx,0,0,Math.cos(b)*f.r*(.5+k),Math.sin(b)*f.r*(.5+k),2.6*a+.4,q+j*3,a,12)}},
 glaze(ctx,f,k){ctx.translate(f.x,f.y);const a=1-k,r=f.r*eo(k*1.8);circle(ctx,0,0,r,rgba(ICE,.4*a),rgba(FOAM,.95*a),6*a+1);for(let j=0;j<10;j++){const b=j*TAU/10,c=Math.cos(b),s=Math.sin(b),l=26*bell(k);poly(ctx,[[c*r*.7-s*6,s*r*.7+c*6],[c*r*.7,s*r*.7-l-8],[c*r*.7+s*6,s*r*.7-c*6]],j%2?FOAM:'#8fdcf7','rgba(30,104,148,.7)',1.3)}},
 // 冰冻：六棱冰簇从脚下冒出来
 freeze(ctx,f,k){ctx.translate(f.x,f.y);ctx.globalAlpha=1-k;const r=f.r*(1+.6*eo(k*1.6));circle(ctx,0,0,r,rgba(ICE,.3*(1-k)),FOAM,5*(1-k)+1);for(let j=0;j<8;j++){const a=j*TAU/8+.2,c=Math.cos(a),s=Math.sin(a),l=r*(.5+.35*(j%2));poly(ctx,[[c*r*.7-s*5,s*r*.7+c*5],[c*(r*.7+l),s*(r*.7+l)],[c*r*.7+s*5,s*r*.7-c*5]],j%2?FOAM:'#8fdcf7','rgba(30,104,148,.7)',1.4)}},
 // 电晕：往外炸的电弧
 jolt(ctx,f,k){ctx.translate(f.x,f.y);const a=1-k,r=f.r*(1+.7*eo(k*1.8));glowDisk(ctx,0,0,r*1.3,VOLT,.55*a);const q=Math.floor(k*9);for(let j=0;j<6;j++){const b=j*TAU/6+q*.7;volt(ctx,Math.cos(b)*r*.35,Math.sin(b)*r*.35,Math.cos(b+.3)*r*1.25,Math.sin(b+.3)*r*1.25,2.4*a+.4,q+j*3,a,7)}},
 jab(ctx,f,k){ctx.translate(f.x,f.y);const a=1-k;glowDisk(ctx,0,0,f.r*1.7,'#8fd0ff',.7*a);for(let j=0;j<5;j++){const b=j*TAU/5+f.seed;volt(ctx,0,0,Math.cos(b)*f.r*(.5+k),Math.sin(b)*f.r*(.5+k),2*a+.4,f.seed+j+Math.floor(k*6),a,6)}},
 // 潮湿的敌人之间的电流
 spark(ctx,f,k){const a=1-k*k,q=Math.floor(k*7)+f.seed*3;volt(ctx,f.x,f.y,f.x1,f.y1,4.6*a+.6,q,a,13);volt(ctx,f.x,f.y,f.x1,f.y1,2*a+.4,q+4,.7*a,20);glowDisk(ctx,f.x1,f.y1,44,VOLT,.6*a)},
 // 落雷：从天上劈下来，落点一圈电光
 strike(ctx,f,k){const a=1-k,h=f.idle?190:300,q=Math.floor(f.seed*3+k*5),x0=f.x+34*Math.sin(f.seed*2.3);if(k<.75)volt(ctx,x0,f.y-h,f.x,f.y,(f.idle?3:6.4)*a+.6,q,Math.min(1,a*1.4),f.idle?10:17);if(!f.idle&&k<.5)volt(ctx,mix(x0,f.x,.45),f.y-h*.55,f.x+44*Math.cos(f.seed),f.y-h*.2,2.4*a,q+3,a*.8,9);ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.62);circle(ctx,0,0,f.r*(.6+1.1*eo(k*1.8)),rgba(VOLT,.35*a),rgba(HOT,.95*a),5*a+1);ctx.restore();glowDisk(ctx,f.x,f.y,f.r*2,f.idle?'#8fd0ff':VOLT,.6*a)}
};
const rim=(ctx,r,c,T,w=3)=>{ctx.setLineDash?.([18,12]);ctx.lineDashOffset=-T*26;circle(ctx,0,0,r,null,c,w);ctx.setLineDash?.([])};
// 不规则的水洼边
const pond=(ctx,r,seed)=>{ctx.beginPath();for(let j=0;j<=28;j++){const a=j*TAU/28,q=r*(.97+.022*Math.sin(seed*2.1+j*1.35)+.014*Math.sin(seed+j*2.7));ctx[j?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath()};
/* 水面效果的公共画法：每片水从入口往外铺，只画已经走到的部分。水洼按圆裁，河道按路程取一段粗线，再按离入口的距离裁；和结算是同一个形状。
 * fill 收到“把当前这块涂满”的函数；deco 收到散布在水面上的固定点，用来画电弧和裂纹 */
function flow(ctx,z,T,fill,deco,edge){const left=z.until-T;if(z.done||left<=0||!z.seeds)return;const P=GAME_CONFIG.heroParams.hydroaero.P,map=GAME_CONFIG.map,V=window.HydroaeroV28,fade=Math.min(1,left/.5);
 for(const q of z.seeds){const gone=(T-q.at)*P.flow,room=z.reach-q.d,l=Math.min(gone,room);if(!q.on||l<=2||z.kind==='volt'&&T>=q.e)continue;ctx.save();ctx.globalAlpha=fade;const pts=[],near=o=>Math.hypot(o.x-q.x,o.y-q.y)<l-30;
  if(q.r){ctx.beginPath();ctx.arc(q.ox,q.oy,q.r*.985,0,TAU);ctx.clip();fill(()=>{ctx.beginPath();ctx.arc(q.x,q.y,l,0,TAU);ctx.fill()});for(let j=0;j<26;j++){const a=j*2.39996,d=q.r*.93*Math.sqrt((j+.5)/26),o={x:q.ox+Math.cos(a)*d,y:q.oy+Math.sin(a)*d,k:j+z.id};if(near(o))pts.push(o)}}
  else{const C=V.course(map);if(!C){ctx.restore();continue}const[from,to]=C.parts[q.k],lo=Math.max(from,q.s-Math.min(l,q.back??1e9)),hi=Math.min(to,q.s+Math.min(l,q.fore??1e9)),cut=C.cuts[q.k];
   // 水边是直线：越过它的部分裁掉
   if(cut){const L=4000,{x,y,nx,ny}=cut;ctx.beginPath();ctx.moveTo(x-ny*L,y+nx*L);ctx.lineTo(x+ny*L,y-nx*L);ctx.lineTo(x+ny*L-nx*L,y-nx*L-ny*L);ctx.lineTo(x-ny*L-nx*L,y+nx*L-ny*L);ctx.closePath();ctx.clip()}
   ctx.beginPath();ctx.arc(q.x,q.y,l,0,TAU);ctx.clip();
   fill(()=>{ctx.lineWidth=C.half*2;ctx.lineCap='butt';ctx.lineJoin='round';const a=V.onRiver(map,lo),b=V.onRiver(map,hi);ctx.beginPath();ctx.moveTo(a.x,a.y);for(let i=0;i<C.s.length;i++)if(C.s[i]>lo&&C.s[i]<hi)ctx.lineTo(C.r[i].x,C.r[i].y);ctx.lineTo(b.x,b.y);ctx.stroke();});
   // 两岸亮边：靠它看清哪里算水面
   ctx.strokeStyle=rgba(edge,.75);ctx.lineWidth=5;for(const side of[-1,1]){ctx.beginPath();for(let s=lo,i=0;s<=hi;s+=90,i++){const o=V.onRiver(map,s),n=V.onRiver(map,s+6),b=V.onRiver(map,s-6),a=Math.atan2(n.y-b.y,n.x-b.x)+Math.PI/2;ctx[i?'lineTo':'moveTo'](o.x+Math.cos(a)*C.half*.985*side,o.y+Math.sin(a)*C.half*.985*side)}ctx.stroke()}if(cut){const e=C.half*.985/Math.cos(map.riverSkew||0);ctx.beginPath();ctx.moveTo(cut.x-cut.ny*e-cut.nx*4,cut.y+cut.nx*e-cut.ny*4);ctx.lineTo(cut.x+cut.ny*e-cut.nx*4,cut.y-cut.nx*e-cut.ny*4);ctx.stroke()}
   for(let s=Math.ceil(lo/62);s<=Math.floor(hi/62);s++){const o=V.onRiver(map,s*62),n=V.onRiver(map,s*62+8),a=Math.atan2(n.y-o.y,n.x-o.x)+Math.PI/2,w=C.half*.92*Math.sin(s*2.17+s*s*.61);const v={x:o.x+Math.cos(a)*w,y:o.y+Math.sin(a)*w,k:s};if(near(v)&&V.beyond(C,q.k,v)<0)pts.push(v)}}
  deco(pts,fade);if(gone<room){ctx.globalAlpha=fade*.8;if(q.r)circle(ctx,q.x,q.y,l-6,null,rgba(edge,.9),10);else{
   // 最前沿那圈只画在水里的部分，不画到岸上
   ctx.strokeStyle=rgba(edge,.9);ctx.lineWidth=10;ctx.beginPath();let pen=false;for(let j=0;j<=72;j++){const a=j*TAU/72,o={x:q.x+Math.cos(a)*(l-6),y:q.y+Math.sin(a)*(l-6)},A=V.along(map,o,q.k),wet=A?.wet;if(wet)ctx[pen?'lineTo':'moveTo'](o.x,o.y);pen=wet}ctx.stroke()}}ctx.restore()}}
const zone={
 // 积水：雨停之后还留一会儿，水面有反光和缓慢的涟漪
 puddle(ctx,z,T){const left=z.until-T;if(z.done||left<=0)return;const k=eo((T-z.start)/.5),a=Math.min(1,left/.8),r=z.r;ctx.translate(z.x,z.y);ctx.globalAlpha=a;pond(ctx,r*k,z.id);const g=ctx.createRadialGradient?.(0,0,r*.1,0,0,r);if(g){g.addColorStop(0,'rgba(70,170,220,.34)');g.addColorStop(.8,'rgba(46,130,190,.3)');g.addColorStop(1,'rgba(46,130,190,.2)')}ctx.fillStyle=g||'rgba(46,130,190,.3)';ctx.fill();ctx.strokeStyle='rgba(190,238,255,.55)';ctx.lineWidth=3;ctx.stroke();
  for(let i=0;i<7;i++){const q=(T*.35+i*.29)%1,b=i*2.4+z.id,d=r*(.15+.7*((i*53%17)/17));ctx.save();ctx.translate(Math.cos(b)*d,Math.sin(b)*d);ctx.scale(1,.55);circle(ctx,0,0,6+46*q,null,rgba(FOAM,.4*(1-q)),2);ctx.restore()}},
 // 带电的水：整片水面泛黄光，电弧在水里乱窜，最前沿最亮
 volt(ctx,z,T,c,ally){flow(ctx,z,T,(area,left,q)=>{ctx.fillStyle=ctx.strokeStyle='rgba(255,222,90,.2)';area()},(pts,a)=>{const n=Math.floor(T*14);ctx.globalAlpha=a;for(let j=0;j<pts.length;j++){const o=pts[j];if((n*7+j*5)%4===0)continue;const b=((n>>1)*1.7+j*2.4)%TAU,l=70+50*((j*37%10)/10);volt(ctx,o.x-Math.cos(b)*l,o.y-Math.sin(b)*l,o.x+Math.cos(b)*l,o.y+Math.sin(b)*l,1.9,n+j*3,.9,15)}},ally?VOLT:FOE)},
 // 冻住的水：不透明的淡蓝冰面，白色裂纹；冰面还能冻人时裂纹里有亮光
 ice(ctx,z,T,c,ally){flow(ctx,z,T,(area,left,q)=>{ctx.fillStyle=ctx.strokeStyle='rgba(206,240,255,.5)';area()},(pts,a)=>{for(let j=0;j<pts.length;j++){const o=pts[j],s=o.k*1.9;ctx.globalAlpha=a*(z.used?.55:.95);ctx.strokeStyle=j%3?'rgba(255,255,255,.85)':'rgba(96,176,220,.8)';ctx.lineWidth=2.2;for(let i=0;i<3;i++){const b=s+i*TAU/3,l=44+30*((j*31+i*17)%10)/10;zig(ctx,o.x,o.y,o.x+Math.cos(b)*l,o.y+Math.sin(b)*l,3,9,j+i)}if(!z.used&&j%2===0){const p=.5+.5*Math.sin(T*3+j);poly(ctx,[[o.x-5,o.y],[o.x,o.y-9-5*p],[o.x+5,o.y],[o.x,o.y+7]],rgba('#ffffff',.55+.4*p),'rgba(70,160,210,.8)',1.4)}}},ally?ICE:FOE)},
 // 雨：斜雨丝不停落下，地上的水由 puddle 画
 rain(ctx,z,T,c,ally){if(z.done)return;const k=eo((T-z.start)/.25),a=Math.min(1,Math.max(0,z.until+.35-T)/.4),r=z.r;ctx.translate(z.x,z.y);ctx.globalAlpha=a;const g=ctx.createRadialGradient?.(0,0,r*.1,0,0,r);if(g){g.addColorStop(0,'rgba(40,90,130,.05)');g.addColorStop(1,'rgba(30,80,130,.16)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*k,0,TAU);ctx.fill()}rim(ctx,r*k,ally?rgba(AQUA,.9):rgba(FOE,.85),T);
  for(let i=0;i<16;i++){const q=(T*.9+i*.37)%1,b=i*2.4+Math.floor(T*.9+i*.37)*1.7,d=r*(.18+.68*((i*53%17)/17));ctx.save();ctx.translate(Math.cos(b)*d,Math.sin(b)*d);ctx.scale(1,.55);circle(ctx,0,0,3+20*q,null,rgba(FOAM,.75*(1-q)),2);ctx.restore()}
  ctx.lineCap='round';for(let i=0;i<72;i++){const q=(T*2.3+i*.283)%1,n=Math.floor(T*2.3+i*.283),b=(i*2.399+n*.9)%TAU,d=r*.95*Math.sqrt(((i*37+n*13)%97)/97),x=Math.cos(b)*d,y=Math.sin(b)*d,h=150*(1-q);ctx.strokeStyle=rgba(i%3?AQUA:FOAM,.75*Math.min(1,q*3));ctx.lineWidth=i%3?2:2.6;ctx.beginPath();ctx.moveTo(x+h*.16,y-h-26);ctx.lineTo(x+h*.16-4,y-h);ctx.stroke()}},
 // 雷云：地上的影子、边界、头顶慢慢转的云团，云里闪光；开始前用一圈进度提醒
 storm(ctx,z,T,c,ally){if(z.done)return;const R=GAME_CONFIG.heroParams.hydroaero.R,k=eo((T-z.start)/R.delay),a=Math.min(1,Math.max(0,z.until+.4-T)/.45),r=z.r,flick=.5+.5*Math.sin(T*13+z.id)*Math.sin(T*7.3);ctx.translate(z.x,z.y);ctx.globalAlpha=a;const g=ctx.createRadialGradient?.(0,0,r*.2,0,0,r);if(g){g.addColorStop(0,'rgba(24,34,66,.42)');g.addColorStop(.85,'rgba(30,44,84,.32)');g.addColorStop(1,'rgba(40,60,110,.1)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*k,0,TAU);ctx.fill()}
  rim(ctx,r*k,ally?rgba(VOLT,.9):rgba(FOE,.9),T,4);circle(ctx,0,0,r*k*.985,null,rgba('#59b8ff',.35),2);
  if(T<z.start+R.delay){ctx.strokeStyle=rgba(ally?VOLT:FOE,.95);ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,r*.5,-Math.PI/2,-Math.PI/2+TAU*c01((T-z.start)/R.delay));ctx.stroke()}
  // 云缘的电弧
  for(let j=0;j<3;j++){const q=Math.floor(T*11+j*3),b=q*2.1+j*2,s=.5;volt(ctx,Math.cos(b)*r*.96,Math.sin(b)*r*.96,Math.cos(b+s)*r*.96,Math.sin(b+s)*r*.96,1.7,q+j,.75,8)}
  ctx.save();ctx.translate(0,-r*.5);for(let i=0;i<13;i++){const b=i*TAU/13+T*(i%2?.22:-.16),d=r*(i%3===0?.22:.62),x=Math.cos(b)*d*k,y=Math.sin(b)*d*.42*k,q=r*(.2+.07*(i%3))*k;circle(ctx,x,y,q,i%2?`rgba(74,92,122,${.2+.04*flick})`:`rgba(120,140,172,${.17+.07*flick})`)}if(flick>.62)glowDisk(ctx,r*.3*Math.sin(T*3),0,r*.5,'#bfe2ff',.3);ctx.restore()}
};
// 正被带电的水电着：身上窜电弧，脚下几格表示再吃几下就会眩晕；站在冰面上：脚边结霜。身上带着电 / 霜时是同样的电弧 / 霜，只是没有格子
function shocked(ctx,t,T,m){const H=m.v22?.HERO?.hydroaero;if(!H?.casters)return;let b=null,cold=false;for(const u of H.casters()){const s=u.v22State;if(s?.shocks?.[t.id])b=s.shocks[t.id];if(s?.chills?.[t.id])cold=true}const own=t.statuses?.size?m.core.statuses(t,'HYDRO_MARK'):[];if(own.some(s=>s.tag==='ice'))cold=true;const live=own.some(s=>s.tag==='volt');if(!b&&!cold&&!live)return;const R=t.radius||22;ctx.save();ctx.translate(t.x,t.y);
 if(cold)for(let j=0;j<7;j++){const a=j*TAU/7+.3,x=Math.cos(a)*(R+3),y=Math.sin(a)*(R+3)*.62+6;poly(ctx,[[x-4,y+3],[x+Math.cos(a)*5,y-12-5*(j%2)],[x+4,y+3]],j%2?FOAM:'#a6e2f8','rgba(40,120,160,.65)',1.2)}
 if(b||live){const q=Math.floor(T*18),n=b?GAME_CONFIG.heroParams.hydroaero.P.volt_hits:0;for(let j=0;j<2;j++){const a=q*1.3+j*Math.PI;volt(ctx,Math.cos(a)*(R+2),Math.sin(a)*(R+2),Math.cos(a+1)*(R+7),Math.sin(a+1)*(R+7),1.7,q+j*5,.9,7)}for(let j=0;j<n;j++)circle(ctx,(j-(n-1)/2)*12,R+14,4.2,j<b.n?VOLT:'rgba(20,34,60,.75)',j<b.n?'#ffffff':rgba(VOLT,.8),1.4)}
 ctx.restore()}
// 目标身上：潮湿的水滴和倒计时；能触发控制时水滴是亮的，保护期内变成空心。冰冻和电晕各有一层罩子
function marks(ctx,t,T,viewer,m){const core=m.core;shocked(ctx,t,T,m);if(!t.statuses?.size)return;const wet=core.statuses(t,'HYDRO_WET')[0],lock=core.statuses(t,'STUN').find(s=>s.tag==='hydro-ice'||s.tag==='hydro-volt');if(!wet&&!lock)return;const R=t.radius||22;ctx.save();ctx.translate(t.x,t.y);
 if(wet){const left=wet.endTime-T,a=Math.min(1,left/.4),safe=core.statuses(t,'HYDRO_GUARD').length>0;ctx.save();ctx.globalAlpha=.9*a;ctx.scale(1,.7);circle(ctx,0,4,R+5,'rgba(70,170,220,.28)');ctx.restore();ctx.strokeStyle=rgba(safe?CLOUD:AQUA,.95*a);ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R+8,-Math.PI/2,-Math.PI/2+TAU*c01(left/(wet.duration||5)));ctx.stroke();
  for(let j=0;j<4;j++){const q=(T*1.3+j*.27)%1,x=(j-1.5)*R*.5;drop(ctx,x,-R*.9+R*1.5*q,2.6,AQUA,a*(1-q))}
  ctx.globalAlpha=a;const y=-R-16;if(safe){ctx.strokeStyle=rgba(CLOUD,.95);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(R+9,y-9);ctx.quadraticCurveTo(R+17,y,R+9,y+5);ctx.quadraticCurveTo(R+1,y,R+9,y-9);ctx.stroke()}else{glowDisk(ctx,R+9,y,17,AQUA,.6);drop(ctx,R+9,y+1,5,'#3fb8e6',a);circle(ctx,R+7.6,y,1.5,'#ffffff')}ctx.globalAlpha=1}
 if(lock?.tag==='hydro-ice'){const a=Math.min(1,(lock.endTime-T)/.15),r=R+10;ctx.globalAlpha=a;const pts=[0,1,2,3,4,5].map(j=>[Math.cos(j*TAU/6+.26)*r,Math.sin(j*TAU/6+.26)*r*1.12]);poly(ctx,pts,'rgba(168,232,252,.45)','rgba(236,252,255,.95)',3);line(ctx,pts[3][0]*.7,pts[3][1]*.7,pts[4][0]*.5,pts[4][1]*.75,'rgba(255,255,255,.9)',4);line(ctx,pts[0][0]*.6,pts[0][1]*.6,pts[1][0]*.5,pts[1][1]*.7,'rgba(255,255,255,.55)',3);for(let j=0;j<6;j+=2)poly(ctx,[[pts[j][0]-5,pts[j][1]+4],[pts[j][0]*1.28,pts[j][1]*1.28],[pts[j][0]+5,pts[j][1]-2]],FOAM,'rgba(40,120,160,.6)',1.2)}
 if(lock?.tag==='hydro-volt'){const q=Math.floor(T*20);for(let j=0;j<4;j++){const b=q*1.3+j*TAU/4;volt(ctx,Math.cos(b)*(R+4),Math.sin(b)*(R+4),Math.cos(b+1.1)*(R+8),Math.sin(b+1.1)*(R+8),2,q+j*5,.95,7)}}
 ctx.restore()}
return{portrait,style,build,shot,basic:{hydroaero:'drop'},fx,zone,marks,glow,pose,acting:()=>null,hidden:()=>false}});
})();
