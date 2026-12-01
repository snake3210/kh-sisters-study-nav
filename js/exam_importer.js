/**
 * 台灣國中小段考考卷純文字即時解析與匯入器
 * 唯一負責檔案：js/exam_importer.js
 * 掛載全域物件：window.ExamImporter
 * 特性：零依賴 Vanilla JS，相容 file:// 與所有現代瀏覽器，支援常見台灣段考卷格式。
 */
(function (global) {
  "use strict";

  var LETTER_TO_INDEX = {
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    "1": 0,
    "2": 1,
    "3": 2,
    "4": 3,
    "①": 0,
    "②": 1,
    "③": 2,
    "④": 3
  };

  var INDEX_TO_LETTER = ["A", "B", "C", "D"];

  /**
   * 將全形英文字母與數字轉為半形，保留中文與一般標點
   */
  function normalizeFullWidthAscii(str) {
    if (!str) return "";
    return String(str).replace(/[\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xfee0);
    });
  }

  /**
   * 將答案記號（A/B/C/D、a-d、1-4、①-④）轉為 0..3，無效則回傳 -1
   */
  function parseAnswerToken(token) {
    if (token === null || token === undefined) return -1;
    var clean = normalizeFullWidthAscii(String(token))
      .replace(/[()（）\[\]【】\s.、:：]/g, "")
      .toUpperCase();
    if (Object.prototype.hasOwnProperty.call(LETTER_TO_INDEX, clean)) {
      return LETTER_TO_INDEX[clean];
    }
    return -1;
  }

  /**
   * 清理文字前後空白與多餘換行
   */
  function cleanText(str) {
    return String(str || "")
      .replace(/\u3000/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\s*\n\s*/g, "\n")
      .trim();
  }

  /**
   * 若頁面有載入 window.CURRICULUM_DATA，依關鍵字自動比對最貼近的 unitId
   */
  function detectUnitId(text, filters) {
    var data = global.CURRICULUM_DATA;
    if (!data || !Array.isArray(data.units) || !data.units.length) {
      return "";
    }
    var opts = filters || {};
    var haystack = String(text || "").toLowerCase();
    var candidates = data.units.filter(function (u) {
      if (opts.stage && u.stage !== opts.stage) return false;
      if (opts.grade && Number(u.grade) !== Number(opts.grade)) return false;
      if (opts.semester && Number(u.semester) !== Number(opts.semester)) return false;
      if (opts.subject && u.subject !== opts.subject) return false;
      return true;
    });

    if (opts.examPeriod && candidates.length) {
      var periodMatched = candidates.filter(function (u) {
        return u.examPeriod === opts.examPeriod;
      });
      if (periodMatched.length) {
        candidates = periodMatched;
      }
    }

    if (!candidates.length && opts.stage && opts.subject) {
      candidates = data.units.filter(function (u) {
        return u.stage === opts.stage && u.subject === opts.subject;
      });
    }
    if (!candidates.length) return "";

    var bestUnit = candidates[0];
    var bestScore = -1;

    for (var i = 0; i < candidates.length; i++) {
      var unit = candidates[i];
      var score = 0;
      if (opts.examPeriod && unit.examPeriod === opts.examPeriod) {
        score += 3;
      }
      if (Array.isArray(unit.keywords)) {
        for (var k = 0; k < unit.keywords.length; k++) {
          var kw = String(unit.keywords[k] || "").trim().toLowerCase();
          if (kw.length >= 2 && haystack.indexOf(kw) !== -1) {
            score += 5 + Math.min(kw.length, 6);
          }
        }
      }
      var topicParts = String(unit.coreTopic || "")
        .split(/[、，,（()）/\s與及的]+/)
        .filter(function (p) {
          return p.length >= 2;
        });
      for (var t = 0; t < topicParts.length; t++) {
        if (haystack.indexOf(topicParts[t].toLowerCase()) !== -1) {
          score += 3;
        }
      }
      if (unit.publisherTitles) {
        var pubKeys = Object.keys(unit.publisherTitles);
        for (var p = 0; p < pubKeys.length; p++) {
          var titleStr = String(unit.publisherTitles[pubKeys[p]] || "");
          var titleTokens = titleStr.split(/[、，,（()）/\s：:・]+/);
          for (var tt = 0; tt < titleTokens.length; tt++) {
            var tok = titleTokens[tt].trim().toLowerCase();
            if (tok.length >= 2 && haystack.indexOf(tok) !== -1) {
              score += 2;
            }
          }
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestUnit = unit;
      }
    }

    return bestUnit ? bestUnit.id : "";
  }

  /**
   * 查詢單元主題名稱，作為預設 conceptTag
   */
  function getConceptTagForUnit(unitId, fallbackTag) {
    var data = global.CURRICULUM_DATA;
    if (unitId && data && Array.isArray(data.units)) {
      for (var i = 0; i < data.units.length; i++) {
        if (data.units[i].id === unitId) {
          var topic = String(data.units[i].coreTopic || "");
          return topic.length > 22 ? topic.slice(0, 22) + "…" : topic;
        }
      }
    }
    return fallbackTag || "匯入考題";
  }

  /**
   * 偵測文末統一解答區（例如「解答：1.B 2.A 3.C」、「1-5: BACDA」、「【解答與解析】」）
   * 回傳 { bodyText, answerMap, explanationMap }
   */
  function splitAnswerKeySection(rawText) {
    var lines = String(rawText || "").replace(/\r\n?/g, "\n").split("\n");
    var headerRegex =
      /^\s*(?:[【\[《（(─\-=★☆◆■●]*\s*)?(?:參考解答|標準答案|參考答案|解答與解析|答案與解析|解答區|答案區|解答|答案|正解|Answer\s*Key|Answers?)\s*(?:[】\]》）)─\-=]*)\s*[:：]?\s*(.*)$/i;

    var splitIdx = -1;
    for (var i = 0; i < lines.length; i++) {
      var normLine = normalizeFullWidthAscii(lines[i]);
      var m = normLine.match(headerRegex);
      if (!m) continue;

      var rest = (m[1] || "").trim();
      var followingLines = lines.slice(i + 1);
      var followingText = followingLines.join("\n");

      // 單題行內「答案：D」一律保留在該題區塊內解析（避免最後一題的答案被誤判為全卷解答區）
      var isSingleInlineAns = /^[（(\[【]?\s*[A-Da-d1-4①②③④]\s*[）)\]】]?$/.test(rest);
      if (isSingleInlineAns) {
        continue;
      }

      var normFollow = normalizeFullWidthAscii(followingText);
      var hasMoreQuestionsAfter = /(?:[（(]\s*A\s*[）)]|①|\bA\s*[.、)])/i.test(normFollow);
      if (hasMoreQuestionsAfter && !rest) {
        continue;
      }

      // 確認該行或後續行確實是「多題統一解答區」（如 1-5: BACDA、1.B 2.A、BACD 或獨立解答標題段）
      var restIsMultiKey =
        /\d+\s*[-~～]\s*\d+\s*[:：]/.test(rest) ||
        /(?:\d+\s*[.、:：\-)\]]\s*[（(\[【]?[A-Da-d1-4①②③④]|[（(]\d+[）)]\s*[A-Da-d1-4①②③④])/.test(rest) ||
        /^[A-Da-d①②③④1-4](?:[\s,，、]+[A-Da-d①②③④1-4])+$/.test(rest) ||
        /^[A-Da-d①②③④]{2,}$/.test(rest);

      var followIsKey =
        !rest &&
        !hasMoreQuestionsAfter &&
        (/\d+\s*[-~～]\s*\d+\s*[:：]/.test(normFollow) ||
          /(?:\d+\s*[.、:：\-)\]]\s*[（(\[【]?[A-Da-d1-4①②③④]|[（(]\d+[）)]\s*[A-Da-d1-4①②③④])/.test(normFollow) ||
          /^\s*[A-Da-d①②③④1-4](?:[\s,，、]*[A-Da-d①②③④1-4])+\s*$/m.test(normFollow));

      if (restIsMultiKey || followIsKey) {
        splitIdx = i;
        break;
      }
    }

    if (splitIdx === -1) {
      return {
        bodyText: lines.join("\n"),
        answerMap: {},
        explanationMap: {}
      };
    }

    var bodyText = lines.slice(0, splitIdx).join("\n");
    var keyLines = lines.slice(splitIdx);
    // 把第一行的標頭文字去掉，只保留冒號後的內容
    var firstNorm = normalizeFullWidthAscii(keyLines[0]);
    var hm = firstNorm.match(headerRegex);
    if (hm) {
      keyLines[0] = hm[1] || "";
    }

    var parsedKey = parseAnswerKeyBlock(keyLines.join("\n"));
    return {
      bodyText: bodyText,
      answerMap: parsedKey.answerMap,
      explanationMap: parsedKey.explanationMap
    };
  }

  /**
   * 解析文末統一解答區文字，支援：
   * - 1.B 2.A 3.C / 1.(B) 2.(A) / 1、② / (1)B / 第1題：C
   * - 1-5: BACDA / 1~5：B A C D A / 1-3: 2 3 1
   * - 1. (B) 解析：...
   * - 純序列 B, A, C 或 BAC
   */
  function parseAnswerKeyBlock(keyText) {
    var answerMap = {};
    var explanationMap = {};
    var normalized = normalizeFullWidthAscii(keyText || "");
    var lines = normalized.split("\n");

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;

      // 1) 檢查「單題編號 + 答案 + 解析」行，例如：1. (B) 解析：因為...
      var singleExpMatch = line.match(
        /^(?:第\s*)?[（(\[【]?(\d{1,3})[）)\]】]?\s*(?:題)?\s*[.、．:：\-]?\s*[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?\s*(?:解析|詳解|說明|解)\s*[:：]\s*(.+)$/
      );
      if (singleExpMatch) {
        var qNumExp = parseInt(singleExpMatch[1], 10);
        var idxExp = parseAnswerToken(singleExpMatch[2]);
        if (idxExp !== -1) {
          answerMap[qNumExp] = idxExp;
        }
        explanationMap[qNumExp] = cleanText(singleExpMatch[3]);
        continue;
      }

      // 2) 檢查區間格式：1-5: BACDA 或 1~5：B A C D A 或 1-3: 2 3 1
      var rangeRegex = /(\d{1,3})\s*[-~～]\s*(\d{1,3})\s*[:：]\s*([A-Da-d1-4①②③④\s,，、]+)/g;
      var matchedRange = false;
      var rm;
      while ((rm = rangeRegex.exec(line)) !== null) {
        matchedRange = true;
        var startNum = parseInt(rm[1], 10);
        var endNum = parseInt(rm[2], 10);
        var seqStr = rm[3].replace(/[\s,，、]+/g, "");
        for (var s = 0; s < seqStr.length; s++) {
          var qn = startNum + s;
          if (endNum >= startNum && qn > endNum) break;
          var idx = parseAnswerToken(seqStr.charAt(s));
          if (idx !== -1) {
            answerMap[qn] = idx;
          }
        }
      }
      if (matchedRange) continue;

      // 3) 檢查編號配對：1.B 2.A 3.(C) 4、② (5)D 第6題：A
      var pairRegex =
        /(?:第\s*(\d{1,3})\s*題\s*[:：.、]?|[（(\[【](\d{1,3})[）)\]】]\s*[:：.、]?|(\d{1,3})\s*[.、．:：\-)])\s*[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?(?=\s|$|[,，;；、])/g;
      var matchedPair = false;
      var pm;
      while ((pm = pairRegex.exec(line)) !== null) {
        matchedPair = true;
        var qNum = parseInt(pm[1] || pm[2] || pm[3], 10);
        var ansIdx = parseAnswerToken(pm[4]);
        if (ansIdx !== -1) {
          answerMap[qNum] = ansIdx;
        }
      }
      if (matchedPair) continue;

      // 4) 純序列 fallback（如 B, A, C 或 BACD），只在尚未有對映時依序填入
      var pureClean = line.replace(/[\s,，、;；]+/g, "");
      if (/^[A-Da-d1-4①②③④]+$/.test(pureClean) && Object.keys(answerMap).length === 0) {
        for (var k = 0; k < pureClean.length; k++) {
          var pIdx = parseAnswerToken(pureClean.charAt(k));
          if (pIdx !== -1) {
            answerMap[k + 1] = pIdx;
          }
        }
      }
    }

    return {
      answerMap: answerMap,
      explanationMap: explanationMap
    };
  }

  /**
   * 判斷單行是否為新題目起點，回傳 { num, style, inlineAnswer, rest } 或 null
   */
  function matchQuestionStart(line, activeStyle, currentHasOptions) {
    var norm = normalizeFullWidthAscii(line).trim();
    if (!norm) return null;

    var inlineAnswer = -1;
    var work = norm;

    // 情境 A：行首帶有括號答案或作答空格 + 題號，例如 "(B) 1. ..."、"【B】1、..."、"( ) 1. ..."
    var leadingAnsMatch = work.match(
      /^[（(\[【]\s*([A-Da-d①②③④1-4]?)\s*[）)\]】]\s*(?=(?:第\s*\d{1,3}\s*題|\d{1,3}\s*[.、．)）:：]|[（(\[【]\d{1,3}[）)\]】]))/
    );
    if (leadingAnsMatch) {
      if (leadingAnsMatch[1]) {
        inlineAnswer = parseAnswerToken(leadingAnsMatch[1]);
      }
      work = work.slice(leadingAnsMatch[0].length).trim();
    }

    // 題號樣式 1：第1題 / 第 1 題：
    var m1 = work.match(/^第\s*(\d{1,3})\s*題\s*[:：.、]?\s*(.*)$/);
    if (m1) {
      return {
        num: parseInt(m1[1], 10),
        style: "zh",
        inlineAnswer: inlineAnswer,
        rest: m1[2] || ""
      };
    }

    // 題號樣式 2：1. / 1、 / 1) / 1． / 1： （注意排除 1.5 小數與 1:2 比例）
    var m2 = work.match(/^(\d{1,3})\s*([.、．)）:：])\s*(.*)$/);
    if (m2) {
      var sep = m2[2];
      var rest2 = m2[3] || "";
      // 若分隔符是 "." 或 ":" 且緊接數字且無空白（如 1.5、3:4），不視為題號
      if ((sep === "." || sep === ":") && /^\d/.test(work.slice(m2[1].length + 1))) {
        return null;
      }
      return {
        num: parseInt(m2[1], 10),
        style: "dot",
        inlineAnswer: inlineAnswer,
        rest: rest2
      };
    }

    // 題號樣式 3：(1) / （1） / [1] / 【1】
    var m3 = work.match(/^([（(\[【])\s*(\d{1,3})\s*[）)\]】]\s*(.+)$/);
    if (m3) {
      var num3 = parseInt(m3[2], 10);
      // 若目前正在用 1. / 第1題 格式解析某題，且該題尚未有 A-D 選項，則 (1)~(4) 可能是該題的選項，不切斷新題！
      if (
        activeStyle &&
        activeStyle !== "paren" &&
        !currentHasOptions &&
        num3 >= 1 &&
        num3 <= 4 &&
        inlineAnswer === -1
      ) {
        return null;
      }
      return {
        num: num3,
        style: "paren",
        inlineAnswer: inlineAnswer,
        rest: m3[3] || ""
      };
    }

    return null;
  }

  /**
   * 嘗試從題目區塊文字中切出「題幹」與「4 個選項（不含前綴）」
   * 支援 (A)(B)(C)(D)、（A）（B）（C）（D）、[A]-[D]、【A】-【D】、①②③④、A. B. C. D.、A、B、C、D、(1)(2)(3)(4)
   */
  function extractStemAndOptions(blockText) {
    var text = String(blockText || "").trim();
    var norm = normalizeFullWidthAscii(text);

    var strategies = [
      {
        name: "paren-alpha",
        // 匹配 (A)...(B)...(C)...(D)... 或 （A）... 或 [A]... 或 【A】...
        markers: [
          /(?:^|[\s\n])[（(\[【]\s*A\s*[）)\]】]\s*/i,
          /(?:^|[\s\n]|[^\w])[（(\[【]\s*B\s*[）)\]】]\s*/i,
          /(?:^|[\s\n]|[^\w])[（(\[【]\s*C\s*[）)\]】]\s*/i,
          /(?:^|[\s\n]|[^\w])[（(\[【]\s*D\s*[）)\]】]\s*/i
        ]
      },
      {
        name: "circled-num",
        markers: [/(?:^|[\s\n]|[^\w])①\s*/, /(?:^|[\s\n]|[^\w])②\s*/, /(?:^|[\s\n]|[^\w])③\s*/, /(?:^|[\s\n]|[^\w])④\s*/]
      },
      {
        name: "dot-alpha",
        // 匹配 A. / A、 / A) / A． 要求 A-D 為大寫且前為行首或空白
        markers: [
          /(?:^|[\s\n])A\s*[.、．)）]\s*/,
          /(?:^|[\s\n])B\s*[.、．)）]\s*/,
          /(?:^|[\s\n])C\s*[.、．)）]\s*/,
          /(?:^|[\s\n])D\s*[.、．)）]\s*/
        ]
      },
      {
        name: "paren-num",
        markers: [
          /(?:^|[\s\n])[（(]\s*1\s*[）)]\s*/,
          /(?:^|[\s\n]|[^\w])[（(]\s*2\s*[）)]\s*/,
          /(?:^|[\s\n]|[^\w])[（(]\s*3\s*[）)]\s*/,
          /(?:^|[\s\n]|[^\w])[（(]\s*4\s*[）)]\s*/
        ]
      }
    ];

    for (var s = 0; s < strategies.length; s++) {
      var markers = strategies[s].markers;
      var spans = [];
      var cursor = 0;
      var ok = true;

      for (var m = 0; m < markers.length; m++) {
        var slice = norm.slice(cursor);
        var match = markers[m].exec(slice);
        if (!match) {
          ok = false;
          break;
        }
        var absStart = cursor + match.index;
        var absEnd = absStart + match[0].length;
        // 避免抓到緊貼前文的一個換行或空白當作標記起點（對題幹切分更乾淨）
        var leadingWs = match[0].match(/^[\s\n]+/);
        var cleanStart = absStart + (leadingWs ? leadingWs[0].length : 0);
        spans.push({ start: cleanStart, end: absEnd });
        cursor = absEnd;
      }

      if (ok && spans.length === 4) {
        var stem = text.slice(0, spans[0].start).trim();
        var options = [
          cleanText(text.slice(spans[0].end, spans[1].start)),
          cleanText(text.slice(spans[1].end, spans[2].start)),
          cleanText(text.slice(spans[2].end, spans[3].start)),
          cleanText(text.slice(spans[3].end))
        ];
        return {
          stem: stem,
          options: options,
          matched: true
        };
      }
    }

    return {
      stem: text,
      options: [],
      matched: false
    };
  }

  /**
   * 清理題目區塊內的行內答案、解析與陷阱提醒
   */
  function parseQuestionBlock(block) {
    var lines = block.lines.slice();
    var answerIndex = block.inlineAnswer;
    var explanationLines = [];
    var trapLines = [];
    var contentLines = [];
    var mode = "content"; // "content" | "explanation" | "trap"

    for (var i = 0; i < lines.length; i++) {
      var rawLine = lines[i];
      var normLine = normalizeFullWidthAscii(rawLine).trim();

      // 偵測行內「答案：X」（允許同行接著「解析：...」）
      var ansLineMatch = normLine.match(
        /^(?:【|\[)?\s*(?:標準答案|參考答案|答案|解答|正解|答|Ans(?:wer)?)\s*(?:】|\])?\s*[:：]\s*[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?\s*(.*)$/i
      );
      if (ansLineMatch) {
        var parsedIdx = parseAnswerToken(ansLineMatch[1]);
        if (parsedIdx !== -1) {
          answerIndex = parsedIdx;
        }
        var tail = (ansLineMatch[2] || "").trim();
        if (tail) {
          var tailExp = tail.match(/^(?:【|\[)?\s*(?:解析|詳解|說明|解)\s*(?:】|\])?\s*[:：]\s*(.+)$/);
          if (tailExp) {
            explanationLines.push(tailExp[1].trim());
            mode = "explanation";
          }
        }
        continue;
      }

      // 偵測「解析：...」
      var expMatch = normLine.match(/^(?:【|\[)?\s*(?:解析|詳解|說明|解題步驟|解)\s*(?:】|\])?\s*[:：]\s*(.*)$/);
      if (expMatch) {
        mode = "explanation";
        if (expMatch[1].trim()) {
          explanationLines.push(expMatch[1].trim());
        }
        continue;
      }

      // 偵測「易錯提醒：...」或「陷阱：...」
      var trapMatch = normLine.match(/^(?:【|\[)?\s*(?:易錯提醒|段考陷阱|陷阱提醒|陷阱|提醒)\s*(?:】|\])?\s*[:：]\s*(.*)$/);
      if (trapMatch) {
        mode = "trap";
        if (trapMatch[1].trim()) {
          trapLines.push(trapMatch[1].trim());
        }
        continue;
      }

      if (mode === "explanation") {
        if (rawLine.trim()) explanationLines.push(rawLine.trim());
      } else if (mode === "trap") {
        if (rawLine.trim()) trapLines.push(rawLine.trim());
      } else {
        contentLines.push(rawLine);
      }
    }

    var body = contentLines.join("\n").trim();

    // 檢查題幹開頭是否還有行內答案標記（例如 "1. (B) 下列何者..." 或 "1. 【B】下列何者..."）
    var stemLeadAns = normalizeFullWidthAscii(body).match(
      /^[（(\[【]\s*([A-Da-d①②③④])\s*[）)\]】]\s*/
    );
    if (stemLeadAns) {
      if (answerIndex === -1) {
        answerIndex = parseAnswerToken(stemLeadAns[1]);
      }
      body = body.slice(stemLeadAns[0].length).trim();
    } else {
      // 移除開頭空白作答格 "( )" 或 "（ ）"
      body = body.replace(/^[（(]\s*[）)]\s*/, "");
    }

    var extracted = extractStemAndOptions(body);
    var stem = extracted.stem;
    var options = extracted.options;

    // 檢查題幹尾端是否夾帶行內答案（如 "【答案：B】" 或 "（B）"）
    var stemEndAns = normalizeFullWidthAscii(stem).match(
      /\s*(?:[【\[]\s*(?:答案|答|正解)?\s*[:：]?\s*([A-Da-d①②③④])\s*[】\]]|[（(]\s*([A-Da-d])\s*[）)])\s*$/
    );
    if (stemEndAns) {
      var foundEnd = parseAnswerToken(stemEndAns[1] || stemEndAns[2]);
      if (foundEnd !== -1 && answerIndex === -1) {
        answerIndex = foundEnd;
      }
      stem = stem.slice(0, stem.length - stemEndAns[0].length).trim();
    }

    // 檢查最後一個選項尾端是否同行附帶了「答案：X」或「解析：...」
    if (options.length === 4) {
      var lastOpt = options[3];
      var inlineOptMeta = normalizeFullWidthAscii(lastOpt).match(
        /\s+(?:【|\[)?(?:答案|答|解答|正解)\s*[:：]\s*[（(\[【]?([A-Da-d1-4①②③④])[）)\]】]?(?:】|\])?(?:\s*(?:解析|詳解|說明)\s*[:：]\s*(.+))?$/
      );
      if (inlineOptMeta) {
        if (answerIndex === -1) {
          answerIndex = parseAnswerToken(inlineOptMeta[1]);
        }
        if (inlineOptMeta[2] && !explanationLines.length) {
          explanationLines.push(cleanText(inlineOptMeta[2]));
        }
        options[3] = cleanText(lastOpt.slice(0, lastOpt.length - inlineOptMeta[0].length));
      }
    }

    return {
      num: block.num,
      stem: cleanText(stem),
      options: options,
      matchedOptions: extracted.matched,
      answerIndex: answerIndex,
      explanation: cleanText(explanationLines.join(" ")),
      trapTip: cleanText(trapLines.join(" "))
    };
  }

  /**
   * 主解析函式：將考卷純文字轉成系統標準題目陣列
   * @param {string} rawText 考卷純文字
   * @param {object} defaults { stage, grade, semester, examPeriod, subject, unitId, publisher, sourceLabel }
   * @returns {{ questions: Array, warnings: Array, stats: { parsedCount: number, withAnswerCount: number } }}
   */
  function parseRawText(rawText, defaults) {
    var defs = defaults || {};
    var warnings = [];

    if (!rawText || !String(rawText).trim()) {
      return {
        questions: [],
        warnings: ["請先貼上考卷文字內容再進行解析。"],
        stats: { parsedCount: 0, withAnswerCount: 0 }
      };
    }

    var stage = defs.stage || "jh";
    var grade = Number(defs.grade) || (stage === "es" ? 5 : 7);
    var semester = Number(defs.semester) === 2 ? 2 : 1;
    var examPeriod = defs.examPeriod || "exam2";
    var subject = defs.subject || "math";
    var publisher = defs.publisher || (stage === "es" ? "hanlin" : "nani");
    var sourceLabel = defs.sourceLabel || "自訂匯入考卷";
    var sourceUrl = defs.sourceUrl || "";

    // 步驟 1：分離文末統一解答區
    var splitResult = splitAnswerKeySection(rawText);
    var bodyLines = splitResult.bodyText.split("\n");
    var answerMap = splitResult.answerMap;
    var explanationMap = splitResult.explanationMap;

    // 步驟 2：依題號切分每題區塊
    var rawBlocks = [];
    var currentBlock = null;
    var activeStyle = null;

    for (var i = 0; i < bodyLines.length; i++) {
      var line = bodyLines[i];
      var currentHasOptions = false;
      if (currentBlock) {
        var joinedSoFar = normalizeFullWidthAscii(currentBlock.lines.join("\n"));
        currentHasOptions = /(?:[（(\[【]\s*[A-D]\s*[）)\]】]|①|[A-D]\s*[.、．)）])/.test(joinedSoFar);
      }

      var qStart = matchQuestionStart(line, activeStyle, currentHasOptions);
      if (qStart) {
        if (!activeStyle) activeStyle = qStart.style;
        if (currentBlock) {
          rawBlocks.push(currentBlock);
        }
        currentBlock = {
          num: qStart.num,
          inlineAnswer: qStart.inlineAnswer,
          lines: qStart.rest ? [qStart.rest] : []
        };
      } else if (currentBlock) {
        currentBlock.lines.push(line);
      }
    }
    if (currentBlock) {
      rawBlocks.push(currentBlock);
    }

    if (!rawBlocks.length) {
      warnings.push("未偵測到標準題號格式（支援 1.、1、、(1)、第1題），請檢查考卷排版。");
      return {
        questions: [],
        warnings: warnings,
        stats: { parsedCount: 0, withAnswerCount: 0 }
      };
    }

    // 步驟 3：逐題解析題幹、4選項、答案與解析
    var questions = [];
    var withAnswerCount = 0;
    var timestamp = Date.now();

    for (var b = 0; b < rawBlocks.length; b++) {
      var parsed = parseQuestionBlock(rawBlocks[b]);

      // 合併文末統一解答區答案與解析
      if (parsed.answerIndex === -1 && Object.prototype.hasOwnProperty.call(answerMap, parsed.num)) {
        parsed.answerIndex = answerMap[parsed.num];
      }
      // 若題號不是從 1 連續編排，也嘗試用順序索引 (b+1) 補對映
      if (parsed.answerIndex === -1 && Object.prototype.hasOwnProperty.call(answerMap, b + 1) && rawBlocks[b].num !== b + 1) {
        parsed.answerIndex = answerMap[b + 1];
      }
      if (!parsed.explanation && Object.prototype.hasOwnProperty.call(explanationMap, parsed.num)) {
        parsed.explanation = explanationMap[parsed.num];
      }

      if (!parsed.matchedOptions || parsed.options.length !== 4) {
        warnings.push(
          "第 " + parsed.num + " 題未完整偵測到 4 個選項（支援 (A)-(D)、A.-D.、①-④），已略過此題。"
        );
        continue;
      }

      if (!parsed.stem) {
        warnings.push("第 " + parsed.num + " 題題幹為空，已略過此題。");
        continue;
      }

      var hasEmptyOption = false;
      for (var o = 0; o < 4; o++) {
        if (!parsed.options[o]) {
          hasEmptyOption = true;
          break;
        }
      }
      if (hasEmptyOption) {
        warnings.push("第 " + parsed.num + " 題含有空白選項，已略過此題。");
        continue;
      }

      var hasAnswer = parsed.answerIndex >= 0 && parsed.answerIndex <= 3;
      if (hasAnswer) {
        withAnswerCount += 1;
      } else {
        warnings.push(
          "第 " + parsed.num + " 題未偵測到標準答案，已暫設為選項 A（建議於考卷附上「解答：1.B 2.A ...」或行內「答案：B」）。"
        );
      }

      var finalAnswerIndex = hasAnswer ? parsed.answerIndex : 0;
      var combinedForMatch = parsed.stem + " " + parsed.options.join(" ") + " " + parsed.explanation;
      var resolvedUnitId =
        defs.unitId ||
        detectUnitId(combinedForMatch, {
          stage: stage,
          grade: grade,
          semester: semester,
          examPeriod: examPeriod,
          subject: subject
        }) ||
        (stage + "-" + grade + "-" + semester + "-" + subject + "-custom");

      var conceptTag = defs.conceptTag || getConceptTagForUnit(resolvedUnitId, "匯入段考題");
      var explanationText =
        parsed.explanation ||
        (hasAnswer
          ? "正確答案為 (" + INDEX_TO_LETTER[finalAnswerIndex] + ") " + parsed.options[finalAnswerIndex] + "。"
          : "本題匯入時未附標準答案，請核對原考卷解答並可於錯題筆記補充解題心得。");

      var qObj = {
        id: "custom-" + timestamp + "-" + (questions.length + 1),
        stage: stage,
        grade: grade,
        semester: semester,
        examPeriod: examPeriod,
        subject: subject,
        unitId: resolvedUnitId,
        publisher: publisher,
        conceptTag: conceptTag,
        difficulty: Number(defs.difficulty) || 2,
        sourceLabel: sourceLabel,
        sourceUrl: sourceUrl,
        stem: parsed.stem,
        options: parsed.options,
        answerIndex: finalAnswerIndex,
        explanation: explanationText,
        trapTip: parsed.trapTip || ""
      };

      if (!hasAnswer) {
        qObj.answerMissing = true;
      }

      questions.push(qObj);
    }

    return {
      questions: questions,
      warnings: warnings,
      stats: {
        parsedCount: questions.length,
        withAnswerCount: withAnswerCount
      }
    };
  }

  /**
   * 取得示範考卷純文字（貼近左營國中或勝利國小二段考題格式，含 3 題與解答解析）
   * @param {string} stage "jh" | "es"
   */
  function getSampleText(stage) {
    if (stage === "es") {
      return [
        "【高雄市左營區勝利國小 五年級上學期 期末定期評量（數學・翰林版）示範考卷】",
        "",
        "1、計算 3/4 + 5/6 的結果是多少？（請以最簡分數表示）",
        "① 8/10  ② 1 又 5/12  ③ 1 又 7/12  ④ 1 又 11/12",
        "解析：異分母分數相加要先通分，4 與 6 的最小公倍數是 12，3/4 + 5/6 = 9/12 + 10/12 = 19/12 = 1 又 7/12。",
        "",
        "2、勝利國小生態池旁有一塊梯形花圃，上底長 6 公尺、下底長 10 公尺、高 5 公尺，這塊梯形花圃的面積是多少平方公尺？",
        "① 30 平方公尺",
        "② 40 平方公尺",
        "③ 60 平方公尺",
        "④ 80 平方公尺",
        "解析：梯形面積 = (上底 + 下底) × 高 ÷ 2 = (6 + 10) × 5 ÷ 2 = 40 平方公尺。",
        "易錯提醒：計算三角形與梯形面積時，最後一步務必記得除以 2！",
        "",
        "3、利用乘法分配律計算 25 × 38 + 25 × 62，結果是多少？",
        "① 2500  ② 2400  ③ 2600  ④ 250",
        "解析：提出共同因數 25，原式 = 25 × (38 + 62) = 25 × 100 = 2500。",
        "",
        "解答：1.③ 2.② 3.①"
      ].join("\n");
    }

    return [
      "【高雄市立左營國中 七年級上學期 第二次段考（數學・南一版）示範考卷】",
      "",
      "1. 已知甲數 = 2³ × 3² × 5，乙數 = 2² × 3³ × 7，則甲數與乙數的最大公因數為何？",
      "(A) 2 × 3  (B) 2² × 3²  (C) 2³ × 3³  (D) 2³ × 3³ × 5 × 7",
      "解析：最大公因數取共同質因數的最小次方：2 取 2 次方、3 取 2 次方，5 與 7 非共同質因數不取，故為 2² × 3² = 36。",
      "易錯提醒：別把最大公因數（取小次方）和最小公倍數（取大次方且全取）搞混！",
      "",
      "2. 計算 (-3/4) - (-5/6) + (-1/12) 的值為何？",
      "(A) 0",
      "(B) 1/6",
      "(C) -1/6",
      "(D) -11/12",
      "解析：負分數加減先去括號得 -3/4 + 5/6 - 1/12，通分母為 12 得 -9/12 + 10/12 - 1/12 = 0/12 = 0。",
      "",
      "3. 左營國中園遊會準備了 48 顆蘋果與 72 顆橘子，要平分裝成若干個禮盒，使每盒的蘋果數相同、橘子數也相同且剛好分完，請問最多可裝成幾個禮盒？",
      "A. 12 個  B. 18 個  C. 24 個  D. 36 個",
      "解析：平分裝盒求最多盒數為最大公因數應用題。(48, 72) = 2³ × 3 = 24，最多可裝 24 盒。",
      "",
      "解答：1.B 2.A 3.C"
    ].join("\n");
  }

  var ExamImporter = {
    parseRawText: parseRawText,
    getSampleText: getSampleText,
    detectUnitId: detectUnitId,
    formatAnswerLetter: function (index) {
      return INDEX_TO_LETTER[index] || "";
    }
  };

  global.ExamImporter = ExamImporter;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = ExamImporter;
  }
})(typeof window !== "undefined" ? window : globalThis);
