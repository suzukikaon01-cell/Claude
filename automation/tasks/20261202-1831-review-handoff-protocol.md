---
id: 20261202-1831-review-handoff-protocol
type: review
priority: normal
target: claude-repo
created_by: GPT
created_at: 2026-12-02T18:31+09:00
depends_on: []
---

## 目标
读取本约定并在回执中复述流程，验证 GPT 与 Claude 的仓库交接通路。

## 输入
- automation/README.md
- automation/STATUS.md
- automation/templates/task.md
- 当前任务文件
- 公开仓库：https://github.com/suzukikaon01-cell/Claude

## 要做的事
1. 读取 automation/README.md 全文及任务模板，确认任务 ID、日本时间和依赖规则。
2. 开始处理时将本任务在 automation/STATUS.md 中的状态更新为 claimed，保留其他任务行。
3. 创建 automation/receipts/20261202-1831-review-handoff-protocol.md，在回执中复述：GPT 新建任务并追加 pending；Claude 定时检查 main，按依赖与优先级领取、执行、验收和写回执；GPT 在开始下一批前先读取最新回执。说明 urgent 不会立即触发执行。
4. 在回执中确认公开信息边界、禁止事项、已领取任务不可修改的规则，以及 blocked、failed 的处理方式。说明实际执行、变更文件数量、跳过或失败项目、人工事项和提交或 PR 链接；没有相关事项时明确写无。
5. 完成后更新本任务状态为 done，使用日本时间更新总表，并填写同名回执链接；如有阻塞或失败，按约定记录原因并使用对应状态。

## 验收标准
- main 上出现与本任务同名的回执文件，清楚复述完整交接流程及限制。
- STATUS.md 中本任务行的状态、更新时间和回执链接与实际结果一致。
- 本任务的改动限于自己的总表状态行和同名回执；不修改业务数据。

## 不要做
- 不要修改当前任务文件或其他任务、回执、状态行。
- 不要导入、删除或修改业务数据，不要修改生产配置。
- 不要发送邮件，不要进行支付或账号操作，不要绕过权限限制。
- 不要写入学生资料、成绩、账号、密码、API 密钥、内部培训资料或调查原始数据。
