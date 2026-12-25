'use strict';
// Playwright + Chromium。传入已开局、启用 hasTouch 的联机页面，英雄在泉水，右侧为空地。
// 用两根独立触点验证摇杆与面板，位移取联机回传坐标。调用前应关闭商店和战绩。
module.exports=async function assertWalkAndScore(pg,screenshot){
 const view=()=>{const u=RiftNet.game().player;return [u.hero,u.team,Math.floor(RiftNet.game().time),u.x,u.y]};
 // 两根手指分别按压、滑动和抬起，检查位移以联机服务器实际回传的坐标为准。
 const pad=await pg.context().newCDPSession(pg);
 const loc=async(sel,id,dx=0)=>{
  const b=await pg.locator(sel).first().boundingBox();if(!b)throw Error('missing '+sel);
  const pt={x:Math.round(b.x+b.width/2)+dx,y:Math.round(b.y+b.height/2),id};
  const ok=await pg.evaluate(({sel,x,y})=>document.elementFromPoint(x,y)?.closest(sel)?true:document.elementFromPoint(x,y)?.outerHTML.slice(0,135),{sel,...pt});
  if(ok!==true)throw Error(sel+' covered '+ok);return pt;
 };
 const tip=await loc('#joystick',1,63);
 const touch=async(type,touchPoints)=>{await pad.send('Input.dispatchTouchEvent',{type,touchPoints});await pg.waitForTimeout(55)};
 const checkJoy=async()=>{if(!(await pg.evaluate(()=>RiftNet.game().joystick.x>.25)))throw Error('lost movement')};
 const tap2=async sel=>{const other=await loc(sel,2);await touch('touchStart',[tip,other]);await touch('touchEnd',[other]);await checkJoy()};
 const base=await pg.evaluate(view);
 await touch('touchStart',[tip]);await checkJoy();
 await tap2('.scoreboard');
 await pg.locator('#scorePanel .sp-card').waitFor({timeout:2300});
 // 向外滑开的触点不能意外点中分页按钮。
 const drag=await loc('#scorePanel [data-tab="1"]',3);
 const stray={...drag,x:drag.x+45};
 await touch('touchStart',[tip,drag]);await touch('touchMove',[tip,stray]);await touch('touchEnd',[stray]);
 if(!await pg.locator('#scorePanel [data-tab="0"].selected').count())throw Error('drag triggered tab');
 await tap2('#scorePanel [data-tab="1"]');
 if(!await pg.locator('#scorePanel [data-tab="1"].selected').count())throw Error('tab change');
 await tap2('#scorePanel [data-inspect="hero"]');
 await pg.locator('#scorePanel [data-back]').waitFor({timeout:1800});
 await tap2('#scorePanel [data-back]');await tap2('#scorePanel [data-tab="0"]');
 await pg.waitForTimeout(300);
 if(screenshot)await pg.screenshot({path:screenshot});
 const end=await pg.evaluate(view);if(end[3]-base[3]<40)throw Error('not walking: '+[base[3],end[3]]);
 await tap2('#scorePanel [data-dismiss]');if(await pg.locator('#scorePanel').isVisible())throw Error('close score');
 await tap2('#joystick');await touch('touchEnd',[tip]);
 if(await pg.evaluate(()=>RiftNet.game().joystick.x!==0))throw Error('still moving');
 await pg.locator('.scoreboard').tap({timeout:2000});
 await pg.locator('#scorePanel .sp-card').waitFor({timeout:2000});
 const left=await loc('#joystick',4,-55);
 await touch('touchStart',[left]);await pg.waitForTimeout(220);
 if(!await pg.evaluate(()=>RiftNet.game().joystick.x<-.3))throw Error('panel blocks new movement');
 await touch('touchEnd',[left]);await pg.locator('#scorePanel [data-dismiss]').tap({timeout:2300});
 await pad.detach();return {hero:base[0],from:base[3],to:end[3],reverse:true};
};
