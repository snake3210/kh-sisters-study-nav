/**
 * 國中小雙學制「依進度＆出版社版本」學習導航系統
 * 前端互動介面組裝與渲染控制器 (js/app.js)
 *
 * 負責功能：
 * 1. 頂部雙身分秒切膠囊列（國中姊姊靛藍青綠主題 ⇄ 國小妹妹珊瑚暖橘主題）與深淺色護眼模式
 * 2. 分頁 ①「依進度找資源」：學校版本摘要、單科版本快速切換、無對應版本一鍵體驗、多維篩選、四步學習閉環卡片
 * 3. 分頁 ②「本週練習計畫」：SVG 進度圓環、智慧排程設定面板、週一～週日打卡表（今日高亮＆分齡暖心鼓勵語）
 * 4. 分頁 ③「錯題與待加強本」：錯題心得筆記編輯、常用錯因標籤、一鍵優先排入本週計畫
 * 5. 分頁 ④「學校＆版本設定」：左營國中／勝利國小快速預設、22縣市與小一～國三全支援、查版本傳送門與 OpenID 指南
 * 6. 跨裝置 JSON 備份匯出入彈窗與非阻塞 Toast 通知
 */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "k12_study_theme_mode";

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
    colorMode: "light",
    filters: {
      subject: "all",
      examPeriod: "exam2",
      keyword: ""
    },
    expandedFallbacks: {},      // unitId -> boolean
    openAddPlanDrawers: {},     // unitId -> boolean
    openWeakNoteDrawers: {},    // unitId -> boolean
    lastEncouragement: "",      // 最近一次打卡回饋語
    fallbackDemoBackup: {},     // profileId -> { subject, previousPubId } 供一鍵體驗跨版後還原
    confirmResetPending: false  // 避免使用原生 window.confirm 阻斷瀏覽器
  };

  // =========================================================================
  // 安全字串與外部網址處理工具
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

  /**
   * 打卡完成時噴發繽紛五彩紙花與星星粒子慶祝特效（約 1.75 秒自動清除）
   */
  function launchConfettiBurst(originX, originY) {
    var layer = document.getElementById("confetti-layer");
    if (!layer) return;

    var startX = typeof originX === "number" ? originX : window.innerWidth * 0.5;
    var startY = typeof originY === "number" ? originY : window.innerHeight * 0.38;
    var symbols = ["★", "✦", "●", "■", "▲", "❤"];
    var count = 46;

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
        var velocity = 90 + Math.random() * 210;
        var dx = Math.cos(angle) * velocity;
        var dyUp = Math.sin(angle) * velocity - (75 + Math.random() * 95);
        var dyEnd = dyUp + 240 + Math.random() * 160;
        var rot = (Math.random() > 0.5 ? 1 : -1) * (280 + Math.random() * 420);
        var duration = 1250 + Math.round(Math.random() * 500);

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
  // 主題色與頂部導覽渲染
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

    // 計算目前篩選或全學期單元數
    var allUnits = window.StudyPlanner.queryUnits(active, { subject: "all", examPeriod: "all", keyword: "" });
    var plan = window.StudyPlanner.getWeeklyPlan(active.id);
    var weakList = window.StudyPlanner.getWeakUnits(active.id);

    var unitsBadge = document.getElementById("nav-badge-units");
    var planBadge = document.getElementById("nav-badge-plan");
    var weakBadge = document.getElementById("nav-badge-weak");

    if (unitsBadge) unitsBadge.textContent = String(allUnits.length);
    if (planBadge && plan && plan.stats) {
      planBadge.textContent = plan.stats.completedTasks + "/" + plan.stats.totalTasks;
    }
    if (weakBadge) weakBadge.textContent = String(weakList.length);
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
  // 分頁 ①：依進度找資源 (Explore Units & 4-Step Learning Loop)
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
      uiState.filters.examPeriod = profile.currentExamPeriod || "exam2";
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

    // 確認該科目在目前年級有效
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
    var currentExamObj = examPeriods[0] || { name: "定期評量" };
    for (var i = 0; i < examPeriods.length; i++) {
      if (examPeriods[i].id === profile.currentExamPeriod) {
        currentExamObj = examPeriods[i];
        break;
      }
    }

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

    var tipActionHtml = "";
    if (hasDemoBackup && hasFallbackSubject) {
      tipActionHtml =
        '<button type="button" class="fallback-demo-btn" data-action="restore-fallback-demo">' +
          '↩️ 已啟動跨版對照示範・點此恢復原本學校版本' +
        '</button>';
    } else {
      tipActionHtml =
        '<button type="button" class="fallback-demo-btn" data-action="trigger-fallback-demo">' +
          '🧪 點此測試「無對應版本」跨版替補推薦' +
        '</button>';
    }

    banner.innerHTML =
      '<div class="banner-top">' +
        '<div class="banner-identity">' +
          '<div class="banner-avatar" aria-hidden="true">' + escapeHtml(profile.avatar || (profile.stage === "es" ? "🌟" : "🎒")) + '</div>' +
          '<div>' +
            '<div class="banner-school-line">' +
              '<h2 class="banner-school-name">' + escapeHtml(profile.county + "・" + profile.schoolName) + '</h2>' +
              '<span class="stage-pill">' + escapeHtml(profile.nickname + "｜" + stageLabel + " " + gradeSemText) + '</span>' +
            '</div>' +
            '<p class="banner-submeta">目前鎖定進度：<strong>' + escapeHtml(currentExamObj.name) + '</strong> ｜ 可直接於下方快速切換單科版本，即時檢視對應資源與跨版攻略</p>' +
          '</div>' +
        '</div>' +
        '<div class="banner-tools">' +
          '<button type="button" class="btn-outline-brand" data-action="open-lookup-modal">🔍 30秒查學校版本傳送門</button>' +
          '<button type="button" class="btn-secondary" data-action="goto-settings">⚙️ 修改學校／年級學期</button>' +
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

    // 計算各科在目前段考篩選下的單元數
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

  function renderUnitCard(unit) {
    var pub = unit.selectedPublisher || { shortName: "跨版通用", color: "#64748b" };
    var isTier1 = unit.matchTier === "tier1";
    var tierBadgeClass = isTier1 ? "badge-tier1" : "badge-tier2";
    var tierBadgeLabel = isTier1 ? "🟢 第一層：精準對應版本" : "🟡 第二層：108課綱概念跨版對照";
    var subjLabel = unit.subSubject ? (unit.subjectName + "・" + unit.subSubject) : unit.subjectName;

    // 關鍵字標籤
    var keywordsHtml = "";
    if (Array.isArray(unit.keywords) && unit.keywords.length > 0) {
      keywordsHtml = '<div class="keyword-chips">' +
        unit.keywords.map(function (kw) {
          return '<button type="button" class="keyword-chip" data-search-keyword="' + escapeHtml(kw) + '" title="點擊以此關鍵字篩選"># ' + escapeHtml(kw) + '</button>';
        }).join("") +
      '</div>';
    }

    // 學習目標清單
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

    // 各出版社章節對照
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

    // 跨版學習替補指南（Tier 2 預設展開，Tier 1 可點擊展開）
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

    // 四步闖關攻略地圖渲染
    var loopSteps = Array.isArray(unit.learningLoop) ? unit.learningLoop : [];
    var loopCardsHtml = loopSteps.map(function (step) {
      var arcadeTitle = ARCADE_STEP_TITLES[step.stepType] || ("📌 " + step.stepLabel);
      var platforms = Array.isArray(step.platforms) ? step.platforms : [];

      var platformsHtml = platforms.map(function (p) {
        var pUrl = safeExternalUrl(p.platformUrl);
        var sUrl = safeExternalUrl(p.directSearchUrl);
        var navGuide = cleanTemplateResidue(p.navigationGuide);

        var actionButtonsHtml = "";
        if (p.isLocalReview) {
          actionButtonsHtml =
            '<div class="platform-links-row">' +
              '<button type="button" class="ext-link-btn ext-link-primary" data-open-weak-drawer="' + escapeHtml(unit.id) + '">🔖 標記待加強／寫秘笈筆記</button>' +
              '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(sUrl) + '" target="_blank" rel="noopener noreferrer">🔍 直搜弱點重練</a>' +
            '</div>';
        } else {
          actionButtonsHtml =
            '<div class="platform-links-row">' +
              '<a class="ext-link-btn ext-link-primary" href="' + escapeHtml(pUrl) + '" target="_blank" rel="noopener noreferrer">🚀 開啟' + escapeHtml(p.shortName || p.name) + '</a>' +
              '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(sUrl) + '" target="_blank" rel="noopener noreferrer">🔍 直搜此單元</a>' +
            '</div>';
        }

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

    // 內嵌「加入本週計畫」選擇器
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

    // 內嵌「錯題與待加強筆記」編輯框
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
            '<span class="badge badge-time">⏱️ 完整閉環約 ' + escapeHtml(unit.estimatedMinutes || 40) + ' 分鐘</span>' +
          '</div>' +
        '</div>' +

        '<h3 class="unit-title">' + escapeHtml(cleanTemplateResidue(unit.displayTitle)) + '</h3>' +

        '<div class="unit-core-line">' +
          '<span><strong>108課綱核心主題：</strong>' + escapeHtml(unit.coreTopic) + '</span>' +
          (unit.coreConceptCode ? '<span class="core-code-tag">' + escapeHtml(unit.coreConceptCode) + '</span>' : '') +
        '</div>' +
        '<p style="margin:0 0 0.65rem;font-size:0.84rem;color:var(--text-secondary);">' + escapeHtml(cleanTemplateResidue(unit.matchReason)) + '</p>' +

        keywordsHtml +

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

        '<div class="learning-loop-section">' +
          '<div class="loop-section-header">' +
            '<span class="loop-section-title">🎮 四步闖關攻略地圖（① 觀念動畫島 ➔ ② 互動練功坊 ➔ ③ 段考魔王戰 ➔ ④ 錯題秘笈本）</span>' +
          '</div>' +
          '<div class="loop-steps-grid">' + loopCardsHtml + '</div>' +
        '</div>' +

        '<div class="unit-card-footer">' +
          '<div class="footer-action-group">' +
            '<button type="button" class="btn-outline-brand" data-toggle-add-drawer="' + escapeHtml(unit.id) + '">' +
              '➕ 加入本週計畫' +
            '</button>' +
            '<button type="button" class="btn-weak-toggle ' + (unit.isBookmarkedWeak ? "active" : "") + '" data-toggle-weak="' + escapeHtml(unit.id) + '">' +
              (unit.isBookmarkedWeak ? "🔖 已標記待加強（點擊取消）" : "🔖 標記待加強") +
            '</button>' +
            '<button type="button" class="btn-secondary" data-open-weak-drawer="' + escapeHtml(unit.id) + '">' +
              '📝 ' + (unit.weakNote ? "編輯錯題筆記" : "寫錯題筆記") +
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

    summaryEl.innerHTML =
      '<div>共找到 <strong>' + units.length + '</strong> 個符合進度的學習單元' +
      (units.length > 0 ? '（🟢 精準版本對應 <strong>' + tier1Count + '</strong> 個 ／ 🟡 108課綱跨版對照 <strong>' + tier2Count + '</strong> 個）' : '') +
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
  // 分頁 ②：本週練習計畫（週一～週日打卡表）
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

    // SVG 進度圓環計算 (r=38 -> 圓周約 238.76)
    var radius = 38;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference - (stats.completionRate / 100) * circumference;

    var defaultGreeting = profile.stage === "es"
      ? "🌟 每天破關 1～2 個小任務打勾撒花，輕鬆累積超強實力迎接期末考！"
      : "🎯 穩定推進每日闖關進度，先看觀念再刷題，段考複習全制霸！";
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
            '<span class="stat-pill">⚡ 錯題秘笈：' + weakUnits.length + ' 單元</span>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<button type="button" class="btn-outline-brand" data-action="scroll-to-today">📍 跳至今日關卡</button>' +
        '</div>' +
      '</div>';

    // 排程設定面板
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

    var examOptionsHtml = examPeriods.map(function (ep) {
      return '<option value="' + escapeHtml(ep.id) + '"' + (profile.currentExamPeriod === ep.id ? " selected" : "") + '>' + escapeHtml(ep.name) + '</option>';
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
          '<strong style="font-size:1rem;">⚙️ 智慧課表排程設定（自動優先納入「錯題與待加強本」單元）</strong>' +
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

    // 週一～週日 7 天卡片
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
        tasksHtml = '<div class="day-empty-hint">今日尚無排定任務，可從「📍 依進度找資源」挑選單元加入，或點擊上方智慧重排！</div>';
      } else {
        tasksHtml = '<div class="day-tasks-list">' +
          tasks.map(function (task) {
            var pUrl = safeExternalUrl(task.platformUrl);
            var sUrl = safeExternalUrl(task.directSearchUrl);
            var sIcon = stepIconMap[task.stepType] || "📌";
            var navText = cleanTemplateResidue(task.navigationGuide);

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
                    '<a class="ext-link-btn ext-link-primary" href="' + escapeHtml(pUrl) + '" target="_blank" rel="noopener noreferrer">🚀 開啟' + escapeHtml(task.platformShortName || task.platformName) + '</a>' +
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
  // 分頁 ③：錯題與待加強本 (Weak Units Notebook)
  // =========================================================================

  function renderWeakNotebookPanel() {
    if (!window.StudyPlanner) return;
    var profile = window.StudyPlanner.getActiveProfile();
    var weakItems = window.StudyPlanner.getWeakUnits(profile.id);

    var headerEl = document.getElementById("weak-header-container");
    var listEl = document.getElementById("weak-list-container");
    if (!headerEl || !listEl) return;

    headerEl.innerHTML =
      '<div class="weak-header-card">' +
        '<div>' +
          '<h2 style="margin:0 0 0.25rem;font-size:1.25rem;font-weight:800;">🔖 ' + escapeHtml(profile.nickname) + ' 的錯題與待加強筆記本</h2>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">目前共標記 <strong>' + weakItems.length + '</strong> 個需要重點複習的單元。寫下常犯錯因，點擊右側按鈕即可優先排入本週練習課表！</p>' +
        '</div>' +
        '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
          (weakItems.length > 0
            ? '<button type="button" class="btn-primary" data-action="prioritize-weak-to-plan">⚡ 將待加強單元優先重排入本週計畫</button>'
            : '') +
          '<button type="button" class="btn-outline-brand" data-action="goto-explore">📍 去單元列表挑選標記</button>' +
        '</div>' +
      '</div>';

    if (weakItems.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state-box">' +
          '<div class="empty-state-icon">🎉</div>' +
          '<h3>目前還沒有標記任何待加強或錯題單元</h3>' +
          '<p style="color:var(--text-secondary);max-width:520px;margin:0 auto 1.2rem;">當女兒在學校小考、習作或線上練習遇到常錯觀念時，可在「📍 依進度找資源」點擊「🔖 標記待加強」並記錄錯因，這裡就會集中整理並支援一鍵重練！</p>' +
          '<div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn-primary" data-action="goto-explore">📍 前往依進度找資源</button>' +
            '<button type="button" class="btn-secondary" data-action="add-sample-weak">💡 示範：將目前進度首個單元加入錯題本體驗</button>' +
          '</div>' +
        '</div>';
      return;
    }

    listEl.innerHTML =
      '<div class="weak-list-grid">' +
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

          return (
            '<article class="weak-item-card" data-subject="' + escapeHtml(u.subject) + '">' +
              '<div class="unit-badges-left">' +
                '<span class="badge badge-subject">' + escapeHtml(u.subjectIcon + " " + u.subjectName) + '</span>' +
                '<span class="badge badge-exam">' + escapeHtml(u.gradeLabel + getSemesterShortLabel(u.semester) + "・" + u.examPeriodShortName) + '</span>' +
                '<span class="badge badge-publisher" style="background-color:' + escapeHtml(pub.color || "#64748b") + ';">' + escapeHtml(pub.shortName || pub.name) + '</span>' +
              '</div>' +
              '<div>' +
                '<h3 style="margin:0 0 0.25rem;font-size:1.1rem;font-weight:800;">' + escapeHtml(cleanTemplateResidue(u.displayTitle)) + '</h3>' +
                '<p style="margin:0;font-size:0.82rem;color:var(--text-secondary);">108課綱概念：' + escapeHtml(u.coreTopic) + '</p>' +
              '</div>' +

              '<div>' +
                '<label for="weak-note-box-' + escapeHtml(entry.unitId) + '" style="display:block;font-size:0.82rem;font-weight:700;color:var(--text-secondary);margin-bottom:0.3rem;">📝 易錯觀念與訂正心得筆記：</label>' +
                '<textarea id="weak-note-box-' + escapeHtml(entry.unitId) + '" class="weak-note-textarea" data-weak-note-input="' + escapeHtml(entry.unitId) + '" placeholder="寫下常錯的地方，考前複習一眼看懂...">' + escapeHtml(entry.note || "") + '</textarea>' +
                '<div class="quick-note-tags" style="margin-top:0.4rem;">' +
                  QUICK_WEAK_TAGS.slice(0, 3).map(function (t) {
                    return '<button type="button" class="quick-note-chip" data-append-weak-tag="' + escapeHtml(t) + '" data-target-unit="' + escapeHtml(entry.unitId) + '">+ ' + escapeHtml(t) + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              '<div class="platform-links-row">' +
                '<button type="button" class="btn-primary" style="padding:0.4rem 0.85rem;font-size:0.8rem;" data-save-weak-note="' + escapeHtml(entry.unitId) + '">💾 儲存筆記</button>' +
                (videoStep ? '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(safeExternalUrl(videoStep.directSearchUrl)) + '" target="_blank" rel="noopener noreferrer">🎬 重看觀念短片</a>' : '') +
                (practiceStep ? '<a class="ext-link-btn ext-link-search" href="' + escapeHtml(safeExternalUrl(practiceStep.platformUrl)) + '" target="_blank" rel="noopener noreferrer">✍️ 開啟' + escapeHtml(practiceStep.shortName) + '補救</a>' : '') +
              '</div>' +

              '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.65rem;border-top:1px solid var(--border-subtle);gap:0.5rem;flex-wrap:wrap;">' +
                '<button type="button" class="btn-outline-brand" style="padding:0.35rem 0.8rem;font-size:0.8rem;" data-add-weak-today="' + escapeHtml(entry.unitId) + '">➕ 加入今日練習課表</button>' +
                '<button type="button" class="btn-secondary" style="padding:0.35rem 0.8rem;font-size:0.8rem;" data-remove-weak="' + escapeHtml(entry.unitId) + '">🎉 已精熟（移出待加強）</button>' +
              '</div>' +
            '</article>'
          );
        }).join("") +
      '</div>';
  }

  // =========================================================================
  // 分頁 ④：學校＆各科版本設定 + 版本查詢傳送門 + OpenID 指南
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
        '<p class="settings-desc">均一、因材網、學習吧、酷英網與臺北酷課雲皆支援學校發放的 OpenID 免費一鍵登入，完全免付費、免額外註冊：</p>' +
        '<ol class="openid-steps">' +
          '<li>點擊任一學習平台右上角的<strong>「登入」</strong>按鈕。</li>' +
          '<li>選擇<strong>「使用教育雲端帳號」</strong>或<strong>「縣市帳號（OpenID）登入」</strong>。</li>' +
          '<li>縣市點選<strong>「高雄市」</strong>（高雄市政府教育局單一簽入入口），輸入學校資訊課發給女兒的學生帳號與密碼即可暢行所有題庫與 AI 口說批改！</li>' +
          '<li>若暫時忘記學校 OpenID，<strong>均一教育平台、學習吧與酷英網</strong>亦支援使用家長或學生的 Google 帳號直接免費登入。</li>' +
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

    var examOptionsHtml = examPeriods.map(function (ep) {
      return '<option value="' + escapeHtml(ep.id) + '"' + (profile.currentExamPeriod === ep.id ? " selected" : "") + '>' + escapeHtml(ep.name) + '</option>';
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
            '<p class="settings-desc">開學換年級不確定課本版本？點擊下方經過實測驗證的官方入口，30 秒即可查出學校選用版本：</p>' +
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
        '<h3 style="margin:0 0 0.3rem;font-size:1rem;">📤 匯出目前雙人學習紀錄（姊姊＆妹妹設定、打卡進度、錯題本）</h3>' +
        '<p style="margin:0 0 0.5rem;font-size:0.84rem;color:var(--text-secondary);">您可以複製下方備份碼傳到 LINE／Email，或下載 <code>.json</code> 檔案，在女兒的 iPad 或電腦匯入即可無縫同步！</p>' +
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

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) modal.classList.add("hidden");
  }

  // =========================================================================
  // 全域重繪協調器
  // =========================================================================

  function renderActiveTabContent() {
    if (uiState.activeTab === "explore") {
      renderExplorePanel();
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

  // =========================================================================
  // 設定頁儲存輔助函式
  // =========================================================================

  function collectAndSaveSettingsForm(shouldRegeneratePlan) {
    var profile = window.StudyPlanner.getActiveProfile();
    var nickEl = document.getElementById("set-nickname");
    var countyEl = document.getElementById("set-county");
    var schoolEl = document.getElementById("set-school");
    var gradeEl = document.getElementById("set-grade");
    var semEl = document.getElementById("set-semester");
    var examEl = document.getElementById("set-exam-period");

    var nextGrade = gradeEl ? Number(gradeEl.value) : profile.grade;
    var nextStage = nextGrade >= 7 ? "jh" : "es";
    var nextSemester = semEl ? Number(semEl.value) : profile.semester;
    var gradeOrSemChanged = (nextGrade !== Number(profile.grade)) || (nextSemester !== Number(profile.semester));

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
      editions: editionsPatch
    });

    syncFiltersWithProfile(updated, gradeOrSemChanged);

    if (shouldRegeneratePlan || gradeOrSemChanged) {
      window.StudyPlanner.generateWeeklyPlan(updated.id, {
        examPeriod: updated.currentExamPeriod
      });
    }

    return updated;
  }

  // =========================================================================
  // 事件委派綁定 (Event Delegation)
  // =========================================================================

  function bindGlobalEvents() {
    // 點擊事件委派
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || typeof target.closest !== "function") return;

      // 1. 切換深淺色主題
      if (target.closest("#btn-theme-toggle")) {
        applyColorMode(uiState.colorMode === "dark" ? "light" : "dark");
        return;
      }

      // 2. 開啟跨裝置備份彈窗
      if (target.closest("#btn-open-backup")) {
        openBackupModal();
        return;
      }

      // 3. 關閉彈窗（點按鈕或點背景遮罩）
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
        uiState.lastEncouragement = "";
        syncFiltersWithProfile(switched, true);
        renderAll();
        showToast("已切換至「" + switched.nickname + "（" + shortenSchoolName(switched.schoolName) + "・" + getGradeShortLabel(switched.grade) + getSemesterShortLabel(switched.semester) + "）」");
        return;
      }

      // 5. 四大主分頁切換
      var navBtn = target.closest(".nav-tab[data-tab]");
      if (navBtn) {
        switchTab(navBtn.getAttribute("data-tab"));
        return;
      }

      // 6. 分頁①：篩選科目
      var subjBtn = target.closest("[data-filter-subject]");
      if (subjBtn) {
        uiState.filters.subject = subjBtn.getAttribute("data-filter-subject");
        renderExplorePanel();
        return;
      }

      // 7. 分頁①：篩選段考／評量區間
      var examBtn = target.closest("[data-filter-exam]");
      if (examBtn) {
        var chosenExam = examBtn.getAttribute("data-filter-exam");
        uiState.filters.examPeriod = chosenExam;
        if (chosenExam !== "all") {
          var curProf = window.StudyPlanner.getActiveProfile();
          window.StudyPlanner.updateProfile(curProf.id, { currentExamPeriod: chosenExam });
        }
        renderExplorePanel();
        return;
      }

      // 8. 點擊單元卡片關鍵字膠囊快速搜尋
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

      // 9. 清除搜尋框
      if (target.closest("#btn-clear-search")) {
        uiState.filters.keyword = "";
        var sIn = document.getElementById("unit-keyword-input");
        var clBtn = document.getElementById("btn-clear-search");
        if (sIn) sIn.value = "";
        if (clBtn) clBtn.classList.add("hidden");
        renderExplorePanel();
        return;
      }

      // 10. 展開／收合跨版替補指南
      var fbToggle = target.closest("[data-toggle-fallback]");
      if (fbToggle) {
        var fbUnitId = fbToggle.getAttribute("data-toggle-fallback");
        uiState.expandedFallbacks[fbUnitId] = !uiState.expandedFallbacks[fbUnitId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      // 11. 展開／收合「加入本週計畫」小抽屜
      var addDrawerBtn = target.closest("[data-toggle-add-drawer]");
      if (addDrawerBtn) {
        var uId = addDrawerBtn.getAttribute("data-toggle-add-drawer");
        uiState.openAddPlanDrawers[uId] = !uiState.openAddPlanDrawers[uId];
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
        return;
      }

      // 12. 確認將單元加入本週計畫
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

      // 13. 標記／取消標記待加強單元
      var weakToggleBtn = target.closest("[data-toggle-weak]");
      if (weakToggleBtn) {
        var wUnitId = weakToggleBtn.getAttribute("data-toggle-weak");
        var prof = window.StudyPlanner.getActiveProfile();
        var toggleRes = window.StudyPlanner.toggleWeakUnit(prof.id, wUnitId, "");
        renderNavBadges();
        renderExploreUnitsList(prof);
        showToast(toggleRes.isWeak ? "🔖 已加入「錯題與待加強本」，排程時將優先複習！" : "已從待加強本移除此單元");
        return;
      }

      // 14. 開啟／收合卡片內嵌錯題筆記框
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

      // 15. 卡片內嵌快速錯因標籤與儲存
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
        showToast("💾 已標記待加強並儲存錯題心得筆記！");
        return;
      }

      // 16. 分頁②：本週練習計畫打卡勾選（完成時噴發五彩撒花特效！）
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

      // 17. 分頁②：從課表移除單一任務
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

      // 18. 分頁②：切換優先加強科目膠囊
      var prioPill = target.closest("[data-toggle-priority-subj]");
      if (prioPill) {
        prioPill.classList.toggle("checked");
        var isNowChecked = prioPill.classList.contains("checked");
        prioPill.setAttribute("aria-pressed", isNowChecked ? "true" : "false");
        var labelText = prioPill.textContent.replace(/^[✓+]\s*/, "");
        prioPill.textContent = (isNowChecked ? "✓ " : "+ ") + labelText;
        return;
      }

      // 19. 分頁③：錯題本操作（快速標籤、儲存筆記、加入今日、移出待加強）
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
        showToast("💾 錯題心得筆記已儲存！");
        return;
      }
      var addWeakTodayBtn = target.closest("[data-add-weak-today]");
      if (addWeakTodayBtn) {
        var awUnitId = addWeakTodayBtn.getAttribute("data-add-weak-today");
        var awProf = window.StudyPlanner.getActiveProfile();
        var awRes = window.StudyPlanner.addCustomTaskToPlan(awProf.id, getTodayIndex(), awUnitId, "review");
        renderNavBadges();
        if (awRes && awRes.ok) {
          showToast("✅ 已將此待加強單元加入今日（" + awRes.dayLabel + "）課表！");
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
        showToast("🎉 太棒了！已將此單元移出待加強本！");
        return;
      }

      // 20. 分頁④：快速套用學校預設（左營國中／勝利國小等）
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

      // 21. 通用 data-action 按鈕派發
      var actionBtn = target.closest("[data-action]");
      if (actionBtn) {
        handleActionClick(actionBtn.getAttribute("data-action"));
      }
    });

    // Change 事件委派（快速切換單科版本、設定頁切換年級動態刷新科目選單、匯入 JSON 檔案、自動儲存筆記）
    document.addEventListener("change", function (e) {
      var target = e.target;
      if (!target) return;

      // 首頁橫幅：單科出版社版本即時快速下拉切換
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

      // 設定頁：切換年級時，動態重繪對應學制段考選項與適用科目清單（例如小一/小二顯示生活課程）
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

      // 錯題本 textarea 失焦自動儲存
      if (target.matches("textarea[data-weak-note-input]")) {
        var unitId = target.getAttribute("data-weak-note-input");
        var activeP = window.StudyPlanner.getActiveProfile();
        window.StudyPlanner.updateWeakNote(activeP.id, unitId, target.value.trim());
        return;
      }

      // 備份彈窗：選擇 .json 檔案上傳匯入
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
            showToast("✅ 備份檔案匯入成功！雙人進度已完整同步。");
          } else {
            showToast("⚠️ " + ((impRes && impRes.error) || "檔案格式無效"));
          }
        };
        reader.readAsText(file, "UTF-8");
      }
    });

    // 即時關鍵字搜尋輸入
    var searchInput = document.getElementById("unit-keyword-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        var val = searchInput.value || "";
        uiState.filters.keyword = val;
        var clearBtn = document.getElementById("btn-clear-search");
        if (clearBtn) clearBtn.classList.toggle("hidden", !val.trim());
        renderExploreFilters(window.StudyPlanner.getActiveProfile());
        renderExploreUnitsList(window.StudyPlanner.getActiveProfile());
      });
    }

    // ESC 關閉彈窗
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("modal-lookup");
        closeModal("modal-backup");
      }
    });
  }

  function handleActionClick(action) {
    var profile = window.StudyPlanner.getActiveProfile();

    if (action === "open-lookup-modal") {
      openLookupModal();
      return;
    }

    if (action === "goto-settings") {
      switchTab("settings");
      return;
    }

    if (action === "goto-explore") {
      switchTab("explore");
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

    // 一鍵體驗「無對應版本」跨版對照推薦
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

    // 分頁②：智慧重排本週計畫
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

    // 分頁③：將錯題本優先排入本週計畫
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
        showToast("💡 已加入一筆示範錯題筆記，您可隨時編輯或移除！");
      }
      return;
    }

    // 分頁④：儲存設定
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

    // 備份彈窗操作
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
        showToast("✅ 學習資料匯入成功！");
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
      var resetRes = window.StudyPlanner.resetDefaultData();
      uiState.confirmResetPending = false;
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

    if (!window.StudyPlanner) {
      console.error("StudyPlanner 尚未載入，請確認 js/planner.js 路徑正確。");
      return;
    }

    var initResult = window.StudyPlanner.init();

    // 若先前在課綱尚未載入前曾初始化過空課表，當 CURRICULUM_DATA 就緒後自動補齊初始本週計畫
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
