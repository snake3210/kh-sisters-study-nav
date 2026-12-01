/**
 * 國中小雙學制「依進度＆出版社版本」學習導航系統
 * 推薦與排程核心引擎 (js/planner.js)
 *
 * 負責功能：
 * 1. 雙人獨立檔案與高雄專屬預設（左營國中 7上 / 勝利國小 5上）持久化存取 (localStorage)
 * 2. 三層智慧版本匹配引擎（Tier 1 精準對應 / Tier 2 108課綱跨版對照 / Tier 3 段考真題實戰）
 * 3. 四步學習閉環產生器（觀念影片 -> 互動練習 -> 段考實戰 -> 錯題複習），含一鍵站內直搜與中文導航
 * 4. 每週練習計畫排程器（自動優先排入錯題待加強單元）、打卡分齡鼓勵語與錯題筆記本
 * 5. 跨裝置 JSON 備份匯出入與預設值重置
 *
 * 掛載全域介面：window.StudyPlanner
 */
(function (root) {
  "use strict";

  var STORAGE_KEY = "k12_study_navigator_v1";
  var SCHEMA_VERSION = 1;

  // 若處於無 localStorage 環境（例如 Node 測試或隱私模式受限）之記憶體保底儲存
  var memoryStorage = {};

  // 星期顯示常數（索引 0 = 週一 ~ 6 = 週日）
  var DAY_LABELS = ["週一", "週二", "週三", "週四", "週五", "週六", "週日"];
  var GRADE_LABELS = {
    1: "小一",
    2: "小二",
    3: "小三",
    4: "小四",
    5: "小五",
    6: "小六",
    7: "國一",
    8: "國二",
    9: "國三"
  };

  // 保底出版社資料（當 CURRICULUM_DATA 尚未就緒或缺少條目時使用）
  var FALLBACK_PUBLISHERS = {
    kangxuan: { id: "kangxuan", name: "康軒版", shortName: "康軒", group: "main", color: "#16a34a" },
    hanlin: { id: "hanlin", name: "翰林版", shortName: "翰林", group: "main", color: "#2563eb" },
    nani: { id: "nani", name: "南一版", shortName: "南一", group: "main", color: "#ea580c" },
    hess: { id: "hess", name: "何嘉仁版 (Hess)", shortName: "何嘉仁", group: "english", color: "#9333ea" },
    joy: { id: "joy", name: "佳音版 (Joy)", shortName: "佳音", group: "english", color: "#db2777" },
    caves: { id: "caves", name: "敦煌／朗文版", shortName: "敦煌/朗文", group: "english", color: "#0d9488" },
    other: { id: "other", name: "其他／校本／尚未確認版本", shortName: "跨版通用", group: "fallback", color: "#64748b" }
  };

  // 保底學制與段考區間定義
  var FALLBACK_STAGES = {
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
  };

  // 保底各學制適用科目清單
  var FALLBACK_SUBJECTS_BY_STAGE = {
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
  };

  // 保底學校預設（與 ARCHITECTURE.md 完全一致）
  var FALLBACK_SCHOOL_PRESETS = [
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
  ];

  // 保底跨版本替補攻略（當 RESOURCE_CATALOG 尚未載入時仍可提供完整指引）
  var FALLBACK_STRATEGIES = {
    english_es_special: {
      title: "國小英語特殊審定本／校本教材 跨版本對照指南",
      summary: "國小英語各版本單字順序略有不同，但每學期句型高度符合 108 課綱主題，可透過主題關鍵字輕鬆對應練習！",
      actionSteps: [
        "第一步：開啟酷英網（Cool English）國小「課本戰力提升包」，內建康軒、翰林、南一、何嘉仁、佳音等字彙與聽力練習。",
        "第二步：若使用敦煌／朗文或校本教材，請核對本課「核心句型關鍵字」，使用下方一鍵直搜尋找對應主題影音與練習。",
        "第三步：搭配酷英網口說與聽力互動遊戲，每天 15 分鐘穩定累積語感。"
      ]
    },
    chinese_cross_edition: {
      title: "國語文選文不同時的「能力拆解練習法」",
      summary: "不同出版社選錄的課文篇章不同，但段考核心考點皆圍繞「字音字形、成語語詞、句型修辭與閱讀素養」。",
      actionSteps: [
        "第一步：若有確定康／翰／南版本，優先打開「學習吧 LearnMode」對應版本聽課文朗讀與修辭重點。",
        "第二步：若為其他或校本教材，請使用一鍵直搜在因材網／均一練習同級「閱讀理解與語文常識」節點。",
        "第三步：段考前至「全國中小學題庫網」篩選相同年級與出版社之各校段考卷驗收實力。"
      ]
    },
    general_concept_mapping: {
      title: "108 課綱核心概念跨版本無縫對照法",
      summary: "108 課綱規定同年級學習內容指標高度一致，不同出版社主要差異在章節順序微調，掌握核心名詞即可跨版無縫練習！",
      actionSteps: [
        "核對孩子課本目錄，對照卡片上系統已自動轉譯出的「108 課綱核心主題與關鍵字」。",
        "點擊卡片上的「🔍 站內直搜此概念」，跳過繁瑣版本選單，直接找到均一、因材網或學習吧對應的觀念短片與題組。",
        "最後至全國中小學題庫網下載歷屆段考試題實戰檢核。"
      ]
    }
  };

  // 保底平台設定（當 RESOURCE_CATALOG 尚未就緒時避免 crash）
  var FALLBACK_PLATFORMS = {
    junyi: {
      id: "junyi",
      name: "均一教育平台",
      shortName: "均一",
      url: "https://www.junyiacademy.org/",
      loginHint: "支援教育雲端帳號（高雄市 OpenID）免費登入",
      cost: "完全免費",
      stages: ["es", "jh"],
      subjects: ["math", "science", "english", "chinese"],
      nativePublishers: ["kangxuan", "hanlin", "nani"],
      bestForStep: ["video", "practice"],
      siteSearchDomain: "junyiacademy.org",
      features: ["觀念短片", "互動式階梯練習題"],
      navigationTemplate: "開啟均一 ➔ 課程選單 ➔ 選擇「{stageName}{subjectName}」➔ 切換「{publisherName}（{gradeLabel}{semesterLabel}）」➔ 點選「{unitTitle}」"
    },
    adl: {
      id: "adl",
      name: "教育部因材網",
      shortName: "因材網",
      url: "https://adl.edu.tw/",
      loginHint: "使用高雄市 OpenID / 教育雲端帳號免費登入",
      cost: "完全免費",
      stages: ["es", "jh"],
      subjects: ["math", "chinese", "science", "english", "social", "life"],
      nativePublishers: ["kangxuan", "hanlin", "nani"],
      bestForStep: ["video", "practice"],
      siteSearchDomain: "adl.edu.tw",
      features: ["108課綱知識結構診斷", "對應版本教學影片與檢核題"],
      navigationTemplate: "登入因材網 ➔ 知識結構學習 ➔ 選擇「{stageName}{subjectName}（{gradeLabel}）」➔ 對照「{publisherName}」或搜尋「{coreTopic}」"
    },
    naer_exam: {
      id: "naer_exam",
      name: "全國中小學題庫備份站（學習方舟 StudyArk）",
      shortName: "學習方舟題庫",
      url: "https://www.studyark.org/",
      loginHint: "免費註冊登入即可下載歷屆段考卷與解答（承接原國教院題庫網試題）",
      cost: "完全免費",
      stages: ["es", "jh"],
      subjects: ["chinese", "english", "math", "science", "social", "life"],
      nativePublishers: ["kangxuan", "hanlin", "nani"],
      bestForStep: ["exam"],
      siteSearchDomain: "studyark.org",
      features: ["完整備份原國教院歷屆段考真題與解答", "可篩選縣市、學校、年級、科目與版本"],
      navigationTemplate: "開啟學習方舟 StudyArk（原國教院題庫備份站）➔ 篩選「{county}・{schoolName}或同區學校」➔「{stageName}{subjectName}・{publisherName}・{gradeLabel}{semesterLabel}」➔ 下載「{unitTitle}」相關{examPeriodShort}歷屆試卷計時演練"
    }
  };

  // 分齡暖心鼓勵語庫
  var ENCOURAGEMENTS = {
    es: {
      normal: [
        "太棒了！又點亮一顆學習小星星，離目標又更近一步囉 ✨",
        "好厲害！專心完成這項任務的你最耀眼，記得喝口水休息一下 🌈",
        "做得超好！每天累積一點點，知識小樹正在悄悄長大喔 🌱",
        "拍拍手！你把今天的學習關卡順利破關了，真是太棒的小探險家 🌟",
        "給認真努力的妹妹一個大大的讚！休息五分鐘看遠方保護眼睛吧 👀"
      ],
      halfway: [
        "哇！本週學習進度已經過半囉！你是超級厲害的進步小達人 🎉",
        "已經完成一半以上啦！繼續保持這份好心情，期末評量一定亮晶晶 ✨"
      ],
      allDone: [
        "太神啦！！本週所有學習計畫 100% 全部通關！給自己一個最棒的獎勵吧 🏆🎊",
        "滿分達成！這週每一項任務都完成了，爸爸媽媽一定超級為你驕傲 🌟👑"
      ],
      unchecked: "沒關係，隨時都可以照自己的步調重新練習，慢慢來比較快喔 😊"
    },
    jh: {
      normal: [
        "節奏抓得很穩！完成這項練習，段考核心觀念又多了一分把握 💪",
        "很棒的自律表現！把重點徹底消化，考場上就能從容應對 🎯",
        "效率滿分！又推進了一格本週進度，記得適時伸展放鬆一下肩頸 ☕",
        "一步一腳印最踏實！剛剛練完的觀念如果有小卡關，可以順手記進錯題本喔 📝",
        "專注度滿分！穩紮穩打完成今天的單元，離理想成績更近一步 ✨"
      ],
      halfway: [
        "自律是最強的超能力！本週計畫已經推進過半，維持這份穩定節奏就對了 🔥",
        "進度過半達成！距離段考目標越來越穩健，繼續加油 🚀"
      ],
      allDone: [
        "本週計畫 100% 全部達標！這份高度自律與執行力真的非常優秀，好好放鬆充電吧 🏆✨",
        "全數通關！這週的段考備戰進度完美收官，給認真的自己一個掌聲 👏🎉"
      ],
      unchecked: "已調整為未完成狀態，可以依學校考程與當天精力彈性安排喔！"
    }
  };

  // 內部運作狀態（單例）
  var state = null;

  // =========================================================================
  // 工具函式 (Helpers)
  // =========================================================================

  function getCurriculumData() {
    return (root && root.CURRICULUM_DATA) ? root.CURRICULUM_DATA : {};
  }

  function getResourceCatalog() {
    return (root && root.RESOURCE_CATALOG) ? root.RESOURCE_CATALOG : {};
  }

  function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (e) {
      return obj;
    }
  }

  function clampNumber(val, min, max, fallback) {
    var num = Number(val);
    if (!isFinite(num)) {
      return fallback;
    }
    if (num < min) return min;
    if (num > max) return max;
    return Math.round(num);
  }

  function getTodayDayIndex() {
    // JS Date.getDay(): 0=週日, 1=週一 ... 6=週六 -> 轉成 0=週一 ... 6=週日
    var d = new Date().getDay();
    return (d + 6) % 7;
  }

  function storageGet(key) {
    try {
      if (typeof localStorage !== "undefined" && localStorage !== null) {
        return localStorage.getItem(key);
      }
    } catch (e) {
      // 忽略受限環境錯誤，降級使用記憶體暫存
    }
    return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
  }

  function storageSet(key, value) {
    memoryStorage[key] = value;
    try {
      if (typeof localStorage !== "undefined" && localStorage !== null) {
        localStorage.setItem(key, value);
      }
    } catch (e) {
      // 忽略容量滿或隱私模式例外
    }
  }

  function storageRemove(key) {
    delete memoryStorage[key];
    try {
      if (typeof localStorage !== "undefined" && localStorage !== null) {
        localStorage.removeItem(key);
      }
    } catch (e) {
      // 忽略例外
    }
  }

  function saveState() {
    if (!state) return;
    try {
      storageSet(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 靜默防呆
    }
  }

  function getPublishersMap() {
    var cd = getCurriculumData();
    var map = {};
    var k;
    for (k in FALLBACK_PUBLISHERS) {
      if (Object.prototype.hasOwnProperty.call(FALLBACK_PUBLISHERS, k)) {
        map[k] = FALLBACK_PUBLISHERS[k];
      }
    }
    if (cd && cd.publishers && typeof cd.publishers === "object") {
      for (k in cd.publishers) {
        if (Object.prototype.hasOwnProperty.call(cd.publishers, k)) {
          map[k] = cd.publishers[k];
        }
      }
    }
    return map;
  }

  function getPublisherInfo(pubId) {
    var map = getPublishersMap();
    if (pubId && map[pubId]) {
      return deepClone(map[pubId]);
    }
    return deepClone(map.other || FALLBACK_PUBLISHERS.other);
  }

  function getStagesMap() {
    var cd = getCurriculumData();
    if (cd && cd.stages && cd.stages.es && cd.stages.jh) {
      return cd.stages;
    }
    return FALLBACK_STAGES;
  }

  function getStageInfo(stage) {
    var stages = getStagesMap();
    return stages[stage] || stages.jh || FALLBACK_STAGES.jh;
  }

  function getExamPeriodInfo(stage, examPeriodId) {
    var stageInfo = getStageInfo(stage);
    var periods = (stageInfo && Array.isArray(stageInfo.examPeriods)) ? stageInfo.examPeriods : [];
    for (var i = 0; i < periods.length; i++) {
      if (periods[i].id === examPeriodId) {
        return periods[i];
      }
    }
    return periods[0] || { id: "exam1", name: "期中／第一次段考範圍", shortName: "一段" };
  }

  function getGradeLabel(grade) {
    return GRADE_LABELS[Number(grade)] || (String(grade) + "年級");
  }

  function getSemesterLabel(semester) {
    return Number(semester) === 2 ? "下學期" : "上學期";
  }

  function getSemesterShort(semester) {
    return Number(semester) === 2 ? "下" : "上";
  }

  function getStageSubjectBucketKey(stage, grade) {
    var g = Number(grade);
    if (stage === "jh" || g >= 7) {
      return "jh";
    }
    if (g <= 2) {
      return "es_low";
    }
    return "es_high";
  }

  function getRawSubjectsForStageGrade(stage, grade) {
    var bucketKey = getStageSubjectBucketKey(stage, grade);
    var cd = getCurriculumData();
    if (cd && cd.subjectsByStage && Array.isArray(cd.subjectsByStage[bucketKey]) && cd.subjectsByStage[bucketKey].length > 0) {
      return deepClone(cd.subjectsByStage[bucketKey]);
    }
    return deepClone(FALLBACK_SUBJECTS_BY_STAGE[bucketKey]);
  }

  function getPlatformsMap() {
    var rc = getResourceCatalog();
    if (rc && rc.platforms && typeof rc.platforms === "object" && Object.keys(rc.platforms).length > 0) {
      return rc.platforms;
    }
    return FALLBACK_PLATFORMS;
  }

  function getMatchingRule(stage, subject) {
    var rc = getResourceCatalog();
    var key = stage + "." + subject;
    if (rc && rc.matchingRules && rc.matchingRules[key]) {
      return rc.matchingRules[key];
    }
    // 防呆退回預設規則
    var platforms = getPlatformsMap();
    var allIds = Object.keys(platforms);
    var videoPractice = allIds.filter(function (id) {
      var p = platforms[id];
      return p && (!p.bestForStep || p.bestForStep.indexOf("video") !== -1 || p.bestForStep.indexOf("practice") !== -1);
    });
    var examIds = allIds.filter(function (id) {
      var p = platforms[id];
      return p && p.bestForStep && p.bestForStep.indexOf("exam") !== -1;
    });
    return {
      tier1Platforms: videoPractice.slice(0, 3),
      tier2Platforms: videoPractice.slice(0, 3),
      tier3Platforms: examIds.length > 0 ? examIds : ["naer_exam"],
      editionTip: "建議先依目前出版社章節觀看觀念短片，再做分級練習，段考前搭配全國中小學題庫網歷屆試卷實戰演練。"
    };
  }

  function getFallbackStrategy(stage, subject) {
    var rc = getResourceCatalog();
    var strategies = (rc && rc.fallbackStrategies) ? rc.fallbackStrategies : FALLBACK_STRATEGIES;
    var exactKey = stage + "_" + subject;
    if (strategies[exactKey]) {
      return deepClone(strategies[exactKey]);
    }
    if (stage === "es" && subject === "english") {
      return deepClone(strategies.english_es_special || FALLBACK_STRATEGIES.english_es_special);
    }
    if (subject === "chinese") {
      return deepClone(strategies.chinese_cross_edition || FALLBACK_STRATEGIES.chinese_cross_edition);
    }
    if ((subject === "science" || subject === "social") && strategies.science_social_shift) {
      return deepClone(strategies.science_social_shift);
    }
    return deepClone(strategies.general_concept_mapping || FALLBACK_STRATEGIES.general_concept_mapping);
  }

  function getSchoolPresetsList() {
    var cd = getCurriculumData();
    if (cd && Array.isArray(cd.schoolPresets) && cd.schoolPresets.length > 0) {
      return cd.schoolPresets;
    }
    return FALLBACK_SCHOOL_PRESETS;
  }

  // =========================================================================
  // 預設雙人檔案建構與正規化 (Profiles & Normalization)
  // =========================================================================

  function pad2(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function sanitizeYmdString(val) {
    if (typeof val !== "string") return "";
    var trimmed = val.trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (!m) return "";
    var y = parseInt(m[1], 10);
    var mo = parseInt(m[2], 10);
    var d = parseInt(m[3], 10);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return "";
    var check = new Date(Date.UTC(y, mo - 1, d));
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) {
      return "";
    }
    return m[1] + "-" + m[2] + "-" + m[3];
  }

  function resolveLocalDateParts(dateObj) {
    var y, mo, d;
    if (typeof dateObj === "string") {
      var exact = sanitizeYmdString(dateObj);
      if (exact) {
        var parts = exact.split("-");
        y = parseInt(parts[0], 10);
        mo = parseInt(parts[1], 10);
        d = parseInt(parts[2], 10);
      } else {
        var parsed = new Date(dateObj);
        if (isNaN(parsed.getTime())) parsed = new Date();
        y = parsed.getFullYear();
        mo = parsed.getMonth() + 1;
        d = parsed.getDate();
      }
    } else if (dateObj instanceof Date && !isNaN(dateObj.getTime())) {
      y = dateObj.getFullYear();
      mo = dateObj.getMonth() + 1;
      d = dateObj.getDate();
    } else if (typeof dateObj === "number" && isFinite(dateObj)) {
      var fromNum = new Date(dateObj);
      if (isNaN(fromNum.getTime())) fromNum = new Date();
      y = fromNum.getFullYear();
      mo = fromNum.getMonth() + 1;
      d = fromNum.getDate();
    } else {
      var now = new Date();
      y = now.getFullYear();
      mo = now.getMonth() + 1;
      d = now.getDate();
    }
    return {
      year: y,
      month: mo,
      day: d,
      ymd: y + "-" + pad2(mo) + "-" + pad2(d),
      utcDayNum: Math.floor(Date.UTC(y, mo - 1, d) / 86400000)
    };
  }

  function diffYmdDays(fromYmd, toYmd) {
    var a = resolveLocalDateParts(fromYmd);
    var b = resolveLocalDateParts(toYmd);
    return b.utcDayNum - a.utcDayNum;
  }

  function getEffectivePeriodLabels(stage, examPeriod) {
    var normStage = stage === "es" ? "es" : "jh";
    if (normStage === "es") {
      if (examPeriod === "exam1") {
        return { periodLabel: "期中評量", shortName: "期中" };
      }
      return { periodLabel: "期末評量", shortName: "期末" };
    }
    if (examPeriod === "exam1") {
      return { periodLabel: "第一次段考", shortName: "一段" };
    }
    if (examPeriod === "exam3") {
      return { periodLabel: "第三次段考／期末考", shortName: "三段" };
    }
    return { periodLabel: "第二次段考", shortName: "二段" };
  }

  function detectCalendarExamPeriod(stage, dateObj) {
    var normStage = stage === "es" ? "es" : "jh";
    var dp = resolveLocalDateParts(dateObj);
    var localDate = new Date(dp.year, dp.month - 1, dp.day, 12, 0, 0);

    try {
      if (root && root.QuizEngine && typeof root.QuizEngine.detectCurrentExamPeriod === "function") {
        var detected = root.QuizEngine.detectCurrentExamPeriod(normStage, localDate);
        if (detected && typeof detected.examPeriod === "string" && detected.examPeriod) {
          var period = (normStage === "es" && detected.examPeriod === "exam3") ? "exam2" : detected.examPeriod;
          return {
            academicYear: String(detected.academicYear || (dp.month >= 9 ? dp.year - 1911 : dp.year - 1912)),
            semester: Number(detected.semester) === 2 ? 2 : 1,
            examPeriod: period
          };
        }
      }
    } catch (e) {
      // 退回內建台灣學期行事曆規則
    }

    var md = dp.month * 100 + dp.day;
    var semester;
    var academicYear;
    var examPeriod;

    if (dp.month >= 9 || dp.month === 1) {
      semester = 1;
      academicYear = (dp.month >= 9) ? (dp.year - 1911) : (dp.year - 1912);
      if (normStage === "jh") {
        if (md >= 901 && md <= 1020) examPeriod = "exam1";
        else if (md >= 1021 && md <= 1210) examPeriod = "exam2";
        else examPeriod = "exam3";
      } else {
        examPeriod = (md >= 901 && md <= 1110) ? "exam1" : "exam2";
      }
    } else {
      semester = 2;
      academicYear = dp.year - 1912;
      if (normStage === "jh") {
        if (md >= 201 && md <= 405) examPeriod = "exam1";
        else if (md >= 406 && md <= 525) examPeriod = "exam2";
        else examPeriod = "exam3";
      } else {
        examPeriod = (md >= 201 && md <= 430) ? "exam1" : "exam2";
      }
    }

    return {
      academicYear: String(academicYear),
      semester: semester,
      examPeriod: examPeriod
    };
  }

  function detectDefaultExamPeriodForStage(stage) {
    return detectCalendarExamPeriod(stage).examPeriod;
  }

  function normalizeExamDates(rawDates, baseDates, stage) {
    var src = (rawDates && typeof rawDates === "object") ? rawDates : {};
    var base = (baseDates && typeof baseDates === "object") ? baseDates : {};
    var e1 = src.exam1 !== undefined ? sanitizeYmdString(src.exam1) : sanitizeYmdString(base.exam1 || "");
    var e2 = src.exam2 !== undefined ? sanitizeYmdString(src.exam2) : sanitizeYmdString(base.exam2 || "");
    var e3 = stage === "es"
      ? ""
      : (src.exam3 !== undefined ? sanitizeYmdString(src.exam3) : sanitizeYmdString(base.exam3 || ""));
    return {
      exam1: e1,
      exam2: e2,
      exam3: e3
    };
  }

  function normalizeCustomExamScopes(rawScopes, baseScopes) {
    var src = (rawScopes && typeof rawScopes === "object" && !Array.isArray(rawScopes))
      ? rawScopes
      : ((baseScopes && typeof baseScopes === "object" && !Array.isArray(baseScopes)) ? baseScopes : {});
    var clean = {};
    for (var key in src) {
      if (!Object.prototype.hasOwnProperty.call(src, key)) continue;
      var val = src[key];
      if (!Array.isArray(val)) continue;
      var dedup = [];
      var seen = {};
      for (var i = 0; i < val.length; i++) {
        var uid = typeof val[i] === "string" ? val[i].trim() : "";
        if (uid && !seen[uid]) {
          seen[uid] = true;
          dedup.push(uid);
        }
      }
      clean[key] = dedup;
    }
    return clean;
  }

  function getSemesterCurriculumUnits(profile) {
    var cd = getCurriculumData();
    var allUnits = (cd && Array.isArray(cd.units)) ? cd.units : [];
    var matched = [];
    for (var i = 0; i < allUnits.length; i++) {
      var u = allUnits[i];
      if (!u) continue;
      if (u.stage !== profile.stage) continue;
      if (Number(u.grade) !== Number(profile.grade)) continue;
      if (Number(u.semester) !== Number(profile.semester)) continue;
      matched.push(u);
    }
    return matched;
  }

  function getScopeKeyInternal(profile, examPeriod) {
    var targetPeriod = examPeriod;
    if (!targetPeriod || targetPeriod === "all") {
      targetPeriod = getEffectiveExamPeriodInternal(profile).examPeriod;
    }
    return String(profile.grade) + "-" + String(profile.semester) + "-" + String(targetPeriod);
  }

  function isCustomExamScopeInternal(profile, examPeriod) {
    if (!profile || examPeriod === "all") return false;
    var targetPeriod = examPeriod || getEffectiveExamPeriodInternal(profile).examPeriod;
    var scopeKey = String(profile.grade) + "-" + String(profile.semester) + "-" + String(targetPeriod);
    return Boolean(profile.customExamScopes && Array.isArray(profile.customExamScopes[scopeKey]));
  }

  function getEffectiveUnitIdsInternal(profile, examPeriod) {
    var semUnits = getSemesterCurriculumUnits(profile);
    if (examPeriod === "all") {
      return semUnits.map(function (u) { return u.id; });
    }
    var targetPeriod = examPeriod || getEffectiveExamPeriodInternal(profile).examPeriod;
    var scopeKey = String(profile.grade) + "-" + String(profile.semester) + "-" + String(targetPeriod);

    var validIdSet = {};
    for (var i = 0; i < semUnits.length; i++) {
      validIdSet[semUnits[i].id] = true;
    }

    if (profile.customExamScopes && Array.isArray(profile.customExamScopes[scopeKey])) {
      var customList = profile.customExamScopes[scopeKey];
      var filtered = [];
      var seen = {};
      for (var j = 0; j < customList.length; j++) {
        var uid = customList[j];
        if (validIdSet[uid] && !seen[uid]) {
          seen[uid] = true;
          filtered.push(uid);
        }
      }
      return filtered;
    }

    var defaults = [];
    for (var k = 0; k < semUnits.length; k++) {
      if (semUnits[k].examPeriod === targetPeriod) {
        defaults.push(semUnits[k].id);
      }
    }
    return defaults;
  }

  function getEffectiveExamPeriodInternal(profile, dateObj) {
    var stage = (profile && profile.stage === "es") ? "es" : "jh";
    var validPeriods = stage === "es" ? ["exam1", "exam2"] : ["exam1", "exam2", "exam3"];
    var todayParts = resolveLocalDateParts(dateObj);
    var calInfo = detectCalendarExamPeriod(stage, dateObj);
    var examMode = (profile && profile.examMode === "manual") ? "manual" : "auto";
    var examDates = normalizeExamDates(profile && profile.examDates, null, stage);

    var examPeriod;
    var mode;

    if (examMode === "manual") {
      examPeriod = (profile && profile.currentExamPeriod) ? profile.currentExamPeriod : calInfo.examPeriod;
      if (validPeriods.indexOf(examPeriod) === -1) {
        examPeriod = validPeriods[validPeriods.length - 1];
      }
      mode = "manual";
    } else {
      // 檢查是否有填寫任何有效自訂段考日期
      var validDateEntries = [];
      for (var i = 0; i < validPeriods.length; i++) {
        var pid = validPeriods[i];
        if (examDates[pid]) {
          validDateEntries.push({ periodId: pid, dateStr: examDates[pid] });
        }
      }

      if (validDateEntries.length > 0) {
        var picked = null;
        for (var j = 0; j < validDateEntries.length; j++) {
          if (validDateEntries[j].dateStr >= todayParts.ymd) {
            picked = validDateEntries[j].periodId;
            break;
          }
        }
        // 若全部已填日期皆已過，自動停留於該學制最後一段
        examPeriod = picked || validPeriods[validPeriods.length - 1];
        mode = "auto_custom_date";
      } else {
        examPeriod = calInfo.examPeriod;
        if (validPeriods.indexOf(examPeriod) === -1) {
          examPeriod = validPeriods[validPeriods.length - 1];
        }
        mode = "auto_calendar";
      }
    }

    var targetDate = examDates[examPeriod] || null;
    var daysUntilExam = null;
    var countdownText = "";
    if (targetDate) {
      daysUntilExam = diffYmdDays(todayParts.ymd, targetDate);
      if (daysUntilExam > 0) {
        countdownText = "倒數 " + daysUntilExam + " 天";
      } else if (daysUntilExam === 0) {
        countdownText = "就是今天！加油";
      } else {
        countdownText = "已考完";
      }
    }

    var labels = getEffectivePeriodLabels(stage, examPeriod);
    var modeLabel = mode === "auto_custom_date"
      ? "🤖 依自訂日期自動鎖定"
      : (mode === "manual" ? "📌 手動鎖定" : "🤖 依行事曆自動偵測");

    var semNum = (profile && Number(profile.semester) === 2) ? 2 : (profile && Number(profile.semester) === 1 ? 1 : calInfo.semester);
    var semShort = getSemesterShort(semNum);
    var badgeText = calInfo.academicYear + semShort + " " + labels.periodLabel + "階段";

    var scopeKey = String((profile && profile.grade) || (stage === "es" ? 5 : 7)) + "-" + String(semNum) + "-" + examPeriod;
    var isCustomScopeActive = Boolean(profile && profile.customExamScopes && Array.isArray(profile.customExamScopes[scopeKey]));

    return {
      examPeriod: examPeriod,
      periodLabel: labels.periodLabel,
      shortName: labels.shortName,
      mode: mode,
      modeLabel: modeLabel,
      targetDate: targetDate,
      daysUntilExam: daysUntilExam,
      countdownText: countdownText,
      badgeText: badgeText,
      academicYear: calInfo.academicYear,
      semester: semNum,
      semesterLabel: getSemesterLabel(semNum),
      dateLabel: todayParts.ymd,
      isCustomDateUsed: mode === "auto_custom_date",
      isCustomScopeActive: isCustomScopeActive
    };
  }

  function createDefaultProfiles() {
    var jhDefaultPeriod = detectDefaultExamPeriodForStage("jh");
    var esDefaultPeriod = detectDefaultExamPeriodForStage("es");
    return [
      {
        id: "sister-jh",
        nickname: "國中姊姊",
        avatar: "🎒",
        roleLabel: "國中生",
        schoolName: "高雄市立左營國中",
        county: "高雄市",
        district: "左營區",
        stage: "jh",
        grade: 7,
        semester: 1,
        currentExamPeriod: jhDefaultPeriod,
        examMode: "auto",
        examDates: { exam1: "", exam2: "", exam3: "" },
        customExamScopes: {},
        editions: {
          chinese: "hanlin",
          english: "hanlin",
          math: "nani",
          science: "nani",
          social: "kangxuan"
        },
        weekdayMinutes: 45,
        weekendMinutes: 60,
        prioritySubjects: ["math", "english", "science"],
        presetId: "kh-zuoying-jh"
      },
      {
        id: "sister-es",
        nickname: "國小妹妹",
        avatar: "🌟",
        roleLabel: "國小生",
        schoolName: "高雄市左營區勝利國小",
        county: "高雄市",
        district: "左營區",
        stage: "es",
        grade: 5,
        semester: 1,
        currentExamPeriod: esDefaultPeriod,
        examMode: "auto",
        examDates: { exam1: "", exam2: "", exam3: "" },
        customExamScopes: {},
        editions: {
          chinese: "kangxuan",
          math: "hanlin",
          english: "hanlin",
          science: "kangxuan",
          social: "hanlin"
        },
        weekdayMinutes: 30,
        weekendMinutes: 45,
        prioritySubjects: ["math", "english", "chinese"],
        presetId: "kh-shengli-es"
      }
    ];
  }

  /**
   * 確保 Profile 的學制、年級、學期、段考區間、各科版本、時間上限完全合法且不殘留無效科目
   */
  function normalizeProfile(rawProfile, fallbackProfile) {
    var base = deepClone(fallbackProfile || createDefaultProfiles()[0]);
    var src = (rawProfile && typeof rawProfile === "object") ? rawProfile : {};

    var grade = clampNumber(
      src.grade !== undefined ? src.grade : base.grade,
      1,
      9,
      base.grade
    );
    var stage = src.stage === "es" || src.stage === "jh"
      ? src.stage
      : (grade >= 7 ? "jh" : "es");

    // 強制保證 stage 與 grade 一致
    if (stage === "es" && grade > 6) {
      grade = 5;
    } else if (stage === "jh" && grade < 7) {
      grade = 7;
    }

    var semester = Number(src.semester) === 2 ? 2 : 1;

    // 驗證段考區間（國小無 exam3）
    var validPeriods = stage === "es" ? ["exam1", "exam2"] : ["exam1", "exam2", "exam3"];
    var examPeriod = src.currentExamPeriod || base.currentExamPeriod || "exam2";
    if (validPeriods.indexOf(examPeriod) === -1) {
      examPeriod = validPeriods[validPeriods.length - 1];
    }

    // 依年級與學制補齊適用科目版本，移除無效殘留科目
    var subjects = getRawSubjectsForStageGrade(stage, grade);
    var srcEditions = (src.editions && typeof src.editions === "object") ? src.editions : {};
    var baseEditions = (base.editions && typeof base.editions === "object") ? base.editions : {};
    var cleanEditions = {};
    var validSubjectIds = [];

    for (var i = 0; i < subjects.length; i++) {
      var subj = subjects[i];
      validSubjectIds.push(subj.id);
      var allowed = Array.isArray(subj.publishers) && subj.publishers.length > 0
        ? subj.publishers
        : ["kangxuan", "hanlin", "nani", "other"];
      var chosen = srcEditions[subj.id];

      if (chosen && allowed.indexOf(chosen) !== -1) {
        cleanEditions[subj.id] = chosen;
      } else if (chosen && allowed.indexOf(chosen) === -1) {
        // 例如從國小英語(hess/joy)升上國中英語(僅康翰南+other) -> 轉為 other 保留跨版提醒
        cleanEditions[subj.id] = allowed.indexOf("other") !== -1 ? "other" : allowed[0];
      } else if (baseEditions[subj.id] && allowed.indexOf(baseEditions[subj.id]) !== -1) {
        cleanEditions[subj.id] = baseEditions[subj.id];
      } else {
        cleanEditions[subj.id] = allowed[0] || "kangxuan";
      }
    }

    // 優先科目過濾無效科目
    var rawPriorities = Array.isArray(src.prioritySubjects) ? src.prioritySubjects : base.prioritySubjects;
    var cleanPriorities = [];
    if (Array.isArray(rawPriorities)) {
      for (var p = 0; p < rawPriorities.length; p++) {
        if (validSubjectIds.indexOf(rawPriorities[p]) !== -1 && cleanPriorities.indexOf(rawPriorities[p]) === -1) {
          cleanPriorities.push(rawPriorities[p]);
        }
      }
    }
    if (cleanPriorities.length === 0) {
      cleanPriorities = validSubjectIds.slice(0, Math.min(2, validSubjectIds.length));
    }

    var examMode = (src.examMode === "manual" || src.examMode === "auto")
      ? src.examMode
      : ((base.examMode === "manual") ? "manual" : "auto");
    var examDates = normalizeExamDates(src.examDates, base.examDates, stage);
    var customExamScopes = normalizeCustomExamScopes(src.customExamScopes, base.customExamScopes);

    return {
      id: src.id || base.id,
      nickname: (typeof src.nickname === "string" && src.nickname.trim()) ? src.nickname.trim() : base.nickname,
      avatar: src.avatar || base.avatar || (stage === "jh" ? "🎒" : "🌟"),
      roleLabel: stage === "jh" ? "國中生" : "國小生",
      schoolName: (typeof src.schoolName === "string" && src.schoolName.trim()) ? src.schoolName.trim() : base.schoolName,
      county: (typeof src.county === "string" && src.county.trim()) ? src.county.trim() : (base.county || "高雄市"),
      district: typeof src.district === "string" ? src.district.trim() : (base.district || ""),
      stage: stage,
      grade: grade,
      semester: semester,
      currentExamPeriod: examPeriod,
      examMode: examMode,
      examDates: examDates,
      customExamScopes: customExamScopes,
      editions: cleanEditions,
      weekdayMinutes: clampNumber(
        src.weekdayMinutes !== undefined ? src.weekdayMinutes : base.weekdayMinutes,
        10,
        240,
        stage === "jh" ? 45 : 30
      ),
      weekendMinutes: clampNumber(
        src.weekendMinutes !== undefined ? src.weekendMinutes : base.weekendMinutes,
        15,
        300,
        stage === "jh" ? 60 : 45
      ),
      prioritySubjects: cleanPriorities,
      presetId: src.presetId !== undefined ? src.presetId : (base.presetId || null)
    };
  }

  function findProfileInternal(profileOrId) {
    ensureInitialized();
    if (!profileOrId) {
      return findProfileByIdInternal(state.activeProfileId) || state.profiles[0];
    }
    if (typeof profileOrId === "string") {
      return findProfileByIdInternal(profileOrId) || state.profiles[0];
    }
    if (typeof profileOrId === "object" && profileOrId.id) {
      // 允許傳入臨時客製化 profile 物件供預覽查詢，不強行覆寫 state
      return normalizeProfile(profileOrId, findProfileByIdInternal(profileOrId.id) || state.profiles[0]);
    }
    return state.profiles[0];
  }

  function findProfileByIdInternal(profileId) {
    if (!state || !Array.isArray(state.profiles)) return null;
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === profileId) {
        return state.profiles[i];
      }
    }
    return null;
  }

  function ensureInitialized() {
    if (!state) {
      init();
    }
  }

  // =========================================================================
  // 三層智慧版本匹配引擎 ＆ 四步學習閉環產生器
  // =========================================================================

  function platformSupportsPublisher(platform, pubId, stage, subject) {
    if (!platform || !pubId || pubId === "other" || pubId === "caves") {
      return false;
    }
    var nativeList = Array.isArray(platform.nativePublishers) ? platform.nativePublishers : [];
    if (nativeList.indexOf(pubId) !== -1) {
      // 特別確認：hess / joy 僅於國小英語有平台原生支援
      if ((pubId === "hess" || pubId === "joy") && !(stage === "es" && subject === "english")) {
        return false;
      }
      return true;
    }
    return false;
  }

  function platformMatchesStageSubject(platform, stage, subject) {
    if (!platform) return false;
    var okStage = !Array.isArray(platform.stages) || platform.stages.indexOf(stage) !== -1;
    var okSubj = !Array.isArray(platform.subjects) || platform.subjects.indexOf(subject) !== -1;
    return okStage && okSubj;
  }

  /**
   * 去除標題前綴「第X章」「第X課」「Unit X」等，讓站內搜尋關鍵字更精準
   */
  function cleanTitleForSearch(title) {
    if (!title || typeof title !== "string") return "";
    return title
      .replace(/（108課綱跨版對照）/g, "")
      .replace(/\(108課綱跨版對照\)/g, "")
      .replace(/^第[一二三四五六七八九十百0-9]+[章課單回單元篇]\s*/i, "")
      .replace(/^Unit\s*[0-9]+[:：.\s-]*/i, "")
      .replace(/^Lesson\s*[0-9]+[:：.\s-]*/i, "")
      .trim();
  }

  /**
   * 產生 100% 不會 404 的 Google 站內一鍵直達搜尋網址
   */
  function buildDirectSearchUrl(platform, profile, unit, pubObj, matchTier, stepType, subjectName) {
    var stageInfo = getStageInfo(profile.stage);
    var stageName = stageInfo.name;
    var gradeLabel = getGradeLabel(profile.grade);
    var semesterShort = getSemesterShort(profile.semester);
    var examPeriodInfo = getExamPeriodInfo(profile.stage, unit.examPeriod);
    var supportsPub = platformSupportsPublisher(platform, pubObj.id, unit.stage, unit.subject);
    var exactTitle = (unit.publisherTitles && unit.publisherTitles[pubObj.id]) ? cleanTitleForSearch(unit.publisherTitles[pubObj.id]) : "";
    var topKeywords = Array.isArray(unit.keywords) ? unit.keywords.slice(0, 2).join(" ") : "";

    var parts = [];
    if (platform.siteSearchDomain) {
      parts.push("site:" + platform.siteSearchDomain);
    } else if (platform.name) {
      parts.push(platform.name);
    }

    var isExamBank = (platform.id === "naer_exam" || platform.id === "tcool");
    if (isExamBank || stepType === "exam") {
      // 段考真題實戰：結合縣市/學制/年級/科目/版本/段考區間
      if (isExamBank) {
        parts.push(profile.county || "高雄市");
      }
      parts.push(gradeLabel + semesterShort);
      parts.push(subjectName);
      if (supportsPub && pubObj.shortName && pubObj.id !== "other") {
        parts.push(pubObj.shortName);
      }
      parts.push(examPeriodInfo.shortName);
      if (!isExamBank) {
        parts.push(unit.coreTopic);
      }
    } else if (matchTier === "tier1" && supportsPub) {
      // Tier 1 精準版本搜尋
      parts.push(stageName + subjectName);
      parts.push(pubObj.shortName);
      parts.push(gradeLabel + semesterShort);
      parts.push(exactTitle || unit.coreTopic);
    } else {
      // Tier 2 跨版本 108 課綱概念直搜（跳過出版社，改搜核心主題與關鍵字）
      parts.push(stageName + subjectName);
      parts.push(gradeLabel);
      parts.push(unit.coreTopic);
      if (topKeywords) {
        parts.push(topKeywords);
      }
    }

    var query = parts.filter(function (item) {
      return typeof item === "string" && item.trim().length > 0;
    }).join(" ");

    return "https://www.google.com/search?q=" + encodeURIComponent(query);
  }

  /**
   * 產生已完整填入變數的中文點擊路徑導航（絕不殘留任何 {...} 佔位符）
   */
  function buildNavigationGuide(platform, profile, unit, pubObj, displayTitle, matchTier, stepType, subjectName) {
    var stageInfo = getStageInfo(profile.stage);
    var examPeriodInfo = getExamPeriodInfo(profile.stage, unit.examPeriod);
    var gradeLabel = getGradeLabel(profile.grade);
    var semesterLabel = getSemesterLabel(profile.semester);
    var semesterShort = getSemesterShort(profile.semester);
    var supportsPub = platformSupportsPublisher(platform, pubObj.id, unit.stage, unit.subject);
    var keywordsText = Array.isArray(unit.keywords) && unit.keywords.length > 0
      ? unit.keywords.slice(0, 3).join("、")
      : unit.coreTopic;

    var template = platform.navigationTemplate || "";

    // 若進入 Tier 2 或該平台不支援所選版本，改用更自然清楚的跨版概念搜尋指引
    if (stepType !== "exam" && (matchTier === "tier2" || !supportsPub)) {
      if (platform.id === "coolenglish" && unit.stage === "es" && unit.subject === "english") {
        template = "進入酷英網 ➔ 國小區 ➔ 選擇「字彙／句型／聽力主題專區」➔ 搜尋本課核心概念「{coreTopic}」（關鍵字：{keywords}）進行互動練習";
      } else if (platform.id === "lis" || platform.id === "moe_dict" || platform.id === "egame_kh") {
        // 這些跨版本通用平台原本的 navigationTemplate 就已適用
        template = template || ("開啟" + platform.name + " ➔ 搜尋「{coreTopic}」開始練習");
      } else {
        template = "開啟" + platform.name + " ➔ 選擇「{stageName}{subjectName}（{gradeLabel}{semesterLabel}）」➔ 使用站內搜尋輸入 108 課綱關鍵字「{coreTopic}」（或點右側一鍵直搜按鈕直達）";
      }
    } else if (platform.id === "naer_exam") {
      var pubHint = (pubObj.id !== "other" && pubObj.id !== "caves") ? pubObj.name : "不限版本（依課綱單元核對）";
      template = "開啟" + platform.name + " ➔ 篩選縣市「{county}」與同區學校（如：{schoolName}或鄰近學校）➔ 選「{stageName}{subjectName}・" + pubHint + "・{gradeLabel}{semesterLabel}」➔ 下載「{unitTitle}」相關{examPeriodShort}試卷與解答";
    } else if (!template) {
      template = "開啟" + platform.name + " ➔ 選擇「{stageName}{subjectName}」➔「{publisherName}（{gradeLabel}{semesterLabel}）」➔ 點選「{unitTitle}」";
    }

    var replacements = {
      "{stageName}": stageInfo.name,
      "{subjectName}": subjectName,
      "{publisherName}": pubObj.name,
      "{publisherShortName}": pubObj.shortName,
      "{gradeLabel}": gradeLabel,
      "{grade}": String(profile.grade),
      "{gradeNumber}": String(profile.grade),
      "{semesterLabel}": semesterLabel,
      "{semesterShort}": semesterShort,
      "{unitTitle}": (matchTier === "tier1" && unit.publisherTitles && unit.publisherTitles[pubObj.id])
        ? unit.publisherTitles[pubObj.id]
        : unit.coreTopic,
      "{displayTitle}": displayTitle,
      "{coreTopic}": unit.coreTopic || displayTitle,
      "{county}": profile.county || "高雄市",
      "{schoolName}": profile.schoolName || (profile.stage === "jh" ? "高雄市立左營國中" : "高雄市左營區勝利國小"),
      "{examPeriodName}": examPeriodInfo.name,
      "{examPeriodShort}": examPeriodInfo.shortName,
      "{keywords}": keywordsText
    };

    var result = template;
    for (var token in replacements) {
      if (Object.prototype.hasOwnProperty.call(replacements, token)) {
        result = result.split(token).join(replacements[token]);
      }
    }

    // 終極防線：確保絕不殘留任何未替換之 {xxx} 模板字樣
    result = result.replace(/\{[^}]+\}/g, unit.coreTopic || subjectName);
    return result;
  }

  /**
   * 挑選指定學習步驟的推薦平台陣列並生成完整物件
   */
  function pickStepPlatforms(candidateIds, stepType, profile, unit, pubObj, displayTitle, matchTier, subjectName, stepMinutes) {
    var platformsMap = getPlatformsMap();
    var matched = [];
    var seen = {};

    function addPlatformIfValid(pid, requireStepMatch) {
      if (!pid || seen[pid]) return;
      var p = platformsMap[pid];
      if (!p) return;
      if (!platformMatchesStageSubject(p, unit.stage, unit.subject)) return;
      if (requireStepMatch && Array.isArray(p.bestForStep) && p.bestForStep.length > 0 && p.bestForStep.indexOf(stepType) === -1) {
        return;
      }
      seen[pid] = true;
      matched.push(p);
    }

    // 第一輪：優先從規則清單中挑符合 bestForStep 的平台
    for (var i = 0; i < candidateIds.length; i++) {
      addPlatformIfValid(candidateIds[i], true);
    }

    // 第二輪：若不足 1 個，放寬 bestForStep 從規則清單補齊
    if (matched.length === 0) {
      for (var j = 0; j < candidateIds.length; j++) {
        addPlatformIfValid(candidateIds[j], false);
      }
    }

    // 第三輪：從全域平台補齊適合該步驟的平台
    if (matched.length === 0) {
      var allKeys = Object.keys(platformsMap);
      for (var k = 0; k < allKeys.length; k++) {
        addPlatformIfValid(allKeys[k], true);
        if (matched.length >= 2) break;
      }
    }

    // 第四輪：最終保底
    if (matched.length === 0) {
      var fallbackKey = stepType === "exam" ? "naer_exam" : "junyi";
      matched.push(platformsMap[fallbackKey] || FALLBACK_PLATFORMS[fallbackKey]);
    }

    // 排序：原生支援目前出版社的平台置頂
    matched.sort(function (a, b) {
      var supA = platformSupportsPublisher(a, pubObj.id, unit.stage, unit.subject) ? 1 : 0;
      var supB = platformSupportsPublisher(b, pubObj.id, unit.stage, unit.subject) ? 1 : 0;
      return supB - supA;
    });

    // 最多呈現前 3 個最精準平台，維持介面清爽
    return matched.slice(0, 3).map(function (p) {
      var supportsPub = platformSupportsPublisher(p, pubObj.id, unit.stage, unit.subject);
      return {
        platformId: p.id,
        name: p.name,
        shortName: p.shortName || p.name,
        cost: p.cost || "完全免費",
        loginHint: p.loginHint || "",
        features: Array.isArray(p.features) ? deepClone(p.features) : [],
        supportsSelectedPublisher: supportsPub,
        platformUrl: p.url || "https://www.junyiacademy.org/",
        directSearchUrl: buildDirectSearchUrl(p, profile, unit, pubObj, matchTier, stepType, subjectName),
        navigationGuide: buildNavigationGuide(p, profile, unit, pubObj, displayTitle, matchTier, stepType, subjectName),
        estimatedMinutes: stepMinutes
      };
    });
  }

  /**
   * 為單一單元組裝四步學習閉環 (learningLoop)
   */
  function buildLearningLoop(profile, unit, pubObj, displayTitle, matchTier, rule, subjectName) {
    var totalEst = clampNumber(unit.estimatedMinutes, 20, 90, profile.stage === "jh" ? 45 : 30);
    var videoMins = Math.max(10, Math.round((totalEst * 0.35) / 5) * 5);
    var practiceMins = Math.max(10, Math.round((totalEst * 0.35) / 5) * 5);
    var examMins = Math.max(15, Math.round((totalEst * 0.3) / 5) * 5);
    var reviewMins = profile.stage === "jh" ? 15 : 10;

    var primaryCandidates = matchTier === "tier1"
      ? (Array.isArray(rule.tier1Platforms) ? rule.tier1Platforms : [])
      : (Array.isArray(rule.tier2Platforms) ? rule.tier2Platforms : []);
    var examCandidates = Array.isArray(rule.tier3Platforms) && rule.tier3Platforms.length > 0
      ? rule.tier3Platforms
      : ["naer_exam", "pagamo"];

    var videoPlatforms = pickStepPlatforms(primaryCandidates, "video", profile, unit, pubObj, displayTitle, matchTier, subjectName, videoMins);
    var practicePlatforms = pickStepPlatforms(primaryCandidates, "practice", profile, unit, pubObj, displayTitle, matchTier, subjectName, practiceMins);
    var examPlatforms = pickStepPlatforms(examCandidates, "exam", profile, unit, pubObj, displayTitle, matchTier, subjectName, examMins);

    // 步驟四：錯題複習與觀念檢核（引用主要練習平台作為重練入口，搭配本系統錯題筆記本）
    var reviewBasePlatform = practicePlatforms[0] || videoPlatforms[0];
    var goalsChecklist = Array.isArray(unit.learningGoals) && unit.learningGoals.length > 0
      ? unit.learningGoals.join("；")
      : unit.coreTopic;
    var reviewPlatforms = [
      {
        platformId: "local_weak_notebook",
        name: "本系統錯題筆記本 ＆ 弱點重練",
        shortName: "錯題複習",
        cost: "內建免費",
        loginHint: "自動儲存於本機瀏覽器，支援 JSON 跨裝置同步",
        features: ["逐條檢核學習目標", "標記待加強單元自動排入下週計畫"],
        supportsSelectedPublisher: true,
        platformUrl: reviewBasePlatform ? reviewBasePlatform.platformUrl : "https://www.junyiacademy.org/",
        directSearchUrl: reviewBasePlatform ? reviewBasePlatform.directSearchUrl : buildDirectSearchUrl(FALLBACK_PLATFORMS.junyi, profile, unit, pubObj, matchTier, "practice", subjectName),
        navigationGuide: "對照本課學習目標（「" + goalsChecklist + "」），將不熟題型點擊「⭐ 標記待加強」並寫下錯因，系統將於下次產生週計畫時自動優先安排複習！",
        estimatedMinutes: reviewMins,
        isLocalReview: true
      }
    ];

    return [
      {
        stepNumber: 1,
        stepType: "video",
        stepLabel: "步驟 1：觀念影片建立",
        shortLabel: "觀念影片",
        badge: matchTier === "tier1" ? "🟢 版本對應影片" : "🟡 課綱概念影片",
        tier: matchTier,
        summary: matchTier === "tier1"
          ? "先花 " + videoMins + " 分鐘觀看對應" + pubObj.shortName + "章節的短片，釐清核心定義與例題。"
          : "先花 " + videoMins + " 分鐘依 108 課綱主題「" + unit.coreTopic + "」觀看觀念影片打穩基礎。",
        estimatedMinutes: videoMins,
        platforms: videoPlatforms
      },
      {
        stepNumber: 2,
        stepType: "practice",
        stepLabel: "步驟 2：分級互動練習",
        shortLabel: "互動練習",
        badge: matchTier === "tier1" ? "🟢 章節題組演練" : "🟡 概念題組演練",
        tier: matchTier,
        summary: "趁熱打鐵完成基礎到進階練習題，即時看詳解找出容易粗心或卡關的步驟。",
        estimatedMinutes: practiceMins,
        platforms: practicePlatforms
      },
      {
        stepNumber: 3,
        stepType: "exam",
        stepLabel: "步驟 3：段考真題實戰",
        shortLabel: "段考實戰",
        badge: "🔵 Tier 3 段考真題",
        tier: "tier3",
        summary: "透過學習方舟 StudyArk（原國教院題庫備份站）／Tcool 題庫網下載歷屆段考卷，或於 PaGamO 闖關驗收，熟悉真實出題節奏與陷阱題。",
        estimatedMinutes: examMins,
        platforms: examPlatforms
      },
      {
        stepNumber: 4,
        stepType: "review",
        stepLabel: "步驟 4：錯題整理與複習",
        shortLabel: "錯題複習",
        badge: "🟣 弱點閉環強化",
        tier: "review",
        summary: "把錯題原因記進錯題本並標記「待加強」，讓系統自動排進本週複習計畫徹底消滅弱點！",
        estimatedMinutes: reviewMins,
        platforms: reviewPlatforms
      }
    ];
  }

  /**
   * 執行三層智慧版本匹配引擎，將原始單元物件升級為 Enriched Unit
   */
  function enrichUnit(unit, profile) {
    var subjects = getSubjectsForProfile(profile);
    var subjMeta = null;
    for (var i = 0; i < subjects.length; i++) {
      if (subjects[i].id === unit.subject) {
        subjMeta = subjects[i];
        break;
      }
    }
    var subjectName = subjMeta ? subjMeta.name : unit.subject;
    var subjectIcon = subjMeta ? subjMeta.icon : "📘";

    var pubId = (profile.editions && profile.editions[unit.subject]) ? profile.editions[unit.subject] : "other";
    var pubObj = getPublisherInfo(pubId);
    var rule = getMatchingRule(unit.stage, unit.subject);
    var platformsMap = getPlatformsMap();

    // 判斷是否滿足 Tier 1（精準對應版本）
    var hasPublisherTitle = Boolean(unit.publisherTitles && unit.publisherTitles[pubId]);
    var tier1Ids = Array.isArray(rule.tier1Platforms) ? rule.tier1Platforms : [];
    var nativeSupportedNames = [];

    for (var j = 0; j < tier1Ids.length; j++) {
      var p = platformsMap[tier1Ids[j]];
      if (platformSupportsPublisher(p, pubId, unit.stage, unit.subject)) {
        nativeSupportedNames.push(p.shortName || p.name);
      }
    }
    // 國小英語若選 hess / joy，另外檢查 coolenglish 是否在所有平台中原生支援
    if (unit.stage === "es" && unit.subject === "english" && (pubId === "hess" || pubId === "joy")) {
      if (platformsMap.coolenglish && platformSupportsPublisher(platformsMap.coolenglish, pubId, unit.stage, unit.subject)) {
        if (nativeSupportedNames.indexOf(platformsMap.coolenglish.shortName || platformsMap.coolenglish.name) === -1) {
          nativeSupportedNames.push(platformsMap.coolenglish.shortName || platformsMap.coolenglish.name);
        }
      }
    }

    var isTier1EligiblePub = pubId !== "other" && pubId !== "caves";
    var isTier1 = isTier1EligiblePub && (hasPublisherTitle || nativeSupportedNames.length > 0);

    // 特殊防呆：若所選版本是三大版以外的特殊版（hess/joy）但非國小英語，強制走 Tier 2
    if ((pubId === "hess" || pubId === "joy") && !(unit.stage === "es" && unit.subject === "english")) {
      isTier1 = false;
    }

    var matchTier = isTier1 ? "tier1" : "tier2";
    var matchBadgeText = isTier1 ? "🟢 精準對應版本" : "🟡 108課綱概念跨版對照";
    var displayTitle;
    var matchReason;

    if (isTier1) {
      displayTitle = hasPublisherTitle
        ? unit.publisherTitles[pubId]
        : (unit.coreTopic + "（" + pubObj.shortName + "對照）");
      if (nativeSupportedNames.length > 0) {
        matchReason = "已精準對照「" + pubObj.name + "」進度，" + nativeSupportedNames.join("、") + " 原生支援此版本章節，可依序直接學習。";
      } else {
        matchReason = "已對應「" + pubObj.name + "」課本章節標題，搭配下方一鍵直搜即可快速銜接免費教學與練習題。";
      }
    } else {
      displayTitle = unit.coreTopic + "（108課綱跨版對照）";
      if (pubId === "other") {
        matchReason = "您目前選擇「" + pubObj.name + "」，系統已自動轉譯為 108 課綱核心主題「" + unit.coreTopic + "」與關鍵字，請核對課本目錄關鍵字進行跨版學習。";
      } else if (pubId === "caves") {
        matchReason = "主流免費平台尚無「" + pubObj.name + "」直接章節目錄，已自動轉譯為 108 課綱核心句型與主題關鍵字，請搭配下方替補攻略與站內直搜。";
      } else {
        matchReason = "此科所選「" + pubObj.name + "」在免費平台無直接對應目錄，系統已自動切換為 108 課綱核心概念對照模式，請核對關鍵字使用直搜連結。";
      }
    }

    var fallbackGuide = getFallbackStrategy(unit.stage, unit.subject);
    var learningLoop = buildLearningLoop(profile, unit, pubObj, displayTitle, matchTier, rule, subjectName);

    var profileWeakMap = (state && state.weakUnits && state.weakUnits[profile.id]) ? state.weakUnits[profile.id] : {};
    var weakRecord = profileWeakMap[unit.id] || null;
    var examInfo = getExamPeriodInfo(unit.stage, unit.examPeriod);

    var enriched = deepClone(unit);
    enriched.subjectName = subjectName;
    enriched.subjectIcon = subjectIcon;
    enriched.gradeLabel = getGradeLabel(unit.grade);
    enriched.semesterLabel = getSemesterLabel(unit.semester);
    enriched.examPeriodName = examInfo.name;
    enriched.examPeriodShortName = examInfo.shortName;
    enriched.selectedPublisher = {
      id: pubObj.id,
      name: pubObj.name,
      shortName: pubObj.shortName,
      group: pubObj.group,
      color: pubObj.color
    };
    enriched.displayTitle = displayTitle;
    enriched.matchTier = matchTier;
    enriched.matchBadgeText = matchBadgeText;
    enriched.matchReason = matchReason;
    enriched.editionTip = rule.editionTip || "";
    enriched.fallbackGuide = fallbackGuide;
    enriched.showFallbackByDefault = (matchTier === "tier2");
    enriched.learningLoop = learningLoop;
    enriched.isBookmarkedWeak = Boolean(weakRecord);
    enriched.weakNote = weakRecord ? (weakRecord.note || "") : "";

    return enriched;
  }

  // =========================================================================
  // 每週練習計畫排程器 ＆ 統計計算
  // =========================================================================

  function computePlanStats(plan) {
    var totalTasks = 0;
    var completedTasks = 0;
    var totalMinutes = 0;
    var completedMinutes = 0;

    if (plan && Array.isArray(plan.days)) {
      for (var i = 0; i < plan.days.length; i++) {
        var tasks = Array.isArray(plan.days[i].tasks) ? plan.days[i].tasks : [];
        for (var j = 0; j < tasks.length; j++) {
          var t = tasks[j];
          var mins = clampNumber(t.minutes, 5, 180, 15);
          totalTasks += 1;
          totalMinutes += mins;
          if (t.done) {
            completedTasks += 1;
            completedMinutes += mins;
          }
        }
      }
    }

    var completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    return {
      totalTasks: totalTasks,
      completedTasks: completedTasks,
      completionRate: completionRate,
      totalMinutes: totalMinutes,
      completedMinutes: completedMinutes
    };
  }

  function refreshPlanTodayFlags(plan) {
    if (!plan || !Array.isArray(plan.days)) return;
    var todayIdx = getTodayDayIndex();
    for (var i = 0; i < plan.days.length; i++) {
      plan.days[i].isToday = (plan.days[i].dayIndex === todayIdx);
    }
  }

  function createTaskFromEnrichedUnit(profileId, dayIndex, seq, enrichedUnit, stepType, customMinutes, flags) {
    var loop = Array.isArray(enrichedUnit.learningLoop) ? enrichedUnit.learningLoop : [];
    var step = null;
    for (var i = 0; i < loop.length; i++) {
      if (loop[i].stepType === stepType) {
        step = loop[i];
        break;
      }
    }
    if (!step) {
      step = loop[0] || {
        stepType: stepType || "practice",
        stepLabel: "步驟 2：分級互動練習",
        shortLabel: "互動練習",
        estimatedMinutes: 15,
        platforms: []
      };
    }

    var primaryPlatform = (Array.isArray(step.platforms) && step.platforms[0]) ? step.platforms[0] : {
      name: "均一教育平台",
      shortName: "均一",
      platformUrl: "https://www.junyiacademy.org/",
      directSearchUrl: "https://www.google.com/search?q=" + encodeURIComponent(enrichedUnit.coreTopic || ""),
      navigationGuide: "點擊連結進行單元練習"
    };

    var mins = customMinutes || step.estimatedMinutes || 15;
    var f = flags || {};

    return {
      id: "task-" + profileId + "-d" + dayIndex + "-" + seq + "-" + Date.now().toString(36).slice(-4),
      unitId: enrichedUnit.id,
      subject: enrichedUnit.subject,
      subjectName: enrichedUnit.subjectName,
      subjectIcon: enrichedUnit.subjectIcon,
      unitTitle: enrichedUnit.displayTitle,
      coreTopic: enrichedUnit.coreTopic,
      matchTier: enrichedUnit.matchTier,
      stepType: step.stepType,
      stepLabel: step.shortLabel,
      stepFullLabel: step.stepLabel,
      platformName: primaryPlatform.name,
      platformShortName: primaryPlatform.shortName || primaryPlatform.name,
      platformUrl: primaryPlatform.platformUrl,
      directSearchUrl: primaryPlatform.directSearchUrl,
      navigationGuide: primaryPlatform.navigationGuide,
      minutes: clampNumber(mins, 10, 90, 15),
      done: false,
      isWeakPriority: Boolean(f.isWeakPriority),
      isCustom: Boolean(f.isCustom)
    };
  }

  function buildWeeklyPlanForProfile(profile, options) {
    var opts = (options && typeof options === "object") ? options : {};
    var effectiveExam = getEffectiveExamPeriodInternal(profile);
    var examPeriod = opts.examPeriod || effectiveExam.examPeriod || profile.currentExamPeriod || "exam2";
    var weekdayMinutes = clampNumber(
      opts.weekdayMinutes !== undefined ? opts.weekdayMinutes : profile.weekdayMinutes,
      15,
      240,
      profile.stage === "jh" ? 45 : 30
    );
    var weekendMinutes = clampNumber(
      opts.weekendMinutes !== undefined ? opts.weekendMinutes : profile.weekendMinutes,
      20,
      300,
      profile.stage === "jh" ? 60 : 45
    );
    var prioritySubjects = Array.isArray(opts.prioritySubjects) && opts.prioritySubjects.length > 0
      ? opts.prioritySubjects
      : (Array.isArray(profile.prioritySubjects) ? profile.prioritySubjects : []);

    // 取得本段考區間（含客製化自訂範圍）之單元；若非自訂範圍且過少才補足整學期
    var hasCustomScope = isCustomExamScopeInternal(profile, examPeriod);
    var targetUnits = queryUnitsInternal(profile, { subject: "all", examPeriod: examPeriod, keyword: "" });
    if ((!hasCustomScope && targetUnits.length < 3) || targetUnits.length === 0) {
      var allSemesterUnits = queryUnitsInternal(profile, { subject: "all", examPeriod: "all", keyword: "" });
      var existingIds = {};
      for (var e = 0; e < targetUnits.length; e++) {
        existingIds[targetUnits[e].id] = true;
      }
      for (var a = 0; a < allSemesterUnits.length; a++) {
        if (!existingIds[allSemesterUnits[a].id]) {
          targetUnits.push(allSemesterUnits[a]);
        }
      }
    }

    // 收集已標記的待加強／錯題單元（最優先排入本週計畫！）
    var weakMap = (state && state.weakUnits && state.weakUnits[profile.id]) ? state.weakUnits[profile.id] : {};
    var weakUnitIds = Object.keys(weakMap);
    var weakEnrichedUnits = [];
    var weakIdSet = {};

    if (weakUnitIds.length > 0) {
      var cdUnits = (getCurriculumData().units && Array.isArray(getCurriculumData().units)) ? getCurriculumData().units : [];
      for (var w = 0; w < weakUnitIds.length; w++) {
        var wid = weakUnitIds[w];
        for (var u = 0; u < cdUnits.length; u++) {
          if (cdUnits[u].id === wid) {
            weakEnrichedUnits.push(enrichUnit(cdUnits[u], profile));
            weakIdSet[wid] = true;
            break;
          }
        }
      }
    }

    // 依優先科目權重排序一般單元，並讓不同科目交替出現（Round-Robin）
    var groupedBySubject = {};
    var subjectOrder = [];
    for (var s = 0; s < targetUnits.length; s++) {
      var item = targetUnits[s];
      if (!groupedBySubject[item.subject]) {
        groupedBySubject[item.subject] = [];
        subjectOrder.push(item.subject);
      }
      groupedBySubject[item.subject].push(item);
    }

    // 優先科目排前面
    subjectOrder.sort(function (a, b) {
      var ia = prioritySubjects.indexOf(a);
      var ib = prioritySubjects.indexOf(b);
      var wa = ia === -1 ? 99 : ia;
      var wb = ib === -1 ? 99 : ib;
      return wa - wb;
    });

    // 產生科目交替排序的候選佇列（優先科目會多獲得一次輪詢權重）
    var interleavedUnits = [];
    var subjectCursor = {};
    for (var sc = 0; sc < subjectOrder.length; sc++) {
      subjectCursor[subjectOrder[sc]] = 0;
    }

    var maxRounds = 4;
    for (var r = 0; r < maxRounds; r++) {
      for (var so = 0; so < subjectOrder.length; so++) {
        var sid = subjectOrder[so];
        var list = groupedBySubject[sid];
        if (!list || list.length === 0) continue;
        var isPriority = prioritySubjects.indexOf(sid) !== -1;
        // 非優先科目在後半輪次減少重複，讓優先科目多排入
        if (!isPriority && r >= 2 && subjectOrder.length >= 3) continue;
        var picked = list[subjectCursor[sid] % list.length];
        subjectCursor[sid] += 1;
        interleavedUnits.push(picked);
      }
    }

    // 建立 7 天骨架
    var todayIdx = getTodayDayIndex();
    var days = [];
    for (var d = 0; d < 7; d++) {
      var isWeekend = d >= 5;
      days.push({
        dayIndex: d,
        dayLabel: DAY_LABELS[d],
        isToday: d === todayIdx,
        isWeekend: isWeekend,
        targetMinutes: isWeekend ? weekendMinutes : weekdayMinutes,
        tasks: []
      });
    }

    var taskSeq = 1;
    var dayUsedMinutes = [0, 0, 0, 0, 0, 0, 0];

    function tryPushTask(dayIdx, unitObj, stepType, desiredMinutes, isWeakPriority) {
      var dayObj = days[dayIdx];
      var remaining = dayObj.targetMinutes - dayUsedMinutes[dayIdx];
      // 若該天已有任務且剩餘時間不足 10 分鐘則跳過
      if (dayObj.tasks.length > 0 && remaining < 10) {
        return false;
      }
      // 彈性調整單任務分鐘數以貼合當日上限
      var mins = desiredMinutes;
      if (dayObj.tasks.length === 0 && mins > dayObj.targetMinutes) {
        mins = Math.max(15, dayObj.targetMinutes);
      } else if (dayObj.tasks.length > 0 && mins > remaining) {
        mins = Math.max(10, Math.floor(remaining / 5) * 5);
      }
      if (mins < 10) mins = 10;

      var task = createTaskFromEnrichedUnit(profile.id, dayIdx, taskSeq++, unitObj, stepType, mins, {
        isWeakPriority: isWeakPriority,
        isCustom: false
      });
      dayObj.tasks.push(task);
      dayUsedMinutes[dayIdx] += task.minutes;
      return true;
    }

    // 階段 A：優先將「待加強／錯題單元」安排到週一～週五與週日複習時段
    for (var wi = 0; wi < weakEnrichedUnits.length; wi++) {
      var weakUnit = weakEnrichedUnits[wi];
      var targetDay = wi % 5; // 先排在平日週一～週五
      var weakStep = wi % 2 === 0 ? "review" : "practice";
      tryPushTask(targetDay, weakUnit, weakStep, profile.stage === "jh" ? 20 : 15, true);
      // 假日（週日）加排一次精熟檢核（若還有額度）
      if (wi < 2) {
        tryPushTask(6, weakUnit, "exam", 20, true);
      }
    }

    // 階段 B：填滿週一～週五（平日以「觀念影片」+「互動練習」為主）
    var unitIdx = 0;
    for (var wd = 0; wd < 5; wd++) {
      var guard = 0;
      while (interleavedUnits.length > 0 && dayUsedMinutes[wd] < days[wd].targetMinutes - 8 && days[wd].tasks.length < 3 && guard < 6) {
        guard += 1;
        var candidate = interleavedUnits[unitIdx % interleavedUnits.length];
        unitIdx += 1;

        // 避免同一天塞入重複單元+相同步驟
        var alreadyHasSameUnit = false;
        for (var check = 0; check < days[wd].tasks.length; check++) {
          if (days[wd].tasks[check].unitId === candidate.id) {
            alreadyHasSameUnit = true;
            break;
          }
        }
        var stepForWeekday;
        if (days[wd].tasks.length === 0) {
          stepForWeekday = (wd % 2 === 0) ? "video" : "practice";
        } else if (alreadyHasSameUnit) {
          stepForWeekday = days[wd].tasks[0].stepType === "video" ? "practice" : "review";
        } else {
          stepForWeekday = (days[wd].tasks.length % 2 === 1) ? "practice" : "video";
        }

        var slotMinutes = profile.stage === "jh" ? 20 : 15;
        if (!tryPushTask(wd, candidate, stepForWeekday, slotMinutes, Boolean(weakIdSet[candidate.id]))) {
          break;
        }
      }
    }

    // 階段 C：填滿週六～週日（假日以「段考真題實戰」+「錯題複習」+「重點科目深化」為主）
    var weekendStepCycle = ["exam", "practice", "review"];
    for (var we = 5; we <= 6; we++) {
      var weGuard = 0;
      while (interleavedUnits.length > 0 && dayUsedMinutes[we] < days[we].targetMinutes - 10 && days[we].tasks.length < 3 && weGuard < 6) {
        weGuard += 1;
        var weCandidate = interleavedUnits[unitIdx % interleavedUnits.length];
        unitIdx += 1;
        var weStep = weekendStepCycle[days[we].tasks.length % weekendStepCycle.length];
        var weMinutes = weStep === "exam" ? (profile.stage === "jh" ? 25 : 20) : (profile.stage === "jh" ? 20 : 15);
        if (!tryPushTask(we, weCandidate, weStep, weMinutes, Boolean(weakIdSet[weCandidate.id]))) {
          break;
        }
      }
    }

    var plan = {
      profileId: profile.id,
      examPeriod: examPeriod,
      generatedAt: new Date().toISOString(),
      options: {
        weekdayMinutes: weekdayMinutes,
        weekendMinutes: weekendMinutes,
        prioritySubjects: deepClone(prioritySubjects)
      },
      days: days
    };
    plan.stats = computePlanStats(plan);
    return plan;
  }

  // =========================================================================
  // 內部查詢實作
  // =========================================================================

  function queryUnitsInternal(profile, filters) {
    var f = (filters && typeof filters === "object") ? filters : {};
    var subjectFilter = f.subject || "all";
    var examFilter = f.examPeriod || "all";
    var subSubjectFilter = f.subSubject || "all";
    var keyword = typeof f.keyword === "string" ? f.keyword.trim().toLowerCase() : "";

    var cd = getCurriculumData();
    var allUnits = (cd && Array.isArray(cd.units)) ? cd.units : [];

    // 判斷是否啟用該段考之客製化自訂範圍
    var useCustomScope = (examFilter !== "all") && isCustomExamScopeInternal(profile, examFilter);
    var customUnitIdSet = null;
    if (useCustomScope) {
      var effIds = getEffectiveUnitIdsInternal(profile, examFilter);
      customUnitIdSet = {};
      for (var ci = 0; ci < effIds.length; ci++) {
        customUnitIdSet[effIds[ci]] = true;
      }
    }

    // 當 examFilter === "all" 時，也標註各單元是否位於目前有效段考的自訂範圍內
    var activeCustomIdSet = null;
    if (examFilter === "all") {
      var activeEffPeriod = getEffectiveExamPeriodInternal(profile).examPeriod;
      if (isCustomExamScopeInternal(profile, activeEffPeriod)) {
        var activeEffIds = getEffectiveUnitIdsInternal(profile, activeEffPeriod);
        activeCustomIdSet = {};
        for (var ai = 0; ai < activeEffIds.length; ai++) {
          activeCustomIdSet[activeEffIds[ai]] = true;
        }
      }
    }

    var filtered = [];
    for (var i = 0; i < allUnits.length; i++) {
      var u = allUnits[i];
      if (!u) continue;
      if (u.stage !== profile.stage) continue;
      if (Number(u.grade) !== Number(profile.grade)) continue;
      if (Number(u.semester) !== Number(profile.semester)) continue;
      if (subjectFilter !== "all" && u.subject !== subjectFilter) continue;
      if (examFilter !== "all") {
        if (useCustomScope) {
          if (!customUnitIdSet[u.id]) continue;
        } else if (u.examPeriod !== examFilter) {
          continue;
        }
      }
      if (subSubjectFilter !== "all" && u.subSubject !== subSubjectFilter) continue;

      if (keyword) {
        var haystackParts = [
          u.coreTopic || "",
          u.coreConceptCode || "",
          u.publisherNotes || "",
          u.subSubject || ""
        ];
        if (Array.isArray(u.keywords)) {
          haystackParts.push(u.keywords.join(" "));
        }
        if (Array.isArray(u.learningGoals)) {
          haystackParts.push(u.learningGoals.join(" "));
        }
        if (u.publisherTitles && typeof u.publisherTitles === "object") {
          for (var pk in u.publisherTitles) {
            if (Object.prototype.hasOwnProperty.call(u.publisherTitles, pk)) {
              haystackParts.push(u.publisherTitles[pk]);
            }
          }
        }
        var haystack = haystackParts.join(" ").toLowerCase();
        if (haystack.indexOf(keyword) === -1) {
          continue;
        }
      }

      filtered.push(u);
    }

    // 排序：依適用科目順序 -> 段考區間 -> unitOrder
    var subjects = getRawSubjectsForStageGrade(profile.stage, profile.grade);
    var subjectRank = {};
    for (var s = 0; s < subjects.length; s++) {
      subjectRank[subjects[s].id] = s;
    }
    var examRank = { exam1: 1, exam2: 2, exam3: 3 };

    filtered.sort(function (a, b) {
      var sa = subjectRank[a.subject] !== undefined ? subjectRank[a.subject] : 99;
      var sb = subjectRank[b.subject] !== undefined ? subjectRank[b.subject] : 99;
      if (sa !== sb) return sa - sb;
      var ea = examRank[a.examPeriod] || 9;
      var eb = examRank[b.examPeriod] || 9;
      if (ea !== eb) return ea - eb;
      return (Number(a.unitOrder) || 0) - (Number(b.unitOrder) || 0);
    });

    return filtered.map(function (u) {
      var item = enrichUnit(u, profile);
      if (examFilter !== "all") {
        item.inCustomScope = Boolean(useCustomScope);
      } else {
        item.inCustomScope = Boolean(activeCustomIdSet && activeCustomIdSet[u.id]);
      }
      return item;
    });
  }

  // =========================================================================
  // 狀態載入與修復
  // =========================================================================

  function buildFreshDefaultState() {
    var defaultProfiles = createDefaultProfiles();
    var normalizedProfiles = [
      normalizeProfile(defaultProfiles[0], defaultProfiles[0]),
      normalizeProfile(defaultProfiles[1], defaultProfiles[1])
    ];

    state = {
      schemaVersion: SCHEMA_VERSION,
      activeProfileId: normalizedProfiles[0].id,
      profiles: normalizedProfiles,
      weeklyPlans: {},
      weakUnits: {
        "sister-jh": {},
        "sister-es": {}
      }
    };

    // 初次初始化即自動為姊妹兩人各產生一份本週練習計畫
    for (var i = 0; i < state.profiles.length; i++) {
      var p = state.profiles[i];
      state.weeklyPlans[p.id] = buildWeeklyPlanForProfile(p);
    }

    saveState();
    return state;
  }

  function hydrateState(parsed) {
    var defaults = createDefaultProfiles();
    var defaultById = {
      "sister-jh": defaults[0],
      "sister-es": defaults[1]
    };

    var rawProfiles = (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0)
      ? parsed.profiles
      : defaults;

    // 確保雙人檔案都存在且不互相覆蓋
    var mergedProfiles = [];
    var seenIds = {};
    for (var i = 0; i < rawProfiles.length; i++) {
      var rp = rawProfiles[i];
      if (!rp || typeof rp !== "object" || !rp.id || seenIds[rp.id]) continue;
      seenIds[rp.id] = true;
      mergedProfiles.push(normalizeProfile(rp, defaultById[rp.id] || defaults[0]));
    }

    // 若缺少 sister-jh 或 sister-es 則自動補齊
    for (var d = 0; d < defaults.length; d++) {
      if (!seenIds[defaults[d].id]) {
        mergedProfiles.push(normalizeProfile(defaults[d], defaults[d]));
      }
    }

    var activeId = (parsed && typeof parsed.activeProfileId === "string" && mergedProfiles.some(function (p) { return p.id === parsed.activeProfileId; }))
      ? parsed.activeProfileId
      : mergedProfiles[0].id;

    var weakUnits = (parsed && parsed.weakUnits && typeof parsed.weakUnits === "object")
      ? deepClone(parsed.weakUnits)
      : {};
    var weeklyPlans = (parsed && parsed.weeklyPlans && typeof parsed.weeklyPlans === "object")
      ? deepClone(parsed.weeklyPlans)
      : {};

    state = {
      schemaVersion: SCHEMA_VERSION,
      activeProfileId: activeId,
      profiles: mergedProfiles,
      weeklyPlans: weeklyPlans,
      weakUnits: weakUnits
    };

    for (var k = 0; k < state.profiles.length; k++) {
      var prof = state.profiles[k];
      if (!state.weakUnits[prof.id] || typeof state.weakUnits[prof.id] !== "object") {
        state.weakUnits[prof.id] = {};
      }
      var existingPlan = state.weeklyPlans[prof.id];
      if (!existingPlan || !Array.isArray(existingPlan.days) || existingPlan.days.length !== 7) {
        state.weeklyPlans[prof.id] = buildWeeklyPlanForProfile(prof);
      } else {
        refreshPlanTodayFlags(existingPlan);
        existingPlan.stats = computePlanStats(existingPlan);
      }
    }

    saveState();
    return state;
  }

  // =========================================================================
  // 公開 API 實作 (window.StudyPlanner)
  // =========================================================================

  /**
   * 1. 初始化狀態：讀取 localStorage（k12_study_navigator_v1），無資料則建立高雄雙人預設與週計畫
   */
  function init() {
    var raw = storageGet(STORAGE_KEY);
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && Array.isArray(parsed.profiles)) {
          hydrateState(parsed);
          return {
            activeProfile: getActiveProfile(),
            profiles: getProfiles()
          };
        }
      } catch (e) {
        // JSON 損壞時自動重建預設資料，避免系統中斷
      }
    }

    buildFreshDefaultState();
    return {
      activeProfile: getActiveProfile(),
      profiles: getProfiles()
    };
  }

  /**
   * 2. 取得雙人 Profile 陣列 [profileJh, profileEs]
   */
  function getProfiles() {
    ensureInitialized();
    return deepClone(state.profiles);
  }

  /**
   * 3. 取得目前選中之妹妹或姊姊 Profile
   */
  function getActiveProfile() {
    ensureInitialized();
    var found = findProfileByIdInternal(state.activeProfileId) || state.profiles[0];
    return deepClone(found);
  }

  /**
   * 4. 切換目前身分並儲存
   */
  function setActiveProfile(profileId) {
    ensureInitialized();
    var target = findProfileByIdInternal(profileId);
    if (!target) {
      return getActiveProfile();
    }
    state.activeProfileId = target.id;
    saveState();
    return deepClone(target);
  }

  /**
   * 5. 更新指定 Profile（暱稱、縣市、學校、學制、年級、學期、段考區間、版本、分鐘數等）
   *    學制或年級變更時，自動補齊對應科目的預設版本並清理無效殘留狀態
   */
  function updateProfile(profileId, patch) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var index = -1;
    for (var i = 0; i < state.profiles.length; i++) {
      if (state.profiles[i].id === id) {
        index = i;
        break;
      }
    }
    if (index === -1) return null;

    var current = deepClone(state.profiles[index]);
    var p = (patch && typeof patch === "object") ? deepClone(patch) : {};

    // 若使用者只改 grade 沒改 stage，自動同步推導 stage
    if (p.grade !== undefined && p.stage === undefined) {
      var nextGrade = clampNumber(p.grade, 1, 9, current.grade);
      p.grade = nextGrade;
      p.stage = nextGrade >= 7 ? "jh" : "es";
    } else if (p.stage !== undefined && p.grade === undefined) {
      // 若使用者只改 stage 沒改 grade，確保 grade 落在新學制合法範圍
      if (p.stage === "es" && current.grade > 6) {
        p.grade = 5;
      } else if (p.stage === "jh" && current.grade < 7) {
        p.grade = 7;
      }
    }

    // 合併 editions（保留未修改科目的原設定，再交由 normalizeProfile 補齊或清理）
    var mergedEditions = deepClone(current.editions || {});
    if (p.editions && typeof p.editions === "object") {
      for (var subjKey in p.editions) {
        if (Object.prototype.hasOwnProperty.call(p.editions, subjKey)) {
          mergedEditions[subjKey] = p.editions[subjKey];
        }
      }
    }

    // 合併 examDates（保留未傳入之段考日；若傳空字串則清除該日）
    var mergedExamDates = deepClone(current.examDates || { exam1: "", exam2: "", exam3: "" });
    if (p.examDates && typeof p.examDates === "object") {
      for (var dk in p.examDates) {
        if (Object.prototype.hasOwnProperty.call(p.examDates, dk)) {
          mergedExamDates[dk] = p.examDates[dk];
        }
      }
    }

    // 合併 customExamScopes（若傳入 null/undefined 則刪除該 scopeKey，否則更新陣列）
    var mergedCustomScopes = deepClone(current.customExamScopes || {});
    if (p.customExamScopes && typeof p.customExamScopes === "object" && !Array.isArray(p.customExamScopes)) {
      for (var sk in p.customExamScopes) {
        if (!Object.prototype.hasOwnProperty.call(p.customExamScopes, sk)) continue;
        if (p.customExamScopes[sk] === null || p.customExamScopes[sk] === undefined) {
          delete mergedCustomScopes[sk];
        } else if (Array.isArray(p.customExamScopes[sk])) {
          mergedCustomScopes[sk] = deepClone(p.customExamScopes[sk]);
        }
      }
    }

    var merged = Object.assign({}, current, p, {
      id: current.id, // id 鎖定不可被外部意外覆寫
      editions: mergedEditions,
      examDates: mergedExamDates,
      customExamScopes: mergedCustomScopes
    });

    var updated = normalizeProfile(merged, current);
    state.profiles[index] = updated;
    saveState();
    return deepClone(updated);
  }

  /**
   * 5b. 依「手動鎖定 / 自訂段考日期自動換段 / 台灣學期行事曆」推算有效段考階段與倒數天數
   */
  function getEffectiveExamPeriod(profileOrId, dateObj) {
    ensureInitialized();
    var profile = findProfileInternal(profileOrId);
    return getEffectiveExamPeriodInternal(profile, dateObj);
  }

  /**
   * 5c. 取得自訂考試範圍索引鍵（格式：grade-semester-examPeriod）
   */
  function getScopeKey(profileOrId, examPeriod) {
    ensureInitialized();
    var profile = findProfileInternal(profileOrId);
    return getScopeKeyInternal(profile, examPeriod);
  }

  /**
   * 5d. 查詢指定段考階段是否已啟用自訂單元範圍
   */
  function isCustomExamScope(profileOrId, examPeriod) {
    ensureInitialized();
    var profile = findProfileInternal(profileOrId);
    return isCustomExamScopeInternal(profile, examPeriod);
  }

  /**
   * 5e. 取得指定段考階段之有效單元 ID 清單（若已客製化回傳自訂單元，否則回傳課綱預設單元）
   */
  function getEffectiveUnitIds(profileOrId, examPeriod) {
    ensureInitialized();
    var profile = findProfileInternal(profileOrId);
    return getEffectiveUnitIdsInternal(profile, examPeriod);
  }

  /**
   * 5f. 儲存指定段考階段之客製化單元清單並持久化
   */
  function setCustomExamScope(profileId, examPeriod, unitIdsArray) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id);
    if (!profile) {
      return { ok: false, error: "找不到指定學生檔案" };
    }

    var targetPeriod = (examPeriod && examPeriod !== "all")
      ? examPeriod
      : getEffectiveExamPeriodInternal(profile).examPeriod;
    var validPeriods = profile.stage === "es" ? ["exam1", "exam2"] : ["exam1", "exam2", "exam3"];
    if (validPeriods.indexOf(targetPeriod) === -1) {
      targetPeriod = validPeriods[validPeriods.length - 1];
    }

    var scopeKey = String(profile.grade) + "-" + String(profile.semester) + "-" + targetPeriod;
    var semUnits = getSemesterCurriculumUnits(profile);
    var validIdSet = {};
    for (var i = 0; i < semUnits.length; i++) {
      validIdSet[semUnits[i].id] = true;
    }

    var cleanIds = [];
    var seen = {};
    if (Array.isArray(unitIdsArray)) {
      for (var j = 0; j < unitIdsArray.length; j++) {
        var uid = typeof unitIdsArray[j] === "string" ? unitIdsArray[j].trim() : "";
        if (uid && validIdSet[uid] && !seen[uid]) {
          seen[uid] = true;
          cleanIds.push(uid);
        }
      }
    }

    if (!profile.customExamScopes || typeof profile.customExamScopes !== "object") {
      profile.customExamScopes = {};
    }
    profile.customExamScopes[scopeKey] = cleanIds;
    saveState();

    return {
      ok: true,
      scopeKey: scopeKey,
      examPeriod: targetPeriod,
      unitIds: deepClone(cleanIds),
      isCustom: true,
      profile: deepClone(profile)
    };
  }

  /**
   * 5g. 重置指定段考階段為課綱預設範圍並持久化
   */
  function resetCustomExamScope(profileId, examPeriod) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id);
    if (!profile) {
      return { ok: false, error: "找不到指定學生檔案" };
    }

    var targetPeriod = (examPeriod && examPeriod !== "all")
      ? examPeriod
      : getEffectiveExamPeriodInternal(profile).examPeriod;
    var scopeKey = String(profile.grade) + "-" + String(profile.semester) + "-" + targetPeriod;

    if (profile.customExamScopes && Object.prototype.hasOwnProperty.call(profile.customExamScopes, scopeKey)) {
      delete profile.customExamScopes[scopeKey];
    }
    saveState();

    return {
      ok: true,
      scopeKey: scopeKey,
      examPeriod: targetPeriod,
      unitIds: getEffectiveUnitIdsInternal(profile, targetPeriod),
      isCustom: false,
      profile: deepClone(profile)
    };
  }

  /**
   * 5h. 快速切換段考階段或切回自動偵測（供開考中心膠囊按鈕一鍵呼叫）
   */
  function setProfileExamPeriodQuick(profileId, examPeriod, mode) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id);
    if (!profile) {
      return { ok: false, error: "找不到指定學生檔案" };
    }

    var validPeriods = profile.stage === "es" ? ["exam1", "exam2"] : ["exam1", "exam2", "exam3"];
    if (mode === "auto") {
      profile.examMode = "auto";
      var autoInfo = getEffectiveExamPeriodInternal(profile);
      profile.currentExamPeriod = autoInfo.examPeriod;
      saveState();
      return {
        ok: true,
        profile: deepClone(profile),
        effectiveExam: autoInfo
      };
    }

    var nextPeriod = examPeriod || profile.currentExamPeriod || validPeriods[validPeriods.length - 1];
    if (validPeriods.indexOf(nextPeriod) === -1) {
      nextPeriod = validPeriods[validPeriods.length - 1];
    }
    profile.examMode = "manual";
    profile.currentExamPeriod = nextPeriod;
    saveState();

    return {
      ok: true,
      profile: deepClone(profile),
      effectiveExam: getEffectiveExamPeriodInternal(profile)
    };
  }

  /**
   * 6. 套用內建學校預設（如高雄市立左營國中、高雄市左營區勝利國小）
   */
  function applySchoolPreset(profileId, presetId) {
    ensureInitialized();
    var presets = getSchoolPresetsList();
    var preset = null;
    for (var i = 0; i < presets.length; i++) {
      if (presets[i].id === presetId) {
        preset = presets[i];
        break;
      }
    }
    if (!preset) {
      return null;
    }

    var targetId = profileId || state.activeProfileId;
    var existing = findProfileByIdInternal(targetId);
    if (!existing) {
      return null;
    }

    var nextExamPeriod = existing.currentExamPeriod || "exam2";
    if (preset.stage === "es" && nextExamPeriod === "exam3") {
      nextExamPeriod = "exam2";
    }

    return updateProfile(targetId, {
      schoolName: preset.name,
      county: preset.county || "高雄市",
      district: preset.district || "",
      stage: preset.stage,
      grade: preset.defaultGrade,
      semester: preset.defaultSemester || 1,
      currentExamPeriod: nextExamPeriod,
      editions: deepClone(preset.editions || {}),
      presetId: preset.id
    });
  }

  /**
   * 7. 依據學制與年級回傳適用科目陣列，附帶目前選定之出版社與可選出版社清單
   */
  function getSubjectsForProfile(profileOrId) {
    var profile = findProfileInternal(profileOrId);
    var rawSubjects = getRawSubjectsForStageGrade(profile.stage, profile.grade);
    var editions = profile.editions || {};

    return rawSubjects.map(function (subj) {
      var allowedIds = Array.isArray(subj.publishers) ? subj.publishers : ["kangxuan", "hanlin", "nani", "other"];
      var selectedId = editions[subj.id];
      if (!selectedId || allowedIds.indexOf(selectedId) === -1) {
        selectedId = allowedIds[0] || "other";
      }
      var selectedPub = getPublisherInfo(selectedId);
      var availablePubs = allowedIds.map(function (pid) {
        return getPublisherInfo(pid);
      });

      var item = deepClone(subj);
      item.selectedPublisherId = selectedId;
      item.selectedPublisher = selectedPub;
      item.availablePublishers = availablePubs;
      return item;
    });
  }

  /**
   * 8. 查詢並回傳經「三層版本匹配引擎」與「四步學習閉環」加值後的單元陣列
   */
  function queryUnits(profileOrId, filters) {
    ensureInitialized();
    var profile = findProfileInternal(profileOrId);
    return queryUnitsInternal(profile, filters);
  }

  /**
   * 9. 自動產生本週週一～週日結構化練習計畫並存入狀態
   */
  function generateWeeklyPlan(profileId, options) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];
    var opts = (options && typeof options === "object") ? options : {};

    // 若使用者有更新平日／假日時間或優先科目，同步反映在 profile 上方便下次記憶
    var profilePatch = {};
    var shouldPatch = false;
    if (opts.weekdayMinutes !== undefined) {
      profilePatch.weekdayMinutes = clampNumber(opts.weekdayMinutes, 10, 240, profile.weekdayMinutes);
      shouldPatch = true;
    }
    if (opts.weekendMinutes !== undefined) {
      profilePatch.weekendMinutes = clampNumber(opts.weekendMinutes, 15, 300, profile.weekendMinutes);
      shouldPatch = true;
    }
    if (Array.isArray(opts.prioritySubjects) && opts.prioritySubjects.length > 0) {
      profilePatch.prioritySubjects = deepClone(opts.prioritySubjects);
      shouldPatch = true;
    }
    if (shouldPatch) {
      updateProfile(profile.id, profilePatch);
      profile = findProfileByIdInternal(profile.id);
    }

    var plan = buildWeeklyPlanForProfile(profile, opts);
    state.weeklyPlans[profile.id] = plan;
    saveState();
    return deepClone(plan);
  }

  /**
   * 10. 取得指定學生之本週計畫物件（若尚未建立則自動生成）
   */
  function getWeeklyPlan(profileId) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];

    if (!state.weeklyPlans[profile.id] || !Array.isArray(state.weeklyPlans[profile.id].days) || state.weeklyPlans[profile.id].days.length !== 7) {
      state.weeklyPlans[profile.id] = buildWeeklyPlanForProfile(profile);
      saveState();
    }

    var plan = state.weeklyPlans[profile.id];
    refreshPlanTodayFlags(plan);
    plan.stats = computePlanStats(plan);
    return deepClone(plan);
  }

  /**
   * 11. 從單元卡片一鍵加入任意單元至本週指定星期（dayIndex: 0=週一 .. 6=週日）
   */
  function addCustomTaskToPlan(profileId, dayIndex, unitId, stepType) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];
    var targetDay = clampNumber(dayIndex, 0, 6, getTodayDayIndex());
    var targetStep = stepType || "practice";

    // 查找對應單元
    var cd = getCurriculumData();
    var allUnits = (cd && Array.isArray(cd.units)) ? cd.units : [];
    var rawUnit = null;
    for (var i = 0; i < allUnits.length; i++) {
      if (allUnits[i] && allUnits[i].id === unitId) {
        rawUnit = allUnits[i];
        break;
      }
    }
    if (!rawUnit) {
      return { ok: false, error: "找不到指定的學習單元（ID：" + unitId + "）" };
    }

    var enriched = enrichUnit(rawUnit, profile);
    if (!state.weeklyPlans[profile.id] || !Array.isArray(state.weeklyPlans[profile.id].days)) {
      state.weeklyPlans[profile.id] = buildWeeklyPlanForProfile(profile);
    }

    var plan = state.weeklyPlans[profile.id];
    var dayObj = plan.days[targetDay];
    var seq = dayObj.tasks.length + 1;
    var task = createTaskFromEnrichedUnit(profile.id, targetDay, seq, enriched, targetStep, null, {
      isWeakPriority: enriched.isBookmarkedWeak,
      isCustom: true
    });

    dayObj.tasks.push(task);
    refreshPlanTodayFlags(plan);
    plan.stats = computePlanStats(plan);
    saveState();

    return {
      ok: true,
      task: deepClone(task),
      dayLabel: dayObj.dayLabel,
      stats: deepClone(plan.stats),
      plan: deepClone(plan)
    };
  }

  /**
   * 11b. 智慧排入弱點單元至「今日（若有空檔）或本週負荷最低日」之練習計畫（供分析儀表板一鍵呼叫）
   */
  function addUnitToWeeklyPlanSmart(profileId, unitId, stepType) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];

    if (!state.weeklyPlans[profile.id] || !Array.isArray(state.weeklyPlans[profile.id].days) || state.weeklyPlans[profile.id].days.length !== 7) {
      state.weeklyPlans[profile.id] = buildWeeklyPlanForProfile(profile);
    }

    var plan = state.weeklyPlans[profile.id];
    var todayIdx = getTodayDayIndex();

    function getDayLoad(dayObj) {
      var tasks = Array.isArray(dayObj.tasks) ? dayObj.tasks : [];
      var used = 0;
      var hasSameUnit = false;
      for (var t = 0; t < tasks.length; t++) {
        used += clampNumber(tasks[t].minutes, 5, 180, 15);
        if (tasks[t].unitId === unitId) {
          hasSameUnit = true;
        }
      }
      return {
        usedMinutes: used,
        taskCount: tasks.length,
        hasSameUnit: hasSameUnit,
        remainingMinutes: (dayObj.targetMinutes || 30) - used
      };
    }

    var todayLoad = getDayLoad(plan.days[todayIdx]);
    var bestDayIdx = todayIdx;

    // 若今日尚未排入該單元且仍有時間餘裕（未達當日目標且任務數 < 3），優先排入今日
    if (!todayLoad.hasSameUnit && todayLoad.remainingMinutes >= 10 && todayLoad.taskCount < 3) {
      bestDayIdx = todayIdx;
    } else {
      // 否則在 7 天中挑選負荷最低（優先排除已含同單元之日期，依已用分鐘數、任務數、距今日天數排序）
      var candidates = [];
      for (var offset = 0; offset < 7; offset++) {
        var idx = (todayIdx + offset) % 7;
        var load = getDayLoad(plan.days[idx]);
        candidates.push({
          dayIndex: idx,
          offset: offset,
          hasSameUnit: load.hasSameUnit ? 1 : 0,
          usedMinutes: load.usedMinutes,
          taskCount: load.taskCount
        });
      }
      candidates.sort(function (a, b) {
        if (a.hasSameUnit !== b.hasSameUnit) return a.hasSameUnit - b.hasSameUnit;
        if (a.usedMinutes !== b.usedMinutes) return a.usedMinutes - b.usedMinutes;
        if (a.taskCount !== b.taskCount) return a.taskCount - b.taskCount;
        return a.offset - b.offset;
      });
      bestDayIdx = candidates[0].dayIndex;
    }

    var res = addCustomTaskToPlan(profile.id, bestDayIdx, unitId, stepType || "review");
    if (!res || !res.ok) {
      return res;
    }

    // 標記為弱點強化優先任務並存檔
    var dayTasks = state.weeklyPlans[profile.id].days[bestDayIdx].tasks;
    if (dayTasks.length > 0) {
      dayTasks[dayTasks.length - 1].isWeakPriority = true;
      res.task.isWeakPriority = true;
      saveState();
      res.plan = deepClone(state.weeklyPlans[profile.id]);
    }
    res.dayIndex = bestDayIdx;
    return res;
  }

  /**
   * 輔助功能：從本週計畫移除單一任務（供 UI 彈性管理）
   */
  function removeTaskFromPlan(profileId, taskId) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var plan = state.weeklyPlans[id];
    if (!plan || !Array.isArray(plan.days)) {
      return { ok: false, error: "找不到本週計畫" };
    }
    var removed = false;
    for (var d = 0; d < plan.days.length; d++) {
      var tasks = plan.days[d].tasks;
      for (var t = 0; t < tasks.length; t++) {
        if (tasks[t].id === taskId) {
          tasks.splice(t, 1);
          removed = true;
          break;
        }
      }
      if (removed) break;
    }
    if (!removed) {
      return { ok: false, error: "找不到指定任務" };
    }
    plan.stats = computePlanStats(plan);
    saveState();
    return {
      ok: true,
      stats: deepClone(plan.stats),
      plan: deepClone(plan)
    };
  }

  /**
   * 12. 勾選／取消勾選任務完成狀態，並回傳統計與分齡暖心鼓勵語
   */
  function toggleTaskDone(profileId, taskId) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];
    var plan = state.weeklyPlans[profile.id];
    if (!plan || !Array.isArray(plan.days)) {
      return { ok: false, error: "尚未建立本週練習計畫" };
    }

    var targetTask = null;
    for (var d = 0; d < plan.days.length; d++) {
      var tasks = plan.days[d].tasks;
      for (var t = 0; t < tasks.length; t++) {
        if (tasks[t].id === taskId) {
          targetTask = tasks[t];
          break;
        }
      }
      if (targetTask) break;
    }

    if (!targetTask) {
      return { ok: false, error: "找不到指定的任務（ID：" + taskId + "）" };
    }

    targetTask.done = !targetTask.done;
    targetTask.completedAt = targetTask.done ? new Date().toISOString() : null;

    refreshPlanTodayFlags(plan);
    plan.stats = computePlanStats(plan);
    saveState();

    // 挑選分齡暖心鼓勵語
    var pool = ENCOURAGEMENTS[profile.stage === "es" ? "es" : "jh"];
    var encouragement;
    if (!targetTask.done) {
      encouragement = pool.unchecked;
    } else if (plan.stats.completionRate >= 100 && plan.stats.totalTasks > 0) {
      encouragement = pool.allDone[plan.stats.completedTasks % pool.allDone.length];
    } else if (plan.stats.completionRate >= 50) {
      encouragement = pool.halfway[plan.stats.completedTasks % pool.halfway.length];
    } else {
      encouragement = pool.normal[plan.stats.completedTasks % pool.normal.length];
    }

    return {
      ok: true,
      task: deepClone(targetTask),
      done: targetTask.done,
      stats: deepClone(plan.stats),
      encouragement: encouragement,
      plan: deepClone(plan)
    };
  }

  /**
   * 13. 標記／取消標記「待加強／錯題單元」
   */
  function toggleWeakUnit(profileId, unitId, note) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    if (!state.weakUnits[id] || typeof state.weakUnits[id] !== "object") {
      state.weakUnits[id] = {};
    }
    var map = state.weakUnits[id];

    if (map[unitId]) {
      delete map[unitId];
      saveState();
      return {
        ok: true,
        isWeak: false,
        item: null,
        totalWeak: Object.keys(map).length
      };
    }

    var now = new Date().toISOString();
    map[unitId] = {
      unitId: unitId,
      note: typeof note === "string" ? note : "",
      markedAt: now,
      updatedAt: now
    };
    saveState();
    return {
      ok: true,
      isWeak: true,
      item: deepClone(map[unitId]),
      totalWeak: Object.keys(map).length
    };
  }

  /**
   * 14. 更新指定待加強單元的錯題筆記（若尚未標記則自動加入標記）
   */
  function updateWeakNote(profileId, unitId, note) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    if (!state.weakUnits[id] || typeof state.weakUnits[id] !== "object") {
      state.weakUnits[id] = {};
    }
    var map = state.weakUnits[id];
    var now = new Date().toISOString();
    var text = typeof note === "string" ? note : "";

    if (!map[unitId]) {
      map[unitId] = {
        unitId: unitId,
        note: text,
        markedAt: now,
        updatedAt: now
      };
    } else {
      map[unitId].note = text;
      map[unitId].updatedAt = now;
    }

    saveState();
    return {
      ok: true,
      item: deepClone(map[unitId]),
      totalWeak: Object.keys(map).length
    };
  }

  /**
   * 15. 取得指定學生之所有待加強／錯題單元（附完整三層匹配與學習閉環資訊）
   */
  function getWeakUnits(profileId) {
    ensureInitialized();
    var id = profileId || state.activeProfileId;
    var profile = findProfileByIdInternal(id) || state.profiles[0];
    var map = (state.weakUnits && state.weakUnits[profile.id]) ? state.weakUnits[profile.id] : {};
    var cd = getCurriculumData();
    var allUnits = (cd && Array.isArray(cd.units)) ? cd.units : [];

    var unitLookup = {};
    for (var i = 0; i < allUnits.length; i++) {
      if (allUnits[i] && allUnits[i].id) {
        unitLookup[allUnits[i].id] = allUnits[i];
      }
    }

    var results = [];
    for (var unitId in map) {
      if (!Object.prototype.hasOwnProperty.call(map, unitId)) continue;
      var rec = map[unitId];
      var raw = unitLookup[unitId];
      if (raw) {
        var enriched = enrichUnit(raw, profile);
        results.push({
          unitId: unitId,
          note: rec.note || "",
          markedAt: rec.markedAt || "",
          updatedAt: rec.updatedAt || "",
          unit: enriched
        });
      } else {
        results.push({
          unitId: unitId,
          note: rec.note || "",
          markedAt: rec.markedAt || "",
          updatedAt: rec.updatedAt || "",
          unit: null
        });
      }
    }

    results.sort(function (a, b) {
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    });
    return results;
  }

  /**
   * 16. 匯出完整學習資料為 JSON 字串（供電腦 ⇄ iPad ⇄ 手機備份同步；若 QuizEngine 存在則一併納入 quizDb）
   */
  function exportDataJSON() {
    ensureInitialized();
    var payload = {
      app: "k12-study-navigator",
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      data: deepClone(state)
    };
    if (root && root.QuizEngine && typeof root.QuizEngine.exportState === "function") {
      try {
        payload.quizDb = root.QuizEngine.exportState();
      } catch (e) {
        // 忽略題庫匯出例外，維持主計畫匯出正常
      }
    }
    return JSON.stringify(payload, null, 2);
  }

  /**
   * 17. 從 JSON 字串安全匯入學習資料（嚴格驗證，錯誤絕不損毀現有資料；若含 quizDb 同步還原）
   */
  function importDataJSON(jsonString) {
    ensureInitialized();
    if (typeof jsonString !== "string" || !jsonString.trim()) {
      return { ok: false, error: "匯入內容為空，請貼上或選擇有效的 JSON 備份檔案。" };
    }

    var parsed;
    try {
      parsed = JSON.parse(jsonString);
    } catch (e) {
      return { ok: false, error: "JSON 格式解析失敗，請確認檔案內容完整無缺損。" };
    }

    var candidate = (parsed && parsed.data && typeof parsed.data === "object") ? parsed.data : parsed;
    if (!candidate || !Array.isArray(candidate.profiles) || candidate.profiles.length === 0) {
      return { ok: false, error: "備份檔案缺少有效的學生檔案結構（profiles），無法匯入。" };
    }

    // 檢查是否至少包含一個具有 id 與 stage/grade 的物件
    var hasValidProfile = candidate.profiles.some(function (p) {
      return p && typeof p === "object" && typeof p.id === "string" && p.id.length > 0;
    });
    if (!hasValidProfile) {
      return { ok: false, error: "備份檔案中的學生資料欄位無效，已保留原本紀錄。" };
    }

    hydrateState(candidate);
    var quizImported = false;
    if (parsed && parsed.quizDb && typeof parsed.quizDb === "object" && root && root.QuizEngine && typeof root.QuizEngine.importState === "function") {
      try {
        var qRes = root.QuizEngine.importState(parsed.quizDb);
        quizImported = Boolean(qRes && qRes.ok);
      } catch (e) {
        quizImported = false;
      }
    }

    return {
      ok: true,
      quizImported: quizImported,
      activeProfile: getActiveProfile(),
      profiles: getProfiles()
    };
  }

  /**
   * 18. 重置為預設資料（恢復高雄左營國中 7上 ＋ 勝利國小 5上 雙人預設與新週計畫，並同步重置 QuizEngine）
   */
  function resetDefaultData() {
    storageRemove(STORAGE_KEY);
    if (root && root.QuizEngine && typeof root.QuizEngine.resetState === "function") {
      try {
        root.QuizEngine.resetState();
      } catch (e) {
        // 忽略重置例外
      }
    }
    buildFreshDefaultState();
    return {
      ok: true,
      activeProfile: getActiveProfile(),
      profiles: getProfiles()
    };
  }

  // 封裝公開 API
  var StudyPlanner = {
    STORAGE_KEY: STORAGE_KEY,
    init: init,
    getProfiles: getProfiles,
    getActiveProfile: getActiveProfile,
    setActiveProfile: setActiveProfile,
    updateProfile: updateProfile,
    getEffectiveExamPeriod: getEffectiveExamPeriod,
    getScopeKey: getScopeKey,
    isCustomExamScope: isCustomExamScope,
    getEffectiveUnitIds: getEffectiveUnitIds,
    setCustomExamScope: setCustomExamScope,
    resetCustomExamScope: resetCustomExamScope,
    setProfileExamPeriodQuick: setProfileExamPeriodQuick,
    applySchoolPreset: applySchoolPreset,
    getSubjectsForProfile: getSubjectsForProfile,
    queryUnits: queryUnits,
    generateWeeklyPlan: generateWeeklyPlan,
    getWeeklyPlan: getWeeklyPlan,
    addCustomTaskToPlan: addCustomTaskToPlan,
    addUnitToWeeklyPlanSmart: addUnitToWeeklyPlanSmart,
    removeTaskFromPlan: removeTaskFromPlan,
    toggleTaskDone: toggleTaskDone,
    toggleWeakUnit: toggleWeakUnit,
    updateWeakNote: updateWeakNote,
    getWeakUnits: getWeakUnits,
    exportDataJSON: exportDataJSON,
    importDataJSON: importDataJSON,
    resetDefaultData: resetDefaultData
  };

  if (root) {
    root.StudyPlanner = StudyPlanner;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = StudyPlanner;
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
