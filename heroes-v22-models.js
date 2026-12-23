/* V22 十名原创英雄的外观：选人头像（SVG）、3D 模型与动作、地面特效与弹道。只影响画面，不参与战斗结算。
 * 模型坐标：正面朝 -z；手臂 rotation.x 为正 = 向前抬；身体 rotation.x 为负 = 前倾。
 * 武器挂在手上，沿手臂方向（-y）伸出，rotation.x 为正 = 武器向前上方翘。 */
(()=>{'use strict';
const TAU=Math.PI*2,c01=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-c01(x),3),bell=x=>Math.sin(c01(x)*Math.PI),mix=(a,b,k)=>a+(b-a)*c01(k);

// ═════════ 头像 ═════════
const face=(skin,o={})=>`<path d="M84 122H116V146H84Z" fill="${o.neck||skin}"/><ellipse cx="100" cy="96" rx="29" ry="35" fill="${skin}"/>`;
const eyes=(c,slant=0)=>`<path d="M79 ${88+slant}L94 ${90-slant}M106 ${90-slant}L121 ${88+slant}" stroke="#2a1c1c" stroke-width="3" stroke-linecap="round"/><path d="M80 98Q87 92 95 98Q87 103 80 98ZM105 98Q113 92 120 98Q113 103 105 98Z" fill="#fbf7f4"/><circle cx="87.6" cy="97.6" r="3.6" fill="${c}"/><circle cx="112.6" cy="97.6" r="3.6" fill="${c}"/><circle cx="87.6" cy="97.6" r="1.6" fill="#1a1518"/><circle cx="112.6" cy="97.6" r="1.6" fill="#1a1518"/>`;
const mouth=(c='#8a4a3e')=>`<path d="M92 118Q100 121 108 118" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const wrap=(id,a,b,body)=>`<svg viewBox="0 0 200 220"><defs><radialGradient id="p22${id}" cx="50%" cy="46%" r="50%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${a}" stop-opacity=".5"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><rect width="200" height="220" fill="url(#p22${id})"/>${body}</svg>`;
const PORTRAIT={
nightveil:wrap('nv','#3a2c66','#0d0a1a',`<path d="M150 20Q190 70 160 130Q188 150 176 214" stroke="#9b7bff" stroke-width="7" fill="none"/><path d="M44 26Q10 80 42 132Q16 160 28 216" stroke="#6f55c9" stroke-width="5" fill="none"/><path d="M128 40Q176 34 172 104Q160 80 130 72Z" fill="#241a3d"/><path d="M20 220L42 160 78 136H122L158 160 180 220Z" fill="#2a2148"/><path d="M78 136L100 176 122 136Z" fill="#171226"/>${face('#ecd3c4')}<path d="M66 100Q60 48 100 44Q140 48 134 100Q128 74 108 66Q88 80 72 82Z" fill="#241a3d"/>${eyes('#b79cff',2)}<path d="M70 106Q100 122 130 106L126 126Q100 142 74 126Z" fill="#4c3a86"/><path d="M34 196L92 150 98 158 42 206Z" fill="#dcd4ff"/><path d="M166 196L108 150 102 158 158 206Z" fill="#b9a7ff"/>`),
crimsonbell:wrap('cb','#7a2436','#1c070d',`<path d="M56 98Q50 34 100 32Q150 34 144 98L154 210H46Z" fill="#1d141a"/><path d="M18 220L40 162 78 138H122L160 162 182 220Z" fill="#f3e9e2"/><path d="M78 138L100 186 122 138 132 142 104 220H96L68 142Z" fill="#c7304c"/>${face('#f3d9c8')}<path d="M68 96Q64 52 100 50Q136 52 132 96L124 74H76Z" fill="#1d141a"/>${eyes('#ff5f7e')}${mouth('#c7304c')}<circle cx="60" cy="60" r="11" fill="#f0c04c"/><circle cx="140" cy="60" r="11" fill="#f0c04c"/><path d="M60 70V112M140 70V112" stroke="#c7304c" stroke-width="5"/><path d="M56 60H64M136 60H144" stroke="#7a5410" stroke-width="3"/><path d="M150 214Q134 196 138 176Q142 158 156 158Q170 158 174 176Q178 196 162 214Z" fill="#f0c04c"/><circle cx="156" cy="212" r="6" fill="#c7304c"/><path d="M84 88Q88 84 93 87M107 87Q112 84 116 88" stroke="#c7304c" stroke-width="2.4" fill="none"/>`),
sandstinger:wrap('ss','#8a6430','#1d1308',`<path d="M150 206Q196 170 182 108Q172 62 134 40" stroke="#5a3a18" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="14 7"/><path d="M142 48L116 22 146 30Z" fill="#b8e04a"/><path d="M14 220L36 160 76 136H124L160 160 178 220Z" fill="#c79a52"/><path d="M52 150L100 200 148 150 140 142 100 172 60 142Z" fill="#7a4f22"/>${face('#a8713f')}<path d="M60 88Q58 44 100 40Q142 44 140 88Q100 66 60 88Z" fill="#e0b05a"/><path d="M62 84Q100 62 138 84L136 74Q100 54 64 74Z" fill="#7a4f22"/>${eyes('#d8ff5a',2)}<path d="M68 108Q100 120 132 108L130 134Q100 150 70 134Z" fill="#e0b05a"/><path d="M68 114Q100 128 132 114" stroke="#b8863c" stroke-width="3" fill="none"/>`),
headhunter:wrap('hh','#6b2418','#170806',`<path d="M12 220L30 154 70 128H130L170 154 188 220Z" fill="#5a2a1c"/><path d="M12 178L58 138 74 158 34 200Z" fill="#3c3f45"/><path d="M188 178L142 138 126 158 166 200Z" fill="#3c3f45"/><path d="M64 150L136 196M64 160L128 206" stroke="#c9a24f" stroke-width="5"/>${face('#c98f6a')}<path d="M62 92Q58 42 100 40Q142 42 138 92L118 82 100 92 82 82Z" fill="#4a4e55"/><path d="M64 66Q36 58 30 26Q52 34 76 52Z" fill="#e8dcc4"/><path d="M136 66Q164 58 170 26Q148 34 124 52Z" fill="#e8dcc4"/>${eyes('#ff8a5a',2)}<path d="M74 112Q100 106 126 112L118 136Q100 146 82 136Z" fill="#2a1a14"/><path d="M92 118H108" stroke="#8a4a3a" stroke-width="3"/><path d="M118 84L128 112" stroke="#f0b59a" stroke-width="3"/><path d="M150 100L186 92 192 170 160 178Z" fill="#b8c0c8"/><path d="M186 92L192 170 184 172 178 94Z" fill="#eef3f7"/><path d="M160 176L168 216" stroke="#3a2a22" stroke-width="9"/>`),
phantommoth:wrap('pm','#1f4f73','#07131f',`<path d="M96 120Q30 40 12 74Q2 118 66 150Z" fill="#7fd6ff" opacity=".85"/><path d="M104 120Q170 40 188 74Q198 118 134 150Z" fill="#7fd6ff" opacity=".85"/><path d="M80 146Q30 150 28 196Q56 214 90 176Z" fill="#b8a8ff" opacity=".8"/><path d="M120 146Q170 150 172 196Q144 214 110 176Z" fill="#b8a8ff" opacity=".8"/><circle cx="42" cy="96" r="9" fill="#12304a"/><circle cx="158" cy="96" r="9" fill="#12304a"/><path d="M44 220L64 164 84 140H116L136 164 156 220Z" fill="#d9f2ff"/>${face('#e9e4f2')}<path d="M64 108Q56 50 100 46Q144 50 136 108Q130 76 100 66Q74 78 64 108Z" fill="#eaf6ff"/><path d="M88 50Q78 22 58 16M112 50Q122 22 142 16" stroke="#7fd6ff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="58" cy="16" r="4" fill="#fff"/><circle cx="142" cy="16" r="4" fill="#fff"/>${eyes('#7fd6ff')}${mouth('#7a86b8')}`),
crimsonfang:wrap('cf','#5e1218','#120405',`<circle cx="146" cy="52" r="34" fill="#ff4b4b" opacity=".75"/><path d="M12 220L34 158 74 132H126L166 158 188 220Z" fill="#2c2226"/><path d="M24 176Q56 128 92 146L84 170Q54 158 24 176ZM176 176Q144 128 108 146L116 170Q146 158 176 176Z" fill="#6a5a5e"/>${face('#cfa58e')}<path d="M58 118Q48 44 100 42Q152 44 142 118L130 84 116 96 100 76 84 96 70 84Z" fill="#e6e1e4"/><path d="M68 60L56 20 90 46ZM132 60L144 20 110 46Z" fill="#e6e1e4"/><path d="M68 54L63 34 80 46ZM132 54L137 34 120 46Z" fill="#a83a3e"/>${eyes('#ff4b4b',3)}<path d="M84 116Q100 126 116 116L112 122 108 118 100 124 92 118 88 122Z" fill="#fff" stroke="#6a2020" stroke-width="2"/><path d="M76 104L90 110M124 104L110 110" stroke="#a83a3e" stroke-width="3"/><path d="M150 214L140 176M164 214L158 172M178 212L178 172" stroke="#e8e2da" stroke-width="7" stroke-linecap="round"/>`),
longbolt:wrap('lb','#2f5a3c','#08140c',`<path d="M16 220L38 160 78 138H122L160 160 184 220Z" fill="#33553d"/><path d="M78 138L100 172 122 138Z" fill="#d8caa0"/><path d="M34 168Q70 146 92 152L88 172Q58 168 34 190Z" fill="#7a5a34"/>${face('#dcb08c')}<path d="M64 102Q60 48 102 44Q146 50 136 104L126 76Q104 60 78 78Z" fill="#8a5a2c"/><path d="M134 66Q172 80 160 150Q146 120 130 100Z" fill="#8a5a2c"/>${eyes('#8fd694')}${mouth()}<circle cx="112" cy="98" r="13" fill="none" stroke="#c9a24f" stroke-width="4"/><path d="M125 100L138 92" stroke="#c9a24f" stroke-width="3"/><path d="M30 40Q4 120 48 206" stroke="#c9a24f" stroke-width="7" fill="none"/><path d="M30 40L48 206" stroke="#e8f5ea" stroke-width="2"/><path d="M8 130L78 118" stroke="#dfe8ec" stroke-width="4"/><path d="M4 131L18 122 18 138Z" fill="#8fd694"/>`),
wheelgunner:wrap('wg','#8a3f14','#1c0b03',`<path d="M18 220L40 160 78 138H122L160 160 182 220Z" fill="#e06a22"/><path d="M78 138L96 220H104L122 138 110 146H90Z" fill="#241a16"/><path d="M40 160L78 138 84 150 52 176ZM160 160L122 138 116 150 148 176Z" fill="#ffb347"/>${face('#d9a07a')}<path d="M62 96Q50 60 76 48Q92 30 116 42Q146 46 140 96L128 74Q104 62 74 76Z" fill="#3a1a12"/><path d="M116 42Q150 20 160 56Q146 52 134 64Z" fill="#ff8f3a"/><rect x="66" y="60" width="68" height="16" rx="8" fill="#2a2320"/><circle cx="84" cy="68" r="10" fill="#ffb347"/><circle cx="116" cy="68" r="10" fill="#ffb347"/>${eyes('#ff8f3a')}<path d="M88 114Q102 126 114 112" stroke="#8a4a3e" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(34 178)"><circle r="24" fill="#3a3f46"/><circle r="10" fill="#ff8f3a"/><circle cy="-16" r="4" fill="#ffcf8a"/><circle cx="14" cy="8" r="4" fill="#ffcf8a"/><circle cx="-14" cy="8" r="4" fill="#ffcf8a"/></g><g transform="translate(166 178)"><circle r="24" fill="#3a3f46"/><circle r="10" fill="#ff8f3a"/><circle cy="-16" r="4" fill="#ffcf8a"/><circle cx="14" cy="8" r="4" fill="#ffcf8a"/><circle cx="-14" cy="8" r="4" fill="#ffcf8a"/></g>`),
stormplume:wrap('sp','#27507f','#060f1c',`<path d="M170 10L142 74 160 74 128 142 178 66 158 66Z" fill="#ffe27a" opacity=".85"/><path d="M10 220L30 150 74 134H126L170 150 190 220Z" fill="#25456e"/><path d="M12 200Q40 130 88 144L70 206ZM188 200Q160 130 112 144L130 206Z" fill="#6fb7ff"/><path d="M26 206Q48 152 84 154M174 206Q152 152 116 154" stroke="#d9efff" stroke-width="4" fill="none"/>${face('#c99a78')}<path d="M66 98Q60 50 100 46Q140 50 134 98Q126 72 100 68Q76 72 66 98Z" fill="#22314a"/><path d="M100 60L78 14 94 34 100 4 106 34 122 14Z" fill="#6fb7ff"/><path d="M72 66L46 30 78 52ZM128 66L154 30 122 52Z" fill="#d9efff"/>${eyes('#9fd0ff',1)}${mouth()}<path d="M72 108L90 112M128 108L110 112" stroke="#6fb7ff" stroke-width="4" stroke-linecap="round"/>`),
mountaincannon:wrap('mc','#5e4a34','#140f09',`<path d="M6 220L22 148 66 126H134L178 148 194 220Z" fill="#6b4a2e"/><path d="M70 130H130L124 220H76Z" fill="#a9825a"/><path d="M112 76L178 28 200 60 138 112Z" fill="#4a4f56"/><path d="M168 24L186 16 206 50 190 62Z" fill="#6d747d"/><path d="M120 82L132 100" stroke="#c9a24f" stroke-width="8"/>${face('#cf9a74')}<path d="M64 84Q62 46 100 44Q138 46 136 84Q100 72 64 84Z" fill="#3b3f45"/><path d="M60 82H140V90H60Z" fill="#c9a24f"/>${eyes('#ffd27a')}<path d="M66 100Q70 164 100 172Q130 164 134 100Q118 116 100 114Q82 116 66 100Z" fill="#8a4a22"/><path d="M80 116Q100 106 120 116Q100 124 80 116Z" fill="#6e3818"/><path d="M92 150H108V160H92Z" fill="#c9a24f"/>`)
};
window.HERO_PORTRAITS_V22=PORTRAIT;

// ═════════ 3D 模型 ═════════
const STYLE={nightveil:'dual',crimsonbell:'caster',sandstinger:'claw',headhunter:'single',phantommoth:'caster',crimsonfang:'claw',longbolt:'bow',wheelgunner:'guns',stormplume:'bow',mountaincannon:'cannon'};
const skirt=(K,b,n,c1,c2,h=18,y=19,r=11)=>{for(let i=0;i<n;i++){const a=i/n*TAU;K.box(10,h,3.5,i%2?c1:c2,Math.sin(a)*r,y,Math.cos(a)*r,b.body,0,a,0)}};
const eyesOf=(K,b,c)=>{for(const s of[-1,1])K.box(4,2.2,1.5,c,s*4.5,63,-11.4,b.body,0,0,0,c)};
const hand=(K,b,i)=>{const g=new K.G;g.position.set(0,-22,-1);b.arms[i].add(g);return g};
const BUILD={
nightveil(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#2a2148');K.recolor(b0,'e3c983','#171226');for(const a of b.arms)K.recolor(a,b.v22Color,'#2a2148');
 box(25,22,18,'#2f2552',0,41,0,b0);box(4,20,2,'#9b7bff',0,41,-9.6,b0,0,0,.35,'#6f55c9');box(27,3.5,20,'#171226',0,30,0,b0);skirt(K,b,6,'#241a3d','#33285a',14,20,11);
 box(23,6,22,'#241a3d',0,71,1,b0);box(23,9,4,'#241a3d',0,65,10,b0);box(22,8,3,'#4c3a86',0,57,-10.5,b0);box(7,7,7,'#241a3d',0,72,12,b0,.5,0,0);P.pony=new G;P.pony.position.set(0,72,14);b0.add(P.pony);box(5,26,4,'#241a3d',0,-12,4,P.pony,-.25,0,0);
 P.ribbons=[];for(const s of[-1,1]){const g=new G;g.position.set(s*7,54,10);b0.add(g);box(4,30,1.5,'#9b7bff',0,-15,5,g,-.35,0,s*.12,'#5a3fb8');const g2=new G;g2.position.set(0,-28,10);g.add(g2);box(3.4,24,1.4,'#b9a2ff',0,-11,3,g2,-.3,0,0,'#5a3fb8');P.ribbons.push(g,g2)}
 eyesOf(K,b,'#b79cff');P.w=[0,1].map(i=>{const g=hand(K,b,i);box(3,10,3,'#171226',0,1,0,g);box(7,2.5,4,'#9b7bff',0,-5,0,g);box(4.5,26,1.6,'#e6e0ff',0,-18,0,g);box(4,10,1.6,'#c9bcff',0,-34,-3,g,.55,0,0);return g})},
crimsonbell(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#f3e9e2');K.recolor(b0,'e3c983','#c7304c');for(const a of b.arms){K.recolor(a,b.v22Color,'#f3e9e2');box(11,16,12,'#f3e9e2',0,-14,1,a);box(12,2.5,13,'#c7304c',0,-22,1,a)}
 skirt(K,b,8,'#b32a44','#c7304c',22,17,12);box(26,22,18,'#f7efe9',0,42,0,b0);box(4,20,2,'#c7304c',-4,43,-9.6,b0,0,0,-.4);box(4,20,2,'#c7304c',4,43,-9.6,b0,0,0,.4);box(28,5,21,'#c7304c',0,31,0,b0);box(10,9,3,'#f0c04c',0,31,11,b0);
 box(24,6,23,'#1d141a',0,71,1,b0);box(22,34,6,'#1d141a',0,50,11,b0,.06,0,0);for(const s of[-1,1]){box(4,18,6,'#1d141a',s*11,59,-2,b0);box(5,5,5,'#f0c04c',s*13,71,-2,b0,0,0,0,'#7a5410');box(2,12,2,'#c7304c',s*13,62,-3,b0)}eyesOf(K,b,'#ff5f7e');
 P.bells=[];P.w=[0,1].map(i=>{const g=hand(K,b,i),s=new G;s.position.set(0,-4,-2);g.add(s);box(1.6,8,1.6,'#c7304c',0,-3,0,s);box(8,8,8,'#f0c04c',0,-11,0,s,0,0,0,'#7a5410');box(10,2.4,10,'#d9a23a',0,-15.5,0,s);box(3,3,3,'#7a2436',0,-17.5,0,s);P.bells.push(s);return g})},
sandstinger(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#a87a3c');K.recolor(b0,'e3c983','#7a4f22');for(const a of b.arms){K.recolor(a,b.v22Color,'#8a5a2c');box(10,9,10,'#7a4f22',0,-16,0,a)}
 box(27,22,20,'#c79a52',0,41,0,b0);box(6,30,2,'#7a4f22',0,41,-10.5,b0,0,0,.8);box(28,4,21,'#5a3a18',0,30,0,b0);skirt(K,b,6,'#b0843f','#c79a52',17,19,12);
 box(24,7,24,'#e0b05a',0,71,0,b0);box(25,3,25,'#7a4f22',0,68,0,b0);box(24,9,4,'#e0b05a',0,56,-10,b0);box(9,24,3,'#d2a24e',5,56,13,b0,.2,0,.1);eyesOf(K,b,'#d8ff5a');
 P.tail=[];let par=b0,g=null;for(let k=0;k<6;k++){g=new G;g.position.set(0,k?11:30,k?0:12);par.add(g);const w=11-k*1.1;box(w,11,w,k%2?'#5a3a18':'#6e4820',0,5,0,g);box(w+1.5,2.5,w+1.5,'#3c2610',0,10,0,g);P.tail.push(g);par=g}box(8,9,8,'#6e4820',0,14,0,g);box(3,13,3,'#b8e04a',0,22,-4,g,-.6,0,0,'#5f8a10');
 P.w=[0,1].map(i=>{const g=hand(K,b,i);for(const s of[-1,0,1])box(2,15,2,'#e8e2c8',s*3.4,-9,-2,g,.25,0,s*.08);return g})},
headhunter(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#5a2a1c');K.recolor(b0,'e3c983','#3a1a12');for(const a of b.arms){K.recolor(a,b.v22Color,'#a8674a');box(11,10,11,'#3c3f45',0,-15,0,a)}
 box(30,24,22,'#5a2a1c',0,42,0,b0);box(5,30,2,'#c9a24f',0,42,-11.6,b0,0,0,.7);box(31,5,23,'#2a1a14',0,30,0,b0);box(8,6,2,'#c9a24f',0,30,-12,b0);skirt(K,b,6,'#4a2216','#5a2a1c',15,20,12);
 for(const s of[-1,1]){box(15,8,17,'#4a4e55',s*21,58,0,b0,0,0,s*-.25);box(4,9,4,'#e8dcc4',s*25,64,0,b0,0,0,s*-.5);box(5,14,5,'#e8dcc4',s*13,76,-1,b0,0,0,s*-.6);box(4,9,4,'#e8dcc4',s*18,85,-1,b0,0,0,s*-.15)}
 box(24,9,24,'#4a4e55',0,70,0,b0);box(4,12,3,'#4a4e55',0,63,-11.5,b0);box(20,8,4,'#2a1a14',0,54,-9.5,b0);eyesOf(K,b,'#ff8a5a');for(const s of[-1,1])box(5,6,5,'#e8dcc4',s*9,25,-12,b0);
 const g=hand(K,b,1);box(4,18,4,'#3a2a22',0,2,0,g);box(14,30,2.4,'#aeb7c0',2,-24,0,g);box(3,30,2.8,'#eef3f7',9,-24,0,g);box(5,5,3,'#5a2a1c',0,-34,0,g);const h=hand(K,b,0);box(4,6,4,'#5a5f66',0,-2,0,h);box(3,12,3,'#8a9099',0,-10,0,h);box(10,3,3,'#c3cad1',3,-16,0,h);box(3,7,3,'#c3cad1',7,-13,0,h);P.w=[h,g]},
phantommoth(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#bfe6f7');K.recolor(b0,'e3c983','#7aa8d6');for(const a of b.arms)K.recolor(a,b.v22Color,'#d9f2ff');
 box(23,22,16,'#d9f2ff',0,42,0,b0);box(25,3,18,'#7aa8d6',0,31,0,b0);skirt(K,b,8,'#9fd3ee','#d9f2ff',21,18,12);box(6,6,2,'#7fd6ff',0,46,-9,b0,0,0,Math.PI/4,'#2a86b8');
 box(23,6,22,'#eaf6ff',0,71,0,b0);box(21,24,5,'#eaf6ff',0,55,11,b0,.05,0,0);for(const s of[-1,1]){box(3.5,16,5,'#eaf6ff',s*11,60,-3,b0);box(1.6,17,1.6,'#7fd6ff',s*7,82,-6,b0,-.35,0,s*-.4,'#2a86b8');box(3,3,3,'#ffffff',s*10.5,90,-9,b0,0,0,0,'#7fd6ff')}eyesOf(K,b,'#7fd6ff');
 P.wings=[];for(const s of[-1,1]){const w=new G;w.position.set(s*4,48,10);b0.add(w);box(34,26,1.2,'#7fd6ff',s*18,10,2,w,0,0,s*.35,'#1f6f9a');box(6,6,1.6,'#12304a',s*22,14,1.6,w,0,0,Math.PI/4);box(24,20,1.2,'#b8a8ff',s*13,-13,3,w,0,0,s*-.35,'#4a3a9a');P.wings.push({g:w,s})}
 P.orbs=[0,1].map(i=>{const g=hand(K,b,i);g.position.y=-26;box(6,6,6,'#dff6ff',0,0,0,g,.6,.6,0,'#7fd6ff');return g})},
crimsonfang(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#2c2226');K.recolor(b0,'e3c983','#1c1417');for(const a of b.arms){K.recolor(a,b.v22Color,'#3a2c30');box(11,8,11,'#6a5a5e',0,-17,0,a)}
 box(27,22,19,'#342a2e',0,41,0,b0);box(3,18,2,'#a83a3e',-5,42,-10,b0,0,0,.25);box(3,18,2,'#a83a3e',3,42,-10,b0,0,0,.25);box(28,4,21,'#6a2226',0,30,0,b0);skirt(K,b,6,'#241b1e','#342a2e',15,20,11);
 for(let k=-3;k<=3;k++)box(8,10,9,k%2?'#6a5a5e':'#837378',k*6,55-Math.abs(k)*1.2,k?3:6,b0,.2,0,k*.12);box(20,30,3,'#4a3a3e',0,40,12,b0,.12,0,0);
 box(25,8,24,'#e6e1e4',0,71,0,b0);for(let k=-2;k<=2;k++)box(5,14,5,'#d5ced2',k*5,62,11,b0,.25,0,k*.1);for(const s of[-1,1]){box(4,12,5,'#e6e1e4',s*11,61,-3,b0);box(6,13,4,'#e6e1e4',s*8,80,0,b0,0,0,s*-.25);box(3,8,4.4,'#a83a3e',s*8,79,-.4,b0,0,0,s*-.25)}eyesOf(K,b,'#ff4b4b');
 P.tailF=new G;P.tailF.position.set(0,28,11);b0.add(P.tailF);box(7,7,20,'#d5ced2',0,-3,10,P.tailF,.35,0,0);box(8,8,14,'#e6e1e4',0,-8,25,P.tailF,.2,0,0);
 P.w=[0,1].map(i=>{const g=hand(K,b,i);for(const s of[-1,0,1])box(2.2,19,2.6,'#f3ede4',s*3.8,-11,-2,g,.3,0,s*.1);box(9,4,8,'#6a2226',0,-1,0,g);return g})},
longbolt(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#33553d');K.recolor(b0,'e3c983','#7a5a34');for(const a of b.arms){K.recolor(a,b.v22Color,'#33553d');box(9.5,9,9.5,'#7a5a34',0,-16,0,a)}
 box(25,22,18,'#3d6448',0,41,0,b0);box(5,28,2,'#7a5a34',0,42,-10,b0,0,0,.7);box(27,4,20,'#5a4026',0,30,0,b0);skirt(K,b,6,'#2b4833','#3d6448',16,19,11);box(26,30,3,'#2b4833',0,38,11.5,b0,.14,0,0);
 box(23,7,22,'#8a5a2c',0,71,0,b0);box(5,20,5,'#8a5a2c',4,58,13,b0,.3,0,-.15);box(24,4,8,'#2b4833',0,52,-6,b0);box(8,8,2,'#c9a24f',4.5,63,-12,b0);box(5,5,2.4,'#8fd694',4.5,63,-12.2,b0,0,0,0,'#2f8a3a');box(3,2.2,1.5,'#1b2128',-4.5,63,-11.4,b0);
 const q=box(8,24,8,'#7a5a34',-9,46,15,b0,0,0,.35);for(let k=0;k<3;k++)box(1.4,8,1.4,'#e8f5ea',-15+k*2.4,60,15,b0,0,0,.35);
 P.w=[hand(K,b,0),null];const g=P.w[0];g.position.y=-23;box(4,12,5,'#5a4026',0,0,0,g);for(const s of[-1,1]){box(3.5,4,24,'#c9a24f',0,2,s*14,g,s*.28,0,0);box(3,3.4,14,'#e0bd6a',0,8,s*29,g,s*.6,0,0)}P.string=box(.9,.9,66,'#e8f5ea',0,13,0,g);P.bolt=box(1.8,40,1.8,'#dfe8ec',0,-6,0,g,0,0,0,'#2f8a3a');box(4.5,7,2,'#8fd694',0,-20,0,P.bolt,0,0,0,'#2f8a3a')},
wheelgunner(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#e06a22');K.recolor(b0,'e3c983','#241a16');for(const a of b.arms){K.recolor(a,b.v22Color,'#e06a22');box(10,6,10,'#ffb347',0,-14,0,a)}
 box(25,18,18,'#e06a22',0,43,0,b0);box(8,18,2,'#241a16',0,43,-9.6,b0);box(26,4,19,'#241a16',0,32,0,b0);box(10,5,2,'#ffb347',0,32,-10,b0);for(const s of[-1,1])box(6,10,5,'#5a3520',s*13,24,-2,b0);
 box(24,7,23,'#3a1a12',0,71,0,b0);box(10,7,14,'#ff8f3a',5,76,2,b0,0,0,-.25);box(26,5,25,'#2a2320',0,68,0,b0);for(const s of[-1,1])box(8,6,3,'#ffb347',s*5.5,69,-12.5,b0,0,0,0,'#a8520a');eyesOf(K,b,'#5a2a12');box(22,6,17,'#ffb347',0,53,0,b0);
 P.wheels=[];P.w=[0,1].map(i=>{const g=hand(K,b,i);box(5,9,5,'#2a2c31',0,0,3,g);box(6,15,7,'#3a3f46',0,-8,0,g);const w=new G;w.position.set(0,-13,0);g.add(w);for(let k=0;k<5;k++){const a=k/5*TAU;box(2.6,16,2.6,k%2?'#6d737c':'#ffb347',Math.cos(a)*4.2,-7,Math.sin(a)*4.2,w,0,0,0,k%2?null:'#a8520a')}box(11,2.5,11,'#ff8f3a',0,-3,0,w);P.wheels.push(w);return g})},
stormplume(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#25456e');K.recolor(b0,'e3c983','#c9a24f');for(const a of b.arms){K.recolor(a,b.v22Color,'#25456e');for(let k=0;k<3;k++)box(3,13,1.6,k%2?'#d9efff':'#6fb7ff',(k-1)*3.4,-9,7,a,.35,0,(k-1)*.12)}
 box(25,22,18,'#25456e',0,41,0,b0);box(12,12,2,'#6fb7ff',0,43,-9.8,b0,0,0,Math.PI/4,'#2a6ab0');box(27,3.5,20,'#c9a24f',0,30,0,b0);skirt(K,b,7,'#1d3657','#2f5788',17,19,11);
 P.cape=[];for(let k=-2;k<=2;k++){const g=new G;g.position.set(k*5.5,54,10);b0.add(g);box(6.5,34-Math.abs(k)*4,1.8,k%2?'#d9efff':'#6fb7ff',0,-16+Math.abs(k)*2,3,g,-.2,0,k*.1);P.cape.push(g)}
 box(23,6,22,'#22314a',0,71,0,b0);for(let k=-2;k<=2;k++)box(4,16-Math.abs(k)*3,2,k%2?'#d9efff':'#6fb7ff',k*4.6,80-Math.abs(k)*2,-3,b0,-.25,0,k*-.26,'#1f4f80');box(24,3,23,'#c9a24f',0,69,0,b0);eyesOf(K,b,'#9fd0ff');
 P.w=[hand(K,b,0),null];const g=P.w[0];box(3.5,10,4,'#c9a24f',0,0,0,g);for(const s of[-1,1]){box(3,4,20,'#6fb7ff',0,1,s*12,g,s*.35,0,0,'#1f4f80');box(2.4,8,14,'#d9efff',0,8,s*25,g,s*.7,0,0)}P.string=box(.9,.9,54,'#ffe27a',0,12,0,g,0,0,0,'#c99a10');P.bolt=box(1.6,30,1.6,'#ffe27a',0,-4,0,g,0,0,0,'#c99a10')},
mountaincannon(b,K,P){const{box,G}=K,b0=b.body;K.recolor(b0,'776089','#6b4a2e');K.recolor(b0,'e3c983','#4a321e');for(const a of b.arms){K.recolor(a,b.v22Color,'#cf9a74');box(11,9,11,'#6b4a2e',0,-16,0,a)}
 box(31,25,24,'#6b4a2e',0,41,0,b0);box(20,30,2,'#a9825a',0,35,-12.6,b0);box(33,5,25,'#3a2a1c',0,30,0,b0);box(8,6,2,'#c9a24f',0,30,-13.6,b0);
 box(25,8,24,'#3b3f45',0,72,0,b0);box(27,3,26,'#c9a24f',0,68,0,b0);box(22,14,6,'#8a4a22',0,54,-10,b0);box(16,10,5,'#7a401c',0,45,-12,b0);box(5,4,5.6,'#c9a24f',0,42,-12.4,b0);eyesOf(K,b,'#3a2410');
 const g=new G;g.position.set(17,63,2);b0.add(g);P.cannon=g;box(15,15,46,'#4a4f56',0,0,-6,g);box(18,18,6,'#6d747d',0,0,-30,g);box(17,17,5,'#c9a24f',0,0,-14,g);box(17,17,5,'#c9a24f',0,0,8,g);box(9,9,2,'#1a1c20',0,0,-33.2,g);P.muzzle=box(8,8,1.6,'#ff9a3a',0,0,-33.6,g,0,0,0,'#ff7a1a');box(4,8,4,'#3a2a1c',0,-9,-6,g);for(const s of[-1,1])box(6,6,6,'#3b3f45',s*9,25,-12,b0)}
};

// 各风格的待机姿势
const IDLE={dual:{ra:.5,la:.5,rz:.2,lz:-.2,wr:.95,wl:.95},claw:{ra:.6,la:.6,rz:.28,lz:-.28,wr:.35,wl:.35},single:{ra:.5,la:.35,rz:.15,lz:-.15,wr:1.5,wl:.2},caster:{ra:.55,la:.55,rz:.18,lz:-.18,wr:-.4,wl:-.4},bow:{ra:.7,la:.95,rz:-.1,lz:.05,wr:0,wl:.1},guns:{ra:.75,la:.75,rz:.1,lz:-.1,wr:.65,wl:.65},cannon:{ra:1.75,la:1.2,rz:.12,lz:.45,wr:0,wl:0}};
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
 shoot(p,q,st){const r=bell(Math.min(1,q/.5));if(st==='guns'){p.ra=1.55+.35*r;p.la=1.3;p.wr=p.wl=0;p.lean=.08*r}else if(st==='bow'){p.la=1.55;p.ra=1.5-.8*eo(q/.25);p.rz=-.35+.6*eo(q/.25);p.wl=0;p.loose=1;p.lean=.06*r}else{p.lean=.1*r;p.dz=4*r;p.fire=1-q}},
 barrage(p,q,st,T){const k=Math.sin(T*42);p.ra=1.5+.12*k;p.la=1.5-.12*k;p.rz=.12;p.lz=-.12;p.wr=p.wl=0;p.lean=.07;p.dz=1.6*Math.abs(k);p.wheel=3},
 leap(p,q){p.dy=30*bell(q);p.lean=-.3*bell(q);p.ra=.9;p.la=1.2;p.cape=1.2*bell(q)},
 mortar(p,q){const u=q<.35?eo(q/.35):1-eo((q-.6)/.4);p.tilt=.75*u;const k=q>.35?bell((q-.35)/.4):0;p.dz=5*k;p.dy=-3*k;p.lean=.12*k;p.fire=q>.33?1-c01((q-.33)/.35):0},
 recoil(p,q){p.dy=22*bell(q);p.lean=.35*bell(q);p.dz=4*bell(q);p.fire=1-c01(q/.4);p.ra=2;p.la=1.6}
};
// 普攻动作：k<1 前摇，1～2 后摇
function strikePose(p,st,k,flip){const w=k<1?eo(k):0,r=k>=1?eo(k-1):0,b=k>=1?bell(k-1):0;
 if(st==='dual'||st==='claw'){const m=flip?'la':'ra',z=flip?'lz':'rz',s=flip?-1:1;if(k<1){p[m]=.6+1.9*w;p[z]=s*(.25+.35*w);p.yaw=s*.3*w;p.lean=.05*w}else{p[m]=2.5-1.9*r;p[z]=s*(.6-.75*r);p.yaw=s*(.3-.75*b);p.lean=.05-.25*b;p.dz=-6*b}p.wr=p.wl=.35}
 else if(st==='single'){if(k<1){p.ra=.5+2.2*w;p.wr=1.5-1*w;p.lean=.06*w}else{p.ra=2.7-2*r;p.wr=.5;p.lean=.06-.3*b;p.dz=-6*b}}
 else if(st==='caster'){if(k<1){p.ra=.55+.3*w;p.rz=.18+.3*w}else{p.ra=.85+.8*b;p.rz=.48-.4*b;p.lean=-.1*b;p.wr=.6*b}}
 else if(st==='bow'){p.la=1.55;p.wl=0;p.yaw=.25;if(k<1){p.ra=1.5;p.rz=-.35+.25*w;p.draw=w}else{p.ra=1.5-.5*r;p.rz=-.1+.35*b;p.loose=1;p.lean=.05*b}}
 else if(st==='guns'){const m=flip?'la':'ra',n=flip?'la':'ra';p.ra=p.la=1.45;p.wr=p.wl=.05;if(k>=1)p[n]=1.45+.35*b;p.lean=.04*b;p.wheel=1.5}
 else if(st==='cannon'){if(k<1){p.tilt=-.05*w;p.dy=-2*w}else{p.dz=6*b;p.lean=.13*b;p.dy=-2*b;p.fire=1-r}}}
function apply(b,U,I){const H=U.hero,A=b.arms||[],body=b.body;if(!body||!A[1])return;
 if(!b.v22P){const K=window.HeroPoseV20.kit(b);if(!K)return;const P=b.v22P={glow:K.glow};b.v22Color=(GAME_CONFIG.heroes[H].color||'').slice(1).toLowerCase();BUILD[H](b,K,P);if(b.weapon)b.weapon.visible=false}
 const P=b.v22P,st=STYLE[H],S=U.v22State||{},an=S.anim,T=an?I-an.at:99,fy=body.rotation.y,br=Math.sin(I*2.2),W=P.w||[];
 if(b.weapon)b.weapon.visible=false;
 const p={rz:0,lz:0,wr:0,wl:0,lean:0,yaw:0,dy:0,dz:0,tail:0,cape:0,wheel:0,draw:0,tilt:0,fire:0,...IDLE[st]};p.ra+=.04*br;p.la-=.04*br;
 if(S.burrow||S.coffin||S.swarm){if(b.root)b.root.visible=false;return}
 const tl=U.attackTimeline,at=tl&&tl.started!=null?I-tl.started:-1,aw=Math.max(.05,tl?.windup||.22),ar=Math.max(.12,tl?.recovery||.18);
 if(S.barrage)ACT.barrage(p,.5,st,I);
 else if(an&&T<an.dur&&ACT[an.kind])ACT[an.kind](p,T/an.dur,st,I);
 else if(U.castWindup>0&&U.pendingCast&&(st==='bow'||st==='cannon')){p.la=1.55;p.wl=0;p.yaw=st==='bow'?.25:0;if(st==='bow'){p.ra=1.5;p.rz=-.3;p.draw=1}else p.tilt=U.pendingCast.i===2?0:.6}
 else if(U.castWindup>0&&U.pendingCast){p.ra=1.9;p.rz=.3;p.lean=.06}
 else if(at>=0&&at<aw+ar){if(P.key!==tl.started){P.key=tl.started;P.flip=!P.flip}strikePose(p,st,at<aw?at/aw:1+(at-aw)/ar,P.flip)}
 body.rotation.x=p.lean;body.rotation.z=0;body.rotation.y=fy+p.yaw;body.position.set(0,body.position.y+.7*br+p.dy,p.dz);
 A[1].rotation.set(p.ra,0,p.rz);A[0].rotation.set(p.la,0,p.lz);
 if(W[1])W[1].rotation.set(p.wr,0,0);if(W[0])W[0].rotation.set(p.wl,0,0);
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
 if(P.wheels){P.spin=(P.spin||0)+(p.wheel||(S.blaze?1:.08))*.35;P.wheels.forEach((g,i)=>g.rotation.y=P.spin*(i?1:-1))}
 if(P.string){const d=p.draw*13;P.string.position.y=13+d;if(P.bolt){P.bolt.visible=!p.loose;P.bolt.position.y=-6+d}}
 if(P.cannon){P.cannon.rotation.x=p.tilt;P.cannon.position.z=2+p.dz;P.muzzle.scale.setScalar(.4+1.9*p.fire)}
 const hot=H==='nightveil'?(S.threadUntil>I?S.threads/3:0)+(S.r?.6:0):H==='wheelgunner'?(S.heatUntil>I?S.heat/8:0)+(S.barrage?1:0):H==='crimsonfang'?(S.moon?1.2:S.scent?.6:0):H==='longbolt'?(S.tuned?1.2:0):H==='stormplume'?(S.split?1:0)+(S.count||0)*.25:H==='mountaincannon'?p.fire:H==='crimsonbell'?(S.ring?1.4:S.strike>I?.8:0):.4;
 for(const g of P.glow)g.emissiveIntensity=.45+hot+.1*Math.sin(I*4)}
window.HeroesV22Models={has:id=>!!BUILD[id],apply};

// ═════════ 弹道 ═════════
const lw=(v,s)=>Math.max(v/s,v*.6);
function streak(ctx,len,c,w,s){const g=ctx.createLinearGradient?.(-len,0,0,0);if(g){g.addColorStop(0,c+'00');g.addColorStop(1,c)}ctx.strokeStyle=g||c;ctx.lineWidth=lw(w,s);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(0,0);ctx.stroke()}
const poly=(ctx,pts,fill,stroke,w=1.5)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
const moth=(ctx,x,y,r,t,a=1)=>{const f=.35+.65*Math.abs(Math.sin(t));ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);for(const s of[-1,1]){ctx.beginPath();ctx.ellipse(s*r*.5*f,-r*.15,r*.6*f,r*.55,s*.5,0,TAU);ctx.fillStyle='#8fdcff';ctx.fill();ctx.beginPath();ctx.ellipse(s*r*.35*f,r*.4,r*.38*f,r*.34,s*-.4,0,TAU);ctx.fillStyle='#b8a8ff';ctx.fill()}ctx.fillStyle='#12304a';ctx.fillRect(-r*.08,-r*.4,r*.16,r*.85);ctx.restore()};
const SHOT={
 dart(ctx,p,s){streak(ctx,70,'#9b7bff',6,s);ctx.rotate((p.distance||0)/40);for(let k=0;k<3;k++){ctx.rotate(TAU/3);poly(ctx,[[20,0],[3,-6],[3,6]],'#efe9ff','#6f55c9')}},
 knife(ctx,p,s){streak(ctx,46,'#ffb59a',4,s);poly(ctx,[[24,0],[2,-7],[-8,-6],[-8,6],[2,7]],'#e6ecf1','#5a2a1c');ctx.fillStyle='#3a2a22';ctx.fillRect(-20,-2.5,12,5)},
 hook(ctx,p,s){ctx.strokeStyle='#c3cad1';ctx.lineWidth=lw(6,s);ctx.beginPath();ctx.arc(2,-8,12,-.4,2.4);ctx.stroke();poly(ctx,[[18,-14],[8,-18],[14,-4]],'#eef3f7','#5a5f66')},
 wing(ctx,p,s){streak(ctx,60,'#7fd6ff',7,s);ctx.rotate(-Math.PI/2);moth(ctx,0,0,30,(p.distance||0)/28)},
 pierce(ctx,p,s){streak(ctx,130,'#8fd694',12,s);poly(ctx,[[46,0],[10,-9],[16,0],[10,9]],'#f1fff2','#2f8a3a',2);ctx.strokeStyle='#e8f5ea';ctx.lineWidth=lw(4,s);ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(16,0);ctx.stroke()},
 net(ctx,p,s){streak(ctx,40,'#8fd694',4,s);ctx.strokeStyle='#d8f5da';ctx.lineWidth=lw(2.4,s);for(const r of[11,22]){ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()}for(let k=0;k<4;k++){const a=k*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a)*24,Math.sin(a)*24);ctx.lineTo(-Math.cos(a)*24,-Math.sin(a)*24);ctx.stroke()}},
 snipe(ctx,p,s){streak(ctx,260,'#8fd694',22,s);streak(ctx,180,'#ffffff',8,s);poly(ctx,[[66,0],[8,-15],[18,0],[8,15]],'#ffffff','#2f8a3a',3)},
 skip(ctx,p,s){streak(ctx,64,'#ff8f3a',9,s);ctx.fillStyle='#fff1d0';ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();ctx.strokeStyle='#ff8f3a';ctx.lineWidth=lw(3,s);ctx.stroke()},
 feather(ctx,p,s){streak(ctx,44,'#6fb7ff',4,s);poly(ctx,[[20,0],[0,-6],[-16,-3],[-10,0],[-16,3],[0,6]],'#e6f5ff','#2a6ab0')},
 spark(ctx,p,s){streak(ctx,90,'#6fb7ff',12,s);ctx.strokeStyle='#ffe27a';ctx.lineWidth=lw(4,s);ctx.beginPath();ctx.moveTo(-34,0);for(let k=0;k<6;k++)ctx.lineTo(-26+k*12,(k%2?-1:1)*(6+4*Math.sin((p.distance||0)/9+k)));ctx.stroke();poly(ctx,[[40,0],[14,-10],[14,10]],'#fff7d0','#c99a10')},
 // 普攻
 aLong(ctx,p,s){streak(ctx,52,'#8fd694',5,s);poly(ctx,[[24,0],[6,-5],[6,5]],'#f1fff2','#2f8a3a')},aWheel(ctx,p,s){streak(ctx,36,'#ffb347',5,s);ctx.fillStyle='#fff1d0';ctx.beginPath();ctx.arc(0,0,4.5,0,TAU);ctx.fill()},
 aMount(ctx,p,s){streak(ctx,34,'#ff9a3a',9,s);ctx.fillStyle='#3b3f45';ctx.beginPath();ctx.arc(0,0,11,0,TAU);ctx.fill();ctx.strokeStyle='#ffb35a';ctx.lineWidth=lw(3,s);ctx.stroke()},aMoth(ctx,p,s){streak(ctx,34,'#7fd6ff',4,s);ctx.rotate(-Math.PI/2);moth(ctx,0,0,15,(p.distance||0)/22)}};
const BASIC={longbolt:'aLong',wheelgunner:'aWheel',stormplume:'feather',mountaincannon:'aMount',phantommoth:'aMoth'};
const prev=window.drawCombatProjectile;
window.drawCombatProjectile=function(ctx,p,scale=1){const src=p.visualSource||p.source,kind=p.v22||(p.basic?BASIC[src?.hero]:null);if(!kind||!SHOT[kind])return prev?.(ctx,p,scale);if(p.life<=0)return;ctx.save();
 if(kind==='hook'&&src){ctx.strokeStyle='#8a9099';ctx.lineWidth=lw(5,scale);ctx.setLineDash?.([10,6]);ctx.beginPath();ctx.moveTo(src.x,src.y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.setLineDash?.([])}
 ctx.translate(p.x,p.y);ctx.rotate(p.target?Math.atan2(p.target.y-p.y,p.target.x-p.x):Math.atan2(p.dy||0,p.dx||1));SHOT[kind](ctx,p,scale);ctx.restore()};

// ═════════ 地面特效 ═════════
window.createHeroesV22Fx=function(m,env,DEF){
 const now=env.time,units=env.units,alive=t=>t&&t.hp>0&&!(t.death>0);
 const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
 const circle=(ctx,x,y,r,fill,stroke,w=3)=>{ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,TAU);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
 const zig=(ctx,x,y,x1,y1,n,amp,seed)=>{ctx.beginPath();ctx.moveTo(x,y);const dx=x1-x,dy=y1-y,l=Math.hypot(dx,dy)||1;for(let k=1;k<n;k++){const j=Math.sin(seed*7.3+k*2.9)*amp;ctx.lineTo(x+dx*k/n-dy/l*j,y+dy*k/n+dx/l*j)}ctx.lineTo(x1,y1);ctx.stroke()};
 const bellAt=(ctx,x,y,r,t)=>{ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*5)*.18);poly(ctx,[[-r*.35,-r],[r*.35,-r],[r*.75,r*.55],[-r*.75,r*.55]],'#f0c04c','#7a5410',2);ctx.fillStyle='#d9a23a';ctx.fillRect(-r*.9,r*.5,r*1.8,r*.25);circle(ctx,0,r*.95,r*.2,'#c7304c');ctx.restore()};
 const lob=(z,T,at,h=150)=>{const k=c01((T-z.start)/Math.max(.05,at-z.start));return{x:mix(z.x0,z.x,k),y:mix(z.y0,z.y,k)-h*bell(k),k}};
 const FX={
  trail(ctx,f,k,c){const g=ctx.createLinearGradient?.(0,0,f.len,0);if(g){g.addColorStop(0,rgba(c,0));g.addColorStop(1,rgba(c,.75))}ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;ctx.fillStyle=g||c;const w=(f.big?46:26)*(1-k*.6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(f.len,-w);ctx.lineTo(f.len+20,0);ctx.lineTo(f.len,w);ctx.closePath();ctx.fill()},
  cut(ctx,f,k,c){ctx.translate(f.x,f.y);ctx.rotate(f.a+.6);ctx.globalAlpha=1-k;for(const[w,col]of[[f.big?16:11,c],[f.big?6:4,'#ffffff']]){ctx.strokeStyle=col;ctx.lineWidth=w*(1-k);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-f.r*(.4+.6*eo(k*3)),-6);ctx.quadraticCurveTo(0,14,f.r*(.4+.6*eo(k*3)),-6);ctx.stroke()}},
  claw(ctx,f,k,c){ctx.translate(f.x,f.y);ctx.rotate(f.a+.8);ctx.globalAlpha=1-k;ctx.lineCap='round';for(let j=-1;j<=1;j++){ctx.strokeStyle=j?c:'#ffe1d6';ctx.lineWidth=(f.big?9:6)*(1-k);ctx.beginPath();ctx.moveTo(-f.r*eo(k*3),j*14-8);ctx.quadraticCurveTo(0,j*14+10,f.r*eo(k*3),j*14-4);ctx.stroke()}},
  ring(ctx,f,k,c){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*(.55+.45*eo(k*2)),rgba(c,.16*(1-k)),rgba(c,.95),(f.big?9:5)*(1-k)+1)},
  puff(ctx,f,k,c){ctx.globalAlpha=(1-k)*.8;for(let j=0;j<7;j++){const a=j*TAU/7;circle(ctx,f.x+Math.cos(a)*f.r*k,f.y+Math.sin(a)*f.r*k*.7,16*(1-k*.4),rgba(c,.45))}},
  mark(ctx,f,k,c){ctx.globalAlpha=.4+.6*k;circle(ctx,f.x,f.y,f.r*(1.5-.5*k),rgba(c,.12),rgba(c,.95),4)},
  sand(ctx,f,k){ctx.globalAlpha=(1-k)*.85;for(let j=0;j<14;j++){const a=j*TAU/14+j,r=f.r*(.3+.7*eo(k*1.6))*(.7+.3*Math.sin(j*3));circle(ctx,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.8-(f.big?46:22)*bell(k),(f.big?17:11)*(1-k*.5),j%3?'rgba(224,176,90,.75)':'rgba(140,96,40,.8)')}},
  moths(ctx,f,k){ctx.globalAlpha=1-k;const n=f.big?18:9;for(let j=0;j<n;j++){const a=j*TAU/n+j*.4,r=f.r*(.2+.8*eo(k*1.5));moth(ctx,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r-18*k,f.big?17:12,k*22+j)}},
  web(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.translate(f.x,f.y);ctx.strokeStyle='#e8fbff';ctx.lineWidth=2.4;const R=f.r*(1.15-.3*eo(k*2));for(let j=0;j<8;j++){const a=j*TAU/8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R);ctx.stroke()}for(const q of[.35,.65,1]){ctx.beginPath();for(let j=0;j<=8;j++){const a=j*TAU/8;ctx[j?'lineTo':'moveTo'](Math.cos(a)*R*q,Math.sin(a)*R*q)}ctx.strokeStyle=rgba(c,.95);ctx.stroke()}},
  boom(ctx,f,k){ctx.globalAlpha=1-k;circle(ctx,f.x,f.y,f.r*eo(k*1.8),`rgba(255,140,50,${.5*(1-k)})`,'rgba(255,214,140,.95)',(f.big?9:5)*(1-k)+1);for(let j=0;j<9;j++){const a=j*TAU/9+.4*j,r=f.r*.8*eo(k*1.4);circle(ctx,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r-14*bell(k),(f.big?14:9)*(1-k),j%2?'#ffb35a':'#6a5038')}},
  burst(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.translate(f.x,f.y);ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=7*(1-k);for(let j=0;j<10;j++){const a=j*TAU/10;ctx.beginPath();ctx.moveTo(Math.cos(a)*f.r*k,Math.sin(a)*f.r*k);ctx.lineTo(Math.cos(a)*f.r*(.5+k),Math.sin(a)*f.r*(.5+k));ctx.stroke()}},
  line(ctx,f,k,c){ctx.globalAlpha=1-k;ctx.strokeStyle='#ffe0a8';ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x1,f.y1);ctx.stroke()},
  bolt(ctx,f,k){ctx.globalAlpha=1-k;ctx.strokeStyle='#ffe27a';ctx.lineWidth=5*(1-k)+1;zig(ctx,f.x,f.y,f.x1,f.y1,7,16,f.start);ctx.strokeStyle='#ffffff';ctx.lineWidth=1.8;zig(ctx,f.x,f.y,f.x1,f.y1,7,16,f.start)},
  strike(ctx,f,k){ctx.globalAlpha=1-k;ctx.strokeStyle='#ffe27a';ctx.lineWidth=9*(1-k)+1;zig(ctx,f.x+26,f.y-230,f.x,f.y,8,24,f.start);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;zig(ctx,f.x+26,f.y-230,f.x,f.y,8,24,f.start);circle(ctx,f.x,f.y,44*eo(k*2),'rgba(255,226,122,.25)','rgba(111,183,255,.9)',3)},
  chain(ctx,f,k,c,u){ctx.globalAlpha=1-k;ctx.strokeStyle='#8a9099';ctx.lineWidth=5;ctx.setLineDash?.([10,6]);ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(f.x,f.y);ctx.stroke()},
  arc(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.globalAlpha=1-k;const half=f.cone/2,a0=f.a-half,sw=f.cone*eo(k*2.4);ctx.beginPath();ctx.arc(0,0,f.r,a0,a0+sw);ctx.arc(0,0,f.r*.45,a0+sw,a0,true);ctx.closePath();const g=ctx.createRadialGradient?.(0,0,f.r*.4,0,0,f.r);if(g){g.addColorStop(0,rgba(c,0));g.addColorStop(1,rgba(c,.7))}ctx.fillStyle=g||rgba(c,.5);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.arc(0,0,f.r,a0,a0+sw);ctx.stroke()},
  flash(ctx,f,k,c,u){ctx.translate(u.x+Math.cos(f.a)*34,u.y+Math.sin(f.a)*34);ctx.globalAlpha=1-k;circle(ctx,0,0,30*(1-k),rgba(c,.6),'#ffffff',3)},
  fan(ctx,f,k,c,u){ctx.translate(u.x,u.y);ctx.rotate(f.a);ctx.globalAlpha=1-k;if(f.big){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,f.r*eo(k*2.4),-f.cone/2,f.cone/2);ctx.closePath();ctx.fillStyle='rgba(255,160,70,.55)';ctx.fill()}ctx.lineCap='round';for(let j=0;j<(f.big?11:5);j++){const a=(Math.sin((f.seed||0)*5.1+j*2.7))*f.cone/2,r0=f.r*(.15+.7*c01(k*1.2)),r1=r0+f.r*.22;ctx.strokeStyle=j%2?'#fff1d0':'#ff8f3a';ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke()}}
 };
 const ZONE={
  veil(ctx,z,T,c){const k=eo((T-z.start)/.3),f=Math.min(1,(z.until-T)/.4);ctx.globalAlpha=.9*f;const g=ctx.createRadialGradient?.(z.x,z.y,0,z.x,z.y,z.r*k);if(g){g.addColorStop(0,'rgba(38,26,72,.62)');g.addColorStop(.8,'rgba(58,40,110,.45)');g.addColorStop(1,'rgba(155,123,255,.12)')}circle(ctx,z.x,z.y,z.r*k,g||'rgba(38,26,72,.5)','rgba(155,123,255,.75)',3);ctx.strokeStyle='rgba(185,162,255,.45)';ctx.lineWidth=3;for(let j=0;j<5;j++){const a=T*.5+j*TAU/5;ctx.beginPath();ctx.arc(z.x+Math.cos(a)*z.r*.45*k,z.y+Math.sin(a)*z.r*.45*k,z.r*.3*k,a,a+2.4);ctx.stroke()}},
  bell(ctx,z,T,c){if(!z.landed){const q=lob(z,T,z.at,110);circle(ctx,z.x,z.y,z.r,rgba(c,.1),rgba(c,.75),3);circle(ctx,z.x,z.y,z.r*q.k,rgba(c,.14));bellAt(ctx,q.x,q.y,15,T*4);return}const f=Math.min(1,(z.until-T)/.5);ctx.globalAlpha=f;circle(ctx,z.x,z.y,26+4*Math.sin(T*4),rgba(c,.18),rgba(c,.7),2);bellAt(ctx,z.x,z.y-24-4*Math.sin(T*3),17,T)},
  cocoon(ctx,z,T,c){const k=c01((T-z.start)/(z.at-z.start));circle(ctx,z.x,z.y,z.r,rgba(c,.1+.12*k),rgba(c,.9),3);ctx.strokeStyle='rgba(232,251,255,.7)';ctx.lineWidth=2;for(let j=0;j<8;j++){const a=j*TAU/8+T;ctx.beginPath();ctx.moveTo(z.x+Math.cos(a)*z.r,z.y+Math.sin(a)*z.r);ctx.lineTo(z.x+Math.cos(a)*z.r*(1-k),z.y+Math.sin(a)*z.r*(1-k));ctx.stroke()}},
  shell(ctx,z,T){const k=c01((T-z.start)/(z.at-z.start)),q=lob(z,T,z.at,z.big?330:220);ctx.globalAlpha=.45+.5*k;circle(ctx,z.x,z.y,z.r,'rgba(255,140,50,.1)','rgba(255,179,90,.9)',3);circle(ctx,z.x,z.y,z.r*k,'rgba(255,140,50,.2)');ctx.globalAlpha=1;circle(ctx,q.x,q.y,z.big?16:12,'#3b3f45','#ffb35a',3)},
  mine(ctx,z,T,c,mine){const q=lob(z,T,Math.min(z.armed,z.start+.35),70),on=T>=z.armed;circle(ctx,q.x,q.y,12,'#3b3f45',on?'#ff7a3a':'#8a6a48',3);if(on&&Math.sin(T*7+z.id)>.2)circle(ctx,q.x,q.y,4,'#ff5a2a');if(mine&&on){ctx.globalAlpha=.35;circle(ctx,z.x,z.y,GAME_CONFIG.heroParams.mountaincannon.W.trigger,null,'#ffb35a',1.5)}},
  trap(ctx,z,T,c){const on=T>=z.armed;ctx.globalAlpha=on?.9:.5;ctx.strokeStyle=on?'#d8f5da':'#7a9a7e';ctx.lineWidth=2.5;for(let j=0;j<3;j++){const a=j*Math.PI/3+.3;ctx.beginPath();ctx.moveTo(z.x+Math.cos(a)*z.r*.8,z.y+Math.sin(a)*z.r*.8);ctx.lineTo(z.x-Math.cos(a)*z.r*.8,z.y-Math.sin(a)*z.r*.8);ctx.stroke()}circle(ctx,z.x,z.y,z.r*.8,on?rgba(c,.12):null,rgba(c,.8),2)},
  bird(ctx,z,T){ctx.translate(z.x,z.y);circle(ctx,0,0,z.r,'rgba(111,183,255,.12)','rgba(111,183,255,.7)',3);ctx.rotate(z.a);const f=Math.sin(T*9)*.35;for(const s of[-1,1]){ctx.save();ctx.scale(1,s*(1+f*.35));poly(ctx,[[46,0],[10,-26],[-26,-150],[-46,-96],[-30,-62],[-58,-48],[-34,-14]],'rgba(159,208,255,.92)','#ffe27a',3);ctx.restore()}poly(ctx,[[96,0],[52,-16],[-30,-20],[-96,-26],[-74,0],[-96,26],[-30,20],[52,16]],'#e6f5ff','#2a6ab0',3);poly(ctx,[[112,0],[90,-7],[90,7]],'#ffe27a');ctx.rotate(-z.a);ctx.strokeStyle='#ffe27a';ctx.lineWidth=3;for(let j=0;j<3;j++){const a=T*3+j*2.1;zig(ctx,0,0,Math.cos(a)*z.r*.9,Math.sin(a)*z.r*.9,5,14,Math.floor(T*14)+j)}}
 };
 return function draw(ctx,viewer){const T=now();for(const u of units()){const s=u.v22State;if(!s)continue;const id=DEF[u.hero]?u.hero:u.chainState?.borrow?.hero,c=(DEF[id]||DEF[u.hero])?.color||'#ffffff',ally=!viewer||u.team===viewer.team,seen=ally||env.visibleTo?.(viewer,u)!==false,near=p=>ally||Math.hypot(p.x-viewer.x,p.y-viewer.y)<1100;
  s.fx=s.fx.filter(f=>T-f.start<f.life);
  for(const z of s.zones){if(!near(z)||(z.kind==='mine'||z.kind==='trap')&&!ally&&Math.hypot(z.x-viewer.x,z.y-viewer.y)>420)continue;ctx.save();ZONE[z.kind]?.(ctx,z,T,c,ally);ctx.restore()}
  if(seen)for(const f of s.fx){if(!FX[f.kind])continue;ctx.save();FX[f.kind](ctx,f,(T-f.start)/f.life,c,u);ctx.restore()}
  if(!alive(u))continue;
  // 潜沙：地面上的沙丘（敌人也看得到位置）；化蝶：蝶群围着本体
  if((s.burrow||s.coffin)&&near(u)){ctx.save();for(let j=0;j<9;j++){const a=T*4+j*TAU/9;circle(ctx,u.x+Math.cos(a)*(20+j*2),u.y+Math.sin(a)*(14+j),13+4*Math.sin(T*9+j),j%2?'rgba(224,176,90,.85)':'rgba(140,96,40,.85)')}if(s.burrow){ctx.globalAlpha=.5;circle(ctx,u.x,u.y,GAME_CONFIG.heroParams.sandstinger.W.radius,null,'#e0b05a',2.5)}ctx.restore()}
  if(s.swarm&&near(u)){const p=GAME_CONFIG.heroParams.phantommoth.R,k=c01((T-s.swarm.start)/p.duration);ctx.save();circle(ctx,u.x,u.y,p.radius,'rgba(127,214,255,.13)','rgba(127,214,255,.7)',3);ctx.globalAlpha=.6;circle(ctx,u.x,u.y,p.burst_radius*k,null,'#b8a8ff',2.5);ctx.globalAlpha=1;for(let j=0;j<22;j++){const a=T*(2+j%3)+j*1.7,r=30+(j*37%p.radius)*.85;moth(ctx,u.x+Math.cos(a)*r,u.y+Math.sin(a)*r*.85,14,T*16+j)}ctx.restore()}
  if(!seen)continue;ctx.save();
  if(s.phantom&&s.phantom.until>T){ctx.globalAlpha=.55+.2*Math.sin(T*6);for(let j=0;j<6;j++){const a=T*2+j*TAU/6;moth(ctx,s.phantom.x+Math.cos(a)*24,s.phantom.y+Math.sin(a)*18-20,13,T*12+j)}circle(ctx,s.phantom.x,s.phantom.y,30,'rgba(127,214,255,.2)','#7fd6ff',2);ctx.globalAlpha=1}
  if(s.mark&&s.mark.until>T&&alive(s.mark.t)&&ally){const t=s.mark.t,k=(s.mark.until-T)/(s.mark.until-s.mark.start);ctx.strokeStyle='#b9a2ff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(t.x,t.y,(t.radius||22)+14,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.globalAlpha=.4;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(t.x,t.y);ctx.stroke();ctx.globalAlpha=1}
  if(s.threadUntil>T&&s.threads)for(let j=0;j<s.threads;j++){const a=T*3+j*TAU/s.threads;ctx.strokeStyle='#b9a2ff';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(u.x+Math.cos(a)*6,u.y+Math.sin(a)*6,34,a,a+1.3);ctx.stroke()}
  if(s.barrage){const p=GAME_CONFIG.heroParams.wheelgunner.R;ctx.translate(u.x,u.y);ctx.rotate(s.barrage.a);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,p.range,-p.cone/2,p.cone/2);ctx.closePath();ctx.fillStyle='rgba(255,143,58,.1)';ctx.fill();ctx.strokeStyle='rgba(255,179,71,.6)';ctx.lineWidth=2;ctx.stroke()}
  if(s.moon||s.scent){ctx.globalAlpha=.5+.2*Math.sin(T*7);circle(ctx,u.x,u.y,s.moon?52:42,s.moon?'rgba(255,75,75,.18)':null,'#ff4b4b',s.moon?4:2.5)}
  if(s.split){for(let j=0;j<4;j++){const a=T*2.5+j*TAU/4;ctx.save();ctx.translate(u.x+Math.cos(a)*40,u.y+Math.sin(a)*32);ctx.rotate(a+1.6);SHOT.feather(ctx,{},1);ctx.restore()}}
  ctx.restore()}
  // 目标身上的层数：蝎毒、蝶粉
  for(const t of units()){if(!alive(t)||!(t.sandPoison||t.mothDust)||viewer&&t.team!==viewer.team&&env.visibleTo?.(viewer,t)===false)continue;let n=0;for(const k in t.sandPoison||{})if(t.sandPoison[k].until>T)n=Math.max(n,t.sandPoison[k].n);const y=t.y-(t.radius||22)-50;ctx.save();for(let j=0;j<n;j++)poly(ctx,[[t.x-(n-1)*7+j*14,y-7],[t.x-(n-1)*7+j*14+5,y+2],[t.x-(n-1)*7+j*14,y+6],[t.x-(n-1)*7+j*14-5,y+2]],'#b8e04a','#4a5a10');for(const k in t.mothDust||{})if(t.mothDust[k]>T){for(let j=0;j<5;j++){const a=T*2+j*TAU/5;circle(ctx,t.x+Math.cos(a)*26,t.y+Math.sin(a)*20-14,3,'#bfeaff')}break}ctx.restore()}}};
})();
