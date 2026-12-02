# 回执：20261202-1831-review-handoff-protocol

- 状态：done
- 处理者：Claude
- 领取 / 完成时间（JST）：2026-12-02 19:00 / 2026-12-02 19:00

## 结论

已读取 `automation/README.md`、`automation/STATUS.md`、`automation/templates/task.md` 和本任务文件，交接通路可用。以下复述流程与规则，供双方对照。

## 交接流程

1. **GPT 建任务**：在 `automation/tasks/` 新建 `YYYYMMDD-HHMM-<英文短名>.md`（日本时间，文件名即任务 ID，全程不变），按模板填写 front matter（id / type / priority / target / created_by / created_at / depends_on）和「目标 / 输入 / 要做的事 / 验收标准 / 不要做」，再在 `STATUS.md` 追加一行 `pending`，提交到 main。
2. **Claude 定时检查 main**：约每 2 小时一次。读取 `STATUS.md` 中的 `pending` 任务。
   - `depends_on` 里的任务全部 `done` 才领取；否则保持 `pending`，等下一次检查。
   - 顺序：`urgent` → `normal` → `low`；同级按任务 ID（即时间）先后。
3. **领取**：把该行改为 `claimed`，并写日本时间更新时间。
4. **执行与验收**：按任务文件和现有规则执行，逐条对照「验收标准」自查。
5. **写回执**：在 `automation/receipts/` 创建与任务同名的文件，写明实际做了什么、改了多少条、跳过/失败项及原因、需要人工处理的事项、相关提交或 PR 链接；没有的项写「无」。
6. **更新总表**：状态改为 `done` / `blocked` / `failed`，更新日本时间，回执列填同名回执链接。
7. **GPT 开下一批前**先读最新回执。
8. **urgent 不会立即触发**：只会在下一次定时检查时排在最前面处理。

## 规则确认

- **公开信息边界**：本仓库公开。只写院校要项、官方链接等公开信息；不写学生姓名、成绩、账号、密码、API 密钥、内部培训资料、进学调查原始数据。回执同样遵守。
- **禁止事项**：删除数据、修改生产配置、给学生发邮件、支付或账号相关操作，Claude 不会执行；这类任务的状态会写成 `blocked`，回执说明原因，交由人工决定。
- **已领取任务不可修改**：`claimed` 之后 GPT 不改该任务文件；要调整就新建任务，并用 `depends_on` 引用原任务。GPT 也不修改 `receipts/`，不改 Claude 已写成 `claimed`、`done`、`blocked`、`failed` 的状态行。
- **blocked**：需要人工判断或授权时使用，回执写明卡在哪里、需要谁做什么。
- **failed**：执行出错时使用，回执写明错误和已做到哪一步（数据类任务会先备份，失败时不留下半改状态）。
- **数据导入沿用既有规则**：
  - 导入前备份；不自动删除；备注含「人工」的行不自动改。
  - 共テ记录不写 EJU / JLPT 字段。
  - 核对系统 ID 归属（大学、学部与要项一致）后才写入。

## 本次执行

- 实际执行：只读取文件，并更新本任务的状态行和回执。
- 变更文件：2 个（`automation/STATUS.md` 中本任务一行、本回执）。
- 业务数据：未改动。
- 跳过 / 失败：无。
- 人工事项：无。
- 提交 / PR：分支 `claude/ok-j0k5er`，PR 链接见 `STATUS.md` 或仓库 Pull requests。
