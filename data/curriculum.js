/**
 * 台灣國中小 108 課綱與出版社版本對照資料庫
 * 唯一負責檔案：data/curriculum.js
 * 掛載全域物件：window.CURRICULUM_DATA
 * 涵蓋範圍：小一～國三（1～9 年級）上／下學期全科單元，重點深耕「國一（7上/7下）」與「小五（5上/5下）」。
 */
(function (global) {
  "use strict";

  /**
   * 將精簡結構轉換為符合 ARCHITECTURE.md 契約之標準單元物件
   */
  function normalizeUnits(rawList) {
    return rawList.map(function (item) {
      return {
        id: item.id,
        stage: item.stage,
        grade: item.grade,
        semester: item.semester,
        subject: item.subject,
        subSubject: item.subSubject || null,
        unitOrder: item.unitOrder,
        examPeriod: item.examPeriod,
        coreConceptCode: item.coreConceptCode || "",
        coreTopic: item.coreTopic,
        keywords: Array.isArray(item.keywords) ? item.keywords : [],
        publisherTitles: item.publisherTitles || {},
        publisherNotes: item.publisherNotes || "",
        learningGoals: Array.isArray(item.learningGoals) ? item.learningGoals : [],
        estimatedMinutes: typeof item.estimatedMinutes === "number" ? item.estimatedMinutes : 35,
        difficulty: typeof item.difficulty === "number" ? item.difficulty : 2
      };
    });
  }

  /**
   * 精簡建構輔助器（用於小一～小四、小六、國二～國三標準單元群）
   */
  function u(
    id,
    stage,
    grade,
    semester,
    subject,
    subSubject,
    unitOrder,
    examPeriod,
    coreConceptCode,
    coreTopic,
    keywords,
    publisherTitles,
    publisherNotes,
    learningGoals,
    estimatedMinutes,
    difficulty
  ) {
    return {
      id: id,
      stage: stage,
      grade: grade,
      semester: semester,
      subject: subject,
      subSubject: subSubject || null,
      unitOrder: unitOrder,
      examPeriod: examPeriod,
      coreConceptCode: coreConceptCode,
      coreTopic: coreTopic,
      keywords: keywords,
      publisherTitles: publisherTitles,
      publisherNotes: publisherNotes,
      learningGoals: learningGoals,
      estimatedMinutes: estimatedMinutes || (stage === "jh" ? 40 : 25),
      difficulty: difficulty || 2
    };
  }

  // =========================================================================
  // 一、國中一年級（7年級）上／下學期極度詳盡單元庫（對應左營國中預設版本）
  // =========================================================================
  var GRADE_7_UNITS = [
    // ---------- 7上 國文（左營國中預設：翰林版） ----------
    {
      id: "jh-7-1-chinese-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Ad-IV-1_Ac-IV-2",
      coreTopic: "現代詩賞析與修辭手法（譬喻、擬人、摹寫）",
      keywords: ["夏夜", "新詩", "譬喻", "擬人", "摹寫", "楊喚"],
      publisherTitles: {
        hanlin: "第1課 夏夜（現代詩與感官摹寫）",
        kangxuan: "第1課 夏夜（童詩意象與擬人）",
        nani: "第1課 負荷／現代詩賞析"
      },
      publisherNotes: "翰林與康軒七上首課皆收錄楊喚〈夏夜〉，南一版亦於一段安排現代詩閱讀；段考重點皆為「聽覺／視覺摹寫」與「轉化（擬人）」修辭判讀。",
      learningGoals: [
        "分辨現代詩與古典詩在格律、押韻與分段上的差異",
        "辨識譬喻、擬人（轉化）及視覺、聽覺等感官摹寫修辭",
        "體會詩作營造的靜謐氛圍並練習賞析詩眼"
      ],
      estimatedMinutes: 35,
      difficulty: 1
    },
    {
      id: "jh-7-1-chinese-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "Ab-IV-4_Ad-IV-2",
      coreTopic: "記敘文視角與古典近體詩（絕句格律）",
      keywords: ["雅量", "絕句選", "近體詩格律", "對仗", "押韻", "宋晶宜"],
      publisherTitles: {
        hanlin: "第2–3課 雅量／絕句選（登鸛雀樓・黃鶴樓送孟浩然之廣陵）",
        kangxuan: "第2–3課 雅量／絕句選（王之渙・李白・杜甫）",
        nani: "第2–3課 雅量／絕句選與近體詩常識"
      },
      publisherNotes: "三版七上一段皆涵蓋〈雅量〉（或同類品格散文）與唐代絕句選。絕句必考「平仄格律、押韻位置（二四句必押、首句可押可不押）、對仗與季節判讀」。",
      learningGoals: [
        "掌握絕句四句字數、押韻規則與五言／七言句式節奏",
        "分析記敘兼論說文如何透過生活事例提出觀點",
        "累積常見文言虛詞與詩詞季節關鍵字（如煙花三月、楓橋夜泊）"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-chinese-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam1",
      coreConceptCode: "Ab-IV-1_Ab-IV-2",
      coreTopic: "語文常識（一）：漢字構造「六書」與工具書查檢",
      keywords: ["六書", "象形", "指事", "會意", "形聲", "字體演變", "部首查字"],
      publisherTitles: {
        hanlin: "語文常識（一）漢字的結構（六書）",
        kangxuan: "語文天地（一）漢字結構與工具書",
        nani: "語文常識（一）漢字的演變與六書"
      },
      publisherNotes: "三版皆在七上第一或第二次段考安排「漢字六書」，是國中會考高頻必考題！重點在區分獨體「象形／指事」與合體「會意／形聲」。",
      learningGoals: [
        "正確區分象形、指事、會意、形聲四種造字法則",
        "辨識甲骨文、金文、小篆、隸書、楷書、行書、草書特徵",
        "熟練利用部首與字形線索推敲陌生字詞本義"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-chinese-u4",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "Ad-IV-2_Ba-IV-1",
      coreTopic: "儒家經典入門與文言文閱讀（論語選）",
      keywords: ["論語選", "孔子", "文言文", "學習態度", "溫故知新", "語錄體"],
      publisherTitles: {
        hanlin: "第5課 論語選（為學與修身）",
        kangxuan: "第4課 論語選（孔門師生對話）",
        nani: "第5課 論語選（學而・為政・述而）"
      },
      publisherNotes: "七上二段核心文言文！翰林、康軒、南一皆收錄〈論語選〉，考點集中於「一字多義（如：知、說、而、之）」、「語錄體特色」及文意與現代生活對應。",
      learningGoals: [
        "理解《論語》成書背景、語錄體特色與四書五經常識",
        "精準翻譯課內外《論語》短句並掌握「學思並重」核心思想",
        "整理常見文言通假字（如「說」通「悅」、「女」通「汝」）"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-1-chinese-u5",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 5,
      examPeriod: "exam2",
      coreConceptCode: "Ad-IV-1_Bc-IV-2",
      coreTopic: "寫人記事散文與親情書寫（背影／音樂家與職籃巨星）",
      keywords: ["背影", "朱自清", "音樂家與職籃巨星", "順敘倒敘", "借物抒情", "映襯"],
      publisherTitles: {
        hanlin: "第6–7課 背影／音樂家與職籃巨星（人物刻畫與論點舉例）",
        kangxuan: "第5–6課 紙船印象／背影（親情散文與細節描寫）",
        nani: "第6–7課 背影／那默默的一群（動作描寫與倒敘法）"
      },
      publisherNotes: "翰林七上二段重點課文含〈背影〉與〈音樂家與職籃巨星〉（王溢嘉），三版皆以親情與勵志人物為主題，常考動作細節推論情感及倒敘結構。",
      learningGoals: [
        "分析作者如何透過具體動作細節（如買橘子、攀月台）表現深沉親情",
        "辨識順敘、倒敘、插敘等文章結構與「映襯、設問」修辭",
        "整理課文成語及易混淆形近字、改錯字"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-chinese-u6",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 6,
      examPeriod: "exam3",
      coreConceptCode: "Ad-IV-2_Cc-IV-1",
      coreTopic: "清代與六朝筆記文言文（兒時記趣／世說新語選）",
      keywords: ["兒時記趣", "沈復", "浮生六記", "物外之趣", "誇飾", "世說新語"],
      publisherTitles: {
        hanlin: "第8–9課 兒時記趣／賣油翁或古典筆記選",
        kangxuan: "第8–9課 兒時記趣／古今賢文或世說新語選",
        nani: "第8–9課 兒時記趣／五柳先生傳或筆記文選"
      },
      publisherNotes: "〈兒時記趣〉為三版七上經典必考文言文，重點為「以小見大的聯想力（蚊雷、鶴舞、土牆叢草）」、誇飾修辭及「之、其、為、以」等文言代詞／介詞辨析。",
      learningGoals: [
        "讀懂〈兒時記趣〉三件童年趣事與『明察秋毫』的觀察力",
        "精準分辨文言文中『之、其、以、為』在不同句中的詞性與意義",
        "體會筆記文學簡潔生動的敘事筆法並練習白話轉譯"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-1-chinese-u7",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 7,
      examPeriod: "exam3",
      coreConceptCode: "Ac-IV-3_Bb-IV-2",
      coreTopic: "語文常識（二）：標點符號、書信應用文與閱讀素養",
      keywords: ["標點符號", "書信格式", "稱謂語", "問候語", "閱讀測驗", "圖表判讀"],
      publisherTitles: {
        hanlin: "語文常識（二）標點符號與應用文／期末選文",
        kangxuan: "語文天地（二）標點符號與敘事閱讀策略",
        nani: "語文常識（二）標點符號的運用與閱讀素養"
      },
      publisherNotes: "三版七上期末皆考標點符號精準用法（分號、冒號、破折號、夾注號、書名號）以及長文／非連續文本閱讀理解，為段考拉分關鍵。",
      learningGoals: [
        "正確區分頓號、逗號、分號、冒號與破折號的語意功能",
        "熟記書信提稱語、啟封詞與基本稱謂禮節（家／舍／令）",
        "運用推論與訊息檢索策略解讀跨領域閱讀素養題組"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },

    // ---------- 7上 英語（左營國中預設：翰林版） ----------
    {
      id: "jh-7-1-english-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "B-IV-1_C-IV-1",
      coreTopic: "Be動詞（am/is/are）、人稱代名詞與基本問候介紹",
      keywords: ["Be動詞", "主格所有格", "Yes/No問句", "Who/What問句", "家庭成員", "職業"],
      publisherTitles: {
        hanlin: "Starter & Unit 1–2：My Family & Who Is That Cute Girl?",
        kangxuan: "Get Ready & Unit 1–2：My Name Is... / Who's That?",
        nani: "Starter & Unit 1–2：Nice to Meet You / Who Is She?"
      },
      publisherNotes: "三版七上一段文法 100% 同步：Be動詞肯定／否定／疑問句、主格與所有格（I/my, he/his, she/her, they/their）、名詞單複數與 a/an 冠詞。",
      learningGoals: [
        "正確搭配主詞與 Be 動詞（am / is / are）並熟練縮寫與否定形",
        "區分人稱主格、所有格與指示代名詞（this / that / these / those）",
        "能用 Who / What / How old 詢問姓名、年齡、關係與職業"
      ],
      estimatedMinutes: 35,
      difficulty: 1
    },
    {
      id: "jh-7-1-english-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "B-IV-2_C-IV-2",
      coreTopic: "祈使句、受格代名詞、地方介系詞與 There is / There are",
      keywords: ["祈使句", "Let's", "地方介系詞", "in/on/under/between", "There is/are", "受格"],
      publisherTitles: {
        hanlin: "Unit 3–4：Open the Magic Door / Where Is My Cat?（祈使句與位置）",
        kangxuan: "Unit 3–4：Be Quiet, Please / Where Are the Lions?（祈使句與地方介系詞）",
        nani: "Unit 3–4：Don't Run Here / There Are Many Animals（祈使句與There is/are）"
      },
      publisherNotes: "翰林版七上二段核心為「祈使句（原形動詞開頭／Don't...／Let's...）」與「地方介系詞＋Where問句」，康軒與南一同步銜接 There is / There are 句型。",
      learningGoals: [
        "正確寫出肯定與否定祈使句（含 Please 放句首與句尾的逗點規則）",
        "熟練使用 in, on, under, next to, in front of, behind, between 描述位置",
        "區分 There is / There are（某地有…）與 have / has（某人擁有…）用法"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-english-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "B-IV-3_C-IV-2",
      coreTopic: "時間表達、星期詢問與現在進行式入門",
      keywords: ["現在進行式", "be + V-ing", "What time", "What day", "時間介系詞at/on/in", "動詞加ing規則"],
      publisherTitles: {
        hanlin: "Unit 4 進階：What Time Is the Concert? / 現在進行式導入",
        kangxuan: "Unit 4：What Day Is Today? & 現在進行式",
        nani: "Unit 4：What Are You Doing?（現在進行式與時間）"
      },
      publisherNotes: "三大版本在二段與三段交界處都會導入「現在進行式（Be + V-ing）」與時間介系詞（at 點鐘、on 星期、in 早上／下午），務必熟記去 e 加 ing 與重複字尾規則。",
      learningGoals: [
        "掌握動詞字尾加 -ing 的四大拼字規則（如 writing, running, swimming）",
        "正確使用 at（時刻）、on（星期幾）、in（早上／下午／晚上）",
        "流暢問答 What day is today? 與 What time is it?"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-english-u4",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam3",
      coreConceptCode: "B-IV-4_D-IV-1",
      coreTopic: "現在進行式綜合應用、There is/are 進階與情境閱讀",
      keywords: ["現在進行式問答", "some與any", "How many", "動物與環境單字", "克漏字與閱讀理解"],
      publisherTitles: {
        hanlin: "Unit 5–6：What Are You Doing? / There Are Some Elephants Over There",
        kangxuan: "Unit 5–6：What Is He Doing? / Are There Any...?（三段總複習）",
        nani: "Unit 5–6：Where Are They Going? / Review & Reading"
      },
      publisherNotes: "翰林版七上三段結合「現在進行式」與「There is / There are + some/any」，與康軒、南一期末範圍高度一致；考前建議搭配 Cool English 課本戰力提升包練習聽力與單字拼寫。",
      learningGoals: [
        "分辨 some（肯定句）與 any（否定句／疑問句）在 There is/are 中的運用",
        "熟練運用現在進行式描述圖片與現場正在發生的動作",
        "讀懂 120–180 字的日常對話與短篇海報／時刻表閱讀素養題"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },

    // ---------- 7上 數學（左營國中預設：南一版） ----------
    {
      id: "jh-7-1-math-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "N-7-3_N-7-5",
      coreTopic: "負數、數線、絕對值與整數的四則運算",
      keywords: ["負數", "數線", "相反數", "絕對值", "整數四則運算", "去括號法則"],
      publisherTitles: {
        nani: "第1章 1-1～1-3 負數與數線、整數的加減乘除",
        kangxuan: "第1章 1-1～1-3 正數與負數、整數的四則運算",
        hanlin: "第1章 1-1～1-3 負數與數線、整數加減乘除"
      },
      publisherNotes: "三大版本國一上一段核心完全一致！學生最常在「去括號變號」與「先乘除後加減搭配負號」出錯，建議每天練習 10 題計算建立符號感。",
      learningGoals: [
        "理解正負數概念，能在數線上標示點位並計算兩點距離",
        "熟練絕對值與相反數的幾何意義及基本不等式性質",
        "準確執行含中括號、小括號之正負整數四則混合運算"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-1-math-u1b",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "N-7-6_N-7-8",
      coreTopic: "指數記法與科學記號",
      keywords: ["指數記法", "底數與指數", "科學記號", "10的負次方", "比大小"],
      publisherTitles: {
        nani: "第1章 1-4 指數記法與科學記號",
        kangxuan: "第1章 1-4 指數記法與科學記號",
        hanlin: "第1章 1-4 指數記法與科學記號"
      },
      publisherNotes: "南一、康軒、翰林皆置於第 1 章最後一節（一段範圍）。注意區分 (-2)⁴ 與 -2⁴ 的符號差異，以及科學記號 a × 10ⁿ 中 1 ≤ a < 10 的條件。",
      learningGoals: [
        "分辨 (-a)ⁿ 與 -aⁿ 在奇數次方與偶數次方下的正負差異",
        "將極大數與極小數（含奈米、微米等生活單位）化為科學記號",
        "正確比較兩個科學記號的大小並進行簡單加減估算"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-math-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "N-7-1_N-7-2",
      coreTopic: "標準分解式、最大公因數與最小公倍數",
      keywords: ["質因數分解", "標準分解式", "最大公因數", "最小公倍數", "互質", "應用問題"],
      publisherTitles: {
        nani: "第2章 2-1～2-2 質因數分解、最大公因數與最小公倍數",
        kangxuan: "第2章 2-1～2-2 質因數分解、最大公因數與最小公倍數",
        hanlin: "第2章 2-1～2-2 因數分解、公因數與公倍數"
      },
      publisherNotes: "三大版本皆將質因數分解與正負分數四則列為國一上第二次段考核心，南一版特別強調由標準分解式直接判讀 G.C.D. 與 L.C.M.，以及餘數／不足數之生活應用題。",
      learningGoals: [
        "熟記 2、3、4、5、9、11 的倍數判別法與 100 以內常見質數",
        "利用短除法將正整數寫成標準分解式並求出正因數個數",
        "活用最大公因數（分裝／切割）與最小公倍數（週期相遇／拼磚）解題"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-1-math-u2b",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "N-7-3_N-7-7",
      coreTopic: "負分數的四則運算與指數律",
      keywords: ["負分數加減", "分數乘除", "倒數", "分配律", "指數律", "負分數四則運算"],
      publisherTitles: {
        nani: "第2章 2-3～2-4 分數的四則運算與指數律",
        kangxuan: "第2章 2-3～2-4 分數的加減乘除與指數律",
        hanlin: "第2章 2-3～2-4 分數四則運算與指數律"
      },
      publisherNotes: "南一版二段計算量最大的一節！務必提醒孩子「帶分數做乘除要先化假分數」、「減去負分數等於加上正分數」，以及同底數相乘除指數相加減的指數律。",
      learningGoals: [
        "熟練正負分數的通分加減與拆項簡算技巧（善用結合律與分配律）",
        "正確計算含負號、帶分數、倒數與括號的分數四則混合題",
        "靈活運用同底數指數律與零次方（a⁰ = 1）簡化算式"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-1-math-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 5,
      examPeriod: "exam3",
      coreConceptCode: "A-7-1_A-7-2",
      coreTopic: "以符號代表數、一元一次式的化簡與解方程式",
      keywords: ["代數式", "同類項合併", "移項法則", "等量公理", "解一元一次方程式", "去分母"],
      publisherTitles: {
        nani: "第3章 3-1～3-2 式子的化簡、解一元一次方程式",
        kangxuan: "第3章 3-1～3-2 代數式的化簡、解一元一次方程式",
        hanlin: "第3章 3-1～3-2 以符號代表數、解一元一次方程式"
      },
      publisherNotes: "七上三段是整個國中代數的地基！務必區分「式子化簡（通分不能消掉分母）」與「解方程式（等號兩邊同乘最小公倍數去分母）」的最大陷阱。",
      learningGoals: [
        "正確合併同類項並處理含負號括號的一次式化簡",
        "區分「化簡代數式」與「解一元一次方程式」去分母的差異",
        "熟練運用等量公理與移項法則求解含分數、小數的一元一次方程式"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-1-math-u3b",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 6,
      examPeriod: "exam3",
      coreConceptCode: "A-7-3",
      coreTopic: "一元一次方程式的應用問題",
      keywords: ["假設未知數", "列方程式", "年齡問題", "打折利潤", "速率距離", "分組餘不足"],
      publisherTitles: {
        nani: "第3章 3-3 一元一次方程式的應用問題",
        kangxuan: "第3章 3-3 應用問題",
        hanlin: "第3章 3-3 應用問題"
      },
      publisherNotes: "三版期末必考素養長文列式題，常見題型：購物折扣與成本定價、年齡差不變、行程追趕、分房／分糖果餘不足問題。",
      learningGoals: [
        "閱讀情境題幹並找出關鍵等量關係，合理假設未知數 x",
        "熟練列解價格打折、年齡、速率時間、分數比例等典型應用題",
        "解出 x 後會驗算合理性（如人數必為正整數）再作答"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },

    // ---------- 7上 自然科學・生物（左營國中預設：南一版） ----------
    {
      id: "jh-7-1-science-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Da-IV-1_Da-IV-2",
      coreTopic: "科學方法、複式與解剖顯微鏡操作、細胞構造",
      keywords: ["科學方法", "操縱變因", "複式顯微鏡", "解剖顯微鏡", "動物細胞", "植物細胞", "粒線體", "葉綠體"],
      publisherTitles: {
        nani: "第1章 探索生命（科學方法・顯微鏡・細胞構造）",
        kangxuan: "跨科與第1章 科學方法・生命與細胞",
        hanlin: "第1章 進入實驗室與細胞的構造"
      },
      publisherNotes: "南一版七上一段涵蓋科學方法變因設計、顯微鏡上下左右顛倒成像、動植物細胞胞器功能比較（細胞壁、葉綠體、液胞差異）及擴散／滲透作用。",
      learningGoals: [
        "分辨實驗中的操縱變因、控制變因與應變變因",
        "正確比較複式顯微鏡與解剖顯微鏡的成像方向、倍率與光圈調整",
        "背熟細胞膜、細胞核、粒線體、葉綠體、細胞壁與液胞的功能，並理解滲透作用"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-1-science-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "Da-IV-3_Db-IV-1",
      coreTopic: "物質進出細胞與生物體的組成層次",
      keywords: ["擴散作用", "滲透作用", "半透膜", "細胞組織器官系統", "紅血球萎縮膨脹"],
      publisherTitles: {
        nani: "第2章 物質進出細胞與生物組成層次",
        kangxuan: "第1–2章 物質進出細胞與組成層次",
        hanlin: "第1–2章 進出細胞的方式與個體組成層次"
      },
      publisherNotes: "三版一段必考紅血球與植物細胞置於清水／濃食鹽水中的變化差異（植物有細胞壁不會脹破），以及「植物沒有系統層次」這個經典陷阱題。",
      learningGoals: [
        "分辨擴散作用、滲透作用與特殊蛋白質通道協助運輸的物質種類",
        "預測動物細胞與植物細胞在不同濃度食鹽水中的形態變化",
        "比較動物（細胞→組織→器官→系統→個體）與植物（無系統）組成層次"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-science-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "Db-IV-2_Db-IV-3",
      coreTopic: "養分檢測、酵素特性與植物的光合作用",
      keywords: ["碘液測澱粉", "本氏液測葡萄糖", "酵素專一性", "光合作用", "光反應", "碳反應", "葉片構造"],
      publisherTitles: {
        nani: "第3章 生物體的營養（養分與酵素・光合作用・動物消化）",
        kangxuan: "第3章 養分與能量（養分酵素・植物與動物獲得養分）",
        hanlin: "第3章 生物的營養（食物養分・酵素・光合作用・消化作用）"
      },
      publisherNotes: "七上二段超高頻實驗單元！必考本氏液隔水加熱變色順序（藍→綠→黃→橙→紅）、酵素受溫度與 pH 影響曲線（高溫永久變性）、光合作用隔水加熱去葉綠素步驟。",
      learningGoals: [
        "熟記碘液與本氏液的檢測對象、實驗步驟與顏色變化",
        "理解酵素的成分（蛋白質）、專一性、重複使用性及溫度／酸鹼影響",
        "寫出光合作用原料與產物，並辨識保衛細胞、氣孔與葉脈功能"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-1-science-u4",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "Db-IV-4_Db-IV-5",
      coreTopic: "人體消化作用、植物的運輸與人體循環系統",
      keywords: ["消化腺與消化管", "絨毛吸收", "木質部韌皮部", "年輪", "心臟四腔室", "動脈靜脈微血管", "體循環肺循環"],
      publisherTitles: {
        nani: "第3–4章 人體消化與生物體的運輸（維管束・血液與心臟循環）",
        kangxuan: "第3–4章 動物消化與生物的運輸作用",
        hanlin: "第3–4章 人體消化系統與生物體的運輸"
      },
      publisherNotes: "南一版二段常同時考到「消化＋運輸」或依校進度切至第 4 章。心臟瓣膜、充氧血／減氧血路徑、木質部（由下往上送水）與韌皮部（雙向送養分）為會考必出核心！",
      learningGoals: [
        "區分消化管與消化腺，掌握澱粉／蛋白質／脂質開始分解的部位與消化液",
        "畫出雙子葉草本與木本莖的維管束排列（內木外韌）並解釋環狀剝皮現象",
        "完整追蹤體循環與肺循環路徑，比較動脈、靜脈與微血管結構差異"
      ],
      estimatedMinutes: 50,
      difficulty: 3
    },
    {
      id: "jh-7-1-science-u5",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 5,
      examPeriod: "exam3",
      coreConceptCode: "Dc-IV-1_Dc-IV-2",
      coreTopic: "神經系統、內分泌系統與生物的感應行為",
      keywords: ["大腦小腦腦幹", "脊髓反射", "接尺實驗", "內分泌腺", "胰島素腎上腺素", "植物向性", "趨性"],
      publisherTitles: {
        nani: "第5章 生物體的協調作用（神經・內分泌・感應與行為）",
        kangxuan: "第5章 生物的協調作用",
        hanlin: "第5章 協調作用（神經與內分泌系統）"
      },
      publisherNotes: "三版七上三段核心皆為協調作用。常考「意識反應 vs. 反射路徑（是否經過大腦）」、「神經 vs. 內分泌速度與範圍比較」及植物向光性／向地性／睡眠運動差異。",
      learningGoals: [
        "辨識大腦、小腦、腦幹與脊髓負責的功能，並區分大腦意識與脊髓反射路徑",
        "熟記腦垂腺、甲狀腺、胰島、腎上腺、性腺分泌激素與失調症狀",
        "區分植物向性（與生長素有關、不可逆）與膨壓運動（如含羞草觸發運動）"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-1-science-u6",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "science",
      subSubject: "生物",
      unitOrder: 6,
      examPeriod: "exam3",
      coreConceptCode: "Dc-IV-3_Dc-IV-4",
      coreTopic: "生物體的恆定性（呼吸、體溫、血糖、水分與排泄）",
      keywords: ["恆定性", "呼吸作用", "胸腔橫膈", "體溫調節", "血糖調節", "含氮廢物", "泌尿系統腎臟"],
      publisherTitles: {
        nani: "第6章 生物體的恆定性（呼吸・血糖・體溫・排泄）",
        kangxuan: "第6章 生物的恆定性",
        hanlin: "第6章 恆定性（呼吸・體溫・血糖・水分排泄）"
      },
      publisherNotes: "三版七上期末壓軸章節！重點包含：吸氣／呼氣時橫膈與肋骨升降方向、內溫／外溫動物體溫調節曲線圖、胰島素／升糖素拮抗，以及氨／尿素／尿酸毒性比較。",
      learningGoals: [
        "分辨呼吸作用（細胞產能）與呼吸運動（橫膈收縮下降吸氣、舒張上升呼氣）",
        "說明進食後與飢餓時，胰島素、升糖素與腎上腺素如何維持血糖恆定",
        "了解氨→尿素→尿酸的演化適應與人體腎臟形成尿液的排泄流程"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },

    // ---------- 7上 社會・歷史（左營國中預設：康軒版） ----------
    {
      id: "jh-7-1-social-hist-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "歷Ba-IV-1_歷Bb-IV-1",
      coreTopic: "史前台灣、南島語族與大航海時代（荷西與鄭氏時期）",
      keywords: ["長濱文化", "圓山文化", "卑南文化", "十三行文化", "南島語族", "荷蘭東印度公司", "熱蘭遮城", "鄭成功"],
      publisherTitles: {
        kangxuan: "歷史 第1–2章 史前台灣與原住民族／大航海時代的台灣",
        hanlin: "歷史 第1–2章 史前時期與原住民／國際競爭與鄭氏治台",
        nani: "歷史 第1–2章 史前台灣與南島語族／大航海時代與鄭氏時期"
      },
      publisherNotes: "康軒七上歷史一段涵蓋史前文化分期（舊石器長濱、新石器大坌坑／圓山／卑南、金屬器十三行）、荷西殖民據點（台南安平 vs. 基隆淡水）與鄭氏經貿屯墾。",
      learningGoals: [
        "配對台灣各史前文化遺址與其代表器物（打製石器、磨製玉器、煉鐵）",
        "比較荷蘭（熱蘭遮城、新港文書、糖鹿皮貿易）與西班牙（聖薩爾瓦多城）在台作為",
        "整理鄭成功與鄭經時期的軍屯拓墾、文教建設（孔廟）與海禁下的走私貿易"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-social-hist-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "歷Bc-IV-1_歷Bc-IV-2",
      coreTopic: "清帝國時期的治台政策、農商開發與族群互動",
      keywords: ["施琅", "渡台禁令", "劃界封山", "水圳工程", "八堡圳", "郊商", "一府二鹿三艋舺", "械鬥與民變"],
      publisherTitles: {
        kangxuan: "歷史 第3–4章 清帝國時期的政治與經濟／社會與文化變遷",
        hanlin: "歷史 第3–4章 清帝國統治下的農商發展與族群社會",
        nani: "歷史 第3–4章 清帝國時期的治台措施與社會文化"
      },
      publisherNotes: "康軒七上歷史二段主軸為清代前期「為防台而治台」政策、三大水圳（瑠公圳、八堡圳、曹公圳）、郊商貿易與漢番／分類械鬥（朱一貴、林爽文事件）。",
      learningGoals: [
        "理解清初渡台禁令、班兵制度與劃界封山背後的統治考量",
        "熟記清代三大水利工程分布與「一府二鹿三艋舺」港口貿易型態",
        "區分宗族組織（唐山祖 vs. 開台祖）、文教發展與原漢文化交流"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-social-hist-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "歷Bc-IV-3",
      coreTopic: "清末開港通商、外力衝擊與現代化建設",
      keywords: ["天津條約", "開港通商", "茶糖樟腦", "馬偕", "巴克禮", "牡丹社事件", "沈葆楨", "劉銘傳", "台灣建省"],
      publisherTitles: {
        kangxuan: "歷史 第5–6章 開港通商與外力衝擊／清末現代化建設",
        hanlin: "歷史 第5–6章 開港通商後的變遷與現代化起步",
        nani: "歷史 第5–6章 開港通商與清末積極治台"
      },
      publisherNotes: "康軒七上期末必考時間軸與因果鏈：英法聯軍開港（淡水、基隆、安平、打狗）→茶葉樟腦帶動北台灣崛起→牡丹社事件（沈葆楨開山撫番）→中法戰爭（台灣建省、劉銘傳鐵路郵電）。",
      learningGoals: [
        "指出開港通商四大港口位置，並說明茶、糖、樟腦如何讓台灣經濟重心北移",
        "認識西方傳教士（馬偕、馬雅各、巴克禮）對台灣醫療與現代教育的貢獻",
        "比較沈葆楨與劉銘傳在牡丹社事件及中法戰爭後的治台新政"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },

    // ---------- 7上 社會・地理（左營國中預設：康軒版） ----------
    {
      id: "jh-7-1-social-geo-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "地理",
      unitOrder: 4,
      examPeriod: "exam1",
      coreConceptCode: "地Aa-IV-1_地Ab-IV-1",
      coreTopic: "地圖判讀、經緯度時區與台灣的地形海岸",
      keywords: ["比例尺", "經緯度", "時區換算", "等高線地形圖", "五大地形", "斷層海岸", "沙岸岩岸", "珊瑚礁"],
      publisherTitles: {
        kangxuan: "地理 第1–2章 地圖與台灣的位置／台灣的地形與海域",
        hanlin: "地理 第1–2章 認識位置與地圖／台灣的地形與海岸島嶼",
        nani: "地理 第1–2章 地圖與經緯度／台灣的地形與海岸特色"
      },
      publisherNotes: "康軒七上地理一段是國中地理最重要工具章！等高線判讀（山脊、山谷、陡坡緩坡、鞍部）、大／小比例尺比較，以及台灣東南西北四側海岸地形差異（東斷層、西沙岸、北岬灣、南珊瑚礁）必考。",
      learningGoals: [
        "熟練運用經緯度定位與每 15 度差 1 小時的東加西減時區計算",
        "讀懂等高線地形圖中的山峰、陡坡、緩坡、山谷與盆地特徵",
        "辨識台灣五大山脈走向、五大地形分布與四側海岸、離島成因（火山／珊瑚礁／大陸島）"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-1-social-geo-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "地理",
      unitOrder: 5,
      examPeriod: "exam2",
      coreConceptCode: "地Ab-IV-2_地Ab-IV-3",
      coreTopic: "台灣的氣候、天氣災害與水文河川特徵",
      keywords: ["季風氣候", "地形雨", "梅雨", "颱風", "氣候圖判讀", "荒溪型河川", "水資源分布", "集水區"],
      publisherTitles: {
        kangxuan: "地理 第3–4章 台灣的天氣與氣候／台灣的水文與水資源",
        hanlin: "地理 第3–4章 台灣的氣候與水文",
        nani: "地理 第3–4章 氣候與氣象災害／水資源與河川特色"
      },
      publisherNotes: "康軒七上地理二段重點在「氣候圖判讀」（基隆全年有雨 vs. 高雄夏雨冬乾），以及台灣河川「坡陡流急、含沙量大、流量季節變化大（南部尤甚）」的成因分析。",
      learningGoals: [
        "看懂氣溫折線與降水量柱狀氣候圖，分辨台灣南北降雨季節差異",
        "解釋東北季風、西南季風搭配中央山脈地形產生的迎風坡與背風坡效應",
        "說明台灣雖年雨量豐沛卻名列缺水地區的原因及水資源保育對策"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-1-social-geo-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "地理",
      unitOrder: 6,
      examPeriod: "exam3",
      coreConceptCode: "地Ac-IV-1_地Ac-IV-2",
      coreTopic: "台灣的人口成長、人口結構與多元族群分布",
      keywords: ["人口密度", "自然增加率", "社會增加率", "人口金字塔", "少子化", "高齡化", "扶養比", "多元族群"],
      publisherTitles: {
        kangxuan: "地理 第5–6章 台灣的人口成長與分布／人口組成與多元族群",
        hanlin: "地理 第5–6章 台灣的人口變遷與族群文化",
        nani: "地理 第5–6章 人口問題與多元文化台灣"
      },
      publisherNotes: "康軒七上地理期末常考「人口金字塔（低金字塔／彈頭型／倒金字塔）判讀」與「扶養比計算」（(幼年+老年)/壯年 × 100%），並結合台灣少子高齡化與新住民議題出素養題。",
      learningGoals: [
        "區分自然增加（出生－死亡）與社會增加（移入－移出）對人口成長的影響",
        "判讀人口金字塔形狀並計算幼年、壯年、老年比例與扶養比",
        "了解台灣人口西密東疏的分布原因及原住民、閩南、客家、新住民文化特色"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },

    // ---------- 7上 社會・公民（左營國中預設：康軒版） ----------
    {
      id: "jh-7-1-social-civ-u1",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "公民",
      unitOrder: 7,
      examPeriod: "exam1",
      coreConceptCode: "公Aa-IV-1_公Ba-IV-1",
      coreTopic: "人性尊嚴、基本人權與現代家庭型態",
      keywords: ["人性尊嚴", "基本人權", "核心家庭", "折衷家庭", "親屬關係", "血親姻親", "家暴防治"],
      publisherTitles: {
        kangxuan: "公民 第1–2章 人性尊嚴與人權保障／現代家庭與親屬關係",
        hanlin: "公民 第1–2章 人權與人性尊嚴／家庭生活與變遷",
        nani: "公民 第1–2章 基本人權與尊重／家庭型態與功能"
      },
      publisherNotes: "康軒七上公民一段常考親屬分類（自然血親、法定血親、姻親）與各種家庭型態辨識（核心、折衷、大家庭、單親、重組、頂客、隔代教養），以及保護令申請情境題。",
      learningGoals: [
        "理解人性尊嚴為普世價值，能辨識日常生活中侵害人權與歧視的行為",
        "區分直系／旁系血親、法定血親（收養）與姻親（配偶之血親等）",
        "認識家庭經濟、生育、保護照顧與教育功能，及家暴求助管道（113）"
      ],
      estimatedMinutes: 35,
      difficulty: 1
    },
    {
      id: "jh-7-1-social-civ-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "公民",
      unitOrder: 8,
      examPeriod: "exam2",
      coreConceptCode: "公Ba-IV-2_公Bb-IV-1",
      coreTopic: "性別平權、校園公共生活與學生自治",
      keywords: ["性別平等教育法", "性別刻板印象", "學生自治", "校規與正當程序", "校園霸凌防制", "學習權"],
      publisherTitles: {
        kangxuan: "公民 第3–4章 性別平等與尊重／友善校園與學生自治",
        hanlin: "公民 第3–4章 校園生活與學生權利／性別平權",
        nani: "公民 第3–4章 友善校園與性別平等"
      },
      publisherNotes: "康軒七上公民二段聚焦《性別平等教育法》與學生參與校園公共事務（班會程序、表決原則、服儀與正當法律程序），貼近國中生活情境，常以案例閱讀測驗出題。",
      learningGoals: [
        "辨別生理性別、社會性別、性別刻板印象與性騷擾／性霸凌防治觀念",
        "理解受教權與學生自治精神，認識校規制定應符合比例原則與正當程序",
        "熟悉會議規範（提案、附議、討論、表決、多數決並尊重少數）"
      ],
      estimatedMinutes: 35,
      difficulty: 1
    },
    {
      id: "jh-7-1-social-civ-u3",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "social",
      subSubject: "公民",
      unitOrder: 9,
      examPeriod: "exam3",
      coreConceptCode: "公Bc-IV-1_公Bd-IV-1",
      coreTopic: "社區與部落參與、多元文化與社會規範",
      keywords: ["社區營造", "原住民部落會議", "社會規範", "風俗習慣", "宗教道德", "法律", "志願結社", "文化相對論"],
      publisherTitles: {
        kangxuan: "公民 第5–6章 部落與社區參與／社會規範與志願結社",
        hanlin: "公民 第5–6章 社區生活與公共參與／多元文化與社會規範",
        nani: "公民 第5–6章 社區營造與多元文化／社會團體與規範"
      },
      publisherNotes: "康軒七上公民期末重點為四大社會規範比較（風俗、倫理道德、宗教、法律——唯獨法律具國家強制力），以及我族中心主義 vs. 多元文化欣賞、志願結社（非營利組織）特徵。",
      learningGoals: [
        "比較風俗習慣、倫理道德、宗教信仰與法律四種社會規範的約束力差異",
        "理解文化差異與文化平權，避免「我族中心主義」與偏見標籤",
        "說明志願結社（志工團體、公益協會）如何促進公共利益與社會資本"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },

    // ---------- 7下 全科深度單元 ----------
    {
      id: "jh-7-2-chinese-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "chinese",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Ad-IV-2_Ab-IV-4",
      coreTopic: "樂府詩與古典散文（木蘭詩／賣油翁）",
      keywords: ["木蘭詩", "樂府詩", "賣油翁", "歐陽脩", "互文", "頂真", "熟能生巧"],
      publisherTitles: {
        hanlin: "第1–3課 木蘭詩／賣油翁／現代抒情散文",
        kangxuan: "第1–3課 樂府詩選（木蘭詩）／賣油翁",
        nani: "第1–3課 木蘭詩／賣油翁與寓言說理"
      },
      publisherNotes: "三版七下皆涵蓋樂府名篇〈木蘭詩〉與歐陽脩〈賣油翁〉，必考「互文修辭（東市買駿馬，西市買鞍韉）」、「樂府與近體詩比較」及謙虛自省的寓意。",
      learningGoals: [
        "比較樂府詩與近體詩在字數、押韻、可否入樂上的異同",
        "掌握〈木蘭詩〉中的互文、排比、頂真與擬聲詞運用",
        "讀懂〈賣油翁〉人物神態刻畫與「惟手熟爾」的道理"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-2-chinese-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "chinese",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "Ab-IV-3_Ad-IV-2",
      coreTopic: "語文常識：詞性與句型判別、古典記人名篇（五柳先生傳）",
      keywords: ["四大句型", "敘事句", "表態句", "判斷句", "有無句", "五柳先生傳", "陶淵明"],
      publisherTitles: {
        hanlin: "第5–7課 五柳先生傳／語文常識：詞性與四大句型",
        kangxuan: "第5–7課 五柳先生傳／語文天地：詞性與句型",
        nani: "第5–7課 五柳先生傳／語文常識：語法與句型"
      },
      publisherNotes: "七下二段文法大魔王「中文四大句型（敘事、表態、判斷、有無）」與詞性判別是會考必考，搭配陶淵明〈五柳先生傳〉的「不」字風格與讚辭結構。",
      learningGoals: [
        "準確判斷主語＋述語構成的敘事句、表態句、判斷句與有無句",
        "分辨實詞（名動形代數副）與虛詞（介連助嘆）在文句中的功能",
        "理解陶淵明安貧樂道、不慕榮利的高潔人格與自傳寫法"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-2-chinese-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "chinese",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "Ad-IV-2_Cc-IV-1",
      coreTopic: "律詩格律、對聯應用與史傳文選（張釋之執法）",
      keywords: ["律詩", "頷聯頸聯對仗", "對聯貼法", "平仄", "張釋之執法", "史記", "司馬遷"],
      publisherTitles: {
        hanlin: "第8–10課 律詩選／張釋之執法／對聯與題辭",
        kangxuan: "第8–10課 律詩選／史記選文／對聯常識",
        nani: "第8–10課 律詩與對聯／古典史傳散文"
      },
      publisherNotes: "七下期末重點為律詩八句規則（頷聯、頸聯必須對仗）與春聯／對聯上下聯判別（仄起平收、面對大門右上左下）。",
      learningGoals: [
        "熟記律詩四聯名稱（首頷頸尾）與對仗、押韻規則",
        "能依平仄聲調正確判斷對聯的上下聯與張貼左右位置",
        "分析史傳人物對話中的說理技巧與法治公平精神"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-2-english-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "english",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "B-IV-5_C-IV-3",
      coreTopic: "一般動詞現在簡單式、第三人稱單數與助動詞 can / do / does",
      keywords: ["現在簡單式", "第三人稱單數", "do/does助動詞", "can用法", "球類運動與才藝"],
      publisherTitles: {
        hanlin: "Unit 1–2：Can You Play Basketball? / What Do You Do on Weekends?",
        kangxuan: "Unit 1–2：He Can Play the Guitar / Does She Like...?",
        nani: "Unit 1–2：I Can Swim / She Plays Tennis Every Day"
      },
      publisherNotes: "七下英語最關鍵分水嶺！學生常把 Be 動詞與一般動詞混寫（例如誤寫成 I am like...），務必反覆練習 Do / Does 造疑問句與否定句後動詞還原形。",
      learningGoals: [
        "熟記一般動詞第三人稱單數字尾變化（-s, -es, 去y加ies, has）",
        "正確區分使用 Be 動詞（形容詞／名詞）與 Do/Does 助動詞（一般動詞）",
        "靈活運用 can / can't 詢問與描述能力"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-english-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "english",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "B-IV-6_C-IV-3",
      coreTopic: "頻率副詞、日期序數、可數與不可數名詞（How many / How much）",
      keywords: ["頻率副詞", "always/usually/often/never", "序數與日期", "How many/much", "量詞單位"],
      publisherTitles: {
        hanlin: "Unit 3–4：When Is Your Birthday? / How Much Sugar Do We Need?",
        kangxuan: "Unit 3–4：How Often Do You...? / How Much Is It?",
        nani: "Unit 3–4：What's the Date Today? / How Many Apples?"
      },
      publisherNotes: "二段常考兩大細節：① 頻率副詞位置「Be後動前、簡答放前」；② 不可數名詞（water, milk, bread, juice）搭配量詞（a glass of, two pieces of）的複數變化。",
      learningGoals: [
        "正確放置頻率副詞（always, usually, often, sometimes, seldom, never）並用 How often 提問",
        "熟記月份與序數（first, second, third, fifth, ninth, twelfth）的日期寫法",
        "區分可數與不可數名詞，靈活使用 How many 與 How much 詢問數量與價格"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-2-english-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "english",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "B-IV-7_C-IV-4",
      coreTopic: "Be動詞過去式（was / were）、天氣表達與季節生活",
      keywords: ["Be動詞過去式", "was/were", "ago/yesterday/last", "天氣句型", "How is the weather", "rain/snow詞性"],
      publisherTitles: {
        hanlin: "Unit 5–6：How Was the Weather Yesterday? / Were You at Home?",
        kangxuan: "Unit 5–6：What Was the Weather Like? / Where Were You Last Night?",
        nani: "Unit 5–6：It Was Rainy Yesterday / Review of Past Be"
      },
      publisherNotes: "三段重點為過去式時間副詞搭配 was / were，以及天氣詞性轉換（rain/snow 可作名詞與動詞；rainy/snowy/windy/cloudy/sunny 為形容詞）。",
      learningGoals: [
        "熟練運用 was / were 搭配 yesterday, last night, ... ago 描述過去狀態",
        "辨別 How is the weather? 與 What is the weather like? 兩種問法",
        "正確區分 It rains a lot / It is rainy / We have a lot of rain 三種句型"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-math-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "A-7-4_A-7-5_G-7-1",
      coreTopic: "二元一次聯立方程式與直角坐標平面",
      keywords: ["二元一次聯立方程式", "代入消去法", "加減消去法", "直角坐標", "象限", "方程式圖形"],
      publisherTitles: {
        nani: "第1–2章 二元一次聯立方程式／直角坐標與二元一次方程式的圖形",
        kangxuan: "第1–2章 二元一次聯立方程式／直角坐標與圖形",
        hanlin: "第1–2章 二元一次聯立方程式／直角坐標平面與圖形"
      },
      publisherNotes: "七下數學開學即進入核心代數與坐標幾何！重點在熟練加減消去法解聯立、兩直線交點即聯立解，以及平行 x/y 軸直線方程式的判讀。",
      learningGoals: [
        "熟練使用代入消去法與加減消去法求解二元一次聯立方程式與應用題",
        "判別直角坐標平面四個象限與坐標軸上點的正負符號特徵",
        "畫出 ax + by = c 的直線圖形並求出與兩軸交點及圍成三角形面積"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-2-math-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "N-7-9_A-7-7",
      coreTopic: "比與比例式、正比與反比、一元一次不等式",
      keywords: ["比值", "內項乘積等於外項乘積", "參數設r法", "正比", "反比", "一元一次不等式", "同乘負數變號"],
      publisherTitles: {
        nani: "第3–4章 比例／一元一次不等式",
        kangxuan: "第3–4章 比與比例式／一元一次不等式",
        hanlin: "第3–4章 比例／一元一次不等式"
      },
      publisherNotes: "二段兩大核心：比例式善用設 x = ar、y = br 解題；不等式切記「左右同乘或同除以負數，不等號方向必須反轉」，並熟練數線空心／實心點圖示。",
      learningGoals: [
        "活用比例式性質與參數設法解決混合濃度、調配與人數增減問題",
        "分辨正比（y = kx）與反比（xy = k）的代數關係與生活實例",
        "正確解一元一次不等式，並在數線上標記解的範圍與處理至少／至多應用題"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-2-math-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "D-7-1_D-7-2_S-7-1",
      coreTopic: "統計圖表、平均數中位數眾數與線對稱・三視圖",
      keywords: ["長條圖折線圖圓形圖", "算術平均數", "中位數", "眾數", "線對稱圖形", "三視圖"],
      publisherTitles: {
        nani: "第5–6章 統計／生活中的幾何（線對稱與三視圖）",
        kangxuan: "第5–6章 統計圖表與資料分析／線對稱與三視圖",
        hanlin: "第5–6章 統計資料處理／幾何圖形與三視圖"
      },
      publisherNotes: "七下期末相對親民但暗藏細節：求中位數前必須先「由小到大排序」，偶數筆資料取中間兩數平均；三視圖要會從立體積木畫出前視、右視與上視圖。",
      learningGoals: [
        "讀懂次數分配直方圖、折線圖與累積圖表並分析資料趨勢",
        "正確計算與比較平均數、中位數（不受極端值影響）與眾數",
        "找出線對稱圖形的對稱軸與對稱點，並繪製立體圖形的三視圖"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-science-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "science",
      subSubject: "生物",
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Da-IV-4_Fc-IV-1",
      coreTopic: "細胞分裂、減數分裂、生殖方式與遺傳法則",
      keywords: ["染色體", "細胞分裂", "減數分裂", "無性生殖", "有性生殖", "孟德爾遺傳", "棋盤方格", "ABO血型", "性聯遺傳"],
      publisherTitles: {
        nani: "第1–2章 生殖／遺傳",
        kangxuan: "第1–2章 生殖／遺傳",
        hanlin: "第1–2章 生物的生殖／遺傳"
      },
      publisherNotes: "七下生物一段是整個國中生物最具邏輯計算性的單元！必考細胞分裂（複製1次分裂1次，2n→2n）與減數分裂（複製1次分裂2次，2n→n）比較，以及棋盤方格推算顯隱性機率。",
      learningGoals: [
        "完整比較細胞分裂與減數分裂的染色體數目、分裂次數與產生子細胞數",
        "分辨分裂生殖、出芽生殖、營養器官繁殖與有性生殖（開花植物與卵生胎生）",
        "運用孟德爾遺傳法則與棋盤方格計算性狀表現機率、人類性別與 ABO 血型遺傳"
      ],
      estimatedMinutes: 50,
      difficulty: 3
    },
    {
      id: "jh-7-2-science-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "science",
      subSubject: "生物",
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "Ge-IV-1_Fc-IV-2",
      coreTopic: "生物的演化、化石證據與現代生物分類",
      keywords: ["達爾文天擇說", "化石與地質年代", "二名法", "學名", "五界分類", "原核原生菌物", "植物界", "動物界"],
      publisherTitles: {
        nani: "第3–4章 演化與生物多樣性／形形色色的生物（分類）",
        kangxuan: "第3–4章 演化與化石／認識生物（分類與五界）",
        hanlin: "第3–4章 演化／形形色色的生物"
      },
      publisherNotes: "二段涵蓋達爾文天擇說四步驟（遺傳變異→過度繁殖→生存競爭→適者生存）、林奈二名法（屬名大寫＋種小名小寫，斜體或底線）以及維管束／種子／脊索動物分類檢索表。",
      learningGoals: [
        "比較拉馬克用進廢退說與達爾文天擇說的差異，並由化石推測古環境",
        "正確判讀二名法學名與界門綱目科屬種的親緣遠近關係",
        "歸納五大界特徵，並比較苔蘚、蕨類、裸子、被子植物與各門動物特徵"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-2-science-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "science",
      subSubject: "生物",
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "Ma-IV-1_Mb-IV-1",
      coreTopic: "生態系能量流動、物質循環與人類環境保育",
      keywords: ["族群群集生態系", "捉放法", "生產者消費者分解者", "食物網", "能量塔十分之一定律", "碳循環", "外來入侵種", "生物多樣性"],
      publisherTitles: {
        nani: "第5–6章 生態系／人類與環境",
        kangxuan: "第5–6章 生態系／生物多樣性與保育",
        hanlin: "第5–6章 生態系／人與自然環境"
      },
      publisherNotes: "期末必考捉放法估算族群數量公式、能量在食物鏈中單向遞減（無法循環）而碳元素可循環，以及生物放大作用（重金屬在高階消費者累積）與外來種威脅。",
      learningGoals: [
        "分辨個體、族群、群集與生態系層次，並用捉放法估算族群大小",
        "區分共生（互利、片利、寄生）、競爭與掠食等交互作用",
        "解釋食物網能量流動、碳循環及生物多樣性（遺傳、物種、生態系）保育意義"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-hist-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "歷Bd-IV-1_歷Bd-IV-2",
      coreTopic: "日治時期的殖民統治、政治社會運動與經濟開發",
      keywords: ["馬關條約", "台灣總督府", "六三法", "保甲制度", "無方針內地延長皇民化", "台灣文化協會", "嘉南大圳", "八田與一"],
      publisherTitles: {
        kangxuan: "歷史 第1–2章 日治時期的政治與社會運動／經濟與文化變遷",
        hanlin: "歷史 第1–2章 日治時期的殖民統治與經濟建設",
        nani: "歷史 第1–2章 日治時期的政治變遷與農工發展"
      },
      publisherNotes: "七下歷史一段聚焦日治 50 年三階段統治政策（無方針主義→內地延長主義→皇民化運動）、台灣議會設置請願運動（林獻堂、蔣渭水），以及「工業日本、農業台灣」與嘉南大圳。",
      learningGoals: [
        "整理日治三階段治台政策與對應歷史背景（如一次大戰民族自決、中日戰爭）",
        "認識霧社事件（莫那魯道）與非武裝抗日組織（台灣文化協會、台灣民眾黨）",
        "分析日治時期土地調查、糖業會社、嘉南大圳與現代衛生守時觀念的雙面影響"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-hist-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "歷Be-IV-1_歷Be-IV-2",
      coreTopic: "戰後台灣政治變遷、二二八事件、戒嚴與民主化歷程",
      keywords: ["二二八事件", "戒嚴時期", "白色恐怖", "美麗島事件", "解除戒嚴", "國會全面改選", "總統直選", "政黨輪替"],
      publisherTitles: {
        kangxuan: "歷史 第3–4章 戰後台灣的政治變遷／外交與兩岸關係",
        hanlin: "歷史 第3–4章 戰後政治民主化與國際關係",
        nani: "歷史 第3–4章 戰後台灣的政治發展與外交演變"
      },
      publisherNotes: "二段必考戰後民主化關鍵年表：1947 二二八事件 → 1949 戒嚴 → 1979 美麗島事件 → 1987 解嚴 → 1991 終止動員戡亂 → 1996 總統民選 → 2000 首次政黨輪替。",
      learningGoals: [
        "梳理戰後從威權戒嚴走向自由民主與政黨輪替的關鍵里程碑",
        "了解冷戰格局下中美協防條約、1971 退出聯合國與台美斷交的外交轉折",
        "認識兩岸關係從軍事對峙（古寧頭、八二三）走向開放探親與經貿交流的演變"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-hist-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "歷史",
      unitOrder: 3,
      examPeriod: "exam3",
      coreConceptCode: "歷Be-IV-3",
      coreTopic: "戰後台灣經濟奇蹟、土地改革與多元社會發展",
      keywords: ["三七五減租", "耕者有其田", "進口替代", "出口導向", "加工出口區", "十大建設", "新竹科學園區", "亞洲四小龍"],
      publisherTitles: {
        kangxuan: "歷史 第5–6章 戰後經濟轉型與起飛／多元社會與文化",
        hanlin: "歷史 第5–6章 戰後經濟發展與社會變遷",
        nani: "歷史 第5–6章 經濟奇蹟與當代台灣社會"
      },
      publisherNotes: "期末高頻考點：台灣經濟發展階段排序（1950s 土地改革與進口替代 → 1960s 出口導向與高雄加工出口區 → 1970s 十大建設重工業 → 1980s 新竹科高科技產業），高雄左營楠梓加工區亦為絕佳在地連結！",
      learningGoals: [
        "按時間順序排列土地改革、進口替代、出口導向、十大建設與高科技產業政策",
        "說明美援、加工出口區與九年國民義務教育對台灣經濟奇蹟的貢獻",
        "探討經濟起飛後衍生的環境保育、原住民正名與多元文化社會運動"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-geo-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "地理",
      unitOrder: 4,
      examPeriod: "exam1",
      coreConceptCode: "地Ad-IV-1_地Ad-IV-2",
      coreTopic: "台灣第一級產業（農林漁牧）與第二級產業（工業轉型）",
      keywords: ["精緻農業", "休閒農業", "農產品產銷履歷", "工業區位", "勞力密集", "高科技科學園區", "產業外移"],
      publisherTitles: {
        kangxuan: "地理 第1–2章 台灣的農業轉型／工業發展與區位",
        hanlin: "地理 第1–2章 台灣的第一級與第二級產業",
        nani: "地理 第1–2章 台灣的農林漁牧與工業變遷"
      },
      publisherNotes: "七下地理一段重點在「工業區位選擇」（原料、動力、勞工、市場、交通、政策，例如水泥近原料、半導體近人才與科學園區）以及台灣加入 WTO 後的農業轉型策略。",
      learningGoals: [
        "分析台灣農業小農經營困境與轉型精緻、有機、休閒農業的作法",
        "判別不同類型工廠（原料導向、市場導向、勞力導向、技術導向）的設廠區位",
        "認識台灣從代工製造走向半導體與綠能科技產業聚落的歷程"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-geo-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "地理",
      unitOrder: 5,
      examPeriod: "exam2",
      coreConceptCode: "地Ad-IV-3_地Ae-IV-1",
      coreTopic: "台灣第三級產業、國際貿易與交通聚落網絡",
      keywords: ["第三級產業", "出超與入超", "海運與空運", "高鐵一日生活圈", "中地等級", "都市化", "城鄉差距"],
      publisherTitles: {
        kangxuan: "地理 第3–4章 服務業與國際貿易／交通革新與聚落發展",
        hanlin: "地理 第3–4章 商業貿易與交通運輸聚落",
        nani: "地理 第3–4章 服務業貿易與都市聚落演變"
      },
      publisherNotes: "二段必考貿易順差（出超）／逆差（入超）判讀、各種運輸方式特性（海運運量大運費低、空運快速高單價），以及聚落因交通改變而興衰（如鐵路／高鐵帶動左營新都心）。",
      learningGoals: [
        "區分順差（出超）與逆差（入超），了解台灣出口主力為電子資通訊產品",
        "比較公路、鐵路、高鐵、海運與空運的運量、速度與適用貨品",
        "分析都市化過程造成的城鄉差距與都會區交通、房價問題"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-geo-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "地理",
      unitOrder: 6,
      examPeriod: "exam3",
      coreConceptCode: "地Ae-IV-2_地Af-IV-1",
      coreTopic: "台灣四大區域特色、離島發展與國土永續規劃",
      keywords: ["北部區域", "中部區域", "南部區域", "東部區域", "金馬離島", "區域均衡", "國土計畫", "環境永續"],
      publisherTitles: {
        kangxuan: "地理 第5–6章 台灣的區域發展與特色／國土規劃與永續",
        hanlin: "地理 第5–6章 區域特色與區域均衡發展",
        nani: "地理 第5–6章 台灣的四大區域與永續家園"
      },
      publisherNotes: "期末總整台灣北、中、南、東四大區域及離島之產業地形特色（如南部區域熱帶農產、石化重工業、高雄港與南科／亞灣區轉型），常搭配地圖定位出題。",
      learningGoals: [
        "歸納北、中、南、東四大區域與金門、馬祖、澎湖的地形氣候與產業強項",
        "討論區域發展不均的成因與改善對策（交通平權、地方創生）",
        "結合自然災害與土地利用，理解台灣國土保育與永續發展原則"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-civ-u1",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "公民",
      unitOrder: 7,
      examPeriod: "exam1",
      coreConceptCode: "公Ca-IV-1_公Cb-IV-1",
      coreTopic: "國家的組成、民主憲政與中央政府五院體制",
      keywords: ["國家四要素", "主權", "權力分立制衡", "總統職權", "行政立法司法考試監察", "覆議", "不信任案"],
      publisherTitles: {
        kangxuan: "公民 第1–2章 國家與民主憲政／中央政府的組織與職權",
        hanlin: "公民 第1–2章 國家主權與憲政體制／中央五院運作",
        nani: "公民 第1–2章 民主國家與中央政府體制"
      },
      publisherNotes: "七下公民一段大魔王！務必畫出「總統＋五院（行政、立法、司法、考試、監察）」權力制衡關係圖，特別常考「行政院提覆議 vs. 立法院提不信任案（倒閣）與總統解散立法院」流程。",
      learningGoals: [
        "掌握國家四要素（人民、領土、政府、主權）與民主國家的主權在民原則",
        "熟記總統與五院的核心職權（如預算案行政院編、立法院審、監察院審計部決算）",
        "理解水平分權制衡機制：覆議、質詢、倒閣、彈劾與大法官憲法法庭釋憲"
      ],
      estimatedMinutes: 45,
      difficulty: 3
    },
    {
      id: "jh-7-2-social-civ-u2",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "公民",
      unitOrder: 8,
      examPeriod: "exam2",
      coreConceptCode: "公Cb-IV-2_公Cc-IV-1",
      coreTopic: "地方政府自治、政黨政治與利益團體",
      keywords: ["垂直分權", "均權制度", "直轄市與縣市", "地方議會", "政黨功能", "利益團體", "遊說"],
      publisherTitles: {
        kangxuan: "公民 第3–4章 地方政府與自治／政黨與利益團體",
        hanlin: "公民 第3–4章 地方自治運作／政黨政治與公民團體",
        nani: "公民 第3–4章 地方政府職權／政黨與利益團體"
      },
      publisherNotes: "二段必考「中央 vs. 地方均權制（全國一致歸中央、因地制宜歸地方）」、「直轄市（六都含高雄市）下轄區為派出機關、區長官派」及「政黨 vs. 利益團體（是否提名候選人爭取執政）」比較。",
      learningGoals: [
        "分辨直轄市（如高雄市）與一般縣市的層級差異及行政／立法監督關係",
        "判斷各項公共事務（國防外交、路燈垃圾清運、公車捷運）的權責歸屬",
        "比較政黨與利益團體在成立目的、影響政策方式上的關鍵差別"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    },
    {
      id: "jh-7-2-social-civ-u3",
      stage: "jh",
      grade: 7,
      semester: 2,
      subject: "social",
      subSubject: "公民",
      unitOrder: 9,
      examPeriod: "exam3",
      coreConceptCode: "公Cd-IV-1_公Ce-IV-1",
      coreTopic: "選舉制度、公民投票與公共政策參與",
      keywords: ["選舉四原則", "普通平等直接無記名", "單一選區兩票制", "公民投票", "罷免", "媒體識讀", "公共意見"],
      publisherTitles: {
        kangxuan: "公民 第5–6章 選舉與政治參與／公共意見與媒體識讀",
        hanlin: "公民 第5–6章 選舉投票制度／公民參與公共事務",
        nani: "公民 第5–6章 選舉與罷免公投／媒體與公共意見"
      },
      publisherNotes: "期末高頻考點：選舉四原則（普通、平等、直接、無記名）實例判讀、年滿 20 歲選舉權 vs. 年滿 18 歲公投權、立委單一選區兩票制（區域＋政黨票 5% 門檻）。",
      learningGoals: [
        "熟記選舉四原則並能辨別賄選、亮票、代領選票分別違反哪項原則",
        "區分選舉、罷免、創制、複決（公投）四種參政權與法定年齡門檻",
        "培養媒體識讀能力，能查證假訊息並理性表達公共意見"
      ],
      estimatedMinutes: 40,
      difficulty: 2
    }
  ];

  // =========================================================================
  // 二、國小五年級（5年級）上／下學期極度詳盡單元庫（對應勝利國小預設版本）
  // =========================================================================
  var GRADE_5_UNITS = [
    // ---------- 5上 國語（勝利國小預設：康軒版） ----------
    {
      id: "es-5-1-chinese-u1",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Ad-III-1_Ac-III-3",
      coreTopic: "記敘文敘事脈絡、四字成語與摹寫譬喻修辭",
      keywords: ["記敘文結構", "感官摹寫", "譬喻修辭", "成語運用", "字音字形", "摘要大意"],
      publisherTitles: {
        kangxuan: "第一單元 成長與視野（第1–3課 記敘抒情與閱讀策略）",
        hanlin: "第一單元 發現與觀察（第1–3課 記敘文與細節描寫）",
        nani: "第一單元 生命之歌（第1–3課 敘事與情感表達）"
      },
      publisherNotes: "康軒五上前半學期首單元著重由「事件起因→經過→結果」整理自然段與意義段，並訓練從文章脈絡推論語詞與四字成語意義。",
      learningGoals: [
        "熟練各課生字詞語、形近字與多音字辨析（期中必考國字注音與改錯）",
        "找出記敘文的人事時地物與中心主旨，練習用一句話摘要段落大意",
        "辨識視覺、聽覺、嗅覺摹寫與譬喻、排比修辭並仿寫造句"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-chinese-u2",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "Ad-III-2_Bc-III-1",
      coreTopic: "自然觀察說明文、條列結構與科普閱讀理解",
      keywords: ["說明文", "舉例說明", "比較說明", "數據圖表", "因果句型", "科普閱讀"],
      publisherTitles: {
        kangxuan: "第二單元 自然與科學探索（第4–6課 說明文與觀察筆記）",
        hanlin: "第二單元 科學的奧祕（第4–6課 說明文結構分析）",
        nani: "第二單元 探索自然（第4–6課 科普閱讀與說明方法）"
      },
      publisherNotes: "康軒五上期中範圍常包含自然生態或科普說明文，評量重點在「找出文章使用了哪些說明方法（舉例、分類、比較、列數字）」與句型改寫（因為…所以…／不但…而且…）。",
      learningGoals: [
        "分辨記敘文與說明文在寫作目的與文章結構上的差異",
        "畫出說明文的心智圖或表格，整理關鍵知識點",
        "靈活運用遞進、因果、轉折等關聯複句完成句子重組與照樣造句"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-chinese-u3",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "Ad-III-1_Ab-III-5",
      coreTopic: "古典詩詞欣賞、成語典故與歷史人物故事",
      keywords: ["唐詩宋詞", "古詩翻譯", "成語典故", "人物刻畫", "文言短篇", "閱讀推論"],
      publisherTitles: {
        kangxuan: "第三單元 詩情與典故（第7–9課 古典詩詞與人物故事）",
        hanlin: "第三單元 古今智慧（第7–9課 詩詞選讀與歷史故事）",
        nani: "第三單元 經典與人物（第7–9課 古詩與人物傳記）"
      },
      publisherNotes: "康軒五上期末開始銜接古典詩詞與簡易文言典故！建議搭配「學習吧」聽朗讀語調，並理解古今詞義差別與詩中表達的季節／思鄉情懷。",
      learningGoals: [
        "讀懂課本古詩詞字面與弦外之音，辨識詩作抒發的情感與意境",
        "透過人物的對話、動作與心理描寫推論角色性格特質",
        "熟記與課文相關的歷史成語典故及正確使用情境"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-chinese-u4",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "chinese",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "Ad-III-3_Bc-III-2",
      coreTopic: "議論文入門（論點、論據、論證）與多元閱讀素養",
      keywords: ["議論文", "論點論據", "正反舉例", "設問修辭", "語病修改", "閱讀測驗"],
      publisherTitles: {
        kangxuan: "第四單元 思辨與關懷（第10–12課 議論文入門與語文天地）",
        hanlin: "第四單元 思考的力量（第10–12課 論說文與閱讀統整）",
        nani: "第四單元 觀點與對話（第10–12課 說理文章與寫作）"
      },
      publisherNotes: "五上期末首度系統接觸「議論文三要素（論點、論據、論證）」與標點符號綜合運用，是銜接小六與國中作文的重要里程碑。",
      learningGoals: [
        "在議論文中標出作者的核心主張（論點）與舉例／名言（論據）",
        "分辨設問修辭中的提問、激問與疑問，並能修正句子中的常見語病",
        "完成長篇生活情境閱讀測驗，精準定位題幹證據"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },

    // ---------- 5上 數學（勝利國小預設：翰林版） ----------
    {
      id: "es-5-1-math-u1",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "N-5-1_N-5-2",
      coreTopic: "折線圖、大數乘除估算與多位小數加減",
      keywords: ["折線圖", "大數乘除", "多位小數", "千分位", "小數加減直式", "數線"],
      publisherTitles: {
        hanlin: "第1單元 折線圖／第2單元 倍數與因數前導（康軒為多位小數與加減）",
        kangxuan: "第1單元 多位小數與加減",
        nani: "第1單元 小數的加減／大數乘除"
      },
      publisherNotes: "注意版本順序微調！翰林五上第 1 單元先教「折線圖」（或多位小數置於第 9 單元），康軒與南一則將「多位小數加減」排在開學首單元；期中前均會完成大數與圖表基礎。",
      learningGoals: [
        "看懂並繪製含省略符號的折線圖，判斷數據升降趨勢",
        "理解千分位與萬分位小數的位值概念，熟練小數點對齊之直式加減",
        "熟練多位數乘以／除以二、三位數之直式計算與末位有 0 的簡算"
      ],
      estimatedMinutes: 30,
      difficulty: 1
    },
    {
      id: "es-5-1-math-u2",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "N-5-3",
      coreTopic: "因數、公因數與倍數、公倍數",
      keywords: ["因數", "公因數", "最大公因數", "倍數", "公倍數", "最小公倍數", "倍數判別法"],
      publisherTitles: {
        hanlin: "第2單元 倍數與因數",
        kangxuan: "第2單元 因數與公因數／第3單元 倍數與公倍數",
        nani: "第2單元 因數與倍數"
      },
      publisherNotes: "五上期中大魔王單元！翰林、康軒、南一全數列為期中核心。務必教孩子區分「求因數（把大數平分，答案比原數小）」與「求倍數（越乘越大，如幾天後再相遇）」。",
      learningGoals: [
        "能有系統地成對列出一個數的所有因數，絕不遺漏",
        "熟記 2、3、5、10 的倍數快速判別法",
        "正確區分生活應用題該求公因數（平分／剪成最大正方形）還是公倍數（同時出發相遇／排成正方形）"
      ],
      estimatedMinutes: 35,
      difficulty: 3
    },
    {
      id: "es-5-1-math-u3",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam1",
      coreConceptCode: "S-5-1_S-5-3",
      coreTopic: "平面圖形（三角形性質、多邊形內角和與扇形）",
      keywords: ["三角形三邊關係", "內角和180度", "正多邊形", "扇形", "圓心角", "幾分之幾圓"],
      publisherTitles: {
        hanlin: "第3單元 平面圖形（三角形與多邊形・扇形）",
        kangxuan: "第5單元 多邊形與扇形",
        nani: "第3單元 多邊形與扇形"
      },
      publisherNotes: "翰林五上期中涵蓋「三角形兩邊和大於第三邊」、「三角形內角和 180°」、「多邊形內角和公式」與「扇形圓心角（360° 乘以幾分之幾）」；康軒排在第 5 單元（部分學校歸期中或期末）。",
      learningGoals: [
        "活用「三角形任意兩邊和大於第三邊」判斷三線段能否圍成三角形",
        "利用分割三角形計算四邊形(360°)、五邊形(540°)、六邊形(720°)的內角和",
        "認識扇形組成（兩半徑與一弧），換算幾分之幾圓與圓心角度數"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-math-u4",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam1",
      coreConceptCode: "N-5-4",
      coreTopic: "擴分、約分、通分與異分母分數比大小",
      keywords: ["擴分", "約分", "通分", "等值分數", "異分母比大小", "最簡分數"],
      publisherTitles: {
        hanlin: "第4單元 擴分、約分和通分",
        kangxuan: "第4單元 擴分、約分和通分",
        nani: "第4單元 擴分、約分和通分"
      },
      publisherNotes: "三大版本 100% 同步排在第 4 單元（期中範圍）！這是後半學期「異分母分數加減」的必備地基，重點在於善用公倍數快速找到公分母。",
      learningGoals: [
        "理解分子與分母同乘或同除不為 0 的數時，分數值不變（等值分數）",
        "熟練利用公因數將分數約分，並用公倍數將異分母分數通分",
        "比較兩個或三個異分母分數的大小（含與 1/2 比較或通分比較）"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-math-u5",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 5,
      examPeriod: "exam2",
      coreConceptCode: "N-5-4_R-5-1",
      coreTopic: "異分母分數的加減與整數四則運算（分配律・結合律）",
      keywords: ["異分母分數加減", "帶分數借位減法", "整數四則運算", "先乘除後加減", "分配律", "併式"],
      publisherTitles: {
        hanlin: "第5單元 異分母分數的加減／第6單元 整數四則運算",
        kangxuan: "第6單元 異分母分數的加減／第7單元 整數四則運算",
        nani: "第5單元 異分母分數的加減／第6單元 整數四則運算"
      },
      publisherNotes: "勝利國小（翰林版）五上期末前半重頭戲！異分母帶分數「不夠減要向整數借 1」與整數四則「善用分配律（如 99 × 35）簡化計算」是最常失分題型。",
      learningGoals: [
        "熟練異分母真分數、假分數與帶分數的通分加減與借位運算",
        "遵守有括號先算、先乘除後加減規則，將兩步驟問題列成一個併式",
        "靈活運用交換律、結合律與分配律進行快速巧算"
      ],
      estimatedMinutes: 35,
      difficulty: 3
    },
    {
      id: "es-5-1-math-u6",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 6,
      examPeriod: "exam2",
      coreConceptCode: "S-5-2",
      coreTopic: "面積計算（平行四邊形、三角形、梯形與複合圖形）",
      keywords: ["平行四邊形面積", "三角形面積", "梯形面積", "底與高垂直", "等底同高", "複合圖形面積"],
      publisherTitles: {
        hanlin: "第7單元 面積（平行四邊形・三角形・梯形）",
        kangxuan: "第8單元 面積",
        nani: "第7單元 面積"
      },
      publisherNotes: "五上期末必考幾何單元！孩子最容易忘記三角形與梯形要「除以 2」，以及在鈍角三角形／斜擺平行四邊形中找錯「垂直的高」（外部高）。",
      learningGoals: [
        "透過切割重組理解平行四邊形（底×高）、三角形（底×高÷2）與梯形（(上底+下底)×高÷2）公式由來",
        "準確辨認鈍角三角形與平行四邊形對應底邊的高（含圖形外部的高）",
        "運用等底同高性質及切割／填補法算出道路或複合圖形著色面積"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },
    {
      id: "es-5-1-math-u7",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "math",
      subSubject: null,
      unitOrder: 7,
      examPeriod: "exam2",
      coreConceptCode: "N-5-16_S-5-4",
      coreTopic: "時間的乘除計算、多位小數與線對稱圖形",
      keywords: ["時間乘法", "時間除法", "60進位24進位", "線對稱圖形", "對稱軸", "對稱點與對稱邊"],
      publisherTitles: {
        hanlin: "第8單元 時間的乘除／第9單元 多位小數／第10單元 柱體錐體與球（或線對稱）",
        kangxuan: "第9單元 時間的乘除／第10單元 線對稱圖形",
        nani: "第8單元 時間的乘除／第9單元 線對稱圖形"
      },
      publisherNotes: "五上期末壓軸！時間乘除務必注意「1日=24時、1時=60分、1分=60秒」的進退位，以及「時間除以時間（求幾次／幾段，要化成相同最小單位再除）」；線對稱要會畫出完整對稱圖形。",
      learningGoals: [
        "熟練日、時、分、秒複名數的乘法進位與除法借位計算",
        "分辨「總時間 ÷ 次數 = 每次時間」與「總時間 ÷ 每次時間 = 次數」兩種除法題型",
        "找出常見平面圖形的對稱軸數目，並依格子點畫出線對稱圖形的另一半"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },

    // ---------- 5上 英語（勝利國小預設：翰林版 Here We Go 5） ----------
    {
      id: "es-5-1-english-u1",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "B-III-1_C-III-1",
      coreTopic: "星期詢問、學校科目與每週行程表達",
      keywords: ["What day is today", "Monday to Sunday", "星期單字", "on Monday", "學校科目", "自然發音"],
      publisherTitles: {
        hanlin: "Here We Go 5 Unit 1：What Day Is Today?（星期與每日活動）",
        kangxuan: "Wonder World 5 Unit 1：What Day Is Today? / School Subjects",
        nani: "Super Fun 5 Unit 1：It's Monday!（星期詢問與科目）",
        hess: "Follow Me / Darbie 5：Days of the Week",
        joy: "Magic Joy 5：What Day Is It Today?"
      },
      publisherNotes: "勝利國小使用翰林《Here We Go 5》！Unit 1 主打星期一到星期日的完整拼寫與縮寫（首字母必大寫、前接介系詞 on），以及 What day is today? / It's Wednesday. 問答。",
      learningGoals: [
        "正確拼讀 Sunday 到 Saturday 七個星期單字（注意 Wednesday、Thursday 拼法）",
        "熟練問答 What day is today? 與 Is today Friday? 並正確使用介系詞 on",
        "搭配 Cool English 課本戰力提升包完成 Unit 1 聽力與字彙闖關"
      ],
      estimatedMinutes: 25,
      difficulty: 1
    },
    {
      id: "es-5-1-english-u2",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "B-III-2_C-III-1",
      coreTopic: "時間詢問與日常作息句型（What time do you...?）",
      keywords: ["What time do you", "get up", "go to school", "go to bed", "at 7:00", "日常作息"],
      publisherTitles: {
        hanlin: "Here We Go 5 Unit 2：What Time Do You Get Up?（日常作息與時刻）",
        kangxuan: "Wonder World 5 Unit 2：What Time Do You Go to School?",
        nani: "Super Fun 5 Unit 2：My Daily Routine（時間與作息）",
        hess: "Follow Me / Darbie 5：Daily Routines & Time",
        joy: "Magic Joy 5：What Time Do You Get Up?"
      },
      publisherNotes: "翰林 Here We Go 5 期中核心句型！重點在「What time do you + 原形動詞?」與「I + 動詞 + at + 時刻.」，同時留意第三人稱單數（does he/she / gets up）的變化。",
      learningGoals: [
        "熟記日常作息片語（get up, go to school, go home, do homework, take a shower, go to bed）",
        "區分 What time is it?（問現在幾點）與 What time do you get up?（問幾點做某事）",
        "正確在具體時刻前加上介系詞 at（如 at six thirty）"
      ],
      estimatedMinutes: 25,
      difficulty: 2
    },
    {
      id: "es-5-1-english-u3",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "B-III-2_C-III-2",
      coreTopic: "課後休閒活動、喜好表達與現在簡單式問答",
      keywords: ["What do you do after school", "play basketball", "listen to music", "surf the Internet", "does he/she", "第三人稱單數"],
      publisherTitles: {
        hanlin: "Here We Go 5 Unit 3：What Do You Do After School?（課後休閒活動）",
        kangxuan: "Wonder World 5 Unit 3：What Do You Do in Your Free Time?",
        nani: "Super Fun 5 Unit 3：After-School Activities",
        hess: "Follow Me / Darbie 5：Hobbies & Free Time",
        joy: "Magic Joy 5：Free Time Activities"
      },
      publisherNotes: "翰林 Here We Go 5 期末前半主打課後休閒片語（play baseball, watch TV, read comic books, walk the dog 等）與助動詞 do / does 搭配問答。",
      learningGoals: [
        "熟記常見課後休閒活動動詞片語與自然發音拼讀規則",
        "正確轉換第一／二人稱（do you）與第三人稱單數（does he / she）問答句",
        "聽懂簡短課後行程對話並能口說介紹自己一週的課後活動"
      ],
      estimatedMinutes: 25,
      difficulty: 2
    },
    {
      id: "es-5-1-english-u4",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "english",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "B-III-3_C-III-2",
      coreTopic: "所有格詢問（Whose...）、衣物物品歸屬與節慶文化",
      keywords: ["Whose cap is this", "所有格", "my/your/his/her", "衣物配件單字", "this/that/these/those", "感恩節與聖誕節"],
      publisherTitles: {
        hanlin: "Here We Go 5 Unit 4 & Culture：Whose Cap Is This?（物品歸屬與節慶文化）",
        kangxuan: "Wonder World 5 Unit 4：Whose Glasses Are These? / Culture",
        nani: "Super Fun 5 Unit 4：Whose Bag Is It? & Festivals",
        hess: "Follow Me / Darbie 5：Clothes & Whose...",
        joy: "Magic Joy 5：Whose Shoes Are Those?"
      },
      publisherNotes: "翰林 Here We Go 5 期末壓軸！常考「單數 Whose cap is this? → It's my cap.」與「複數 Whose shoes are these? → They're Tom's shoes.」單複數一致，以及人名所有格（'s）。",
      learningGoals: [
        "熟記常見衣物配件單字（cap, jacket, glasses, shoes, socks, umbrella, workbook）並分辨單複數",
        "精準配對單數（is this / It's）與複數（are these / They're）的 Whose 問答",
        "認識萬聖節、感恩節或聖誕節等西方節慶文化單字與祝福用語"
      ],
      estimatedMinutes: 25,
      difficulty: 2
    },

    // ---------- 5上 自然科學（勝利國小預設：康軒版） ----------
    {
      id: "es-5-1-science-u1",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "science",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "INc-III-11_INd-III-9",
      coreTopic: "太陽的視運動、高度角測量與四季日照變化",
      keywords: ["太陽高度角", "方位角", "竿影實驗", "東升西落", "春夏秋冬太陽軌跡", "日晷", "太陽能"],
      publisherTitles: {
        kangxuan: "第1單元 觀測太陽（方位・高度角・四季軌跡）",
        hanlin: "第1單元 太陽的規律（影長與高度角變化）",
        nani: "第1單元 太陽的位置與四季"
      },
      publisherNotes: "康軒五上自然第 1 單元！必考「影子方向永遠與太陽方位相反」、「太陽高度角越大，影子越短（正午最短）」，以及台灣夏至太陽偏北升落（日長夜短、正午高度角最高）vs. 冬至偏南升落。",
      learningGoals: [
        "學會使用指北針與高度角觀測器測量並記錄太陽的方位與高度角",
        "歸納一天中影子長度與方向的變化規律（早晚影長、正午影短）",
        "比較春分、夏至、秋分、冬至四個節氣的太陽運行軌跡、白晝長短與氣溫關聯"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-science-u2",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "science",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "INa-III-6_INb-III-5",
      coreTopic: "植物的世界（根莖葉花果實構造、水運輸與繁殖方式）",
      keywords: ["軸根鬚根", "葉脈與葉序", "蒸散作用", "花朵構造", "授粉與果實傳播", "營養器官繁殖", "蕨類孢子"],
      publisherTitles: {
        kangxuan: "第2單元 植物的世界（構造機能・繁殖・分類）",
        hanlin: "第2單元 植物的奧祕（根莖葉花果與繁殖）",
        nani: "第2單元 植物世界面面觀"
      },
      publisherNotes: "康軒五上期中第 2 單元，重點銜接國中生物基礎！常考「芹菜染紅水實驗（證實莖具運輸水分功能）」、「套塑膠袋證實葉片蒸散作用」以及落地生根（葉）、馬鈴薯（莖）、地瓜（根）等無性繁殖配對。",
      learningGoals: [
        "比較軸根與鬚根、氣生根／儲藏根、攀緣莖與塊莖等特化構造功能",
        "設計並解釋植物水分運輸（染色實驗）與葉片蒸散作用實驗結果",
        "分類種子傳播方式（風力、水力、動物、自力彈開）與根莖葉營養繁殖實例"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-science-u3",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "science",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "INa-III-3_INe-III-2",
      coreTopic: "水溶液的性質（溶解、酸鹼指示劑與導電性）",
      keywords: ["溶解現象", "石蕊試紙", "紫色高麗菜汁", "酸性中性鹼性", "小蘇打與醋", "水溶液導電性"],
      publisherTitles: {
        kangxuan: "第3單元 水溶液的性質（酸鹼檢測與導電性）",
        hanlin: "第3單元 奇妙的水溶液（酸鹼與導電）",
        nani: "第3單元 水溶液的酸鹼與導電"
      },
      publisherNotes: "康軒五上期末高頻實驗單元！必背兩大口訣：① 酸性使「藍色石蕊試紙變紅」、鹼性使「紅色石蕊試紙變藍」；② 紫色高麗菜汁遇酸偏紅、中性紫、遇鹼偏藍綠（強鹼偏黃）。注意糖水與純水不導電！",
      learningGoals: [
        "正確操作紅／藍石蕊試紙與自製紫色高麗菜汁分辨常見生活水溶液的酸鹼性",
        "歸納酸性（醋、檸檬汁）、中性（糖水、食鹽水、純水）與鹼性（小蘇打水、石灰水、肥皂水）代表液體",
        "利用發光二極體（LED）通路裝置測試哪些水溶液能導電，並注意用電安全"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-science-u4",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "science",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "INd-III-3_INe-III-6",
      coreTopic: "力與運動（彈力測量、速度比較與摩擦力應用）",
      keywords: ["力的作用效應", "彈簧秤", "虎克定律初探", "摩擦力", "接觸面粗糙度", "快慢與速度"],
      publisherTitles: {
        kangxuan: "第4單元 力與運動（力與形變・摩擦力・運動快慢）",
        hanlin: "第4單元 力與運動（彈力與摩擦力）",
        nani: "第4單元 力與運動的奧祕"
      },
      publisherNotes: "康軒五上期末第 4 單元！重點在「力能改變物體形狀或運動狀態」、「彈簧在彈性限度內伸長量與掛重成規律關係」，以及生活中「增加摩擦力（鞋底紋路、防滑墊）」vs.「減少摩擦力（潤滑油、軸承滾珠）」的分辨。",
      learningGoals: [
        "說出超距力（重力、磁力）與接觸力（推力、彈力、摩擦力）的差別",
        "利用彈簧或橡皮筋掛砝碼數據，讀取伸長量並推估未知物重",
        "分辨接觸面材質如何影響摩擦力大小，並舉出生活增減摩擦力的設計"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },

    // ---------- 5上 社會（勝利國小預設：翰林版） ----------
    {
      id: "es-5-1-social-u1",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "social",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "社Ab-III-1_社Bb-III-1",
      coreTopic: "台灣的地理位置、地形氣候與自然災害防救",
      keywords: ["北回歸線", "太平洋與台灣海峽", "五大地形", "東北西南季風", "水資源", "地震颱風防災"],
      publisherTitles: {
        hanlin: "第1–2單元 台灣的位置與自然環境／氣候水文與防災",
        kangxuan: "第1–2單元 認識台灣的家園／地形氣候與自然災害",
        nani: "第1–2單元 台灣的美麗與多變（自然環境與生活）"
      },
      publisherNotes: "勝利國小（翰林版）五上社會期中主軸為台灣自然地理！重點包含台灣四周海域位置、北回歸線通過嘉義與花蓮、五大地形（山地、丘陵、台地、盆地、平原）分布及地震颱風防救措施。",
      learningGoals: [
        "在地圖上正確標出台灣本島、澎湖、金門、馬祖、蘭嶼、綠島與四周海域",
        "認識台灣五大地形與季風氣候特色，理解地形如何影響聚落與降雨分布",
        "了解土石流、颱風、地震等天然災害成因與個人防災準備清單"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-social-u2",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "social",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "社Cb-III-1",
      coreTopic: "史前台灣文化遺址與台灣原住民族多元文化",
      keywords: ["長濱文化", "圓山文化", "卑南文化", "十三行文化", "平埔族群", "高山原住民族", "歲時祭儀"],
      publisherTitles: {
        hanlin: "第3單元 台灣的史前文化與原住民族",
        kangxuan: "第3單元 史前台灣與原住民生活",
        nani: "第3單元 台灣早期的住民與史前文化"
      },
      publisherNotes: "翰林、康軒、南一五上期中皆導入台灣史起點！必背四大史前文化特色（舊石器長濱打製石器、新石器卑南石板棺玉器、金屬器十三行煉鐵與玻璃珠）及認識台灣原住民族祭典與生態智慧。",
      learningGoals: [
        "分辨舊石器、新石器與金屬器時代人類在工具、飲食與居住上的演進",
        "認識台灣原住民族（如阿美族豐年祭、賽夏族矮靈祭、達悟族飛魚季、排灣族石板屋）文化特色",
        "培養尊重原住民族傳統領域與語言文化的態度"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-social-u3",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "social",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "社Cb-III-2",
      coreTopic: "大航海時代的台灣（荷蘭、西班牙與鄭氏時期）",
      keywords: ["大航海時代", "熱蘭遮城", "普羅民遮城", "紅毛城", "新港文書", "鄭成功", "陳永華", "台南孔廟"],
      publisherTitles: {
        hanlin: "第4單元 大航海時代與鄭氏時期的台灣",
        kangxuan: "第4單元 大航海時代的台灣（荷西與鄭氏）",
        nani: "第4單元 海洋交會的台灣（荷西與鄭氏）"
      },
      publisherNotes: "翰林五上期末前半聚焦 17 世紀國際競逐：荷蘭占南部（安平古堡、赤崁樓、引進黃牛與蔗糖貿易）、西班牙占北部（基隆淡水紅毛城），以及鄭成功驅荷、鄭經與陳永華興建全台首學台南孔廟。",
      learningGoals: [
        "說明荷蘭與西班牙來到台灣的目的、統治區域與留下的古蹟建築",
        "理解荷蘭時期『新港文書』與鹿皮、蔗糖外銷對原住民及漢人的影響",
        "整理鄭氏時期『寓兵於農』軍屯拓墾（如高雄左營、前鎮等地名由來）與文教建設"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-1-social-u4",
      stage: "es",
      grade: 5,
      semester: 1,
      subject: "social",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "社Cb-III-2_社Cc-III-1",
      coreTopic: "清代台灣的拓墾、水圳貿易與清末現代化建設",
      keywords: ["唐山過台灣", "八堡圳", "曹公圳", "一府二鹿三艋舺", "開港通商", "茶糖樟腦", "馬偕", "劉銘傳"],
      publisherTitles: {
        hanlin: "第5–6單元 清代台灣的開發與轉變／清末開港與現代化",
        kangxuan: "第5–6單元 清帝國時期的台灣開發與現代化",
        nani: "第5–6單元 清代台灣的社會變遷與開港通商"
      },
      publisherNotes: "翰林五上期末壓軸！包含漢人渡台拓墾與原漢互動、三大水圳（含高雄鳳山曹公圳！）、開港通商後的茶葉樟腦熱潮、西方傳教士醫療教育（馬偕、馬雅各），以及沈葆楨與劉銘傳（鐵路、郵政）現代化起步。",
      learningGoals: [
        "認識清代漢人開墾聚落、水圳灌溉與『一府二鹿三艋舺』商業繁榮",
        "說明開港通商後茶葉、樟腦出口與西方傳教士對台灣醫療教育的貢獻",
        "舉例沈葆楨（億載金城）與劉銘傳（鐵路、電報、郵政）推動的現代化建設"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },

    // ---------- 5下 全科深度單元 ----------
    {
      id: "es-5-2-chinese-u1",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "chinese",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "Ad-III-1_Bc-III-1",
      coreTopic: "遊記寫景（移步換景）、科普探究與語文表達",
      keywords: ["移步換景", "定點描寫", "空間順序", "科普論說", "生字成語", "修辭仿寫"],
      publisherTitles: {
        kangxuan: "第一～二單元 風景行旅與科學之眼（第1–6課）",
        hanlin: "第一～二單元 走讀山河與探索發現（第1–6課）",
        nani: "第一～二單元 旅途印記與自然智慧（第1–6課）"
      },
      publisherNotes: "五下前半期中評量著重遊記的「時間／空間順序（移步換景）」與視覺動態描寫，並持續深化跨領域科普文本的訊息統整能力。",
      learningGoals: [
        "分析遊記文章的觀察動線（由遠而近、移步換景）並運用於寫作",
        "區分文本中的『客觀事實』與『主觀意見』",
        "熟練課文詞語、近義反義詞與關聯句型轉換"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-2-chinese-u2",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "chinese",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "Ad-III-2_Ad-III-3",
      coreTopic: "劇本與多元文體、古典寓言與人文省思閱讀",
      keywords: ["劇本格式", "舞台指示", "寓言故事", "文言小品", "閱讀推論", "觀點寫作"],
      publisherTitles: {
        kangxuan: "第三～四單元 戲劇人生與經典智慧（第7–12課）",
        hanlin: "第三～四單元 舞台故事與思辨閱讀（第7–12課）",
        nani: "第三～四單元 藝文賞析與生活省思（第7–12課）"
      },
      publisherNotes: "五下期末涵蓋戲劇劇本（認識旁白、對話與括號舞台動作指示）以及中外經典寓言／小品文，培養長文統整與論證表達力。",
      learningGoals: [
        "認識劇本要素（人物、場景、對話、舞台說明）並體會語氣張力",
        "從寓言或經典短文中歸納背後道理並連結生活經驗",
        "運用起承轉合或總分總結構完成一篇觀點清楚的短文"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-2-math-u1",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "N-5-5_N-5-8",
      coreTopic: "分數的乘法、小數的乘法與積和被乘數的關係",
      keywords: ["分數乘以整數", "分數乘以分數", "先約分再乘", "小數乘法", "小數點位數", "被乘數與積大小關係"],
      publisherTitles: {
        hanlin: "第1單元 分數的計算／第2單元 小數的乘法",
        kangxuan: "第1單元 分數的計算／第2單元 小數的乘法",
        nani: "第1單元 分數的乘法／第2單元 小數的乘法"
      },
      publisherNotes: "三大版本五下前半高度一致！必考兩大觀念：① 分數相乘先約分、帶分數先化假分數；② 乘數大於 1 積變大、乘數等於 1 積不變、乘數小於 1 積變小。",
      learningGoals: [
        "熟練真分數、假分數與帶分數的乘法運算並養成先約分的習慣",
        "正確定位小數乘法直式中的小數點位置",
        "不經計算即能依乘數大於／等於／小於 1 判斷積與被乘數的大小關係"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },
    {
      id: "es-5-2-math-u2",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam1",
      coreConceptCode: "S-5-5_S-5-6",
      coreTopic: "長方體與正方體的體積、複合形體與扇形圓心角",
      keywords: ["長方體體積", "正方體體積", "立方公分", "立方公尺", "1立方公尺=1000000立方公分", "複合體積"],
      publisherTitles: {
        hanlin: "第3單元 扇形／第4單元 正方體和長方體（體積與表面積）",
        kangxuan: "第3單元 體積／第4單元 分數除以整數與小數除法前導",
        nani: "第3單元 體積／第4單元 體積與容積前導"
      },
      publisherNotes: "期中幾何重點！務必牢記單位換算「1 立方公尺 = 1,000,000 立方公分」（常漏寫零！），以及利用切割或填補計算階梯／空心複合形體的體積。",
      learningGoals: [
        "運用長×寬×高與邊長×邊長×邊長計算長方體與正方體體積",
        "正確進行立方公分與立方公尺之間的單位換算",
        "靈活使用切割法與扣去挖空法計算複合立體形體的體積"
      ],
      estimatedMinutes: 35,
      difficulty: 2
    },
    {
      id: "es-5-2-math-u3",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 3,
      examPeriod: "exam2",
      coreConceptCode: "N-5-9_N-5-10",
      coreTopic: "整數與小數除以整數、比率與百分率（打折・加成）",
      keywords: ["小數除以整數", "分數小數互換", "比率", "百分率", "打折", "off折扣", "加成與濃度"],
      publisherTitles: {
        hanlin: "第5單元 整數小數除以整數／第7單元 比率與百分率",
        kangxuan: "第5單元 容積／第7單元 整數小數除以整數／第8單元 比率與百分率",
        nani: "第6單元 小數除法／第7單元 比率與百分率"
      },
      publisherNotes: "五下期末最重要生活應用單元！「打 8 折 = 乘以 80%」、「20% off = 打 8 折」、「加 2 成 = 乘以 (1 + 20%)」是國小期末與國中一元一次方程式必考銜接點！",
      learningGoals: [
        "熟練整數與小數除以整數的直式計算及分數、小數、百分率三者互換",
        "理解比率＝部分量÷全體量，並計算命中率、出席率與食鹽水濃度",
        "準確解決商店打折、幾％ off、加成定價與省下多少元等生活題"
      ],
      estimatedMinutes: 35,
      difficulty: 3
    },
    {
      id: "es-5-2-math-u4",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "math",
      subSubject: null,
      unitOrder: 4,
      examPeriod: "exam2",
      coreConceptCode: "N-5-12_N-5-13_S-5-5",
      coreTopic: "容積容量換算、表面積與生活中的大單位（公噸・公頃）",
      keywords: ["容積", "有蓋無蓋容器", "不規則物體體積", "表面積", "公噸", "公畝公頃平方公里"],
      publisherTitles: {
        hanlin: "第6單元 生活中的大單位／第8單元 容積與容量／第9單元 表面積",
        kangxuan: "第5單元 容積／第6單元 生活中的大單位／第9單元 表面積",
        nani: "第5單元 容積／第8單元 生活中的大單位／第9單元 表面積"
      },
      publisherNotes: "期末單位換算大集合！必背：① 1 公升 = 1000 毫升 = 1000 立方公分；② 1 公噸 = 1000 公斤；③ 1 平方公里 = 100 公頃 = 10000 公畝 = 1,000,000 平方公尺；④ 算內部長寬高時有蓋減 2 倍厚度、無蓋高只減 1 倍厚度！",
      learningGoals: [
        "分辨有蓋與無蓋容器的內部尺寸扣減方式，並用排水法求不規則石頭體積",
        "熟練公噸與公斤、公畝／公頃／平方公里／平方公尺的面積重量大單位換算",
        "計算正方體、長方體展開圖與挖角複合形體的表面積"
      ],
      estimatedMinutes: 35,
      difficulty: 3
    },
    {
      id: "es-5-2-english-u1",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "english",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "B-III-3_C-III-3",
      coreTopic: "交通工具詢問（How do you go to...?）與地點方向",
      keywords: ["How do you go to school", "by bus/MRT/bike", "on foot", "地點單字", "Where are you going"],
      publisherTitles: {
        hanlin: "Here We Go 6 Unit 1–2：How Do You Go to School? / Where Are You Going?",
        kangxuan: "Wonder World 6 Unit 1–2：Transportation & Places in Town",
        nani: "Super Fun 6 Unit 1–2：By Bus or on Foot? / Locations",
        hess: "Follow Me / Darbie 6：Transportation & Places",
        joy: "Magic Joy 6：How Do You Get There?"
      },
      publisherNotes: "翰林《Here We Go 6》（五下）期中重點！最常考的介系詞陷阱是「搭交通工具用 by（不加 the：by bus, by MRT, by train）」，唯獨走路是「on foot」！",
      learningGoals: [
        "熟記常見交通工具與城市地點單字（MRT, scooter, train, library, museum, supermarket）",
        "正確區分 by + 交通工具 與 on foot，並用 How do/does ... go to ...? 問答",
        "熟練詢問目的地 Where are you going? / I'm going to the park."
      ],
      estimatedMinutes: 25,
      difficulty: 2
    },
    {
      id: "es-5-2-english-u2",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "english",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "B-III-4_C-III-3",
      coreTopic: "身體不適表達（What's wrong?）、食物點餐與過去式初探",
      keywords: ["What's wrong", "headache", "toothache", "stomachache", "fever", "Would you like", "食物與國家"],
      publisherTitles: {
        hanlin: "Here We Go 6 Unit 3–4：What's Wrong? / What Would You Like to Eat?",
        kangxuan: "Wonder World 6 Unit 3–4：Health & Illness / Food & Ordering",
        nani: "Super Fun 6 Unit 3–4：I Have a Fever / At the Restaurant",
        hess: "Follow Me / Darbie 6：Health & Restaurant",
        joy: "Magic Joy 6：Seeing a Doctor & Food"
      },
      publisherNotes: "翰林《Here We Go 6》期末核心！注意疾病單字搭配冠詞 a（have a headache / fever / cold / sore throat / runny nose），以及餐廳禮貌點餐句型 What would you like? / I'd like...。",
      learningGoals: [
        "正確拼讀常見病痛症狀（headache, toothache, stomachache, fever, sore throat, runny nose）",
        "熟練運用 What's wrong? / I have a ... 與 Take care. 進行關心對話",
        "學會用 What would you like to eat/drink? 進行點餐問答與金額表達"
      ],
      estimatedMinutes: 25,
      difficulty: 2
    },
    {
      id: "es-5-2-science-u1",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "science",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "INc-III-12_INe-III-4",
      coreTopic: "美麗的星空（星座盤操作與北極星）與空氣燃燒・生鏽",
      keywords: ["星座盤", "北極星", "北斗七星", "仙后座", "燃燒三要素", "氧氣助燃", "二氧化碳滅火", "鐵生鏽"],
      publisherTitles: {
        kangxuan: "第1單元 美麗的星空／第2單元 燃燒與生鏽",
        hanlin: "第1單元 璀璨的星空／第2單元 空氣與燃燒",
        nani: "第1單元 觀測星空／第2單元 空氣、燃燒與生鏽"
      },
      publisherNotes: "康軒五下自然期中兩大核心！必考：① 星座盤高舉過頭、東南西北對齊方向，北斗七星勺口延長 5 倍找北極星；② 燃燒三要素（可燃物、助燃物氧氣、達燃點）與滅火原理、雙氧水＋胡蘿蔔製氧、醋＋小蘇打製二氧化碳。",
      learningGoals: [
        "正確操作星座盤對準日期時間，找出四季代表星座並利用北斗七星與仙后座找北極星",
        "理解燃燒三要素與各項滅火方法（隔離、冷卻、隔絕空氣）的對應原理",
        "透過實驗歸納氧氣助燃、二氧化碳使澄清石灰水變混濁且不可燃，以及防止鐵生鏽的方法"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-2-science-u2",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "science",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "INb-III-6_INe-III-5",
      coreTopic: "動物的行為與繁殖、聲音的產生與樂器發聲原理",
      keywords: ["動物覓食求偶育幼", "卵生胎生", "內溫外溫", "聲音振動", "音量大小", "音調高低", "空氣柱與弦長"],
      publisherTitles: {
        kangxuan: "第3單元 動物的世界（行為・繁殖・分類）／第4單元 聲音與樂器",
        hanlin: "第3單元 動物的行為與繁殖／第4單元 聲音的奧祕",
        nani: "第3單元 探索動物／第4單元 聲音與樂器"
      },
      publisherNotes: "康軒五下自然期末重點！聲音單元必考「音量（響度）看用力大小／振幅」vs.「音調（高低）看振動快慢——弦越短、越細、越緊音調越高；空氣柱越短音調越高」。",
      learningGoals: [
        "辨識動物求偶、築巢、育幼、遷徙與防禦等行為，並區分卵生與胎生動物",
        "透過實驗確認物體振動產生聲音，且聲音需透過介質（固體、液體、氣體）傳播",
        "準確分辨改變樂器『音量大小』與『音調高低』的變因（長短、粗細、鬆緊）"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-2-social-u1",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "social",
      subSubject: null,
      unitOrder: 1,
      examPeriod: "exam1",
      coreConceptCode: "社Cb-III-2_社Cb-III-3",
      coreTopic: "日治時期的台灣現代化與戰後民主・經濟發展",
      keywords: ["日治時期", "嘉南大圳", "縱貫鐵路", "蔣渭水", "戒嚴解嚴", "十大建設", "加工出口區", "民主選舉"],
      publisherTitles: {
        hanlin: "第1–3單元 日治時期的台灣／戰後台灣的政治民主與經濟起飛",
        kangxuan: "第1–3單元 走向現代的台灣（日治與戰後發展）",
        nani: "第1–3單元 日治台灣與戰後新氣象"
      },
      publisherNotes: "翰林五下社會期中緊接五上清代史，完成日治（鐵路、嘉南大圳、現代教育衛生、非武裝抗日）到戰後台灣（土地改革、加工出口區、十大建設、解除戒嚴、總統民選）的完整脈絡。",
      learningGoals: [
        "認識日治時期總督府殖民建設與台灣人民爭取民權的歷程",
        "整理戰後台灣從戒嚴走向解嚴、國會改選與總統直選的民主里程碑",
        "了解台灣從農業社會轉型輕工業、重工業至高科技晶片王國的經濟發展"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    },
    {
      id: "es-5-2-social-u2",
      stage: "es",
      grade: 5,
      semester: 2,
      subject: "social",
      subSubject: null,
      unitOrder: 2,
      examPeriod: "exam2",
      coreConceptCode: "社Ab-III-2_社Ae-III-1",
      coreTopic: "台灣人口變遷、四大區域特色與交通城鄉連結",
      keywords: ["少子化高齡化", "新住民", "北中南東區域", "高鐵與捷運", "城鄉差距", "地方創生"],
      publisherTitles: {
        hanlin: "第4–6單元 台灣的人口與城鄉發展／區域特色與交通網",
        kangxuan: "第4–6單元 台灣的人口變遷／區域特色與交通運輸",
        nani: "第4–6單元 人口結構、交通與台灣的區域風貌"
      },
      publisherNotes: "翰林五下期末聚焦台灣當代人文地理：少子化與高齡化對策、北中南東與離島區域特色，以及高鐵、港口、航空如何串聯全島生活圈。",
      learningGoals: [
        "說出台灣少子化與高齡化現象的成因，及長照與友善育兒對策",
        "列舉台灣北、中、南、東四大區域及離島的代表產業與風景名勝",
        "比較都市與鄉村生活機能差異，認識地方創生與永續旅遊概念"
      ],
      estimatedMinutes: 30,
      difficulty: 2
    }
  ];

  // =========================================================================
  // 三、國小 1～4 年級與 6 年級（上／下學期全科無死角 108 課綱單元庫）
  // =========================================================================
  var ELEMENTARY_OTHER_UNITS = [
    // ==================== 一年級（1上／1下：國、數、生活、英語啟蒙） ====================
    u("es-1-1-chinese-u1", "es", 1, 1, "chinese", null, 1, "exam1", "Aa-I-1", "注音符號聲母韻母與拼讀入門",
      ["注音符號", "聲調", "結合韻", "拼讀練習", "筆順"],
      { kangxuan: "首冊 注音符號快樂學（第1–10課）", hanlin: "首冊 注音符號王國", nani: "首冊 輕鬆學注音" },
      "小一開學前十週三版皆以注音符號教學為主，期中進行注音闖關評量。",
      ["正確辨認 37 個注音符號與四聲輕聲", "熟練二拼音與三拼音拼讀日常語詞", "養成正確握筆姿勢與由上而下、由左而右筆順"], 20, 1),
    u("es-1-1-chinese-u2", "es", 1, 1, "chinese", null, 2, "exam2", "Ab-I-1", "國字入門、基本筆畫與兒歌短文閱讀",
      ["國字筆畫", "象形字", "兒歌朗讀", "短句造句", "標點符號"],
      { kangxuan: "第一冊 認識國字與生活兒歌", hanlin: "第一冊 國字小天地與童詩", nani: "第一冊 快樂識字與閱讀" },
      "十週後開始銜接國字識讀與書寫，期末評量重點為看注音寫國字與簡單句型仿寫。",
      ["認識基本筆畫名稱與常見象形獨體字", "朗讀兒歌短文並回答簡單文意問題", "正確使用句號、逗號與問號完成短句"], 20, 1),
    u("es-1-1-math-u1", "es", 1, 1, "math", null, 1, "exam1", "N-1-1_N-1-2", "10以內的數、比長短、分與合與10以內加減",
      ["10以內的數", "序數", "分與合", "10以內加減", "比長短"],
      { kangxuan: "第1–5單元 10以內的數・比長短・分與合・順序", hanlin: "第1–5單元 10以內的數・分與合・加減入門", nani: "第1–5單元 數到10・比長短・合起來與拿走" },
      "小一上期中奠定數感與「10 的分與合」，熟練 10 的組成是未來進位加減的核心。",
      ["能正確點數 10 以內數量並區分基數與序數", "熟練 10 以內各數的分解與合成", "用算式記錄合起來（加）與拿走／比較（減）情境"], 20, 1),
    u("es-1-1-math-u2", "es", 1, 1, "math", null, 2, "exam2", "N-1-2_S-1-2", "30以內的數、認識形狀與鐘面整點半點",
      ["30以內的數", "10以內加減應用", "平面與立體形狀", "整點與半點"],
      { kangxuan: "第6–9單元 10以內加減・認識形狀・30以內的數・時間", hanlin: "第6–9單元 加減法・形狀與堆疊・30以內的數・幾點鐘", nani: "第6–9單元 10以內加減・立體形體・30以內的數・看時鐘" },
      "期末重點包含認識長方體／正方體／圓柱／球體，以及分辨鐘面長針（分針）與短針（時針）的整點與半點。",
      ["熟練 10 以內加減法並解決比較多與少應用題", "辨識生活物品的平面與立體形狀特徵", "正確報讀鐘面上的整點與半點時刻"], 20, 1),
    u("es-1-1-life-u1", "es", 1, 1, "life", null, 1, "exam1", "生活A-I-1", "認識新校園、好朋友與安全守則",
      ["校園探索", "下課安全", "認識同學", "生活常規"],
      { kangxuan: "第1–3單元 快樂上學去・校園探索", hanlin: "第1–3單元 我上一年級了・我的好朋友", nani: "第1–3單元 新生活起步走・認識校園" },
      "生活課程結合自然、社會與藝文，鼓勵透過實作、觀察與口頭分享取代紙筆死背。",
      ["認識學校各處室位置與上下學安全規範", "學習自我介紹、傾聽與和同學合作遊戲"], 20, 1),
    u("es-1-1-life-u2", "es", 1, 1, "life", null, 2, "exam2", "生活B-I-2", "秋冬季節觀察、聲音遊戲與新年祝福",
      ["天氣與穿著", "生活聲音", "節慶感恩", "美勞創作"],
      { kangxuan: "第4–6單元 聲音大發現・冬天來了與過新年", hanlin: "第4–6單元 校園聲音・迎接新年", nani: "第4–6單元 發現聲音・歡樂過冬迎新年" },
      "期末融入季節變化體驗與動手創作，可搭配親子共讀繪本延伸觀察。",
      ["觀察天氣轉涼對生活穿著與植物外觀的變化", "辨別生活周遭不同聲音並創作簡易節奏與賀卡"], 20, 1),
    u("es-1-1-english-u1", "es", 1, 1, "english", null, 1, "exam1", "A-I-1", "英語啟蒙：基本問候與字母 Aa–Mm 歌謠",
      ["Hello/Goodbye", "字母Aa-Mm", "自然發音啟蒙", "英語歌謠"],
      { hanlin: "低年級啟蒙 Unit 1–2：Hello! & Letters A–M", kangxuan: "低年級英語 Unit 1–2：Greetings & A–M", nani: "低年級啟蒙 Unit 1–2：Hi! & A–M", hess: "低年級啟蒙：Hello & ABC Songs", joy: "低年級啟蒙：Greetings & A–M" },
      "國小 1～2 年級英語為各縣市雙語／校本彈性課程，強調聽說歌謠與字母辨認。",
      ["大方用 Hello / Good morning / Thank you 打招呼", "辨認大小寫字母 A–M 並跟著韻文唱出代表字發音"], 15, 1),
    u("es-1-1-english-u2", "es", 1, 1, "english", null, 2, "exam2", "A-I-2", "英語啟蒙：字母 Nn–Zz、數字 1–10 與顏色",
      ["字母Nn-Zz", "數字1到10", "常見顏色", "教室用語"],
      { hanlin: "低年級啟蒙 Unit 3–4：Letters N–Z, Numbers & Colors", kangxuan: "低年級英語 Unit 3–4：N–Z, 1–10 & Colors", nani: "低年級啟蒙 Unit 3–4：N–Z & Colorful World", hess: "低年級啟蒙：Colors & Numbers", joy: "低年級啟蒙：N–Z & Colors" },
      "可搭配酷英網低年級繪本與歌曲區，每天 10 分鐘輕鬆磨耳朵。",
      ["辨認大小寫字母 N–Z 並跟讀基礎代表單字", "聽懂並說出數字 1–10 與紅黃藍綠等基本顏色"], 15, 1),

    u("es-1-2-chinese-u1", "es", 1, 2, "chinese", null, 1, "exam1", "Ab-I-2", "部首識字、量詞運用與童話故事閱讀",
      ["常見部首", "量詞搭配", "童話閱讀", "擴寫句子"],
      { kangxuan: "第二冊 第1–6課 春天與故事世界", hanlin: "第二冊 第1–6課 識字樂趣與童詩故事", nani: "第二冊 第1–6課 歡樂童年與閱讀" },
      "一下開始大量識字，善用「同部首字族（如木部、水部）」歸納能有效減少錯別字。",
      ["認識常見部首與字的意義關聯", "正確搭配生活常見量詞（一隻、一棵、一條、一張）", "朗讀故事並說出主角發生的事情"], 20, 1),
    u("es-1-2-chinese-u2", "es", 1, 2, "chinese", null, 2, "exam2", "Ac-I-3", "生活記敘短文、看圖說故事與標點練習",
      ["看圖寫句子", "標點符號", "近義反義詞", "朗讀流暢度"],
      { kangxuan: "第二冊 第7–12課 生活發現與成長", hanlin: "第二冊 第7–12課 閱讀小達人", nani: "第二冊 第7–12課 快樂分享與寫話" },
      "一下期末重點銜接完整句寫作，鼓勵孩子用「誰＋在哪裡＋做什麼」說出完整句。",
      ["分辨常見相反詞與疊字詞（如高高興興、亮晶晶）", "依據四格圖片寫出通順完整的短句"], 20, 1),
    u("es-1-2-math-u1", "es", 1, 2, "math", null, 1, "exam1", "N-1-3_N-1-4", "18以內的進退位加減、長度測量與100以內的數",
      ["進位加法", "退位減法", "湊十法", "公分測量", "100以內的數", "幾個十幾個一"],
      { kangxuan: "第1–4單元 18以內的加減・長度・100以內的數", hanlin: "第1–4單元 20以內加減・長度・100以內的數", nani: "第1–4單元 18以內加減・比長短與測量・100以內的數" },
      "「湊十法」與「拆十法」是心算 18 以內加減的關鍵，務必避免過度依賴扳手指。",
      ["熟練 18 以內進位加法與退位減法心算", "認識位值（十位、個位）並進行 2個一數、5個一數、10個一數"], 25, 2),
    u("es-1-2-math-u2", "es", 1, 2, "math", null, 2, "exam2", "N-1-4_N-1-5_D-1-1", "認識錢幣、二位數加減、幾月幾日星期幾與分類統計",
      ["錢幣換算", "二位數不進退位加減", "月曆判讀", "做紀錄統計"],
      { kangxuan: "第5–9單元 認識錢幣・二位數加減・日期月曆・分類整理", hanlin: "第5–9單元 錢幣・二位數加減・幾月幾日・統計紀錄", nani: "第5–9單元 錢幣・二位數加減・日曆月曆・做紀錄" },
      "認識 1元、5元、10元、50元硬幣換算與翻看月曆找「今天、明天、昨天、上星期」是生活必用能力。",
      ["能用不同硬幣組合湊出指定金額並練習找錢", "熟練二位數加減法並讀懂月曆與簡易畫記統計表"], 25, 2),
    u("es-1-2-life-u1", "es", 1, 2, "life", null, 1, "exam1", "生活C-I-1", "彩色的春天、校園植物與光影遊戲",
      ["校園植物", "光與影子", "種子發芽", "自然觀察"],
      { kangxuan: "第1–3單元 玩光影・校園植物大探索", hanlin: "第1–3單元 春天來了・光影魔法師", nani: "第1–3單元 陽光與影子・綠意校園" },
      "透過五官觀察葉片形狀與陽光影子變化，建立高年級自然科的探究興趣。",
      ["觀察並比較校園花草葉片形狀與成長變化", "透過遊戲發現光源方向與影子大小、方向的關係"], 20, 1),
    u("es-1-2-life-u2", "es", 1, 2, "life", null, 2, "exam2", "生活D-I-2", "奇妙的水、玩泡泡與迎接暑假安全",
      ["水的特性", "浮與沉", "節約用水", "暑假安全"],
      { kangxuan: "第4–6單元 玩水樂趣多・迎接暑假", hanlin: "第4–6單元 水的遊戲・暑假計畫", nani: "第4–6單元 奇妙的水・快樂放暑假" },
      "結合夏季玩水與環保節水習慣，引導孩子規劃健康的暑假作息。",
      ["透過操作體驗水的流動與物體浮沉現象", "說出生活中節約用水的方法與夏日戲水安全原則"], 20, 1),
    u("es-1-2-english-u1", "es", 1, 2, "english", null, 1, "exam1", "A-I-2", "英語啟蒙：家庭成員、文具與基本指令",
      ["家庭成員", "文具單字", "Stand up/Sit down", "What is this"],
      { hanlin: "低年級啟蒙 一下 U1–2：My Family & School Things", kangxuan: "低年級英語 一下 U1–2：Family & Stationery", nani: "低年級啟蒙 一下 U1–2：My Family & Pencil", hess: "低年級啟蒙：Family & Classroom", joy: "低年級啟蒙：Family & Toys" },
      "透過圖卡與指令遊戲聽懂基本教室英語與生活名詞。",
      ["聽懂並說出常見家人與文具名稱", "能用 It's a book / pencil. 回答物品名稱"], 15, 1),
    u("es-1-2-english-u2", "es", 1, 2, "english", null, 2, "exam2", "A-I-2", "英語啟蒙：可愛動物、水果與情緒表達",
      ["動物單字", "水果單字", "I am happy", "I like apples"],
      { hanlin: "低年級啟蒙 一下 U3–4：Animals, Fruit & Feelings", kangxuan: "低年級英語 一下 U3–4：Animals & Feelings", nani: "低年級啟蒙 一下 U3–4：Cute Animals & Yummy Fruit", hess: "低年級啟蒙：Animals & Fruit", joy: "低年級啟蒙：Animals & Feelings" },
      "用 I like... 與 I'm happy/sad. 連結日常對話。",
      ["辨認常見動物與水果英語名稱", "能用 I like... 表達喜好與簡單心情"], 15, 1),

    // ==================== 二年級（2上／2下：國、數、生活、英語啟蒙） ====================
    u("es-2-1-chinese-u1", "es", 2, 1, "chinese", null, 1, "exam1", "Ab-I-3", "查字典入門（部首筆畫）、語詞聯想與自然詩歌",
      ["查字典", "部首歸類", "四字詞語", "童詩仿寫"],
      { kangxuan: "第三冊 第1–6課 發現生活與語文園地", hanlin: "第三冊 第1–6課 快樂閱讀與查字典", nani: "第三冊 第1–6課 溫馨生活與字詞探險" },
      "二上首度學習使用部首查字典，建議陪孩子實際翻查實體或教育部國語辭典簡編本。",
      ["學會依部首與剩餘筆畫查閱國語辭典", "累積課文生字詞語並分辨形近字與多音字"], 25, 1),
    u("es-2-1-chinese-u2", "es", 2, 1, "chinese", null, 2, "exam2", "Ad-I-2", "故事理解、對話引號與短文看圖寫作",
      ["故事起因結果", "上下引號", "感嘆號", "短文寫作"],
      { kangxuan: "第三冊 第7–12課 故事寶盒與快樂分享", hanlin: "第三冊 第7–12課 閱讀理解與標點應用", nani: "第三冊 第7–12課 故事萬花筒與寫作" },
      "期末強調對話引號「」的正確使用及讀懂較長篇幅的故事大意。",
      ["正確在人物對話中使用冒號與上下引號", "讀懂故事因果並能用 3–5 句寫出完整生活日記"], 25, 1),
    u("es-2-1-math-u1", "es", 2, 1, "math", null, 1, "exam1", "N-2-1_N-2-2", "200以內的數、二位數直式進退位加減與公分測量",
      ["200以內的數", "直式加減", "進位與退位", "用尺量長度", "加減驗算"],
      { kangxuan: "第1–5單元 200以內的數・二位數直式加減・量長度・加減關係", hanlin: "第1–5單元 200以內的數・二位數加減・認識公分・加減應用", nani: "第1–5單元 200以內的數・二位數直式加減・公分・加減關係" },
      "二上期中開始練習「標準直式進退位加減」與加減互逆驗算，務必對齊個位與十位。",
      ["熟練二位數直式進位加法與退位減法並會做驗算", "正確使用直尺以公分為單位測量與畫出指定長度線段"], 25, 2),
    u("es-2-1-math-u2", "es", 2, 1, "math", null, 2, "exam2", "N-2-6_N-2-13", "九九乘法入門（2/5/4/8/3/6/7/9）、時間幾點幾分與容量重量",
      ["乘法意義", "九九乘法表", "幾點幾分", "容量與重量比較"],
      { kangxuan: "第6–9單元 乘法（2/5/4/8・3/6/7/9）・幾點幾分・容量與重量", hanlin: "第6–9單元 乘法概念與九九乘法・看時刻・重量與容量", nani: "第6–9單元 幾的幾倍與乘法・時間・容量與重量" },
      "二上期末進入國小數學最重要里程碑「九九乘法」！理解『每份數 × 份數 = 總數』比死背更關鍵！",
      ["理解乘法是同數連加的簡記，分清被乘數（單位量）與乘數（單位數）", "熟背九九乘法並能正確報讀鐘面上的『幾點幾分』"], 30, 2),
    u("es-2-1-life-u1", "es", 2, 1, "life", null, 1, "exam1", "生活B-I-3", "風的遊戲、空氣探索與社區好鄰居",
      ["風力玩具", "空氣特性", "社區環境", "安全地圖"],
      { kangxuan: "第1–3單元 玩風車・認識社區生活", hanlin: "第1–3單元 風來了・我的社區好鄰居", nani: "第1–3單元 和風玩遊戲・社區探索" },
      "透過製作風車與走讀社區，認識自然現象與家園公共設施。",
      ["透過玩具製作觀察風的方向與強弱變化", "認識住家附近的重要社區機構與服務人員"], 20, 1),
    u("es-2-1-life-u2", "es", 2, 1, "life", null, 2, "exam2", "生活E-I-2", "米食文化、磁鐵好好玩與惜物愛地球",
      ["米食製品", "磁鐵吸鐵", "同極相斥異極相吸", "資源回收"],
      { kangxuan: "第4–6單元 香噴噴的米食・磁鐵真好玩", hanlin: "第4–6單元 台灣米食・磁鐵遊戲與環保", nani: "第4–6單元 米的世界・奇妙的磁鐵" },
      "磁鐵單元是三年級自然科的絕佳先修，動手實驗 N/S 極互動最有趣。",
      ["認識稻米成長與常見傳統米食，學習珍惜食物", "發現磁鐵可吸引鐵製品與同極相斥、異極相吸現象"], 20, 1),
    u("es-2-1-english-u1", "es", 2, 1, "english", null, 1, "exam1", "B-I-1", "英語啟蒙：自然發音短母音與身體部位",
      ["自然發音Phonics", "身體部位", "Touch your nose", "五官單字"],
      { hanlin: "低年級啟蒙 二上 U1–2：My Body & Phonics", kangxuan: "低年級英語 二上 U1–2：Body Parts & Phonics", nani: "低年級啟蒙 二上 U1–2：Head and Shoulders", hess: "低年級啟蒙：Body Parts", joy: "低年級啟蒙：My Body" },
      "透過帶動唱與自然發音練習建立字母拼讀直覺。",
      ["認識頭、眼、耳、鼻、口、手、腳等身體單字", "聽辨 26 個字母的基本代表子音與短母音發音"], 15, 1),
    u("es-2-1-english-u2", "es", 2, 1, "english", null, 2, "exam2", "B-I-2", "英語啟蒙：常見動作動詞與食物飲品",
      ["動作動詞", "jump/run/swim", "食物與飲料", "I can jump"],
      { hanlin: "低年級啟蒙 二上 U3–4：Actions & Food", kangxuan: "低年級英語 二上 U3–4：I Can Run & Yummy Food", nani: "低年級啟蒙 二上 U3–4：Actions & Drinks", hess: "低年級啟蒙：Actions & Food", joy: "低年級啟蒙：Food & Ability" },
      "結合 I can... 與 Are you hungry? 進行生活角色扮演。",
      ["聽懂並演出 jump, run, swim, dance, sing 等基礎動詞", "說出常見食物飲品並進行簡單點餐互動"], 15, 1),

    u("es-2-2-chinese-u1", "es", 2, 2, "chinese", null, 1, "exam1", "Ad-I-2", "自然生態故事、人物對話與句型擴展",
      ["生態閱讀", "角色語氣", "連接詞", "造句練習"],
      { kangxuan: "第四冊 第1–6課 大自然與生活觀察", hanlin: "第四冊 第1–6課 奇妙自然與閱讀", nani: "第四冊 第1–6課 觀察與發現" },
      "二下文章篇幅漸長，開始引導找出自然段重點與練習「先…再…最後…」順序句型。",
      ["辨識文章的段落順序並用自己的話複述大意", "正確使用『因為…所以…』『如果…就…』造句"], 25, 2),
    u("es-2-2-chinese-u2", "es", 2, 2, "chinese", null, 2, "exam2", "Bc-I-1", "童話寓言、寫信便條應用文與閱讀素養銜接",
      ["便條與卡片", "寓言啟示", "詞語替換", "段落寫作"],
      { kangxuan: "第四冊 第7–12課 寓言智慧與成長紀錄", hanlin: "第四冊 第7–12課 故事啟發與寫作練習", nani: "第四冊 第7–12課 快樂閱讀邁向三年級" },
      "二下期末銜接中年級作文，練習將一件事完整寫成 100 字左右的小短文。",
      ["學會寫簡短留言便條與感謝卡片格式", "從故事中歸納道理並完成 3 段式短文寫作"], 25, 2),
    u("es-2-2-math-u1", "es", 2, 2, "math", null, 1, "exam1", "N-2-1_N-2-4_N-2-11", "1000以內的數、三位數加減、公尺與公分、兩步驟乘法加減",
      ["1000以內的數", "三位數直式加減", "公尺與公分", "1公尺=100公分", "兩步驟應用題"],
      { kangxuan: "第1–5單元 1000以內的數・重量・加減與乘法兩步驟・公尺與公分", hanlin: "第1–5單元 1000以內的數・三位數加減・公尺公分・乘法應用", nani: "第1–5單元 1000以內的數・三位數加減・公尺與公分・兩步驟問題" },
      "二下期中兩大重點：三位數連續退位減法（如 500 - 237）與「先乘再加／減」兩步驟應用題。",
      ["熟練三位數直式進退位加減（含十位為 0 的連續借位）", "換算公尺與公分，並解題含乘法與加減的兩步驟應用問題"], 25, 2),
    u("es-2-2-math-u2", "es", 2, 2, "math", null, 2, "exam2", "N-2-9_N-2-10_S-2-1", "分裝與平分（除法前導）、單位分數、平面圖形周界與年月日",
      ["平分與分裝", "幾分之一", "年與月天數", "大小月平年閏年", "平行與垂直初探"],
      { kangxuan: "第6–9單元 兩步驟應用・年、月、日・分分看・分數與周界", hanlin: "第6–9單元 分東西・年與月・認識分數・平面圖形與立體", nani: "第6–9單元 平分與分裝・年月日・單位分數・平面圖形" },
      "「平分與分裝」與「幾分之一」直接銜接三年級除法與分數，務必用畫圈分物建立視覺理解！",
      ["用連減或乘法反推解決平分（每份幾個）與分裝（可分幾份）問題", "認識幾分之一（如 1/2、1/4）與一年 12 個月的大小月天數"], 25, 2),
    u("es-2-2-life-u1", "es", 2, 2, "life", null, 1, "exam1", "生活C-I-2", "豆子發芽種植、泡泡科學與天氣紀錄",
      ["種植綠豆", "植物成長", "泡泡形狀", "天氣觀察"],
      { kangxuan: "第1–3單元 我愛種植物・泡泡真好玩", hanlin: "第1–3單元 小小園丁・奇妙的泡泡", nani: "第1–3單元 綠豆發芽了・玩泡泡" },
      "透過親手照顧種子發芽，培養持續記錄與觀察生命變化的習慣。",
      ["記錄種子發芽所需的水分、陽光與成長過程", "嘗試用不同形狀框架吹出泡泡並觀察其形狀規律"], 20, 1),
    u("es-2-2-life-u2", "es", 2, 2, "life", null, 2, "exam2", "生活F-I-1", "端午節文化、我的成長相簿與升上三年級",
      ["端午習俗", "成長回顧", "時間管理", "三年級準備"],
      { kangxuan: "第4–6單元 端午飄香・我要升三年級了", hanlin: "第4–6單元 過端午・成長的喜悅", nani: "第4–6單元 節慶文化・邁向中年級" },
      "協助孩子整理低年級學習成果，開心迎接三年級新增的自然與社會科。",
      ["認識端午節包粽、立蛋、划龍舟等傳統習俗", "回顧低年級成長點滴並練習安排自己的學習與遊戲時間"], 20, 1),
    u("es-2-2-english-u1", "es", 2, 2, "english", null, 1, "exam1", "B-I-2", "英語啟蒙：天氣形容詞、寵物與位置",
      ["sunny/rainy/windy", "寵物單字", "in/on/under", "自然發音拼讀"],
      { hanlin: "低年級啟蒙 二下 U1–2：Weather & Pets", kangxuan: "低年級英語 二下 U1–2：It's Sunny & Cute Pets", nani: "低年級啟蒙 二下 U1–2：Weather & Where Is It?", hess: "低年級啟蒙：Weather & Pets", joy: "低年級啟蒙：Weather & Animals" },
      "建立基礎日常天氣與位置用語，為三年級正式英語課暖身。",
      ["看圖說出 sunny, rainy, cloudy, windy 等天氣單字", "聽懂並使用 in, on, under 描述物品位置"], 15, 1),
    u("es-2-2-english-u2", "es", 2, 2, "english", null, 2, "exam2", "B-I-2", "英語啟蒙：數字 11–20、年齡詢問與生活對話",
      ["數字11到20", "How old are you", "日常會話", "字母書寫"],
      { hanlin: "低年級啟蒙 二下 U3–4：Numbers 11–20 & Review", kangxuan: "低年級英語 二下 U3–4：How Old Are You?", nani: "低年級啟蒙 二下 U3–4：Numbers & Conversation", hess: "低年級啟蒙：Numbers 11–20", joy: "低年級啟蒙：Numbers & Age" },
      "二下結束前熟練 26 個字母大小寫書寫，三年級銜接會非常輕鬆。",
      ["流暢唸出數字 1–20 並問答年齡 How old are you?", "正確在四線格書寫 26 個大小寫英文字母"], 15, 1),

    // ==================== 三年級（3上／3下：國、數、英、自、社） ====================
    u("es-3-1-chinese-u1", "es", 3, 1, "chinese", null, 1, "exam1", "Ad-II-1", "三年級記敘文段落大意、成語入門與修辭",
      ["自然段意義段", "譬喻擬人", "成語入門", "日記與週記"],
      { kangxuan: "第五冊 第一～二單元 探索生活與溫馨情感", hanlin: "第五冊 第一～二單元 快樂學習與自然之歌", nani: "第五冊 第一～二單元 發現美好與生活記敘" },
      "升上中年級國語開始要求「寫短篇作文」與找出段落重點，字詞量顯著增加。",
      ["能將課文依時間或事件切分意義段並寫出大意", "熟記課文成語、字音字形與基本譬喻擬人修辭"], 25, 2),
    u("es-3-1-chinese-u2", "es", 3, 1, "chinese", null, 2, "exam2", "Ad-II-2", "說明文閱讀、古詩賞析與寫作起承轉合",
      ["說明文入門", "唐詩賞析", "起承轉合", "書信格式"],
      { kangxuan: "第五冊 第三～四單元 詩意與自然科普", hanlin: "第五冊 第三～四單元 古詩與故事智慧", nani: "第五冊 第三～四單元 閱讀探險與應用文" },
      "期末加入古詩與簡易說明文，練習用起承轉合寫一篇 250 字左右的記敘短文。",
      ["理解課本古詩大意並背誦默寫", "運用起承轉合結構完成生活經驗短文"], 25, 2),
    u("es-3-1-math-u1", "es", 3, 1, "math", null, 1, "exam1", "N-3-1_N-3-2_N-3-3", "10000以內的數、四位數加減、毫米與乘法直式",
      ["10000以內的數", "四位數加減", "毫米與公分", "二三位數乘一位數", "角與直角"],
      { kangxuan: "第1–5單元 10000以內的數・四位數加減・公升毫升・乘法・角", hanlin: "第1–5單元 10000以內的數・四位數加減・毫米・乘法直式・角", nani: "第1–5單元 10000以內的數・四位數加減・角・乘法直式・毫米" },
      "三上期中首度進入「直式乘法」與「1公分 = 10毫米」，進位記憶要確實寫小字避免算錯。",
      ["熟練四位數加減與二、三位數乘以一位數的直式計算", "認識毫米刻度並使用三角板辨認直角、銳角與鈍角"], 30, 2),
    u("es-3-1-math-u2", "es", 3, 1, "math", null, 2, "exam2", "N-3-4_N-3-9_S-3-1", "除法入門與直式、同分母分數加減、圓的半徑直徑與周長",
      ["除法直式", "餘數小於除數", "同分母分數", "圓心半徑直徑", "周長計算", "公克與公斤"],
      { kangxuan: "第6–9單元 除法・分數・圓・重量與周長", hanlin: "第6–9單元 除法・加減估算・圓與周長・分數", nani: "第6–9單元 除法・分數・圓・公斤公克與周長" },
      "三上期末核心是「除法直式」與「餘數一定小於除數」！同時認識圓心、半徑與直徑（直徑 = 2 × 半徑）。",
      ["熟練二位數除以一位數直式計算並理解餘數在應用題中的處理", "認識分數分子分母意義並計算簡易同分母加減、長正方形周長"], 30, 2),
    u("es-3-1-english-u1", "es", 3, 1, "english", null, 1, "exam1", "B-II-1", "正式英語起步：問候姓名、年齡與 26 字母精熟",
      ["What's your name", "How old are you", "字母大小寫", "自然發音子音"],
      { hanlin: "Here We Go 1 Unit 1–2：What's Your Name? / How Old Are You?", kangxuan: "Wonder World 1 Unit 1–2：Nice to Meet You / Age", nani: "Super Fun 1 Unit 1–2：Hello! / How Old Are You?", hess: "Darbie/Follow Me 1：Greetings & Age", joy: "Magic Joy 1：Name & Numbers" },
      "三年級正式進入部定英語課！期中重點在熟練字母四線格書寫、基本打招呼與自我介紹句型。",
      ["正確書寫 26 個字母大小寫與對應子音發音", "流暢問答 What's your name? 與 How old are you?"], 20, 1),
    u("es-3-1-english-u2", "es", 3, 1, "english", null, 2, "exam2", "B-II-1", "物品詢問（What's this/that?）、顏色與單數冠詞 a/an",
      ["What is this", "a與an規則", "顏色與文具", "Yes/No問句"],
      { hanlin: "Here We Go 1 Unit 3–4：What's This? / What Color Is It?", kangxuan: "Wonder World 1 Unit 3–4：Is This a Pen? / Colors", nani: "Super Fun 1 Unit 3–4：It's a Ruler / Colors", hess: "Darbie/Follow Me 1：Stationery & Colors", joy: "Magic Joy 1：What's That? & Colors" },
      "重點分辨 a（子音開頭）與 an（母音 a, e, i, o, u 發音開頭：an apple, an eraser）。",
      ["正確使用 What's this/that? 與 Is this a/an ...? 問答物品", "學會詢問並回答物品顏色 What color is it?"], 20, 1),
    u("es-3-1-science-u1", "es", 3, 1, "science", null, 1, "exam1", "INb-II-1_INe-II-1", "植物的身體構造與磁鐵的奧祕",
      ["根莖葉花果種子", "磁極與磁力", "指北針", "電磁磁鐵生活應用"],
      { kangxuan: "第1–2單元 植物的身體・神奇的磁力", hanlin: "第1–2單元 植物世界・磁鐵的祕密", nani: "第1–2單元 認識植物・有趣的磁鐵" },
      "三年級首度開設自然科學！重點學習科學觀察記錄法：植物五大器官辨識與磁鐵 N/S 極、磁力穿透性實驗。",
      ["辨識植物根、莖、葉（葉緣葉脈）、花、果實與種子的特徵", "驗證磁鐵兩極磁力最強、同極相斥異極相吸與隔物吸引現象"], 25, 1),
    u("es-3-1-science-u2", "es", 3, 1, "science", null, 2, "exam2", "INa-II-2_INe-II-2", "空氣與風的特性、溶解現象與生活中的物質",
      ["空氣占空間", "壓縮空氣", "風向與風力", "食鹽砂糖溶解", "溶解度"],
      { kangxuan: "第3–4單元 空氣與風・奇妙的溶解", hanlin: "第3–4單元 空氣和風・廚房裡的溶解", nani: "第3–4單元 空氣與風・物質的溶解" },
      "期末透過空氣砲、注射筒壓縮與食鹽／糖／胡椒粉溶解實驗，建立控制變因的科學素養。",
      ["設計實驗證明空氣占有空間、可被壓縮且流動形成風", "比較影響物質溶解快慢的因素（水溫、攪拌、顆粒大小）"], 25, 2),
    u("es-3-1-social-u1", "es", 3, 1, "social", null, 1, "exam1", "社Aa-II-1", "我的家庭生活、校園自治與遵守團體規範",
      ["家庭分工", "姓氏與親戚稱謂", "班級公約", "校園安全"],
      { kangxuan: "第1–3單元 我的家庭・班級與校園生活", hanlin: "第1–3單元 家庭與我・友善校園生活", nani: "第1–3單元 溫暖的家・快樂的學校生活" },
      "三年級社會從自身生活圈（家庭→學校）出發，重點在親屬稱謂與民主討論訂定班規。",
      ["認識家庭成員角色分工與尊重不同家庭型態", "參與班會討論並理解遵守校規與公共規範的重要性"], 25, 1),
    u("es-3-1-social-u2", "es", 3, 1, "social", null, 2, "exam2", "社Ba-II-1", "我的居住地方、鄰里互動與節約消費觀念",
      ["居住社區", "公共設施", "聰明消費", "需要與想要"],
      { kangxuan: "第4–6單元 社區與鄰居・聰明消費好習慣", hanlin: "第4–6單元 居住的地方・理財與消費", nani: "第4–6單元 愛護社區・當個聰明消費者" },
      "期末融入基礎理財素養，教導分辨「需要（Needs）」與「想要（Wants）」及索取統一發票觀念。",
      ["認識住家附近的公私機構功能並愛護社區環境", "區分生活消費中的『需要』與『想要』，養成記帳儲蓄習慣"], 25, 1),

    u("es-3-2-chinese-u1", "es", 3, 2, "chinese", null, 1, "exam1", "Ad-II-2", "童詩意象、人物描寫與閱讀推論策略",
      ["人物外貌動作", "預測推論", "多音字", "段落仿寫"],
      { kangxuan: "第六冊 第一～二單元 閱讀風景與人物特寫", hanlin: "第六冊 第一～二單元 童詩與人物故事", nani: "第六冊 第一～二單元 生活萬花筒與寫人" },
      "三下加強透過對話與動作推測人物心情，並練習在作文中加入具體感官描寫。",
      ["從動作與對話線索推論故事角色的心情與想法", "辨識課文常見形近字與多音字並正確造句"], 25, 2),
    u("es-3-2-chinese-u2", "es", 3, 2, "chinese", null, 2, "exam2", "Bc-II-2", "科普說明文、神話寓言與完整作文練習",
      ["神話故事", "說明方法", "成語接龍", "作文結構"],
      { kangxuan: "第六冊 第三～四單元 科學故事與神話世界", hanlin: "第六冊 第三～四單元 趣味科普與寓言", nani: "第六冊 第三～四單元 探索與想像" },
      "期末涵蓋中外神話與科普短文，培養閱讀速度與 300 字完整敘事寫作能力。",
      ["整理說明文重點並比較不同事物的異同", "能獨立完成分段清楚、標點正確的 300 字短文"], 25, 2),
    u("es-3-2-math-u1", "es", 3, 2, "math", null, 1, "exam1", "N-3-5_N-3-10_N-3-14", "分數加減、公升與毫升、時間24時制與二步驟乘除",
      ["同分母加減", "公升毫升換算", "24小時制", "時間加減", "面積點數平方公分"],
      { kangxuan: "第1–5單元 分數的加減・除法・尋找規律・公斤與公克・小數", hanlin: "第1–5單元 除法・公升與毫升・時間・兩步驟乘除・面積", nani: "第1–5單元 乘法與除法・公升毫升・時間・面積・分數加減" },
      "三下期中涵蓋「1公升 = 1000毫升」、12/24小時制轉換、時間經過量計算，以及三位數除以一位數直式。",
      ["熟練三位數除以一位數（含商中間或末尾補 0）直式計算", "正確換算公升與毫升，並計算上午／下午與 24 時制的經過時間"], 30, 2),
    u("es-3-2-math-u2", "es", 3, 2, "math", null, 2, "exam2", "N-3-10_N-3-15_D-3-1", "一位小數加減、公斤公克換算、報讀表格與面積初探",
      ["一位小數", "十分位", "小數加減", "1公斤=1000公克", "二維表格", "平方公分"],
      { kangxuan: "第6–9單元 面積・乘法與除法・時間・統計表", hanlin: "第6–9單元 公斤與公克・分數加減・乘除應用・小數・報讀表格", nani: "第6–9單元 小數・公斤公克・乘除互逆・統計表格" },
      "首度認識「一位小數（十分位 0.1 = 1/10）」與讀懂高鐵／火車時刻表及票價二維表格。",
      ["理解十分位概念並熟練一位小數的直式加減（小數點對齊）", "讀懂時刻表、票價表與複合長條圖並擷取正確資訊"], 30, 2),
    u("es-3-2-english-u1", "es", 3, 2, "english", null, 1, "exam1", "B-II-2", "家庭職業介紹與描述外貌形容詞（He/She is...）",
      ["Who is he/she", "tall/short/thin", "家人稱謂", "人稱代名詞"],
      { hanlin: "Here We Go 2 Unit 1–2：Who's He? / He's Tall", kangxuan: "Wonder World 2 Unit 1–2：My Family & Adjectives", nani: "Super Fun 2 Unit 1–2：She's My Sister / Tall & Cute", hess: "Darbie/Follow Me 2：Family & Appearance", joy: "Magic Joy 2：Who Is She?" },
      "學會正確切換 he（男）與 she（女），並用形容詞描述家人高矮胖瘦與個性。",
      ["正確使用 he / she 搭配 is 介紹家人與朋友", "熟記基本形容詞（tall, short, thin, cute, happy, sad）"], 20, 1),
    u("es-3-2-english-u2", "es", 3, 2, "english", null, 2, "exam2", "B-II-2", "能力表達（Can you...?）與居家房間單字",
      ["Can you swim", "動作動詞", "房間名稱", "Where is Mom"],
      { hanlin: "Here We Go 2 Unit 3–4：Can You Swim? / Where's My Cat?", kangxuan: "Wonder World 2 Unit 3–4：I Can Dance / Rooms at Home", nani: "Super Fun 2 Unit 3–4：Can You Sing? / In the Kitchen", hess: "Darbie/Follow Me 2：Abilities & House", joy: "Magic Joy 2：Can You...? & Rooms" },
      "三下期末涵蓋 Can you...? 問答與居家空間（bedroom, kitchen, living room, bathroom）。",
      ["靈活運用 Can you + 原形動詞? 詢問能力並簡答 Yes, I can / No, I can't", "聽懂並說出居家房間名稱與 Where is...? 問答"], 20, 1),
    u("es-3-2-science-u1", "es", 3, 2, "science", null, 1, "exam1", "INb-II-4_INe-II-4", "種蔬菜與植物一生、水的三態變化",
      ["播種與開花結果", "冰水與水蒸氣", "蒸發凝結凝固融化", "溫度計使用"],
      { kangxuan: "第1–2單元 種蔬菜・水的三態變化", hanlin: "第1–2單元 蔬菜成長記・奇妙的水三態", nani: "第1–2單元 快樂種蔬菜・水的奇妙變化" },
      "「水的三態」必考：凝結（水蒸氣遇冷變小水滴，如冰杯外壁水珠與白煙） vs. 蒸發（液態水變無色看不見的水蒸氣）。",
      ["記錄蔬菜發芽、長葉、開花、結果的完整生命週期", "區分融化、凝固、蒸發、沸騰與凝結現象，並正確讀出溫度計刻度"], 25, 2),
    u("es-3-2-science-u2", "es", 3, 2, "science", null, 2, "exam2", "INb-II-5_INc-II-7", "動物的身體與運動方式、天氣觀測與氣象預報",
      ["動物分類", "足與翅膀運動", "氣溫雲量風向", "雨量測量", "氣象預報"],
      { kangxuan: "第3–4單元 動物大觀園・天氣變變變", hanlin: "第3–4單元 動物的世界・觀測天氣", nani: "第3–4單元 認識動物・天氣與生活" },
      "期末重點包含用二分類檢索表幫動物分家，以及認識百葉箱、雨量筒（直筒平底容器、單位毫米）與氣象符號。",
      ["觀察動物外形特徵與運動方式（爬、跳、飛、游）的關聯", "看懂氣象預報資訊（降雨機率、紫外線、溫度）並正確測量雨量"], 25, 2),
    u("es-3-2-social-u1", "es", 3, 2, "social", null, 1, "exam1", "社Ab-II-1", "認識家鄉的自然環境、地名由來與先民故事",
      ["家鄉地名", "地形與氣候", "古蹟老街", "先民生活"],
      { kangxuan: "第1–3單元 家鄉的地名與環境・家鄉的老故事", hanlin: "第1–3單元 探索家鄉・家鄉的過去", nani: "第1–3單元 家鄉風情・探訪家鄉歷史" },
      "從自己居住的縣市與行政區出發（如高雄左營舊城、蓮池潭），連結生活與歷史地理。",
      ["透過地名推測家鄉早期的自然環境、族群或歷史事件", "認識家鄉古蹟、傳統建築與先民開墾的生活智慧"], 25, 1),
    u("es-3-2-social-u2", "es", 3, 2, "social", null, 2, "exam2", "社Ac-II-1", "家鄉的傳統節慶、飲食工藝與特產文化",
      ["傳統節慶", "民俗技藝", "家鄉特產", "文化保存"],
      { kangxuan: "第4–6單元 家鄉的節慶與美食・愛護家鄉文化", hanlin: "第4–6單元 家鄉風俗・家鄉特產與保存", nani: "第4–6單元 傳統文化・家鄉好味道" },
      "鼓勵結合假日親子小旅行，認識在地農特產、廟宇祭典與工藝保存。",
      ["介紹農曆年、元宵、端午、中秋等傳統節慶及原住民族祭典", "認識家鄉代表特產並提出保存與推廣家鄉文化的點子"], 25, 1),

    // ==================== 四年級（4上／4下：國、數、英、自、社） ====================
    u("es-4-1-chinese-u1", "es", 4, 1, "chinese", null, 1, "exam1", "Ad-II-2", "四年級寫景記敘文、心智圖摘要與成語修辭",
      ["寫景順序", "排比設問誇飾", "心智圖摘要", "詞語辨析"],
      { kangxuan: "第七冊 第一～二單元 走讀自然與成長故事", hanlin: "第七冊 第一～二單元 探索視野與感動時刻", nani: "第七冊 第一～二單元 美麗風景與人物情懷" },
      "四上強調以「心智圖／表格」整理文章結構，並熟練排比、設問、誇飾與頂真等常見修辭。",
      ["運用刪去法與歸納法寫出全篇課文大意", "正確辨認排比、誇飾、設問修辭並融入作文描寫"], 30, 2),
    u("es-4-1-chinese-u2", "es", 4, 1, "chinese", null, 2, "exam2", "Ad-II-3", "人物傳記、讀書報告與基礎說明論述",
      ["人物特質推論", "讀書報告", "書信應用文", "閱讀理解"],
      { kangxuan: "第七冊 第三～四單元 人物典範與思辨閱讀", hanlin: "第七冊 第三～四單元 故事智慧與書香世界", nani: "第七冊 第三～四單元 典範人物與閱讀策略" },
      "期末重點為從具體事例分析人物性格，以及學習撰寫標準書信與讀書心得。",
      ["從傳記故事中提煉人物面對挫折的態度與關鍵作為", "完成格式正確的書信或讀書心得報告"], 30, 2),
    u("es-4-1-math-u1", "es", 4, 1, "math", null, 1, "exam1", "N-4-1_N-4-2_S-4-1", "一億以內的數、多位數乘除、角度量角器與公里換算",
      ["一億以內的數", "多位數乘法", "量角器量角畫角", "旋轉角", "三位數除以二位數", "1公里=1000公尺"],
      { kangxuan: "第1–5單元 一億以內的數・整數乘法・角度・整數除法・公里", hanlin: "第1–5單元 一億以內的數・乘法・角度・除法・三角形", nani: "第1–5單元 一億以內的數・乘法・角度・除法・公里" },
      "四上期中兩大難點：①「除數是二位數的直式除法（估商與調商）」；② 量角器看清楚內圈與外圈刻度避免讀成補角！",
      ["正確讀寫億以內大數並進行萬位加減估算", "熟練三位數除以二位數之估商直式計算與驗算", "正確使用量角器量角、畫指定度數角並計算拼組角度"], 30, 3),
    u("es-4-1-math-u2", "es", 4, 1, "math", null, 2, "exam2", "N-4-5_N-4-7_R-4-1", "三角形分類、真假帶分數互換加減、兩步驟四則運算與二位小數",
      ["等腰與正三角形", "真分數假分數帶分數", "先乘除後加減", "二位小數加減", "全等圖形"],
      { kangxuan: "第6–10單元 三角形・分數・整數四則・小數・統計圖", hanlin: "第6–10單元 分數・數量關係・整數四則・小數・長度公里", nani: "第6–10單元 三角形・小數・整數四則・分數・統計圖" },
      "四上期末奠定高年級核心！「假分數 ⇄ 帶分數互換」、「由左而右・有括號先算・先乘除後加減」以及「二位小數（百分位）」皆為必考重點。",
      ["依邊長與角度分類三角形並認識全等圖形的對應頂點與對應邊", "熟練假分數與帶分數互換及同分母帶分數加減", "正確運用併式與先乘除後加減規則計算整數四則問題"], 30, 3),
    u("es-4-1-english-u1", "es", 4, 1, "english", null, 1, "exam1", "B-II-3", "時間詢問（What time is it?）與數字 20–59",
      ["What time is it", "數字20到59", "o'clock", "日常作息", "自然發音長母音"],
      { hanlin: "Here We Go 3 Unit 1–2：What Time Is It? / Daily Life", kangxuan: "Wonder World 3 Unit 1–2：Time & Numbers 20–59", nani: "Super Fun 3 Unit 1–2：It's Seven Thirty", hess: "Darbie/Follow Me 3：Telling Time", joy: "Magic Joy 3：What Time Is It?" },
      "四年級開始大量運用長母音自然發音規則（a_e, i_e, o_e, u_e）拼讀單字，並熟練時間報讀。",
      ["流暢說出數字 1–59 並問答時刻 What time is it? / It's ten fifteen.", "運用長母音魔法 e（Magic e）規則拼讀生字"], 25, 2),
    u("es-4-1-english-u2", "es", 4, 1, "english", null, 2, "exam2", "B-II-3", "現在進行式入門（What are you doing?）與地點所在",
      ["What are you doing", "reading/writing/eating", "Where are you", "居家與學校場所"],
      { hanlin: "Here We Go 3 Unit 3–4：What Are You Doing? / Where Are You?", kangxuan: "Wonder World 3 Unit 3–4：Present Progressive & Places", nani: "Super Fun 3 Unit 3–4：I'm Studying / At School", hess: "Darbie/Follow Me 3：Actions Now", joy: "Magic Joy 3：What Is He Doing?" },
      "首度接觸「Be 動詞 + V-ing」現在進行式！提醒孩子千萬不能漏寫 Be 動詞（I am reading.）。",
      ["熟練運用 What are you doing? / What is he doing? 描述正在進行的動作", "正確拼寫常見 V-ing 動詞並結合場所單字造句"], 25, 2),
    u("es-4-1-science-u1", "es", 4, 1, "science", null, 1, "exam1", "INc-II-8_INb-II-6", "月亮的盈虧觀測與水域生態環境（水生生物）",
      ["月相盈虧", "農曆初一十五", "挺水浮葉沉水漂浮植物", "水生動物呼吸運動"],
      { kangxuan: "第1–2單元 月亮・水生家族", hanlin: "第1–2單元 觀測月亮・水域環境與生物", nani: "第1–2單元 美麗的月亮・水生生物世界" },
      "月相必考口訣：「上上西（上半月亮右邊、西落）、下下東（下半月亮左邊）」，農曆初一新月、十五滿月！水生植物四大類型配對亦為期中必出題。",
      ["記錄月亮方位與高度角變化，配對農曆日期與月相形狀（眉月、上弦、滿月、下弦）", "分辨挺水、浮葉、沉水與漂浮植物構造特色及水生動物適應方式"], 30, 2),
    u("es-4-1-science-u2", "es", 4, 1, "science", null, 2, "exam2", "INe-II-6_INe-II-7", "光的直線傳播、反射折射彩虹與能源交通工具",
      ["光直線前進", "反射現象", "折射現象", "色散與彩虹", "能源與輪子動力"],
      { kangxuan: "第3–4單元 奇妙的光・能源與運輸工具", hanlin: "第3–4單元 光的現象・交通工具與能源", nani: "第3–4單元 光與彩虹・運輸工具與能源" },
      "期末重點分辨「光的反射（鏡子、萬花筒、潛望鏡）」與「光的折射（筷子在水中折斷、池底變淺、放大鏡）」，以及再生能源認識。",
      ["舉例說明光的直線前進、反射、折射與三稜鏡色散形成彩虹現象", "比較不同交通工具的動力構造並認識節約能源與綠能"], 30, 2),
    u("es-4-1-social-u1", "es", 4, 1, "social", null, 1, "exam1", "社Ab-II-2", "家鄉的地形氣候、土地利用與產業轉型",
      ["家鄉地形", "水資源", "農漁牧工商業", "產業轉型"],
      { kangxuan: "第1–3單元 家鄉的自然環境・家鄉的產業與生活", hanlin: "第1–3單元 家鄉地形氣候・家鄉的產業", nani: "第1–3單元 家鄉風貌・家鄉的各行各業" },
      "探討自然環境如何決定家鄉產業（如平原種稻、沿海養殖漁業、都會區發展服務與科技業）。",
      ["說明地形、氣候與河川如何影響家鄉聚落與農工商業分布", "認識家鄉傳統產業如何結合觀光與科技成功轉型"], 25, 2),
    u("es-4-1-social-u2", "es", 4, 1, "social", null, 2, "exam2", "社Ac-II-2", "家鄉的人口變遷、交通革新與公共服務",
      ["人口遷移", "少子高齡化初探", "交通演變", "縣市政府服務"],
      { kangxuan: "第4–6單元 家鄉的人口與交通・家鄉的公共生活", hanlin: "第4–6單元 家鄉的交通與人口・打造幸福家鄉", nani: "第4–6單元 家鄉的交通發展・人口與新風貌" },
      "期末連結真實市政生活，了解捷運、公車、長照與圖書館等公共資源。",
      ["比較早期與現代交通工具如何縮短家鄉對外距離", "觀察家鄉人口增減現象，思考如何共建友善高齡與多元文化家園"], 25, 2),

    u("es-4-2-chinese-u1", "es", 4, 2, "chinese", null, 1, "exam1", "Ad-II-2", "記敘抒情深化、說明文比較閱讀與文句潤飾",
      ["文章結構分析", "譬喻轉化映襯", "長句縮寫擴寫", "成語應用"],
      { kangxuan: "第八冊 第一～二單元 生活風景與知性探索", hanlin: "第八冊 第一～二單元 閱讀策略與自然寫作", nani: "第八冊 第一～二單元 心靈視野與科普閱讀" },
      "四下強化文章段落間的承接過渡句，以及多文本比較閱讀能力。",
      ["找出文章承上啟下的過渡句並分析段落主旨", "運用映襯與感官細節讓記敘文更有畫面感"], 30, 2),
    u("es-4-2-chinese-u2", "es", 4, 2, "chinese", null, 2, "exam2", "Ad-II-3", "故事改寫、古典詩詞與議論文前導（表達看法）",
      ["表達觀點", "古詩詞意境", "劇本故事", "寫作統整"],
      { kangxuan: "第八冊 第三～四單元 經典故事與多元視角", hanlin: "第八冊 第三～四單元 詩詞之光與觀點表達", nani: "第八冊 第三～四單元 智慧故事與邁向高年級" },
      "四下期末開始練習針對生活議題提出理由支持自己的看法，銜接五年級議論文。",
      ["讀懂古詩詞並體會詩人情感", "針對生活議題寫出清楚主張與 2 個以上具體理由"], 30, 2),
    u("es-4-2-math-u1", "es", 4, 2, "math", null, 1, "exam1", "N-4-4_N-4-6_S-4-6", "億以上大數、小數乘整數、四邊形性質與周長面積公式",
      ["兆與億大數", "概數四捨五入", "小數乘以整數", "平行與垂直", "四邊形分類", "長正方形面積"],
      { kangxuan: "第1–5單元 統計圖・分數加減與整數倍・概數・小數乘法・四邊形", hanlin: "第1–5單元 億以上大數・小數乘法・概數・四邊形・周長與面積", nani: "第1–5單元 統計圖・分數整數倍・四邊形・小數乘法・概數" },
      "四下期中關鍵：熟記「無條件進入、無條件捨去、四捨五入」取概數規則，以及長方形／正方形周長與面積公式（1平方公尺 = 10000平方公分）！",
      ["熟練四捨五入、無條件進入與捨去法取指定位數概數", "辨識正方形、長方形、菱形、平行四邊形與梯形的邊角與對角線特徵", "運用面積與周長公式解複合圖形與單位換算（m² ⇄ cm²）"], 30, 3),
    u("es-4-2-math-u2", "es", 4, 2, "math", null, 2, "exam2", "N-4-6_N-4-13_S-4-4", "等值分數小數互換、時間加減計算、體積點數與長條折線圖",
      ["等值分數", "分數換小數", "時間跨日加減", "1立方公分積木點數", "折線圖判讀"],
      { kangxuan: "第6–10單元 周長與面積・等值分數・時間加減・體積・億以上大數", hanlin: "第6–10單元 等值分數・時間計算・立方公分體積・統計圖", nani: "第6–10單元 周長面積・等值分數・時間計算・立方公分體積" },
      "「等值分數（為五上擴分約分暖身）」與「時間跨上午下午／跨日加減」是期末高頻考點。",
      ["認識等值分數並將分母為 2, 4, 5, 10, 100 的分數與小數互換", "正確計算跨午、跨日時間加減，並點數正方體積木求複合體積"], 30, 2),
    u("es-4-2-english-u1", "es", 4, 2, "english", null, 1, "exam1", "B-II-3", "天氣描述、食物喜好（Do you like...?）與三餐飲食",
      ["How's the weather", "Do you like pizza", "食物飲品單字", "天氣穿著"],
      { hanlin: "Here We Go 4 Unit 1–2：How's the Weather? / Do You Like Apples?", kangxuan: "Wonder World 4 Unit 1–2：Weather & Food Preferences", nani: "Super Fun 4 Unit 1–2：It's Rainy / I Like Noodles", hess: "Darbie/Follow Me 4：Weather & Food", joy: "Magic Joy 4：Weather & Likes" },
      "注意 Do you like + 複數可數名詞（apples, bananas）或不可數名詞（milk, juice）的細節！",
      ["流暢問答天氣狀況 How's the weather? 與建議活動", "正確使用 Do you like...? / Yes, I do / No, I don't 表達飲食喜好"], 25, 2),
    u("es-4-2-english-u2", "es", 4, 2, "english", null, 2, "exam2", "B-II-3", "詢問數量（How many...?）、場所與日常消費價格",
      ["How many", "複數名詞變化", "There are", "金額與商店單字"],
      { hanlin: "Here We Go 4 Unit 3–4：How Many Bears Are There? / Places", kangxuan: "Wonder World 4 Unit 3–4：How Many...? / Shopping", nani: "Super Fun 4 Unit 3–4：How Many? & Town", hess: "Darbie/Follow Me 4：Counting & Places", joy: "Magic Joy 4：How Many & Places" },
      "四下期末銜接名詞複數規則（+s, +es）與 How many + 複數名詞 are there? 句型。",
      ["掌握規則名詞變複數拼法並用 How many ... are there? 問答數量", "看懂簡易英文菜單或商店價目表並完成對話"], 25, 2),
    u("es-4-2-science-u1", "es", 4, 2, "science", null, 1, "exam1", "INe-II-8_INb-II-7", "毛細與虹吸連通管現象、昆蟲的一生（完全與不完全變態）",
      ["毛細現象", "虹吸現象", "連通管原理", "完全變態", "不完全變態", "昆蟲六足三節"],
      { kangxuan: "第1–2單元 水的移動・昆蟲家族", hanlin: "第1–2單元 奇妙的水移動・昆蟲王國", nani: "第1–2單元 水的奇幻旅程・認識昆蟲" },
      "四下自然兩大必考：① 毛細（細縫越大爬越低）、虹吸（管內裝滿水、出水口低於水面）、連通管（水面一樣高）；② 昆蟲特徵（頭胸腹、六隻腳）與完全變態（卵幼蛹成，如蝴蝶鍬形蟲）vs. 不完全變態（無蛹期，如螳螂蝗蟲）！",
      ["分辨生活中毛細、虹吸與連通管原理的實際應用（如茶壺、洗手台U型管、換魚缸水）", "分辨昆蟲與非昆蟲（蜘蛛、馬陸），比較完全變態與不完全變態生命週期"], 30, 2),
    u("es-4-2-science-u2", "es", 4, 2, "science", null, 2, "exam2", "INe-II-9_INc-II-9", "簡易電路（通路・串並聯・導體）與大地地貌（岩石礦物與土壤）",
      ["通路斷路", "燈泡串聯並聯", "電池串聯並聯", "導體與絕緣體", "岩石與礦物", "地震防災"],
      { kangxuan: "第3–4單元 有趣的電路・岩石與土壤", hanlin: "第3–4單元 電路大作戰・大地奧祕", nani: "第3–4單元 奇妙的電路・大地與岩石" },
      "電路串並聯是高頻考點！燈泡並聯各支路獨立不互相影響、電池串聯燈泡最亮（並聯亮度不變但較耐用）。",
      ["成功連接燈泡通路，分辨導體（金屬、石墨）與不良導體", "比較電池與燈泡串聯、並聯對亮度的影響，並認識常見岩石礦物與地震應變"], 30, 3),
    u("es-4-2-social-u1", "es", 4, 2, "social", null, 1, "exam1", "社Bc-II-1", "台灣原住民與早期多元族群文化、家鄉建築美學",
      ["多元族群", "閩南客家原民新住民", "傳統建築三合院", "宗教信仰"],
      { kangxuan: "第1–3單元 家鄉的多元文化・建築與信仰", hanlin: "第1–3單元 多元族群家鄉・家鄉建築與生活", nani: "第1–3單元 族群共融・家鄉文化資產" },
      "深化對台灣各族群語言、飲食、信仰與傳統民居建築的理解與尊重。",
      ["認識家鄉不同族群的語言、建築與生活習俗特色", "理解文化交流如何豐富家鄉風貌，並尊重多元信仰"], 25, 2),
    u("es-4-2-social-u2", "es", 4, 2, "social", null, 2, "exam2", "社Da-II-1", "家鄉環境問題、永續發展與小小公民行動",
      ["環境汙染", "減塑減碳", "文化保存", "家鄉願景"],
      { kangxuan: "第4–6單元 愛護家鄉環境・家鄉的新願景", hanlin: "第4–6單元 家鄉問題與對策・永續家鄉", nani: "第4–6單元 守護家鄉・展望未來" },
      "引導孩子關注家鄉空氣、水質、垃圾減量與老街保存，規劃可行的小小公民行動。",
      ["辨識家鄉面臨的環境與發展挑戰並提出具體改善建議", "了解個人日常減塑、節能行動如何促進家鄉永續發展"], 25, 2),

    // ==================== 六年級（6上／6下：國、數、英、自、社） ====================
    u("es-6-1-chinese-u1", "es", 6, 1, "chinese", null, 1, "exam1", "Ad-III-2", "高年級深度記敘抒情、說明文結構與修辭綜合",
      ["借景抒情", "首尾呼應", "修辭綜合", "成語典故", "長文摘要"],
      { kangxuan: "第十一冊 第一～二單元 生命風景與文化印記", hanlin: "第十一冊 第一～二單元 閱讀世界與人物刻畫", nani: "第十一冊 第一～二單元 視野與人文關懷" },
      "小六語文開始銜接國中深度，評量常考長文主旨推論、借物抒情與四字成語語境辨析。",
      ["分析文章首尾呼應、倒敘與借景抒情等進階寫作手法", "精準辨識同音異形字與易誤用成語"], 30, 2),
    u("es-6-1-chinese-u2", "es", 6, 1, "chinese", null, 2, "exam2", "Ad-III-3", "文言文短篇入門、議論文駁論與跨領域閱讀素養",
      ["文言文入門", "古今詞義", "議論文論證", "非連續文本", "圖表閱讀"],
      { kangxuan: "第十一冊 第三～四單元 古典名篇與思辨寫作", hanlin: "第十一冊 第三～四單元 經典文言與論說力", nani: "第十一冊 第三～四單元 古今對話與閱讀素養" },
      "小六上期末增加淺近文言文與論說文比重，提前適應國中七年級國文考題風格。",
      ["掌握常見文言虛詞（之、其、而、以）並流暢白話翻譯", "結合圖表數據與文章論點回答開放式閱讀素養題"], 35, 3),
    u("es-6-1-math-u1", "es", 6, 1, "math", null, 1, "exam1", "N-6-1_N-6-3_N-6-4", "最大公因數最小公倍數（質因數分解）、分數除法與小數除法",
      ["質數合數", "短除法", "最大公因數最小公倍數", "互質", "分數除法", "小數除法", "長條圖折線圖"],
      { kangxuan: "第1–5單元 最大公因數與最小公倍數・分數除法・數量關係・小數除法・長條圖與折線圖", hanlin: "第1–5單元 最大公因數與最小公倍數・分數除法・長條圖折線圖・小數除法・圓周長與圓面積", nani: "第1–5單元 質因數分解與短除法・分數除法・小數除法・圓周率與圓面積" },
      "小六上期中三大核心直通國一上數學！質因數分解短除法、分數除以分數（乘以倒數）、小數除以小數（商與餘數小數點位置不同！）務必練到零失誤。",
      ["熟練短除法求質因數分解、最大公因數與最小公倍數", "掌握分數除法倒數法則與小數除法中『餘數對齊原小數點』的關鍵陷阱", "能不經計算判斷除數大於／等於／小於 1 時，商與被除數的大小關係"], 35, 3),
    u("es-6-1-math-u2", "es", 6, 1, "math", null, 2, "exam2", "N-6-6_S-6-3_S-6-2", "圓周長與圓面積、比與比值正比、放大縮小與比例尺",
      ["圓周率3.14", "圓面積與扇形面積", "最簡整數比", "比值", "正比關係", "放大縮小圖", "比例尺"],
      { kangxuan: "第6–10單元 圓周長與扇形周長・比與比值・縮圖與比例尺・圓面積・等量公理", hanlin: "第6–10單元 比與比值・圓與扇形面積・速率前導・縮放與比例尺・等量公理", nani: "第6–10單元 比、比值與正比・扇形面積・縮圖與比例尺・等量公理" },
      "小六上期末必考 3.14 簡算技巧（先化簡再最後乘 3.14！）、比與比值（前項÷後項）及地圖比例尺（1:50000 記住單位要先同化為公分）。",
      ["熟記圓周長、圓面積與扇形弧長面積公式，並算出複合圖形面積", "化簡整數、分數、小數比為最簡整數比並活用正比解應用題", "理解縮放圖邊長與面積的平方倍關係，並正確換算地圖比例尺"], 35, 3),
    u("es-6-1-english-u1", "es", 6, 1, "english", null, 1, "exam1", "B-III-4", "過去式入門（Where were you yesterday?）、地點與活動",
      ["was/were", "yesterday/last night", "過去時間副詞", "地點單字"],
      { hanlin: "Here We Go 7 Unit 1–2：Where Were You Yesterday? / Past Activities", kangxuan: "Wonder World 7 Unit 1–2：Past Tense Be & Places", nani: "Super Fun 7 Unit 1–2：I Was at the Park", hess: "Darbie/Follow Me 7：Past Be & Places", joy: "Magic Joy 7：Where Were You?" },
      "小六英語率先銜接國中七下 Be 動詞過去式（was / were），熟悉單複數人稱配對可大幅減輕國一壓力。",
      ["正確搭配 was (I/he/she/it) 與 were (you/we/they) 描述過去所在位置", "熟記過去時間副詞 yesterday, last weekend, last night"], 25, 2),
    u("es-6-1-english-u2", "es", 6, 1, "english", null, 2, "exam2", "B-III-4", "一般動詞過去式、問路指路與旅遊文化",
      ["過去式動詞ed", "不規則過去式", "問路指路", "go straight/turn left", "旅遊單字"],
      { hanlin: "Here We Go 7 Unit 3–4：What Did You Do? / How Can I Get There?", kangxuan: "Wonder World 7 Unit 3–4：Past Actions & Giving Directions", nani: "Super Fun 7 Unit 3–4：Did You Go...? / Directions", hess: "Darbie/Follow Me 7：Past Tense & Directions", joy: "Magic Joy 7：What Did You Do?" },
      "掌握助動詞 Did 問句後動詞必還原形，以及看地圖用 go straight, turn left/right 指路。",
      ["熟練規則（-ed）與常見不規則過去式動詞（went, ate, saw, did, had）", "能讀懂簡易街區地圖並用英文問路與指引方向"], 25, 2),
    u("es-6-1-science-u1", "es", 6, 1, "science", null, 1, "exam1", "INc-III-13_INe-III-7", "天氣變化（氣團鋒面颱風）與熱的傳播・保溫散熱",
      ["水循環", "冷鋒暖鋒滯留鋒", "颱風結構", "熱脹冷縮", "傳導對流輻射", "保溫瓶原理"],
      { kangxuan: "第1–2單元 天氣的變化・熱對物質的影響", hanlin: "第1–2單元 多變的天氣・熱的傳播與應用", nani: "第1–2單元 天氣變變變・熱與物質" },
      "小六上自然銜接國中理化與地科！必考衛星雲圖與地面天氣圖符號（H 高氣壓、L 低氣壓、冷暖鋒），以及熱傳導（固體）、對流（流體熱升冷降）、輻射（不需介質）三種方式。",
      ["看懂地面天氣圖的氣壓與鋒面符號並預測天氣變化", "舉例說明熱脹冷縮現象，並分辨傳導、對流與輻射在保溫與散熱上的應用"], 30, 3),
    u("es-6-1-science-u2", "es", 6, 1, "science", null, 2, "exam2", "INc-III-14_INe-III-8", "大地地貌變化（風化侵蝕搬運堆積）與電磁作用・電磁鐵",
      ["風化侵蝕搬運堆積", "河流上中下游", "海岸地形", "電流磁效應", "電磁鐵磁力變因"],
      { kangxuan: "第3–4單元 大地的奧祕・電磁作用", hanlin: "第3–4單元 流水與地貌・神奇的電磁鐵", nani: "第3–4單元 大地與地貌・電與磁的魔法" },
      "電磁鐵實驗是期考大重點：增加線圈圈數、串聯更多電池、放入鐵棒可增強磁力；改變電池正負極或線圈纏繞方向會反轉電磁鐵 N/S 極！",
      ["區分河流上中下游侵蝕、搬運、堆積作用及形成的河谷、曲流與沙洲地貌", "設計對照實驗驗證影響電磁鐵磁力強弱與磁極方向的因素"], 30, 3),
    u("es-6-1-social-u1", "es", 6, 1, "social", null, 1, "exam1", "社Da-III-1_社Db-III-1", "民主法治、憲法保障與台灣經濟理財觀念",
      ["憲法基本權利義務", "政府五院初探", "儲蓄與投資風險", "生產與消費", "公平貿易"],
      { kangxuan: "第1–3單元 民主與法治・現代生活與經濟", hanlin: "第1–3單元 法律與公民生活・消費理財與生產", nani: "第1–3單元 台灣民主法治・經濟生活面面觀" },
      "小六上社會導入公民與基礎經濟概念，認識憲法賦予的人民權利義務與儲蓄／風險分散理財觀。",
      ["認識人民四大基本權利（平等、自由、受益、參政）與納稅等義務", "理解生產、消費與理財投資的基本風險與報酬觀念"], 30, 2),
    u("es-6-1-social-u2", "es", 6, 1, "social", null, 2, "exam2", "社Dc-III-1", "科技創新影響、資訊倫理與文化保存",
      ["科技雙面刃", "著作權與網路素養", "假訊息查證", "無形文化資產"],
      { kangxuan: "第4–6單元 科技改變生活・守護文化與媒體素養", hanlin: "第4–6單元 科技與生活倫理・資訊素養", nani: "第4–6單元 科技創新・數位公民與文化" },
      "結合當代 AI、網路霸凌防制、著作權尊重與媒體查證，培養成熟數位公民素養。",
      ["討論科技帶來的便利與隱私／環境衝擊，落實數位倫理與著作權保護", "運用多方查證方法辨別網路假訊息與詐騙陷阱"], 30, 2),

    u("es-6-2-chinese-u1", "es", 6, 2, "chinese", null, 1, "exam1", "Ad-III-3", "中外名著選讀、修辭鑑賞與深度論說寫作",
      ["名著賞析", "文言短文", "論說文結構", "修辭綜合"],
      { kangxuan: "第十二冊 第一～二單元 經典名著與思辨視野", hanlin: "第十二冊 第一～二單元 文學殿堂與深度閱讀", nani: "第十二冊 第一～二單元 閱讀經典與思考" },
      "小六下為國小畢業前總整理，加強古今名篇對讀與 500 字論說／抒情寫作能力。",
      ["賞析中外經典文學選段並比較不同文化背景的人物刻畫", "運用舉例、正反對比與引經據典強化作文說服力"], 30, 3),
    u("es-6-2-chinese-u2", "es", 6, 2, "chinese", null, 2, "exam2", "Cc-III-1", "畢業感恩書寫、跨領域素養閱讀與國中語文銜接",
      ["畢業抒情文", "閱讀素養總整理", "語文常識銜接", "演講與發表"],
      { kangxuan: "第十二冊 第三～四單元 築夢起飛與青春序曲", hanlin: "第十二冊 第三～四單元 感恩惜別與迎向未來", nani: "第十二冊 第三～四單元 夢想啟航與總複習" },
      "小六下期末時程較早（通常 5 月底～6 月初畢業考），建議搭配國中預備閱讀清單平滑銜接。",
      ["完成一篇情感真摯的畢業成長回顧散文", "統整國小階段標點、修辭、成語與古詩詞知識"], 30, 2),
    u("es-6-2-math-u1", "es", 6, 2, "math", null, 1, "exam1", "N-6-5_N-6-7_S-6-4", "分數與小數四則混合運算、速率問題與角柱圓柱體積表面積",
      ["分數小數四則", "速率距離時間", "平均速率", "追趕相遇", "柱體體積底面積乘高", "柱體表面積"],
      { kangxuan: "第1–3單元 分數與小數的計算・速率・形體關係體積與表面積", hanlin: "第1–3單元 小數與分數四則・角柱與圓柱・速率", nani: "第1–3單元 分數小數四則・柱體體積與表面積・速率" },
      "小六下期中兩大魔王：① 速率（距離 = 速率 × 時間，切記平均速率 = 總距離 ÷ 總時間，絕對不是兩速率相加除以 2！）；② 柱體體積 = 底面積 × 高。",
      ["熟練分數與小數混合四則運算（含分配律巧算）", "靈活換算秒速、分速、時速並解決平均速率、相遇與追趕問題", "計算三角柱、梯形柱、圓柱與空心柱體的體積與表面積"], 35, 3),
    u("es-6-2-math-u2", "es", 6, 2, "math", null, 2, "exam2", "N-6-8_N-6-9_D-6-1", "基準量與比較量、怎樣解題（雞兔・年齡・植樹）與圓形圖",
      ["基準量與比較量", "母子和母子差", "雞兔同籠", "年齡問題", "間隔植樹問題", "圓形百分圖"],
      { kangxuan: "第4–6單元 基準量與比較量・怎樣解題・圓形圖", hanlin: "第4–6單元 圓形圖・基準量與比較量・怎樣解題", nani: "第4–6單元 基準量與比較量・圓形圖・怎樣解題" },
      "畢業考重點！「基準量設為 1」求母子和／母子差，以及雞兔同籠、年齡差不變、流水船速等經典應用題，皆是國一上方程式的超強鋪墊。",
      ["畫出線段圖區分基準量與比較量，正確求解母子和與母子差問題", "熟練列表與假設法解決雞兔同籠、植樹間隔與年齡問題", "繪製並判讀圓形百分圖與圓形圖（圓心角 = 360° × 比率）"], 35, 3),
    u("es-6-2-english-u1", "es", 6, 2, "english", null, 1, "exam1", "B-III-4", "未來式計畫（be going to / will）、季節與跨文化節慶",
      ["be going to", "未來計畫", "季節活動", "國家與語言"],
      { hanlin: "Here We Go 8 Unit 1–2：What Are You Going to Do? / Seasons", kangxuan: "Wonder World 8 Unit 1–2：Future Plans & Countries", nani: "Super Fun 8 Unit 1–2：I'm Going to Visit... / World", hess: "Darbie/Follow Me 8：Future Plans", joy: "Magic Joy 8：Going to... & Travel" },
      "熟悉 be going to + 原形動詞 表達未來計畫，與現在進行式區分清楚。",
      ["正確使用 be going to + 原形動詞談論週末或暑假計畫", "認識常見國家名稱、特色食物與跨文化問候"], 25, 2),
    u("es-6-2-english-u2", "es", 6, 2, "english", null, 2, "exam2", "D-III-1", "國小 300 核心單字總複習、四大時態比較與國中先修閱讀",
      ["國小必背單字", "時態總整理", "短文閱讀理解", "國中銜接"],
      { hanlin: "Here We Go 8 Unit 3–4 & Review：Graduation & Reading", kangxuan: "Wonder World 8 Unit 3–4 & Review：Dream Jobs & Review", nani: "Super Fun 8 Unit 3–4 & Review：My Dream & Wrap-up", hess: "Darbie/Follow Me 8：Wrap-up Review", joy: "Magic Joy 8：Graduation Review" },
      "畢業前系統統整現在簡單式、現在進行式、過去式與未來式，讓國一上英語游刃有餘！",
      ["分辨現在簡單式、現在進行式、過去式與未來式的基本時間關鍵字", "熟練教育部國小 300 基礎字彙拼讀並讀懂短篇英語故事"], 25, 2),
    u("es-6-2-science-u1", "es", 6, 2, "science", null, 1, "exam1", "INe-III-9_INb-III-7", "簡單機械（槓桿・滑輪・輪軸・齒輪）與微生物・食物保存",
      ["槓桿三點", "省力與費力槓桿", "定滑輪動滑輪", "輪軸齒輪", "黴菌與發酵", "食物保存方法"],
      { kangxuan: "第1–2單元 巧妙的施力工具・食物與微生物", hanlin: "第1–2單元 簡單機械・微生物與食品保存", nani: "第1–2單元 省力好幫手・奇妙的微生物" },
      "簡單機械必考口訣：「抗力臂＜施力臂＝省力費時（如開瓶器、動滑輪、方向盤施力在輪）；抗力臂＞施力臂＝費力省時（如筷子、麵包夾、掃把）」！",
      ["標出槓桿支點、施力點與抗力點，判斷各種工具省力或費力特性", "比較定滑輪、動滑輪、輪軸與齒輪的傳動方向與省力效果", "了解影響食物發霉的因素（水分、溫度、空氣）與食物保存科學原理"], 30, 3),
    u("es-6-2-science-u2", "es", 6, 2, "science", null, 2, "exam2", "INg-III-2", "生物與環境適應、全球氣候變遷與永續行動",
      ["生物適應環境", "外來入侵種", "溫室效應", "碳足跡", "SDGs永續發展"],
      { kangxuan: "第3單元 生物與環境・永續家園", hanlin: "第3單元 生態環境與永續發展", nani: "第3單元 珍愛地球與生態保育" },
      "小六下因畢業提早通常安排 3 大單元，期末聚焦氣候變遷、減碳生活與生態保育。",
      ["舉例說明動植物如何演化外形與行為以適應沙漠、極地或雨林環境", "理解溫室氣體、外來種威脅與個人在日常生活中落實減碳永續的方法"], 30, 2),
    u("es-6-2-social-u1", "es", 6, 2, "social", null, 1, "exam1", "社Ab-III-3_社Cb-III-4", "放眼世界：全球氣候地形、多元文化與宗教古文明",
      ["七大洲五大洋", "熱帶溫帶寒帶", "四大古文明", "世界主要宗教", "文化遺產"],
      { kangxuan: "第1–2單元 認識世界自然環境・世界多元文化與古文明", hanlin: "第1–2單元 探索世界舞台・多元文化之美", nani: "第1–2單元 世界自然風貌・跨文化探索" },
      "小六下社會將視野從台灣擴展到全球，為國中地理與世界史打下絕佳基礎。",
      ["在地圖上指出七大洲、五大洋與主要氣候區對人類建築飲食的影響", "認識世界主要宗教、節慶與重要世界文化自然遺產"], 30, 2),
    u("es-6-2-social-u2", "es", 6, 2, "social", null, 2, "exam2", "社Dd-III-1", "全球化浪潮、國際組織與世界公民永續目標（SDGs）",
      ["全球化", "國際貿易分工", "聯合國與NGO", "氣候變遷", "SDGs"],
      { kangxuan: "第3–4單元 全球化與國際組織・攜手共創永續未來", hanlin: "第3–4單元 地球村生活・世界公民行動", nani: "第3–4單元 全球關聯與國際合作・永續地球村" },
      "期末結合國際時事，探討貿易互通、跨國防疫、氣候協議與聯合國永續發展目標。",
      ["分析全球化對商品流通、文化交流與貧富差距帶來的機會與挑戰", "認識主要國際組織（聯合國、WHO、WTO、紅十字會等）角色與 SDGs 目標"], 30, 2)
  ];

  // =========================================================================
  // 四、國中二年級與三年級（8～9 年級上／下學期全科全段考 108 課綱單元庫）
  // =========================================================================
  var JUNIOR_OTHER_UNITS = [
    // ==================== 八年級上學期（8上） ====================
    u("jh-8-1-chinese-u1", "jh", 8, 1, "chinese", null, 1, "exam1", "Ad-IV-2", "古體詩、古典駢韻小品（陋室銘／古詩十九首）與現代散文",
      ["古體詩", "古詩十九首", "陋室銘", "劉禹錫", "對偶", "借景抒情"],
      { hanlin: "第1–3課 古詩選・田園之秋選・陋室銘", kangxuan: "第1–3課 古詩十九首・陋室銘・現代抒情散文", nani: "第1–3課 古體詩選・陋室銘・記敘寫景" },
      "八上一段必考〈陋室銘〉託物言志與「古詩 vs. 樂府 vs. 近體詩」完整比較表。",
      ["比較古體詩與近體詩在字數、平仄、押韻與對仗上的差異", "賞析〈陋室銘〉『惟吾德馨』的安貧樂道與銘文押韻特色"], 40, 2),
    u("jh-8-1-chinese-u2", "jh", 8, 1, "chinese", null, 2, "exam2", "Ad-IV-2", "宋代山水遊記（記承天夜遊）、張潮幽夢影與書法字體常識",
      ["記承天夜遊", "蘇軾", "幽夢影", "閒人", "書法常識", "小篆隸書楷書行草"],
      { hanlin: "第5–7課 記承天夜遊・詞選或現代散文・書法常識", kangxuan: "第5–7課 記承天夜遊・張潮格言・漢字書法演變", nani: "第5–7課 記承天夜遊・文言短篇・書法字體鑑賞" },
      "蘇軾〈記承天夜遊〉僅 84 字卻極精煉，必考「庭下如積水空明，水中藻荇交橫，蓋竹柏影也」的譬喻與豁達心境。",
      ["精準翻譯〈記承天夜遊〉並體會蘇軾貶謫黃州仍自稱『閒人』的灑脫", "辨識篆、隸、楷、行、草五種書體的筆畫特徵與代表書法家"], 40, 2),
    u("jh-8-1-chinese-u3", "jh", 8, 1, "chinese", null, 3, "exam3", "Ad-IV-2", "經典寓言散文（愛蓮說／五代史伶官傳序前導・現代論說）與語文修辭",
      ["愛蓮說", "周敦頤", "菊牡丹蓮象徵", "語文常識詞彙結構", "複詞構詞"],
      { hanlin: "第8–10課 愛蓮說・現代論說文・語文常識（複詞與修辭）", kangxuan: "第8–10課 愛蓮說・鳥・語文天地（構詞法）", nani: "第8–10課 愛蓮說・古典散文・詞彙結構" },
      "期末必考〈愛蓮說〉以菊（隱逸）、牡丹（富貴）、蓮（君子）三花映襯，以及並列／偏正／動賓／主謂等構詞結構。",
      ["分析〈愛蓮說〉三花象徵意義與『出淤泥而不染』的君子品格", "分辨雙聲疊韻聯綿詞與並列、偏正、動賓等複合詞結構"], 40, 2),

    u("jh-8-1-english-u1", "jh", 8, 1, "english", null, 1, "exam1", "B-IV-7", "一般動詞過去簡單式、不規則變化與連接詞 because / so",
      ["一般動詞過去式", "did助動詞", "不規則動詞表", "because與so不同時出現", "旅遊與假期"],
      { hanlin: "Book 3 Unit 1–2：Past Simple & Because / So", kangxuan: "Book 3 Unit 1–2：What Did You Do? / Because & So", nani: "Book 3 Unit 1–2：Past Tense & Conjunctions" },
      "八上一段必背 60+ 常見不規則動詞過去式！牢記英文規則「because 與 so 絕對不可同時出現在同一句中」。",
      ["熟背常見不規則過去式動詞並熟練 did 疑問否定句（後接原形動詞）", "正確使用 because / so / when / before / after 連接兩個子句"], 40, 2),
    u("jh-8-1-english-u2", "jh", 8, 1, "english", null, 2, "exam2", "B-IV-8", "過去進行式（was/were + V-ing）、動名詞 V-ing 與不定詞 to V",
      ["過去進行式", "動名詞V-ing當主詞", "不定詞to V", "enjoy/practice/want/plan", "虛主詞It"],
      { hanlin: "Book 3 Unit 3–4：Past Progressive & Gerund / Infinitive", kangxuan: "Book 3 Unit 3–4：What Were You Doing? / V-ing vs. to V", nani: "Book 3 Unit 3–4：Past Continuous & V-ing / to V" },
      "八上二段會考超高頻文法！必背哪些動詞後接 V-ing（enjoy, practice, keep, finish）、哪些接 to V（want, plan, need, decide），以及 stop/remember/forget 兩者語意差別。",
      ["區分過去簡單式與過去進行式在 when / while 句中的搭配", "正確判斷動名詞與不定詞作主詞（單數動詞）與受詞的用法"], 45, 3),
    u("jh-8-1-english-u3", "jh", 8, 1, "english", null, 3, "exam3", "B-IV-8", "未來式（will / be going to）、授與動詞與花費動詞（spend/take/cost/pay）",
      ["未來式will", "be going to", "授與動詞to與for", "spend/take/cost/pay", "交通與購物"],
      { hanlin: "Book 3 Unit 5–6：Future Tense & Spend / Take / Cost", kangxuan: "Book 3 Unit 5–6：Will & Be Going to / Spending Time & Money", nani: "Book 3 Unit 5–6：Future Plans & Cost / Take / Spend" },
      "期末必考花費四天王（人 spend 時間/錢 on N 或 V-ing；事/It take 人 時間 to V；物 cost 人 錢；人 pay 錢 for 物），建議做成對照卡背熟！",
      ["熟練運用 will 與 be going to 談論未來計畫與預測（含 There will be）", "精準區分 spend, take, cost, pay 的主詞（人 vs. 事物）與搭配句型"], 45, 3),

    u("jh-8-1-math-u1", "jh", 8, 1, "math", null, 1, "exam1", "A-8-1_A-8-2_A-8-3", "乘法公式（和平方・差平方・平方差）與多項式的四則運算",
      ["乘法公式", "和的平方", "差的平方", "平方差", "多項式加減乘除", "分離係數法", "長除法"],
      { nani: "第1章 乘法公式與多項式", kangxuan: "第1章 乘法公式與多項式", hanlin: "第1章 乘法公式與多項式" },
      "三大版本完全一致！熟背三大乘法公式與多項式長除法（缺項補 0），是整個國二上代數最核心的基本功。",
      ["熟練運用 (a ± b)² 與 (a + b)(a - b) 進行代數展開與大數巧算", "正確執行多項式加減、乘法展開與降冪缺項補 0 長除法（含餘式定理初探）"], 45, 2),
    u("jh-8-1-math-u2", "jh", 8, 1, "math", null, 2, "exam2", "N-8-1_N-8-2_S-8-6", "二次方根（根號化簡四則）與畢氏定理（勾股定理）",
      ["平方根", "根號化簡", "分母有理化", "同類方根", "畢氏定理", "常見畢氏數", "兩點距離公式"],
      { nani: "第2章 二次方根與畢氏定理", kangxuan: "第2章 平方根與畢氏定理", hanlin: "第2章 平方根與畢氏定理" },
      "二段超級重點！注意「9 的平方根是 ±3」vs.「√9 = 3」的經典陷阱，並熟記常見直角三角形邊長比（3-4-5、5-12-13、7-24-25、8-15-17）。",
      ["熟練最簡根式化簡、同類方根加減與平方差分母有理化", "活用畢氏定理 a² + b² = c² 求直角三角形邊長、斜邊上的高與坐標兩點距離"], 45, 3),
    u("jh-8-1-math-u3", "jh", 8, 1, "math", null, 3, "exam3", "A-8-4_A-8-5_A-8-6", "因式分解（提公因式・乘法公式・十字交乘法）與一元二次方程式",
      ["因式分解", "提公因式", "十字交乘法", "一元二次方程式", "配方法", "公式解", "判別式"],
      { nani: "第3–4章 因式分解／一元二次方程式", kangxuan: "第3–4章 因式分解／一元二次方程式", hanlin: "第3–4章 因式分解／一元二次方程式" },
      "八上三段是會考必考壓軸！「十字交乘法」要練到 10 秒內拆解，配方法與公式解判別式 b² - 4ac（兩相異實根／重根／無實根）更是高中銜接關鍵。",
      ["靈活運用提公因式、分組、乘法公式與十字交乘法完成因式分解", "熟練用因式分解、配方法與公式解求解一元二次方程式及應用問題"], 50, 3),

    u("jh-8-1-science-u1", "jh", 8, 1, "science", "理化", 1, "exam1", "Aa-IV-1_Ab-IV-1", "基本測量、質量密度（D=M/V）與物質的世界（溶液濃度）",
      ["估計值", "天平使用", "密度D=M/V", "物理變化化學變化", "重量百分濃度", "溶解度"],
      { nani: "理化 第1–2章 基本測量與密度／物質的世界（混合物與溶液）", kangxuan: "理化 第1–2章 基本測量・認識物質與水溶液", hanlin: "理化 第1–2章 基本測量與密度・認識物質" },
      "國二首度接觸理化！一段必考「測量值 = 準確值 + 1 位估計值」、「M-V 關係圖斜率即密度」與「重量百分濃度 = 溶質 / (溶質+溶劑) × 100%」。",
      ["正確讀取尺規與量筒估計值，並解讀質量－體積圖求液體與量筒重", "區分純物質與混合物、物理變化與化學變化，並計算溶液濃度與稀釋配製"], 45, 3),
    u("jh-8-1-science-u2", "jh", 8, 1, "science", "理化", 2, "exam2", "Ka-IV-1_Kb-IV-1", "波動與聲音（波速公式・回聲・音調響度）及光與透鏡成像",
      ["橫波縱波", "波速v=fλ", "回聲測距", "響度音調音色", "面鏡反射", "光的折射", "凸透鏡成像"],
      { nani: "理化 第3–4章 波動與聲音／光、影像與顏色", kangxuan: "理化 第3–4章 波動與聲音／光的世界", hanlin: "理化 第3–4章 波動與聲音／光與透鏡成像" },
      "八上理化二段大魔王！必考 v = fλ（波速只看介質、頻率只看波源）以及「凸透鏡 6 大成像區間（2F外、2F上、F與2F間、F上、F內）」作圖與近視（凹透鏡）／遠視（凸透鏡）矯正。",
      ["熟練運用 v = fλ 與回聲公式 d = vt / 2 解波動聲學問題", "熟記凸透鏡在不同物距下的實虛、正倒、放大縮小成像性質與針孔成像"], 50, 3),
    u("jh-8-1-science-u3", "jh", 8, 1, "science", "理化", 3, "exam3", "Ba-IV-1_Ab-IV-3", "溫度與熱（H=msΔT・比熱・三態潛熱）及元素化合物・原子結構",
      ["攝氏華氏換算", "熱量H=msΔT", "比熱", "熱平衡", "元素週期表", "質子中子電子", "道耳頓原子說"],
      { nani: "理化 第5–6章 溫度與熱／物質的基本結構（元素與原子）", kangxuan: "理化 第5–6章 溫度與熱／探索微觀世界（元素與原子）", hanlin: "理化 第5–6章 溫度與熱／原子與元素週期表" },
      "期末考兩大支柱：熱學計算（H = m × s × ΔT 與熱平衡 H吸 = H放）以及微觀世界「原子序＝質子數＝電中性電子數，質量數＝質子＋中子」。",
      ["熟練運用熱量公式 H = msΔT 解決金屬與水混合的熱平衡問題", "熟記常見元素符號、週期表同族性質（鹼金屬、鹵素、鈍氣）與原子次原子結構"], 50, 3),

    u("jh-8-1-social-hist-u1", "jh", 8, 1, "social", "歷史", 1, "exam1", "歷Ca-IV-1", "從商周封建到秦漢大一統帝國與絲路交流",
      ["商代甲骨文", "西周封建宗法", "春秋戰國百家爭鳴", "秦始皇郡縣制", "漢武帝絲路", "察舉制"],
      { kangxuan: "歷史 第1–2章 商周至秦漢的政治與社會變遷", hanlin: "歷史 第1–2章 從封建到帝國：商周與秦漢", nani: "歷史 第1–2章 早期國家與秦漢帝國" },
      "108 課綱中國史改以「長時段主題式」編排！一段重點為「封建→郡縣」制度轉型、儒道墨法四家思想比較及漢代絲路東西文化交流。",
      ["比較西周封建宗法與秦朝中央集權郡縣制的差異", "掌握儒、道、墨、法四家核心主張與張騫通西域帶來的絲路交流"], 40, 2),
    u("jh-8-1-social-hist-u2", "jh", 8, 1, "social", "歷史", 2, "exam2", "歷Cb-IV-1", "魏晉南北朝民族融合、隋唐盛世與東亞文化圈",
      ["九品官人法", "門第社會", "科舉制度", "大運河", "貞觀之治", "唐化運動", "東亞漢字文化圈"],
      { kangxuan: "歷史 第3–4章 魏晉至隋唐的族群融合與東亞文化圈", hanlin: "歷史 第3–4章 多民族融合與盛唐氣象", nani: "歷史 第3–4章 魏晉南北朝與隋唐東亞文化" },
      "重點整理選官制度演變（漢察舉→魏晉九品官人→隋唐科舉）以及唐代律令、漢字、佛教傳至日本（大化革新）、朝鮮與越南形成東亞文化圈。",
      ["分析科舉制度如何瓦解門第社會並促進社會階層流動", "說明佛教中國化與隋唐時期東亞文化圈的形成要素"], 40, 2),
    u("jh-8-1-social-hist-u3", "jh", 8, 1, "social", "歷史", 3, "exam3", "歷Cc-IV-1", "宋元商業革命、明清海禁與西力東漸前夕",
      ["重文輕武", "交子與市舶司", "蒙古西征", "鄭和下西洋", "海禁與朝貢", "一條鞭法", "利瑪竇西學東漸"],
      { kangxuan: "歷史 第5–6章 宋元明清的經濟社會與中外互動", hanlin: "歷史 第5–6章 宋元商貿與明清盛衰", nani: "歷史 第5–6章 宋元多元文化與明清東亞貿易" },
      "期末聚焦宋代商業起飛（紙幣交子、活字印刷、指南針）、白銀流入中國，以及利瑪竇西學東漸與清代鎖國海禁對後世的影響。",
      ["理解宋代商業繁榮、三大發明外傳與元朝跨歐亞帝國的交通影響", "比較鄭和下西洋朝貢貿易與明清海禁政策下的東亞海域變局"], 40, 2),

    u("jh-8-1-social-geo-u1", "jh", 8, 1, "social", "地理", 1, "exam1", "地Ba-IV-1", "中國的自然環境：三級階梯地形、季風乾燥氣候與水系",
      ["三級階梯", "秦嶺淮河", "季風區乾燥區高地氣候", "長江黃河", "內流河外流河"],
      { kangxuan: "地理 第1–2章 中國的地形、氣候與水文", hanlin: "地理 第1–2章 中國的自然環境特色", nani: "地理 第1–2章 中國的地形與氣候水文" },
      "必背中國地理黃金分界線「秦嶺－淮河」（1月0°C、年雨量750mm、水田南稻 vs. 旱田北麥）與「黑河－騰衝線」（人口東密西疏）！",
      ["在地圖上指出中國三級階梯主要高原、盆地、平原與長江黃河流域特徵", "區分季風、乾燥（溫帶沙漠／草原）與高地氣候對農業與傳統民居的影響"], 40, 2),
    u("jh-8-1-social-geo-u2", "jh", 8, 1, "social", "地理", 2, "exam2", "地Ba-IV-2", "中國的人口變遷、改革開放經濟特區與三大經濟帶",
      ["黑河騰衝線", "一胎化與人口紅利", "改革開放", "經濟特區", "世界工廠", "三大經濟帶"],
      { kangxuan: "地理 第3–4章 中國的人口、產業與區域發展差異", hanlin: "地理 第3–4章 中國的人口問題與經濟轉型", nani: "地理 第3–4章 中國的人口產業與經濟特區" },
      "常考中國從「計畫經濟→1978 改革開放（深圳等經濟特區）」成為世界工廠，以及東部沿海與中西部區域失衡、一帶一路與環境問題（沙塵暴、長江洪患）。",
      ["分析中國人口政策轉變（一胎化→三孩）與性別失衡、高齡化挑戰", "說明東部、中部、西部三大經濟帶的產業差異與沿海港口優勢"], 40, 2),
    u("jh-8-1-social-geo-u3", "jh", 8, 1, "social", "地理", 3, "exam3", "地Bb-IV-1", "東北亞地理：日本、南韓與北韓的自然災害與高科技產業",
      ["環太平洋火山地震帶", "日本工業帶", "太平洋沿岸海運", "南韓財閥與韓流", "南北韓比較", "少子高齡化"],
      { kangxuan: "地理 第5–6章 東北亞的自然與人文（日本・朝鮮半島）", hanlin: "地理 第5–6章 東北亞（日本・韓國）區域發展", nani: "地理 第5–6章 東北亞的島國與半島" },
      "期末重點比較日本「加工出口型工業沿太平洋良港分布（京濱、阪神）」與韓國「大型財閥＋文創韓流輸出」，以及東北亞共同面臨的少子高齡化與海嘯地震防災。",
      ["解釋日本夏雨冬雪（日本海側冬季豪雪）成因與多火山地震的板塊位置", "比較日本、南韓與北韓在產業結構、貿易模式與人口結構的異同"], 40, 2),

    u("jh-8-1-social-civ-u1", "jh", 8, 1, "social", "公民", 1, "exam1", "公Da-IV-1", "法治原則、憲法位階與法律的制定修改程序",
      ["依法行政", "法律優位", "法律保留", "憲法最高性", "三讀程序", "法律位階金字塔"],
      { kangxuan: "公民 第1–2章 法治國家與法律位階／法律的制定與修改", hanlin: "公民 第1–2章 法治社會與憲法法律位階", nani: "公民 第1–2章 法治原則與立法程序" },
      "一段必考法律位階「憲法 ＞ 法律（法、律、條例、通則） ＞ 命令（規程、規則、細則、辦法）」——下位階牴觸上位階無效！",
      ["理解憲法最高性、原則性與固定性，分辨法律與行政命令的名稱與位階", "掌握法律案經提案、審查、三讀、總統公布生效的完整立法流程"], 40, 2),
    u("jh-8-1-social-civ-u2", "jh", 8, 1, "social", "公民", 2, "exam2", "公Db-IV-1", "民法契約、侵權賠償、行為能力與消保法網購權利",
      ["私法自治", "契約自由", "完全限制無行為能力", "侵權損害賠償", "消保法七日猶豫期", "公平交易法"],
      { kangxuan: "公民 第3–4章 民法與生活契約／消費者保護與權利救濟", hanlin: "公民 第3–4章 民法基礎與交易安全／消費權益", nani: "公民 第3–4章 民法行為能力與消費者保護" },
      "注意 2023 年民法修正！「成年年齡已下修為 18 歲」（滿 18 歲為完全行為能力人，7 歲以上未滿 18 歲為限制行為能力人，未滿 7 歲為無行為能力人）必考！",
      ["準確分辨滿 18 歲成年、限制行為能力人與無行為能力人的契約效力", "熟悉網購（通訊交易）七天猶豫期無條件退貨與實體店面購物差異"], 40, 2),
    u("jh-8-1-social-civ-u3", "jh", 8, 1, "social", "公民", 3, "exam3", "公Dc-IV-1", "刑法罪刑法定、責任能力、行政法與兒少保護法規",
      ["罪刑法定原則", "阻卻違法事由", "刑事責任年齡14與18歲", "行政罰與訴願", "少年事件處理法", "兒少權法"],
      { kangxuan: "公民 第5–6章 刑法與犯罪防制／行政救濟與少年司法", hanlin: "公民 第5–6章 刑法與少年事件處理／行政法", nani: "公民 第5–6章 刑事責任、行政救濟與兒少保護" },
      "期末最常考年齡大對決：民法 7/18 歲 vs. 刑法 14/18/80 歲（未滿 14 歲不罰、14–18 歲減輕其刑）vs. 少年事件處理法（12–18 歲保護優先於處罰）！",
      ["分辨民事賠償、行政罰鍰與刑事主刑（死刑、無期、有期、拘役、罰金）的差別", "熟記《少年事件處理法》適用年齡（12–18歲）與保護處分／塗銷前科精神"], 45, 3),

    // ==================== 八年級下學期（8下） ====================
    u("jh-8-2-chinese-u1", "jh", 8, 2, "chinese", null, 1, "exam1", "Ad-IV-2", "古典散文遊記（桃花源記）、田園詩與現代散文",
      ["桃花源記", "陶淵明", "武陵漁人", "世外桃源", "借代修辭"],
      { hanlin: "第1–3課 桃花源記・現代詩與抒情文", kangxuan: "第1–3課 桃花源記・田園詩選・散文", nani: "第1–3課 桃花源記・現代寫景抒情" },
      "〈桃花源記〉為會考重點文言！熟記「豁然開朗、雞犬相聞、黃髮垂髫、無人問津」等出自本文的成語。",
      ["整理〈桃花源記〉漁人進出桃源的空間線索與陶淵明烏托邦理想", "辨識課文衍生之成語典故與借代修辭（如『黃髮垂髫』代指老幼）"], 40, 2),
    u("jh-8-2-chinese-u2", "jh", 8, 2, "chinese", null, 2, "exam2", "Ad-IV-2", "唐宋元明小品與章回小說入門（空城計／劉姥姥進大觀園）",
      ["三國演義", "空城計", "章回小說", "詞曲比較", "心理描寫"],
      { hanlin: "第5–7課 空城計・詞選・現代報導文學", kangxuan: "第5–7課 空城計・元曲選・現代散文", nani: "第5–7課 三國演義選・宋詞元曲" },
      "八下二段常考章回小說四大奇書常識、〈空城計〉諸葛亮與司馬懿心理博弈，以及宋詞（長短句、詞牌與內容無關）與元曲（有襯字）區別。",
      ["分析〈空城計〉人物心理攻防與章回小說『欲知後事如何』的敘事技巧", "區分唐詩、宋詞、元曲的體製特色與代表作家風格"], 40, 2),
    u("jh-8-2-chinese-u3", "jh", 8, 2, "chinese", null, 3, "exam3", "Ad-IV-2", "經典古文論辯（鳥／生於憂患死於安樂／與宋元思書）與應用文題辭",
      ["孟子選", "生於憂患死於安樂", "層遞修辭", "應用文題辭柬帖", "敬詞謙詞"],
      { hanlin: "第8–10課 孟子選・語文常識（題辭與柬帖）・期末散文", kangxuan: "第8–10課 孟子選・題辭常識・自然寫作", nani: "第8–10課 孟子選・應用文題辭・閱讀素養" },
      "應用文「題辭」（婚嫁于歸之喜、祝壽松柏長青、開業近悅遠來、哀輓典範長存）是會考愛考題，務必分類歸納關鍵字。",
      ["讀懂孟子〈生於憂患，死於安樂〉排比層遞與舉例論證手法", "精準分辨婚嫁、賀壽、開業、遷居、比賽與哀輓等常用題辭"], 40, 2),

    u("jh-8-2-english-u1", "jh", 8, 2, "english", null, 1, "exam1", "B-IV-9", "形容詞比較級與最高級、連綴動詞與原級比較 as...as",
      ["比較級-er/more", "最高級-est/most", "as...as", "連綴動詞look/sound/smell/taste/feel"],
      { hanlin: "Book 4 Unit 1–2：Comparatives, Superlatives & Linking Verbs", kangxuan: "Book 4 Unit 1–2：Comparative & Superlative Adjectives", nani: "Book 4 Unit 1–2：Comparing Things & Sense Verbs" },
      "必考「連綴動詞（look, sound, smell, taste, feel）後接形容詞，加 like 後才接名詞」，以及比較級修飾語（much / a lot / even，絕不可用 very 修飾比較級！）。",
      ["熟記規則與不規則（good-better-best, bad-worse-worst）比較級與最高級變化", "正確運用連綴動詞與 much + 比較級句型進行事物比較"], 45, 2),
    u("jh-8-2-english-u2", "jh", 8, 2, "english", null, 2, "exam2", "B-IV-9", "情狀副詞比較級、感官動詞（see/hear/watch）與使役動詞（make/have/let）",
      ["情狀副詞-ly", "感官動詞V原形或V-ing", "使役動詞make/let/have", "反身代名詞"],
      { hanlin: "Book 4 Unit 3–4：Adverbs, Sense Verbs & Causative Verbs", kangxuan: "Book 4 Unit 3–4：Adverbs & Make / Let / Have", nani: "Book 4 Unit 3–4：Sense Verbs & Causative Verbs" },
      "二段超級重點文法！牢記：使役動詞（make/have/let）＋受詞＋原形動詞；感官動詞（see/watch/hear/feel）＋受詞＋原形動詞（完整動作）或 V-ing（正在進行）。",
      ["區分形容詞（修飾名詞）與情狀副詞（修飾一般動詞，含 fast/hard/late 同形特例）", "熟練操作感官動詞、使役動詞與反身代名詞（myself, themselves）句型"], 45, 3),
    u("jh-8-2-english-u3", "jh", 8, 2, "english", null, 3, "exam3", "B-IV-10", "不定代名詞（one/all/both/most/some）與條件／讓步連接詞（if / although）",
      ["不定代名詞of", "one/another/the other", "if條件句現在代替未來", "although不與but併用"],
      { hanlin: "Book 4 Unit 5–6：Indefinite Pronouns & If / Although", kangxuan: "Book 4 Unit 5–6：Both / All / Most of & Conditional If", nani: "Book 4 Unit 5–6：Quantity Pronouns & If / Although" },
      "期末兩大必考陷阱：① if 條件子句表未來須用「現在簡單式代替未來式」；② although / though 絕對不可與 but 同時出現在同一句中！",
      ["正確搭配單複數動詞於 One of / Both of / Most of / All of + 名詞結構", "熟練運用 if 條件句（現在代未來）與 although 讓步子句"], 45, 3),

    u("jh-8-2-math-u1", "jh", 8, 2, "math", null, 1, "exam1", "N-8-4_N-8-5_F-8-1", "等差數列、等差級數、等比數列與線型函數",
      ["等差數列an", "等差中項", "等差級數Sn", "等比數列", "函數概念", "線型函數圖形"],
      { nani: "第1–2章 數列與級數／線型函數", kangxuan: "第1–2章 等差數列與等比數列／函數及其圖形", hanlin: "第1–2章 數列與級數／線型函數與圖形" },
      "108 課綱新增「等比數列」於國二下！熟背 aₙ = a₁ + (n - 1)d、Sₙ = n(a₁ + aₙ) / 2 與線型函數 y = ax + b（含常數函數水平線）。",
      ["活用等差與等比數列一般項、中項與級數求和公式解決圖形規律題", "理解函數一對一與多對一關係，並由兩點坐標求出線型函數方程式"], 45, 2),
    u("jh-8-2-math-u2", "jh", 8, 2, "math", null, 2, "exam2", "S-8-4_S-8-5_S-8-8", "三角形內外角、尺規作圖、三角形全等性質（SSS/SAS/ASA/AAS/RHS）與中垂角平分線",
      ["外角定理", "多邊形內外角和", "尺規作圖", "SSS/SAS/ASA/AAS/RHS", "中垂線性質", "角平分線性質"],
      { nani: "第3章 三角形的基本性質（內外角・尺規作圖・全等・邊角關係）", kangxuan: "第3章 三角形的性質與全等", hanlin: "第3章 三角形的基本性質與尺規作圖" },
      "二段正式進入歐氏幾何推理核心！牢記沒有 SSA 與 AAA 全等，並熟練「中垂線上任一點到兩端點等距」、「角平分線上任一點到兩邊等距」與「大邊對大角」。",
      ["熟練五種三角形全等判別性質（SSS, SAS, ASA, AAS, RHS）與基本尺規作圖", "靈活運用外角定理、中垂線／角平分線性質及三角形三邊大邊對大角解幾何題"], 50, 3),
    u("jh-8-2-math-u3", "jh", 8, 2, "math", null, 3, "exam3", "S-8-3_S-8-9_S-8-10", "平行線截角性質與平行四邊形・特殊四邊形（菱形・矩形・正方形・梯形）",
      ["同位角內錯角同側內角", "平行四邊形判別", "對角線性質", "梯形中線", "等腰梯形"],
      { nani: "第4章 平行與四邊形", kangxuan: "第4章 平行與四邊形", hanlin: "第4章 平行與四邊形" },
      "期末必考折線型平行線作輔助線技巧，以及比較矩形、菱形、正方形、箏形與等腰梯形的對角線是否「互相平分、等長、互相垂直」！",
      ["活用平行線同位角相等、內錯角相等與同側內角互補求角度", "完整辨識平行四邊形、矩形、菱形、正方形與梯形的邊角與對角線判別性質"], 45, 3),

    u("jh-8-2-science-u1", "jh", 8, 2, "science", "理化", 1, "exam1", "Ja-IV-1_Je-IV-1", "化學反應、質量守恆、莫耳數計算與氧化還原反應",
      ["化學反應式平衡", "質量守恆定律", "分子量", "莫耳數6x10^23", "活性大小", "氧化劑還原劑", "高爐煉鐵"],
      { nani: "理化 第1–2章 化學反應（莫耳與計量）／氧化還原反應", kangxuan: "理化 第1–2章 化學反應／氧化與還原", hanlin: "理化 第1–2章 化學反應與莫耳／氧化還原" },
      "八下理化一段為國中化學核心！熟練「莫耳數＝質量÷原子(分子)量＝個數÷ 6 × 10²³」與「係數比＝莫耳數比」，以及常見金屬與碳活性序（鉀鈉鈣鎂鋁碳鋅鐵鉛氫銅汞銀鉑金）。",
      ["平衡化學反應式並利用莫耳數與係數比進行化學計量計算", "依元素對氧活性大小判斷能否發生氧化還原反應並分辨氧化劑與還原劑"], 50, 3),
    u("jh-8-2-science-u2", "jh", 8, 2, "science", "理化", 2, "exam2", "Jb-IV-1_Jd-IV-1", "電解質、酸鹼鹽、pH值與酸鹼中和滴定及反應速率・化學平衡",
      ["電解質解離說", "pH值計算", "酸鹼中和放熱", "反應速率五變因", "可逆反應與勒沙特列平衡"],
      { nani: "理化 第3–4章 電解質與酸鹼鹽／反應速率與平衡", kangxuan: "理化 第3–4章 酸、鹼、鹽／反應速率與化學平衡", hanlin: "理化 第3–4章 電解質與酸鹼／反應速率與平衡" },
      "二段重點：① 電中性原則（正電荷總數＝負電荷總數）；② 酸鹼中和離子淨反應 H⁺ + OH⁻ → H₂O（放熱）；③ 溫度、濃度、表面積、催化劑對反應速率及可逆平衡（鉻酸鉀／二鉻酸鉀變色）的影響。",
      ["判斷強酸強鹼與中性鹽水溶液，並由氫離子濃度換算 pH 值與滴定計量", "分析濃度、溫度與催化劑對反應速率與可逆化學平衡移動方向的影響"], 50, 3),
    u("jh-8-2-science-u3", "jh", 8, 2, "science", "理化", 3, "exam3", "Jg-IV-1_Ka-IV-3", "有機化合物（烴醇酸脂・聚合物）與力、摩擦力、壓力與浮力",
      ["有機化合物乾餾", "酯化反應", "肥皂去汙", "鏈狀網狀聚合物", "最大靜摩擦力", "液體壓力P=hD", "阿基米德浮力"],
      { nani: "理化 第5–6章 有機化合物／力與壓力（摩擦力・大氣壓・浮力）", kangxuan: "理化 第5–6章 有機化合物／力與壓力（浮力）", hanlin: "理化 第5–6章 有機化合物／力、壓力與浮力" },
      "八下期末物理大魔王「浮力」！牢記兩大公式切換：① 浮體看物重（B = W物）；② 沉體看排開液體重（B = V液下 × D液），切勿亂套公式！",
      ["分辨烴、醇、有機酸與酯類性質，認識皂化反應與熱塑／熱固性塑膠差異", "掌握摩擦力三階段曲線、大氣壓力托里切利實驗與浮體／沉體浮力計算"], 50, 3),

    u("jh-8-2-social-hist-u1", "jh", 8, 2, "social", "歷史", 1, "exam1", "歷Cd-IV-1", "晚清變局（鴉片戰爭・英法聯軍・甲午・八國聯軍）與自強維新改革",
      ["鴉片戰爭南京條約", "太平天國", "自強運動", "甲午戰爭馬關條約", "戊戌變法", "義和團辛丑和約"],
      { kangxuan: "歷史 第1–2章 西力衝擊與晚清改革／清末民初變局", hanlin: "歷史 第1–2章 晚清外患與自強維新運動", nani: "歷史 第1–2章 晚清帝國的危機與改革" },
      "用「器物（自強運動）→ 制度（戊戌變法、立憲、辛亥革命）→ 思想（新文化運動）」三層次串聯中國近代史，邏輯最清晰！",
      ["整理鴉片戰爭至八國聯軍各不平等條約對中國主權與東亞局勢的衝擊", "比較自強運動、戊戌變法與孫中山革命運動的改革目標與成效"], 40, 2),
    u("jh-8-2-social-hist-u2", "jh", 8, 2, "social", "歷史", 2, "exam2", "歷Cd-IV-2", "民國肇建、五四新文化運動、北伐十年建設與八年抗戰",
      ["辛亥革命", "袁世凱軍閥割據", "五四運動", "新文化運動", "國民政府北伐", "黃金十年", "蘆溝橋八年抗戰"],
      { kangxuan: "歷史 第3–4章 民初政局與社會文化／北伐、抗戰與國共內戰", hanlin: "歷史 第3–4章 民國建立、新文化與對日抗戰", nani: "歷史 第3–4章 民初動盪與現代化轉型" },
      "二段重點為白話文與德先生／賽先生新文化運動、日本侵華時間軸（九一八→七七蘆溝橋→開羅宣言→1945 終戰）及戰後廢除不平等條約。",
      ["說明新文化運動與五四運動對現代女權、白話文與思想解放的意義", "梳理民國建立至八年抗戰期間內憂外患與國共競合的歷史脈絡"], 40, 2),
    u("jh-8-2-social-hist-u3", "jh", 8, 2, "social", "歷史", 3, "exam3", "歷Ce-IV-1", "中共建政（大躍進・文化大革命・改革開放）與當代東亞國際局勢",
      ["國共內戰", "土地改革", "大躍進人民公社", "文化大革命", "鄧小平改革開放", "六四天安門", "東亞冷戰"],
      { kangxuan: "歷史 第5–6章 中共政權的演變／當代東亞局勢", hanlin: "歷史 第5–6章 戰後中國大陸演變與東亞關係", nani: "歷史 第5–6章 當代中國與東亞互動" },
      "期末整理毛澤東時期（大躍進、文革）到鄧小平改革開放的經濟政治轉折，以及韓戰、越戰對東亞與台灣冷戰地位的影響。",
      ["比較毛澤東計劃經濟時期與鄧小平改革開放後的政策轉向與影響", "認識冷戰格局下韓戰、越戰與東亞各國經濟起飛的歷史關聯"], 40, 2),

    u("jh-8-2-social-geo-u1", "jh", 8, 2, "social", "地理", 1, "exam1", "地Bb-IV-2", "東南亞與南亞：熱帶季風雨林、多元宗教文化與新興製造基地",
      ["中南半島南洋群島", "東協ASEAN", "熱帶栽培業", "印度季風與乞拉朋吉", "種姓制度", "班加羅爾軟體外包"],
      { kangxuan: "地理 第1–2章 東南亞的自然與人文／南亞的區域特色", hanlin: "地理 第1–2章 東南亞與南亞地理", nani: "地理 第1–2章 東南亞多元文化與南亞崛起" },
      "常考麻六甲海峽戰略地位、東南亞華人與東協市場崛起，以及印度夏季西南季風降雨變率大、班加羅爾憑英文與時差優勢成為軟體重鎮。",
      ["分析東南亞跨海運樞紐、熱帶栽培業轉型與東協（ASEAN）區域整合", "說明南亞喜馬拉雅山地形雨、多元宗教（印度教／伊斯蘭教）與印度人口紅利"], 40, 2),
    u("jh-8-2-social-geo-u2", "jh", 8, 2, "social", "地理", 2, "exam2", "地Bc-IV-1", "西亞與北非（中東）：乾燥氣候、石油經濟、伊斯蘭文化與以巴衝突",
      ["波斯灣石油", "OPEC", "綠洲灌溉坎井", "伊斯蘭教五功", "聖城耶路撒冷", "水資源爭奪", "蘇伊士運河"],
      { kangxuan: "地理 第3–4章 西亞與北非的自然環境／石油、宗教與衝突", hanlin: "地理 第3–4章 西亞與北非區域地理", nani: "地理 第3–4章 乾燥世界：西亞與北非" },
      "二段超高頻會考區！必考副熱帶高壓形成的乾燥氣候、坎井與海水淡化、波斯灣產油國（如杜拜轉型航空觀光），以及宗教／石油／水資源交織的區域衝突。",
      ["解釋西亞與北非乾燥成因、綠洲農業及石油輸出國組織（OPEC）全球影響力", "梳理猶太教、基督教、伊斯蘭教共同聖城耶路撒冷與中東衝突的多元成因"], 40, 2),
    u("jh-8-2-social-geo-u3", "jh", 8, 2, "social", "地理", 3, "exam3", "地Bc-IV-2", "漠南非洲：高原地形、熱帶氣候對稱分布、殖民經濟與發展挑戰",
      ["撒哈拉以南", "東非大裂谷", "赤道對稱氣候帶", "單一經濟結構", "三角貿易殖民影響", "新興市場"],
      { kangxuan: "地理 第5–6章 漠南非洲的自然環境／人文經濟與發展課題", hanlin: "地理 第5–6章 漠南非洲區域發展", nani: "地理 第5–6章 探索漠南非洲" },
      "重點在赤道貫穿造成的「熱帶雨林→熱帶莽原→熱帶沙漠→地中海型」南北對稱氣候，以及歐美殖民遺留的單一農礦出口依賴與當代跳躍式行動支付發展。",
      ["繪製並判讀非洲以赤道為軸線的南北對稱氣候帶與東非大裂谷地形", "分析殖民歷史如何導致漠南非洲國界紛爭與單一農礦經濟困境"], 40, 2),

    u("jh-8-2-social-civ-u1", "jh", 8, 2, "social", "公民", 1, "exam1", "公Ea-IV-1", "稀少性、選擇與機會成本（經濟學核心思維）",
      ["資源稀少性", "機會成本", "外顯與隱藏成本", "需求法則", "供給法則", "均衡價格"],
      { kangxuan: "公民 第1–2章 資源稀少與機會成本／市場供需與價格", hanlin: "公民 第1–2章 選擇與機會成本／市場機能", nani: "公民 第1–2章 經濟選擇與供需市場" },
      "八下公民正式進入經濟學！會考超級愛考「機會成本＝放棄選項中價值最高者」（請注意：沉沒成本不計入，但包含實質支出＋放棄時間賺的錢）！",
      ["精準計算各項決策的機會成本並做出最有利選擇", "畫出供給曲線與需求曲線，判斷供過於求、供不應求與價格變動方向"], 45, 3),
    u("jh-8-2-social-civ-u2", "jh", 8, 2, "social", "公民", 2, "exam2", "公Eb-IV-1", "比較利益原則、專業分工、國際貿易與匯率升貶值",
      ["絕對利益", "比較利益", "機會成本比較", "專業分工", "匯率升值貶值", "進出口影響"],
      { kangxuan: "公民 第3–4章 分工與比較利益／貨幣、匯率與國際貿易", hanlin: "公民 第3–4章 專業分工與國際貿易・匯率", nani: "公民 第3–4章 比較利益法則與貨幣匯率" },
      "二段兩大計算神題：① 比較利益看「誰生產的機會成本較低」；② 台幣升值（如 1美元從 32元變 30元）有利進口與出國旅遊、不利出口商賺台幣！",
      ["列表計算兩人或兩國的機會成本，依比較利益原則決定專業分工項目", "正確判讀匯率升貶值對進口商、出口商、外國旅客與本國出國消費的影響"], 45, 3),
    u("jh-8-2-social-civ-u3", "jh", 8, 2, "social", "公民", 3, "exam3", "公Ec-IV-1", "市場競爭、外部效果、政府職能、租稅負擔與理財規劃",
      ["外部效益與外部成本", "公有地悲劇", "累進稅率", "直接稅間接稅", "儲蓄投資風險分散", "勞動權益"],
      { kangxuan: "公民 第5–6章 市場失靈與政府角色／個人理財與勞動參與", hanlin: "公民 第5–6章 政府經濟職能與租稅／理財規劃", nani: "公民 第5–6章 外部效果、租稅與現代經濟生活" },
      "期末必考「外部成本（如工廠排汙→課稅罰款內部化）vs. 外部效益（如施打疫苗、種花→補助）」，以及綜合所得稅累進稅率縮小貧富差距功能。",
      ["分辨市場外部成本與外部效益，說明政府介入課稅或補貼的原因", "區分直接稅（所得稅、房屋稅）與間接稅（營業稅），並建立風險分散理財觀"], 40, 2),

    // ==================== 九年級上學期（9上） ====================
    u("jh-9-1-chinese-u1", "jh", 9, 1, "chinese", null, 1, "exam1", "Ad-IV-2", "古典散文名篇（岳陽樓記／醉翁亭記）與宋詞豪放婉約賞析",
      ["岳陽樓記", "范仲淹", "先天下之憂而憂", "宋詞流派", "蘇軾辛棄疾李清照", "會考文言閱讀"],
      { hanlin: "第1–3課 宋詞選・岳陽樓記・現代議論文", kangxuan: "第1–3課 宋詞選・岳陽樓記・閱讀思辨", nani: "第1–3課 岳陽樓記・詞選・現代散文" },
      "九上古文份量加重！〈岳陽樓記〉『不以物喜，不以己悲』與駢散交錯句法為會考超高頻考點。",
      ["掌握〈岳陽樓記〉寫景（陰雨遷客悲 vs. 春和登樓喜）轉入抒懷的結構", "分辨宋詞豪放派與婉約派風格及詞牌格律常識"], 45, 3),
    u("jh-9-1-chinese-u2", "jh", 9, 1, "chinese", null, 2, "exam2", "Ad-IV-2", "清代說理散文（為學一首示子姪）、古典小說與會考長文閱讀策略",
      ["為學一首示子姪", "彭端淑", "蜀鄙二僧", "對比論證", "會考白話素養題"],
      { hanlin: "第5–7課 為學一首示子姪・古典小說選・跨領域文本", kangxuan: "第5–7課 論說文選・古典小說（范進中舉／水滸傳）・語文統整", nani: "第5–7課 古典說理文・章回小說・會考閱讀訓練" },
      "二段重點為諷刺小說人物對比手法與文言說理文章結構拆解，同步累積會考非連續圖表閱讀速度。",
      ["透過蜀鄙貧富二僧對比故事理解立志與力行的論證方法", "熟悉會考白話與文言文閱讀測驗的消去法與線索定位技巧"], 45, 3),
    u("jh-9-1-chinese-u3", "jh", 9, 1, "chinese", null, 3, "exam3", "Ad-IV-2", "經典奏議與史傳文（出師表／世說新語進階）與會考寫作六級分攻略",
      ["出師表", "諸葛亮", "表奏體", "會考作文審題", "引經據典"],
      { hanlin: "第8–10課 出師表・現代文學・會考寫作專題", kangxuan: "第8–10課 出師表・古今經典・作文審題與結構", nani: "第8–10課 出師表・文學賞析・寫作精進" },
      "諸葛亮〈出師表〉是九上壓軸名篇，重點在「親賢臣、遠小人」建言與以情動人的奏表體特色。",
      ["讀懂〈出師表〉對後主的三項勸諫與古今詞義辨析（如『開張、卑鄙、感激』）", "練習會考寫作審題立意、具體敘事與首尾昇華技巧"], 45, 3),

    u("jh-9-1-english-u1", "jh", 9, 1, "english", null, 1, "exam1", "B-IV-11", "現在完成式（have/has + p.p.）與情緒分詞形容詞（V-ing / V-ed）",
      ["現在完成式", "過去分詞p.p.", "since與for", "already/yet/ever/never", "bored與boring", "excited與exciting"],
      { hanlin: "Book 5 Unit 1–2：Present Perfect & Participial Adjectives", kangxuan: "Book 5 Unit 1–2：Have You Ever...? & -ed / -ing Adjectives", nani: "Book 5 Unit 1–2：Present Perfect Tense & Feelings" },
      "九上一段會考大熱點！必考「since + 過去時間點 vs. for + 一段時間」、「have been to（去過已回）vs. have gone to（去了未回）」，以及人感覺用 -ed、事物令人用 -ing。",
      ["熟背不規則動詞三態並正確分辨過去簡單式與現在完成式使用時機", "正確搭配情緒動詞衍生之 -ed（人感到）與 -ing（事物令人）形容詞及介系詞"], 45, 3),
    u("jh-9-1-english-u2", "jh", 9, 1, "english", null, 2, "exam2", "B-IV-11", "被動語態（be + p.p.）與名詞子句（that / wh- / whether-if）",
      ["被動語態be+pp", "名詞子句", "間接問句", "whether與if", "時態一致"],
      { hanlin: "Book 5 Unit 3–4：Passive Voice & Noun Clauses", kangxuan: "Book 5 Unit 3–4：Be + P.P. & Wh- / If Noun Clauses", nani: "Book 5 Unit 3–4：Passive Voice & Indirect Questions" },
      "二段兩大黃金文法：① 各時態被動語態（is/was/will be/has been + p.p.）；② 間接問句（名詞子句）主詞與動詞必須還原為「直述句語序」（Do you know where he lives?）。",
      ["熟練各時態與情態助動詞（can/must/should be + p.p.）的被動語態改寫", "正確撰寫 that、wh- 與 whether/if 引導的名詞子句（切記直述語序）"], 45, 3),
    u("jh-9-1-english-u3", "jh", 9, 1, "english", null, 3, "exam3", "B-IV-12", "關係代名詞與形容詞子句（who / which / that）、介系詞片語修飾",
      ["關係代名詞", "who/which/that", "受格關代省略", "限定用that規則", "介系詞片語in/with"],
      { hanlin: "Book 5 Unit 5–6：Relative Clauses & Prepositional Phrases", kangxuan: "Book 5 Unit 5–6：Adjective Clauses (who / which / that)", nani: "Book 5 Unit 5–6：Relative Pronouns & Modifiers" },
      "九上期末文法大魔王「關係子句」！牢記先行詞為人用 who/that、物用 which/that、當受格可省略，以及先行詞前有最高級／序數／the only／人加物時只能用 that！",
      ["精準合併兩句成為含關係代名詞主格或受格的形容詞子句", "分辨關係子句動詞單複數須配合先行詞，並善用 in/with 片語精簡修飾"], 50, 3),

    u("jh-9-1-math-u1", "jh", 9, 1, "math", null, 1, "exam1", "S-9-1_S-9-2_S-9-3", "連比、平行線截比例線段與相似三角形（AA / SAS / SSS）及三角比初探",
      ["連比", "平行線截比例線段", "相似三角形AA/SAS/SSS", "面積比等於邊長平方比", "直角三角形三角比sin/cos/tan"],
      { nani: "第1章 相似形（連比・比例線段・相似三角形・三角比）", kangxuan: "第1章 相似形與三角比", hanlin: "第1章 相似形與直角三角形三角比" },
      "九上一段是會考幾何計算最大宗！熟記「相似形邊長比 a : b → 面積比 a² : b²」，以及 108 課綱新增的直角三角形基礎三角比（sin、cos、tan）定義。",
      ["熟練平行線截比例線段性質與 AA、SAS、SSS 相似三角形判別", "活用相似形與 30°-60°-90°、45°-45°-90° 特殊角三角比解決測量與面積題"], 50, 3),
    u("jh-9-1-math-u2", "jh", 9, 1, "math", null, 2, "exam2", "S-9-5_S-9-6_S-9-7", "點直線圓的位置關係、切線性質與圓心角・圓周角・弦切角",
      ["弦心距", "切線垂直半徑", "切線長相等", "圓心角", "圓周角", "圓內接四邊形對角互補"],
      { nani: "第2章 圓形（點線圓位置・圓心角・圓周角與圓內接四邊形）", kangxuan: "第2章 圓的性質", hanlin: "第2章 圓（直線與圓・圓心角與圓周角）" },
      "二段必背圓形黃金三定理：① 弦心距垂直平分弦；② 圓心角＝所對弧度、圓周角＝所對弧度的一半（半圓上圓周角必為 90°）；③ 圓內接四邊形對角互補（180°）！",
      ["運用弦心距與畢氏定理、圓外一點兩切線等長性質解圓形線段題", "活用圓心角、圓周角與圓內接四邊形對角互補定理計算複雜角度"], 50, 3),
    u("jh-9-1-math-u3", "jh", 9, 1, "math", null, 3, "exam3", "S-9-8_S-9-9_S-9-10", "幾何推理證明與三角形三心（外心・內心・重心）",
      ["代數幾何證明", "外心垂直平分線", "內心角平分線", "內切圓半徑面積公式", "重心三中線2比1"],
      { nani: "第3章 推理證明與三角形的心（外心・內心・重心）", kangxuan: "第3章 推理證明與三角形的三心", hanlin: "第3章 幾何證明與三角形的三心" },
      "九上壓軸會考必殺單元！務必整理「外心（到三頂點等距、直角三角形在斜邊中點）、內心（到三邊等距、面積 = (1/2)rs）、重心（三中線交點、頂點到重心：重心到邊 = 2 : 1、六小塊面積相等）」終極對照表！",
      ["撰寫完整清晰的幾何與代數推理證明步驟", "精準區分並綜合運用外心、內心與重心在直角、等腰與正三角形中的性質"], 50, 3),

    u("jh-9-1-science-phys-u1", "jh", 9, 1, "science", "理化", 1, "exam1", "Ka-IV-4_Kb-IV-2", "直線運動（x-t / v-t 圖・等加速度）與牛頓三大運動定律",
      ["位移與路徑長", "x-t圖與v-t圖", "等加速度", "牛頓第一慣性定律", "F=ma", "作用力與反作用力", "圓周運動向心力"],
      { nani: "理化 第1–2章 直線運動／力與運動（牛頓三大定律）", kangxuan: "理化 第1–2章 直線運動／力與運動", hanlin: "理化 第1–2章 直線運動／牛頓運動定律" },
      "九上理化一段物理核心！「v-t 圖斜率＝加速度、線下面積＝位移」是萬能解題神器，切記作用力與反作用力作用在「兩個不同物體」上無法互相抵消！",
      ["看懂並互換 x-t 圖與 v-t 圖，利用面積與斜率求解平均速度與加速度", "靈活運用慣性、F = ma、萬有引力與作用力反作用力分析斜面與連線體問題"], 50, 3),
    u("jh-9-1-science-phys-u2", "jh", 9, 1, "science", "理化", 2, "exam2", "Ba-IV-2_Ka-IV-6", "功與功率、力學能守恆（動能・位能）、力矩槓桿與靜電・基本電路",
      ["作功W=FS", "動能與重力位能", "力學能守恆", "力矩與轉動平衡", "歐姆定律V=IR", "串並聯電路"],
      { nani: "理化 第3–4章 功與能／靜電與電流（電壓・電阻・歐姆定律）", kangxuan: "理化 第3–4章 功與能／基本的靜電現象與電路", hanlin: "理化 第3–4章 功與能／電學基礎與歐姆定律" },
      "二段橫跨力學能與電學入門！必考功為零的三情況（施力垂直位移如手提重物水平走、無位移）、單擺力學能守恆，以及串並聯電路之 V = IR 計算。",
      ["區分作功與不作功情境，並應用力學能守恆與力矩平衡解簡單機械問題", "運用歐姆定律 V = IR 與串並聯電壓電流分配規律分析電路圖"], 50, 3),
    u("jh-9-1-science-earth-u3", "jh", 9, 1, "science", "地科", 3, "exam3", "Ea-IV-1_Ec-IV-1", "地球科學：地貌變遷、岩石礦物、板塊構造、地震與天文太陽系・月相潮汐",
      ["三大岩類", "板塊張裂聚合錯動", "地震規模與震度", "日月食", "日地月公轉自轉", "四季晝夜", "大潮小潮"],
      { nani: "地科 第5–7章 水與陸地・板塊運動與地球歷史・探索宇宙（四季月相潮汐）", kangxuan: "地科 第5–7章 變動的地球・千變萬化的岩石地貌・浩瀚的宇宙", hanlin: "地科 第5–7章 水與地貌・板塊與地質史・天文與日月地" },
      "九上期末地球科學一次到位！會考超高投資報酬率科目：必背張裂（中洋脊裂谷）vs. 聚合（海溝褶皺山脈島弧）邊界、地震規模（全場唯一）vs. 震度（各地不同），以及日食（初一）月食（十五）與大潮時間。",
      ["分辨火成岩、沉積岩與變質岩成因，並由地層倒轉與斷層推測地質事件先後", "畫出地球公轉四季太陽直射位置、月相盈虧及滿潮乾潮每日延遲 50 分鐘規律"], 45, 3),

    u("jh-9-1-social-hist-u1", "jh", 9, 1, "social", "歷史", 1, "exam1", "歷Da-IV-1", "上古西亞埃及、希臘羅馬古典文明與中古歐洲封建・基督教世界",
      ["美索不達米亞漢摩拉比", "古埃及", "雅典民主斯巴達", "羅馬法與十二表法", "中古莊園封建", "十字軍東征", "伊斯蘭文明"],
      { kangxuan: "歷史 第1–2章 古代文明與希臘羅馬／中古歐洲與伊斯蘭世界", hanlin: "歷史 第1–2章 上古與古典歐洲／中古歐亞互動", nani: "歷史 第1–2章 古代世界與中古歐洲" },
      "九上開啟世界史！一段重點串聯「希臘民主哲學 → 羅馬法治與基督教國教化 → 中古西歐封建莊園 → 十字軍促進東西商業與城市興起」。",
      ["比較兩河、埃及、希臘與羅馬在政治、法律與文化遺產上的特色", "說明中古歐洲封建莊園制度及十字軍東征如何動搖封建並開啟商業復興"], 40, 2),
    u("jh-9-1-social-hist-u2", "jh", 9, 1, "social", "歷史", 2, "exam2", "歷Db-IV-1", "文藝復興、地理大發現、宗教改革、科學革命與啟蒙運動",
      ["文藝復興人文主義", "哥倫布麥哲倫", "哥倫布大交換", "馬丁路德宗教改革", "牛頓科學革命", "孟德斯鳩三權分立", "洛克天賦人權"],
      { kangxuan: "歷史 第3–4章 近代歐洲的興起（文藝復興・地理大發現・宗教改革・啟蒙）", hanlin: "歷史 第3–4章 歐洲的變革與思潮轉折", nani: "歷史 第3–4章 近代歐洲文化與科學思潮" },
      "二段是歐洲邁向現代的靈魂單元！熟記啟蒙三傑主張（洛克天賦人權、孟德斯鳩三權分立、盧梭主權在民）以及哥倫布大交換對美洲原住民與全球作物的劇變。",
      ["分析文藝復興人文主義與宗教改革（九十五條論綱）如何打破中古教會獨大", "區分科學革命實證精神與啟蒙思想家對現代民主憲政的深遠影響"], 40, 2),
    u("jh-9-1-social-hist-u3", "jh", 9, 1, "social", "歷史", 3, "exam3", "歷Dc-IV-1", "工業革命、美國獨立、法國大革命與 19 世紀民族主義・新帝國主義",
      ["英國工業革命", "瓦特蒸汽機", "美國獨立宣言", "法國大革命人權宣言", "拿破崙法典", "義大利德國統一", "新帝國主義"],
      { kangxuan: "歷史 第5–6章 工業革命與歐美政治革命／民族主義與帝國主義", hanlin: "歷史 第5–6章 民主革命與工業時代・帝國擴張", nani: "歷史 第5–6章 革命浪潮與十九世紀歐美" },
      "期末整理「工業革命（造成資本主義 vs. 社會主義思潮）→ 美國獨立與法國大革命（民主憲政擴散）→ 19 世紀瓜分亞非新帝國主義」因果鏈。",
      ["說明工業革命首發於英國的原因，及對勞工問題與社會主義興起的影響", "比較美國獨立與法國大革命的歷史文件與拿破崙戰爭激起的民族主義"], 40, 2),

    u("jh-9-1-social-geo-u1", "jh", 9, 1, "social", "地理", 1, "exam1", "地Bd-IV-1", "歐洲的自然環境（冰河・溫帶海洋・地中海氣候）與歐盟區域整合",
      ["北大西洋暖流", "西風帶", "峽灣地形", "溫帶海洋性氣候", "地中海型氣候夏乾冬雨", "歐盟歐元區", "俄羅斯"],
      { kangxuan: "地理 第1–2章 歐洲的自然與人文／歐洲聯盟與俄羅斯", hanlin: "地理 第1–2章 歐洲與俄羅斯區域地理", nani: "地理 第1–2章 歐洲自然景觀、歐盟與俄羅斯" },
      "會考必考歐洲氣候三巨頭：西歐溫帶海洋性（暖流＋西風全年有雨）、南歐地中海型（夏乾冬雨→耐旱橄欖葡萄柑橘）、北歐冰河峽灣！",
      ["解釋北大西洋暖流與盛行西風如何造就歐洲同緯度最溫和氣候", "分析歐盟（EU）單一市場運作、脫歐議題與俄羅斯豐富油氣及地形特色"], 40, 2),
    u("jh-9-1-social-geo-u2", "jh", 9, 1, "social", "地理", 2, "exam2", "地Be-IV-1", "北美洲（美國・加拿大）：地形氣候、商業化農業與高科技產業聚落",
      ["洛磯山脈", "龍捲風與寒害", "農業專業帶", "矽谷高科技", "NAFTA/USMCA", "大熔爐與沙拉碗"],
      { kangxuan: "地理 第3–4章 北美洲的自然與經濟／美國與加拿大", hanlin: "地理 第3–4章 北美洲區域發展", nani: "地理 第3–4章 北美洲的農業與科技強權" },
      "北美洲常考南北縱向山脈地形導致冬季極地冷氣團直驅南下（寒害）與春季暖冷氣團交會形成龍捲風，以及美國高度機械化商業農業帶（乳酪帶、玉米帶、小麥帶）分布。",
      ["從北美洲西高東低、中央大平原地形推論其氣候特徵與天然災害", "認識美國商業化專業農業帶分布、製造帶轉型與矽谷創新產業群聚"], 40, 2),
    u("jh-9-1-social-geo-u3", "jh", 9, 1, "social", "地理", 3, "exam3", "地Be-IV-2", "中南美洲（拉丁美洲）：安地斯山垂直氣候、亞馬孫雨林與文化混血",
      ["安地斯山高地氣候", "亞馬孫熱帶雨林", "伊比利殖民", "拉丁文化混血", "熱帶栽培與農牧出口", "巴拿馬運河"],
      { kangxuan: "地理 第5–6章 中南美洲的自然環境與人文經濟", hanlin: "地理 第5–6章 拉丁美洲的地形氣候與發展", nani: "地理 第5–6章 中南美洲區域地理" },
      "必考低緯高地氣候（海拔每升 1000 公尺降溫約 6°C，因此拉美首都多位於涼爽高原山谷如墨西哥城、波哥大），以及亞馬孫雨林濫伐與全球暖化關聯。",
      ["理解安地斯山脈垂直氣候分層如何影響中南美洲人口與農業分布", "分析西班牙、葡萄牙殖民對中南美洲語言、天主教與經濟結構的深遠影響"], 40, 2),

    u("jh-9-1-social-civ-u1", "jh", 9, 1, "social", "公民", 1, "exam1", "公Fa-IV-1", "全球化、跨國企業、國際組織與台灣在世界體系中的角色",
      ["全球化", "文化融合與在地化", "跨國企業", "WTO與WHO", "非政府組織NGO", "軟實力"],
      { kangxuan: "公民 第1–2章 全球化與文化交流／國際組織與全球關連", hanlin: "公民 第1–2章 全球化時代與國際參與", nani: "公民 第1–2章 全球化浪潮與國際合作" },
      "九上公民視野拉升至全球！重點分辨政府間國際組織（IGO：UN, WTO, APEC）與非政府組織（NGO：無國界醫生、綠色和平），以及「全球在地化（Glocalization）」。",
      ["分析全球化對跨國產業分工、文化交流與本土產業衝擊的雙面影響", "分辨政府間組織與非政府組織功能，並了解台灣參與國際事務的方式"], 40, 2),
    u("jh-9-1-social-civ-u2", "jh", 9, 1, "social", "公民", 2, "exam2", "公Fb-IV-1", "科技發展、人工智慧隱私、資訊倫理與智慧財產權",
      ["個資保護", "數位足跡", "著作權合理使用", "專利與商標", "演算法同溫層", "AI倫理"],
      { kangxuan: "公民 第3–4章 科技創新與人權隱私／資訊倫理與智財權", hanlin: "公民 第3–4章 數位時代的權利與智慧財產", nani: "公民 第3–4章 科技社會的規範與挑戰" },
      "貼近當代會考素養題！常考著作權「創作完成即自動取得（不需註冊）」與合理使用原則，以及網路同溫層、假新聞查核與個資外洩風險。",
      ["分辨著作權、專利權與商標權的保護對象，並遵守網路引用合理使用規範", "探討 AI、大數據與社群演算法對隱私權、勞動市場與公共討論的影響"], 40, 2),
    u("jh-9-1-social-civ-u3", "jh", 9, 1, "social", "公民", 3, "exam3", "公Fc-IV-1", "勞動權益、社會安全網、福利國家與永續發展（SDGs）",
      ["勞基法基本工資", "團結權協商權爭議權", "全民健保與勞保", "社會救助與福利", "環境正義", "SDGs"],
      { kangxuan: "公民 第5–6章 勞動權益保障／社會安全制度與永續發展", hanlin: "公民 第5–6章 勞動權、社會福利與永續未來", nani: "公民 第5–6章 勞動保障與社會安全網" },
      "期末整理勞動三權（團結組工會、團體協商、罷工爭議）、社會保險（需繳費，如健保勞保）vs. 社會救助（低收入戶補助，免繳費）差異！",
      ["認識《勞動基準法》工時工資保障與勞動三權，保護未來打工與就業權益", "區分社會保險、社會津貼與社會救助制度，並連結環境正義與 SDGs"], 40, 2),

    // ==================== 九年級下學期（9下：進度＋國中教育會考總衝刺） ====================
    u("jh-9-2-chinese-u1", "jh", 9, 2, "chinese", null, 1, "exam1", "Ad-IV-2", "古典散文終章（畫菊自序／師說節選・現代文學經典）",
      ["古文進階", "師道論說", "現代小說鑑賞", "詞彙成語總檢核"],
      { hanlin: "第六冊 第1–3課 經典古文與現代小說", kangxuan: "第六冊 第1–3課 文言論說與現代文學", nani: "第六冊 第1–3課 經典選文與人文省思" },
      "九下新進度精簡聚焦高層次文本賞析，同步展開 1～6 冊字音字形與成語總複習。",
      ["精讀第六冊文言與現代小說，掌握人物衝突與主題象徵", "系統檢核國中三年易錯字音字形與成語誤用題"], 40, 3),
    u("jh-9-2-chinese-u2", "jh", 9, 2, "chinese", null, 2, "exam2", "Cc-IV-1", "國中教育會考國文總複習：文言閱讀、圖表素養與語文常識",
      ["會考國文衝刺", "文言虛詞總整理", "非連續文本", "六書四大句型格律總複習"],
      { hanlin: "第六冊 總複習＆會考模擬演練（1–6冊統整）", kangxuan: "第六冊 期末暨會考國文全冊總複習", nani: "第六冊 語文統整與會考實戰" },
      "衝刺階段務必演練近 5 年國中教育會考國文歷屆試題，訓練 70 分鐘內穩健完成 42 題並維持文言文精準度。",
      ["統整六書、四大句型、詩詞曲格律與書信題辭常考重點", "完成會考歷屆題本計時演練並確實訂正長文推論錯題"], 45, 3),
    u("jh-9-2-chinese-u3", "jh", 9, 2, "chinese", null, 3, "exam3", "Cb-IV-2", "會考寫作測驗（六級分實戰）與高中語文閱讀銜接",
      ["會考作文", "圖表引導寫作", "情節細節描寫", "高中先修閱讀"],
      { hanlin: "會考寫作測驗衝刺與畢業統整", kangxuan: "會考寫作實戰與高中銜接", nani: "寫作能力總檢核與銜接課程" },
      "近年會考作文多採「免訂題／圖表資訊引導」，掌握「立意鮮明＋真實細節＋反思昇華」即可衝刺五～六級分。",
      ["熟練分析開放式圖表或情境作文題幹，快速擬定四段大綱", "培養考後自主閱讀長篇經典與高中古文先修習慣"], 40, 2),

    u("jh-9-2-english-u1", "jh", 9, 2, "english", null, 1, "exam1", "B-IV-12", "過去完成式、助動詞推測與對等連接詞組（both...and / not only...but also）",
      ["過去完成式had+pp", "not only...but also", "either...or", "neither...nor", "too...to與so...that"],
      { hanlin: "Book 6 Unit 1–2：Past Perfect & Correlative Conjunctions", kangxuan: "Book 6 Unit 1–2：Conjunction Pairs & Too...to / So...that", nani: "Book 6 Unit 1–2：Had + P.P. & Paired Conjunctions" },
      "九下核心句型：not only A but also B、either A or B、neither A nor B 作主詞時，動詞單複數須配合最靠近動詞的「B（就近原則）」！",
      ["熟練運用 too...to / so...that / enough to 進行同義句型轉換", "掌握對等連接詞組主詞動詞『就近一致原則』與過去完成式先後時序"], 45, 3),
    u("jh-9-2-english-u2", "jh", 9, 2, "english", null, 2, "exam2", "D-IV-2", "會考英語閱讀、克漏字與 1200 核心單字總衝刺",
      ["1200必背單字", "會考克漏字", "長篇閱讀測驗", "圖表時刻表閱讀"],
      { hanlin: "Book 6 Unit 3–4 & 會考閱讀文法總複習", kangxuan: "Book 6 Unit 3–4 & 會考全冊總整理", nani: "Book 6 期末統整＆會考閱讀衝刺" },
      "會考英語閱讀題組占比高達七成！練習先掃讀題目關鍵字再回文章定位，並強化 1200 字片語與一字多義辨識。",
      ["完成國中 1200 核心單字與片語總篩檢，消滅拼字與詞性盲區", "限時演練歷屆會考閱讀測驗與克漏字題組，提升長文耐心與推論準度"], 45, 3),
    u("jh-9-2-english-u3", "jh", 9, 2, "english", null, 3, "exam3", "D-IV-3", "會考英語聽力（辨識句意・基本問答・言談理解）與高中銜接",
      ["會考英聽", "辨識句意", "基本問答", "言談理解", "高中英文銜接"],
      { hanlin: "會考英聽實戰＆高中先修銜接", kangxuan: "英語聽力衝刺＆高中銜接", nani: "會考聽讀總演練＆畢業統整" },
      "善用酷英網（Cool English）會考聽力專區每週刷 2 回，訓練抓關鍵字（Wh-疑問詞、否定轉折 but/however、數字時間）！",
      ["熟練會考英聽三大題型作答節奏與筆記關鍵字技巧", "建立考後持續聽讀英語新聞與短篇小說的習慣以銜接高中"], 40, 2),

    u("jh-9-2-math-u1", "jh", 9, 2, "math", null, 1, "exam1", "F-9-1_F-9-2_S-9-12", "二次函數圖形（頂點・平移・最大最小值）與立體幾何（柱體・錐體展開圖）",
      ["二次函數", "拋物線開口", "頂點配方法", "最大最小值", "柱體錐體表面積與體積"],
      { nani: "第1–2章 二次函數／立體圖形（角柱圓柱・角錐圓錐）", kangxuan: "第1–2章 二次函數／立體幾何", hanlin: "第1–2章 二次函數／空間中的立體圖形" },
      "九下新課表最大重點「二次函數 y = a(x - h)² + k」！秒判開口方向(a)、頂點 (h, k)、對稱軸 x = h 與圖形左右上下平移，常結合拋物線橋拱或利潤最大化出會考非選題。",
      ["由頂點式快速判讀二次函數開口大小、頂點、最大最小值與平移變化", "計算角柱、圓柱、角錐與圓錐展開圖之側面積、表面積與體積"], 50, 3),
    u("jh-9-2-math-u2", "jh", 9, 2, "math", null, 2, "exam2", "D-9-1_D-9-2_D-9-3", "統計盒狀圖（四分位數・全距・四分位距）與古典機率",
      ["四分位數Q1Q2Q3", "盒狀圖", "全距與四分位距IQR", "樹狀圖", "古典機率"],
      { nani: "第3章 統計與機率（四分位數・盒狀圖・機率）", kangxuan: "第3章 統計與機率", hanlin: "第3章 統計資料與機率" },
      "會考幾乎年年必出「盒狀圖判讀」與「樹狀圖求機率」！務必注意盒狀圖每一區段皆占總人數約 25%（不代表該區段資料均勻分布）。",
      ["正確求出一組資料的 Q₁、Q₂、Q₃、全距與四分位距，並解讀盒狀圖資訊", "透過列表與樹狀圖不重複不遺漏地計算抽球、擲骰子等古典機率"], 45, 2),
    u("jh-9-2-math-u3", "jh", 9, 2, "math", null, 3, "exam3", "A-9-1_S-9-13", "國中教育會考數學總衝刺（選擇＋非選擇題寫作規範）",
      ["會考數學衝刺", "非選擇題算式說明", "跨單元整合", "代數幾何綜合"],
      { nani: "會考數學全冊總複習＆非選擇題專攻", kangxuan: "會考數學總複習與非選實戰", hanlin: "國中數學 1–6 冊會考衝刺" },
      "會考數學非選 2 題占分極重！務必寫出完整假設、推論理由與結論句，就算沒算完也要寫出正確列式拿部分分數。",
      ["整合數與量、代數、函數、幾何與統計五大領域歷屆會考題型", "熟練會考數學非選擇題的書寫邏輯與時間分配策略"], 50, 3),

    u("jh-9-2-science-phys-u1", "jh", 9, 2, "science", "理化", 1, "exam1", "Kc-IV-1_Kc-IV-2", "電能電功率（P=IV）、電池電解電鍍與電流磁效應・電磁感應",
      ["電功率P=IV", "度電kWh計算", "鋅銅電池", "電解水與電鍍", "安培右手定則", "右手開掌定則", "法拉第電磁感應"],
      { nani: "理化 第1–2章 電與生活（電功率・電池電解）／電與磁", kangxuan: "理化 第1–2章 電的應用／電流與磁現象", hanlin: "理化 第1–2章 電功率與電化學／電磁學" },
      "九下理化最終兩大魔王！必考：① 家庭電費一度電 = 1 kW × 1 hr = 3.6 × 10⁶ J；② 鋅銅電池活性大為負極（失電子質量減輕）；③ 右手安培定則與開掌定則（拇指電流、四指磁場、掌心受力）！",
      ["熟練運用 P = IV = I²R = V²/R 比較串並聯燈泡亮度與計算家用電費", "分辨伏打電池（化學能轉電能）與電解電鍍（電能轉化學能）的兩極反應", "正確使用安培右手定則、右手開掌定則與冷次定律判斷磁場與感應電流方向"], 50, 3),
    u("jh-9-2-science-earth-u2", "jh", 9, 2, "science", "地科", 2, "exam2", "Ed-IV-1_Ee-IV-1", "地球科學：大氣層構造、氣壓風向、鋒面颱風與全球氣候變遷",
      ["對流層平流層", "高壓順時針低壓逆時針", "冷鋒暖鋒滯留鋒", "颱風結構眼牆", "聖嬰現象", "全球暖化"],
      { nani: "地科 第3–4章 千變萬化的天氣／全球氣候變遷與永續", kangxuan: "地科 第3–4章 氣象與天氣變化／全球變遷", hanlin: "地科 第3–4章 台灣天氣與大氣科學／氣候變遷" },
      "地科二段常考北半球「高壓中心下沉順時針向外流（晴朗）vs. 低壓中心上升逆時針向內流（陰雨）」、梅雨滯留鋒與聖嬰現象對太平洋東西岸氣候的影響。",
      ["說明大氣層分層特徵與水氣飽和凝結、相對濕度成雲致雨的原理", "看懂地面天氣圖判讀風向、冷暖鋒過境前後氣溫氣壓變化與颱風防災"], 45, 2),
    u("jh-9-2-science-all-u3", "jh", 9, 2, "science", "理化", 3, "exam3", "INa-IV-1", "國中教育會考自然科跨科總衝刺（生物＋理化＋地科實驗探究）",
      ["會考自然衝刺", "跨科素養題組", "實驗變因判讀", "圖表數據分析"],
      { nani: "自然科學全冊總複習與會考探究實作演練", kangxuan: "會考自然跨科（生・理・地）總衝刺", hanlin: "國中自然 1–6 冊會考歷屆實戰" },
      "會考自然極重視「實驗設計控制變因」與「生／理／地跨科長題組」，練習從圖表直接提取答案，不被陌生專業名詞嚇倒。",
      ["統整生物、理化與地科高頻實驗裝置圖與變因分析題", "完成近 5 年自然科會考題本限時演練並歸納錯題觀念"], 50, 3),

    u("jh-9-2-social-hist-u1", "jh", 9, 2, "social", "歷史", 1, "exam1", "歷Dd-IV-1", "兩次世界大戰、經濟大恐慌與極權主義興起",
      ["一次世界大戰", "凡爾賽條約", "俄國共產革命", "1929經濟大恐慌", "法西斯納粹", "二次世界大戰", "聯合國成立"],
      { kangxuan: "歷史 第1–2章 兩次世界大戰與戰間期", hanlin: "歷史 第1–2章 第一次與第二次世界大戰", nani: "歷史 第1–2章 戰火與動盪：兩次世界大戰" },
      "串聯一戰（塞拉耶佛暗殺→凡爾賽條約埋下復仇種子）→ 1929 經濟大恐慌（羅斯福新政 vs. 德義日極權法西斯）→ 二戰（珍珠港、諾曼第、原子彈終戰）。",
      ["分析兩次世界大戰的爆發背景、關鍵轉折點與戰後國際組織（國聯→聯合國）演變", "理解經濟大恐慌如何助長納粹與軍國主義極權政權崛起"], 40, 2),
    u("jh-9-2-social-hist-u2", "jh", 9, 2, "social", "歷史", 2, "exam2", "歷De-IV-1", "冷戰對峙（美蘇兩極・柏林圍牆）、亞非獨立與當代多元世界",
      ["美蘇冷戰", "北約華約", "馬歇爾計畫", "古巴飛彈危機", "柏林圍牆倒塌", "蘇聯解體", "區域衝突與會考史料"],
      { kangxuan: "歷史 第3–4章 冷戰與後冷戰世界／歷史全冊會考總複習", hanlin: "歷史 第3–4章 冷戰局勢與當代世界", nani: "歷史 第3–4章 冷戰體系與全球化時代" },
      "期末涵蓋 1945–1991 美蘇冷戰對峙、蘇聯解體後多極世界與歐盟成立，並將台灣史、中國史、世界史放回同一時間軸橫向對照備戰會考！",
      ["掌握冷戰時期歐洲（柏林危機）與亞洲（韓戰、越戰、台海危機）的連動關係", "建立台灣史、東亞史與世界史同步時間軸以應對會考跨冊整合題"], 45, 3),
    u("jh-9-2-social-hist-u3", "jh", 9, 2, "social", "歷史", 3, "exam3", "歷Df-IV-1", "會考歷史跨冊時間軸統整與史料判讀衝刺",
      ["會考歷史衝刺", "史料判讀", "因果時序", "跨冊整合"],
      { kangxuan: "會考歷史 1–6 冊跨冊統整與題組實戰", hanlin: "會考歷史時間軸與史料閱讀衝刺", nani: "歷史總複習與會考歷屆演練" },
      "會考歷史幾乎不考死背年份，全考「史料關鍵詞判斷時代背景」與因果推理，多做歷屆題最有效！",
      ["從一手史料、海報或地圖線索迅速判斷所屬歷史時期與區域", "完成歷屆會考社會科歷史題目演練並訂正易混淆概念"], 45, 3),

    u("jh-9-2-social-geo-u1", "jh", 9, 2, "social", "地理", 1, "exam1", "地Bf-IV-1", "大洋洲（澳洲・紐西蘭・太平洋島國）與南北兩極地區",
      ["澳洲大堡礁", "自流井牧羊業", "紐西蘭火山冰河酪農業", "南極條約", "北極航道與暖化"],
      { kangxuan: "地理 第1–2章 大洋洲與兩極地區", hanlin: "地理 第1–2章 大洋洲（澳紐）與極地探索", nani: "地理 第1–2章 大洋洲與南北極地區" },
      "必考澳洲「大分水嶺背風坡乾燥（大自流盆地畜牧）＋人口集中東南沿海」、紐西蘭板塊交界火山冰河與溫帶海洋性酪農業，以及南極大陸（無國界科研）vs. 北極海冰融化新航道。",
      ["比較澳洲與紐西蘭的地形、氣候、農牧與原住民文化特色", "說明全球暖化對北極航道開發、南極冰棚與太平洋低窪島國的衝擊"], 40, 2),
    u("jh-9-2-social-geo-u2", "jh", 9, 2, "social", "地理", 2, "exam2", "地Bg-IV-1", "全球糧食安全、水資源、能源轉型與會考地理全冊圖表統整",
      ["糧食分配不均", "綠能轉型", "世界氣候圖判讀", "等高線與地圖綜合", "會考地理衝刺"],
      { kangxuan: "地理 第3–4章 全球資源與環境議題／會考地理總複習", hanlin: "地理 第3–4章 全球永續議題與區域地理統整", nani: "地理 第3–4章 全球議題與會考圖表實戰" },
      "會考地理超級看重「氣候圖判別半球（7月最冷＝南半球！）」與「地圖經緯度定位」，考前務必把全球主要氣候圖全部跑一遍！",
      ["熟練由氣溫折線最高最低月份判斷南北半球與 10 大氣候類型", "分析全球糧食、水資源與再生能源分布不均的空間關聯"], 45, 3),
    u("jh-9-2-social-geo-u3", "jh", 9, 2, "social", "地理", 3, "exam3", "地Bg-IV-2", "會考地理跨冊地圖定位與空間推論總衝刺",
      ["會考地理衝刺", "經緯度定位", "產業區位分析", "歷屆試題"],
      { kangxuan: "會考地理 1–6 冊地圖判讀與歷屆實戰", hanlin: "會考地理空間素養總衝刺", nani: "地理總複習與跨科題組演練" },
      "善用『位置（緯度海陸）→ 地形氣候 → 產業人文』的地理推論鏈，幾乎能破解所有陌生地名素養題！",
      ["運用地理自然條件推論鏈解答陌生區域之產業與建築適應題", "完成會考社會科地理題組限時演練與錯題地圖標記"], 45, 3),

    u("jh-9-2-social-civ-u1", "jh", 9, 2, "social", "公民", 1, "exam1", "公Fd-IV-1", "多元媒體識讀、假訊息查證與國際人權公約（CEDAW / CRC）",
      ["媒體近用權", "假訊息查核", "CEDAW消除婦女歧視", "CRC兒童權利公約", "多元性別與族群平權"],
      { kangxuan: "公民 第1–2章 媒體識讀與公共參與／國際人權公約", hanlin: "公民 第1–2章 資訊識讀與普世人權保障", nani: "公民 第1–2章 媒體素養與國際人權" },
      "CRC《兒童權利公約》四大原則（禁止歧視、兒童最佳利益、生存發展權、表意權）與 CEDAW 近年在會考公民題組出現率極高！",
      ["運用查證事實與分辨觀點立場的能力解讀現代網路媒體訊息", "認識 CRC 與 CEDAW 國內法化精神並應用於生活人權案例分析"], 40, 2),
    u("jh-9-2-social-civ-u2", "jh", 9, 2, "social", "公民", 2, "exam2", "公Fe-IV-1", "國中教育會考公民四大主題總複習（社會・政治・法律・經濟）",
      ["會考公民衝刺", "五院制衡總複習", "民刑行政法比較", "機會成本與供需匯率"],
      { kangxuan: "公民 第3–4章 社會、政治、法律、經濟跨冊統整", hanlin: "公民全冊四大領域會考總複習", nani: "會考公民重點架構與實戰演練" },
      "九下二段即進入社會科全範圍會考總複習！優先把「五院職權制衡、民刑法年齡對照、機會成本與比較利益、匯率升貶」四大黃金模組刷到 100% 熟練。",
      ["系統比較中央與地方分權、民刑行政責任與市場經濟法則", "熟練解讀社會科「歷＋地＋公」合科跨領域長篇素養題組"], 45, 3),
    u("jh-9-2-social-civ-u3", "jh", 9, 2, "social", "公民", 3, "exam3", "公Fe-IV-2", "會考社會科跨科整合實戰與現代公民行動",
      ["會考社會科衝刺", "跨科題組", "時事案例分析", "公民素養"],
      { kangxuan: "會考社會科跨冊跨科歷屆試題總演練", hanlin: "會考公民與跨科整合衝刺", nani: "社會科會考實戰＆畢業統整" },
      "會考社會科 54 題僅 70 分鐘，訓練快速劃出題幹人、時、地、法條或經濟關鍵詞是高分不二法門。",
      ["在 70 分鐘內完成社會科全真歷屆試題並分析跨科題組邏輯", "將所學民主法治與經濟思辨力實踐於未來高中與公民生活"], 45, 3)
  ];

  // =========================================================================
  // 五、組裝並掛載 window.CURRICULUM_DATA（嚴格符合 ARCHITECTURE.md 契約）
  // =========================================================================
  var ALL_UNITS = normalizeUnits(
    GRADE_7_UNITS
      .concat(GRADE_5_UNITS)
      .concat(ELEMENTARY_OTHER_UNITS)
      .concat(JUNIOR_OTHER_UNITS)
  );

  global.CURRICULUM_DATA = {
    meta: {
      academicYear: "115",
      updatedAt: "2026-11-30",
      seasonHint: "目前時序：上學期中後段（國中準備第2～3次段考／國小邁向期末評量）"
    },
    counties: [
      "高雄市",
      "臺北市",
      "新北市",
      "桃園市",
      "臺中市",
      "臺南市",
      "基隆市",
      "新竹市",
      "新竹縣",
      "苗栗縣",
      "彰化縣",
      "南投縣",
      "雲林縣",
      "嘉義市",
      "嘉義縣",
      "屏東縣",
      "宜蘭縣",
      "花蓮縣",
      "臺東縣",
      "澎湖縣",
      "金門縣",
      "連江縣"
    ],
    publishers: {
      kangxuan: { id: "kangxuan", name: "康軒版", shortName: "康軒", group: "main", color: "#16a34a" },
      hanlin:   { id: "hanlin",   name: "翰林版", shortName: "翰林", group: "main", color: "#2563eb" },
      nani:     { id: "nani",     name: "南一版", shortName: "南一", group: "main", color: "#ea580c" },
      hess:     { id: "hess",     name: "何嘉仁版 (Hess)", shortName: "何嘉仁", group: "english", color: "#9333ea" },
      joy:      { id: "joy",      name: "佳音版 (Joy)", shortName: "佳音", group: "english", color: "#db2777" },
      caves:    { id: "caves",    name: "敦煌／朗文版", shortName: "敦煌/朗文", group: "english", color: "#0d9488" },
      other:    { id: "other",    name: "其他／校本／尚未確認版本", shortName: "跨版通用", group: "fallback", color: "#64748b" }
    },
    schoolPresets: [
      {
        id: "kh-zuoying-jh",
        name: "高雄市立左營國中",
        county: "高雄市",
        district: "左營區",
        stage: "jh",
        defaultGrade: 7,
        defaultSemester: 1,
        editions: {
          chinese: "hanlin",
          english: "hanlin",
          math: "nani",
          science: "nani",
          social: "kangxuan"
        },
        sourceNote: "依高雄市立左營國中 115 學年度七年級教科書選用公告預設（國英翰林、數自南一、社會康軒，各科仍可自由微調）"
      },
      {
        id: "kh-shengli-es",
        name: "高雄市左營區勝利國小",
        county: "高雄市",
        district: "左營區",
        stage: "es",
        defaultGrade: 5,
        defaultSemester: 1,
        editions: {
          chinese: "kangxuan",
          math: "hanlin",
          english: "hanlin",
          science: "kangxuan",
          social: "hanlin"
        },
        sourceNote: "依高雄市左營區勝利國小五年級教科書選用公告預設（國自康軒、數社翰林、英語為翰林 Here We Go 5，各科可自由微調）"
      },
      {
        id: "tpl-jh-kangxuan-all",
        name: "國中常見範本・全科康軒版",
        county: "高雄市",
        district: "全區通用",
        stage: "jh",
        defaultGrade: 7,
        defaultSemester: 1,
        editions: {
          chinese: "kangxuan",
          english: "kangxuan",
          math: "kangxuan",
          science: "kangxuan",
          social: "kangxuan"
        },
        sourceNote: "快速一鍵將國中五科全部切換為康軒版，方便再依貴校書單逐科微調"
      },
      {
        id: "tpl-jh-hanlin-all",
        name: "國中常見範本・全科翰林版",
        county: "高雄市",
        district: "全區通用",
        stage: "jh",
        defaultGrade: 8,
        defaultSemester: 1,
        editions: {
          chinese: "hanlin",
          english: "hanlin",
          math: "hanlin",
          science: "hanlin",
          social: "hanlin"
        },
        sourceNote: "快速一鍵將國中五科全部切換為翰林版，適用各縣市國中自由調整"
      },
      {
        id: "tpl-es-kangxuan-hess",
        name: "國小常見範本・康軒主科＋何嘉仁英語",
        county: "臺北市",
        district: "全區通用",
        stage: "es",
        defaultGrade: 5,
        defaultSemester: 1,
        editions: {
          chinese: "kangxuan",
          math: "kangxuan",
          english: "hess",
          science: "kangxuan",
          social: "kangxuan"
        },
        sourceNote: "北部與都會區國小常見組合（英語採何嘉仁 Hess，將自動啟用酷英網與跨版句型對照）"
      },
      {
        id: "tpl-es-nani-joy",
        name: "國小常見範本・南一主科＋佳音英語",
        county: "臺中市",
        district: "全區通用",
        stage: "es",
        defaultGrade: 3,
        defaultSemester: 1,
        editions: {
          chinese: "nani",
          math: "nani",
          english: "joy",
          science: "nani",
          social: "nani"
        },
        sourceNote: "常見南一主科搭配佳音英語範本，亦可套用後自由更換縣市、年級與學校"
      },
      {
        id: "tpl-cross-edition",
        name: "尚未確認版本・108課綱跨版通用探索模式",
        county: "高雄市",
        district: "自訂學校",
        stage: "es",
        defaultGrade: 4,
        defaultSemester: 1,
        editions: {
          chinese: "other",
          math: "other",
          english: "other",
          science: "other",
          social: "other",
          life: "other"
        },
        sourceNote: "尚未查到學校版本時可先套用本範本，系統會啟動 108 課綱核心概念跨版本映射與一鍵站內搜尋"
      }
    ],
    stages: {
      es: {
        id: "es",
        name: "國小",
        grades: [1, 2, 3, 4, 5, 6],
        examPeriods: [
          { id: "exam1", name: "期中評量範圍（前半學期）", shortName: "期中考" },
          { id: "exam2", name: "期末評量範圍（後半學期）", shortName: "期末考" }
        ]
      },
      jh: {
        id: "jh",
        name: "國中",
        grades: [7, 8, 9],
        examPeriods: [
          { id: "exam1", name: "第一次段考範圍", shortName: "一段" },
          { id: "exam2", name: "第二次段考範圍", shortName: "二段" },
          { id: "exam3", name: "第三次段考／期末範圍", shortName: "三段" }
        ]
      }
    },
    subjectsByStage: {
      es_low: [
        { id: "chinese", name: "國語", icon: "📖", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "math", name: "數學", icon: "🔢", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "life", name: "生活課程", icon: "🌱", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "english", name: "英語（校本/雙語）", icon: "🔤", publishers: ["hanlin", "kangxuan", "nani", "hess", "joy", "caves", "other"] }
      ],
      es_high: [
        { id: "chinese", name: "國語", icon: "📖", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "math", name: "數學", icon: "🔢", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "english", name: "英語", icon: "🔤", publishers: ["hanlin", "kangxuan", "nani", "hess", "joy", "caves", "other"] },
        { id: "science", name: "自然科學", icon: "🔬", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "social", name: "社會", icon: "🗺️", publishers: ["kangxuan", "hanlin", "nani", "other"] }
      ],
      jh: [
        { id: "chinese", name: "國文", icon: "✒️", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "english", name: "英語", icon: "🌐", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "math", name: "數學", icon: "📐", publishers: ["kangxuan", "hanlin", "nani", "other"] },
        { id: "science", name: "自然科學", icon: "🧪", publishers: ["kangxuan", "hanlin", "nani", "other"], subNote: "國一生物／國二三理化・地科" },
        { id: "social", name: "社會", icon: "🏛️", publishers: ["kangxuan", "hanlin", "nani", "other"], subNote: "歷史・地理・公民" }
      ]
    },
    units: ALL_UNITS
  };
})(typeof window !== "undefined" ? window : globalThis);
