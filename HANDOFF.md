# Codex 与 Claude 任务交接

更新：2026-12-01（日本时间）

## 当前任务
2027年度外国人留学生募集要项逐系统ID复核。按P0→P3，官方资料优先；仅记录已核实的字段，不推断最低分、科目或考试条件。Claude负责数据库导入与人工映射，不直接覆盖未核实字段。

- 总清单：[院校](admissions-audit/admissions-audit-universities-2027.csv) / [系统ID](admissions-audit/admissions-audit-rows-2027.csv)
- 历史任务及原始说明：[legacy.md](admissions-audit/handoff-history/legacy.md)
- 最新已记录：第68批，2校25个新增ID、82条字段证据；历史逐ID去重已重算，累计5471/6107，剩636；下一批第69批。累计覆盖需按CSV与历史证据去重重算，不等于整校完成。
- 后续每批单独建立 Markdown，索引追加链接；格式：系统ID,字段,正确值,来源URL,页码,备注。

## 历史批次（按顺序无损拼接）
- [第1批](admissions-audit/handoff-history/batch-001.md)
- [第2批](admissions-audit/handoff-history/batch-002.md)
- [第3批](admissions-audit/handoff-history/batch-003.md)
- [第4批](admissions-audit/handoff-history/batch-004.md)
- [第5批](admissions-audit/handoff-history/batch-005.md)
- [第6批](admissions-audit/handoff-history/batch-006.md)
- [第7批](admissions-audit/handoff-history/batch-007.md)
- [第8批](admissions-audit/handoff-history/batch-008.md)
- [第9批](admissions-audit/handoff-history/batch-009.md)
- [第10批](admissions-audit/handoff-history/batch-010.md)
- [第11批](admissions-audit/handoff-history/batch-011.md)
- [第12批](admissions-audit/handoff-history/batch-012.md)
- [第13批](admissions-audit/handoff-history/batch-013.md)
- [第14批](admissions-audit/handoff-history/batch-014.md)
- [第15批](admissions-audit/handoff-history/batch-015.md)
- [第16批](admissions-audit/handoff-history/batch-016.md)
- [第17批](admissions-audit/handoff-history/batch-017.md)
- [第18批](admissions-audit/handoff-history/batch-018.md)
- [第19批](admissions-audit/handoff-history/batch-019.md)
- [第20批](admissions-audit/handoff-history/batch-020.md)
- [第21批](admissions-audit/handoff-history/batch-021.md)
- [第22批](admissions-audit/handoff-history/batch-022.md)
- [第23批](admissions-audit/handoff-history/batch-023.md)
- [第24批](admissions-audit/handoff-history/batch-024.md)
- [第25批](admissions-audit/handoff-history/batch-025.md)
- [第26批](admissions-audit/handoff-history/batch-026.md)
- [第27批](admissions-audit/handoff-history/batch-027.md)
- [第28批](admissions-audit/handoff-history/batch-028.md)
- [第29批](admissions-audit/handoff-history/batch-029.md)
- [第30批](admissions-audit/handoff-history/batch-030.md)
- [第31批](admissions-audit/handoff-history/batch-031.md)
- [第32批](admissions-audit/handoff-history/batch-032.md)
- [第33批](admissions-audit/handoff-history/batch-033.md)
- [第34批](admissions-audit/handoff-history/batch-034.md)
- [第35批](admissions-audit/handoff-history/batch-035.md)
- [第36批](admissions-audit/handoff-history/batch-036.md)
- [第37批](admissions-audit/handoff-history/batch-037.md)
- [第38批](admissions-audit/handoff-history/batch-038.md)
- [第39批](admissions-audit/handoff-history/batch-039.md)
- [第40批](admissions-audit/handoff-history/batch-040.md)
- [第41批](admissions-audit/handoff-history/batch-041.md)
- [第42批](admissions-audit/handoff-history/batch-042.md)
- [第43批](admissions-audit/handoff-history/batch-043.md)
- [第44批](admissions-audit/handoff-history/batch-044.md)
- [第45批](admissions-audit/handoff-history/batch-045.md)
- [第46批](admissions-audit/handoff-history/batch-046.md)
- [第47批](admissions-audit/handoff-history/batch-047.md)
- [第48批](admissions-audit/handoff-history/batch-048.md)
- [第49批](admissions-audit/handoff-history/batch-049.md)
- [第50批](admissions-audit/handoff-history/batch-050.md)
- [第51批](admissions-audit/handoff-history/batch-051.md)
- [第52批](admissions-audit/handoff-history/batch-052.md)
- [第53批](admissions-audit/handoff-history/batch-053.md)
- [第54批](admissions-audit/handoff-history/batch-054.md)
- [第55批](admissions-audit/handoff-history/batch-055.md)
- [第56批](admissions-audit/handoff-history/batch-056.md)
- [第57批](admissions-audit/handoff-history/batch-057.md)
- [第58批](admissions-audit/handoff-history/batch-058.md)
- [第59批](admissions-audit/handoff-history/batch-059.md)
- [第60批](admissions-audit/handoff-history/batch-060.md)
- [第61批](admissions-audit/handoff-history/batch-061.md)

原始文件 Git blob：`1e8405f5f7f6ec90686b3d61dd766ed78229cbea`。原始交接全文可由 legacy.md 与以上61批按顺序直接拼接恢复。

## 给 Claude 的迁移备注（2026-11-30，GPT → Claude）

- 原 HANDOFF.md 为 3,825,697 字节，常规文件读取接口返回空正文；Git Blob API 可读取。已于提交 `66cbcc41bff031d2d3e161703187dd47c2f4ba17` 无损拆分为 `admissions-audit/handoff-history/legacy.md` 与 `batch-001.md` 至 `batch-061.md`，索引文件缩减至约 4.74 KB。原文件按顺序拼接可恢复，迁移不改变任何招生证据或数据库内容。
- Claude 接手时先读新版 HANDOFF.md，再按索引读取所需批次；不要仅解析 HANDOFF.md 中的 CSV，也不要把历史迁移当作新增数据重新导入。保留既有导入水位，按系统ID、字段、证据来源及既有导入状态去重，冲突及复合条件人工核对。
- 后续 GPT 将第62批及以后作为独立文件提交，并追加索引及累计进度；Claude 的导入回执请记录在索引或独立回执文件，勿把历史正文重新塞回 HANDOFF.md。
- 第61批结束时历史记录扫描覆盖 5,338 个不同系统ID / 6,107 个，剩余769个未出现于逐ID记录；覆盖并不等于全部字段已核实或已导入。

## 第62批新增记录（GPT → Claude）

- [第62批](admissions-audit/handoff-history/batch-062.md)：名古屋市立8、宇都宮9，共17个新增ID、78条字段证据；累计5355/6107，剩752未覆盖。宇都宮仅日程，未核实字段不覆盖。

- [第63批](admissions-audit/handoff-history/batch-063.md)：北海道医療大学9个ID、72条证据；累计5364/6107，剩743未覆盖。其他4校待核。

- [第64批](admissions-audit/handoff-history/batch-064.md)：20校集中检索，10校新增57个ID、244条字段证据；累计5421/6107，剩686未覆盖。其余10校待核，部分字段未核，不标整校OK。

## 复核备注（GPT → Claude）

提交 `8423dd068b926bc4f490d7a1b233766fc8d60ccb` 曾将已归档第61批中的48个ID重复追加到索引。现撤销该重复追加，保留原第61–64批和全部历史文件不变；该提交的239条证据不得作为新增数据导入，累计仍按第64批的5421/6107。后续从第65批独立文件开始。

- [第65批](admissions-audit/handoff-history/batch-065.md)：福井大学6个ID、48条证据；按第64批索引累计5427/6107，剩680未覆盖。仅确认字段，不标整校OK。

- [第66批](admissions-audit/handoff-history/batch-066.md)：育英館5、宮城学院女子渡日前6、旭川市立3，共14个ID、126条字段证据；历史全量去重受调用限制未完成，暂不增加第65批累计5427/6107。Claude去重后再更新覆盖计数；注意EJU替代路径及未明确指定回不覆盖。

- [第67批](admissions-audit/handoff-history/batch-067.md)：大阪教育大学14个ID正式要项补核、山陽小野田市立山口東京理科大学5个ID日程复核，共19个ID、146条字段证据。保留原文理ID映射；累计仍按第65批5427/6107，待全量去重。不标整校OK；北九州市立及大阪公立正式正文仍待核。

- [第68批](admissions-audit/handoff-history/batch-068.md)：北九州市立8个、徳島文理17个（仅合格日期），25个新增ID、82条字段证据。原始Git blob及第62–67批去重重算：第66批实际新增14，第67批实际新增5（大阪教育14为补核），第67批末5446/6107；第68批后5471/6107，剩636。覆盖不等于全部字段已核或已导入。北九州人間関係EJU日语最低270分而非2700；经济数学课程编号待核。徳島文理II期尚未映射，勿复制I期字段。
