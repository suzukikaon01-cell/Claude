import assert from 'node:assert/strict';
import {initial,roll,reserve} from '../server/budget.mjs';
const day='2026-12-24',limits={seconds:36000,messages:400000,rooms:4};
const s=initial(day),rooms=Array.from({length:4},(_,i)=>reserve(s,limits,String(i),0));
assert(rooms.every(g=>g.ok));assert(!reserve(s,limits,'other',0).ok);
assert.equal(s.seconds,240);assert.equal(s.messages,2000);
assert(reserve(s,limits,'0',10,{...rooms[0],seconds:30,messages:100},true).ok);
assert.equal(s.seconds,210);assert.equal(s.messages,1900);
const grant=reserve(s,limits,'0',10);
assert(grant.ok);assert(!reserve(s,limits,'0',11,rooms[0],true).ok);
for(const k of ['seconds','messages']){
 const lim={...limits,[k]:k==='messages'?523:65};
 const db=initial(day);let a=reserve(db,lim,'a',0),b=reserve(db,lim,'b',0);
 assert(a.ok&&b.ok);assert.equal(a[k]+b[k],lim[k]);
 assert(!reserve(db,lim,'c',0).ok);
 assert(!reserve(db,lim,'a',1,{...a,seconds:0,messages:0}).ok);
 roll(db,'2026-12-25',2);
 const next=reserve(db,lim,'b',2,b);
 assert(next.ok);assert.equal(db[k],next[k]);
 roll(db,db.day,180005);assert.equal(Object.keys(db.live).length,0);
}
{// 回信丢了再要一次：拿到同一份，不重复扣；真正过期的仍然拒绝
 const db=initial(day),a=reserve(db,limits,'a',0),b=reserve(db,limits,'a',9,{...a,seconds:30,messages:250}),used=[db.seconds,db.messages];
 assert.deepEqual(reserve(db,limits,'a',9,{...a,seconds:30,messages:250}),b);assert.deepEqual([db.seconds,db.messages],used);
 assert(!reserve(db,limits,'a',9,{...a,seq:a.seq-1}).ok);
}
console.log('PASS concurrent reservations, quota exhaustion, unspent balance, stale requests and day reset');