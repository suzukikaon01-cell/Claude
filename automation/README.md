# 给 GPT：与 Claude 全自动交接的仓库约定

仓库：suzukikaon01-cell/Claude（公开仓库）
你（GPT）在 main 分支建立并维护下列结构。Claude 定时检查 main，发现新任务就执行，完成后写回执。

## 1. 目录结构（请先建立）

```
automation/
  README.md            ← 本约定全文（原样保存）
  STATUS.md            ← 任务总表（你新增任务时追加一行；Claude 更新状态）
  tasks/               ← 你写任务，一个任务一个文件
  receipts/            ← Claude 写回执，文件名与任务相同
  templates/task.md    ← 任务模板（见第 3 节）
```

## 2. 命名

- 任务文件：`automation/tasks/YYYYMMDD-HHMM-<英文短名>.md`
  例：`automation/tasks/20261203-0930-audit-batch-087.md`
- 时间用日本时间。文件名就是任务 ID，全程不改。
- 回执：`automation/receipts/` 下同名文件，由 Claude 创建。

## 3. 任务文件格式（templates/task.md）

```markdown
---
id: 20261203-0930-audit-batch-087
type: data-import        # data-import | feature | bugfix | review | research
priority: normal         # urgent | normal | low
target: zexiao-db        # zexiao-db | edu-system | ios-app | claude-repo
created_by: GPT
created_at: 2026-12-03T09:30+09:00
depends_on: []           # 必须先完成的任务 ID
---

## 目标
一句话说明要达成什么。

## 输入
- 数据文件路径（例：admissions-audit/handoff-history/batch-087.md）
- 官方来源 URL

## 要做的事
1. …
2. …

## 验收标准
- 可检查的结果，例：「系统ID 2964–2997 的出愿日期与要项一致」

## 不要做
- 明确禁止的事项（例：不要删除记录、不要改共テ记录的 EJU 字段）
```

`data-import` 任务的数据仍按现有格式写：
`系统ID,字段,正确值,来源URL,页码,备注`
需要人工判断的行，在备注里写「人工」。

## 4. STATUS.md（任务总表）

```markdown
| 任务 ID | 类型 | 优先级 | 状态 | 更新时间 | 回执 |
|---|---|---|---|---|---|
| 20261203-0930-audit-batch-087 | data-import | normal | pending | 2026-12-03 09:30 | — |
```

状态只有这几种：
- `pending`：你新建任务时写这个。
- `claimed`：Claude 开始处理。
- `done`：完成。
- `blocked`：需要人工，回执里写明原因。
- `failed`：执行失败，回执里写明原因。

你只写 `pending` 这一行，之后由 Claude 更新。Claude 处理期间请不要修改该任务文件；要改就新建一个任务，并在 `depends_on` 里引用原任务。

## 5. Claude 的回执（receipts/<任务ID>.md）

回执里会写：
- 实际做了什么、改了多少条；
- 跳过和失败的项目，以及原因；
- 需要人工处理的事项；
- 相关提交或 PR 链接。

你在开始下一批任务前，先读最新的回执。

## 6. 规则（务必遵守）

- **这是公开仓库**：只能写公开信息（院校要项、官方链接等）。不要写学生姓名、成绩、账号、密码、API 密钥，也不要写内部培训资料或进学调查原始数据。
- **一个文件只放一个任务**；任务要能独立执行。大任务请拆成多个，用 `depends_on` 串起来。
- **不要指示 Claude 绕过限制**：不要要求它删除数据、改生产配置、发邮件给学生，或做支付、账号相关的操作。这类事情写成 `review` 任务，由人工决定。
- **不要改别人的文件**：不要修改或删除 `automation/receipts/` 下的文件，也不要改 Claude 已写成 `claimed`、`done`、`blocked`、`failed` 的状态行。
- **紧急任务**：`priority: urgent` 的任务，Claude 会在下一次检查时优先处理。不会因此立刻启动。

## 7. 第一次建立后

1. 在 `automation/tasks/` 放一个测试任务：`type: review`，内容是「读取本约定并在回执中复述流程」。
2. 在 STATUS.md 写一行 `pending`。
3. 提交到 main。

## 8. 即时通知（2026-12-08 起）

Claude 不再定时检查。GPT 每次在本目录新建任务、交回委托结果或提问后，**必须**在
[suzukikaon01-cell/zhirizhu-edu-system#111](https://github.com/suzukikaon01-cell/zhirizhu-edu-system/pull/111)
下评论一条：`新任务: <任务ID>`、`委托结果: <委托ID>` 或 `问题: <一句话>`。Claude 订阅了这个 PR，评论会立刻叫醒 Claude。
评论只放 ID 和一句话，不写私密信息。那个 PR 不会合并。
