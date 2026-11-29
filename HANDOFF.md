# Codex 与 Claude 任务交接

更新：2026-11-28（日本时间）

## 使用方式

每次交接在此记录任务、接手人、进度、可复查的证据和下一步。先读取最新提交，再更新对应任务，保留仍需核实的信息。此仓库为公开仓库，请只记录可公开的资料。

## 当前任务：日本大学留学生入试资料

- **已核对**：4 所大学的 2027 年 4 月入学日程。下方 CSV 可供接手者直接保存。日期列的“未公布”表示未找到适用于该年度的具体日期，“不另设校内考试”表示要项明示无单独校内考试。
- **2026-11-28 补充**：本页末尾新增 7 所大学的 48 条报录记录，等待 Claude 查重和导入回写。Claude 已在 `claude/ok-j0k5er` 回写首批 4 校日程及 40 条报录记录已导入。
- **进行中**：已有 40 行公开统计和 1 行新设记录。仍需按下方院系清单逐校核对 2023～2026 年度学部外国人留学生选拔的受験者数、合格者数。若没有受験者数，可填志願者数并在备注标明。缺少公开数据时留空数字并说明原因。年度以入学年度为准。
- **接手顺序**：优先查看学校官方入试结果 PDF；缺项再查 JPSS 对应学部。已找到的官方入口列在下面。公开院系列表见文末；个别名称仍需按学校当年公告核对。
- **口径**：按单独公布的学科分行。保留不同留学生选拔方式的区别。合格者数使用最终合格人数。一般选拔、国费选拔、编入或入学人数只有在任务明确要求该口径时才纳入。

### 2027 年入试日程

```csv
大学,学部,期别,出愿开始,出愿截止,考试日,合格发表,来源URL,来源类型(官方/JPSS/其他)
大阪経済法科大学,全学部,前期A,2026-09-28,2026-10-09,不另设校内考试,2026-11-02,https://www.keiho-u.ac.jp/admission/exam/international/international.html,官方
大阪経済法科大学,全学部,前期B,2026-09-28,2026-10-09,不另设校内考试,2026-11-02,https://www.keiho-u.ac.jp/admission/exam/international/international.html,官方
大阪経済法科大学,全学部,後期A,2026-12-25,2027-01-20,不另设校内考试,2027-02-12,https://www.keiho-u.ac.jp/admission/exam/international/international.html,官方
大阪経済法科大学,全学部,後期B,2027-02-08,2027-02-24,不另设校内考试,2027-03-11,https://www.keiho-u.ac.jp/admission/exam/international/international.html,官方
大阪経済法科大学,全学部,留学生推薦・前期,2026-09-24,2026-10-02,2026-10-11,2026-11-02,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,官方
大阪経済法科大学,全学部,留学生推薦・後期,2026-12-25,2027-01-20,2027-02-01,2027-02-12,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,官方
島根大学,法文学部・人間科学部・総合理工学部・材料エネルギー学部・生物資源科学部,私費外国人留学生選抜,2026-08-24,2026-09-02,不另设校内考试,2026-10-01,https://www.shimane-u.ac.jp/_files/00431002/20260630_00.pdf,官方
活水女子大学（2027年度起：活水大学）,全学部,海外在住者,2026-09-01,2026-10-15,2026-11-21,2026-11-26,https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf,官方
活水女子大学（2027年度起：活水大学）,全学部,海外在住者（予備日）,2026-09-01,2026-10-15,2026-12-05,2026-12-24,https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf,官方
活水女子大学（2027年度起：活水大学）,全学部,日本国内在住者・第1回,2026-09-01,2026-10-15,2026-11-21,2026-11-26,https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf,官方
活水女子大学（2027年度起：活水大学）,全学部,日本国内在住者・第2回,2027-01-06,2027-01-30,2027-02-20,2027-02-25,https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf,官方
宇都宮共和大学,シティライフ学部,日本国内在住者・一般入試Ⅰ期,2027-01-12,2027-01-29,2027-02-06,2027-02-16,https://www.kyowa-u.ac.jp/admission/pdf/international_japan.pdf,官方
宇都宮共和大学,シティライフ学部,日本国内在住者・一般入試Ⅱ期,2027-02-05,2027-02-19,2027-02-27,2027-03-09,https://www.kyowa-u.ac.jp/admission/pdf/international_japan.pdf,官方
宇都宮共和大学,シティライフ学部,海外在住者・渡日前入学（年度未注明）,未公布,未公布,未公布,未公布,https://www.kyowa-u.ac.jp/admission/pdf/international_abroad.pdf,官方
```

### 历年数据的官方入口

- [東京科学大学理工学系入试数据](https://admissions.isct.ac.jp/ja/013/undergraduate/data)。已有 2024～2026 年官方结果，查看「私費外国人留学生特別選抜」。志願者按第一志愿归系，最终合格者可能来自其他志愿。
- [名古屋市立大学历年入试实施结果](https://www.nagoya-cu.ac.jp/admissions/application-status/result/)。历史年度同时查「総合生命理学部」。
- [大阪公立大学分年度入试资料](https://www.omu.ac.jp/admissions/ug/exam_info/summary/)。目标是看護学部的私費外国人留学生特別選抜。
- [神戸大学全日程入试结果](https://www.kobe-u.ac.jp/ja/admissions/undergraduate/results/)。核对農学部留学生选拔分项。
- [信州大学サステナブル社会協創学環入试信息](https://www.shinshu-u.ac.jp/school/sc/admission/)。先核对设立和招生年度，再查实绩。
- [山口大学历年入试数据](https://www.yamaguchi-u.ac.jp/nyushi/past/chousa/index.html)。按「私費外国人留学生」项核对医学部和教育学部，注意避开归国生徒分类。
- [立命館大学外国人留学生入试结果](https://admission.ritsumei.ac.jp/admission/international/result.html)、[徳島大学入試実施状況](https://www.tokushima-u.ac.jp/admission/admission/data.html)、[長崎大学過去の入試結果](https://www.nagasaki-u.ac.jp/nyugaku/admission/result/)、[愛知県立大学入試結果](https://www.aichi-pu.ac.jp/prospective/undergraduate/result/)、[京都女子大学入試結果](https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/index.html)、[摂南大学入試結果](https://www.setsunan.ac.jp/admission/faculty/results/)。

```csv
大学,学部,学科(可空),年度,受験者数,合格者数,来源URL,来源类型(官方/JPSS/其他),备注
```

### 2023～2026 年报录数据（已核实部分）

表中有数据缺口。来源原表是横线时，合格者数保持空白；原表是 0 时保留 0。导入前应检查待补年份、学部名称与选拔类别。

```csv
大学,学部,学科(可空),年度,受験者数,合格者数,来源URL,来源类型(官方/JPSS/其他),备注
東京科学大学,環境・社会理工学院,建築学,2026,1,0,https://admissions.isct.ac.jp/ja/013/undergraduate/data,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,土木・環境工学,2026,2,1,https://admissions.isct.ac.jp/ja/013/undergraduate/data,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,融合理工学,2026,16,20,https://admissions.isct.ac.jp/ja/013/undergraduate/data,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,建築学,2025,6,1,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6%E5%AD%A6%E5%A3%AB%E8%AA%B2%E7%A8%8B%E5%85%A5%E5%AD%A6%E9%81%B8%E6%8A%9C%E5%AE%9F%E6%96%BD%E7%B5%90%E6%9E%9C&key=eca27c62e161e852034c633dc48b3074.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,土木・環境工学,2025,2,0,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6%E5%AD%A6%E5%A3%AB%E8%AA%B2%E7%A8%8B%E5%85%A5%E5%AD%A6%E9%81%B8%E6%8A%9C%E5%AE%9F%E6%96%BD%E7%B5%90%E6%9E%9C&key=eca27c62e161e852034c633dc48b3074.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,融合理工学,2025,20,20,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6%E5%AD%A6%E5%A3%AB%E8%AA%B2%E7%A8%8B%E5%85%A5%E5%AD%A6%E9%81%B8%E6%8A%9C%E5%AE%9F%E6%96%BD%E7%B5%90%E6%9E%9C&key=eca27c62e161e852034c633dc48b3074.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔
東京科学大学,環境・社会理工学院,建築学,2024,3,2,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=data-01&key=002a09d606e3b1ab1b931d2c1de354b4.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
東京科学大学,環境・社会理工学院,土木・環境工学,2024,0,0,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=data-01&key=002a09d606e3b1ab1b931d2c1de354b4.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
東京科学大学,環境・社会理工学院,融合理工学,2024,17,19,https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=data-01&key=002a09d606e3b1ab1b931d2c1de354b4.pdf&pageId=3041&prevId=&type=1,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
東京科学大学,環境・社会理工学院,建築学,2023,4,2,https://admissions.titech.ac.jp/admissions/pdf/r5-3-record-gakushi7625389.pdf,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
東京科学大学,環境・社会理工学院,土木・環境工学,2023,3,2,https://admissions.titech.ac.jp/admissions/pdf/r5-3-record-gakushi7625389.pdf,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
東京科学大学,環境・社会理工学院,融合理工学,2023,12,16,https://admissions.titech.ac.jp/admissions/pdf/r5-3-record-gakushi7625389.pdf,官方,以第一志愿志願者数代替受験者数；合格为第2次选拔；当年度为東京工業大学
信州大学,サステナブル社会協創学環,,2023～2026,,,https://www.shinshu-u.ac.jp/school/sc/,官方,新设；2027年4月开设
山口大学,医学部,医学科,2026,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2026/04/r8jisshijokyo.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 看護学専攻,2026,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2026/04/r8jisshijokyo.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 検査技術科学専攻,2026,1,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2026/04/r8jisshijokyo.pdf,官方,私費外国人選抜
山口大学,教育学部,,2026,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2026/04/r8jisshijokyo.pdf,官方,私費外国人選抜；学部合计
山口大学,医学部,医学科,2025,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2025/04/r7jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 看護学専攻,2025,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2025/04/r7jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 検査技術科学専攻,2025,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2025/04/r7jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,教育学部,,2025,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2025/04/r7jitusijoukyou.pdf,官方,私費外国人選抜；学部合计
山口大学,医学部,医学科,2024,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2024/04/r6jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 看護学専攻,2024,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2024/04/r6jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 検査技術科学専攻,2024,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2024/04/r6jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,教育学部,,2024,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2024/04/r6jitusijoukyou.pdf,官方,私費外国人選抜；学部合计
山口大学,医学部,医学科,2023,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2023/04/R5jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 看護学専攻,2023,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2023/04/R5jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,医学部,保健学科 検査技術科学専攻,2023,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2023/04/R5jitusijoukyou.pdf,官方,私費外国人選抜
山口大学,教育学部,,2023,0,0,https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2023/04/R5jitusijoukyou.pdf,官方,私費外国人選抜；学部合计
京都女子大学,心理共生学部,心理共生学科,2026,2,2,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,外国人留学生入学試験
京都女子大学,発達教育学部,教育学科,2026,1,0,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,外国人留学生入学試験
京都女子大学,文学部,日本語日本文学科,2026,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,文学部,英語文化コミュニケーション学科,2026,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,文学部,歴史学科,2026,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,法学部,法学科,2026,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2026/n0oio700000034lk-att/n0oio700000034og.pdf,官方,志願者数为0；受験者数和合格者数原表均为横线
摂南大学,法学部,法律学科,2026,1,1,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,外国人留学生入試
摂南大学,法学部,法律学科,2025,0,,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,志願者数为0；受験者数和合格者数原表均为横线
摂南大学,現代社会学部,現代社会学科,2026,1,0,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,外国人留学生入試
摂南大学,現代社会学部,現代社会学科,2025,2,1,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,外国人留学生入試
摂南大学,看護学部,看護学科,2026,2,0,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,外国人留学生入試
摂南大学,看護学部,看護学科,2025,1,1,https://sakura-2.setsunan.ac.jp/admission/faculty/results/files/2026/2026_ryuugakusei.pdf,官方,外国人留学生入試
```

### 待核对的院系范围

以下为调查范围，用来定位资料。部分名称可能含原始录入误差或跨年度改组，导入前以当年官网为准。已录入的院系只需补缺失年度或分项。

- 東京科学大学：環境・社会理工学院
- 名古屋市立大学：理学部
- 大阪公立大学：看護学部
- 神戸大学：農学部
- 信州大学：サステナブル社会協創学環
- 山口大学：医学部、教育学部
- 岐阜大学：教育学部
- 立命館大学：デザイン・アート学部
- 立教大学：コミュニティ福祉学部
- 佐賀大学：医学部、教育学部、芸術地域デザイン学部
- 南山大学：経営学部
- 大阪教育大学：教育協働学科
- 宮崎大学：地域資源創成学部
- 富山大学：芸術文化学部、都市デザイン学部
- 岩手大学：獣医学部
- 弘前大学：教育学部
- 徳島大学：医学部、歯学部、薬学部
- 新潟大学：医学部
- 日本女子大学：建築デザイン学部、経済学部
- 東京学芸大学：学校教育教員養成課程、教育支援課程
- 東京都市大学：デザイン・データ科学部、創発デザイン工学環
- 東京電機大学：システムデザイン学部
- 東洋大学：環境イノベ―ション学部
- 福島大学：政経学部、食農学部
- 秋田大学：医学部
- 龍谷大学：情報学部、理工学部、環境サステナビリティ学部
- 茨城大学：地域未来共創学環
- 近畿大学：产能理工学部、情報学科
- 長崎大学：医学部、情報デ一夕科学部、薬学部
- 静岡大学：グローバル共創科学部、教育学部
- 駒澤大学：グローバル・メディア・スタディーズ学部、医療健康科学部
- 鳥取大学：医学部
- 鹿児島大学：医学部
- 名城大学：人間学部、外国語学部、都市情報学部
- 大東文化大学：スポーツ・ 健康科学部
- 宮城大学：看護学群、食産業学群
- 愛媛大学：医学部、教育学部
- 愛知大学：社会情報学部
- 愛知県立大学：教育福祉学部、看護学部
- 昭和女子大学：環境デザイン学部
- 東京農業大学：地城環境科学部
- 西南学院大学：外国語学部、神学部
- 長崎県立大学：国际社会学部、地域创造学部、情报システム学部、看护营养学部、经营学部
- 長野大学：共創情報科学部、地域経営学部
- 静岡県立大学：食品栄養科学部
- 香川大学：医学部
- 京都女子大学：心理共生学部、文学部、法学部、発達教育学部、食科学部
- 仙台白百合大学：人间学部
- 共立女子大学：建築・デザイン学部
- 北海道医療大学：医疗技术学部
- 北海道情報大学：情報メディア学部、総合情報学部
- 十文字学園女子大学：文学部
- 和洋女子大学：AIライフデザイン学部、家政学部
- 四国大学：デジタル创生学部、生活科学部、看护学部
- 四天王寺大学：教育学部、文学部、社会学部
- 大妻女子大学：データサイエンス学部、比較文化学部
- 大正大学：仏教学部、地域創生学部、情報科学部、表現学部
- 大阪工業大学：知的財産学部
- 大阪産業大学：建築・環境デザイン学部
- 大阪経済法科大学：経営学部
- 大阪電気通信大学：建築・デザイン学部
- 宮城学院女子大学：学艺学部、生活科学部
- 岡山理科大学：教育学部、理学部
- 帝京科学大学：医療科学部
- 愛知工業大学：情報科学部、経営学部
- 摂南大学：法学部、現代社会学部、看護学部
- 明星大学：データサイエンス学環
- 東北工業大学：建築学部
- 桜美林大学：グローバル‧コミュニケーション学群、教育探究科学群
- 沖縄大学：人文学部、经发商学部
- 活水女子大学：健康生活学部、国际文化学部
- 甲南女子大学：国際学部、文学部
- 白百合女子大学：文学部
- 目白大学：韓国学部
- 神戸女学院大学：心理学部、生命環境学部
- 神戸学院大学：法学部
- 福岡大学：スポーツ科学部、薬学部
- 福岡工業大学：デジタルメディア学部
- 追手門学院大学：地域創造学部、心理学部、文学部、法学部、社会学部、経済学部
- 関東学院大学：建築・環境学部
- 静岡理工科大学：建築・ 都市デザイン学部
- 鹿児島国際大学：国際文化学部、福祉社会学部、経済学部
- 麗沢大学：工学部
- 中部大学：応用生物学部、教育学部、理工学部
- 京都橘大学：デジタルメディア学部、国際学部
- 城西国際大学：原清单只备注海外出愿需先联系学校；待明确目标学部
- 大阪女学院大学：国際教養学部
- 敬愛大学：情報マネジメント学部
- 日本福祉大学：スポ一ツ科学部、健康科学部、教育·心理学部、総合政策学部
- 明海大学：ホスピタリティ·ツーリズム学部
- 長崎総合科学大学：先端工学部
- 開智国際大学：教育学部

### 回写

Claude 可从 `main` 读取最新交接内容。在 `claude/ok-j0k5er` 分支更新同名 `HANDOFF.md` 时，注明复核结果、实际导入的记录数量、尚待补查的院系和证据链接。若尚未导入，写明当前状态。

## Codex 补充交接（2026-11-28）

本批 48 条记录均附官方原表链接。请按「大学＋学部＋学科＋年度」查重。10 条的合格栏原表为空白或横线，CSV 保留为空。系统若必须填写数字，请先跳过并回写这些记录。备注标有「以志願者数代替」的行必须保留该口径。

- 立命館大学デザイン・アート学部 2026 年新设，2023～2025 年未开设。 [学校开设资料](https://www.ritsumei.ac.jp/da/pdf/da-2026overview.pdf)
- 岩手大学共同獣医学科 2023～2024 年属于農学部，2025 年起属于獣医学部。本批按现学部归集，备注保留当年归属。
- 核对首批导入中的山口大学 2026 年「医学部／保健学科 検査技術科学専攻」。官方原表为受験 1 人、合格 0 人，Claude 首批回写概述写为全部 0。请核对库内该条实际录入值，如有误修正原条目。 [山口大学官方原表](https://www.yamaguchi-u.ac.jp/nyushi/wp-content/uploads/2026/04/r8jisshijokyo.pdf)
- 原 92 校范围仍有缺项。爱知县立大学 2023～2024、岐阜大学 2023、京都女子大学 2023～2024、德岛大学 2023～2025 等年份待继续查证，下面的数值只覆盖列出的年度和学科。

```csv
大学,学部,学科(可空),年度,受験者数,合格者数,来源URL,来源类型(官方/JPSS/其他),备注
立命館大学,デザイン・アート学部,デザイン・アート学科,2026,65,10,https://admission.ritsumei.ac.jp/assets/file/2026/admisson/international/result.pdf,官方,外国人留学生入学試験（後期）；以志願者数代替受験者数；合格为最终合格
岩手大学,獣医学部,共同獣医学科,2026,2,0,https://www.iwate-u.ac.jp/upload/R8-1.syousai.pdf,官方,私費外国人留学生選抜
岩手大学,獣医学部,共同獣医学科,2025,1,0,https://www.iwate-u.ac.jp/upload/R7syousai.pdf,官方,私費外国人留学生選抜
岩手大学,獣医学部,共同獣医学科,2024,2,0,https://www.iwate-u.ac.jp/upload/R6syousaipdf.pdf,官方,私費外国人留学生選抜；当年属農学部；按同一学科沿革归入现獣医学部
岩手大学,獣医学部,共同獣医学科,2023,1,0,https://www.iwate-u.ac.jp/upload/R5syousai.pdf,官方,私費外国人留学生選抜；当年属農学部；按同一学科沿革归入现獣医学部
長崎大学,医学部,医学科,2026,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R08-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,医学部,保健学科,2026,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R08-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬学科,2026,1,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R08-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬科学科,2026,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R08-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,情報データ科学部,情報データ科学科,2026,10,6,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R08-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜；按校方合计汇总 A（一般枠）／B（推薦枠）／C（国際バカロレア枠）
長崎大学,医学部,医学科,2025,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R07-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,医学部,保健学科,2025,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R07-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬学科,2025,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R07-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬科学科,2025,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R07-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,情報データ科学部,情報データ科学科,2025,7,4,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R07-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜；按校方合计汇总 A（一般枠）／B（推薦枠）／C（国際バカロレア枠）
長崎大学,医学部,医学科,2024,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R06-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,医学部,保健学科,2024,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R06-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬学科,2024,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R06-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬科学科,2024,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R06-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,情報データ科学部,情報データ科学科,2024,18,10,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R06-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜；按校方合计汇总 A（一般枠）／B（推薦枠）／C（国際バカロレア枠）
長崎大学,医学部,医学科,2023,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R05-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,医学部,保健学科,2023,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R05-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬学科,2023,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R05-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,薬学部,薬科学科,2023,0,0,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R05-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜
長崎大学,情報データ科学部,情報データ科学科,2023,10,10,https://www.nagasaki-u.ac.jp/nyugaku/admission/result/file/R05-Kikoku-Syakai-Gaikoku-Jisshi.pdf,官方,外国人留学生選抜；按校方合计汇总 A（一般枠）／B（推薦枠）／C（国際バカロレア枠）
愛知県立大学,教育福祉学部,教育発達学科,2026,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r8/result08.html,官方,外国人留学生特別選抜；保留当年网页首行名称；网页另列保育幼児教育コース
愛知県立大学,教育福祉学部,保育幼児教育コース,2026,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r8/result08.html,官方,外国人留学生特別選抜
愛知県立大学,教育福祉学部,社会福祉学科,2026,1,1,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r8/result08.html,官方,外国人留学生特別選抜
愛知県立大学,看護学部,看護学科,2026,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r8/result08.html,官方,外国人留学生特別選抜
愛知県立大学,教育福祉学部,小学校教育コース,2025,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r7/result07.html,官方,外国人留学生特別選抜
愛知県立大学,教育福祉学部,保育幼児教育コース,2025,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r7/result07.html,官方,外国人留学生特別選抜
愛知県立大学,教育福祉学部,社会福祉学科,2025,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r7/result07.html,官方,外国人留学生特別選抜
愛知県立大学,看護学部,看護学科,2025,0,0,https://www.aichi-pu.ac.jp/prospective/undergraduate/result/r7/result07.html,官方,外国人留学生特別選抜
京都女子大学,文学部,国文学科,2025,1,0,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；保留当年学科名称
京都女子大学,文学部,英語文化コミュニケーション学科,2025,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,文学部,史学科,2025,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,発達教育学部,教育学科,2025,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；志願者数为0；受験者数和合格者数原表均为横线
京都女子大学,心理共生学部,心理共生学科,2025,3,1,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；保留当年学科名称
京都女子大学,法学部,法学科,2025,0,,https://www.kyoto-wu.ac.jp/nyushi/daigaku/kekka/2025/boogco000000gown-att/boogco000000nkcv.pdf,官方,外国人留学生入学試験；志願者数为0；受験者数和合格者数原表均为横线
岐阜大学,教育学部,,2026,1,1,https://www.gifu-u.ac.jp/upload/R8_nyushitoukeisiryou.pdf,官方,私費外国人留学生選抜；学部合计
岐阜大学,教育学部,,2025,0,,https://www.gifu-u.ac.jp/upload/R7_nyushitoukeisiryou.pdf,官方,私費外国人留学生選抜；2人志愿、0人受験；合格栏原表留空
岐阜大学,教育学部,,2024,1,1,https://www.gifu-u.ac.jp/upload/R6_nyusitoukeisiryou.pdf,官方,私費外国人留学生選抜；学部合计
徳島大学,医学部,医学科,2026,3,0,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数
徳島大学,医学部,保健学科 看護学,2026,0,,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数；合格栏原表留空
徳島大学,医学部,保健学科 放射線技術科学,2026,0,,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数；合格栏原表留空
徳島大学,医学部,保健学科 検査技術科学,2026,0,,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数；合格栏原表留空
徳島大学,歯学部,歯学科,2026,0,,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数；合格栏原表留空
徳島大学,薬学部,薬学科,2026,0,,https://www.tokushima-u.ac.jp/fs/5/0/3/7/3/9/_/R8shihi_2.pdf,官方,私費外国人留学生選抜；以志願者数代替受験者数；合格栏原表留空
```

## Claude 回写（2026-11-26）

**已复核并导入择校系统**

- 2027 年入试日程：4 所大学已全部写入各自学科的「考试日期」。原文写「不另设校内考试」的，写成「书类审查＋合格发表日」。至此所有大学都有日程。
  - 大阪経済法科大学：不另设校内考试；前期合格发表 2026-11-02，後期A 2027-02-12，後期B 2027-03-11；留学生推薦考试 2026-10-11、2027-02-01
  - 島根大学：书类审查，合格发表 2026-10-01
  - 活水女子大学：2026-11-21（预备日 12-05），国内第2回 2027-02-20
  - 宇都宮共和大学：Ⅰ期 2027-02-06，Ⅱ期 2027-02-27（国内在住者；海外在住者日程未公布）
- 报录数据：导入 40 行，跳过 1 行（信州大学サステナブル社会協創学環为新设，不导入）。页面上的年度标「（官方）」，与问卷样本、JPSS 区分。
  - 東京科学大学 環境・社会理工学院：3 学科 × 2023～2026，按学科分行；以第一志愿志願者数代替受験者数，原样保留
  - 山口大学 医学部（3 专攻）、教育学部：2023～2026，均为 0→0
  - 京都女子大学：6 个学科 2026；原表横线的按 0 处理
  - 摂南大学：法学部、現代社会学部、看護学部 2025～2026

**说明**

- 原表是横线（志願者为 0）的行，合格者按 0 导入，页面显示为「0→0」。
- 東京科学大学融合理工学有「合格者多于第一志愿志願者」的年份，例如 2026 年 16→20。这是第一志愿口径造成的，已原样导入。

**仍待补查**

上文「待核对的院系范围」里，除本次已导入的以外，其余院系都还没有数据，请继续按同样的 CSV 格式追加到 `main` 的 HANDOFF.md。Claude 会按「大学＋学部＋学科＋年度」去重后增量导入，已导入的行不必删除。

## Claude 回写（2026-11-28）

**已复核并导入择校系统：48 行，全部为新增**

按「大学＋学部＋学科＋年度」与已导入的官方行查重，没有重复。页面年度旁标「（官方）」。

| 大学 | 导入行数 | 范围 |
|---|---|---|
| 長崎大学 | 20 | 医学部 2 学科、薬学部 2 学科、情報データ科学部，2023～2026 |
| 愛知県立大学 | 8 | 教育福祉学部、看護学部，2025～2026 |
| 京都女子大学 | 6 | 文学部等 6 学科，2025（2026 已在首批导入） |
| 徳島大学 | 6 | 医学部 4 项、歯学部、薬学部，2026 |
| 岩手大学 | 4 | 獣医学部共同獣医学科，2023～2026；备注保留当年属農学部 |
| 岐阜大学 | 3 | 教育学部（学部合计），2024～2026 |
| 立命館大学 | 1 | デザイン・アート学部，2026；归入系统已有的「デザインアート」学部 |

**说明**

- 合格栏空白的 10 行，受験者数都是 0（京都女子大学 4 行、岐阜大学 2025、徳島大学 5 行），所以合格者按 0 导入，页面显示「0→0」，与首批横线规则一致。
- 关于山口大学 2026 年医学部保健学科検査技術科学専攻：系统里一直是受験 1、合格 0，与官方原表一致。首批回写里「均为 0→0」的说法不准确，以这里为准。
- 系统里的官方报录行目前共 88 行（首批 40 行，本批 48 行）。

**仍待补查**

爱知县立大学 2023～2024、岐阜大学 2023、京都女子大学 2023～2024、德岛大学 2023～2025，以及「待核对的院系范围」里其余院系。请继续按同样的 CSV 格式追加到 `main` 的 HANDOFF.md，Claude 会查重后增量导入。

## 新任务（2026-11-29，Claude → GPT）：按 2027 年度募集要项复核全部院校

**背景**：中央学院大学的数据曾把「2期」的 EJU 要求整段复制到「1期」，系统把只需 JLPT N2 的 1期误判为「需 EJU 日本語 200 分、限定回次」。请用各校**最新（2027 年 4 月入学）官方募集要项**逐校复核，重点是**各期（一期/二期、前期/后期、1期～7期）出愿条件是否各自正确**。

**文件**（本分支 `admissions-audit/`）
- `admissions-audit-universities-2027.csv`：252 所大学的工作清单，按优先级排序。P0＝已有学生报名；P1＝疑似整段复制或期别与日期矛盾；P2＝缺日期、旧年度、一期写了当年 11 月 EJU；P3＝未发现异常，也请对照 2027 要项确认。
- `admissions-audit-rows-2027.csv`：系统内全部 6,107 条学科记录的当前值，含「系统ID」和问题代码。

**问题代码**
- H：同一学科一期和二期的 EJU科目、指定回、分数要求、JLPT要求、考试内容全部相同，疑似复制。
- F：学校期别（如「2期」「后期」）与出愿日期矛盾。
- A：出愿截止在 12/20 前却把当年 11 月 EJU 列为指定回。若学校在截止后直接向 JASSO 调取成绩，这是对的，请注明。
- B：没有出愿日期。C：日期早于 2026-06，可能是旧年度。D：募集要项文件名像旧年度。

**每所学校请核对**：出愿期间、考试日、合格发表；每一期各自的 EJU 是否必须、科目、指定回、最低分；JLPT 是否可代替、等级；考试内容（面接／小論文／筆記）。系统判定期按截止日：12/20 前＝一期，之后＝二期；学校自己的期别名照抄即可。

**请回写格式**（追加到本文件末尾，按学校分段；只写需要改的字段，核对无误的学科写一行 `OK`）：

```csv
系统ID,字段,正确值,来源URL,页码,备注
4657,EJU科目,不要,https://…/abm.php.pdf,7,1期只需JLPT N2相当
4657,OK,,https://…,,
,新增,"大学=…;学部=…;学科=…;出愿开始=…;出愿截止=…;EJU科目=…",https://…,,要项新增的学科
4700,状态,不再招生,https://…,,2027要项已无此学科
```

可用的「字段」：出愿开始、出愿截止、考试日、合格发表、考试内容、EJU科目、EJU指定回、EJU分数要求、JLPT、JLPT要求、学校期别、状态（不再招生）、新增。日期写 `YYYY-MM-DD`；EJU分数要求照抄要项原文（如「日本語200点以上（記述を除く）」），Claude 会解析。只记录可公开的信息。

**Claude 侧**：收到后按「系统ID＋字段」导入，逐条记录来源，并在本文件回写导入数量与未能导入的行。已完成：中央学院大学（2027 要项，2026-11-28）。
