/* 英雄音效：全部由代码实时合成，不包含任何游戏的原版录音。
 * 每个英雄登记一组配方：a 普攻出手，0～3 对应 Q/W/E/R 出手，c0～c3 开始蓄力，r0～r3 再按一次，fx:xx 对应特效瞬间，loop 持续声。
 * 角色人声（v 开头的键）和台词在 hero-voices-v22.js。
 * 配方由下面的音色积木拼成；第一次用到时渲染成一小段波形缓存，之后每次播放只做轻微变调。 */
(()=>{'use strict';
const VO=window.HeroVoices||{VOICES:{},LINES:{},add(){},recipes:()=>({})};
const RATE=32000,TAU=Math.PI*2;
// ═════════ 合成 ═════════
// 一层声音：k 类型，t 起点，d 时长，g 音量，f0→f1 频率滑动，q 共振，a 起音时间，w 波形，p 泛音列，am 抖动频率，b=1 中间响两头轻
function render(layers){
 let end=.05;for(const l of layers)end=Math.max(end,l.t+l.d);const out=new Float32Array(Math.ceil(Math.min(4,end+.02)*RATE));let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1};
 for(const l of layers){if(l.k==='v'){VO.add(out,l,RATE);continue}const n0=Math.floor(l.t*RATE),n=Math.floor(l.d*RATE),att=Math.max(1,(l.a??.004)*RATE),r=(l.f1||l.f0)/l.f0;let ph=0,lo=0,bp=0,hold=0,gate=1;
  const parts=l.p||[1],phs=parts.map(()=>0);
  for(let i=0;i<n&&n0+i<out.length;i++){const x=i/n;let e=l.b?Math.pow(Math.sin(Math.PI*Math.pow(x,l.c||1)),2):Math.min(1,i/att)*Math.exp(-x*(l.s??5))*(1-x);
   if(l.am)e*=.55+.45*Math.sin(TAU*l.am*i/RATE);
   if(l.j){if(--hold<=0){hold=RATE*l.j*(.4+.6*Math.abs(rnd()));gate=rnd()>-.1?1:.12}e*=gate}
   let f=l.f0*Math.pow(r,x);if(l.v)f*=1+l.v*Math.sin(TAU*(l.vr||6)*i/RATE);let v=0;
   if(l.k==='n'){const c=Math.min(.9,2*Math.sin(Math.PI*Math.min(f,RATE*.24)/RATE)),q=1/(l.q||1.2);const hi=rnd()-lo-q*bp;bp+=c*hi;lo+=c*bp;v=l.m==='lo'?lo:l.m==='hi'?hi:bp}
   else if(l.k==='m'){for(let k=0;k<parts.length;k++){phs[k]+=TAU*f*parts[k]/RATE;v+=Math.sin(phs[k])*Math.exp(-x*k*1.6)/(1+k*.55)}v*=.6}
   else{ph+=TAU*f/RATE;const s=Math.sin(ph+(l.fm?l.fm*Math.sin(ph*(l.fr||2)):0));v=l.w==='saw'?((ph/TAU)%1)*2-1:l.w==='sq'?(s>0?.7:-.7):l.w==='tri'?Math.asin(s)*2/Math.PI:s}
   out[n0+i]+=v*e*l.g}}
 let peak=0;for(let i=0;i<out.length;i++){out[i]=Math.tanh(out[i]*1.15);peak=Math.max(peak,Math.abs(out[i]))}
 const tail=Math.min(out.length,RATE*.012);for(let i=0;i<tail;i++)out[out.length-1-i]*=i/tail;
 if(peak>.95)for(let i=0;i<out.length;i++)out[i]*=.95/peak;return out}
// ═════════ 音色积木 ═════════
const N=(t,d,g,f0,f1,o={})=>({k:'n',t,d,g,f0,f1,...o}),T=(t,d,g,f0,f1,o={})=>({k:'t',t,d,g,f0,f1,...o}),METAL=[1,2.76,5.4,8.93],GLASS=[1,2.32,4.25,6.63],BELL=[.5,1,1.19,1.5,2,2.74];
const Z={
 swish:(t,d,f,g=.5)=>[N(t,d,g*1.5,f*.55,f*1.7,{b:1,q:1.6,c:.8})],                                   // 挥空的风声
 blade:(t,f=1,g=.5)=>[N(t,.17,g*1.6,1500*f,4600*f,{b:1,q:2,c:.7}),{k:'m',t:t+.03,d:.32,g:g*.2,f0:2300*f,f1:2250*f,p:METAL}], // 利刃出鞘
 slice:(t,f=1,g=.6)=>[N(t,.07,g*1.6,5200*f,2200*f,{q:.9}),N(t+.008,.1,g*1.1,900*f,350*f,{q:1.2})],         // 切中
 thud:(t,f=90,d=.22,g=.8)=>[T(t,d,g,f*1.9,f*.6,{s:4}),N(t,.06,g*.9,900,250,{m:'lo'})],                    // 重物落地、拳头
 clang:(t,f=700,d=.6,g=.4)=>[{k:'m',t,d,g,f0:f,f1:f*.995,p:METAL,s:4},N(t,.03,g,4200,2600,{q:1})],
 gun:(t,s=1,g=.8)=>[N(t,.05*s+.02,g*1.9,3400/s,900/s,{q:.7}),T(t,.12*s,g*.9,230/s,52,{s:5}),N(t+.02,.28*s,g*.55,1100/s,240/s,{m:'lo',s:6})], // 枪声
 pew:(t,d,f0,f1,g=.4,w='saw')=>[T(t,d,g,f0,f1,{w,s:4}),T(t,d*.8,g*.6,f0*1.5,f1*1.5,{s:5})],                    // 能量弹
 bow:(t,g=.6)=>[T(t,.16,g,310,165,{w:'tri',s:7}),T(t,.09,g*.5,930,500,{s:8}),N(t+.01,.2,g*1.1,2600,5200,{b:1,q:2.2,c:.6})],
 chime:(t,f,g=.25,d=.9)=>[{k:'m',t,d,g,f0:f,f1:f,p:GLASS,s:4}],
 bell:(t,f,g=.35,d=1.8)=>[{k:'m',t,d,g,f0:f,f1:f*.998,p:BELL,s:4,a:.002}],
 sparkle:(t,n,f,g=.16,step=.04)=>Array.from({length:n},(_,i)=>T(t+i*step,.16,g,f*(1+((i*7)%5)*.21),f*(1+((i*7)%5)*.21),{s:6})),
 ice:(t,g=.4)=>[N(t,.22,g*.9,6200,3000,{q:2.4}),...Z.chime(t,2900,g*.5,.5),...Z.chime(t+.05,4100,g*.35,.4),...Z.sparkle(t+.06,5,3600,g*.25,.03)],
 fire:(t,d,g=.6)=>[N(t,d,g*1.4,420,1100,{m:'lo',b:1,c:.6}),N(t,d,g*.9,2400,1500,{q:1,j:.012,s:3})],
 wind:(t,d,f=700,g=.7)=>[N(t,d,g*1.5,f*.6,f*1.5,{b:1,q:2.6,am:7}),N(t,d,g*.7,f*2.4,f*3.4,{b:1,q:3,am:11})],
 boom:(t,s=1,g=.9)=>[T(t,.55*s,g,125/s,28,{s:4}),N(t,.7*s,g*1.5,1500/s,110,{m:'lo',s:5}),N(t,.05,g*1.2,3200,1200,{q:.7}),N(t+.05,.5*s,g*.4,1900,700,{j:.014,s:4})],
 zap:(t,d,g=.45)=>[N(t,d,g*1.4,3800,2300,{q:1,j:.008,s:2.5}),T(t,d,g*.35,118,96,{w:'saw',fm:2.2,fr:3.1,s:2.5})],
 warp:(t,d,f0,f1,g=.4)=>[T(t,d,g,f0,f1,{v:.03,vr:19,b:1}),T(t,d,g*.6,f0*1.5,f1*1.5,{v:.04,vr:27,b:1}),N(t,d,g*.7,f0*3,f1*3,{b:1,q:4})],
 beam:(t,d,f,g=.4)=>[T(t,d,g*.6,f,f*.97,{w:'saw',v:.01,vr:31,s:1.2,a:.03}),T(t,d,g*.6,f*2.01,f*2,{s:1.2,a:.03,v:.02,vr:13}),N(t,d,g,f*9,f*7,{q:1.6,s:1.4,a:.02})],
 charge:(t,d,f0,f1,g=.35)=>[T(t,d,g,f0,f1,{b:1,c:2.4,v:.015,vr:14}),T(t,d,g*.5,f0*2,f1*2,{b:1,c:2.8}),N(t,d,g*.7,f0*5,f1*5,{b:1,c:2.6,q:3})],
 chain:(t,n,g=.3)=>Array.from({length:n},(_,i)=>({k:'m',t:t+i*.045+(i%3)*.012,d:.16,g:g*(1-i/n*.4),f0:1500+((i*37)%7)*210,f1:1500,p:METAL,s:6})),
 roar:(t,d,f,g=.6)=>[T(t,d,g*.55,f,f*.72,{w:'saw',fm:3,fr:.51,b:1,c:.7}),T(t,d,g*.4,f*1.52,f*1.1,{w:'saw',fm:2.4,fr:.37,b:1,c:.7}),N(t,d,g*1.1,620,430,{q:2.2,b:1,c:.7,am:29})],
 bubble:(t,n,g=.3,f=420)=>Array.from({length:n},(_,i)=>T(t+i*.05+(i%2)*.02,.09,g,f*(1+(i*5%4)*.24),f*(1.9+(i*5%4)*.3),{s:3,b:1})),
 splash:(t,s=1,g=.7)=>[N(t,.5*s,g*1.3,2600/s,700/s,{q:.8,s:5}),N(t+.05,.6*s,g*.7,900,350,{m:'lo',s:4}),...Z.bubble(t+.1,5,g*.25)],
 servo:(t,d,f,g=.3)=>[T(t,d,g,f,f*1.35,{w:'saw',b:1,am:46}),N(t,d,g*.7,f*9,f*13,{b:1,q:3})],
 click:(t,f=1800,g=.4)=>[N(t,.025,g*1.6,f*1.6,f,{q:1.5}),T(t,.03,g*.4,f,f*.7,{s:6})],
 soul:(t,d,f,g=.4)=>[T(t,d,g*.7,f,f*.8,{b:1,v:.05,vr:5}),T(t,d,g*.5,f*1.19,f*.96,{b:1,v:.05,vr:6.3}),N(t,d,g*.8,f*4,f*2.4,{b:1,q:5})],
 holy:(t,d,f,g=.25)=>[1,1.26,1.5,2].map((r,i)=>T(t+i*.02,d,g*(1-i*.15),f*r,f*r,{b:1,c:.55,v:.006,vr:5})),
 rumble:(t,d,g=.6)=>[N(t,d,g*1.6,160,85,{m:'lo',b:1,q:1.4}),T(t,d,g*.5,52,41,{b:1,v:.05,vr:9})],
 paper:(t,n,g=.3)=>Array.from({length:n},(_,i)=>N(t+i*.035,.03,g,3000+i*260,2400,{q:1}))
};
const mix=(...parts)=>parts.flat();
const S=Z;
// ═════════ 命中声：按武器类型 ═════════
const HIT={
 blade:()=>mix(S.slice(0),S.thud(0,130,.09,.3)),axe:()=>mix(S.slice(0,.62,.8),S.thud(0,85,.18,.7)),heavy:()=>mix(S.thud(0,72,.26,.95),S.slice(.004,.55,.5)),
 claw:()=>mix(S.slice(0,1.15,.5),S.slice(.035,.9,.5)),fist:()=>mix(S.thud(0,105,.15,.9),[N(0,.04,1.2,1700,700,{q:.8})]),arrow:()=>mix(S.thud(0,190,.08,.5),[N(0,.05,.9,2600,900,{q:1})]),
 shot:()=>mix([N(0,.035,1,2900,1100,{q:.9})],S.thud(0,210,.06,.35)),magic:()=>mix([N(0,.14,.7,2100,700,{q:2})],[T(0,.15,.35,760,300,{s:5})]),crit:()=>mix(S.slice(0,.8,.9),S.thud(0,66,.28,.95),S.clang(0,1500,.22,.16))
};
// ═════════ 每个英雄 ═════════
const R={
 ashe:{a:()=>S.bow(0),0:()=>mix(S.chime(0,1700,.3,.5),S.swish(0,.25,1800,.4)),1:()=>mix(S.bow(0,.5),S.bow(.02,.45),S.bow(.04,.4),S.ice(.05,.3)),2:()=>mix(S.warp(0,.6,900,2100,.3),S.wind(.1,.7,1500,.3)),3:()=>mix(S.bow(0,.9),S.ice(.02,.7),S.wind(.05,1.1,900,.6),S.chime(.1,1400,.35,1.3))},
 garen:{a:()=>S.blade(0,.7,.6),0:()=>mix(S.clang(0,520,.7,.4),S.holy(0,.5,330,.15)),1:()=>mix(S.clang(0,340,.6,.45),S.holy(.02,.8,262,.25)),2:()=>mix(S.swish(0,.35,900,.7),S.blade(.1,.6,.3)),spin:()=>mix(S.swish(0,.34,860,.8),S.swish(.24,.34,980,.7)),3:()=>mix(S.holy(0,.6,392,.3),S.blade(.22,.5,.6),S.boom(.42,1.1,.95),S.clang(.42,240,1.1,.45))},
 lux:{a:()=>mix(S.pew(0,.14,1500,900,.18,'tri'),S.sparkle(0,3,2400,.12)),0:()=>mix(S.chime(0,1250,.3,.7),S.warp(0,.35,700,1500,.3)),1:()=>mix(S.holy(0,.7,523,.2),S.swish(0,.5,1700,.3)),2:()=>mix(S.warp(0,.5,1300,700,.3),S.sparkle(.05,9,2100,.13)),burst:()=>mix(S.boom(0,.7,.6),S.chime(0,1560,.35,.8),S.sparkle(.03,8,2300,.14)),c3:()=>S.charge(0,1,260,1500,.4),3:()=>mix(S.beam(0,1.1,196,.75),S.boom(0,.8,.5),S.holy(0,1.1,784,.25))},
 zero:{a:()=>S.pew(0,.1,1100,420,.25,'sq'),0:()=>mix(S.pew(0,.2,620,1900,.3,'sq'),S.zap(0,.16,.25)),1:()=>mix(S.zap(0,.5,.4),S.sparkle(0,8,900,.14,.05)),2:()=>mix(S.warp(0,.35,1800,400,.4),S.sparkle(.1,6,1500,.12)),3:()=>mix(S.charge(0,.35,120,1100,.4),S.zap(.3,.9,.6),S.boom(.32,1,.7))},
 yasuo:{a:()=>mix(S.blade(0,1.05,.5),S.wind(0,.2,1300,.25)),0:()=>mix(S.blade(0,1.25,.75),S.wind(0,.35,1100,.5)),1:()=>S.wind(0,1.6,520,.95),q3:()=>mix(S.wind(0,.95,620,.95),S.blade(0,.9,.6),S.swish(.05,.5,1500,.5)),2:()=>mix(S.swish(0,.2,2300,.7),S.slice(.1,1.1,.4)),3:()=>mix(S.wind(0,.35,1500,.6),S.blade(.18,1.1,.6),S.blade(.42,1.25,.6),S.blade(.66,.9,.7),S.boom(.85,.9,.7))},
 masteryi:{a:()=>S.blade(0,1.15,.5),0:()=>mix(S.warp(0,.2,900,2600,.4),S.blade(.15,1.3,.4),S.blade(.32,1.4,.4),S.blade(.49,1.2,.4),S.blade(.66,1,.5)),1:()=>S.holy(0,1.5,294,.28),2:()=>mix(S.clang(0,1250,.8,.25),S.holy(0,.4,587,.15)),3:()=>mix(S.holy(0,.8,440,.3),S.wind(0,.8,1200,.4))},
 khazix:{a:()=>mix(S.swish(0,.12,2100,.6),S.click(.05,2400,.2)),0:()=>mix(S.swish(0,.14,1500,.7),S.slice(.08,.8,.7),S.roar(0,.22,210,.2)),1:()=>mix(S.pew(0,.18,300,900,.3),[N(0,.2,.9,1800,3300,{b:1,q:2})]),2:()=>mix(S.wind(0,.5,800,.6),S.paper(0,10,.25)),3:()=>mix(S.warp(0,.7,1500,240,.35),S.paper(.05,12,.2))},
 sett:{a:()=>S.swish(0,.14,700,.8),0:()=>mix(S.roar(0,.3,150,.4),S.thud(.02,110,.2,.5)),c1:()=>mix(S.charge(0,.75,70,240,.6),S.rumble(0,.75,.5)),1:()=>mix(S.boom(0,1.2,1),S.roar(0,.6,130,.5)),2:()=>mix(S.swish(0,.2,600,.7),S.thud(.18,80,.3,1)),3:()=>mix(S.roar(0,.5,120,.5),S.wind(.1,.7,500,.5),S.boom(.95,1.3,1))},
 genji:{a:()=>mix(S.swish(0,.11,3400,.5),S.clang(0,3100,.2,.12)),a2:()=>mix(S.swish(0,.26,760,.8),S.blade(.02,.75,.7),S.roar(.03,.3,190,.18)),0:()=>mix(S.swish(0,.12,3000,.6),S.clang(0,2700,.25,.18)),1:()=>mix(S.clang(0,1900,.4,.25),S.swish(0,.35,2400,.5)),2:()=>mix(S.warp(0,.22,700,2600,.4),S.blade(.04,1.4,.7)),3:()=>mix(S.blade(0,.8,.7),S.roar(.12,1.1,175,.45),S.charge(0,.6,200,900,.3),S.clang(.1,980,1,.25))},
 darius:{a:()=>S.swish(0,.2,620,.9),c0:()=>S.swish(0,.55,360,.6),0:()=>mix(S.swish(0,.3,560,1),S.clang(.1,420,.5,.3)),1:()=>mix(S.swish(0,.15,700,.7),S.clang(.05,380,.35,.3)),2:()=>mix(S.chain(0,5,.3),S.swish(.05,.25,520,.8)),3:()=>mix(S.roar(0,.4,115,.4),S.swish(.1,.25,480,.9),S.boom(.32,1.1,1),S.clang(.32,300,.8,.4))},
 illaoi:{a:()=>mix(S.swish(0,.2,480,.8),S.thud(.08,70,.2,.4)),0:()=>mix(S.splash(0,.8,.5),S.swish(.1,.35,420,.9),S.thud(.35,60,.3,.9)),1:()=>mix(S.swish(0,.18,560,.8),S.clang(.06,260,.6,.4)),2:()=>mix(S.soul(0,.7,190,.55),S.swish(0,.3,700,.5)),3:()=>mix(S.swish(0,.3,400,.8),S.boom(.35,1.3,1),S.splash(.4,1.3,.6),S.bell(.35,130,.5,1.6))},
 ana:{a:()=>mix(S.gun(0,.8,.5),S.pew(0,.12,1900,700,.12,'tri')),0:()=>S.click(0,2100,.5),1:()=>mix([N(0,.1,1,2400,4600,{b:1,q:2})],S.click(0,1500,.3)),2:()=>mix(S.swish(0,.25,1500,.4),S.chime(.22,1900,.35,.4),S.splash(.25,.6,.5)),3:()=>mix(S.gun(0,.7,.5),S.charge(.02,.5,240,1500,.4),S.holy(.25,.8,494,.3))},
 dva:{a:()=>mix(S.gun(0,.55,.45),S.pew(0,.07,900,300,.2,'sq')),0:()=>mix(S.gun(0,.5,.35),[0,.06,.12,.18].flatMap(t=>[N(t,.16,.7,1500,3200,{b:1,q:1.6,c:.5})])),1:()=>mix(S.beam(0,.5,310,.35),S.click(0,1300,.4)),2:()=>mix(S.fire(0,.7,.6),[T(0,.6,.3,130,320,{w:'saw',b:1,c:.5})]),3:()=>mix(S.servo(0,.5,140,.4),S.charge(.2,2.6,110,1650,.5),S.beam(.4,2.2,98,.25)),blast:()=>mix(S.boom(0,2,1),S.rumble(.1,1.8,.8),S.beam(0,.5,72,.4)),r2:()=>[N(0,.3,.9,1000,300,{m:'lo'})],pilot:()=>mix(S.pew(0,.08,1500,620,.3,'sq'),S.click(0,2200,.2)),MechEjected:()=>mix(S.boom(0,1,.9),S.wind(.05,.6,1000,.5),S.click(0,900,.5)),MechCalled:()=>mix(S.wind(0,.35,600,.6),S.boom(.25,1.2,1),S.servo(.4,.4,160,.4))},
 zarya:{a:()=>S.zap(0,.16,.25),0:()=>mix(S.pew(0,.2,260,90,.45),S.thud(0,90,.25,.7)),1:()=>mix(S.warp(0,.4,320,760,.45),S.chime(.05,880,.2,.7)),2:()=>mix(S.warp(0,.4,480,1100,.4),S.chime(.05,1320,.2,.6)),3:()=>mix(S.gun(0,1.2,.6),S.warp(.3,1.4,420,70,.6),S.rumble(.35,1.5,.7)),loop:()=>S.beam(0,1.2,144,.3)},
 dio:{a:()=>S.swish(0,.09,900,.8),0:()=>mix(S.thud(0,112,.1,.7),S.swish(0,.12,900,.5)),pummel:()=>mix([0,1,2,3].flatMap(i=>S.thud(i*.088,112+(i%3)*14,.085,.7))),1:()=>mix([0,.04,.08].flatMap(t=>S.blade(t,1.5,.35))),2:()=>S.warp(0,.25,300,1200,.4),3:()=>mix(S.warp(0,1,900,60,.55),S.clang(0,180,1.6,.45),[.5,.75,1,1.25,1.5].flatMap(t=>S.click(t,2600,.35))),r3:()=>S.warp(0,.4,120,900,.45),revive:()=>mix(S.soul(0,1.2,150,.5),S.charge(0,1.1,70,420,.45))},
 longsword_hunter:{a:()=>S.blade(0,.85,.65),0:()=>mix(S.blade(0,.95,.75),S.swish(.05,.25,1300,.5)),1:()=>mix(S.swish(0,.4,900,.7),S.blade(.35,.8,.8),S.boom(.55,.6,.4)),2:()=>mix(S.swish(0,.25,1800,.6),S.clang(.03,1600,.5,.2)),3:()=>mix(S.clang(0,2200,.35,.25),S.charge(0,.45,300,1300,.25),S.click(.4,1500,.4)),q2:()=>mix(S.blade(0,1.08,.7),S.swish(.05,.25,1500,.5)),q3:()=>mix(S.blade(0,.95,.6),S.blade(.12,1.15,.6),S.swish(.05,.3,1300,.5)),q5:()=>mix(S.swish(0,.5,820,.95),S.blade(.05,.8,.9),S.clang(.3,1700,.7,.25)),helm:()=>mix(S.wind(0,.5,1100,.6),S.blade(.4,.75,.95),S.boom(.52,.9,.6)),draw:()=>mix(S.clang(0,2300,.25,.25),S.blade(.02,1.25,.95),S.wind(.02,.35,1700,.5)),release:()=>mix(S.charge(0,.3,300,1200,.25),S.blade(.25,.9,.95),S.boom(.3,.8,.5)),LSPerfectCounter:()=>mix(S.clang(0,1850,1.1,.45),S.blade(.02,1.4,.6))},
 herrscher_of_the_void:{a:()=>mix(S.pew(0,.16,420,1300,.25,'tri'),S.chime(0,2100,.12,.3)),0:()=>S.warp(0,.6,240,980,.45),1:()=>mix(S.warp(0,.6,1100,300,.4),S.clang(.2,820,.6,.25)),2:()=>S.warp(0,.25,1900,500,.5),3:()=>mix(S.warp(0,.8,160,1200,.5),S.boom(.6,1.2,.8),S.bell(.6,392,.35,1.6)),HOVModeEntered:()=>mix(S.holy(0,.9,311,.28),S.warp(0,.7,150,900,.4)),HOVModeExited:()=>S.warp(0,.45,900,170,.4)},
 xuefeng:{a:()=>S.blade(0,.95,.6),0:()=>mix(S.ice(0,.5),S.blade(.02,1,.7),S.wind(0,.3,1400,.4)),1:()=>mix(S.ice(0,.3),S.paper(.05,6,.3)),2:()=>mix(S.wind(0,.35,1500,.7),S.swish(0,.2,2200,.5)),3:()=>mix(S.ice(0,.6),S.blade(.1,.8,.8),S.boom(.25,.9,.6),S.chime(.25,1180,.3,1.1)),r2:()=>[N(0,.28,.8,1300,420,{m:'lo'})],XuefengVitalBroken:()=>mix(S.ice(0,.5),S.chime(0,1560,.35,.6)),loop:()=>[N(0,1.2,.6,900,900,{q:1.6,s:0,a:.05})]},
 anvil:{a:()=>mix(S.swish(0,.2,430,.8),S.servo(0,.18,120,.25)),0:()=>mix(S.servo(0,.25,150,.4),S.fire(.1,.35,.6),S.thud(.2,64,.35,1)),1:()=>mix(S.clang(0,300,.8,.5),S.servo(0,.25,110,.3)),2:()=>mix(S.fire(0,.4,.5),S.boom(.4,1.1,.95)),3:()=>mix(S.fire(0,.8,.7),S.boom(0,.7,.6),S.wind(.4,.9,420,.6)),drop:()=>mix(S.wind(0,.45,700,.7),[T(0,.45,.3,620,130,{b:1})]),land:()=>mix(S.boom(0,1.7,1),S.rumble(.1,1.3,.7),S.clang(0,210,.9,.4))},
 great_sword:{a:()=>S.swish(0,.26,420,1),charge:()=>mix(S.charge(0,1.5,80,300,.5),S.servo(0,.2,90,.2)),0:()=>mix(S.swish(0,.25,430,1),S.boom(.14,.9,.8),S.clang(.14,230,.7,.35)),q3:()=>mix(S.swish(0,.3,360,1),S.boom(.16,1.3,1),S.clang(.16,200,1,.45)),1:()=>mix(S.clang(0,360,.5,.4),S.swish(0,.2,420,.5)),w2:()=>mix(S.swish(0,.25,500,.9),S.clang(.08,480,.8,.45)),focus:()=>mix(S.swish(0,.22,560,.8),S.clang(.08,620,.5,.35)),2:()=>mix(S.swish(0,.2,520,.8),S.thud(.12,70,.28,1)),3:()=>S.charge(0,1.1,60,340,.6),drop:()=>mix(S.swish(0,.28,380,1),S.boom(.16,1.4,1),S.clang(.16,190,1.2,.45))},
 claude:{a:()=>mix(S.pew(0,.13,660,990,.22,'tri'),S.click(0,1600,.15)),0:()=>mix(S.paper(0,7,.25),S.chime(0,740,.25,.6)),1:()=>S.holy(0,.7,370,.25),2:()=>mix(S.click(0,1200,.4),S.warp(.02,.35,500,1300,.3)),3:()=>mix(S.warp(0,.5,300,900,.35),S.holy(.15,.9,440,.28)),ClaudeFormChanged:()=>mix(S.click(0,1300,.4),S.chime(.05,880,.25,.4)),ClaudeParry:()=>mix(S.clang(0,1500,.5,.35),S.chime(0,1320,.25,.5)),ClaudeFinisher:()=>mix(S.holy(0,.6,554,.3),S.boom(.08,.9,.7))},
 cassidy:{a:()=>S.gun(0,1.25,.95),0:()=>S.click(0,1300,.4),1:()=>mix(S.swish(0,.3,800,.6),S.click(.28,1700,.4),S.click(.36,1500,.35)),2:()=>mix(S.swish(0,.22,1300,.4),S.click(.05,2600,.4)),3:()=>mix(S.bell(0,220,.35,2),S.wind(0,1.6,380,.35),S.rumble(0,1.6,.35)),'fan':()=>S.gun(0,1,.75),'flash':()=>mix(S.boom(0,.45,.9),S.clang(0,2900,.6,.25)),'deadShot':()=>S.gun(0,1.5,1),'lock':()=>S.click(0,900,.25),r3:()=>S.click(0,700,.4)},
 chainbreaker:{a:()=>mix(S.chain(0,3,.25),S.swish(0,.18,800,.6)),0:()=>mix(S.chain(0,7,.35),S.swish(.05,.3,900,.7)),1:()=>mix(S.soul(0,.45,260,.45),S.thud(.05,90,.2,.6)),2:()=>mix(S.swish(0,.25,900,.7),S.chain(0,3,.25)),r2:()=>mix(S.chain(0,7,.45),S.warp(0,.25,500,1100,.3)),3:()=>mix(S.chain(0,9,.35),S.soul(.15,.9,170,.55),S.charge(.1,.6,160,720,.3))},
 tracer:{a:()=>S.pew(0,.05,2300,1100,.28),0:()=>mix(S.swish(0,.12,1100,.6),S.thud(.05,140,.09,.5)),1:()=>mix(S.warp(0,.16,900,3000,.45),[N(0,.12,.6,3500,6500,{b:1,q:2})]),2:()=>mix(S.warp(0,.9,2400,420,.4),S.warp(.35,.6,500,2100,.35)),3:()=>mix(S.swish(0,.2,1300,.5),[.15,.4,.6,.75,.87,.96,1.03,1.09].flatMap(t=>S.click(t,2900,.4))),blast:()=>mix(S.boom(0,1.1,1),S.warp(0,.35,1500,260,.35))},
 akali:{a:()=>S.blade(0,1.35,.5),0:()=>mix([0,.022,.044,.066].flatMap(t=>S.swish(t,.12,3400,.4)),S.clang(.02,3300,.25,.12)),1:()=>mix([N(0,1.1,1.5,900,380,{m:'lo',s:3.5})],S.click(0,1100,.5),S.thud(0,130,.12,.5)),2:()=>mix(S.swish(0,.3,1500,.6),S.swish(.18,.2,3000,.6),S.clang(.2,2500,.3,.18)),r2:()=>mix(S.swish(0,.2,2500,.8),S.blade(.1,1.3,.5)),3:()=>mix(S.wind(0,.3,1700,.6),S.blade(.1,1.05,.75)),r3:()=>mix(S.warp(0,.18,500,2100,.35),S.blade(.05,1.5,.8),S.slice(.14,1.2,.7))},
 zed:{a:()=>mix(S.blade(0,1.1,.45),S.blade(.03,1.25,.35)),0:()=>mix(S.swish(0,.32,2500,.7),{k:'m',t:0,d:.45,g:.16,f0:1700,f1:1650,p:METAL,s:3,am:32}),1:()=>mix(S.warp(0,.3,420,150,.5),[N(0,.4,1.1,700,250,{m:'lo'})]),r1:()=>S.warp(0,.22,160,640,.5),2:()=>mix(S.swish(0,.25,1700,.8),S.blade(.04,.95,.5)),3:()=>mix(S.warp(0,.5,700,95,.6),S.soul(.05,.8,140,.45),S.blade(.75,.9,.7)),r3:()=>S.warp(0,.25,150,600,.5),'fx:boom':()=>mix(S.boom(0,.7,.7),S.slice(0,.7,.9))},
 katarina:{a:()=>mix(S.blade(0,1.2,.45),S.swish(.03,.1,2700,.4)),0:()=>mix(S.swish(0,.16,2900,.6),S.clang(.02,2100,.3,.2),S.clang(.24,2400,.2,.14)),1:()=>mix(S.swish(0,.25,2100,.5),S.clang(.03,1800,.3,.15)),2:()=>mix(S.warp(0,.13,600,2800,.4),S.slice(.03,1.1,.6)),3:()=>mix(S.blade(0,1.3,.6),S.wind(0,.4,1100,.5)),whirl:()=>mix([0,1,2].flatMap(k=>S.swish(k*.166,.15,2300+k*420,.6)),S.wind(0,.5,900,.35)),'fx:arc':()=>mix(S.swish(0,.25,2100,.8),S.blade(.02,1.2,.5))},
 talon:{a:()=>S.blade(0,1.02,.5),0:()=>mix(S.swish(0,.2,1300,.7),S.blade(.1,1,.6)),1:()=>mix([0,.025,.05].flatMap(t=>S.swish(t,.2,2300,.45)),S.clang(.02,1900,.3,.16)),2:()=>mix(S.swish(0,.4,900,.6),S.thud(.02,130,.1,.4),S.thud(.75,120,.12,.5)),back:()=>mix([0,.03,.06].flatMap(t=>S.swish(t,.26,2700,.45)),S.clang(.03,2100,.25,.14)),3:()=>mix(S.warp(0,.4,900,200,.35),[0,.02,.04,.06].flatMap(t=>S.swish(t,.3,2600,.4)),S.clang(0,1500,.6,.2)),r3:()=>mix([0,.03,.06].flatMap(t=>S.swish(t,.3,2900,.45)),S.blade(.25,1.1,.7))},
 ekko:{a:()=>mix(S.swish(0,.16,1100,.7),S.chime(.03,1250,.12,.25)),0:()=>mix(S.warp(0,.4,420,900,.4),{k:'m',t:0,d:.6,g:.15,f0:900,f1:880,p:METAL,s:3,am:17}),back:()=>mix(S.warp(0,.35,980,430,.4),S.swish(0,.25,1500,.45)),1:()=>mix(S.warp(0,.7,1200,320,.35),[.1,.35,.6].flatMap(t=>S.click(t,2300,.25))),2:()=>mix(S.warp(0,.25,500,1500,.4),S.swish(0,.2,1500,.5)),3:()=>mix([.02,.12,.21,.29,.36,.42,.47].flatMap(t=>S.click(t,2500,.35)),S.warp(0,.55,2200,200,.45),S.boom(.52,1.1,.9),S.chime(.52,700,.35,1.2))},
 fizz:{a:()=>mix(S.swish(0,.13,1700,.6),S.bubble(.04,2,.15,700)),0:()=>mix(S.swish(0,.2,1900,.7),S.splash(.05,.5,.4)),1:()=>mix(S.bubble(0,4,.25,520),S.clang(0,1400,.4,.16)),2:()=>mix(S.swish(0,.25,1500,.6),S.bubble(.05,5,.2,620)),r2:()=>S.swish(0,.25,1300,.6),'fx:water':()=>S.splash(0,1.1,.8),3:()=>mix(S.swish(0,.25,1200,.5),S.bubble(.05,8,.25,380),S.rumble(.2,1.7,.45)),'fx:shark':()=>mix(S.splash(0,1.6,1),S.roar(.02,.5,95,.6),S.boom(.05,1,.8))},
 vayne:{a:()=>mix(S.click(0,1700,.45),[N(0,.16,1.1,2300,5000,{b:1,q:2.4,c:.6})],T(0,.09,.4,420,210,{w:'tri',s:6})),0:()=>mix(S.swish(0,.28,1000,.7),S.thud(.2,120,.1,.35)),2:()=>mix(S.click(0,1100,.6),S.gun(0,.9,.55),[N(0,.25,1,1700,3600,{b:1,q:2})]),3:()=>mix(S.bell(0,196,.4,1.7),S.warp(0,.6,240,560,.35),S.wind(0,.8,700,.35)),silver:()=>mix(S.chime(0,2350,.4,.6),S.clang(0,1750,.4,.25))},
 jinx:{a:()=>mix(S.gun(0,.5,.5),S.click(.01,2100,.2)),a2:()=>mix(S.gun(0,1.2,.6),[N(.02,.3,1,900,1900,{b:1,q:1.4})]),0:()=>mix(S.click(0,900,.6),S.click(.09,1300,.6),S.servo(0,.25,190,.3)),r0:()=>mix(S.click(0,1300,.6),S.click(.09,900,.6),S.servo(0,.2,260,.3)),c1:()=>S.charge(0,.6,300,2300,.35),1:()=>mix(S.zap(0,.4,.7),S.pew(0,.25,2600,300,.4)),2:()=>mix([0,.05,.1].flatMap(t=>S.click(t,1500,.35)),S.swish(0,.3,900,.4)),3:()=>mix(S.gun(0,1.6,.9),S.fire(.02,1.5,.9),[T(.05,1.3,.35,190,760,{w:'saw',b:1,c:.6})]),'fx:boom':()=>S.boom(0,1,.85)},
 caitlyn:{a:()=>S.gun(0,.95,.75),a2:()=>mix(S.gun(0,1.25,.95),S.clang(0,2300,.35,.2)),0:()=>mix(S.gun(0,1.35,.95),[N(.02,.4,.8,2300,900,{b:1,q:1.6})]),1:()=>mix(S.click(0,1200,.4),S.clang(.12,950,.3,.25)),2:()=>mix(S.gun(0,.8,.55),S.swish(0,.35,1100,.7)),c3:()=>mix(S.click(0,1600,.5),S.charge(.05,.95,420,900,.2)),3:()=>mix(S.click(0,1600,.5),[.25,.5,.75].flatMap(t=>T(t,.07,.25,1500,1500,{s:3})),T(.95,.1,.3,2100,2100,{s:3})),shot:()=>mix(S.gun(0,1.7,1),[N(.03,.8,.7,1700,400,{b:1,q:1.4,c:.5})])},
 ezreal:{a:()=>mix(S.pew(0,.12,1300,720,.25,'tri'),S.sparkle(0,2,2700,.1)),0:()=>mix(S.pew(0,.2,1900,520,.35),S.sparkle(.01,4,2500,.12)),1:()=>mix(S.warp(0,.35,560,1250,.35),S.chime(0,1500,.2,.5)),2:()=>mix(S.warp(0,.2,2600,500,.45),S.sparkle(.05,6,2100,.13),S.pew(.24,.14,1500,800,.25,'tri')),c3:()=>S.charge(0,1,220,1250,.4),3:()=>mix(S.beam(0,.9,262,.6),S.wind(0,1,1200,.6),S.boom(0,.7,.5))},
 dmon:{a:()=>mix(S.beam(0,.18,150,.3),S.swish(0,.2,900,.85),[T(0,.2,.4,240,120,{w:'saw',v:.05,vr:24,b:1})]),
  0:()=>mix(S.servo(0,.22,230,.4),S.click(.04,1100,.5),S.click(.16,1500,.5)),r0:()=>mix(S.servo(0,.18,260,.35),S.click(.12,900,.5)),gun:()=>mix(S.gun(0,.6,.5),S.pew(0,.06,760,260,.22,'sq')),
  'fx:guardUp':()=>mix(S.warp(0,.32,210,660,.45),S.beam(0,.4,220,.3)),r1:()=>S.warp(0,.25,620,190,.4),'fx:guardHit':()=>mix(S.clang(0,1150,.22,.2),S.zap(0,.09,.25)),'fx:guardBreak':()=>mix(S.ice(0,.6),S.boom(0,.7,.6),S.warp(0,.5,800,90,.4)),
  'fx:surge':()=>mix(S.fire(0,.35,.8),S.swish(0,.25,900,.9),S.beam(.03,.25,170,.4)),2:()=>mix(S.fire(0,.5,.8),[T(0,.4,.35,110,340,{w:'saw',b:1,c:.5})]),r2:()=>[N(0,.3,.9,1100,350,{m:'lo'})],
  c3:()=>mix(S.servo(0,.4,120,.4),S.charge(0,1.6,85,980,.6),S.beam(.1,1.5,110,.35)),3:()=>[],'fx:limit':()=>mix(S.swish(0,.35,620,1),S.beam(0,.8,130,.6),S.boom(.05,1.4,1),S.blade(0,.5,.6)),
  MechEjected:()=>mix(S.boom(0,1.1,.95),S.wind(.05,.6,1000,.5),S.click(0,900,.5)),'fx:call':()=>mix(T(0,.12,.3,880,880,{s:2}),T(.16,.12,.3,1320,1320,{s:2}),S.wind(.5,.75,500,.7)),MechCalled:()=>mix(S.boom(0,1.4,1),S.servo(.15,.5,150,.5),S.clang(0,240,.8,.35)),
  pilot:()=>mix(S.gun(0,.42,.4),S.click(0,2300,.15)),loop:()=>mix([N(0,1.2,.9,520,520,{m:'lo',s:0,a:.05})],[T(0,1.2,.16,150,150,{w:'saw',s:0,v:.03,vr:21,a:.05})])},
 vendetta:{a:()=>mix(S.swish(0,.24,760,.95),S.blade(.02,.62,.4)),a2:()=>mix(S.swish(0,.34,430,1.1),S.blade(.03,.5,.5),S.thud(.09,62,.4,.9),S.clang(.1,520,.45,.18)),
  0:()=>mix(S.swish(0,.4,620,.9),S.wind(0,.45,520,.5)),'fx:whirl':()=>mix(S.swish(0,.42,560,1.1),S.blade(.04,.55,.6),S.thud(.02,80,.25,.7)),1:()=>mix(S.clang(0,640,.35,.22),S.swish(0,.14,900,.4)),r1:()=>mix(S.swish(0,.16,700,.45),S.click(.05,900,.25)),
  'fx:guardUp':()=>mix(S.clang(0,880,.4,.24),S.chime(.01,1180,.12,.5)),'fx:guardHit':()=>mix(S.clang(0,1050,.3,.36),S.thud(0,140,.1,.5)),'fx:guardBreak':()=>mix(S.clang(0,420,.7,.4),S.thud(0,70,.35,.8)),edge:()=>mix(S.swish(0,.36,1250,.9),S.beam(.02,.3,190,.3),S.blade(0,.9,.4)),
  2:()=>mix(S.swish(0,.3,1500,.8),{k:'m',t:0,d:.5,g:.16,f0:980,f1:940,p:METAL,s:3,am:21}),'fx:plunge':()=>mix(S.wind(0,.35,620,.6),S.swish(.05,.3,480,.7)),
  3:()=>mix(S.clang(0,330,.9,.3),S.charge(0,1.6,62,330,.5),S.rumble(.1,1.6,.35)),r3:()=>mix(S.swish(0,.22,360,1.1),S.boom(.05,1.7,1),S.clang(.06,260,1.1,.4),S.rumble(.12,1.1,.6)),big1:()=>mix(S.bell(0,220,.28,.8),S.charge(0,.3,180,420,.25)),big2:()=>mix(S.bell(0,330,.36,1.1),S.clang(0,660,.6,.24))},
 anran:{a:()=>mix(S.paper(0,3,.3),S.swish(0,.13,2500,.5),[N(.02,.12,.7,1900,3600,{b:1,q:2})]),0:()=>mix(S.paper(0,6,.32),S.wind(0,.34,880,.7),S.fire(.03,.4,.55)),1:()=>mix(S.fire(0,1.1,.75),S.wind(0,1.1,640,.6),S.chime(0,1320,.14,.6)),
  2:()=>mix([0,.16,.32,.48].flatMap((t,i)=>S.chime(t,1050+i*190,.2,.4)),S.wind(0,.8,1000,.45),S.paper(.02,5,.25)),'fx:kiss':()=>mix(S.swish(0,.14,2100,.6),S.chime(.01,1580,.16,.35)),'fx:ignite':()=>mix(S.fire(0,.45,.7),[T(0,.2,.3,260,520,{b:1})]),
  3:()=>mix(S.fire(0,1.2,.6),S.charge(0,1.05,196,620,.35),S.holy(0,1.1,294,.16)),r3:()=>mix(S.wind(0,.6,1100,.8),S.fire(0,.7,.8),S.swish(0,.35,800,.7)),'fx:bloom':()=>mix(S.boom(0,1.3,1),S.fire(.04,1.1,.9),S.bell(.02,392,.22,1.2)),
  soul:()=>mix(S.holy(0,2.4,220,.24),S.fire(0,2.4,.6),S.charge(0,2.5,110,440,.35)),'fx:puffout':()=>[N(0,.4,.9,1300,300,{m:'lo'})]},
 // 豌豆射手：豆荚“噗”地弹出豆子，像吹竹筒；火焰、泥土、阳光各有自己的声音
 peashooter:{a:()=>mix([T(0,.11,.7,190,420,{s:5}),N(0,.05,.8,900,1500,{q:1.6})],S.bubble(.01,1,.16,380)),pea:()=>[T(0,.09,.55,230,520,{s:5}),N(0,.04,.6,1100,1800,{q:1.6})],
  0:()=>mix([T(0,.14,.7,170,480,{s:5})],S.ice(.02,.35),S.swish(0,.22,1500,.4)),1:()=>mix(S.thud(0,120,.18,.7),S.fire(.05,.8,.7),S.click(0,420,.5)),2:()=>mix(S.thud(0,150,.14,.5),[N(.02,.22,1,520,300,{m:'lo',b:1}),N(.12,.18,.7,640,380,{m:'lo',b:1})]),
  3:()=>mix(S.click(0,700,.6),S.click(.07,950,.6),S.servo(0,.3,150,.3),[T(.02,.3,.4,140,420,{b:1})]),r3:()=>mix(S.click(0,800,.5),S.wind(0,.25,700,.3)),
  'fx:sprout':()=>mix([T(0,.22,.35,240,620,{b:1,v:.03,vr:16}),N(0,.18,.7,500,900,{m:'lo',b:1})]),'fx:wither':()=>S.paper(0,4,.22),'fx:glimmer':()=>S.sparkle(0,3,1900,.12),'fx:sunup':()=>mix(S.chime(0,1320,.22,.5),S.chime(.07,1760,.2,.6)),
  'fx:kindle':()=>S.fire(0,.3,.55),'fx:chip':()=>mix(S.thud(0,210,.1,.5),S.click(0,620,.45)),'fx:frost':()=>S.ice(0,.4),'fx:spud':()=>mix(S.boom(0,1.15,1),S.splash(.03,.5,.35),[N(.05,.4,.8,700,260,{m:'lo'})])}
};
for(const id in VO.VOICES)Object.assign(R[id]??={},VO.recipes(id));
// 所有英雄共用的事件声
const COMMON={ReloadStarted:()=>mix(S.click(0,1100,.4),S.click(.14,1500,.35)),ReloadCompleted:()=>mix(S.click(0,1700,.45),S.click(.06,2300,.35)),ProjectileAbsorbed:()=>S.warp(0,.12,900,1700,.25),ProjectileReflected:()=>S.clang(0,2100,.35,.35),ProjectileBlocked:()=>S.clang(0,1200,.25,.25),
 UnitKilled:()=>mix(S.bell(0,165,.4,1.6),S.boom(0,.8,.5)),UltimateStolen:()=>mix(S.soul(0,.7,210,.5),S.charge(0,.5,200,900,.3)),TimeStopEnded:()=>S.warp(0,.6,80,900,.45),towerShot:()=>mix(S.pew(0,.3,520,130,.4),S.thud(0,110,.2,.5)),towerDown:()=>mix(S.boom(0,1.8,1),S.rumble(.1,1.8,.8)),minionHit:()=>S.thud(0,170,.06,.3),recall:()=>S.holy(0,1.2,330,.2)};
const recipe=key=>{const[id,k]=key.split('/');const f=id==='*'?COMMON[k]||HIT[k]:R[id]?.[k];return f?f().flat(3):null};
const cache=new Map;const wave=key=>{if(!cache.has(key)){const l=recipe(key);cache.set(key,l&&l.length?render(l):null)}return cache.get(key)};
const has=(id,k)=>!!R[id]?.[k];

const LINES=VO.LINES;
// ═════════ 没有出手事件的瞬间：靠状态变化触发 ═════════
// k 配方（可以按新状态决定），get 取状态，end=1 表示状态结束时才响，at 发声位置；loop=1 为持续声
const LS={HELM_BREAKER:'helm',IAI_SMALL_DRAW:'draw',IAI_SPIRIT_DRAW:'draw',SPIRIT_RELEASE_SLASH:'release'},GS={W:'w2',CROSS:'w2',R:'drop',FOCUS:'focus'},here=x=>x;
const WATCH={
 great_sword:[{k:'charge',get:u=>u.greatswordState?.charging},{k:s=>s.kind==='Q'?s.stage===3?'q3':0:GS[s.kind],get:u=>u.greatswordState?.swing}],
 longsword_hunter:[{k:a=>a.kind.startsWith('SPIRIT_Q')?a.stage===1?0:'q'+(a.stage>=5?5:Math.min(3,a.stage)):LS[a.kind],get:u=>u.longswordState?.action}],
 garen:[{k:'spin',loop:1,g:.7,get:u=>u.spin>0}],
 lux:[{k:'burst',end:1,at:here,get:u=>u.luxEZone}],
 dva:[{k:'blast',end:1,at:here,g:1.1,get:u=>u.v11State?.bomb}],
 tracer:[{k:'blast',end:1,at:here,g:1.1,get:u=>u.tracerState?.bomb}],
 anvil:[{k:'drop',get:u=>u.anvilState?.flight?.descending&&u.anvilState.flight},{k:'land',end:1,g:1.1,get:u=>u.anvilState?.flight}],
 dio:[{k:'pummel',loop:1,g:.7,get:u=>u.dioState?.q},{k:'revive',get:u=>u.dioState?.downUntil>0&&u.dioState.downUntil}],
 katarina:[{k:'whirl',loop:1,g:.8,get:u=>u.v22State?.lotus}],
 // 雪峰 E 是开关技能，可以一直开着：只响开头 3 秒，不一直嗡嗡响
 xuefeng:[{k:'loop',loop:1,g:.3,max:3,get:u=>u.xuefengState?.eActive}],
 dmon:[{k:'loop',loop:1,g:.35,get:u=>u.v22State?.boost}],
 // 斩仇大招每升一段响一声
 vendetta:[{k:n=>n>1?'big2':'big1',g:.8,get:u=>{const b=u.v22State?.big,n=b?Math.min(2,Math.floor(b.held||0)):0;return n||null}}],
 zarya:[{k:'loop',loop:1,g:.35,get:u=>u.v11State?.laser}]};
const BY_STATE={great_sword:0,longsword_hunter:0};// 这两个 Q 由上面的状态触发，不再听出手事件

// ═════════ 播放 ═════════
window.HeroSounds={RECIPES:R,COMMON,HIT,LINES,WATCH,RATE,render,wave,has,recipe};
window.createHeroAudio=function({enabled,listener,units,time,seen,say}){
 let ctx=null,master=null,clock=0,frame=0,stalled=null;const active=new Set,buffers=new Map,lastAt=new Map,pending=new Map,loops=new Map,states=new Map,talking=new Map;
 const init=()=>{if(ctx)return ctx;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();master=ctx.createGain();master.gain.value=.5;const comp=ctx.createDynamicsCompressor?.();if(comp){comp.threshold.value=-16;comp.ratio.value=5;comp.release.value=.18;master.connect(comp);comp.connect(ctx.destination)}else master.connect(ctx.destination);return ctx};
 const buffer=key=>{if(!buffers.has(key)){const w=wave(key);let b=null;if(w){b=ctx.createBuffer(1,w.length,RATE);b.copyToChannel?b.copyToChannel(w,0):b.getChannelData(0).set(w)}buffers.set(key,b)}return buffers.get(key)};
 // 新的一局时间从 0 重新开始，上一局留下的记录全部作废，还在响的持续声也停掉
 const now=()=>{const T=time();if(T<clock-.5){silence();lastAt.clear();pending.clear();states.clear();talking.clear()}clock=T;return T};
 const recent=(id,gap)=>{const T=now(),was=lastAt.get(id);if(was!==undefined&&T-was<gap)return true;lastAt.set(id,T);return false};
 // 离得越远越轻，左右有声像；自己的声音最清楚
 const place=u=>{const me=listener();if(!me||!u)return{v:.8,pan:0};const dx=u.x-me.x,dy=u.y-me.y,d=Math.hypot(dx,dy);return{v:(u===me?1:.72)*Math.max(0,1-Math.pow(Math.max(0,d-250)/1350,.8)),pan:Math.max(-.8,Math.min(.8,dx/900))}};
 // 页面在后台时不出声。手机锁屏、来电会挂起声音设备：先请求恢复，恢复之前最多等 0.4 秒，再久就不排队，否则恢复那一刻会一起响
 const away=()=>!!window.document?.hidden;
 const ready=()=>{if(ctx.state==='running'||ctx.state===undefined){stalled=null;return true}const w=performance.now();stalled??=w;try{ctx.resume?.()?.catch?.(()=>{})}catch{}return w-stalled<400};
 const crowded=()=>{if(active.size<=28)return false;const t=ctx.currentTime;for(const n of active)if(n.end<=t)active.delete(n);return active.size>28};
 // 持续声每次只续 0.6 秒，由 tick 不断续上。画面停住、切到后台、对局出错，没人续就会自己停
 const LEASE=.6,renew=n=>{const t=ctx.currentTime;if(n.end-t<LEASE-.15){n.end=t+LEASE;n.src.stop(n.end)}};
 // at：声音不在英雄身上时的位置（炸弹、法球）
 function start(key,u,{delay=0,gain=1,gap=.05,rate=1,loop=false,at=null}={}){
  if(!enabled()||!key||away())return null;if(u&&u!==listener()&&seen?.(u)===false)return null;const p=place(at||u);if(p.v<=.02)return null;if(u!==listener()&&crowded())return null;if(!loop&&recent((u?.id??'')+key,gap))return null;
  try{if(!init())return null;if(!ready())return null;const b=buffer(key);if(!b)return null;const src=ctx.createBufferSource(),g=ctx.createGain(),pan=ctx.createStereoPanner?.();src.buffer=b;src.loop=loop;src.playbackRate.value=rate*(loop?1:.96+Math.random()*.08);g.gain.value=p.v*gain;src.connect(g);if(pan){pan.pan.value=p.pan;g.connect(pan);pan.connect(master)}else g.connect(master);
   const t=ctx.currentTime+Math.max(0,delay),n={src,g,pan,end:t+(b.duration||1)/.9};src.start(t);if(loop){n.end=0;renew(n)}active.add(n);src.onended=()=>active.delete(n);return n}catch{return null}}
 const stop=(n,fade=.08)=>{if(!n)return;const t=ctx.currentTime;try{n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(.0001,t+fade)}catch{}try{n.src.stop(n.end=t+fade+.02)}catch{}};
 const hush=()=>{silence();for(const n of active)stop(n,.02);pending.clear();talking.clear()};
 window.document?.addEventListener?.('visibilitychange',()=>{if(!ctx)return;if(away())hush();else ready()});window.addEventListener?.('pagehide',()=>{if(ctx)hush()});
 const find=id=>units().find(u=>u.id===id),isHero=u=>u?.type==='hero';
 // 现在用的是谁的声音：缚链者借大招时放被偷英雄的声音
 const voice=(u,i)=>i===3&&u.chainState?.borrow?.hero||u.hero;
 const play=(u,k,o)=>{const id=u.hero;return has(id,k)?start(id+'/'+k,u,o):null};
 // 角色人声：同一个人一次只说一句，大招和阵亡可以打断前一句
 function speak(u,kind,{chance=1,gap=1,delay=0,gain=.85,cut=false}={}){
  if(!isHero(u)||Math.random()>chance)return null;let n=0;while(has(u.hero,'v'+kind+n))n++;const k='v'+kind+(n?Math.floor(Math.random()*n):'');if(!has(u.hero,k))return null;
  const T=now(),busy=talking.get(u.id);if(busy&&!cut&&T+delay<busy.until)return null;if(recent(u.id+'say-'+kind,gap))return null;if(busy&&cut)stop(busy.node,.03);
  const node=start(u.hero+'/'+k,u,{delay,gain,gap:0});if(node)talking.set(u.id,{node,until:T+delay+(node.src.buffer?.duration||.5)});return node}
 // 台词文字：i = 0 大招，1 击杀，2 开局
 const quote=(u,i,gap)=>{const s=LINES[u.hero]?.[i];if(s&&seen?.(u)!==false&&!recent(u.id+'line'+i,gap))say?.(u,s)};
 const onlySelf=u=>u===listener();
 function attach(m){const core=m.core;
  m.sfx=(u,k,o)=>{const id=u&&(has(u.hero,k)?u.hero:u.chainState?.borrow?.hero);if(id&&has(id,k))start(id+'/'+k,u,o)};
  // 再按一次的技能很多没有出手事件（结束旋转、拉拽、取消瞄准……）：按下成功又没有事件时放 r 配方
  let events=0;const cast=m.requestCast;if(cast)m.requestCast=function(u,i,...rest){const before=events,ok=cast.call(this,u,i,...rest);if(ok===true&&events===before&&!u.pendingCast&&has(u.hero,'r'+i))start(u.hero+'/r'+i,u,{gap:.2});return ok};
  core.on('AttackStarted',e=>{const u=find(e.sourceId);if(!u)return;if(!isHero(u)){if(u.type==='tower')start('*/towerShot',u,{gain:.5,delay:e.windup||0,gap:.3});return}
   const s=u.v22State,melee=m.isMelee(u),second=u.hero==='vendetta'&&s?.swing?.n===2||u.hero==='jinx'&&s?.fish||u.hero==='genji'&&melee||u.hero==='caitlyn'&&(s?.shots||0)>=(window.GAME_CONFIG.heroParams.caitlyn?.P.every||9),k=has(u.hero,'pilot')&&(s?.form||u.v11State?.form)==='pilot'?'pilot':second?'a2':'a',delay=Math.max(0,(e.windup||0)-(melee?.07:0));
   pending.set(u.id,play(u,k,{delay,gain:e.interval<.3?.55:.8,gap:.03}));if(!(e.interval<.3))speak(u,'a',{chance:onlySelf(u)?.4:.25,gap:1.8,delay:Math.max(0,delay-.05),gain:.6})});
  core.on('AttackCancelled',e=>{const n=pending.get(e.sourceId);if(n){stop(n,.02);pending.delete(e.sourceId)}});
  core.on('AbilityCastStarted',e=>{events++;const u=find(e.sourceId);if(u&&Number.isInteger(e.abilityId)){const id=voice(u,e.abilityId);if(has(id,'c'+e.abilityId))pending.set('c'+u.id,start(id+'/c'+e.abilityId,u,{gain:.9}))}});
  core.on('AbilityInterrupted',e=>{stop(pending.get('c'+e.sourceId),.05);pending.delete('c'+e.sourceId)});
  core.on('AbilityCommitted',e=>{events++;const u=find(e.sourceId),i=e.abilityId;if(!u||!Number.isInteger(i))return;const id=voice(u,i);if(BY_STATE[id]!==i){const q3=id==='yasuo'&&i===0&&states.get(u.id+'stacks')>=2;start(id+'/'+(q3?'q3':i),u,{gain:i===3?1.1:.95,gap:.12})}
   if(i===3){speak(u,'u',{gap:3,cut:true,gain:1});if(isHero(u))quote(u,0,6)}else speak(u,'s',{chance:onlySelf(u)?.7:.45,gap:1.4,gain:.75})});
  core.on('DamageApplied',e=>{const u=find(e.sourceId),t=find(e.targetId);if(!u||!t||!(e.amount>0)||e.sourceType==='DAMAGE_OVER_TIME')return;if(isHero(t)&&t.hp>0&&e.amount>t.maxHp*.07)speak(t,'h',{chance:.75,gap:2.4,gain:.75});
   if(!isHero(u)){if(u.type==='minion'&&(t===listener()||u===listener()))start('*/minionHit',t,{gain:.35,gap:.12});return}
   const basic=!!e.basic;if(!basic&&!Number.isInteger(e.abilityId))return;const style=window.CombatFxV20?.STYLE?.[u.hero]||window.GAME_CONFIG?.heroes?.[u.hero]?.hitStyle||(u.range>200?'shot':'blade'),crit=!!(e.critical||e.displayCritical);start('*/'+(crit?'crit':HIT[style]?style:'blade'),t,{gain:basic?.5:.6,gap:.07})});
  for(const k of['MechEjected','MechCalled','LSPerfectCounter','HOVModeEntered','HOVModeExited','XuefengVitalBroken','ClaudeFormChanged','ClaudeParry','ClaudeFinisher'])core.on(k,e=>{const u=find(e.sourceId);if(u)play(u,k,{gap:.15})});
  for(const k of['ReloadStarted','ReloadCompleted','ProjectileAbsorbed','ProjectileReflected','ProjectileBlocked','UltimateStolen','TimeStopEnded'])core.on(k,e=>{const u=find(e.sourceId);if(u)start('*/'+k,u,{gain:k.startsWith('Reload')&&u!==listener()?.25:.6,gap:.1})});
  core.on('UnitKilled',e=>{const t=find(e.targetId),u=find(e.sourceId);if(isHero(t)){start('*/UnitKilled',t,{gain:.8,gap:.2});speak(t,'d',{gap:1,cut:true,gain:.95});if(isHero(u)&&u!==t&&u.team!==t.team){speak(u,'k',{gap:5,delay:.7,cut:true});quote(u,1,8)}}else if(['tower','inhibitor','nexus'].includes(t?.type))start('*/towerDown',t,{gain:1})})}
 // 联机时状态每次更新都是新对象，开始时间和种类没变就还是同一个动作，不能重放一遍
 const same=(a,b)=>!!a&&!!b&&typeof a==='object'&&typeof b==='object'&&(a.start??a.started)!==undefined&&(a.start??a.started)===(b.start??b.started)&&a.kind===b.kind&&a.stage===b.stage;
 // 每帧看一次状态：蓄力、挥砍、落地、爆炸，以及推进器、光束、旋转这类持续声
 function tick(playing=true){if(!playing||!enabled()||away()){silence();return}const T=now(),me=listener();frame++;if(me&&T>.8&&T<6&&!states.has('intro')){states.set('intro',1);quote(me,2,1)}
  for(const u of units()){if(!isHero(u))continue;if(u.hero==='yasuo')states.set(u.id+'stacks',u.championState?.qStacks||0);const dead=!(u.hp>0)||u.death>0;
   // 缚链者借来的大招也按原英雄的状态出声
   for(const hero of new Set([u.hero,u.chainState?.borrow?.hero]))WATCH[hero]?.forEach((w,i)=>{const id=u.id+hero+i;if(w.loop){if(dead||!w.get(u)||u!==me&&seen?.(u)===false)return;let n=loops.get(id);if(n?.quiet){n.frame=frame;return}if(n&&w.max&&T-n.since>w.max){stop(n,.5);n.quiet=true;n.frame=frame;return}if(n&&n.end<=ctx.currentTime)n=null;if(!n){n=start(hero+'/'+w.k,u,{gain:w.g,loop:true});if(n){n.frame=frame;n.since=T;loops.set(id,n)}}else{n.frame=frame;renew(n);const p=place(u);n.g.gain.value=p.v*w.g;if(n.pan)n.pan.pan.value=p.pan}return}
    const cur=w.get(u)||null,was=states.get(id)||null;states.set(id,cur);if(cur===was||same(cur,was))return;const s=w.end?!cur&&was:cur;if(!s||dead&&!w.at)return;const k=typeof w.k==='function'?w.k(s):w.k;if(k!==undefined&&has(hero,k))start(hero+'/'+k,u,{gain:w.g||.9,gap:.04,at:w.at?.(s)})})}
  // 这一帧没有哪个在场的英雄还在用的持续声一律停掉：技能结束、阵亡、进了迷雾、单位离场、换了英雄、借来的大招还回去
  for(const[id,n]of loops)if(n.frame!==frame){stop(n,.18);loops.delete(id)}}
 // 开局时把场上英雄的声音提前合成好，避免第一次放技能时卡顿
 function warm(){if(!enabled()||!init())return;const keys=[];for(const id of new Set(units().filter(isHero).map(u=>u.hero)))for(const k in R[id]||{})keys.push(id+'/'+k);for(const k in HIT)keys.push('*/'+k);for(const k in COMMON)keys.push('*/'+k);const step=()=>{const t0=performance.now();while(keys.length&&performance.now()-t0<6)buffer(keys.shift());if(keys.length)setTimeout(step,30)};setTimeout(step,200)}
 function silence(){for(const n of loops.values())stop(n);loops.clear()}
 // 选人界面点到一个英雄
 const pick=id=>{if(has(id,'vp'))start(id+'/vp',null,{gap:0})};
 return{attach,play,speak,pick,tick,warm,silence}};
})();
