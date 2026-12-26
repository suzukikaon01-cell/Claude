/* V19：符文页云端保存。在 claude.ai 上打开时，把每位玩家自己保存的符文页存到该玩家的私有数据区
 * （data/users/<id>/settings/runes），刷新或换设备后自动恢复；其他环境仍使用浏览器 localStorage。
 * 本地和云端都有时，用保存时间较新的那份；云端还没读到玩家就先存了一页，两边合在一起，谁也不丢。 */
(()=>{'use strict';
const P=window.RunePages;if(!P||typeof window.claude?.use!=='function')return;
let ref=null,pending=null,writing=false;const blank=!(P.pages||[]).length&&!P.savedAt;
const snapshot=()=>({revision:1,pages:JSON.parse(JSON.stringify(P.pages||[])),defaults:{...(P.defaults||{})},seq:P.seq||0,savedAt:P.savedAt||Date.now()});
async function push(){if(!ref||writing)return;writing=true;try{while(pending){let data=pending;pending=null;await ref.set(data)}}catch(e){console.warn('[rune-sync] 云端保存失败',e?.code||e)}finally{writing=false}}
const save=P.saveStore.bind(P);P.saveStore=function(...a){let r=save(...a);pending=snapshot();push();return r};
const usable=d=>!!d&&(Array.isArray(d.pages)&&d.pages.length>0||Object.keys(d.defaults||{}).length>0);
/* 云端的页保留原编号，本地刚存的页换成新编号接在后面 */
function join(d){const mine=JSON.parse(JSON.stringify(P.pages)),choice={...P.defaults};P.adopt(d);const map={};for(const p of mine){const id='rune-page-'+(++P.seq);map[p.id]=id;P.pages.push({...p,id})}for(const [hero,id] of Object.entries(choice))if(map[id])P.defaults[hero]=map[id]}
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 ref=db.doc('data/users/'+id+'/settings/runes');const snap=await ref.get(),d=snap.exists?snap.data()||{}:null;
 if(usable(d)&&blank&&P.pages.length){join(d);P.saveStore()}
 else if(usable(d)&&(Number(d.savedAt)||0)>=(P.savedAt||0)){P.adopt(d);P.writeStore();pending=null}
 else if(P.pages.length||P.savedAt){pending=snapshot();push()}
 P.onChange?.();
}catch(e){console.warn('[rune-sync] 无法读取云端符文页',e?.code||e)}})();
})();
