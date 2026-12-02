# 学信网认证补核结果（2027年度）

委托：`req-20261202-2045-cssd-missing`。按输入清单原顺序交付768个不同系统ID、46所大学，每个ID恰好一行；只交付CSSD认证证据，未修改数据库或其他字段。

## 核对口径

- 每行按大学、选拔方式和适用材料章节核对。留学生选拔、共通测试、海外方式分别判断，不沿用跨方式结论。
- 「不要」严格按委托定义表示“本次核对的2027适用要项未要求学信网认证”，并非校方明文承诺永远不要求，也不等于无须毕业证、翻译、公证或资格审查。个人学历情形触发的补件仍须遵守。
- 公开完整要项可取得时检索整份文件，并核对出愿材料/外国学历条款。扫描件使用日文文字识别，关键材料页另看图像；未能取得适用海外材料的记录留空标人工，不用“未搜到”推定“不要”。
- 页码默认是PDF文件从封面起第1页；电子书另写印刷页/画面号。共用要项批量判断后逐ID展开，不对不同路径机械复制。
- 只用大学发布的资料。大学官网下载页明确链接的招生服务托管PDF/电子书仍是大学原件，未引用中介编辑内容。例如[工学院下载页](https://www.kogakuin.ac.jp/admissions/requirement/application.html)、[东京工科下载页](https://www.teu.ac.jp/admission/apply/guidelines.html)、[立教一般选拔页](https://www.rikkyo.ac.jp/admissions/undergraduate/generalguideline/)、[法政发布页](https://nyushi.hosei.ac.jp/news/article/20271109_01/)及[驹泽共通测试页](https://think.komazawa-u.ac.jp/admission/list/center/)。

## 交付统计

- 高级中学出身者必须：3条。
- 不要：640条。
- 人工待确认：94条。
- 可提交：12条。
- 必要：19条。

可判定的行仍须保留备注中的中国学历适用条件和提交形式。以下94条正确值留空并标人工：龙谷35、日本经济54、城西国际2、大阪观光3。禁止把这些空值自动改为“不要”，也不要计作已完成筛选值补全。

## 人工事项与已发现的输入问题

### A1：龙谷大学的适用学历条件（35条）

[2027官方原件](https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf) PDF第20–21页（印刷17–18）是学部新生材料章节，不能只看大学院部分。原文限定为「中国の大学または大学院を卒業（修了）した者」。中国大学/大学院已毕业者需电子注册备案表；预定毕业者需学籍在线验证，均要求有效期在考试日之后。不能据此把所有高中出身申请者设为“必要”，也不能整体设“不要”。请Claude先确认条件化字段/筛选语义，保留现值并人工映射。

### A2：城西国际大学海外募集（2条）

[2027官网发布页](https://www.jiu.ac.jp/yoko/examination02) 只公开国内外国人选拔文件，并要求海外申请者另行联系入试课。已核对原清单日程页及一般募集册；它们不能证明海外指定材料中不要求CSSD。需补适用于这两个ID的2027海外募集要项/材料清单。本次没有发送邮件。

### A3：大阪观光大学海外直接出愿（3条）

[官方说明](https://www.tourism.ac.jp/nyusi/institution/foreigner) 与[2027公开募集册](https://www.tourism.ac.jp/wp/wp-content/uploads/2026/07/boshu2027_ryugakusei-.pdf) 已读取，图片版普通留学生材料表已查看。但海外直接出愿的协定校型/一般型是否同样适用该材料表未获确认；不能以国内材料表替代海外指定材料。保留空值待取得适用文件。

### A4：日本经济大学的校区与来源交叉（54条）

输入没有校区字段。原清单42条使用的Studio托管PDF文内提及神户三宫，而12条指向神户网站的PDF正文标示福冈校区、列出6学科。两份2027原件材料表均未检出学信网要求，但在系统ID与校区确认前，不能把其中任一份绑定到相反校区记录上。故54条均留空，备注标人工。候选结论“要项未要求”不作为自动导入值；请Claude用数据库既有校区信息校对，若需东京涩谷版须另外核对，不能借同校名称套用。

### 已替换不充分的来源

原清单包含入试日程、专业科目表、学校介绍册、失效链接及单页检查表。本结果已改用相应2027完整要项或完整材料分册，包括中央一般选拔v2、国学院修订版、工学院与东京工科官网所链接的完整电子书PDF、东京理科一般选拔要项、东京农大共通测试要项、青山一般/留学生日文正式要项等。未改变清单中的其他字段。

## 数据（768行）

```csv
系统ID,字段,正确值,来源URL,页码,备注
6293,CSSD认证,高级中学出身者必须,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,PDF 15,仅中国现地正规高中毕业/预定毕业者；毕业者交CHSI中等教育学历报告，预定毕业者交可签发的会考成绩报告；国际部等无法签发的替代办法见原件，不扩展至所有国籍
6292,CSSD认证,高级中学出身者必须,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf,PDF 15,仅中国现地正规高中毕业/预定毕业者；毕业者交CHSI中等教育学历报告，预定毕业者交可签发的会考成绩报告；国际部等无法签发的替代办法见原件，不扩展至所有国籍
5783,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5784,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5791,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5792,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5789,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5790,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5785,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5786,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5780,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5781,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5782,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5787,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
5788,CSSD认证,不要,https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf,PDF 4–5,要项未要求
6162,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6161,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6160,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6164,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6158,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6159,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6166,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6165,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6172,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6171,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6173,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6169,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6167,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6168,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6170,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6163,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6127,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6137,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6147,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6157,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6183,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6126,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6136,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6146,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6156,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6182,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6123,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6133,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6143,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6153,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6179,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6122,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6132,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6142,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6152,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6178,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6120,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6130,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6140,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6150,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6176,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6121,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6131,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6141,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6151,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6177,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6124,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6134,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6144,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6154,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6180,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6125,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6135,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6145,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6155,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6181,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6119,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6129,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6139,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6149,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6175,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
6118,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6128,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf,PDF 13–15,要项未要求
6138,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6148,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf,PDF 12–14,要项未要求
6174,CSSD认证,不要,https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf,PDF 11–12,要项未要求
5886,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5887,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5888,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5889,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5890,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5891,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5883,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5884,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
5885,CSSD认证,不要,https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf,PDF 14,要项未要求
6039,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6040,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6055,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6056,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6029,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6037,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6045,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6053,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
156,CSSD认证,不要,https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf,PDF 14–16,要项未要求
6028,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6036,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6044,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6052,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6030,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6038,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6046,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6054,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6027,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6035,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6043,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6051,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6033,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6034,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6049,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6050,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6026,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6032,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6042,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6048,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6025,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6031,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6041,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6047,CSSD认证,不要,https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf,PDF 20–21,要项未要求
6333,CSSD认证,不要,https://www.shinshu-u.ac.jp/ad_portal/selection/uploads/R9boshuuyoukou_shihi.pdf,PDF 15–17,要项未要求
6331,CSSD认证,不要,https://www.shinshu-u.ac.jp/ad_portal/selection/uploads/R9boshuuyoukou_shihi.pdf,PDF 15–17,要项未要求
6332,CSSD认证,不要,https://www.shinshu-u.ac.jp/ad_portal/selection/uploads/R9boshuuyoukou_shihi.pdf,PDF 15–17,要项未要求
6241,CSSD认证,不要,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,PDF 5–7,要项未要求
6242,CSSD认证,不要,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,PDF 5–7,要项未要求
6243,CSSD认证,不要,https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf,PDF 5–7,要项未要求
6330,CSSD认证,不要,https://www.wayo.ac.jp/application/files/9717/8288/7888/2027_ryugakusei_all.pdf,PDF 7,要项未要求
5669,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5682,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5659,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5660,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5672,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5673,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5661,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5662,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5674,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5675,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5667,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5680,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5666,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5679,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5668,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5681,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5664,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5677,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5665,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5678,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5663,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5676,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5670,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5671,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5683,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
5684,CSSD认证,不要,https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf,PDF 13–17,要项未要求
6310,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86-3.pdf,PDF 19,要项未要求
5643,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5656,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5642,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5655,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5644,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5657,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5634,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5637,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5636,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5635,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5633,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
6309,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86-3.pdf,PDF 19,要项未要求
5639,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5638,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5640,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5653,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5641,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5654,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
5645,CSSD认证,不要,https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf,PDF 10,要项未要求
119,CSSD认证,,https://www.jiu.ac.jp/yoko/examination02,募集要项发布页,人工：官网仅公开国内外国人选拔要项，海外募集要求联系入试课；缺少适用的2027海外材料清单，不能套用国内版或仅凭日程页判为不要；见人工事项A2
6338,CSSD认证,,https://www.jiu.ac.jp/yoko/examination02,募集要项发布页,人工：官网仅公开国内外国人选拔要项，海外募集要求联系入试课；缺少适用的2027海外材料清单，不能套用国内版或仅凭日程页判为不要；见人工事项A2
5726,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5749,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5774,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5727,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5728,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5750,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5751,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5775,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5776,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5729,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5730,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5752,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5753,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5777,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5778,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5723,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5746,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5771,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5724,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5747,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5772,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
6252,CSSD认证,可提交,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,PDF 11,CHSI学历/学籍认证报告可替代毕业证明，CHSI成绩认证可替代成绩证明；属允许替代材料，不是统一强制认证
6254,CSSD认证,可提交,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,PDF 11,CHSI学历/学籍认证报告可替代毕业证明，CHSI成绩认证可替代成绩证明；属允许替代材料，不是统一强制认证
6253,CSSD认证,可提交,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,PDF 11,CHSI学历/学籍认证报告可替代毕业证明，CHSI成绩认证可替代成绩证明；属允许替代材料，不是统一强制认证
6255,CSSD认证,可提交,https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf,PDF 11,CHSI学历/学籍认证报告可替代毕业证明，CHSI成绩认证可替代成绩证明；属允许替代材料，不是统一强制认证
5717,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5718,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5740,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5741,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5764,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5765,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5720,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5743,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5767,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5768,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5719,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5742,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5766,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5710,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5733,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5755,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5756,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5757,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5713,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5736,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5760,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5714,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5737,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5761,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5712,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5735,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5759,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5709,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5732,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5754,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5711,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5734,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5758,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5722,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5745,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5770,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5721,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5744,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5769,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5731,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5779,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5716,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5739,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5763,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5715,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5738,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5762,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5725,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5748,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
5773,CSSD认证,不要,https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf,PDF 23–26,要项未要求
308,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6296,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6304,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6295,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
311,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6303,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6302,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6300,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6307,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6301,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6308,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6299,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6306,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6298,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6297,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
6305,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
310,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
309,CSSD认证,不要,https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf,PDF 4,要项未要求
305,CSSD认证,,https://www.tourism.ac.jp/nyusi/institution/foreigner,海外直接出愿说明页,人工：已找到2027留学生一般募集册，但其公开材料表及日程不能确认适用于海外直接出愿协定校型/一般型；需海外直接出愿的完整指定材料，不能据国内材料表判为不要；见人工事项A3
306,CSSD认证,,https://www.tourism.ac.jp/nyusi/institution/foreigner,海外直接出愿说明页,人工：已找到2027留学生一般募集册，但其公开材料表及日程不能确认适用于海外直接出愿协定校型/一般型；需海外直接出愿的完整指定材料，不能据国内材料表判为不要；见人工事项A3
307,CSSD认证,,https://www.tourism.ac.jp/nyusi/institution/foreigner,海外直接出愿说明页,人工：已找到2027留学生一般募集册，但其公开材料表及日程不能确认适用于海外直接出愿协定校型/一般型；需海外直接出愿的完整指定材料，不能据国内材料表判为不要；见人工事项A3
5610,CSSD认证,不要,https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf,PDF 17,要项未要求
5609,CSSD认证,不要,https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf,PDF 17,要项未要求
5612,CSSD认证,不要,https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf,PDF 17,要项未要求
5613,CSSD认证,不要,https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf,PDF 17,要项未要求
5611,CSSD认证,不要,https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf,PDF 17,要项未要求
5703,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5704,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5696,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5707,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5705,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5700,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5699,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5702,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5697,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5701,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5698,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5708,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5694,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5693,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5706,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
5695,CSSD认证,不要,https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf,PDF 38,要项未要求
6336,CSSD认证,不要,https://www.gifu-u.ac.jp/uploads/R9shihihonbun.pdf,PDF 15,要项未要求
6335,CSSD认证,不要,https://www.gifu-u.ac.jp/uploads/R9shihihonbun.pdf,PDF 15,要项未要求
6337,CSSD认证,不要,https://www.gifu-u.ac.jp/uploads/R9shihihonbun.pdf,PDF 15,要项未要求
6334,CSSD认证,不要,https://www.gifu-u.ac.jp/uploads/R9shihihonbun.pdf,PDF 15,要项未要求
5629,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5615,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5617,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5618,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5616,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5614,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5630,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5619,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5620,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5621,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5632,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5626,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5627,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5628,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5631,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5625,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5624,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5622,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5623,CSSD认证,必要,https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf,PDF 46,仅适用中国学校毕业/预定毕业的外国籍申请者；英文CHSI高考成绩认证或中等教育学历认证择一，由CHSI直送大学；本人转交无效，须出愿前申请；不扩展到无中国学校学历者
5797,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5802,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5798,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5803,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5796,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5801,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5795,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5800,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5804,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5805,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5806,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5794,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5799,CSSD认证,不要,https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf,PDF 61–62,要项未要求
5575,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5577,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5573,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5576,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5574,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5581,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5578,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5579,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5580,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5586,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5587,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5588,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5584,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5583,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5585,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5582,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
5572,CSSD认证,不要,https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf,PDF 6–7,要项未要求
6325,CSSD认证,不要,https://p1.ssl-dl.jp/dl/85881-154a3e24999f8b4addb7ac3130d572ee,PDF 10–11,要项未要求
5909,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5910,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5911,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5912,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5929,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5900,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5901,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5906,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5894,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5893,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5895,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5904,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5903,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5897,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5902,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5899,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5905,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5898,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5896,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5932,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5933,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5892,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5923,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5921,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5913,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5919,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5914,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5926,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5915,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5922,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5920,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5925,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5918,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5917,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5924,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5916,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5927,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5928,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5907,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5908,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5934,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5930,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
5931,CSSD认证,不要,https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf,PDF 11,要项未要求
6222,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6223,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6220,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6221,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6224,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6225,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6208,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6210,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6212,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6214,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6216,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6218,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6209,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6211,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6213,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6215,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6217,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6219,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6196,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6198,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6200,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6202,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6204,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6206,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6226,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6228,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6230,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6232,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6234,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6236,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6197,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6199,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6201,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6203,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6205,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6207,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6227,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6229,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6231,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6233,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6235,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6237,CSSD认证,,https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6184,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6186,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6188,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6190,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6192,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6194,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6185,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6187,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6189,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6191,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6193,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
6195,CSSD认证,,https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf,PDF 12–14,人工：原清单来源与PDF文内校区交叉且未单列校区；福冈/神户两份2027材料表均未要求CSSD，但需先核对系统ID所属校区才能绑定适用要项，暂不覆盖筛选字段；见人工事项A4
5964,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5967,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5966,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5960,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5961,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5962,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5959,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5963,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5965,CSSD认证,不要,https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf,PDF 36,要项未要求
5977,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5978,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5979,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5980,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5969,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5970,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5968,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5981,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5976,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5974,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5975,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5984,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5972,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5973,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5971,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5983,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
5982,CSSD认证,不要,https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html,电子书印刷页37（另核36–40）,要项未要求
6321,CSSD认证,不要,https://www.sapporo-u.ac.jp/news/img/2027_guideline_InternationalStudents_2.pdf,PDF 21–22,要项未要求
6322,CSSD认证,不要,https://www.sapporo-u.ac.jp/news/img/2027_guideline_InternationalStudents_2.pdf,PDF 21–22,要项未要求
6323,CSSD认证,不要,https://www.sapporo-u.ac.jp/news/img/2027_guideline_InternationalStudents_2.pdf,PDF 21–22,要项未要求
6059,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6064,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6076,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6067,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6069,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6073,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6061,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6066,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6075,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6057,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6062,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6071,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6060,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6065,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6074,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6068,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6070,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6077,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6058,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6063,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
6072,CSSD认证,不要,https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf,PDF 36–39,要项未要求
5990,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5989,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5988,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5986,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5985,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5991,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5987,CSSD认证,不要,https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf,PDF 21,要项未要求
5815,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5838,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5861,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5816,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5839,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5862,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5817,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5840,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5863,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5818,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5841,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5864,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5832,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5855,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5877,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5830,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5853,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5875,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5833,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5856,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5878,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5831,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5854,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5876,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5829,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5852,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5874,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5826,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5849,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5871,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5827,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5850,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5872,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5828,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5851,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5873,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5819,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5842,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5865,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5821,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5844,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5867,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5820,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5843,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5822,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5845,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5866,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5824,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5847,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5869,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5825,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5848,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5870,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5823,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5846,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5868,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5834,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5857,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5879,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5835,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5858,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5880,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5837,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5860,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5882,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5836,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5859,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5881,CSSD认证,不要,https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf,PDF 16–17,要项未要求
5809,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5813,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5808,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5812,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5810,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5814,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5807,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
5811,CSSD认证,可提交,https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf,PDF 28,中国高中毕业者可提交CHSI中等教育学历认证英文版作为出愿资格证明的替代材料；原文为许可，不是额外强制材料
6110,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6109,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6111,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6112,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6113,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6115,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6114,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6108,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf,PDF 17,要项未要求
6117,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6116,CSSD认证,不要,https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf,PDF 11,要项未要求
6238,CSSD认证,不要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,PDF 10–13,要项未要求
6239,CSSD认证,不要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,PDF 10–13,要项未要求
6240,CSSD认证,不要,https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf,PDF 10–13,要项未要求
5995,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6002,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5994,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6001,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5993,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6000,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5998,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6005,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5997,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6004,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5996,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
6003,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5992,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5999,CSSD认证,不要,https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf,分册出愿书类PDF 1；资格另见03_2027.pdf,要项未要求
5948,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5951,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5947,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5953,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5952,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5941,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5938,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5942,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5943,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5939,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5940,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5937,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5936,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5935,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5949,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5957,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5958,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5950,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5945,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5944,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5946,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5954,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5956,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5955,CSSD认证,不要,https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf,PDF 36,要项未要求
5793,CSSD认证,不要,https://www.tsuda.ac.jp/admissions/ug-general/cipsia0000005pgh-att/application2027.pdf,PDF 24,要项未要求
6326,CSSD认证,不要,https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf,PDF 3,要项未要求
6090,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6103,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6104,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6088,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6089,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6098,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6102,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6095,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6099,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6097,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6101,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6096,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6100,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6093,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6094,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6107,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6091,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6092,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6105,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6106,CSSD认证,不要,https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf,PDF 11–12,要项未要求
6244,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6246,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6245,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6247,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6248,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6249,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6250,CSSD认证,不要,https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf,PDF 75–86（按学部）,要项未要求
6021,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6024,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6014,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6013,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6006,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6011,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6007,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6010,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6009,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6008,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6012,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6019,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6291,CSSD认证,高级中学出身者必须,https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G055_guideline/pdf/G055_27guideline.pdf,PDF 13,仅中国现地正规高中毕业/预定毕业者；CHSI认证PDF须认证机构直送大学；特殊教育制度无法认证、发行未赶上等例外依原件另行核对
6017,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6022,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6023,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6018,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6015,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6016,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6020,CSSD认证,不要,https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf,PDF 10,要项未要求
6274,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6273,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6267,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6282,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6280,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6281,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6272,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6257,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6256,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6258,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6259,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6260,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6265,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6263,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6264,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6261,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6262,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6266,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6271,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6286,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6283,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6285,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6284,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6279,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6277,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6276,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6275,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6278,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6270,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6269,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6268,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6287,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6288,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6289,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6290,CSSD认证,,https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf,PDF 20–21,人工：学部入试对中国大学/大学院毕业、预定毕业者要求学信网学历/学籍验证，但非所有高中出身者均须认证；现有四值不能无损表达适用学历条件，暂不设统一必要/不要；见人工事项A1
6327,CSSD认证,不要,https://www.hagoromo.ac.jp/system/wp-content/uploads/2026/09/bosyuyoko2027_ryugakusei.pdf,PDF 4–5,要项未要求
6328,CSSD认证,不要,https://www.hagoromo.ac.jp/system/wp-content/uploads/2026/09/bosyuyoko2027_ryugakusei.pdf,PDF 4–5,要项未要求
6329,CSSD认证,不要,https://www.hagoromo.ac.jp/system/wp-content/uploads/2026/09/bosyuyoko2027_ryugakusei.pdf,PDF 4–5,要项未要求
5685,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5689,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5688,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5692,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5686,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5690,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5687,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
5691,CSSD认证,不要,https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php,PDF 29,要项未要求
6251,CSSD认证,不要,https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf,PDF 9,要项未要求
6324,CSSD认证,不要,https://files.microcms-assets.io/assets/76cac1d7ce9f4ad08d453f8f074f8419/dbe5556329784b19bb9c21128d18e460/2027_foreigner_yoko.pdf,PDF 12,要项未要求
5601,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5597,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5600,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5594,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5590,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5592,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5591,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5593,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5589,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
6294,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf,PDF 27–29,要项未要求
5595,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5604,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5608,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5603,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5606,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5602,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5605,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5607,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5599,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5596,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
5598,CSSD认证,不要,https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf,PDF 8,要项未要求
6083,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6078,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6084,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6079,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6081,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6086,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6087,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6080,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6085,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6082,CSSD认证,不要,https://komazawa-u.backshelf.jp/bookview/?filseq=4976,电子书印刷页23–24（画面25–26）,要项未要求
6320,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6311,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6317,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6316,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6314,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6315,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6312,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6319,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6313,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
6318,CSSD认证,不要,https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf,PDF 24,要项未要求
```

## 证据与范围索引

| 大学 | 方式 | 条数 | 本次结论 | 证据位置 | 官方原件 |
|---|---|---|---|---|---|
| 中央大学 | 留学生考试 | 2 | 高级中学出身者必须 | PDF 15 | [原件](https://www.chuo-u.ac.jp/common_d/connect/admission/2027/special/12_1_6.pdf) |
| 中央大学 | 共テ | 13 | 不要 | PDF 4–5 | [原件](https://www.chuo-u.ac.jp/common_d/connect/admission/2027/youkou_pdf/2027_youkou_v2.pdf) |
| 九州産業大学 | 留学生考试 | 26 | 不要 | PDF 11–12 | [原件](https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/14-1.pdf) |
| 九州産業大学 | 留学生考试 | 20 | 不要 | PDF 13–15 | [原件](https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/15-1.pdf) |
| 九州産業大学 | 海外直考 | 20 | 不要 | PDF 12–14 | [原件](https://www.kyusan-u.ac.jp/nyushi/internet-ap/pdf/2026/16-1.pdf) |
| 二松学舎大学 | 共テ | 9 | 不要 | PDF 14 | [原件](https://www.nishogakusha-u.ac.jp/admission/exam/pdf/exam_ippan.pdf) |
| 亜細亜大学 | 共テ | 32 | 不要 | PDF 20–21 | [原件](https://www.asia-u.ac.jp/news/albums/abm.php?d=2498&f=abm00012273.pdf&n=%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85_%E5%B9%B4%E6%98%8E%E5%85%A5%E8%A9%A6.pdf) |
| 亜細亜大学 | 海外直考 | 1 | 不要 | PDF 14–16 | [原件](https://www.asia-u.ac.jp/albums/abm.php?d=520&f=abm00012032.pdf) |
| 信州大学 | 留学生考试 | 3 | 不要 | PDF 15–17 | [原件](https://www.shinshu-u.ac.jp/ad_portal/selection/uploads/R9boshuuyoukou_shihi.pdf) |
| 北洋大学 | 留学生考试 | 3 | 不要 | PDF 5–7 | [原件](https://hokuyo.ac.jp/cms/wp-content/uploads/2026/08/%E7%95%99%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%852027.pdf) |
| 和洋女子大学 | 留学生考试 | 1 | 不要 | PDF 7 | [原件](https://www.wayo.ac.jp/application/files/9717/8288/7888/2027_ryugakusei_all.pdf) |
| 国士舘大学 | 共テ | 26 | 不要 | PDF 13–17 | [原件](https://www.kokushikan.ac.jp/admission/undergraduate/guidebook/docs/guidebook_R9.pdf) |
| 國學院大學 | 留学生考试 | 2 | 不要 | PDF 19 | [原件](https://img-kokugakuin.com/wp/wp-content/uploads/2026/07/6b8bc9bc0d26a477d3a9a182ffb68a86-3.pdf) |
| 國學院大學 | 共テ | 18 | 不要 | PDF 10 | [原件](https://img-kokugakuin.com/wp/wp-content/uploads/2026/09/67a457bf547f5e1375a3d79bb82c5834.pdf) |
| 城西国際大学 | 海外直考 | 2 | 人工待确认 | 募集要项发布页 | [原件](https://www.jiu.ac.jp/yoko/examination02) |
| 大東文化大学 | 共テ | 71 | 不要 | PDF 23–26 | [原件](https://assets.daito.ac.jp/articles/1099/c7d4ae0f-20c6-418f-bd56-4fff6ba21faa.pdf) |
| 大東文化大学 | 留学生考试 | 4 | 可提交 | PDF 11 | [原件](https://assets.daito.ac.jp/articles/1101/28ea54a5-c430-4d5b-9d3d-2ef77b7e8071.pdf) |
| 大阪経済法科大学 | 海外直考 | 4 | 不要 | PDF 4 | [原件](https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf) |
| 大阪経済法科大学 | 留学生考试 | 14 | 不要 | PDF 4 | [原件](https://www.keiho-u.ac.jp/admission/guidance/otsaen00000002qy-att/ryugakusei_yoko.pdf) |
| 大阪観光大学 | 海外直考 | 3 | 人工待确认 | 海外直接出愿说明页 | [原件](https://www.tourism.ac.jp/nyusi/institution/foreigner) |
| 学習院大学 | 共テ | 5 | 不要 | PDF 17 | [原件](https://www.univ.gakushuin.ac.jp/admissions/docs/general_guide.pdf) |
| 専修大学 | 共テ | 16 | 不要 | PDF 38 | [原件](https://mobile.senshu-u.ac.jp/albums/abm.php?d=7237&f=abm00080207.pdf&n=2027%28R9%29_%E5%B0%82%E4%BF%AE%E5%A4%A7%E5%AD%A6%E4%B8%80%E8%88%AC%E3%83%BB%E5%85%B1%E9%80%9A%E3%83%86%E3%82%B9%E3%83%88%E5%88%A9%E7%94%A8%E5%85%A5%E8%A9%A6%E8%A6%81%E9%A0%85.pdf) |
| 岐阜大学 | 留学生考试 | 4 | 不要 | PDF 15 | [原件](https://www.gifu-u.ac.jp/uploads/R9shihihonbun.pdf) |
| 工学院大学 | 共テ | 19 | 必要 | PDF 46 | [原件](https://secure.nanaop-web.com/kogakuin/admission2027_general/pdf/admission2027_general.pdf) |
| 帝京大学 | 共テ | 13 | 不要 | PDF 61–62 | [原件](https://www.teikyo-u.ac.jp/application/files/2417/8409/4616/02_2027.pdf) |
| 徳島文理大学 | 留学生考试 | 17 | 不要 | PDF 6–7 | [原件](https://www.bunri-u.ac.jp/_files/00062077/eju2027.pdf) |
| 愛知大学 | 留学生考试 | 1 | 不要 | PDF 10–11 | [原件](https://p1.ssl-dl.jp/dl/85881-154a3e24999f8b4addb7ac3130d572ee) |
| 日本大学 | 共テ | 43 | 不要 | PDF 11 | [原件](https://exam.nihon-u.ac.jp/export/sites/default/guidance/net-nihon-u/gid/pdf/nihon_yoko_ippan_all.pdf) |
| 日本経済大学 | 留学生考试 | 42 | 人工待确认 | PDF 12–14 | [原件](https://storage.googleapis.com/studio-design-asset-files/projects/bXqzDnj3WD/s-1x1_daebf69e-1610-4c25-ad20-c6f94817a6ca.pdf) |
| 日本経済大学 | 留学生考试 | 12 | 人工待确认 | PDF 12–14 | [原件](https://kobe.jue.ac.jp/wp-content/uploads/sites/4/2026/07/2027%E5%B9%B4%E5%BA%A6%E5%85%A5%E5%AD%A6%E8%A9%A6%E9%A8%93%E8%A6%81%E9%A0%85%E3%80%80%E7%95%99%E5%AD%A6%E7%94%9Fpdf.pdf) |
| 明治大学 | 共テ | 9 | 不要 | PDF 36 | [原件](https://www.meiji.ac.jp/exam/information/guidelines/2027-meiji_guidelines.pdf) |
| 明治学院大学 | 共テ | 17 | 不要 | 电子书印刷页37（另核36–40） | [原件](https://www.meijigakuin.ac.jp/admission/guidelines/guide_ippan/pageindices/index37.html) |
| 札幌大学 | 海外直考 | 3 | 不要 | PDF 21–22 | [原件](https://www.sapporo-u.ac.jp/news/img/2027_guideline_InternationalStudents_2.pdf) |
| 東京工科大学 | 共テ | 21 | 不要 | PDF 36–39 | [原件](https://secure.nanaop-web.com/teu/2027_ippansenbatsu/pdf/2027_ippansenbatsu.pdf) |
| 東京理科大学 | 共テ | 7 | 不要 | PDF 21 | [原件](https://www.tus.ac.jp/admissions/uploads/2026/GeneralExamGuidelines_2027.pdf) |
| 東京農業大学 | 共テ | 68 | 不要 | PDF 16–17 | [原件](https://www.nodai.ac.jp/application/files/1417/8451/0495/314k.pdf) |
| 東京電機大学 | 共テ | 8 | 可提交 | PDF 28 | [原件](https://www.dendai.ac.jp/special2027/youkou/viewerpdf/web/yoko.pdf) |
| 東洋大学 | 海外直考 | 9 | 不要 | PDF 11 | [原件](https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/requirements-online/apr/online-entry-exam_2027_apr_ja.pdf) |
| 東洋大学 | 留学生考试 | 1 | 不要 | PDF 17 | [原件](https://www.toyo.ac.jp/nyushi/content/dam/toyowebstyle/admission/admission-data/international-student/japan/international_entry-exam_2027.pdf) |
| 松本歯科大学 | 留学生考试 | 3 | 不要 | PDF 10–13 | [原件](https://www.mdu.ac.jp/faculty/docs/2027%E5%B9%B4%E5%BA%A6%20%E5%AD%A6%E7%94%9F%E5%8B%9F%E9%9B%86%E8%A6%81%E9%A0%85%EF%BC%88%E9%96%B2%E8%A6%A7%E7%94%A8%EF%BC%89.pdf) |
| 武蔵大学 | 共テ | 14 | 不要 | 分册出愿书类PDF 1；资格另见03_2027.pdf | [原件](https://www.musashi.ac.jp/legn3e00000054y1-att/04_2027.pdf) |
| 法政大学 | 共テ | 24 | 不要 | PDF 36 | [原件](https://www.guide.52school.com/export/sites/default/guidance/net-hosei/gid/pdf/hosei2027_youkou_all.pdf) |
| 津田塾大学 | 共テ | 1 | 不要 | PDF 24 | [原件](https://www.tsuda.ac.jp/admissions/ug-general/cipsia0000005pgh-att/application2027.pdf) |
| 活水女子大学 | 留学生考试 | 1 | 不要 | PDF 3 | [原件](https://www.kwassui.ac.jp/university/lib/pdf/campuslife/kokusaikouryu/2027_ryugaku_1nen_bosyu.pdf) |
| 獨協大学 | 共テ | 20 | 不要 | PDF 11–12 | [原件](https://nyushi.dokkyo.ac.jp/wp-content/uploads/2026/11/038c36786a57aec44d6fc3dd80ee90ea.pdf) |
| 相愛大学 | 留学生考试 | 7 | 不要 | PDF 75–86（按学部） | [原件](https://www.soai.ac.jp/examinee/pdf/2026/nyushi-yoko.pdf) |
| 立教大学 | 共テ | 19 | 不要 | PDF 10 | [原件](https://exam-entry-sp.52school.com/rikkyo-html/guideline/pdf/2027Rikkyo_p1-67.pdf) |
| 立教大学 | 留学生考试 | 1 | 高级中学出身者必须 | PDF 13 | [原件](https://exam-entry-sp.52school.com/rikkyo-html/admissions/undergraduate/guidelines/G055_guideline/pdf/G055_27guideline.pdf) |
| 竜谷大学 | 留学生考试 | 35 | 人工待确认 | PDF 20–21 | [原件](https://www.ryukoku.ac.jp/admission/nyushi/pdf/foreign/2027_abroad04_00.pdf) |
| 羽衣国際大学 | 留学生考试 | 3 | 不要 | PDF 4–5 | [原件](https://www.hagoromo.ac.jp/system/wp-content/uploads/2026/09/bosyuyoko2027_ryugakusei.pdf) |
| 芝浦工業大学 | 共テ | 8 | 不要 | PDF 29 | [原件](https://www.entryexam.shibaura-it.ac.jp/entrance_examination_2027/download.php) |
| 西武文理大学 | 留学生考试 | 1 | 不要 | PDF 9 | [原件](https://juken.bunri-c.ac.jp/wp-content/uploads/2026/07/service_youkou_ryugaku_2027_3.pdf) |
| 関西大学 | 留学生考试 | 1 | 不要 | PDF 12 | [原件](https://files.microcms-assets.io/assets/76cac1d7ce9f4ad08d453f8f074f8419/dbe5556329784b19bb9c21128d18e460/2027_foreigner_yoko.pdf) |
| 青山学院大学 | 共テ | 20 | 不要 | PDF 8 | [原件](https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/11/ad_2027_ippan_kyotsutest_20261111_nD71t.pdf) |
| 青山学院大学 | 留学生考试 | 1 | 不要 | PDF 27–29 | [原件](https://ac.cdn-aoyamagakuin.com/wp-content/uploads/2026/07/ad_2027_internationalstudent_20260709_e1Nf5.pdf) |
| 駒澤大学 | 共テ | 10 | 不要 | 电子书印刷页23–24（画面25–26） | [原件](https://komazawa-u.backshelf.jp/bookview/?filseq=4976) |
| 鹿児島大学 | 留学生考试 | 10 | 不要 | PDF 24 | [原件](https://www.kagoshima-u.ac.jp/exam/R09-shihi.pdf) |

## 完整性检查与交回范围

- 768个输入ID与768个结果ID集合完全一致，无丢行、无额外ID、无重复ID；CSV每行6列，字段恒为CSSD认证，正确值仅用委托允许的4种值或空值。
- 空值94条全部带“人工”与具体原因；未将未核实项目伪装为已完成的二元筛选。
- 本次只写此结果文件并更新委托总表；不改Claude的委托、回执、业务库、配置或其他招生字段。
- 下一步由Claude读取本结果，先处理可判定行及条件备注；人工项依上述缺件/映射问题处理，避免破坏适用人群和选拔方式。
