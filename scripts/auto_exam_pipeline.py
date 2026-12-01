#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
台灣國中小段考階段自動偵測與公開/本機考卷解析管線
唯一負責檔案：scripts/auto_exam_pipeline.py

功能：
1. --detect                依系統日期（或 --date YYYY-MM-DD）偵測目前台灣國中小學期與段考階段，輸出 JSON 與建議抓取目標
2. --parse-dir [dir]       批次解析目錄下（預設 raw_exams/）的 .txt / .md / .pdf 考卷，比對 data/curriculum.js 並合併寫入 data/exam_bank_custom.js
3. --parse-file <path>     解析單一考卷檔案並合併寫入 data/exam_bank_custom.js
4. --fetch-url <url>       抓取公開免登入純文字 / HTML / PDF 考卷（不繞過登入或 CAPTCHA），解析並合併寫入 data/exam_bank_custom.js
5. --self-test             執行內建多組台灣真實段考格式單元測試，驗證解析正確率 100%

Windows UTF-8 安全規範：所有檔案讀寫、subprocess 與標準輸出皆強制 UTF-8。
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import html
from html.parser import HTMLParser
import io
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from typing import Any, Dict, List, Optional, Tuple
import urllib.error
import urllib.parse
import urllib.request

# 強制 Windows 終端機 stdout/stderr 使用 UTF-8，避免 cp950 編碼錯誤
if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
if hasattr(sys.stderr, "reconfigure"):
    try:
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

PROJECT_ROOT = Path(__file__).resolve().parent.parent
CURRICULUM_JS_PATH = PROJECT_ROOT / "data" / "curriculum.js"
CUSTOM_BANK_JS_PATH = PROJECT_ROOT / "data" / "exam_bank_custom.js"

LETTER_TO_INDEX: Dict[str, int] = {
    "A": 0,
    "B": 1,
    "C": 2,
    "D": 3,
    "1": 0,
    "2": 1,
    "3": 2,
    "4": 3,
    "①": 0,
    "②": 1,
    "③": 2,
    "④": 3,
}
INDEX_TO_LETTER = ["A", "B", "C", "D"]

PUBLISHER_NAMES: Dict[str, str] = {
    "kangxuan": "康軒版",
    "hanlin": "翰林版",
    "nani": "南一版",
    "hess": "何嘉仁版",
    "joy": "佳音版",
    "caves": "敦煌/朗文版",
    "other": "跨版通用",
}

SUBJECT_NAMES: Dict[str, Dict[str, str]] = {
    "jh": {
        "chinese": "國文",
        "english": "英語",
        "math": "數學",
        "science": "自然科學（生物）",
        "social": "社會（歷史/地理/公民）",
    },
    "es": {
        "chinese": "國語",
        "math": "數學",
        "english": "英語",
        "science": "自然科學",
        "social": "社會",
        "life": "生活課程",
    },
}

DEFAULT_SCHOOL_PROFILES: Dict[str, Dict[str, Any]] = {
    "jh": {
        "profileId": "sister-jh",
        "schoolName": "高雄市立左營國中",
        "county": "高雄市",
        "district": "左營區",
        "stage": "jh",
        "stageName": "國中",
        "grade": 7,
        "gradeLabel": "國一（七年級）",
        "editions": {
            "chinese": "hanlin",
            "english": "hanlin",
            "math": "nani",
            "science": "nani",
            "social": "kangxuan",
        },
    },
    "es": {
        "profileId": "sister-es",
        "schoolName": "高雄市左營區勝利國小",
        "county": "高雄市",
        "district": "左營區",
        "stage": "es",
        "stageName": "國小",
        "grade": 5,
        "gradeLabel": "小五（五年級）",
        "editions": {
            "chinese": "kangxuan",
            "math": "hanlin",
            "english": "hanlin",
            "science": "kangxuan",
            "social": "hanlin",
        },
    },
}


# =============================================================================
# 一、日期與台灣國中小段考階段自動偵測
# =============================================================================


def parse_date_arg(date_str: Optional[str]) -> datetime.date:
    if not date_str:
        return datetime.date.today()
    return datetime.date.fromisoformat(date_str.strip())


def detect_exam_period(stage: str, target_date: Optional[datetime.date] = None) -> Dict[str, Any]:
    """
    依日期自動判定台灣國中小目前學年度、學期與段考階段：
    - 上學期（9/1–1/31）：
      - 國中：exam1 (9/1–10/20)、exam2 (10/21–12/10)、exam3 (12/11–1/31)
      - 國小：exam1 (9/1–11/10)、exam2 (11/11–1/31)
    - 下學期（2/1–8/31）：
      - 國中：exam1 (2/1–4/5)、exam2 (4/6–5/25)、exam3 (5/26–8/31)
      - 國小：exam1 (2/1–4/30)、exam2 (5/1–8/31)
    """
    d = target_date or datetime.date.today()
    month, day = d.month, d.day
    md = (month, day)

    if month >= 9 or month == 1:
        semester = 1
        semester_label = "上學期"
        semester_short = "上"
        academic_year = (d.year - 1911) if month >= 9 else (d.year - 1912)
        if stage == "jh":
            if (9, 1) <= md <= (10, 20):
                exam_period, period_label = "exam1", "第一次段考"
            elif (10, 21) <= md <= (12, 10):
                exam_period, period_label = "exam2", "第二次段考"
            else:
                exam_period, period_label = "exam3", "第三次段考／期末考"
        else:
            if (9, 1) <= md <= (11, 10):
                exam_period, period_label = "exam1", "期中評量"
            else:
                exam_period, period_label = "exam2", "期末評量"
    else:
        semester = 2
        semester_label = "下學期"
        semester_short = "下"
        academic_year = d.year - 1912
        if stage == "jh":
            if (2, 1) <= md <= (4, 5):
                exam_period, period_label = "exam1", "第一次段考"
            elif (4, 6) <= md <= (5, 25):
                exam_period, period_label = "exam2", "第二次段考"
            else:
                exam_period, period_label = "exam3", "第三次段考／期末考"
        else:
            if (2, 1) <= md <= (4, 30):
                exam_period, period_label = "exam1", "期中評量"
            else:
                exam_period, period_label = "exam2", "期末評量"

    return {
        "stage": stage,
        "academicYear": academic_year,
        "semester": semester,
        "semesterLabel": semester_label,
        "examPeriod": exam_period,
        "periodLabel": period_label,
        "badgeText": f"{academic_year}{semester_short} {period_label}階段",
        "dateLabel": d.isoformat(),
        "isAutoMatched": True,
    }


# =============================================================================
# 二、讀取 data/curriculum.js 並依關鍵字自動比對 unitId
# =============================================================================


def load_curriculum_units(curriculum_path: Path = CURRICULUM_JS_PATH) -> List[Dict[str, Any]]:
    """
    載入 data/curriculum.js 的 units 清單。
    優先透過 Node 精準執行（含 u(...) 輔助函式建構的單元），若環境無 Node 則降級使用純 Python 解析。
    """
    if not curriculum_path.exists():
        return []

    node_bin = shutil.which("node")
    if node_bin:
        js_snippet = (
            "const fs = require('fs');"
            "const vm = require('vm');"
            "const code = fs.readFileSync(process.argv[1], 'utf8');"
            "const ctx = { window: {}, globalThis: {} };"
            "ctx.window = ctx; ctx.globalThis = ctx;"
            "vm.runInNewContext(code, ctx);"
            "const units = (ctx.CURRICULUM_DATA && ctx.CURRICULUM_DATA.units) || [];"
            "process.stdout.write(JSON.stringify(units));"
        )
        try:
            proc = subprocess.run(
                [node_bin, "-e", js_snippet, str(curriculum_path)],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=15,
                check=False,
            )
            if proc.returncode == 0 and proc.stdout.strip():
                parsed = json.loads(proc.stdout)
                if isinstance(parsed, list) and parsed:
                    return parsed
        except Exception:
            pass

    return _fallback_parse_curriculum_js(curriculum_path)


def _fallback_parse_curriculum_js(curriculum_path: Path) -> List[Dict[str, Any]]:
    """純 Python 降級解析 data/curriculum.js 中的物件字面值單元。"""
    text = curriculum_path.read_text(encoding="utf-8", errors="replace")
    units: List[Dict[str, Any]] = []
    block_pattern = re.compile(
        r'id\s*:\s*"([^"]+)"[\s\S]*?'
        r'stage\s*:\s*"(jh|es)"[\s\S]*?'
        r'grade\s*:\s*(\d+)[\s\S]*?'
        r'semester\s*:\s*(\d+)[\s\S]*?'
        r'subject\s*:\s*"([^"]+)"[\s\S]*?'
        r'examPeriod\s*:\s*"(exam[123])"[\s\S]*?'
        r'coreTopic\s*:\s*"([^"]*)"[\s\S]*?'
        r'keywords\s*:\s*\[([^\]]*)\]',
        re.MULTILINE,
    )
    for m in block_pattern.finditer(text):
        kws = re.findall(r'"([^"]+)"', m.group(8))
        units.append(
            {
                "id": m.group(1),
                "stage": m.group(2),
                "grade": int(m.group(3)),
                "semester": int(m.group(4)),
                "subject": m.group(5),
                "examPeriod": m.group(6),
                "coreTopic": m.group(7),
                "keywords": kws,
                "publisherTitles": {},
            }
        )
    return units


def match_best_unit(
    text: str,
    units: List[Dict[str, Any]],
    stage: Optional[str] = None,
    grade: Optional[int] = None,
    semester: Optional[int] = None,
    exam_period: Optional[str] = None,
    subject: Optional[str] = None,
) -> Optional[Dict[str, Any]]:
    """依題幹、選項、解析與課綱關鍵字分數比對最適合的單元物件。"""
    if not units:
        return None

    candidates = [
        u
        for u in units
        if (not stage or u.get("stage") == stage)
        and (grade is None or int(u.get("grade", 0)) == int(grade))
        and (semester is None or int(u.get("semester", 0)) == int(semester))
        and (not subject or u.get("subject") == subject)
    ]

    if exam_period and candidates:
        period_matched = [u for u in candidates if u.get("examPeriod") == exam_period]
        if period_matched:
            candidates = period_matched

    if not candidates and stage and subject:
        candidates = [u for u in units if u.get("stage") == stage and u.get("subject") == subject]
    if not candidates and stage:
        candidates = [u for u in units if u.get("stage") == stage]
    if not candidates:
        candidates = units

    haystack = text.lower()
    best_unit = candidates[0]
    best_score = -1

    for u in candidates:
        score = 0
        if exam_period and u.get("examPeriod") == exam_period:
            score += 3
        for kw in u.get("keywords") or []:
            kw_clean = str(kw).strip().lower()
            if len(kw_clean) >= 2 and kw_clean in haystack:
                score += 6 + min(len(kw_clean), 6)

        topic = str(u.get("coreTopic") or "")
        for token in re.split(r"[、，,（()）/\s與及的：:・]+", topic):
            tok = token.strip().lower()
            if len(tok) >= 2 and tok in haystack:
                score += 3

        pub_titles = u.get("publisherTitles") or {}
        if isinstance(pub_titles, dict):
            for p_title in pub_titles.values():
                for token in re.split(r"[、，,（()）/\s與及的：:・]+", str(p_title)):
                    tok = token.strip().lower()
                    if len(tok) >= 2 and tok in haystack:
                        score += 2

        if score > best_score:
            best_score = score
            best_unit = u

    return best_unit


def build_detect_report(target_date: datetime.date, units: List[Dict[str, Any]]) -> Dict[str, Any]:
    """建構 --detect 輸出的完整 JSON 報表（含左營國中、勝利國小各科建議抓取目標）。"""
    profiles_out: Dict[str, Any] = {}

    for stage_key, profile in DEFAULT_SCHOOL_PROFILES.items():
        det = detect_exam_period(stage_key, target_date)
        grade = profile["grade"]
        semester = det["semester"]
        exam_period = det["examPeriod"]
        editions = profile["editions"]

        targets: List[Dict[str, Any]] = []
        for subj_id, pub_id in editions.items():
            matched_units = [
                {
                    "unitId": u["id"],
                    "coreTopic": u.get("coreTopic", ""),
                    "publisherTitle": (u.get("publisherTitles") or {}).get(pub_id, u.get("coreTopic", "")),
                }
                for u in units
                if u.get("stage") == stage_key
                and int(u.get("grade", 0)) == grade
                and int(u.get("semester", 0)) == semester
                and u.get("examPeriod") == exam_period
                and u.get("subject") == subj_id
            ]
            subj_name = SUBJECT_NAMES.get(stage_key, {}).get(subj_id, subj_id)
            pub_name = PUBLISHER_NAMES.get(pub_id, pub_id)
            search_kw = (
                f"{profile['schoolName']} {det['academicYear']}{det['semesterLabel'][0]} "
                f"{profile['gradeLabel']} {det['periodLabel']} {subj_name} {pub_name} 段考 試卷"
            )
            targets.append(
                {
                    "subject": subj_id,
                    "subjectName": subj_name,
                    "publisher": pub_id,
                    "publisherName": pub_name,
                    "unitCount": len(matched_units),
                    "units": matched_units,
                    "recommendedPublicPortals": [
                        {
                            "name": "Tcool 中小學題庫網（免登入瀏覽與下載公開段考卷）",
                            "url": "https://www.tcool.cc/",
                        },
                        {
                            "name": "學習方舟 StudyArk（全國中小學歷屆段考題庫備份站）",
                            "url": "https://www.studyark.org/",
                        },
                        {
                            "name": "Google 公開段考試卷搜尋關鍵字",
                            "query": search_kw,
                        },
                    ],
                }
            )

        profiles_out[stage_key] = {
            **profile,
            "detection": det,
            "recommendedTargets": targets,
        }

    return {
        "detectedAt": target_date.isoformat(),
        "customBankPath": str(CUSTOM_BANK_JS_PATH.relative_to(PROJECT_ROOT)).replace("\\", "/"),
        "rawExamsDir": "raw_exams",
        "profiles": profiles_out,
    }


# =============================================================================
# 三、考卷純文字解析引擎（與 js/exam_importer.js 邏輯對齊）
# =============================================================================


def normalize_fullwidth_ascii(text: str) -> str:
    """將全形英數（Ａ-Ｚ、ａ-ｚ、０-９）轉為半形，保留中文與其他符號。"""
    out_chars: List[str] = []
    for ch in text:
        code = ord(ch)
        if 0xFF10 <= code <= 0xFF19 or 0xFF21 <= code <= 0xFF3A or 0xFF41 <= code <= 0xFF5A:
            out_chars.append(chr(code - 0xFEE0))
        else:
            out_chars.append(ch)
    return "".join(out_chars)


def parse_answer_token(token: Optional[str]) -> int:
    if not token:
        return -1
    clean = re.sub(r"[()（）\[\]【】\s.、:：]", "", normalize_fullwidth_ascii(token)).upper()
    return LETTER_TO_INDEX.get(clean, -1)


def clean_text(text: str) -> str:
    s = (text or "").replace("\u3000", " ")
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\s*\n\s*", "\n", s)
    return s.strip()


def infer_metadata_from_text(
    raw_text: str,
    source_hint: str = "",
    target_date: Optional[datetime.date] = None,
) -> Dict[str, Any]:
    """從檔名或考卷標題自動推斷 stage / grade / semester / examPeriod / subject / publisher。"""
    header = (source_hint + "\n" + raw_text[:600]).lower()

    # 學制與年級推斷
    stage = "jh"
    grade = 7
    if any(k in header for k in ["國小", "勝利國小", "小五", "五年級", "小六", "六年級", "小四", "四年級", "小三", "三年級", "es-"]):
        stage = "es"
        if any(k in header for k in ["小六", "六年級", "6上", "6下"]):
            grade = 6
        elif any(k in header for k in ["小四", "四年級", "4上", "4下"]):
            grade = 4
        elif any(k in header for k in ["小三", "三年級", "3上", "3下"]):
            grade = 3
        else:
            grade = 5
    elif any(k in header for k in ["國中", "左營國中", "國一", "七年級", "國二", "八年級", "國三", "九年級", "jh-"]):
        stage = "jh"
        if any(k in header for k in ["國三", "九年級", "9上", "9下"]):
            grade = 9
        elif any(k in header for k in ["國二", "八年級", "8上", "8下"]):
            grade = 8
        else:
            grade = 7

    det = detect_exam_period(stage, target_date)
    semester = det["semester"]
    exam_period = det["examPeriod"]

    if any(k in header for k in ["下學期", "七下", "八下", "九下", "五下", "六下", "2學期"]):
        semester = 2
    elif any(k in header for k in ["上學期", "七上", "八上", "九上", "五上", "六上", "1學期"]):
        semester = 1

    if any(k in header for k in ["第一次段考", "一段", "期中", "exam1"]):
        exam_period = "exam1"
    elif any(k in header for k in ["第三次段考", "三段", "exam3"]) and stage == "jh":
        exam_period = "exam3"
    elif any(k in header for k in ["第二次段考", "二段", "期末", "exam2"]):
        exam_period = "exam2"

    # 科目推斷
    subject = "math"
    if any(k in header for k in ["國文", "國語", "論語", "成語", "修辭", "背影", "chinese"]):
        subject = "chinese"
    elif any(k in header for k in ["英語", "英文", "english", "文法", "祈使句", "進行式"]):
        subject = "english"
    elif any(k in header for k in ["自然", "生物", "理化", "酵素", "光合作用", "水溶液", "酸鹼", "science"]):
        subject = "science"
    elif any(k in header for k in ["社會", "歷史", "地理", "公民", "清帝國", "大航海", "水文", "social"]):
        subject = "social"
    elif any(k in header for k in ["數學", "因數", "倍數", "分數", "方程式", "面積", "math"]):
        subject = "math"

    # 出版社推斷（優先標題明示，其次左營國中／勝利國小預設）
    publisher = DEFAULT_SCHOOL_PROFILES[stage]["editions"].get(subject, "hanlin")
    if "南一" in header or "nani" in header:
        publisher = "nani"
    elif "康軒" in header or "kangxuan" in header:
        publisher = "kangxuan"
    elif "翰林" in header or "hanlin" in header:
        publisher = "hanlin"
    elif "何嘉仁" in header or "hess" in header:
        publisher = "hess"
    elif "佳音" in header or "joy" in header:
        publisher = "joy"

    return {
        "stage": stage,
        "grade": grade,
        "semester": semester,
        "examPeriod": exam_period,
        "subject": subject,
        "publisher": publisher,
    }


def _split_answer_key_section(raw_text: str) -> Tuple[str, Dict[int, int], Dict[int, str]]:
    lines = re.sub(r"\r\n?", "\n", raw_text or "").split("\n")
    header_re = re.compile(
        r"^\s*(?:[【\[《（(─\-=★☆◆■●]*\s*)?"
        r"(?:參考解答|標準答案|參考答案|解答與解析|答案與解析|解答區|答案區|解答|答案|正解|Answer\s*Key|Answers?)"
        r"\s*(?:[】\]》）)─\-=]*)\s*[:：]?\s*(.*)$",
        re.IGNORECASE,
    )

    split_idx = -1
    for i, line in enumerate(lines):
        norm = normalize_fullwidth_ascii(line)
        m = header_re.match(norm)
        if not m:
            continue
        rest = (m.group(1) or "").strip()
        following_text = "\n".join(lines[i + 1 :])

        is_single_inline = bool(re.match(r"^[（(\[【]?\s*[A-Da-d1-4①②③④]\s*[）)\]】]?$", rest))
        # 單題行內「答案：D」一律保留在該題區塊內由 _parse_question_block 解析（避免最後一題的答案被誤判為全卷解答表）
        if is_single_inline:
            continue

        has_more_questions = bool(
            re.search(r"(?:[（(]\s*A\s*[）)]|①|\bA\s*[.、)])", normalize_fullwidth_ascii(following_text), re.IGNORECASE)
        )
        if has_more_questions and not rest:
            continue

        norm_follow = normalize_fullwidth_ascii(following_text)
        rest_is_multi_key = bool(
            re.search(r"\d+\s*[-~～]\s*\d+\s*[:：]", rest)
            or re.search(
                r"(?:\d+\s*[.、:：\-)\]]\s*[（(\[【]?[A-Da-d1-4①②③④]|[（(]\d+[）)]\s*[A-Da-d1-4①②③④])",
                rest,
            )
            or re.match(r"^[A-Da-d①②③④1-4](?:[\s,，、]+[A-Da-d①②③④1-4])+$", rest)
            or re.match(r"^[A-Da-d①②③④]{2,}$", rest)
        )
        follow_is_key = bool(
            not rest
            and not has_more_questions
            and (
                re.search(r"\d+\s*[-~～]\s*\d+\s*[:：]", norm_follow)
                or re.search(
                    r"(?:\d+\s*[.、:：\-)\]]\s*[（(\[【]?[A-Da-d1-4①②③④]|[（(]\d+[）)]\s*[A-Da-d1-4①②③④])",
                    norm_follow,
                )
                or re.search(r"^\s*[A-Da-d①②③④1-4](?:[\s,，、]*[A-Da-d①②③④1-4])+\s*$", norm_follow, re.MULTILINE)
            )
        )
        if rest_is_multi_key or follow_is_key:
            split_idx = i
            break

    if split_idx == -1:
        return "\n".join(lines), {}, {}

    body_text = "\n".join(lines[:split_idx])
    key_lines = lines[split_idx:]
    hm = header_re.match(normalize_fullwidth_ascii(key_lines[0]))
    if hm:
        key_lines[0] = hm.group(1) or ""

    ans_map, exp_map = _parse_answer_key_block("\n".join(key_lines))
    return body_text, ans_map, exp_map


def _parse_answer_key_block(key_text: str) -> Tuple[Dict[int, int], Dict[int, str]]:
    answer_map: Dict[int, int] = {}
    explanation_map: Dict[int, str] = {}

    for raw_line in normalize_fullwidth_ascii(key_text or "").split("\n"):
        line = raw_line.strip()
        if not line:
            continue

        # 1) 單題編號 + 答案 + 解析
        m_exp = re.match(
            r"^(?:第\s*)?[（(\[【]?(\d{1,3})[）)\]】]?\s*(?:題)?\s*[.、．:：\-]?\s*"
            r"[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?\s*(?:解析|詳解|說明|解)\s*[:：]\s*(.+)$",
            line,
        )
        if m_exp:
            q_num = int(m_exp.group(1))
            idx = parse_answer_token(m_exp.group(2))
            if idx != -1:
                answer_map[q_num] = idx
            explanation_map[q_num] = clean_text(m_exp.group(3))
            continue

        # 2) 區間格式：1-5: BACDA / 1~5：B A C D A / 1-3: 2 3 1
        matched_range = False
        for rm in re.finditer(r"(\d{1,3})\s*[-~～]\s*(\d{1,3})\s*[:：]\s*([A-Da-d1-4①②③④\s,，、]+)", line):
            matched_range = True
            start_num = int(rm.group(1))
            end_num = int(rm.group(2))
            seq_str = re.sub(r"[\s,，、]+", "", rm.group(3))
            for offset, ch in enumerate(seq_str):
                qn = start_num + offset
                if end_num >= start_num and qn > end_num:
                    break
                idx = parse_answer_token(ch)
                if idx != -1:
                    answer_map[qn] = idx
        if matched_range:
            continue

        # 3) 編號配對：1.B 2.A 3.(C) 4、② (5)D 第6題：A
        matched_pair = False
        pair_re = re.compile(
            r"(?:第\s*(\d{1,3})\s*題\s*[:：.、]?|[（(\[【](\d{1,3})[）)\]】]\s*[:：.、]?|(\d{1,3})\s*[.、．:：\-)])"
            r"\s*[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?(?=\s|$|[,，;；、])"
        )
        for pm in pair_re.finditer(line):
            matched_pair = True
            q_num = int(pm.group(1) or pm.group(2) or pm.group(3))
            idx = parse_answer_token(pm.group(4))
            if idx != -1:
                answer_map[q_num] = idx
        if matched_pair:
            continue

        # 4) 純序列 fallback：BACD 或 B, A, C, D
        pure_clean = re.sub(r"[\s,，、;；]+", "", line)
        if re.match(r"^[A-Da-d1-4①②③④]+$", pure_clean) and not answer_map:
            for offset, ch in enumerate(pure_clean):
                idx = parse_answer_token(ch)
                if idx != -1:
                    answer_map[offset + 1] = idx

    return answer_map, explanation_map


def _match_question_start(
    line: str,
    active_style: Optional[str],
    current_has_options: bool,
) -> Optional[Dict[str, Any]]:
    norm = normalize_fullwidth_ascii(line).strip()
    if not norm:
        return None

    inline_answer = -1
    work = norm

    # 行首括號答案或作答空格 + 題號，例如 "(B) 1. ..."、"【B】1、..."、"( ) 1. ..."
    lead = re.match(
        r"^[（(\[【]\s*([A-Da-d①②③④1-4]?)\s*[）)\]】]\s*"
        r"(?=(?:第\s*\d{1,3}\s*題|\d{1,3}\s*[.、．)）:：]|[（(\[【]\d{1,3}[）)\]】]))",
        work,
    )
    if lead:
        if lead.group(1):
            inline_answer = parse_answer_token(lead.group(1))
        work = work[lead.end() :].strip()

    # 樣式 1：第1題
    m1 = re.match(r"^第\s*(\d{1,3})\s*題\s*[:：.、]?\s*(.*)$", work)
    if m1:
        return {"num": int(m1.group(1)), "style": "zh", "inlineAnswer": inline_answer, "rest": m1.group(2)}

    # 樣式 2：1. / 1、 / 1) / 1． / 1：
    m2 = re.match(r"^(\d{1,3})\s*([.、．)）:：])\s*(.*)$", work)
    if m2:
        sep = m2.group(2)
        after_sep = work[len(m2.group(1)) + 1 :]
        if sep in (".", ":") and re.match(r"^\d", after_sep):
            return None
        return {"num": int(m2.group(1)), "style": "dot", "inlineAnswer": inline_answer, "rest": m2.group(3)}

    # 樣式 3：(1) / （1） / [1] / 【1】
    m3 = re.match(r"^[（(\[【]\s*(\d{1,3})\s*[）)\]】]\s*(.+)$", work)
    if m3:
        num3 = int(m3.group(1))
        if active_style and active_style != "paren" and not current_has_options and 1 <= num3 <= 4 and inline_answer == -1:
            return None
        return {"num": num3, "style": "paren", "inlineAnswer": inline_answer, "rest": m3.group(2)}

    return None


def _extract_stem_and_options(block_text: str) -> Tuple[str, List[str], bool]:
    text = (block_text or "").strip()
    norm = normalize_fullwidth_ascii(text)

    strategies = [
        [
            re.compile(r"(?:^|[\s\n])[（(\[【]\s*A\s*[）)\]】]\s*", re.IGNORECASE),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(\[【]\s*B\s*[）)\]】]\s*", re.IGNORECASE),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(\[【]\s*C\s*[）)\]】]\s*", re.IGNORECASE),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(\[【]\s*D\s*[）)\]】]\s*", re.IGNORECASE),
        ],
        [
            re.compile(r"(?:^|[\s\n]|[^\w])①\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])②\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])③\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])④\s*"),
        ],
        [
            re.compile(r"(?:^|[\s\n])A\s*[.、．)）]\s*"),
            re.compile(r"(?:^|[\s\n])B\s*[.、．)）]\s*"),
            re.compile(r"(?:^|[\s\n])C\s*[.、．)）]\s*"),
            re.compile(r"(?:^|[\s\n])D\s*[.、．)）]\s*"),
        ],
        [
            re.compile(r"(?:^|[\s\n])[（(]\s*1\s*[）)]\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(]\s*2\s*[）)]\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(]\s*3\s*[）)]\s*"),
            re.compile(r"(?:^|[\s\n]|[^\w])[（(]\s*4\s*[）)]\s*"),
        ],
    ]

    for markers in strategies:
        spans: List[Tuple[int, int]] = []
        cursor = 0
        ok = True
        for marker in markers:
            m = marker.search(norm, cursor)
            if not m:
                ok = False
                break
            abs_start, abs_end = m.start(), m.end()
            ws = re.match(r"^[\s\n]+", m.group(0))
            clean_start = abs_start + (len(ws.group(0)) if ws else 0)
            spans.append((clean_start, abs_end))
            cursor = abs_end

        if ok and len(spans) == 4:
            stem = text[: spans[0][0]].strip()
            options = [
                clean_text(text[spans[0][1] : spans[1][0]]),
                clean_text(text[spans[1][1] : spans[2][0]]),
                clean_text(text[spans[2][1] : spans[3][0]]),
                clean_text(text[spans[3][1] :]),
            ]
            return stem, options, True

    return text, [], False


def _parse_question_block(block: Dict[str, Any]) -> Dict[str, Any]:
    answer_index = block["inlineAnswer"]
    explanation_lines: List[str] = []
    trap_lines: List[str] = []
    content_lines: List[str] = []
    mode = "content"

    for raw_line in block["lines"]:
        norm_line = normalize_fullwidth_ascii(raw_line).strip()

        m_ans = re.match(
            r"^(?:【|\[)?\s*(?:標準答案|參考答案|答案|解答|正解|答|Ans(?:wer)?)\s*(?:】|\])?\s*[:：]\s*"
            r"[（(\[【]?\s*([A-Da-d1-4①②③④])\s*[）)\]】]?\s*(.*)$",
            norm_line,
            re.IGNORECASE,
        )
        if m_ans:
            parsed_idx = parse_answer_token(m_ans.group(1))
            if parsed_idx != -1:
                answer_index = parsed_idx
            tail = (m_ans.group(2) or "").strip()
            if tail:
                m_tail_exp = re.match(r"^(?:【|\[)?\s*(?:解析|詳解|說明|解)\s*(?:】|\])?\s*[:：]\s*(.+)$", tail)
                if m_tail_exp:
                    explanation_lines.append(m_tail_exp.group(1).strip())
                    mode = "explanation"
            continue

        m_exp = re.match(r"^(?:【|\[)?\s*(?:解析|詳解|說明|解題步驟|解)\s*(?:】|\])?\s*[:：]\s*(.*)$", norm_line)
        if m_exp:
            mode = "explanation"
            if m_exp.group(1).strip():
                explanation_lines.append(m_exp.group(1).strip())
            continue

        m_trap = re.match(r"^(?:【|\[)?\s*(?:易錯提醒|段考陷阱|陷阱提醒|陷阱|提醒)\s*(?:】|\])?\s*[:：]\s*(.*)$", norm_line)
        if m_trap:
            mode = "trap"
            if m_trap.group(1).strip():
                trap_lines.append(m_trap.group(1).strip())
            continue

        if mode == "explanation":
            if raw_line.strip():
                explanation_lines.append(raw_line.strip())
        elif mode == "trap":
            if raw_line.strip():
                trap_lines.append(raw_line.strip())
        else:
            content_lines.append(raw_line)

    body = "\n".join(content_lines).strip()

    # 題幹開頭的行內答案，如 "1. (B) 下列何者..."
    lead_ans = re.match(r"^[（(\[【]\s*([A-Da-d①②③④])\s*[）)\]】]\s*", normalize_fullwidth_ascii(body))
    if lead_ans:
        if answer_index == -1:
            answer_index = parse_answer_token(lead_ans.group(1))
        body = body[lead_ans.end() :].strip()
    else:
        body = re.sub(r"^[（(]\s*[）)]\s*", "", body)

    stem, options, matched_options = _extract_stem_and_options(body)

    # 題幹尾端的行內答案，如 "【答案：B】"
    end_ans = re.search(
        r"\s*(?:[【\[]\s*(?:答案|答|正解)?\s*[:：]?\s*([A-Da-d①②③④])\s*[】\]]|[（(]\s*([A-Da-d])\s*[）)])\s*$",
        normalize_fullwidth_ascii(stem),
    )
    if end_ans:
        found = parse_answer_token(end_ans.group(1) or end_ans.group(2))
        if found != -1 and answer_index == -1:
            answer_index = found
        stem = stem[: end_ans.start()].strip()

    # 最後一個選項尾端若同行夾帶「答案：X」或「解析：...」
    if len(options) == 4:
        m_last = re.search(
            r"\s+(?:【|\[)?(?:答案|答|解答|正解)\s*[:：]\s*[（(\[【]?([A-Da-d1-4①②③④])[）)\]】]?(?:】|\])?"
            r"(?:\s*(?:解析|詳解|說明)\s*[:：]\s*(.+))?$",
            normalize_fullwidth_ascii(options[3]),
        )
        if m_last:
            if answer_index == -1:
                answer_index = parse_answer_token(m_last.group(1))
            if m_last.group(2) and not explanation_lines:
                explanation_lines.append(clean_text(m_last.group(2)))
            options[3] = clean_text(options[3][: m_last.start()])

    return {
        "num": block["num"],
        "stem": clean_text(stem),
        "options": options,
        "matchedOptions": matched_options,
        "answerIndex": answer_index,
        "explanation": clean_text(" ".join(explanation_lines)),
        "trapTip": clean_text(" ".join(trap_lines)),
    }


def parse_exam_text(
    raw_text: str,
    defaults: Optional[Dict[str, Any]] = None,
    units: Optional[List[Dict[str, Any]]] = None,
    source_hint: str = "",
    target_date: Optional[datetime.date] = None,
) -> Dict[str, Any]:
    """解析整份考卷純文字並自動比對 data/curriculum.js 的 unitId。"""
    inferred = infer_metadata_from_text(raw_text, source_hint=source_hint, target_date=target_date)
    defs = {**inferred, **{k: v for k, v in (defaults or {}).items() if v is not None and v != ""}}

    stage = str(defs.get("stage", "jh"))
    grade = int(defs.get("grade", 7 if stage == "jh" else 5))
    semester = 2 if int(defs.get("semester", 1)) == 2 else 1
    exam_period = str(defs.get("examPeriod", "exam2"))
    subject = str(defs.get("subject", "math"))
    publisher = str(defs.get("publisher", DEFAULT_SCHOOL_PROFILES.get(stage, {}).get("editions", {}).get(subject, "hanlin")))
    source_label = str(defs.get("sourceLabel") or source_hint or "外部匯入考卷")
    source_url = str(defs.get("sourceUrl") or "")
    explicit_unit_id = defs.get("unitId")

    warnings: List[str] = []
    body_text, answer_map, explanation_map = _split_answer_key_section(raw_text)
    body_lines = body_text.split("\n")

    raw_blocks: List[Dict[str, Any]] = []
    current_block: Optional[Dict[str, Any]] = None
    active_style: Optional[str] = None

    for line in body_lines:
        current_has_options = False
        if current_block:
            joined = normalize_fullwidth_ascii("\n".join(current_block["lines"]))
            current_has_options = bool(re.search(r"(?:[（(\[【]\s*[A-D]\s*[）)\]】]|①|[A-D]\s*[.、．)）])", joined))

        q_start = _match_question_start(line, active_style, current_has_options)
        if q_start:
            if not active_style:
                active_style = q_start["style"]
            if current_block:
                raw_blocks.append(current_block)
            current_block = {
                "num": q_start["num"],
                "inlineAnswer": q_start["inlineAnswer"],
                "lines": [q_start["rest"]] if q_start["rest"] else [],
            }
        elif current_block is not None:
            current_block["lines"].append(line)

    if current_block:
        raw_blocks.append(current_block)

    questions: List[Dict[str, Any]] = []
    with_answer_count = 0

    for idx_block, block in enumerate(raw_blocks):
        parsed = _parse_question_block(block)
        q_num = parsed["num"]

        if parsed["answerIndex"] == -1 and q_num in answer_map:
            parsed["answerIndex"] = answer_map[q_num]
        if parsed["answerIndex"] == -1 and (idx_block + 1) in answer_map and q_num != idx_block + 1:
            parsed["answerIndex"] = answer_map[idx_block + 1]
        if not parsed["explanation"] and q_num in explanation_map:
            parsed["explanation"] = explanation_map[q_num]

        if not parsed["matchedOptions"] or len(parsed["options"]) != 4:
            warnings.append(f"第 {q_num} 題未完整偵測到 4 個選項，已略過。")
            continue
        if not parsed["stem"] or any(not opt for opt in parsed["options"]):
            warnings.append(f"第 {q_num} 題題幹或選項為空，已略過。")
            continue

        has_answer = 0 <= parsed["answerIndex"] <= 3
        if has_answer:
            with_answer_count += 1
        else:
            warnings.append(f"第 {q_num} 題未偵測到標準答案，暫設為 A。")

        final_ans = parsed["answerIndex"] if has_answer else 0
        combined_text = " ".join([parsed["stem"], *parsed["options"], parsed["explanation"]])

        matched_unit = None
        if explicit_unit_id:
            resolved_unit_id = str(explicit_unit_id)
            if units:
                matched_unit = next((u for u in units if u.get("id") == resolved_unit_id), None)
        else:
            matched_unit = match_best_unit(
                combined_text,
                units or [],
                stage=stage,
                grade=grade,
                semester=semester,
                exam_period=exam_period,
                subject=subject,
            )
            resolved_unit_id = (
                matched_unit["id"] if matched_unit else f"{stage}-{grade}-{semester}-{subject}-custom"
            )

        topic_raw = (matched_unit or {}).get("coreTopic", "外部匯入考題")
        concept_tag = topic_raw[:22] + ("…" if len(topic_raw) > 22 else "")

        # 依題幹與科別產生穩定去重 ID
        digest = hashlib.sha1(f"{stage}|{subject}|{parsed['stem']}".encode("utf-8")).hexdigest()[:10]
        q_id = f"custom-{stage}-{subject}-{digest}"

        explanation = parsed["explanation"] or (
            f"正確答案為 ({INDEX_TO_LETTER[final_ans]}) {parsed['options'][final_ans]}。"
            if has_answer
            else "匯入時未附標準答案，請核對原考卷解答。"
        )

        q_obj: Dict[str, Any] = {
            "id": q_id,
            "stage": stage,
            "grade": grade,
            "semester": semester,
            "examPeriod": exam_period,
            "subject": subject,
            "unitId": resolved_unit_id,
            "publisher": publisher,
            "conceptTag": concept_tag,
            "difficulty": int(defs.get("difficulty", 2)),
            "sourceLabel": source_label,
            "sourceUrl": source_url,
            "stem": parsed["stem"],
            "options": parsed["options"],
            "answerIndex": final_ans,
            "explanation": explanation,
            "trapTip": parsed["trapTip"],
        }
        if not has_answer:
            q_obj["answerMissing"] = True

        questions.append(q_obj)

    return {
        "questions": questions,
        "warnings": warnings,
        "stats": {
            "parsedCount": len(questions),
            "withAnswerCount": with_answer_count,
        },
        "inferredMetadata": {
            "stage": stage,
            "grade": grade,
            "semester": semester,
            "examPeriod": exam_period,
            "subject": subject,
            "publisher": publisher,
        },
    }


# =============================================================================
# 四、檔案讀取（.txt / .md / .pdf）與公開 URL 抓取（嚴格不繞過登入或 CAPTCHA）
# =============================================================================


def extract_text_from_pdf_bytes(pdf_bytes: bytes) -> Tuple[str, Optional[str]]:
    """優先使用 pypdf 或 pdfplumber 提取 PDF 文字；若未安裝則清楚提示。"""
    try:
        import pypdf  # type: ignore

        reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))
        pages = [(page.extract_text() or "") for page in reader.pages]
        return "\n".join(pages), None
    except ImportError:
        pass
    except Exception as exc:
        return "", f"使用 pypdf 解析 PDF 失敗：{exc}"

    try:
        import pdfplumber  # type: ignore

        with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
            pages = [(page.extract_text() or "") for page in pdf.pages]
        return "\n".join(pages), None
    except ImportError:
        return (
            "",
            "偵測到 PDF 考卷，但目前 Python 環境未安裝 pypdf 或 pdfplumber。"
            "請執行 `pip install pypdf` 或先將考卷文字複製為 .txt 檔放入 raw_exams/。",
        )
    except Exception as exc:
        return "", f"使用 pdfplumber 解析 PDF 失敗：{exc}"


def read_exam_file(file_path: Path) -> Tuple[str, Optional[str]]:
    suffix = file_path.suffix.lower()
    if suffix in (".txt", ".md"):
        try:
            return file_path.read_text(encoding="utf-8"), None
        except UnicodeDecodeError:
            return file_path.read_text(encoding="utf-8", errors="replace"), "檔案含非 UTF-8 字元，已自動容錯讀取。"
    if suffix == ".pdf":
        return extract_text_from_pdf_bytes(file_path.read_bytes())
    return "", f"不支援的檔案格式：{suffix}（目前支援 .txt / .md / .pdf）。"


class _ReadableHTMLTextExtractor(HTMLParser):
    """將公開 HTML 頁面轉為保留換行結構的純文字，略過 script/style/nav。"""

    SKIP_TAGS = {"script", "style", "noscript", "svg", "head"}
    BLOCK_TAGS = {"p", "div", "br", "li", "tr", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article", "pre"}

    def __init__(self) -> None:
        super().__init__()
        self._skip_depth = 0
        self._chunks: List[str] = []

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        t = tag.lower()
        if t in self.SKIP_TAGS:
            self._skip_depth += 1
        elif self._skip_depth == 0 and t in self.BLOCK_TAGS:
            self._chunks.append("\n")

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in self.SKIP_TAGS and self._skip_depth > 0:
            self._skip_depth -= 1
        elif self._skip_depth == 0 and t in self.BLOCK_TAGS:
            self._chunks.append("\n")

    def handle_data(self, data: str) -> None:
        if self._skip_depth == 0 and data:
            self._chunks.append(html.unescape(data))

    def get_text(self) -> str:
        raw = "".join(self._chunks)
        lines = [line.strip() for line in re.sub(r"\r\n?", "\n", raw).split("\n")]
        return "\n".join(line for line in lines if line)


def html_to_plain_text(html_content: str) -> str:
    parser = _ReadableHTMLTextExtractor()
    parser.feed(html_content)
    parser.close()
    return parser.get_text()


def detect_access_gate(final_url: str, html_or_text: str) -> Optional[str]:
    """
    偵測網頁是否受到登入牆或 CAPTCHA／人機驗證保護。
    嚴格遵守不繞過原則：一旦偵測到即回報原因並引導使用者手動下載至 raw_exams/。
    """
    lower_url = (final_url or "").lower()
    lower_body = (html_or_text or "")[:12000].lower()

    url_login_markers = ["/login", "/signin", "/sign-in", "accounts.google.", "openid", "sso/login", "auth/login"]
    if any(m in lower_url for m in url_login_markers):
        return "目標網址已導向登入頁面（需要帳號登入）"

    captcha_markers = [
        "g-recaptcha",
        "h-captcha",
        "cf-turnstile",
        "challenges.cloudflare.com",
        "verify you are human",
        "just a moment...",
        "checking your browser",
        "請完成人機驗證",
        "驗證碼",
    ]
    if any(m in lower_body for m in captcha_markers):
        return "目標網頁受人機驗證（CAPTCHA／防機器人閘道）保護"

    login_body_markers = ["請先登入", "會員登入", "教育雲端帳號登入", "請輸入帳號與密碼", 'type="password"']
    if sum(1 for m in login_body_markers if m in lower_body) >= 2:
        return "目標網頁需要登入帳號才能檢視考卷內容"

    return None


def fetch_public_exam_url(url: str, timeout: int = 20) -> Tuple[str, Optional[str]]:
    """使用標準庫 urllib.request 抓取公開免登入考卷連結（不繞過登入與 CAPTCHA）。"""
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme not in ("http", "https"):
        return "", "僅支援 http:// 或 https:// 公開網址。"

    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; K12ExamPipeline/1.0; +local-study-helper)",
            "Accept": "text/plain, text/html, application/pdf;q=0.9, */*;q=0.5",
            "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            final_url = resp.geturl()
            content_type = (resp.headers.get("Content-Type") or "").lower()
            raw_bytes = resp.read()
    except urllib.error.HTTPError as exc:
        if exc.code in (401, 403, 429):
            return (
                "",
                f"伺服器回傳 HTTP {exc.code}（需登入、權限限制或反爬蟲保護，本工具絕不繞過存取控制）。\n"
                "👉 建議步驟：請在瀏覽器自行開啟並下載該份考卷，將 .txt / .md / .pdf 放入 `raw_exams/` 資料夾，"
                "再執行 `python scripts/auto_exam_pipeline.py --parse-dir raw_exams`！",
            )
        return "", f"抓取網址失敗（HTTP {exc.code}）：{exc.reason}"
    except Exception as exc:
        return "", f"無法連線至目標網址：{exc}"

    if "application/pdf" in content_type or final_url.lower().endswith(".pdf"):
        return extract_text_from_pdf_bytes(raw_bytes)

    # 解碼文字（優先 UTF-8，必要時偵測 charset 或 big5/cp950 容錯）
    charset_match = re.search(r"charset=([\w\-]+)", content_type)
    encodings = ([charset_match.group(1)] if charset_match else []) + ["utf-8", "cp950", "big5"]
    decoded = ""
    for enc in encodings:
        try:
            decoded = raw_bytes.decode(enc)
            break
        except Exception:
            continue
    if not decoded:
        decoded = raw_bytes.decode("utf-8", errors="replace")

    gate_reason = detect_access_gate(final_url, decoded)
    if gate_reason:
        return (
            "",
            f"{gate_reason}，本工具遵循安全規範不會繞過登入或人機驗證。\n"
            "👉 建議步驟：請於瀏覽器完成檢視後下載或複製考卷文字存為 `.txt` 放入 `raw_exams/`，"
            "再執行 `python scripts/auto_exam_pipeline.py --parse-dir raw_exams`（或直接貼到網頁版「考卷文字匯入器」）。",
        )

    if "text/html" in content_type or "<html" in decoded[:500].lower():
        return html_to_plain_text(decoded), None
    return decoded, None


# =============================================================================
# 五、合併寫入 data/exam_bank_custom.js
# =============================================================================


def load_existing_custom_bank(bank_path: Path = CUSTOM_BANK_JS_PATH) -> Dict[str, Any]:
    default_obj: Dict[str, Any] = {
        "meta": {
            "updatedAt": datetime.date.today().isoformat(),
            "note": "由 scripts/auto_exam_pipeline.py 自動解析外部考卷產生之擴充題庫",
        },
        "studyNotes": {},
        "questions": [],
    }
    if not bank_path.exists():
        return default_obj

    content = bank_path.read_text(encoding="utf-8", errors="replace")
    m = re.search(r"(?:global|window)\.EXAM_BANK_CUSTOM\s*=\s*(\{[\s\S]*\})\s*;", content)
    if m:
        try:
            parsed = json.loads(m.group(1))
            if isinstance(parsed, dict):
                return {
                    "meta": parsed.get("meta") or default_obj["meta"],
                    "studyNotes": parsed.get("studyNotes") or {},
                    "questions": parsed.get("questions") if isinstance(parsed.get("questions"), list) else [],
                }
        except Exception:
            pass

    # 若檔案含非嚴格 JSON 的 JS 物件字面值，嘗試透過 Node 讀取
    node_bin = shutil.which("node")
    if node_bin:
        js_snippet = (
            "const fs = require('fs'); const vm = require('vm');"
            "const ctx = { window: {}, globalThis: {} }; ctx.window = ctx; ctx.globalThis = ctx;"
            "vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8'), ctx);"
            "process.stdout.write(JSON.stringify(ctx.EXAM_BANK_CUSTOM || {}));"
        )
        try:
            proc = subprocess.run(
                [node_bin, "-e", js_snippet, str(bank_path)],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=10,
                check=False,
            )
            if proc.returncode == 0 and proc.stdout.strip():
                parsed = json.loads(proc.stdout)
                if isinstance(parsed, dict):
                    return {
                        "meta": parsed.get("meta") or default_obj["meta"],
                        "studyNotes": parsed.get("studyNotes") or {},
                        "questions": parsed.get("questions") if isinstance(parsed.get("questions"), list) else [],
                    }
        except Exception:
            pass

    return default_obj


def merge_and_write_custom_bank(
    new_questions: List[Dict[str, Any]],
    bank_path: Path = CUSTOM_BANK_JS_PATH,
    updated_at: Optional[str] = None,
) -> Dict[str, int]:
    """合併去重後寫回 data/exam_bank_custom.js（強制 UTF-8）。"""
    existing = load_existing_custom_bank(bank_path)
    merged: List[Dict[str, Any]] = list(existing.get("questions") or [])

    def dedupe_key(q: Dict[str, Any]) -> Tuple[str, str, str]:
        return (
            str(q.get("stage", "")),
            str(q.get("subject", "")),
            re.sub(r"\s+", "", str(q.get("stem", ""))),
        )

    index_by_key = {dedupe_key(q): i for i, q in enumerate(merged)}
    added = 0
    updated = 0

    for q in new_questions:
        k = dedupe_key(q)
        if k in index_by_key:
            merged[index_by_key[k]] = q
            updated += 1
        else:
            index_by_key[k] = len(merged)
            merged.append(q)
            added += 1

    payload = {
        "meta": {
            "updatedAt": updated_at or datetime.date.today().isoformat(),
            "note": "由 scripts/auto_exam_pipeline.py 自動解析外部考卷產生之擴充題庫",
        },
        "studyNotes": existing.get("studyNotes") or {},
        "questions": merged,
    }

    js_output = (
        "/**\n"
        " * 外部考卷自動解析擴充題庫\n"
        " * 唯一負責檔案：data/exam_bank_custom.js\n"
        " * 掛載全域物件：window.EXAM_BANK_CUSTOM\n"
        " * 說明：由 scripts/auto_exam_pipeline.py 自動解析本機 raw_exams/ 或公開網址考卷產生。\n"
        " */\n"
        "(function (global) {\n"
        '  "use strict";\n\n'
        f"  global.EXAM_BANK_CUSTOM = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
        '})(typeof window !== "undefined" ? window : globalThis);\n'
    )

    bank_path.parent.mkdir(parents=True, exist_ok=True)
    bank_path.write_text(js_output, encoding="utf-8")

    return {"added": added, "updated": updated, "total": len(merged)}


# =============================================================================
# 六、內建完整單元測試（--self-test）
# =============================================================================


def run_self_test() -> int:
    print("=== 執行 auto_exam_pipeline.py 完整自我測試 (--self-test) ===")
    units = load_curriculum_units()
    assert len(units) > 0, "無法載入 data/curriculum.js 單元清單"
    print(f"[PASS] 成功載入 data/curriculum.js（共 {len(units)} 個單元）")

    # 測試 1：全年度段考階段自動偵測邊界
    date_cases = [
        ("jh", datetime.date(2026, 9, 15), 115, 1, "exam1"),
        ("jh", datetime.date(2026, 10, 20), 115, 1, "exam1"),
        ("jh", datetime.date(2026, 10, 21), 115, 1, "exam2"),
        ("jh", datetime.date(2026, 12, 1), 115, 1, "exam2"),
        ("jh", datetime.date(2026, 12, 10), 115, 1, "exam2"),
        ("jh", datetime.date(2026, 12, 11), 115, 1, "exam3"),
        ("jh", datetime.date(2027, 1, 15), 115, 1, "exam3"),
        ("jh", datetime.date(2027, 3, 20), 115, 2, "exam1"),
        ("jh", datetime.date(2027, 5, 10), 115, 2, "exam2"),
        ("jh", datetime.date(2027, 6, 20), 115, 2, "exam3"),
        ("es", datetime.date(2026, 10, 15), 115, 1, "exam1"),
        ("es", datetime.date(2026, 11, 10), 115, 1, "exam1"),
        ("es", datetime.date(2026, 11, 11), 115, 1, "exam2"),
        ("es", datetime.date(2026, 12, 1), 115, 1, "exam2"),
        ("es", datetime.date(2027, 1, 20), 115, 1, "exam2"),
        ("es", datetime.date(2027, 4, 15), 115, 2, "exam1"),
        ("es", datetime.date(2027, 5, 1), 115, 2, "exam2"),
    ]
    for st, dt, exp_yr, exp_sem, exp_ep in date_cases:
        res = detect_exam_period(st, dt)
        assert res["academicYear"] == exp_yr, f"{st} {dt} year mismatch: {res}"
        assert res["semester"] == exp_sem, f"{st} {dt} sem mismatch: {res}"
        assert res["examPeriod"] == exp_ep, f"{st} {dt} period mismatch: {res}"
    print(f"[PASS] 段考日期自動偵測邊界測試全數通過（{len(date_cases)}/{len(date_cases)}）")

    # 測試 2：左營國中 7上二段數學（單行 + 多行選項 + 文末解答表 1.B 2.A 3.C）
    sample_jh_math = """
【高雄市立左營國中 七年級上學期 第二次段考 數學科（南一版）】

1. 已知甲數 = 2³ × 3² × 5，乙數 = 2² × 3³ × 7，則甲數與乙數的最大公因數為何？
(A) 2 × 3  (B) 2² × 3²  (C) 2³ × 3³  (D) 2³ × 3³ × 5 × 7
解析：最大公因數取共同質因數的最小次方，即 2² × 3²。

2. 計算 (-3/4) - (-5/6) + (-1/12) 的負分數四則運算結果為何？
(A) 0
(B) 1/6
(C) -1/6
(D) -11/12
解析：通分母為 12 得 -9/12 + 10/12 - 1/12 = 0。

3. 下列關於標準分解式與互質的敘述，何者正確？
A. 1 是最小的質數
B. 兩個偶數可能互質
C. 8 與 15 互質，最大公因數為 1
D. 最小公倍數一定小於兩數之積

解答：1.B 2.A 3.C
"""
    r1 = parse_exam_text(sample_jh_math, units=units, source_hint="左營國中7上二段數學.txt", target_date=datetime.date(2026, 12, 1))
    assert r1["stats"]["parsedCount"] == 3 and r1["stats"]["withAnswerCount"] == 3, f"Sample 1 stats error: {r1}"
    assert [q["answerIndex"] for q in r1["questions"]] == [1, 0, 2], f"Sample 1 answers mismatch: {r1}"
    assert r1["questions"][0]["unitId"] == "jh-7-1-math-u2", f"Expected jh-7-1-math-u2, got {r1['questions'][0]['unitId']}"
    assert r1["questions"][1]["unitId"] == "jh-7-1-math-u2b", f"Expected jh-7-1-math-u2b, got {r1['questions'][1]['unitId']}"
    assert all(len(q["options"]) == 4 for q in r1["questions"])
    print("[PASS] 樣本 1（國中數學・混合單/多行選項＋文末解答表＋unitId自動比對）正確率 100%（3/3）")

    # 測試 3：國中自然生物（行內括號答案 (C) 1. / 【A】2. / 答案：D）
    sample_jh_bio = """
左營國中 國一上 第二次段考 自然生物（南一版）

(C) 1. 下列何種試劑隔水加熱可用來檢測溶液中的葡萄糖，並依濃度由藍變綠黃橙紅？
（A）碘液 （B）氯化亞鈷試紙 （C）本氏液 （D）澄清石灰水
解析：本氏液加熱測葡萄糖；碘液測澱粉。

【A】2. 關於酵素的敘述，下列何者正確？
A. 主要成分是蛋白質且具有專一性
B. 在 100°C 高溫煮沸後冷卻即可恢復活性
C. 每次反應後會被消耗殆盡
D. 胃蛋白酶在強鹼環境活性最佳
易錯提醒：高溫會使酵素永久變性，冷卻無法恢復！

3. 植物雙子葉木本莖的維管束排列方式中，負責由下往上運輸水分的構造為何？
(A) 韌皮部 (B) 形成層 (C) 表皮細胞 (D) 木質部
答案：D
解析：內木外韌，木質部在內側負責運輸水分與礦物質。
"""
    r2 = parse_exam_text(sample_jh_bio, units=units, source_hint="左營國中7上生物.txt", target_date=datetime.date(2026, 12, 1))
    assert r2["stats"]["parsedCount"] == 3 and r2["stats"]["withAnswerCount"] == 3, f"Sample 2 stats error: {r2}"
    assert [q["answerIndex"] for q in r2["questions"]] == [2, 0, 3], f"Sample 2 answers mismatch: {r2}"
    assert r2["questions"][0]["unitId"] == "jh-7-1-science-u3", f"Expected jh-7-1-science-u3, got {r2['questions'][0]['unitId']}"
    assert r2["questions"][2]["unitId"] == "jh-7-1-science-u4", f"Expected jh-7-1-science-u4, got {r2['questions'][2]['unitId']}"
    assert "高溫" in r2["questions"][1]["trapTip"]
    print("[PASS] 樣本 2（國中生物・行內答案＋全形選項＋易錯提醒＋unitId比對）正確率 100%（3/3）")

    # 測試 4：勝利國小五上期末（1、＋①②③④＋區間答案 1-3: C B A）
    sample_es_sci = """
高雄市左營區勝利國小 五年級上學期 期末評量 自然科學（康軒版）

1、將紅色與藍色石蕊試紙分別滴入小蘇打水（鹼性水溶液），會出現什麼顏色變化？
① 紅藍都變紅 ② 紅藍都不變色 ③ 紅色變藍色，藍色不變 ④ 藍色變紅色，紅色不變

2、下列哪一種水溶液「無法」讓連接 LED 燈泡的簡易電路發光（不具導電性）？
① 食鹽水
② 糖水
③ 小蘇打水
④ 檸檬汁

第3題：在相同接觸面下，推動下列哪一個木箱所需克服的最大靜摩擦力最大？
① 裝滿書本最重的木箱 ② 空木箱 ③ 底下裝滾輪的木箱 ④ 塗上潤滑油的木箱

【參考答案】
1-3: CBA
"""
    r3 = parse_exam_text(sample_es_sci, units=units, source_hint="勝利國小5上自然期末.txt", target_date=datetime.date(2026, 12, 1))
    assert r3["stats"]["parsedCount"] == 3 and r3["stats"]["withAnswerCount"] == 3, f"Sample 3 stats error: {r3}"
    assert [q["answerIndex"] for q in r3["questions"]] == [2, 1, 0], f"Sample 3 answers mismatch: {r3}"
    assert r3["questions"][0]["stage"] == "es" and r3["questions"][0]["subject"] == "science"
    assert r3["questions"][0]["unitId"] == "es-5-1-science-u3", f"Expected es-5-1-science-u3, got {r3['questions'][0]['unitId']}"
    assert r3["questions"][2]["unitId"] == "es-5-1-science-u4", f"Expected es-5-1-science-u4, got {r3['questions'][2]['unitId']}"
    print("[PASS] 樣本 3（國小自然・①②③④選項＋區間解答1-3:CBA＋unitId比對）正確率 100%（3/3）")

    # 測試 5：HTML 轉純文字 & 登入/CAPTCHA 偵測
    sample_html = "<html><head><title>t</title><script>var x=1;</script></head><body><p>1. 測試題？</p><p>(A)1 (B)2 (C)3 (D)4</p><p>答案：B</p></body></html>"
    plain = html_to_plain_text(sample_html)
    r_html = parse_exam_text(plain, units=units, target_date=datetime.date(2026, 12, 1))
    assert r_html["stats"]["parsedCount"] == 1 and r_html["questions"][0]["answerIndex"] == 1
    assert detect_access_gate("https://example.com/login", "") is not None
    assert detect_access_gate("https://example.com/exam", "<div class='g-recaptcha'></div>") is not None
    assert detect_access_gate("https://example.com/public-exam", plain) is None
    print("[PASS] HTML 擷取與登入／CAPTCHA 安全閘道偵測通過")

    # 測試 6：暫存目錄合併寫入與去重驗證（不動到正式 data/exam_bank_custom.js）
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp_bank = Path(tmpdir) / "exam_bank_custom.js"
        res_write1 = merge_and_write_custom_bank(r1["questions"] + r2["questions"], bank_path=tmp_bank, updated_at="2026-12-01")
        assert res_write1 == {"added": 6, "updated": 0, "total": 6}, f"Write1 mismatch: {res_write1}"
        # 重複匯入應去重更新，不重複膨脹
        res_write2 = merge_and_write_custom_bank(r1["questions"] + r3["questions"], bank_path=tmp_bank, updated_at="2026-12-01")
        assert res_write2 == {"added": 3, "updated": 3, "total": 9}, f"Write2 mismatch: {res_write2}"
        loaded = load_existing_custom_bank(tmp_bank)
        assert len(loaded["questions"]) == 9
        node_bin = shutil.which("node")
        if node_bin:
            chk = subprocess.run([node_bin, "-c", str(tmp_bank)], capture_output=True, text=True, encoding="utf-8", check=False)
            assert chk.returncode == 0, f"Generated JS syntax error: {chk.stderr}"
    print("[PASS] 擴充題庫合併、去重與 JS 語法檢查通過（共 9 題零重複）")
    print("=== 所有自我測試 100% 通過！ ===")
    return 0


# =============================================================================
# 七、命令列入口（argparse）
# =============================================================================


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="台灣國中小段考階段自動偵測與考卷解析管線（Windows UTF-8 安全）"
    )
    parser.add_argument("--date", help="覆寫偵測日期（YYYY-MM-DD），預設為系統今日日期")
    parser.add_argument("--detect", action="store_true", help="輸出目前偵測的段考階段 JSON 與建議抓取目標")
    parser.add_argument(
        "--parse-dir",
        nargs="?",
        const="raw_exams",
        help="解析指定目錄內所有 .txt / .md / .pdf 考卷並合併寫入 data/exam_bank_custom.js（預設 raw_exams/）",
    )
    parser.add_argument("--parse-file", help="解析單一考卷檔案並合併寫入 data/exam_bank_custom.js")
    parser.add_argument("--fetch-url", help="抓取公開免登入純文字／HTML／PDF 考卷網址，解析並寫入 data/exam_bank_custom.js")
    parser.add_argument("--self-test", action="store_true", help="執行內建多組台灣段考格式單元測試")

    # 選填中繼資料覆寫參數
    parser.add_argument("--stage", choices=["jh", "es"], help="覆寫學制（jh=國中 / es=國小）")
    parser.add_argument("--grade", type=int, help="覆寫年級（1-9）")
    parser.add_argument("--semester", type=int, choices=[1, 2], help="覆寫學期（1=上 / 2=下）")
    parser.add_argument("--exam-period", choices=["exam1", "exam2", "exam3"], help="覆寫段考階段")
    parser.add_argument("--subject", choices=["chinese", "english", "math", "science", "social", "life"], help="覆寫科目")
    parser.add_argument("--unit-id", help="覆寫對應 data/curriculum.js 的 unitId")
    parser.add_argument("--publisher", help="覆寫出版社代碼（hanlin/kangxuan/nani/hess/joy/caves/other）")
    parser.add_argument("--source-label", help="覆寫考卷來源標籤")
    parser.add_argument("--output", default=str(CUSTOM_BANK_JS_PATH), help="輸出檔案路徑（預設 data/exam_bank_custom.js）")
    parser.add_argument("--dry-run", action="store_true", help="僅顯示解析結果，不寫入輸出檔案")
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    parser = build_arg_parser()
    args = parser.parse_args(argv)

    if not any([args.detect, args.parse_dir is not None, args.parse_file, args.fetch_url, args.self_test]):
        parser.print_help()
        return 0

    target_date = parse_date_arg(args.date)

    if args.self_test:
        return run_self_test()

    units = load_curriculum_units()

    if args.detect:
        report = build_detect_report(target_date, units)
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0

    cli_defaults = {
        "stage": args.stage,
        "grade": args.grade,
        "semester": args.semester,
        "examPeriod": args.exam_period,
        "subject": args.subject,
        "unitId": args.unit_id,
        "publisher": args.publisher,
        "sourceLabel": args.source_label,
    }
    output_path = Path(args.output)
    collected_questions: List[Dict[str, Any]] = []
    all_warnings: List[str] = []

    if args.parse_file:
        fpath = Path(args.parse_file)
        if not fpath.exists():
            print(f"[錯誤] 找不到考卷檔案：{fpath}", file=sys.stderr)
            return 1
        raw_text, err = read_exam_file(fpath)
        if err and not raw_text:
            print(f"[錯誤] {err}", file=sys.stderr)
            return 1
        if err:
            all_warnings.append(err)
        res = parse_exam_text(
            raw_text,
            defaults={**cli_defaults, "sourceLabel": cli_defaults["sourceLabel"] or fpath.stem},
            units=units,
            source_hint=fpath.name,
            target_date=target_date,
        )
        collected_questions.extend(res["questions"])
        all_warnings.extend(res["warnings"])

    if args.parse_dir is not None:
        dir_path = Path(args.parse_dir)
        if not dir_path.is_absolute():
            dir_path = PROJECT_ROOT / dir_path
        if not dir_path.exists():
            print(
                f"[提示] 尚無目錄 `{dir_path}`。請先建立資料夾並放入下載的 .txt / .md / .pdf 考卷後再執行！",
                file=sys.stderr,
            )
            return 1
        supported_files = sorted(
            p for p in dir_path.rglob("*") if p.is_file() and p.suffix.lower() in (".txt", ".md", ".pdf")
        )
        if not supported_files:
            print(f"[提示] 目錄 `{dir_path}` 中找不到 .txt / .md / .pdf 檔案。", file=sys.stderr)
            return 0
        for fpath in supported_files:
            raw_text, err = read_exam_file(fpath)
            if err and not raw_text:
                all_warnings.append(f"{fpath.name}: {err}")
                continue
            if err:
                all_warnings.append(f"{fpath.name}: {err}")
            res = parse_exam_text(
                raw_text,
                defaults={**cli_defaults, "sourceLabel": cli_defaults["sourceLabel"] or fpath.stem},
                units=units,
                source_hint=fpath.name,
                target_date=target_date,
            )
            collected_questions.extend(res["questions"])
            for w in res["warnings"]:
                all_warnings.append(f"{fpath.name}: {w}")

    if args.fetch_url:
        raw_text, err = fetch_public_exam_url(args.fetch_url)
        if err and not raw_text:
            print(f"[無法自動抓取] {err}", file=sys.stderr)
            return 1
        res = parse_exam_text(
            raw_text,
            defaults={
                **cli_defaults,
                "sourceLabel": cli_defaults["sourceLabel"] or urllib.parse.urlparse(args.fetch_url).netloc,
                "sourceUrl": args.fetch_url,
            },
            units=units,
            source_hint=args.fetch_url,
            target_date=target_date,
        )
        collected_questions.extend(res["questions"])
        all_warnings.extend(res["warnings"])

    summary: Dict[str, Any] = {
        "parsedQuestions": len(collected_questions),
        "warnings": all_warnings,
    }

    if args.dry_run:
        summary["dryRun"] = True
        summary["preview"] = collected_questions
    elif collected_questions:
        write_stats = merge_and_write_custom_bank(
            collected_questions,
            bank_path=output_path,
            updated_at=target_date.isoformat(),
        )
        summary["outputPath"] = str(output_path)
        summary["bankStats"] = write_stats
    else:
        summary["note"] = "未解析出任何完整題目，未更動現有題庫檔。"

    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
