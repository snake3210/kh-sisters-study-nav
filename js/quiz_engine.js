/**
 * 國中小雙學制「自動偵測段考階段 ＋ 站內互動刷題 ＋ 弱點分析與錯題複習」核心引擎
 * (js/quiz_engine.js)
 *
 * 負責功能：
 * 1. 台灣國中小學期與段考區間自動偵測（上/下學期、國中三段/國小兩段）
 * 2. 免登入速讀重點卡與全題庫（EXAM_BANK_JH / EXAM_BANK_ES / EXAM_BANK_CUSTOM / 使用者自訂題）合併查詢
 * 3. 互動測驗工作階段排題（優先挑選未作答與曾答錯待複習題目；全科模擬考支援跨科平衡抽題）
 * 4. 作答記錄、簡易間隔複習（答錯1天、連對1次3天、連對≥2次標記攻克）與 StudyPlanner 錯題閉環聯動
 * 5. 結算成績報告、弱點單元/觀念分析儀表板數據、自訂題庫匯入/刪除與 JSON 狀態匯出入
 *
 * 掛載全域介面：window.QuizEngine
 * 儲存鍵值：localStorage["k12_exam_db_v1"]（無 localStorage 環境自動降級記憶體暫存）
 */
(function (root) {
  "use strict";

  var STORAGE_KEY = "k12_exam_db_v1";
  var SCHEMA_VERSION = 1;

  // 無 localStorage 環境（如 Node 測試或瀏覽器隱私模式受限）之記憶體保底儲存
  var memoryStorage = {};

  // 保底科目中繼資訊（當 StudyPlanner / CURRICULUM_DATA 尚未載入時使用）
  var FALLBACK_SUBJECT_META = {
    es_low: [
      { id: "chinese", name: "國語", icon: "📖" },
      { id: "math", name: "數學", icon: "🔢" },
      { id: "life", name: "生活課程", icon: "🌱" },
      { id: "english", name: "英語", icon: "🔤" }
    ],
    es_high: [
      { id: "chinese", name: "國語", icon: "📖" },
      { id: "math", name: "數學", icon: "🔢" },
      { id: "english", name: "英語", icon: "🔤" },
      { id: "science", name: "自然科學", icon: "🔬" },
      { id: "social", name: "社會", icon: "🗺️" }
    ],
    jh: [
      { id: "chinese", name: "國文", icon: "✒️" },
      { id: "english", name: "英語", icon: "🌐" },
      { id: "math", name: "數學", icon: "📐" },
      { id: "science", name: "自然科學", icon: "🧪" },
      { id: "social", name: "社會", icon: "🏛️" }
    ]
  };

  var PERIOD_LABELS = {
    jh: {
      exam1: "第一次段考",
      exam2: "第二次段考",
      exam3: "第三次段考／期末考"
    },
    es: {
      exam1: "期中評量",
      exam2: "期末評量"
    }
  };

  // 內部狀態單例
  var state = null;

  // =========================================================================
  // 基礎工具函式 (Helpers)
  // =========================================================================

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

  function storageGet(key) {
    try {
      if (typeof localStorage !== "undefined" && localStorage !== null) {
        return localStorage.getItem(key);
      }
    } catch (e) {
      // 忽略受限環境錯誤，降級記憶體儲存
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

  function createEmptyState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      attempts: {},
      questionStats: {},
      customQuestions: [],
      activeSessions: {}
    };
  }

  function saveState() {
    if (!state) return;
    try {
      storageSet(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 靜默防呆
    }
  }

  function ensureInitialized() {
    if (!state) {
      init();
    }
  }

  function pad2(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function addDaysIso(baseDate, days) {
    var d = new Date(baseDate.getTime());
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  function shuffleArray(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function getCurriculumData() {
    return (root && root.CURRICULUM_DATA) ? root.CURRICULUM_DATA : null;
  }

  function getStudyPlanner() {
    return (root && root.StudyPlanner) ? root.StudyPlanner : null;
  }

  function resolveProfile(profileOrId) {
    var planner = getStudyPlanner();
    if (profileOrId && typeof profileOrId === "object" && profileOrId.id) {
      return profileOrId;
    }
    if (planner && typeof planner.getProfiles === "function") {
      var profiles = planner.getProfiles();
      if (typeof profileOrId === "string" && profileOrId) {
        for (var i = 0; i < profiles.length; i++) {
          if (profiles[i] && profiles[i].id === profileOrId) {
            return profiles[i];
          }
        }
      }
      if (typeof planner.getActiveProfile === "function") {
        var active = planner.getActiveProfile();
        if (active) return active;
      }
    }
    // 獨立運作（無 StudyPlanner）時的合理預設推導
    var id = (typeof profileOrId === "string" && profileOrId) ? profileOrId : "sister-jh";
    var isEs = id.indexOf("es") !== -1;
    var stage = isEs ? "es" : "jh";
    var detected = detectCurrentExamPeriod(stage);
    return {
      id: id,
      stage: stage,
      grade: isEs ? 5 : 7,
      semester: detected.semester,
      currentExamPeriod: detected.examPeriod,
      editions: isEs
        ? { chinese: "kangxuan", math: "hanlin", english: "hanlin", science: "kangxuan", social: "hanlin" }
        : { chinese: "hanlin", english: "hanlin", math: "nani", science: "nani", social: "kangxuan" }
    };
  }

  function resolveProfileId(profileOrId) {
    if (typeof profileOrId === "string" && profileOrId.trim()) {
      return profileOrId.trim();
    }
    if (profileOrId && typeof profileOrId === "object" && profileOrId.id) {
      return profileOrId.id;
    }
    var planner = getStudyPlanner();
    if (planner && typeof planner.getActiveProfile === "function") {
      var active = planner.getActiveProfile();
      if (active && active.id) return active.id;
    }
    return "sister-jh";
  }

  function getSubjectsMetaForProfile(profile) {
    var planner = getStudyPlanner();
    if (planner && typeof planner.getSubjectsForProfile === "function") {
      try {
        var list = planner.getSubjectsForProfile(profile);
        if (Array.isArray(list) && list.length > 0) {
          return list.map(function (s) {
            return { id: s.id, name: s.name, icon: s.icon || "📘" };
          });
        }
      } catch (e) {
        // 退回保底
      }
    }

    var stage = (profile && profile.stage === "es") ? "es" : "jh";
    var grade = Number(profile && profile.grade) || (stage === "es" ? 5 : 7);
    var bucket = stage === "jh" || grade >= 7 ? "jh" : (grade <= 2 ? "es_low" : "es_high");

    var cd = getCurriculumData();
    if (cd && cd.subjectsByStage && Array.isArray(cd.subjectsByStage[bucket])) {
      return cd.subjectsByStage[bucket].map(function (s) {
        return { id: s.id, name: s.name, icon: s.icon || "📘" };
      });
    }
    return deepClone(FALLBACK_SUBJECT_META[bucket]);
  }

  function getSubjectNameAndIcon(subjectId, profile) {
    var subjects = getSubjectsMetaForProfile(profile);
    for (var i = 0; i < subjects.length; i++) {
      if (subjects[i].id === subjectId) {
        return { name: subjects[i].name, icon: subjects[i].icon || "📘" };
      }
    }
    var fallbackMap = {
      chinese: { name: profile && profile.stage === "es" ? "國語" : "國文", icon: "📖" },
      english: { name: "英語", icon: "🌐" },
      math: { name: "數學", icon: "📐" },
      science: { name: "自然科學", icon: "🧪" },
      social: { name: "社會", icon: "🏛️" },
      life: { name: "生活課程", icon: "🌱" }
    };
    return fallbackMap[subjectId] || { name: subjectId || "綜合", icon: "📘" };
  }

  function getUnitMetaById(unitId, profile) {
    if (!unitId) return null;
    var cd = getCurriculumData();
    if (cd && Array.isArray(cd.units)) {
      for (var i = 0; i < cd.units.length; i++) {
        var u = cd.units[i];
        if (u && u.id === unitId) {
          var pubId = (profile && profile.editions && profile.editions[u.subject]) ? profile.editions[u.subject] : null;
          var title = (pubId && u.publisherTitles && u.publisherTitles[pubId])
            ? u.publisherTitles[pubId]
            : (u.coreTopic || u.id);
          return {
            id: u.id,
            title: title,
            coreTopic: u.coreTopic || title,
            subject: u.subject,
            stage: u.stage,
            grade: u.grade,
            semester: u.semester,
            examPeriod: u.examPeriod
          };
        }
      }
    }
    return null;
  }

  function normalizeQuestion(raw, isCustom) {
    if (!raw || typeof raw !== "object") return null;
    var stem = typeof raw.stem === "string" ? raw.stem.trim() : "";
    if (!stem) return null;

    var opts = Array.isArray(raw.options)
      ? raw.options.map(function (o) { return String(o !== undefined && o !== null ? o : "").trim(); })
      : [];
    if (opts.length < 2) return null;

    var ansIdx = parseInt(raw.answerIndex, 10);
    if (isNaN(ansIdx) || ansIdx < 0 || ansIdx >= opts.length) {
      ansIdx = 0;
    }

    var diff = parseInt(raw.difficulty, 10);
    if (isNaN(diff) || diff < 1 || diff > 3) {
      diff = 2;
    }

    var stage = raw.stage === "es" || raw.stage === "jh"
      ? raw.stage
      : (Number(raw.grade) >= 7 ? "jh" : "es");
    var grade = Number(raw.grade) || (stage === "jh" ? 7 : 5);
    var semester = Number(raw.semester) === 2 ? 2 : 1;

    return {
      id: String(raw.id || "").trim(),
      stage: stage,
      grade: grade,
      semester: semester,
      examPeriod: String(raw.examPeriod || "exam2"),
      subject: String(raw.subject || "math"),
      unitId: String(raw.unitId || ""),
      publisher: String(raw.publisher || "other"),
      conceptTag: String(raw.conceptTag || "核心觀念"),
      difficulty: diff,
      sourceLabel: String(raw.sourceLabel || (isCustom ? "自訂匯入考卷" : "段考精選題庫")),
      sourceUrl: String(raw.sourceUrl || ""),
      stem: stem,
      options: opts,
      answerIndex: ansIdx,
      explanation: String(raw.explanation || "請核對正確選項與單元速讀重點。"),
      trapTip: String(raw.trapTip || ""),
      isCustom: Boolean(isCustom || raw.isCustom),
      importedByProfileId: raw.importedByProfileId || null,
      importedAt: raw.importedAt || null
    };
  }

  function ensureProfileBuckets(profileId) {
    if (!state.attempts || typeof state.attempts !== "object") {
      state.attempts = {};
    }
    if (!Array.isArray(state.attempts[profileId])) {
      state.attempts[profileId] = [];
    }
    if (!state.questionStats || typeof state.questionStats !== "object") {
      state.questionStats = {};
    }
    if (!state.questionStats[profileId] || typeof state.questionStats[profileId] !== "object") {
      state.questionStats[profileId] = {};
    }
    if (!Array.isArray(state.customQuestions)) {
      state.customQuestions = [];
    }
    if (!state.activeSessions || typeof state.activeSessions !== "object") {
      state.activeSessions = {};
    }
  }

  function getOrCreateQuestionStat(profileId, question) {
    ensureProfileBuckets(profileId);
    var statsMap = state.questionStats[profileId];
    var qid = typeof question === "string" ? question : question.id;
    if (!statsMap[qid] || typeof statsMap[qid] !== "object") {
      statsMap[qid] = {
        questionId: qid,
        unitId: (question && question.unitId) ? question.unitId : "",
        subject: (question && question.subject) ? question.subject : "",
        conceptTag: (question && question.conceptTag) ? question.conceptTag : "",
        attempts: 0,
        correctCount: 0,
        wrongCount: 0,
        streak: 0,
        mastered: false,
        lastSelectedIndex: null,
        lastAttemptAt: null,
        nextReviewAt: null,
        note: ""
      };
    } else if (question && typeof question === "object") {
      // 同步補齊可能缺少的關聯資訊
      if (!statsMap[qid].unitId && question.unitId) statsMap[qid].unitId = question.unitId;
      if (!statsMap[qid].subject && question.subject) statsMap[qid].subject = question.subject;
      if (!statsMap[qid].conceptTag && question.conceptTag) statsMap[qid].conceptTag = question.conceptTag;
    }
    return statsMap[qid];
  }

  function hydrateStateObj(parsed) {
    var base = createEmptyState();
    if (!parsed || typeof parsed !== "object") {
      return base;
    }
    if (parsed.attempts && typeof parsed.attempts === "object" && !Array.isArray(parsed.attempts)) {
      base.attempts = deepClone(parsed.attempts);
    }
    if (parsed.questionStats && typeof parsed.questionStats === "object" && !Array.isArray(parsed.questionStats)) {
      base.questionStats = deepClone(parsed.questionStats);
    }
    if (Array.isArray(parsed.customQuestions)) {
      var cleanCustom = [];
      var seen = {};
      for (var i = 0; i < parsed.customQuestions.length; i++) {
        var nq = normalizeQuestion(parsed.customQuestions[i], true);
        if (nq && nq.id && !seen[nq.id]) {
          seen[nq.id] = true;
          cleanCustom.push(nq);
        }
      }
      base.customQuestions = cleanCustom;
    }
    if (parsed.activeSessions && typeof parsed.activeSessions === "object" && !Array.isArray(parsed.activeSessions)) {
      base.activeSessions = deepClone(parsed.activeSessions);
    }
    return base;
  }

  function getMergedRawQuestions() {
    ensureInitialized();
    var merged = [];
    var indexById = {};

    function ingest(list, isCustom) {
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i++) {
        var q = normalizeQuestion(list[i], isCustom);
        if (!q || !q.id) continue;
        if (indexById[q.id] !== undefined) {
          merged[indexById[q.id]] = q;
        } else {
          indexById[q.id] = merged.length;
          merged.push(q);
        }
      }
    }

    if (root && root.EXAM_BANK_JH && Array.isArray(root.EXAM_BANK_JH.questions)) {
      ingest(root.EXAM_BANK_JH.questions, false);
    }
    if (root && root.EXAM_BANK_ES && Array.isArray(root.EXAM_BANK_ES.questions)) {
      ingest(root.EXAM_BANK_ES.questions, false);
    }
    if (root && root.EXAM_BANK_CUSTOM && Array.isArray(root.EXAM_BANK_CUSTOM.questions)) {
      ingest(root.EXAM_BANK_CUSTOM.questions, true);
    }
    if (state && Array.isArray(state.customQuestions)) {
      ingest(state.customQuestions, true);
    }

    return merged;
  }

  function findQuestionById(questionId, sessionId) {
    if (!questionId) return null;
    if (sessionId && state && state.activeSessions && state.activeSessions[sessionId]) {
      var sessQs = state.activeSessions[sessionId].questions || [];
      for (var i = 0; i < sessQs.length; i++) {
        if (sessQs[i] && sessQs[i].id === questionId) {
          return sessQs[i];
        }
      }
    }
    var all = getMergedRawQuestions();
    for (var j = 0; j < all.length; j++) {
      if (all[j].id === questionId) {
        return all[j];
      }
    }
    return null;
  }

  function syncWrongToStudyPlanner(profileId, question, stat) {
    var planner = getStudyPlanner();
    if (!planner || !question || !question.unitId) return;
    if (typeof planner.updateWeakNote !== "function") return;

    try {
      var existingNote = "";
      if (typeof planner.getWeakUnits === "function") {
        var weakList = planner.getWeakUnits(profileId);
        for (var i = 0; i < weakList.length; i++) {
          if (weakList[i] && weakList[i].unitId === question.unitId) {
            existingNote = weakList[i].note || "";
            break;
          }
        }
      }

      var concept = question.conceptTag || "段考重點題型";
      var autoTag = "[互動錯題] " + concept + "（本題累計錯 " + stat.wrongCount + " 次）";
      var nextNote;

      if (!existingNote) {
        nextNote = autoTag;
      } else {
        // 若已有同一概念的自動註記，更新次數；否則保留原筆記並附加
        var escapedConcept = concept.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        var regex = new RegExp("\\[互動錯題\\]\\s*" + escapedConcept + "（[^）]*）");
        if (regex.test(existingNote)) {
          nextNote = existingNote.replace(regex, autoTag);
        } else if (existingNote.indexOf(autoTag) === -1) {
          nextNote = existingNote + "\n" + autoTag;
        } else {
          nextNote = existingNote;
        }
      }

      planner.updateWeakNote(profileId, question.unitId, nextNote);
    } catch (e) {
      // 不因外部模組狀態異常影響刷題主流程
    }
  }

  function buildSessionEncouragement(stage, score, correctCount, totalCount) {
    var isEs = stage === "es";
    if (totalCount === 0) {
      return isEs ? "隨時都可以開啟新的小測驗喔 🌟" : "準備好隨時再開啟下一回段考練習！";
    }
    if (score >= 90) {
      return isEs
        ? "超強滿分小星星！答對 " + correctCount + "/" + totalCount + " 題，這單元的重點你已經牢牢掌握囉 🏆✨"
        : "實力超穩！答對 " + correctCount + "/" + totalCount + " 題（" + score + " 分），段考這區間已經具備高分水準 🎯🔥";
    }
    if (score >= 75) {
      return isEs
        ? "表現很棒喔！答對 " + correctCount + "/" + totalCount + " 題，把錯題看一次詳解就能衝上滿分啦 🌈"
        : "節奏很好！答對 " + correctCount + "/" + totalCount + " 題（" + score + " 分），把錯題資料庫裡的幾題再刷過就穩了 💪";
    }
    if (score >= 60) {
      return isEs
        ? "有進步喔！答對 " + correctCount + "/" + totalCount + " 題，系統已經幫你把錯題收起來了，一起重練變強吧 🌱"
        : "基礎已經到位！答對 " + correctCount + "/" + totalCount + " 題（" + score + " 分），建議先看單元免登入速讀卡再一鍵重練錯題 📝";
    }
    return isEs
      ? "沒關係！每做錯一題都是在幫我們找到小漏洞，先看重點小抄再重練一次一定會突飛猛進 💡🌟"
      : "這次剛好抓出最容易失分的盲點！所有錯題已自動收進錯題資料庫並同步待加強本，先看詳解再戰一回 🚀";
  }

  // =========================================================================
  // 公開 API 實作 (window.QuizEngine)
  // =========================================================================

  /**
   * 1. 初始化：從 localStorage 載入狀態（無 localStorage 自動降級記憶體）
   */
  function init() {
    var raw = storageGet(STORAGE_KEY);
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        state = hydrateStateObj(parsed);
      } catch (e) {
        state = createEmptyState();
      }
    } else {
      state = createEmptyState();
    }
    saveState();

    var attemptCount = 0;
    for (var pid in state.attempts) {
      if (Object.prototype.hasOwnProperty.call(state.attempts, pid) && Array.isArray(state.attempts[pid])) {
        attemptCount += state.attempts[pid].length;
      }
    }
    return {
      ok: true,
      attemptsCount: attemptCount,
      customQuestionsCount: state.customQuestions.length,
      activeSessionsCount: Object.keys(state.activeSessions).length
    };
  }

  /**
   * 2. 自動偵測台灣國中小目前學期與段考階段
   *    - 上學期（9–1月）：
   *      國中 exam1(9/1–10/20)、exam2(10/21–12/10)、exam3(12/11–1/31)
   *      國小 exam1(9/1–11/10)、exam2(11/11–1/31)
   *    - 下學期（2–8月）：
   *      國中 exam1(2/1–4/5)、exam2(4/6–5/25)、exam3(5/26–8/31)
   *      國小 exam1(2/1–4/30)、exam2(5/1–8/31)
   */
  function detectCurrentExamPeriod(stage, dateObj) {
    var normStage = (stage === "es") ? "es" : "jh";
    var d;
    if (dateObj instanceof Date && !isNaN(dateObj.getTime())) {
      d = dateObj;
    } else if (typeof dateObj === "string" || typeof dateObj === "number") {
      var parsedDate = new Date(dateObj);
      d = isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
    } else {
      d = new Date();
    }

    var year = d.getFullYear();
    var month = d.getMonth() + 1; // 1..12
    var day = d.getDate();        // 1..31
    var md = month * 100 + day;

    var semester;
    var academicYear;
    var examPeriod;

    if (month >= 9 || month === 1) {
      // 上學期（9/1–1/31）
      semester = 1;
      academicYear = (month >= 9) ? (year - 1911) : (year - 1912);
      if (normStage === "jh") {
        if (md >= 901 && md <= 1020) {
          examPeriod = "exam1";
        } else if (md >= 1021 && md <= 1210) {
          examPeriod = "exam2";
        } else {
          examPeriod = "exam3";
        }
      } else {
        if (md >= 901 && md <= 1110) {
          examPeriod = "exam1";
        } else {
          examPeriod = "exam2";
        }
      }
    } else {
      // 下學期（2/1–8/31）
      semester = 2;
      academicYear = year - 1912;
      if (normStage === "jh") {
        if (md >= 201 && md <= 405) {
          examPeriod = "exam1";
        } else if (md >= 406 && md <= 525) {
          examPeriod = "exam2";
        } else {
          examPeriod = "exam3";
        }
      } else {
        if (md >= 201 && md <= 430) {
          examPeriod = "exam1";
        } else {
          examPeriod = "exam2";
        }
      }
    }

    var semesterLabel = semester === 1 ? "上學期" : "下學期";
    var semesterShort = semester === 1 ? "上" : "下";
    var periodLabel = (PERIOD_LABELS[normStage] && PERIOD_LABELS[normStage][examPeriod])
      ? PERIOD_LABELS[normStage][examPeriod]
      : examPeriod;
    var academicYearStr = String(academicYear);
    var badgeText = academicYearStr + semesterShort + " " + periodLabel + "階段";
    var dateLabel = year + "-" + pad2(month) + "-" + pad2(day);

    return {
      academicYear: academicYearStr,
      semester: semester,
      semesterLabel: semesterLabel,
      examPeriod: examPeriod,
      periodLabel: periodLabel,
      badgeText: badgeText,
      dateLabel: dateLabel,
      stage: normStage,
      isAutoMatched: true
    };
  }

  /**
   * 2b. 依學生設定（手動鎖定 / 自訂段考日期自動換段 / 台灣行事曆）解析有效段考階段與倒數資訊
   */
  function resolveProfileExamPeriod(profileOrId, dateObj) {
    var profile = resolveProfile(profileOrId);
    var planner = getStudyPlanner();
    if (planner && typeof planner.getEffectiveExamPeriod === "function") {
      try {
        var resolved = planner.getEffectiveExamPeriod(profile, dateObj);
        if (resolved && resolved.examPeriod) {
          return resolved;
        }
      } catch (e) {
        // 退回行事曆自動偵測
      }
    }

    var stage = (profile && profile.stage === "es") ? "es" : "jh";
    var cal = detectCurrentExamPeriod(stage, dateObj);
    var shortName = stage === "es"
      ? (cal.examPeriod === "exam1" ? "期中" : "期末")
      : (cal.examPeriod === "exam1" ? "一段" : (cal.examPeriod === "exam3" ? "三段" : "二段"));

    return {
      examPeriod: cal.examPeriod,
      periodLabel: cal.periodLabel,
      shortName: shortName,
      mode: "auto_calendar",
      modeLabel: "🤖 依行事曆自動偵測",
      targetDate: null,
      daysUntilExam: null,
      countdownText: "",
      badgeText: cal.badgeText,
      academicYear: cal.academicYear,
      semester: cal.semester,
      semesterLabel: cal.semesterLabel,
      dateLabel: cal.dateLabel,
      isCustomDateUsed: false,
      isCustomScopeActive: false
    };
  }

  function getEffectiveScopeForProfile(profile, examPeriod) {
    var planner = getStudyPlanner();
    if (planner && typeof planner.getEffectiveUnitIds === "function") {
      var unitIds = planner.getEffectiveUnitIds(profile, examPeriod);
      var isCustom = (typeof planner.isCustomExamScope === "function")
        ? planner.isCustomExamScope(profile, examPeriod)
        : false;
      return {
        unitIds: Array.isArray(unitIds) ? unitIds : [],
        isCustomScope: Boolean(isCustom)
      };
    }

    // 無 StudyPlanner 時退回從 CURRICULUM_DATA 查詢
    var cd = getCurriculumData();
    var allUnits = (cd && Array.isArray(cd.units)) ? cd.units : [];
    var ids = [];
    for (var i = 0; i < allUnits.length; i++) {
      var u = allUnits[i];
      if (!u) continue;
      if (u.stage !== profile.stage) continue;
      if (Number(u.grade) !== Number(profile.grade)) continue;
      if (Number(u.semester) !== Number(profile.semester)) continue;
      if (examPeriod && examPeriod !== "all" && u.examPeriod !== examPeriod) continue;
      ids.push(u.id);
    }
    return {
      unitIds: ids,
      isCustomScope: false
    };
  }

  /**
   * 3. 查詢指定單元之免登入速讀重點卡（合併 EXAM_BANK_JH / EXAM_BANK_ES / EXAM_BANK_CUSTOM）
   */
  function getStudyNote(unitId) {
    if (!unitId || typeof unitId !== "string") return null;

    var found = null;
    var banks = [
      root && root.EXAM_BANK_JH,
      root && root.EXAM_BANK_ES,
      root && root.EXAM_BANK_CUSTOM
    ];

    for (var i = 0; i < banks.length; i++) {
      var bank = banks[i];
      if (bank && bank.studyNotes && bank.studyNotes[unitId]) {
        found = bank.studyNotes[unitId];
      }
    }

    if (!found || typeof found !== "object") return null;

    var cloned = deepClone(found);
    cloned.unitId = cloned.unitId || unitId;
    cloned.summary = typeof cloned.summary === "string" ? cloned.summary : "";
    cloned.keyPoints = Array.isArray(cloned.keyPoints) ? cloned.keyPoints : [];
    cloned.commonTraps = Array.isArray(cloned.commonTraps) ? cloned.commonTraps : [];
    cloned.quickFormulas = Array.isArray(cloned.quickFormulas) ? cloned.quickFormulas : [];
    cloned.openResources = Array.isArray(cloned.openResources) ? cloned.openResources : [];
    return cloned;
  }

  /**
   * 4. 合併取得全題庫並依條件篩選
   *    filters = { stage, grade, semester, examPeriod, subject, unitId, unitIds, useCustomScope, wrongOnly, profileId, profile, includeMastered }
   */
  function getAllQuestions(filters) {
    ensureInitialized();
    var f = (filters && typeof filters === "object") ? filters : {};
    var all = getMergedRawQuestions();

    var profileId = f.profileId
      ? resolveProfileId(f.profileId)
      : (f.profile && f.profile.id ? f.profile.id : null);
    var statsMap = (profileId && state.questionStats && state.questionStats[profileId])
      ? state.questionStats[profileId]
      : {};

    // 支援明確傳入 unitIds 陣列，或透過 useCustomScope: true 連動 StudyPlanner 自訂段考範圍
    var explicitUnitIdSet = null;
    var skipExamPeriodCheck = false;

    if (Array.isArray(f.unitIds)) {
      explicitUnitIdSet = {};
      for (var ui = 0; ui < f.unitIds.length; ui++) {
        if (typeof f.unitIds[ui] === "string" && f.unitIds[ui].trim()) {
          explicitUnitIdSet[f.unitIds[ui].trim()] = true;
        }
      }
      skipExamPeriodCheck = true;
    } else if (f.useCustomScope && f.examPeriod && f.examPeriod !== "all") {
      var scopeProfile = f.profile
        ? resolveProfile(f.profile)
        : (profileId ? resolveProfile(profileId) : resolveProfile(null));
      var scopeInfo = getEffectiveScopeForProfile(scopeProfile, f.examPeriod);
      if (scopeInfo.isCustomScope) {
        explicitUnitIdSet = {};
        for (var si = 0; si < scopeInfo.unitIds.length; si++) {
          explicitUnitIdSet[scopeInfo.unitIds[si]] = true;
        }
        skipExamPeriodCheck = true;
      }
    }

    var filtered = [];
    for (var i = 0; i < all.length; i++) {
      var q = all[i];
      if (f.stage && f.stage !== "all" && q.stage !== f.stage) continue;
      if (f.grade !== undefined && f.grade !== null && f.grade !== "all" && Number(q.grade) !== Number(f.grade)) continue;
      if (f.semester !== undefined && f.semester !== null && f.semester !== "all" && Number(q.semester) !== Number(f.semester)) continue;
      if (!skipExamPeriodCheck && f.examPeriod && f.examPeriod !== "all" && q.examPeriod !== f.examPeriod) continue;
      if (f.subject && f.subject !== "all" && q.subject !== f.subject) continue;
      if (f.unitId && f.unitId !== "all" && q.unitId !== f.unitId) continue;
      if (explicitUnitIdSet !== null && !explicitUnitIdSet[q.unitId]) continue;

      if (f.wrongOnly) {
        var st = statsMap[q.id];
        if (!st || !st.wrongCount || st.wrongCount <= 0) continue;
        if (!f.includeMastered && st.mastered) continue;
      } else if (f.includeMastered === false && profileId) {
        var st2 = statsMap[q.id];
        if (st2 && st2.mastered) continue;
      }

      filtered.push(deepClone(q));
    }

    return filtered;
  }

  /**
   * 5. 取得目前階段（grade / semester / effectiveExamPeriod 或 overrideExamPeriod）各科與整體題庫統計摘要
   */
  function getStageSummary(profileOrId, overrideExamPeriod) {
    ensureInitialized();
    var profile = resolveProfile(profileOrId);
    var profileId = profile.id;
    var examInfo = resolveProfileExamPeriod(profile);
    var examPeriod = (overrideExamPeriod && overrideExamPeriod !== "all")
      ? overrideExamPeriod
      : examInfo.examPeriod;

    var scopeInfo = getEffectiveScopeForProfile(profile, examPeriod);
    var effectiveUnitIds = scopeInfo.unitIds;
    var isCustomScope = scopeInfo.isCustomScope;

    // 若傳入 overrideExamPeriod 與目前推算不同，同步更新 examInfo 的階段標籤與客製化標記
    if (overrideExamPeriod && overrideExamPeriod !== "all" && overrideExamPeriod !== examInfo.examPeriod) {
      examInfo = deepClone(examInfo);
      examInfo.examPeriod = examPeriod;
      examInfo.periodLabel = (PERIOD_LABELS[profile.stage] && PERIOD_LABELS[profile.stage][examPeriod])
        ? PERIOD_LABELS[profile.stage][examPeriod]
        : examPeriod;
      examInfo.shortName = profile.stage === "es"
        ? (examPeriod === "exam1" ? "期中" : "期末")
        : (examPeriod === "exam1" ? "一段" : (examPeriod === "exam3" ? "三段" : "二段"));
      examInfo.isCustomScopeActive = isCustomScope;
    } else {
      examInfo = deepClone(examInfo);
      examInfo.isCustomScopeActive = isCustomScope;
    }

    var stageQuestions = getAllQuestions({
      stage: profile.stage,
      grade: profile.grade,
      semester: profile.semester,
      examPeriod: examPeriod,
      profileId: profileId,
      profile: profile,
      useCustomScope: true
    });

    var statsMap = (state.questionStats && state.questionStats[profileId]) ? state.questionStats[profileId] : {};
    var subjectsMeta = getSubjectsMetaForProfile(profile);

    // 查核本階段有效單元之各科是否擁有免登入速讀卡（完整支援自訂跨段範圍）
    var effectiveIdSet = {};
    for (var ei = 0; ei < effectiveUnitIds.length; ei++) {
      effectiveIdSet[effectiveUnitIds[ei]] = true;
    }
    var subjectHasNotes = {};
    var cd = getCurriculumData();
    if (cd && Array.isArray(cd.units)) {
      for (var u = 0; u < cd.units.length; u++) {
        var unit = cd.units[u];
        if (
          unit &&
          unit.stage === profile.stage &&
          Number(unit.grade) === Number(profile.grade) &&
          Number(unit.semester) === Number(profile.semester) &&
          (isCustomScope ? Boolean(effectiveIdSet[unit.id]) : (unit.examPeriod === examPeriod))
        ) {
          if (getStudyNote(unit.id)) {
            subjectHasNotes[unit.subject] = true;
          }
        }
      }
    }

    var buckets = {};
    var subjectOrder = [];
    for (var s = 0; s < subjectsMeta.length; s++) {
      var sm = subjectsMeta[s];
      subjectOrder.push(sm.id);
      buckets[sm.id] = {
        subject: sm.id,
        subjectName: sm.name,
        icon: sm.icon || "📘",
        totalQuestions: 0,
        attempted: 0,
        correct: 0,
        totalAnswers: 0,
        totalCorrectAnswers: 0,
        accuracy: 0,
        wrongCount: 0,
        masteredCount: 0,
        hasStudyNotes: Boolean(subjectHasNotes[sm.id])
      };
    }

    var totalQuestions = stageQuestions.length;
    var attemptedQuestions = 0;
    var masteredQuestions = 0;
    var wrongPendingCount = 0;

    for (var i = 0; i < stageQuestions.length; i++) {
      var q = stageQuestions[i];
      if (!buckets[q.subject]) {
        var extraMeta = getSubjectNameAndIcon(q.subject, profile);
        subjectOrder.push(q.subject);
        buckets[q.subject] = {
          subject: q.subject,
          subjectName: extraMeta.name,
          icon: extraMeta.icon,
          totalQuestions: 0,
          attempted: 0,
          correct: 0,
          totalAnswers: 0,
          totalCorrectAnswers: 0,
          accuracy: 0,
          wrongCount: 0,
          masteredCount: 0,
          hasStudyNotes: Boolean(subjectHasNotes[q.subject])
        };
      }

      var b = buckets[q.subject];
      b.totalQuestions += 1;
      if (!b.hasStudyNotes && q.unitId && getStudyNote(q.unitId)) {
        b.hasStudyNotes = true;
      }

      var st = statsMap[q.id];
      if (st && st.attempts > 0) {
        attemptedQuestions += 1;
        b.attempted += 1;
        b.totalAnswers += st.attempts;
        b.totalCorrectAnswers += (st.correctCount || 0);
        if (st.streak > 0 || st.mastered) {
          b.correct += 1;
        }
        if (st.mastered) {
          masteredQuestions += 1;
          b.masteredCount += 1;
        }
        if (st.wrongCount > 0 && !st.mastered) {
          wrongPendingCount += 1;
          b.wrongCount += 1;
        }
      }
    }

    var bySubject = subjectOrder.map(function (sid) {
      var item = buckets[sid];
      item.accuracy = item.totalAnswers > 0
        ? Math.round((item.totalCorrectAnswers / item.totalAnswers) * 100)
        : 0;
      return {
        subject: item.subject,
        subjectName: item.subjectName,
        icon: item.icon,
        totalQuestions: item.totalQuestions,
        attempted: item.attempted,
        correct: item.correct,
        accuracy: item.accuracy,
        wrongCount: item.wrongCount,
        masteredCount: item.masteredCount,
        hasStudyNotes: item.hasStudyNotes
      };
    });

    return {
      profileId: profileId,
      stage: profile.stage,
      grade: profile.grade,
      semester: profile.semester,
      examPeriod: examPeriod,
      examInfo: examInfo,
      isCustomScope: isCustomScope,
      effectiveUnitCount: effectiveUnitIds.length,
      effectiveUnitIds: deepClone(effectiveUnitIds),
      totalQuestions: totalQuestions,
      attemptedQuestions: attemptedQuestions,
      masteredQuestions: masteredQuestions,
      wrongPendingCount: wrongPendingCount,
      bySubject: bySubject
    };
  }

  /**
   * 6. 建立互動刷題測驗 Session
   *    config = { mode: "unit"|"subject"|"full_exam"|"wrong_review", subject, unitId, examPeriod, limit, instantFeedback, shuffle, questionIds }
   */
  function startSession(profileId, config) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    var profile = resolveProfile(resolvedId);
    ensureProfileBuckets(resolvedId);

    var cfg = (config && typeof config === "object") ? config : {};
    var mode = cfg.mode;
    if (!mode) {
      if (cfg.unitId) mode = "unit";
      else if (cfg.subject && cfg.subject !== "all") mode = "subject";
      else mode = "full_exam";
    }

    var resolvedExamInfo = resolveProfileExamPeriod(profile);
    var examPeriod = cfg.examPeriod || resolvedExamInfo.examPeriod || profile.currentExamPeriod || detectCurrentExamPeriod(profile.stage).examPeriod;
    var shuffle = cfg.shuffle !== false;
    var instantFeedback = cfg.instantFeedback !== undefined
      ? Boolean(cfg.instantFeedback)
      : (mode !== "full_exam");

    var defaultLimit = mode === "full_exam" ? 15 : (mode === "wrong_review" ? 20 : (mode === "unit" ? 12 : 10));
    var limit = (cfg.limit !== undefined && cfg.limit !== null && Number(cfg.limit) > 0)
      ? Math.round(Number(cfg.limit))
      : defaultLimit;

    var pool = [];
    if (Array.isArray(cfg.questionIds) && cfg.questionIds.length > 0) {
      var idSet = {};
      for (var k = 0; k < cfg.questionIds.length; k++) {
        idSet[cfg.questionIds[k]] = true;
      }
      var allQs = getAllQuestions({ profileId: resolvedId });
      for (var a = 0; a < allQs.length; a++) {
        if (idSet[allQs[a].id]) {
          pool.push(allQs[a]);
        }
      }
      if (!cfg.limit) {
        limit = pool.length || defaultLimit;
      }
    } else if (mode === "wrong_review") {
      pool = getAllQuestions({
        stage: profile.stage,
        subject: cfg.subject || "all",
        unitId: cfg.unitId || "all",
        examPeriod: cfg.examPeriod || "all",
        wrongOnly: true,
        profileId: resolvedId,
        includeMastered: Boolean(cfg.includeMastered)
      });
    } else if (mode === "unit") {
      pool = getAllQuestions({
        unitId: cfg.unitId,
        profileId: resolvedId
      });
    } else if (mode === "subject") {
      pool = getAllQuestions({
        stage: profile.stage,
        grade: profile.grade,
        semester: profile.semester,
        examPeriod: examPeriod,
        subject: cfg.subject,
        profileId: resolvedId,
        profile: profile,
        useCustomScope: true
      });
    } else {
      // full_exam
      pool = getAllQuestions({
        stage: profile.stage,
        grade: profile.grade,
        semester: profile.semester,
        examPeriod: examPeriod,
        profileId: resolvedId,
        profile: profile,
        useCustomScope: true
      });
    }

    if (pool.length === 0) {
      var emptyMsg = mode === "wrong_review"
        ? "太棒了！目前沒有待複習的錯題 🎉"
        : "目前條件下沒有可作答的題目，請切換科目／段考階段，或使用考卷匯入器新增題目。";
      return {
        error: emptyMsg,
        questions: []
      };
    }

    // 優先順序分層：待複習錯題 & 未做過題目最優先，再來是練習中未攻克，最後才是已攻克
    var statsMap = state.questionStats[resolvedId] || {};
    var nowMs = Date.now();

    function classifyPriority(q) {
      var st = statsMap[q.id];
      if (!st || !st.attempts) return 1; // 未做過
      if (st.wrongCount > 0 && !st.mastered) {
        var dueMs = st.nextReviewAt ? Date.parse(st.nextReviewAt) : 0;
        return (!dueMs || dueMs <= nowMs) ? 0 : 0; // 待複習錯題最高優先
      }
      if (!st.mastered) return 2; // 做過但尚未連對2次攻克
      return 3; // 已攻克
    }

    function prioritizeList(items) {
      var buckets = [[], [], [], []];
      for (var i = 0; i < items.length; i++) {
        buckets[classifyPriority(items[i])].push(items[i]);
      }
      var result = [];
      for (var b = 0; b < buckets.length; b++) {
        var part = shuffle ? shuffleArray(buckets[b]) : buckets[b];
        for (var p = 0; p < part.length; p++) {
          result.push(part[p]);
        }
      }
      return result;
    }

    var selected = [];
    if (mode === "full_exam" && !Array.isArray(cfg.questionIds)) {
      // 全科模擬考：跨科輪詢抽題，確保各科均衡涵蓋
      var bySubj = {};
      var subjKeys = [];
      for (var i = 0; i < pool.length; i++) {
        var sub = pool[i].subject;
        if (!bySubj[sub]) {
          bySubj[sub] = [];
          subjKeys.push(sub);
        }
        bySubj[sub].push(pool[i]);
      }
      for (var sk = 0; sk < subjKeys.length; sk++) {
        bySubj[subjKeys[sk]] = prioritizeList(bySubj[subjKeys[sk]]);
      }
      var cursors = {};
      for (var c = 0; c < subjKeys.length; c++) cursors[subjKeys[c]] = 0;

      var addedInRound = true;
      while (selected.length < limit && addedInRound) {
        addedInRound = false;
        for (var r = 0; r < subjKeys.length && selected.length < limit; r++) {
          var key = subjKeys[r];
          if (cursors[key] < bySubj[key].length) {
            selected.push(bySubj[key][cursors[key]]);
            cursors[key] += 1;
            addedInRound = true;
          }
        }
      }
      if (shuffle) {
        selected = shuffleArray(selected);
      }
    } else {
      selected = prioritizeList(pool).slice(0, limit);
    }

    var periodLabel = (PERIOD_LABELS[profile.stage] && PERIOD_LABELS[profile.stage][examPeriod])
      ? PERIOD_LABELS[profile.stage][examPeriod]
      : examPeriod;

    var title = "段考互動測驗";
    var subtitle = "";
    var sessionSubject = cfg.subject || "all";

    if (mode === "unit") {
      var unitMeta = getUnitMetaById(cfg.unitId, profile);
      var unitTitle = unitMeta ? unitMeta.title : (cfg.unitId || "指定單元");
      sessionSubject = (unitMeta && unitMeta.subject) || (selected[0] && selected[0].subject) || "all";
      title = "單元刷題：" + unitTitle;
      subtitle = "共 " + selected.length + " 題・" + (instantFeedback ? "作答即時顯示詳解" : "模擬考交卷一次看分");
    } else if (mode === "subject") {
      var subjInfo = getSubjectNameAndIcon(cfg.subject, profile);
      title = subjInfo.name + " " + periodLabel + "練習";
      subtitle = "共 " + selected.length + " 題・優先挑選未做與待複習題目";
    } else if (mode === "wrong_review") {
      var wrongSubjName = (cfg.subject && cfg.subject !== "all")
        ? getSubjectNameAndIcon(cfg.subject, profile).name + " "
        : "";
      title = wrongSubjName + "專屬錯題特訓";
      subtitle = "共 " + selected.length + " 題・連續答對 2 次即標記已攻克";
    } else {
      title = periodLabel + " 全科段考模擬考";
      subtitle = "跨科均衡抽題・共 " + selected.length + " 題・" + (instantFeedback ? "即時詳解模式" : "模擬考模式");
    }

    var sessionId = "sess-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
    var startedAt = new Date().toISOString();

    var sessionRecord = {
      sessionId: sessionId,
      profileId: resolvedId,
      mode: mode,
      subject: sessionSubject,
      unitId: cfg.unitId || null,
      examPeriod: examPeriod,
      title: title,
      subtitle: subtitle,
      questions: deepClone(selected),
      startedAt: startedAt,
      instantFeedback: instantFeedback,
      recordedAnswers: {}
    };

    state.activeSessions[sessionId] = sessionRecord;
    saveState();

    return {
      sessionId: sessionId,
      profileId: resolvedId,
      mode: mode,
      subject: sessionSubject,
      unitId: cfg.unitId || null,
      examPeriod: examPeriod,
      title: title,
      subtitle: subtitle,
      questions: deepClone(selected),
      startedAt: startedAt,
      instantFeedback: instantFeedback
    };
  }

  /**
   * 7. 記錄單題作答、更新間隔複習統計，若答錯則自動聯動 StudyPlanner 待加強本
   */
  function recordAnswer(profileId, sessionId, questionId, selectedIndex) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    ensureProfileBuckets(resolvedId);

    var question = findQuestionById(questionId, sessionId);
    if (!question) {
      return {
        error: "找不到指定題目（ID：" + questionId + "）",
        isCorrect: false
      };
    }

    var selIdx = parseInt(selectedIndex, 10);
    var correctIdx = parseInt(question.answerIndex, 10);
    var isCorrect = (!isNaN(selIdx) && selIdx === correctIdx);

    var now = new Date();
    var nowIso = now.toISOString();
    var stat = getOrCreateQuestionStat(resolvedId, question);

    stat.attempts += 1;
    stat.lastSelectedIndex = isNaN(selIdx) ? null : selIdx;
    stat.lastAttemptAt = nowIso;

    if (isCorrect) {
      stat.correctCount += 1;
      stat.streak += 1;
      if (stat.streak >= 2) {
        stat.mastered = true;
        stat.nextReviewAt = addDaysIso(now, 14);
      } else {
        stat.nextReviewAt = addDaysIso(now, 3);
      }
    } else {
      stat.wrongCount += 1;
      stat.streak = 0;
      stat.mastered = false;
      stat.nextReviewAt = addDaysIso(now, 1);
    }

    // 記錄此 session 已作答過該題，避免 finishSession 重複累計統計
    if (sessionId && state.activeSessions[sessionId]) {
      if (!state.activeSessions[sessionId].recordedAnswers) {
        state.activeSessions[sessionId].recordedAnswers = {};
      }
      state.activeSessions[sessionId].recordedAnswers[questionId] = {
        selectedIndex: isNaN(selIdx) ? null : selIdx,
        isCorrect: isCorrect,
        answeredAt: nowIso
      };
    }

    saveState();

    // 若答錯且 StudyPlanner 存在，自動同步至該單元待加強本，實現閉環
    if (!isCorrect) {
      syncWrongToStudyPlanner(resolvedId, question, stat);
    }

    return {
      questionId: question.id,
      isCorrect: isCorrect,
      correctIndex: correctIdx,
      selectedIndex: isNaN(selIdx) ? null : selIdx,
      explanation: question.explanation || "",
      trapTip: question.trapTip || "",
      stat: deepClone(stat)
    };
  }

  /**
   * 8. 結算測驗工作階段：確保所有作答皆已寫入統計、寫入 attempts 紀錄並回傳完整成績報告
   */
  function finishSession(profileId, sessionId, answersMap, durationSec) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    var profile = resolveProfile(resolvedId);
    ensureProfileBuckets(resolvedId);

    var session = (sessionId && state.activeSessions[sessionId]) ? state.activeSessions[sessionId] : null;
    var ansMap = (answersMap && typeof answersMap === "object") ? answersMap : {};

    var sessionQuestions = [];
    if (session && Array.isArray(session.questions) && session.questions.length > 0) {
      sessionQuestions = session.questions;
    } else {
      var keys = Object.keys(ansMap);
      for (var k = 0; k < keys.length; k++) {
        var foundQ = findQuestionById(keys[k], sessionId);
        if (foundQ) sessionQuestions.push(foundQ);
      }
    }

    var recordedMap = (session && session.recordedAnswers) ? session.recordedAnswers : {};
    var totalCount = sessionQuestions.length;
    var answeredCount = 0;
    var correctCount = 0;
    var wrongQuestionIds = [];
    var wrongQuestions = [];
    var conceptBuckets = {};

    for (var i = 0; i < sessionQuestions.length; i++) {
      var q = sessionQuestions[i];
      var qid = q.id;
      var rawAns = Object.prototype.hasOwnProperty.call(ansMap, qid) ? ansMap[qid] : undefined;
      if (rawAns && typeof rawAns === "object" && rawAns.selectedIndex !== undefined) {
        rawAns = rawAns.selectedIndex;
      }

      var hasAnswerInMap = (rawAns !== undefined && rawAns !== null && rawAns !== "");
      var recorded = recordedMap[qid];
      var finalSelectedIndex = null;
      var isCorrect = false;

      if (hasAnswerInMap) {
        var parsedSel = parseInt(rawAns, 10);
        if (!recorded) {
          var recResult = recordAnswer(resolvedId, sessionId, qid, parsedSel);
          isCorrect = Boolean(recResult.isCorrect);
          finalSelectedIndex = recResult.selectedIndex;
        } else {
          // 若使用者在模擬考交卷前修改過選項且與原先不同，或直接採用已記錄答案
          finalSelectedIndex = isNaN(parsedSel) ? recorded.selectedIndex : parsedSel;
          isCorrect = (finalSelectedIndex === q.answerIndex);
        }
        answeredCount += 1;
      } else if (recorded && recorded.selectedIndex !== null && recorded.selectedIndex !== undefined) {
        finalSelectedIndex = recorded.selectedIndex;
        isCorrect = Boolean(recorded.isCorrect);
        answeredCount += 1;
      }

      var conceptTag = q.conceptTag || "核心觀念";
      if (!conceptBuckets[conceptTag]) {
        conceptBuckets[conceptTag] = {
          conceptTag: conceptTag,
          total: 0,
          correct: 0,
          wrong: 0,
          accuracy: 0
        };
      }
      conceptBuckets[conceptTag].total += 1;

      if (isCorrect) {
        correctCount += 1;
        conceptBuckets[conceptTag].correct += 1;
      } else {
        conceptBuckets[conceptTag].wrong += 1;
        wrongQuestionIds.push(qid);
        var currentStat = (state.questionStats[resolvedId] && state.questionStats[resolvedId][qid])
          ? deepClone(state.questionStats[resolvedId][qid])
          : null;
        wrongQuestions.push({
          questionId: qid,
          question: deepClone(q),
          selectedIndex: finalSelectedIndex,
          correctIndex: q.answerIndex,
          explanation: q.explanation || "",
          trapTip: q.trapTip || "",
          stat: currentStat
        });
      }
    }

    var conceptBreakdown = [];
    for (var ck in conceptBuckets) {
      if (!Object.prototype.hasOwnProperty.call(conceptBuckets, ck)) continue;
      var cb = conceptBuckets[ck];
      cb.accuracy = cb.total > 0 ? Math.round((cb.correct / cb.total) * 100) : 0;
      conceptBreakdown.push(cb);
    }
    conceptBreakdown.sort(function (a, b) {
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return b.wrong - a.wrong;
    });

    var weakConcepts = conceptBreakdown.filter(function (c) {
      return c.wrong > 0;
    });

    var score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    var safeDuration = Math.max(0, Math.round(Number(durationSec) || 0));
    if (safeDuration === 0 && session && session.startedAt) {
      var elapsed = Math.round((Date.now() - Date.parse(session.startedAt)) / 1000);
      if (isFinite(elapsed) && elapsed > 0) {
        safeDuration = elapsed;
      }
    }

    var attemptRecord = {
      id: "att-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
      sessionId: sessionId || null,
      timestamp: new Date().toISOString(),
      mode: session ? session.mode : "custom",
      title: session ? session.title : "互動測驗",
      examPeriod: session ? session.examPeriod : (profile.currentExamPeriod || "exam2"),
      subject: session ? session.subject : "all",
      totalCount: totalCount,
      answeredCount: answeredCount,
      correctCount: correctCount,
      score: score,
      durationSec: safeDuration,
      wrongQuestionIds: wrongQuestionIds.slice(),
      conceptBreakdown: deepClone(conceptBreakdown)
    };

    state.attempts[resolvedId].unshift(attemptRecord);
    // 保留最近 200 筆紀錄，避免 localStorage 膨脹
    if (state.attempts[resolvedId].length > 200) {
      state.attempts[resolvedId] = state.attempts[resolvedId].slice(0, 200);
    }

    // 結算後移除進行中工作階段
    if (sessionId && state.activeSessions[sessionId]) {
      delete state.activeSessions[sessionId];
    }

    saveState();

    var encouragement = buildSessionEncouragement(profile.stage, score, correctCount, totalCount);

    return {
      attemptId: attemptRecord.id,
      sessionId: sessionId || null,
      timestamp: attemptRecord.timestamp,
      mode: attemptRecord.mode,
      title: attemptRecord.title,
      examPeriod: attemptRecord.examPeriod,
      subject: attemptRecord.subject,
      score: score,
      correctCount: correctCount,
      totalCount: totalCount,
      answeredCount: answeredCount,
      durationSec: safeDuration,
      wrongQuestionIds: wrongQuestionIds,
      wrongQuestions: wrongQuestions,
      conceptBreakdown: conceptBreakdown,
      weakConcepts: weakConcepts,
      encouragement: encouragement
    };
  }

  /**
   * 9. 取得錯題清單（含完整題目物件 + stat + note），可依 subject 或 includeMastered 篩選
   */
  function getWrongQuestions(profileId, filters) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    var profile = resolveProfile(resolvedId);
    ensureProfileBuckets(resolvedId);

    var f = (filters && typeof filters === "object") ? filters : {};
    var includeMastered = Boolean(f.includeMastered);
    var subjectFilter = f.subject || "all";
    var unitFilter = f.unitId || "all";
    var examPeriodFilter = f.examPeriod || "all";

    var statsMap = state.questionStats[resolvedId] || {};
    var allQuestions = getMergedRawQuestions();
    var questionById = {};
    for (var i = 0; i < allQuestions.length; i++) {
      questionById[allQuestions[i].id] = allQuestions[i];
    }

    var results = [];
    for (var qid in statsMap) {
      if (!Object.prototype.hasOwnProperty.call(statsMap, qid)) continue;
      var st = statsMap[qid];
      if (!st || !st.wrongCount || st.wrongCount <= 0) continue;
      if (!includeMastered && st.mastered) continue;

      var q = questionById[qid];
      if (!q) continue;
      if (subjectFilter !== "all" && q.subject !== subjectFilter) continue;
      if (unitFilter !== "all" && q.unitId !== unitFilter) continue;
      if (examPeriodFilter !== "all" && q.examPeriod !== examPeriodFilter) continue;

      var subjInfo = getSubjectNameAndIcon(q.subject, profile);
      var unitMeta = getUnitMetaById(q.unitId, profile);
      var clonedQ = deepClone(q);
      var clonedStat = deepClone(st);

      // 同時提供展開欄位與 question 巢狀物件，方便各種 UI 存取習慣
      var entry = deepClone(clonedQ);
      entry.questionId = q.id;
      entry.question = clonedQ;
      entry.stat = clonedStat;
      entry.note = clonedStat.note || "";
      entry.subjectName = subjInfo.name;
      entry.subjectIcon = subjInfo.icon;
      entry.unitTitle = unitMeta ? unitMeta.title : (q.unitId || q.conceptTag);

      results.push(entry);
    }

    results.sort(function (a, b) {
      // 未攻克排前面，再依錯誤次數降冪、最後作答時間降冪
      var ma = a.stat.mastered ? 1 : 0;
      var mb = b.stat.mastered ? 1 : 0;
      if (ma !== mb) return ma - mb;
      if (b.stat.wrongCount !== a.stat.wrongCount) return b.stat.wrongCount - a.stat.wrongCount;
      return String(b.stat.lastAttemptAt || "").localeCompare(String(a.stat.lastAttemptAt || ""));
    });

    return results;
  }

  /**
   * 10a. 手動標記／取消標記單題為「已攻克」
   */
  function markQuestionMastered(profileId, questionId, mastered) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    ensureProfileBuckets(resolvedId);

    var question = findQuestionById(questionId);
    var stat = getOrCreateQuestionStat(resolvedId, question || questionId);
    var isMastered = (mastered === undefined) ? true : Boolean(mastered);

    stat.mastered = isMastered;
    var now = new Date();
    if (isMastered) {
      if (stat.streak < 2) stat.streak = 2;
      stat.nextReviewAt = addDaysIso(now, 14);
    } else {
      stat.streak = 0;
      stat.nextReviewAt = addDaysIso(now, 1);
    }

    saveState();
    return {
      ok: true,
      questionId: questionId,
      mastered: isMastered,
      stat: deepClone(stat)
    };
  }

  /**
   * 10b. 儲存單題錯題自訂心得筆記
   */
  function saveQuestionNote(profileId, questionId, note) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    ensureProfileBuckets(resolvedId);

    var question = findQuestionById(questionId);
    var stat = getOrCreateQuestionStat(resolvedId, question || questionId);
    stat.note = typeof note === "string" ? note : "";

    saveState();
    return {
      ok: true,
      questionId: questionId,
      note: stat.note,
      stat: deepClone(stat)
    };
  }

  /**
   * 11. 取得學習分析與弱點雷達完整數據
   */
  function getAnalytics(profileId) {
    ensureInitialized();
    var resolvedId = resolveProfileId(profileId);
    var profile = resolveProfile(resolvedId);
    ensureProfileBuckets(resolvedId);

    var attemptsList = state.attempts[resolvedId] || [];
    var statsMap = state.questionStats[resolvedId] || {};
    var allQuestions = getMergedRawQuestions();
    var questionById = {};
    for (var i = 0; i < allQuestions.length; i++) {
      questionById[allQuestions[i].id] = allQuestions[i];
    }

    var totalAttempts = attemptsList.length;
    var totalAnswered = 0;
    var totalCorrect = 0;
    var masteredCount = 0;
    var pendingWrongCount = 0;

    var subjectsMeta = getSubjectsMetaForProfile(profile);
    var subjBuckets = {};
    var subjOrder = [];
    for (var s = 0; s < subjectsMeta.length; s++) {
      var sm = subjectsMeta[s];
      subjOrder.push(sm.id);
      subjBuckets[sm.id] = {
        subject: sm.id,
        subjectName: sm.name,
        icon: sm.icon || "📘",
        answered: 0,
        correct: 0,
        wrongCount: 0,
        pendingWrongCount: 0,
        masteredCount: 0,
        distinctAttempted: 0,
        accuracy: 0
      };
    }

    var unitBuckets = {};

    for (var qid in statsMap) {
      if (!Object.prototype.hasOwnProperty.call(statsMap, qid)) continue;
      var st = statsMap[qid];
      if (!st || !st.attempts || st.attempts <= 0) continue;

      var q = questionById[qid] || null;
      var subj = (q && q.subject) || st.subject || "other";
      var unitId = (q && q.unitId) || st.unitId || "";
      var concept = (q && q.conceptTag) || st.conceptTag || "核心觀念";

      totalAnswered += st.attempts;
      totalCorrect += (st.correctCount || 0);
      if (st.mastered) masteredCount += 1;
      if (st.wrongCount > 0 && !st.mastered) pendingWrongCount += 1;

      if (!subjBuckets[subj]) {
        var extra = getSubjectNameAndIcon(subj, profile);
        subjOrder.push(subj);
        subjBuckets[subj] = {
          subject: subj,
          subjectName: extra.name,
          icon: extra.icon,
          answered: 0,
          correct: 0,
          wrongCount: 0,
          pendingWrongCount: 0,
          masteredCount: 0,
          distinctAttempted: 0,
          accuracy: 0
        };
      }

      var sb = subjBuckets[subj];
      sb.distinctAttempted += 1;
      sb.answered += st.attempts;
      sb.correct += (st.correctCount || 0);
      sb.wrongCount += (st.wrongCount || 0);
      if (st.wrongCount > 0 && !st.mastered) sb.pendingWrongCount += 1;
      if (st.mastered) sb.masteredCount += 1;

      if (unitId) {
        if (!unitBuckets[unitId]) {
          var uMeta = getUnitMetaById(unitId, profile);
          var uSubj = (uMeta && uMeta.subject) || subj;
          var uSubjInfo = getSubjectNameAndIcon(uSubj, profile);
          unitBuckets[unitId] = {
            unitId: unitId,
            unitTitle: uMeta ? uMeta.title : unitId,
            subject: uSubj,
            subjectName: uSubjInfo.name,
            subjectIcon: uSubjInfo.icon,
            wrongCount: 0,
            pendingWrongCount: 0,
            answered: 0,
            correct: 0,
            accuracy: 0,
            conceptWrongs: {}
          };
        }
        var ub = unitBuckets[unitId];
        ub.answered += st.attempts;
        ub.correct += (st.correctCount || 0);
        ub.wrongCount += (st.wrongCount || 0);
        if (st.wrongCount > 0 && !st.mastered) {
          ub.pendingWrongCount += 1;
        }
        if (st.wrongCount > 0) {
          ub.conceptWrongs[concept] = (ub.conceptWrongs[concept] || 0) + st.wrongCount;
        }
      }
    }

    var subjectBreakdown = subjOrder.map(function (sid) {
      var item = subjBuckets[sid];
      item.accuracy = item.answered > 0 ? Math.round((item.correct / item.answered) * 100) : 0;
      return item;
    });

    var weakUnits = [];
    for (var uid in unitBuckets) {
      if (!Object.prototype.hasOwnProperty.call(unitBuckets, uid)) continue;
      var uItem = unitBuckets[uid];
      uItem.accuracy = uItem.answered > 0 ? Math.round((uItem.correct / uItem.answered) * 100) : 0;
      if (uItem.wrongCount <= 0 && uItem.accuracy >= 100) continue;

      var conceptKeys = Object.keys(uItem.conceptWrongs);
      conceptKeys.sort(function (a, b) {
        return uItem.conceptWrongs[b] - uItem.conceptWrongs[a];
      });

      weakUnits.push({
        unitId: uItem.unitId,
        unitTitle: uItem.unitTitle,
        subject: uItem.subject,
        subjectName: uItem.subjectName,
        subjectIcon: uItem.subjectIcon,
        wrongCount: uItem.wrongCount,
        pendingWrongCount: uItem.pendingWrongCount,
        answered: uItem.answered,
        correct: uItem.correct,
        accuracy: uItem.accuracy,
        topConcepts: conceptKeys.slice(0, 3)
      });
    }

    weakUnits.sort(function (a, b) {
      if (b.pendingWrongCount !== a.pendingWrongCount) return b.pendingWrongCount - a.pendingWrongCount;
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return a.accuracy - b.accuracy;
    });

    var recentAttempts = deepClone(attemptsList)
      .sort(function (a, b) {
        return String(b.timestamp || "").localeCompare(String(a.timestamp || ""));
      })
      .slice(0, 20);

    var overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    return {
      profileId: resolvedId,
      totalAttempts: totalAttempts,
      totalAnswered: totalAnswered,
      totalCorrect: totalCorrect,
      overallAccuracy: overallAccuracy,
      masteredCount: masteredCount,
      pendingWrongCount: pendingWrongCount,
      subjectBreakdown: subjectBreakdown,
      weakUnits: weakUnits,
      recentAttempts: recentAttempts
    };
  }

  /**
   * 12a. 匯入自訂考卷題目至 localStorage（自動去重）
   */
  function importCustomQuestions(profileId, questionsArray) {
    ensureInitialized();
    // 容錯支援直接傳入陣列 importCustomQuestions(questionsArray)
    var pid = profileId;
    var list = questionsArray;
    if (Array.isArray(profileId) && questionsArray === undefined) {
      list = profileId;
      pid = resolveProfileId(null);
    } else {
      pid = resolveProfileId(profileId);
    }

    if (!Array.isArray(list) || list.length === 0) {
      return {
        ok: false,
        addedCount: 0,
        skippedCount: 0,
        totalCustomCount: state.customQuestions.length,
        error: "沒有可匯入的有效題目陣列。"
      };
    }

    var existingById = {};
    var existingBySig = {};
    for (var i = 0; i < state.customQuestions.length; i++) {
      var eq = state.customQuestions[i];
      existingById[eq.id] = true;
      existingBySig[(eq.unitId || "") + "||" + eq.stem.trim()] = true;
    }

    var nowIso = new Date().toISOString();
    var addedCount = 0;
    var skippedCount = 0;

    for (var j = 0; j < list.length; j++) {
      var raw = deepClone(list[j]);
      if (!raw || typeof raw !== "object") {
        skippedCount += 1;
        continue;
      }
      if (!raw.id) {
        raw.id = "custom-" + Date.now().toString(36) + "-" + j + "-" + Math.random().toString(36).slice(2, 5);
      }
      raw.importedByProfileId = pid;
      raw.importedAt = nowIso;

      var normalized = normalizeQuestion(raw, true);
      if (!normalized) {
        skippedCount += 1;
        continue;
      }

      var sig = (normalized.unitId || "") + "||" + normalized.stem.trim();
      if (existingById[normalized.id] || existingBySig[sig]) {
        skippedCount += 1;
        continue;
      }

      existingById[normalized.id] = true;
      existingBySig[sig] = true;
      state.customQuestions.push(normalized);
      addedCount += 1;
    }

    saveState();
    return {
      ok: true,
      addedCount: addedCount,
      skippedCount: skippedCount,
      totalCustomCount: state.customQuestions.length
    };
  }

  /**
   * 12b. 刪除指定自訂題目
   */
  function deleteCustomQuestion(questionId) {
    ensureInitialized();
    if (!questionId) {
      return { ok: false, totalCustomCount: state.customQuestions.length };
    }
    var before = state.customQuestions.length;
    state.customQuestions = state.customQuestions.filter(function (q) {
      return q.id !== questionId;
    });
    var removed = state.customQuestions.length < before;
    if (removed) {
      saveState();
    }
    return {
      ok: removed,
      questionId: questionId,
      totalCustomCount: state.customQuestions.length
    };
  }

  /**
   * 13a. 匯出完整題庫作答資料庫狀態（供 StudyPlanner.exportDataJSON 同步備份）
   */
  function exportState() {
    ensureInitialized();
    return deepClone({
      schemaVersion: SCHEMA_VERSION,
      attempts: state.attempts,
      questionStats: state.questionStats,
      customQuestions: state.customQuestions,
      activeSessions: state.activeSessions
    });
  }

  /**
   * 13b. 安全匯入狀態物件（供 StudyPlanner.importDataJSON 還原同步）
   */
  function importState(obj) {
    ensureInitialized();
    if (!obj || typeof obj !== "object") {
      return { ok: false, error: "無效的題庫資料庫備份格式。" };
    }
    var candidate = (obj.data && typeof obj.data === "object") ? obj.data : obj;
    state = hydrateStateObj(candidate);
    saveState();
    return {
      ok: true,
      customQuestionsCount: state.customQuestions.length,
      profilesCount: Object.keys(state.questionStats).length
    };
  }

  /**
   * 13c. 重置題庫作答紀錄與自訂題目
   */
  function resetState() {
    storageRemove(STORAGE_KEY);
    state = createEmptyState();
    saveState();
    return { ok: true };
  }

  // 封裝公開 API
  var QuizEngine = {
    STORAGE_KEY: STORAGE_KEY,
    init: init,
    detectCurrentExamPeriod: detectCurrentExamPeriod,
    resolveProfileExamPeriod: resolveProfileExamPeriod,
    getStudyNote: getStudyNote,
    getAllQuestions: getAllQuestions,
    getStageSummary: getStageSummary,
    startSession: startSession,
    recordAnswer: recordAnswer,
    finishSession: finishSession,
    getWrongQuestions: getWrongQuestions,
    markQuestionMastered: markQuestionMastered,
    saveQuestionNote: saveQuestionNote,
    getAnalytics: getAnalytics,
    importCustomQuestions: importCustomQuestions,
    deleteCustomQuestion: deleteCustomQuestion,
    exportState: exportState,
    importState: importState,
    resetState: resetState
  };

  if (root) {
    root.QuizEngine = QuizEngine;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = QuizEngine;
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
