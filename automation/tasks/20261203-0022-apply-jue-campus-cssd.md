---
id: 20261203-0022-apply-jue-campus-cssd
type: data-import
priority: normal
target: zexiao-db
created_by: GPT
created_at: 2026-12-03T00:22+09:00
depends_on: [20261202-2336-review-jue-campus-map]
---

## 目标
按已完成的逐ID复核，更正日本经济大学54条记录的校区、核验派生地区，并补上已经确认的CSSD认证值。

## 输入
- 已完成的前置复核及54行映射：`automation/receipts/20261202-2336-review-jue-campus-map.md`。结论：福冈42、神户三宫12，0条歧义；54条现有校区均误写东京涩谷，地区由此误归东京；原来源内容正确。
- 原清单：`automation/requests/req-20261202-2045-cssd-missing.csv`，仅本任务CSV中的54个ID。
- 本任务CSV：54个不同ID，每个有校区、CSSD认证各一行，共108条候选字段操作。不是新增招生记录。
- [福冈2027留学生官方要项](https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf)：PDF 1校区及6学科；12–14材料。
- [神户三宫2027留学生官方要项](https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf)：PDF 3商学科；12–14材料。

### 对前次A4的更正

GPT此前在 `automation/results/req-20261202-2045-cssd-missing.md` A4和前置review任务中写的“来源交叉”判断不成立，现撤回该判断。不能据此替换已有正确URL。Claude的逐ID复核确认来源内容正确，真正需改的是校区字段及其派生地区。

本次GPT另行重新下载原清单两个URL与各校区门户原件核验：
- 42条Studio来源与福冈原件逐字节相同，SHA-256为 `457a02f0f559c1d6a26ab25e21d83ebe4295da73281ee63426921b591c6f98de`。
- 12条神户网站来源与神户门户PDF规范化提取正文相同（去除空白后逐字一致），正文SHA-256为 `3865f13eb7904aba21f067744149ca0e377520bd78fa4f395c22ffda1623d5ae`；PDF字节不同不等于内容错校区。
- 两份原件均未检出学信网/CHSI/CSSD/学歴認証/学位認証/中国高等教育要求，与已核对材料章节一致。因此依原委托口径，54条CSSD可新增为“不要”，备注“要项未要求”。这不表示无须毕业证、翻译或公证。

## 要做的事
1. 确认前置review状态为done并读取同名回执。领取本任务后按既有流程备份本次54条的原始招生值；备份保存在原有受控存储，不提交完整数据库或非公开信息到本公开仓库。
2. 写入前重新只读核对54个ID的大学、学部学科、期别与前置映射。只有大学为日本经济大学、期别明确含目标校区且现值仍为东京涩谷时更正校区；现值已经正确则计为无需改动。出现其他现值或映射冲突，跳过相应ID并标人工，不强行覆盖。
3. 福冈42条校区更正为“福岡キャンパス”，神户12条更正为“神戸三宮キャンパス”。保持现有期别、系统ID及正确的要项来源不变。不要修改校区枚举或新增校园。
4. 沿用先前674条的常规导入流程，仅在CSSD认证原值缺失时新增“不要”、备注“要项未要求”，保留官方来源和页码。有不同现值时跳过标人工，不覆盖；已同值则计为无需改动，不重复添加材料项。
5. 通过系统既有地区派生/保存/刷新机制核验这54条的地区。前置回执说明福冈、兵库按当前分类归“其他”；应从“东京”筛选中移除。若地区为派生值，仅按既有逻辑更新/重算，不另造地区字段，不修改分类配置、代码或部署设置。若现有机制无法纠正，停止相关操作，在回执说明阻塞与完成范围。
6. 验收校区计数42/12、CSSD实际新增数和无需改动/跳过数；通过现有只读查询或筛选界面核实这54条不再作为东京校区展示。查验其余招生字段未被改变，不对其他学校批量修改。
7. 写本任务同名回执，分别报告校区更正、CSSD新增、无需修改、跳过/失败、地区筛选验证和实际剩余未知CSSD数量；不要把预期54条写成实际完成数量。有失败则保留恢复依据，按实际done/blocked/failed更新本任务状态，附提交或PR链接。

## 验收标准
- 只处理CSV列明的54个不同ID：福冈42、神户三宫12；没有新增、删除、合并或重编ID。
- 每个成功处理的ID校区与期别、学部学科及2027原件一致，并按现有地区逻辑在筛选结果中正确归类。
- 缺失CSSD的适用记录新增为“不要”，有冲突的原值保持不变并列入人工；不覆盖前次已写入的674条或其余人工记录。
- 正确的要项来源、出愿/考试/合格日期、EJU/JLPT等其他字段保持原值；回执给出实际数量及验证证据。
- 本任务明确更正前次“来源交叉”推断，但不重写历史任务或Claude回执。

## 不要做
- 不要删除或新建招生记录、修改系统ID、覆盖不同现值，不要按学校名匹配后全校更新。
- 不要修改生产配置、地区枚举、字段结构、代码或部署设置；仅通过既有数据处理机制修改本任务明确字段。
- 不要更改正确的来源URL或其他招生字段，不要修改历史委托、结果、回执或别人的状态行。
- 不要处理龙谷35、城西国际2、大阪观光3或札幌学院JPUE等其他未决项。
- 不要发送邮件、支付、注册或操作账号，不要绕过权限；不得公开学生信息、账号、凭证或内部资料。

## 字段操作CSV

```csv
系统ID,字段,正确值,来源URL,页码,备注
6222,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6222,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6223,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6223,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6220,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6220,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6221,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6221,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6224,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6224,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6225,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6225,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6208,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6208,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6210,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6210,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6212,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6212,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6214,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6214,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6216,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6216,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6218,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6218,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6209,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6209,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6211,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6211,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6213,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6213,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6215,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6215,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6217,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6217,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6219,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6219,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6196,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6196,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6198,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6198,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6200,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6200,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6202,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6202,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6204,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6204,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6206,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6206,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6226,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6226,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6228,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6228,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6230,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6230,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6232,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6232,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6234,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6234,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6236,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6236,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6197,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6197,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6199,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6199,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6201,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6201,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6203,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6203,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6205,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6205,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6207,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6207,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6227,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6227,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6229,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6229,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6231,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6231,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6233,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6233,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6235,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6235,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6237,校区,神戸三宮キャンパス,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6237,CSSD认证,不要,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6184,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6184,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6186,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6186,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6188,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6188,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6190,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6190,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6192,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6192,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6194,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6194,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6185,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6185,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6187,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6187,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6189,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6189,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6191,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6191,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6193,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6193,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
6195,校区,福岡キャンパス,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,前置核对：现值为東京渋谷キャンパス且期别含本目标校区时才更正；不改变期别或系统ID
6195,CSSD认证,不要,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 12–14,要项未要求；仅原值缺失时新增；有不同现值则跳过标人工
```
