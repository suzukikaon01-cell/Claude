// 同一时刻最多四局。每局先领最多一分钟和一小批操作额度，续领时只补回已消耗量。
// 已领取的额度立刻从全局可用数扣除，避免多个房间同时用完同一份余额。离开时退还未用部分。
export const exhausted='今日联机额度已用完，请于日本时间上午 9 点后重试。单机仍可玩。';
export function initial(day){return {day,seconds:0,messages:0,live:{}}}
export function roll(s,day,now){
 if(s.day!==day){s.day=day;s.seconds=s.messages=0}
 for(const code of Object.keys(s.live))if(now-s.live[code].at>180000)delete s.live[code];
}
export function reserve(s,limits,code,stamp,previous=null,finish=false){
 const last=s.live[code];
 if(previous){
  // 上一次续领其实成功了、只是回信丢了：把那一份原样再给一次，不重复扣
  if(!finish&&last&&last.token===previous.token&&last.seq===previous.seq+1)return {ok:true,...last};
  if(!last||last.token!==previous.token||last.seq!==previous.seq)return {ok:false,text:'本局已结束'};
  if(last.day===s.day){
   s.seconds-=Math.max(0,Math.min(last.seconds,previous.seconds));
   s.messages-=Math.max(0,Math.min(last.messages,previous.messages));
  }
  delete s.live[code];
  if(finish)return {ok:true};
 }else if(last||Object.keys(s.live).length>=limits.rooms)return {ok:false,text:'现在同时开的对局太多了，等一局打完再开。'};
 const seconds=Math.min(60,limits.seconds-s.seconds),messages=Math.min(500,limits.messages-s.messages);
 if(seconds<=0||messages<=0)return {ok:false,text:exhausted};
 const grant={day:s.day,token:previous?.token||crypto.randomUUID(),seq:(previous?.seq||0)+1,at:stamp,seconds,messages};
 s.seconds+=seconds;s.messages+=messages;s.live[code]=grant;
 return {ok:true,...grant};
}
