/* V21 亚索手感对齐端游（在 skill-scale-v21.js 之后加载）。
 * 时间类数值直接用端游；距离、宽度、速度按本作统一比例 ×0.65（与地图、移速、亚索 W 宽度和 R 距离相同）。伤害与冷却不变。
 * 端游：Q 距离 450（到目标边缘）/ 旋风 1150，宽 80 / 180，旋风弹速 1200，环斩半径 215，前摇 0.35 秒、每 24% 额外攻速减 0.035，最低 0.175（旋风 0.28），击飞 0.9 秒；
 *       W 前摇 0.013，0.6 秒推进 350，之后飘移 50；E 距离 475，速度 750+60%移速，无前后摇；R 无前后摇，半径 400，继续浮空 1 秒。 */
(()=>{'use strict';
const C=window.GAME_CONFIG,H=C?.heroes?.yasuo;if(!H||C._yasuoFeelV21)return;C._yasuoFeelV21=true;
const K=.65,k=v=>+(v*K).toFixed(4),[Q,W,E,R]=H.skills;
Object.assign(Q,{range:k(450),width:k(80),tornadoRange:k(1150),projectileRadius:k(90),projectileSpeed:k(1200),eqRadius:k(215),windup:.35,recovery:0});
Object.assign(W,{range:k(350),windup:.013,recovery:0,offset:0});
Object.assign(E,{range:k(475),windup:0,recovery:0});
Object.assign(R,{radius:k(400),windup:0,recovery:0});
for(const p of new Set([C.heroParams?.yasuo,H.params]))if(p){
 Object.assign(p.Q??={},{range:Q.range,cast_range:Q.range,width:Q.width,tornado_range:Q.tornadoRange,windup_base:.35,windup_min:.175,windup_min_tornado:.28,windup_per_bonus_as:.035/.24,tornado_airborne_duration:.9,eq_attack_lock:.5});
 delete p.Q.eq_hit_delay;
 Object.assign(p.W??={},{travel_distance:k(350),travel_time:.6,drift_distance:k(50)});
 Object.assign(p.E??={},{range:E.range,dash_distance:E.range,dash_speed:k(750),dash_speed_ms_ratio:.6,stack_duration:5});
 Object.assign(p.R??={},{extend_airborne:1,cursor_search_radius:k(1100)});
 if(p.ENGINE)for(const [i,s] of H.skills.entries())for(const f of ['windup','recovery'])if(`C.heroes.yasuo.skills.${i}.${f}` in p.ENGINE)p.ENGINE[`C.heroes.yasuo.skills.${i}.${f}`]=s[f];
}
const main=s=>s.desc.split('\n').filter(l=>!/^(射程|宽度|半径) [\d.\/]+/.test(l)),put=(s,edits,stats)=>{let lines=main(s);for(const [a,b] of edits)lines=lines.map(l=>l.replace(a,b));s.desc=[...lines,stats].join('\n')};
put(Q,[['向前戳刺，','向前戳刺（前摇0.35秒，随额外攻速缩短至0.175秒，旋风为0.28秒），'],['击飞1秒','击飞0.9秒'],['冲刺中施放改为环形斩击。','冲刺中施放没有前摇，冲刺结束时改为环形斩击，之后0.5秒内不能普攻。']],
 `射程 ${Q.range} · 宽度 ${Q.width} · 旋风距离 ${Q.tornadoRange} · 旋风宽度 ${Q.projectileRadius*2} · 环斩半径 ${Q.eqRadius} · 弹速 ${Q.projectileSpeed}`);
put(W,[['形成持续4秒的风墙，','形成持续4秒的风墙，0.6秒内向前推进'+k(350)+'码，之后缓慢飘移'+k(50)+'码，']],'宽度 '+W.width.join('/'));
put(E,[[/固定位移[\d.]+码/,'固定位移'+E.range+'码'],['（贴脸也会穿过目标）','（贴脸也会穿过目标，速度'+k(750)+'+60%移速，碰到目标时造成伤害）']],'射程 '+E.range);
put(R,[['一名浮空的敌方英雄身边','一名浮空的敌方英雄另一侧'],['EQ延迟出伤期间按R会缓存，击飞生效后立即释放','冲刺中按了Q再按R会先记住，环斩击飞敌人后立即释放']],'射程 '+R.range+' · 半径 '+R.radius);
})();
