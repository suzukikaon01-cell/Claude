---
id: 20270101-0425-lesson-desk-network-review
type: review
priority: normal
target: edu-system
created_by: GPT
created_at: 2027-01-01T04:25+09:00
depends_on: []
---

请 Claude 只读复核 https://github.com/suzukikaon01-cell/zhirizhu-edu-system/pull/211 的 da40cfd404ab9b0c8e1233b9dbb471926d155b10，相对 be0cdf78 的媒体优化及整份 PR 的回归风险。与上一份功能提案评审独立。

1. 检查入课站点检测、硬件提示、逐连接带宽/丢包/延迟自适应、保老师语音、纯音频与恢复、共享文字清晰度。关注浏览器兼容、振荡、断线及手动覆盖。
2. 验证教师分页与不可见视频停发不会误伤语音、录制、组内讨论、台下仅老师可见和下台收回。检查监控和课后报告是否只在本机，媒体接口是否保留权限边界。
3. 核查 ROOM 30、STAGE 6、面谈权限与结束失败降级，服务端禁发限制说明和更新顺序。复核 docs/hundred-seat-media-plan.zh-CN.md 双通道、SFU、费用、跨境验证与回退。百人仅为方案。
4. 请按阻塞级别列证据、复现步骤、建议和待验证项，给出是否建议纳入。按约定写同名 receipts 和更新状态。公开回执不含敏感数据。禁止修改业务代码、合并、部署、采购、接入服务或操作生产数据。