# Codex 与 Claude 任务交接

更新：2026-11-30（日本时间）

## 当前任务
2027年度外国人留学生募集要项逐系统ID复核。按P0→P3，官方资料优先；仅记录已核实的字段，不推断最低分、科目或考试条件。Claude负责数据库导入与人工映射，不直接覆盖未核实字段。

- 总清单：[院校](admissions-audit/admissions-audit-universities-2027.csv) / [系统ID](admissions-audit/admissions-audit-rows-2027.csv)
- 历史任务及原始说明：[legacy.md](admissions-audit/handoff-history/legacy.md)
- 最新已记录：第61批，新增86个ID、563条字段证据；大阪教育大学EJU及选考待补核。下一批第62批。累计覆盖需按CSV与历史证据去重重算，不等于整校完成。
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


## 2027 年度募集要项复核｜第 61 批（P3，2026-11-30）

新增宮崎大学12、島根大学10、群馬大学12、大阪教育大学14，共48个ID、239条字段证据。宫崎、岛根、群马关键PDF科目表截图核对；大阪教育只核对官方网页日程。宫崎地域资源创成官网10/1订正日语300分计算范围（PDF p10注仍为旧表述），12/25为入学手续截止；农学数学1/2不限，应用生命化学不要求TOEFL。岛根无需校内考试，理工TOEFL新旧制分值分开。群马网申和纸质材料日期不同，不把2/3当作网申截止；共同教育各专攻细节及其他校内考试内容尚待复核。大阪教育重复课程ID先保留，不自动合并。未标整校OK；未明确的分数及字段不覆盖。御茶水女子、鸟取、东京农工尚待逐ID核对。PDF页码为印刷页；复合条件人工映射。

### 宮崎大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
"5259","EJU科目","日本語,理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須；出题语言不限；另须TOEFL"
"5259","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","任选一回"
"5259","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須，不可替代"
"5259","考试内容","日语小论文90分钟（1000字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11–12",""
"5260","EJU科目","日本語,理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須；出题语言不限；另须TOEFL"
"5260","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","任选一回"
"5260","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須，不可替代"
"5260","考试内容","日语小论文90分钟（1000字以内）＋个人面试约20分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11–12",""
"5261","EJU科目","日本語,理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須；日语出题；另须TOEFL"
"5261","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","任选一回"
"5261","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須，不可替代"
"5261","考试内容","日语小论文90分钟（1000字以内）＋个人面试约20分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11–12",""
"5262","EJU科目","日本語,理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須；日语出题；不要求TOEFL"
"5262","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","任选一回"
"5262","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須，不可替代"
"5262","考试内容","日语小论文90分钟（1000字以内）＋个人面试约30分钟（含英语、化学、生物口试）","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11–12",""
"5263","EJU科目","日本語,理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須；出题语言不限；另须TOEFL"
"5263","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","任选一回"
"5263","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11","EJU必須，不可替代"
"5263","考试内容","日语小论文90分钟（1000字以内）＋个人面试约15分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_nou.pdf","11–12",""
"5264","EJU科目","日本語,総合科目或理科3选2,数学1或2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","10","EJU必須；出题语言不限"
"5264","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","10","任选一回"
"5264","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","10","EJU必須，不可替代"
"5264","考试内容","日语小论文100分钟（约1000字，可含汉字、英文阅读及计算）＋个人面试约15分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","10",""
"5264","EJU分数要求","日本語の聴解・聴読解と読解の合計300点以上","https://www.miyazaki-u.ac.jp/exam/department-exam/other/shihi.html","网页·2026-10-01修正通知","PDF第10页注2仍为旧表述；以官网订正为准"
"5264","合格发表","2026-12-04","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","13","原12/25为入学手续截止而非发表日"
"5264","出愿开始","2026-10-26","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_chi_re.pdf","卷首日程","网申开始；纸质材料11/2–11/5 17时必达，不混用"
"5265","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5265","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5265","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5265","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
"5266","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5266","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5266","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5266","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
"5267","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5267","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5267","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5267","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
"5268","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5268","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5268","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5268","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
"5269","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5269","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5269","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5269","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
"5270","EJU科目","日本語,理科3选2,数学2","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須；出题语言不限"
"5270","EJU指定回","25年11月回,26年6月回","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","任选一回"
"5270","JLPT","不可","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10","EJU必須，不可替代"
"5270","考试内容","日语小论文60分钟（800字以内）＋个人面试约30分钟","https://www.miyazaki-u.ac.jp/exam/R9_international_youkou_kou.pdf","10",""
```

### 島根大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
"2483","EJU科目","日本語,総合科目,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2483","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2483","EJU分数要求","日本語300点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2483","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2483","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2483","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2483","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2484","EJU科目","日本語,総合科目,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2484","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2484","EJU分数要求","日本語300点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2484","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2484","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2484","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2484","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2485","EJU科目","日本語,総合科目","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；综合科目出题语言可选"
"2485","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2485","EJU分数要求","日本語300点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2485","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2485","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2485","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2485","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2486","EJU科目","日本語,総合科目,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2486","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2486","EJU分数要求","日本語320点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2486","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2486","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2486","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2486","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2487","EJU科目","日本語,理科3选2,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2487","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2487","EJU分数要求","日本語320点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2487","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2487","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2487","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2487","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2488","EJU科目","日本語,理科3选2,数学2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2488","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2488","EJU分数要求","日本語240点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","另须TOEFL旧制42点以上或2026/1/21后新制3以上"
"2488","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2488","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2488","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2488","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2489","EJU科目","日本語,物理,化学,数学2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2489","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2489","EJU分数要求","日本語240点以上（記述を除く）","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","另须参加TOEFL，未在此处指定最低分"
"2489","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2489","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2489","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2489","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2490","EJU科目","日本語,生物及物理或化学,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2490","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2490","EJU分数要求","聴解・聴読解120点以上、読解120点以上、記述30点以上","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2490","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2490","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2490","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2490","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2491","EJU科目","日本語,理科3选2,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2491","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2491","EJU分数要求","聴解・聴読解120点以上、読解120点以上、記述30点以上","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2491","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2491","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2491","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2491","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
"2492","EJU科目","日本語,理科3选2,数学1或2","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2","必須；日语出题"
"2492","EJU指定回","24年11月回,25年6月回,25年11月回,26年6月回","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2492","EJU分数要求","聴解・聴読解120点以上、読解120点以上、記述30点以上","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","2",""
"2492","JLPT","不可","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","1–2","不能替代EJU"
"2492","考试内容","出愿材料及EJU等综合书审","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","可渡日前入学许可；理工、材料另有TOEFL条件"
"2492","考试日","不另设校内考试","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","非日期值，不自动写入日期栏"
"2492","合格发表","2026-10-01","https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf","5","11时"
```

### 群馬大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
"5150","EJU科目","日本語,数学1,総合科目","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5150","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5150","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5150","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5150","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5151","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5151","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5151","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5151","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5151","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5152","EJU科目","日本語,数学1,総合科目","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5152","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5152","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5152","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5152","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5153","EJU科目","日本語,数学1,総合科目","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5153","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5153","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5153","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5153","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5154","EJU科目","日本語,数学1或2,総合科目或理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5154","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5154","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5154","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5154","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5155","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；英语出题"
"5155","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5155","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5155","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5155","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5156","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5156","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5156","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5156","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5156","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5157","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5157","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5157","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5157","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5157","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5158","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5158","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5158","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5158","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5158","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5159","EJU科目","日本語,数学2,理科3选2","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题"
"5159","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5159","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5159","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5159","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5160","EJU科目","日本語,数学2,物理,化学","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题；另须2025年1月以后指定英语考试（TOEFL iBT、TOEIC L&R、IELTS、或群马大学实施的ITP/IP）"
"5160","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5160","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5160","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5160","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5160","考试内容","EJU＋外部英语成绩＋面试＋成绩证明书","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","29","各项综合判定；结果显著不良可不合格"
"5161","EJU科目","日本語,数学2,物理,化学","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","必須；日语出题；另须2025年1月以后指定英语考试（TOEFL iBT、TOEIC L&R、IELTS、或群马大学实施的ITP/IP）"
"5161","EJU指定回","26年6月回,26年11月回","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","两回均参加时由考生出愿指定一回"
"5161","JLPT","不可","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","1–2","不能替代EJU"
"5161","出愿开始","2027-01-12","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申9时起，纸质材料1/25开始受理"
"5161","出愿截止","2027-02-02","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","3","网申及缴费12时截止；纸质材料2/3必达；须分别记录，不可误把2/3作为网申截止"
"5161","考试内容","EJU＋外部英语成绩＋面试＋成绩证明书","https://www.gunma-u.ac.jp/wp-content/uploads/2026/09/2027shihiryu.pdf","29","各项综合判定；结果显著不良可不合格"
```

### 大阪教育大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
"2035","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2035","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2035","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2035","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2036","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2036","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2036","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2036","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2037","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2037","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2037","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2037","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2038","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2038","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2038","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2038","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2039","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2039","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2039","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2039","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2040","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2040","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2040","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2040","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2041","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2041","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2041","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2041","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2042","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2042","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2042","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2042","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2043","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2043","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2043","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2043","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2044","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2044","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2044","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2044","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2045","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2045","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2045","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2045","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2046","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2046","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2046","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2046","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2047","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2047","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2047","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2047","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2048","出愿开始","2026-12-16","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ","正式PDF详细科目尚待核对；本次仅日程证据"
"2048","出愿截止","2026-12-22","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2048","考试日","2027-01-31","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
"2048","合格发表","2027-02-05","https://osaka-kyoiku.ac.jp/admission/department/gakubu_shihiryu.html","网页·出願から入学までの流れ",""
```
