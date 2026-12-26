// 测速专用：把刚开的一局直接变成后期。全员 18 级、满装备；brawl=true 时人机都走中路，几乎一直在打团。正式服务器不会用到。
export function makeLate(host,{gold=20000,brawl=true}={}){const g=host.g,I=host.window.ItemSystem;
 for(const u of g.units){if(u.type!=='hero')continue;for(let i=0;i<40&&u.level<18;i++)g.gainXp(u,2000);u.gold+=gold;if(brawl){u.lane=1;if(u.role==='jungle'||u.role==='support')u.role='mid'}
  const h=host.humans.get(u.id);if(h)host.as(h,()=>{for(let i=0;i<20;i++)for(const k of [3,0,1,2])g.learn(u,k);for(const id of I.recommended(u.hero)||[])g.buy(id)})}
 const h=g.units.filter(u=>u.type==='hero');for(const team of [0,1]){const killer=h.find(u=>u.team!==team);for(const u of g.units.filter(u=>u.type==='tower'&&u.team===team&&u.lane===1&&u.tier===0)){u.hp=1;g.mechanics.deal(u,500,killer,'true')}}}
export const levels=host=>host.g.units.filter(u=>u.type==='hero').map(u=>u.level+'级'+u.items.length+'件').join(' ');
