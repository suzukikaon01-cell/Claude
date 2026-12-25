// Original enamel miniatures. An optional user-supplied PNG atlas takes precedence.
// Names and PC ids are read from the same runtime tables as the shop.
(()=>{
const shapes={
 blade:'M16 51L44 8L58 4L54 23L21 51Z M7 34L30 46L33 58L24 50L6 42Z M6 54L15 42L21 48L12 59Z',
 axe:'M8 55L39 12L44 19L16 60Z M14 20Q35 24 41 4Q59 7 60 26Q54 40 38 47L42 32Q33 23 14 28Z',
 spear:'M7 56L37 19L43 25L12 60Z M24 20L43 9L59 4L54 23L43 36L40 23Z M16 29L39 43L32 45L15 35Z',
 staff:'M12 59L30 20L37 24L20 60Z M19 17L29 6L23 23L40 28L51 12L46 34L30 39Z M27 17L42 4L46 18L36 25Z',
 bow:'M6 12Q43 5 56 53L46 43L29 25L11 19Z M7 48L48 12L56 12L54 21L12 55Z M7 17L50 52L48 52L6 19Z',
 book:'M7 16L41 5L56 44L20 58L10 50Z M12 19L39 10L51 40L21 51Z M17 22L36 16L42 36L24 43Z',
 shield:'M6 11L32 4L58 11L53 39L32 60L11 40Z M14 18L32 12L50 18L45 36L32 49L19 36Z M32 13L42 27L32 45L22 27Z',
 boot:'M26 6L53 6L45 28L48 52L7 57L5 48L24 35Z M21 13L52 18L49 24L20 19Z M7 45L28 37L44 39L42 47L14 53Z',
 helm:'M7 39L12 16L32 6L52 16L57 39L44 55L40 36L49 24L35 31L32 58L28 31L15 24L24 37L20 54Z M28 8L32 1L36 8L32 26Z',
 armor:'M4 18L16 6L24 12L32 21L41 12L49 6L61 18L54 28L48 25L45 52L32 59L18 52L14 25L9 28Z M16 20L32 28L48 20L43 35L32 47L21 35Z',
 glove:'M14 38L6 27L11 21L19 26L17 12L24 8L29 24L29 6L36 5L39 23L44 8L51 11L47 27L54 18L59 25L45 45L40 58L17 54Z M13 42L46 40L44 50L16 52Z',
 crown:'M6 16L23 28L32 6L42 28L58 16L52 46L32 54L12 46Z M13 38L32 42L51 38L50 46L32 50L14 46Z',
 ring:'M8 33A24 24 0 1 0 56 33A24 24 0 1 0 8 33 M15 33A17 17 0 1 1 49 33A17 17 0 1 1 15 33 M15 15L29 4L46 10L34 25Z',
 jewel:'M6 25L18 10L46 10L58 25L32 56Z M6 25L58 25L31 49Z M18 10L31 25L46 10L32 56Z',
 vial:'M21 5L43 5L43 13L39 15L40 24L54 37L50 52L39 59L20 57L9 46L12 32L24 23L24 13L21 13Z M14 40Q25 32 34 40L48 33L47 49L32 54L18 50Z',
 heart:'M31 17Q15 0 6 20Q2 39 32 58Q60 40 58 21Q51 0 31 17Z M9 27L25 28L33 17L38 33L54 25L39 46L28 36L24 42Z',
 gun:'M6 24L50 11L58 19L54 30L35 34L25 55L11 57L19 37L6 36Z M19 18L23 8L42 6L44 12Z M34 32L42 31L37 44L27 46Z',
 cloak:'M14 21Q31 -6 48 21L59 53L40 49L31 59L7 54Z M17 24L32 12L46 23L31 36Z M12 53L28 32L26 52Z',
 hour:'M8 7L55 7L50 18L38 31L52 46L55 57L9 57L12 46L26 31L13 19Z M17 14L47 14L32 28Z M16 50L32 38L48 50Z',
 wand:'M6 49L36 26L42 31L16 58Z M23 20L33 6L52 6L59 22L47 36L31 34Z M29 21L44 11L51 21L42 30Z',
 trine:'M32 4L43 23L21 23Z M18 27L30 51L5 51Z M46 27L58 51L34 51Z M25 28L39 28L32 40Z'
};
const rules=[[/靴|鞋|胫甲|迅速进军|不朽之路|猩红明朗|带链碾碎/,'boot'],[/三相/,'trine'],[/沙漏/,'hour'],[/药水|合剂/,'vial'],[/心|血手/,'heart'],[/甲|背心|护带|贾修/,'armor'],[/手|护腕|臂|拳/,'glove'],[/盾|壁|誓|匣/,'shield'],[/头环|王冠|法冠|权冠/,'crown'],[/头盔|盔|面具|帽/,'helm'],[/披风|斗篷|面纱/,'cloak'],[/戒|印章|封印/,'ring'],[/枪|火炮|收集者|维和者/,'gun'],[/弩|箭|弓|飓风|轻语|提醒|领主的致意/,'bow'],[/斧|锤|切割|提亚马特|镐|头蛇|破坏者/,'axe'],[/刃|剑|刀|镰|短匕|牙|岚切|魔切|魔宗|耀光/,'blade'],[/杖|火炬|大棒|香炉/,'staff'],[/矛|翎/,'spear'],[/典|卷|章节|补药/,'book'],[/晶|宝石|珠|泪|棱镜/,'jewel']];
// 为小尺寸手绘的轮廓。主色、金属色和宝石色分开，合成件比基础件多一层镶边。
Object.assign(shapes,{
 horn:'M5 5Q-4 40 41 44L55 58L63 34L55 17L37 27Q15 25 5 5Z',
 sickle:'M9 62L29 16L36 18L18 62Z M5 22Q19 -4 46 9L58 4L56 15Q65 34 44 52Q52 17 25 22L20 16Z',
 twin:'M4 6L20 13L51 48L45 53L12 22ZM15 51L44 10L60 3L52 20L23 57ZM8 35L32 52L28 56L9 44Z M35 51L51 35L58 37L39 57Z',
 wing:'M32 21L44 28L37 46L32 61L26 44L20 29Z M28 26Q18 25 1 5L7 25L17 31L7 29L15 41L26 46Z M36 26Q46 25 63 5L57 25L47 31L57 29L49 41L38 46Z',
 fang:'M2 1Q23 17 43 14L40 21L49 29L45 36L63 52L56 61L35 42L29 47L21 35L19 40Q9 25 2 1Z',
 hat:'M5 41Q6 32 19 34L25 8L51 3L58 17L42 13L48 31Q68 31 59 45L32 59L10 54Z',
 mask:'M4 9L23 15L32 5L41 15L60 9L55 31L48 48L32 60L16 48L9 31ZM11 23L28 28L26 36L17 32ZM53 23L36 28L38 36L47 32Z',
 belt:'M5 10L24 16L52 12L60 22L54 48L25 54L4 41L9 29ZM26 24L44 24L45 40L28 43Z',
 icepop:'M11 53L20 39L26 44L16 59L9 60Z M8 31L28 7Q40 -4 52 8Q65 18 55 33L33 54Z',
 moon:'M43 4Q14 21 25 36Q35 49 60 27Q59 55 34 59Q7 60 4 34Q3 9 43 4Z M42 14L46 21L53 23L46 26L42 34L38 26L31 23L38 20Z',
 tear:'M44 1Q41 14 51 31Q59 53 32 60Q8 61 9 40Q10 24 44 1Z',
 mace:'M3 56L32 26L38 32L11 63Z M6 13L22 2L59 33L53 50L40 49L9 26Z',
 scimitar:'M3 54L15 41L10 31L20 33Q43 30 58 3Q59 40 29 48L32 58L21 51L12 62Z',
 staff2:'M7 58L30 26L35 31L17 62Z M18 17L30 2L25 15L31 25L48 35L59 26L61 19L60 37L45 44L22 32Z M30 14L46 4L56 9L54 25L42 31L33 24Z',
 orb:'M8 31A24 24 0 1 0 56 31A24 24 0 1 0 8 31 M4 26L9 41L26 54L41 53L59 39L52 52L26 61L7 45Z',
 scythe:'M4 50L40 21L47 29L14 60Z M10 6Q38 1 56 13L57 27L52 46L38 60L42 42L30 30L18 24L34 19Z',
 mail:'M1 22L11 7L21 12L32 19L48 9L57 4L63 24L54 33L49 30L44 56L31 62L14 54L12 31L7 33Z',
 shiv:'M2 40L19 37L26 18L64 1L43 32L28 42L22 59L17 49L9 61L3 54L11 44Z',
 sun:'M32 3L40 12L52 8L53 23L62 31L54 41L53 55L40 51L32 61L23 51L10 55L10 42L2 31L11 22L10 8L23 12Z'
});
const design=[
 ["短剑","shiv",170,204],["净蚀","mace",352,35],["缚炉之斧","axe",10,21],["燃烧宝石","jewel",14,3],
 ["败魔","shield",277,199],["班德尔音管","mace",43,42],["最后的轻语","bow",197,196],["女妖面纱","cloak",274,283],
 ["星界驱驰","moon",200,310],["赛瑞尔达的怨恨","spear",210,195],["疾风长弓","bow",180,180],["狂妄","mask",0,13],
 ["血手","glove",2,26],["收集者","gun",276,51],["愤怒合剂","vial",0,20],["巫术合剂","vial",222,210],
 ["钢铁合剂","vial",193,172],["女神之泪","tear",210,182],["多兰之盾","shield",22,39],["多兰之刃","blade",9,357],
 ["多兰之弓","bow",137,41],["多兰之戒","ring",206,40],["黑暗封印","ring",278,0],["流水法杖","staff",198,166],
 ["电震涡流剑","blade",220,52],["守护者号角","horn",23,45],["遗失的章节","book",212,194],["三相之力","trine",196,44],
 ["日炎圣盾","sun",9,42],["爆裂魔杖","wand",280,284],["无用大棒","staff2",288,272],["卢安娜的飓风","bow",16,45],
 ["夺萃之镰","sickle",210,189],["荧尘","orb",34,40],["幽魂弯刀","scimitar",283,187],["黯炎火炬","staff2",270,333],
 ["深渊面具","mask",194,14],["骑士之誓","shield",212,40],["焚天","mace",5,39],["涌泉法典","book",198,177],
 ["黑色切割者","axe",3,0],["无尽之刃","blade",43,37],["破败王者之刃","scimitar",166,194],["饮血剑","blade",353,210],
 ["耀光","blade",198,179],["心之钢","heart",3,37],["冰霜之心","heart",203,191],["狂徒铠甲","mail",83,38],
 ["纳什之牙","fang",281,37],["狂热","twin",38,47],["守护天使","wing",203,45],["兰德里的折磨","mask",357,45],
 ["中娅沙漏","hour",219,44],["灭世者的死亡之帽","hat",279,355],["贪欲九头蛇","scythe",6,27],["钢铁烈阳之匣","sun",197,46],
 ["斯塔缇克电刃","shiv",201,53],["幻影之舞","twin",191,165],["死亡之舞","sickle",2,19],["多米尼克领主的致意","bow",355,42],
 ["鬼索的狂暴之刃","scimitar",9,38],["破垒者","mace",181,192],["莫雷洛秘典","book",130,139],["梅贾的窃魂卷","book",8,41],
 ["幽梦之灵","blade",291,300],["千变者贾修","mask",274,293],["兰顿之兆","shield",202,44],["振奋盔甲","mail",167,161],
 ["星蚀","moon",225,205],["瑞莱的冰晶节杖","staff",210,186],["卢登的回声","staff2",281,221],["大天使之杖","staff",203,42],
 ["虚空之杖","staff2",260,298],["神龙之刃","scimitar",125,153],["风暴狂涌","orb",191,214],["魔宗","blade",217,191],
 ["冰脉护手","glove",207,184],["幽魂面具","mask",181,194],["影焰","staff2",312,51],["荆棘之甲","mail",0,355],
 ["自然之力","mail",190,194],["亡者的板甲","armor",359,24],["霸王血铠","mail",354,37],["狂战士胫甲","boot",10,38],
 ["法师之靴","boot",258,290],["水银之靴","boot",202,177],["轻灵之靴","boot",186,43],["明朗之靴","boot",354,23],
 ["铁板靴","boot",350,208],["巧乐兹雪糕","icepop",22,24],["海妖杀手","bow",182,35],["疾射火炮","gun",17,36],
 ["正午箭袋","bow",11,32],["基克的聚合","shield",216,12],["水银饰带","belt",183,42],["水银弯刀","scimitar",183,56],
 ["救赎","wing",165,42],["治疗宝珠","orb",138,98],["红水晶","jewel",359,357],["蓝水晶","jewel",213,201],
 ["暴风之剑","blade",257,205],["长剑","blade",204,218],["灵巧披风","cloak",351,19],["十字镐","axe",32,215],
 ["鞋子","boot",30,28],["生命药水","vial",1,357],["复用型药水","vial",141,161],
];
const painted=new Map(design.map(([n,...v])=>[n,v]));
const extra=[[/面具/,'mask'],[/腰带|护带/,'belt'],[/战锤|重锤|焚天/,'mace'],[/弯刀|神秘之剑|斩罪|岚切/,'scimitar'],[/护符|聚合|回响|核心|专注|祝福|宝珠|法球|镜片|实现器|制造者/,'orb'],[/镰|萃取/,'sickle'],[/牙|锯齿|锯剑/,'fang'],[/短刃|匕|锋刃|短剑/,'shiv'],[/头蛇|破坏者/,'scythe'],[/末刃|烁刃|双|界弓|之弧/,'twin'],[/余烬|熔渣|救生索/,'sun'],[/板甲|血铠|铠甲|凛冬/,'mail'],[/药水|合剂/,'vial'],[/流|月石|夜幕|黄昏/,'moon'],[/翎|翼|飞升/,'wing']];
function style(d){
 const nm=d.name||d.id,stats=d.stats||{};
 let seed=87;for(const c of d.id)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
 const kind=extra.find(([re])=>re.test(nm))?.[1]||rules.find(([re])=>re.test(nm))?.[1]||(stats.attack?'blade':stats.armor?'shield':stats.ap?'wand':'jewel');
 const h=/血|红|烈|火|怒|死亡|熔|焰/.test(nm)?2:/冰|霜|蓝|泪|寒|晶体/.test(nm)?202:/绿|生|自然|狂徒|破败|毒/.test(nm)?148:/无尽|三相|日炎|金|守护天使|神圣/.test(nm)?41:/虚空|影|女妖|黑暗|暗/.test(nm)?276:seed%360;
 const [shape,hue,metal]=painted.get(nm)||[kind,(h+seed%13)%360,[37,198,h,h+29,214][seed%5]];
 return {kind:shape,hue,seed,metal}
}
const details={
 blade:'M20 43L55 8L28 42L25 48ZM7 35L21 39L32 55L17 43Z',
 scimitar:'M14 42Q39 36 57 8Q48 37 22 47L29 54Z',
 axe:'M19 22Q43 19 42 9Q56 14 56 25Q53 37 42 42L49 25Z',
 hammer:'M7 16L30 33L44 40L51 35L19 6Z',
 fang:'M4 4L29 25L44 26L32 29L36 41L24 27L21 32Z',
 shiv:'M15 43L56 8L29 36L32 29ZM3 41L15 41L22 56Z',
 spear:'M10 54L53 10L44 30L41 22Z',
 staff:'M19 18L29 31L49 16L39 34L29 36Z',
 staff2:'M45 6L39 19L52 12L43 28L31 14ZM26 29L41 40L56 34L42 37Z',
 hat:'M9 40L20 36L42 29L58 34L33 51L14 49ZM24 27L30 11L48 5L34 14Z',
 boot:'M6 51L27 42L39 27L44 44L26 49L8 53ZM23 18L50 16L47 24L23 26Z',
 mail:'M5 19L12 10L25 23L16 28ZM37 21L55 9L49 28L32 42L14 29L27 36ZM17 40L31 49L46 37L32 55Z',
 armor:'M7 20L19 11L24 19L11 25ZM37 22L48 11L56 22L48 24L32 42L17 28L29 33ZM19 42L32 49L44 42L33 55Z',
 heart:'M7 24L20 13L29 26L19 20L13 28L26 45ZM41 13L56 21L50 29L43 20L32 27Z M30 51L46 32L41 45Z',
 shield:'M10 16L27 9L33 12L17 21L20 37L32 54L13 36ZM35 12L53 16L48 37L34 54L43 33Z',
 book:'M12 19L39 10L49 40L24 52ZM18 19L26 46L8 47ZM16 53L50 41L45 46L20 56Z',
 mask:'M8 14L25 21L31 13L37 22L56 14L42 25L32 22L21 25ZM23 39L32 34L42 40L31 52Z',
 hour:'M12 10L50 10L33 26ZM15 50L32 36L50 50ZM13 14L30 32L16 49L19 42L26 32Z',
 bow:'M8 13L28 15L41 26L45 35L25 19ZM12 48L49 15L52 18Z',
 jewel:'M9 25L21 13L29 15L19 23L32 51ZM32 15L48 21L34 48L38 28Z',
 tear:'M39 9Q5 40 22 53Q3 35 39 9M46 29Q54 46 34 55L42 43Z',
 vial:'M16 36Q27 27 39 35L51 37L45 51L28 55L18 48ZM23 10L40 7L40 12Z',
 trine:'M32 6L32 21L24 21ZM18 31L18 48L9 49ZM46 31L46 48L37 49Z',
 crown:'M12 25L25 34L32 17L38 33L51 26L47 41L17 43Z',
 cloak:'M17 24Q33 4 46 22L34 20L28 31L16 48L24 27Z',
 sun:'M32 10L47 19L52 33L39 49L18 47L10 29L17 16L16 33L30 42L45 30L36 16Z',
 mace:'M10 13L23 7L53 33L49 38L15 19Z',
 scythe:'M17 7L51 15L54 34L42 24L27 21L38 18Z',
 wing:'M4 11L23 26L19 28ZM60 11L41 27L45 28ZM31 26L37 35L32 52Z',
 twin:'M7 7L39 36L18 13ZM16 51L55 8L32 38Z',
 belt:'M8 14L22 20L21 45L10 38ZM45 17L55 17L52 42L43 44Z'
};
const jewels={blade:[21,43],shiv:[20,40],spear:[39,23],axe:[38,22],bow:[34,30],scimitar:[20,42],twin:[32,34],sickle:[35,15],fang:[37,32],staff:[37,17],staff2:[43,17],orb:[32,32,13],sun:[32,32,9],mail:[31,26],heart:[31,30,8],armor:[31,25],boot:[35,27,4],book:[32,31],shield:[32,29,8],hat:[34,33],glove:[29,34],belt:[34,33,8],hour:[32,31,4],vial:[31,43],gun:[36,22],crown:[32,36],scythe:[42,22],mask:[32,16,4],mace:[32,23],cloak:[32,26],wand:[43,22]};
function icon(d){
 const {kind,hue:h,seed,metal}=style(d),s=shapes[kind];
 const color=(v,l,sat=90)=>'hsl('+((v+360)%360)+','+sat+'%,'+l+'%)',accent=color(h,63),dark=color(h,12,65),light=color(metal,84,92);
 const rich=d.cost>=1700||d.legendary,rot=(seed%21)-10,[x,y,r]=jewels[kind]||[];
 const edge=kind==='icepop'?'#965732':color(metal,57,75),gem=x?'<g transform="translate('+x+' '+y+') scale('+((r||6)/6)+')"><path d="M0 -9L7 0L0 9L-7 0Z" fill="url(#gold)" stroke="#25170e"/><path d="M0 -6L5 0L0 6L-5 0Z" fill="url(#core)"/><path d="M-4 0L0 -5L1 0Z" fill="white" opacity=".86"/></g>':'';
 const sparks=Array.from({length:rich?14:5},(_,i)=>'<circle cx="'+((seed%53+i*31)%65)+'" cy="'+((seed%61+i*i*19)%63)+'" r="'+(.34+(seed+i)%4*.34)+'" fill="'+(i%3?accent:'#fff8da')+'"/>').join('');
 const trim=kind==='boot'?'<path d="M22 27L42 23L41 29L20 32Z M17 34L38 30L31 36L14 38Z" fill="url(#gold)" stroke="#291a10" stroke-width=".6"/>'+((d.tier==='BOOTS_T3'||/炮铜|灵能使|装甲战靴|带链|猩红|迅速|不朽之路/.test(d.name))?'<path d="M33 39L64 13L57 29L48 31L60 29L52 37L44 38L54 39L41 44Z" fill="url(#gold)" stroke="#311c15"/>':''):d.name==='狂徒铠甲'?'<path d="M30 28Q6 19 5 36L20 31L10 42L24 39L20 49Z M35 28Q57 14 59 27L49 27L55 34L43 33L45 41Z" fill="#bcde43" stroke="#494a15"/>':'';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96">
 <defs>
 <radialGradient id="sky" cx="${25+seed%52}%" cy="${32+(seed>>6&31)}%" r="69%"><stop stop-color="${color(h,77)}"/><stop offset=".37" stop-color="${color(h,42)}"/><stop offset=".78" stop-color="${dark}"/><stop offset="1" stop-color="#060812"/></radialGradient>
 <linearGradient id="gold" x2=".3" y2="1"><stop stop-color="#ffffe2"/><stop offset=".34" stop-color="#ffce70"/><stop offset=".62" stop-color="#8f4f15"/><stop offset=".75" stop-color="#fbe989"/><stop offset="1" stop-color="#502413"/></linearGradient>
 <linearGradient id="m" x1=".13" x2=".7" y1=".12" y2="1"><stop stop-color="${light}"/><stop offset=".23" stop-color="${edge}"/><stop offset=".41" stop-color="${color(metal,24,55)}"/><stop offset=".49" stop-color="${light}"/><stop offset=".6" stop-color="${edge}"/><stop offset=".83" stop-color="${color(metal,22,69)}"/><stop offset="1" stop-color="#1b101c"/></linearGradient>
 <radialGradient id="core" cx=".44" cy=".35" r=".75"><stop stop-color="#fff"/><stop offset=".36" stop-color="${accent}"/><stop offset=".74" stop-color="${color(h,34)}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
 <rect width="64" height="64" fill="url(#sky)"/>
 <g transform="rotate(${seed%120-60} 32 32)" opacity=".45" fill="${accent}"><path d="M-9 55Q37 22 80 18Q45 29 1 63ZM-5 36Q18 16 73 17Q31 19 -5 42Z"/><path d="M-6 49Q36 8 77 17M-9 64Q14 47 80 35" fill="none" stroke="#fff5c5" stroke-width=".9"/></g>
 ${sparks}<g transform="rotate(${rot} 32 32)" stroke-linejoin="round">
 <path d="${s}" transform="translate(-1 2)" stroke="${dark}" stroke-width="6" fill="#080812"/>
 <path d="${s}" fill="url(#m)" stroke="#0c0b13" stroke-width="3"/>
 <path d="${s}" fill="url(#m)" stroke="${light}" stroke-width=".95"/>
 ${details[kind]?'<path d="'+details[kind]+'" fill="'+(rich?'url(#gold)':light)+'" opacity=".87" stroke="#422c32" stroke-width=".65"/>':''}
 ${rich&&seed%3===0?'<path d="M5 46Q10 18 39 8Q5 16 5 46M60 23Q55 42 35 54Q56 49 60 23" fill="'+light+'" opacity=".78"/>':''}
 ${trim}${gem}
 <path transform="translate(${x||24} ${y||18})" d="M-3 -11L-2 -4L4 -3L-2 -2L-3 4L-4 -2L-10 -3L-4 -4Z" fill="#fffde4"/></g></svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(svg.replace(/\n /g,'')).replace(/'/g,'%27')
}
function install(C){
 const supplied=window.RiftIconOverrides||{};
 for(const d of C.items){
   const pc=C.itemRiotIds22?.[d.id]||d.params?.riot_id||d.riotId;
   const asset=supplied[d.id]||(pc&&supplied[pc]);
   d.iconUrl=asset||icon(d);
 }
}
window.ArenaIcons={style,icon,install,shape:key=>shapes[key]};
})();