/* 英雄人声：出招喝声、受击、阵亡、击杀和选中时的声音，全部由代码合成（声带脉冲 + 共振峰），没有任何录音，也不模仿任何配音演员。
 * 每个英雄一份嗓音设定，由 hero-sounds-v22.js 并入音效配方；台词是自己写的短句，以文字显示。 */
(()=>{'use strict';
const TAU=Math.PI*2;
// 元音的前三个共振峰（成年男声，其他嗓音按 s 缩放）
const VOWEL={a:[780,1250,2600],e:[540,1800,2520],i:[310,2220,2980],o:[520,900,2480],u:[340,820,2300],x:[540,1400,2480],n:[260,1150,2250]};
// 写法：空格分开音节，每个音节 = 声母 + 元音（可以连写表示滑动）+ 可选的 :时长，例如 "hia:.2 ha"
const parse=(text,dur)=>text.split(' ').map(s=>{const[w,d]=s.split(':'),m=/^([^aeiouxn]*)([aeiouxn]+)$/.exec(w);return{on:m[1],v:m[2],d:+(d||dur)}});
/* 一句人声加进 out：l = {t,d,g,syl,f,s,b,r,m,c}
 * f 基频，s 声道缩放，b 气声，r 沙哑，m 面罩／机械感，c 音调走向 [起,中,尾] */
function add(out,l,RATE){
 const total=Math.ceil(l.d*RATE),buf=new Float32Array(total),F=[0,0,0,3600*l.s],BW=[95,120,170,260],y1=[0,0,0,0],y2=[0,0,0,0],A=[0,0,0,0],B=[0,0,0,0],K=[0,0,0,0];
 let seed=Math.round(l.f*97+l.d*1e4+l.syl.length*31),ph=0,prev=0,period=1,jit=1,peak=0,hp=0,last=0;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1};
 // 排好每个音节的时间：清音声母先出气，再起声带
 let at=0;const seq=l.syl.map(s=>{const lead=/[hskt]/.test(s.on)?.045:/[gm]/.test(s.on)?.03:.006,r={...s,t0:at,v0:at+lead,t1:at+lead+s.d};at=r.t1+.035;return r});
 const span=seq.at(-1).t1;let i=0;for(const s of seq){for(i=Math.floor(s.t0*RATE);i<Math.min(total,Math.ceil((s.t1+.03)*RATE));i++){const t=i/RATE,x=Math.max(0,Math.min(1,(t-s.v0)/s.d)),whole=Math.min(1,t/span);
  if(!(i&31)){const n=s.v.length,pos=Math.min(n-1,x*n),k=Math.floor(pos),a=VOWEL[s.v[k]],b=VOWEL[s.v[Math.min(n-1,k+1)]],q=pos-k;for(let j=0;j<4;j++){const want=j<3?(a[j]+(b[j]-a[j])*q)*l.s:F[3];F[j]=F[j]&&i>s.t0*RATE+32?F[j]+(want-F[j])*.12:want;const f=Math.min(F[j],RATE*.45),r=Math.exp(-Math.PI*BW[j]*(1+l.b*.6)/RATE);K[j]=-r*r;B[j]=2*r*Math.cos(TAU*f/RATE);A[j]=1-B[j]-K[j]}}
  const c=l.c,mul=whole<.4?c[0]+(c[1]-c[0])*whole/.4:c[1]+(c[2]-c[1])*(whole-.4)/.6,f0=l.f*mul*jit*(1+.012*Math.sin(TAU*5.5*t));
  ph+=f0/RATE;if(ph>=1){ph-=1;period=-period;jit=1+rnd()*(.008+.05*l.r)}
  const o=ph<.42?.5*(1-Math.cos(Math.PI*ph/.42)):ph<.6?Math.cos(Math.PI/2*(ph-.42)/.18):0,pulse=(o-prev)*RATE/f0/7;prev=o;
  const on=t<s.v0?0:Math.min(1,(t-s.v0)/.012),off=t>s.t1?Math.max(0,1-(t-s.t1)/.03):1,env=on*off*Math.pow(1-x*.72,1.15),air=t<s.v0?(/[hskt]/.test(s.on)?.55*Math.min(1,(t-s.t0)/.01):.05):l.b*(.35+.65*o)*env;
  let v=pulse*env*(period>0?1:1-l.r*.55)+rnd()*air*.5;
  for(let j=0;j<4;j++){const y=A[j]*v+B[j]*y1[j]+K[j]*y2[j];y2[j]=y1[j];y1[j]=y;v=y}
  if(s.on.includes('s')&&t<s.v0+.02){const w=rnd();v+=(w-hp)*.25;hp=w}
  if(l.m)v=v*(1-l.m*.6)+l.m*.9*v*Math.sin(TAU*l.f*.5*t+1.2*Math.sin(TAU*31*t));
  const e=v-.82*last;last=v;buf[i]+=e;}}
 for(const v of buf)peak=Math.max(peak,Math.abs(v));if(!(peak>0))return;const n0=Math.floor(l.t*RATE),g=l.g/peak;for(let k=0;k<total&&n0+k<out.length;k++)out[n0+k]+=buf[k]*g}

// ═════════ 每个英雄的嗓音 ═════════
// f 基频 s 声道 b 气声 r 沙哑 m 机械 low 低八度叠声；a 普攻 s 技能 u 大招 h 受击 d 阵亡 k 击杀 p 选中
const V={
 ashe:{f:205,s:1.15,b:.35,r:.05,a:['ha:.12','he:.1','xa:.13'],sk:['hia:.18','ha:.17','he xa:.13'],u:'ha hiaa:.42',h:['xn:.14','a:.16'],d:'aa xx:.4',k:'hn:.22',p:'hx:.2'},
 garen:{f:112,s:.94,b:.12,r:.25,a:['ha:.15','hoa:.16','xa:.15'],sk:['hoo:.2','haa:.22','gra:.2'],u:'ho haaa:.55',h:['gx:.17','ou:.18'],d:'gaa oo:.45',k:'ha ha haa:.2',p:'hon:.25'},
 lux:{f:255,s:1.2,b:.28,r:0,a:['ia:.11','he:.1','ha:.11'],sk:['hiaa:.18','eia:.18','ha:.16'],u:'hii iaaa:.5',h:['ia:.13','xn:.13'],d:'ai xx:.38',k:'he hee:.16',p:'ha:.16'},
 zero:{f:165,s:1.04,b:.18,r:.05,m:.55,a:['ta:.09','ke:.09','ha:.1'],sk:['ha:.14','tex:.15','ko:.14'],u:'ke haaa:.46',h:['gx:.13','kn:.12'],d:'ao uu:.42',k:'hn hn:.14',p:'nn:.22'},
 yasuo:{f:122,s:.98,b:.3,r:.3,a:['ha:.13','sei:.13','hx:.12'],sk:['ha:.09 saa:.15','sei ha:.13','huo:.18'],u:'so iaaa:.5',h:['kx:.14','ux:.15'],d:'hoo xx:.45',k:'hn hx:.18',p:'huu:.28'},
 masteryi:{f:118,s:1,b:.25,r:.1,m:.18,a:['hi:.11','ha:.12','sa:.12'],sk:['hia:.17','sai:.17','ha hi:.12'],u:'hoo saaa:.45',h:['kn:.14','xu:.15'],d:'xoo uu:.42',k:'hnn:.26',p:'onn:.32'},
 khazix:{f:96,s:.86,b:.5,r:.9,low:1,a:['sia:.14','ka:.12','xe:.13'],sk:['kiaa:.22','grae:.2','ssia:.2'],u:'kraa iaa:.42',h:['kie:.16','ge:.15'],d:'kiaa xxo:.42',k:'ke ke kee:.13',p:'grx:.3'},
 sett:{f:104,s:.95,b:.15,r:.4,a:['ha:.12','ua:.13','hoa:.14'],sk:['o:.08 raa:.17','haa:.2','gua:.19'],u:'uo raaa:.55',h:['ux:.15','gx:.15'],d:'goa uu:.42',k:'ha ha ha:.15',p:'hea:.18'},
 genji:{f:132,s:1,b:.2,r:.12,m:.3,a:['hx:.1','ha:.11','se:.1'],sk:['hai:.17','sia:.17','to:.15'],u:'rio haaa:.55',h:['kx:.13','gu:.14'],d:'guo aa:.42',k:'hnn:.22',p:'hai:.2'},
 darius:{f:92,s:.9,b:.12,r:.5,a:['gra:.17','hoa:.17','ha:.16'],sk:['huaa:.22','graa:.22','hoo:.21'],u:'gu raaaa:.6',h:['gx:.17','go:.17'],d:'graa ou:.48',k:'hu hu huu:.2',p:'grx:.28'},
 illaoi:{f:152,s:1.04,b:.15,r:.35,a:['hoa:.16','ha:.15','ua:.15'],sk:['huaa:.21','oa:.2','ha:.2'],u:'hoo aaaa:.6',h:['ox:.16','gn:.16'],d:'oaa uu:.46',k:'ha haa haa:.2',p:'mou:.28'},
 ana:{f:178,s:1.1,b:.45,r:.3,a:['hx:.1','ha:.1','xn:.1'],sk:['hea:.17','ha:.16','xa:.16'],u:'hee iaa:.42',h:['xo:.15','an:.15'],d:'aoo xx:.44',k:'hn hee:.18',p:'hnn:.26'},
 dva:{f:268,s:1.2,b:.2,r:0,a:['ia:.09','ha:.09','ei:.1'],sk:['iaa:.16','ha ia:.11','ei:.16'],u:'iaa huuu:.45',h:['ai:.13','ux:.12'],d:'iaa uu:.38',k:'ia hii:.18',p:'hai:.18'},
 zarya:{f:146,s:1.02,b:.12,r:.35,a:['ha:.14','hu:.13','ua:.14'],sk:['hu:.08 raa:.17','haa:.2','ho:.18'],u:'hu raaaa:.6',h:['gux:.16','ax:.15'],d:'uaa oo:.45',k:'ha ha haa:.19',p:'hoa:.24'},
 dio:{f:126,s:.96,b:.14,r:.3,a:['mu:.09','da:.09','ra:.09'],sk:['muo:.18','uaa:.2','hea:.19'],u:'uuo aaaa:.6',h:['ux:.15','ga:.15'],d:'uaa aaa:.42',k:'hu ha haa:.24',p:'hun:.3'},
 longsword_hunter:{f:124,s:.97,b:.22,r:.25,a:['ha:.13','to:.13','sei:.13'],sk:['haa:.2','toa:.2','huo:.19'],u:'huu seiaa:.5',h:['gu:.15','kx:.14'],d:'guo xx:.44',k:'huu:.28',p:'hon:.24'},
 herrscher_of_the_void:{f:224,s:1.14,b:.3,r:.05,m:.14,a:['hn:.12','ha:.11','xe:.12'],sk:['hea:.18','hoo:.19','sia:.18'],u:'hu haaaa:.6',h:['nx:.14','aa:.15'],d:'xaa ii:.46',k:'hu hu hua:.18',p:'hnn:.3'},
 xuefeng:{f:138,s:1.01,b:.3,r:.12,a:['ha:.12','hei:.12','xa:.12'],sk:['haa:.18','hei ia:.13','sua:.18'],u:'hee haaa:.5',h:['sx:.14','uo:.15'],d:'xoa xx:.44',k:'hx hn:.17',p:'hen:.22'},
 anvil:{f:86,s:.87,b:.1,r:.45,m:.35,a:['hoa:.16','gu:.15','da:.15'],sk:['guoa:.23','hoo:.22','doa:.22'],u:'hoo daaaa:.6',h:['gux:.17','do:.17'],d:'guo uuu:.5',k:'ho ho hoo:.2',p:'mon:.32'},
 great_sword:{f:100,s:.92,b:.16,r:.4,a:['huo:.18','ha:.17','toa:.18'],sk:['hoaa:.24','gua:.22','doa:.22'],u:'haa doaaa:.6',h:['go:.17','ux:.16'],d:'goaa uu:.48',k:'hua haa:.22',p:'hoo:.3'},
 claude:{f:158,s:1.06,b:.32,r:0,m:.1,a:['hx:.1','xa:.1','ha:.1'],sk:['ha:.16','oa:.17','he:.15'],u:'oo haaa:.44',h:['xn:.13','ou:.14'],d:'oo xxn:.42',k:'hn:.24',p:'nna:.24'},
 cassidy:{f:98,s:.95,b:.38,r:.45,a:['hx:.1','ha:.11','he:.1'],sk:['hiaa:.19','ho:.18','hea:.18'],u:'hnn ioaa:.5',h:['ox:.15','gn:.15'],d:'aoo xx:.46',k:'he he hea:.15',p:'hau:.28'},
 chainbreaker:{f:108,s:.96,b:.25,r:.6,a:['ha:.14','gra:.15','rua:.15'],sk:['graa:.21','haa:.2','rea:.2'],u:'ga raaaa:.56',h:['gax:.16','kx:.15'],d:'graa oxx:.46',k:'ha haa haa:.17',p:'hra:.24'},
 tracer:{f:246,s:1.18,b:.22,r:0,a:['he:.08','ha:.08','ia:.08'],sk:['hei:.14','uii:.18','ha:.13'],u:'hei iaaa:.36',h:['au:.13','ex:.12'],d:'aau xx:.38',k:'he hee:.17',p:'hei ia:.12'},
 akali:{f:214,s:1.13,b:.28,r:.12,a:['hx:.09','ha:.1','se:.1'],sk:['sia:.16','ha:.15','hei:.15'],u:'sha haaa:.42',h:['kx:.12','xa:.13'],d:'xaa uu:.4',k:'hn:.22',p:'hx:.18'},
 zed:{f:104,s:.93,b:.4,r:.35,m:.42,a:['hx:.12','sha:.12','ha:.12'],sk:['shaa:.19','hoo:.19','xia:.18'],u:'huu shaaa:.52',h:['gx:.15','kn:.14'],d:'goo xxo:.48',k:'hu hu huu:.17',p:'hoxn:.32'},
 katarina:{f:208,s:1.12,b:.3,r:.2,a:['ha:.1','he:.1','hia:.12'],sk:['hiaa:.17','ha he:.11','sea:.16'],u:'hia haaaa:.55',h:['ax:.14','gn:.13'],d:'aaa xx:.42',k:'ha ha hea:.13',p:'hen:.2'},
 talon:{f:116,s:.98,b:.55,r:.3,a:['hx:.1','sx:.1','he:.1'],sk:['hxa:.16','sea:.16','hx:.15'],u:'sxx haaa:.44',h:['kx:.14','xo:.14'],d:'xoo xxx:.46',k:'hx:.26',p:'sxn:.24'},
 ekko:{f:150,s:1.08,b:.2,r:.08,a:['io:.11','ha:.11','ei:.11'],sk:['iou:.18','ha:.16','hea:.17'],u:'io haaa:.45',h:['ou:.14','ax:.14'],d:'ao uuu:.42',k:'ha haa:.18',p:'io:.2'},
 fizz:{f:298,s:1.34,b:.18,r:.25,a:['ia:.09','ei:.09','ki:.09'],sk:['ia:.08 haa:.13','uii:.17','kia:.15'],u:'ie heee iaa:.3',h:['ie:.12','au:.12'],d:'iaa ouu:.38',k:'he he he hee:.1',p:'hi:.1 hii'},
 vayne:{f:188,s:1.09,b:.32,r:.15,a:['hx:.11','ha:.11','xe:.11'],sk:['ha:.16','hea:.17','xaa:.17'],u:'hxx haaa:.48',h:['gn:.14','xa:.14'],d:'xaa oo:.44',k:'hnn:.26',p:'hxn:.26'},
 jinx:{f:262,s:1.19,b:.15,r:.22,a:['ha:.09','ia:.09','ba:.09'],sk:['ia:.08 haa:.14','ha ha:.11','bea:.16'],u:'iaa huuu ha:.3',h:['au:.13','ei:.13'],d:'uaa oii:.38',k:'ha ha ha haa:.1',p:'hii hi:.13'},
 caitlyn:{f:198,s:1.12,b:.3,r:.04,a:['hx:.1','hn:.1','ha:.1'],sk:['ha:.15','hea:.16','xn:.16'],u:'hnn haa:.36',h:['xn:.14','ao:.14'],d:'aoo xx:.42',k:'hn ha:.17',p:'hn:.24'},
 ezreal:{f:168,s:1.09,b:.22,r:.03,a:['ha:.1','he:.1','ia:.1'],sk:['hia:.16','ha:.15','uo:.16'],u:'hoo iaaa:.48',h:['ou:.14','ax:.13'],d:'uaa oo:.42',k:'ha haa:.17',p:'hei:.18'},
 dmon:{f:232,s:1.16,b:.16,r:.18,a:['ha:.12','dia:.13','ua:.12'],sk:['haa:.19','dia:.18','hoa:.18'],u:'uu raaaa:.58',h:['ux:.14','ei:.14'],d:'uaa xx:.42',k:'ha haa:.19',p:'ia:.18'},
 vendetta:{f:176,s:1.07,b:.2,r:.34,a:['hxa:.12','ha:.13','gua:.13'],sk:['hxaa:.2','doa:.19','gea:.18'],u:'huu raaa:.62',h:['gx:.15','ox:.15'],d:'oaa xx:.46',k:'hn haa:.2',p:'hoa:.2'},
 anran:{f:246,s:1.19,b:.26,r:.04,a:['hia:.1','sei:.1','ha:.1'],sk:['hiaa:.17','lia:.17','heia:.18'],u:'sio liaaa:.54',h:['ia:.13','aix:.13'],d:'iaa oo:.42',k:'hi hii:.15',p:'lia:.2'},
 hydroaero:{f:188,s:1.1,b:.32,r:.04,a:['ha:.12','xu:.12','he:.11'],sk:['hua:.17','xia:.17','ho:.09 ha:.13'],u:'huo xiaa:.5',h:['xn:.14','oi:.14'],d:'ao xuu:.42',k:'hn ha:.17',p:'xoa:.22'},
 orochi:{f:138,s:.98,b:.34,r:.08,a:['hn:.12','ha:.11','sa:.11'],sk:['haa:.18','hoo:.2','sua:.18'],u:'huu oaaaa:.7',h:['nn:.14','ha:.13'],d:'haa uuu:.6',k:'hu hu:.22',p:'hnn:.32'},
 hajimi:{f:238,s:1.21,b:.12,r:.19,a:['mi:.09','nia:.12','mao:.1'],sk:['ha:.12','miao:.18','sha:.16'],u:'lnaao:.21 u:.22',h:['ao:.14','ou:.11'],d:'miaou:.38',k:'miaou:.3',p:'miao:.25'},
 iori:{f:112,s:.97,b:.34,r:.5,a:['hxa:.1','sa:.1','gea:.11'],sk:['doea:.18','haa:.16','sxa:.16'],u:'huo rraa:.6',h:['gx:.13','kx:.12'],d:'gua oxx:.46',k:'hxn:.26',p:'hen:.22'},
 kyo:{f:146,s:1.05,b:.14,r:.16,a:['ha:.11','sei:.12','ho:.11'],sk:['haa:.17','o:.07 raa:.17','sei ha:.12'],u:'ooo raaaa:.56',h:['ux:.13','gu:.14'],d:'uaa aa:.44',k:'he hea:.17',p:'hoo:.22'},
 geopyro:{f:182,s:1.08,b:.24,r:.08,a:['ha:.1','ta:.09','he:.11'],sk:['haa:.18','gou:.2','tao:.18'],u:'oo haaao:.6',h:['ux:.13','gx:.13'],d:'ao uuu:.44',k:'hn ha:.17',p:'hnn:.24'},
 hunting_horn:{f:150,s:1,b:.18,r:.28,a:['hea:.14','ho:.13','ya:.14'],sk:['hoaa:.2','hei ya:.14','dua:.18'],u:'hoo ooaaa:.58',h:['ux:.14','gou:.13'],d:'oo uu:.44',k:'ho ha haa:.2',p:'hoi yo:.24'},
 light_bowgun:{f:224,s:1.1,b:.2,r:.09,a:['hu:.1','ta:.1','hei:.1'],sk:['heia:.16','toa:.16','hoo:.17'],u:'huu taaa:.46',h:['uo:.13','ix:.13'],d:'uoo xa:.42',k:'ha hei:.16',p:'hei:.18'},
 peashooter:{f:276,s:1.3,b:.12,r:.18,a:['po:.08','pu:.08','bo:.08'],sk:['poa:.14','hoi:.15','ba:.12'],u:'hu poaaa:.46',h:['ou:.12','ux:.12'],d:'poo uuu:.4',k:'ho ho hoi:.13',p:'hoi:.16'}
};
// 音调走向：出招上扬后落下，大招一路顶上去，受击骤降，阵亡慢慢沉下去，笑声逐声走低
const CURVE={a:[1.18,1.3,.92],s:[1.1,1.42,1],u:[.95,1.45,1.22],h:[1.5,1.2,.82],d:[1.3,1.05,.55],k:[1.12,1.05,.88],p:[1,1.05,.92]};
const line=(v,text,kind,g)=>{const syl=parse(text,.13),d=syl.reduce((s,x)=>s+x.d+.08,.06),one={k:'v',t:0,d,g,syl,f:v.f,s:v.s,b:v.b,r:v.r,m:v.m||0,c:CURVE[kind]};
 return v.low?[{...one,g:g*.75},{...one,g:g*.5,f:v.f*.5,s:v.s*.9,r:Math.min(1,v.r+.1)}]:[one]};
const recipes=id=>{const v=V[id],o={};if(!v)return o;v.a.forEach((t,i)=>o['va'+i]=()=>line(v,t,'a',.5));v.sk.forEach((t,i)=>o['vs'+i]=()=>line(v,t,'s',.6));v.h.forEach((t,i)=>o['vh'+i]=()=>line(v,t,'h',.55));
 // 两只猫的「老吴」叫声，前半音下沉再抬起，第二声压低音高作回应。
 if(id==='hajimi'){
  const call=(f,s,r)=>()=>line({...v,f,s,r},'lnaao:.21 u:.22','u',1).map(x=>({...x,c:[1.08,.83,1.46]}));
  o.laowu=call(242,1.2,.2);o.answer=call(173,1.02,.32)
 }
 o.vu=()=>line(v,v.u,'u',.8);o.vd=()=>line(v,v.d,'d',.7);o.vk=()=>line(v,v.k,'k',.6);o.vp=()=>line(v,v.p,'p',.55);return o};

// ═════════ 台词（自己写的，只以文字显示）：[大招, 击杀, 开局] ═════════
const LINES={
 ashe:['一箭定胜负。','下一箭，也不会偏。','风向正好。'],garen:['到此为止！','站直了再来。','剑在，阵线就在。'],lux:['把光还给你！','太亮了？抱歉啦。','今天也要闪闪发光！'],zero:['信号，切断。','目标已离线。','连接建立，开始执行。'],
 yasuo:['风停之前，结束它。','刀比话快。','走吧，听风的。'],masteryi:['心静，剑快。','你的破绽，不止一处。','先静下来，再出剑。'],khazix:['闻到你了。','味道不错，下一个。','我又饿了。'],sett:['看我把你抡起来！','就这点力气？','热热身，开打。'],
 genji:['龙刃，出鞘！','胜负已分。','刀已备好。'],darius:['跪下！','软弱的人没有第二次。','往前走，别回头。'],illaoi:['大海在召唤！','你没有通过考验。','让我看看你的斤两。'],ana:['去吧，孩子，你行的。','姜还是老的辣。','都别乱跑，我看着你们。'],
 dva:['准备弹射，都闪开！','又拿一分！','机甲就位，开局！'],zarya:['都给我过来！','练得还不够。','站到我身后。'],dio:['时间，归我了。','连一秒都撑不住。','让你先走一步，又如何。'],longsword_hunter:['气刃，全开！','猎物倒下了。','检查装备，出发。'],
 herrscher_of_the_void:['空间由我裁决。','凡人的距离，毫无意义。','都抬起头来。'],xuefeng:['这一刀，够冰！','冷静点，躺着吧。','雪大了，走快点。'],anvil:['天塌下来了！','火候刚刚好。','炉子热了。'],great_sword:['看见伤口了，接好！','一刀就够。','剑重，步子要稳。'],
 claude:['换个思路试试。','这一步，算到了。','先想清楚，再动手。'],cassidy:['时候到了。','拔枪慢了点，朋友。','又是个好天气。'],chainbreaker:['这招，归我了。','锁链也会咬人。','今天，轮到我们了。'],
 tracer:['接住这个！','眨眼就没啦！','嗨，赶上了！'],akali:['烟散了，人也没了。','你看错方向了。','规矩？我自己定。'],zed:['影子比我先到。','影子记住你了。','光照不到的地方，归我。'],
 katarina:['别眨眼。','干净利落。','刀磨好了。'],talon:['你没听见脚步声吧？','没人看见，就没发生。','动手，别出声。'],ekko:['刚才那次不算，重来！','我早看过这一幕了。','时间？我有的是。'],fizz:['钩子上有东西哦——','咬钩啦！','水里好玩，下来呀！'],
 vayne:['今晚轮到你了。','又少了一个。','夜还长。'],jinx:['砰！全场请注意！','哎呀，手滑！','无聊？那就炸点东西！'],caitlyn:['屏住呼吸……就是现在。','案子结了。','都别动，我来看看现场。'],ezreal:['看好了，这招很帅！','地图上没标你啊。','冒险开始！'],
 dmon:['野兽模式，限制全开！','正面赢你，没话说吧？','冲锋位，我来！'],
 vendetta:['站稳了，这一剑算总账！','账清了，下一位。','剑很沉，路很直。'],anran:['灯灭了，也能再点上！','别急，火会慢慢烧。','点灯，开门，迎客。'],
 hydroaero:['云到了，雷也到了！','湿着身子别碰电。','今天，局部有雷阵雨。'],
 orochi:['万象，归于一白。','终于安静了。','凡世的声音，太吵。'],
 hajimi:['老吴！','喵，下一位。','谁是这条街的王？'],
 iori:['抓住你了，别想再站起来！','烧干净，省得我回头。','少废话，速战速决。'],
 kyo:['离火远点，要烧起来了！','下次记得带把伞。','手热了，开始吧。'],
 geopyro:['天火，把这片地翻一遍！','踩着油，就别怪火太旺。','地是我的，火也是我的。'],
 hunting_horn:['都竖起耳朵来！','这一曲，收尾了。','笛子够沉，心情够好。'],
 light_bowgun:['看见破绽了，别眨眼！','收工，弹壳记得捡。','风向正好，走吧。'],
 peashooter:['豆子管够，别抢！','又给菜地添了点肥料。','晒够太阳了，开工。']};
window.HeroVoices={VOICES:V,LINES,add,recipes};
})();
