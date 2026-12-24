# 裂境战场联机服务器

整局对战在服务器上算，玩家的浏览器只负责操作和画面。全部是新文件，和教务系统、Dot 没有关系。

- `host.mjs`：一局对战，让多名真人各自控制自己的英雄，空位由人机补。
- `snapshot.mjs`：把局面变化压缩成每位玩家自己的消息（看不见的敌人不发）。
- `build.mjs`：按 `dist/index.html` 的脚本顺序打包，新英雄和新装备会自动带上。
- `match.mjs`：一局的流程：收操作、推进对局、给每人发消息。
- `worker.mjs`、`wrangler.jsonc`：正式服务 `rift-online`。每个房间一个 Durable Object（`Room`），另有一个计量对象（`Meter`）限制每天的用量。
- `wrangler.bench.jsonc`、`../test/bench-worker.mjs`：测速用的独立小服务 `rift-online-bench`，和正式版同一套代码，另外记录卡顿；测完就删。

网页这边是 `dist/net-config.js`（服务器地址，只有这一处）、`dist/net-client.js`（还原画面和发送操作）、`dist/net-lobby.js`（房间界面）。地址留空时不显示“联机对战”，单机不受影响。

## 构建

需要 `wrangler`（自带 esbuild），装在仓库外面的目录里即可：

    export ONLINE_TOOLS=<装了 wrangler 的目录>
    node online/server/build.mjs worker.mjs

游戏的英雄、装备、技能有改动时，要重新构建并部署服务器，网页和服务器的数值才一致。

## 部署正式服务

只新建一个名叫 `rift-online` 的 Worker 和它自己的两个 Durable Object 类，不碰任何已有的 Worker、数据库和域名：

    cd online/server
    wrangler deploy -c wrangler.jsonc

部署后打开 `https://<地址>/status`：`ok` 是 true，`rules` 要等于要发布的网页版本（`node online/server/build.mjs rules` 会打印出来）。然后把 `wss://<地址>` 写进 `dist/net-config.js` 的 `server`，把 `dist/index.html` 里三个 `net-` 脚本的 `?v=` 换成新数字，随网页一起发布。

**以后每次改英雄、装备、技能或地图：** 先用同一个提交重新构建并部署服务器，再发布网页。重新部署会中断正在打的对局，先看 `/status` 里 `rooms` 是不是 0。两边版本不同时还能打，数值以服务器为准，玩家会看到提示。`rules` 是按网页里各脚本的 `?v=` 版本号算的，所以改了脚本一定要改它的版本号。

`wrangler.jsonc` 里的变量：`ALLOW_ORIGINS` 允许连接的网页来源；`LOCATION_HINT` 房间放在哪一带；`DAILY_SECONDS` 每天最多打多少秒（默认 10 小时，约占免费时长额度的三分之一）；`DAILY_MESSAGES` 每天最多收多少条操作（默认 40 万条，折合 2 万次请求，占免费请求额度的两成）；`MAX_ROOMS` 同时最多几局。

撤下联机：把 `net-config.js` 的 `server` 改回空并发布，按钮就会消失；再用 `wrangler delete -c wrangler.jsonc` 删掉服务。

## 测速服务（每次部署都要先得到用户本人同意）

    export ONLINE_TOOLS=<装了 wrangler 的目录>
    node online/server/build.mjs ../test/bench-worker.mjs
    cd online/server
    wrangler deploy -c wrangler.bench.jsonc --var BENCH_KEY:<随机字符串>

从后期满装团战开局，模拟真人一直在操作（Node 22 以上，不用装包）。每条约 5 分钟，会占用约 40 GB-s，每天免费额度的 0.3%：

    node online/test/bench-client.mjs wss://<地址> <口令> SR 300 4 1      # 峡谷，4 名真人
    node online/test/bench-client.mjs wss://<地址> <口令> ARAM 180 10 1   # 大乱斗，10 名真人
    node online/test/bench-client.mjs wss://<地址> <口令> SR 180 4 2      # 两局同时开

看这几个数：`perSecond` 每秒对局的计算毫秒数（含约 30 毫秒测量误差）；`longestGap` 最长停顿；`over100`、`over250` 停顿超过 0.1 秒和 0.25 秒的次数；“对象所在机房”。合格线：每 30 秒 `perSecond` 不超过 500，`over250` 为 0，`over100` 很少，对局秒数和现实秒数一致，中途不断线。

跑完删掉：`wrangler delete -c wrangler.bench.jsonc`。

## 测试

    RIFT_FULL=1 node online/server/build.mjs ../test/parity.mjs   # 服务器画面和玩家端画面逐条比较
    RIFT_FULL=1 node online/server/build.mjs ../test/play.mjs     # 多人带延迟随机操作
    RIFT_FULL=1 node online/server/build.mjs ../test/soak.mjs     # 打完整局，核对状态、胜负和内存
    node online/server/build.mjs ../test/profile.mjs              # 本机计算量，LATE=1 从后期开局
    node online/server/build.mjs ../test/hash.mjs                 # 改了共用代码后，和改之前逐步比对结果是否完全一样
    node online/test/rooms.mjs ws://localhost:8791 http://localhost:8092   # 房间流程

构建结果都在 `online/server/dist/`。
