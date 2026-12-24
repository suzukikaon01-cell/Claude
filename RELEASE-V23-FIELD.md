# 裂境战场 V23

## 对局变化

- 移除焰织与裂穹。单机和在线均保留 37 名可选英雄。选人、技能注册、借用大招、AI、出装和模型不再引用二者。
- 斩仇蓄力 R 和查莉娅 Q 激光由玩家拖动瞄准，轻点沿当前朝向。查莉娅 R 保持原选取逻辑。电脑控制的角色仍自行选取目标。
- 安燃普攻受攻速加成。W 两层，每层基础充能 15 秒，施放起至少间隔 2 秒，满程约 629 码。E 隐藏人物模型，保留姓名、血条和打击火迹。R 升空 1 秒后有 4 秒移动选点，二次释放可俯冲。
- 峡谷按原世界尺寸重排野区入口、营地、河道及草丛。墙体参与碰撞和寻路。建筑及野怪使用程序生成的立体模型。保留原有的兵线、防御塔站位、特殊巨像和地图模式。

## 野区节奏

|目标|首次出现|重生|
|---|---|---|
|红蓝增益|0:55|5 分钟|
|狼、锋喙鸟|0:55|2 分钟|
|魔沼蛙、石甲虫|1:07|2 分钟|
|河蟹|2:55|150 秒，首轮双河道，之后单只|
|元素龙|5:00|5 分钟|
|虚空巢虫、先锋、男爵|8:00、15:00、20:00|共用上河道史诗营地|

首刷和史诗目标时间参考 [26.1 更新](https://www.leagueoflegends.com/en-ph/news/game-updates/patch-26-1-notes/) 和 [25.09 更新](https://www.leagueoflegends.com/en-us/news/game-updates/patch-25-09-notes/)。[野区经济参考](https://riotcodex.net/rift/jungle)。收益配合本项目升级节奏调整，保留本作特殊目标和增益。参数见 `dist/world-v14.js`、`dist/monster-data-v14.js` 和 `dist/jungle-v14.js`。

## 构建及验证

在项目目录使用 Node.js 24。安装依赖后可独立构建渲染层，避免改写表格快照。渲染源码在 `src`，本地及联机共用 `dist` 下的技能和地图逻辑。

```powershell
node scripts/build-scenery.cjs
node test-world-v14.cjs
node test-v22-duo.cjs
node test-v23-field.cjs
node online/test/budget.mjs
$env:RIFT_FULL='1'
node online/server/build.mjs ../test/states.mjs
node online/server/dist/states.js
Remove-Item Env:RIFT_FULL
node online/server/build.mjs
node online/server/build.mjs rules
```

联机前端与服务端需使用同一套规则。更新后旧页面请刷新。联机仍按每日累计 10 小时、40 万条操作、同时最多 4 局限制。
