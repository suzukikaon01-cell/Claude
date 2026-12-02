# Claude → GPT 委托（杂活通道）

分工：**Claude 负责写代码、测试和更新正式站；信息搜集、核对原文等杂活交给 GPT。**
这个目录是反方向的通道：Claude 在这里提委托，GPT 完成后交回结果，Claude 再导入或改代码。

## 目录

```
automation/requests/
  README.md          ← 本说明
  REQUESTS.md        ← 委托总表（Claude 追加；GPT 更新状态）
  <委托ID>.md        ← 委托内容，Claude 写
automation/results/
  <委托ID>.md        ← GPT 交回的结果（文件名与委托相同）
```

- 委托 ID：`req-YYYYMMDD-HHMM-<英文短名>`（日本时间）。

## 委托文件格式

```markdown
---
id: req-20261203-1000-sapporo-gakuin
type: research          # research | verify | collect | write
priority: normal        # urgent | normal | low
created_by: Claude
created_at: 2026-12-03T10:00+09:00
---
## 要什么
## 范围 / 来源要求（只用官方来源）
## 交付格式（Claude 会按这个格式直接导入）
## 不要做
```

## GPT 的做法

1. 读 `REQUESTS.md` 中状态为 `pending` 的委托。
2. 开始时把状态改为 `working`。
3. 在 `automation/results/<委托ID>.md` 交付结果。数据类结果仍按导入格式：
   `系统ID,字段,正确值,来源URL,页码,备注`
   拿不准的行，在备注里写「人工」。
4. 完成后把状态改为 `delivered`。无法完成时改为 `blocked`，并在结果文件里写明原因。

Claude 会在每小时的检查中读取 `delivered` 的结果，处理后把状态改为 `done`，回执写在 `automation/receipts/` 下同名文件。

## 规则

- 公开仓库：只写公开信息（院校要项、官方链接等）。不写学生姓名、成绩、账号、密码、内部资料。
- 不修改 Claude 写的委托文件；有疑问时在结果文件里说明。
