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
function style(d){
 const nm=d.name||d.id,s=d.stats||{},kind=rules.find(([re])=>re.test(nm))?.[1]||(s.attack?'blade':s.armor?'shield':s.ap?'wand':'jewel');
 let seed=87;for(const c of d.id)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0;
 const hue=/血|红|烈|火|怒|死亡|熔|焰/.test(nm)?4:/冰|霜|蓝|泪|寒/.test(nm)?201:/绿|生|自然|狂徒|破败/.test(nm)?155:/无尽|三相|日炎|金|守护天使|神圣/.test(nm)?41:/虚空|影|女妖|黑暗/.test(nm)?276:seed%360;
 return {kind,hue,seed}
}
function icon(d){
 const {kind,hue:h,seed}=style(d),s=shapes[kind],color=(l,k=0)=>'hsl('+((h+k)%360)+',85%,'+l+'%)';
 const x=18+seed%29,y=14+(seed>>8&31);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96">
 <defs><radialGradient id="sky"><stop stop-color="${color(48)}"/><stop offset="1" stop-color="#070f20"/></radialGradient>
 <linearGradient id="m" x1=".1" x2=".8" y1="0" y2="1"><stop stop-color="#fffee4"/><stop offset=".25" stop-color="${color(67,16)}"/><stop offset=".5" stop-color="${color(31)}"/><stop offset=".55" stop-color="${color(78)}"/><stop offset=".9" stop-color="${color(24,35)}"/></linearGradient></defs>
 <rect width="64" height="64" fill="url(#sky)"/>
 <g transform="rotate(${seed%76-38} 32 32)" fill="${color(60)}" opacity=".48"><path d="M-13 43L78 8L14 49ZM-6 55L75 22L22 50ZM0 22L55 4L22 22Z"/></g>
 <g transform="rotate(${(seed%19)-9} 32 32)" stroke-linejoin="round">
 <path d="${s}" fill="none" stroke="#040a16" stroke-width="5"/>
 <path d="${s}" fill="url(#m)" stroke="${color(84,14)}" stroke-width="1.5"/>
 <path d="M${x} ${y-9}l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fffde3"/>
 <path d="M9 15l3 -4 1 4-3 3ZM52 52l3 -6 1 6-3 2Z" fill="${color(84)}"/></g></svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(svg).replace(/'/g,'%27');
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