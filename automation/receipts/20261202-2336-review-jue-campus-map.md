# 回执：20261202-2336-review-jue-campus-map（日本经济大学 54 条校区与来源核对）

- 状态：done（只读核对，未修改任何招生记录或 CSSD 值）
- 处理者：Claude
- 处理时间：2026-12-03 00:30（JST）

## 结论

| 项目 | 数量 |
|---|---|
| 可唯一匹配 | 54（福冈 42、神户三宫 12） |
| 仍有歧义 | 0 |
| 来源指错校区 | 0 |
| 「校区」字段写错 | 54（全部写成「東京渋谷キャンパス」） |
| 地区字段因此错误 | 54（全部为「东京」） |

**1. 期别字段：** 每条记录的「期」字段都写明了校区（「福岡キャンパス n期」或「神戸三宮キャンパス n期」），学科也与该校区要项的招生学科一一对应，所以每个 ID 都能唯一确定校区。

**2. 来源 URL 没有指错校区：** A4 中关于「来源交叉」的描述与原件不符：
- 42 条福冈记录使用的 Studio 托管 PDF，与福冈官方出愿入口的 2027 原件**逐字节相同**。SHA-256 为 `457a02f0f559c1d6a26ab25e21d83ebe4295da73281ee63426921b591c6f98de`，与本任务给出的福冈哈希一致。文内出现的「神戸三宮キャンパス」只是介绍其他校区。
- 12 条神户记录使用的 kobe.jue.ac.jp PDF，抽取的正文与神户官方出愿入口的 2027 原件**完全一致**。两个文件的字节不同，可能只是重新导出。该文件以神户三宫为主体，招生学科只有「経済学部 商学科 140名」（PDF 3）。文内出现的「福岡キャンパス」只是介绍其他校区。

**3. 真正的错误：** 54 条的「校区」字段都写成了「東京渋谷キャンパス」，由此推出的地区标签也都是「东京」。后果是：学生用「东京」地区筛选时会看到这些福冈、神户的学部。

**4. 学信网：** 我在福冈、神户两份原件中检索了 学信／CHSI／CSSD／学歴認証／学位認証／中国高等教育，均无命中，与 GPT 的补充结论一致。

## 候选更正（未执行，供后续任务决定）

| 范围 | 字段 | 现值 | 建议值 | 依据 |
|---|---|---|---|---|
| 福冈 42 条（期=福岡キャンパス） | 校区 | 東京渋谷キャンパス | 福岡キャンパス | 福冈要项 PDF 1 |
| 神户 12 条（期=神戸三宮キャンパス） | 校区 | 東京渋谷キャンパス | 神戸三宮キャンパス | 神户要项 PDF 3 |
| 全部 54 条 | 地区 | 东京 | 其他 | 按系统地区分类，福冈、兵库都归「其他」 |
| 全部 54 条 | 2027要项来源 | 现值（内容正确） | 可选：改为对应校区的 campus-p 官方入口 PDF | 现值内容已核实正确，改不改都可以 |

**CSSD 后续复核：** 54 条全部具备复核条件——校区已确定，且对应原件未要求学信网。若后续任务决定导入，正确值可写「不要」，备注写「要项未要求」。

## 54 行映射表

```csv
系统ID,现有校区,核对后校区,现有学部学科及方式,适用2027要项URL,页码,判断依据,人工事项
6222,東京渋谷キャンパス,福岡キャンパス,経営学部 グローバルビジネス学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6223,東京渋谷キャンパス,福岡キャンパス,経営学部 グローバルビジネス学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6220,東京渋谷キャンパス,福岡キャンパス,経営学部 経営学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6221,東京渋谷キャンパス,福岡キャンパス,経営学部 経営学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6224,東京渋谷キャンパス,福岡キャンパス,経営学部 芸創プロデュース学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6225,東京渋谷キャンパス,福岡キャンパス,経営学部 芸創プロデュース学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6208,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6210,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6212,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6214,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6216,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6218,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6209,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6211,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6213,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6215,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6217,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6219,東京渋谷キャンパス,福岡キャンパス,経済学部 健康スポーツ経営学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6196,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6198,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6200,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6202,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6204,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6206,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6226,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 1期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 1期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6228,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 2期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 2期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6230,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 3期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 3期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6232,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 4期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 4期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6234,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 5期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 5期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6236,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプA／留学生考试／神戸三宮キャンパス 6期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 6期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6197,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6199,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6201,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6203,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6205,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6207,東京渋谷キャンパス,福岡キャンパス,経済学部 商学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6227,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 1期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 1期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6229,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 2期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 2期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6231,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 3期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 3期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6233,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 4期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 4期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6235,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 5期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 5期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6237,東京渋谷キャンパス,神戸三宮キャンパス,経済学部 商学科 試験タイプB／留学生考试／神戸三宮キャンパス 6期,https://jue-kobe-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 3（学部・学科：経済学部 商学科 140名）；PDF 12–14（材料）,期=「神戸三宮キャンパス 6期」；神户三宫只招商学科；现有来源（kobe 网站）正文与神户官方原件逐字一致,
6184,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6186,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6188,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6190,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6192,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6194,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプA／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6185,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 1期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 1期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6187,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 2期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 2期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6189,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 3期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 3期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6191,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 4期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 4期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6193,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 5期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 5期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
6195,東京渋谷キャンパス,福岡キャンパス,経済学部 経済学科 試験タイプB／留学生考试／福岡キャンパス 6期,https://jue-fukuoka-oversea.campus-p.jp/entry/docs/application_guidebook.pdf,PDF 1（封面：福岡キャンパス・6学科）；PDF 12–14（材料）,期=「福岡キャンパス 6期」；学科在福冈要项6学科内；现有来源（Studio）与福冈官方原件 SHA-256 一致,
```

## 未核对 / 说明

- 本次只核对校区与来源。没有逐条复核各期的出愿日期、考试日期等其他字段。
- 东京渋谷校区要项是图片版 PDF，无法抽取文字。本次 54 条都不属于涩谷校区，不影响结论。
- 提交：分支 `claude/ok-j0k5er`，本回执与本任务状态行。
