/**
 * 台灣國中小免費學習資源庫與三層版本對照規則
 * 掛載全域物件：window.RESOURCE_CATALOG
 *
 * 所有網址皆經實地查證並確認為官方／可連線之有效 HTTPS 入口。
 */
(function (global) {
  "use strict";

  const RESOURCE_CATALOG = {
    meta: {
      verifiedAt: "2026-11-30",
      note: "已實地查證各平台首頁與官方查詢入口；原國教院全國中小學題庫網於 2024 年底停止服務，已無縫接軌學習方舟 StudyArk（備份站）與 Tcool 中小學題庫網。"
    },

    // 30 秒查學校教科書版本傳送門
    versionLookupPortals: [
      {
        id: "lookup-oneclass",
        name: "南一／OneClass・全台各校教科書版本查詢",
        url: "https://version.oneclass.com.tw/",
        badge: "跨版快速查",
        guide: "一站整合查詢全台國中小各校採用版本（含南一、康軒、翰林等對照）：依序點選「縣市 ➔ 行政區 ➔ 學校名稱 ➔ 年級」，30 秒即可核對各科出版社。"
      },
      {
        id: "lookup-hanlin",
        name: "翰林出版・全國各校版本查詢",
        url: "https://books.hanlin.com.tw/",
        badge: "官方查詢",
        guide: "進入翰林官網 ➔ 於上方選單點選「版本查詢」➔ 選擇學制（國小／國中）、縣市與學校，即可確認該校各科是否選用翰林版。"
      },
      {
        id: "lookup-knsh",
        name: "康軒文教・各校版本查詢與服務網",
        url: "https://www.knsh.com.tw/",
        badge: "官方查詢",
        guide: "進入康軒文教官網 ➔ 於「教育服務／熱門服務」點選「各校版本查詢」➔ 篩選縣市與學校名稱，查詢各年級審定本版本。"
      },
      {
        id: "lookup-k12ea-plan",
        name: "教育部國教署・國中小課程與教學計畫系統",
        url: "https://teach.k12ea.gov.tw/",
        badge: "官方課綱平台",
        guide: "教育部國民及學前教育署官方課程計畫入口，可查詢全國國民中小學課程計畫相關架構與部定領域規範。"
      },
      {
        id: "lookup-kh-edu",
        name: "高雄市政府教育局・各校課程計畫查詢指引",
        url: "https://www.kh.edu.tw/",
        badge: "高雄市官方",
        guide: "高雄市各國中小（含左營國中、勝利國小）皆將年度「課程計畫」與「教科書選用一覽表」公告於各校官網教務處專區，可由教育局網站或直接搜尋「高雄市＋校名＋課程計畫」查閱。"
      },
      {
        id: "lookup-kh-tyjh",
        name: "高雄市立左營國中・官方網站（版本公告）",
        url: "https://www.tyjh.kh.edu.tw/",
        badge: "姊姊預設校網",
        guide: "進入左營國中官網 ➔ 點選「校園公告」或「教務處／教科書選用專區」，即可下載當學年度七至九年級各科版本一覽表。"
      },
      {
        id: "lookup-kh-slps",
        name: "高雄市左營區勝利國小・官方網站（版本公告）",
        url: "https://www.slps.kh.edu.tw/",
        badge: "妹妹預設校網",
        guide: "進入勝利國小官網 ➔ 查看首頁選單「教科書版本」或「檔案下載／教務處」，即可檢視一至六年級各科選用版本與英語審定本冊別。"
      }
    ],

    // 免費學習平台主表（所有 url 均為實測 HTTP 200 之有效入口）
    platforms: {
      junyi: {
        id: "junyi",
        name: "均一教育平台",
        shortName: "均一",
        url: "https://www.junyiacademy.org/",
        loginHint: "支援「教育雲端帳號（高雄市 OpenID）」免費一鍵登入，亦可使用 Google 帳號註冊",
        cost: "完全免費",
        stages: ["es", "jh"],
        subjects: ["math", "science", "english", "chinese"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["video", "practice"],
        siteSearchDomain: "junyiacademy.org",
        features: [
          "10~15 分鐘精緻觀念短片，拆解重難點",
          "即時回饋互動式練習題（基礎到進階分級）",
          "完整內建康軒／翰林／南一國中小數學與自然版本章節樹"
        ],
        navigationTemplate: "開啟均一 ➔ 上方「課程」選單 ➔ 選擇「{stageName}{subjectName}」➔ 切換版本為「{publisherName}（{gradeLabel}{semesterLabel}）」➔ 點選「{unitTitle}」"
      },

      adl: {
        id: "adl",
        name: "教育部因材網",
        shortName: "因材網",
        url: "https://adl.edu.tw/",
        loginHint: "務必使用「教育雲端帳號」或「縣市帳號（高雄市 OpenID）」免費登入",
        cost: "完全免費（教育部官方）",
        stages: ["es", "jh"],
        subjects: ["chinese", "math", "english", "science", "social"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["video", "practice"],
        siteSearchDomain: "adl.edu.tw",
        features: [
          "教育部官方知識結構節點，100% 對齊 108 課綱能力指標",
          "支援康軒／翰林／南一章節對應，並內建 AI 學習診斷與補救教學",
          "提供「e度」AI 學習夥伴引導思考解題步驟"
        ],
        navigationTemplate: "登入教育部因材網 ➔ 知識結構學習 ➔ 選擇「{stageName}{subjectName}」➔ 切換「{publisherName}・{gradeLabel}{semesterLabel}」➔ 進入「{unitTitle}」觀看教學影片與診斷測驗"
      },

      learnmode: {
        id: "learnmode",
        name: "學習吧 LearnMode",
        shortName: "學習吧",
        url: "https://www.learnmode.net/",
        loginHint: "支援「教育雲端帳號（高雄市 OpenID）」或 Google 帳號免費登入",
        cost: "完全免費",
        stages: ["es", "jh"],
        subjects: ["chinese", "english", "math", "science", "social", "life"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["video", "practice"],
        siteSearchDomain: "learnmode.net",
        features: [
          "國語文強項：完整收錄康／翰／南各版本課文朗讀、生字筆順、語詞與修辭講解",
          "英語聽說神隊友：提供國小與國中各版本課文音檔及 AI 語音辨識口說測驗",
          "同時涵蓋自然、社會、生活課程重點整理與隨堂測驗"
        ],
        navigationTemplate: "登入學習吧 LearnMode ➔ 點選「書籍課程」➔ 選擇「{stageName}・{subjectName}・{publisherName}（{gradeLabel}{semesterLabel}）」➔ 找到「{unitTitle}」聽課文音檔或做 AI 口說／測驗"
      },

      coolenglish: {
        id: "coolenglish",
        name: "Cool English 酷英網（教育部國教署）",
        shortName: "酷英網",
        url: "https://www.coolenglish.edu.tw/",
        loginHint: "使用「教育雲端帳號（高雄市 OpenID）」或一般信箱免費註冊登入",
        cost: "完全免費（教育部國教署）",
        stages: ["es", "jh"],
        subjects: ["english"],
        nativePublishers: ["kangxuan", "hanlin", "nani", "hess", "joy"],
        bestForStep: ["video", "practice"],
        siteSearchDomain: "coolenglish.edu.tw",
        features: [
          "「課本戰力提升包」專區：涵蓋國小與國中康軒、翰林、南一、何嘉仁、佳音等字彙與聽力練習",
          "內建 AI 英語口說批改、文法教學動畫與會考／段考聽力模擬",
          "支援遊戲化單字闖關與發音矯正，最適合每天 15 分鐘累積語感"
        ],
        navigationTemplate: "進入酷英網 ➔ 上方「課程專區」➔ 選擇「{stageName}區」➔ 點選「課本戰力提升包」或「字彙／文法專區」➔ 對應「{publisherName}・{gradeLabel}{semesterLabel}」練習「{unitTitle}」"
      },

      naer_exam: {
        id: "naer_exam",
        name: "全國中小學題庫備份站（學習方舟 StudyArk）",
        shortName: "學習方舟題庫",
        url: "https://www.studyark.org/",
        loginHint: "免費註冊登入即可無限下載試卷與解答（承接原國教院全國中小學題庫網約兩萬份試題）",
        cost: "完全免費",
        stages: ["es", "jh"],
        subjects: ["chinese", "english", "math", "science", "social"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["exam"],
        siteSearchDomain: "studyark.org",
        features: [
          "完整備份原國教院全國中小學題庫網歷屆試卷與官方解答",
          "支援依「縣市（高雄市）➔ 學校（左營國中／勝利國小或鄰近學校）➔ 出版社 ➔ 段考別」精準篩選",
          "段考前兩週做 1～2 份同版本歷屆考卷，快速熟悉題型與作答節奏"
        ],
        navigationTemplate: "開啟學習方舟 StudyArk（原國教院題庫備份站）➔ 篩選縣市「高雄市」與同區學校（如左營國中／勝利國小）➔ 選「{stageName}{subjectName}・{publisherName}・{gradeLabel}{semesterLabel}」➔ 下載「{unitTitle}」相關段考卷與解答"
      },

      tcool: {
        id: "tcool",
        name: "Tcool 中小學題庫網",
        shortName: "Tcool 題庫",
        url: "https://www.tcool.cc/",
        loginHint: "可免費瀏覽與下載多數學校段考卷 PDF，部分進階功能登入後免費使用",
        cost: "免費試卷下載",
        stages: ["es", "jh"],
        subjects: ["chinese", "english", "math", "science", "social"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["exam"],
        siteSearchDomain: "tcool.cc",
        features: [
          "彙整近年全台國中小期中考、期末考、段考 PDF 試卷與解答",
          "支援線上模擬刷題，手機、平板、電腦皆可直接閱讀列印",
          "適合作為段考倒數階段之跨校模擬測驗補充庫"
        ],
        navigationTemplate: "開啟 Tcool 中小學題庫網 ➔ 選擇「{stageName}・{gradeLabel}{semesterLabel}」➔ 篩選「{subjectName}（{publisherName}）」➔ 下載對應「{unitTitle}」區間之最新段考考古題"
      },

      cooc: {
        id: "cooc",
        name: "臺北酷課雲",
        shortName: "酷課雲",
        url: "https://cooc.tp.edu.tw/",
        loginHint: "非臺北市學生亦可使用「教育雲端帳號（高雄市 OpenID）」免費跨縣市登入觀看學習影片",
        cost: "完全免費",
        stages: ["es", "jh"],
        subjects: ["chinese", "english", "math", "science", "social"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["video"],
        siteSearchDomain: "cooc.tp.edu.tw",
        features: [
          "國中小全科名師錄製完整教學影片（涵蓋國文、英語、數學、生物理化、歷史地理公民）",
          "國小、國中社會科與國文科課程資源極為完整，補足其他平台較少著墨的文科影片",
          "依 108 課綱與康軒／翰林／南一進度編排，適合作為預習與補救影片庫"
        ],
        navigationTemplate: "登入臺北酷課雲（點選教育雲端帳號登入）➔ 酷課學習／國中小課程 ➔ 選擇「{stageName}{subjectName}」➔ 對照「{gradeLabel}{semesterLabel}・{publisherName}」查找「{unitTitle}」教學影片"
      },

      pagamo: {
        id: "pagamo",
        name: "PaGamO 線上遊戲化學習平台",
        shortName: "PaGamO",
        url: "https://www.pagamo.org/",
        loginHint: "支援「教育雲端帳號（高雄市 OpenID）」或一般帳號免費登入遊玩基礎學科題庫",
        cost: "基礎版免費",
        stages: ["es", "jh"],
        subjects: ["chinese", "english", "math", "science", "social"],
        nativePublishers: ["kangxuan", "hanlin", "nani"],
        bestForStep: ["practice", "exam"],
        siteSearchDomain: "pagamo.org",
        features: [
          "答題佔領土地的電競遊戲化機制，大幅提升國小與國一孩子主動複習意願",
          "內建康軒／翰林／南一各學期段考複習任務與素養題庫",
          "適合週末或完成當日影片後，用 15 分鐘進行輕鬆刷題驗收"
        ],
        navigationTemplate: "登入 PaGamO ➔ 進入國中小世界地圖 ➔ 切換任務書選單「{stageName}{subjectName}（{publisherName}・{gradeLabel}{semesterLabel}）」➔ 挑戰「{unitTitle}」題庫任務"
      },

      lis: {
        id: "lis",
        name: "LIS 情境科學教材",
        shortName: "LIS 科學",
        url: "https://lis.org.tw/",
        loginHint: "完全免登入即可直接觀看全套免費科學影片與下載學習單",
        cost: "完全免費（公益教育）",
        stages: ["es", "jh"],
        subjects: ["science"],
        nativePublishers: [],
        bestForStep: ["video"],
        siteSearchDomain: "lis.org.tw",
        features: [
          "以戲劇化的「科學史」與推理實驗講解生物、理化、地科與國小自然核心觀念",
          "幫孩子從根本理解「為什麼科學家當初要這樣做實驗」，徹底擺脫死背",
          "100% 對應 108 課綱自然概念，跨版本完全通用"
        ],
        navigationTemplate: "進入 LIS 情境科學教材 ➔ 選擇「{stageName}自然科學」➔ 依主題概念搜尋「{unitTitle}」觀看情境科學影片"
      },

      moe_dict: {
        id: "moe_dict",
        name: "教育部國語辭典簡編本",
        shortName: "教育部辭典",
        url: "https://dict.concised.moe.edu.tw/",
        loginHint: "免登入、無廣告，手機與電腦皆可隨時查字音字形與成語",
        cost: "完全免費（教育部官方）",
        stages: ["es", "jh"],
        subjects: ["chinese"],
        nativePublishers: [],
        bestForStep: ["practice", "review"],
        siteSearchDomain: "dict.concised.moe.edu.tw",
        features: [
          "教育部官方標準讀音、筆順動畫、詞義解釋與例句查詢",
          "國中小段考最常考的「一字多音、易錯字形、相似詞辨析」權威依據",
          "各版本國語／國文課本皆適用，寫作與訂正錯字必備工具"
        ],
        navigationTemplate: "開啟教育部國語辭典簡編本 ➔ 輸入「{unitTitle}」課文容易寫錯或混淆的生字語詞，核對標準注音與詞義"
      },

      egame_kh: {
        id: "egame_kh",
        name: "高雄市政府教育局 E-game 學習樂園",
        shortName: "高雄 E-game",
        url: "https://www.egame.kh.edu.tw/",
        loginHint: "高雄市國中小學生直接使用「高雄市 OpenID（校務系統帳號）」免費登入暢玩",
        cost: "完全免費（高雄市官方）",
        stages: ["es", "jh"],
        subjects: ["english", "math", "science", "chinese"],
        nativePublishers: [],
        bestForStep: ["practice"],
        siteSearchDomain: "egame.kh.edu.tw",
        features: [
          "高雄市政府教育局專為學生打造的「U世代島嶼學習樂園」（含英文島、AI智慧島等）",
          "透過遊戲關卡鍛鍊英語聽讀、邏輯思考與學科應用能力",
          "高雄市左營國中與勝利國小學生皆可使用校內 OpenID 直接登入累積積分"
        ],
        navigationTemplate: "開啟高雄 E-game 學習樂園 ➔ 點選「高雄市 OpenID」登入 ➔ 進入「{subjectName}」對應島嶼關卡複習「{unitTitle}」相關概念"
      }
    },

    // 11 組 (學制.科目) 推薦平台排序與版本對照攻略
    matchingRules: {
      "es.chinese": {
        tier1Platforms: ["learnmode", "adl"],
        tier2Platforms: ["adl", "cooc", "moe_dict"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國小國語康軒／翰林／南一在「學習吧 LearnMode」皆有完整課文朗讀、生字筆順與修辭講解，配合「因材網」語文知識節點與「教育部國語辭典簡編本」查正音正字，考前再用學習方舟或 Tcool 做同版本期中／期末卷最穩。"
      },
      "es.math": {
        tier1Platforms: ["junyi", "adl", "learnmode"],
        tier2Platforms: ["junyi", "adl", "cooc"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國小數學三大版本（康／翰／南）在「均一」與「因材網」均有 100% 同步章節樹！建議先看均一 10 分鐘短片建立圖解觀念，再刷題驗收；特別注意小五分數擴約分、因倍數與面積公式計算熟練度。"
      },
      "es.english": {
        tier1Platforms: ["coolenglish", "learnmode", "adl"],
        tier2Platforms: ["coolenglish", "learnmode", "egame_kh"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國小英語（含翰林 Here We Go、康軒、南一、何嘉仁、佳音）強烈推薦「Cool English 酷英網・課本戰力提升包」與「學習吧」，兩者皆提供各版本課本單字音檔與 AI 口說練習；高雄市學生可加碼用「高雄 E-game 英文島」遊戲練單字！"
      },
      "es.science": {
        tier1Platforms: ["adl", "junyi", "learnmode"],
        tier2Platforms: ["lis", "adl", "cooc"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國小自然建議先用「因材網」或「均一」按版本看實驗重點，若孩子對實驗原理一知半解，非常推薦看「LIS 情境科學教材」影片，用故事把現象背後的科學邏輯講透！"
      },
      "es.social": {
        tier1Platforms: ["adl", "learnmode", "cooc"],
        tier2Platforms: ["cooc", "adl", "pagamo"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國小社會偏向生活地理、台灣歷史與公民法治。建議先在「學習吧」或「臺北酷課雲」看單元重點整理，再用「PaGamO」闖關或寫歷屆評量卷記憶專有名詞與地圖位置。"
      },
      "es.life": {
        tier1Platforms: ["learnmode", "adl"],
        tier2Platforms: ["learnmode", "cooc", "egame_kh"],
        tier3Platforms: ["pagamo"],
        editionTip: "低年級（一、二年級）生活課程整合自然觀察、美勞與人際生活，適合由家長陪著在「學習吧」聽繪本與生活主題課程，搭配動手實作觀察，不必過度刷題。"
      },
      "jh.chinese": {
        tier1Platforms: ["learnmode", "adl", "cooc"],
        tier2Platforms: ["cooc", "adl", "moe_dict"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國中國文選文各版差異較大，但文言文虛詞、修辭與閱讀素養為共同考點！建議「學習吧」預習課文音檔與注釋，「臺北酷課雲」看名師文本賞析，考前於「學習方舟／Tcool」下載同版本（如左營國中常用翰林版）段考卷練字音字形與閱讀測驗。"
      },
      "jh.english": {
        tier1Platforms: ["coolenglish", "learnmode", "junyi"],
        tier2Platforms: ["coolenglish", "cooc", "adl"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國中英語文法密度大幅提高！建議先用「學習吧」跟讀課文音檔與單字，再進「酷英網」國中區『課本戰力提升包』及文法動畫專區練習聽力與句型轉換，段考前務必下載同版本段考卷練習閱讀測驗與克漏字。"
      },
      "jh.math": {
        tier1Platforms: ["junyi", "adl", "learnmode"],
        tier2Platforms: ["junyi", "adl", "cooc"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國中數學三大版本（康／翰／南）在「均一」與「因材網」皆有 100% 對應章節樹！建議先看均一觀念短片再做練習題確認運算零粗心；段考前兩週至「學習方舟 StudyArk」或「Tcool」下載左營國中或高雄市各校歷屆試卷計時演練。"
      },
      "jh.science": {
        tier1Platforms: ["junyi", "adl", "cooc"],
        tier2Platforms: ["lis", "junyi", "adl"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國中自然涵蓋國一生物、國二三理化與地科。「均一」與「因材網」皆支援康軒／翰林／南一章節對應；遇到抽象的細胞實驗、光合作用、莫耳或電學，強烈建議搭配「LIS 情境科學教材」與「酷課雲」實驗講解影片突破盲點。"
      },
      "jh.social": {
        tier1Platforms: ["cooc", "adl", "learnmode"],
        tier2Platforms: ["cooc", "adl", "pagamo"],
        tier3Platforms: ["naer_exam", "tcool", "pagamo"],
        editionTip: "國中社會分為歷史、地理、公民三科，架構高度依循 108 課綱（僅各版編排細節微調）。最推薦在「臺北酷課雲」與「因材網」觀看分科教學影片建立時間軸與空間圖表感，考前使用「PaGamO」及歷屆段考題庫抓出易混淆觀念。"
      }
    },

    // 找不到對應出版社或跨版本學習時的三層替補指南
    fallbackStrategies: {
      english_es_special: {
        title: "國小英語特殊審定本／校本教材 跨版本對照指南",
        summary: "國小英語各版本（翰林 Here We Go、康軒 Wonder World、南一、何嘉仁 Hess、佳音 Joy、敦煌/朗文 Caves）單字編排略有不同，但每學期核心句型高度符合 108 課綱主題！",
        actionSteps: [
          "第一步：開啟「Cool English 酷英網」國小區『課本戰力提升包』，支援康軒、翰林、南一、何嘉仁、佳音等各冊單字與聽力練習。",
          "第二步：若學校使用敦煌／朗文或自編校本教材，請對照本單元『核心句型關鍵字』（如問路、時間、食物點餐、現在進行式），直接在學習吧或酷英網搜尋相同句型主題練習。",
          "第三步：利用酷英網 AI 口說或高雄 E-game 英文島每天 15 分鐘練聽說，就能穩定跟上課堂評量。"
        ]
      },
      chinese_cross_edition: {
        title: "國語文選文不同時的「能力拆解練習法」",
        summary: "不同出版社收錄的白話文／文言文課文不同，但國小期中期末與國中段考的真正考點皆為「字音字形、語詞成語、修辭句型、閱讀素養理解」。",
        actionSteps: [
          "第一步：若已確認康／翰／南版本，優先打開「學習吧 LearnMode」，直接對應課次聽課文朗讀、看生字筆順與修辭解析。",
          "第二步：若找不到該課單篇題庫或屬於校本選文，請在「因材網」選擇『閱讀理解／語文常識』同級節點進行跨版本能力訓練，並用「教育部國語辭典簡編本」核對易錯字音。",
          "第三步：段考前至「學習方舟 StudyArk」或「Tcool 題庫網」篩選相同出版社版本之鄰近學校段考卷，專練字音字形與閱讀測驗。"
        ]
      },
      science_social_shift: {
        title: "自然與社會科「跨版章節前後微調」應對指南",
        summary: "108 課綱自然（生物／理化／地科）與社會（歷史／地理／公民）的總學習內容一致，但各出版社常有「先教 A 再教 B」或「上學期放兩章、下學期放一章」的順序微調。",
        actionSteps: [
          "第一步：先看孩子課本目錄的單元標題，確認本週學校老師實際教到的核心名詞（例如「細胞構造」或「臺灣地形與氣候」）。",
          "第二步：直接使用學習導航卡片上的「🔍 站內直搜此概念」按鈕，跳過出版社章節樹，直接搜尋該核心概念在均一、因材網或 LIS 科學的對應影片。",
          "第三步：段考前切回課本範圍核對「是否跨到他版下一學期的內容」，再從題庫網挑選出對應主題的歷屆考題演練即可。"
        ]
      },
      general_concept_mapping: {
        title: "108 課綱核心概念跨版本無縫對照法",
        summary: "台灣 108 課綱規定同一學習階段的「核心學習內容指標」完全一致，即便選擇「其他／校本／尚未確認版本」，一樣能精準複習學校進度。",
        actionSteps: [
          "第一步：翻開課本目錄找到本週單元名稱，對照卡片上系統已轉譯出的「108 課綱通用核心關鍵字」。",
          "第二步：點擊卡片上的「🔍 站內直搜此概念」按鈕，直接將關鍵字帶入均一、因材網、酷英網或學習吧搜尋對應影片與練習題。",
          "第三步：先透過「版本查詢傳送門」確認學校正式版本後再切回精準模式，搭配「學習方舟／Tcool 題庫網」驗收學習成效。"
        ]
      }
    }
  };

  global.RESOURCE_CATALOG = RESOURCE_CATALOG;
})(typeof window !== "undefined" ? window : globalThis);
