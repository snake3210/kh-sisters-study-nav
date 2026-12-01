/**
 * 國中小雙學制「依進度＆出版社版本」學習導航與互動段考資料庫系統
 * 前端互動介面組裝與渲染控制器 (js/app.js)
 *
 * 負責功能：
 * 1. 頂部雙身分秒切膠囊列（國中姊姊 ⇄ 國小妹妹）與深淺色雙模式
 * 2. 分頁 ①「🗺️ 依進度找資源」：自動鎖定目前段考階段橫幅、免登入速讀重點卡、站內直接刷題 CTA、版本快切與四步延伸自學
 * 3. 分頁 ②「📝 線上段考與分析」：
 *    - ① 題庫開考中心（5科 Bento 色塊卡、即時詳解／模擬考雙模式、全科模擬考、錯題特訓）
 *    - ② 互動網頁測驗室（鍵盤 1-4 / A-D 快捷鍵、計時器、撒花回饋、詳解與陷阱提示、交卷成績單與一鍵重練錯題）
 *    - ③ 學習分析與弱點雷達（4 張 KPI 卡、各科正確率進度條、弱點單元排行與一鍵排入本週計畫、測驗紀錄）
 *    - ④ 考卷文字匯入器（貼上考卷文字 ➔ 即時解析預覽 ➔ 一鍵寫入題庫開考、附示範考卷）
 * 4. 分頁 ③「🏆 本週練習計畫」：SVG 進度圓環、智慧排程設定面板、週一～週日打卡表（打卡撒花）
 * 5. 分頁 ④「⚡ 錯題資料庫」：自動收錄的互動錯題清單（篩選／心得／重練／標記已攻克）＋ 單元待加強筆記本
 * 6. 分頁 ⑤「🎨 學校＆版本」：左營國中／勝利國小預設、22 縣市與小一～國三設定、查版本傳送門與 OpenID 指南
 */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "k12_study_theme_mode";
  var SITE_DEPLOY_URL = "https://snake3210.github.io/kh-sisters-study-nav/";

  var DEFAULT_COUNTIES = [
    "高雄市", "臺北市", "新北市", "桃園市", "臺中市", "臺南市",
    "基隆市", "新竹市", "新竹縣", "苗栗縣", "彰化縣", "南投縣",
    "雲林縣", "嘉義市", "嘉義縣", "屏東縣", "宜蘭縣", "花蓮縣",
    "臺東縣", "澎湖縣", "金門縣", "連江縣"
  ];

  var GRADE_OPTIONS = [
    { grade: 1, stage: "es", label: "國小一年級（小一）", shortLabel: "小一" },
    { grade: 2, stage: "es", label: "國小二年級（小二）", shortLabel: "小二" },
    { grade: 3, stage: "es", label: "國小三年級（小三）", shortLabel: "小三" },
    { grade: 4, stage: "es", label: "國小四年級（小四）", shortLabel: "小四" },
    { grade: 5, stage: "es", label: "國小五年級（小五）", shortLabel: "小五" },
    { grade: 6, stage: "es", label: "國小六年級（小六）", shortLabel: "小六" },
    { grade: 7, stage: "jh", label: "國中一年級（國一）", shortLabel: "國一" },
    { grade: 8, stage: "jh", label: "國中二年級（國二）", shortLabel: "國二" },
    { grade: 9, stage: "jh", label: "國中三年級（國三）", shortLabel: "國三" }
  ];

  var DAY_NAMES = ["週一", "週二", "週三", "週四", "週五", "週六", "週日"];
  var OPTION_LETTERS = ["A", "B", "C", "D"];

  var SUBJECT_FALLBACK_META = {
    chinese: { name: "國語文", icon: "📖" },
    english: { name: "英語", icon: "🌐" },
    math: { name: "數學", icon: "📐" },
    science: { name: "自然科學", icon: "🧪" },
    social: { name: "社會", icon: "🏛️" },
    life: { name: "生活", icon: "🌱" }
  };

  var QUICK_WEAK_TAGS = [
    "正負號／去括號常忘記變號",
    "核心公式與定義還不夠熟",
    "單字拼寫或句型時態易混淆",
    "應用題長文與圖表判讀卡關",
    "段考時間內計算速度需加強"
  ];

  var ARCADE_STEP_TITLES = {
    video: "🎬 ① 觀念動畫島",
    practice: "✍️ ② 互動練功坊",
    exam: "🔥 ③ 段考魔王戰",
    review: "🔖 ④ 錯題秘笈本"
  };

  var CONFETTI_COLORS = [
    "#ff477e", "#7c3aed", "#ffbe0b", "#00bbf9",
    "#84cc16", "#ff7b00", "#ec4899", "#10b981"
  ];

  // 介面檢視狀態
  var uiState = {
    activeTab: "explore",
    quizSubTab: "hub", // "hub" | "runner" | "analytics" | "importer"
    colorMode: "light",
    filters: {
      subject: "all",
      examPeriod: "exam2",
      keyword: ""
    },
    quizSettings: {
      instantFeedback: true
    },
    activeQuiz: null,
    quizTimerId: null,
    weakFilter: {
      subject: "all",
      includeMastered: false
    },
    importer: {
      subject: "",
      unitId: "",
      sourceLabel: "",
      rawText: "",
      previewResult: null,
      lastImportedCount: 0,
      lastImportedIds: []
    },
    expandedFallbacks: {},      // unitId -> boolean
    expandedStudyNotes: {},     // unitId -> boolean
    expandedExternalLoops: {},  // unitId -> boolean
    openAddPlanDrawers: {},     // unitId -> boolean
    openWeakNoteDrawers: {},    // unitId -> boolean
    lastEncouragement: "",      // 最近一次打卡回饋語
    fallbackDemoBackup: {},     // profileId -> { subject, previousPubId }
    scopeModal: {               // 🎯 自訂本次段考範圍彈窗草稿狀態
      examPeriod: "exam2",
      selectedMap: {}
    },
    confirmResetPending: false
  };

  // =========================================================================
  // 安全字串、日期與共用輔助工具
  // =========================================================================

  function escapeHtml(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanTemplateResidue(text) {
    if (text === null || text === undefined) return "";
    return String(text)
      .replace(/\{[^}]+\}/g, "")
      .replace(/\bundefined\b/g, "")
      .trim();
  }

  function safeExternalUrl(url) {
    if (typeof url === "string" && /^https?:\/\//i.test(url.trim())) {
      return url.trim();
    }
    return "https://www.junyiacademy.org/";
  }

  function getTodayIndex() {
    var d = new Date().getDay();
    return (d + 6) % 7;
  }

  function formatDuration(seconds) {
    var total = Math.max(0, Math.floor(Number(seconds) || 0));
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  function formatShortDate(val) {
    if (!val) return "尚未排定";
    try {
      var d = new Date(val);
      if (isNaN(d.getTime())) return String(val).slice(0, 10);
      var y = d.getFullYear();
      var m = d.getMonth() + 1;
      var day = d.getDate();
      return y + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    } catch (e) {
      return String(val).slice(0, 10);
    }
  }

  function formatDateTimeShort(val) {
    if (!val) return "";
    try {
      var d = new Date(val);
      if (isNaN(d.getTime())) return String(val).slice(0, 16);
      var m = d.getMonth() + 1;
      var day = d.getDate();
      var hh = d.getHours();
      var mm = d.getMinutes();
      return (m < 10 ? "0" : "") + m + "/" + (day < 10 ? "0" : "") + day + " " +
        (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
    } catch (e) {
      return String(val).slice(0, 16);
    }
  }

  function getGradeShortLabel(grade) {
    var g = Number(grade);
    for (var i = 0; i < GRADE_OPTIONS.length; i++) {
      if (GRADE_OPTIONS[i].grade === g) return GRADE_OPTIONS[i].shortLabel;
    }
    return g + "年級";
  }

  function getSemesterShortLabel(semester) {
    return Number(semester) === 2 ? "下" : "上";
  }

  function shortenSchoolName(fullSchoolName) {
    if (!fullSchoolName) return "自訂學校";
    return String(fullSchoolName)
      .replace(/^高雄市左營區/, "")
      .replace(/^高雄市立/, "")
      .replace(/^臺北市立/, "")
      .replace(/^新北市立/, "")
      .replace(/^臺中市立/, "")
      .replace(/^臺南市立/, "")
      .replace(/^桃園市立/, "")
      .trim() || fullSchoolName;
  }

  function getExamPeriodsForStage(stage) {
    var cd = window.CURRICULUM_DATA || {};
    if (cd.stages && cd.stages[stage] && Array.isArray(cd.stages[stage].examPeriods)) {
      return cd.stages[stage].examPeriods;
    }
    if (stage === "es") {
      return [
        { id: "exam1", name: "期中評量範圍（前半學期）", shortName: "期中考" },
        { id: "exam2", name: "期末評量範圍（後半學期）", shortName: "期末考" }
      ];
    }
    return [
      { id: "exam1", name: "第一次段考範圍", shortName: "一段" },
      { id: "exam2", name: "第二次段考範圍", shortName: "二段" },
      { id: "exam3", name: "第三次段考／期末範圍", shortName: "三段" }
    ];
  }

  function getSubjectMeta(profile, subjectId) {
    if (window.StudyPlanner && profile) {
      var list = window.StudyPlanner.getSubjectsForProfile(profile);
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === subjectId) return list[i];
      }
    }
    var fb = SUBJECT_FALLBACK_META[subjectId] || { name: subjectId || "綜合", icon: "📘" };
    return { id: subjectId, name: fb.name, icon: fb.icon };
  }

  function getDifficultyBadgeText(diff) {
    var d = Number(diff) || 1;
    if (d >= 3) return "★★★ 挑戰題";
    if (d === 2) return "★★ 段考進階";
    return "★ 核心基礎";
  }

  function getDetectedExamInfo(stage) {
    if (window.QuizEngine && typeof window.QuizEngine.detectCurrentExamPeriod === "function") {
      try {
        var det = window.QuizEngine.detectCurrentExamPeriod(stage);
        if (det) return det;
      } catch (e) {
        // fallback below
      }
    }
    return {
      academicYear: "115",
      semester: 1,
      semesterLabel: "115上",
      examPeriod: "exam2",
      periodLabel: stage === "es" ? "期末評量階段" : "第二次段考階段",
      badgeText: stage === "es" ? "115上 期末評量階段" : "115上 第二次段考階段",
      dateLabel: formatShortDate(new Date()),
      isAutoMatched: true
    };
  }

  function getEffectiveExamInfo(profile) {
    if (profile && window.StudyPlanner && typeof window.StudyPlanner.getEffectiveExamPeriod === "function") {
      try {
        var eff = window.StudyPlanner.getEffectiveExamPeriod(profile);
        if (eff) return eff;
      } catch (e) {
        // fallback below
      }
    }
    if (profile && window.QuizEngine && typeof window.QuizEngine.resolveProfileExamPeriod === "function") {
      try {
        var res = window.QuizEngine.resolveProfileExamPeriod(profile);
        if (res) return res;
      } catch (e2) {
        // fallback below
      }
    }
    var stage = (profile && profile.stage === "es") ? "es" : "jh";
    var det = getDetectedExamInfo(stage);
    var period = (profile && profile.examMode === "manual" && profile.currentExamPeriod)
      ? profile.currentExamPeriod
      : (det.examPeriod || "exam2");
    return {
      examPeriod: period,
      periodLabel: det.periodLabel || (stage === "es" ? "期末評量" : "第二次段考"),
      shortName: period === "exam1" ? (stage === "es" ? "期中" : "一段") : (period === "exam3" ? "三段" : (stage === "es" ? "期末" : "二段")),
      mode: (profile && profile.examMode === "manual") ? "manual" : "auto_calendar",
      modeLabel: (profile && profile.examMode === "manual") ? "📌 手動鎖定" : "🤖 依行事曆自動偵測",
      targetDate: null,
      daysUntilExam: null,
      countdownText: "",
      badgeText: det.badgeText || (det.semesterLabel + " " + det.periodLabel),
      isCustomDateUsed: false,
      isCustomScopeActive: false
    };
  }

  function getEffectiveUnitIdsList(profile, examPeriod) {
    if (!profile) return [];
    if (window.StudyPlanner && typeof window.StudyPlanner.getEffectiveUnitIds === "function") {
      try {
        var out = window.StudyPlanner.getEffectiveUnitIds(profile, examPeriod);
        if (Array.isArray(out)) return out;
        if (out && Array.isArray(out.unitIds)) return out.unitIds;
      } catch (e) {
        // fallback
      }
    }
    if (window.StudyPlanner && typeof window.StudyPlanner.queryUnits === "function") {
      return window.StudyPlanner.queryUnits(profile, { subject: "all", examPeriod: examPeriod || "all", keyword: "" })
        .map(function (u) { return u.id; });
    }
    return [];
  }

  function isCustomScopeForPeriod(profile, examPeriod) {
    if (!profile) return false;
    if (window.StudyPlanner && typeof window.StudyPlanner.isCustomExamScope === "function") {
      try {
        return Boolean(window.StudyPlanner.isCustomExamScope(profile, examPeriod));
      } catch (e) {
        return false;
      }
    }
    return false;
  }

  function formatModeBadgeLabel(eff) {
    if (!eff) return "🤖 依行事曆自動偵測";
    if (eff.modeLabel) return eff.modeLabel;
    if (eff.mode === "auto_custom_date") return "🤖 依自訂日期自動鎖定";
    if (eff.mode === "manual") return "📌 手動鎖定";
    return "🤖 依行事曆自動偵測";
  }

  function getSafeStageSummary(profile, overrideExamPeriod) {
    if (window.QuizEngine && typeof window.QuizEngine.getStageSummary === "function") {
      try {
        var sum = overrideExamPeriod
          ? window.QuizEngine.getStageSummary(profile, overrideExamPeriod)
          : window.QuizEngine.getStageSummary(profile);
        if (sum) return sum;
      } catch (e) {
        // fallback below
      }
    }
    return {
      totalQuestions: 0,
      attemptedQuestions: 0,
      masteredQuestions: 0,
      wrongPendingCount: 0,
      bySubject: []
    };
  }

  function normalizeWrongEntry(item) {
    if (!item) return null;
    var q = item.question ? item.question : item;
    var stat = item.stat || {};
    var note = typeof item.note === "string"
      ? item.note
      : (typeof stat.note === "string" ? stat.note : "");
    return { q: q, stat: stat, note: note };
  }

  function getCountiesList() {
    var cd = window.CURRICULUM_DATA || {};
    if (Array.isArray(cd.counties) && cd.counties.length > 0) {
      return cd.counties;
    }
    return DEFAULT_COUNTIES;
  }

  function getSchoolPresets() {
    var cd = window.CURRICULUM_DATA || {};
    if (Array.isArray(cd.schoolPresets) && cd.schoolPresets.length > 0) {
      return cd.schoolPresets;
    }
    return [
      {
        id: "kh-zuoying-jh",
        name: "高雄市立左營國中",
        county: "高雄市",
        stage: "jh",
        defaultGrade: 7,
        defaultSemester: 1,
        sourceNote: "國一上預設：翰林國英、南一數自、康軒社"
      },
      {
        id: "kh-shengli-es",
        name: "高雄市左營區勝利國小",
        county: "高雄市",
        stage: "es",
        defaultGrade: 5,
        defaultSemester: 1,
        sourceNote: "小五上預設：康軒國自、翰林數英社"
      }
    ];
  }

  function getLookupPortals() {
    var rc = window.RESOURCE_CATALOG || {};
    if (Array.isArray(rc.versionLookupPortals) && rc.versionLookupPortals.length > 0) {
      return rc.versionLookupPortals;
    }
    return [
      {
        id: "lookup-oneclass",
        name: "南一／OneClass・全台各校教科書版本查詢",
        url: "https://version.oneclass.com.tw/",
        badge: "跨版快速查",
        guide: "依序選擇縣市、行政區、學校名稱與年級，30 秒即可核對各科出版社版本。"
      },
      {
        id: "lookup-hanlin",
        name: "翰林出版・全國各校版本查詢",
        url: "https://books.hanlin.com.tw/",
        badge: "官方查詢",
        guide: "進入翰林官網點選版本查詢，選擇縣市與學校即可查閱。"
      },
      {
        id: "lookup-knsh",
        name: "康軒文教・各校版本查詢",
        url: "https://www.knsh.com.tw/",
        badge: "官方查詢",
        guide: "進入康軒官網教育服務區點選各校版本查詢。"
      }
    ];
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container || !message) return;
    var item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    container.appendChild(item);
    setTimeout(function () {
      if (item && item.parentNode) {
        item.parentNode.removeChild(item);
      }
    }, 3200);
  }

  function launchConfettiBurst(originX, originY) {
    var layer = document.getElementById("confetti-layer");
    if (!layer) return;

    var startX = typeof originX === "number" ? originX : window.innerWidth * 0.5;
    var startY = typeof originY === "number" ? originY : window.innerHeight * 0.38;
    var symbols = ["★", "✦", "●", "■", "▲", "❤"];
    var count = 38;

    for (var i = 0; i < count; i++) {
      (function (idx) {
        var piece = document.createElement("span");
        piece.className = "confetti-piece";
        var color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];
        var isShapeSymbol = idx % 3 === 0;

        if (isShapeSymbol) {
          piece.textContent = symbols[idx % symbols.length];
          piece.style.color = color;
          piece.style.fontSize = (14 + (idx % 10)) + "px";
          piece.style.textShadow = "0 1px 2px rgba(0,0,0,0.22)";
        } else {
          var w = 8 + (idx % 7);
          var h = 6 + ((idx * 3) % 8);
          piece.style.width = w + "px";
          piece.style.height = h + "px";
          piece.style.backgroundColor = color;
          piece.style.borderRadius = idx % 2 === 0 ? "3px" : "999px";
          piece.style.border = "1.5px solid #18143b";
        }

        piece.style.left = startX + "px";
        piece.style.top = startY + "px";
        layer.appendChild(piece);

        var angle = (Math.PI * 2 * idx) / count + (Math.random() * 0.45 - 0.22);
        var velocity = 85 + Math.random() * 195;
        var dx = Math.cos(angle) * velocity;
        var dyUp = Math.sin(angle) * velocity - (70 + Math.random() * 90);
        var dyEnd = dyUp + 220 + Math.random() * 150;
        var rot = (Math.random() > 0.5 ? 1 : -1) * (260 + Math.random() * 380);
        var duration = 1150 + Math.round(Math.random() * 450);

        if (typeof piece.animate === "function") {
          var anim = piece.animate(
            [
              { transform: "translate(-50%, -50%) scale(0.4) rotate(0deg)", opacity: 1 },
              { transform: "translate(calc(-50% + " + (dx * 0.65).toFixed(1) + "px), calc(-50% + " + dyUp.toFixed(1) + "px)) scale(1.15) rotate(" + (rot * 0.5).toFixed(0) + "deg)", opacity: 1, offset: 0.42 },
              { transform: "translate(calc(-50% + " + dx.toFixed(1) + "px), calc(-50% + " + dyEnd.toFixed(1) + "px)) scale(0.75) rotate(" + rot.toFixed(0) + "deg)", opacity: 0 }
            ],
            {
              duration: duration,
              easing: "cubic-bezier(0.2, 0.8, 0.3, 1)",
              fill: "forwards"
            }
          );
          anim.onfinish = function () {
            if (piece.parentNode) piece.parentNode.removeChild(piece);
          };
        }

        setTimeout(function () {
          if (piece.parentNode) piece.parentNode.removeChild(piece);
        }, duration + 120);
      })(i);
    }
  }

  function getArcadeRankInfo(completionRate, totalTasks) {
    var rate = Number(completionRate) || 0;
    if (totalTasks > 0 && rate >= 100) {
      return { badge: "👑 LV.MAX 傳奇全制霸", nextHint: "本週關卡全數 CLEAR！太神啦！" };
    }
    if (rate >= 60) {
      return { badge: "🔥 LV.3 段考破關王", nextHint: "再衝一下就能達成 100% 傳奇全制霸！" };
    }
    if (rate >= 25) {
      return { badge: "⚡ LV.2 進擊挑戰者", nextHint: "突破 60% 即可晉升「🔥 段考破關王」！" };
    }
    return { badge: "🐣 LV.1 見習冒險家", nextHint: "打勾完成任務集氣，達 25% 晉升「⚡ 進擊挑戰者」！" };
  }

  // =========================================================================
  // 主題色、頂部導覽與徽章計數渲染
  // =========================================================================

  function initColorMode() {
    var saved = "light";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || "light";
    } catch (e) {
      saved = "light";
    }
    applyColorMode(saved === "dark" ? "dark" : "light");
  }

  function applyColorMode(mode) {
    uiState.colorMode = mode;
    document.body.setAttribute("data-color-mode", mode);
    var iconEl = document.getElementById("theme-toggle-icon");
    var labelEl = document.getElementById("theme-toggle-label");
    if (iconEl) iconEl.textContent = mode === "dark" ? "☀️" : "🌙";
    if (labelEl) labelEl.textContent = mode === "dark" ? "炫彩淺色" : "夜光模式";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (e) {
      // ignore
    }
  }

  function applyProfileTheme(profile) {
    var theme = (profile && profile.stage === "es") ? "es" : "jh";
    document.body.setAttribute("data-profile-theme", theme);
  }

  function renderHeaderSeasonHint() {
    var cd = window.CURRICULUM_DATA || {};
    var hintEl = document.getElementById("season-hint-text");
    if (hintEl && cd.meta && cd.meta.seasonHint) {
      hintEl.textContent = cleanTemplateResidue(cd.meta.seasonHint);
    }
  }

  function renderProfileSwitcher() {
    var switcher = document.getElementById("profile-switcher");
    if (!switcher || !window.StudyPlanner) return;

    var profiles = window.StudyPlanner.getProfiles();
    var active = window.StudyPlanner.getActiveProfile();

    var html = profiles.map(function (p) {
      var isActive = p.id === active.id;
      var shortSchool = shortenSchoolName(p.schoolName);
      var gradeSem = getGradeShortLabel(p.grade) + getSemesterShortLabel(p.semester);
      var avatar = p.avatar || (p.stage === "es" ? "🌟" : "🎒");

      return (
        '<button type="button" class="profile-pill ' + (isActive ? "active" : "") + '" ' +
        'data-switch-profile="' + escapeHtml(p.id) + '" role="tab" aria-selected="' + (isActive ? "true" : "false") + '">' +
          '<span class="profile-pill-emoji" aria-hidden="true">' + escapeHtml(avatar) + '</span>' +
          '<span class="profile-pill-info">' +
            '<span class="profile-pill-name">' + escapeHtml(p.nickname) + '</span>' +
            '<span class="profile-pill-meta">' + escapeHtml(shortSchool + "・" + gradeSem) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join("");

    switcher.innerHTML = html;
  }

  function renderNavBadges() {
    if (!window.StudyPlanner) return;
    var active = window.StudyPlanner.getActiveProfile();

    var allUnits = window.StudyPlanner.queryUnits(active, { subject: "all", examPeriod: "all", keyword: "" });
    var plan = window.StudyPlanner.getWeeklyPlan(active.id);
    var weakList = window.StudyPlanner.getWeakUnits(active.id);
    var eff = getEffectiveExamInfo(active);
    var stageSummary = getSafeStageSummary(active, eff.examPeriod);

    var pendingWrongCount = 0;
    if (window.QuizEngine && typeof window.QuizEngine.getWrongQuestions === "function") {
      var pendingWrong = window.QuizEngine.getWrongQuestions(active.id, { includeMastered: false });
      pendingWrongCount = Array.isArray(pendingWrong) ? pendingWrong.length : 0;
    }

    var unitsBadge = document.getElementById("nav-badge-units");
    var quizBadge = document.getElementById("nav-badge-quiz");
    var planBadge = document.getElementById("nav-badge-plan");
    var weakBadge = document.getElementById("nav-badge-weak");

    if (unitsBadge) unitsBadge.textContent = String(allUnits.length);
    if (quizBadge) quizBadge.textContent = String(stageSummary.totalQuestions || 0);
    if (planBadge && plan && plan.stats) {
      planBadge.textContent = plan.stats.completedTasks + "/" + plan.stats.totalTasks;
    }
    if (weakBadge) weakBadge.textContent = String(pendingWrongCount + weakList.length);
  }

  function switchTab(tabName) {
    uiState.activeTab = tabName;
    var tabs = document.querySelectorAll(".nav-tab[data-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i].getAttribute("data-tab");
      var isMatch = t === tabName;
      tabs[i].classList.toggle("active", isMatch);
      tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
    }

    var panels = {
      explore: document.getElementById("panel-explore"),
      quiz: document.getElementById("panel-quiz"),
      plan: document.getElementById("panel-plan"),
      weak: document.getElementById("panel-weak"),
      settings: document.getElementById("panel-settings")
    };

    for (var key in panels) {
      if (Object.prototype.hasOwnProperty.call(panels, key) && panels[key]) {
        panels[key].classList.toggle("hidden", key !== tabName);
      }
    }

    renderActiveTabContent();
  }

  // =========================================================================
  // 測驗計時器控制
  // =========================================================================

  function stopQuizTimer() {
    if (uiState.quizTimerId) {
      clearInterval(uiState.quizTimerId);
      uiState.quizTimerId = null;
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    uiState.quizTimerId = setInterval(function () {
      if (!uiState.activeQuiz || uiState.activeQuiz.finished) {
        stopQuizTimer();
        return;
      }
      uiState.activeQuiz.elapsedSec = Math.floor((Date.now() - uiState.activeQuiz.startedAt) / 1000);
      var timerEl = document.getElementById("quiz-timer-display");
      if (timerEl) {
        timerEl.textContent = "⏱️ " + formatDuration(uiState.activeQuiz.elapsedSec);
      }
    }, 1000);
  }

  // =========================================================================
  // 分頁 ①：🗺️ 依進度找資源 (Auto-Lock Stage + Study Notes + Direct Quiz)
  // =========================================================================

  function syncFiltersWithProfile(profile, resetAll) {
    var validPeriods = getExamPeriodsForStage(profile.stage).map(function (ep) { return ep.id; });
    if (resetAll) {
      uiState.filters.subject = "all";
      uiState.filters.keyword = "";
      var searchInput = document.getElementById("unit-keyword-input");
      if (searchInput) searchInput.value = "";
      var clearBtn = document.getElementById("btn-clear-search");
      if (clearBtn) clearBtn.classList.add("hidden");
    }

    if (resetAll || (uiState.filters.examPeriod !== "all" && validPeriods.indexOf(uiState.filters.examPeriod) === -1)) {
      var effInfo = getEffectiveExamInfo(profile);
      uiState.filters.examPeriod = (effInfo && effInfo.examPeriod) || profile.currentExamPeriod || "exam2";
      if (validPeriods.indexOf(uiState.filters.examPeriod) === -1) {
        uiState.filters.examPeriod = "all";
      }
      if (window.StudyPlanner && uiState.filters.examPeriod !== "all") {
        var periodUnits = window.StudyPlanner.queryUnits(profile, {
          subject: "all",
          examPeriod: uiState.filters.examPeriod,
          keyword: ""
        });
        if (periodUnits.length === 0) {
          uiState.filters.examPeriod = "all";
        }
      }
    }

    if (uiState.filters.subject !== "all") {
      var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
      var exists = subjects.some(function (s) { return s.id === uiState.filters.subject; });
      if (!exists) uiState.filters.subject = "all";
    }
  }

  function renderExploreBanner(profile) {
    var banner = document.getElementById("profile-summary-banner");
    if (!banner) return;

    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var stageLabel = profile.stage === "es" ? "國小" : "國中";
    var gradeSemText = getGradeShortLabel(profile.grade) + "（" + (Number(profile.semester) === 2 ? "下學期" : "上學期") + "）";
    var examPeriods = getExamPeriodsForStage(profile.stage);
    var eff = getEffectiveExamInfo(profile);
    var effPeriod = eff.examPeriod || profile.currentExamPeriod || "exam2";

    var currentExamObj = examPeriods[0] || { name: eff.periodLabel || "定期評量" };
    for (var i = 0; i < examPeriods.length; i++) {
      if (examPeriods[i].id === effPeriod) {
        currentExamObj = examPeriods[i];
        break;
      }
    }

    var stageSummary = getSafeStageSummary(profile, effPeriod);
    var subjWithQCount = 0;
    if (Array.isArray(stageSummary.bySubject)) {
      for (var j = 0; j < stageSummary.bySubject.length; j++) {
        if (stageSummary.bySubject[j].totalQuestions > 0) subjWithQCount++;
      }
    }

    var isCustomScope = Boolean(eff.isCustomScopeActive || isCustomScopeForPeriod(profile, effPeriod));
    var effUnitCount = typeof stageSummary.effectiveUnitCount === "number"
      ? stageSummary.effectiveUnitCount
      : getEffectiveUnitIdsList(profile, effPeriod).length;
    var modeBadgeText = formatModeBadgeLabel(eff);

    var autoStripText = stageSummary.totalQuestions > 0
      ? "目前備戰：<strong>" + escapeHtml(eff.badgeText || eff.periodLabel || currentExamObj.name) +
        "</strong>｜已預載 <strong>" + subjWithQCount + " 科 " + stageSummary.totalQuestions + " 題</strong>互動考卷與免登入速讀重點（免登入平台直接開刷！）"
      : "目前備戰：<strong>" + escapeHtml(eff.badgeText || eff.periodLabel || currentExamObj.name) +
        "</strong>｜可點擊「🎯 自訂本次範圍」自由勾選單元，或至「考卷匯入器」貼上學校考卷！";

    var hasFallbackSubject = subjects.some(function (s) {
      return s.selectedPublisherId === "other" || s.selectedPublisherId === "caves";
    });
    var hasDemoBackup = Boolean(uiState.fallbackDemoBackup[profile.id]);

    var quickEditionHtml = subjects.map(function (subj) {
      var optionsHtml = subj.availablePublishers.map(function (pub) {
        var sel = pub.id === subj.selectedPublisherId ? " selected" : "";
        return '<option value="' + escapeHtml(pub.id) + '"' + sel + '>' + escapeHtml(pub.shortName) + '</option>';
      }).join("");

      return (
        '<div class="edition-chip-card" data-subject="' + escapeHtml(subj.id) + '">' +
          '<span class="edition-chip-label">' +
            '<span aria-hidden="true">' + escapeHtml(subj.icon) + '</span>' +
            '<span>' + escapeHtml(subj.name) + '</span>' +
          '</span>' +
          '<select class="edition-quick-select" data-quick-subject="' + escapeHtml(subj.id) + '" aria-label="' + escapeHtml(subj.name + "出版社版本") + '">' +
            optionsHtml +
          '</select>' +
        '</div>'
      );
    }).join("");

    var tipActionHtml = (hasDemoBackup && hasFallbackSubject)
      ? '<button type="button" class="fallback-demo-btn" data-action="restore-fallback-demo">↩️ 已啟動跨版對照示範・點此恢復原本學校版本</button>'
      : '<button type="button" class="fallback-demo-btn" data-action="trigger-fallback-demo">🧪 點此測試「無對應版本」跨版替補推薦</button>';

    banner.innerHTML =
      '<div class="banner-top">' +
        '<div class="banner-identity">' +
          '<div class="banner-avatar" aria-hidden="true">' + escapeHtml(profile.avatar || (profile.stage === "es" ? "🌟" : "🎒")) + '</div>' +
          '<div>' +
            '<div class="banner-school-line">' +
              '<h2 class="banner-school-name">' + escapeHtml(profile.county + "・" + profile.schoolName) + '</h2>' +
              '<span class="stage-pill">' + escapeHtml(profile.nickname + "｜" + stageLabel + " " + gradeSemText) + '</span>' +
            '</div>' +
            '<p class="banner-submeta">目前鎖定進度：<strong>' + escapeHtml(currentExamObj.name) + '</strong> ｜ 免登入直接展開重點卡與站內刷題，也可隨時自訂段考日期與範圍</p>' +
          '</div>' +
        '</div>' +
        '<div class="banner-tools">' +
          '<button type="button" class="btn-outline-brand" data-action="open-lookup-modal">🔍 30秒查學校版本</button>' +
          '<button type="button" class="btn-secondary" data-action="goto-settings">⚙️ 修改學校／年級</button>' +
        '</div>' +
      '</div>' +

      '<div class="auto-stage-strip">' +
        '<div class="auto-stage-left">' +
          '<div class="auto-stage-badge-row">' +
            '<span class="auto-stage-badge">' + escapeHtml(modeBadgeText) + '</span>' +
            (eff.countdownText ? '<span class="countdown-sticker-badge">⏳ ' + escapeHtml(eff.countdownText) + '</span>' : '') +
            (eff.targetDate ? '<span class="auto-stage-date">📅 段考日 ' + escapeHtml(eff.targetDate) + '</span>' : '') +
            (isCustomScope ? '<span class="custom-scope-badge">✏️ 已自訂範圍（共 ' + effUnitCount + ' 單元）</span>' : '') +
          '</div>' +
          '<p class="auto-stage-text">' + autoStripText + '</p>' +
        '</div>' +
        '<div class="auto-stage-actions">' +
          '<button type="button" class="btn-quiz-cta" data-action="quick-start-stage-exam">⚡ 直接開刷本階段段考題</button>' +
          '<button type="button" class="btn-outline-brand" data-action="open-scope-modal">🎯 自訂本次範圍</button>' +
          '<button type="button" class="btn-secondary" data-action="goto-settings-dates">📅 調整段考日期</button>' +
        '</div>' +
      '</div>' +

      '<div class="edition-quick-bar">' + quickEditionHtml + '</div>' +
      '<div class="edition-fallback-tip-bar">' +
        '<span>💡 <strong>課本是校本或特殊版本？</strong> 將單科改選「跨版通用」，即刻切換 <strong>108 課綱概念對照</strong> 並展開三步替補指南！</span>' +
        tipActionHtml +
      '</div>';
  }

  function renderExploreFilters(profile) {
    var subjContainer = document.getElementById("subject-filter-tabs");
    var examContainer = document.getElementById("exam-period-tabs");
    if (!subjContainer || !examContainer) return;

    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var examPeriods = getExamPeriodsForStage(profile.stage);

    var baseExamFilter = uiState.filters.examPeriod;
    var unitsInExam = window.StudyPlanner.queryUnits(profile, {
      subject: "all",
      examPeriod: baseExamFilter,
      keyword: uiState.filters.keyword
    });

    var countsBySubj = {};
    for (var i = 0; i < unitsInExam.length; i++) {
      var sId = unitsInExam[i].subject;
      countsBySubj[sId] = (countsBySubj[sId] || 0) + 1;
    }

    var subjBtns = [
      '<button type="button" class="subject-pill ' + (uiState.filters.subject === "all" ? "active" : "") + '" data-filter-subject="all">' +
        '📚 全部科目 (' + unitsInExam.length + ')' +
      '</button>'
    ];

    for (var j = 0; j < subjects.length; j++) {
      var s = subjects[j];
      var cnt = countsBySubj[s.id] || 0;
      var activeCls = uiState.filters.subject === s.id ? "active" : "";
      subjBtns.push(
        '<button type="button" class="subject-pill ' + activeCls + '" data-subject="' + escapeHtml(s.id) + '" data-filter-subject="' + escapeHtml(s.id) + '">' +
          escapeHtml(s.icon + " " + s.name) + " (" + cnt + ")" +
        '</button>'
      );
    }
    subjContainer.innerHTML = subjBtns.join("");

    var examBtns = [
      '<button type="button" class="exam-seg-btn ' + (uiState.filters.examPeriod === "all" ? "active" : "") + '" data-filter-exam="all">全部學期範圍</button>'
    ];
    for (var k = 0; k < examPeriods.length; k++) {
      var ep = examPeriods[k];
      var isAct = uiState.filters.examPeriod === ep.id ? "active" : "";
      examBtns.push(
        '<button type="button" class="exam-seg-btn ' + isAct + '" data-filter-exam="' + escapeHtml(ep.id) + '">' +
          escapeHtml(ep.shortName + "（" + ep.name.replace(/範圍.*/, "") + "）") +
        '</button>'
      );
    }
    examContainer.innerHTML = examBtns.join("");
  }

  function renderStudyNoteSectionHtml(unitId, studyNote, unitQCount) {
    if (!studyNote) return "";

    var keyPointsHtml = Array.isArray(studyNote.keyPoints) && studyNote.keyPoints.length > 0
      ? '<div class="study-note-box">' +
          '<h5 class="study-note-box-title">📌 段考必考核心重點</h5>' +
          '<ul class="study-note-list">' +
            studyNote.keyPoints.map(function (pt) {
              return '<li>' + escapeHtml(pt) + '</li>';
            }).join("") +
          '</ul>' +
        '</div>'
      : "";

    var formulasList = Array.isArray(studyNote.quickFormulas)
      ? studyNote.quickFormulas
      : (studyNote.quickFormulas ? [studyNote.quickFormulas] : []);

    var formulasHtml = formulasList.length > 0
      ? '<div class="study-note-box study-note-formulas">' +
          '<h5 class="study-note-box-title">📐 必背公式／句型／口訣</h5>' +
          '<ul class="study-note-list">' +
            formulasList.map(function (f) {
              return '<li><strong>' + escapeHtml(f) + '</strong></li>';
            }).join("") +
          '</ul>' +
        '</div>'
      : "";

    var trapsHtml = Array.isArray(studyNote.commonTraps) && studyNote.commonTraps.length > 0
      ? '<div class="study-note-box study-note-traps" style="grid-column:1 / -1;">' +
          '<h5 class="study-note-box-title">⚠️ 段考常見陷阱提醒</h5>' +
          '<ul class="study-note-list">' +
            studyNote.commonTraps.map(function (tr) {
              return '<li>' + escapeHtml(tr) + '</li>';
            }).join("") +
          '</ul>' +
        '</div>'
      : "";

    var openLinksHtml = "";
    if (Array.isArray(studyNote.openResources) && studyNote.openResources.length > 0) {
      openLinksHtml =
        '<div class="study-note-open-links">' +
          '<span style="font-size:0.8rem;font-weight:800;color:var(--text-secondary);">🔓 免登入公開影音／筆記直達：</span>' +
          studyNote.openResources.map(function (res) {
            var icon = res.type === "video" ? "▶️" : "📄";
            return (
              '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(safeExternalUrl(res.url)) + '" target="_blank" rel="noopener noreferrer">' +
                icon + ' ' + escapeHtml(res.title) +
              '</a>'
            );
          }).join("") +
        '</div>';
    }

    return (
      '<div class="study-note-card">' +
        '<div class="study-note-header">' +
          '<strong style="font-size:0.95rem;">⚡ 免登入速讀重點卡（不用登入平台，3 分鐘抓重點！）</strong>' +
          '<button type="button" class="btn-secondary" style="padding:0.25rem 0.7rem;font-size:0.78rem;" data-toggle-study-note="' + escapeHtml(unitId) + '">🔼 收合重點</button>' +
        '</div>' +
        (studyNote.summary ? '<p class="study-note-summary">💡 ' + escapeHtml(studyNote.summary) + '</p>' : '') +
        '<div class="study-note-grid">' +
          keyPointsHtml +
          formulasHtml +
          trapsHtml +
        '</div>' +
        openLinksHtml +
        (unitQCount > 0
          ? '<div style="margin-top:0.8rem;display:flex;justify-content:flex-end;">' +
              '<button type="button" class="btn-quiz-cta" style="padding:0.48rem 1rem;font-size:0.86rem;" data-start-unit-quiz="' + escapeHtml(unitId) + '">📝 看完重點！馬上刷本單元 ' + unitQCount + ' 題</button>' +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderUnitCard(unit) {
    var pub = unit.selectedPublisher || { shortName: "跨版通用", color: "#64748b" };
    var isTier1 = unit.matchTier === "tier1";
    var tierBadgeClass = isTier1 ? "badge-tier1" : "badge-tier2";
    var tierBadgeLabel = isTier1 ? "🟢 精準對應版本" : "🟡 108課綱跨版對照";
    var subjLabel = unit.subSubject ? (unit.subjectName + "・" + unit.subSubject) : unit.subjectName;

    // 查詢免登入速讀重點卡與預載互動題庫
    var studyNote = (window.QuizEngine && typeof window.QuizEngine.getStudyNote === "function")
      ? window.QuizEngine.getStudyNote(unit.id)
      : null;
    var unitQuestions = (window.QuizEngine && typeof window.QuizEngine.getAllQuestions === "function")
      ? window.QuizEngine.getAllQuestions({ unitId: unit.id })
      : [];
    var unitQCount = Array.isArray(unitQuestions) ? unitQuestions.length : 0;
    var hasInstantContent = Boolean(studyNote) || unitQCount > 0;
    var isStudyNoteOpen = Boolean(uiState.expandedStudyNotes[unit.id]);

    var instantBarHtml = "";
    if (hasInstantContent) {
      var subPieces = [];
      if (studyNote) subPieces.push("免登入精華重點＋必背公式＋陷阱整理");
      if (unitQCount > 0) subPieces.push("預載 " + unitQCount + " 題段考選擇題（含詳解與自動錯題收錄）");

      instantBarHtml =
        '<div class="unit-instant-bar">' +
          '<div class="unit-instant-info">' +
            '<span class="unit-instant-title">⚡ 站內免登入直學＆線上刷題</span>' +
            '<span class="unit-instant-sub">' + escapeHtml(subPieces.join(" ｜ ")) + '</span>' +
          '</div>' +
          '<div class="unit-instant-actions">' +
            (studyNote
              ? '<button type="button" class="btn-study-note-toggle" data-toggle-study-note="' + escapeHtml(unit.id) + '">' +
                  (isStudyNoteOpen ? "🔼 收合速讀重點卡" : "⚡ 免登入速讀重點卡") +
                '</button>'
              : '') +
            (unitQCount > 0
              ? '<button type="button" class="btn-quiz-cta" data-start-unit-quiz="' + escapeHtml(unit.id) + '">' +
                  '📝 站內直接刷題（' + unitQCount + ' 題）' +
                '</button>'
              : '') +
          '</div>' +
        '</div>';
    }

    var studyNoteHtml = (studyNote && isStudyNoteOpen)
      ? renderStudyNoteSectionHtml(unit.id, studyNote, unitQCount)
      : "";

    var keywordsHtml = "";
    if (Array.isArray(unit.keywords) && unit.keywords.length > 0) {
      keywordsHtml = '<div class="keyword-chips">' +
        unit.keywords.map(function (kw) {
          return '<button type="button" class="keyword-chip" data-search-keyword="' + escapeHtml(kw) + '" title="點擊以此關鍵字篩選"># ' + escapeHtml(kw) + '</button>';
        }).join("") +
      '</div>';
    }

    var goalsHtml = "";
    if (Array.isArray(unit.learningGoals) && unit.learningGoals.length > 0) {
      goalsHtml = '<ul class="goals-list">' +
        unit.learningGoals.map(function (g) {
          return '<li>' + escapeHtml(cleanTemplateResidue(g)) + '</li>';
        }).join("") +
      '</ul>';
    } else {
      goalsHtml = '<p style="margin:0.25rem 0 0;font-size:0.84rem;color:var(--text-secondary);">掌握「' + escapeHtml(unit.coreTopic) + '」核心概念與段考常見題型。</p>';
    }

    var compareRows = [];
    if (unit.publisherTitles && typeof unit.publisherTitles === "object") {
      var pubLabels = {
        kangxuan: "康軒版",
        hanlin: "翰林版",
        nani: "南一版",
        hess: "何嘉仁版",
        joy: "佳音版",
        caves: "敦煌版"
      };
      for (var pk in pubLabels) {
        if (Object.prototype.hasOwnProperty.call(pubLabels, pk) && unit.publisherTitles[pk]) {
          var isCurrent = pub.id === pk;
          compareRows.push(
            '<div class="edition-compare-item">' +
              (isCurrent ? "👉 <strong>" + pubLabels[pk] + "：" + escapeHtml(unit.publisherTitles[pk]) + "</strong>" : pubLabels[pk] + "：" + escapeHtml(unit.publisherTitles[pk])) +
            '</div>'
          );
        }
      }
    }
    if (unit.publisherNotes) {
      compareRows.push('<div style="margin-top:0.35rem;font-size:0.78rem;color:var(--text-muted);">📌 ' + escapeHtml(unit.publisherNotes) + '</div>');
    }

    var showFallback = !isTier1 || Boolean(uiState.expandedFallbacks[unit.id]);
    var fg = unit.fallbackGuide || { title: "108課綱跨版本替補指南", summary: "", actionSteps: [] };
    var fallbackToggleBtnHtml = "";
    if (isTier1) {
      fallbackToggleBtnHtml =
        '<button type="button" class="toggle-fallback-btn" data-toggle-fallback="' + escapeHtml(unit.id) + '">' +
          (showFallback ? "🔼 收合跨版本學習替補建議" : "💡 課本選文或章節順序不同？點此查看「108課綱跨版學習建議」") +
        '</button>';
    }

    var fallbackBoxHtml = "";
    if (showFallback && fg) {
      var stepsListHtml = Array.isArray(fg.actionSteps)
        ? '<ol class="fallback-steps-list">' + fg.actionSteps.map(function (st) { return '<li>' + escapeHtml(cleanTemplateResidue(st)) + '</li>'; }).join("") + '</ol>'
        : "";
      fallbackBoxHtml =
        '<div class="fallback-guide-box">' +
          '<div class="fallback-guide-header">' +
            '<h4 class="fallback-guide-title">🧭 ' + escapeHtml(fg.title) + '</h4>' +
            '<span class="badge badge-tier2">三步無縫替補</span>' +
          '</div>' +
          '<p class="fallback-guide-summary">' + escapeHtml(cleanTemplateResidue(fg.summary)) + '</p>' +
          stepsListHtml +
        '</div>';
    }

    // 外部平台四步延伸自學（若已有站內直學／預載題庫，預設折疊供按需展開，不再強迫成為唯一入口）
    var showExternalLoop = !hasInstantContent || Boolean(uiState.expandedExternalLoops[unit.id]);
    var externalToggleHtml = hasInstantContent
      ? '<button type="button" class="external-loop-toggle-btn" data-toggle-external-loop="' + escapeHtml(unit.id) + '">' +
          '<span>🌐 外部免費平台延伸自學（均一／因材網／學習吧 四步闖關導航）</span>' +
          '<span>' + (showExternalLoop ? "🔼 收合" : "🔽 展開延伸資源") + '</span>' +
        '</button>'
      : "";

    var externalLoopHtml = "";
    if (showExternalLoop) {
      var loopSteps = Array.isArray(unit.learningLoop) ? unit.learningLoop : [];
      var loopCardsHtml = loopSteps.map(function (step) {
        var arcadeTitle = ARCADE_STEP_TITLES[step.stepType] || ("📌 " + step.stepLabel);
        var platforms = Array.isArray(step.platforms) ? step.platforms : [];

        var platformsHtml = platforms.map(function (p) {
          var pUrl = safeExternalUrl(p.platformUrl);
          var sUrl = safeExternalUrl(p.directSearchUrl);
          var navGuide = cleanTemplateResidue(p.navigationGuide);

          var actionButtonsHtml = p.isLocalReview
            ? '<div class="platform-links-row">' +
                '<button type="button" class="ext-link-btn ext-link-primary" data-open-weak-drawer="' + escapeHtml(unit.id) + '">🔖 標記待加強／寫筆記</button>' +
                '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(sUrl) + '" target="_blank" rel="noopener noreferrer">🔍 直搜弱點重練</a>' +
              '</div>'
            : '<div class="platform-links-row">' +
                '<a class="ext-link-btn ext-link-primary" href="' + escapeHtml(pUrl) + '" target="_blank" rel="noopener noreferrer">🚀 開啟' + escapeHtml(p.shortName || p.name) + '</a>' +
                '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(sUrl) + '" target="_blank" rel="noopener noreferrer">🔍 直搜此單元</a>' +
              '</div>';

          return (
            '<div class="platform-rec-item">' +
              '<div class="platform-rec-top">' +
                '<span class="platform-rec-name">' + escapeHtml(p.name) + '</span>' +
                '<span class="platform-login-tag">' + escapeHtml(p.cost || "免費資源") + '</span>' +
              '</div>' +
              '<p class="platform-nav-guide">' + escapeHtml(navGuide) + '</p>' +
              actionButtonsHtml +
            '</div>'
          );
        }).join("");

        return (
          '<div class="loop-step-card" data-step-type="' + escapeHtml(step.stepType) + '">' +
            '<div>' +
              '<div class="loop-step-head">' +
                '<span class="loop-step-badge">' + escapeHtml(arcadeTitle) + '</span>' +
                '<span class="loop-step-time">⏱️ 約 ' + escapeHtml(step.estimatedMinutes) + ' 分</span>' +
              '</div>' +
              '<p style="margin:0.35rem 0 0.45rem;font-size:0.82rem;color:var(--text-secondary);">' + escapeHtml(cleanTemplateResidue(step.summary)) + '</p>' +
              platformsHtml +
            '</div>' +
          '</div>'
        );
      }).join("");

      externalLoopHtml =
        '<div class="learning-loop-section">' +
          '<div class="loop-section-header">' +
            '<span class="loop-section-title">🎮 外部免費平台四步延伸地圖（① 觀念動畫島 ➔ ② 互動練功坊 ➔ ③ 段考魔王戰 ➔ ④ 錯題秘笈本）</span>' +
          '</div>' +
          '<div class="loop-steps-grid">' + loopCardsHtml + '</div>' +
        '</div>';
    }

    // 內嵌「加入本週計畫」抽屜
    var isAddDrawerOpen = Boolean(uiState.openAddPlanDrawers[unit.id]);
    var todayIdx = getTodayIndex();
    var dayOptionsHtml = DAY_NAMES.map(function (dn, idx) {
      var sel = idx === todayIdx ? " selected" : "";
      var suffix = idx === todayIdx ? "（今日）" : "";
      return '<option value="' + idx + '"' + sel + '>' + dn + suffix + '</option>';
    }).join("");

    var addPlanDrawerHtml = isAddDrawerOpen ? (
      '<div class="inline-drawer">' +
        '<div class="inline-drawer-row">' +
          '<strong style="font-size:0.86rem;">📅 排入本週練習計畫：</strong>' +
          '<select class="form-select-sm" id="add-day-' + escapeHtml(unit.id) + '" aria-label="選擇星期">' + dayOptionsHtml + '</select>' +
          '<select class="form-select-sm" id="add-step-' + escapeHtml(unit.id) + '" aria-label="選擇練習步驟">' +
            '<option value="video">🎬 ① 觀念動畫島</option>' +
            '<option value="practice" selected>✍️ ② 互動練功坊</option>' +
            '<option value="exam">🔥 ③ 段考魔王戰</option>' +
            '<option value="review">🔖 ④ 錯題秘笈本</option>' +
          '</select>' +
          '<button type="button" class="btn-primary" data-confirm-add-plan="' + escapeHtml(unit.id) + '">✅ 確認加入課表</button>' +
          '<button type="button" class="btn-secondary" data-toggle-add-drawer="' + escapeHtml(unit.id) + '">取消</button>' +
        '</div>' +
      '</div>'
    ) : "";

    var isWeakDrawerOpen = Boolean(uiState.openWeakNoteDrawers[unit.id]);
    var weakNoteDrawerHtml = isWeakDrawerOpen ? (
      '<div class="inline-drawer">' +
        '<label for="inline-weak-note-' + escapeHtml(unit.id) + '" style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:0.4rem;">🔖 記錄女兒在此單元的常錯觀念或提醒筆記：</label>' +
        '<textarea id="inline-weak-note-' + escapeHtml(unit.id) + '" class="weak-note-textarea" placeholder="例如：負分數去括號常忘記變號、光合作用反應物與產物易搞混...">' + escapeHtml(unit.weakNote || "") + '</textarea>' +
        '<div class="inline-drawer-row" style="margin-top:0.55rem;justify-content:space-between;">' +
          '<div class="quick-note-tags">' +
            QUICK_WEAK_TAGS.slice(0, 3).map(function (tag) {
              return '<button type="button" class="quick-note-chip" data-append-inline-tag="' + escapeHtml(tag) + '" data-target-unit="' + escapeHtml(unit.id) + '">+ ' + escapeHtml(tag) + '</button>';
            }).join("") +
          '</div>' +
          '<div style="display:flex;gap:0.5rem;">' +
            '<button type="button" class="btn-primary" data-save-inline-weak="' + escapeHtml(unit.id) + '">💾 儲存待加強筆記</button>' +
            '<button type="button" class="btn-secondary" data-close-weak-drawer="' + escapeHtml(unit.id) + '">收合</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    ) : "";

    return (
      '<article class="unit-card ' + (unit.isBookmarkedWeak ? "is-weak-marked" : "") + '" data-subject="' + escapeHtml(unit.subject) + '" data-unit-card="' + escapeHtml(unit.id) + '">' +
        '<div class="unit-meta-row">' +
          '<div class="unit-badges-left">' +
            '<span class="badge badge-subject">' + escapeHtml(unit.subjectIcon + " " + subjLabel) + '</span>' +
            '<span class="badge badge-exam">' + escapeHtml(unit.examPeriodShortName + "範圍") + '</span>' +
            '<span class="badge badge-publisher" style="background-color:' + escapeHtml(pub.color || "#475569") + ';">' + escapeHtml(pub.name) + '</span>' +
            '<span class="badge ' + tierBadgeClass + '">' + escapeHtml(tierBadgeLabel) + '</span>' +
          '</div>' +
          '<div class="unit-badges-right">' +
            (unitQCount > 0 ? '<span class="badge badge-tier3">📝 預載 ' + unitQCount + ' 題</span>' : '') +
            '<span class="badge badge-time">⏱️ 約 ' + escapeHtml(unit.estimatedMinutes || 40) + ' 分</span>' +
          '</div>' +
        '</div>' +

        '<h3 class="unit-title">' + escapeHtml(cleanTemplateResidue(unit.displayTitle)) + '</h3>' +

        '<div class="unit-core-line">' +
          '<span><strong>108課綱核心主題：</strong>' + escapeHtml(unit.coreTopic) + '</span>' +
          (unit.coreConceptCode ? '<span class="core-code-tag">' + escapeHtml(unit.coreConceptCode) + '</span>' : '') +
        '</div>' +
        '<p style="margin:0 0 0.65rem;font-size:0.84rem;color:var(--text-secondary);">' + escapeHtml(cleanTemplateResidue(unit.matchReason)) + '</p>' +

        keywordsHtml +
        instantBarHtml +
        studyNoteHtml +

        '<div class="unit-details-grid">' +
          '<div>' +
            '<strong style="font-size:0.85rem;color:var(--text-primary);">🎯 本單元核心學習目標</strong>' +
            goalsHtml +
          '</div>' +
          '<div class="edition-compare-box">' +
            '<span class="edition-compare-title">📚 康軒／翰林／南一 版本對照</span>' +
            (compareRows.length > 0 ? compareRows.join("") : '<div>依 108 課綱同年段核心能力指標編排</div>') +
          '</div>' +
        '</div>' +

        fallbackToggleBtnHtml +
        fallbackBoxHtml +
        externalToggleHtml +
        externalLoopHtml +

        '<div class="unit-card-footer">' +
          '<div class="footer-action-group">' +
            '<button type="button" class="btn-outline-brand" data-toggle-add-drawer="' + escapeHtml(unit.id) + '">' +
              '➕ 加入本週計畫' +
            '</button>' +
            '<button type="button" class="btn-weak-toggle ' + (unit.isBookmarkedWeak ? "active" : "") + '" data-toggle-weak="' + escapeHtml(unit.id) + '">' +
              (unit.isBookmarkedWeak ? "🔖 已標記待加強（點擊取消）" : "🔖 標記待加強") +
            '</button>' +
            '<button type="button" class="btn-secondary" data-open-weak-drawer="' + escapeHtml(unit.id) + '">' +
              '📝 ' + (unit.weakNote ? "編輯單元筆記" : "寫單元筆記") +
            '</button>' +
          '</div>' +
          (unit.weakNote ? '<span style="font-size:0.8rem;color:var(--tier2-text);font-weight:700;">📌 筆記：' + escapeHtml(unit.weakNote) + '</span>' : '') +
        '</div>' +

        addPlanDrawerHtml +
        weakNoteDrawerHtml +
      '</article>'
    );
  }

  function renderExploreUnitsList(profile) {
    var summaryEl = document.getElementById("units-results-summary");
    var listEl = document.getElementById("units-list-container");
    if (!summaryEl || !listEl) return;

    var units = window.StudyPlanner.queryUnits(profile, uiState.filters);
    var cdReady = Boolean(window.CURRICULUM_DATA && Array.isArray(window.CURRICULUM_DATA.units) && window.CURRICULUM_DATA.units.length > 0);

    var tier1Count = 0;
    var tier2Count = 0;
    for (var i = 0; i < units.length; i++) {
      if (units[i].matchTier === "tier1") tier1Count++;
      else tier2Count++;
    }

    var isFilteredCustomScope = uiState.filters.examPeriod !== "all" && isCustomScopeForPeriod(profile, uiState.filters.examPeriod);

    summaryEl.innerHTML =
      '<div>共找到 <strong>' + units.length + '</strong> 個符合進度的學習單元' +
      (units.length > 0 ? '（🟢 精準版本對應 <strong>' + tier1Count + '</strong> 個 ／ 🟡 108課綱跨版對照 <strong>' + tier2Count + '</strong> 個）' : '') +
      (isFilteredCustomScope ? ' <span class="custom-scope-badge" style="margin-left:0.35rem;">✏️ 自訂範圍</span>' : '') +
      '</div>' +
      (uiState.filters.keyword || uiState.filters.subject !== "all" || uiState.filters.examPeriod !== "all"
        ? '<button type="button" class="btn-secondary" data-action="reset-explore-filters" style="padding:0.28rem 0.75rem;font-size:0.8rem;">顯示本學期全部單元</button>'
        : '');

    if (!cdReady) {
      listEl.innerHTML =
        '<div class="empty-state-box">' +
          '<div class="empty-state-icon">⏳</div>' +
          '<h3>課綱單元資料庫載入準備中</h3>' +
          '<p style="color:var(--text-secondary);">請確認 <code>data/curriculum.js</code> 已就緒後重新整理頁面。</p>' +
        '</div>';
      return;
    }

    if (units.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state-box">' +
          '<div class="empty-state-icon">🔍</div>' +
          '<h3>目前篩選條件下沒有找到對應單元</h3>' +
          '<p style="color:var(--text-secondary);margin-bottom:1rem;">試著清除搜尋關鍵字，或切換為「全部學期範圍」查看整學期的完整單元清單！</p>' +
          '<button type="button" class="btn-primary" data-action="reset-explore-filters">🔄 顯示整學期全部科目單元</button>' +
        '</div>';
      return;
    }

    listEl.innerHTML = units.map(renderUnitCard).join("");
  }

  function renderExplorePanel() {
    if (!window.StudyPlanner) return;
    var profile = window.StudyPlanner.getActiveProfile();
    renderExploreBanner(profile);
    renderExploreFilters(profile);
    renderExploreUnitsList(profile);
  }

  // =========================================================================
  // 分頁 ②：📝 線上段考與分析 (Hub / Runner / Analytics / Importer)
  // =========================================================================

  function launchQuizSession(config) {
    if (!window.QuizEngine) {
      showToast("⚠️ 刷題引擎尚未載入完成，請稍候重試。");
      return;
    }
    var profile = window.StudyPlanner.getActiveProfile();
    var effInfo = getEffectiveExamInfo(profile);
    var finalConfig = {
      mode: config.mode || "full_exam",
      subject: config.subject || undefined,
      unitId: config.unitId || undefined,
      examPeriod: config.examPeriod || (effInfo && effInfo.examPeriod) || profile.currentExamPeriod || "exam2",
      limit: config.limit || (config.mode === "full_exam" ? 15 : 20),
      instantFeedback: typeof config.instantFeedback === "boolean"
        ? config.instantFeedback
        : uiState.quizSettings.instantFeedback,
      shuffle: config.shuffle !== false
    };

    if (Array.isArray(config.questionIds) && config.questionIds.length > 0) {
      finalConfig.questionIds = config.questionIds.slice();
      finalConfig.limit = config.questionIds.length;
    } else if (Array.isArray(config.customQuestionList) && config.customQuestionList.length > 0) {
      finalConfig.questionIds = config.customQuestionList.map(function (q) { return q.id; }).filter(Boolean);
      finalConfig.limit = finalConfig.questionIds.length;
    }

    var session = window.QuizEngine.startSession(profile.id, finalConfig);

    if (!session || session.error || !Array.isArray(session.questions) || session.questions.length === 0) {
      showToast("⚠️ " + ((session && session.error) || "目前範圍尚無可用考題，可前往「考卷文字匯入器」新增題目！"));
      uiState.quizSubTab = "hub";
      switchTab("quiz");
      return;
    }

    uiState.activeQuiz = {
      sessionId: session.sessionId,
      profileId: profile.id,
      mode: session.mode || finalConfig.mode,
      title: config.title || session.title || "線上段考測驗",
      subtitle: config.subtitle || session.subtitle || "",
      questions: session.questions,
      currentIndex: 0,
      answersMap: {},
      feedbackMap: {},
      instantFeedback: Boolean(session.instantFeedback),
      startedAt: Date.now(),
      elapsedSec: 0,
      finished: false,
      report: null,
      reviewFilter: "all"
    };

    uiState.quizSubTab = "runner";
    startQuizTimer();
    switchTab("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitQuizOption(optIndex) {
    var aq = uiState.activeQuiz;
    if (!aq || aq.finished) return;
    var q = aq.questions[aq.currentIndex];
    if (!q) return;

    if (aq.instantFeedback && Object.prototype.hasOwnProperty.call(aq.feedbackMap, q.id)) {
      return; // 即時詳解模式已鎖定本題
    }

    aq.answersMap[q.id] = optIndex;

    if (aq.instantFeedback && window.QuizEngine && typeof window.QuizEngine.recordAnswer === "function") {
      var res = window.QuizEngine.recordAnswer(aq.profileId, aq.sessionId, q.id, optIndex);
      aq.feedbackMap[q.id] = res || {
        isCorrect: optIndex === q.answerIndex,
        correctIndex: q.answerIndex,
        selectedIndex: optIndex,
        explanation: q.explanation || "",
        trapTip: q.trapTip || ""
      };
      if (aq.feedbackMap[q.id].isCorrect) {
        launchConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.35);
      }
      renderNavBadges();
    }

    renderQuizViewContent();
  }

  function finishActiveQuiz() {
    var aq = uiState.activeQuiz;
    if (!aq || aq.finished) return;

    stopQuizTimer();
    aq.elapsedSec = Math.max(1, Math.floor((Date.now() - aq.startedAt) / 1000));

    var report = null;
    if (window.QuizEngine && typeof window.QuizEngine.finishSession === "function") {
      // 若為手動組裝的直接測驗（未經過 startSession 註冊於 activeSessions），確保每題已記錄
      if (String(aq.sessionId || "").indexOf("sess-direct-") === 0 && typeof window.QuizEngine.recordAnswer === "function") {
        for (var i = 0; i < aq.questions.length; i++) {
          var dq = aq.questions[i];
          if (Object.prototype.hasOwnProperty.call(aq.answersMap, dq.id) && !aq.feedbackMap[dq.id]) {
            aq.feedbackMap[dq.id] = window.QuizEngine.recordAnswer(aq.profileId, aq.sessionId, dq.id, aq.answersMap[dq.id]);
          }
        }
      }
      try {
        report = window.QuizEngine.finishSession(aq.profileId, aq.sessionId, aq.answersMap, aq.elapsedSec);
      } catch (e) {
        report = null;
      }
    }

    // 補齊本地結算報表（確保直接重練或引擎回傳精簡時畫面 100% 完整）
    var correctCount = 0;
    var wrongQuestions = [];
    var conceptMap = {};
    for (var j = 0; j < aq.questions.length; j++) {
      var qItem = aq.questions[j];
      var chosen = Object.prototype.hasOwnProperty.call(aq.answersMap, qItem.id) ? aq.answersMap[qItem.id] : -1;
      var isRight = chosen === qItem.answerIndex;
      if (isRight) correctCount++;
      else wrongQuestions.push(qItem);

      var cTag = qItem.conceptTag || "核心觀念";
      if (!conceptMap[cTag]) conceptMap[cTag] = { concept: cTag, total: 0, correct: 0 };
      conceptMap[cTag].total++;
      if (isRight) conceptMap[cTag].correct++;
    }

    var totalCount = aq.questions.length;
    var computedScore = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    var conceptList = [];
    for (var ck in conceptMap) {
      if (Object.prototype.hasOwnProperty.call(conceptMap, ck)) {
        conceptList.push(conceptMap[ck]);
      }
    }

    var finalReport = {
      score: (report && typeof report.score === "number" && report.totalCount > 0) ? report.score : computedScore,
      correctCount: (report && typeof report.correctCount === "number" && report.totalCount > 0) ? report.correctCount : correctCount,
      totalCount: (report && report.totalCount > 0) ? report.totalCount : totalCount,
      wrongQuestions: (report && Array.isArray(report.wrongQuestions) && report.wrongQuestions.length > 0)
        ? report.wrongQuestions
        : wrongQuestions,
      conceptList: conceptList,
      encouragement: (report && report.encouragement) || (
        computedScore >= 90 ? "🏆 太神啦！段考戰力滿點，觀念穩如泰山！"
        : computedScore >= 70 ? "🌟 表現很棒！把錯題再重練一次就能衝上 95 分！"
        : "💪 每次答錯都是段考前最好的排雷機會，錯題已自動收進錯題資料庫囉！"
      )
    };

    aq.finished = true;
    aq.report = finalReport;

    if (finalReport.score >= 80) {
      launchConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.32);
    }

    renderNavBadges();
    renderQuizPanel();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuizSubnav() {
    var bar = document.getElementById("quiz-subnav-bar");
    if (!bar) return;

    var aq = uiState.activeQuiz;
    var runnerBadge = (aq && !aq.finished)
      ? ' <span class="nav-badge" style="background:#ffbe0b;color:#18143b;border-color:#18143b;">' + (aq.currentIndex + 1) + '/' + aq.questions.length + '</span>'
      : '';

    var items = [
      { id: "hub", label: "🎯 ① 題庫開考中心" },
      { id: "runner", label: "✍️ ② 互動網頁測驗室" + runnerBadge },
      { id: "analytics", label: "📊 ③ 學習分析與弱點雷達" },
      { id: "importer", label: "📥 ④ 考卷文字匯入器" }
    ];

    bar.innerHTML = items.map(function (it) {
      var isAct = uiState.quizSubTab === it.id;
      return (
        '<button type="button" class="quiz-subnav-btn ' + (isAct ? "active" : "") + '" ' +
        'data-quiz-subtab="' + it.id + '" role="tab" aria-selected="' + (isAct ? "true" : "false") + '">' +
          it.label +
        '</button>'
      );
    }).join("");
  }

  function renderQuizHubHtml(profile) {
    var eff = getEffectiveExamInfo(profile);
    var effPeriod = eff.examPeriod || profile.currentExamPeriod || "exam2";
    var summary = getSafeStageSummary(profile, effPeriod);
    var isInstant = uiState.quizSettings.instantFeedback;
    var gradeSem = getGradeShortLabel(profile.grade) + getSemesterShortLabel(profile.semester);
    var examPeriods = getExamPeriodsForStage(profile.stage);
    var isCustomScope = Boolean(eff.isCustomScopeActive || summary.isCustomScope || isCustomScopeForPeriod(profile, effPeriod));
    var effUnitCount = typeof summary.effectiveUnitCount === "number"
      ? summary.effectiveUnitCount
      : getEffectiveUnitIdsList(profile, effPeriod).length;
    var modeBadgeText = formatModeBadgeLabel(eff);

    // 快速切換段考階段膠囊（國中：一段/二段/三段；國小：期中/期末）
    var quickPeriodPillsHtml = examPeriods.map(function (ep) {
      var isAct = ep.id === effPeriod;
      return (
        '<button type="button" class="quick-period-pill ' + (isAct ? "active" : "") + '" ' +
        'data-quick-exam-period="' + escapeHtml(ep.id) + '" aria-pressed="' + (isAct ? "true" : "false") + '">' +
          (isAct ? "🎯 " : "") + escapeHtml(ep.shortName) +
        '</button>'
      );
    }).join("");

    var quickPeriodBarHtml =
      '<div class="quick-period-bar" role="region" aria-label="快速切換段考階段與自訂範圍">' +
        '<div class="quick-period-pills-group">' +
          '<span style="font-size:0.84rem;font-weight:900;color:var(--text-primary);margin-right:0.2rem;">⚡ 切換段考：</span>' +
          quickPeriodPillsHtml +
          (eff.mode === "manual"
            ? '<button type="button" class="quick-period-reset-btn" data-action="switch-exam-auto">🔄 切回自動判斷</button>'
            : '') +
        '</div>' +
        '<div class="quick-period-tools">' +
          '<button type="button" class="btn-outline-brand" style="padding:0.42rem 0.88rem;font-size:0.82rem;" data-action="open-scope-modal">🎯 自訂本次範圍</button>' +
          '<button type="button" class="btn-secondary" style="padding:0.42rem 0.88rem;font-size:0.82rem;" data-action="goto-settings-dates">📅 調整段考日期</button>' +
        '</div>' +
      '</div>';

    var bySubject = Array.isArray(summary.bySubject) ? summary.bySubject : [];
    var subjectCardsHtml = "";

    if (bySubject.length === 0) {
      subjectCardsHtml =
        '<div class="empty-state-box" style="grid-column:1 / -1;">' +
          '<div class="empty-state-icon">📚</div>' +
          '<h3>目前年級／階段尚未預載內建考題</h3>' +
          '<p style="color:var(--text-secondary);margin-bottom:1rem;">切換段考階段（如國一上二段／三段、小五上期中／期末）或點選「🎯 自訂本次範圍」，也可直接用「考卷文字匯入器」貼上學校考卷！</p>' +
          '<div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn-outline-brand" data-action="open-scope-modal">🎯 自訂本次範圍</button>' +
            '<button type="button" class="btn-primary" data-quiz-subtab="importer">📥 前往考卷文字匯入器</button>' +
          '</div>' +
        '</div>';
    } else {
      subjectCardsHtml = bySubject.map(function (s) {
        var meta = getSubjectMeta(profile, s.subject);
        var subjName = s.subjectName || meta.name;
        var subjIcon = s.icon || meta.icon || "📘";
        var acc = typeof s.accuracy === "number" ? Math.round(s.accuracy) : 0;
        var hasQ = (s.totalQuestions || 0) > 0;

        return (
          '<article class="quiz-subject-card" data-subject="' + escapeHtml(s.subject) + '">' +
            '<div class="quiz-subj-head">' +
              '<div class="quiz-subj-name">' +
                '<span aria-hidden="true">' + escapeHtml(subjIcon) + '</span>' +
                '<span>' + escapeHtml(subjName) + '</span>' +
              '</div>' +
              (s.wrongCount > 0
                ? '<span class="badge" style="background:var(--danger-bg);color:var(--danger-text);border-color:var(--danger-border);">⚡ 待複習 ' + s.wrongCount + ' 題</span>'
                : (s.hasStudyNotes ? '<span class="badge badge-tier1">⚡ 含速讀重點</span>' : '')) +
            '</div>' +

            '<div class="quiz-subj-metrics">' +
              '<div class="quiz-metric-chip">' +
                '<span class="quiz-metric-val">' + (s.totalQuestions || 0) + '</span>' +
                '<span class="quiz-metric-lbl">預載題數</span>' +
              '</div>' +
              '<div class="quiz-metric-chip">' +
                '<span class="quiz-metric-val">' + (s.attempted || 0) + '</span>' +
                '<span class="quiz-metric-lbl">已作答數</span>' +
              '</div>' +
              '<div class="quiz-metric-chip">' +
                '<span class="quiz-metric-val">' + (s.attempted > 0 ? acc + '%' : '--') + '</span>' +
                '<span class="quiz-metric-lbl">正確率</span>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;color:var(--text-secondary);margin-bottom:0.25rem;">' +
                '<span>熟練度進度</span>' +
                '<span>' + (s.attempted > 0 ? acc + '% 正確率' : '尚未開考') + '</span>' +
              '</div>' +
              '<div class="accuracy-bar-track"><div class="accuracy-bar-fill" style="width:' + (s.attempted > 0 ? acc : 0) + '%;"></div></div>' +
            '</div>' +

            '<div class="quiz-subj-actions">' +
              (hasQ
                ? '<button type="button" class="btn-primary" style="flex:1;padding:0.5rem 0.85rem;font-size:0.86rem;" data-start-subject-quiz="' + escapeHtml(s.subject) + '">📝 開始單科測驗</button>'
                : '<button type="button" class="btn-secondary" style="flex:1;padding:0.5rem 0.85rem;font-size:0.84rem;" data-quiz-subtab="importer">📥 匯入本科考卷</button>') +
              (s.wrongCount > 0
                ? '<button type="button" class="btn-outline-brand" style="padding:0.48rem 0.78rem;font-size:0.82rem;" data-start-subject-wrong="' + escapeHtml(s.subject) + '">🔥 錯題(' + s.wrongCount + ')</button>'
                : '') +
              '<button type="button" class="btn-secondary" style="padding:0.48rem 0.75rem;font-size:0.82rem;" data-goto-subject-explore="' + escapeHtml(s.subject) + '" title="前往本科目免登入速讀重點">📖 重點</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    return (
      '<div class="quiz-hub-hero">' +
        '<div class="quiz-hub-hero-top">' +
          '<div>' +
            '<div class="auto-stage-badge-row">' +
              '<span class="auto-stage-badge">' + escapeHtml(modeBadgeText + "：" + (eff.badgeText || eff.periodLabel)) + '</span>' +
              (eff.countdownText ? '<span class="countdown-sticker-badge">⏳ ' + escapeHtml(eff.countdownText) + '</span>' : '') +
              (isCustomScope ? '<span class="custom-scope-badge">✏️ 已自訂範圍（共 ' + effUnitCount + ' 單元）</span>' : '') +
              '<span class="stage-pill">' + escapeHtml(profile.avatar + " " + profile.nickname + "｜" + shortenSchoolName(profile.schoolName) + " " + gradeSem) + '</span>' +
            '</div>' +
            '<h2 class="quiz-hub-title">📝 線上段考刷題中心（免登入・自動記錄・錯題入庫）</h2>' +
            '<p class="quiz-hub-desc">本階段已整合 <strong>' + (summary.totalQuestions || 0) + ' 題</strong>互動考卷（涵蓋 ' + effUnitCount + ' 個單元）｜累計已作答 <strong>' + (summary.attemptedQuestions || 0) + ' 題</strong>｜已攻克 <strong>' + (summary.masteredQuestions || 0) + ' 題</strong>｜待複習錯題 <strong>' + (summary.wrongPendingCount || 0) + ' 題</strong></p>' +
          '</div>' +
        '</div>' +

        quickPeriodBarHtml +

        '<div class="quiz-hub-controls">' +
          '<div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">' +
            '<span style="font-size:0.85rem;font-weight:800;color:var(--text-primary);">作答回饋模式：</span>' +
            '<div class="quiz-mode-switch" role="group" aria-label="切換作答回饋模式">' +
              '<button type="button" class="quiz-mode-opt ' + (isInstant ? "active" : "") + '" data-set-instant-mode="true">⚡ 即時顯示詳解</button>' +
              '<button type="button" class="quiz-mode-opt ' + (!isInstant ? "active" : "") + '" data-set-instant-mode="false">⏱️ 模擬考交卷看分</button>' +
            '</div>' +
          '</div>' +

          '<div class="quiz-hub-cta-group">' +
            '<button type="button" class="btn-quiz-cta" data-action="start-full-exam">🚀 全科段考模擬考（15題）</button>' +
            '<button type="button" class="btn-outline-brand" data-action="start-wrong-review">🔥 專屬錯題特訓（' + (summary.wrongPendingCount || 0) + '題）</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="quiz-subject-bento-grid">' + subjectCardsHtml + '</div>'
    );
  }

  function renderQuizResultHtml(profile, aq) {
    var rep = aq.report || { score: 0, correctCount: 0, totalCount: aq.questions.length, wrongQuestions: [], conceptList: [], encouragement: "" };
    var wrongCount = rep.wrongQuestions ? rep.wrongQuestions.length : 0;

    var conceptBarsHtml = "";
    if (Array.isArray(rep.conceptList) && rep.conceptList.length > 0) {
      conceptBarsHtml =
        '<div class="analytics-section-card">' +
          '<h3 class="analytics-section-title">🎯 本次各知識點得分診斷</h3>' +
          '<div class="subject-bar-list">' +
            rep.conceptList.map(function (c) {
              var pct = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
              var barColor = pct >= 80 ? "linear-gradient(90deg,#059669,#84cc16)" : (pct >= 50 ? "linear-gradient(90deg,#f59e0b,#eab308)" : "linear-gradient(90deg,#e11d48,#fb7185)");
              return (
                '<div class="subject-bar-row">' +
                  '<div class="subject-bar-head">' +
                    '<span>📌 ' + escapeHtml(c.concept) + '</span>' +
                    '<span>' + c.correct + ' / ' + c.total + ' 題（' + pct + '%）</span>' +
                  '</div>' +
                  '<div class="accuracy-bar-track"><div class="accuracy-bar-fill" style="width:' + pct + '%;background:' + barColor + ';"></div></div>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>';
    }

    var reviewFilter = aq.reviewFilter || "all";
    var reviewItemsHtml = aq.questions.map(function (q, idx) {
      var chosen = Object.prototype.hasOwnProperty.call(aq.answersMap, q.id) ? aq.answersMap[q.id] : -1;
      var isRight = chosen === q.answerIndex;
      if (reviewFilter === "wrong" && isRight) return "";

      var opts = Array.isArray(q.options) ? q.options : [];
      var chosenText = chosen >= 0 && opts[chosen] !== undefined
        ? "(" + OPTION_LETTERS[chosen] + ") " + opts[chosen]
        : "未作答";
      var correctText = opts[q.answerIndex] !== undefined
        ? "(" + OPTION_LETTERS[q.answerIndex] + ") " + opts[q.answerIndex]
        : "(" + OPTION_LETTERS[q.answerIndex] + ")";
      var subjMeta = getSubjectMeta(profile, q.subject);

      return (
        '<div class="quiz-review-item ' + (isRight ? "" : "review-wrong") + '" data-subject="' + escapeHtml(q.subject) + '">' +
          '<div class="unit-badges-left" style="margin-bottom:0.5rem;">' +
            '<span class="badge ' + (isRight ? "badge-tier1" : "") + '" style="' + (!isRight ? "background:var(--danger-bg);color:var(--danger-text);border-color:var(--danger-border);" : "") + '">' +
              (isRight ? "✅ 第 " + (idx + 1) + " 題 答對" : "❌ 第 " + (idx + 1) + " 題 答錯（已收進錯題庫）") +
            '</span>' +
            '<span class="badge badge-subject">' + escapeHtml(subjMeta.icon + " " + subjMeta.name) + '</span>' +
            (q.conceptTag ? '<span class="badge badge-exam">📌 ' + escapeHtml(q.conceptTag) + '</span>' : '') +
          '</div>' +
          '<p class="wrong-q-stem" style="margin-bottom:0.65rem;">' + escapeHtml(q.stem) + '</p>' +
          '<div class="wrong-compare-box" style="margin-bottom:0.65rem;">' +
            '<div class="' + (isRight ? "correct-ans-pill" : "wrong-ans-pill") + '">你的作答：' + escapeHtml(chosenText) + '</div>' +
            '<div class="correct-ans-pill">正確答案：' + escapeHtml(correctText) + '</div>' +
          '</div>' +
          (q.explanation ? '<div class="wrong-q-explanation"><strong>📖 詳解：</strong>' + escapeHtml(q.explanation) + '</div>' : '') +
          (q.trapTip ? '<div class="quiz-trap-callout">⚠️ 易錯提醒：' + escapeHtml(q.trapTip) + '</div>' : '') +
        '</div>'
      );
    }).join("");

    if (!reviewItemsHtml.trim()) {
      reviewItemsHtml = '<div class="empty-state-box"><div class="empty-state-icon">🎉</div><h3>本次測驗零錯題！太厲害了！</h3></div>';
    }

    return (
      '<div class="quiz-runner-shell">' +
        '<div class="quiz-result-hero">' +
          '<div class="quiz-score-circle">' +
            '<span class="quiz-score-num">' + rep.score + '</span>' +
            '<span class="quiz-score-unit">分 / 100</span>' +
          '</div>' +
          '<div style="flex:1;min-width:240px;">' +
            '<h2 style="margin:0 0 0.3rem;font-size:1.35rem;font-weight:900;">🏁 ' + escapeHtml(aq.title) + ' — 測驗結算成績單</h2>' +
            '<p style="margin:0 0 0.65rem;font-size:0.95rem;font-weight:700;color:var(--brand-text);">' + escapeHtml(rep.encouragement) + '</p>' +
            '<div class="plan-stat-pills" style="margin-bottom:0.9rem;">' +
              '<span class="stat-pill">✅ 答對：' + rep.correctCount + ' / ' + rep.totalCount + ' 題</span>' +
              '<span class="stat-pill">❌ 錯題：' + wrongCount + ' 題</span>' +
              '<span class="stat-pill">⏱️ 耗時：' + formatDuration(aq.elapsedSec) + '</span>' +
            '</div>' +
            '<div style="display:flex;gap:0.55rem;flex-wrap:wrap;">' +
              (wrongCount > 0
                ? '<button type="button" class="btn-quiz-cta" data-action="retry-session-wrong">🔥 一鍵重練本次錯題（' + wrongCount + ' 題）</button>'
                : '') +
              '<button type="button" class="btn-primary" data-quiz-subtab="analytics">📊 查看學習分析雷達</button>' +
              '<button type="button" class="btn-outline-brand" data-action="goto-weak">⚡ 前往錯題資料庫</button>' +
              '<button type="button" class="btn-secondary" data-quiz-subtab="hub">🔄 回開考中心</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        conceptBarsHtml +

        '<div class="wrong-db-section-header">' +
          '<h3>📖 逐題解析檢討</h3>' +
          '<div class="exam-segmented">' +
            '<button type="button" class="exam-seg-btn ' + (reviewFilter === "all" ? "active" : "") + '" data-review-filter="all">全部題目 (' + aq.questions.length + ')</button>' +
            '<button type="button" class="exam-seg-btn ' + (reviewFilter === "wrong" ? "active" : "") + '" data-review-filter="wrong">僅看答錯題 (' + wrongCount + ')</button>' +
          '</div>' +
        '</div>' +
        '<div class="quiz-review-list">' + reviewItemsHtml + '</div>' +
      '</div>'
    );
  }

  function renderQuizRunnerHtml(profile) {
    var aq = uiState.activeQuiz;
    if (!aq || !Array.isArray(aq.questions) || aq.questions.length === 0) {
      return (
        '<div class="empty-state-box">' +
          '<div class="empty-state-icon">✍️</div>' +
          '<h3>目前尚未進行測驗</h3>' +
          '<p style="color:var(--text-secondary);max-width:520px;margin:0 auto 1.2rem;">選擇下方任一方式立刻開始站內互動刷題！支援鍵盤 1–4 / A–D 快速作答、即時詳解與自動錯題收錄。</p>' +
          '<div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn-quiz-cta" data-action="start-full-exam">🚀 全科段考模擬考（15題）</button>' +
            '<button type="button" class="btn-primary" data-quiz-subtab="hub">🎯 挑選單科開考</button>' +
            '<button type="button" class="btn-outline-brand" data-action="start-wrong-review">🔥 專屬錯題特訓</button>' +
          '</div>' +
        '</div>'
      );
    }

    if (aq.finished) {
      return renderQuizResultHtml(profile, aq);
    }

    var q = aq.questions[aq.currentIndex];
    var total = aq.questions.length;
    var answeredCount = Object.keys(aq.answersMap).length;
    var pct = Math.round(((aq.currentIndex + 1) / total) * 100);
    var selectedIdx = Object.prototype.hasOwnProperty.call(aq.answersMap, q.id) ? aq.answersMap[q.id] : -1;
    var feedback = aq.feedbackMap[q.id] || null;
    var isLocked = aq.instantFeedback && Boolean(feedback);
    var subjMeta = getSubjectMeta(profile, q.subject);

    var dotsHtml = aq.questions.map(function (item, idx) {
      var cls = "quiz-q-dot";
      if (idx === aq.currentIndex) cls += " is-current";
      else if (aq.feedbackMap[item.id]) {
        cls += aq.feedbackMap[item.id].isCorrect ? " is-correct" : " is-wrong";
      } else if (Object.prototype.hasOwnProperty.call(aq.answersMap, item.id)) {
        cls += " is-answered";
      }
      return '<button type="button" class="' + cls + '" data-jump-quiz-q="' + idx + '" title="跳至第 ' + (idx + 1) + ' 題">' + (idx + 1) + '</button>';
    }).join("");

    var opts = Array.isArray(q.options) ? q.options : [];
    var optionsHtml = opts.map(function (optText, idx) {
      var letter = OPTION_LETTERS[idx] || String(idx + 1);
      var btnCls = "quiz-option-btn";
      if (isLocked) {
        if (idx === feedback.correctIndex) btnCls += " is-correct";
        else if (idx === selectedIdx && !feedback.isCorrect) btnCls += " is-wrong";
      } else if (idx === selectedIdx) {
        btnCls += " is-selected";
      }

      return (
        '<button type="button" class="' + btnCls + '" data-select-quiz-opt="' + idx + '"' + (isLocked ? " disabled" : "") + '>' +
          '<span class="quiz-option-key">' + letter + '</span>' +
          '<span style="flex:1;">' + escapeHtml(optText) + '</span>' +
          (isLocked && idx === feedback.correctIndex ? '<span style="font-weight:900;">✅ 正解</span>' : '') +
          (isLocked && idx === selectedIdx && !feedback.isCorrect ? '<span style="font-weight:900;">❌ 你的選擇</span>' : '') +
        '</button>'
      );
    }).join("");

    var feedbackHtml = "";
    if (isLocked && feedback) {
      feedbackHtml =
        '<div class="quiz-feedback-box ' + (feedback.isCorrect ? "feedback-correct" : "feedback-wrong") + '">' +
          '<h4 class="quiz-feedback-title">' +
            (feedback.isCorrect
              ? "🎉 答對了！觀念超穩固！"
              : "💡 答錯了（正解為 " + OPTION_LETTERS[feedback.correctIndex] + "）— 已自動收錄進「⚡ 錯題資料庫」！") +
          '</h4>' +
          '<div class="quiz-explanation-body">' +
            '<strong>📖 詳細解題步驟：</strong>' + escapeHtml(feedback.explanation || q.explanation || "請核對本單元核心重點與公式。") +
          '</div>' +
          ((feedback.trapTip || q.trapTip)
            ? '<div class="quiz-trap-callout">⚠️ 陷阱提醒：' + escapeHtml(feedback.trapTip || q.trapTip) + '</div>'
            : '') +
        '</div>';
    }

    var isLast = aq.currentIndex === total - 1;

    return (
      '<div class="quiz-runner-shell">' +
        '<div class="quiz-runner-topbar">' +
          '<div class="quiz-topbar-row">' +
            '<div>' +
              '<strong style="font-size:1.05rem;">' + escapeHtml(aq.title) + '</strong>' +
              '<span class="badge badge-exam" style="margin-left:0.5rem;">' + (aq.instantFeedback ? "⚡ 即時詳解" : "⏱️ 模擬考模式") + '</span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">' +
              '<span id="quiz-timer-display" class="quiz-timer-pill">⏱️ ' + formatDuration(aq.elapsedSec) + '</span>' +
              '<span class="badge badge-tier3">第 ' + (aq.currentIndex + 1) + ' / ' + total + ' 題（已答 ' + answeredCount + '）</span>' +
              '<button type="button" class="btn-secondary" style="padding:0.32rem 0.72rem;font-size:0.8rem;" data-action="exit-quiz-runner">結束測驗</button>' +
            '</div>' +
          '</div>' +
          '<div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="quiz-q-dots">' + dotsHtml + '</div>' +
        '</div>' +

        '<article class="quiz-question-card" data-subject="' + escapeHtml(q.subject) + '">' +
          '<div class="unit-badges-left">' +
            '<span class="badge badge-subject">' + escapeHtml(subjMeta.icon + " " + subjMeta.name) + '</span>' +
            (q.conceptTag ? '<span class="badge badge-exam">📌 ' + escapeHtml(q.conceptTag) + '</span>' : '') +
            '<span class="badge badge-tier2">' + escapeHtml(getDifficultyBadgeText(q.difficulty)) + '</span>' +
            (q.sourceLabel ? '<span class="badge badge-time">📄 ' + escapeHtml(q.sourceLabel) + '</span>' : '') +
          '</div>' +

          '<div class="quiz-stem-text">' + (aq.currentIndex + 1) + '. ' + escapeHtml(q.stem) + '</div>' +
          '<div class="quiz-options-grid">' + optionsHtml + '</div>' +
          feedbackHtml +
        '</article>' +

        '<div class="quiz-runner-footer">' +
          '<button type="button" class="btn-secondary" data-action="quiz-prev-q"' + (aq.currentIndex === 0 ? ' disabled style="opacity:0.5;"' : '') + '>⬅️ 上一題</button>' +
          '<span class="quiz-hotkey-hint">⌨️ 快捷鍵：按 1–4 或 A–D 作答 ｜ Enter 下一題</span>' +
          '<div style="display:flex;gap:0.55rem;flex-wrap:wrap;">' +
            (!isLast
              ? '<button type="button" class="btn-primary" data-action="quiz-next-q">下一題 ➡️</button>'
              : '') +
            ((isLast || !aq.instantFeedback)
              ? '<button type="button" class="btn-quiz-cta" data-action="quiz-finish">🏁 交卷批改看成績</button>'
              : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderQuizAnalyticsHtml(profile) {
    var analytics = (window.QuizEngine && typeof window.QuizEngine.getAnalytics === "function")
      ? window.QuizEngine.getAnalytics(profile.id)
      : {
          totalAttempts: 0,
          totalAnswered: 0,
          totalCorrect: 0,
          overallAccuracy: 0,
          masteredCount: 0,
          pendingWrongCount: 0,
          subjectBreakdown: [],
          weakUnits: [],
          recentAttempts: []
        };

    var accVal = analytics.totalAnswered > 0 ? Math.round(analytics.overallAccuracy || 0) + "%" : "--";

    var subjBarsHtml = "";
    var subjList = Array.isArray(analytics.subjectBreakdown) ? analytics.subjectBreakdown : [];
    if (subjList.length === 0) {
      subjBarsHtml = '<p style="margin:0;color:var(--text-muted);font-size:0.88rem;">尚無答題紀錄，完成第一次測驗後將自動繪製各科正確率雷達條！</p>';
    } else {
      subjBarsHtml = '<div class="subject-bar-list">' +
        subjList.map(function (s) {
          var meta = getSubjectMeta(profile, s.subject);
          var answered = s.answered || s.attempted || 0;
          var pct = answered > 0 ? Math.round(s.accuracy || 0) : 0;
          return (
            '<div class="subject-bar-row" data-subject="' + escapeHtml(s.subject) + '">' +
              '<div class="subject-bar-head">' +
                '<span>' + escapeHtml((s.icon || meta.icon) + " " + (s.subjectName || meta.name)) + '</span>' +
                '<span>' + (answered > 0 ? ('答對 ' + (s.correct || 0) + '/' + answered + ' 題（<strong>' + pct + '%</strong>）') : '尚未作答') + '</span>' +
              '</div>' +
              '<div class="accuracy-bar-track"><div class="accuracy-bar-fill" style="width:' + pct + '%;"></div></div>' +
            '</div>'
          );
        }).join("") +
      '</div>';
    }

    var weakUnitsHtml = "";
    var weakUnits = Array.isArray(analytics.weakUnits) ? analytics.weakUnits : [];
    if (weakUnits.length === 0) {
      weakUnitsHtml =
        '<div style="text-align:center;padding:1.25rem;color:var(--text-muted);font-size:0.9rem;">' +
          '🌟 目前尚無高錯誤率弱點單元！多做幾回模擬考，系統會自動幫你揪出最需加強的觀念。' +
        '</div>';
    } else {
      weakUnitsHtml = '<div class="weak-unit-rank-list">' +
        weakUnits.slice(0, 6).map(function (wu, idx) {
          var meta = getSubjectMeta(profile, wu.subject);
          var concepts = Array.isArray(wu.topConcepts) ? wu.topConcepts.join("、") : "";
          return (
            '<div class="weak-unit-rank-item" data-subject="' + escapeHtml(wu.subject) + '">' +
              '<div style="flex:1;min-width:200px;">' +
                '<div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.25rem;">' +
                  '<span class="badge" style="background:var(--danger-bg);color:var(--danger-text);border-color:var(--danger-border);">#' + (idx + 1) + ' 錯 ' + wu.wrongCount + ' 次</span>' +
                  '<span class="badge badge-subject">' + escapeHtml(meta.icon + " " + (wu.subjectName || meta.name)) + '</span>' +
                  '<span class="badge badge-exam">正確率 ' + Math.round(wu.accuracy || 0) + '%</span>' +
                '</div>' +
                '<strong style="display:block;font-size:0.95rem;">' + escapeHtml(wu.unitTitle || wu.unitId) + '</strong>' +
                (concepts ? '<span style="font-size:0.8rem;color:var(--text-secondary);">易錯知識點：' + escapeHtml(concepts) + '</span>' : '') +
              '</div>' +
              '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
                '<button type="button" class="btn-outline-brand" style="padding:0.38rem 0.78rem;font-size:0.8rem;" data-smart-plan-unit="' + escapeHtml(wu.unitId) + '">📅 排入本週計畫</button>' +
                '<button type="button" class="btn-primary" style="padding:0.38rem 0.78rem;font-size:0.8rem;" data-start-unit-quiz="' + escapeHtml(wu.unitId) + '">📝 重練本單元</button>' +
              '</div>' +
            '</div>'
          );
        }).join("") +
      '</div>';
    }

    var recentHtml = "";
    var recent = Array.isArray(analytics.recentAttempts) ? analytics.recentAttempts : [];
    if (recent.length === 0) {
      recentHtml =
        '<div style="text-align:center;padding:1.25rem;color:var(--text-muted);font-size:0.9rem;">' +
          '🕒 還沒有測驗紀錄喔！<button type="button" class="btn-primary" style="margin-left:0.6rem;padding:0.35rem 0.85rem;font-size:0.82rem;" data-action="start-full-exam">🚀 立即開始第一次測驗</button>' +
        '</div>';
    } else {
      recentHtml = '<div class="recent-attempts-list">' +
        recent.slice(0, 10).map(function (att) {
          var score = Math.round(att.score || 0);
          var pillCls = score >= 80 ? "score-pill-high" : (score >= 60 ? "score-pill-mid" : "score-pill-low");
          return (
            '<div class="attempt-row-card">' +
              '<div>' +
                '<strong style="display:block;font-size:0.95rem;">' + escapeHtml(att.title || "線上段考測驗") + '</strong>' +
                '<span style="font-size:0.8rem;color:var(--text-muted);">🕒 ' + escapeHtml(formatDateTimeShort(att.timestamp)) + ' ｜ 答對 ' + (att.correctCount || 0) + '/' + (att.totalCount || 0) + ' 題 ｜ 耗時 ' + formatDuration(att.durationSec || 0) + '</span>' +
              '</div>' +
              '<span class="score-pill ' + pillCls + '">' + score + ' 分</span>' +
            '</div>'
          );
        }).join("") +
      '</div>';
    }

    return (
      '<div class="kpi-bento-grid">' +
        '<div class="kpi-bento-card" style="--kpi-stripe:linear-gradient(90deg,#7c3aed,#ec4899);">' +
          '<span class="kpi-label">📝 總測驗次數</span>' +
          '<span class="kpi-value">' + (analytics.totalAttempts || 0) + ' 次</span>' +
          '<span class="kpi-sub">自動記錄於本機學習庫</span>' +
        '</div>' +
        '<div class="kpi-bento-card" style="--kpi-stripe:linear-gradient(90deg,#2563eb,#06b6d4);">' +
          '<span class="kpi-label">✍️ 累計作答題數</span>' +
          '<span class="kpi-value">' + (analytics.totalAnswered || 0) + ' 題</span>' +
          '<span class="kpi-sub">答對 ' + (analytics.totalCorrect || 0) + ' 題</span>' +
        '</div>' +
        '<div class="kpi-bento-card" style="--kpi-stripe:linear-gradient(90deg,#059669,#84cc16);">' +
          '<span class="kpi-label">🎯 整體平均正確率</span>' +
          '<span class="kpi-value">' + accVal + '</span>' +
          '<span class="kpi-sub">已攻克精熟 ' + (analytics.masteredCount || 0) + ' 題</span>' +
        '</div>' +
        '<div class="kpi-bento-card" style="--kpi-stripe:linear-gradient(90deg,#f43f5e,#f97316);">' +
          '<span class="kpi-label">⚡ 待攻克錯題數</span>' +
          '<span class="kpi-value">' + (analytics.pendingWrongCount || 0) + ' 題</span>' +
          '<span class="kpi-sub">連對 2 次即自動晉升已攻克</span>' +
        '</div>' +
      '</div>' +

      '<div class="analytics-grid-2">' +
        '<div class="analytics-section-card" style="margin-bottom:0;">' +
          '<h3 class="analytics-section-title">📈 各科正確率色塊雷達</h3>' +
          subjBarsHtml +
        '</div>' +
        '<div class="analytics-section-card" style="margin-bottom:0;">' +
          '<h3 class="analytics-section-title">🔥 最需加強知識點／單元排行</h3>' +
          weakUnitsHtml +
        '</div>' +
      '</div>' +

      '<div class="analytics-section-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.85rem;">' +
          '<h3 class="analytics-section-title" style="margin:0;">🕒 最近測驗紀錄清單</h3>' +
          '<button type="button" class="btn-outline-brand" style="padding:0.35rem 0.85rem;font-size:0.82rem;" data-quiz-subtab="hub">🎯 繼續刷題衝分</button>' +
        '</div>' +
        recentHtml +
      '</div>'
    );
  }

  function ensureImporterDefaults(profile) {
    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var validSubj = subjects.some(function (s) { return s.id === uiState.importer.subject; });
    if (!validSubj) {
      uiState.importer.subject = subjects[0] ? subjects[0].id : "math";
    }
    var matchingUnits = window.StudyPlanner.queryUnits(profile, {
      subject: uiState.importer.subject,
      examPeriod: "all",
      keyword: ""
    });
    var validUnit = matchingUnits.some(function (u) { return u.id === uiState.importer.unitId; });
    if (!validUnit) {
      var preferred = matchingUnits.find(function (u) { return u.examPeriod === profile.currentExamPeriod; }) || matchingUnits[0];
      uiState.importer.unitId = preferred ? preferred.id : "";
    }
    if (!uiState.importer.sourceLabel) {
      uiState.importer.sourceLabel = shortenSchoolName(profile.schoolName) + " 自訂匯入考卷";
    }
    return { subjects: subjects, units: matchingUnits };
  }

  function runImporterPreview(profile) {
    if (!window.ExamImporter || typeof window.ExamImporter.parseRawText !== "function") {
      showToast("⚠️ 考卷解析器尚未載入完成。");
      return null;
    }
    var rawText = (uiState.importer.rawText || "").trim();
    if (!rawText) {
      uiState.importer.previewResult = null;
      return null;
    }
    var subjId = uiState.importer.subject || "math";
    var pubId = (profile.editions && profile.editions[subjId]) || "hanlin";
    var res = window.ExamImporter.parseRawText(rawText, {
      stage: profile.stage,
      grade: profile.grade,
      semester: profile.semester,
      examPeriod: profile.currentExamPeriod || "exam2",
      subject: subjId,
      unitId: uiState.importer.unitId || "",
      publisher: pubId,
      sourceLabel: uiState.importer.sourceLabel || (shortenSchoolName(profile.schoolName) + " 自訂考卷")
    });
    uiState.importer.previewResult = res;
    return res;
  }

  function renderQuizImporterHtml(profile) {
    var lists = ensureImporterDefaults(profile);
    var subjectOpts = lists.subjects.map(function (s) {
      return '<option value="' + escapeHtml(s.id) + '"' + (uiState.importer.subject === s.id ? " selected" : "") + '>' + escapeHtml(s.icon + " " + s.name) + '</option>';
    }).join("");

    var unitOpts = lists.units.length > 0
      ? lists.units.map(function (u) {
          return '<option value="' + escapeHtml(u.id) + '"' + (uiState.importer.unitId === u.id ? " selected" : "") + '>' + escapeHtml("[" + u.examPeriodShortName + "] " + u.displayTitle) + '</option>';
        }).join("")
      : '<option value="">目前科目通用單元</option>';

    var preview = uiState.importer.previewResult;
    var previewHtml = "";

    if (!preview) {
      previewHtml =
        '<div class="empty-state-box" style="padding:2rem 1.2rem;">' +
          '<div class="empty-state-icon">✨</div>' +
          '<h4 style="margin:0 0 0.4rem;">即時考卷解析預覽區</h4>' +
          '<p style="margin:0 0 1rem;font-size:0.86rem;color:var(--text-secondary);">點左側「✨ 載入示範考卷」立即體驗，或從學校 PDF／Word 考卷直接複製貼上，系統會自動拆出題幹、ABCD 選項、解答與解析！</p>' +
          '<button type="button" class="btn-outline-brand" data-action="load-sample-exam">✨ 載入示範考卷試試看</button>' +
        '</div>';
    } else {
      var parsedQs = Array.isArray(preview.questions) ? preview.questions : [];
      var warnings = Array.isArray(preview.warnings) ? preview.warnings : [];
      var stats = preview.stats || { parsedCount: parsedQs.length, withAnswerCount: parsedQs.length };

      var warnHtml = warnings.length > 0
        ? '<div class="importer-warning-box">⚠️ 解析提醒：' + escapeHtml(warnings.join("；")) + '</div>'
        : "";

      var cardsHtml = parsedQs.length > 0
        ? '<div class="importer-preview-list">' +
            parsedQs.map(function (pq, idx) {
              var opts = Array.isArray(pq.options) ? pq.options : [];
              return (
                '<div class="importer-preview-card">' +
                  '<div style="display:flex;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;flex-wrap:wrap;">' +
                    '<strong>第 ' + (idx + 1) + ' 題</strong>' +
                    '<span class="badge badge-tier1">正解：(' + (OPTION_LETTERS[pq.answerIndex] || "A") + ')</span>' +
                  '</div>' +
                  '<p style="margin:0 0 0.45rem;font-size:0.9rem;font-weight:700;">' + escapeHtml(pq.stem) + '</p>' +
                  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.3rem;font-size:0.82rem;color:var(--text-secondary);">' +
                    opts.map(function (o, oIdx) {
                      var isAns = oIdx === pq.answerIndex;
                      return '<div style="' + (isAns ? "color:var(--tier1-text);font-weight:800;" : "") + '">(' + OPTION_LETTERS[oIdx] + ') ' + escapeHtml(o) + '</div>';
                    }).join("") +
                  '</div>' +
                  (pq.explanation ? '<p style="margin:0.45rem 0 0;font-size:0.8rem;color:var(--text-muted);">📖 解析：' + escapeHtml(pq.explanation) + '</p>' : '') +
                '</div>'
              );
            }).join("") +
          '</div>'
        : '<p style="color:var(--danger-text);font-weight:700;">尚未偵測到符合格式的選擇題，請確認包含題號（如 1.）與四個選項 (A)(B)(C)(D)。</p>';

      previewHtml =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">' +
          '<strong style="font-size:1rem;">🔍 解析結果：成功辨識 ' + stats.parsedCount + ' 題（含解答 ' + stats.withAnswerCount + ' 題）</strong>' +
        '</div>' +
        warnHtml +
        cardsHtml +
        (parsedQs.length > 0
          ? '<div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap;">' +
              '<button type="button" class="btn-quiz-cta" style="flex:1;" data-action="commit-imported-questions">💾 確認寫入題庫並可立刻開考（' + parsedQs.length + ' 題）</button>' +
            '</div>'
          : '');
    }

    var justImportedBanner = uiState.importer.lastImportedCount > 0
      ? '<div class="auto-stage-strip" style="margin-top:0;margin-bottom:1.15rem;">' +
          '<div class="auto-stage-left">' +
            '<p class="auto-stage-text">🎉 剛成功寫入 <strong>' + uiState.importer.lastImportedCount + ' 題</strong>自訂考卷進本地資料庫！現在就能馬上開考並自動記錄錯題！</p>' +
          '</div>' +
          '<button type="button" class="btn-quiz-cta" data-action="start-last-imported">🚀 立刻開考剛匯入的題目</button>' +
        '</div>'
      : "";

    // 列出使用者已自訂匯入的題目供管理
    var customQs = [];
    if (window.QuizEngine && typeof window.QuizEngine.getAllQuestions === "function") {
      var allProfileQs = window.QuizEngine.getAllQuestions({ stage: profile.stage, grade: profile.grade });
      customQs = allProfileQs.filter(function (q) {
        return Boolean(q.isCustom) || String(q.id || "").indexOf("custom-") === 0;
      });
    }

    var customManageHtml = customQs.length > 0
      ? '<div class="analytics-section-card" style="margin-top:1.25rem;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.8rem;">' +
            '<h3 class="analytics-section-title" style="margin:0;">🗂️ 本年級已匯入的自訂考卷題庫（共 ' + customQs.length + ' 題）</h3>' +
            '<button type="button" class="btn-primary" style="padding:0.4rem 0.9rem;font-size:0.84rem;" data-action="start-all-custom-quiz">📝 開考全部自訂題目</button>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:0.55rem;">' +
            customQs.slice(0, 12).map(function (cq) {
              var sMeta = getSubjectMeta(profile, cq.subject);
              return (
                '<div class="attempt-row-card">' +
                  '<div style="flex:1;min-width:200px;">' +
                    '<span class="badge badge-subject" style="margin-right:0.4rem;">' + escapeHtml(sMeta.icon + " " + sMeta.name) + '</span>' +
                    '<span style="font-size:0.88rem;font-weight:700;">' + escapeHtml(String(cq.stem || "").slice(0, 68)) + (String(cq.stem || "").length > 68 ? "…" : "") + '</span>' +
                  '</div>' +
                  '<button type="button" class="btn-secondary" style="padding:0.28rem 0.65rem;font-size:0.78rem;color:var(--danger-text);" data-delete-custom-q="' + escapeHtml(cq.id) + '">🗑️ 刪除</button>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</div>'
      : "";

    return (
      justImportedBanner +
      '<div class="importer-layout">' +
        '<div class="importer-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.85rem;">' +
            '<h3 style="margin:0;font-size:1.15rem;font-weight:900;">📥 貼上學校考卷文字 ➔ 秒變互動網頁題庫</h3>' +
            '<button type="button" class="btn-study-note-toggle" data-action="load-sample-exam">✨ 載入示範考卷</button>' +
          '</div>' +
          '<p style="margin:0 0 0.9rem;font-size:0.85rem;color:var(--text-secondary);">支援台灣段考常見格式：<code>1.</code> / <code>(1)</code>、選項 <code>(A)(B)(C)(D)</code> 或 <code>A. B. C. D.</code>、行內答案或文末 <code>解答：1.B 2.A</code> 與 <code>解析：...</code>。</p>' +

          '<div class="form-grid-2">' +
            '<div class="form-field">' +
              '<label for="imp-subject">選擇歸屬科目</label>' +
              '<select id="imp-subject" class="form-control">' + subjectOpts + '</select>' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="imp-unit">對應課綱單元</label>' +
              '<select id="imp-unit" class="form-control">' + unitOpts + '</select>' +
            '</div>' +
          '</div>' +

          '<div class="form-field" style="margin-bottom:0.85rem;">' +
            '<label for="imp-source">考卷來源標籤（方便日後複習辨識）</label>' +
            '<input type="text" id="imp-source" class="form-control" value="' + escapeHtml(uiState.importer.sourceLabel) + '" placeholder="例如：左營國中 115上 二段數學卷" maxlength="50" />' +
          '</div>' +

          '<div class="form-field" style="margin-bottom:0.9rem;">' +
            '<label for="importer-raw-textarea">貼上考卷文字內容</label>' +
            '<textarea id="importer-raw-textarea" class="importer-textarea" placeholder="在此貼上從 PDF／Word／網頁複製的段考選擇題文字...&#10;&#10;範例：&#10;1. 下列何者為質數？&#10;(A) 1 (B) 21 (C) 29 (D) 33&#10;解答：1.C">' + escapeHtml(uiState.importer.rawText) + '</textarea>' +
          '</div>' +

          '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn-primary" data-action="parse-exam-preview">🔍 即時解析預覽</button>' +
            '<button type="button" class="btn-secondary" data-action="clear-importer">🧹 清空內容</button>' +
          '</div>' +
        '</div>' +

        '<div class="importer-card">' +
          previewHtml +
        '</div>' +
      '</div>' +
      customManageHtml
    );
  }

  function renderQuizViewContent() {
    var container = document.getElementById("quiz-view-container");
    if (!container || !window.StudyPlanner) return;
    var profile = window.StudyPlanner.getActiveProfile();

    if (uiState.quizSubTab === "runner") {
      container.innerHTML = renderQuizRunnerHtml(profile);
    } else if (uiState.quizSubTab === "analytics") {
      container.innerHTML = renderQuizAnalyticsHtml(profile);
    } else if (uiState.quizSubTab === "importer") {
      container.innerHTML = renderQuizImporterHtml(profile);
    } else {
      container.innerHTML = renderQuizHubHtml(profile);
    }
  }

  function renderQuizPanel() {
    renderQuizSubnav();
    renderQuizViewContent();
  }

  // =========================================================================
  // 分頁 ③：🏆 本週練習計畫（週一～週日打卡表）
  // =========================================================================

  function renderWeeklyPlanPanel() {
    if (!window.StudyPlanner) return;
    var profile = window.StudyPlanner.getActiveProfile();
    var plan = window.StudyPlanner.getWeeklyPlan(profile.id);
    var stats = plan.stats || { totalTasks: 0, completedTasks: 0, completionRate: 0, totalMinutes: 0, completedMinutes: 0 };
    var weakUnits = window.StudyPlanner.getWeakUnits(profile.id);

    var heroEl = document.getElementById("plan-hero-container");
    var configEl = document.getElementById("plan-config-container");
    var daysEl = document.getElementById("week-days-container");
    if (!heroEl || !configEl || !daysEl) return;

    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference - (stats.completionRate / 100) * circumference;

    var defaultGreeting = profile.stage === "es"
      ? "🌟 每天破關 1～2 個小任務打勾撒花，輕鬆累積超強實力迎接期末考！"
      : "🎯 穩定推進每日闖關進度，先看免登入重點再站內刷題，段考複習全制霸！";
    var encouragementText = uiState.lastEncouragement || defaultGreeting;
    var rankInfo = getArcadeRankInfo(stats.completionRate, stats.totalTasks);

    heroEl.innerHTML =
      '<div class="plan-hero-card">' +
        '<div class="progress-ring-wrap">' +
          '<svg class="progress-ring-svg" viewBox="0 0 96 96" aria-hidden="true">' +
            '<circle class="progress-ring-bg" cx="48" cy="48" r="' + radius + '"></circle>' +
            '<circle class="progress-ring-fill" cx="48" cy="48" r="' + radius + '" stroke-dasharray="' + circumference.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
          '</svg>' +
          '<span class="progress-ring-text">' + stats.completionRate + '%</span>' +
        '</div>' +
        '<div class="plan-stats-info">' +
          '<div class="plan-title-row">' +
            '<h2>' + escapeHtml(profile.avatar + " " + profile.nickname + " 的本週闖關打卡表") + '</h2>' +
            '<span class="rank-sticker-badge">' + escapeHtml(rankInfo.badge) + '</span>' +
          '</div>' +
          '<div class="exp-bar-track" aria-hidden="true">' +
            '<div class="exp-bar-fill" style="width:' + Math.min(100, Math.max(0, stats.completionRate)) + '%;"></div>' +
          '</div>' +
          '<p class="plan-encouragement">' + escapeHtml(encouragementText + "（" + rankInfo.nextHint + "）") + '</p>' +
          '<div class="plan-stat-pills">' +
            '<span class="stat-pill">✅ 破關任務：' + stats.completedTasks + ' / ' + stats.totalTasks + ' 關</span>' +
            '<span class="stat-pill">⏱️ 累積時數：' + stats.completedMinutes + ' / ' + stats.totalMinutes + ' 分鐘</span>' +
            '<span class="stat-pill">⚡ 待加強單元：' + weakUnits.length + ' 個</span>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<button type="button" class="btn-outline-brand" data-action="scroll-to-today">📍 跳至今日關卡</button>' +
        '</div>' +
      '</div>';

    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var examPeriods = getExamPeriodsForStage(profile.stage);
    var priorityList = Array.isArray(profile.prioritySubjects) ? profile.prioritySubjects : [];

    var weekdayChoices = [15, 30, 45, 60, 90];
    var weekendChoices = [30, 45, 60, 90, 120];

    var weekdayOptionsHtml = weekdayChoices.map(function (m) {
      return '<option value="' + m + '"' + (Number(profile.weekdayMinutes) === m ? " selected" : "") + '>每日約 ' + m + ' 分鐘</option>';
    }).join("");

    var weekendOptionsHtml = weekendChoices.map(function (m) {
      return '<option value="' + m + '"' + (Number(profile.weekendMinutes) === m ? " selected" : "") + '>每日約 ' + m + ' 分鐘</option>';
    }).join("");

    var planEffPeriod = (getEffectiveExamInfo(profile).examPeriod) || profile.currentExamPeriod;
    var examOptionsHtml = examPeriods.map(function (ep) {
      return '<option value="' + escapeHtml(ep.id) + '"' + (planEffPeriod === ep.id ? " selected" : "") + '>' + escapeHtml(ep.name) + '</option>';
    }).join("");

    var priorityPillsHtml = subjects.map(function (s) {
      var isChecked = priorityList.indexOf(s.id) !== -1;
      return (
        '<button type="button" class="priority-check-pill ' + (isChecked ? "checked" : "") + '" data-toggle-priority-subj="' + escapeHtml(s.id) + '" aria-pressed="' + (isChecked ? "true" : "false") + '">' +
          (isChecked ? "✓ " : "+ ") + escapeHtml(s.icon + " " + s.name) +
        '</button>'
      );
    }).join("");

    configEl.innerHTML =
      '<div class="schedule-config-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">' +
          '<strong style="font-size:1rem;">⚙️ 智慧課表排程設定（自動優先納入「錯題資料庫」弱點單元）</strong>' +
        '</div>' +
        '<div class="schedule-config-grid">' +
          '<div class="config-field">' +
            '<label for="plan-cfg-exam">🎯 目標段考／評量進度</label>' +
            '<select id="plan-cfg-exam">' + examOptionsHtml + '</select>' +
          '</div>' +
          '<div class="config-field">' +
            '<label for="plan-cfg-weekday">📘 週一～週五（平日時間上限）</label>' +
            '<select id="plan-cfg-weekday">' + weekdayOptionsHtml + '</select>' +
          '</div>' +
          '<div class="config-field">' +
            '<label for="plan-cfg-weekend">🌅 週六～週日（假日時間上限）</label>' +
            '<select id="plan-cfg-weekend">' + weekendOptionsHtml + '</select>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">' +
          '<div>' +
            '<span style="font-size:0.83rem;font-weight:700;color:var(--text-secondary);display:block;margin-bottom:0.35rem;">🔥 優先加強科目（可多選）：</span>' +
            '<div class="priority-subjects-wrap" id="plan-priority-pills">' + priorityPillsHtml + '</div>' +
          '</div>' +
          '<button type="button" class="btn-primary" data-action="regenerate-weekly-plan">✨ 依目前進度智慧重排本週計畫</button>' +
        '</div>' +
      '</div>';

    var stepIconMap = { video: "🎬", practice: "✍️", exam: "📝", review: "🔖" };
    var days = Array.isArray(plan.days) ? plan.days : [];

    daysEl.innerHTML = days.map(function (day) {
      var tasks = Array.isArray(day.tasks) ? day.tasks : [];
      var usedMins = 0;
      var doneCount = 0;
      for (var i = 0; i < tasks.length; i++) {
        usedMins += Number(tasks[i].minutes) || 0;
        if (tasks[i].done) doneCount++;
      }

      var tasksHtml = "";
      if (tasks.length === 0) {
        tasksHtml = '<div class="day-empty-hint">今日尚無排定任務，可從「🗺️ 依進度找資源」挑選單元加入，或點擊上方智慧重排！</div>';
      } else {
        tasksHtml = '<div class="day-tasks-list">' +
          tasks.map(function (task) {
            var pUrl = safeExternalUrl(task.platformUrl);
            var sUrl = safeExternalUrl(task.directSearchUrl);
            var sIcon = stepIconMap[task.stepType] || "📌";
            var navText = cleanTemplateResidue(task.navigationGuide);
            var unitQs = (window.QuizEngine && task.unitId)
              ? window.QuizEngine.getAllQuestions({ unitId: task.unitId })
              : [];

            return (
              '<div class="plan-task-item ' + (task.done ? "task-done" : "") + '" data-subject="' + escapeHtml(task.subject) + '">' +
                '<button type="button" class="task-checkbox-btn" data-toggle-task="' + escapeHtml(task.id) + '" aria-label="標記完成：' + escapeHtml(task.unitTitle) + '" aria-pressed="' + (task.done ? "true" : "false") + '">' +
                  '✓' +
                '</button>' +
                '<div class="task-body">' +
                  '<div class="task-meta-line">' +
                    '<span class="badge badge-subject">' + escapeHtml((task.subjectIcon || "📘") + " " + task.subjectName) + '</span>' +
                    '<span class="badge badge-exam">' + sIcon + " " + escapeHtml(task.stepLabel || "練習") + '</span>' +
                    (task.isWeakPriority ? '<span class="badge badge-tier2">🔖 弱點優先</span>' : '') +
                    '<span class="badge badge-time">⏱️ ' + escapeHtml(task.minutes) + '分</span>' +
                    (task.done ? '<span class="clear-stamp-badge">✨ CLEAR!</span>' : '') +
                  '</div>' +
                  '<h4 class="task-title">' + escapeHtml(cleanTemplateResidue(task.unitTitle)) + '</h4>' +
                  (navText ? '<p style="margin:0 0 0.45rem;font-size:0.77rem;color:var(--text-secondary);">' + escapeHtml(navText) + '</p>' : '') +
                  '<div class="platform-links-row">' +
                    (unitQs.length > 0
                      ? '<button type="button" class="ext-link-btn ext-link-primary" data-start-unit-quiz="' + escapeHtml(task.unitId) + '">📝 站內直接刷題 (' + unitQs.length + ')</button>'
                      : '<a class="ext-link-btn ext-link-primary" href="' + escapeHtml(pUrl) + '" target="_blank" rel="noopener noreferrer">🚀 開啟' + escapeHtml(task.platformShortName || task.platformName) + '</a>') +
                    '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(sUrl) + '" target="_blank" rel="noopener noreferrer">🔍 直搜此單元</a>' +
                    '<button type="button" class="search-clear-btn" style="position:static;transform:none;margin-left:auto;" data-remove-task="' + escapeHtml(task.id) + '" title="從本週課表移除此任務">✕</button>' +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>';
      }

      return (
        '<div class="day-card ' + (day.isToday ? "is-today" : "") + '" ' + (day.isToday ? 'id="today-plan-card"' : '') + '>' +
          '<div class="day-card-header">' +
            '<div class="day-title-group">' +
              '<span class="day-name">' + escapeHtml(day.dayLabel) + '</span>' +
              (day.isToday ? '<span class="today-badge">🌟 今日任務</span>' : '') +
            '</div>' +
            '<span class="day-minutes-meta">' + doneCount + '/' + tasks.length + ' 完成 ｜ 約 ' + usedMins + ' / ' + escapeHtml(day.targetMinutes) + ' 分</span>' +
          '</div>' +
          tasksHtml +
        '</div>'
      );
    }).join("");
  }

  // =========================================================================
  // 分頁 ④：⚡ 錯題資料庫 (自動收錄互動錯題清單 ＋ 單元待加強筆記本)
  // =========================================================================

  function renderWeakNotebookPanel() {
    if (!window.StudyPlanner) return;
    var profile = window.StudyPlanner.getActiveProfile();
    var weakItems = window.StudyPlanner.getWeakUnits(profile.id);
    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);

    var allWrongRaw = (window.QuizEngine && typeof window.QuizEngine.getWrongQuestions === "function")
      ? window.QuizEngine.getWrongQuestions(profile.id, { includeMastered: true })
      : [];
    var allWrongEntries = (Array.isArray(allWrongRaw) ? allWrongRaw : []).map(normalizeWrongEntry).filter(Boolean);

    var pendingWrongEntries = allWrongEntries.filter(function (e) { return !e.stat.mastered; });
    var masteredWrongCount = allWrongEntries.length - pendingWrongEntries.length;

    // 依篩選條件過濾互動錯題
    var filteredWrongEntries = allWrongEntries.filter(function (e) {
      if (!uiState.weakFilter.includeMastered && e.stat.mastered) return false;
      if (uiState.weakFilter.subject !== "all" && e.q.subject !== uiState.weakFilter.subject) return false;
      return true;
    });

    var headerEl = document.getElementById("weak-header-container");
    var listEl = document.getElementById("weak-list-container");
    if (!headerEl || !listEl) return;

    headerEl.innerHTML =
      '<div class="weak-header-card">' +
        '<div>' +
          '<h2 style="margin:0 0 0.25rem;font-size:1.28rem;font-weight:900;">⚡ ' + escapeHtml(profile.nickname) + ' 的互動錯題資料庫＆待加強筆記本</h2>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">' +
            '🎯 互動錯題庫：<strong>' + pendingWrongEntries.length + ' 題待攻克</strong>（已攻克 ' + masteredWrongCount + ' 題）｜ ' +
            '🔖 單元待加強筆記：<strong>' + weakItems.length + ' 個單元</strong>' +
          '</p>' +
        '</div>' +
        '<div style="display:flex;gap:0.55rem;flex-wrap:wrap;">' +
          (pendingWrongEntries.length > 0
            ? '<button type="button" class="btn-quiz-cta" data-action="start-wrong-review">🔥 重練全部待複習錯題（' + pendingWrongEntries.length + ' 題）</button>'
            : '<button type="button" class="btn-quiz-cta" data-action="goto-quiz-hub">📝 前往線上段考刷題</button>') +
          (weakItems.length > 0
            ? '<button type="button" class="btn-outline-brand" data-action="prioritize-weak-to-plan">📅 待加強單元排入本週計畫</button>'
            : '') +
        '</div>' +
      '</div>';

    // Section 1: 🎯 自動收錄的互動錯題清單
    var subjFilterBtns = [
      '<button type="button" class="subject-pill ' + (uiState.weakFilter.subject === "all" ? "active" : "") + '" style="padding:0.35rem 0.78rem;font-size:0.82rem;" data-weak-subj-filter="all">全部科目</button>'
    ];
    for (var i = 0; i < subjects.length; i++) {
      var sb = subjects[i];
      var cnt = allWrongEntries.filter(function (e) {
        return e.q.subject === sb.id && (uiState.weakFilter.includeMastered || !e.stat.mastered);
      }).length;
      subjFilterBtns.push(
        '<button type="button" class="subject-pill ' + (uiState.weakFilter.subject === sb.id ? "active" : "") + '" style="padding:0.35rem 0.78rem;font-size:0.82rem;" data-subject="' + escapeHtml(sb.id) + '" data-weak-subj-filter="' + escapeHtml(sb.id) + '">' +
          escapeHtml(sb.icon + " " + sb.name) + ' (' + cnt + ')' +
        '</button>'
      );
    }

    var wrongFilterBarHtml =
      '<div class="wrong-q-filter-bar">' +
        '<div class="subject-tabs">' + subjFilterBtns.join("") + '</div>' +
        '<label class="mastered-toggle-label">' +
          '<input type="checkbox" id="chk-show-mastered"' + (uiState.weakFilter.includeMastered ? " checked" : "") + ' />' +
          '<span>顯示已攻克題目（' + masteredWrongCount + '）</span>' +
        '</label>' +
      '</div>';

    var wrongCardsHtml = "";
    if (filteredWrongEntries.length === 0) {
      wrongCardsHtml =
        '<div class="empty-state-box" style="padding:2rem 1.25rem;margin-bottom:1.5rem;">' +
          '<div class="empty-state-icon">🎯</div>' +
          '<h3 style="margin:0 0 0.35rem;">' + (allWrongEntries.length === 0 ? "目前尚未收錄任何互動錯題" : "此篩選條件下沒有待複習錯題！") + '</h3>' +
          '<p style="color:var(--text-secondary);max-width:520px;margin:0 auto 1rem;font-size:0.88rem;">在「📝 線上段考與分析」作答時，只要答錯就會自動收錄到此處，連對 2 次就會自動標記「已攻克」！</p>' +
          '<button type="button" class="btn-primary" data-action="start-full-exam">🚀 開始一場段考測驗揪出盲點</button>' +
        '</div>';
    } else {
      wrongCardsHtml = '<div class="wrong-q-grid">' +
        filteredWrongEntries.map(function (entry) {
          var q = entry.q;
          var st = entry.stat || {};
          var opts = Array.isArray(q.options) ? q.options : [];
          var lastSel = typeof st.lastSelectedIndex === "number" ? st.lastSelectedIndex : -1;
          var lastSelText = (lastSel >= 0 && opts[lastSel] !== undefined)
            ? "(" + OPTION_LETTERS[lastSel] + ") " + opts[lastSel]
            : "尚未記錄";
          var correctText = opts[q.answerIndex] !== undefined
            ? "(" + OPTION_LETTERS[q.answerIndex] + ") " + opts[q.answerIndex]
            : "(" + OPTION_LETTERS[q.answerIndex] + ")";
          var sMeta = getSubjectMeta(profile, q.subject);
          var isMastered = Boolean(st.mastered);

          return (
            '<article class="wrong-q-card ' + (isMastered ? "is-mastered" : "") + '" data-subject="' + escapeHtml(q.subject) + '">' +
              '<div class="unit-meta-row" style="margin-bottom:0;">' +
                '<div class="unit-badges-left">' +
                  '<span class="badge badge-subject">' + escapeHtml(sMeta.icon + " " + sMeta.name) + '</span>' +
                  (q.conceptTag ? '<span class="badge badge-exam">📌 ' + escapeHtml(q.conceptTag) + '</span>' : '') +
                  '<span class="badge" style="background:var(--danger-bg);color:var(--danger-text);border-color:var(--danger-border);">❌ 錯 ' + (st.wrongCount || 1) + ' 次</span>' +
                  '<span class="badge badge-tier3">🔥 連對 ' + (st.streak || 0) + '/2</span>' +
                  (isMastered
                    ? '<span class="badge badge-tier1">✅ 已攻克</span>'
                    : '<span class="badge badge-tier2">📅 下次複習：' + escapeHtml(formatShortDate(st.nextReviewAt)) + '</span>') +
                '</div>' +
                (q.sourceLabel ? '<span class="badge badge-time">' + escapeHtml(q.sourceLabel) + '</span>' : '') +
              '</div>' +

              '<p class="wrong-q-stem">' + escapeHtml(q.stem) + '</p>' +

              '<div class="wrong-compare-box">' +
                '<div class="wrong-ans-pill">❌ 上次誤選：' + escapeHtml(lastSelText) + '</div>' +
                '<div class="correct-ans-pill">✅ 正確答案：' + escapeHtml(correctText) + '</div>' +
              '</div>' +

              (q.explanation
                ? '<div class="wrong-q-explanation"><strong>📖 詳細解析：</strong>' + escapeHtml(q.explanation) +
                    (q.trapTip ? '<div style="margin-top:0.35rem;color:var(--tier2-text);font-weight:700;">⚠️ 陷阱提醒：' + escapeHtml(q.trapTip) + '</div>' : '') +
                  '</div>'
                : '') +

              '<div>' +
                '<label for="q-note-input-' + escapeHtml(q.id) + '" style="display:block;font-size:0.82rem;font-weight:800;color:var(--text-secondary);margin-bottom:0.3rem;">📝 自訂錯題心得筆記：</label>' +
                '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
                  '<input type="text" id="q-note-input-' + escapeHtml(q.id) + '" class="form-control" style="flex:1;min-width:200px;" data-q-note-input="' + escapeHtml(q.id) + '" value="' + escapeHtml(entry.note || "") + '" placeholder="寫下自己這題為什麼看錯或必背提醒..." />' +
                  '<button type="button" class="btn-primary" style="padding:0.45rem 0.9rem;font-size:0.82rem;" data-save-q-note="' + escapeHtml(q.id) + '">💾 儲存心得</button>' +
                '</div>' +
              '</div>' +

              '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.65rem;border-top:2px dashed var(--border-subtle);gap:0.55rem;flex-wrap:wrap;">' +
                '<button type="button" class="btn-outline-brand" style="padding:0.38rem 0.85rem;font-size:0.82rem;" data-retry-single-wrong="' + escapeHtml(q.id) + '">📝 立即重練這題</button>' +
                '<button type="button" class="' + (isMastered ? "btn-secondary" : "btn-primary") + '" style="padding:0.38rem 0.85rem;font-size:0.82rem;" data-toggle-q-mastered="' + escapeHtml(q.id) + '" data-next-mastered="' + (!isMastered ? "true" : "false") + '">' +
                  (isMastered ? "↩️ 重新加入待複習" : "✅ 標記已攻克") +
                '</button>' +
              '</div>' +
            '</article>'
          );
        }).join("") +
      '</div>';
    }

    // Section 2: 🔖 單元待加強筆記本（完整保留既有功能）
    var unitWeakHtml = "";
    if (weakItems.length === 0) {
      unitWeakHtml =
        '<div class="empty-state-box" style="padding:1.85rem 1.25rem;">' +
          '<div class="empty-state-icon">🔖</div>' +
          '<h3 style="margin:0 0 0.35rem;">尚無手動標記的待加強單元</h3>' +
          '<p style="color:var(--text-secondary);max-width:520px;margin:0 auto 1rem;font-size:0.88rem;">當答錯題目時系統會自動幫你標記對應單元，你也可以在「🗺️ 依進度找資源」手動標記單元並寫下訂正筆記。</p>' +
          '<div style="display:flex;justify-content:center;gap:0.7rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn-outline-brand" data-action="goto-explore">🗺️ 前往依進度找資源</button>' +
            '<button type="button" class="btn-secondary" data-action="add-sample-weak">💡 加入示範單元筆記</button>' +
          '</div>' +
        '</div>';
    } else {
      unitWeakHtml = '<div class="weak-list-grid">' +
        weakItems.map(function (entry) {
          var u = entry.unit;
          if (!u) {
            return (
              '<div class="weak-item-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<strong>單元 ID：' + escapeHtml(entry.unitId) + '</strong>' +
                  '<button type="button" class="btn-secondary" data-remove-weak="' + escapeHtml(entry.unitId) + '">移除</button>' +
                '</div>' +
                '<p style="margin:0;font-size:0.85rem;">筆記：' + escapeHtml(entry.note || "無") + '</p>' +
              '</div>'
            );
          }

          var pub = u.selectedPublisher || { name: "跨版通用", color: "#64748b" };
          var loop = Array.isArray(u.learningLoop) ? u.learningLoop : [];
          var videoStep = loop[0] && loop[0].platforms && loop[0].platforms[0] ? loop[0].platforms[0] : null;
          var practiceStep = loop[1] && loop[1].platforms && loop[1].platforms[0] ? loop[1].platforms[0] : null;
          var uQs = window.QuizEngine ? window.QuizEngine.getAllQuestions({ unitId: entry.unitId }) : [];

          return (
            '<article class="weak-item-card" data-subject="' + escapeHtml(u.subject) + '">' +
              '<div class="unit-badges-left">' +
                '<span class="badge badge-subject">' + escapeHtml(u.subjectIcon + " " + u.subjectName) + '</span>' +
                '<span class="badge badge-exam">' + escapeHtml(u.gradeLabel + getSemesterShortLabel(u.semester) + "・" + u.examPeriodShortName) + '</span>' +
                '<span class="badge badge-publisher" style="background-color:' + escapeHtml(pub.color || "#64748b") + ';">' + escapeHtml(pub.shortName || pub.name) + '</span>' +
              '</div>' +
              '<div>' +
                '<h3 style="margin:0 0 0.25rem;font-size:1.08rem;font-weight:800;">' + escapeHtml(cleanTemplateResidue(u.displayTitle)) + '</h3>' +
                '<p style="margin:0;font-size:0.82rem;color:var(--text-secondary);">108課綱概念：' + escapeHtml(u.coreTopic) + '</p>' +
              '</div>' +

              '<div>' +
                '<label for="weak-note-box-' + escapeHtml(entry.unitId) + '" style="display:block;font-size:0.82rem;font-weight:700;color:var(--text-secondary);margin-bottom:0.3rem;">📝 單元易錯觀念與訂正心得：</label>' +
                '<textarea id="weak-note-box-' + escapeHtml(entry.unitId) + '" class="weak-note-textarea" data-weak-note-input="' + escapeHtml(entry.unitId) + '" placeholder="寫下常錯的地方，考前複習一眼看懂...">' + escapeHtml(entry.note || "") + '</textarea>' +
                '<div class="quick-note-tags" style="margin-top:0.4rem;">' +
                  QUICK_WEAK_TAGS.slice(0, 3).map(function (t) {
                    return '<button type="button" class="quick-note-chip" data-append-weak-tag="' + escapeHtml(t) + '" data-target-unit="' + escapeHtml(entry.unitId) + '">+ ' + escapeHtml(t) + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              '<div class="platform-links-row">' +
                '<button type="button" class="btn-primary" style="padding:0.4rem 0.85rem;font-size:0.8rem;" data-save-weak-note="' + escapeHtml(entry.unitId) + '">💾 儲存筆記</button>' +
                (uQs.length > 0 ? '<button type="button" class="btn-quiz-cta" style="padding:0.38rem 0.8rem;font-size:0.8rem;" data-start-unit-quiz="' + escapeHtml(entry.unitId) + '">📝 站內刷本單元 (' + uQs.length + ')</button>' : '') +
                (videoStep ? '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(safeExternalUrl(videoStep.directSearchUrl)) + '" target="_blank" rel="noopener noreferrer">🎬 重看觀念短片</a>' : '') +
                (practiceStep ? '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(safeExternalUrl(practiceStep.platformUrl)) + '" target="_blank" rel="noopener noreferrer">✍️ 開啟' + escapeHtml(practiceStep.shortName) + '</a>' : '') +
              '</div>' +

              '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.65rem;border-top:1px solid var(--border-subtle);gap:0.5rem;flex-wrap:wrap;">' +
                '<button type="button" class="btn-outline-brand" style="padding:0.35rem 0.8rem;font-size:0.8rem;" data-add-weak-today="' + escapeHtml(entry.unitId) + '">➕ 加入今日練習課表</button>' +
                '<button type="button" class="btn-secondary" style="padding:0.35rem 0.8rem;font-size:0.8rem;" data-remove-weak="' + escapeHtml(entry.unitId) + '">🎉 已精熟（移出）</button>' +
              '</div>' +
            '</article>'
          );
        }).join("") +
      '</div>';
    }

    listEl.innerHTML =
      '<div class="wrong-db-section-header" style="margin-top:0;">' +
        '<h3>🎯 自動收錄的互動錯題清單</h3>' +
      '</div>' +
      wrongFilterBarHtml +
      wrongCardsHtml +
      '<div class="wrong-db-section-header">' +
        '<h3>🔖 單元待加強筆記本（共 ' + weakItems.length + ' 個單元）</h3>' +
      '</div>' +
      unitWeakHtml;
  }

  // =========================================================================
  // 分頁 ⑤：🎨 學校＆各科版本設定 + 版本查詢傳送門 + OpenID 指南
  // =========================================================================

  function renderPortalsAndOpenIdHtml() {
    var portals = getLookupPortals();
    var portalsHtml = portals.map(function (pt) {
      return (
        '<div class="portal-item">' +
          '<div class="portal-item-top">' +
            '<span class="portal-item-name">' + escapeHtml(pt.name) + '</span>' +
            '<span class="badge badge-subject">' + escapeHtml(pt.badge || "官方入口") + '</span>' +
          '</div>' +
          '<p class="portal-item-guide">' + escapeHtml(pt.guide) + '</p>' +
          '<a class="ext-link-btn ext-link-primary" href="' + escapeHtml(safeExternalUrl(pt.url)) + '" target="_blank" rel="noopener noreferrer">🔗 前往查詢網站</a>' +
        '</div>'
      );
    }).join("");

    var openIdHtml =
      '<div class="settings-card" style="margin-bottom:0;">' +
        '<h3>🔑 教育雲端帳號（高雄市 OpenID）免費登入教學</h3>' +
        '<p class="settings-desc">站內預載題庫與速讀卡完全免登入；如需延伸使用均一、因材網、學習吧或酷英網，支援學校 OpenID 免費一鍵登入：</p>' +
        '<ol class="openid-steps">' +
          '<li>點擊學習平台右上角的<strong>「登入」</strong>按鈕。</li>' +
          '<li>選擇<strong>「使用教育雲端帳號」</strong>或<strong>「縣市帳號（OpenID）登入」</strong>。</li>' +
          '<li>縣市點選<strong>「高雄市」</strong>，輸入學校發放的學生帳號密碼即可暢行所有延伸影音與口說練習。</li>' +
          '<li>若暫時忘記學校 OpenID，<strong>均一、學習吧與酷英網</strong>亦支援 Google 帳號免費登入。</li>' +
        '</ol>' +
      '</div>';

    return {
      portalsHtml: portalsHtml,
      openIdHtml: openIdHtml
    };
  }

  function renderSettingsPanel() {
    if (!window.StudyPlanner) return;
    var container = document.getElementById("settings-main-container");
    if (!container) return;

    var profile = window.StudyPlanner.getActiveProfile();
    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var counties = getCountiesList();
    var presets = getSchoolPresets();
    var examPeriods = getExamPeriodsForStage(profile.stage);
    var helperBlocks = renderPortalsAndOpenIdHtml();
    var effInfo = getEffectiveExamInfo(profile);
    var curExamMode = profile.examMode === "manual" ? "manual" : "auto";
    var examDates = (profile.examDates && typeof profile.examDates === "object")
      ? profile.examDates
      : { exam1: "", exam2: "", exam3: "" };
    var isEsStage = profile.stage === "es";

    var dateInputsHtml = examPeriods.map(function (ep) {
      var val = examDates[ep.id] || "";
      var labelTxt = ep.id === "exam1"
        ? (isEsStage ? "📅 期中評量日期" : "📅 第一次段考日期")
        : (ep.id === "exam2"
          ? (isEsStage ? "📅 期末評量日期" : "📅 第二次段考日期")
          : "📅 第三次段考／期末日期");
      return (
        '<div class="form-field">' +
          '<label for="set-exam-date-' + escapeHtml(ep.id) + '">' + escapeHtml(labelTxt) + '</label>' +
          '<input type="date" id="set-exam-date-' + escapeHtml(ep.id) + '" class="form-control" value="' + escapeHtml(val) + '" />' +
        '</div>'
      );
    }).join("");

    var examCalendarCardHtml =
      '<div class="settings-card" id="settings-exam-calendar-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.35rem;">' +
          '<h3 style="margin:0;">📅 段考行事曆與判斷模式</h3>' +
          '<span class="auto-stage-badge">' + escapeHtml(formatModeBadgeLabel(effInfo) + "：" + (effInfo.shortName || effInfo.periodLabel)) + '</span>' +
        '</div>' +
        '<p class="settings-desc">設定學校實際段考日期後，系統會自動顯示倒數天數，並在考完隔天自動切換到下一段！也可以隨時自訂本次段考範圍。</p>' +

        '<div class="exam-mode-radio-grid" role="radiogroup" aria-label="段考階段判斷模式">' +
          '<label class="exam-mode-card ' + (curExamMode === "auto" ? "is-selected" : "") + '">' +
            '<input type="radio" name="set-exam-mode" value="auto"' + (curExamMode === "auto" ? " checked" : "") + ' />' +
            '<span>' +
              '<span class="exam-mode-card-title">🤖 自動判斷（推薦）</span>' +
              '<span class="exam-mode-card-desc">優先依下方自訂段考日期；未填日期則依台灣學期行事曆自動推進</span>' +
            '</span>' +
          '</label>' +
          '<label class="exam-mode-card ' + (curExamMode === "manual" ? "is-selected" : "") + '">' +
            '<input type="radio" name="set-exam-mode" value="manual"' + (curExamMode === "manual" ? " checked" : "") + ' />' +
            '<span>' +
              '<span class="exam-mode-card-title">📌 手動鎖定目前段考階段</span>' +
              '<span class="exam-mode-card-desc">強制鎖定在下方「目前段考進度」選定的區間，不隨日期自動更換</span>' +
            '</span>' +
          '</label>' +
        '</div>' +

        '<div class="exam-dates-grid ' + (isEsStage ? "es-two-cols" : "") + '">' +
          dateInputsHtml +
        '</div>' +

        '<div class="exam-date-hint-bar">' +
          '💡 <strong>自動換段機制：</strong>填入學校實際段考日，考完隔天自動切換下一段，並於首頁與開考中心顯示 <strong>⏳ 倒數天數</strong>！' +
        '</div>' +

        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
          '<button type="button" class="btn-primary" data-action="save-settings-dates-only">💾 儲存段考日期與模式</button>' +
          '<button type="button" class="btn-outline-brand" data-action="open-scope-modal">🎯 自訂本次段考範圍（勾選單元）</button>' +
          '<button type="button" class="btn-secondary" data-action="clear-exam-dates">🧹 清空日期改用預設行事曆</button>' +
        '</div>' +
      '</div>';

    var presetsHtml = presets.map(function (pr) {
      return (
        '<button type="button" class="preset-card-btn" data-apply-preset="' + escapeHtml(pr.id) + '">' +
          '<span class="preset-card-title">🏫 套用「' + escapeHtml(pr.name) + '」預設</span>' +
          '<span class="preset-card-sub">' + escapeHtml(pr.sourceNote || (pr.county + " " + getGradeShortLabel(pr.defaultGrade) + "預設版本")) + '</span>' +
        '</button>'
      );
    }).join("");

    var countyOptions = counties.map(function (c) {
      return '<option value="' + escapeHtml(c) + '"' + (profile.county === c ? " selected" : "") + '>' + escapeHtml(c) + '</option>';
    }).join("");

    var gradeOptionsHtml = GRADE_OPTIONS.map(function (go) {
      return '<option value="' + go.grade + '"' + (Number(profile.grade) === go.grade ? " selected" : "") + '>' + escapeHtml(go.label) + '</option>';
    }).join("");

    var selectedExamInForm = (curExamMode === "manual" ? profile.currentExamPeriod : effInfo.examPeriod) || profile.currentExamPeriod;
    var examOptionsHtml = examPeriods.map(function (ep) {
      return '<option value="' + escapeHtml(ep.id) + '"' + (selectedExamInForm === ep.id ? " selected" : "") + '>' + escapeHtml(ep.name) + '</option>';
    }).join("");

    var editionsRowsHtml = subjects.map(function (subj) {
      var pubOpts = subj.availablePublishers.map(function (pub) {
        var sel = pub.id === subj.selectedPublisherId ? " selected" : "";
        return '<option value="' + escapeHtml(pub.id) + '"' + sel + '>' + escapeHtml(pub.name) + '</option>';
      }).join("");

      return (
        '<div class="edition-setting-row" data-subject="' + escapeHtml(subj.id) + '">' +
          '<div>' +
            '<strong style="font-size:0.95rem;">' + escapeHtml(subj.icon + " " + subj.name) + '</strong>' +
            (subj.subNote ? '<span style="display:block;font-size:0.78rem;color:var(--text-muted);">' + escapeHtml(subj.subNote) + '</span>' : '') +
          '</div>' +
          '<select class="form-control" data-setting-edition="' + escapeHtml(subj.id) + '" aria-label="' + escapeHtml(subj.name + "出版社版本") + '">' +
            pubOpts +
          '</select>' +
        '</div>'
      );
    }).join("");

    container.innerHTML =
      '<div class="settings-layout">' +
        '<div>' +
          examCalendarCardHtml +
          '<div class="settings-card">' +
            '<h3>⚡ 快速套用學校預設模板</h3>' +
            '<p class="settings-desc">點擊即可一鍵為目前身分（<strong>' + escapeHtml(profile.nickname) + '</strong>）套用公告之學校年級與各科教科書版本：</p>' +
            '<div class="preset-buttons-grid">' + presetsHtml + '</div>' +

            '<hr style="border:none;border-top:1px solid var(--border-subtle);margin:1.25rem 0;" />' +

            '<h3>🎓 學生基本學籍與年級學期設定（小一～國三全支援）</h3>' +
            '<p class="settings-desc">支援全台 22 縣市與任意國中小校名；切換年級時將自動對應適用科目與 108 課綱單元！</p>' +

            '<div class="form-grid-2">' +
              '<div class="form-field">' +
                '<label for="set-nickname">學生暱稱</label>' +
                '<input type="text" id="set-nickname" class="form-control" value="' + escapeHtml(profile.nickname) + '" maxlength="20" />' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="set-county">就讀縣市（全台22縣市）</label>' +
                '<select id="set-county" class="form-control">' + countyOptions + '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="set-school">學校名稱（可自由輸入校名）</label>' +
                '<input type="text" id="set-school" class="form-control" value="' + escapeHtml(profile.schoolName) + '" placeholder="例如：高雄市立左營國中" maxlength="40" />' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="set-grade">學制與年級（小一～國三）</label>' +
                '<select id="set-grade" class="form-control">' + gradeOptionsHtml + '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="set-semester">學期</label>' +
                '<select id="set-semester" class="form-control">' +
                  '<option value="1"' + (Number(profile.semester) === 1 ? " selected" : "") + '>上學期（第 1 學期）</option>' +
                  '<option value="2"' + (Number(profile.semester) === 2 ? " selected" : "") + '>下學期（第 2 學期）</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="set-exam-period">目前段考／定期評量進度</label>' +
                '<select id="set-exam-period" class="form-control">' + examOptionsHtml + '</select>' +
              '</div>' +
            '</div>' +

            '<h3 style="margin-top:1.35rem;">📚 各科教科書出版社版本設定</h3>' +
            '<p class="settings-desc">若某科使用自編教材或暫時不確定版本，請選擇「其他／校本／尚未確認版本」，系統將自動啟用 108 課綱概念跨版對照！</p>' +
            '<div class="editions-settings-list">' + editionsRowsHtml + '</div>' +

            '<div style="display:flex;gap:0.75rem;flex-wrap:wrap;">' +
              '<button type="button" class="btn-primary" data-action="save-settings-and-explore">✅ 儲存設定並查看推薦資源</button>' +
              '<button type="button" class="btn-outline-brand" data-action="save-settings-and-replan">✨ 儲存設定並重排本週課表</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div class="settings-card">' +
            '<h3>🔍 全台三大書商＆各校版本查詢傳送門</h3>' +
            '<p class="settings-desc">開學換年級不確定課本版本？點擊下方官方入口，30 秒即可查出學校選用版本：</p>' +
            '<div class="portal-list">' + helperBlocks.portalsHtml + '</div>' +
          '</div>' +
          helperBlocks.openIdHtml +
        '</div>' +
      '</div>';
  }

  // =========================================================================
  // 彈窗渲染：查版本傳送門 Modal ＆ 跨裝置備份匯入 Modal
  // =========================================================================

  function openLookupModal() {
    var modal = document.getElementById("modal-lookup");
    var body = document.getElementById("modal-lookup-body");
    if (!modal || !body) return;

    var blocks = renderPortalsAndOpenIdHtml();
    body.innerHTML =
      '<p style="margin:0 0 0.9rem;font-size:0.88rem;color:var(--text-secondary);">除了看女兒書包裡的課本封面外，您也可以透過以下官方網站查詢全台各國中小每學年度公告的教科書版本：</p>' +
      '<div class="portal-list" style="margin-bottom:1.25rem;">' + blocks.portalsHtml + '</div>' +
      blocks.openIdHtml;

    modal.classList.remove("hidden");
  }

  function openBackupModal() {
    var modal = document.getElementById("modal-backup");
    var body = document.getElementById("modal-backup-body");
    if (!modal || !body || !window.StudyPlanner) return;

    uiState.confirmResetPending = false;
    var exportedJson = window.StudyPlanner.exportDataJSON();

    body.innerHTML =
      '<div style="margin-bottom:1.25rem;">' +
        '<h3 style="margin:0 0 0.3rem;font-size:1rem;">📤 匯出目前雙人學習紀錄（設定、打卡課表、刷題紀錄、錯題資料庫與自訂考卷）</h3>' +
        '<p style="margin:0 0 0.5rem;font-size:0.84rem;color:var(--text-secondary);">複製下方備份碼傳到 LINE／Email，或下載 <code>.json</code> 檔案，在女兒的 iPad 或電腦匯入即可無縫同步！</p>' +
        '<textarea id="backup-export-textarea" class="backup-textarea" readonly aria-label="匯出備份JSON內容">' + escapeHtml(exportedJson) + '</textarea>' +
        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
          '<button type="button" class="btn-primary" data-action="copy-backup-json">📋 一鍵複製備份碼</button>' +
          '<button type="button" class="btn-outline-brand" data-action="download-backup-file">⬇️ 下載 .json 備份檔</button>' +
        '</div>' +
      '</div>' +

      '<hr style="border:none;border-top:1px solid var(--border-subtle);margin:1.15rem 0;" />' +

      '<div style="margin-bottom:1.25rem;">' +
        '<h3 style="margin:0 0 0.3rem;font-size:1rem;">📥 從其他裝置匯入還原備份</h3>' +
        '<p style="margin:0 0 0.5rem;font-size:0.84rem;color:var(--text-secondary);">貼上先前複製的 JSON 備份碼，或直接選擇 <code>.json</code> 備份檔案：</p>' +
        '<textarea id="backup-import-textarea" class="backup-textarea" placeholder="在此貼上 JSON 備份內容..."></textarea>' +
        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn-primary" data-action="import-from-textarea">📥 貼上內容立即匯入</button>' +
          '<label class="btn-secondary" style="cursor:pointer;">' +
            '📂 選擇 .json 檔案匯入' +
            '<input type="file" id="backup-file-input" accept=".json,application/json" class="hidden" />' +
          '</label>' +
        '</div>' +
      '</div>' +

      '<hr style="border:none;border-top:1px solid var(--border-subtle);margin:1.15rem 0;" />' +

      '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">' +
        '<span style="font-size:0.83rem;color:var(--text-muted);">需要恢復為「高雄市立左營國中 7上 ＆ 勝利國小 5上」出廠預設狀態？</span>' +
        '<button type="button" id="btn-reset-default" class="btn-secondary" style="color:var(--danger-text);border-color:var(--danger-border);" data-action="reset-all-data">' +
          '🔄 重置為系統預設資料' +
        '</button>' +
      '</div>';

    modal.classList.remove("hidden");
  }

  function openScopeModal(overridePeriod) {
    var modal = document.getElementById("modal-scope");
    var body = document.getElementById("modal-scope-body");
    if (!modal || !body || !window.StudyPlanner) return;

    var profile = window.StudyPlanner.getActiveProfile();
    var eff = getEffectiveExamInfo(profile);
    var targetPeriod = overridePeriod || eff.examPeriod || profile.currentExamPeriod || "exam2";

    var activeIds = getEffectiveUnitIdsList(profile, targetPeriod);
    var selMap = {};
    for (var i = 0; i < activeIds.length; i++) {
      selMap[activeIds[i]] = true;
    }

    uiState.scopeModal = {
      examPeriod: targetPeriod,
      selectedMap: selMap
    };

    renderScopeModalBody();
    modal.classList.remove("hidden");
  }

  function renderScopeModalBody() {
    var body = document.getElementById("modal-scope-body");
    var titleEl = document.getElementById("modal-scope-title");
    if (!body || !window.StudyPlanner) return;

    var profile = window.StudyPlanner.getActiveProfile();
    var targetPeriod = uiState.scopeModal.examPeriod || getEffectiveExamInfo(profile).examPeriod || "exam2";
    var examPeriods = getExamPeriodsForStage(profile.stage);
    var periodMeta = examPeriods.find(function (ep) { return ep.id === targetPeriod; }) || { name: targetPeriod, shortName: targetPeriod };
    var periodShortMap = {};
    for (var p = 0; p < examPeriods.length; p++) {
      periodShortMap[examPeriods[p].id] = examPeriods[p].shortName;
    }

    if (titleEl) {
      titleEl.textContent = "🎯 自訂本次段考範圍（" + periodMeta.shortName + "｜" + profile.nickname + "）";
    }

    var allUnits = window.StudyPlanner.queryUnits(profile, {
      subject: "all",
      examPeriod: "all",
      keyword: ""
    });
    var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
    var isCustomNow = isCustomScopeForPeriod(profile, targetPeriod);

    var selectedCount = 0;
    for (var uIdx = 0; uIdx < allUnits.length; uIdx++) {
      if (uiState.scopeModal.selectedMap[allUnits[uIdx].id]) selectedCount++;
    }

    var groupsHtml = subjects.map(function (subj) {
      var subjUnits = allUnits.filter(function (u) { return u.subject === subj.id; });
      if (subjUnits.length === 0) return "";

      var subjSelected = subjUnits.filter(function (u) { return Boolean(uiState.scopeModal.selectedMap[u.id]); }).length;

      var rowsHtml = subjUnits.map(function (u) {
        var isChecked = Boolean(uiState.scopeModal.selectedMap[u.id]);
        var defShort = periodShortMap[u.examPeriod] || u.examPeriodShortName || u.examPeriod;
        var isCrossPeriod = u.examPeriod !== targetPeriod;
        var uQs = (window.QuizEngine && typeof window.QuizEngine.getAllQuestions === "function")
          ? window.QuizEngine.getAllQuestions({ unitId: u.id })
          : [];
        var qCount = Array.isArray(uQs) ? uQs.length : 0;

        return (
          '<label class="scope-unit-check-row ' + (isChecked ? "is-checked" : "") + '">' +
            '<input type="checkbox" data-scope-unit-check="' + escapeHtml(u.id) + '"' + (isChecked ? " checked" : "") + ' />' +
            '<span class="scope-unit-info">' +
              '<span class="scope-unit-title">' + escapeHtml(cleanTemplateResidue(u.displayTitle)) + '</span>' +
              '<span class="scope-unit-meta">' +
                '<span class="badge ' + (isCrossPeriod ? "badge-tier2" : "badge-exam") + '" style="padding:0.08rem 0.48rem;font-size:0.72rem;">原課綱：' + escapeHtml(defShort) + '</span>' +
                (qCount > 0
                  ? '<span class="badge badge-tier1" style="padding:0.08rem 0.48rem;font-size:0.72rem;">📝 預載 ' + qCount + ' 題</span>'
                  : '<span class="badge badge-time" style="padding:0.08rem 0.48rem;font-size:0.72rem;">尚無預載題</span>') +
              '</span>' +
            '</span>' +
          '</label>'
        );
      }).join("");

      return (
        '<div class="scope-subject-group" data-subject="' + escapeHtml(subj.id) + '">' +
          '<div class="scope-subject-header">' +
            '<span class="scope-subject-title">' + escapeHtml(subj.icon + " " + subj.name) + '</span>' +
            '<span class="badge badge-exam">已勾選 ' + subjSelected + ' / ' + subjUnits.length + ' 單元</span>' +
          '</div>' +
          '<div class="scope-units-list">' + rowsHtml + '</div>' +
        '</div>'
      );
    }).join("");

    body.innerHTML =
      '<div class="scope-modal-summary">' +
        '<div>' +
          '<strong style="font-size:0.95rem;">目前調整階段：' + escapeHtml(periodMeta.name) + '</strong>' +
          '<div style="font-size:0.82rem;color:var(--text-secondary);">自由勾選學校本次實際要考的單元（支援跨段拉入或排除不考單元），套用後「找資源、開考中心、本週課表」將同步更新！</div>' +
        '</div>' +
        '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">' +
          '<span class="badge badge-tier3">已勾選 ' + selectedCount + ' / ' + allUnits.length + ' 單元</span>' +
          (isCustomNow ? '<span class="custom-scope-badge">✏️ 目前為自訂範圍</span>' : '<span class="badge badge-tier1">課綱預設範圍</span>') +
        '</div>' +
      '</div>' +

      '<div class="scope-modal-toolbar">' +
        '<button type="button" class="btn-outline-brand" style="padding:0.4rem 0.85rem;font-size:0.82rem;" data-action="scope-reset-default">✨ 一鍵恢復課綱預設範圍</button>' +
        '<button type="button" class="btn-secondary" style="padding:0.4rem 0.85rem;font-size:0.82rem;" data-action="scope-select-all">☑️ 全選本學期</button>' +
        '<button type="button" class="btn-secondary" style="padding:0.4rem 0.85rem;font-size:0.82rem;" data-action="scope-clear-all">⬜ 清空勾選</button>' +
      '</div>' +

      '<div class="scope-groups-wrap">' +
        (groupsHtml || '<p style="text-align:center;color:var(--text-muted);">目前學期無可勾選單元。</p>') +
      '</div>' +

      '<div class="scope-modal-footer">' +
        '<button type="button" class="btn-secondary" data-close-modal="modal-scope">取消</button>' +
        '<button type="button" class="btn-primary" data-action="scope-apply-save">✅ 套用自訂範圍（' + selectedCount + ' 單元）</button>' +
      '</div>';
  }

  function openQrModal() {
    var modal = document.getElementById("modal-qr");
    if (modal) modal.classList.remove("hidden");
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) modal.classList.add("hidden");
  }

  // =========================================================================
  // 全域重繪協調器與設定頁儲存輔助
  // =========================================================================

  function renderActiveTabContent() {
    if (uiState.activeTab === "explore") {
      renderExplorePanel();
    } else if (uiState.activeTab === "quiz") {
      renderQuizPanel();
    } else if (uiState.activeTab === "plan") {
      renderWeeklyPlanPanel();
    } else if (uiState.activeTab === "weak") {
      renderWeakNotebookPanel();
    } else if (uiState.activeTab === "settings") {
      renderSettingsPanel();
    }
  }

  function renderAll() {
    if (!window.StudyPlanner) return;
    var active = window.StudyPlanner.getActiveProfile();
    applyProfileTheme(active);
    renderProfileSwitcher();
    renderNavBadges();
    renderActiveTabContent();
  }

  function collectAndSaveSettingsForm(shouldRegeneratePlan) {
    var profile = window.StudyPlanner.getActiveProfile();
    var nickEl = document.getElementById("set-nickname");
    var countyEl = document.getElementById("set-county");
    var schoolEl = document.getElementById("set-school");
    var gradeEl = document.getElementById("set-grade");
    var semEl = document.getElementById("set-semester");
    var examEl = document.getElementById("set-exam-period");
    var modeRadio = document.querySelector('input[name="set-exam-mode"]:checked');

    var nextGrade = gradeEl ? Number(gradeEl.value) : profile.grade;
    var nextStage = nextGrade >= 7 ? "jh" : "es";
    var nextSemester = semEl ? Number(semEl.value) : profile.semester;
    var gradeOrSemChanged = (nextGrade !== Number(profile.grade)) || (nextSemester !== Number(profile.semester));
    var nextExamMode = modeRadio ? modeRadio.value : (profile.examMode || "auto");

    var date1El = document.getElementById("set-exam-date-exam1");
    var date2El = document.getElementById("set-exam-date-exam2");
    var date3El = document.getElementById("set-exam-date-exam3");
    var prevDates = (profile.examDates && typeof profile.examDates === "object") ? profile.examDates : {};
    var nextExamDates = {
      exam1: date1El ? String(date1El.value || "").trim() : (prevDates.exam1 || ""),
      exam2: date2El ? String(date2El.value || "").trim() : (prevDates.exam2 || ""),
      exam3: nextStage === "es"
        ? ""
        : (date3El ? String(date3El.value || "").trim() : (prevDates.exam3 || ""))
    };

    var editionsPatch = {};
    var editionSelects = document.querySelectorAll("select[data-setting-edition]");
    for (var i = 0; i < editionSelects.length; i++) {
      var sKey = editionSelects[i].getAttribute("data-setting-edition");
      editionsPatch[sKey] = editionSelects[i].value;
    }

    var updated = window.StudyPlanner.updateProfile(profile.id, {
      nickname: nickEl ? nickEl.value : profile.nickname,
      county: countyEl ? countyEl.value : profile.county,
      schoolName: schoolEl ? schoolEl.value : profile.schoolName,
      stage: nextStage,
      grade: nextGrade,
      semester: nextSemester,
      currentExamPeriod: examEl ? examEl.value : profile.currentExamPeriod,
      examMode: nextExamMode,
      examDates: nextExamDates,
      editions: editionsPatch
    });

    var effAfter = getEffectiveExamInfo(updated);
    if (effAfter && effAfter.examPeriod) {
      uiState.filters.examPeriod = effAfter.examPeriod;
    }
    syncFiltersWithProfile(updated, gradeOrSemChanged);

    if (shouldRegeneratePlan || gradeOrSemChanged) {
      window.StudyPlanner.generateWeeklyPlan(updated.id, {
        examPeriod: (effAfter && effAfter.examPeriod) || updated.currentExamPeriod
      });
    }

    return updated;
  }

  // =========================================================================
  // 事件委派綁定 (Event Delegation + 測驗鍵盤快捷鍵)
  // =========================================================================

  function bindGlobalEvents() {
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== "function") return;

      // 1. 切換深淺色主題
      if (target.closest("#btn-theme-toggle")) {
        applyColorMode(uiState.colorMode === "dark" ? "light" : "dark");
        return;
      }

      // 2. 開啟跨裝置備份彈窗與 QR 分享彈窗
      if (target.closest("#btn-open-qr")) {
        openQrModal();
        return;
      }
      if (target.closest("#btn-open-backup")) {
        openBackupModal();
        return;
      }

      // 3. 關閉彈窗
      var closeBtn = target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.getAttribute("data-close-modal"));
        return;
      }
      if (target.classList && target.classList.contains("modal-backdrop")) {
        target.classList.add("hidden");
        return;
      }

      // 4. 雙身分秒切膠囊列
      var profileBtn = target.closest("[data-switch-profile]");
      if (profileBtn) {
        var nextId = profileBtn.getAttribute("data-switch-profile");
        var switched = window.StudyPlanner.setActiveProfile(nextId);
        stopQuizTimer();
        uiState.activeQuiz = null;
        uiState.lastEncouragement = "";
        uiState.weakFilter.subject = "all";
        uiState.importer = {
          subject: "",
          unitId: "",
          sourceLabel: "",
          rawText: "",
          previewResult: null,
          lastImportedCount: 0,
          lastImportedIds: []
        };
        if (uiState.quizSubTab === "runner") uiState.quizSubTab = "hub";
        syncFiltersWithProfile(switched, true);
        renderAll();
        showToast("已切換至「" + switched.nickname + "（" + shortenSchoolName(switched.schoolName) + "・" + getGradeShortLabel(switched.grade) + getSemesterShortLabel(switched.semester) + "）」");
        return;
      }

      // 5. 五大主分頁切換
      var navBtn = target.closest(".nav-tab[data-tab]");
      if (navBtn) {
        switchTab(navBtn.getAttribute("data-tab"));
        return;
      }

      // 6. 線上段考與分析：四大子分頁切換
      var quizSubBtn = target.closest("[data-quiz-subtab]");
      if (quizSubBtn) {
        uiState.quizSubTab = quizSubBtn.getAttribute("data-quiz-subtab");
        if (uiState.activeTab !== "quiz") {
          switchTab("quiz");
        } else {
          renderQuizPanel();
        }
        return;
      }

      // 6b. 線上段考開考中心：一鍵快速切換段考階段（一段/二段/三段 或 期中/期末）
      var quickPeriodBtn = target.closest("[data-quick-exam-period]");
      if (quickPeriodBtn) {
        var nextPeriod = quickPeriodBtn.getAttribute("data-quick-exam-period");
        var qpProf = window.StudyPlanner.getActiveProfile();
        if (typeof window.StudyPlanner.setProfileExamPeriodQuick === "function") {
          window.StudyPlanner.setProfileExamPeriodQuick(qpProf.id, nextPeriod, "manual");
        } else {
          window.StudyPlanner.updateProfile(qpProf.id, { examMode: "manual", currentExamPeriod: nextPeriod });
        }
        uiState.filters.examPeriod = nextPeriod;
        renderAll();
        var updatedP = window.StudyPlanner.getActiveProfile();
        var nextEff = getEffectiveExamInfo(updatedP);
        showToast("🎯 已切換開考範圍為「" + (nextEff.periodLabel || nextPeriod) + "」（手動鎖定）！");
        return;
      }

      // 7. 依進度分頁：免登入速讀重點卡展開／收合
      var studyNoteToggle = target.closest("[data-toggle-study-note]");
      if (studyNoteToggle) {
        var snUnitId = studyNoteToggle.getAttribute("data-toggle-study-note");
        uiState.expandedStudyNotes[snUnitId] = !uiState.expandedStudyNotes[snUnitId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      // 8. 依進度分頁：外部延伸平台四步導航展開／收合
      var extLoopToggle = target.closest("[data-toggle-external-loop]");
      if (extLoopToggle) {
        var elUnitId = extLoopToggle.getAttribute("data-toggle-external-loop");
        uiState.expandedExternalLoops[elUnitId] = !uiState.expandedExternalLoops[elUnitId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      // 9. 一鍵進入指定單元站內刷題
      var startUnitBtn = target.closest("[data-start-unit-quiz]");
      if (startUnitBtn) {
        var uQuizId = startUnitBtn.getAttribute("data-start-unit-quiz");
        launchQuizSession({ mode: "unit", unitId: uQuizId, limit: 20 });
        return;
      }

      // 10. 題庫中心：切換即時詳解／模擬考模式
      var instantModeBtn = target.closest("[data-set-instant-mode]");
      if (instantModeBtn) {
        uiState.quizSettings.instantFeedback = instantModeBtn.getAttribute("data-set-instant-mode") === "true";
        renderQuizViewContent();
        return;
      }

      // 11. 題庫中心：單科開始測驗 / 單科錯題 / 跳轉本科速讀重點
      var startSubjBtn = target.closest("[data-start-subject-quiz]");
      if (startSubjBtn) {
        var sQuiz = startSubjBtn.getAttribute("data-start-subject-quiz");
        launchQuizSession({ mode: "subject", subject: sQuiz, limit: 15 });
        return;
      }
      var startSubjWrongBtn = target.closest("[data-start-subject-wrong]");
      if (startSubjWrongBtn) {
        var swQuiz = startSubjWrongBtn.getAttribute("data-start-subject-wrong");
        launchQuizSession({ mode: "wrong_review", subject: swQuiz, limit: 20 });
        return;
      }
      var gotoSubjExploreBtn = target.closest("[data-goto-subject-explore]");
      if (gotoSubjExploreBtn) {
        uiState.filters.subject = gotoSubjExploreBtn.getAttribute("data-goto-subject-explore");
        switchTab("explore");
        return;
      }

      // 12. 互動網頁測驗室：點擊選項 / 跳題 / 篩選檢討
      var optBtn = target.closest("[data-select-quiz-opt]");
      if (optBtn) {
        submitQuizOption(Number(optBtn.getAttribute("data-select-quiz-opt")));
        return;
      }
      var jumpBtn = target.closest("[data-jump-quiz-q]");
      if (jumpBtn && uiState.activeQuiz && !uiState.activeQuiz.finished) {
        uiState.activeQuiz.currentIndex = Number(jumpBtn.getAttribute("data-jump-quiz-q")) || 0;
        renderQuizPanel();
        return;
      }
      var revFilterBtn = target.closest("[data-review-filter]");
      if (revFilterBtn && uiState.activeQuiz && uiState.activeQuiz.finished) {
        uiState.activeQuiz.reviewFilter = revFilterBtn.getAttribute("data-review-filter");
        renderQuizViewContent();
        return;
      }

      // 13. 學習分析：一鍵智慧排入弱點單元至本週計畫
      var smartPlanBtn = target.closest("[data-smart-plan-unit]");
      if (smartPlanBtn) {
        var spUnitId = smartPlanBtn.getAttribute("data-smart-plan-unit");
        var spProf = window.StudyPlanner.getActiveProfile();
        var spRes = null;
        if (typeof window.StudyPlanner.addUnitToWeeklyPlanSmart === "function") {
          spRes = window.StudyPlanner.addUnitToWeeklyPlanSmart(spProf.id, spUnitId);
        } else {
          spRes = window.StudyPlanner.addCustomTaskToPlan(spProf.id, getTodayIndex(), spUnitId, "review");
        }
        renderNavBadges();
        showToast("✅ 已將弱點單元自動排入「" + ((spRes && spRes.dayLabel) || "本週負荷最低日") + "」練習計畫！");
        return;
      }

      // 14. 考卷匯入器：刪除單一自訂題目
      var delCustomBtn = target.closest("[data-delete-custom-q]");
      if (delCustomBtn && window.QuizEngine && typeof window.QuizEngine.deleteCustomQuestion === "function") {
        var delId = delCustomBtn.getAttribute("data-delete-custom-q");
        window.QuizEngine.deleteCustomQuestion(delId);
        renderNavBadges();
        renderQuizViewContent();
        showToast("🗑️ 已移除該自訂題目");
        return;
      }

      // 15. 錯題資料庫：科目篩選 / 儲存錯題心得 / 單題重練 / 標記已攻克
      var weakSubjBtn = target.closest("[data-weak-subj-filter]");
      if (weakSubjBtn) {
        uiState.weakFilter.subject = weakSubjBtn.getAttribute("data-weak-subj-filter");
        renderWeakNotebookPanel();
        return;
      }
      var saveQNoteBtn = target.closest("[data-save-q-note]");
      if (saveQNoteBtn && window.QuizEngine && typeof window.QuizEngine.saveQuestionNote === "function") {
        var qnId = saveQNoteBtn.getAttribute("data-save-q-note");
        var qnInput = document.getElementById("q-note-input-" + qnId);
        var qnProf = window.StudyPlanner.getActiveProfile();
        window.QuizEngine.saveQuestionNote(qnProf.id, qnId, qnInput ? qnInput.value.trim() : "");
        showToast("💾 錯題心得筆記已儲存！");
        return;
      }
      var retrySingleBtn = target.closest("[data-retry-single-wrong]");
      if (retrySingleBtn && window.QuizEngine) {
        var rsqId = retrySingleBtn.getAttribute("data-retry-single-wrong");
        var allQ = window.QuizEngine.getAllQuestions({});
        var foundQ = allQ.find(function (item) { return item.id === rsqId; });
        if (foundQ) {
          launchQuizSession({
            mode: "wrong_review",
            title: "🎯 單題錯題精準重練",
            customQuestionList: [foundQ],
            instantFeedback: true
          });
        }
        return;
      }
      var toggleMasteredBtn = target.closest("[data-toggle-q-mastered]");
      if (toggleMasteredBtn && window.QuizEngine && typeof window.QuizEngine.markQuestionMastered === "function") {
        var tmId = toggleMasteredBtn.getAttribute("data-toggle-q-mastered");
        var nextMastered = toggleMasteredBtn.getAttribute("data-next-mastered") === "true";
        var tmProf = window.StudyPlanner.getActiveProfile();
        window.QuizEngine.markQuestionMastered(tmProf.id, tmId, nextMastered);
        if (nextMastered) {
          launchConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.4);
          showToast("🎉 太讚了！已標記為「已攻克」！");
        } else {
          showToast("↩️ 已重新放回待複習錯題清單");
        }
        renderNavBadges();
        renderWeakNotebookPanel();
        return;
      }

      // 16. 分頁①：篩選科目、段考區間、關鍵字
      var subjBtn = target.closest("[data-filter-subject]");
      if (subjBtn) {
        uiState.filters.subject = subjBtn.getAttribute("data-filter-subject");
        renderExplorePanel();
        return;
      }

      var examBtn = target.closest("[data-filter-exam]");
      if (examBtn) {
        var chosenExam = examBtn.getAttribute("data-filter-exam");
        uiState.filters.examPeriod = chosenExam;
        if (chosenExam !== "all") {
          var curProf = window.StudyPlanner.getActiveProfile();
          window.StudyPlanner.updateProfile(curProf.id, { currentExamPeriod: chosenExam });
        }
        renderNavBadges();
        renderExplorePanel();
        return;
      }

      var kwChip = target.closest("[data-search-keyword]");
      if (kwChip) {
        var kw = kwChip.getAttribute("data-search-keyword") || "";
        uiState.filters.keyword = kw;
        var sInput = document.getElementById("unit-keyword-input");
        var cBtn = document.getElementById("btn-clear-search");
        if (sInput) sInput.value = kw;
        if (cBtn) cBtn.classList.toggle("hidden", !kw);
        renderExplorePanel();
        return;
      }

      if (target.closest("#btn-clear-search")) {
        uiState.filters.keyword = "";
        var sIn = document.getElementById("unit-keyword-input");
        var clBtn = document.getElementById("btn-clear-search");
        if (sIn) sIn.value = "";
        if (clBtn) clBtn.classList.add("hidden");
        renderExplorePanel();
        return;
      }

      var fbToggle = target.closest("[data-toggle-fallback]");
      if (fbToggle) {
        var fbUnitId = fbToggle.getAttribute("data-toggle-fallback");
        uiState.expandedFallbacks[fbUnitId] = !uiState.expandedFallbacks[fbUnitId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      var addDrawerBtn = target.closest("[data-toggle-add-drawer]");
      if (addDrawerBtn) {
        var uId = addDrawerBtn.getAttribute("data-toggle-add-drawer");
        uiState.openAddPlanDrawers[uId] = !uiState.openAddPlanDrawers[uId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      var confirmAddBtn = target.closest("[data-confirm-add-plan]");
      if (confirmAddBtn) {
        var addUnitId = confirmAddBtn.getAttribute("data-confirm-add-plan");
        var daySel = document.getElementById("add-day-" + addUnitId);
        var stepSel = document.getElementById("add-step-" + addUnitId);
        var dayIndex = daySel ? Number(daySel.value) : getTodayIndex();
        var stepType = stepSel ? stepSel.value : "practice";
        var activeProf = window.StudyPlanner.getActiveProfile();

        var res = window.StudyPlanner.addCustomTaskToPlan(activeProf.id, dayIndex, addUnitId, stepType);
        uiState.openAddPlanDrawers[addUnitId] = false;
        renderNavBadges();
        renderExploreUnitsList(activeProf);
        if (res && res.ok) {
          showToast("✅ 已排入「" + res.dayLabel + "」練習計畫！");
        }
        return;
      }

      var weakToggleBtn = target.closest("[data-toggle-weak]");
      if (weakToggleBtn) {
        var wUnitId = weakToggleBtn.getAttribute("data-toggle-weak");
        var prof = window.StudyPlanner.getActiveProfile();
        var toggleRes = window.StudyPlanner.toggleWeakUnit(prof.id, wUnitId, "");
        renderNavBadges();
        renderExploreUnitsList(prof);
        showToast(toggleRes.isWeak ? "🔖 已加入「錯題資料庫」，排程時將優先複習！" : "已從待加強單元移除");
        return;
      }

      var openWeakDrawerBtn = target.closest("[data-open-weak-drawer]");
      if (openWeakDrawerBtn) {
        var owId = openWeakDrawerBtn.getAttribute("data-open-weak-drawer");
        uiState.openWeakNoteDrawers[owId] = true;
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }
      var closeWeakDrawerBtn = target.closest("[data-close-weak-drawer]");
      if (closeWeakDrawerBtn) {
        var cwId = closeWeakDrawerBtn.getAttribute("data-close-weak-drawer");
        uiState.openWeakNoteDrawers[cwId] = false;
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      var inlineTagBtn = target.closest("[data-append-inline-tag]");
      if (inlineTagBtn) {
        var tagStr = inlineTagBtn.getAttribute("data-append-inline-tag");
        var tUnit = inlineTagBtn.getAttribute("data-target-unit");
        var ta = document.getElementById("inline-weak-note-" + tUnit);
        if (ta) {
          ta.value = ta.value.trim() ? (ta.value.trim() + "；" + tagStr) : tagStr;
        }
        return;
      }
      var saveInlineWeakBtn = target.closest("[data-save-inline-weak]");
      if (saveInlineWeakBtn) {
        var sUnit = saveInlineWeakBtn.getAttribute("data-save-inline-weak");
        var noteTa = document.getElementById("inline-weak-note-" + sUnit);
        var noteVal = noteTa ? noteTa.value.trim() : "";
        var aProf = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.updateWeakNote(aProf.id, sUnit, noteVal);
        uiState.openWeakNoteDrawers[sUnit] = false;
        renderNavBadges();
        renderExploreUnitsList(aProf);
        showToast("💾 已標記待加強並儲存單元筆記！");
        return;
      }

      // 17. 分頁③：本週練習計畫打卡與調整
      var checkTaskBtn = target.closest("[data-toggle-task]");
      if (checkTaskBtn) {
        var btnRect = checkTaskBtn.getBoundingClientRect ? checkTaskBtn.getBoundingClientRect() : null;
        var originX = btnRect ? (btnRect.left + btnRect.width / 2) : window.innerWidth * 0.5;
        var originY = btnRect ? (btnRect.top + btnRect.height / 2) : window.innerHeight * 0.4;
        var taskId = checkTaskBtn.getAttribute("data-toggle-task");
        var pActive = window.StudyPlanner.getActiveProfile();
        var doneRes = window.StudyPlanner.toggleTaskDone(pActive.id, taskId);
        if (doneRes && doneRes.ok) {
          uiState.lastEncouragement = doneRes.encouragement || "";
          renderNavBadges();
          renderWeeklyPlanPanel();
          if (doneRes.done) {
            launchConfettiBurst(originX, originY);
            if (doneRes.encouragement) {
              showToast("🎉 " + doneRes.encouragement);
            }
          }
        }
        return;
      }

      var rmTaskBtn = target.closest("[data-remove-task]");
      if (rmTaskBtn) {
        var rmId = rmTaskBtn.getAttribute("data-remove-task");
        var profNow = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.removeTaskFromPlan(profNow.id, rmId);
        renderNavBadges();
        renderWeeklyPlanPanel();
        showToast("已從本週計畫移除該項任務");
        return;
      }

      var prioPill = target.closest("[data-toggle-priority-subj]");
      if (prioPill) {
        prioPill.classList.toggle("checked");
        var isNowChecked = prioPill.classList.contains("checked");
        prioPill.setAttribute("aria-pressed", isNowChecked ? "true" : "false");
        var labelText = prioPill.textContent.replace(/^[✓+]\s*/, "");
        prioPill.textContent = (isNowChecked ? "✓ " : "+ ") + labelText;
        return;
      }

      // 18. 分頁④：單元錯題本操作
      var appendWeakTagBtn = target.closest("[data-append-weak-tag]");
      if (appendWeakTagBtn) {
        var wTag = appendWeakTagBtn.getAttribute("data-append-weak-tag");
        var wTarget = appendWeakTagBtn.getAttribute("data-target-unit");
        var wBox = document.getElementById("weak-note-box-" + wTarget);
        if (wBox) {
          wBox.value = wBox.value.trim() ? (wBox.value.trim() + "；" + wTag) : wTag;
        }
        return;
      }
      var saveWeakNoteBtn = target.closest("[data-save-weak-note]");
      if (saveWeakNoteBtn) {
        var swUnitId = saveWeakNoteBtn.getAttribute("data-save-weak-note");
        var swBox = document.getElementById("weak-note-box-" + swUnitId);
        var swProf = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.updateWeakNote(swProf.id, swUnitId, swBox ? swBox.value.trim() : "");
        showToast("💾 單元筆記已儲存！");
        return;
      }
      var addWeakTodayBtn = target.closest("[data-add-weak-today]");
      if (addWeakTodayBtn) {
        var awUnitId = addWeakTodayBtn.getAttribute("data-add-weak-today");
        var awProf = window.StudyPlanner.getActiveProfile();
        var awRes = window.StudyPlanner.addCustomTaskToPlan(awProf.id, getTodayIndex(), awUnitId, "review");
        renderNavBadges();
        if (awRes && awRes.ok) {
          showToast("✅ 已將此單元加入今日（" + awRes.dayLabel + "）課表！");
        }
        return;
      }
      var rmWeakBtn = target.closest("[data-remove-weak]");
      if (rmWeakBtn) {
        var rwUnitId = rmWeakBtn.getAttribute("data-remove-weak");
        var rwProf = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.toggleWeakUnit(rwProf.id, rwUnitId, "");
        renderNavBadges();
        renderWeakNotebookPanel();
        showToast("🎉 太棒了！已移出待加強單元！");
        return;
      }

      // 19. 分頁⑤：快速套用學校預設
      var presetBtn = target.closest("[data-apply-preset]");
      if (presetBtn) {
        var presetId = presetBtn.getAttribute("data-apply-preset");
        var curP = window.StudyPlanner.getActiveProfile();
        var applied = window.StudyPlanner.applySchoolPreset(curP.id, presetId);
        if (applied) {
          delete uiState.fallbackDemoBackup[applied.id];
          window.StudyPlanner.generateWeeklyPlan(applied.id, { examPeriod: applied.currentExamPeriod });
          syncFiltersWithProfile(applied, true);
          renderAll();
          showToast("🏫 已套用「" + applied.schoolName + "」預設版本並同步更新課表！");
        }
        return;
      }

      // 20. 通用 data-action 派發
      var actionBtn = target.closest("[data-action]");
      if (actionBtn) {
        handleActionClick(actionBtn.getAttribute("data-action"));
      }
    });

    // Change 事件委派
    document.addEventListener("change", function (e) {
      var target = e.target;
      if (!target) return;

      if (target.matches("select[data-quick-subject]")) {
        var subjId = target.getAttribute("data-quick-subject");
        var newPubId = target.value;
        var prof = window.StudyPlanner.getActiveProfile();
        var patchEditions = {};
        patchEditions[subjId] = newPubId;
        window.StudyPlanner.updateProfile(prof.id, { editions: patchEditions });
        renderExplorePanel();
        showToast("已將科目版本切換為「" + target.options[target.selectedIndex].text + "」，推薦卡片已即時更新！");
        return;
      }

      if (target.id === "chk-show-mastered") {
        uiState.weakFilter.includeMastered = Boolean(target.checked);
        renderWeakNotebookPanel();
        return;
      }

      // 彈窗 3：自訂本次段考範圍勾選單元
      if (target.matches("input[data-scope-unit-check]")) {
        var scUnitId = target.getAttribute("data-scope-unit-check");
        if (target.checked) {
          uiState.scopeModal.selectedMap[scUnitId] = true;
        } else {
          delete uiState.scopeModal.selectedMap[scUnitId];
        }
        renderScopeModalBody();
        return;
      }

      // 設定頁：切換段考判斷模式卡片樣式高亮
      if (target.matches('input[name="set-exam-mode"]')) {
        var modeCards = document.querySelectorAll(".exam-mode-card");
        for (var mc = 0; mc < modeCards.length; mc++) {
          var rad = modeCards[mc].querySelector('input[name="set-exam-mode"]');
          modeCards[mc].classList.toggle("is-selected", Boolean(rad && rad.checked));
        }
        return;
      }

      // 匯入器科目／單元／來源變更
      if (target.id === "imp-subject") {
        uiState.importer.subject = target.value;
        uiState.importer.unitId = "";
        var impProf = window.StudyPlanner.getActiveProfile();
        ensureImporterDefaults(impProf);
        if (uiState.importer.rawText.trim()) runImporterPreview(impProf);
        renderQuizViewContent();
        return;
      }
      if (target.id === "imp-unit") {
        uiState.importer.unitId = target.value;
        if (uiState.importer.rawText.trim()) {
          runImporterPreview(window.StudyPlanner.getActiveProfile());
          renderQuizViewContent();
        }
        return;
      }
      if (target.id === "imp-source") {
        uiState.importer.sourceLabel = target.value.trim();
        return;
      }

      if (target.id === "set-grade") {
        var curProf = window.StudyPlanner.getActiveProfile();
        var chosenGrade = Number(target.value);
        var nickVal = (document.getElementById("set-nickname") || {}).value || curProf.nickname;
        var countyVal = (document.getElementById("set-county") || {}).value || curProf.county;
        var schoolVal = (document.getElementById("set-school") || {}).value || curProf.schoolName;
        var semVal = Number((document.getElementById("set-semester") || {}).value || curProf.semester);

        var updatedPreview = window.StudyPlanner.updateProfile(curProf.id, {
          nickname: nickVal,
          county: countyVal,
          schoolName: schoolVal,
          stage: chosenGrade >= 7 ? "jh" : "es",
          grade: chosenGrade,
          semester: semVal
        });
        syncFiltersWithProfile(updatedPreview, true);
        renderAll();
        showToast("已切換為「" + getGradeShortLabel(chosenGrade) + "」，適用科目清單已自動對應更新！");
        return;
      }

      if (target.matches("textarea[data-weak-note-input]")) {
        var unitId = target.getAttribute("data-weak-note-input");
        var activeP = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.updateWeakNote(activeP.id, unitId, target.value.trim());
        return;
      }

      if (target.id === "backup-file-input" && target.files && target.files[0]) {
        var file = target.files[0];
        var reader = new FileReader();
        reader.onload = function (ev) {
          var content = ev.target ? String(ev.target.result || "") : "";
          var impRes = window.StudyPlanner.importDataJSON(content);
          if (impRes && impRes.ok) {
            closeModal("modal-backup");
            syncFiltersWithProfile(impRes.activeProfile, true);
            renderAll();
            showToast("✅ 備份檔案匯入成功！雙人進度與錯題資料庫已完整同步。");
          } else {
            showToast("⚠️ " + ((impRes && impRes.error) || "檔案格式無效"));
          }
        };
        reader.readAsText(file, "UTF-8");
      }
    });

    // 即時輸入事件（搜尋框與匯入器文字框同步）
    document.addEventListener("input", function (e) {
      var target = e.target;
      if (!target) return;

      if (target.id === "unit-keyword-input") {
        var val = target.value || "";
        uiState.filters.keyword = val;
        var clearBtn = document.getElementById("btn-clear-search");
        if (clearBtn) clearBtn.classList.toggle("hidden", !val.trim());
        renderExploreFilters(window.StudyPlanner.getActiveProfile());
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      if (target.id === "importer-raw-textarea") {
        uiState.importer.rawText = target.value || "";
        return;
      }

      if (target.id === "imp-source") {
        uiState.importer.sourceLabel = target.value || "";
      }
    });

    // 鍵盤事件：ESC 關彈窗 ＋ 測驗室 1-4 / A-D / Enter / 左右鍵
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("modal-lookup");
        closeModal("modal-backup");
        closeModal("modal-scope");
        closeModal("modal-qr");
        return;
      }

      var aq = uiState.activeQuiz;
      if (uiState.activeTab !== "quiz" || uiState.quizSubTab !== "runner" || !aq || aq.finished) {
        return;
      }

      var activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
        return;
      }

      var k = (e.key || "").toLowerCase();
      var optMap = { "1": 0, "a": 0, "2": 1, "b": 1, "3": 2, "c": 2, "4": 3, "d": 3 };
      if (Object.prototype.hasOwnProperty.call(optMap, k)) {
        e.preventDefault();
        submitQuizOption(optMap[k]);
        return;
      }

      if (e.key === "ArrowLeft" && aq.currentIndex > 0) {
        e.preventDefault();
        aq.currentIndex--;
        renderQuizPanel();
        return;
      }

      if (e.key === "ArrowRight" && aq.currentIndex < aq.questions.length - 1) {
        e.preventDefault();
        aq.currentIndex++;
        renderQuizPanel();
        return;
      }

      if (e.key === "Enter") {
        var curQ = aq.questions[aq.currentIndex];
        var hasAns = curQ && Object.prototype.hasOwnProperty.call(aq.answersMap, curQ.id);
        if (!hasAns) return;
        e.preventDefault();
        if (aq.currentIndex < aq.questions.length - 1) {
          aq.currentIndex++;
          renderQuizPanel();
        } else {
          finishActiveQuiz();
        }
      }
    });
  }

  function handleActionClick(action) {
    var profile = window.StudyPlanner.getActiveProfile();

    if (action === "open-lookup-modal") {
      openLookupModal();
      return;
    }

    if (action === "open-scope-modal") {
      openScopeModal();
      return;
    }

    if (action === "open-qr-modal") {
      openQrModal();
      return;
    }

    if (action === "copy-site-url") {
      var copyFallback = function () {
        var ta = document.createElement("textarea");
        ta.value = SITE_DEPLOY_URL;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("📋 已複製部署網址至剪貼簿！");
        } catch (err) {
          showToast("⚠️ 無法自動複製，請手動複製網址");
        }
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE_DEPLOY_URL).then(function () {
          showToast("📋 已複製部署網址至剪貼簿！");
        }).catch(copyFallback);
      } else {
        copyFallback();
      }
      return;
    }

    if (action === "download-qr-png") {
      var svgEl = document.getElementById("site-qr-svg");
      if (!svgEl) return;
      var svgClone = svgEl.cloneNode(true);
      svgClone.setAttribute("width", "512");
      svgClone.setAttribute("height", "512");
      var svgStr = (typeof XMLSerializer !== "undefined")
        ? new XMLSerializer().serializeToString(svgClone)
        : svgClone.outerHTML;
      var svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      var svgUrl = URL.createObjectURL(svgBlob);
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = 512;
        var ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, 512, 512);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, 0, 0, 512, 512);
          canvas.toBlob(function (pngBlob) {
            if (!pngBlob) return;
            var pngUrl = URL.createObjectURL(pngBlob);
            var a = document.createElement("a");
            a.href = pngUrl;
            a.download = "kh-sisters-study-nav-qrcode.png";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(pngUrl); }, 500);
            showToast("⬇️ 已下載網站 QR Code 圖檔！");
          }, "image/png");
        }
        URL.revokeObjectURL(svgUrl);
      };
      img.onerror = function () {
        URL.revokeObjectURL(svgUrl);
        showToast("⚠️ 無法匯出 PNG，請直接於畫面上掃描 QR Code");
      };
      img.src = svgUrl;
      return;
    }

    if (action === "goto-settings") {
      switchTab("settings");
      return;
    }

    if (action === "goto-settings-dates") {
      switchTab("settings");
      setTimeout(function () {
        var calCard = document.getElementById("settings-exam-calendar-card");
        if (calCard && typeof calCard.scrollIntoView === "function") {
          calCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
      return;
    }

    if (action === "switch-exam-auto") {
      if (typeof window.StudyPlanner.setProfileExamPeriodQuick === "function") {
        window.StudyPlanner.setProfileExamPeriodQuick(profile.id, null, "auto");
      } else {
        window.StudyPlanner.updateProfile(profile.id, { examMode: "auto" });
      }
      var refreshedAuto = window.StudyPlanner.getActiveProfile();
      var autoEff = getEffectiveExamInfo(refreshedAuto);
      uiState.filters.examPeriod = autoEff.examPeriod || refreshedAuto.currentExamPeriod;
      renderAll();
      showToast("🤖 已切回自動判斷模式（目前鎖定：" + (autoEff.periodLabel || autoEff.examPeriod) + "）！");
      return;
    }

    if (action === "save-settings-dates-only") {
      var savedCal = collectAndSaveSettingsForm(false);
      var effCal = getEffectiveExamInfo(savedCal);
      renderAll();
      showToast("📅 已儲存段考日期與判斷模式！目前備戰：" + (effCal.periodLabel || effCal.examPeriod) + (effCal.countdownText ? "（" + effCal.countdownText + "）" : ""));
      return;
    }

    if (action === "clear-exam-dates") {
      var d1 = document.getElementById("set-exam-date-exam1");
      var d2 = document.getElementById("set-exam-date-exam2");
      var d3 = document.getElementById("set-exam-date-exam3");
      if (d1) d1.value = "";
      if (d2) d2.value = "";
      if (d3) d3.value = "";
      window.StudyPlanner.updateProfile(profile.id, {
        examMode: "auto",
        examDates: { exam1: "", exam2: "", exam3: "" }
      });
      var clearedProf = window.StudyPlanner.getActiveProfile();
      var clearedEff = getEffectiveExamInfo(clearedProf);
      uiState.filters.examPeriod = clearedEff.examPeriod || clearedProf.currentExamPeriod;
      renderAll();
      showToast("🧹 已清空自訂段考日期，改用台灣學期預設行事曆自動判斷！");
      return;
    }

    // 彈窗 3：🎯 自訂本次段考範圍操作
    if (action === "scope-reset-default") {
      var rstPeriod = uiState.scopeModal.examPeriod || getEffectiveExamInfo(profile).examPeriod;
      if (typeof window.StudyPlanner.resetCustomExamScope === "function") {
        window.StudyPlanner.resetCustomExamScope(profile.id, rstPeriod);
      }
      var updatedAfterReset = window.StudyPlanner.getActiveProfile();
      var defIds = getEffectiveUnitIdsList(updatedAfterReset, rstPeriod);
      var nextMap = {};
      for (var ri = 0; ri < defIds.length; ri++) {
        nextMap[defIds[ri]] = true;
      }
      uiState.scopeModal.selectedMap = nextMap;
      window.StudyPlanner.generateWeeklyPlan(updatedAfterReset.id, { examPeriod: rstPeriod });
      renderScopeModalBody();
      renderAll();
      showToast("✨ 已恢復課綱預設段考範圍！");
      return;
    }

    if (action === "scope-select-all") {
      var allSemUnits = window.StudyPlanner.queryUnits(profile, { subject: "all", examPeriod: "all", keyword: "" });
      var allMap = {};
      for (var ai = 0; ai < allSemUnits.length; ai++) {
        allMap[allSemUnits[ai].id] = true;
      }
      uiState.scopeModal.selectedMap = allMap;
      renderScopeModalBody();
      return;
    }

    if (action === "scope-clear-all") {
      uiState.scopeModal.selectedMap = {};
      renderScopeModalBody();
      return;
    }

    if (action === "scope-apply-save") {
      var savePeriod = uiState.scopeModal.examPeriod || getEffectiveExamInfo(profile).examPeriod;
      var chosenIds = Object.keys(uiState.scopeModal.selectedMap).filter(function (k) {
        return Boolean(uiState.scopeModal.selectedMap[k]);
      });
      if (chosenIds.length === 0) {
        showToast("⚠️ 請至少勾選 1 個要考的單元，或點「一鍵恢復課綱預設範圍」！ ");
        return;
      }
      if (typeof window.StudyPlanner.setCustomExamScope === "function") {
        window.StudyPlanner.setCustomExamScope(profile.id, savePeriod, chosenIds);
      }
      var afterScopeProf = window.StudyPlanner.getActiveProfile();
      uiState.filters.examPeriod = savePeriod;
      window.StudyPlanner.generateWeeklyPlan(afterScopeProf.id, { examPeriod: savePeriod });
      closeModal("modal-scope");
      renderAll();
      showToast("✅ 已套用自訂段考範圍（共 " + chosenIds.length + " 個單元），找資源・題庫中心・本週課表已同步更新！");
      return;
    }

    if (action === "goto-explore") {
      switchTab("explore");
      return;
    }

    if (action === "goto-weak") {
      switchTab("weak");
      return;
    }

    if (action === "goto-quiz-hub") {
      uiState.quizSubTab = "hub";
      switchTab("quiz");
      return;
    }

    // 直接開刷本階段段考題（15題全科模擬考）
    if (action === "quick-start-stage-exam" || action === "start-full-exam") {
      launchQuizSession({ mode: "full_exam", limit: 15 });
      return;
    }

    // 專屬錯題特訓
    if (action === "start-wrong-review") {
      launchQuizSession({ mode: "wrong_review", limit: 20, instantFeedback: true });
      return;
    }

    // 測驗室控制
    if (action === "quiz-prev-q" && uiState.activeQuiz && uiState.activeQuiz.currentIndex > 0) {
      uiState.activeQuiz.currentIndex--;
      renderQuizPanel();
      return;
    }

    if (action === "quiz-next-q" && uiState.activeQuiz && uiState.activeQuiz.currentIndex < uiState.activeQuiz.questions.length - 1) {
      uiState.activeQuiz.currentIndex++;
      renderQuizPanel();
      return;
    }

    if (action === "quiz-finish") {
      finishActiveQuiz();
      return;
    }

    if (action === "exit-quiz-runner") {
      stopQuizTimer();
      uiState.activeQuiz = null;
      uiState.quizSubTab = "hub";
      renderQuizPanel();
      return;
    }

    if (action === "retry-session-wrong" && uiState.activeQuiz && uiState.activeQuiz.report) {
      var wrongs = uiState.activeQuiz.report.wrongQuestions || [];
      var qList = wrongs.map(function (w) { return w && w.question ? w.question : w; }).filter(Boolean);
      if (qList.length > 0) {
        launchQuizSession({
          mode: "wrong_review",
          title: "🔥 本次錯題立即重練（" + qList.length + " 題）",
          customQuestionList: qList,
          instantFeedback: true
        });
      }
      return;
    }

    // 考卷匯入器動作
    if (action === "load-sample-exam") {
      if (!window.ExamImporter || typeof window.ExamImporter.getSampleText !== "function") {
        showToast("⚠️ 示範考卷載入器尚未就緒");
        return;
      }
      uiState.importer.rawText = window.ExamImporter.getSampleText(profile.stage);
      uiState.importer.lastImportedCount = 0;
      runImporterPreview(profile);
      renderQuizViewContent();
      showToast("✨ 已載入「" + (profile.stage === "es" ? "勝利國小" : "左營國中") + "」示範考卷並自動解析預覽！");
      return;
    }

    if (action === "parse-exam-preview") {
      var rawEl = document.getElementById("importer-raw-textarea");
      var srcEl = document.getElementById("imp-source");
      if (rawEl) uiState.importer.rawText = rawEl.value || "";
      if (srcEl) uiState.importer.sourceLabel = srcEl.value.trim();
      var parsed = runImporterPreview(profile);
      renderQuizViewContent();
      if (parsed && parsed.questions && parsed.questions.length > 0) {
        showToast("🔍 成功解析出 " + parsed.questions.length + " 題選擇題，請確認右側預覽後寫入題庫！");
      } else {
        showToast("⚠️ 無法解析題目，請點選「✨ 載入示範考卷」參考格式！");
      }
      return;
    }

    if (action === "clear-importer") {
      uiState.importer.rawText = "";
      uiState.importer.previewResult = null;
      uiState.importer.lastImportedCount = 0;
      renderQuizViewContent();
      return;
    }

    if (action === "commit-imported-questions") {
      if (!window.QuizEngine || typeof window.QuizEngine.importCustomQuestions !== "function") {
        showToast("⚠️ 題庫引擎尚未就緒");
        return;
      }
      var previewRes = uiState.importer.previewResult;
      if (!previewRes || !Array.isArray(previewRes.questions) || previewRes.questions.length === 0) {
        showToast("⚠️ 請先解析考卷文字再寫入題庫");
        return;
      }
      var impResult = window.QuizEngine.importCustomQuestions(profile.id, previewRes.questions);
      var added = (impResult && typeof impResult.addedCount === "number") ? impResult.addedCount : previewRes.questions.length;
      uiState.importer.lastImportedCount = added;
      uiState.importer.lastImportedIds = previewRes.questions.map(function (q) { return q.id; });
      uiState.importer.rawText = "";
      uiState.importer.previewResult = null;
      renderNavBadges();
      renderQuizViewContent();
      launchConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.35);
      showToast("💾 成功寫入 " + added + " 題自訂考題！現在即可開考！");
      return;
    }

    if (action === "start-last-imported" && window.QuizEngine) {
      var ids = uiState.importer.lastImportedIds || [];
      var allQs = window.QuizEngine.getAllQuestions({});
      var matched = allQs.filter(function (q) { return ids.indexOf(q.id) !== -1; });
      if (matched.length > 0) {
        launchQuizSession({
          mode: "unit",
          title: "✨ 剛匯入的自訂考卷測驗",
          customQuestionList: matched,
          instantFeedback: uiState.quizSettings.instantFeedback
        });
      }
      return;
    }

    if (action === "start-all-custom-quiz" && window.QuizEngine) {
      var allStageQs = window.QuizEngine.getAllQuestions({ stage: profile.stage, grade: profile.grade });
      var customList = allStageQs.filter(function (q) { return Boolean(q.isCustom) || String(q.id || "").indexOf("custom-") === 0; });
      if (customList.length > 0) {
        launchQuizSession({
          mode: "subject",
          title: "🗂️ 自訂匯入題庫總測驗",
          customQuestionList: customList,
          instantFeedback: uiState.quizSettings.instantFeedback
        });
      }
      return;
    }

    if (action === "reset-explore-filters") {
      uiState.filters.subject = "all";
      uiState.filters.examPeriod = "all";
      uiState.filters.keyword = "";
      var sIn = document.getElementById("unit-keyword-input");
      var cBtn = document.getElementById("btn-clear-search");
      if (sIn) sIn.value = "";
      if (cBtn) cBtn.classList.add("hidden");
      renderExplorePanel();
      return;
    }

    if (action === "trigger-fallback-demo") {
      var subjects = window.StudyPlanner.getSubjectsForProfile(profile);
      var targetSubj = uiState.filters.subject !== "all"
        ? uiState.filters.subject
        : (subjects[0] ? subjects[0].id : "english");
      var prevPub = (profile.editions && profile.editions[targetSubj]) ? profile.editions[targetSubj] : "hanlin";
      uiState.fallbackDemoBackup[profile.id] = { subject: targetSubj, previousPubId: prevPub };

      var patch = {};
      patch[targetSubj] = "other";
      window.StudyPlanner.updateProfile(profile.id, { editions: patch });
      uiState.filters.subject = targetSubj;
      renderExplorePanel();
      showToast("🟡 已切換為「跨版通用（未確認版本）」，請觀察下方卡片自動展開的三步替補指南！");
      return;
    }

    if (action === "restore-fallback-demo") {
      var backup = uiState.fallbackDemoBackup[profile.id];
      if (backup) {
        var restorePatch = {};
        restorePatch[backup.subject] = backup.previousPubId;
        window.StudyPlanner.updateProfile(profile.id, { editions: restorePatch });
        delete uiState.fallbackDemoBackup[profile.id];
      }
      uiState.filters.subject = "all";
      renderExplorePanel();
      showToast("🟢 已恢復學校原本設定之出版社版本！");
      return;
    }

    if (action === "regenerate-weekly-plan") {
      var examSel = document.getElementById("plan-cfg-exam");
      var wdSel = document.getElementById("plan-cfg-weekday");
      var weSel = document.getElementById("plan-cfg-weekend");
      var checkedPills = document.querySelectorAll("#plan-priority-pills .priority-check-pill.checked");
      var prioIds = [];
      for (var i = 0; i < checkedPills.length; i++) {
        prioIds.push(checkedPills[i].getAttribute("data-toggle-priority-subj"));
      }

      var chosenExam = examSel ? examSel.value : profile.currentExamPeriod;
      window.StudyPlanner.updateProfile(profile.id, { currentExamPeriod: chosenExam });
      window.StudyPlanner.generateWeeklyPlan(profile.id, {
        examPeriod: chosenExam,
        weekdayMinutes: wdSel ? Number(wdSel.value) : profile.weekdayMinutes,
        weekendMinutes: weSel ? Number(weSel.value) : profile.weekendMinutes,
        prioritySubjects: prioIds
      });
      uiState.lastEncouragement = "✨ 已依最新進度與優先科目重新排好週一至週日練習課表！";
      renderNavBadges();
      renderWeeklyPlanPanel();
      showToast("✨ 本週練習計畫已智慧重排完成！");
      return;
    }

    if (action === "scroll-to-today") {
      var todayCard = document.getElementById("today-plan-card");
      if (todayCard && typeof todayCard.scrollIntoView === "function") {
        todayCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (action === "prioritize-weak-to-plan") {
      window.StudyPlanner.generateWeeklyPlan(profile.id, {
        examPeriod: profile.currentExamPeriod
      });
      uiState.lastEncouragement = "🔖 已將錯題與待加強單元優先排入本週練習時段！";
      renderNavBadges();
      switchTab("plan");
      showToast("⚡ 已將所有待加強單元優先排入本週課表！");
      return;
    }

    if (action === "add-sample-weak") {
      var sampleUnits = window.StudyPlanner.queryUnits(profile, {
        subject: "all",
        examPeriod: profile.currentExamPeriod || "all",
        keyword: ""
      });
      if (sampleUnits.length === 0) {
        sampleUnits = window.StudyPlanner.queryUnits(profile, { subject: "all", examPeriod: "all", keyword: "" });
      }
      if (sampleUnits[0]) {
        var sampleNote = profile.stage === "jh"
          ? "計算步驟中遇到括號與正負號時，記得先檢查變號規則再合併同類項"
          : "應用題要先圈出單位與問題關鍵字，列式後再驗算一次";
        window.StudyPlanner.updateWeakNote(profile.id, sampleUnits[0].id, sampleNote);
        renderNavBadges();
        renderWeakNotebookPanel();
        showToast("💡 已加入一筆示範單元筆記，您可隨時編輯或移除！");
      }
      return;
    }

    if (action === "save-settings-and-explore") {
      var saved1 = collectAndSaveSettingsForm(false);
      renderAll();
      switchTab("explore");
      showToast("✅ 已儲存「" + saved1.nickname + "」的學校與版本設定！");
      return;
    }

    if (action === "save-settings-and-replan") {
      var saved2 = collectAndSaveSettingsForm(true);
      renderAll();
      switchTab("plan");
      showToast("✨ 已儲存設定並重新產生本週練習計畫！");
      return;
    }

    if (action === "copy-backup-json") {
      var expArea = document.getElementById("backup-export-textarea");
      if (!expArea) return;
      var jsonStr = expArea.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(jsonStr).then(function () {
          showToast("📋 已複製 JSON 備份碼至剪貼簿！");
        }).catch(function () {
          expArea.select();
          document.execCommand("copy");
          showToast("📋 已選取並複製備份碼！");
        });
      } else {
        expArea.select();
        document.execCommand("copy");
        showToast("📋 已複製備份碼！");
      }
      return;
    }

    if (action === "download-backup-file") {
      var dataStr = window.StudyPlanner.exportDataJSON();
      var blob = new Blob([dataStr], { type: "application/json;charset=utf-8" });
      var blobUrl = URL.createObjectURL(blob);
      var tempLink = document.createElement("a");
      var dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      tempLink.href = blobUrl;
      tempLink.download = "k12-study-navigator-backup-" + dateTag + ".json";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
      setTimeout(function () { URL.revokeObjectURL(blobUrl); }, 500);
      showToast("⬇️ 已下載 .json 備份檔！");
      return;
    }

    if (action === "import-from-textarea") {
      var impArea = document.getElementById("backup-import-textarea");
      var rawInput = impArea ? impArea.value : "";
      var result = window.StudyPlanner.importDataJSON(rawInput);
      if (result && result.ok) {
        closeModal("modal-backup");
        syncFiltersWithProfile(result.activeProfile, true);
        renderAll();
        showToast("✅ 學習資料與錯題資料庫匯入成功！");
      } else {
        showToast("⚠️ " + ((result && result.error) || "匯入失敗，請檢查 JSON 格式"));
      }
      return;
    }

    if (action === "reset-all-data") {
      var resetBtn = document.getElementById("btn-reset-default");
      if (!uiState.confirmResetPending) {
        uiState.confirmResetPending = true;
        if (resetBtn) {
          resetBtn.textContent = "⚠️ 再點一次確認重置為初始預設值";
        }
        return;
      }
      stopQuizTimer();
      var resetRes = window.StudyPlanner.resetDefaultData();
      uiState.confirmResetPending = false;
      uiState.activeQuiz = null;
      uiState.fallbackDemoBackup = {};
      uiState.lastEncouragement = "";
      closeModal("modal-backup");
      syncFiltersWithProfile(resetRes.activeProfile, true);
      renderAll();
      showToast("🔄 已恢復為左營國中 7上 ＆ 勝利國小 5上 預設資料！");
    }
  }

  // =========================================================================
  // 啟動初始化 (Bootstrap)
  // =========================================================================

  function bootstrapApp() {
    initColorMode();
    renderHeaderSeasonHint();

    if (window.QuizEngine && typeof window.QuizEngine.init === "function") {
      window.QuizEngine.init();
    }

    if (!window.StudyPlanner) {
      console.error("StudyPlanner 尚未載入，請確認 js/planner.js 路徑正確。");
      return;
    }

    var initResult = window.StudyPlanner.init();

    if (window.CURRICULUM_DATA && Array.isArray(window.CURRICULUM_DATA.units) && window.CURRICULUM_DATA.units.length > 0) {
      var allProfs = window.StudyPlanner.getProfiles();
      for (var i = 0; i < allProfs.length; i++) {
        var existingPlan = window.StudyPlanner.getWeeklyPlan(allProfs[i].id);
        if (!existingPlan || !existingPlan.stats || existingPlan.stats.totalTasks === 0) {
          window.StudyPlanner.generateWeeklyPlan(allProfs[i].id);
        }
      }
    }

    syncFiltersWithProfile(initResult.activeProfile, true);
    bindGlobalEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapApp);
  } else {
    bootstrapApp();
  }
})();
