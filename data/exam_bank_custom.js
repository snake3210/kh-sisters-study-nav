/**
 * 外部考卷自動解析擴充題庫
 * 唯一負責檔案：data/exam_bank_custom.js
 * 掛載全域物件：window.EXAM_BANK_CUSTOM
 * 說明：由 scripts/auto_exam_pipeline.py 自動解析本機 raw_exams/ 或公開網址考卷產生，
 *       亦供前端 QuizEngine 與內建題庫無縫合併載入。
 */
(function (global) {
  "use strict";

  global.EXAM_BANK_CUSTOM = {
    meta: {
      updatedAt: "2026-12-01",
      note: "由 scripts/auto_exam_pipeline.py 自動解析外部考卷產生之擴充題庫"
    },
    studyNotes: {},
    questions: []
  };
})(typeof window !== "undefined" ? window : globalThis);
