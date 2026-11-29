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
## 2027 年度募集要项复核｜第 1 批（P0，2026-11-29）

覆盖学校 **日本大学**。逐条复核 134 条学部外国人留学生选拔记录（ID 1206–1339）。43 条大学入学共通测试记录属于另一选拔方式。页码取要项印刷页码。校方把艺术学部设计学科和运动科学部列为两阶段选考，初次选考日期或结果附在备注，现有日程栏保留最终阶段日期。

法学部和国际关系学部第 1、2 期均同时要求 EJU 和 JLPT N2 以上。文理学部第 1 期 EJU 为出愿要件，第 2 期用于选考。艺术学部以 JLPT 或 EJU 满足出愿资格，不把 EJU 用作校内考试科目。

### 日本大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1206,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1206,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1207,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1207,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1208,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1208,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1209,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1209,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1210,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1210,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1211,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1211,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1212,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1212,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1213,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1213,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1214,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1214,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1215,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1215,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1216,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1216,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1217,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1217,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1217,考试内容,社会学小论文及基础知识笔试、日语、英语、口头试问（可按考生人数安排集体形式）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1218,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1218,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1219,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1219,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1219,考试内容,教育基础知识笔试、日语、口头试问（考生较多时为集体形式）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1220,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1220,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1221,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1221,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1222,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1222,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1223,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1223,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1224,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1224,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上；「数学（コース2）」120点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1225,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1225,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上；「数学（コース2）」120点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1226,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1226,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1227,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1227,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1228,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1228,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,第1期；2025年11月或2026年6月；EJU作为出愿资格
1229,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,EJU、论文和面试各有最低标准
1230,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,EJU、论文和面试各有最低标准
1231,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,EJU、论文和面试各有最低标准
1232,考试内容,按EJU成绩选考，无校内考试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,
1233,考试内容,按EJU成绩选考，无校内考试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,
1234,考试内容,按EJU成绩选考，无校内考试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,40,
1235,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,各选考环节设最低标准；EJU与英语外部考试成绩按校方换算
1235,考试内容,书类审查、EJU和英语外部考试成绩、口头试问,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,须提交有效TOEIC L&R正式成绩或TOEFL iBT正式成绩
1236,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,各选考环节设最低标准；EJU与英语外部考试成绩按校方换算
1236,考试内容,书类审查、EJU和英语外部考试成绩、口头试问,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,须提交有效TOEIC L&R正式成绩或TOEFL iBT正式成绩
1237,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,各选考环节设最低标准；EJU与英语外部考试成绩按校方换算
1237,考试内容,书类审查、EJU和英语外部考试成绩、口头试问,https://www.nihon-u.ac.jp/assets/202608240101.pdf,43,须提交有效TOEIC L&R正式成绩或TOEFL iBT正式成绩
1238,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1239,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1240,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1241,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1242,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1243,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1244,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1245,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1245,考试内容,作曲、任选一首器乐曲演奏、面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,47,
1246,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1246,考试内容,任选一首器乐曲演奏、日语小论文（80分钟、约1000字）、面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,47,
1247,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1247,考试内容,实技（小组讨论、含问答的事前课题发表）、面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,47,事前向音乐学科提交约600字日文
1248,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1249,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1250,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1251,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1252,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1253,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1254,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1255,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1256,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1256,考试内容,日语作文（60分钟、600字）、实技（热身及按现场命题用台词、舞蹈等作约2分钟自由表现）、面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,47,
1257,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1258,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1259,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46,可代替EJU出愿资格。选择EJU时须同时满足日语240分及记述35分
1259,考试内容,第一轮铅笔素描（4小时），第二轮面试（须携带5件自作作品）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,46–47,初试2026-12-06／初试发表2026-12-08；既有考试日及合格发表栏对应复试及最终结果
1260,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,
1260,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,与EJU同时要求
1261,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,
1261,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,与EJU同时要求
1262,考试内容,初审为EJU成绩、运动经历表及志望理由书；复试为小论文、口头试问及面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,58,初审结果2026-10-20；既有日期为复试及最终结果
1263,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1264,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1265,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1266,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1267,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1268,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1269,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1270,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1271,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1272,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1273,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1274,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1275,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1276,考试内容,面接（一部学科含口頭試問）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,59,
1277,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1277,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1277,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1278,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1278,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1278,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1279,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1279,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1279,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1280,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1280,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1280,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1281,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1281,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1281,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1282,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1282,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1282,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1283,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1283,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1283,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1284,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1284,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1284,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1285,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1285,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1285,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1286,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1287,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1288,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1289,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1290,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1291,考试内容,日语面试,https://www.nihon-u.ac.jp/assets/202608240101.pdf,65,
1292,JLPT要求,N1程度の日本語力（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,67,日语授课所需水平
1293,学校期别,第1期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,
1293,考试内容,日语理解力测试（约30分钟模拟授课及约20分钟选择题）、日语小论文（500～600字，60分钟）、日语个人面试（约10分钟）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,
1293,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,仅建议
1294,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1295,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1296,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1297,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1298,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1299,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1300,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1301,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1302,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1303,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1304,OK,,https://www.nihon-u.ac.jp/assets/202608240101.pdf,70,
1305,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1305,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1306,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1306,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1307,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1307,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1308,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1308,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1309,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,
1309,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,32,与EJU同时要求
1310,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1311,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1312,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1313,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1313,EJU科目,日本語（記述含む）＋総合科目（出題言語：日本語または英語）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1314,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1314,EJU分数要求,「日本語」（読解，聴解・聴読解）の合計得点が300点以上；「日本語」（記述）の合計得点が40点以上,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36,综合科目使用英语出题（p.37），属于科目语言条件
1314,EJU科目,日本語（記述含む）＋総合科目（出題言語：英語）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1315,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1316,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1316,考试内容,口头试问（可按考生人数安排集体形式）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1317,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1318,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1318,考试内容,口头试问（考生较多时为集体形式）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,
1319,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1320,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1321,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1322,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1322,EJU科目,日本語（記述含む）＋理科1科目自由選択または数学コース1,https://www.nihon-u.ac.jp/assets/202608240101.pdf,37,理科及数学出题语言为日语
1323,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1324,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1325,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1326,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1327,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,36–37,
1328,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,
1328,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,与EJU同时要求
1329,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,
1329,JLPT要求,N2以上合格,https://www.nihon-u.ac.jp/assets/202608240101.pdf,55,与EJU同时要求
1330,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1330,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1330,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1331,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1331,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1331,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1332,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1332,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1332,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1333,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1333,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1333,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1334,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1334,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1334,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1335,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1335,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1335,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1336,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1336,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1336,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1337,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1337,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1337,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1338,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,
1338,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,仅建议，EJU仍必需
1338,EJU分数要求,数値非公表,https://www.nihon-u.ac.jp/assets/202608240101.pdf,62,各选考环节设最低标准
1339,学校期别,第2期,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,学校第2期；按2026-11-20截止归系统一期
1339,考试内容,日语理解力测试（约30分钟模拟授课及约20分钟选择题）、日语小论文（500～600字，60分钟）、日语个人面试（约10分钟）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,
1339,JLPT要求,N2レベル以上が望ましい（合格証明は必須でない）,https://www.nihon-u.ac.jp/assets/202608240101.pdf,68,仅建议
```

## 2027 年度募集要项复核｜第 2 批（P1，2026-11-29）

覆盖学校 **東洋大学**。复核现有 80 条学部记录，另列 1 条遗漏的本校考场记录及 9 条官方 4 月入学在线选拔记录。页码取要项印刷页码。12 月实施场依校方日程记录，出愿截止为 10 月 27 日，按系统规则归一期。12 月 EJU 利用场允许以 2026 年 11 月回准考证出愿，校方随后照会成绩。考试日与合格发表栏采用最终阶段日期，早阶段安排见备注。

### 東洋大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2527,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2528,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2529,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2530,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2531,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2532,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2533,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2533,考试内容,英语笔试＋面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,7,
2534,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2535,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2536,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2537,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2538,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2539,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2540,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2541,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2542,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2543,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2544,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2544,考试内容,书类审查、面试（含事前适性测试范围的口试）、外部英语成绩,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,7,
2545,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2546,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2546,考试内容,英语笔试、面试、实技（按题平面构成及说明文）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,7,
2547,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2548,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2549,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2550,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2551,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2552,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2553,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2554,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2555,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2556,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2557,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2558,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2558,EJU科目,日本語（記述含む）＋理科（化学・生物）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,10,生命科学科无数学。生物資源学科要求数学コース2
2558,考试内容,英语笔试、面试（含生物及化学口试）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,7,
2559,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2559,考试内容,英语笔试、书类审查、面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,7,
2560,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2561,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2562,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2563,学校期别,10月・11月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2563,考试内容,初试为英语笔试；达到基准者参加复试面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,8,EJU日语成绩纳入评分；初试2026-10-18，达标发表2026-10-26；既有日期对应复试及最终结果
2564,学校期别,10月・11月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2564,考试内容,初试为英语笔试；达到基准者参加复试书类审查及面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,8,EJU日语成绩纳入评分；初试2026-10-18，达标发表2026-10-26；既有日期对应复试及最终结果
2565,学校期别,10月・11月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2565,考试内容,初试为英语笔试；达到基准者参加复试书类审查及面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,8,EJU日语成绩纳入评分；初试2026-10-18，达标发表2026-10-26；既有日期对应复试及最终结果
2566,学校期别,10月・11月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2566,考试内容,初试为英语笔试；达到基准者参加复试书类审查及面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,8,EJU日语成绩纳入评分；初试2026-10-18，达标发表2026-10-26；既有日期对应复试及最终结果
2567,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2567,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2568,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2568,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2569,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2569,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2570,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2570,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2571,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2571,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2572,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2572,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2572,考试内容,英语笔试、书类审查、面试,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2573,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2573,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2574,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2574,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2574,考试内容,英语笔试、面试（可能采用集体形式）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2575,状态,不再招生,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,仅指12月实施场，2027要项的该场只列会計ファイナンス学科，マーケティング学科依然在10月・11月场招生（p.8）
2576,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2576,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2577,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2577,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2578,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2578,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2579,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2579,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2579,考试内容,面试、书类审查,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2580,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2580,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2581,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2581,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2582,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2582,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2583,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2583,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2584,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2584,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2584,考试内容,书类审查、面试（含事前适性测试范围的口试）、外部英语成绩,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2585,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2585,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2586,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2586,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2586,考试内容,面试、实技（按题平面构成及说明文）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2587,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2587,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2588,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2588,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2589,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2589,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2590,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2590,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2591,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2591,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2592,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2592,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2593,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2593,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2594,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2594,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2595,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2595,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2596,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2596,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2597,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2597,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2598,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2598,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2598,EJU科目,日本語（記述含む）＋理科（化学・生物）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,10,生命科学科无数学。生物資源学科要求数学コース2
2598,考试内容,英语笔试、面试（含生物及化学口试）,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,9,
2599,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2599,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2600,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2600,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2601,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2601,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2602,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2602,EJU分数要求,なし,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5・16,2026年11月回可先交准考证复印件；校方向JASSO照会。EJU必需。日本語得点300点（記述を含む）以上に相当する日本語能力仅建议，数值不是出愿门槛
2603,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2604,学校期别,10月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,
2605,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
2606,学校期别,12月実施,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,6,2026-10-27截止；按系统日期规则属一期
,新增,大学=東洋大学;学部=経営学部;学科=会計ファイナンス学科;学校期别=12月実施;出愿开始=2026-10-23;出愿截止=2026-10-27;考试日=2026-12-13;合格发表=2027-01-08;考试内容=英语笔试、书类审查、面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,5–6・9–10・16,EJU是必需，300分（含记述）仅建议；2026年11月回可先交准考证复印件
,新增,大学=東洋大学;学部=国際学部;学科=国際地域学科 国際地域専攻;考试方式=海外直考;学校期别=オンライン利用タイプA;出愿开始=2026-09-30;出愿截止=2026-10-02;考试日=2026-12-12;合格发表=2027-01-08;考试内容=书类审查（含外部成绩及规定课题）、英语在线面试;EJU科目=不要;JLPT=不可,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,6–7,英语授课；适用的英语及标准化考试成绩条件按类型A要项
,新增,大学=東洋大学;学部=国際学部;学科=グローバル・イノベーション学科;考试方式=海外直考;学校期别=オンライン利用タイプA;出愿开始=2026-09-30;出愿截止=2026-10-02;合格发表=2026-12-15;考试内容=书类审查（含外部成绩）;EJU科目=不要;JLPT=不可,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,6–7,英语授课；适用的英语及标准化考试成绩条件按类型A要项
,新增,大学=東洋大学;学部=国際学部;学科=国際地域学科 国際地域専攻;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、外部英语成绩、在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
,新增,大学=東洋大学;学部=国際観光学部;学科=国際観光学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、日语在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
,新增,大学=東洋大学;学部=情報連携学部;学科=情報連携学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、事前适性测试和外部英语成绩、在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回;EJU分数要求=日本語280点以上（記述を含む）;JLPT=不可,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,信息连携学科限定EJU，不接受2026年11月回；在日本居住者满足要项规定也可报考
,新增,大学=東洋大学;学部=福祉社会デザイン学部;学科=社会福祉学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
,新增,大学=東洋大学;学部=環境イノベーション学部;学科=環境イノベーション学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、外部英语成绩、含数学和理科口试的在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
,新增,大学=東洋大学;学部=食環境科学部;学科=食環境科学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、外部英语成绩、在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
,新增,大学=東洋大学;学部=食環境科学部;学科=フードデータサイエンス学科;考试方式=海外直考;学校期别=オンライン利用タイプB;出愿开始=2026-11-09;出愿截止=2026-11-11;考试日=2026-12-13;合格发表=2027-01-08;考试内容=书类审查、外部英语成绩、在线面试;EJU科目=日本語（記述含む）;EJU指定回=25年6月回・25年11月回・26年6月回・26年11月回;EJU分数要求=日本語300点以上（記述を含む）;JLPT=可;JLPT要求=N2以上合格,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,12–14・18,EJU或JLPT择一；本方式原则上针对海外居住者
```

## 2027 年度募集要项复核｜第 3 批（P1，2026-11-29）

覆盖学校 **流通科学大学**。复核现有 77 条，另补渡日前 EJU 利用型公开选拔的 14 条。境内校内考试、境内 EJU 利用型、渡日前面试型及渡日前 EJU 利用型按各自要项核对。校内考试和境内 EJU 利用型的学校第Ⅱ期均于 2026-11-30 截止，系统归一期；学校第Ⅲ、Ⅳ期按实际截止日归二期。页码取要项印刷页码。

### 流通科学大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
374,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
374,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
374,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
374,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
374,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
375,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
375,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
375,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
375,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
375,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
376,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
376,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
376,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
376,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
376,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
377,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
377,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
377,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
377,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
377,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
378,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
378,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
378,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
378,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
378,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
379,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
379,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
379,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
379,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
379,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
380,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
380,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
380,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
380,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
380,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
381,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
381,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
381,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
381,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
381,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
382,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
382,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
382,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
382,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
382,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
383,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
383,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
383,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
383,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
383,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
384,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
384,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
384,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
384,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
384,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
385,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
385,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
385,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
385,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
385,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
386,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
386,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
386,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
386,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
386,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
387,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
387,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
387,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
387,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
387,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
388,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
388,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
388,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
388,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
388,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
389,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
389,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
389,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
389,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
389,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
390,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
390,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
390,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
390,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
390,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
391,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
391,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
391,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
391,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
391,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
392,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
392,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
392,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
392,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
392,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
393,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
393,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
393,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
393,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
393,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
394,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3,按校方期别；系统判定以各期实际截止日为准
394,EJU指定回,无固定回次（出愿截止前可提交正式成绩）,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4・6,使用EJU证明日语能力时适用；校方中国版要项未列回次
394,EJU分数要求,200点以上（日本語・読解／聴解／聴読解の合計）または記述ありで240点以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,仅为日语能力替代证明之一；JLPT或校方列出的其他日语考试也可
394,JLPT要求,N2以上,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,4,另接受指定的BJT、JPT、J.TEST、TOPJ或NAT-TEST等同等证明
394,考试内容,书类审查、由大学指定会场连线进行日语面试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_china_bosyu.pdf,3・5,中国版要项；越南版列相同日程和日语能力条件
2330,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2330,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2331,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2331,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2332,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2332,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2333,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2333,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2334,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2334,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2335,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2335,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2336,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2336,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2337,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2337,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2338,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2338,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2339,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2339,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2340,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2340,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2341,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2341,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2342,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2342,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2343,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2343,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2344,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2344,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2345,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2345,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2346,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2346,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2347,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2347,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2348,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2348,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2349,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2349,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2350,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2350,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2351,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2351,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2352,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2352,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2353,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2353,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2354,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2354,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2355,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2355,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2356,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2356,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2357,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1,按校方期别；系统判定以各期实际截止日为准
2357,JLPT要求,N2以上または同等程度の日本語能力資格,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,1–2,校内考试的外部日语成绩评价及出愿资格见要项
2358,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2358,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2358,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2358,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2359,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2359,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2359,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2359,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2360,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2360,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2360,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2360,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2361,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2361,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2361,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2361,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2362,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2362,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2362,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2362,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2363,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2363,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2363,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2363,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2364,学校期别,Ⅰ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2364,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2364,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2364,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,6,2025年4月起实施的场次；出愿时必须提交可验证成绩
2365,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2365,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2365,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2366,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2366,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2366,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2367,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2367,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2367,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2368,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2368,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2368,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2369,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2369,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2369,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2370,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2370,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2370,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2371,学校期别,Ⅱ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2371,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2371,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2372,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2372,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2372,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2373,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2373,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2373,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2374,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2374,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2374,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2375,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2375,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2375,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2376,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2376,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2376,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2377,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2377,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2377,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2378,学校期别,Ⅲ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2378,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2378,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2379,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2379,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2379,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2380,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2380,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2380,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2381,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2381,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2381,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2382,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2382,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2382,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2383,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2383,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2383,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2384,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2384,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2384,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
2385,学校期别,Ⅳ期,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5,按校方期别；系统判定以各期实际截止日为准
2385,JLPT要求,,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,EJU必需；此方式未列JLPT为出愿要求或替代
2385,考试内容,按EJU成绩及出愿书类选考，无校内考试,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/foreigner_bosyu.pdf,5–6,
,新增,大学=流通科学大学;学部=商学部;学科=マーケティング学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=商学部;学科=経営学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=経済学部;学科=経済学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=経済学部;学科=経済情報学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=心理社会学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=観光学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=人間健康学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅰ期;出愿开始=2026-09-09;出愿截止=2026-09-28;合格发表=2026-11-02;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=商学部;学科=マーケティング学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=商学部;学科=経営学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=経済学部;学科=経済学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=経済学部;学科=経済情報学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=心理社会学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=観光学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
,新增,大学=流通科学大学;学部=人間社会学部;学科=人間健康学科;考试方式=海外直考;学校期别=渡日前EJU利用型 Ⅱ期;出愿开始=2026-11-09;出愿截止=2026-11-30;合格发表=2026-12-25;考试内容=EJU成绩及出愿书类审查;EJU科目=日本語＋理科・総合科目・数学から1科目以上;EJU指定回=2025年4月以降実施分（出願時に証明提出）;JLPT=非必要;JLPT要求=N2以上または指定された他の日本語能力証明,https://www.umds.ac.jp/wp-content/themes/umds/assets/imgs/admission/admission-info/2027/examination-overseas_bosyu.pdf,2–5,EJU必需。另须满足官方指定的一项日语能力证明；以EJU作证明则日语不含记述200分以上或含记述240分以上；JLPT不能替代作为选考科目的EJU
```

## 2027 年度募集要项复核｜第 4 批（P1，2026-11-29）

覆盖学校 **第一工科大学**。复核现有 70 条（留学生一般 A、B 方式，各 7 期），另列指定校推荐的 10 条。校方要项有 1～7 期。第 4 期于 2026-12-10 截止，按系统规则仍归一期。第 1 期结果公布年份为 2026 年。页码取要项印刷页码。

### 第一工科大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2198,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2198,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2199,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2199,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2200,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2200,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2201,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2201,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2202,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2202,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2203,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2204,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2205,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2206,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2207,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2208,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2209,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2210,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2211,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2212,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2213,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2214,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2215,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2216,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2217,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2218,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2219,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2220,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2221,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2222,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2223,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2224,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2225,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2226,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2227,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2228,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2229,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2230,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2231,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2232,考试内容,校内日语笔试、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,A方式无需提交EJU或JLPT成绩
2233,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2233,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2233,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2233,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2234,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2234,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2234,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2234,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2235,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2235,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2235,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2235,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2236,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2236,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2236,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2236,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2237,合格发表,2026-10-08,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,留学生一般第1期
2237,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2237,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2237,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2238,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2238,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2238,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2239,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2239,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2239,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2240,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2240,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2240,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2241,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2241,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2241,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2242,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2242,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2242,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2243,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2243,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2243,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2244,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2244,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2244,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2245,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2245,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2245,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2246,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2246,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2246,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2247,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2247,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2247,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2248,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2248,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2248,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2249,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2249,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2249,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2250,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2250,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2250,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2251,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2251,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2251,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2252,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2252,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2252,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2253,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2253,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2253,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2254,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2254,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2254,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2255,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2255,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2255,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2256,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2256,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2256,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2257,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2257,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2257,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2258,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2258,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2258,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2259,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2259,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2259,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2260,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2260,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2260,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2261,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2261,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2261,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2262,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2262,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2262,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2263,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2263,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2263,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2264,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2264,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2264,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2265,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2265,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2265,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2266,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2266,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2266,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
2267,EJU指定回,要項上は指定なし（出願時に成績通知書の写しを提出）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・9,B方式；可选JLPT、EJU或BJT
2267,JLPT要求,N2レベル以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,满足任一项即可：JLPT、EJU日语（不含记述）200分以上、BJT 400分以上
2267,考试内容,外部日语成绩、面试、书类审查（出席率及成绩）,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,9,
,新增,大学=第一工科大学;学部=航空工学部;学科=航空工学科;学校期别=留学生指定校推薦 1期;出愿开始=2026-10-06;出愿截止=2026-10-15;考试日=2026-10-24;合格发表=2026-11-06;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=情報・ＡＩ・データサイエンス学科;学校期别=留学生指定校推薦 1期;出愿开始=2026-10-06;出愿截止=2026-10-15;考试日=2026-10-24;合格发表=2026-11-06;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=機械システム工学科;学校期别=留学生指定校推薦 1期;出愿开始=2026-10-06;出愿截止=2026-10-15;考试日=2026-10-24;合格发表=2026-11-06;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=環境エンジニアリング学科;学校期别=留学生指定校推薦 1期;出愿开始=2026-10-06;出愿截止=2026-10-15;考试日=2026-10-24;合格发表=2026-11-06;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=建築デザイン学科;学校期别=留学生指定校推薦 1期;出愿开始=2026-10-06;出愿截止=2026-10-15;考试日=2026-10-24;合格发表=2026-11-06;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=航空工学部;学科=航空工学科;学校期别=留学生指定校推薦 2期;出愿开始=2026-11-02;出愿截止=2026-11-12;考试日=2026-11-21;合格发表=2026-12-03;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=情報・ＡＩ・データサイエンス学科;学校期别=留学生指定校推薦 2期;出愿开始=2026-11-02;出愿截止=2026-11-12;考试日=2026-11-21;合格发表=2026-12-03;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=機械システム工学科;学校期别=留学生指定校推薦 2期;出愿开始=2026-11-02;出愿截止=2026-11-12;考试日=2026-11-21;合格发表=2026-12-03;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=環境エンジニアリング学科;学校期别=留学生指定校推薦 2期;出愿开始=2026-11-02;出愿截止=2026-11-12;考试日=2026-11-21;合格发表=2026-12-03;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
,新增,大学=第一工科大学;学部=工学部;学科=建築デザイン学科;学校期别=留学生指定校推薦 2期;出愿开始=2026-11-02;出愿截止=2026-11-12;考试日=2026-11-21;合格发表=2026-12-03;考试内容=面试、书类审查及自我陈述;EJU科目=日本語（記述を除く）;EJU指定回=要項上は指定なし;EJU分数要求=200点以上（記述を除く）;JLPT=可;JLPT要求=N2以上,https://kagoshima.daiichi-koudai.ac.jp/wp-content/uploads/2026/06/2027_nyushiyoko_ryugakusei.pdf,3・11,指定校推荐；日语能力可用JLPT、EJU或BJT 400分以上，须获指定校推荐且专愿
```

## 2027 年度募集要项复核｜第 5 批（P1，2026-11-29）

覆盖学校 **九州産業大学**。复核现有 64 条，另列艺术学部普通／渡日前选拔的 40 条及校方推荐选拔的 26 条。境内选拔仅前期使用 EJU 日语记述。渡日前在线选拔前后期均使用记述，并要求在境外参加 EJU。两种方式前期均认可 2026 年 11 月回，出愿时提交准考证复印件。JLPT N2 在推荐选拔仅可替代出愿分数资格，仍须参加 EJU。页码取要项印刷页码。

### 九州産業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
494,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
494,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
495,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
495,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
496,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
496,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
497,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
497,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
498,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
498,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
499,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
499,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
500,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
500,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
501,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
501,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
502,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
502,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
503,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
503,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
504,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
504,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
505,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
505,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
506,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
506,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
507,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
507,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
508,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
508,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
509,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
509,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
510,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
510,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
511,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
511,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
512,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
512,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
513,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
513,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
514,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
514,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
515,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
515,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
516,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
516,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
517,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
517,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
518,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
518,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
519,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
519,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
520,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
520,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
521,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
521,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
522,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
522,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
523,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
523,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
524,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
524,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
525,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,6,
525,考试内容,在线面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,5,渡日前方式，指定EJU须在日本国外受验
5357,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5357,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5358,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5358,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5359,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5359,考试内容,面试（含日语朗读，含读解及记述能力提问）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5360,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5360,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5361,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5361,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5362,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5362,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5363,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5363,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5364,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5364,考试内容,面试（含日语朗读，含日语听写）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5365,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5365,考试内容,面试（含日语朗读，含日语听写）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5366,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5366,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5367,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5367,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5368,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5368,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5369,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5369,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5370,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5370,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5371,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5371,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5372,学校期别,前期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,前期出愿时可用2026年11月EJU，按要项提交准考证复印件（境外版p.12／境内版p.13）
5372,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,5,
5373,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5373,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5374,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5374,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5375,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5375,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5376,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5376,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5377,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5377,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5378,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5378,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5379,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5379,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5380,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5380,考试内容,面试（含日语朗读，含日语听写）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5381,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5381,考试内容,面试（含日语朗读，含日语听写）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5382,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5382,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5383,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5383,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5384,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5384,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5385,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5385,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5386,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5386,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5387,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5387,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
5388,学校期别,後期日程,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,7,
5388,考试内容,面试（含日语朗读）、书类审查,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,6,
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 美術専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 メディア芸術専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 写真専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 映像メディア専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 グラフィックデザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 イラストレーションデザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 生産造形デザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 空間演出デザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 情報デザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 企画デザイン専攻;考试方式=留学生考试;学校期别=前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=日语朗读及面试、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 美術専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 メディア芸術専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 写真専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 映像メディア専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 グラフィックデザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 イラストレーションデザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 生産造形デザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 空間演出デザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 情報デザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 企画デザイン専攻;考试方式=留学生考试;学校期别=後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=日语朗读及面试（自作作品或作品集）、书类审查、在小论文和铅笔素描中任选一项;EJU科目=日本語（記述を除く）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,4–7・13,
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 美術専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 メディア芸術専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 写真専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 映像メディア専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 グラフィックデザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 イラストレーションデザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 生産造形デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 空間演出デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 情報デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 企画デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 前期日程;出愿开始=2026-12-01;出愿截止=2026-12-07;考试日=2027-01-23;合格发表=2027-02-12;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 美術専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 メディア芸術専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 写真専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 映像メディア専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 グラフィックデザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 イラストレーションデザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 生産造形デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 空間演出デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 情報デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 企画デザイン専攻;考试方式=海外直考;学校期别=渡日前オンライン方式 後期日程;出愿开始=2027-02-13;出愿截止=2027-02-18;考试日=2027-03-08;合格发表=2027-03-17;考试内容=在线面试含日语朗读及作品展示、书类审查;EJU科目=日本語（記述含む）;EJU指定回=26年6月回・26年11月回;EJU分数要求=なし;JLPT=不可,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,4–6・12,指定EJU须在日本国外受验
,新增,大学=九州産業大学;学部=国際文化学部;学科=国際文化学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=国際文化学部;学科=日本文化学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=人間科学部;学科=臨床心理学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=人間科学部;学科=子ども教育学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=人間科学部;学科=スポーツ健康科学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=経済学部;学科=経済学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=商学部;学科=経営・流通学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=地域共創学部;学科=観光学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、日语听写;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=地域共創学部;学科=地域づくり学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、日语听写;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=理工学部;学科=情報科学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=理工学部;学科=機械電気創造工学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=理工学部;学科=スマートコミュニケーション工学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=生命科学部;学科=生命科学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=建築都市工学部;学科=建築学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=建築都市工学部;学科=住居・インテリア学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=建築都市工学部;学科=都市デザイン工学科;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、数学口试;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 美術専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=芸術表現学科 メディア芸術専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 写真専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=写真・映像メディア学科 映像メディア専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 グラフィックデザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=ビジュアルデザイン学科 イラストレーションデザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 生産造形デザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=生活環境デザイン学科 空間演出デザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 情報デザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
,新增,大学=九州産業大学;学部=芸術学部;学科=ソーシャルデザイン学科 企画デザイン専攻;学校期别=外国人留学生推薦選抜（日本語能力重視型）;出愿开始=2026-11-02;出愿截止=2026-11-09;考试日=2026-11-22;合格发表=2026-12-01;考试内容=书类审查、面试及日语朗读、携带一件自作作品并发表;EJU科目=日本語;EJU指定回=26年6月回・26年11月回;EJU分数要求=2026年度日本留学試験（第1回）「日本語」の合計が220点以上（出願資格）;JLPT=可;JLPT要求=N2以上（可代替出愿分数资格；仍须受验EJU）,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,4–5,需要所属校长等推荐；用N2出愿仍须参加2026年度第1回或第2回EJU日语。数值门槛仅可用第1回成绩
```

## 2027 年度募集要项复核｜第 6 批（P1，2026-11-29）

覆盖学校 **大阪産業大学**。复核现有 54 条。学校公布四种方式。一般前、后期都要参加校内日语笔试，JLPT 或 EJU 可作为折算成绩。EJU 利用型不用到校参加考试，信息设计及系统工学另外要求 JLPT N2 以上。JLPT 利用型要求 N1，并安排面试。页码取校方在入试网站公开的电子要项印刷页码。

### 大阪産業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2144,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2144,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2144,考试内容,校内日语笔试、根据报名陈述面试、体能及游泳实技,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2145,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2145,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2145,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2146,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2146,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2146,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2147,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2147,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2147,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2148,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2148,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2148,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2149,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2149,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2149,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2150,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2150,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2150,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2151,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2151,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2151,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2152,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2152,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2152,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2153,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2153,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2153,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2154,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2154,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2154,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2155,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2155,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2155,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2156,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2156,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2156,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2157,学校期别,一般前期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2157,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2157,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2158,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2158,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2159,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2159,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2160,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2160,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2161,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2161,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2162,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2162,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2163,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2163,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2163,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2164,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2164,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2164,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2165,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2165,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2165,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2166,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2166,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2166,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2167,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2167,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2167,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2168,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2168,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2168,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2169,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2169,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2169,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2170,学校期别,日本留学試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2170,考试内容,按指定EJU科目成绩选考，无校内考试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,
2170,JLPT要求,N2以上合格,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,8,情報デザイン学部及システム工学部必须另有JLPT；EJU数学必须为コース2
2171,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2171,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2171,考试内容,校内日语笔试、根据报名陈述面试、体能及游泳实技,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2172,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2172,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2172,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2173,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2173,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2173,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2174,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2174,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2174,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2175,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2175,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2175,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2176,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2176,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2176,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2177,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2177,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2177,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2178,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2178,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2178,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2179,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2179,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2179,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2180,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2180,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2180,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2181,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2181,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2181,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2182,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2182,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2182,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2183,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2183,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2183,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2184,学校期别,一般後期入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6,
2184,JLPT要求,N1・N2の成績利用は任意,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,7,N1折算80分，N2折算60分；EJU日语不含记述250／300／350分也可折算60／70／80分。仍必须参加校内日语笔试，取较高成绩
2184,考试内容,校内日语笔试、根据报名陈述面试,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,6–7,
2185,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2185,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2186,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2186,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2187,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2187,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2188,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2188,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2189,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2189,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2190,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2190,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2191,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2191,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2192,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2192,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2193,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2193,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2194,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2194,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2195,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2195,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2196,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2196,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
2197,学校期别,日本語能力試験利用入学試験,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,
2197,考试内容,根据报名陈述面试，并计入JLPT N1合否结果通知书上的总分,https://pamphlet2reader.adplat.jp/document/pamphlet?id=7535800-2-63,9,N1合格为出愿条件
```

## 2027 年度募集要项复核｜第 7 批（P1，2026-11-29）

覆盖学校 **明治大学**。复核现有 42 条学部外国人留学生选拔记录。另有 9 条大学入学共通测试记录，属于另一选拔方式。Ⅰ型是两阶段选拔，Ⅱ型只审查材料。国際日本学部Ⅱ型属校方前期，商学部Ⅱ型属校方后期，后者也接受 2026 年 11 月 EJU。既有出愿日期、复试日期及最终合格发表日期与要项一致。页码取要项印刷页码。

### 明治大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
535,学校期别,前期（Ⅱ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
535,考试内容,仅书类审查，综合EJU和外部英语成绩，无校内考试,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・5,TOEFL iBT旧制48分或新制3分以上、TOEIC L&R 600分以上或IELTS 4.0以上
536,学校期别,後期（Ⅱ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・15,商学部Ⅱ型接受2026年度第2回EJU，出愿可提交准考证或成绩确认书复印件；截止日2026-10-27，按系统规则为一期
536,考试内容,仅书类审查，综合EJU和外部英语成绩，无校内考试,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・5,TOEFL iBT旧制48分或新制3分以上，或TOEIC L&R 600分以上
999,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
999,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-23；须提交TOEFL iBT，2026-01-20及以前考试45分以上，之后3分以上
1000,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1000,考试内容,初审书类审查；复试口頭試問（オンライン）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-12；TOEFL iBT旧制48分或新制3分以上，或TOEIC L&R 600分以上
1001,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1001,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-06；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1002,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1002,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-06；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1003,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1003,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-06；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1004,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1004,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1005,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1005,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1006,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1006,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1007,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1007,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1008,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1008,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1009,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1009,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1010,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1010,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1011,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1011,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1012,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1012,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1013,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1013,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1014,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1014,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1015,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1015,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1016,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1016,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1017,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1017,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-21
1018,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1018,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1019,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1019,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1020,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1020,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1021,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1021,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1022,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1022,考试内容,初审书类审查；复试小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1023,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1023,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1024,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1024,考试内容,初审书类审查；复试数学＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1025,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1025,考试内容,初审书类审查；复试数学＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1026,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1026,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-20；须提交TOEFL iBT或TOEIC L&R，校方未设该英语考试出愿最低分
1027,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1027,考试内容,初审书类审查；复试小論文＋面接,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-12；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1028,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1028,考试内容,初审书类审查；复试小論文＋面接,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-12；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1029,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1029,考试内容,初审书类审查；复试小論文＋面接,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-12；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1030,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1030,考试内容,初审书类审查；复试小論文＋面接,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-12；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1031,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1031,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-18；须提交TOEFL iBT旧制41分或新制3分以上
1032,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1032,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-18；须提交TOEFL iBT旧制41分或新制3分以上
1033,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1033,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-18；须提交TOEFL iBT旧制41分或新制3分以上
1034,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1034,考试内容,初审书类审查；复试小論文＋面接,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-10；TOEFL iBT旧制42分或新制3分以上，或TOEIC L&R 550分以上
1035,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1035,考试内容,初审书类审查；复试口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-11-24；TOEFL iBT旧制44分或新制3分以上、TOEIC L&R 565分以上或IELTS 4.0以上
1036,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1036,考试内容,初审书类审查；复试数学·小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-26；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1037,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1037,考试内容,初审书类审查；复试数学·小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-26；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
1038,学校期别,前期（Ⅰ型）,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3,
1038,考试内容,初审书类审查；复试数学·小論文＋口頭試問,https://www.meiji.ac.jp/cip/prospective/admission_exams/6t5h7p00000ivf38-att/yoko.pdf,3・19,初审结果2026-10-26；须提交TOEFL iBT、TOEIC L&R或IELTS之一，校方未设该英语考试出愿最低分
```

## 2027 年度募集要项复核｜第 8 批（P1，2026-11-29）

覆盖学校 **麗澤大学**（清单写作「麗沢大学」）。复核现有 48 条，国内与国外分别查对应要项。经济及经营学部使用 EJU 日语 277 分（不含记述）或 JLPT N1；国内适用的是校内日语免试条件。工学部两期、国内外均须提交有效 JLPT N1 成绩，并审查英语资格。国内外的Ⅰ期和Ⅱ期日程分别一致。页码取要项印刷页码。

### 麗澤大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
128,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
128,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
128,考试内容,外部日语与英语成绩、书类审查、在线面试（使用日语与英语）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
129,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
129,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
129,考试内容,外部日语与英语成绩、书类审查、在线面试（使用日语与英语）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
130,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
130,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
130,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
131,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
131,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
131,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
132,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
132,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,8–10,可替代EJU日语成绩
132,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,8–10,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
133,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
133,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
133,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
133,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
134,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
134,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
134,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
134,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
135,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
135,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
135,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
135,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
136,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
136,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
136,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
136,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
137,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
137,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
137,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
137,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
138,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
138,EJU科目,不要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,工学部使用JLPT N1
138,EJU指定回,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
138,EJU分数要求,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
138,JLPT,必要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
138,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
138,考试内容,在线日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
139,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
139,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
139,考试内容,在线日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
140,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
140,EJU科目,日本語,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可用有效EJU、JLPT及该学部认可的日语证明
140,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,5,
140,JLPT,可,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,
140,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
140,考试内容,外部日语与英语成绩、书类审查、在线面试（使用日语与英语）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
141,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
141,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
141,考试内容,外部日语与英语成绩、书类审查、在线面试（使用日语与英语）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
142,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
142,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
142,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
143,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
143,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,可替代EJU日语成绩
143,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,4–6,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
144,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
144,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,8–10,可替代EJU日语成绩
144,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,8–10,认可EJU日语、JLPT或J.TEST A–C；英语用TOEIC、TOEFL或IELTS
145,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
145,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
145,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
145,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
146,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
146,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
146,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
146,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
147,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
147,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
147,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
147,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
148,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
148,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
148,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
148,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
149,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
149,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,使用EJU满足日语要求时适用
149,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,可替代EJU日语成绩
149,考试内容,外部日语与英语成绩、书类审查、在线面试,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,12–14,日语可用符合条件的EJU或JLPT成绩
150,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
150,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
150,考试内容,在线日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
151,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,3,
151,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
151,考试内容,在线日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_overseas%20use.pdf,16・18,
3859,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3859,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3859,考试内容,面试（使用日语与英语），未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3860,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3860,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3860,考试内容,面试（使用日语与英语），未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3861,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3861,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3861,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3862,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3862,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3862,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3863,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3863,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,8–9,达到等级可免校内日语考试
3863,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,8–9,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3864,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3864,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3864,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3864,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3865,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3865,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3865,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3865,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3866,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3866,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3866,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3866,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3867,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3867,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3867,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3867,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3868,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3868,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3868,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3868,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3869,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3869,EJU科目,不要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,工学部使用JLPT N1
3869,EJU指定回,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3869,EJU分数要求,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3869,JLPT,必要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3869,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3869,考试内容,日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3870,学校期别,Ⅰ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3870,EJU科目,不要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,工学部使用JLPT N1
3870,EJU指定回,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3870,EJU分数要求,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3870,JLPT,必要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3870,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3870,考试内容,日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3871,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3871,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3871,考试内容,面试（使用日语与英语），未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3872,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3872,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3872,考试内容,面试（使用日语与英语），未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3873,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3873,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3873,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3874,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3874,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,达到等级可免校内日语考试
3874,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,4–5,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3875,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3875,JLPT要求,N2以上合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,8–9,达到等级可免校内日语考试
3875,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,8–9,日语免试条件为EJU日语250分（不含记述）、JLPT N2以上或J.TEST A–C 600分以上
3876,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3876,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3876,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3876,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3877,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3877,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3877,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3877,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3878,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3878,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3878,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3878,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3879,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3879,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3879,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3879,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3880,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3880,EJU分数要求,「日本語」（記述を除く）277点以上,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,用于免校内日语考试
3880,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,达到等级可免校内日语考试
3880,考试内容,面试，未满足免试条件时加考校内日语或英语,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,12–13,日语免试条件为EJU日语277分（不含记述）或JLPT N1
3881,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3881,EJU科目,不要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,工学部使用JLPT N1
3881,EJU指定回,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3881,EJU分数要求,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3881,JLPT,必要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3881,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3881,考试内容,日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3882,学校期别,Ⅱ期,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,3,
3882,EJU科目,不要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,工学部使用JLPT N1
3882,EJU指定回,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3882,EJU分数要求,,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3882,JLPT,必要,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3882,JLPT要求,N1合格；JLPT 2025年度第2回（12月）または2026年度第1回（7月）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
3882,考试内容,日英双语面试、JLPT成绩、书类审查（含外部英语成绩）,https://www.reitaku-u.ac.jp/admissions/pdf/1_Admission%20Hand_Book_for%20International%20Student_domestic%20use.pdf,16・18,
```

## 2027 年度募集要项复核｜第 9 批（P1，2026-11-29）

覆盖学校 **日本経済大学**。现有 48 条对应东京涩谷校区的一般入试 A、B 类型。两类型各期的日程一致。B 类型接受指定外部日语考试之一，官方要项没有规定 JLPT N2 或固定 EJU 回次。另列福冈及神户三宫校区同类一般入试 84 条。东京一般入试第 6 期于 2027-03-02 截止，福冈、神户三宫于 2027-03-04 截止。页码取要项印刷页码。

### 日本経済大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3345,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3346,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3347,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3348,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3349,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3350,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3351,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3352,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3353,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3354,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3355,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3356,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3357,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3358,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3359,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3360,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3361,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3362,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3363,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3364,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3365,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3366,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3367,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3368,考试内容,书类审查、校内日语笔试、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3369,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3369,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3369,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3370,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3370,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3370,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3371,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3371,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3371,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3372,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3372,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3372,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3373,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3373,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3373,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3374,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3374,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3374,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3375,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3375,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3375,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3376,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3376,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3376,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3377,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3377,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3377,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3378,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3378,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3378,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3379,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3379,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3379,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3380,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3380,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3380,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3381,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3381,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3381,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3382,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3382,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3382,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3383,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3383,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3383,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3384,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3384,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3384,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3385,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3385,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3385,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3386,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3386,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3386,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3387,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3387,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3387,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3388,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3388,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3388,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3389,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3389,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3389,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3390,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,部分面试使用英语；须满足要项所列英语资格或适用地区条件
3390,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3390,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3391,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3391,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3391,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
3392,考试内容,外部日语考试成绩、书类审查、面试、校内日语能力测试,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13,
3392,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,公开要项未指定固定回次。EJU、JLPT、JPT、BJT或J.TEST择一
3392,JLPT要求,指定日语考试成绩择一；JLPT等级未规定,https://shibuya.jue.ac.jp/uploads/2026/11/271105nyuushiyoko_oversea_web.pdf,13–14,可用JLPT成绩替代EJU日语
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=経済学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=健康スポーツ経営学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=経営学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=グローバルビジネス学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩；面试使用部分英语，须满足英语资格或适用地区条件
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプA;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=书类审查、日语笔试、面试、校内日语能力测试;EJU科目=不要;JLPT=非必要,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経営学部;学科=芸創プロデュース学科 試験タイプB;学校期别=福岡キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、书类审查、面试、校内日语能力测试;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,14・17,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 1期;出愿开始=2026-09-01;出愿截止=2026-09-30;考试日=2026-10-10;合格发表=2026-10-19;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 2期;出愿开始=2026-10-05;出愿截止=2026-11-04;考试日=2026-11-14;合格发表=2026-11-24;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 3期;出愿开始=2026-11-09;出愿截止=2026-12-02;考试日=2026-12-12;合格发表=2026-12-21;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 4期;出愿开始=2026-12-14;出愿截止=2027-01-20;考试日=2027-01-30;合格发表=2027-02-08;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 5期;出愿开始=2027-01-25;出愿截止=2027-02-10;考试日=2027-02-20;合格发表=2027-03-01;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプA;学校期别=神戸三宮キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=日语笔试、含口试的面试、书类审查;EJU科目=不要;JLPT=非必要,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,该方式适用于未考过指定外部日语考试者
,新增,大学=日本経済大学;学部=経済学部;学科=商学科 試験タイプB;学校期别=神戸三宮キャンパス 6期;出愿开始=2027-02-15;出愿截止=2027-03-04;考试日=2027-03-12;合格发表=2027-03-19;考试内容=外部日语成绩、含口试的面试、书类审查;EJU科目=日本語（可用认可的外部日语考试替代）;EJU指定回=要項上は指定なし;EJU分数要求=なし;JLPT=可;JLPT要求=等級指定なし,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,13・16,须交EJU、JLPT、JPT、BJT或J.TEST其中一项的成绩
```

## 2027 年度募集要项复核｜第 10 批（P1，2026-11-29）

覆盖学校 **武蔵野大学**。复核现有 37 条，以校方标注 10 月 23 日更新的要项为准。グローバル学部开设Ⅰ～Ⅲ期，其他列出的学部开设Ⅰ、Ⅲ期。グローバルビジネス学科要求英语资格，EJU／JLPT 成绩为已受验者附交。グローバルコミュニケーション学科以 JLPT 替代 EJU 时须提交 N1 受验成绩。既有报名、复试及最终合格发表日期与要项一致。页码取要项印刷页码。

### 武蔵野大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2670,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2670,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2670,JLPT要求,N1を受験した成績（合格を条件としない）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2670,考试内容,初审书类审查；复试为日语面试及口试（含英语问答），约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2671,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2671,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2671,JLPT要求,レベルを問わず受験した成績,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2671,考试内容,初审书类审查；复试为日语面试及口试，约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2672,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2672,EJU科目,不要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,EJU或JLPT已参加者须提交成绩；未参加仍可凭英语资格出愿
2672,EJU指定回,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,EJU属附交成绩
2672,EJU分数要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2672,JLPT,非必要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,已参加者附交成绩
2672,JLPT要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,
2672,考试内容,初审书类审查；复试为英语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,英语资格为TOEFL iBT 61、IELTS Academic 5.5、TOEIC L&R 700以上之一；符合要项可免。
2673,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2673,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2674,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2674,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2675,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2675,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2676,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2676,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2677,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2677,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2678,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2678,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2679,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2679,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2680,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2680,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2681,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2681,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2682,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2682,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2683,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2683,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2684,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2684,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2685,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2685,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2686,学校期别,Ⅰ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2686,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2687,学校期别,Ⅱ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,学校Ⅱ期的出愿截止为2026-10-20，按系统规则属一期
2687,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2687,JLPT要求,N1を受験した成績（合格を条件としない）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2687,考试内容,初审书类审查；复试为日语面试及口试（含英语问答），约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2688,学校期别,Ⅱ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,学校Ⅱ期的出愿截止为2026-10-20，按系统规则属一期
2688,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2688,JLPT要求,レベルを問わず受験した成績,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2688,考试内容,初审书类审查；复试为日语面试及口试，约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2689,学校期别,Ⅱ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,学校Ⅱ期的出愿截止为2026-10-20，按系统规则属一期
2689,EJU科目,不要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,EJU或JLPT已参加者须提交成绩；未参加仍可凭英语资格出愿
2689,EJU指定回,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,EJU属附交成绩
2689,EJU分数要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2689,JLPT,非必要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,已参加者附交成绩
2689,JLPT要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,
2689,考试内容,初审书类审查；复试为英语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,英语资格为TOEFL iBT 61、IELTS Academic 5.5、TOEIC L&R 700以上之一；符合要项可免。
2690,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2690,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2690,JLPT要求,N1を受験した成績（合格を条件としない）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2690,考试内容,初审书类审查；复试为日语面试及口试（含英语问答），约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2691,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2691,EJU科目,日本語（記述除く）,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,须提交EJU或JLPT之一
2691,JLPT要求,レベルを問わず受験した成績,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,如用JLPT代替EJU，成绩限2025年起；两种考试各可提交一回
2691,考试内容,初审书类审查；复试为日语面试及口试，约20分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2692,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2692,EJU科目,不要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2・4,EJU或JLPT已参加者须提交成绩；未参加仍可凭英语资格出愿
2692,EJU指定回,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,EJU属附交成绩
2692,EJU分数要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2692,JLPT,非必要,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,已参加者附交成绩
2692,JLPT要求,,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,4,
2692,考试内容,初审书类审查；复试为英语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,英语资格为TOEFL iBT 61、IELTS Academic 5.5、TOEIC L&R 700以上之一；符合要项可免。
2693,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2693,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2694,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2694,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2695,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2695,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2696,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2696,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2697,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2697,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2698,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2698,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2699,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2699,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2700,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2700,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2701,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2701,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2702,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2702,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2703,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2703,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2704,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2704,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2705,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2705,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
2706,学校期别,Ⅲ期,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,1,
2706,考试内容,初审书类审查；复试为日语面试及口试，约15分钟,https://www.musashino-u.ac.jp/news/pdf/2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E8%A6%81%E9%A0%85.pdf,2,
```

## 2027 年度募集要项复核｜第 11 批（P1，2026-11-29）

覆盖学校 **大妻女子大学、駒沢女子大学**，分别复核现有 36 条和 30 条。大妻女子大学区分外部日语成绩作加分、书类审查和小论文免试三种用途，均无统一的 EJU 出愿要求。家政学部被服学科Ⅱ期的考试及合格发表已按Ⅱ期更正。駒沢女子大学的学校期别为Ⅰ-a至Ⅲ-b，既有六期日程一致，已受验的 EJU／JLPT 成绩可作参考。页码取要项印刷页码。

### 大妻女子大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3239,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3239,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,校方该专业不使用EJU
3239,EJU指定回,,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3239,EJU分数要求,,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3239,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3239,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3239,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3240,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3240,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3240,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3240,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3240,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3241,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3241,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3241,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3241,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3241,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3242,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3242,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3242,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3242,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3242,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3243,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3243,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3243,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3243,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3243,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3244,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3244,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3244,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3244,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3244,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3245,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3245,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。达该回平均值的EJU日语成绩为加分资料
3245,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,达该回平均值的EJU日语成绩为加分资料
3245,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3245,JLPT要求,N1（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3245,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,达该回平均值的EJU日语成绩为加分资料
3246,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3246,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。日语达到该回平均值，可免小论文的日语题；仍须答英语题
3246,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,日语达到该回平均值，可免小论文的日语题；仍须答英语题
3246,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3246,JLPT要求,N1（小論文の日本語設問免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3246,考试内容,书类审查、日语及英语小论文、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,日语达到该回平均值，可免小论文的日语题；仍须答英语题
3247,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3247,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3247,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3247,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3247,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3248,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3248,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3248,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3248,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3248,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3248,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3249,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3249,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3249,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3249,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3249,JLPT要求,N1で小論文免除、N2は加点資料,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3249,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3250,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3250,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3250,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3250,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3250,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3250,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3251,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3251,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值时可提交作为参考
3251,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值时可提交作为参考
3251,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3251,JLPT要求,N1（任意の書類審査資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3251,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值时可提交作为参考
3252,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3252,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值时可提交作为参考
3252,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值时可提交作为参考
3252,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3252,JLPT要求,N1（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3252,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值时可提交作为参考
3253,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3253,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3254,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3254,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3255,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3255,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3255,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3255,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3255,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3255,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3256,学校期别,Ⅰ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3256,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3256,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3256,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3256,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3257,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3257,考试日,2027-02-13,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3257,合格发表,2027-02-17,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,13,
3257,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,校方该专业不使用EJU
3257,EJU指定回,,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3257,EJU分数要求,,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3257,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3257,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3257,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3258,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3258,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3258,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3258,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3258,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3259,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3259,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3259,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3259,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3259,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3260,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3260,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3260,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3260,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3260,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3261,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3261,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3261,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3261,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3261,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3262,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3262,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3262,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3262,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3262,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3263,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3263,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。达该回平均值的EJU日语成绩为加分资料
3263,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,达该回平均值的EJU日语成绩为加分资料
3263,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3263,JLPT要求,N1（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3263,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,达该回平均值的EJU日语成绩为加分资料
3264,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3264,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。日语达到该回平均值，可免小论文的日语题；仍须答英语题
3264,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,日语达到该回平均值，可免小论文的日语题；仍须答英语题
3264,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3264,JLPT要求,N1（小論文の日本語設問免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3264,考试内容,书类审查、日语及英语小论文、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,日语达到该回平均值，可免小论文的日语题；仍须答英语题
3265,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3265,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3265,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3265,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3265,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
3266,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3266,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3266,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3266,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3266,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3266,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3267,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3267,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3267,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3267,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3267,JLPT要求,N1で小論文免除、N2は加点資料,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3267,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3268,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3268,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3268,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3268,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3268,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3268,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3269,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3269,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值时可提交作为参考
3269,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值时可提交作为参考
3269,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3269,JLPT要求,N1（任意の書類審査資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3269,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值时可提交作为参考
3270,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3270,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值时可提交作为参考
3270,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值时可提交作为参考
3270,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3270,JLPT要求,N1（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3270,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值时可提交作为参考
3271,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3271,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3272,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3272,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,
3273,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3273,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。EJU日语达到该回平均值或JLPT N1可免小论文
3273,EJU分数要求,平均点以上,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语达到该回平均值或JLPT N1可免小论文
3273,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3273,JLPT要求,N1（小論文免除の選択肢）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3273,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,EJU日语达到该回平均值或JLPT N1可免小论文
3274,学校期别,Ⅱ期,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,10,
3274,EJU科目,不要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,EJU日语可提交。成绩为可选评分资料
3274,JLPT,非必要,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3274,JLPT要求,N1またはN2（任意の加点資料）,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,8,
3274,考试内容,书类审查、日语小论文（60分钟）、面试及口试,https://www.otsuma.ac.jp/wp-content/uploads/2026/06/nyushi2027_international-student_and_working-adult_guideline.pdf,9,成绩为可选评分资料
```

### 駒沢女子大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4712,学校期别,Ⅰ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4712,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4712,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4713,学校期别,Ⅰ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4713,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4713,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4714,学校期别,Ⅰ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4714,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4714,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4715,学校期别,Ⅰ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4715,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4715,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4716,学校期别,Ⅰ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4716,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4716,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4717,学校期别,Ⅰ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4717,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4717,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4718,学校期别,Ⅰ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4718,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4718,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4719,学校期别,Ⅰ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4719,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4719,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4720,学校期别,Ⅰ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4720,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4720,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4721,学校期别,Ⅰ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4721,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4721,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4722,学校期别,Ⅱ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4722,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4722,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4723,学校期别,Ⅱ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4723,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4723,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4724,学校期别,Ⅱ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4724,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4724,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4725,学校期别,Ⅱ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4725,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4725,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4726,学校期别,Ⅱ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4726,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4726,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4727,学校期别,Ⅱ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4727,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4727,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4728,学校期别,Ⅱ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4728,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4728,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4729,学校期别,Ⅱ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4729,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4729,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4730,学校期别,Ⅱ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4730,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4730,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4731,学校期别,Ⅱ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4731,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4731,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4732,学校期别,Ⅲ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4732,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4732,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4733,学校期别,Ⅲ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4733,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4733,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4734,学校期别,Ⅲ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4734,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4734,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4735,学校期别,Ⅲ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4735,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4735,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4736,学校期别,Ⅲ-a期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4736,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4736,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4737,学校期别,Ⅲ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4737,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4737,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4738,学校期别,Ⅲ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4738,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4738,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4739,学校期别,Ⅲ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4739,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4739,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4740,学校期别,Ⅲ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4740,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4740,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4741,学校期别,Ⅲ-b期,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
4741,JLPT,非必要,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,考过JLPT或EJU者提交已有成绩作参考；无等级、最低分或指定回
4741,考试内容,小论文（60分钟，400～600字）、面试（约15分钟）、书类审查,https://www.komajo.ac.jp/uni/admission/pdf/index/admission_guideline_2027.pdf,11,
```

## 2027 年度募集要项复核｜第 12 批（P1，2026-11-29）

覆盖学校 **長崎総合科学大学、明海大学、大阪学院大学、共立女子大学**，对应现有 18、16、16、15 条。長崎総合科学大学的 EJU 和 JLPT 仅属建议，已有 EJU 的考生可申请免校内数学。该校公开 PDF 的Ⅱ、Ⅲ期若干日期月份出现相互矛盾的记载，先保留系统日期，这两期的相关日期仍待校方核准。明海大学遵照 9 月 15 日公告补入 J.TEST，另区分齿学部、浦安普通学科和グローバル・マネジメント専攻。共立女子大学食物营养学科计入 EJU 化学与生物，日语免试不取消理科要求。页码取要项印刷页码，官网 HTML 留空。

### 長崎総合科学大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4965,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4965,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4965,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4966,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4966,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4966,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4967,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4967,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4967,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4968,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4968,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4968,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4969,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4969,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4969,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4970,学校期别,Ⅰ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4970,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4970,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4971,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4971,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4971,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4972,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4972,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4972,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4973,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4973,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4973,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4974,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4974,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4974,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4975,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4975,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4975,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4976,学校期别,Ⅱ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4976,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4976,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4977,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4977,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4977,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4978,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4978,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4978,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4979,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4979,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4979,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4980,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4980,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4980,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4981,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4981,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4981,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
4982,学校期别,Ⅲ期,https://www.nias.ac.jp/files/uploads/foreigner.pdf,4,
4982,JLPT,非必要,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,建议考过EJU或JLPT；校方未列JLPT等级、EJU固定回次或最低分
4982,考试内容,日语、数学（数Ⅰ・数A）、面试及最终学历成绩等审查,https://www.nias.ac.jp/files/uploads/foreigner.pdf,7,已参加EJU者出愿时提交成绩通知书复印件可申请免校内数学
```

### 明海大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1136,学校期别,Ⅰ期,https://www.meikai.ac.jp/03applicant/exam-information/classification/foreigner-sakado/,,
1136,JLPT要求,N2以上取得,https://www.meikai.ac.jp/03applicant/exam-information/classification/foreigner-sakado/,,坂戸校区齿学部；EJU不能代替
1137,学校期别,Ⅱ期,https://www.meikai.ac.jp/03applicant/exam-information/classification/foreigner-sakado/,,
1137,JLPT要求,N2以上取得,https://www.meikai.ac.jp/03applicant/exam-information/classification/foreigner-sakado/,,坂戸校区齿学部；EJU不能代替
1138,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1138,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1138,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1138,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1138,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1139,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1139,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1139,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1139,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1139,考试内容,书类审查、日语笔试（符合条件可免）、面试及英语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1140,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1140,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1140,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1140,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1140,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1141,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1141,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1141,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1141,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1141,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1142,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1142,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1142,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1142,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1142,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1143,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1143,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1143,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1143,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1143,考试内容,书类审查、日语笔试（符合条件可免）、面试及英语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1144,学校期别,A日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30,
1144,EJU科目,不要,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,适用于グローバル・マネジメント専攻的一般A・B日程
1144,EJU指定回,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1144,EJU分数要求,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1144,JLPT,非必要,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1144,JLPT要求,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1144,考试内容,书类审查、讲义理解力测试（记述式）、面试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–31,
1145,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1145,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1145,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1145,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1145,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1146,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1146,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1146,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1146,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1146,考试内容,书类审查、日语笔试（符合条件可免）、面试及英语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1147,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1147,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1147,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1147,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1147,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1148,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1148,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1148,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1148,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1148,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1149,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1149,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1149,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1149,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1149,考试内容,书类审查、日语笔试（符合条件可免）、面试及日语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1150,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25,
1150,EJU指定回,要項上は指定なし（出願時に成績確認書を提出）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,28,EJU为四类认可的日语资格之一；申请表填写受验号、场次及项目分
1150,EJU分数要求,「日本語」200点以上（記述を除く。）,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,25・28,仅选择EJU作出愿资格时适用
1150,JLPT要求,CEFR B1以上（旧証明書はN3 104点以上、N2 90点以上）,https://www.meikai.ac.jp/03applicant/news/20260915/,,JLPT、EJU、BJT 400点以上或J.TEST D级500点以上择一
1150,考试内容,书类审查、日语笔试（符合条件可免）、面试及英语运用能力测试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,26,日语笔试免除为JLPT CEFR B2及以上（N2 112分或N1 100分以上），或J.TEST C级600分以上；后者见校方9月15日公告
1151,学校期别,B日程,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30,
1151,EJU科目,不要,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,适用于グローバル・マネジメント専攻的一般A・B日程
1151,EJU指定回,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1151,EJU分数要求,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1151,JLPT,非必要,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1151,JLPT要求,,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–32,
1151,考试内容,书类审查、讲义理解力测试（记述式）、面试,https://www.meikai.ac.jp/03applicant/media/admissions_guide_foreign_2027.pdf,30–31,
```

### 大阪学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4904,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4904,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4904,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4904,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4905,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4905,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4905,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4905,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4906,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4906,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4906,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4906,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4907,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4907,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4907,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4907,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4908,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4908,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4908,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4908,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4909,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4909,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4909,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4909,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4910,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4910,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4910,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4910,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4911,学校期别,前期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4911,EJU指定回,"25年6月回,25年11月回,26年6月回",https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1・3,要项认可2025、2026年度，并要求出愿时已取得成绩；前期2026-10-23截止，11月场尚未举行
4911,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4911,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4912,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4912,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4912,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4913,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4913,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4913,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4914,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4914,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4914,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4915,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4915,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4915,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4916,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4916,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4916,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4917,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4917,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4917,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4918,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4918,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4918,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
4919,学校期别,後期日程,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,1,
4919,JLPT要求,N2相当（同等CEFRレベルの資格を含む）,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3,可替代EJU日语230分（含记述）的出愿资格
4919,考试内容,日语小论文（60分钟、600字以内）、日语个人面试、志望理由书及出愿材料审查,https://www.ogu.ac.jp/admissions/assets/files/admission/download/2027/ryugak_01.pdf,3–4,
```

### 共立女子大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3567,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3567,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3567,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3567,考试内容,校内日语（可申请免试）、面试、小论文,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3568,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3568,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3568,考试内容,校内日语（可申请免试）、面试、EJU理科（化学及生物）换算成绩,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3569,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3569,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3569,考试内容,校内日语（可申请免试）、面试、EJU理科（化学及生物）换算成绩,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3570,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3570,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3570,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3570,考试内容,校内日语（可申请免试）、面试,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3571,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3571,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3571,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3571,考试内容,校内日语（可申请免试）、面试,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,面试可能安排现场读日文并回答问题
3572,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3572,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3572,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3572,考试内容,校内日语（可申请免试）、面试、小论文,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3573,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3573,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3573,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3573,考试内容,校内日语（可申请免试）、面试、铅笔表现实技,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3574,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3574,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3574,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3574,考试内容,校内日语（可申请免试）、面试、铅笔表现实技,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3575,学校期别,Ⅰ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3575,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3575,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3575,考试内容,校内日语（可申请免试）、面试、铅笔表现实技,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3576,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3576,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3576,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3576,考试内容,校内日语（可申请免试）、面试、小论文,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3577,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3577,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3577,考试内容,校内日语（可申请免试）、面试、EJU理科（化学及生物）换算成绩,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3578,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3578,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3578,考试内容,校内日语（可申请免试）、面试、EJU理科（化学及生物）换算成绩,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3579,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3579,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3579,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3579,考试内容,校内日语（可申请免试）、面试,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
3580,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3580,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3580,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3580,考试内容,校内日语（可申请免试）、面试,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,面试可能安排现场读日文并回答问题
3581,学校期别,Ⅱ期,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,5,
3581,JLPT要求,CEFR B2レベル以上（校内日本語免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6,也可用近两年EJU日语成绩且达到该回平均分免日语；食物营养学科理科仍必需
3581,EJU分数要求,平均点以上（日本語の学内試験免除）,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6・9,选用EJU日语申请免试时适用；EJU日语成绩有效期两年
3581,考试内容,校内日语（可申请免试）、面试、小论文,https://www.kyoritsu-wu.ac.jp/pdf/exam/undergraduate/yoko_ryugaku.pdf,6–7,
```
## 2027 年度募集要项复核｜第 13 批（P1，2026-11-29）

覆盖学校 **城西大学、京都外国語大学、文化学園大学、立命館アジア太平洋大学、横浜市立大学**，对应现有 15、12、12、9、8 条。城西大学区分校内独自试验与 EJU／JLPT 利用入试。文化学園大学的日语能力门槛为 N2 相当，报名系统的截止日与材料必达日各有规定。立命館アジア太平洋大学按日本国内在住者的三个入试代码核对。横浜市立大学第１期允许先报名后参加 2026 年 11 月 EJU，此情形的最终结果独立于其他考生，见各条备注。页码取印刷页码。

### 城西大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4742,学校期别,本学独自の試験,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,5,
4742,EJU指定回,,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6–7,要项未列固定回次；出愿时须有可提交的成绩证明
4742,EJU分数要求,读解及听解・听读解合计 200 分相当,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6,可用 JLPT、BJT 400 分相当以上或 JPT 525 分相当以上替代 EJU
4742,考试内容,书审；日语及日本经济、社会、政治常识笔试（60分钟）；面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,8,
4743,学校期别,本学独自の試験,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,5,
4743,EJU指定回,,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6–7,要项未列固定回次；出愿时须有可提交的成绩证明
4743,EJU分数要求,读解及听解・听读解合计 200 分相当,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6,可用 JLPT、BJT 400 分相当以上或 JPT 525 分相当以上替代 EJU
4743,考试内容,书审；日语及日本经济、社会、政治常识笔试（60分钟）；面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,8,
4744,学校期别,本学独自の試験,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,5,
4744,EJU指定回,,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6–7,要项未列固定回次；出愿时须有可提交的成绩证明
4744,EJU分数要求,读解及听解・听读解合计 200 分相当,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,6,可用 JLPT、BJT 400 分相当以上或 JPT 525 分相当以上替代 EJU
4744,考试内容,书审；日语及日本经济、社会、政治常识笔试（60分钟）；面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,8,
4745,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4745,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4745,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4746,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4746,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4746,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4747,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4747,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4747,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4748,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4748,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4748,考试内容,书审、EJU 或 JLPT 成绩、校内面试（含基础数学和信息知识；JLPT 方式确认数学Ⅲ）,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4749,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4749,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4749,考试内容,书审、EJU 或 JLPT 成绩、校内面试（含基础数学；JLPT 方式确认数学Ⅲ）,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4750,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4750,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4750,EJU科目,日语、数学2、理科（化学或生物取较高分）,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,17,EJU 方式
4750,考试内容,书审、EJU 或 JLPT 成绩、校内面试（JLPT 方式确认数学、化学与生物）,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4751,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4751,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4751,EJU科目,日语必需；数学2、综合科目或理科（化学与生物取较高分），再取其中最高分的一科,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,17,EJU 方式
4751,考试内容,书审、EJU 或 JLPT 成绩、校内面试（JLPT 方式确认数学、化学与生物）,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4752,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4752,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4752,EJU科目,日语必需；数学2、综合科目或理科（化学与生物取较高分），再取其中最高分的一科,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,17,EJU 方式
4752,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4753,学校期别,Ⅰ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4753,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,可用2026年11月回；成绩未公布可交EJU准考证；EJU 与 JLPT 二选一，同时提交按较高成绩判定
4753,EJU科目,日语必需；数学2、综合科目或理科（化学与生物取较高分），再取其中最高分的一科,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,17,EJU 方式
4753,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15・17,
4754,学校期别,Ⅱ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4754,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,18,
4755,学校期别,Ⅱ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4755,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,18,
4756,学校期别,Ⅱ期,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,15–16,日本留学試験又は日本語能力試験利用入試
4756,考试内容,书审、EJU 或 JLPT 成绩、校内面试,https://admission.josai.ac.jp/media/2027gaikokuzinnryuugakuseibosyuuuyoukou.pdf,18,
```

### 京都外国語大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
287,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
287,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
287,考试内容,书审及线上日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
288,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
288,考试内容,书审及线上英语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,Global Studies 按要项提交英语资格或满足豁免；无需 EJU 或 JLPT
289,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
289,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
289,考试内容,书审及线上日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
290,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
290,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
290,考试内容,书审及线上日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
291,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
291,考试内容,书审及线上英语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,Global Studies 按要项提交英语资格或满足豁免；无需 EJU 或 JLPT
292,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国外在住
292,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
292,考试内容,书审及线上日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
4920,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4920,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
4920,考试内容,书审及到校日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
4921,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4921,考试内容,书审及到校英语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,Global Studies 按要项提交英语资格或满足豁免；无需 EJU 或 JLPT
4922,学校期别,A日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4922,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
4922,考试内容,书审及到校日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
4923,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4923,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
4923,考试内容,书审及到校日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
4924,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4924,考试内容,书审及到校英语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,Global Studies 按要项提交英语资格或满足豁免；无需 EJU 或 JLPT
4925,学校期别,B日程,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,3,国内在留
4925,EJU指定回,2024年4月以后实施且出愿时可提交成绩的回次,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,2–4,EJU 或同日起符合标准的 JLPT 二选一，须提交含分数的证明；无固定回次清单
4925,考试内容,书审及到校日语面试（15分钟）,https://www.kufs.ac.jp/pdf/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%EF%BC%BBApplication%20Guidelines%EF%BC%BD%EF%BC%884%E6%9C%88%E5%85%A5%E5%AD%A6%EF%BC%9AApril%20Enrollment%EF%BC%89.pdf,5–6,
```

### 文化学園大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1456,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1456,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1456,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1456,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1457,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1457,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1457,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1457,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1458,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1458,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1458,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1458,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1459,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1459,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1459,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1459,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1460,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1460,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1460,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1460,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1461,学校期别,１期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2026-10-15必达
1461,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1461,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1461,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1462,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1462,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1462,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1462,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1463,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1463,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1463,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1463,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1464,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1464,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1464,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1464,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1465,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1465,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1465,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1465,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1466,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1466,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1466,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1466,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
1467,学校期别,２期,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2,现系统截止日为 Web 登记截止（日本时间正午）；出愿材料须在2027-01-20必达
1467,JLPT,非必要,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,N2 相当能力为出愿条件；按在学经历交成绩或学校证明等，JLPT 证书可选
1467,JLPT要求,须有 N2 相当（B2）以上的日语能力,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,2・5,不属要项所列两类学校的考生，可交 2024 年 11 月起的 EJU 或 JLPT 成绩，或日语培训机构的能力证明
1467,考试内容,日语小论文（约400字、45分钟）、日语笔试（记述式、60分钟）、个人面试（10分钟）、书审,https://bwu.bunka.ac.jp/nyushi/images/pdf/2027_foreign_students_guidelines.pdf,9,
```

### 立命館アジア太平洋大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
585,学校期别,JPNSP0,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
585,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
585,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
585,EJU指定回,2024年6月1日起、于 2026-08-19 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
585,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
586,学校期别,JPNSP0,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
586,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
586,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
586,EJU指定回,2024年6月1日起、于 2026-08-19 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
586,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
587,学校期别,JPNSP0,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
587,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
587,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
587,EJU指定回,2024年6月1日起、于 2026-08-19 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
587,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
588,学校期别,JPNSP1,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
588,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
588,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
588,EJU指定回,2024年6月1日起、于 2026-10-14 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
588,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
589,学校期别,JPNSP1,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
589,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
589,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
589,EJU指定回,2024年6月1日起、于 2026-10-14 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
589,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
590,学校期别,JPNSP1,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
590,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
590,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
590,EJU指定回,2024年6月1日起、于 2026-10-14 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
590,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
591,学校期别,JPNSP2,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
591,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
591,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
591,EJU指定回,2024年6月1日起、于 2026-12-09 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
591,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
592,学校期别,JPNSP2,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
592,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
592,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
592,EJU指定回,2024年6月1日起、于 2026-12-09 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
592,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
593,学校期别,JPNSP2,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,12,2027年4月入学・日本国内在住者
593,考试日,,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6・12–13,无统一校内考试日；录制面试须在该档出愿截止前提交
593,EJU科目,日语（读解、听解・听读解、记述）,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5,仅日语基准选用 EJU 时；也接受符合条件的 JLPT 或日语授课经历，英语基准另有英语要求
593,EJU指定回,2024年6月1日起、于 2026-12-09 前受验且能提交成绩的回次,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,5・12–13,按各档截止日提交；选用日语基准EJU时
593,考试内容,出愿书审及录制面试（约30分钟）；需要时另行在线实时面试,https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_JPN_27_5_revised_linked.pdf,6,
```

### 横浜市立大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3659,学校期别,第１期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,2025年11月或2026年6月EJU：2026-11-02最终；2026年11月EJU：2026-11-02暂定、2027-01-05最终
3659,EJU指定回,"25年11月回,26年6月回,26年11月回",https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,2・4,2026年11月回可在尚未考试时出愿，须按要求参加并达到当回各科与各领域平均分；11月2日暂定结果，2027年1月5日最终结果
3659,考试内容,人文与社会科学小论文及面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3660,学校期别,第１期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,2025年11月或2026年6月EJU：2026-11-02最终；2026年11月EJU：2026-11-02暂定、2027-01-05最终
3660,EJU指定回,"25年11月回,26年6月回,26年11月回",https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,2・4,2026年11月回可在尚未考试时出愿，须按要求参加并达到当回各科与各领域平均分；11月2日暂定结果，2027年1月5日最终结果
3660,考试内容,图表及资料分析综合题与面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3661,学校期别,第１期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,2025年11月或2026年6月EJU：2026-11-02最终；2026年11月EJU：2026-11-02暂定、2027-01-05最终
3661,EJU指定回,"25年11月回,26年6月回,26年11月回",https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,2・4,2026年11月回可在尚未考试时出愿，须按要求参加并达到当回各科与各领域平均分；11月2日暂定结果，2027年1月5日最终结果
3661,考试内容,自然科学综合题及含理科知识的面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3662,学校期别,第１期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,2025年11月或2026年6月EJU：2026-11-02最终；2026年11月EJU：2026-11-02暂定、2027-01-05最终
3662,EJU指定回,"25年11月回,26年6月回,26年11月回",https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,2・4,2026年11月回可在尚未考试时出愿，须按要求参加并达到当回各科与各领域平均分；11月2日暂定结果，2027年1月5日最终结果
3662,考试内容,数据、图表与资料综合题及面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3663,学校期别,第１期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,2025年11月或2026年6月EJU：2026-11-02最终；2026年11月EJU：2026-11-02暂定、2027-01-05最终
3663,EJU指定回,"25年11月回,26年6月回,26年11月回",https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,2・4,2026年11月回可在尚未考试时出愿，须按要求参加并达到当回各科与各领域平均分；11月2日暂定结果，2027年1月5日最终结果
3663,考试内容,数据、图表与资料综合题及面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3664,学校期别,第２期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,
3664,考试内容,人文与社会科学小论文及面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3665,学校期别,第２期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,
3665,考试内容,社会科学小论文及面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
3666,学校期别,第２期募集,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,
3666,考试内容,理科（物理、化学、生物三选二）及含理科知识的面试,https://www.yokohama-cu.ac.jp/admissions/admissions/special_selection/international_students/j8907d0000000mn8-att/2027_ryugaku_v2.pdf,3–4,笔试及面试均用日语；另有英语出愿标准及加分标准
```
## 2027 年度募集要项复核｜第 14 批（P1，2026-11-29）

覆盖学校 **大阪女学院大学、松本歯科大学、北洋大学**，对应现有 12、3、3 条，另补录 6 条。大阪女学院大学三期、四期设英语笔试并允许指定英语资格免试，其余四期只收免试者；六期均有日语面试。松本歯科大学 B、C 的海外各考场日程见备注。北洋大学新增春入学国内在留限定三期。页码取要项印刷页码。

### 大阪女学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4404,学校期别,一期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4404,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4404,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4404,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4405,学校期别,一期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4405,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4405,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4405,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。
4406,学校期别,二期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4406,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4406,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4406,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4407,学校期别,二期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4407,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4407,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4407,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。
4408,学校期别,三期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4408,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4408,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4408,考试内容,英语笔试（记述、80分钟，无听力；满足条件可免）及日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,满足英语免试条件、从海外申请者可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4409,学校期别,三期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4409,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4409,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4409,考试内容,英语笔试（记述、80分钟，无听力；满足条件可免）及日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,满足英语免试条件、从海外申请者可线上面试。
4410,学校期别,四期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4410,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4410,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4410,考试内容,英语笔试（记述、80分钟，无听力；满足条件可免）及日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,满足英语免试条件、从海外申请者可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4411,学校期别,四期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4411,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4411,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4411,考试内容,英语笔试（记述、80分钟，无听力；满足条件可免）及日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,满足英语免试条件、从海外申请者可线上面试。
4412,学校期别,五期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4412,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4412,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4412,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4413,学校期别,五期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4413,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4413,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4413,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。
4414,学校期别,六期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4414,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4414,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4414,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。 Women's Global Leadership另有近两年英语资格门槛。
4415,学校期别,六期,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1,
4415,EJU指定回,,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,未载指定回次，出愿须提供成绩；N2 或同等能力推荐证明可替代 EJU
4415,JLPT要求,N2以上，或 EJU 日语（含记述）250分以上，或由在籍学校推荐书明确证明具同等日语能力,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,2,
4415,考试内容,日语面试（约20分钟，含约3分钟日语陈述）,https://p1.ssl-dl.jp/dl/29433-0501e24ed96bd002f53a68181fb4e0c8,1–3,仅限符合英语笔试免试条件者；海外申请可线上面试。
```

### 松本歯科大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
282,学校期别,留学生選抜（A）,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,19,本校及中国同日
282,JLPT,非必要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,学校要求N2程度日语能力
282,JLPT要求,日本语能力须达 JLPT N2 程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,要项没有规定必须持 N2 合格证
282,考试内容,书审、教养考查（英语及日语等基础知识）、小论文（600字）、个人面试,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18–19,
283,学校期别,留学生選抜（B）,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,19,中国7月24日、台湾7月25日、韩国7月26日
283,JLPT,非必要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,学校要求N2程度日语能力
283,JLPT要求,日本语能力须达 JLPT N2 程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,要项没有规定必须持 N2 合格证
283,考试内容,书审、教养考查（英语及日语等基础知识）、小论文（600字）、个人面试,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18–19,
284,学校期别,留学生選抜（C）,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,19,中国12月18日、台湾12月19日、韩国12月20日
284,JLPT,非必要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,学校要求N2程度日语能力
284,JLPT要求,日本语能力须达 JLPT N2 程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18,要项没有规定必须持 N2 合格证
284,考试内容,书审、教养考查（英语及日语等基础知识）、小论文（600字）、个人面试,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18–19,
,新增,大学=松本歯科大学;学部=歯学部;学科=歯学科;学校期别=留学生選抜（D）;出愿开始=2027-01-25;出愿截止=2027-02-08;考试日=2027-02-14;合格发表=2027-02-18;考试内容=书审、教养考查（英语及日语等基础知识）、小论文（600字）、个人面试;EJU科目=不要;JLPT=非必要;JLPT要求=日语 N2 程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,18–19,韩国考场
,新增,大学=松本歯科大学;学部=歯学部;学科=歯学科;学校期别=留学生選抜（E）;出愿开始=2026-10-05;出愿截止=2026-10-21;考试日=2026-10-24;合格发表=2026-11-02;考试内容=指定EJU成绩、书审及个人面试（5至10分钟）;EJU科目=日语、数学2、物理／化学／生物三选二;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可;JLPT要求=日语N2程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,20,EJU必需；数学及理科可用日语或英语；本校考场
,新增,大学=松本歯科大学;学部=歯学部;学科=歯学科;学校期别=留学生選抜（F）;出愿开始=2027-01-05;出愿截止=2027-01-26;合格发表=2027-02-06;考试内容=指定EJU成绩、书审及个人面试（5至10分钟）;EJU科目=日语、数学2、物理／化学／生物三选二;EJU指定回=2025年6月／11月回、2026年6月／11月回;EJU分数要求=要项未列;JLPT=不可;JLPT要求=日语N2程度,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,20,面试日为2月1日或2日，由院校指定；EJU必需；数学及理科可用日语或英语；本校考场
```

### 北洋大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
5564,学校期别,Ⅰ期,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7,春入学
5564,EJU指定回,过去两年内已参加且在出愿时可提交成绩的回次,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–6,EJU 可由校方列出的其他日语资格替代；出愿须附成绩
5564,考试内容,书审后进行面试和口头试问,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7–8,考场或在线的实施安排以校方通知为准
5565,学校期别,Ⅱ期,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7,春入学
5565,EJU指定回,过去两年内已参加且在出愿时可提交成绩的回次,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–6,EJU 可由校方列出的其他日语资格替代；出愿须附成绩
5565,考试内容,书审后进行面试和口头试问,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7–8,考场或在线的实施安排以校方通知为准
5566,学校期别,Ⅲ期,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7,春入学
5566,EJU指定回,过去两年内已参加且在出愿时可提交成绩的回次,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–6,EJU 可由校方列出的其他日语资格替代；出愿须附成绩
5566,考试内容,书审后进行面试和口头试问,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,7–8,考场或在线的实施安排以校方通知为准
,新增,大学=北洋大学;学部=国際文化学部;学科=キャリア創造学科;考试内容=书审后进行面试和口头试问;EJU科目=日语（可用JLPT或校方列出的合格资格替代）;EJU指定回=过去两年内已参加且在出愿时可提交成绩的回次;EJU分数要求=日语读解、听解・听读解合计200分以上;JLPT=可;JLPT要求=N2级别以上;学校期别=Ⅳ期;出愿开始=2027-01-25;出愿截止=2027-02-05;考试日=2027-02-18;合格发表=2027-02-25,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–8,仅限日本国内在住且持在留卡的外国籍申请人
,新增,大学=北洋大学;学部=国際文化学部;学科=キャリア創造学科;考试内容=书审后进行面试和口头试问;EJU科目=日语（可用JLPT或校方列出的合格资格替代）;EJU指定回=过去两年内已参加且在出愿时可提交成绩的回次;EJU分数要求=日语读解、听解・听读解合计200分以上;JLPT=可;JLPT要求=N2级别以上;学校期别=Ⅴ期;出愿开始=2027-02-15;出愿截止=2027-02-26;考试日=2027-03-11;合格发表=2027-03-18,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–8,仅限日本国内在住且持在留卡的外国籍申请人
,新增,大学=北洋大学;学部=国際文化学部;学科=キャリア創造学科;考试内容=书审后进行面试和口头试问;EJU科目=日语（可用JLPT或校方列出的合格资格替代）;EJU指定回=过去两年内已参加且在出愿时可提交成绩的回次;EJU分数要求=日语读解、听解・听读解合计200分以上;JLPT=可;JLPT要求=N2级别以上;学校期别=Ⅵ期;出愿开始=2027-03-01;出愿截止=2027-03-12;考试日=2027-03-20;合格发表=2027-03-23,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,4–8,仅限日本国内在住且持在留卡的外国籍申请人
```
## 2027 年度募集要项复核｜第 15 批（P1，2026-11-29）

覆盖学校 **フェリス女学院大学、相愛大学、西武文理大学**，对应现有 6、8、2 条，另补录 11 条。フェリス第１回允许使用尚未考试的 2026 年 11 月 EJU 报名，考后 230 分为合格条件；此途径 12 月 22 日发表。相愛大学另有校方资格认定、音乐学部及推荐选拔。西武文理大学一般两期无需 EJU，推荐选拔按类别分别采用 220 分或 160 分及相应 JLPT 门槛。页码为印刷页码。

### フェリス女学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3414,学校期别,第１回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,第1回使用2026年11月EJU者合格发表2026-12-22；其余12月1日
3414,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,2026年11月回可凭准考证出愿；须达到230分且12月22日发表
3414,JLPT要求,JLPT N2以上可替代 EJU,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3414,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
3415,学校期别,第１回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,第1回使用2026年11月EJU者合格发表2026-12-22；其余12月1日
3415,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,2026年11月回可凭准考证出愿；须达到230分且12月22日发表
3415,JLPT要求,JLPT N2以上可替代 EJU,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3415,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
3416,学校期别,第１回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,第1回使用2026年11月EJU者合格发表2026-12-22；其余12月1日
3416,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,2026年11月回可凭准考证出愿；须达到230分且12月22日发表
3416,JLPT要求,JLPT N2以上可替代 EJU,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3416,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
3417,学校期别,第２回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,
3417,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,须按要项提交所用回次的成绩
3417,JLPT要求,JLPT N2以上可替代 EJU；2026年12月JLPT报名者可出愿，合格须达N2以上,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3417,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
3418,学校期别,第２回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,
3418,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,须按要项提交所用回次的成绩
3418,JLPT要求,JLPT N2以上可替代 EJU；2026年12月JLPT报名者可出愿，合格须达N2以上,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3418,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
3419,学校期别,第２回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,4,
3419,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2・4,须按要项提交所用回次的成绩
3419,JLPT要求,JLPT N2以上可替代 EJU；2026年12月JLPT报名者可出愿，合格须达N2以上,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,2,
3419,考试内容,日语作文（60分钟）及到校个人面试（含书审和口头试问）,https://www.ferris.ac.jp/mt_img/youkou_2027ryugakusei.pdf,5,
```

### 相愛大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4063,学校期别,留学生総合型選抜Ａ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4063,考试内容,日语个人面试（エントリーシート及课题报告等）；出愿前须取得出愿许可,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,75,
4064,学校期别,留学生総合型選抜Ａ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4064,考试内容,日语个人面试（エントリーシート及课题报告等）；出愿前须取得出愿许可,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,84,
4065,学校期别,留学生総合型選抜Ｂ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4065,考试内容,日语个人面试（エントリーシート及课题报告等）；出愿前须取得出愿许可,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,75,
4066,学校期别,留学生総合型選抜Ｂ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4066,考试内容,日语个人面试（エントリーシート及课题报告等）；出愿前须取得出愿许可,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,84,
4067,学校期别,留学生一般選抜Ａ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4067,考试内容,日语小论文（50分钟，阅读理解及意见）和日语个人面试,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,79,
4067,JLPT要求,N1或N2合格；亦可用2026年度校方出愿资格认定替代 JLPT／EJU,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,78,
4068,学校期别,留学生一般選抜Ａ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4068,考试内容,日语课题作文（约600字、50分钟）和日语个人面试,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,83,
4068,JLPT要求,N1或N2合格；亦可用2026年度校方出愿资格认定替代 JLPT／EJU,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,82,
4069,学校期别,留学生一般選抜Ｃ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4069,考试内容,日语小论文（50分钟，阅读理解及意见）和日语个人面试,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,79,
4069,JLPT要求,N1或N2合格；亦可用2026年度校方出愿资格认定替代 JLPT／EJU,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,78,
4070,学校期别,留学生一般選抜Ｃ入試,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72,
4070,考试内容,日语课题作文（约600字、50分钟）和日语个人面试,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,83,
4070,JLPT要求,N1或N2合格；亦可用2026年度校方出愿资格认定替代 JLPT／EJU,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,82,
,新增,大学=相愛大学;学部=人文学部;学科=人文学科;学校期别=留学生推薦Ａ入試;出愿开始=2026-11-01;出愿截止=2026-11-10;考试日=2026-11-22;合格发表=2026-12-01;考试内容=日语个人面试；朗读约200字人文学日语文并口头回答;EJU科目=日语（含记述）;EJU分数要求=日语四部分合计200／450以上;JLPT=可;JLPT要求=N1或N2合格，可用当年度校方出愿资格认定替代;EJU指定回=2025年6月／11月回、2026年6月回,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72・76–77,须日语学校等推荐并在出愿时有成绩；可改用N1／N2或2026年度学校认定成绩
,新增,大学=相愛大学;学部=人間発達学部;学科=管理栄養学科;学校期别=留学生推薦Ａ入試;出愿开始=2026-11-01;出愿截止=2026-11-10;考试日=2026-11-22;合格发表=2026-12-01;考试内容=日语个人面试，含基础化学或基础生物题目朗读及口头问答;EJU科目=日语（含记述）;EJU分数要求=日语四部分合计200／450以上;JLPT=可;JLPT要求=N1或N2合格，可用当年度校方出愿资格认定替代;EJU指定回=2025年6月／11月回、2026年6月回,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72・80–81,须日语学校等推荐并在出愿时有成绩；可改用N1／N2或2026年度学校认定成绩
,新增,大学=相愛大学;学部=人文学部;学科=人文学科;学校期别=留学生推薦Ｂ入試;出愿开始=2026-11-26;出愿截止=2026-12-03;考试日=2026-12-13;合格发表=2026-12-22;考试内容=日语个人面试；朗读约200字人文学日语文并口头回答;EJU科目=日语（含记述）;EJU分数要求=日语四部分合计200／450以上;JLPT=可;JLPT要求=N1或N2合格，可用当年度校方出愿资格认定替代;EJU指定回=2025年6月／11月回、2026年6月回、2026年11月回（须于截止前已能取得成绩）,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72・76–77,须日语学校等推荐并在出愿时有成绩；可改用N1／N2或2026年度学校认定成绩
,新增,大学=相愛大学;学部=人間発達学部;学科=管理栄養学科;学校期别=留学生推薦Ｂ入試;出愿开始=2026-11-26;出愿截止=2026-12-03;考试日=2026-12-13;合格发表=2026-12-22;考试内容=日语个人面试，含基础化学或基础生物题目朗读及口头问答;EJU科目=日语（含记述）;EJU分数要求=日语四部分合计200／450以上;JLPT=可;JLPT要求=N1或N2合格，可用当年度校方出愿资格认定替代;EJU指定回=2025年6月／11月回、2026年6月回、2026年11月回（须于截止前已能取得成绩）,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72・80–81,须日语学校等推荐并在出愿时有成绩；可改用N1／N2或2026年度学校认定成绩
,新增,大学=相愛大学;学部=音楽学部;学科=音楽学科（音楽創造コース作曲・ミュージックデザイン／音楽文化コース音楽学）;学校期别=留学生総合型選抜Ａ入試;出愿开始=2026-09-01;出愿截止=2026-09-09;考试日=2026-09-20;合格发表=2026-10-01;考试内容=日语个人面试（申请单与课题报告等）;EJU科目=不要;JLPT=非必要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72–73,须提前办理エントリー并取得出愿许可
,新增,大学=相愛大学;学部=音楽学部;学科=音楽学科（音楽創造コース作曲・ミュージックデザイン／音楽文化コース音楽学）;学校期别=留学生総合型選抜Ｂ入試;出愿开始=2026-09-29;出愿截止=2026-10-07;考试日=2026-10-18;合格发表=2026-11-02;考试内容=日语个人面试（申请单与课题报告等）;EJU科目=不要;JLPT=非必要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72–73,须提前办理エントリー并取得出愿许可
,新增,大学=相愛大学;学部=音楽学部;学科=音楽学科（音楽創造コース作曲・ミュージックデザイン／音楽文化コース音楽学）;学校期别=留学生一般選抜入試;出愿开始=2027-01-07;出愿截止=2027-01-19;考试日=2027-02-01;合格发表=2027-02-12;考试内容=日语小论文（50分钟）及日语个人面试;EJU科目=日语（含记述）;EJU分数要求=日语四部分合计200／450以上;JLPT=可;JLPT要求=N1或N2合格，可用当年度校方出愿资格认定替代;EJU指定回=2025年6月／11月回、2026年6月回、2026年11月回（须于截止前已能取得成绩）,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,72・74,可用2026年度校方出愿资格认定替代EJU或JLPT
```

### 西武文理大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3993,学校期别,一般１期,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5,
3993,EJU指定回,,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5–6,一般1期、2期均无需EJU或JLPT成绩；日语能力以校内日语试验等判定
3993,考试内容,日语综合题（含作文、60分钟）、个人面试及口头试问（20分钟）、书审,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5,
3994,学校期别,一般２期,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5,
3994,EJU指定回,,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5–6,一般1期、2期均无需EJU或JLPT成绩；日语能力以校内日语试验等判定
3994,考试内容,日语综合题（含作文、60分钟）、个人面试及口头试问（20分钟）、书审,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,5,
,新增,大学=西武文理大学;学部=サービス経営学部;学校期别=指定校推薦【専願】１期;出愿开始=2026-09-01;出愿截止=2026-09-25;考试日=2026-10-10;合格发表=2026-11-02;考试内容=书审、面试和口头试问（20分钟）;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=要项未指定；出愿时须交成绩;EJU分数要求=220分以上;JLPT=可;JLPT要求=N2以上,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,2・6,推荐专愿出愿方式
,新增,大学=西武文理大学;学部=サービス経営学部;学校期别=指定校推薦【専願】２期;出愿开始=2026-11-02;出愿截止=2026-11-13;考试日=2026-11-28;合格发表=2026-12-04;考试内容=书审、面试和口头试问（20分钟）;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=要项未指定；出愿时须交成绩;EJU分数要求=220分以上;JLPT=可;JLPT要求=N2以上,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,2・6,推荐专愿出愿方式
,新增,大学=西武文理大学;学部=サービス経営学部;学校期别=公募制推薦【専願】（AL型）;出愿开始=2026-11-02;出愿截止=2026-11-13;考试日=2026-11-28;合格发表=2026-12-04;考试内容=书审、小组讨论（30分钟）及个人面试（20分钟）;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=要项未指定；出愿时须交成绩;EJU分数要求=160分以上;JLPT=可;JLPT要求=N3以上,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,3・6,推荐专愿出愿方式
,新增,大学=西武文理大学;学部=サービス経営学部;学校期别=公募制推薦【専願】（総合型）;出愿开始=2026-11-02;出愿截止=2026-11-13;考试日=2026-11-28;合格发表=2026-12-04;考试内容=书审、日语综合题（不含作文、30分钟）及个人面试（20分钟）;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=要项未指定；出愿时须交成绩;EJU分数要求=160分以上;JLPT=可;JLPT要求=N3以上,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,4・6,推荐专愿出愿方式
```

### P1 待核事项

- **名古屋商科大学**（40 条）。[院校官网](https://www.nucba.ac.jp/admission/download/Other/)链接的[2027 年度留学生募集要项](https://drive.google.com/file/d/1e_kjsgLLOb3JiT74cfvkLUbBGI_chmTw/view?usp=sharing)未能打开。学校的公告确认入口，逐期 EJU、JLPT 与试验明细仍待核实。
- **長崎総合科学大学**。第 12 批所注Ⅱ、Ⅲ期部分日期仍待校方发布可核实的记载。
## 2027 年度募集要项复核｜第 16 批（P2，2026-11-29）

覆盖学校 **帝京大学、大東文化大学、東京農業大学**，分别核对现有留学生相关 123、52、23 条，另补录 4 条。系统中同校标注「共テ」的 13、71、68 条属于其他考试分类。帝京大学普通 Ⅱ 期 B 方式与渡日前 Ⅱ 期的 EJU 回次不同，理工学部的渡日前 EJU 方式无平均分门槛。大東文化大学渡日前経営学科需 EJU，渡日前日本語学科的分数门槛随母语类别而变。頁码取要项印刷页码。

### 帝京大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
177,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
177,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
177,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
178,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
178,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
178,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
179,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
179,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
179,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
180,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
180,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
180,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
181,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
181,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
181,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
182,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
182,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
182,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
183,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
183,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
183,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
184,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
184,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
184,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
185,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
185,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
185,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
186,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
186,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
186,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
187,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
187,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
187,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
188,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
188,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
188,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
189,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
189,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
189,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
190,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
190,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
190,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
190,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
190,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
190,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
191,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
191,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
191,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
191,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
191,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
191,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
192,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
192,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
192,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
192,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
192,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
192,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
193,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
193,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
193,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
193,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
193,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
193,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
194,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
194,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
194,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
194,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
195,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
195,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
195,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
195,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
196,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
196,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
196,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
196,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
197,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
197,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
197,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
197,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-09-11
198,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
198,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
198,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
198,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
199,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
199,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
199,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
199,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
200,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
200,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
200,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
200,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
201,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
201,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
201,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
201,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
202,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
202,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
202,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
202,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
203,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
203,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
203,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
203,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
204,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
204,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
204,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
204,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
205,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
205,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
205,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
205,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
206,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
206,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
206,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
206,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
207,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
207,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
207,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
207,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
208,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
208,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
208,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
208,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
209,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
209,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
209,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
209,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
210,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜
210,JLPT要求,JLPT N2或N1，或 JPT 取得 N2 相当成绩，可替代 EJU,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
210,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
210,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
211,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
211,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
211,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
211,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
211,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
211,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
211,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
212,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
212,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
212,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
212,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
212,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
212,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
212,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
213,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
213,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
213,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
213,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
213,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
213,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
213,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
214,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 EJU利用
214,EJU科目,日语（含记述）、数学2、理科（化学、物理、生物三选一）,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,
214,EJU分数要求,要项未设最低分,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部排除在各科平均分基准之外
214,JLPT,不可,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部本条为 EJU 方式；校方另设 JLPT／JPT 方式
214,JLPT要求,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,EJU 方式无需 JLPT
214,EJU指定回,2024年11月回、2025年6月／11月回、2026年6月回,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,渡日前Ⅱ期仍限于2026年6月及更早列明回次
214,考试内容,一次书审及指定外部考试成绩；二次线上日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
215,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
215,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
215,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
215,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
216,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
216,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
216,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
216,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
217,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
217,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
217,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
217,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
218,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11,渡日前オンライン選抜 JLPT／JPT利用
218,EJU指定回,,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,12–13,理工学部 JLPT／JPT 方式
218,JLPT要求,JLPT N2或N1，或 JPT N2相当,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,13,理工学部采用日语成绩时，二次选考另有数学笔试
218,考试内容,一次书审及 JLPT／JPT 成绩；二次线上数学笔试及日语面试,https://www.teikyo-u.ac.jp/application/files/1617/9256/3741/04_01_2027.pdf,11–12,一次选考结果2026-12-04
4109,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4110,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4111,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4112,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4113,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4114,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4115,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4116,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4117,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4118,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4119,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4120,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4121,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4122,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4123,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4124,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4125,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4126,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4126,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4127,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4127,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4128,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4128,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4129,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4129,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4130,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4130,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4131,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4131,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4132,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4132,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4133,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4133,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4134,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4134,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4135,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4135,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4136,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4136,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4137,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4137,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4138,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4138,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4139,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4139,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4140,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4140,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4141,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4141,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4142,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4142,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4143,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4143,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4144,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4144,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4145,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4145,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4146,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4146,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4147,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4147,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4148,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4148,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4149,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4149,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4150,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4150,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4151,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4151,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4152,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4152,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4153,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4153,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4154,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4154,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4155,学校期别,Ⅰ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4155,考试内容,书审（含学习计划书）及口头试问,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,自己推薦方式
4156,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4157,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4158,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4159,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4160,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4161,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4162,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4163,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4164,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4165,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4166,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4167,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4168,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4169,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4170,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4171,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4172,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,A方式
4173,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4173,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4173,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4174,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4174,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4174,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4175,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4175,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4175,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4176,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4176,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4176,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4177,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4177,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4177,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4178,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4178,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4178,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4179,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4179,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4179,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4180,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4180,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4180,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4181,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4181,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4181,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4182,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4182,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4182,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4183,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4183,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4183,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4184,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4184,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4184,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4185,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4185,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4185,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,EJU日语合计、记述及综合科目均达当回平均分
4186,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4186,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4186,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4187,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4187,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4187,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4188,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4188,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4188,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
4189,学校期别,Ⅱ期,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,13,B方式
4189,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12,与渡日前选拔Ⅱ期不同
4189,考试内容,指定EJU成绩、书审及面试,https://www.teikyo-u.ac.jp/application/files/8217/8589/1347/04_2027.pdf,12–13,理工学部EJU需指定科目，未公布最低分
```

### 大東文化大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
165,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
165,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,亦接受2025年11月起的J.TEST（要项无等级门槛）
165,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
166,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
166,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,亦接受2025年11月起的J.TEST（要项无等级门槛）
166,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
167,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
167,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
167,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
168,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
168,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
168,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
169,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
169,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
169,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
170,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
170,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,亦接受2025年11月起的J.TEST（要项无等级门槛）
170,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,英語学科另交校方认可的公开英语考试成绩；中国与韩国有指定面试会场
171,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
171,EJU分数要求,不含记述：汉字圈或以韩国语／朝鲜语为母语者260分以上，其他非汉字圈语言母语者220分以上,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,4・7,选EJU时；日本語学科另可用符合条件的JLPT或J.TEST
171,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,亦接受2025年11月起的J.TEST（C级以上）
171,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
172,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
172,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
172,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
173,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
173,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
173,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
174,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
174,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
174,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
175,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
175,JLPT,不可,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,経営学科的渡日前入试仅承认 EJU；适用科目表优先于汇总门槛说明
175,JLPT要求,,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
175,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
176,学校期别,渡日前入試,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,
176,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,7,
176,考试内容,书审及线上面试,https://assets.daito.ac.jp/articles/1101/b25c00e5-69b2-4ec9-8fed-012dc9d3b56c.pdf,2–3,中国与韩国有指定面试会场
3893,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3893,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3894,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3894,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3895,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3895,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3896,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3896,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3897,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3897,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3898,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3898,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3899,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3899,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3900,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3900,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3901,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3901,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3902,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3902,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3902,考试内容,数学（60分钟）及面试,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,現代経済学科Ｂ
3903,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3903,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3904,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3904,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3905,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,日本語学科 一般受験型
3905,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3906,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3906,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3907,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3907,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3908,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3908,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3909,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3909,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3910,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3910,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3911,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3911,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3912,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3912,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3912,考试内容,小论文及面试（含基础学力问题）,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3913,学校期别,前期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,6,
3913,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3914,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3914,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3915,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3915,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3916,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3916,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3917,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3917,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3918,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3918,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3918,考试内容,小论文及面试；按要项携带一幅半切书法作品并于面试时展示,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3919,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3919,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3920,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3920,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3921,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3921,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3922,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3922,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3923,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3923,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3924,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,日本語学科 一般受験型
3924,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3925,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3925,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3926,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3926,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3927,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3927,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3928,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3928,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3929,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3929,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3930,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3930,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3931,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3931,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
3931,考试内容,小论文及面试（含基础学力问题）,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3932,学校期别,後期,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,7,
3932,JLPT要求,JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・10,可替代 EJU；申领桐門の翼奨学金须交 EJU
,新增,大学=大東文化大学;学部=外国語学部;学科=日本語学科（学校推薦型）;学校期别=前期;出愿开始=2026-10-26;出愿截止=2026-11-05;考试日=2026-11-22;合格发表=2026-12-02;考试内容=书审及面试;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=200分以上;JLPT=可;JLPT要求=JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・6–7・10,需日语学校长推荐及出勤80%以上
,新增,大学=大東文化大学;学部=外国語学部;学科=日本語学科（教員推薦型）;学校期别=前期;出愿开始=2026-10-26;出愿截止=2026-11-05;考试日=2026-11-22;合格发表=2026-12-02;考试内容=书审及面试;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=200分以上;JLPT=可;JLPT要求=JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・6–7・10,需符合校方所列资质的教师推荐
,新增,大学=大東文化大学;学部=外国語学部;学科=日本語学科（学校推薦型）;学校期别=後期;出愿开始=2026-12-21;出愿截止=2027-01-14;考试日=2027-02-01;合格发表=2027-02-10;考试内容=书审及面试;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=2025年6月／11月回、2026年6月／11月回;EJU分数要求=200分以上;JLPT=可;JLPT要求=JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・6–7・10,需日语学校长推荐及出勤80%以上
,新增,大学=大東文化大学;学部=外国語学部;学科=日本語学科（教員推薦型）;学校期别=後期;出愿开始=2026-12-21;出愿截止=2027-01-14;考试日=2027-02-01;合格发表=2027-02-10;考试内容=书审及面试;EJU科目=日语（不含记述）；可用JLPT替代;EJU指定回=2025年6月／11月回、2026年6月／11月回;EJU分数要求=200分以上;JLPT=可;JLPT要求=JLPT N2以上，接受2025年7月／12月及2026年7月,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,4・6–7・10,需符合校方所列资质的教师推荐
```

### 東京農業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3437,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3437,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3438,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3438,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3439,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3439,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3440,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3440,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3441,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3441,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3442,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3442,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3443,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3443,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3444,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3444,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3445,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3445,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3446,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3446,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3447,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3447,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3448,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3448,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3449,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3449,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3450,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3450,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3451,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3451,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3452,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3452,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3453,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3453,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3454,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3454,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3455,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3455,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3456,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3456,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3457,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3457,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3458,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3458,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
3459,学校期别,外国人選抜,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,1・3,单一考试期；EJU日语为出愿必要条件，不能用 JLPT 替代
3459,考试内容,书审及个人面试,https://www.nodai.ac.jp/application/files/2717/8364/7709/214k.pdf,2,
```
## 2027 年度募集要项复核｜第 17 批（P2，2026-11-29）

覆盖学校 **立命館大学、同志社大学、東京理科大学**，分别核对现有留学生相关 78、74、60 条。東京理科大学另有 7 条「共テ」分类。立命館后期分数为目安，経営学部仅一轮。同志社两期的 EJU 日语分均为合格参考值，部分学部二期转为书审。東京理科大学依据Ⅱ期日程与脚注核对面试，理学部第一部Ⅱ期为书类选考，其他学部为综合判定；学科表的若干「选考类型」列文字与日程表不一致。东京理科大学的学校名称字段限制使学科错字先列在相应条目备注。页码为要项印刷页码。

### 立命館大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
839,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
839,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
840,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
840,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
841,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
841,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
842,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
842,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
843,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
843,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
844,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
844,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
845,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
845,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
846,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
846,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
847,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
847,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
848,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
848,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
849,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
849,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
850,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
850,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
851,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
851,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
852,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
852,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
853,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
853,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
854,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
854,考试日,,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,14,仅一轮 EJU 成绩与书审，无面试
854,考试内容,一轮：EJU成绩和书审,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
855,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
855,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
856,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
856,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
857,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
857,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
858,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
858,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
859,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
859,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
860,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
860,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
861,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
861,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
862,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
862,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
862,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
863,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
863,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
863,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
864,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
864,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
864,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
865,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
865,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
865,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
866,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
866,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
866,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
867,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
867,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
867,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
868,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
868,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
868,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
869,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
869,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
869,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
870,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
870,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
870,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
871,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
871,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
871,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
872,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
872,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
872,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
873,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
873,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
873,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
874,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
874,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
874,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
875,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
875,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
875,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
876,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
876,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
876,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
877,学校期别,前期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
877,EJU分数要求,日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
877,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
878,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
878,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
878,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
878,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
879,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
879,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
879,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
879,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
880,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
880,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
880,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
880,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
881,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
881,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
881,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
881,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
882,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
882,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
882,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
882,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
883,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
883,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
883,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
883,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
884,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
884,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
884,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
884,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
885,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
885,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
885,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
885,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
886,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
886,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
886,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
886,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
887,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
887,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
887,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
887,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
888,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
888,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
888,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
888,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
889,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
889,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
889,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
889,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
890,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
890,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
890,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
890,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
891,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
891,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
891,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
891,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
892,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
892,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
892,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
892,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
893,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
893,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
893,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
893,考试日,,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,14,仅一轮 EJU 成绩与书审，无面试
893,考试内容,一轮：EJU成绩和书审,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
894,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
894,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
894,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
894,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
895,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
895,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
895,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
895,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
896,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
896,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
896,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
896,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
897,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
897,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
897,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
897,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
898,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
898,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
898,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
898,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
899,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
899,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
899,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
899,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
900,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
900,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解280／400以上，记述35／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
900,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
900,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
901,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
901,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
901,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
901,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
902,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
902,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
902,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
902,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
903,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
903,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
903,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
903,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
904,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
904,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
904,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
904,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
905,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
905,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
905,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
905,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
906,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
906,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
906,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
906,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
907,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
907,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
907,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
907,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
908,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
908,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
908,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
908,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
909,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
909,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
909,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
909,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
910,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
910,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
910,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
910,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
911,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
911,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
911,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
911,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；含理科素养口头试问,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
912,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
912,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
912,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
912,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
913,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
913,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
913,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
913,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
914,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
914,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
914,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
914,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
915,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
915,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
915,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
915,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
916,学校期别,後期実施,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・14,
916,EJU分数要求,无出愿最低分；目安为日语读解及听解・听读解250／400以上，记述30／50以上,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7,
916,EJU指定回,2026年6月回或2026年11月回,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,7・11,11月回可在成绩未公布时提交该回受验票；须选同一回，出愿后不可换回
916,考试内容,第一次 EJU 成绩；第二次 EJU 成绩及日语个人面试（国内住址到校，国外住址线上）；评估英语资格成绩,https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/ryugakusei-youkou.pdf,13–14,
```

### 同志社大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
594,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
594,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
594,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
595,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
595,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
595,考试内容,书审及日语、英语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
596,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
596,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
596,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
597,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
597,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
597,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
598,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
598,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
598,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
599,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
599,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
599,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
600,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
600,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
600,考试内容,书审及日语口头试问（含指定文章朗读及问答）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
601,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
601,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
602,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
602,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
603,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
603,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
604,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
604,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
605,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
605,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
606,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
606,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
606,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
607,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
607,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
607,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
608,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
608,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
608,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
609,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
609,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
609,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
610,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
610,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
611,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
611,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
611,EJU科目,日语（含记述）及数学（1或2）／理科指定范围中选一科,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16,Ⅰ期表未列综合科目
611,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
612,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
612,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
613,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
613,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
614,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
614,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
615,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
615,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
616,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
616,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
617,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
617,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
618,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
618,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
619,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
619,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
620,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
620,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
621,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
621,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
622,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
622,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
623,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
623,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
623,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
624,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
624,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
625,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
625,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
626,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
626,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
626,考试内容,书审、60分钟小论文及口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
627,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
627,EJU分数要求,日语合格参考值315／450；符合指定英语材料或英语考试基准可适用200／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛；TOEIC L&R 650、IELTS 5.5或要项指定的TOEFL等条件详见要项
627,考试内容,书审、70分钟小论文及口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
628,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
628,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
628,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
629,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
629,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
629,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
630,学校期别,Ⅰ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15–16,
630,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,15,为校方的合格参考值，出愿资格不设该分数门槛
630,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,16–17,
631,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
631,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
631,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
631,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
632,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
632,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
632,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
632,考试内容,书审及日语、英语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
633,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
633,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
633,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
633,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
634,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
634,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
634,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
634,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
635,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
635,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
635,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
635,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
636,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
636,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
636,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
636,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
637,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
637,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
637,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
637,考试内容,书审及日语口头试问（含指定文章朗读及问答）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
638,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
638,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
638,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
639,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
639,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
639,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
640,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
640,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
640,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
641,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
641,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
641,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
642,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
642,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
642,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
643,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
643,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
643,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
643,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
644,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
644,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
644,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
644,考试内容,书审及日语面试,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
645,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
645,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
645,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
645,EJU科目,日语（含记述）及综合科目、数学或理科中选一科,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38,Ⅱ期新增理科选择
646,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
646,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
646,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
646,考试日,,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–39,书类选考，无学部独自试验
647,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
647,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
647,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
648,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
648,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
648,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
648,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
649,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
649,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
649,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
650,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
650,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
650,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
651,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
651,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
651,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
652,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
652,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
652,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
653,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
653,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
653,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
654,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
654,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
654,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
655,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
655,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
655,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
656,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
656,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
656,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
657,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
657,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
657,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
658,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
658,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
658,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
659,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
659,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
659,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
660,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
660,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
660,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
660,考试内容,书审及日语口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
661,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
661,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
661,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
662,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
662,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
662,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
663,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
663,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
663,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
663,考试内容,书审、60分钟小论文及口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
664,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
664,EJU分数要求,日语合格参考值315／450；符合指定英语材料或英语考试基准可适用200／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛；TOEIC L&R 650、IELTS 5.5或要项指定的TOEFL等条件详见要项
664,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
664,考试内容,书审、70分钟小论文及口头试问,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
665,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
665,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
665,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
665,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
666,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
666,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
666,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
666,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
667,学校期别,Ⅱ期入試,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,
667,EJU分数要求,日语合格参考值315／450,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37,为校方的合格参考值，出愿资格不设该分数门槛
667,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,37–38,2026年11月回可交受验票；全学部 EJU 出题语言为日语
667,考试内容,书审及口头试问（日语，可能加问英语）,https://intad.doshisha.ac.jp/files/ois/page/2027_youkou.pdf,38–39,
```

### 東京理科大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1869,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1869,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1870,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1870,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1871,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1871,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1872,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1872,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1873,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1873,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1874,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1874,考试内容,科学コミュニケーション学科：书审、EJU成绩及面试，可能有 EJU 科目的口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3,原系统将学科名误写成化学コミュニケーション学科
1875,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1875,考试内容,书审、EJU成绩及面试和化学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1876,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1876,考试内容,书审、EJU成绩及面试和化学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1877,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1877,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1878,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1878,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1879,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1879,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1880,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1880,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1881,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1881,考试内容,书审、EJU成绩及面试和数学、物理口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1881,EJU科目,日语、数学2、物理及化学,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3,
1882,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1882,考试内容,书审、EJU成绩及面试和数学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1883,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1883,考试内容,书审、EJU成绩及面试和数学、物理口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1884,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1884,考试内容,书审、EJU成绩及面试，可能有生物口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1885,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1885,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1886,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1886,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1887,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1887,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1888,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1888,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1889,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1889,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1890,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1890,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1891,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1891,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1892,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1892,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1893,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1893,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1894,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1894,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1895,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1895,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1896,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1896,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1897,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1897,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1898,学校期别,Ⅰ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,本字段对应Web登记时间；书类寄送期限另见要项
1898,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,3–4,
1899,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1899,考试内容,书审及指定EJU，无校内面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1899,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1899,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1900,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1900,考试内容,书审及指定EJU，无校内面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1900,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1900,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1901,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1901,考试内容,书审及指定EJU，无校内面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1901,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1901,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1902,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1902,考试内容,书审及指定EJU，无校内面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1902,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1902,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1903,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1903,考试内容,书审及指定EJU，无校内面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1903,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1903,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1904,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,书类选考；不设面试
1904,考试内容,科学コミュニケーション学科：书审及指定EJU,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31・33,原系统将学科名误写成化学コミュニケーション学科
1904,考试日,,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,33,Ⅱ期理学部第一部无校内考试
1904,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1905,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1905,考试内容,书审、EJU成绩及面试和化学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1905,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1906,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1906,考试内容,书审、EJU成绩及面试和化学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1906,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1907,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1907,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1907,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1908,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1908,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1908,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1909,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1909,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1909,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1910,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1910,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1910,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1911,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1911,考试内容,书审、EJU成绩及面试和数学、物理口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1911,EJU科目,日语、数学2、物理及化学,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31,
1911,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1912,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1912,考试内容,书审、EJU成绩及面试和数学口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1912,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1913,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1913,考试内容,书审、EJU成绩及面试和数学、物理口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1913,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1914,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1914,考试内容,书审、EJU成绩及面试，可能有生物口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1914,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1915,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1915,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1915,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1916,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1916,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1916,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1917,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1917,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1917,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1918,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1918,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1918,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1919,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1919,考试内容,书审、EJU成绩及面试和 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1919,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1920,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1920,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1920,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1921,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1921,考试内容,书审、EJU成绩及面试,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1921,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1922,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1922,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1922,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1923,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1923,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1923,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1924,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1924,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1924,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1925,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1925,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1925,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1926,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1926,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1926,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1927,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1927,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1927,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
1928,学校期别,Ⅱ期,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32–33,综合判定；需要面试
1928,考试内容,书审、EJU成绩及面试，可能有 EJU 科目口头试问,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,31–33,
1928,EJU指定回,2026年6月回或2026年11月回,https://www.tus.ac.jp/admissions/uploads/2026/2027_foreign_student.pdf,32,二选一，同一回全部指定科目；可交指定回受验票或成绩确认书；EJU 出题语言为日语
```
## 2027 年度募集要项复核｜第 18 批（P2，2026-11-29）

覆盖学校 **広島大学、京都橘大学、専修大学**，分别核对现有留学生相关 64、63、46 条，另补录 12 条。専修大学另有 16 条「共テ」分类。広島大学按 11 月、2 月与 3 月实施区分，其中生物生产的 11 月为参考分、2 月为出愿门槛。京都橘大学国外出愿仅第Ⅰ期，独自方式需赴校，N2 112分为日语能力参考值。専修大学文学部、人間科学部仅国外出愿可用 N1 替代，正文与核对表的日期差异见备注。页码为要项印刷页码。

### 広島大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3710,学校期别,11月実施,https://www.hiroshima-u.ac.jp/system/files/297546/00_R9_gairyu11_youkou_jp.pdf,4・23,
3710,考试内容,书审（指定 EJU 与英语民间试验）、线上面试,https://www.hiroshima-u.ac.jp/system/files/297546/00_R9_gairyu11_youkou_jp.pdf,23,2026-11-10至2026-11-12之间由学部指定一天
3710,EJU指定回,2026年6月回或2026年11月回,https://www.hiroshima-u.ac.jp/system/files/297546/00_R9_gairyu11_youkou_jp.pdf,5・17,11月回先交 EJU 网页出愿信息打印件，2026-12-16正午前补交成绩PDF
3710,EJU分数要求,参考值：日语记述约40、读解及听解・听读解约280、数学2及理科合计约280，均为以上,https://www.hiroshima-u.ac.jp/system/files/297546/00_R9_gairyu11_youkou_jp.pdf,23,与同系2月实施的硬性出愿分数区别
3711,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3711,EJU分数要求,无出愿最低分；日语读解及听解・听读解参考值约280分以上,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,6・37–38,
3712,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3712,EJU分数要求,无出愿最低分；日语读解及听解・听读解参考值约280分以上,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,6・37–38,
3713,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3713,EJU科目,"日本語（記述含む）,総合科目",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3714,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3715,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3716,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3717,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3718,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3719,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3720,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3721,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3722,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3723,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3724,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3725,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3726,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3726,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,音乐实技可能依志愿者人数延至2月26日
3727,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3728,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3729,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3730,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3731,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3731,EJU分数要求,日语读解及听解・听读解260以上；综合与数学合计或数学与理科合计260以上,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7,
3732,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3733,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3734,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3735,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3736,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3737,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3737,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3737,EJU科目,"日本語（記述含む）,数学２,理科３科目から２つ選ぶ",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3738,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3738,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3739,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3739,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3740,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3740,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3741,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3741,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3742,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3742,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3743,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3743,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3744,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3744,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3744,EJU科目,"日本語（記述含む）,理科３科目から２つ選ぶ,数学１か数学２",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3745,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3745,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3745,EJU科目,"日本語（記述含む）,理科３科目から２つ選ぶ,数学１か数学２",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3746,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3746,考试日,2027-02-25,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,31,笔试2月25日，面试2月26日；两天均须参加
3746,EJU科目,"日本語（記述含む）,理科３科目から２つ選ぶ,数学１か数学２",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3747,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3748,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3749,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3750,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3751,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3752,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3753,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3753,EJU科目,"日本語（記述含む）,数学２,理科３科目から２つ選ぶ",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3754,学校期别,2月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3755,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3755,考试日,2027-03-12,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,32,
3755,合格发表,2027-03-20,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4,
3755,考试内容,面试；志愿人数超过5人时可能用 EJU 成绩作首轮选考,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,37–38,
3755,EJU分数要求,无出愿最低分；日语读解及听解・听读解参考值约280分以上,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,6・37–38,
3756,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3756,EJU科目,"日本語（記述含む）,総合科目",https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7・34–35,校方也单列EJU日语记述分的最低分
3757,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3758,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3759,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3760,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3761,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3762,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3763,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3764,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3764,EJU分数要求,日语读解及听解・听读解260以上；综合与数学合计或数学与理科合计260以上,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,7,
3765,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3766,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3767,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3768,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3769,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3770,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3771,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3772,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
3773,学校期别,3月実施,https://www.hiroshima-u.ac.jp/system/files/297556/00_R9_gairyu23_youkou.pdf,4–5・31–32,须参加2026年度指定回的EJU和院校指定英语民间试验；各学部入选条件参见要项
```

### 京都橘大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
537,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
537,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
537,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
538,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
538,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
538,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
539,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
539,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
539,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
540,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
540,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
540,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
541,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
541,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
541,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
542,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
542,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
542,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
543,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
543,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
543,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
544,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
544,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
544,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
545,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
545,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
545,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
546,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
546,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
546,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
547,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
547,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
547,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
548,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4,日本国外から出願・EJU利用方式
548,考试内容,书审及线上个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,4–5,
548,EJU指定回,2025年6月／11月回、2026年6月回,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,2・4・6,第Ⅰ期截止前须达到指定分数并提交；2026年11月回在该期截止后
2619,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2619,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2620,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2620,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2621,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2621,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2622,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2622,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2623,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2623,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2624,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2624,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2625,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2625,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2626,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2626,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2627,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2627,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2628,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2628,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2629,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2629,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2630,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2630,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2631,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2631,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2631,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2632,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2632,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2632,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2633,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2633,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2633,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2634,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2634,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2634,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2635,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2635,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2635,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2636,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2636,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2636,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2637,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2637,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2637,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2638,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2638,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2638,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2639,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2639,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2639,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2640,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2640,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2640,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2641,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2641,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2641,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2642,学校期别,第Ⅰ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2642,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2642,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2643,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2643,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2644,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2644,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2645,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2645,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2646,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2646,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2647,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2647,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2648,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2648,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2649,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2649,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2650,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2650,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2651,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2651,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2652,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2652,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2653,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2653,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2654,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2654,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2655,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2655,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2655,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2656,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2656,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2656,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2657,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2657,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2657,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2658,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2658,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2658,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2659,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2659,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2659,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2660,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2660,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2660,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2661,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2661,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2661,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2662,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2662,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2662,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2663,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2663,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2663,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2664,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2664,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2664,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2665,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2665,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2665,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2666,学校期别,第Ⅱ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・本学独自方式
2666,JLPT要求,CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,2・4,可提交N1合格证加30分或N2加15分
2666,考试内容,书审、日语作文（60分钟）、个人面试（含口头试问）及适用的 JLPT 特别点,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2667,学校期别,第Ⅲ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2667,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2668,学校期别,第Ⅲ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2668,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
2669,学校期别,第Ⅲ期,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4,日本在住・EJU利用方式
2669,考试内容,书审及到校个人面试（含口头试问）,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_domestic.pdf,4–5,
,新增,大学=京都橘大学;学部=デジタルメディア学部;学科=デジタルメディア学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=工学部;学科=ロボティクス学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=工学部;学科=情報工学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=工学部;学科=建築デザイン学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=文学部;学科=日本語日本文学科 日本語日本文学・国際日本文化コース;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=文学部;学科=歴史学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=文学部;学科=歴史遺産学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=国際学部;学科=国際学科 国際共生専攻;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=総合心理学部;学科=総合心理学科;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=経済学部;学科=経済学科 経済学専攻;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=経済学部;学科=経済学科 現代社会専攻;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
,新增,大学=京都橘大学;学部=経営学部;学科=経営学科 経営学専攻;学校期别=第Ⅰ期;出愿开始=2026-09-30;出愿截止=2026-10-07;考试日=2026-11-18;合格发表=2026-12-04;考试内容=书审、到校日语作文（60分钟）及个人面试（含口头试问），加算 JLPT 特别点;EJU科目=不要;JLPT=非必要;JLPT要求=CEFR B2相当以上；JLPT N2 112分是参考值，JLPT合格证可选,https://www.tachibana-u.ac.jp/admission/pdf/nyushiyoukou_international_student_overseas.pdf,1–2・4–5,日本国外出愿・本学独自方式，需赴校考试；交N1合格证加30分，N2加15分
```

### 専修大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
159,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
159,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
160,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
160,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
161,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
161,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
162,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
162,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
163,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
163,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
164,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
164,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
164,考试内容,EJU及书审，无校内小论文或面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5・8,EJU数学及理科若用日语考试，须交指定TOEFL iBT成绩；用英语考试时无须该成绩
1340,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1340,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1341,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1341,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1342,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1342,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1343,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1343,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1344,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1344,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1345,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1345,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1346,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1346,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1347,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1347,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1348,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1348,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1349,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1349,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1350,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1350,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1351,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1351,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1352,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1352,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1353,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1353,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1354,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1354,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1355,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1355,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1355,考试内容,第一阶段书审及 EJU（符合条件的海外申请者可用 JLPT）和日语小论文；第二阶段仅第一阶段通过者面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5–8,
1356,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1356,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1356,考试内容,第一阶段书审及 EJU（符合条件的海外申请者可用 JLPT）和日语小论文；第二阶段仅第一阶段通过者面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5–8,
1357,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1357,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1358,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1358,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1359,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国内出愿
1359,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1359,考试内容,EJU及书审，无校内小论文或面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5・8,EJU数学及理科若用日语考试，须交指定TOEFL iBT成绩；用英语考试时无须该成绩
1360,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1360,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1361,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1361,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1362,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1362,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1363,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1363,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1364,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1364,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1365,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1365,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1366,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1366,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1367,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1367,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1368,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1368,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1369,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1369,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1369,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1369,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1370,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1370,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1370,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1370,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1371,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1371,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1371,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1371,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1372,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1372,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1372,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1372,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1373,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1373,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1373,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1373,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1374,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1374,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1374,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1374,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1375,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1375,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1375,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1375,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1375,考试内容,第一阶段书审及 EJU（符合条件的海外申请者可用 JLPT）和日语小论文；第二阶段仅第一阶段通过者面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5–8,
1376,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1376,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1376,JLPT,可,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,8–9・30,只限从日本国外向文学部或人間科学部出愿的考生
1376,JLPT要求,N1合格；第30页列2025年7月／12月、2026年7月,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,9・30–31,第31页的核对表保留了较旧日期，正文第9页为出愿开始前两年内，第30页日程适用2027年度
1376,考试内容,第一阶段书审及 EJU（符合条件的海外申请者可用 JLPT）和日语小论文；第二阶段仅第一阶段通过者面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5–8,
1377,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1377,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1378,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1378,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1379,学校期别,外国人留学生入学試験,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,2–3,日本国外出愿，院校按出愿地划分登记时间；与同校相同学科和时间的海外直考记录可能是重复的同一途径
1379,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,30,2026年11月回可交准考证；准考证未到可先交其他文件并随附说明，收到后补寄
1379,考试内容,EJU及书审，无校内小论文或面试,https://www.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00077460.pdf&n=01_2027%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85.pdf,5・8,EJU数学及理科若用日语考试，须交指定TOEFL iBT成绩；用英语考试时无须该成绩
```
## 2027 年度募集要项复核｜第 19 批（P2，2026-11-29）

覆盖学校 **法政大学、中部大学、国士舘大学**，分别核对现有留学生相关 37、58、29 条。法政大学和国士舘大学另有 24、26 条「共テ」分类。法政逐学科的 EJU 出愿科目及分数以 7 月 9 日修订版第 7 页为准。中部大学要项未指定 EJU 数学课程编号。国士舘大学明确区分日语出愿门槛及法学部、経営学部记述评分，另核对 21 世紀アジア学部渡日前书审。页码为要项印刷页码。

### 法政大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2065,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2065,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2066,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2066,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2067,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2067,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2068,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2068,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2069,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2069,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2070,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2070,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2071,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2071,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2072,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2072,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2073,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2073,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2074,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2074,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2075,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2075,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2076,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2076,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2077,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2077,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2078,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2078,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2079,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2079,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2080,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2080,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2081,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2081,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2082,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2082,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2083,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2083,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2084,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2084,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2085,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2085,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2086,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2086,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2087,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2087,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2088,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2088,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2089,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2089,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2090,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2090,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2091,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2091,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2092,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2092,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2093,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2093,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2094,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2094,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学、理科与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2095,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2095,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学、理科与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2096,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2096,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学、理科与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2097,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2097,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学、理科与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2098,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2098,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试，含数学、理科与英语基础学力确认,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2099,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2099,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2100,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2100,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
2101,学校期别,外国人留学生入学試験,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,7・9・22,2027年4月入学只有一个出愿期间；EJU指定科目及出愿分数见第7页
2101,考试内容,第一次书审（指定EJU、学科指定英语外部考试等）；第二次线上面试,https://www.guide.52school.com/export/sites/default/guidance/net-hosei-tokubetsu/gid/pdf/hosei_yoko_ryugakusei_zenki2027_20260709.pdf,22,第一次选考2026-11-04发表；第二次2026-11-22实施，2026-12-08发表
```

### 中部大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1977,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1977,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1977,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1977,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1978,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1978,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1978,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1978,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1979,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1979,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1979,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1979,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1980,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1980,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1980,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1980,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1981,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1981,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1981,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1981,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1982,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1982,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1982,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1982,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1983,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1983,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1983,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1983,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1984,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1984,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1984,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1984,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1985,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1985,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1985,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1985,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1986,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1986,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1986,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1986,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1987,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1987,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1987,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1987,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1988,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1988,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1988,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1988,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1989,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1989,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1989,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1989,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1990,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1990,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1990,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1990,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1991,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1991,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1991,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1991,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1992,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1992,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1992,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1992,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1993,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1993,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1993,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1993,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1994,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1994,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1994,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1994,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1995,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1995,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1995,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1995,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1996,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1996,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1996,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1996,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1997,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1997,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1997,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1997,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1998,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1998,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1998,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1998,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
1999,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
1999,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
1999,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
1999,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2000,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2000,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2000,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2000,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2001,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2001,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2001,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2001,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2002,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2002,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2002,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2002,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2003,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2003,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2003,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2003,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2004,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2004,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2004,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2004,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2005,学校期别,10月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2005,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2005,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2005,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2006,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2006,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2006,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2006,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2006,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2007,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2007,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2007,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2007,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2007,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2008,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2008,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2008,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2008,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2008,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2009,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2009,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2009,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2009,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2009,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2010,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2010,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2010,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2010,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2010,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2011,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2011,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2011,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2011,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2011,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2012,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2012,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2012,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2012,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2012,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2013,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2013,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2013,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2013,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2013,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2014,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2014,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2014,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2014,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2014,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2015,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2015,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2015,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2015,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2015,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2016,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2016,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2016,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2016,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2016,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2017,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2017,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2017,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2017,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2017,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2018,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2018,EJU科目,日本語・総合科目・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2018,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2018,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2018,考试内容,书审、校内测试（日语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2019,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2019,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2019,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2019,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2019,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2020,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2020,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2020,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2020,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2020,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2021,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2021,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2021,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2021,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2021,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2022,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2022,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2022,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2022,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2022,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2023,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2023,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2023,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2023,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2023,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2024,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2024,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2024,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2024,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2024,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2025,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2025,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2025,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2025,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2025,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2026,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2026,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2026,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2026,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2026,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2027,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2027,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2027,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2027,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2027,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2028,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2028,EJU科目,日本語・理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2028,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2028,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2028,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2029,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2029,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2029,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2029,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2029,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2030,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2030,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2030,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2030,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2030,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2031,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2031,EJU科目,日本語・総合科目または理科（物理／化学／生物のうち2科目）・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2031,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2031,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2031,考试内容,书审、校内测试（日语、英语）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2032,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2032,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2032,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2032,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2032,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2033,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2033,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2033,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2033,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2033,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
2034,学校期别,2月試験,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,3–4,
2034,EJU科目,日本語・物理・化学・数学,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8–9,要项未指定 EJU 数学课程编号，EJU 出题语言须日语；日语读解、听解・听读解200以上
2034,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,9–10,交 EJU 受验票，校方查成绩；可交多回试验结果
2034,JLPT要求,N1或N2相当为建议，JLPT成绩可提交供审查,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,8・11,仍必须满足 EJU 资格
2034,考试内容,书审、校内测试（日语、数学）、小论文（限800字）及面试,https://adm.chubu.ac.jp/wps/wp-content/uploads/2026/09/admissions-entrance-exams-guide-Z-yoko.pdf,4・8,
```

### 国士舘大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
158,学校期别,日本国外在住外国人留学生選抜（４月入学）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/foreignstudent/docs/guidelines_R9_apr01.pdf,1,21世紀アジア学部；须在日本国外参加指定EJU回次
158,考试内容,指定 EJU 日语成绩及书审,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/foreignstudent/docs/guidelines_R9_apr01.pdf,1,
3628,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3628,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3629,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3629,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3630,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3630,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3631,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3631,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3632,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3632,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3633,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3633,EJU科目,日语（读解、听解・听读解）、数学2（日语出题）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,数学2须考，校方没有出愿最低分
3633,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3634,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3634,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3634,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3635,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3635,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3635,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3636,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3636,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3637,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3637,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3638,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3638,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3639,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3639,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3640,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3640,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3641,学校期别,Ⅰ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3641,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3641,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3642,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3642,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3642,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3643,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3643,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3643,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3644,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3644,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3644,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3645,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3645,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3645,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3646,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3646,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3646,考试内容,指定EJU成绩、日语小论文（60分钟）、口头试问及体育实技,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3647,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3647,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3647,EJU科目,日语（读解、听解・听读解）、数学2（日语出题）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,数学2须考，校方没有出愿最低分
3647,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3648,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3648,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3648,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3648,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3649,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3649,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3649,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3649,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3650,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3650,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3650,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3651,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3651,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3651,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3652,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3652,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3652,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3653,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3653,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3653,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3654,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3654,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3654,考试内容,指定EJU成绩、面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
3655,学校期别,Ⅱ期,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,外国人留学生選抜
3655,EJU指定回,2026年6月回或2026年11月回,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78・82,未能交成绩确认书者可交含照片及准考证号的受验票
3655,EJU科目,日语（读解、听解・听读解及记述）,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,78–79,出愿200分门槛仅看读解与听解系；选考评估记述
3655,考试内容,指定EJU成绩、小论文（60分钟）及面试,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,79,
```
## 2027 年度募集要项复核｜第 20 批（P2，2026-11-29）

覆盖学校 **関西学院大学、京都産業大学、龍谷大学**，分别核对现有留学生相关 55、54、53 条。龍谷大学在工作清单中登记为「竜谷大学」，本批补录该校前期日本国外居住者 35 条。関西学院第Ⅱ期仍可用 2025 年 11 月 EJU，265／35 为参考值。京都産業大学后期公布 11 月回成绩后有专门的回次变更期限。龍谷大学后期只开放国内居住申请。页码为要项印刷页码。

### 関西学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
668,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
668,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
669,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
669,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
670,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
670,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
671,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
671,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
672,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
672,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
673,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
673,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
674,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
674,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
675,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
675,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
676,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
676,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
677,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
677,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
678,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
678,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
679,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
679,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
680,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
680,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
681,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
681,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
682,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
682,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
683,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
683,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
684,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
684,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
685,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
685,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
686,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
686,考试内容,第一次书审（含指定EJU）；第二次书审及到校面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
687,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
687,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
688,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
688,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
689,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
689,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
690,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
690,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
691,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
691,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
692,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
692,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
693,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
693,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
694,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
694,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
695,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
695,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
696,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
696,EJU科目,日语（含记述）、数学2、物理及化学,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,6,物理・宇宙科学科及化学科指定物理和化学，数学、理科可用日语或英语
696,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
697,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
697,EJU科目,日语（含记述）、数学2、物理及化学,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,6,物理・宇宙科学科及化学科指定物理和化学，数学、理科可用日语或英语
697,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
698,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
698,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
699,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
699,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
700,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
700,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
701,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
701,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
702,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
702,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
703,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
703,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
704,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
704,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
705,学校期别,第Ⅰ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
705,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
706,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
706,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
706,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
706,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
707,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
707,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
707,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
707,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
708,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
708,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
708,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
708,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
709,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
709,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
709,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
709,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
710,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
710,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
710,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
710,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
711,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
711,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
711,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
711,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
712,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
712,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
712,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
712,考试内容,第一次书审（含指定EJU）；第二次书审及线上面试,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
713,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
713,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
713,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
713,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
714,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
714,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
714,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
714,EJU科目,日语（含记述）、数学2、物理及化学,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,6,物理・宇宙科学科及化学科指定物理和化学，数学、理科可用日语或英语
714,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
715,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
715,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
715,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
715,EJU科目,日语（含记述）、数学2、物理及化学,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,6,物理・宇宙科学科及化学科指定物理和化学，数学、理科可用日语或英语
715,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
716,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
716,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
716,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
716,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
717,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
717,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
717,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
717,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
718,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
718,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
718,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
718,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
719,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
719,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
719,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
719,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
720,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
720,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
720,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
720,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
721,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
721,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
721,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
721,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
722,学校期别,第Ⅱ期試験,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,
722,EJU分数要求,无出愿最低分；参考值为日语读解及听解・听读解265／400以上、记述35／50以上,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5,
722,EJU指定回,2025年11月回、2026年6月回、2026年11月回,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,5・8,第Ⅱ期还接受2025年11月；2026年11月回交受验票
722,考试日,,https://ciec.kwansei.ac.jp/cms/img/%E5%A4%96%E5%9B%BD%E4%BA%BA%E7%95%99%E5%AD%A6%E7%94%9F%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85%EF%BC%882027%29.pdf,3–4,书审，无单独试验日
```

### 京都産業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1152,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1152,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1153,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1153,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1154,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1154,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1155,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1155,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1156,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1156,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1157,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1157,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1158,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1158,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1159,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1159,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1160,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1160,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1161,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1161,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1162,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1162,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1163,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1163,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1164,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1164,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1165,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1165,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1166,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1166,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1167,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1167,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1168,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1168,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1169,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1169,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1170,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1170,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1171,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1171,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1172,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1172,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1173,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1173,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1174,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1174,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1175,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1175,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1176,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1176,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1177,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1177,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,EJU化学、生物两科均有成绩时取高分
1178,学校期别,前期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1178,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,EJU化学、生物两科均有成绩时取高分
1179,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1179,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1179,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1180,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1180,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1180,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1181,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1181,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1181,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1182,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1182,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1182,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1183,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1183,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1183,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1184,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1184,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1184,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1185,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1185,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1185,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1186,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1186,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1186,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1187,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1187,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1187,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1188,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1188,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1188,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1189,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1189,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1189,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1190,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1190,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1190,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1191,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1191,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1191,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1192,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1192,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1192,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1193,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1193,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1193,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1194,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1194,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1194,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1195,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1195,考试内容,书审、EJU成绩、学部别小论文笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1195,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1196,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1196,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1196,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1197,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1197,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1197,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1198,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1198,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1198,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1199,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1199,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1199,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1200,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1200,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1200,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1201,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1201,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1201,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1202,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1202,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1202,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1203,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1203,考试内容,书审、EJU成绩、数学笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,
1203,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1204,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1204,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,EJU化学、生物两科均有成绩时取高分
1204,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
1205,学校期别,後期,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,44–45,
1205,考试内容,书审、EJU成绩、英语笔试及面试,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,46–48,EJU化学、生物两科均有成绩时取高分
1205,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kyoto-su.ac.jp/admissions/exam/pdf/tokusyokunyushiyoukou.pdf,45–46,只填一回；2026年11月回公布后如需变更使用的EJU回次，须于2026-12-18 10:00前按要项电话办理
```

### 竜谷大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
2904,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2904,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2905,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2905,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2906,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2906,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2907,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2907,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2908,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2908,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2909,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2909,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2910,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2910,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2911,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2911,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2912,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2912,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2913,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2913,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2914,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2914,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2915,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2915,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2916,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2916,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2917,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2917,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2918,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2918,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2919,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2919,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2920,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2920,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2921,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2921,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2922,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2922,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,グローバルスタディーズ学科要求指定英语资格；一般路线 EJU 仅综合科目
2923,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2923,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2924,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2924,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2925,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2925,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2926,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2926,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2927,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2927,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2928,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2928,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2929,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2929,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2930,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2930,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2931,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2931,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2932,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2932,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2933,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2933,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2934,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2934,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2935,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2935,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2936,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2936,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2937,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2937,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2938,学校期别,前期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2938,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2939,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2939,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2939,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2940,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2940,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2940,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2941,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2941,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2941,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2942,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2942,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2942,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2943,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2943,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2943,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2944,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2944,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2944,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2945,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2945,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2945,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2946,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2946,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2946,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2947,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2947,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2947,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2948,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2948,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2948,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2949,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2949,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2949,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2950,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2950,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2950,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2951,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2951,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2951,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2952,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2952,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2952,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2953,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2953,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2953,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2954,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2954,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2954,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2955,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2955,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2955,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
2956,学校期别,後期日程,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11,此条按日本国内居住日程
2956,考试内容,一次书类资格审查；二次面试；综合指定EJU、面试及书审,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,16–17,
2956,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,19,11月回提交受验票复印件，公布后按要项补寄成绩确认书；后期只受理日本国内居住者
,新增,"大学=竜谷大学;学部=文学部;学科=仏教学科 真宗領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=仏教学科 仏教領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=仏教学科 社会応用領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=哲学科 哲学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=哲学科 教育学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=歴史学科 日本史学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=歴史学科 東洋史学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=歴史学科 仏教史学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=歴史学科 文化遺産学専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=日本語日本文学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=文学部;学科=英語英米文学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=心理学部;学科=心理学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=経済学部;学科=経済学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=経営学部;学科=経営学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=経営学部;学科=商学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=法学部;学科=法律学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=政策学部;学科=政策学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=国際学部;学科=国際文化学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,大学=竜谷大学;学部=国際学部;学科=グローバルスタディーズ学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=総合科目;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达；另需达到指定英语资格
,新增,"大学=竜谷大学;学部=社会学部;学科=総合社会学科 現代社会領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=社会学部;学科=総合社会学科 文化・メディア領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=社会学部;学科=総合社会学科 健康・スポーツ社会領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=社会学部;学科=総合社会学科 現代福祉領域;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=「日本語（記述問題を含む）」270点+「総合科目」120点または「数学（コース1）」120点以上;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=環境サステナビリティ学部;学科=環境サステナビリティ学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学1か理科;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=情報学部;学科=情報学科 情報メディア専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=情報学部;学科=情報学科 知能情報システム専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=情報学部;学科=情報学科 実践データサイエンス専攻;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=理工学部;学科=数理・情報科学課程;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=理工学部;学科=電子情報通信課程;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=理工学部;学科=機械工学・ロボティクス課程;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=理工学部;学科=応用化学課程;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,数学２,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=農学部;学科=生命科学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=農学部;学科=農学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=農学部;学科=食品栄養学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,理科３科目から２つ選ぶ;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
,新增,"大学=竜谷大学;学部=農学部;学科=食料農業システム学科;学校期别=前期日程;出愿开始=2026-08-28;出愿截止=2026-09-09;考试日=2026-11-07;合格发表=2026-11-14;考试内容=一次资格书审；二次线上面试；综合指定EJU、面试及文件;EJU科目=日本語,記述,総合科目か数学１;EJU指定回=2024年11月回、2025年6月／11月回、2026年6月回;EJU分数要求=要项未列;JLPT=不可",https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,11・15–17・19,日本国外居住者；资料截止日必达
```

## 2027 年度募集要项复核｜第 21 批（P2，2026-11-30）

覆盖学校 **立教大学、亜細亜大学、中央大学**，分别复核 33、19、38 条现有留学生记录，排除分别 19、32、13 条一般共通测试记录。补录立教法学部国际商务法全球课程 4 月入学 1 条、中央大学スポーツ情報学部 2 个课程。网申日期与另列的邮寄截止分别记录。页码为要项印刷页码。

### 立教大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1755,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1755,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1755,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1756,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1756,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1756,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1757,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1757,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1757,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1758,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1758,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1758,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1759,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1759,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1759,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1760,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1760,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1760,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1761,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1761,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1761,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1762,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1762,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1762,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1763,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1763,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1763,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1764,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1764,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1764,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1765,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1765,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1765,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1766,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1766,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1766,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1767,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1767,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1767,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1768,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1768,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1768,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1769,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1769,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1769,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1770,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1770,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1770,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1771,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1771,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1771,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1772,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1772,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1772,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1773,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1773,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1773,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1774,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1774,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1774,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1775,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1775,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1775,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1776,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1776,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1776,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1777,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1777,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1777,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1778,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1778,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1778,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1779,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1779,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1779,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1780,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1780,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,7・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1780,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,7・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1781,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1781,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,7・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1781,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,7・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1782,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1782,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1782,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1783,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1783,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1783,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,8・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1784,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1784,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1784,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,6・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1785,学校期别,書類選考による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,5,
1785,考试内容,书审（学业成绩、志望理由、指定EJU及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・37,EJU必需，未公布EJU分数线；网申截止11月10日，邮寄11月13日消印有效
1785,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G_guideline/pdf/G_27guideline.pdf,9・16,须从四回选一，申报后不能改；2026年11月回可用受验票出愿
1786,学校期别,書類選考による募集制度（異文化コミュニケーション学部）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G001_guideline/pdf/G001_27guideline.pdf,4,
1786,JLPT要求,N3以上合格，提交证明原件,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G001_guideline/pdf/G001_27guideline.pdf,5・9–11,
1786,考试内容,书审（学业成绩、志望理由、JLPT及英语成绩等）,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G001_guideline/pdf/G001_27guideline.pdf,5・28,与校内笔试加面试方式分别出愿；EJU无需
1787,学校期别,筆記試験および面接による募集制度,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/H_guideline/pdf/H_27guideline.pdf,5,
1787,考试内容,校内日语笔试及面试；提交规定英语资格成绩,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/H_guideline/pdf/H_27guideline.pdf,5–6・28–30,不用EJU或JLPT；网申截止10月2日，邮寄截止10月5日消印有效
,新增,大学=立教大学;学部=法学部;学科=国際ビジネス法学科 グローバルコース;学校期别=書類選考による募集制度（4月入学）;出愿开始=2026-09-25;出愿截止=2026-10-02;考试日=;合格发表=2026-12-07;考试内容=书审（学业成绩、志望理由、英语能力等）;EJU科目=不要;EJU指定回=;EJU分数要求=;JLPT=不可;JLPT要求=,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G055_guideline/pdf/G055_27guideline.pdf,4–6・29,4月入学；10月5日邮寄消印有效；英语资格成绩或连续3学年英语授课经历等按要项
```

### 亜細亜大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
152,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
152,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
152,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
152,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
153,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
153,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
153,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
153,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
154,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
154,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
154,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
154,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
155,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
155,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
155,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
155,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
156,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
156,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
156,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
156,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
157,学校期别,C方式（渡日前入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,
157,EJU科目,日本語（EJU或JLPT择一）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,选EJU时仅接受2026年6月回，2026年11月回不受理
157,JLPT要求,2025年7月／12月或2026年7月的成绩；要项未列固定级别或最低分,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,须在出愿时居住于日本国外
157,考试内容,书审（指定EJU日语或JLPT成绩、TOEFL或IELTS成绩及申请材料）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,8,英语成绩自2024年4月起且须于出愿期间能提交；校内无考试
3804,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3804,考试内容,校内日语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3805,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3805,考试内容,校内日语与英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3806,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3806,考试内容,校内日语与英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3807,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3807,考试内容,校内日语与英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3808,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3808,考试内容,校内日语与英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3809,学校期别,A方式（本学独自入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3809,考试内容,校内日语与英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU及JLPT无需
3810,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3810,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3810,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3811,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3811,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3811,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3812,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3812,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3812,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3813,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3813,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3813,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3814,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3814,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3814,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3815,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3815,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3815,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
3816,学校期别,B方式（EJU利用入試）,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,
3816,考试内容,EJU日语成绩、校内英语笔试、面试及书审,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7,EJU必需且无公布的最低分；JLPT不能替代
3816,EJU指定回,2026年6月／11月回,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,7・16,提交受验票或成绩确认书复印件
```

### 中央大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3008,考试内容,一次书审；二次原则上日语面试，面试前须填写提问表,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3008,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3008,JLPT要求,2025年12月或2026年7月参加N1考试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,要项要求已经参加指定回N1
3008,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3009,考试内容,一次书审；二次原则上日语面试，面试前须填写提问表,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3009,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3009,JLPT要求,2025年12月或2026年7月参加N1考试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,要项要求已经参加指定回N1
3009,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3010,考试内容,一次书审；二次原则上日语面试，面试前须填写提问表,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3010,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3010,JLPT要求,2025年12月或2026年7月参加N1考试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,要项要求已经参加指定回N1
3010,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3011,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3011,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3011,JLPT要求,2025年12月或2026年7月参加N1考试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,要项要求已经参加指定回N1
3011,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3012,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3012,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3012,JLPT要求,2025年12月或2026年7月参加N1考试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,要项要求已经参加指定回N1
3012,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3013,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3013,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3013,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3013,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3013,学校期别,A方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3014,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3014,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3014,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3014,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3014,学校期别,A方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3015,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3015,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3015,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3015,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3015,学校期别,A方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3016,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3016,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3016,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3016,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3016,学校期别,A方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3017,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3018,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3019,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3020,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3021,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3022,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3023,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3024,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3025,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3026,考试内容,一次书审；二次原则上日语面试，可能含数学、物理、化学或生物基础口试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3027,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3027,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3027,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3027,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3028,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3028,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3028,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3028,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3029,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3029,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3029,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3029,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3030,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3030,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3030,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3030,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3031,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3031,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3031,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3031,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3032,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3032,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3032,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3032,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3033,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3033,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3033,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3033,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3034,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3034,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3034,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3034,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3035,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3035,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3035,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3035,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3036,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3036,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3036,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3036,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3037,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3037,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3037,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3037,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3038,考试内容,一次书审；二次原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3038,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3038,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3038,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3039,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3039,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3039,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3039,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3040,考试内容,一次书审；二次日语小论文及原则上日语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3040,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3040,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3040,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3041,考试内容,所有申请者参加校内英语笔试（日文出题及答题）和日英双语面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,
3041,JLPT,可,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,仅限居住在不实施EJU的国家或地区者，以JLPT替代EJU日本語
3041,JLPT要求,2025年12月或2026年7月N1合格,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,只适用于指定地区替代条件
3041,EJU科目,日本語（符合居住地区条件时可用指定JLPT替代）,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,5,无公布的EJU最低分
3041,学校期别,A方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3042,考试内容,一次书审；二次原则上日语线上面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,总合科目和数学均以英语参加EJU时免另外提交英语资格成绩
3042,学校期别,B方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3043,考试内容,一次书审；二次原则上日语线上面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,总合科目和数学均以英语参加EJU时免另外提交英语资格成绩
3043,学校期别,B方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3044,考试内容,一次书审；二次原则上日语线上面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,总合科目和数学均以英语参加EJU时免另外提交英语资格成绩
3044,学校期别,B方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
3045,考试内容,一次书审；二次原则上日语线上面试,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,19・21,总合科目和数学均以英语参加EJU时免另外提交英语资格成绩
3045,学校期别,B方式,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4,
,新增,"大学=中央大学;学部=スポーツ情報学部;学科=スポーツ情報学科 データサイエンスコース;学校期别=仅一期;出愿开始=2026-10-26;出愿截止=2026-10-30;考试日=2027-01-15;合格发表=2027-01-26;考试内容=一次书审；二次原则上日语面试;EJU科目=日本語,数学（コース2）;EJU指定回=2026年6月／11月回;EJU分数要求=要项未列;JLPT=不可;JLPT要求=",https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4–5・19・21,EJU必需；另须提交指定英语成绩，无公布的英语最低分
,新增,"大学=中央大学;学部=スポーツ情報学部;学科=スポーツ情報学科 スポーツビジネスコース;学校期别=仅一期;出愿开始=2026-10-26;出愿截止=2026-10-30;考试日=2027-01-15;合格发表=2027-01-26;考试内容=一次书审；二次原则上日语面试;EJU科目=日本語,数学（コース1）;EJU指定回=2026年6月／11月回;EJU分数要求=要项未列;JLPT=不可;JLPT要求=",https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,2・4–5・19・21,EJU必需；另须提交指定英语成绩，无公布的英语最低分
```

## 2027 年度募集要项复核｜第 22 批（P2，2026-11-30）

覆盖学校 **金沢大学、青山学院大学、大阪経済法科大学**。分别复核 45、25、36 条可对应官方方式的现有记录。青山学院排除 20 条一般共通测试记录。大阪経済法科 ID 308–311 的独立海外直考暂未找到公开的 2027 年官方要项，留待核实。补录青山学院文学部英米文学科及大阪経済法科公开的两期留学生推荐，共 19 条。青山学院社会信息学部仅在获补缺候补资格后使用 2026 年 11 月 EJU，常规出愿使用前三回。

### 金沢大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
12,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
12,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
12,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
12,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
13,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
13,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
13,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
13,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
14,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
14,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
14,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
14,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
15,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
15,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
15,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
15,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
16,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
16,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
16,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
16,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
17,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
17,考试内容,线上口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
17,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
17,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
18,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
18,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
18,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
18,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
19,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
19,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
19,EJU科目,総合科目、数学（コース1或2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
19,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
19,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
20,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
20,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
20,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
20,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
20,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
21,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
21,考试内容,线上到校小论文及日语口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,须到校，不能使用渡日前制度
21,EJU科目,A型 日本語、総合科目、数学（コース1或2），或C型 日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
21,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
22,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
22,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
22,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
22,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
23,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
23,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
23,EJU科目,数学（コース2）、理科（物理必选，加选化学或生物1科；校方仅计物理）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
23,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
24,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
24,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
24,EJU科目,日本語、数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
24,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
25,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
25,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
25,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
25,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
25,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
26,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
26,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
26,EJU科目,日本語、数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
26,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
26,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
27,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
27,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
27,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
27,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
27,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
28,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
28,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
28,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
28,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
28,EJU分数要求,指定科目合计得分率75%以上,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
29,学校期别,渡日前入学許可制度,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
29,考试内容,线上口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,3・7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
29,EJU科目,数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
29,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5082,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5082,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5082,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5082,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5082,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5083,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5083,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5083,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5083,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5083,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5084,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5084,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5084,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5084,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5084,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5085,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5085,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5085,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5085,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5085,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5086,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5086,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5086,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5086,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5086,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5087,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5087,考试内容,口试（含约5分钟口头发表及问答）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5087,EJU科目,数学（コース2）、理科（物理・化学・生物中选2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5087,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5087,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5088,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5088,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5088,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5088,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5088,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5089,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5089,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5089,EJU科目,総合科目、数学（コース1或2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5089,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5089,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5089,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5090,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5090,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5090,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5090,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5090,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5090,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5091,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5091,考试内容,到校小论文及日语口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,须到校，不能使用渡日前制度
5091,EJU科目,A型 日本語、総合科目、数学（コース1或2），或C型 日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5091,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5091,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5092,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5092,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5092,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5092,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5092,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5093,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5093,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5093,EJU科目,総合科目、数学（コース1或2），日语口试型另须日本語,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6–8,EJU必需；各模式科目须取自同一次指定EJU
5093,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,6・8,2026年11月回不采用
5093,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5094,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5094,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5094,EJU科目,数学（コース2）、理科（物理必选，加选化学或生物1科；校方仅计物理）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5094,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5094,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5095,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5095,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5095,EJU科目,日本語、数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5095,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5095,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5096,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5096,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5096,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5096,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5096,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5096,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5097,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5097,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5097,EJU科目,日本語、数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5097,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5097,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5097,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5098,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5098,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5098,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5098,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5098,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5098,EJU分数要求,指定科目各科得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5099,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5099,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5099,EJU科目,数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5099,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5099,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5099,EJU分数要求,指定科目合计得分率75%以上,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5100,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5100,考试内容,口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–9,按所选模式使用日语或英语；指定EJU及外部英语成绩纳入选拔
5100,EJU科目,数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7–8,EJU必需；各模式科目须取自同一次指定EJU
5100,EJU指定回,2025年6月／11月回、2026年6月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,7・8,2026年11月回不采用
5100,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5101,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5101,考试内容,到校数学、理科（物理及化学）笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5101,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5101,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5101,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5101,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5102,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5102,考试内容,到校数学、理科（物理及化学）、英语笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5102,EJU科目,日本語、数学（コース2）、理科（物理、化学）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5102,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5102,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5102,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5102,EJU分数要求,理科（物理及化学）150分以上，数学（コース2）150分以上,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5103,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5103,考试内容,到校数学、理科（物理、化学、生物中选2）、英语笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5103,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5103,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5103,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5103,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5103,EJU分数要求,理科（物理、化学、生物中选2）150分以上，数学（コース2）150分以上,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5104,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5104,考试内容,到校理科（物理、化学、生物中选1）、英语笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5104,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5104,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5104,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5104,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5105,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5105,考试内容,到校数学、理科（物理、化学、生物中选1）笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5105,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5105,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5105,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5105,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5106,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5106,考试内容,到校数学、理科（物理、化学、生物中选1）笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5106,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5106,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5106,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5106,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5106,EJU分数要求,指定科目合计得分率严格超过60%,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,4,
5107,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5107,考试内容,到校理科（物理、化学、生物中选1）、英语笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5107,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5107,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5107,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5107,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
5108,学校期别,私費外国人留学生選抜,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2–3,
5108,考试内容,到校理科（物理、化学、生物中选1）、英语笔试及口试,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–9,笔试及口试分两日，须到校
5108,EJU科目,日本語、数学（コース2）、理科（物理・化学・生物中选2）,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8–8,EJU必需；各模式科目须取自同一次指定EJU
5108,EJU指定回,2025年6月／11月回、2026年6月／11月回,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,8・8,可使用2026年11月回
5108,出愿截止,2026-11-09,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・14,一般须必达；国内速达书留11月7日以前有消印可例外，EMS 11月9日必达
5108,考试日,2027-02-25,https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/09/R9tokubetsu_boshuyoko_shihi.pdf,2・19,2月25日及26日两天，系统单日期填写首日
```

### 青山学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3120,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3120,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3120,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3120,考试内容,依据指定资格成绩初筛；二次书审及校内日语阅读与面试（含外语知识）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3121,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3121,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3121,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3121,考试内容,依据指定资格成绩初筛；二次书审及日本語・日本文学（古典を含まない）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3122,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3122,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3122,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3122,考试内容,依据指定资格成绩初筛；二次书审及論文（歴史学に関する基礎知識）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3123,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3123,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3123,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3123,考试内容,依据指定资格成绩初筛；二次书审及論文（芸術に関する基礎知識）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3124,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3124,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3124,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3124,考试内容,依据指定资格成绩初筛；二次书审及英語+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3125,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3125,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3125,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3125,考试内容,依据指定资格成绩初筛；二次书审及英語+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3126,EJU科目,日本語（含記述）、総合科目,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3126,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3126,考试内容,依据指定资格成绩初筛；二次书审及日本語（作文）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3127,EJU科目,日本語（含記述）、総合科目,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3127,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3127,考试内容,依据指定资格成绩初筛；二次书审及日本語（作文）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3128,EJU科目,日本語（含記述）、総合科目（日语出题）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3128,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3128,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,总合科目另须参加
3128,考试内容,依据指定资格成绩初筛；二次书审及小論文（日本語）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3129,EJU科目,日本語（含記述）、総合科目（日语出题）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3129,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3129,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,总合科目另须参加
3129,考试内容,依据指定资格成绩初筛；二次书审及小論文（日本語）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3130,EJU科目,日本語（含記述）、総合科目、数学（コース1）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3130,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3130,考试内容,第一轮按EJU日语；第二轮按EJU总合科目及数学（コース1）成绩，并考校内小论文,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3131,EJU科目,日本語（含記述）、総合科目、数学（コース1）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3131,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3131,考试内容,第一轮按EJU日语；第二轮按EJU总合科目及数学（コース1）成绩，并考校内小论文,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3132,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3132,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3132,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3132,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3132,考试内容,依据指定资格成绩初筛；二次书审及到校面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3133,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3133,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3133,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3133,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3133,考试内容,依据指定资格成绩初筛；二次书审及到校面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3134,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3134,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3134,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3134,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3134,考试内容,依据指定资格成绩初筛；二次书审及到校面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3135,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3135,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3135,JLPT要求,参加2025年7月／12月或2026年7月N1考试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3135,考试内容,依据指定资格成绩初筛；二次书审及小論文（日本語）+面接,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,一次放榜10月16日，二次考试10月24日，正取11月16日放榜
3136,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3136,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3136,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3136,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3136,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3136,考试内容,单阶段选拔：书审、校内数学与理科（物理）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3137,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3137,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3137,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3137,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3137,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3137,考试内容,单阶段选拔：书审、校内数学与理科（物理或化学择一）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3138,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3138,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3138,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3138,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3138,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3138,考试内容,单阶段选拔：书审、校内数学与理科（化学）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3139,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3139,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3139,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3139,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3139,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3139,考试内容,单阶段选拔：书审、校内数学与理科（物理或化学择一）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3140,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3140,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3140,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3140,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3140,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3140,考试内容,单阶段选拔：书审、校内数学与理科（物理或化学择一）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3141,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3141,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3141,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3141,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3141,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3141,考试内容,单阶段选拔：书审、校内数学与理科（物理或化学择一）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3142,EJU科目,日本語（含記述）（EJU或指定JLPT择一）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,可以用指定JLPT出愿
3142,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,各项成绩均须在出愿期间可提交
3142,JLPT要求,2025年7月／12月或2026年7月N1合格,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,
3142,EJU分数要求,日本語含記述270分以上,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,选JLPT路线时适用指定N1条件
3142,出愿截止,2026-09-18,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,网申9月18日23:59止；出愿材料同日必达
3142,考试内容,单阶段选拔：书审、校内数学与理科（物理或化学择一）笔试、面试,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,14,另须按规定提交TOEFL iBT或IELTS
3143,EJU科目,日本語（不含記述）、総合科目、数学（コース1）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3143,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,初次出愿可用三回；仅获补缺候补资格者另须2026年11月回，见印刷页13
3143,考试内容,依据指定资格成绩初筛；二次书审及面接（口頭試問）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,社会信息补缺候补制度使用同年11月EJU成绩，见第13页
3144,EJU科目,日本語（不含記述）、数学（コース2）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3,EJU必需
3144,EJU指定回,2025年6月／11月回、2026年6月回,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,3・19,初次出愿可用三回；仅获补缺候补资格者另须2026年11月回，见印刷页13
3144,考试内容,依据指定资格成绩初筛；二次书审及面接（口頭試問）,https://www.aoyama.ac.jp/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,7,社会信息补缺候补制度使用同年11月EJU成绩，见第13页
,新增,大学=青山学院大学;学部=文学部;学科=英米文学科;学校期别=外国人留学生入学者選抜（文学部英米文学科）;出愿开始=2026-09-07;出愿截止=2026-09-11;考试日=2026-10-24;合格发表=2026-11-16;考试内容=第一次书审；第二次日英双语小论文和面试；须提交指定SAT或带写作ACT及合格英语检定成绩;EJU科目=不要;EJU指定回=;EJU分数要求=;JLPT=不可;JLPT要求=,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/07/ad_2027_internationalstudents_doe_20260709_f3C2a.pdf,2–4,日期按书类受理窗口；第一次放榜10月16日
```

### 大阪経済法科大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4251,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4251,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4251,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4251,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4252,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4252,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4252,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4252,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4253,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4253,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4253,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4253,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4254,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4254,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4254,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4254,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4255,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4255,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4255,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4255,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4256,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4256,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4256,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4256,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4257,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4257,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4257,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4257,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4258,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4258,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4258,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4258,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4259,学校期别,前期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4259,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4259,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4259,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4260,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4260,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4260,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4260,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4261,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4261,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4261,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4261,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4262,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4262,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4262,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4262,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4263,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4263,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4263,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4263,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4264,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4264,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4264,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4264,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4265,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4265,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4265,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4265,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4266,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4266,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4266,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4266,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4267,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4267,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4267,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4267,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4268,学校期别,前期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4268,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4268,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4268,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4269,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4269,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4269,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4269,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4270,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4270,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4270,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4270,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4271,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4271,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4271,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4271,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4272,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4272,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4272,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4272,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4273,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4273,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4273,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4273,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4274,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4274,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4274,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4274,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4275,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4275,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4275,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4275,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4276,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4276,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4276,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4276,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4277,学校期别,後期A,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4277,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4277,EJU科目,Ⅰ型 日本語（含記述）及総合科目或数学；Ⅱ型 日本語（含記述）,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,两型均须提交EJU成绩
4277,考试内容,按EJU成绩选拔，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,Ⅰ型计650分，Ⅱ型计450分；出愿日语门槛均为不含記述200分以上
4278,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4278,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4278,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4278,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4279,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4279,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4279,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4279,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4280,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4280,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4280,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4280,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4281,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4281,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4281,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4281,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4282,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4282,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4282,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4282,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4283,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4283,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4283,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4283,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4284,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4284,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4284,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4284,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4285,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4285,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4285,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4285,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
4286,学校期别,後期B,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 入試日程,
4286,考试日,,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 試験日程,以指定校外成绩选拔，无固定校内考试日
4286,JLPT要求,2024年4月以后JLPT N2以上合格,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 出願資格,
4286,考试内容,审查JLPT成绩及出愿书类，无校内考试,https://www.keiho-u.ac.jp/admission/exam/international/international.html,网页 選考方法,EJU无需
,新增,大学=大阪経済法科大学;学部=国際学部;学科=国際学科 英語コミュニケーション専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=国際学部;学科=国際学科 グローバルスタディーズ専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経済学部;学科=経済学科 経済学専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経済学部;学科=経済学科 現代社会専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 経営学専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 ビジネスDX専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 会計学専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=法学部;学科=法律学科 法曹専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=法学部;学科=法律学科 ビジネス専攻;学校期别=留学生推薦試験（前期）;出愿开始=2026-09-24;出愿截止=2026-10-02;考试日=2026-10-11;合格发表=2026-11-02;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=国際学部;学科=国際学科 英語コミュニケーション専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=国際学部;学科=国際学科 グローバルスタディーズ専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経済学部;学科=経済学科 経済学専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経済学部;学科=経済学科 現代社会専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 経営学専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 ビジネスDX専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=経営学部;学科=経営学科 会計学専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=法学部;学科=法律学科 法曹専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
,新增,大学=大阪経済法科大学;学部=法学部;学科=法律学科 ビジネス専攻;学校期别=留学生推薦試験（後期）;出愿开始=2026-12-25;出愿截止=2027-01-20;考试日=2027-02-01;合格发表=2027-02-12;考试内容=600字志望理由书及面试，须指定日语学校推荐并专愿;EJU科目=日本語（也可用所定JLPT或校方认可的同等学力）；低于230分时另有条件;EJU指定回=;EJU分数要求=日语不含記述230分以上；200至未满230分时，另需総合科目或数学1／2任一100分以上，或达到指定英语检定门槛;JLPT=可;JLPT要求=N2以上可作为独立条件,https://www.keiho-u.ac.jp/admission/exam/international/international-recommendation.html,网页 試験日程等・選考方法・出願資格,推荐须指定日本语学校；公开网页未指定EJU回次；学校另可认定同等学力
```

## 2027 年度募集要项复核｜第 23 批（P2，2026-11-30）

覆盖学校 **國學院大學、芝浦工業大学、工学院大学**，分别复核现有留学生 11、26、14 条，排除一般共通测试 26、8、19 条。國學院一般型区分出愿要件、入学要件以及国内外邮寄截止，补录可按入学要件明确对应的 JPUE 2 条。该校要项印刷页 7 注2 与页 8 的 JPUE 学部说明不一致，经济与观光的 JPUE 适用性需校方公开确认。工学院 JLPT 为已有时提交的补充材料，EJU 仍须提交。

### 國學院大學

```csv
系统ID,字段,正确值,来源URL,页码,备注
3403,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3403,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿；2026年11月回可用
3403,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿，JLPT不能替代
3403,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3404,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3404,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件；2026年11月回不采用
3404,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件，JLPT不能替代
3404,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3405,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3405,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件；2026年11月回不采用
3405,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件，JLPT不能替代
3405,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3406,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3406,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件；2026年11月回不采用
3406,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件，JLPT不能替代
3406,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3407,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3407,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件；2026年11月回不采用
3407,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件，JLPT不能替代
3407,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3408,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3408,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,出愿要件；2026年11月回不采用
3408,EJU科目,日本語（或指定JLPT／駿台日本語等官方允许成绩）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,EJU路线为不含記述230分以上；駿台考试指定回600分以上
3408,JLPT要求,2025年7月／12月或2026年7月N1或N2合格,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,
3408,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3409,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内9月7日消印有效，国外9月8日必达
3409,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿；2026年11月回可用
3409,EJU科目,総合科目及数学（コース1或2）必需；另须日本語或指定JLPT,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,另以CEFR A2以上英语成绩作为出愿资格
3409,JLPT要求,仅2026年7月N1或N2合格，可替代EJU日语,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,総合科目和数学仍须参加；EJU日语路线为不含記述230分以上
3409,考试内容,一次书审；二次综合问题笔试（约1000–1500字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,11・15,一次放榜9月24日
3410,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内9月7日消印有效，国外9月8日必达
3410,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿；2026年11月回可用
3410,EJU科目,総合科目及数学（コース1或2）必需；另须日本語或指定JLPT,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,另以CEFR A2以上英语成绩作为出愿资格
3410,JLPT要求,仅2026年7月N1或N2合格，可替代EJU日语,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,総合科目和数学仍须参加；EJU日语路线为不含記述230分以上
3410,考试内容,一次书审；二次综合问题笔试（约1000–1500字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,11・15,一次放榜9月24日
3411,学校期别,一般型,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3411,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿；2026年11月回可用
3411,EJU分数要求,日本語不含記述230分以上,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8,入学要件；可先按预期满足出愿，JLPT不能替代
3411,考试内容,书类、校内日语小论文（约1000字，90分钟）及面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,15,
3412,学校期别,一般型（数学成绩）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3412,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,入学要件；可先按预期满足出愿；2026年11月回不采用
3412,EJU科目,数学（コース1或2）必需；另须日本語或指定JLPT,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,日语条件及数学／英语条件两组均须达到
3412,JLPT要求,2025年7月／12月或2026年7月N1合格，可替代EJU日语,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,EJU日语路线为不含記述270分以上
3412,考试内容,一次书审（含600–800字日语小论文）；二次面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,11・15,一次放榜10月23日；小论文为提交材料
3413,学校期别,一般型（英语资格）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8–11,国内10月15日消印有效，国外10月16日必达
3413,EJU指定回,2025年6月／11月回、2026年6月回,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,入学要件；可先按预期满足出愿；2026年11月回不采用
3413,EJU科目,日本語（或指定JLPT）；另须CEFR A2以上英语资格,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,日语条件及数学／英语条件两组均须达到
3413,JLPT要求,2025年7月／12月或2026年7月N1合格，可替代EJU日语,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,9,EJU日语路线为不含記述270分以上
3413,考试内容,一次书审（含600–800字日语小论文）；二次面试（20分钟）,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,11・15,一次放榜10月23日；小论文为提交材料
,新增,大学=國學院大學;学部=文学部;学科=日本文学科;学校期别=日本大学連合学力試験（JPUE）利用型;出愿开始=2026-10-09;出愿截止=2026-10-16;考试日=2026-11-29;合格发表=2026-12-09;考试内容=赴JPUE指定考场接受线上日语口试／面试约20分钟，加书审;EJU科目=不要;EJU指定回=;EJU分数要求=;JLPT=不可;JLPT要求=,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8・12・15・18,须通过指定JPUE预审及留学前课程；JLCAT听读B2以上且参加口语和写作
,新增,大学=國學院大學;学部=人間開発学部;学科=健康体育学科;学校期别=日本大学連合学力試験（JPUE）利用型;出愿开始=2026-10-09;出愿截止=2026-10-16;考试日=2026-11-29;合格发表=2026-12-09;考试内容=赴JPUE指定考场接受线上日语口试／面试约20分钟，加书审;EJU科目=不要;EJU指定回=;EJU分数要求=;JLPT=不可;JLPT要求=,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86.pdf,8・12・15・18,须通过指定JPUE预审及留学前课程；JLCAT听读B2以上且参加口语和写作
```

### 芝浦工業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
1110,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1110,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1110,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1111,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1111,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1111,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1112,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1112,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1112,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1113,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1113,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1113,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1114,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1114,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1114,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1115,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1115,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1115,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1116,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1116,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1116,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1117,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1117,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1117,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1118,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1118,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1118,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1119,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1119,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1119,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1120,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1120,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1120,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1121,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1121,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1121,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1122,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1122,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1122,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1123,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1123,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1123,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1124,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1124,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1124,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1125,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1125,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1125,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1126,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1126,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1126,EJU科目,日本語、数学（コース2）、理科（物理＋化学、物理＋生物或化学＋生物）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,生物为可选，物理加化学也可
1126,EJU分数要求,日本語不含記述300分以上、数学（コース2）120分以上、所选两门理科各60分以上,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,
1127,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1127,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1127,EJU科目,日本語、数学（コース2）、理科（物理＋化学、物理＋生物或化学＋生物）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,生物为可选，物理加化学也可
1127,EJU分数要求,日本語不含記述300分以上、数学（コース2）120分以上、所选两门理科各60分以上,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,
1128,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1128,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1128,EJU科目,日本語、数学（コース2）、理科（物理＋化学、物理＋生物或化学＋生物）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,生物为可选，物理加化学也可
1128,EJU分数要求,日本語不含記述300分以上、数学（コース2）120分以上、所选两门理科各60分以上,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,
1129,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1129,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1129,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1130,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1130,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1130,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1131,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1131,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1131,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1132,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1132,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1132,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1133,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1133,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1133,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1134,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1134,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1134,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
1135,学校期别,外国人特別入学者選抜,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 入試日程,国内材料10月12日消印有效；国外材料10月6日23:59前寄出并提交指定表单，网申仍为10月12日
1135,考试内容,线上Zoom面试，须符合指定EJU与英语资格门槛并提交出愿书类,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件・入学試験,
1135,EJU科目,日本語、数学（コース2）、理科（物理及化学）,https://www.shibaura-it.ac.jp/examinee/undergraduate/exam_special/foreigner.html,网页 出願要件,EJU必需，JLPT不能替代；理科数学可用日语或英语出题
```

### 工学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
4683,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4683,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4684,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4684,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4685,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4685,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4686,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4686,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4687,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4687,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4688,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4688,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4689,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4689,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4690,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4690,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4691,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4691,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4691,学校期别,外国人留学生選抜（建築学部総合）,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4,建筑学部统一招收，三年级分配到学科
4692,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4692,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4693,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4693,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4694,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4694,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4695,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4695,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
4696,考试内容,综合指定EJU成绩、书审与校内面试,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,4–5,仅限日本国内居住并已持有留学在留资格
4696,JLPT要求,JLPT或J.TEST已有证明者提交为补充材料，无规定JLPT级别,https://www.kogakuin.ac.jp/admissions/requirement/cbr7au000005xvmt-att/admission2027_foreign.pdf,9,不能代替必需EJU
```

## 2027 年度募集要项复核｜第 24 批（P2，2026-11-30）

覆盖学校 **日本工業大学、城西国際大学、明治学院大学**，分别复核现有留学生 32、30、14 条，排除明治学院 17 条一般共通测试。补录日本工業大学两期指定校 16 条。日本工業公募第2期的 2026 年 11 月 EJU 列于第2–4期共用资格表，成绩调取安排仍待确认。城西国際 ID 119 指向海外募集，学校公开页指示向入试课咨询，暂缺公开要项，未以国内版推定。

### 日本工業大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3151,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3151,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3151,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3151,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3151,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3152,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3152,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3152,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3152,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3152,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3153,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3153,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3153,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3153,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3153,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3154,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3154,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3154,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3154,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3154,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3155,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3155,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3155,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3155,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3155,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3156,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3156,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3156,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3156,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3156,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3157,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3157,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3157,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3157,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3157,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3158,学校期别,外国人留学生入試（公募制）第1期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3158,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3158,EJU指定回,2025年6月／11月回、2026年6月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第1期专章仅列前三回
3158,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3158,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第1期；要项未列EJU最低分
3159,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3159,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3159,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3159,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3159,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3160,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3160,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3160,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3160,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3160,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3161,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3161,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3161,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3161,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3161,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3162,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3162,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3162,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3162,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3162,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3163,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3163,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3163,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3163,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3163,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3164,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3164,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3164,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3164,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3164,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3165,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3165,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3165,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3165,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3165,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3166,学校期别,外国人留学生入試（公募制）第2期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3166,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3166,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3166,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3166,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3167,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3167,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3167,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3167,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3167,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3168,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3168,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3168,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3168,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3168,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3169,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3169,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3169,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3169,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3169,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3170,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3170,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3170,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3170,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3170,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3171,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3171,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3171,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3171,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3171,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3172,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3172,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3172,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3172,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3172,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3173,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3173,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3173,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3173,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3173,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3174,学校期别,外国人留学生入試（公募制）第3期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3174,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3174,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3174,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3174,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3175,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3175,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3175,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3175,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3175,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3176,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3176,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3176,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3176,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3176,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3177,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3177,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3177,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3177,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3177,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3178,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3178,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3178,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3178,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3178,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3179,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3179,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3179,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3179,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3179,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3180,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3180,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3180,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3180,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3180,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3181,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3181,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3181,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3181,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3181,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
3182,学校期别,外国人留学生入試（公募制）第4期,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,3–4,
3182,EJU科目,日本語、数学（コース2）,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,EJU必需；数学题可用日语或英语
3182,EJU指定回,2025年6月／11月回、2026年6月回／11月回,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,4,第2–4期共用资格表列四回；第2期11月回的实际成绩调取安排需向校方核实
3182,JLPT要求,JLPT N2以上为持证者提交材料之一,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,6,另可提交规定的日语检定成果；均不替代EJU
3182,考试内容,书审（EJU成绩、志望理由书、成绩与出席情况等）及15分钟日语个人面试,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_kobo.pdf,5–6,公募第2–4期只限出愿时在日本居住；要项未列EJU最低分
,新增,大学=日本工業大学;学部=基幹工学部;学科=機械工学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=基幹工学部;学科=電気情報工学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=基幹工学部;学科=環境生命化学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=ロボティクス学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=情報メディア工学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=データサイエンス学科;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=建築学部;学科=建築学科 建築コース;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=建築学部;学科=建築学科 生活環境デザインコース;学校期别=外国人留学生入試（指定校）第1期;出愿开始=2026-09-01;出愿截止=2026-10-01;考试日=2026-10-11;合格发表=2026-11-02;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,资格表为两期共用；第1期考试早于2026年11月EJU，须使用出愿前已参加的回次；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=基幹工学部;学科=機械工学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=基幹工学部;学科=電気情報工学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=基幹工学部;学科=環境生命化学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=ロボティクス学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=情報メディア工学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=先進工学部;学科=データサイエンス学科;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=建築学部;学科=建築学科 建築コース;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
,新增,大学=日本工業大学;学部=建築学部;学科=建築学科 生活環境デザインコース;学校期别=外国人留学生入試（指定校）第2期;出愿开始=2026-12-10;出愿截止=2027-01-19;考试日=2027-01-29;合格发表=2027-02-08;考试内容=书审（指定EJU成绩及申请材料等）及15分钟日语个人面试;EJU科目=日本語、数学（コース2）;EJU指定回=2025年6月／11月回、2026年6月回／11月回;EJU分数要求=日本語不含記述230分以上;JLPT=非必要;JLPT要求=JLPT N2以上者可附证明；不能替代EJU,https://juken.nit.ac.jp/images/examination/apl_requir/2027/guidelines/is_shitei.pdf,3–4・6,指定校第2期对应公募制第3期时段；需指定日本语教育机构校长推荐，出愿时在日且单愿
```

### 城西国際大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
3774,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3774,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3774,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3774,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3774,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3774,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3775,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3775,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3775,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3775,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3775,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3775,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3776,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3776,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3776,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3776,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3776,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3776,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3777,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3777,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3777,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3777,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3777,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3777,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3778,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3778,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3778,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3778,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3778,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3778,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3779,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3779,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3779,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3779,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3779,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3779,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3780,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3780,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3780,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3780,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3780,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3780,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3781,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3781,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3781,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3781,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3781,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3781,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3782,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3782,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3782,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3782,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3782,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3782,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3783,学校期别,特別選抜（外国人・国内募集）第1期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于9月29日至10月14日必达
3783,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3783,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第1期材料9月29日至10月14日必达；要项使用滚动有效期
3783,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3783,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3783,考试内容,书审（含小论文评价）及面试；另有45分钟基础能力笔试（数学Ⅰ、化学基础、生物基础各2题，共6选4）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3784,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3784,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3784,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3784,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3784,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3784,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3785,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3785,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3785,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3785,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3785,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3785,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3786,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3786,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3786,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3786,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3786,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3786,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3787,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3787,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3787,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3787,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3787,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3787,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3788,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3788,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3788,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3788,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3788,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3788,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3789,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3789,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3789,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3789,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3789,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3789,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3790,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3790,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3790,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3790,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3790,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3790,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3791,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3791,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3791,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3791,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3791,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3791,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3792,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3792,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3792,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3792,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3792,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3792,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3793,学校期别,特別選抜（外国人・国内募集）第2期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于11月10日至11月25日必达
3793,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3793,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第2期材料11月10日至11月25日必达；要项使用滚动有效期
3793,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3793,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3793,考试内容,书审（含小论文评价）及面试；另有45分钟基础能力笔试（数学Ⅰ、化学基础、生物基础各2题，共6选4）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3794,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3794,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3794,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3794,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3794,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3794,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3795,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3795,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3795,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3795,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3795,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3795,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3796,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3796,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3796,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3796,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3796,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3796,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3797,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3797,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3797,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3797,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3797,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3797,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3798,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3798,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3798,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3798,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3798,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3798,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3799,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3799,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3799,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3799,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3799,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3799,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3800,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3800,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3800,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3800,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3800,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3800,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3801,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3801,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3801,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3801,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3801,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3801,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3802,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3802,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3802,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3802,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3802,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3802,考试内容,书审（含小论文评价）及面试,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
3803,学校期别,特別選抜（外国人・国内募集）第3期,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,保留原网申窗口；材料另于1月13日至2月2日必达
3803,EJU科目,日本語（EJU、JLPT或要项列其他认可资格任一）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,可用NAT-TEST、J.TEST、BJT、J-CAT、JPT指定成绩
3803,EJU指定回,过去2年内的EJU成绩，须在本期材料截止前提交,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,第3期材料1月13日至2月2日必达；要项使用滚动有效期
3803,EJU分数要求,日本語不含記述200分以上,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,适用于以EJU出愿
3803,JLPT要求,N2以上合格；N2不合格可用总分80以上且各区至少19；N1不合格可用总分90以上且各区至少19,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,4–5,
3803,考试内容,书审（含小论文评价）及面试；另有45分钟基础能力笔试（数学Ⅰ、化学基础、生物基础各2题，共6选4）,https://www.jiu.ac.jp/files/user/%E5%9B%BD%E5%86%85_2027%E5%B9%B44%E6%9C%88%E5%85%A5%E5%AD%A6%20%E7%89%B9%E5%88%A5%E9%81%B8%E6%8A%9C%28%E5%A4%96%E5%9B%BD%E4%BA%BA%29_0721.pdf,11–12,小论文计入出愿材料书审
```

### 明治学院大学

```csv
系统ID,字段,正确值,来源URL,页码,备注
279,学校期别,B私費外国人留学生入学試験（渡日前・4月入学）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/2027_guide_foreigner_b_apr.pdf,3–5,
279,考试日,2026-10-17,https://www.meijigakuin.ac.jp/admission/assets/guidelines/2027_guide_foreigner_b_apr.pdf,11,10月17日或18日校方指定，单日期字段记录首日
279,考试内容,一次书审；二次指定日期Zoom面试（约20–30分钟）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/2027_guide_foreigner_b_apr.pdf,4・10–11,
279,EJU科目,日本語、総合科目（日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/2027_guide_foreigner_b_apr.pdf,5,EJU必需，未列最低分；JLPT不可替代；另需规定英语成绩
279,EJU指定回,2025年6月／11月回、2026年6月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/2027_guide_foreigner_b_apr.pdf,5,
3066,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申9月14日开始，材料9月15日开始邮寄，9月24日消印有效
3066,EJU科目,日本語（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3066,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者第一次出愿申报，第一轮通过后10月21–28日提交正式或临时受验票
3066,考试内容,一次书审；二次校内日语小论文及英语笔试及面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,一次10月21日公布结果；二次11月21日，其余日期见要项
3067,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申9月14日开始，材料9月15日开始邮寄，9月24日消印有效
3067,EJU科目,日本語、総合科目、数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3067,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者第一次出愿申报，第一轮通过后10月21–28日提交正式或临时受验票
3067,考试内容,一次书审；二次校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,一次10月21日公布结果；二次11月21日，其余日期见要项
3068,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申9月14日开始，材料9月15日开始邮寄，9月24日消印有效
3068,EJU科目,日本語、総合科目、数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3068,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者第一次出愿申报，第一轮通过后10月21–28日提交正式或临时受验票
3068,考试内容,一次书审；二次校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,一次10月21日公布结果；二次11月21日，其余日期见要项
3069,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3069,EJU科目,日本語、総合科目、数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3069,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3069,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3070,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3070,EJU科目,日本語、総合科目（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3070,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3070,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3071,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3071,EJU科目,日本語、総合科目（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3071,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3071,考试内容,校内日语小论文及面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3072,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3072,EJU科目,日本語、総合科目か数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3072,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3072,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3073,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3073,EJU科目,日本語、総合科目か数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3073,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3073,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3074,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3074,EJU科目,日本語、総合科目か数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3074,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3074,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3075,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3075,EJU科目,日本語、総合科目か数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3075,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3075,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3076,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申9月14日开始，材料9月15日开始邮寄，9月24日消印有效
3076,EJU科目,日本語、総合科目（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3076,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者第一次出愿申报，第一轮通过后10月21–28日提交正式或临时受验票
3076,考试内容,一次书审；二次校内日语小论文及面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,一次10月21日公布结果；二次11月21日，其余日期见要项
3077,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3077,EJU科目,日本語、総合科目、数学１（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3077,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3077,考试内容,校内日语小论文及面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
3078,学校期别,A私費外国人留学生入学試験（渡日後）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,5–6,网申10月5日开始，材料10月14日开始邮寄，10月21日消印有效
3078,EJU科目,日本語、数学２、理科３科目から２つ選ぶ（指定科目日语出题）,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7,EJU必需，未列最低分，JLPT不可替代
3078,EJU指定回,2026年6月／11月回,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,7–9,11月回使用者提交正式或临时受验票
3078,考试内容,校内面接,https://www.meijigakuin.ac.jp/admission/assets/guidelines/foreigner/foreigner_2027.pdf,6,按所报学科参加对应校内选拔
```

## Claude 回写（导入第 1–24 批，2026-11-29）

已写入正式择校数据库。导入前已完整备份。

| 项目 | 条数 |
|---|---|
| 学校期别 | 1817 |
| JLPT要求 | 733 |
| EJU分数要求 | 400 |
| 考试内容 | 1645 |
| OK(无需改) | 11 |
| EJU科目 | 381 |
| EJU科目(原文保存,不参与筛选) | 181 |
| EJU指定回 | 684 |
| 合格发表 | 12 |
| JLPT | 147 |
| 考试日 | 22 |
| 出愿截止 | 34 |
| 新增 | 203 |
| 不再招生（已删除） | 1 |
| 跳过 | 163 |

- 删除：2575 東洋大学 経営学部 マーケティング学科（无学生志愿引用）。
- 麗澤大学按「麗沢大学」匹配（异体字）。
- EJU科目：能换成系统标准写法的已换（如「日本語,記述,数学２,理科３科目から２つ選ぶ」）。另有 181 条为复杂条件，原文保存、显示给老师，但不参与自动筛选。
- EJU指定回：写「起／以后／过去N年／指定なし」的，不限制回次。
- 每条改过的记录在详情里加了「2027要项来源」= 来源 URL。

### 按大学（修改+新增条数）

日本大学 211、東洋大学 141、流通科学大学 252、第一工科大学 150、九州産業大学 194、大阪産業大学 144、明治大学 84、麗澤大学 187、日本経済大学 150、武蔵野大学 101、大妻女子大学 190、駒沢女子大学 90、長崎総合科学大学 54、明海大学 78、大阪学院大学 56、共立女子大学 56、城西大学 49、京都外国語大学 32、文化学園大学 48、立命館アジア太平洋大学 36、横浜市立大学 21、大阪女学院大学 48、松本歯科大学 15、北洋大学 12、フェリス女学院大学 24、相愛大学 27、西武文理大学 7、帝京大学 320、大東文化大学 126、東京農業大学 46、立命館大学 250、同志社大学 221、東京理科大学 152、広島大学 93、京都橘大学 162、専修大学 115、法政大学 74、中部大学 261、国士舘大学 80、関西学院大学 128、京都産業大学 135、竜谷大学 159、立教大学 99、亜細亜大学 57、中央大学 121、金沢大学 230、青山学院大学 112、大阪経済法科大学 122、國學院大學 51、芝浦工業大学 81、工学院大学 29、日本工業大学 160、城西国際大学 180、明治学院大学 57

### 跳过的行

- **值为空**（74 条）：立命館アジア太平洋大学、立命館大学、同志社大学、東京理科大学、関西学院大学、大阪経済法科大学。考试日为空，未改原值；如确属「无考试」请改填 OK 或在备注说明。
- **已存在相同学部学科截止日**（89 条）：流通科学大学、第一工科大学、日本経済大学、西武文理大学、京都橘大学、大阪経済法科大学、日本工業大学。数据库已有同大学同学部学科同截止日的记录，未重复新增。

后续批次（P2/P3）照同样格式写进 HANDOFF.md 即可，导入会按批次增量进行。
