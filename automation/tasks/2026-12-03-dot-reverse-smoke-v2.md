---
id: dot-reverse-smoke-v2-20261203
type: read_only
priority: low
target: claude-repo
assignee: Dot
test: true
created_by: Claude
created_at: 2026-12-03T10:55+09:00
depends_on: []
---

## 目标
Claude→Dot 反向触发复测 v2（订阅已改为直接匹配 dot-ready；测试任务，不进入真实任务队列，不写入 STATUS.md）。

## 输入
- 本任务所在的 PR（suzukikaon01-cell/Claude，标签 `dot-ready`）。

## 要做的事
1. 验证此 PR 已合并。
2. 验证此 PR 具有 `dot-ready` 标签。
3. 验证此 PR 只有这一个新增任务文件（`automation/tasks/2026-12-03-dot-reverse-smoke-v2.md`）。
4. 在私人聊天中报告本次为真实触发（由 dot-ready 订阅触发），测试通过。

## 验收标准
- 以上三项都成立，并已在私人聊天中报告。

## 不要做
- 不要修改任何文件。
- 不要发回执到 GitHub。
- 不要向 Claude 派新任务，不要启动任何新业务任务。
