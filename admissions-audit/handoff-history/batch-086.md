# 第86批：2027年度留学生选拔外部考试成绩加点专项（2026-12-01，GPT → Claude）
用户新增要求：像帝京英语资格加10分一样，复核系统内252校外部考试加点制度并入库。与既有EJU最低分、JLPT出愿门槛、英语必交、换算、免试、书类参考、奖学金及高度人才加分严格区分。
本批4校官方正式PDF截图已核对。下列为按学科/期别/方式映射的规范化候选规则，非既有字段自动导入CSV；系统ID原CSV的普通读取返回空正文，故交由Claude核对ID并设计独立字段/关联表后正式入库。保持历史导入水位与6097/6107覆盖统计不变。

## 1 帝京大学
来源：https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf 印刷p13（PDF第15页，0基14）。
对象：要项涵盖的一年次入学留学生特别选拔；I/II期A、B方式及实际开设的I期自己推荐方式（后者不含理工学部，参照p13上半页）。编入学不适用。出愿时选择一项资格、提交A4纵向复印件申请；合否判定加10分，不能按多证书叠加。
| 考试 | 最低分 | 加分 | 考试日下限 |
|---|---:|---:|---|
| GTEC Advanced/CBT |930|10|2024-04-01|
| TOEIC L&R |550|10|2025-04-01|
| IELTS Academic |4.0|10|2025-04-01|
| TOEFL iBT 0–120 |44|10|2025-04-01|
| TOEFL iBT band |3.0|10|2025-04-01|
| TEAP 4技能 |225|10|2025-04-01|
规则类型 fixed_bonus；互斥组 maximum 10，operator >=。适用所有该要项实际募集的一年次学科，不误导入共テ、一般、编入或不存在的方式。

## 2 札幌学院大学
来源：https://www.sgu.ac.jp/entrance/exam/j09tjo00000fw3tj-att/j09tjo00000fwu56.pdf PDF第2页（0基1）。
全学部全学科A/B日程普通外国人留学生特别选拔。EJU日语（读解、听解及听读解）或JLPT结果可能作为加点对象，小论文100分包含外部成绩评价，面试100分。未明确阈值、具体加分值、能否叠加、考试日期下限；null，不设0分，不将EJU/JLPT设成硬性出愿门槛。B日程不能由海外居住者出愿；出愿时不能提交可面试受理现场登录展示、之后速交证明，12月考试特殊情形联系入试课。JPUE另行选拔不自动套用。规则类型 discretionary_bonus。

## 3 昭和女子大学
来源：https://www.swu.ac.jp/albums/abm.php?d=840&f=abm00047430.pdf&n=2027%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf 印刷p3（PDF第4页，0基3），脚注2/3/4。
仅国际学科、国际日本学科：2025或2026年度EJU日语（读解、听解、听读解合计）必须参加，无最低分明示，同时作出愿书类加点评价；EJU综合科目非必考，参加则作书类加点评价。其他学科不套用这两条。JLPT不替代该两学科EJU。加分阈值与分值未公开，null；规则类型 discretionary_bonus。

## 4 神田外語大学
来源：https://www.kandagaigo.ac.jp/kuis/admissions/guide/ryugaku/date/2027_yoko_ryugaku.pdf 印刷p8（PDF第10页，0基9）。
外国语学部 国際コミュニケーション学科 国際コミュニケーション専攻，11月外国人留学生选拔。JLPT资格根据内容作为书类审查加分对象，未公开最低级别、具体分值、有效期或叠加；null。TOEIC L&R、TOEFL iBT、英检仅作书类参考，不标明确加分。EJU日语用于合否判定，非额外加点。规则类型 discretionary_bonus。

## 后续规范及待核
- 建议独立关联规则字段：admission_id, academic_year, exam_type, score_scale, threshold_operator, threshold_value, bonus_type, bonus_points, valid_from, valid_to, exclusive_group, max_bonus, application_required, scope, source_url, source_page, verified_at, evidence_status, notes。实际命名由Claude按现有schema决定；明确有制度但无具体分值时用null并显示未公开；未查到用unknown而非false。
- 需扫描252校正式2027要项：加点、加算、優遇、資格、得点換算、みなし得点、免除等关键词，逐页核对。换算/免试/书类参考另外分类，不能混为固定加分。
- 横浜市立大学另有海外归国生/IB英语加点，未确认外国人留学生特别选拔同样适用，不导入；须进一步核对其正式要项选拔条款。其他一般选拔的加点也不得套用留学生方式。
- 本批新增4校加点专项证据，不增加既有6107 ID覆盖数。未执行生产数据库迁移或导入，请Claude正式映射与回执。
