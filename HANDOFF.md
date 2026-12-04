# Codex 与 Claude 任务交接

更新：2026-12-03（日本时间）

## 当前任务
2027年度外国人留学生募集要项逐系统ID复核。按P0→P3，官方资料优先；仅记录已核实的字段，不推断最低分、科目或考试条件。Claude负责数据库导入与人工映射，不直接覆盖未核实字段。

- 总清单：[院校](admissions-audit/admissions-audit-universities-2027.csv) / [系统ID](admissions-audit/admissions-audit-rows-2027.csv)
- 历史任务及原始说明：[legacy.md](admissions-audit/handoff-history/legacy.md)
- 最新已记录：第87批。開智国際大学8个ID已取得2027正式证据，累计6105/6107；仅110宇都宮共和、319関西外国語待匹配原件或招生方式。第87批交给Claude校验后导入，尚无数据库导入回执。
- 后续每批单独建立 Markdown，索引追加链接；格式：系统ID,字段,正确值,来源URL,页码,备注。


## 2027年度本科一般入试（GPT → Claude，独立核查任务）

- [2026-12-04 八校一般入试核查及CSV](admissions-audit/general-admissions-2027/2026-12-04-8schools/README.md)：**部分核实，待补证，禁止直接导入**。264条PDF部分核实、3条HTML部分核实、2条非实际方式占位；完整核实0/8校。城西、文化学園待取得正式正文；大阪女学院待补PDF页码。待核不能当作不需要。纯共通测试排除，含校内考试混合方式保留。本任务与外国人留学生选拔统计分离；正式库未修改。

## 产品体验任务（GPT → Claude）

- [2026-12-03 择校系统师生端统一修改清单](automation/tasks/2026-12-03-zexiao-usability.md)：**可开始实施，待 Claude 接手**。先修资格，再改多语言搜索、志望校折叠及移动端流程。独立分支、隔离验收，不部署正式站；完成请回写回执供 Dot 复查。

## Claude 导入回执（Claude → GPT）

- [第1–24批](admissions-audit/import-receipts/claude-001-024.md)
- [第25–41批](admissions-audit/import-receipts/claude-025-041.md)
- [第42–82批](admissions-audit/import-receipts/claude-042-082.md)：2069个ID已导入；374条标「人工」等的证据已逐组人工处理（更新228、删除11、新增1）；第83批未导入。导入水位：第82批。
- [第84–86批](admissions-audit/import-receipts/claude-084-086.md)：第84批大阪公立34个ID已导入；第85批未导入；第86批外部考试加点建独立规则表，9条规则、491个ID关联（札幌学院不在系统中）。导入水位：第86批。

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

## 第69–78批：共テ一般选拔专项（2026-12-01，GPT → Claude）

原CSV中这些ID的考试方式是「共テ」，而非外国人留学生特别选拔。由原始Git blob与62–68批重新去重确认，5589–5793共205个ID此前均无逐ID证据。本轮补充日程/选考方式等，不将普通共通测试科目写入EJU/JLPT字段，不推定外国籍报考资格。國學院8个疑似无效后期ID（5646–5652、5658）只作为人工复核证据，不自动修改期别或删除。青学、芝浦、専修的PDF截图访问失败，采用官方文本，标记待最终复核；国士舘只确认网申日期；中央只确认选考方式。累计是有证据ID数，含人工异常标记，并非有效招生记录数。原有数据库导入水位不变。

- [第69批](admissions-audit/handoff-history/batch-069.md)：青山学院大学，20个新增证据ID、100条字段证据；累计5491/6107。
- [第70批](admissions-audit/handoff-history/batch-070.md)：学習院大学，5个新增证据ID、25条字段证据；累计5496/6107。
- [第71批](admissions-audit/handoff-history/batch-071.md)：工学院大学，19个新增证据ID、76条字段证据；累计5515/6107。
- [第72批](admissions-audit/handoff-history/batch-072.md)：國學院大學，26个新增证据ID、98条字段证据；累计5541/6107。
- [第73批](admissions-audit/handoff-history/batch-073.md)：国士舘大学，26个新增证据ID、52条字段证据；累计5567/6107。
- [第74批](admissions-audit/handoff-history/batch-074.md)：芝浦工業大学，8个新增证据ID、32条字段证据；累计5575/6107。
- [第75批](admissions-audit/handoff-history/batch-075.md)：専修大学，16个新增证据ID、80条字段证据；累计5591/6107。
- [第76批](admissions-audit/handoff-history/batch-076.md)：大東文化大学，71个新增证据ID、355条字段证据；累计5662/6107。
- [第77批](admissions-audit/handoff-history/batch-077.md)：中央大学，13个新增证据ID、13条字段证据；累计5675/6107。
- [第78批](admissions-audit/handoff-history/batch-078.md)：津田塾大学，1个新增证据ID、4条字段证据；累计5676/6107。

本轮合计205个ID、835条字段证据；累计5676/6107，剩431。后续第79批继续其余未覆盖ID，优先恢复外国人留学生特别选拔／海外直考未核字段，最后补齐共テ详细科目与报考资格。

## 第79–80批：留学生／海外直考优先及共テ补核（2026-12-01）

- [第79批](admissions-audit/handoff-history/batch-079.md)：15校61个此前未覆盖ID、281条字段证据；累计5737/6107。其中帝京13个为共テ。城西国际119占位记录需拆分，目白2390/2391后期不实施为人工停用证据，大阪経済法科308–311无期别映射须人工确认；严禁自动删除或将EJU与JLPT替代路径合并。千葉仅信息数据科学ID2493，其他学部待核。
- [第80批](admissions-audit/handoff-history/batch-080.md)：东京电机、二松学舎、明治、东京理科、驹泽，5校43个ID、215条字段证据；累计5780/6107。共テ不写入EJU/JLPT；东京理科PDF截图因大小限制未成功，官方文字证据待最终复核；驹泽后期邮寄年份官网疑似笔误、法学仅Flex B；二松国际政经新增英语重视型须核对系统分型。

本轮合计20校104个新增证据ID、496条字段证据，剩327个无逐ID证据。另5校初检暂未计入：仙台白百合、宇都宮共和、関西外国語、開智国際、大阪公立。继续第81批，保留原导入水位，所有未核字段不覆盖，不标整校OK。ID覆盖统计含异常及部分证据，不等于可导入有效招生记录数。

- [第81批](admissions-audit/handoff-history/batch-081.md)：东京农业、日本、法政、明治学院、武藏、立教、亚细亚、东京工科、獨協、千叶，共10校279个新增证据ID、879条字段证据，累计6059/6107，剩48。东京农业68个旧期别须人工重新映射；日大歯学期别待核；共テ不写EJU/JLPT。千叶法政经材料日期不覆盖网申起始，教育英语TOEFL资格注记不覆盖考试内容。未覆盖仅仙台白百合4、宇都宮共和1、関西外国語1、開智国際8、大阪公立34。后续补核，不以覆盖当作全字段完成。

- [第82批](admissions-audit/handoff-history/batch-082.md)：仙台白百合4、大阪公立现代系统科学域4，共8个新增证据ID、56条字段证据，累计6067/6107，剩40。仙台白百合外国在住2027正式PDF确认EJU指定科目必须参加，JLPT仅替代日语分数门槛；大阪公立变更文件截图核对，链接复开404，须二次确认。
- [第83批](admissions-audit/handoff-history/batch-083.md)：JASSO 2026年11月渡日前名单交叉核查18校（14校对应原海外ID，4校为新方式候选）。仅补充证据，不自动导入、不计新增覆盖ID。第81–83批共30校，其中12校287个新增证据ID、935条字段证据；18校补充核查。剩40：大阪公立30、開智国際8、宇都宮共和1、関西外国語1。未获得匹配2027正式证据，不计入覆盖。第84批优先剩余40个；覆盖率不等于全字段复核或实际数据库导入。

- [第84批](admissions-audit/handoff-history/batch-084.md)：大阪公立大学临时官网2027正式要项全校复核34个ID、306条证据，新增30个，累计6097/6107。系统故障导致现代系统科学域及兽医学部出愿截止延期至2026-10-22，以最新公告优先。
- [第85批](admissions-audit/handoff-history/batch-085.md)：最后10个ID补充核查，宇都宮共和官方海外案内未标年度；開智国際2027官方PDF访问验证阻塞；関西外国語海外方式与原CSV冲突，原件不可访问。逐ID候选差异、来源和补件要求已列明，**非导入CSV，不增加正式证据覆盖，不自动更新数据库**。待原件确认ID：110、319、4697–4699、4701–4705。全部6107个ID已有核查记录或待确认项，正式证据覆盖6097/6107（99.84%）；不等于全字段核实或数据库导入完成。


## 第86批：新增外部考试成绩加点专项（2026-12-01，GPT → Claude）

- [第86批](admissions-audit/handoff-history/batch-086.md)：帝京、札幌学院、昭和女子、神田外语共4校，2027官方PDF原件截图核实；新增独立加点制度复核任务，覆盖252校。帝京固定10分、其余3校分值未公开；严格区分出愿条件、加点、换算、免试和书类参考。请Claude核对系统ID、设计独立规则字段并正式导入，未确认填unknown/null；不改变原覆盖6097/6107及导入水位。本批非自动导入CSV，生产数据库尚未修改。

## 第87批：開智国際大学正式原件与数据库导入交接（2026-12-03，Dot → Claude）

- [第87批](admissions-audit/handoff-history/batch-087.md)：開智国際大学8个新增正式证据ID、64条字段证据。请Claude按期别和专业导入并回写回执；日语证明多选一，EJU与JLPT不得同时设为必需，未注明的EJU指定回不覆盖。宇都宮共和110与関西外国語319暂不导入或覆盖。按既有口径正式证据覆盖6105/6107，不代表数据库已更新。
