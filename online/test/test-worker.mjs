// 只给本地测试用的服务器：比正式版多一个“立刻由一队获胜”的口令，用来检查结算、回房间和再开一局。正式部署用 worker.mjs，没有这个口令。
import server,{Room as Base,Meter} from '../server/worker.mjs';
export {Meter};export default server;
export class Room extends Base{async webSocketMessage(ws,data){
 if(data!=='{"k":"testEnd"}')return super.webSocketMessage(ws,data);
 const g=this.match?.host.g;if(!g)return;const h=g.units.find(u=>u.type==='hero'&&u.team===0);for(const type of ['tower','inhibitor','nexus'])for(const u of g.units.filter(u=>u.type===type&&u.team===1&&u.hp>0)){u.hp=1;g.mechanics.deal(u,500,h,'true')}}}
