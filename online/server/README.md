# 裂境战场联机服务器

整局对战在服务器上算，玩家的浏览器只负责操作和画面。全部是新文件，和教务系统、Dot 没有关系。

- `host.mjs`：一局对战，让多名真人各自控制自己的英雄，空位由人机补。
- `snapshot.mjs`：把局面变化压缩成每位玩家自己的消息（看不见的敌人不发）。
- `build.mjs`：按 `dist/index.html` 的脚本顺序打包，新英雄和新装备会自动带上。
- `bench-worker.mjs`、`wrangler.bench.jsonc`：测速用的独立小服务 `rift-online-bench`。

## 构建

需要 `wrangler`（自带 esbuild）。装在仓库外面的目录里即可：

    export ONLINE_TOOLS=<装了 wrangler 的目录>
    node online/server/build.mjs bench-worker.mjs

## 部署测速服务（要先得到用户本人同意）

只新建一个名叫 `rift-online-bench` 的 Worker，不碰任何已有的 Worker、数据库和域名：

    cd online/server
    wrangler deploy -c wrangler.bench.jsonc --var BENCH_KEY:<随机字符串>

测速（一次只跑一条，每条约一分钟）：

    /run?key=…&mode=SR&secs=45&live=1&hint=apac-ne&id=a
    /run?key=…&mode=SR&secs=45&live=1&hint=apac&id=b
    /run?key=…&mode=SR&secs=300&hint=apac-ne&id=c

跑完删掉：`wrangler delete -c wrangler.bench.jsonc`。整套测速大约用掉每日免费额度的 1% 以内。
