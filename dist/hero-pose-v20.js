/* V20 英雄施法/普攻动作层（仅视觉）：在原有动画之后叠加，按英雄与技能选择动作模板。
 * 施法分两段：前摇（随前摇进度蓄力）→ 出手（0.28 秒内快速完成，带缓动），让技能有明确的起手与释放感。
 * 普攻：近战身体前倾+小幅前冲，远程轻微后坐。已有独立动作骨骼的英雄（雪峰、迪奥、太刀侠、空之律者、砧岳、大剑侠、源氏、俄洛伊、查莉娅）不经过这里。 */
(()=>{'use strict';
const SPEC={
 garen:{0:'buff',1:'buff',3:'slam'},
 ashe:{0:'buff',1:'draw',2:'throw',3:'draw'},
 lux:{0:'raise',1:'throw',2:'throw',3:'raise'},
 zero:{0:'throw',1:'raise',2:'buff',3:'raise'},
 yasuo:{1:'throw',2:'slash',3:'slam'},
 masteryi:{0:'slash',1:'buff',2:'buff',3:'buff'},
 khazix:{0:'slash',1:'throw',2:'slam',3:'buff'},
 sett:{0:'buff',1:'punch',2:'pull',3:'slam'},
 darius:{1:'slam',2:'pull'},
 ana:{0:'raise',1:'draw',2:'throw',3:'draw'},
 dva:{0:'raise',1:'buff',2:'buff',3:'raise'},
 claude:{0:'raise',1:'buff',2:'throw',3:'buff'}};
const MELEE=new Set(['garen','yasuo','masteryi','khazix','sett','darius']);
const ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3),REL=.28;
function pose(b,kind,k,r,rel){let A=b.arms||[],L=A[0],R=A[1],W=b.weapon,body=b.body,e=ease(r);if(!R)return;
 switch(kind){
  case 'raise':if(!rel){R.rotation.x=-.6-1.6*k;R.rotation.z=-.15;body.rotation.x=-.12*k}else{R.rotation.x=-2.2+1.3*e;body.rotation.x=.18*(1-e)}if(W)W.rotation.x=rel?-.9+.6*e:-1.2*k;break;
  case 'draw':if(L)L.rotation.x=-1.5;R.rotation.x=-1.4;R.rotation.z=rel?-.6*(1-e)+.25*Math.sin(e*Math.PI):-.6*k;R.position.z=rel?0:6*k;break;
  case 'slash':if(W)W.rotation.set(-.35,rel?-1.5+3*e:-1.5*k,rel?-.4+.8*e:-.4*k);R.rotation.x=rel?-1.1+.6*e:-1.1*k;body.rotation.x=rel?.15*(1-e):-.08*k;break;
  case 'slam':if(W)W.rotation.x=rel?-2.3+3.2*e:-2.3*k;R.rotation.x=rel?-2.5+2.3*e:-2.5*k;if(L)L.rotation.x=rel?-2+1.8*e:-2*k;body.rotation.x=rel?.3*Math.sin(e*Math.PI):-.18*k;break;
  case 'pull':if(L){L.rotation.x=rel?-1.6+1.7*e:-1.6*k;L.position.z=rel?-14*(1-e):-14*k}R.rotation.x=rel?-1.6+1.7*e:-1.6*k;R.position.z=rel?-14*(1-e):-14*k;body.rotation.x=rel?-.22*Math.sin(e*Math.PI):.1*k;break;
  case 'buff':if(L){L.rotation.z=-(.3+1.1*(rel?1-.5*e:k));L.rotation.x=-.4*(rel?1-e:k)}R.rotation.z=.3+1.1*(rel?1-.5*e:k);R.rotation.x=-.4*(rel?1-e:k);body.position.y+=rel?3*Math.sin(e*Math.PI):1.5*k;break;
  case 'throw':R.rotation.x=rel?.9-2.5*e:.9*k;R.rotation.z=-.2;body.rotation.x=rel?.16*Math.sin(e*Math.PI):-.1*k;break;
  case 'punch':R.rotation.x=rel?-.3-1.4*e:.4*k;R.position.z=rel?-14*Math.sin(e*Math.PI):5*k;body.rotation.x=rel?.2*Math.sin(e*Math.PI):-.1*k;break}}
// 俄洛伊R：高高跃起砸向地面；源氏R：从背后拔刀、手中翻转后举起
function special(b,U,I){let H=U.hero;if(H==='illaoi'){let L=U.illaoiLeap;if(L&&I<L.end+.12&&b.body){let k=Math.max(0,Math.min(1,(I-L.start)/Math.max(.05,L.end-L.start)));if(I<=L.end){b.body.rotation.x=-.35*Math.sin(k*Math.PI);for(let a of b.arms||[])a.rotation.x=-2.6*Math.sin(Math.min(1,k*1.4)*Math.PI*.5)+(k>.7?(k-.7)/.3*2.4:0)}else{let r=(I-L.end)/.12;b.body.position.y-=6*(1-r);b.body.rotation.x=.25*(1-r)}}return}
 if(H==='genji'){let D=U.genjiDrawFx,W=b.weapon;if(D&&I<D.end&&W){let k=Math.max(0,Math.min(1,(I-D.start)/Math.max(.05,D.end-D.start))),e=ease(k);W.visible=true;if(b.backBlade)b.backBlade.visible=k<.35;W.position.set(-9+15*e,42+2*e+18*Math.sin(k*Math.PI),14-2*e);W.rotation.set(.35*e,-6.28*Math.max(0,(k-.35)/.65),-.5-.1*e+1.8*Math.sin(Math.min(1,k/.35)*Math.PI*.5)*(1-e));let R=b.arms?.[1];if(R)R.rotation.x=k<.35?-2.4*(k/.35):-2.4+1.4*((k-.35)/.65);if(b.body)b.body.rotation.x=-.1*Math.sin(k*Math.PI)}}}
// 砧岳（铁拳）动作重做：拳击架势待机、左右交替刺拳普攻、Q 蓄力后仰/火箭冲拳前伸、W 双臂交叉格挡、E 跃起举拳→落地砸地、R 升空后隐藏模型（不在天上露出模型），坠落接近地面时才出现并呈下砸姿势。
function anvilPose(b,U,I){let S=U.anvilState||{},A=b.arms||[],L=A[0],R=A[1],body=b.body,root=b.root,lift=U.anvilLift,ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);if(!body||!R)return;
 // R：升空/坠落阶段高度超过阈值时隐藏整个模型，只保留地面落点预警
 if(lift&&root){let h=0;if(lift.mode==='rise')h=lift.height*Math.min(1,Math.max(0,(I-lift.start)/lift.rise));else if(lift.mode==='fall'){let k=Math.max(0,Math.min(1,(I-lift.start)/Math.max(.01,lift.end-lift.start)));h=lift.height*(1-k*k)}if(lift.mode&&h>180){root.visible=false;return}
  if(lift.mode==='fall'){body.rotation.x=.35;R.rotation.x=-2.8;if(L)L.rotation.x=-2.8;return}}
 let fy=body.rotation.y;body.rotation.x=0;body.rotation.z=0;body.position.z=0;
 // 待机：拳击架势，双拳护在胸前，轻微起伏
 let bob=Math.sin(I*4)*.04;R.rotation.set(-.9+bob,0,-.25);if(L)L.rotation.set(-1.1-bob,0,.3);body.rotation.y=fy+(.12);
 if(S.block&&S.block.until>I){R.rotation.set(-1.5,0,.75);if(L)L.rotation.set(-1.5,0,-.75);body.rotation.x=.12;body.rotation.y=fy+(0);return}
 if(S.dash&&S.dash.until>I){R.rotation.set(-1.65,0,0);if(L)L.rotation.set(.6,0,.3);body.rotation.x=.42;body.position.z=-6;body.rotation.y=fy+(-.25);return}
 if(S.charging){let k=Math.min(1,(I-S.charging.start)/(GAME_CONFIG.heroParams.anvil?.Q.charge_max||1));R.rotation.set(1.1*k,0,-.35*k);if(L)L.rotation.set(-1.4,0,.4);body.rotation.x=-.2*k;body.rotation.y=fy+(.45*k);return}
 if(lift&&!lift.mode){let k=Math.max(0,Math.min(1,(I-lift.start)/Math.max(.05,lift.end-lift.start)));if(k<.65){let e=ease(k/.65);R.rotation.set(-2.9*e,0,-.2);if(L)L.rotation.set(-2.6*e,0,.2);body.rotation.x=-.25*e}else{let e=ease((k-.65)/.35);R.rotation.set(-2.9+3.1*e,0,-.2);if(L)L.rotation.set(-2.6+2.8*e,0,.2);body.rotation.x=-.25+.6*e}return}
 // 普攻：左右交替刺拳，重拳侧（右）出拳更重
 let tl=U.attackTimeline;if(tl&&tl.started!=null){let span=Math.max(.05,(tl.windup||.24)+(tl.recovery||.25)*.6),k=(I-tl.started)/span;if(k>=0&&k<1){if(U.anvilJabKey!==tl.started){U.anvilJabKey=tl.started;U.anvilJab=!U.anvilJab}let right=!!U.anvilJab,w=k<.45?ease(k/.45):1-ease((k-.45)/.55);if(right){R.rotation.x=-.9-.85*w;body.rotation.y=fy+(.12-.4*w);body.rotation.x=.12*w}else if(L){L.rotation.x=-1.1-.7*w;body.rotation.y=.12+.3*w}body.position.z=-4*w}}}
// 麦克雷：用模型自带的网格构造器拼出牛仔帽和左轮（不依赖外部资源），并制作普攻/连发/翻滚/投掷/神枪手动作。
function cassidyBuild(b){if(b.cassidyBuilt||!b.body)return;let proto=null,cyl=null;b.body.traverse?.(o=>{if(o.isMesh&&o.geometry?.type==='BoxGeometry'&&!proto)proto=o;if(o.isMesh&&o.geometry?.type==='CylinderGeometry'&&!cyl)cyl=o});if(!proto)return;b.cassidyBuilt=true;
 const Mesh=proto.constructor,Box=proto.geometry.constructor,Cyl=cyl?.geometry.constructor,mat=c=>{let m=proto.material.clone();m.color?.set(c);if(m.emissive)m.emissive.set('#000000');return m},box=(w,h,d,c,x,y,z,parent)=>{let o=new Mesh(new Box(w,h,d),mat(c));o.position.set(x,y,z);parent.add(o);return o};
 let hat=new (b.body.constructor)();hat.position.set(0,72,0);b.body.add(hat);if(Cyl){let brim=new Mesh(new Cyl(22,22,2.5,24),mat('#5a3520'));hat.add(brim);let crown=new Mesh(new Cyl(11,12.5,12,20),mat('#6b4026'));crown.position.y=7;hat.add(crown)}else{box(42,3,42,'#5a3520',0,0,0,hat);box(22,12,22,'#6b4026',0,7,0,hat)}box(23,2.5,23,'#2a1a12',0,3,0,hat);
 let R=b.arms?.[1];if(R){let gun=new (b.body.constructor)();gun.position.set(0,-24,-4);R.add(gun);box(4,4,24,'#3a3f46',0,0,-12,gun);box(9,9,8,'#6d737c',0,0,-2,gun);box(5,11,5,'#5a3520',0,-7,3,gun);b.cassidyGun=gun}
 if(b.weapon)b.weapon.visible=false;
 let cape=b.body.children.find(o=>o.isMesh&&o.geometry?.parameters?.depth===3);if(cape)cape.material=mat('#7a3b22')}
// 神枪手：全身红色荧光（每个网格独立材质，避免影响其他单位）
function cassidyGlow(b,k){if(!b.root)return;if(!b.cassidyMats){b.cassidyMats=[];b.root.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive){o.material=o.material.clone();b.cassidyMats.push({m:o.material,e:o.material.emissive.clone(),i:o.material.emissiveIntensity??1})}})}if(k===b.cassidyGlowK)return;b.cassidyGlowK=k;for(let x of b.cassidyMats){if(k>0){x.m.emissive.setRGB(1,.12,.05);x.m.emissiveIntensity=x.i+1.6*k}else{x.m.emissive.copy(x.e);x.m.emissiveIntensity=x.i}}}
function cassidyPose(b,U,I){cassidyBuild(b);if(b.weapon)b.weapon.visible=false;let S=U.cassidyState||{},A=b.arms||[],L=A[0],R=A[1],body=b.body,ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);if(!R||!body)return;
 let fy=body.rotation.y;body.rotation.x=0;body.rotation.z=0;body.position.set(0,body.position.y,0);R.rotation.set(-.35,0,0);if(L)L.rotation.set(-.1,0,.12);if(b.cassidyGun)b.cassidyGun.rotation.set(0,0,0);
 if(S.roll&&S.roll.until>I){let k=1-(S.roll.until-I)/.4;body.rotation.x=-Math.PI*2*ease(k);body.position.y=-10*Math.sin(k*Math.PI);R.rotation.x=-.2;if(b.cassidyGun)b.cassidyGun.rotation.z=k*Math.PI*4;return}
 cassidyGlow(b,S.dead?Math.min(1,(I-S.dead.start)/.25)*(.75+.25*Math.sin(I*10)):0);if(S.dead){let k=ease((I-S.dead.start)/.35);R.rotation.set(-1.75*k,0,.08*k);if(L)L.rotation.set(-1.55*k,0,-.55*k);if(b.cassidyGun)b.cassidyGun.rotation.x=.15*k;body.rotation.x=-.06*k;return}
 if(S.fan){let ph=(I*11)%1;R.rotation.x=-1.45+.08*Math.sin(ph*Math.PI*2);if(L)L.rotation.set(-1.2-.35*Math.sin(ph*Math.PI*2),0,-.6);body.rotation.y=fy+(-.15);return}
 let fl=(S.flash||[])[0];if(fl&&I-fl.start<.35){let k=(I-fl.start)/.35;if(L)L.rotation.x=k<.5?-2.2*(k/.5):-2.2+2.6*((k-.5)/.5);return}
 let tl=U.attackTimeline;if(tl&&tl.started!=null){let w=Math.max(.05,tl.windup||.2),k=(I-tl.started)/w;if(k>=0&&k<2.2){R.rotation.x=-1.45;if(k>1){let r=Math.min(1,(k-1)/.5);R.rotation.x=-1.45-.35*Math.sin(r*Math.PI);body.rotation.x=-.05*Math.sin(r*Math.PI)}}}
 if((S.reloadUntil||0)>I){let k=(I*5)%1;R.rotation.set(-.9,0,.6);if(L)L.rotation.set(-1,0,-.5+.2*Math.sin(k*Math.PI*2));if(b.cassidyGun)b.cassidyGun.rotation.z=Math.PI/2}}
// 闪光：双枪 + 橙色护目镜；交替双枪射击、速射时双手平举、闪现时前冲、闪回时双臂张开。
function tracerBuild(b){if(b.tracerBuilt||!b.body)return;let proto=null;b.body.traverse?.(o=>{if(o.isMesh&&o.geometry?.type==='BoxGeometry'&&!proto)proto=o});if(!proto)return;b.tracerBuilt=true;const Mesh=proto.constructor,Box=proto.geometry.constructor,mat=c=>{let m=proto.material.clone();m.color?.set(c);if(m.emissive)m.emissive.set(c==='#5ec8ff'?'#1a6a9a':'#000000');return m},box=(w,h,d,c,x,y,z,parent)=>{let o=new Mesh(new Box(w,h,d),mat(c));o.position.set(x,y,z);parent.add(o);return o};
 box(26,5,6,'#ff9a2e',0,64,-9,b.body);box(8,4,2,'#2a1a12',-5,64,-12.5,b.body);box(8,4,2,'#2a1a12',5,64,-12.5,b.body);box(10,10,4,'#5ec8ff',0,36,-9,b.body);
 b.tracerGuns=[];for(let A of b.arms||[]){let g=new (b.body.constructor)();g.position.set(0,-24,-4);A.add(g);box(4,5,14,'#3a3f46',0,0,-6,g);box(4,8,4,'#2a2c31',0,-5,1,g);box(2,2,3,'#5ec8ff',0,1.5,-13,g);b.tracerGuns.push(g)}if(b.weapon)b.weapon.visible=false}
function tracerPose(b,U,I){tracerBuild(b);if(b.weapon)b.weapon.visible=false;let S=U.tracerState||{},A=b.arms||[],L=A[0],R=A[1],body=b.body;if(!body||!R)return;let fy=body.rotation.y;body.rotation.x=0;body.rotation.z=0;
 R.rotation.set(-.5,0,0);if(L)L.rotation.set(-.5,0,0);
 let blink=S.fx?.find(f=>f.kind==='blink'&&I-f.start<.18);if(blink){body.rotation.x=.45;R.rotation.x=.6;if(L)L.rotation.x=.6;return}
 if(S.rewind){if(b.root)b.root.visible=false;return}if(b.tracerFaded){b.root?.traverse?.(o=>{if(o.isMesh&&o.material){o.material.opacity=1}});b.tracerFaded=false}let rec=S.fx?.find(f=>f.kind==='recallTo'&&I-f.start<.4);if(rec){R.rotation.set(-1.2,0,-.9);if(L)L.rotation.set(-1.2,0,.9);body.rotation.y=fy+I*20;return}
 let mel=S.fx?.find(f=>f.kind==='melee'&&I-f.start<.25);if(mel){let p=(I-mel.start)/.25,k=p<.35?p/.35:1-(p-.35)/.65;R.rotation.set(-1.6*k,0,-.3*k);body.rotation.x=.25*k;body.position.z=-4*k;return}
 let tl=U.attackTimeline,q=(S.qUntil||0)>I;if(q||tl&&tl.started!=null&&I-tl.started<.35){let side=S.side?1:-1,k=tl?.started!=null?Math.min(1,(I-tl.started)/.12):1;R.rotation.x=-1.5+(side>0?.15*(1-k):0);if(L)L.rotation.x=-1.5+(side<0?.15*(1-k):0);body.rotation.x=-.05}}
// 盖伦Q强化普攻：跳起往下劈（前摇期间起跳举剑，命中时劈下）
function garenQ(b,U,I){let tl=U.attackTimeline,sn=U.pendingAttack?.snapshot;if(!tl||!(sn?.silence||sn?.empowered)||tl.started==null)return false;let w=Math.max(.05,tl.windup||.2),k=Math.max(0,Math.min(1,(I-tl.started)/w)),R=b.arms?.[1],W=b.weapon;if(R)R.rotation.x=k<.6?-2.6*(k/.6):-2.6+2.9*((k-.6)/.4);if(W)W.rotation.x=k<.6?-2.2*(k/.6):-2.2+3.2*((k-.6)/.4);if(b.arms?.[0])b.arms[0].rotation.x=-1.6*Math.sin(k*Math.PI);b.body.rotation.x=k<.6?-.2*(k/.6):-.2+.5*((k-.6)/.4);return true}
function apply(b,U,I){let H=U.hero,spec=SPEC[H];if(window.HeroesV22Models?.has(H)&&b?.body){HeroesV22Models.apply(b,U,I);return}if(H==='chainbreaker'&&b?.body){chainBuild(b);chainAnim(b,U,I);chainPose(b,U,I);return}if(H==='garen'&&b?.body){b.body.rotation.x=0;b.body.position.z=0;if(garenQ(b,U,I))return}if(H==='anvil'){anvilPose(b,U,I);return}if(H==='cassidy'){cassidyPose(b,U,I);return}if(H==='tracer'){tracerPose(b,U,I);return}if(H==='illaoi'||H==='genji'){if(b?.body)special(b,U,I);return}if(!spec||!b?.body)return;let st=b.pv20??={};if(!(H==='darius'&&U.dariusLeapVisual&&I<U.dariusLeapVisual.until)){b.body.rotation.x=0;b.body.position.z=0}
 // 普攻：身体前倾/前冲（近战）或后坐（远程）
 let tl=U.attackTimeline;if(tl&&!U.pendingCast&&tl.started!=null){let span=Math.max(.05,(tl.windup||.25)+(tl.recovery||.1)*.5),k=Math.max(0,Math.min(1,(I-tl.started)/span));let s=Math.sin(Math.min(1,k)*Math.PI);if(MELEE.has(H)){b.body.rotation.x+=.14*s;b.body.position.z=-6*s}else{b.body.rotation.x-=.06*s;b.body.position.z=2*s}}
 let pc=U.pendingCast,id=pc?.event?.castId??(pc?'p'+pc.i:null);
 if(pc&&spec[pc.i]!==undefined){if(st.id!==id){st.id=id;st.i=pc.i;st.wind=Math.max(.05,U.castWindup||.2);st.rel=null}st.rel=null;pose(b,spec[pc.i],1-Math.max(0,U.castWindup||0)/st.wind,0,false);return}
 let pcv=U.poseCastV20;if(!st.id&&pcv&&pcv.at!==st.seenAt&&I-pcv.at<REL&&spec[pcv.i]!==undefined){st.seenAt=pcv.at;st.id='instant';st.i=pcv.i;st.rel=pcv.at;st.relEnd=pcv.at+REL}
 if(st.id&&!st.rel){st.rel=I;st.relEnd=I+REL}
 if(st.rel&&I<st.relEnd){pose(b,spec[st.i],1,(I-st.rel)/REL,true);return}
 if(st.rel&&I>=st.relEnd){st.id=null;st.rel=null}}

// 缚链者（原创）：炭灰色兜帽长袍、兜帽下发光的青绿双眼、双腕青铜镣铐与垂落的断链、缠绕上身的灵魂锁链；锁链随技能发光
function chainBuild(b){if(b.chainBuilt||!b.body)return;let proto=null;b.body.traverse?.(o=>{if(o.isMesh&&o.geometry?.type==='BoxGeometry'&&!proto)proto=o});if(!proto)return;b.chainBuilt=true;
 const Mesh=proto.constructor,Box=proto.geometry.constructor,G=b.body.constructor,glow=[];
 const mat=(c,e)=>{let m=proto.material.clone();m.map=null;m.color?.set(c);if(m.emissive){m.emissive.set(e||'#000000');m.emissiveIntensity=e?.6:1}if(e)glow.push(m);return m};
 const box=(w,h,d,c,x,y,z,par,rx=0,ry=0,rz=0,e)=>{let o=new Mesh(new Box(w,h,d),mat(c,e));o.position.set(x,y,z);o.rotation.set(rx,ry,rz);par.add(o);return o};
 // 长袍：板岩灰外罩 + 下摆分片（颜色比兜帽浅，轮廓分得开）
 box(26,22,20,'#46535a',0,40,0,b.body);for(let i=0;i<6;i++){let a=i/6*Math.PI*2;box(10,18,4,i%2?'#3a464c':'#4f5d64',Math.sin(a)*11,19,Math.cos(a)*11,b.body,0,a,0)}
 box(28,4,22,'#8a6236',0,30,0,b.body);// 腰间青铜扣带
 // 兜帽：只包住头部（头部球心约 y=62，半径 11）
 box(16,4,16,'#33403f',0,76,1,b.body);box(22,4,20,'#33403f',0,72,1,b.body);box(20,15,4,'#33403f',0,63,10,b.body);for(let sd of[-1,1]){box(4,15,16,'#33403f',sd*10,63,0,b.body);box(1.5,15,1.5,'#3fd1b0',sd*10.8,63,-8.5,b.body,0,0,0,'#3fd1b0')}box(18,3,3,'#1b1e21',0,71,-9.5,b.body);box(6,6,6,'#33403f',0,73,12,b.body,.5,0,0);
 for(let sd of[-1,1])box(4,2,1.5,'#9ffff0',sd*4.5,63,-11.5,b.body,0,0,0,'#3fd1b0');
 // 胸前斜挎的灵魂锁链
 for(let k=0;k<7;k++){let x=-12+k*4,y=52-k*3.2;box(5,3,2,k%2?'#3fd1b0':'#bff5e8',x,y,-11.5,b.body,0,0,k%2?.9:-.6,'#3fd1b0')}
 // 双腕青铜镣铐 + 垂下的断链
 for(let arm of (b.arms||[])){let g=new G();g.position.set(0,-20,0);arm.add(g);box(11,6,11,'#9a6b34',0,0,0,g,0,0,0,'#3a2408');box(12,1.5,12,'#c99552',0,2.5,0,g);
  let dl=new G();dl.position.set(0,-3,0);g.add(dl);for(let k=0;k<4;k++)box(3,4,2,k%2?'#3fd1b0':'#9a6b34',0,-2-k*4,0,dl,0,k%2?Math.PI/2:0,0,k%2?'#3fd1b0':null);(b.chainDangles??=[]).push(dl)}
 if(b.weapon)b.weapon.visible=false;b.chainGlow=glow}
function chainAnim(b,U,I){let s=U.chainState||{},active=(s.charged||0)>I||!!s.r||!!s.eChain,k=active?.9+.4*Math.abs(Math.sin(I*6)):.35;for(let m of b.chainGlow||[])m.emissiveIntensity=k}

// 缚链者专属动作：待机呼吸 + 断链摆动；普攻右臂过顶甩链；被动回旋横扫；Q 双臂后拉再交叉甩出；W 过顶抽击后回拽；E 前冲、二段甩链与被拉飞；R 拔河（距离越远身体越后仰、抖动越大）及收尾砸地/崩断后仰
function chainPose(b,U,I){let A=b.arms||[],L=A[0],R=A[1],body=b.body;if(!R||!body)return;let S=U.chainState||{},an=S.anim,ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3),sw=x=>Math.sin(Math.max(0,Math.min(1,x))*Math.PI);
 let fy=body.rotation.y;body.rotation.x=0;body.rotation.z=0;body.position.set(0,body.position.y,0);
 // 待机：双臂微张、轻微呼吸
 let br=Math.sin(I*2.2);R.rotation.set(-.15+.04*br,0,.18);if(L)L.rotation.set(-.15-.04*br,0,-.18);body.position.y+=.8*br;
 let swing=0;// 断链额外摆幅
 const t=an?I-an.at:99,k=d=>t/d;
 if(S.rChain&&S.rChain.t&&S.rChain.t.hp>0){// R 甩出窃魂锁链（锁链飞行期间双臂前伸）
  let e0=ease(k(.15));R.rotation.set(-1.6*e0,0,-.1);if(L)L.rotation.set(-.9*e0,0,-.3);body.rotation.x=-.18*e0;swing=1.2}
 else if(false){// 旧 R 拔河（保留结构）
  let dd=Math.hypot(S.r.t.x-U.x,S.r.t.y-U.y),strain=Math.min(1,dd/(GAME_CONFIG.heroParams.chainbreaker?.R?.break_range||900)),j=Math.sin(I*(18+20*strain))*.05*strain,e0=ease(k(.25));
  R.rotation.set(-1.25*e0+j,0,-.25*e0);if(L)L.rotation.set(-1.15*e0-j,0,.25*e0);body.rotation.x=(-.14-.16*strain)*e0;body.position.z=6*strain*e0;body.position.y-=2*strain;swing=.6+strain}
 else if(an&&an.kind==='q'&&t<.8){let p=t*.5/(GAME_CONFIG.heroParams.chainbreaker?.Q?.land||.5);// 视频节奏：双臂把锁链高举过头（约 0.38 秒）→ 落地瞬间猛砸 → 收回
  if(p<.38){let q=ease(p/.38);R.rotation.set(-2.8*q,0,.35*q);if(L)L.rotation.set(-2.8*q,0,-.35*q);body.rotation.x=-.15*q;body.position.y+=3*q}
  else if(p<.5){let q=ease((p-.38)/.12);R.rotation.set(-2.8+2*q,0,.35-.45*q);if(L)L.rotation.set(-2.8+2*q,0,-.35+.45*q);body.rotation.x=-.15+.45*q;body.position.z=-6*q;body.position.y+=3*(1-q)}
  else{let q=ease((p-.5)/.3);R.rotation.set(-.8+.65*q,0,-.1+.28*q);if(L)L.rotation.set(-.8+.65*q,0,.1-.28*q);body.rotation.x=.3-.3*q;body.position.z=-6+6*q}swing=1.6}
 else if(an&&an.kind==='w'&&t<.32){let p=k(.32);if(p<.3){let q=ease(p/.3);R.rotation.set(-2.7*q,0,.1);body.rotation.x=-.1*q}else if(p<.55){let q=ease((p-.3)/.25);R.rotation.set(-2.7+1.5*q,0,.1);body.rotation.x=-.1+.32*q;body.position.z=-7*q}else{let q=ease((p-.55)/.45);R.rotation.set(-1.2+1.6*q,0,.25*q);body.rotation.x=.22-.42*q;body.position.z=-7+11*q}if(L)L.rotation.set(-.6,0,-.3);swing=1.2}
 else if(an&&an.kind==='e'&&t<.32){let q=sw(k(.32));body.rotation.x=.4*q;body.position.y-=4*q;R.rotation.set(.95*q,0,.2);if(L)L.rotation.set(.95*q,0,-.2);swing=1.5}
 else if(an&&an.kind==='e2'&&t<.4&&S.eChain){let q=ease(k(.12));R.rotation.set(.6-2.2*q,0,-.1);if(L)L.rotation.set(.5,0,-.4);body.rotation.x=.2*q;swing=1}
 else if(an&&an.kind==='e2pull'&&t<.35){let q=sw(k(.35));R.rotation.set(-1.5,0,-.15);if(L)L.rotation.set(-1.35,0,.15);body.rotation.x=.45*q;body.position.y+=6*q;swing=1.6}
 else if(an&&an.kind==='rSlam'&&t<.5){let p=k(.5);if(p<.45){let q=ease(p/.45);R.rotation.set(-2.9*q,0,-.2*q);if(L)L.rotation.set(-2.9*q,0,.2*q);body.rotation.x=-.2*q;body.position.y+=5*q}else{let q=ease((p-.45)/.55);R.rotation.set(-2.9+2.5*q,0,-.2);if(L)L.rotation.set(-2.9+2.5*q,0,.2);body.rotation.x=-.2+.55*sw(q);body.position.y+=5*(1-q)}swing=1.4}
 else if(an&&an.kind==='rSnap'&&t<.4){let q=sw(k(.4));body.rotation.x=-.45*q;body.position.z=8*q;R.rotation.set(-.6+.9*q,0,.6*q);if(L)L.rotation.set(-.6+.9*q,0,-.6*q);swing=2}
 else if(an&&an.kind==='sweep'&&t<.35){let q=ease(k(.35));body.rotation.y=fy-Math.PI*2*q;R.rotation.set(-1.3,0,1.3*sw(q));if(L)L.rotation.set(-.3,0,-.4);body.position.y-=3*sw(q);swing=1.8}
 else{let tl=U.attackTimeline;if(tl&&tl.started!=null){let w=Math.max(.05,tl.windup||.22),rr=tl.recovery||.18,p=(I-tl.started);if(p>=0&&p<w+rr){if(p<w){let q=ease(p/w);R.rotation.set(-2.5*q,0,.15);body.rotation.x=-.08*q}else{let q=ease((p-w)/rr);R.rotation.set(-2.5+1.6*q,0,.15);body.rotation.x=-.08+.2*sw(q);body.position.z=-5*sw(q)}swing=.8}}}
 // 本模型正面朝 -z：上面按“负值=向前”书写，这里统一翻转为模型坐标（手臂/身体绕 x 轴正值才是向前）
 R.rotation.x*=-1;if(L)L.rotation.x*=-1;body.rotation.x*=-1;
 // 断链：随时间摆动，动作越大摆得越厉害
 (b.chainDangles||[]).forEach((d,i)=>{let sd=i?1:-1;d.rotation.x=Math.sin(I*(3+2*swing)+i)*.12*(1+swing)-.25*swing;d.rotation.z=sd*(.08+Math.sin(I*2.4+i*1.7)*.08*(1+swing))})}
// 通用：给内置人形模型换装用的小工具（复制一个现有方块网格的构造器与材质）
function kit(b){let proto=null;b.body.traverse?.(o=>{if(o.isMesh&&o.geometry?.type==='BoxGeometry'&&!proto)proto=o});if(!proto)return null;
 const Mesh=proto.constructor,Box=proto.geometry.constructor,G=b.body.constructor,glow=[];
 const mat=(c,e)=>{let m=proto.material.clone();m.map=null;m.color?.set(c);if(m.emissive){m.emissive.set(e||'#000000');m.emissiveIntensity=e?.6:1}if(e)glow.push(m);return m};
 const box=(w,h,d,c,x,y,z,par,rx=0,ry=0,rz=0,e)=>{let o=new Mesh(new Box(w,h,d),mat(c,e));o.position.set(x,y,z);o.rotation.set(rx,ry,rz);par.add(o);return o};
 // 把默认紫色躯干/披风换成指定颜色（克隆材质，不影响其它英雄）
 const recolor=(par,from,to)=>{for(let o of par.children||[])if(o.isMesh&&o.material?.color&&o.material.color.getHexString?.()===from){o.material=o.material.clone();o.material.color.set(to)}};
 return{Mesh,Box,G,glow,mat,box,recolor}}
const clamp01=x=>Math.max(0,Math.min(1,x)),easeO=x=>1-Math.pow(1-clamp01(x),3),bell=x=>Math.sin(clamp01(x)*Math.PI);

window.HeroPoseV20=apply;window.HeroPoseV20.SPEC=SPEC;window.HeroPoseV20.kit=kit;
})();
