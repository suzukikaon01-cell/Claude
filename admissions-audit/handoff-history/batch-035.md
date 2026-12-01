## 2027 年度募集要项复核｜第 35 批（P2 补核，2026-11-30）

覆盖順天堂大学、山形大学、長崎大学三校的补核字段；此前P1名古屋商科大学官网提供的2027留学生要项为Google Drive文件，本次仍无法读取PDF正文；下関市立大学2027要项入口未提供可读取的对应正文，不推测EJU规则。仅将以下有官方证据的字段交给Claude，未核范围不标为OK。

### 順天堂大学

国際教養学部日本語・英語入試I/IIを正式PDFで照合。英語入試概要の誤記と思われる日本語条件は導入しない。医学部外国人選抜はJLPT・英語資格が必須で通常二次にEJU。2026年11月回使用は正式日程に明記。スポーツ健康科学部のPDF再取得が失敗したためID3006は未核のまま。

```csv
系统ID,字段,正确值,来源URL,页码,备注
3001,JLPT要求,N1合格、またはN2合格かつ総合得点112点以上（2026年7月までの受験）,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,"21,67",EJU日本語200点以上（記述除く）との択一；EJUは2025年11月以降の成績証明書を出願時提出
3001,考试内容,英語筆記＋日本語エッセイ＋日本語面接,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,21–23,指定英語外部試験スコアによる英語筆記免除特例あり；エッセイと面接は必要
3002,JLPT要求,N1合格、またはN2合格かつ総合得点112点以上（2026年7月までの受験）,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,"21,67",EJU日本語200点以上（記述除く）との択一；EJUは2025年11月以降の成績証明書を出願時提出
3002,考试内容,英語筆記＋日本語エッセイ＋日本語面接,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,21–23,指定英語外部試験スコアによる英語筆記免除特例あり；エッセイと面接は必要
3003,考试内容,英語エッセイ＋英語面接,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,"24–26,66",EJU・JLPT不要；英語外部試験レベルIII以上又は要項所定の英語教育歴等が出願資格。公式Web概要には日語入試の要件が混在するため正式PDFを優先
3004,考试内容,英語エッセイ＋英語面接,https://www.juntendo.ac.jp/assets/cc8adad18ff4e6a3f95d2ec9919548e9.pdf,"24–26,66",EJU・JLPT不要；英語外部試験レベルIII以上又は要項所定の英語教育歴等が出願資格。公式Web概要には日語入試の要件が混在するため正式PDFを優先
3007,学校期别,国際臨床医・研究医選抜（外国人選抜）,https://www.juntendo.ac.jp/assets/2027_Juntendo_Med_GakuseiBoshuYoukou_Kokusai.pdf,6–8,別方式の帰国生・IB等と区別
3007,考试日,2026-10-13,https://www.juntendo.ac.jp/assets/2027_Juntendo_Med_GakuseiBoshuYoukou_Kokusai.pdf,7–8,10月13日小論文・英作文、14日日本語面接；一次合格11月1日、二次合格2027年1月20日
3007,JLPT要求,N1合格、またはN2合格かつ総合得点112点以上,https://www.juntendo.ac.jp/assets/2027_Juntendo_Med_GakuseiBoshuYoukou_Kokusai.pdf,6,JLPT必須；さらに所定英語資格必須
3007,考试内容,一次：書類審査・小論文・英作文・日本語面接；二次：EJUと一次試験結果,https://www.juntendo.ac.jp/assets/2027_Juntendo_Med_GakuseiBoshuYoukou_Kokusai.pdf,"7–8,16–17",2026年6月または11月EJUを出願時に選択；特定資格による二次試験免除制度あり
```

### 山形大学

第32批既有日程修正を保持。EJU科目は各学部とも現CSVと一致。医学科・看護学科の日本語380/280点は記述を含む範囲。ネット登録と書類受付開始日は異なる（p17）；現CSVはネット登録開始を保持。

```csv
系统ID,字段,正确值,来源URL,页码,备注
3488,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 400又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3491,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 566又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3492,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 566又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3493,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 566又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3494,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 566又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3495,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 566又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
3496,考试内容,EJU及び出願書類の審査（独自試験なし）,https://www.yamagata-u.ac.jp/admission/download_file/r9_shihi_yoko.pdf,"15–17,24–26",別途TOEIC L&R 330又はTOEFL指定スコア以上；EJU2026年6月又は11月を出願時に指定するため11月回を削除しない
```

### 長崎大学

第32批已有修正保持；教育学部11月EJU有效，校内日期与原CSV不同。信息数据科学B推荐枠、C国际文凭枠的条件见p24、26，现有ID5055仅对应A；新增方式仍需核对数据库中是否已经存在。多文化社会学部只到2026年6月。

```csv
系统ID,字段,正确值,来源URL,页码,备注
5043,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,25,教育学部は2026年11月回も正式に使用可能；同一回の成績を利用
5043,考试日,2027-02-26,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,37,個人面接のみ
5044,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,25,教育学部は2026年11月回も正式に使用可能；同一回の成績を利用
5045,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,25,教育学部は2026年11月回も正式に使用可能；同一回の成績を利用
5045,考试日,2027-02-26,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,37,個人面接のみ
5046,EJU指定回,"25年6月回,25年11月回,26年6月回,26年11月回",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,25,教育学部は2026年11月回も正式に使用可能；同一回の成績を利用
5046,考试日,2027-02-26,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,37,個人面接のみ
5044,EJU科目,"文系・実技系：日本語,総合科目,数学１；理系：日本語,理科３科目から２つ選ぶ,数学２",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,25,分支条件必须成组保存，不能按单科任意组合；均日语出题
5044,考试内容,文系：国語・地理歴史・外国語から1＋面接；理系：数学・理科から1＋面接；実技系：体育実技＋面接,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"25,37",2月25日筆記又は実技；26日面接
5050,考试内容,外国語（英語）＋面接,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"25,37",医学部保健学科共通；理学療法学専攻も数学・理科の校内試験なし
5052,EJU分数要求,EJU（850点）と個別学力検査（600点）の総得点率80%以上,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,47,合否判定基準でありEJU単独の出願最低点ではない。自動EJUフィルタに使わず原文表示のみ；面接も50%以上
5055,考试内容,数学小テスト（筆記）＋面接（口述試験を含む）,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"26,37",A一般枠；高校数学、特に代数・微積分・確率統計；日英両語面接
5056,考试内容,面接（口述試験を含む）,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"24,26,37",工学部；TOEFL iBT又はTOEIC L&R受験必要、成績評価に含む
5057,考试内容,面接（口述試験を含む）,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"24,26,37",工学部；TOEFL iBT又はTOEIC L&R受験必要、成績評価に含む
5058,考试内容,面接（口述試験を含む）＋面接前の基礎的筆記試験,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"24,26,37",工学部；TOEFL iBT又はTOEIC L&R受験必要、成績評価に含む
5059,考试内容,面接（口述試験を含む）,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,"24,26,37",工学部；TOEFL iBT又はTOEIC L&R受験必要、成績評価に含む
5060,EJU科目,"文系：日本語,総合科目,数学１か数学２；理系：日本語,理科３科目から２つ選ぶ,数学１か数学２",https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,26,文理の組合せを区別；全科目日本語出題
5061,考试日,2027-01-29,https://www.nagasaki-u.ac.jp/nyugaku/admission/selection/file/R09/2027_Gaikoku-Youkou.pdf,37,水産学部面接
```


