# 國中小雙學制「依進度＆出版社版本」學習導航系統 — 共用架構與介面契約 (ARCHITECTURE.md)

本文件為 Swarm 戰情室所有成員的唯一事實來源（Single Source of Truth）。所有工人與檢查員必須嚴格遵守本文件的**檔案所有權邊界**與**全域資料結構契約**，確保平行開發零衝突、組裝一次到位。

---

## 一、 使用者核心情境與預設雙人設定

1. **國中女兒預設檔案（`sister-jh`）**
   - **縣市／學校**：`高雄市` ／ `高雄市立左營國中`（左營區）
   - **年級／學期**：國中一年級（`grade: 7`）、上學期（`semester: 1`）
   - **左營國中 115 學年度國一實際公告各科版本（預設值）**：
     - 國文（`chinese`）：`hanlin`（翰林版）
     - 英語（`english`）：`hanlin`（翰林版）
     - 數學（`math`）：`nani`（南一版）
     - 自然科學（`science`，國一為生物）：`nani`（南一版）
     - 社會（`social`，含歷史／地理／公民）：`kangxuan`（康軒版）
   - **預設目前進度區間**：`exam2`（第二次段考複習／銜接第三次段考 `exam3`，對應 11 月底～12 月學校時程）

2. **國小女兒預設檔案（`sister-es`）**
   - **縣市／學校**：`高雄市` ／ `高雄市左營區勝利國小`
   - **年級／學期**：國小五年級（`grade: 5`）、上學期（`semester: 1`）
   - **勝利國小 五年級實際公告各科版本（預設值）**：
     - 國語（`chinese`）：`kangxuan`（康軒版）
     - 數學（`math`）：`hanlin`（翰林版）
     - 英語（`english`）：`hanlin`（翰林版 *Here We Go 5*）
     - 自然科學（`science`）：`kangxuan`（康軒版）
     - 社會（`social`）：`hanlin`（翰林版）
   - **預設目前進度區間**：`exam2`（國小期末評量範圍／期中後進度，國小定期評量分為 `exam1` 期中評量、`exam2` 期末評量）

3. **完整擴充彈性（必備）**
   - 支援自由切換**全台 22 縣市**、自訂學校名稱、切換**小一～國三（1～9 年級）**、**上／下學期（1／2）**，以及各科出版社（`kangxuan` 康軒、`hanlin` 翰林、`nani` 南一，國小英語另支援 `hess` 何嘉仁、`joy` 佳音、`caves` 敦煌/朗文，全科皆支援 `other` 其他／校本／未確認版本）。

---

## 二、 嚴格檔案所有權矩陣（Strict File Ownership）

**嚴禁修改非自己負責的檔案！如需跨模組調整，請在 Swarm Board `@` 該檔案負責人修改。**

| 檔案路徑 | 唯一負責人 | 模型配置 | 載入順序與職責 |
| :--- | :--- | :--- | :--- |
| `ARCHITECTURE.md` | `coordinator` | Carbon (High) | 全域規格契約 |
| `data/curriculum.js` | `worker-curriculum` | Neon (High) | 掛載 `window.CURRICULUM_DATA`（課綱、學制、版本、1~9年級單元庫） |
| `data/resources.js` | `worker-resources` | Hydrogen (High) | 掛載 `window.RESOURCE_CATALOG`（經查證平台連結、版本支援矩陣、三層替補指南、查版本傳送門） |
| `js/planner.js` | `worker-planner` | Neon (High) | 掛載 `window.StudyPlanner`（雙人狀態存取、三層版本匹配引擎、四步學習閉環、週計畫排程、打卡與錯題本） |
| `index.html`, `css/styles.css`, `js/app.js`, `README.md` | `worker-ui` | Carbon (High) | 響應式雙人學習導航介面（支援電腦／iPad／手機、深淺色主題、互動打卡） |
| `QA_REPORT.md` | `inspector-qa` | Neon (High) | 內建瀏覽器實機測試報告（本地測試網址：`http://127.0.0.1:8765/`） |

> **技術規範**：全專案採用零建置（Zero-build）標準 HTML5 + CSS3 + Vanilla JS（傳統 `<script src="...">` 依序載入：`data/curriculum.js` ➔ `data/resources.js` ➔ `js/planner.js` ➔ `js/app.js`），確保同時相容於 `http://127.0.0.1:8765/`、Netlify 靜態部署與本機直接開啟。所有 `.js` 檔寫完後務必執行 `node -c <filepath>` 與 Node 腳本驗證無語法與執行期錯誤。

---

## 三、 全域資料與 API 契約（Global Contracts）

### 1. `window.CURRICULUM_DATA`（由 `data/curriculum.js` 提供）

```js
window.CURRICULUM_DATA = {
  meta: {
    academicYear: "115",
    updatedAt: "2026-11-30",
    seasonHint: "目前時序：上學期中後段（國中準備第2～3次段考／國小邁向期末評量）"
  },
  counties: ["高雄市", "臺北市", "新北市", "桃園市", "臺中市", "臺南市", "基隆市", "新竹市", "新竹縣", "苗栗縣", "彰化縣", "南投縣", "雲林縣", "嘉義市", "嘉義縣", "屏東縣", "宜蘭縣", "花蓮縣", "臺東縣", "澎湖縣", "金門縣", "連江縣"],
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
      editions: { chinese: "hanlin", english: "hanlin", math: "nani", science: "nani", social: "kangxuan" },
      sourceNote: "依高雄市立左營國中 115 學年度七年級教科書選用公告預設（各科仍可自由微調）"
    },
    {
      id: "kh-shengli-es",
      name: "高雄市左營區勝利國小",
      county: "高雄市",
      district: "左營區",
      stage: "es",
      defaultGrade: 5,
      defaultSemester: 1,
      editions: { chinese: "kangxuan", math: "hanlin", english: "hanlin", science: "kangxuan", social: "hanlin" },
      sourceNote: "依高雄市左營區勝利國小五年級教科書選用公告預設（英語為翰林 Here We Go 5，各科可自由微調）"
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
  // 依年級取得適用科目清單之輔助資料：
  // 國小 1~2 年級：chinese(國語), math(數學), life(生活), english(英語啟蒙)
  // 國小 3~6 年級：chinese(國語), math(數學), english(英語), science(自然科學), social(社會)
  // 國中 7~9 年級：chinese(國文), english(英語), math(數學), science(自然科學), social(社會)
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
  // 單元資料庫陣列（必涵蓋 1~9 年級上下學期各科，其中「小五 5上/5下」與「國一 7上/7下」需特別詳盡列出各段考單元與康/翰/南章節對照！）
  units: [
    {
      id: "jh-7-1-math-u2",
      stage: "jh",
      grade: 7,
      semester: 1,
      subject: "math",
      subSubject: null, // 自然可填 "生物"/"理化"/"地科"；社會可填 "歷史"/"地理"/"公民"
      unitOrder: 2,
      examPeriod: "exam2", // 國小填 "exam1"|"exam2"；國中填 "exam1"|"exam2"|"exam3"
      coreConceptCode: "N-7-6_N-7-8",
      coreTopic: "標準分解式與分數的運算",
      keywords: ["質因數分解", "最大公因數", "最小公倍數", "負分數四則運算", "指數律"],
      publisherTitles: {
        kangxuan: "第2章 標準分解式與分數運算",
        hanlin: "第2章 因數分解與分數運算",
        nani: "第2章 標準分解式與分數的運算"
      },
      publisherNotes: "三大版本皆將質因數分解與正負分數四則列為國一上第二次段考核心，南一版特別強調指數律結合分數四則之計算熟練度。",
      learningGoals: [
        "理解質數、合數並能寫出正整數的標準分解式",
        "活用最大公因數(G.C.D.)與最小公倍數(L.C.M.)解決情境應用題",
        "熟練含負號之分數加減乘除與指數四則混合運算"
      ],
      estimatedMinutes: 45,
      difficulty: 2
    }
  ]
};
```

---

### 2. `window.RESOURCE_CATALOG`（由 `data/resources.js` 提供）

```js
window.RESOURCE_CATALOG = {
  // 全台各校版本查詢傳送門（必須經 search_web 查證網址真實可連線，絕不捏造 404 深層路徑）
  versionLookupPortals: [
    {
      id: "lookup-hanlin",
      name: "翰林出版・全國各校版本查詢",
      url: "https://books.hanlin.com.tw/",
      badge: "官方查詢",
      guide: "進入翰林官網 ➔ 點選教科書版本查詢，選擇縣市、區域與學校即可查閱。"
    }
    // ...康軒、南一/OneClass、全國國中小課程計畫入口等
  ],
  // 免費學習平台主表（所有 url 必須為真實有效之官方首頁或一級專區網址）
  platforms: {
    junyi: {
      id: "junyi",
      name: "均一教育平台",
      shortName: "均一",
      url: "https://www.junyiacademy.org/",
      loginHint: "支援「教育雲端帳號（高雄市 OpenID）」免費一鍵登入",
      cost: "完全免費",
      stages: ["es", "jh"],
      subjects: ["math", "science", "english", "chinese"],
      nativePublishers: ["kangxuan", "hanlin", "nani"], // 該平台原生提供版本章節樹的出版社
      bestForStep: ["video", "practice"], // "video" | "practice" | "exam"
      siteSearchDomain: "junyiacademy.org", // 供組合 Google 站內直達搜尋連結
      features: ["10~15分鐘觀念短片", "互動式基礎到進階練習題", "康軒/翰林/南一數學與自然版本專區"],
      navigationTemplate: "開啟均一 ➔ 課程選單 ➔ 選擇「{stageName}{subjectName}」➔ 切換「{publisherName}（{gradeLabel}{semesterLabel}）」➔ 點選「{unitTitle}」"
    }
    // 必收錄並查證：junyi (均一), adl (教育部因材網), learnmode (學習吧), coolenglish (Cool English 酷英網), naer_exam (國教院全國中小學題庫網), cooc (臺北酷課雲), pagamo (PaGamO) 等優質免費台灣學習資源
  },
  // (stage + subject + publisher) 對應之推薦平台排序與版本支援度說明
  // publisher 若不在 nativePublishers 內或為 "other"，自動觸發 Tier 2 跨版本概念映射
  matchingRules: {
    // 例如 es.chinese, es.math, es.english, es.science, es.social, es.life, jh.chinese, jh.english, jh.math, jh.science, jh.social
    "jh.math": {
      tier1Platforms: ["junyi", "adl", "learnmode"],
      tier2Platforms: ["junyi", "adl", "cooc"],
      tier3Platforms: ["naer_exam", "pagamo"],
      editionTip: "國中數學三大版本（康／翰／南）在均一與因材網皆有 100% 對應章節樹！建議先看均一短片再刷題，段考前兩週至全國中小學題庫網下載左營國中或高雄市歷屆試卷。"
    }
    // ...完整涵蓋所有 stage.subject 組合
  },
  // 當「找不到完全對應出版社版本」或使用者選「何嘉仁/佳音/敦煌/其他版本」時的三層替補策略庫
  fallbackStrategies: {
    english_es_special: {
      title: "國小英語特殊審定本／校本教材 跨版本對照指南",
      summary: "國小英語各版本（翰林 Here We Go、康軒 Wonder World、南一、何嘉仁、佳音、敦煌）單字順序略有不同，但每學期句型高度符合 108 課綱主題！",
      actionSteps: [
        "第一步：查看酷英網（Cool English）國小『課本戰力提升包』，內建康軒、翰林、南一、何嘉仁、佳音各冊字彙與聽力練習。",
        "第二步：若使用敦煌／朗文或校本教材，請對照本課『核心句型關鍵字』（如時間、天氣、現在進行式、過去式），在學習吧或酷英網搜尋主題句型。",
        "第三步：搭配酷英網口說與聽力遊戲，每天 15 分鐘累積語感。"
      ]
    },
    chinese_cross_edition: {
      title: "國語文選文不同時的「能力拆解練習法」",
      summary: "不同出版社選錄的白話／文言課文不同，但段考核心考點皆為「字音字形、成語語病、句型修辭、閱讀素養理解」。",
      actionSteps: [
        "第一步：若有確定康／翰／南版本，優先打開『學習吧 LearnMode』，直接對應版本聽課文朗讀、看生字語詞與修辭解析。",
        "第二步：若找不到該課單篇題庫，請在因材網或均一選擇『閱讀素養／語文常識』同級節點進行跨版本閱讀訓練。",
        "第三步：考前至『全國中小學題庫網』篩選相同出版社版本之各校段考卷練習字音字形與改錯。"
      ]
    },
    general_concept_mapping: {
      title: "108 課綱核心概念跨版本無縫對照法",
      summary: "台灣 108 課綱規定同一學習階段的「學習內容指標」完全一致，不同出版社只是章節微調（例如先教A再教B）。",
      actionSteps: [
        "翻開女兒課本目錄，找到該單元標題的核心名詞（系統已自動為您轉譯出 108 課綱通用關鍵字）。",
        "使用卡片上的『🔍 站內直搜此概念』按鈕，即可跳過出版社選單，直接找到均一、因材網或學習吧對應的觀念影片與練習題！",
        "最後搭配全國中小學題庫網歷屆試題驗收學習成效。"
      ]
    }
  }
};
```

---

### 3. `window.StudyPlanner`（由 `js/planner.js` 提供）

`worker-ui` 將直接呼叫以下公開方法（請 `worker-planner` 完整實作並確保回傳結構穩定）：

- `StudyPlanner.init()`：初始化狀態（讀取 `localStorage` 鍵值 `k12_study_navigator_v1`，若無資料則建立 `sister-jh` 左營國中 7上 與 `sister-es` 勝利國小 5上 兩組完整預設檔案及初始本週練習計畫）。
- `StudyPlanner.getProfiles()`：回傳 `[profileJh, profileEs]` 陣列。
- `StudyPlanner.getActiveProfile()`：回傳目前選中之妹妹或姊姊 Profile 物件。
- `StudyPlanner.setActiveProfile(profileId)`：切換目前身分並儲存。
- `StudyPlanner.updateProfile(profileId, patch)`：更新暱稱、縣市、學校、學制、年級、學期、段考區間、各科版本 `editions`、平日／假日練習分鐘數等；若年級或學制變更，自動補齊對應科目的預設版本，不殘留無效狀態。
- `StudyPlanner.applySchoolPreset(profileId, presetId)`：套用內建學校預設（如左營國中、勝利國小）。
- `StudyPlanner.getSubjectsForProfile(profile)`：依據 `profile.stage` 與 `profile.grade`（區分國小 1~2 低年級與 3~6 中高年級、國中 7~9 年級）回傳適用科目陣列，並附帶該生目前選定的出版社資訊。
- `StudyPlanner.queryUnits(profile, filters)`：`filters = { subject, examPeriod, keyword }`（`subject` 若為 `"all"` 則回傳全科，`examPeriod` 若為 `"all"` 則回傳整學期），回傳經過「三層版本匹配引擎」加值後的 Enriched Unit 陣列，每筆包含：
  - 原始 `unit` 欄位
  - `selectedPublisher`（代碼與名稱）
  - `displayTitle`（若有對應出版社章節名則顯示之，否則顯示 108 課綱核心主題並標註跨版對照）
  - `matchTier`：`"tier1"`（🟢 精準對應版本）｜`"tier2"`（🟡 108課綱概念跨版映射）
  - `matchBadgeText`、`matchReason`
  - `fallbackGuide`（當 `matchTier === "tier2"` 或使用者展開跨版建議時提供具體替補指南）
  - `learningLoop`：四步學習閉環陣列 `[step1_video, step2_practice, step3_exam, step4_review]`，每一步包含推薦平台清單（含 `platformUrl`、`directSearchUrl` 一鍵站內搜尋網址、`navigationGuide` 點擊路徑說明、預估分鐘數）
  - `isBookmarkedWeak`（是否已被標記為待加強／錯題單元）与 `weakNote`
- `StudyPlanner.generateWeeklyPlan(profileId, options)`：根據目前設定之 `currentExamPeriod`、平日分鐘數 `weekdayMinutes`、假日分鐘數 `weekendMinutes`、優先加強科目與「已標記待加強單元（優先排入！）」，自動產生週一至週日（7天）結構化練習清單並存入狀態。
- `StudyPlanner.getWeeklyPlan(profileId)`：回傳本週計畫物件 `{ generatedAt, days: [{ dayIndex, dayLabel, isToday, targetMinutes, tasks: [{ id, unitId, subject, subjectName, unitTitle, stepType, stepLabel, platformName, platformUrl, directSearchUrl, minutes, done }] }], stats: { totalTasks, completedTasks, completionRate, totalMinutes, completedMinutes } }`。
- `StudyPlanner.addCustomTaskToPlan(profileId, dayIndex, unitId, stepType)`：支援從單元卡片一鍵「➕ 加入本週練習計畫」。
- `StudyPlanner.toggleTaskDone(profileId, taskId)`：勾選／取消勾選完成狀態，回傳更新後的 `stats` 與鼓勵語。
- `StudyPlanner.toggleWeakUnit(profileId, unitId, note)` ／ `StudyPlanner.updateWeakNote(profileId, unitId, note)` ／ `StudyPlanner.getWeakUnits(profileId)`：管理錯題與不熟概念筆記本。
- `StudyPlanner.exportDataJSON()` ／ `StudyPlanner.importDataJSON(jsonString)` ／ `StudyPlanner.resetDefaultData()`：跨裝置（電腦 ⇄ iPad 平板 ⇄ 手機）備份匯出與匯入、重置預設值。
