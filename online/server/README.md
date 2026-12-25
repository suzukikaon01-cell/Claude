# 裂境战场联机服务器

整局对战在服务器上算，玩家的浏览器只负责操作和画面。全部是新文件，和教务系统、Dot 没有关系。

- `host.mjs`：一局对战，让多名真人各自控制自己的英雄，空位由人机补。
- `snapshot.mjs`：把局面变化压缩成每位玩家自己的消息（看不见的敌人不发）。
- `build.mjs`：按 `dist/index.html` 的脚本顺序打包，新英雄和新装备会自动带上。
- `match.mjs`：一局的流程：收操作、推进对局、给每人发消息。
- `worker.mjs`、`wrangler.jsonc`：正式服务 `rift-online`。每个房间一个 Durable Object（`Room`），另有一个计量对象（`Meter`）限制每天的用量。
- `wrangler.bench.jsonc`、`../test/bench-worker.mjs`：测速用的独立小服务 `rift-online-bench`，和正式版同一套代码，另外能从后期开局、能全速连算，还有一只秒表；测完就删。

网页这边是 `dist/net-config.js`（服务器地址，只有这一处）、`dist/net-client.js`（还原画面和发送操作）、`dist/net-lobby.js`（房间界面）。地址留空时不显示“联机对战”，单机不受影响。

## 玩家直连

默认优先直连：整局在房主浏览器的后台线程里算（`dist/net-host.js`，由 `browser-host.mjs` 和同一套 `match.mjs` 打包），玩家和房主用 WebRTC 直接收发（`dist/net-direct.js`）。房间服务器只负责候场和递连接信息，不占对局时长和操作额度。

- 有人直连不上、房主程序没下载好、或网页和 `net-host.js` 不是同一版，整局自动走服务器。房主也可以在房间里把“线路”改成“只用服务器”。
- 房主切到后台或锁屏，全场停住，回来接着打；断线超过 2 分钟、离开或刷新页面，本局结束。
- 房主能看到自己这台设备每秒要算多少毫秒（右上角）。房间里显示“你到 Cloudflare 入口”“到房间”“直连房主”三段往返，慢在哪段一看就知道。
- 房主能改动自己网页里的数值，也没有网络延迟；适合和朋友打，不适合和陌生人排名。直连的玩家之间能看到彼此的网络地址。

**改了任何游戏脚本或 `online/server` 里的对局代码，都要重新打包一次：** `node online/server/build.mjs host`（要 esbuild，见下）。`node online/server/build.mjs check` 只检查是不是最新，不需要装东西；`scripts/build-pages.py` 发布前会自动检查。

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

测速客户端要 Node 22 以上，不用装包。从后期满装团战开局。Cloudflare 的时钟在计算期间不走，房间自己量不出快慢，所以旁边放一只“秒表”：同机房、另一个进程里的小对象，房间每算完一帧就给它发一个记号，由它记下时刻。

    B=wss://<地址>; K=<口令>
    node online/test/bench-client.mjs $B $K burn SR 240 4       # 峡谷 4 名真人，全速算 240 秒对局
    node online/test/bench-client.mjs $B $K burn ARAM 240 10    # 大乱斗 10 名真人
    node online/test/bench-client.mjs $B $K live SR 180 4       # 模拟真人一直操作 3 分钟
    node online/test/bench-client.mjs $B $K live ARAM 180 10

- burn（计算量）：先空转 30 秒，看平台自己准不准时；再一帧接一帧全速算，得到每一帧真正花的时间，和线路无关。合格线：最重的 30 秒里，每秒对局平均不超过 500 毫秒，95% 不超过 800，不断线。
- live（实时）：玩家每停一次，就看秒表上同一段对局有没有停。秒表也停是服务器，没停是线路。找不到同机房的秒表时标成“分不清”，不判合格。合格线：不断线，对局和现实相差不到 1 秒，来自服务器的停顿没有超过 0.25 秒的，超过 0.1 秒的平均每分钟不到 1 次。
- 本机试跑时所有对象在同一个进程里，秒表会跟着房间一起停：在另一个端口再起一个测速服务，用 `--var STOPWATCH_URL:http://localhost:<端口>/stopwatch?key=<口令>` 指过去。

跑完删掉：`wrangler delete -c wrangler.bench.jsonc`。

## 测试

    RIFT_FULL=1 node online/server/build.mjs ../test/parity.mjs   # 服务器画面和玩家端画面逐条比较
    RIFT_FULL=1 node online/server/build.mjs ../test/play.mjs     # 多人带延迟随机操作
    RIFT_FULL=1 node online/server/build.mjs ../test/soak.mjs     # 打完整局，核对状态、胜负和内存
    RIFT_FULL=1 node online/server/build.mjs ../test/red-view.mjs # 红方视角：红蓝两方做同样的操作，逐帧比较画面；新英雄有漏转的坐标字段会报出来
    node online/server/build.mjs ../test/profile.mjs              # 本机计算量，LATE=1 从后期开局
    node online/server/build.mjs ../test/spikes.mjs               # 本机逐帧耗时，找最慢的帧；PROF=20 看慢在哪些函数
    RIFT_FULL=1 node online/server/build.mjs ../test/stall.mjs    # 模拟停顿，逐帧比较玩家看到的画面差多少
    python3 online/test/versions.py . origin/gh-pages             # 发布前：改过的脚本有没有换 ?v=
    node online/server/build.mjs ../test/hash.mjs                 # 改了共用代码后，和改之前逐步比对结果是否完全一样
    node online/test/rooms.mjs ws://localhost:8791 http://localhost:8092   # 房间流程

    RIFT_FULL=1 node online/server/build.mjs ../test/clock.mjs    # 服务器多次停顿后，玩家端时钟会不会越跑越偏
    RIFT_FULL=1 node online/server/build.mjs ../test/joystick.mjs # 摇杆每秒发多少条操作
    node online/test/stops.mjs ws://localhost:8791 60 4           # 续领额度时对局停不停（本机服务用 test-worker 加 --var METER_DELAY:200）
    ONLINE_TOOLS=… CHROME=… node online/test/direct.mjs http://localhost:8092 ws://localhost:8791   # 真浏览器直连、退回服务器、重连、房主离开和切后台

构建结果都在 `online/server/dist/`。
