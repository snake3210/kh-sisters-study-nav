/**
 * 國小五年級上學期・期末／第二次定期評量（exam2）免登入重點小抄卡與互動考題庫
 * 對應學校參考：高雄市左營區勝利國小（小五上・108課綱）
 * 版本配置：國語（康軒）、數學（翰林）、英語（翰林 Here We Go 5）、自然（康軒）、社會（翰林）
 * 掛載全域物件：window.EXAM_BANK_ES
 */
(function (global) {
  "use strict";

  var EXAM_BANK_ES = {
    meta: {
      stage: "es",
      grade: 5,
      semester: 1,
      examPeriod: "exam2",
      schoolRef: "高雄市左營區勝利國小（小五上期末評量）",
      updatedAt: "2026-12-01",
      sources: [
        "108 課綱國小五年級上學期各領域核心素養與學習內容指標",
        "高雄市左營區勝利國小五上教科書版本對照（國語康軒・數學翰林・英語翰林 Here We Go 5・自然康軒・社會翰林）",
        "台灣各縣市國小公開期末評量（第二次定期評量）高頻考點彙整",
        "免登入公開輔助資源（YouTube 教學頻道、教育部國語辭典簡編本、LIS 情境科學教材、維基百科繁中）"
      ]
    },

    // =========================================================================
    // 免登入重點小抄卡（涵蓋 11 個 exam2 單元，ID 嚴格對應 data/curriculum.js）
    // =========================================================================
    studyNotes: {
      "es-5-1-chinese-u3": {
        unitId: "es-5-1-chinese-u3",
        summary: "讀懂古詩裡的風景與心情、搞清楚成語背後的故事，並學會從對話與動作看出人物的個性。",
        keyPoints: [
          "讀古典詩詞可以用「文轉圖」技巧：先把詩裡出現的時間、地點、植物、聲音在腦中畫成一張畫面，再體會詩人「藉景抒情」的心情。",
          "留意古詩裡的「古今不同義」字詞，例如「停車坐愛楓林晚」的「坐」是「因為」，不是「坐下」。",
          "認識成語時一定要連同「歷史典故」一起記，才不會用錯場合（例如：畫龍點睛指關鍵一筆讓作品更生動、臥薪嘗膽指刻苦自勵）。",
          "閱讀人物故事時，抓住主角的「動作、神情與說的話」，就能推論出他勇敢、機智、誠實或堅持的性格特質。"
        ],
        commonTraps: [
          "常把古詩裡的「坐（因為）」、「去（離開）」、「走（奔跑）」誤當成現代意思來翻譯。",
          "多音字常因詞性改變而換讀音（如「重」複 ㄔㄨㄥˊ vs. 「重」量 ㄓㄨㄥˋ），寫考卷要先默念整個語詞再決定注音。",
          "選填成語時只看表面字義而忽略褒貶，例如把形容壞事的成語用在稱讚同學。"
        ],
        quickFormulas: [
          "讀古詩三步驟：圈景物（畫畫面）➔ 找季節時間線索 ➔ 體會詩人心情（喜／愁／思鄉）",
          "季節關鍵字：春（東風、桃花、柳綠）、夏（荷花、蟬鳴）、秋（楓紅、霜、菊花、月圓）、冬（雪、梅花、寒風）",
          "人物推論公式：看他說了什麼（語言）＋ 做了什麼（行動）＝ 推論個性特質"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上康軒國語・古典詩詞與藉景抒情講解",
            url: "https://www.youtube.com/results?search_query=%E5%BA%B7%E8%BB%92+%E4%BA%94%E4%B8%8A+%E5%9C%8B%E8%AA%9E+%E5%B1%B1%E4%B8%AD%E5%AF%84%E6%83%85+%E5%8F%A4%E8%A9%A9",
            type: "video",
            noLogin: true
          },
          {
            title: "教育部國語辭典簡編本（免登入查多音字、筆順與成語典故）",
            url: "https://dict.concised.moe.edu.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-chinese-u4": {
        unitId: "es-5-1-chinese-u4",
        summary: "第一次正式認識「議論文」！學會找出作者的主張（論點）和證據（論據），並分清楚設問修辭與標點用法。",
        keyPoints: [
          "議論文三要素：論點（作者想說服你的核心看法）、論據（用來證明看法的名人故事、自然現象、數據或名言）、論證（把論點和論據串連起來的說理過程）。",
          "一篇好的議論文常同時使用「舉例（正反面例子）」與「引用名言」，讓觀點更有說服力（如〈在挫折中成長〉舉 J.K.羅琳、仙人掌與伽利略名言）。",
          "設問修辭分三種：疑問（真的不知道，等待回答）、提問（自問自答，引起注意）、激問（答案藏在問句反面，語氣強烈）。",
          "做閱讀素養題時，先看題目關鍵字再回文章找「原句證據」，千萬不要只憑自己的猜測作答。"
        ],
        commonTraps: [
          "容易把「論點（主張）」和「論據（舉例）」搞混：記得例子只是幫忙證明的工具，不是整篇文章的中心主張。",
          "分辨提問與激問常出錯：看到後面立刻自己回答的就是「提問」；沒有寫出答案、但意思明顯相反的就是「激問」。",
          "修改語病時容易漏掉「前後矛盾」或「關聯詞搭錯」（例如把「雖然……但是……」誤寫成「雖然……所以……」）。"
        ],
        quickFormulas: [
          "議論文三兄弟：論點（我認為…）＋ 論據（因為有這個例子/名言…）＋ 論證（所以證明…）",
          "設問速記口訣：有問沒答真好奇＝疑問；自問自答吸目光＝提問；反話連篇不用答＝激問",
          "標點小提醒：並列詞語用頓號（、），引用名言用引號（「」），總說後分項解釋用冒號（：）"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上康軒國語・議論文結構與論點論據教學",
            url: "https://www.youtube.com/results?search_query=%E5%BA%B7%E8%BB%92+%E4%BA%94%E4%B8%8A+%E5%9C%8B%E8%AA%9E+%E5%9C%A8%E6%8C%AB%E6%8A%98%E4%B8%AD%E6%88%90%E9%95%B7+%E8%AD%B0%E8%AB%96%E6%96%87",
            type: "video",
            noLogin: true
          },
          {
            title: "教育部成語典（免登入查詢成語出處、近反義詞與例句）",
            url: "https://dict.idioms.moe.edu.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-math-u5": {
        unitId: "es-5-1-math-u5",
        summary: "異分母分數一定要先「通分」才能加減；整數四則運算記住「先括號、先乘除後加減」，善用分配律算得又快又準！",
        keyPoints: [
          "異分母分數相加減：先找分母的最小公倍數通分成「同分母」，再把分子相加減（分母保持不變！），最後記得化成帶分數或最簡分數。",
          "帶分數減法時，如果前面分數部分不夠減，要向整數部分「借 1」，把 1 換成與分母相同的假分數再減。",
          "整數四則運算順序：有括號先算括號內 ➔ 先乘除後加減 ➔ 同級運算由左而右依序算。",
          "善用運算規律（交換律、結合律、分配律與連減／連除性質）可以把難算的大數字湊成 100 或 1000，減少計算粗心！"
        ],
        commonTraps: [
          "分數加減最大的陷阱：直接把「分母加分母、分子加分子」（錯！一定要先通分，且分母絕對不能相加減）。",
          "帶分數借位減法時，常忘記原本的整數已經被借走 1，導致答案多出 1。",
          "寫成併式時忘記加括號，造成運算順序改變（例如該先相減再乘，沒加括號會變成先乘再減）。"
        ],
        quickFormulas: [
          "異分母加減口訣：找公倍 ➔ 變同母 ➔ 分子加減分母留 ➔ 約分帶分才交卷",
          "乘法分配律：a × c ＋ b × c ＝ (a ＋ b) × c；a × c － b × c ＝ (a － b) × c",
          "連除與連減性質：a ÷ b ÷ c ＝ a ÷ (b × c)；a － b － c ＝ a － (b ＋ c)"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上翰林數學・異分母分數加減與整數四則簡算",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E5%B0%8F+%E4%BA%94%E4%B8%8A+%E6%95%B8%E5%AD%B8+%E7%95%B0%E5%88%86%E6%AF%8D%E5%88%86%E6%95%B8%E5%8A%A0%E6%B8%9B+%E5%88%86%E9%85%8D%E5%BE%8B",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：分數基本概念與通分約分整理",
            url: "https://zh.wikipedia.org/wiki/%E5%88%86%E6%95%B8",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-math-u6": {
        unitId: "es-5-1-math-u6",
        summary: "背熟平行四邊形、三角形、梯形三大面積公式，並睜大眼睛找準「跟底邊互相垂直的高」，複合圖形用切割或填補就能秒解！",
        keyPoints: [
          "平行四邊形可以剪貼成長方形，所以面積＝底 × 高；兩個一模一樣的三角形或梯形可以拼成平行四邊形，所以三角形與梯形最後都要「÷ 2」。",
          "「底」和「高」一定要「互相垂直（形成 90° 直角）」！斜邊不是高，有時候高還會畫在圖形的外部（延長底邊上）。",
          "等底同高性質：只要兩個三角形（或兩個平行四邊形）的底一樣長、高一樣高，不管形狀多斜，面積都完全相等！",
          "計算複合圖形或鋪小路草地時，可以用「切割相加」、「大圖減空白」或「平移拼在一起」三種好方法。"
        ],
        commonTraps: [
          "算三角形和梯形面積時，十個小朋友有五個最常忘記最後要「÷ 2」！",
          "題目故意同時給出「底、高、斜邊」三個數字，誤拿「斜邊」去乘以底邊。",
          "逆算求高或求底時，忘記先把三角形（或梯形）面積「× 2」再除回去。"
        ],
        quickFormulas: [
          "平行四邊形面積 ＝ 底 × 高",
          "三角形面積 ＝ 底 × 高 ÷ 2（逆算：高 ＝ 面積 × 2 ÷ 底）",
          "梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2（逆算：高 ＝ 面積 × 2 ÷ (上底 ＋ 下底)）"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上翰林數學・平行四邊形、三角形與梯形面積",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E5%B0%8F+%E4%BA%94%E4%B8%8A+%E6%95%B8%E5%AD%B8+%E5%B9%B3%E8%A1%8C%E5%9B%9B%E9%82%8A%E5%BD%A2+%E4%B8%89%E8%A7%92%E5%BD%A2+%E6%A2%AF%E5%BD%A2+%E9%9D%A2%E7%A9%8D",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：常見多邊形面積公式對照",
            url: "https://zh.wikipedia.org/wiki/%E9%9D%A2%E7%A7%AF",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-math-u7": {
        unitId: "es-5-1-math-u7",
        summary: "時間乘除牢記 60 進位與 24 進位；多位小數加減只要「小數點對齊」就不怕；線對稱圖形對摺完全重合就對了！",
        keyPoints: [
          "時間換算基準：1 日＝24 小時、1 小時＝60 分鐘、1 分鐘＝60 秒。時間乘法滿 60（或 24）要進位；時間除法大單位餘數要換成小單位再加進去繼續除。",
          "遇到「時間 ÷ 時間（問最多做幾次／幾倍）」時，先把兩個時間全部換成相同的最小單位再相除，算出來的答案是「次數或倍數」（沒有時間單位）。",
          "多位小數（十分位 0.1、百分位 0.01、千分位 0.001）做直式加減時，務必「小數點上下對齊」，空位補 0 再算最保險。",
          "線對稱圖形沿著「對稱軸」對摺會完全重合：對稱邊等長、對稱角相等，且對稱點連線會被對稱軸「垂直平分」。"
        ],
        commonTraps: [
          "時間計算習慣用 100 進位（例如把 140 分鐘錯看成 1 小時 40 分，其實 140 分＝2 小時 20 分！）。",
          "常誤以為「一般平行四邊形」有對稱軸！其實拿一張平行四邊形紙怎麼對摺都無法完全重合，它有 0 條對稱軸。",
          "小數減法沒有在末位補 0（如 1.5 － 0.375 要先想成 1.500 － 0.375），導致借位錯誤。"
        ],
        quickFormulas: [
          "時間進退位：日➔時（×24）、時➔分（×60）、分➔秒（×60）；時間 ÷ 時間 ＝ 先化同單位再除",
          "小數加減口訣：小數點排排站，位數不夠後面補 0 慢慢算",
          "對稱軸數量速記：正方形 4 條、正三角形 3 條、長方形 2 條、等腰三角形 1 條、圓形無限多條、一般平行四邊形 0 條"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上數學・時間的乘除、多位小數與線對稱圖形",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E5%B0%8F+%E4%BA%94%E4%B8%8A+%E6%95%B8%E5%AD%B8+%E6%99%82%E9%96%93%E7%9A%84%E4%B9%98%E9%99%A4+%E7%B7%9A%E5%B0%8D%E7%A8%B1",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：反射對稱（線對稱圖形概念）",
            url: "https://zh.wikipedia.org/wiki/%E5%8F%8D%E5%B0%84%E5%B0%8D%E7%A8%B1",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-english-u3": {
        unitId: "es-5-1-english-u3",
        summary: "學會用英文聊放學後的休閒活動，並抓穩「do / does」和第三人稱單數動詞加 s/es 的黃金規則！",
        keyPoints: [
          "常用課後活動片語：play basketball/baseball（打籃球/棒球）、listen to music（聽音樂）、watch TV（看電視）、read comic books（看漫畫）、walk the dog（遛狗）、surf the Internet（上網）。",
          "詢問「你／你們放學後做什麼？」用 What do you do after school?；問「他／她」時助動詞要換成 does：What does he/she do after school?",
          "現在簡單式肯定句中，主詞是「第三人稱單數（he, she, it, 單數人名如 Amy）」時，動詞字尾要加 s 或 es（如 reads, plays, watches, listens）。",
          "Yes/No 問答要前後呼應：用 Do 問就用 do/don't 答；用 Does 問就用 does/doesn't 答！"
        ],
        commonTraps: [
          "最大魔王陷阱：疑問句前面已經出現 Does（如 Does Tom walk the dog?）時，後面的動詞一定要「打回原形」，千萬不能再寫 walks！",
          "容易漏寫固定搭配的小介系詞，例如 listen「to」music、surf「the」Internet、play basketball（球類前面「不」加 the）。",
          "主詞是第三人稱單數（如 My brother / Amy）的肯定句，常常忘記幫動詞加上 s 或 es。"
        ],
        quickFormulas: [
          "問你/你們：What do you do after school? ➔ I play basketball.",
          "問他/她：What does he/she do after school? ➔ He/She reads comic books.",
          "Does 照妖鏡口訣：句中只要出現 Does 或 doesn't，後面動詞立刻變回原形！"
        ],
        openResources: [
          {
            title: "YouTube 精選：翰林國小英語 Here We Go 5・課後活動與現在簡單式",
            url: "https://www.youtube.com/results?search_query=%E7%BF%B0%E6%9E%97+Here+We+Go+5+What+do+you+do+after+school",
            type: "video",
            noLogin: true
          },
          {
            title: "劍橋詞典繁中版（免登入聽單字真人發音與例句）",
            url: "https://dictionary.cambridge.org/zht/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-english-u4": {
        unitId: "es-5-1-english-u4",
        summary: "用「Whose」問這件衣物是誰的！只要盯緊物品是「單數（is / It's）」還是「複數（are / They're）」，加上所有格就能拿滿分！",
        keyPoints: [
          "詢問物品歸屬用疑問詞「Whose（誰的）」，千萬別和「Who（誰）」搞混！",
          "常見衣物與用品：單數類（cap, jacket, umbrella, workbook）；成對複數類（shoes, socks, glasses, gloves）通常以複數形式出現。",
          "所有格用法：my（我的）、your（你的）、his（他的）、her（她的），以及「人名 + 's」（如 Tom's cap 湯姆的帽子）。",
          "節慶文化祝福：感恩節（Thanksgiving，每年 11 月第四個星期四，吃火雞表達感謝）說 Happy Thanksgiving!；聖誕節（Christmas，12/25）說 Merry Christmas!"
        ],
        commonTraps: [
          "看到 glasses（眼鏡）、shoes（鞋子）、socks（襪子）常忘記它們是「複數」，要用 are these / are those 與 They're 搭配。",
          "把 Who's（＝Who is 誰是）和 Whose（誰的）拼混：問「誰的東西」一定是用 Whose！",
          "把主格和所有格搞混：例如誤寫成 It's she umbrella.（錯！名詞前面要用所有格 her umbrella）。"
        ],
        quickFormulas: [
          "單數歸屬：Whose cap is this/that? ➔ It's my / Tom's cap.",
          "複數歸屬：Whose shoes are these/those? ➔ They're her / Ben's shoes.",
          "單複數配對口訣：this / that 配 is / It's（近單遠單）；these / those 配 are / They're（近複遠複）"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上英語・Whose 所有格問答與衣物單字教學",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E5%B0%8F%E8%8B%B1%E8%AA%9E+Whose+cap+is+this+%E6%89%80%E6%9C%89%E6%A0%BC",
            type: "video",
            noLogin: true
          },
          {
            title: "Cool English 酷英網（國小英語免費字彙與節慶文化入口）",
            url: "https://www.coolenglish.edu.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-science-u3": {
        unitId: "es-5-1-science-u3",
        summary: "水溶液三大必考實驗：怎麼讓物質溶得快、用石蕊試紙與紫色高麗菜汁分辨酸中鹼，還有哪些水溶液會導電！",
        keyPoints: [
          "讓固體更快溶解的方法：提高水溫、充分攪拌、把固體弄碎（顆粒變細）。溶解後水溶液呈現均勻透明且靜置不會沉澱。",
          "石蕊試紙判讀：酸性讓「藍紙變紅」（紅紙不變）；鹼性讓「紅紙變藍」（藍紙不變）；中性讓「紅藍兩張都不變色」。",
          "天然指示劑「紫色高麗菜汁」變色：遇酸性（白醋、檸檬汁）變紅／粉紅色；遇中性（純水、糖水、食鹽水）維持紫色；遇鹼性（小蘇打水、石灰水、肥皂水）變藍綠或黃綠色。",
          "導電性（LED 通路實驗）：食鹽水、白醋、小蘇打水、檸檬汁可以導電讓 LED 發亮；純水（蒸餾水）與砂糖水「不能」導電！"
        ],
        commonTraps: [
          "很多人以為「只要是水溶液都能導電」，大錯特錯！「砂糖水」和「純水」都不會導電！",
          "記反石蕊試紙顏色：記得「酸紅鹼藍」——看最後變成什麼顏色，變紅就是酸、變藍就是鹼！",
          "把食鹽水誤判為鹼性或酸性：食鹽水是「中性」水溶液，但它可以導電喔！"
        ],
        quickFormulas: [
          "石蕊試紙口訣：酸紅（藍變紅）、鹼藍（紅變藍）、中性紅藍都沒變",
          "紫色高麗菜汁光譜：酸紅 ➔ 中紫 ➔ 鹼藍綠（強鹼偏黃）",
          "常見分類：酸（醋、檸檬汁、汽水）／中（純水、食鹽水、糖水）／鹼（小蘇打水、肥皂水、石灰水）"
        ],
        openResources: [
          {
            title: "LIS 情境科學教材（完全免登入・國小自然水溶液與酸鹼實驗影片）",
            url: "https://lis.org.tw/",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：酸鹼指示劑與石蕊試紙變色原理",
            url: "https://zh.wikipedia.org/wiki/%E9%85%B8%E7%A2%B1%E6%8C%87%E7%A4%BA%E5%8A%91",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-science-u4": {
        unitId: "es-5-1-science-u4",
        summary: "力能讓物體變形或改變運動！搞懂接觸力與超距力、彈簧伸長量規律、怎麼比誰跑得快，以及生活中的摩擦力應用。",
        keyPoints: [
          "力的兩種效應：① 改變物體形狀（捏黏土、壓海綿）；② 改變物體運動狀態（從靜止變移動、變快、變慢、停下或轉彎）。",
          "接觸力需要碰到物體才起作用（推力、拉力、彈力、摩擦力、風力）；超距力隔空就能作用（地球引力／重力、磁力、靜電力）。",
          "彈簧在彈性限度內，掛的砝碼越重，彈簧「伸長量」成規律增加（例如每掛 1 個砝碼多伸長 2 公分），可用來測量物體重量。",
          "摩擦力方向與運動方向相反，接觸面越粗糙摩擦力越大；鞋底紋路與防滑墊是「增加摩擦力」，加潤滑油與裝滾輪是「減少摩擦力」。"
        ],
        commonTraps: [
          "彈簧題最常考的陷阱：題目問的是「彈簧全長」還是「伸長量」？算全長一定要把「原本長度（原長）」加回去！",
          "比較運動快慢時搞反邏輯：相同距離下，花的時間「越少」代表跑得「越快」（不是時間越多越快！）。",
          "以為「摩擦力都是不好的」：其實走路、煞車、握筆寫字全都需要摩擦力，沒有摩擦力人連站都站不穩！"
        ],
        quickFormulas: [
          "彈簧全長 ＝ 原本長度 ＋ 伸長量（在彈性限度內，伸長量與物重成正比）",
          "比快慢兩招：相同距離 ➔ 時間短的快；相同時間 ➔ 距離長的快；都不同 ➔ 算每秒跑幾公尺（距離 ÷ 時間）",
          "摩擦力口訣：越粗糙越難滑（摩擦力大），越光滑越好滑（摩擦力小）"
        ],
        openResources: [
          {
            title: "YouTube 精選：康軒國小五上自然・力與運動、彈力與摩擦力實驗",
            url: "https://www.youtube.com/results?search_query=%E5%BA%B7%E8%BB%92+%E4%BA%94%E4%B8%8A+%E8%87%AA%E7%84%B6+%E5%8A%9B%E8%88%87%E9%81%8B%E5%8B%95+%E6%91%A9%E6%93%A6%E5%8A%9B",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：摩擦力概念與日常生活應用",
            url: "https://zh.wikipedia.org/wiki/%E6%91%A9%E6%93%A6%E5%8A%9B",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-social-u3": {
        unitId: "es-5-1-social-u3",
        summary: "17 世紀台灣登上世界舞台！記住荷蘭占南部、西班牙占北部，接著鄭成功驅荷軍屯（左營地名就是這樣來的！）與陳永華蓋孔廟。",
        keyPoints: [
          "荷蘭統治台灣南部（1624–1662）：在台南建「熱蘭遮城（安平古堡）」與「普羅民遮城（赤崁樓）」，引進黃牛、招募漢人種蔗稻，外銷蔗糖與鹿皮。",
          "荷蘭傳教士為了傳教，以羅馬拼音拼寫南部平埔族（西拉雅族）語言，留下「新港文書（番仔契）」，是台灣最早記錄原住民語言的文獻。",
          "西班牙統治台灣北部（1626–1642）：在基隆建「聖薩爾瓦多城」、在淡水建「聖多明哥城（紅毛城前身）」，後來被荷蘭人趕走。",
          "鄭氏時期（1662–1683）：鄭成功趕走荷蘭人並推動「寓兵於農」軍屯開墾（高雄左營、前鎮、右昌等地名由此而來）；鄭經與陳永華在台南興建「全台首學（台南孔廟）」，推廣漢人儒學教育與曬鹽技術。"
        ],
        commonTraps: [
          "常把荷蘭和西班牙占領的方位搞反：荷蘭在「南部（台南）」，西班牙在「北部（基隆、淡水）」。",
          "把熱蘭遮城和普羅民遮城現名弄混：熱蘭遮城＝安平古堡；普羅民遮城＝赤崁樓。",
          "誤以為台南孔廟是荷蘭人蓋的，或鄭成功本人蓋的：其實是「鄭經」時期由參軍「陳永華」倡議興建的！"
        ],
        quickFormulas: [
          "南荷北西速記：荷蘭在南（熱蘭遮＝安平古堡、普羅民遮＝赤崁樓、新港文書、糖與鹿皮）；西班牙在北（基隆、淡水紅毛城）",
          "鄭氏三關鍵：鄭成功（驅荷＋寓兵於農軍屯➔左營/前鎮地名）、鄭經＋陳永華（全台首學台南孔廟＋曬鹽）"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上翰林社會・大航海時代荷西與鄭氏台灣",
            url: "https://www.youtube.com/results?search_query=%E7%BF%B0%E6%9E%97+%E4%BA%94%E4%B8%8A+%E7%A4%BE%E6%9C%83+%E5%A4%A7%E8%88%AA%E6%B5%B7%E6%99%82%E4%BB%A3+%E9%84%AD%E6%B0%8F",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：臺灣荷西統治時期重點脈絡",
            url: "https://zh.wikipedia.org/wiki/%E8%87%BA%E7%81%A3%E8%8D%B7%E8%A5%BF%E7%B5%B1%E6%B2%BB%E6%99%82%E6%9C%9F",
            type: "note",
            noLogin: true
          }
        ]
      },

      "es-5-1-social-u4": {
        unitId: "es-5-1-social-u4",
        summary: "清代台灣從先民渡海開墾、蓋三大水圳和「一府二鹿三艋舺」起飛，到清末開港外銷茶糖樟腦、沈葆楨與劉銘傳推動現代化！",
        keyPoints: [
          "清初因擔心台灣成為反清基地，實施「渡台禁令」與「劃界封山」；但漢人仍冒著黑水溝風浪渡海拓墾（唐山過台灣），並興建三大水圳：台北「瑠公圳」、彰化「八堡圳」、高雄鳳山「曹公圳」。",
          "清代農商繁榮形成三大港口「一府（台南）二鹿（鹿港）三艋舺（台北萬華）」，商人組成商業公會「郊」從事兩岸貿易。",
          "清末開港通商（淡水、基隆、安平、打狗／高雄）後，「茶葉、蔗糖、樟腦」成為出口三寶，茶與樟腦帶動北台灣崛起；傳教士馬偕（北部拔牙建牛津學堂）與馬雅各（南部行醫）帶來現代醫療與教育。",
          "外力衝擊促使清廷積極治台：牡丹社事件後「沈葆楨」建億載金城、解除渡台禁令；中法戰爭後台灣正式「建省」，首任巡撫「劉銘傳」興建台灣第一條鐵路、郵政與電報。"
        ],
        commonTraps: [
          "三大水圳地點常配對錯：瑠公圳在台北、八堡圳在彰化、曹公圳在高雄鳳山（就在咱們高雄！）。",
          "容易混淆沈葆楨與劉銘傳的政績：沈葆楨＝牡丹社事件＋億載金城；劉銘傳＝中法戰爭後建省首任巡撫＋鐵路、郵政、電報。",
          "以為開港通商前就有大量茶葉樟腦外銷：其實清初主要輸出「稻米、蔗糖」，開港通商後才轉為「茶葉、蔗糖、樟腦」並讓經濟重心北移！"
        ],
        quickFormulas: [
          "三大水圳由北到南：北瑠公（台北）➔ 中八堡（彰化）➔ 南曹公（高雄鳳山）",
          "清代港口順序：一府（台南）➔ 二鹿（鹿港）➔ 三艋舺（萬華）（開發由南向北！）",
          "清末雙傑速記：牡丹社➔沈葆楨（億載金城）；中法戰➔台灣建省➔劉銘傳（鐵路＋郵政＋電報）"
        ],
        openResources: [
          {
            title: "YouTube 精選：國小五上翰林社會・清代台灣水圳貿易與清末現代化",
            url: "https://www.youtube.com/results?search_query=%E7%BF%B0%E6%9E%97+%E4%BA%94%E4%B8%8A+%E7%A4%BE%E6%9C%83+%E6%B8%85%E4%BB%A3%E5%8F%B0%E7%81%A3+%E5%8A%89%E9%8A%98%E5%82%B3",
            type: "video",
            noLogin: true
          },
          {
            title: "維基百科（免登入）：臺灣清治時期發展與現代化建設",
            url: "https://zh.wikipedia.org/wiki/%E8%87%BA%E7%81%A3%E6%B8%85%E6%B2%BB%E6%99%82%E6%9C%9F",
            type: "note",
            noLogin: true
          }
        ]
      }
    },

    // =========================================================================
    // 結構化期末評量互動選擇題庫（共 60 題：5科各 12 題，均勻涵蓋 11 個單元）
    // =========================================================================
    questions: [
      // ==================== 國語（康軒，12 題） ====================
      {
        id: "es51e2-chinese-01",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "古詩詞古今詞義與季節判讀",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "唐代詩人杜牧〈山行〉寫道：「停車坐愛楓林晚，霜葉紅於二月花。」請問詩中「坐」字的意思以及這首詩描寫的季節分別是什麼？",
        options: [
          "坐下來；春季",
          "因為；秋季",
          "乘坐；夏季",
          "安靜地；冬季"
        ],
        answerIndex: 1,
        explanation: "第一步看古今詞義：「停車坐愛楓林晚」的「坐」在古詩中是「因為」的意思，整句是指「因為喜愛傍晚的楓樹林而停下車來欣賞」。第二步找季節線索：「楓林」與「霜葉（經過秋霜染紅的楓葉）」都是標準的秋季景物，所以選「因為；秋季」。",
        trapTip: "讀古詩遇到常見字別直接照字面翻譯！「坐」在古文中常當「因為」解，看到楓紅與霜就知道是秋天。"
      },
      {
        id: "es51e2-chinese-02",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "古典詩詞藉景抒情與文轉圖",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒國語）",
        sourceUrl: "",
        stem: "讀完張繼〈楓橋夜泊〉：「月落烏啼霜滿天，江楓漁火對愁眠。姑蘇城外寒山寺，夜半鐘聲到客船。」下列哪一項最符合詩中的畫面與心情？",
        options: [
          "清晨陽光普照，詩人歡喜搭船出遊",
          "午後雷陣雨過後，詩人在寺廟熱鬧賞楓",
          "寒冷的深夜裡，詩人獨自躺在客船上，帶著孤單愁緒聽著遠處鐘聲",
          "春暖花開的黃昏，詩人與朋友在江邊釣魚聊天"
        ],
        answerIndex: 2,
        explanation: "運用「文轉圖」技巧抓關鍵詞：「月落、夜半」告訴我們時間是深夜；「霜滿天」點出秋夜寒意；「對愁眠」與「客船（作客他鄉的船）」直接說出詩人孤單發愁、難以入眠的心情，因此答案是「寒冷的深夜裡，詩人獨自躺在客船上，帶著孤單愁緒聽著遠處鐘聲」。",
        trapTip: "古詩閱讀題最愛考「時間」和「心情」！先圈出「夜半、愁、客船」這些關鍵詞，就能一眼鎖定答案。"
      },
      {
        id: "es51e2-chinese-03",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "成語典故與正確運用",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "小晴幫班上設計運動會海報，原本看起來有點單調，後來她在角落加上幾筆生動的彩帶線條，整張海報立刻亮眼起來！下列哪一個成語最適合用來形容這關鍵的幾筆？",
        options: [
          "畫蛇添足",
          "畫龍點睛",
          "守株待兔",
          "掩耳盜鈴"
        ],
        answerIndex: 1,
        explanation: "「畫龍點睛」源自南朝畫家張僧繇畫龍點上眼睛後龍就飛走的典故，用來比喻在關鍵地方加上一筆，使整體內容更生動傳神。「畫蛇添足」是指多此一舉反而弄巧成拙，意思剛好相反喔！",
        trapTip: "「畫龍點睛」是讚美關鍵加分，「畫蛇添足」是批評多此一舉，兩個只差幾個字但意思完全相反，考試超愛一起出現！"
      },
      {
        id: "es51e2-chinese-04",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "歷史人物成語典故配對",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒國語）",
        sourceUrl: "",
        stem: "越王勾踐戰敗後，每天睡在柴草上、吃飯前都先舔一口苦膽，提醒自己不忘恥辱，最後終於復國成功。這個歷史故事演變成了哪一個成語？",
        options: [
          "破釜沉舟",
          "聞雞起舞",
          "臥薪嘗膽",
          "負荊請罪"
        ],
        answerIndex: 2,
        explanation: "「臥薪」指睡在柴草上，「嘗膽」指舔苦膽，合起來就是「臥薪嘗膽」，比喻刻苦自勵、發憤圖強。其他選項典故：破釜沉舟（項羽）、聞雞起舞（祖逖）、負荊請罪（廉頗向藺相如道歉）。",
        trapTip: "把成語拆字記故事超好用：薪＝柴草、膽＝苦膽，一秒就能聯想到越王勾踐！"
      },
      {
        id: "es51e2-chinese-05",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "多音字讀音辨析",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "下列哪一個語詞中「重」字的讀音，與「重複」的「重」讀音相同？",
        options: [
          "重量",
          "重要",
          "重新",
          "慎重"
        ],
        answerIndex: 2,
        explanation: "「重複」的「重」表示再一次，讀作「ㄔㄨㄥˊ」。「重新」同樣表示再一次，讀作「ㄔㄨㄥˊ」；而「重量、重要、慎重」中的「重」都讀作「ㄓㄨㄥˋ」。",
        trapTip: "辨別「重」的讀音小訣竅：意思跟「再一次、層疊」有關念「ㄔㄨㄥˊ」；跟「輕重、要緊」有關念「ㄓㄨㄥˋ」。"
      },
      {
        id: "es51e2-chinese-06",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u3",
        publisher: "kangxuan",
        conceptTag: "人物刻畫與性格推論",
        difficulty: 1,
        sourceLabel: "108課綱五上期末精選（康軒國語）",
        sourceUrl: "",
        stem: "閱讀短文：「比賽前五分鐘，音響突然故障沒聲音了。全場慌成一團，只有小宇深吸一口氣，立刻拿起吉他笑著說：『沒關係，我來幫大家現場伴奏，照樣把歌好好唱完！』」從這段描寫中，最能看出小宇具有什麼特質？",
        options: [
          "粗心大意，忘記檢查器材",
          "愛出風頭，不顧隊友感受",
          "容易放棄，遇到困難就退縮",
          "冷靜沉著，懂得臨機應變"
        ],
        answerIndex: 3,
        explanation: "從小宇面對突發狀況時「深吸一口氣（冷靜）」以及「立刻拿吉他現場伴奏（提出解決辦法）」的動作和對話，可以推論他非常冷靜沉著、懂得臨機應變。",
        trapTip: "人物性格推論題要緊扣短文裡的「動作」與「對話」，不要自行腦補文中沒提到的負面動機喔！"
      },
      {
        id: "es51e2-chinese-07",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "議論文三要素（論點與論據）",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "在一篇談論〈在挫折中成長〉的議論文裡，作者提到：「《哈利波特》作者 J.K.羅琳曾被多家出版社退稿，但她不放棄，最後寫出風靡全球的作品。」這段事例在議論文中屬於哪一個要素？",
        options: [
          "論點（作者的核心主張）",
          "論據（用來支持主張的證據例子）",
          "結局（故事的收尾）",
          "摹寫（描寫視覺與聽覺的修辭）"
        ],
        answerIndex: 1,
        explanation: "議論文的「論點」是作者的核心看法（例如：勇敢面對挫折才能成長）；而舉出 J.K.羅琳遭退稿仍堅持成功的具體名人故事，是用來證明論點成立的證據，因此叫做「論據」。",
        trapTip: "口訣記起來：核心想法是「論點」，名人故事、自然例子或名言錦句都是用來幫忙撐腰的「論據」！"
      },
      {
        id: "es51e2-chinese-08",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "議論文說理策略與名言引用",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒國語）",
        sourceUrl: "",
        stem: "為什麼議論文的作者常常不只說道理，還會舉出名人故事、自然界植物（如沙漠裡的仙人掌）並引用科學家名言？",
        options: [
          "為了把文章字數湊滿，讓版面看起來很長",
          "因為作者忘記自己的主張是什麼",
          "透過多元且具體的論據，讓自己的觀點更有說服力",
          "只是為了教讀者自然科學知識，和文章主題無關"
        ],
        answerIndex: 2,
        explanation: "議論文最重要的目標就是「說服讀者認同你的看法」。如果只講空洞的道理，別人很難相信；搭配名人故事、自然實例與權威名言，就能從不同角度證明主張合理，大大提高說服力。",
        trapTip: "寫議論文作文時也可以學這一招：先亮出想法，再給 1 個故事例子＋ 1 句名言，分數立刻往上跳！"
      },
      {
        id: "es51e2-chinese-09",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "設問修辭辨析（提問／激問／疑問）",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "下列哪一個句子使用了設問修辭中的「提問（自問自答）」？",
        options: [
          "明天自然課要帶紫色高麗菜嗎？",
          "大家都在努力練習，你怎麼能輕易放棄呢？",
          "今天的夕陽像一顆紅通通的大橘子。",
          "遇到困難時，我們該如何面對？唯有保持冷靜、勇敢嘗試，才能找到出路。"
        ],
        answerIndex: 3,
        explanation: "「提問」的特徵是「自己發問、自己接著回答」，用來吸引讀者思考！正確選項先問「我們該如何面對？」，接著自己答「唯有保持冷靜…」，正是標準的提問。「要帶紫色高麗菜嗎？」是疑問，「怎麼能輕易放棄呢？」是激問（意思是你不該放棄），「夕陽像大橘子」則是譬喻。",
        trapTip: "看到問號別急著亂選！有自己寫出答案＝提問；語氣強烈、答案在反面＝激問；真的不知道答案＝疑問。"
      },
      {
        id: "es51e2-chinese-10",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "關聯複句與語病修改",
        difficulty: 1,
        sourceLabel: "108課綱五上期末精選（康軒國語）",
        sourceUrl: "",
        stem: "請選出下面「沒有語病」、關聯詞搭配最正確的句子：",
        options: [
          "與其坐在書桌前發呆，不如先拿起筆寫完第一題。",
          "雖然今天下著大雨，所以我們依然準時到校。",
          "只要努力讀書，因此就能收穫滿滿的知識。",
          "因為這本書非常有趣，但是我一口氣就看完了。"
        ],
        answerIndex: 0,
        explanation: "「與其……不如……」表示比較兩種選擇後，認為後者比較好，語意完全通順！其他選項搭錯關聯詞：「雖然」要配「但是」（不能配所以）；「只要」要配「就」；「因為」要配「所以」。",
        trapTip: "關聯詞好朋友要記牢：雖然／但是、因為／所以、只要／就、不但／而且、與其／不如！"
      },
      {
        id: "es51e2-chinese-11",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "標點符號精準運用",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒國語）",
        sourceUrl: "",
        stem: "在句子「奶奶笑著說□□桌上有蘋果□香蕉和芭樂，快拿去吃吧□□」的五個空格中，依序應該填入哪一組標點符號？",
        options: [
          "：「 、 ！」",
          "，「 ， 。」",
          "：『 、 。』",
          "；「 、 ？」"
        ],
        answerIndex: 0,
        explanation: "引出別人直接說的話，前面用冒號「：」和上引號「「」；並列的水果名稱「蘋果、香蕉」之間用頓號「、」；句尾帶有熱情語氣用驚嘆號「！」再接下引號「」」。因此選「：「 、 ！」」。",
        trapTip: "記得單引號「」要先用，只有在引號裡面還有另一層引用時，才會用到雙引號『』喔！"
      },
      {
        id: "es51e2-chinese-12",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "es-5-1-chinese-u4",
        publisher: "kangxuan",
        conceptTag: "多元閱讀素養與訊息檢索",
        difficulty: 2,
        sourceLabel: "108課綱五上期末素養題（康軒國語）",
        sourceUrl: "",
        stem: "閱讀圖書館公告：「【閱讀集點樂】活動期間為 12/1 至 12/31。凡借滿 5 本書（不含漫畫與過期雜誌）即可蓋 1 個章；集滿 3 個章可兌換精美書籤，每人每月限換 2 次。」請問小羽 12 月借了 3 本科學故事書、2 本歷史小說和 2 本漫畫書，她這次最多可以蓋幾個章？",
        options: [
          "0 個章",
          "1 個章",
          "2 個章",
          "3 個章"
        ],
        answerIndex: 1,
        explanation: "細心檢索公告條件：「不含漫畫與過期雜誌」，所以 2 本漫畫書不能算進來！符合條件的書有 3 本科學故事書＋ 2 本歷史小說＝ 5 本書。剛好借滿 5 本，可以蓋 1 個章。",
        trapTip: "閱讀素養題最愛在括號裡藏重要規則（如「不含漫畫」），讀題時一定要特別圈出括號內的條件！"
      },

      // ==================== 數學（翰林，12 題） ====================
      {
        id: "es51e2-math-01",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u5",
        publisher: "hanlin",
        conceptTag: "異分母分數加法與通分",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "小晴做水果果凍，用了 3/4 公升的蘋果汁和 5/6 公升的柳橙汁，請問這兩種果汁合起來共有多少公升？",
        options: [
          "8/10 公升",
          "1 又 5/12 公升",
          "1 又 7/12 公升",
          "1 又 1/2 公升"
        ],
        answerIndex: 2,
        explanation: "第一步找 4 和 6 的最小公倍數是 12。第二步通分：3/4 ＝ 9/12，5/6 ＝ 10/12。第三步相加：9/12 ＋ 10/12 ＝ 19/12 ＝ 1 又 7/12 公升。",
        trapTip: "千萬別把分母 4 和 6 直接相加變成 8/10！異分母分數一定要先通分，而且相加時分母保持不變喔。"
      },
      {
        id: "es51e2-math-02",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u5",
        publisher: "hanlin",
        conceptTag: "異分母帶分數借位減法",
        difficulty: 3,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "一條彩帶長 3 又 1/4 公尺，妹妹包裝禮物用掉了 1 又 5/6 公尺，請問這條彩帶還剩下多少公尺？",
        options: [
          "1 又 5/12 公尺",
          "2 又 7/12 公尺",
          "1 又 7/12 公尺",
          "2 又 5/12 公尺"
        ],
        answerIndex: 0,
        explanation: "第一步通分（4 和 6 的最小公倍數是 12）：3 又 3/12 － 1 又 10/12。第二步發現 3/12 不夠減 10/12，向整數 3 借 1 換成 12/12：變成 2 又 15/12 － 1 又 10/12。第三步整數減整數、分子減分子：2－1＝1，15/12－10/12＝5/12，答案是 1 又 5/12 公尺！",
        trapTip: "借 1 之後，原本的整數 3 一定要馬上劃掉改寫成 2，才不會算完多出 1 公尺喔！"
      },
      {
        id: "es51e2-math-03",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u5",
        publisher: "hanlin",
        conceptTag: "整數四則運算分配律簡算",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林數學）",
        sourceUrl: "",
        stem: "計算「136 × 25 ＋ 64 × 25」時，運用乘法分配律來巧算，請問正確答案是多少？",
        options: [
          "2500",
          "4500",
          "5000",
          "5200"
        ],
        answerIndex: 2,
        explanation: "觀察算式，前後兩項都有共同的「× 25」！用乘法分配律把 25 提出來：136 × 25 ＋ 64 × 25 ＝ (136 ＋ 64) × 25 ＝ 200 × 25 ＝ 5000，完全不用算複雜直式就能秒殺！",
        trapTip: "看到兩組乘法中間用加或減連起來、而且有「相同數字」時，優先想到乘法分配律，常能湊出整百或整千！"
      },
      {
        id: "es51e2-math-04",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u5",
        publisher: "hanlin",
        conceptTag: "整數四則併式與先乘除後加減",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "媽媽買了 4 盒草莓，每盒有 18 顆，全部平分給 6 位小朋友，每位小朋友吃掉 3 顆後，請問每人還剩下幾顆？哪一個併式與答案都正確？",
        options: [
          "4 × 18 ÷ 6 － 3 ＝ 9（顆）",
          "4 × 18 ÷ (6 － 3) ＝ 24（顆）",
          "(4 ＋ 18) ÷ 6 － 3 ＝ 1（顆）",
          "4 × (18 － 3) ÷ 6 ＝ 10（顆）"
        ],
        answerIndex: 0,
        explanation: "一步一步列式：先算總共有 4 × 18 ＝ 72 顆草莓，再平分給 6 人：72 ÷ 6 ＝ 12 顆，最後每人吃掉 3 顆：12 － 3 ＝ 9 顆。寫成一個併式就是 4 × 18 ÷ 6 － 3 ＝ 9，因為先乘除後加減，不需多加括號。",
        trapTip: "注意「4 × (18 － 3) ÷ 6」意思是每盒先吃掉 3 顆（共吃掉 12 顆），跟「每位小朋友吃掉 3 顆」不同喔！"
      },
      {
        id: "es51e2-math-05",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u6",
        publisher: "hanlin",
        conceptTag: "平行四邊形面積與底高辨識",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "一個平行四邊形的底邊長 14 公分，對應的高是 8 公分，另外一條斜邊長 10 公分。請問這個平行四邊形的面積是多少平方公分？",
        options: [
          "80 平方公分",
          "112 平方公分",
          "140 平方公分",
          "56 平方公分"
        ],
        answerIndex: 1,
        explanation: "平行四邊形面積 ＝ 底 × 對應的高 ＝ 14 × 8 ＝ 112 平方公分。斜邊長 10 公分和底邊不垂直，不能用來乘以底邊喔！",
        trapTip: "題目很愛故意多給一條「斜邊」來考驗你！永遠只找和底邊「互相垂直」的高來相乘。"
      },
      {
        id: "es51e2-math-06",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u6",
        publisher: "hanlin",
        conceptTag: "三角形面積逆算求高",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林數學）",
        sourceUrl: "",
        stem: "一塊三角形花圃的面積是 54 平方公尺，已知它的底邊長 12 公尺，請問這塊三角形花圃的高是多少公尺？",
        options: [
          "4.5 公尺",
          "6 公尺",
          "9 公尺",
          "18 公尺"
        ],
        answerIndex: 2,
        explanation: "因為三角形面積 ＝ 底 × 高 ÷ 2，所以把公式倒回去算：高 ＝ 面積 × 2 ÷ 底 ＝ 54 × 2 ÷ 12 ＝ 108 ÷ 12 ＝ 9 公尺。驗算一下：12 × 9 ÷ 2 ＝ 54 平方公尺，完全正確！",
        trapTip: "三角形逆算求高或求底時，千萬別忘記先把面積「× 2」，否則就會錯選成 4.5 公尺！"
      },
      {
        id: "es51e2-math-07",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u6",
        publisher: "hanlin",
        conceptTag: "梯形面積公式計算",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "一張梯形色紙的上底是 9 公分、下底是 15 公分、高是 10 公分，請問這張梯形色紙的面積是多少平方公分？",
        options: [
          "120 平方公分",
          "240 平方公分",
          "135 平方公分",
          "60 平方公分"
        ],
        answerIndex: 0,
        explanation: "套用梯形面積公式：(上底 ＋ 下底) × 高 ÷ 2 ＝ (9 ＋ 15) × 10 ÷ 2 ＝ 24 × 10 ÷ 2 ＝ 240 ÷ 2 ＝ 120 平方公分。",
        trapTip: "記得一定要先算括號裡的「上底＋下底」，而且最後絕對不要忘記「÷ 2」喔！"
      },
      {
        id: "es51e2-math-08",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u6",
        publisher: "hanlin",
        conceptTag: "複合圖形面積（扣除小路法）",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林數學）",
        sourceUrl: "",
        stem: "一塊長 20 公尺、寬 12 公尺的長方形草地，正中間開了一條寬 2 公尺、長 12 公尺且平行於寬邊的筆直小路，請問剩下的草地面積是多少平方公尺？",
        options: [
          "200 平方公尺",
          "216 平方公尺",
          "220 平方公尺",
          "240 平方公尺"
        ],
        answerIndex: 1,
        explanation: "方法一（大減小）：全部長方形面積 20 × 12 ＝ 240 平方公尺，扣掉小路面積 2 × 12 ＝ 24 平方公尺，剩下 240 － 24 ＝ 216 平方公尺。方法二（平移拼合）：把左右兩塊草地往中間靠攏，變成一個長 (20 － 2) ＝ 18 公尺、寬 12 公尺的長方形，18 × 12 ＝ 216 平方公尺！",
        trapTip: "草地開小路的題目用「平移拼在一起」超快，就算小路是斜斜的平行四邊形（底 2、高 12）也能用同一招算出來喔！"
      },
      {
        id: "es51e2-math-09",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u7",
        publisher: "hanlin",
        conceptTag: "時間的乘法與 60 進位",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "直笛隊每次團練需要 1 小時 35 分鐘，這週總共團練了 4 次，請問這週總共團練了多少時間？",
        options: [
          "5 小時 40 分鐘",
          "6 小時 10 分鐘",
          "6 小時 20 分鐘",
          "4 小時 40 分鐘"
        ],
        answerIndex: 2,
        explanation: "分開乘再進位：1 小時 × 4 ＝ 4 小時；35 分鐘 × 4 ＝ 140 分鐘。因為 1 小時 ＝ 60 分鐘，140 ÷ 60 ＝ 2 餘 20，所以 140 分鐘 ＝ 2 小時 20 分鐘。合起來是 4 ＋ 2 ＝ 6 小時 20 分鐘！",
        trapTip: "時間是 60 進位不是 100 進位！140 分鐘是 2 小時 20 分，千萬別看成 1 小時 40 分喔。"
      },
      {
        id: "es51e2-math-10",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u7",
        publisher: "hanlin",
        conceptTag: "時間的除法（時間除以時間求次數）",
        difficulty: 3,
        sourceLabel: "108課綱五上期末精選（翰林數學）",
        sourceUrl: "",
        stem: "學校創客教室的 3D 列印機印製 1 個小吊飾需要 2 分鐘 15 秒，如果連續印製 18 分鐘，最多可以印出幾個小吊飾？",
        options: [
          "6 個",
          "8 個",
          "9 個",
          "12 個"
        ],
        answerIndex: 1,
        explanation: "遇到「總時間 ÷ 每次時間」時，先全部化成最小的「秒」：2 分 15 秒 ＝ 2 × 60 ＋ 15 ＝ 135 秒；18 分鐘 ＝ 18 × 60 ＝ 1080 秒。再用 1080 ÷ 135 ＝ 8 個！（驗算：2 分 15 秒 × 4 ＝ 9 分鐘，所以 × 8 ＝ 18 分鐘，剛好 8 個！）",
        trapTip: "時間除以時間一定要先統一單位（都換成秒或都換成分）再相除，算出來的結果是「幾個」，不會有時間單位。"
      },
      {
        id: "es51e2-math-11",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u7",
        publisher: "hanlin",
        conceptTag: "多位小數加減計算",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林數學）",
        sourceUrl: "",
        stem: "一瓶礦泉水有 1.5 公升，小羽早上喝了 0.375 公升，下午又喝了 0.425 公升，請問這瓶水還剩下多少公升？",
        options: [
          "0.6 公升",
          "0.7 公升",
          "0.75 公升",
          "0.8 公升"
        ],
        answerIndex: 1,
        explanation: "先算一天共喝掉多少：0.375 ＋ 0.425 ＝ 0.800 ＝ 0.8 公升（利用連減性質一起加起來很好算！）。再用原本的水量減掉：1.5 － 0.8 ＝ 0.7 公升。",
        trapTip: "遇到連減多位小數時，先看後面兩個小數能不能湊成漂亮的整數或一位小數（0.375＋0.425＝0.8），算起來又快又不容易錯！"
      },
      {
        id: "es51e2-math-12",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "es-5-1-math-u7",
        publisher: "hanlin",
        conceptTag: "線對稱圖形對稱軸數量",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林數學）",
        sourceUrl: "",
        stem: "關於常見平面圖形的「對稱軸」數量，下列哪一個說法是「錯誤」的？",
        options: [
          "正方形有 4 條對稱軸",
          "正三角形有 3 條對稱軸",
          "一般長方形（長和寬不相等）有 2 條對稱軸",
          "一般的平行四邊形有 2 條對稱軸"
        ],
        answerIndex: 3,
        explanation: "正方形有 4 條（橫、直、兩條對角線）、正三角形有 3 條、一般長方形有 2 條（橫、直，對角線對摺不會重合）。而「一般的平行四邊形」不管怎麼對摺兩邊都無法完全重合，所以它是「0 條對稱軸」（不是線對稱圖形）！",
        trapTip: "「一般平行四邊形不是線對稱圖形（0 條對稱軸）」幾乎是每張五上期末考卷必出的超級經典題，一定要記熟！"
      },

      // ==================== 英語（翰林 Here We Go 5，12 題） ====================
      {
        id: "es51e2-english-01",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "課後休閒活動問答句型",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: What do you do after school?\nB: I ______ basketball with my friends.",
        options: [
          "play",
          "plays",
          "playing",
          "am play"
        ],
        answerIndex: 0,
        explanation: "問句用「What do you do after school?」詢問平常放學後的習慣活動，回答主詞是第一人稱「I」，直接接「原形動詞 play」就可以了！",
        trapTip: "I、you、we、they 當主詞的現在簡單式肯定句，動詞直接用原形，不可以加 s，也不可以同時寫 am 和原形動詞 play。"
      },
      {
        id: "es51e2-english-02",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "現在簡單式助動詞 do 與 does",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: What ______ Amy do after school?\nB: She watches TV and reads comic books.",
        options: [
          "do",
          "does",
          "is",
          "are"
        ],
        answerIndex: 1,
        explanation: "主詞「Amy」是單數女生（第三人稱單數＝she），而且句子裡有一般動詞「do（做）」，所以疑問句的助動詞要用「does」。",
        trapTip: "看到一般動詞問習慣，先看主詞：he / she / it / 單數人名就派「does」上場！"
      },
      {
        id: "es51e2-english-03",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "第三人稱單數動詞加 s/es",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "My brother ______ comic books after school every day.",
        options: [
          "read",
          "reads",
          "reading",
          "to read"
        ],
        answerIndex: 1,
        explanation: "主詞「My brother（我的哥哥／弟弟）」是第三人稱單數（he），現在簡單式肯定句中，一般動詞字尾要加 s，所以選「reads」。",
        trapTip: "看到「every day / after school」表示平常習慣，記得檢查主詞是不是第三人稱單數，是的話動詞要加 s 或 es！"
      },
      {
        id: "es51e2-english-04",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "Does 疑問句後接原形動詞",
        difficulty: 3,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: Does Tom ______ the dog every evening?\nB: Yes, he does.",
        options: [
          "walks",
          "walking",
          "walk",
          "to walk"
        ],
        answerIndex: 2,
        explanation: "這是最常考的文法陷阱！雖然主詞 Tom 是第三人稱單數，但句首已經有助動詞「Does」幫忙把 s/es 吸走了，後面的動詞一定要「打回原形」，所以要選「walk」！",
        trapTip: "牢記「Does 照妖鏡」：句子裡有 Does 或 doesn't，後面的動作一律變回原形，千萬別再加 s！"
      },
      {
        id: "es51e2-english-05",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "課後休閒活動動詞片語搭配",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "I like to listen ______ music and surf ______ Internet in my free time.",
        options: [
          "at；a",
          "in；the",
          "to；a",
          "to；the"
        ],
        answerIndex: 3,
        explanation: "兩個課本必背固定片語：「listen to music（聽音樂）」一定要搭配介系詞 to；「surf the Internet（上網）」一定要加定冠詞 the，因此答案是「to；the」。",
        trapTip: "背英語片語要整串一起念出聲音：「listen to music」、「surf the Internet」、「walk the dog」，考試就不會漏掉小字！"
      },
      {
        id: "es51e2-english-06",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u3",
        publisher: "hanlin",
        conceptTag: "現在簡單式 Yes/No 簡答",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: Does your sister play baseball after school?\nB: No, ______.",
        options: [
          "she isn't",
          "she don't",
          "she doesn't",
          "he doesn't"
        ],
        answerIndex: 2,
        explanation: "第一步看性別與代名詞：「your sister（你的姊姊／妹妹）」要用女生代名詞「she」。第二步看助動詞：問句用「Does」問，否定簡答也要用「doesn't」回答，合起來就是「No, she doesn't.」。",
        trapTip: "簡答兩步檢查法：① 男生用 he、女生用 she；② 用 Does 問就用 does/doesn't 答，不要不小心答成 isn't！"
      },
      {
        id: "es51e2-english-07",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "疑問詞 Whose（誰的）辨識",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: ______ cap is this?\nB: It's Kevin's cap.",
        options: [
          "Who",
          "Whose",
          "Where",
          "What"
        ],
        answerIndex: 1,
        explanation: "看答句是「It's Kevin's cap.（它是凱文的帽子）」，表示在回答這頂帽子是「誰的」，所以疑問詞要選「Whose（誰的）」。",
        trapTip: "「Who」問人是誰；「Whose」問東西是誰的，後面通常會緊跟著一個物品名詞（如 Whose cap / Whose shoes）！"
      },
      {
        id: "es51e2-english-08",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "單數物品歸屬回答（It's）",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: Whose jacket is that?\nB: ______ my jacket.",
        options: [
          "It's",
          "They're",
          "Is",
          "That are"
        ],
        answerIndex: 0,
        explanation: "問句中的「jacket（夾克）」和「is that」都是單數，回答單數物品要用「It's（＝It is）」，組成「It's my jacket.」。",
        trapTip: "單數問句（is this / is that）配單數回答（It's），單複數一致最不容易出錯！"
      },
      {
        id: "es51e2-english-09",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "複數衣物配件單字與 be 動詞搭配",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: Whose ______ are these?\nB: They're Mom's.",
        options: [
          "umbrella",
          "jacket",
          "glasses",
          "workbook"
        ],
        answerIndex: 2,
        explanation: "問句裡有複數動詞「are」和複數指示詞「these（這些）」，答句也是複數「They're」，所以空格必須選複數名詞「glasses（眼鏡）」。umbrella、jacket、workbook 都是單數！",
        trapTip: "眼鏡（glasses）、鞋子（shoes）、襪子（socks）在英文裡都是成雙成對的複數，後面要接 are these / are those 喔！"
      },
      {
        id: "es51e2-english-10",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "人稱所有格（my / your / his / her）",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "Look! This is Elsa's umbrella. It's ______ umbrella.",
        options: [
          "she",
          "her",
          "his",
          "my"
        ],
        answerIndex: 1,
        explanation: "Elsa 是女生名字，後面有名詞「umbrella（雨傘）」，所以空格要放「女生所有格（她的）」＝「her」。she 是主格（她），不能直接接名詞。",
        trapTip: "記好所有格家族：I➔my、you➔your、he➔his、she➔her，名詞前面一定要放所有格喔！"
      },
      {
        id: "es51e2-english-11",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "複數指示代名詞問答（are those / They're）",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "A: Whose socks are those?\nB: ______ Ben's socks.",
        options: [
          "It's",
          "This is",
          "That is",
          "They're"
        ],
        answerIndex: 3,
        explanation: "問句「Whose socks are those?」問的是複數的「那些襪子（socks）」，所以回答必須用複數主詞加動詞「They're（＝They are）」。",
        trapTip: "看到 socks、shoes、glasses 或 are these / are those，回答就立刻鎖定「They're」！"
      },
      {
        id: "es51e2-english-12",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "es-5-1-english-u4",
        publisher: "hanlin",
        conceptTag: "西方節慶文化與祝福用語",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林 Here We Go 5）",
        sourceUrl: "",
        stem: "Today is December 25th! People decorate Christmas trees and say \"______!\" to their family and friends.",
        options: [
          "Happy Halloween",
          "Happy Mother's Day",
          "Happy Moon Festival",
          "Merry Christmas"
        ],
        answerIndex: 3,
        explanation: "December 25th 是 12 月 25 日聖誕節，大家會裝飾聖誕樹（Christmas trees）並互道「Merry Christmas!（聖誕快樂！）」。",
        trapTip: "只有聖誕節最常搭配「Merry」說 Merry Christmas!，其他節慶大多用 Happy（如 Happy Thanksgiving! / Happy New Year!）。"
      },

      // ==================== 自然（康軒，12 題） ====================
      {
        id: "es51e2-science-01",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "影響固體溶解快慢的因素",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "小涵想讓一湯匙冰糖在水裡「最快」完全溶解，請問她採用下列哪一種做法效果最好？",
        options: [
          "把整塊大冰糖放進冰水裡，靜置不動",
          "把整塊大冰糖放進冷水裡，慢慢搖晃",
          "把冰糖敲成細粉放進冰水裡，不攪拌",
          "把冰糖敲成細粉放進熱水裡，並用湯匙攪拌"
        ],
        answerIndex: 3,
        explanation: "讓物質溶解得更快的三大法寶是：① 顆粒變細（增加接觸面積）、② 提高水溫（用熱水）、③ 攪拌。「敲成細粉放進熱水裡，並用湯匙攪拌」同時做到三個條件，溶解速度一定最快！",
        trapTip: "溶解加速三招「細、熱、攪」，遇到實驗題先檢查哪一組同時符合最多條件！"
      },
      {
        id: "es51e2-science-02",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "石蕊試紙判讀水溶液酸鹼性",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "在自然實驗課中，小琪把一滴未知水溶液分別滴在紅色石蕊試紙和藍色石蕊試紙上，結果發現「紅色石蕊試紙變成藍色，藍色石蕊試紙沒有變色」。這杯水溶液最可能是下列哪一種？",
        options: [
          "檸檬汁",
          "白醋",
          "小蘇打水",
          "砂糖水"
        ],
        answerIndex: 2,
        explanation: "石蕊試紙口訣「酸紅鹼藍」：讓紅色試紙變成藍色（藍紙不變），代表這杯水溶液是「鹼性」。選項中檸檬汁和白醋是酸性、砂糖水是中性，只有「小蘇打水」是鹼性！",
        trapTip: "不要死背原本什麼顏色，只要看「最後變成什麼顏色」：變紅＝酸性、變藍＝鹼性、都不變＝中性！"
      },
      {
        id: "es51e2-science-03",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "紫色高麗菜汁天然指示劑變色",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒自然）",
        sourceUrl: "",
        stem: "老師把紫色的「紫色高麗菜汁」分別滴入甲、乙、丙三杯透明液體中：甲杯變粉紅色、乙杯維持紫色、丙杯變成藍綠色。請問甲、乙、丙依序可能是哪三種水溶液？",
        options: [
          "甲：肥皂水、乙：白醋、丙：食鹽水",
          "甲：小蘇打水、乙：純水、丙：檸檬汁",
          "甲：砂糖水、乙：石灰水、丙：白醋",
          "甲：白醋、乙：食鹽水、丙：小蘇打水"
        ],
        answerIndex: 3,
        explanation: "紫色高麗菜汁變色規律：「酸紅、中紫、鹼藍綠」。甲變粉紅色＝酸性（白醋）；乙維持紫色＝中性（食鹽水）；丙變藍綠色＝鹼性（小蘇打水），完全符合「甲：白醋、乙：食鹽水、丙：小蘇打水」！",
        trapTip: "食鹽水和砂糖水都是「中性」的，滴進紫色高麗菜汁都會保持原來的紫色喔！"
      },
      {
        id: "es51e2-science-04",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "常見生活水溶液酸鹼分類",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "下列哪一組水溶液「全部都是中性」的？",
        options: [
          "純水、食鹽水、砂糖水",
          "純水、小蘇打水、石灰水",
          "檸檬汁、白醋、汽水",
          "食鹽水、肥皂水、砂糖水"
        ],
        answerIndex: 0,
        explanation: "純水、食鹽水、砂糖水滴在紅藍石蕊試紙上都不會變色，全都屬於「中性」水溶液。小蘇打水、石灰水、肥皂水是鹼性；檸檬汁、白醋、汽水是酸性。",
        trapTip: "生活記憶法：吃起來酸酸的（醋、檸檬、汽水）多為酸性；摸起來滑滑的清潔類（肥皂水、小蘇打水）多為鹼性；純水、鹽水、糖水是中性！"
      },
      {
        id: "es51e2-science-05",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "水溶液的導電性（LED 通路實驗）",
        difficulty: 3,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "利用電池、電線與發光二極體（LED）組成檢測電路，將兩根探針分別放進下列四杯水溶液中，請問放進哪一杯時 LED「不會」發亮？",
        options: [
          "食鹽水",
          "白醋",
          "小蘇打水",
          "砂糖水"
        ],
        answerIndex: 3,
        explanation: "食鹽水、白醋、小蘇打水都屬於能導電的水溶液，放進探針後會形成通路讓 LED 發亮；只有「砂糖水」和「純水（蒸餾水）」不能導電，LED 不會發亮！",
        trapTip: "導電實驗超級必考！記得「食鹽水（中性）會導電」，但「砂糖水（中性）和純水不會導電」，兩者都是中性卻不同喔！"
      },
      {
        id: "es51e2-science-06",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u3",
        publisher: "kangxuan",
        conceptTag: "酸鹼混合與實驗安全常識",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒自然）",
        sourceUrl: "",
        stem: "做水溶液實驗或在家打掃時，如果不小心把不明的強酸或強鹼清潔劑噴到皮膚上，應該立刻採取哪一種最正確的急救步驟？",
        options: [
          "趕快用另一種相反的強酸或強鹼淋上去中和",
          "立刻用大量流動的清水持續沖洗，並馬上告訴老師或大人",
          "用衛生紙輕輕擦乾就好，不用沖水",
          "塗上食用油把皮膚蓋起來"
        ],
        answerIndex: 1,
        explanation: "不小心沾到酸鹼液體時，千萬不可以拿另一種強酸或強鹼去淋（容易產生高熱造成二次灼傷！），唯一正確且安全的急救法是「立刻用大量清水持續沖洗」並告知大人送醫評估。",
        trapTip: "遇到強酸強鹼沾到皮膚：「大量清水沖洗」永遠是標準答案，絕對不能用酸鹼互沖！"
      },
      {
        id: "es51e2-science-07",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "接觸力與超距力的分辨",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "下列生活現象中，哪一種力的作用「不需要直接接觸物體（屬於超距力）」就能發生？",
        options: [
          "用力推開教室的拉門",
          "用手把海綿壓扁",
          "熟透的蘋果離開樹枝後，被地球引力拉向地面",
          "微風吹動風車旋轉"
        ],
        answerIndex: 2,
        explanation: "地球引力（重力）和磁力、靜電力一樣，不需要直接碰到物體就能產生作用，稱為「超距力」。推門、壓海綿、風（空氣流動接觸葉片）吹動風車都需要接觸，屬於接觸力。",
        trapTip: "別被「看不見的風」騙了！風是流動的空氣，有碰到風車葉片，所以風力是「接觸力」喔！"
      },
      {
        id: "es51e2-science-08",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "力的作用效應（形變與改變運動狀態）",
        difficulty: 1,
        sourceLabel: "108課綱五上期末精選（康軒自然）",
        sourceUrl: "",
        stem: "棒球場上，打擊手揮棒把迎面飛來的棒球擊向全壘打牆，這個現象主要表現出「力」的哪一種效應？",
        options: [
          "力可以改變物體的運動方向與快慢",
          "力可以讓物體產生磁力",
          "力可以改變物體的酸鹼性",
          "力可以讓物體完全不受重力影響"
        ],
        answerIndex: 0,
        explanation: "球原本朝打擊手飛來，被球棒施力擊中後立刻改變方向飛向外野，這正是「力可以改變物體的運動狀態（方向與快慢）」的經典例子！",
        trapTip: "力的兩大本領要分清：變扁變長＝改變「形狀」；變快變慢轉彎停下＝改變「運動狀態」。"
      },
      {
        id: "es51e2-science-09",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "彈簧伸長量與物重規律計算",
        difficulty: 3,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "一條彈簧沒有掛東西時「原本長度是 10 公分」。掛上 1 個 20 公克砝碼時，彈簧全長變成 12 公分；掛上 2 個同樣的砝碼時，全長變成 14 公分。請問在彈性限度內，掛上 4 個同樣的砝碼時，彈簧的「全長」會是多少公分？",
        options: [
          "8 公分",
          "16 公分",
          "18 公分",
          "20 公分"
        ],
        answerIndex: 2,
        explanation: "先找規律：原長 10 公分，掛 1 個變成 12 公分 ➔ 每掛 1 個砝碼「伸長 2 公分」。掛 4 個砝碼時，總伸長量 ＝ 4 × 2 ＝ 8 公分。最後題目問的是「全長」，一定要加上原長：10 ＋ 8 ＝ 18 公分！",
        trapTip: "看到彈簧計算題，一定要用筆把題目最後問的是「伸長量（8公分）」還是「全長（18公分）」圈起來，才不會掉進陷阱！"
      },
      {
        id: "es51e2-science-10",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "物體運動快慢的比較",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒自然）",
        sourceUrl: "",
        stem: "操場跑道上，小安花 10 秒跑了 50 公尺，小琪花 12 秒跑了 72 公尺，請問誰跑得比較快？",
        options: [
          "小安比較快，因為他花的時間比較少",
          "小琪比較快，因為她平均每秒跑 6 公尺，比小安的每秒 5 公尺快",
          "兩個人一樣快",
          "距離和時間都不同，完全無法比較"
        ],
        answerIndex: 1,
        explanation: "當距離和時間都不一樣時，可以算出「每秒跑幾公尺（距離 ÷ 時間）」來公平比較：小安 ＝ 50 ÷ 10 ＝ 每秒 5 公尺；小琪 ＝ 72 ÷ 12 ＝ 每秒 6 公尺。6 ＞ 5，所以小琪比較快！",
        trapTip: "別只看誰花的時間少！距離不一樣時，一定要換算成「1 秒跑幾公尺」才能真正分出勝負喔。"
      },
      {
        id: "es51e2-science-11",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "摩擦力與接觸面粗糙度實驗",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（康軒自然）",
        sourceUrl: "",
        stem: "自然課做「玩具車滑行實驗」時，將同一台玩具車從相同高度的斜坡滑下，結果在「瓷磚地板」上滑行最遠，在「毛巾鋪面」上滑行距離最短。這個實驗結果說明了什麼？",
        options: [
          "毛巾表面較粗糙，產生的摩擦力較大，讓車子較快停下來",
          "瓷磚表面較粗糙，產生的摩擦力較大",
          "摩擦力和接觸面的材質完全無關",
          "玩具車在毛巾上受到的地球引力變小了"
        ],
        answerIndex: 0,
        explanation: "摩擦力會阻礙物體前進。接觸面越粗糙（如毛巾），摩擦力越大，玩具車越快被擋住停下（滑行距離短）；接觸面越光滑（如瓷磚），摩擦力越小，車子就能滑得越遠。",
        trapTip: "實驗題記得「滑得越遠＝摩擦力越小（越光滑）；滑得越短＝摩擦力越大（越粗糙）」！"
      },
      {
        id: "es51e2-science-12",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "es-5-1-science-u4",
        publisher: "kangxuan",
        conceptTag: "生活中增加與減少摩擦力的設計",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（康軒自然）",
        sourceUrl: "",
        stem: "生活中有些設計是為了「增加摩擦力」，有些則是為了「減少摩擦力」。請問下列哪一個做法的目的和其他三項「不同」？",
        options: [
          "運動鞋底部刻出凹凸不平的紋路",
          "浴室地板鋪上防滑止滑墊",
          "拔河比賽時戴上表面有顆粒的手套",
          "在生鏽卡住的腳踏車鏈條上滴潤滑油"
        ],
        answerIndex: 3,
        explanation: "鞋底紋路、浴室防滑墊、拔河防滑手套都是為了「增加摩擦力」，避免滑倒或滑脫；只有「在腳踏車鏈條滴潤滑油」是為了「減少摩擦力」，讓鏈條轉動更順暢！",
        trapTip: "做這類「選出不同的一項」題目時，在每個選項旁邊輕輕寫個「增」或「減」，立刻就能挑出不一樣的那個！"
      },

      // ==================== 社會（翰林，12 題） ====================
      {
        id: "es51e2-social-01",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "大航海時代荷西來台目的",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "17 世紀大航海時代，荷蘭與西班牙等歐洲國家千里迢迢來到台灣建立據點，他們最主要的目的不包括下列哪一項？",
        options: [
          "以台灣作為東亞轉口貿易據點，與中國、日本進行商品貿易",
          "向台灣原住民族與當地居民傳播基督教或天主教",
          "取得台灣的蔗糖、鹿皮等物產外銷賺取利潤",
          "為了在台灣興建現代化的高鐵與國際機場"
        ],
        answerIndex: 3,
        explanation: "17 世紀大航海時代，歐洲國家來到台灣主要是為了東亞「轉口貿易（賺取利潤）」、取得鹿皮與蔗糖等物產，以及傳播宗教。高鐵與機場是現代才有的交通建設喔！",
        trapTip: "記住大航海時代荷西來台兩大關鍵字：「貿易（賺錢）」與「傳教」。"
      },
      {
        id: "es51e2-social-02",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "荷蘭在台南部據點與古蹟對應",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "荷蘭人統治台灣南部時期，曾在台南興建兩座重要城堡作為貿易與統治中心，至今仍保留成知名古蹟。請問「熱蘭遮城」與「普羅民遮城」分別對應今天的哪兩處古蹟？",
        options: [
          "安平古堡、赤崁樓",
          "紅毛城、億載金城",
          "赤崁樓、淡水紅毛城",
          "台南孔廟、安平古堡"
        ],
        answerIndex: 0,
        explanation: "荷蘭人在台南安平建「熱蘭遮城（今安平古堡）」作為海運貿易與防禦基地；後來又在台江內海東岸建「普羅民遮城（今赤崁樓）」作為行政中心。",
        trapTip: "小口訣：「熱安、普赤」——熱蘭遮城＝安平古堡，普羅民遮城＝赤崁樓，兩個都在台南！"
      },
      {
        id: "es51e2-social-03",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "荷蘭統治時期的新港文書",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林社會）",
        sourceUrl: "",
        stem: "荷蘭統治時期，傳教士在台南地區教導平埔族群（西拉雅族）使用羅馬拼音拼寫自己的母語，後來原住民用這種文字與漢人簽訂土地契約，被稱為「新港文書」。這項歷史文物最大的意義是什麼？",
        options: [
          "它是台灣原住民族最早留下的文字紀錄，見證多元族群交流",
          "它是荷蘭人用來向西班牙宣戰的軍事密函",
          "它是清朝皇帝頒布渡台禁令的官方詔書",
          "它是鄭成功用來訓練軍隊的兵法教材"
        ],
        answerIndex: 0,
        explanation: "台灣原住民族原本只有口傳語言而沒有文字，荷蘭傳教士用羅馬拼音拼寫西拉雅語，讓新港社等平埔族能用來書寫契約（新港文書／番仔契），成為台灣最早有系統記錄原住民語言的珍貴史料！",
        trapTip: "看到「新港文書（番仔契）」立刻連結：荷蘭時期＋羅馬拼音＋平埔族（西拉雅族）土地契約！"
      },
      {
        id: "es51e2-social-04",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "西班牙統治北台灣與據點",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "1626 年西班牙人為了與荷蘭人競爭東亞貿易，從菲律賓北上占領「台灣北部」，他們在下列哪兩個地區建立城堡並留下淡水「紅毛城」的前身？",
        options: [
          "高雄、屏東",
          "台南、嘉義",
          "基隆、淡水",
          "花蓮、台東"
        ],
        answerIndex: 2,
        explanation: "「南荷北西」！西班牙人占領台灣北部，在基隆和平島興建「聖薩爾瓦多城」，並在淡水興建「聖多明哥城」（後來荷蘭人趕走西班牙人並改建為今天的淡水紅毛城）。",
        trapTip: "記住「南荷北西」就不怕搞混：荷蘭在南部（台南），西班牙在北部（基隆、淡水）！"
      },
      {
        id: "es51e2-social-05",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "鄭成功軍屯制度與高雄左營地名由來",
        difficulty: 1,
        sourceLabel: "勝利國小五上期末參考（翰林社會・左營在地連結）",
        sourceUrl: "",
        stem: "鄭成功趕走荷蘭人後，為了讓大批軍隊有足夠糧食，推行「寓兵於農」政策，派軍隊到各地駐紮開墾農田。下列哪一組地名（包含我們所在的高雄左營！）就是當時軍隊屯墾留下的歷史印記？",
        options: [
          "左營、前鎮、右昌、新營",
          "花蓮、台東、玉里、關山",
          "淡水、基隆、宜蘭、羅東",
          "日月潭、阿里山、墾丁、綠島"
        ],
        answerIndex: 0,
        explanation: "鄭氏時期將軍隊編成不同鎮、營，派到南台灣各地開墾，因此台南、高雄留下許多帶有「營、鎮、衝（昌）」的地名，例如高雄的左營、右昌、前鎮、後勁，以及台南的新營、柳營等！",
        trapTip: "高雄小朋友最好記的一題！左營、前鎮、右昌、林鳳營，只要看到「營、鎮」大多跟鄭氏軍屯有關！"
      },
      {
        id: "es51e2-social-06",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u3",
        publisher: "hanlin",
        conceptTag: "鄭經與陳永華的文教建設（台南孔廟）",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林社會）",
        sourceUrl: "",
        stem: "鄭經繼位後，在參軍「陳永華」的輔佐下積極建設台灣，其中哪一項建設被稱為「全台首學」，為台灣奠定了漢人傳統教育的基礎？",
        options: [
          "台北牛津學堂",
          "台南孔廟",
          "淡水紅毛城",
          "安平億載金城"
        ],
        answerIndex: 1,
        explanation: "陳永華建議鄭經在台南興建台灣第一座孔廟（大門上方掛著「全臺首學」匾額），同時設立學校、推行科舉制度，讓漢人儒家文教在台灣扎根。",
        trapTip: "看到「全台首學」四個字，馬上對應：鄭經＋陳永華＋台南孔廟！"
      },
      {
        id: "es51e2-social-07",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "清初治台政策（渡台禁令與劃界封山）",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "清帝國剛把台灣納入版圖時，因為擔心台灣成為反清基地或發生族群衝突，採取了比較消極的統治方式。下列哪一項是當時清廷頒布的限制措施？",
        options: [
          "鼓勵大陸全家老小免費搭船移居台灣",
          "頒布「渡台禁令」限制漢人渡台，並「劃界封山」禁止漢人越界開墾原住民土地",
          "立刻在台灣興建火車鐵路與電報局",
          "開放基隆、淡水等四個港口與外國自由通商"
        ],
        answerIndex: 1,
        explanation: "清初採取「為防台而治台」的消極態度，頒布「渡台禁令」（須申請許可且一度禁止攜帶家眷）並設立「土牛溝／石碑」劃界封山，以防漢人與原住民族衝突。開港與鐵路都是清朝末年才發生的事！",
        trapTip: "清代台灣要分清楚「前期消極（渡台禁令、劃界封山）」和「後期積極（開港後、沈葆楨與劉銘傳現代化）」喔！"
      },
      {
        id: "es51e2-social-08",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "清代台灣三大水利工程（水圳分布）",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會・高雄在地連結）",
        sourceUrl: "",
        stem: "清代先民為了把乾旱土地變成豐收稻田，興建了著名的三大水圳。請問位於「高雄鳳山」、由鳳山知縣曹謹主持開鑿的水圳是哪一條？",
        options: [
          "瑠公圳",
          "八堡圳",
          "曹公圳",
          "嘉南大圳"
        ],
        answerIndex: 2,
        explanation: "清代三大水圳由北到南分別是：台北「瑠公圳」（郭錫瑠）、彰化「八堡圳」（施世榜）、高雄鳳山「曹公圳」（曹謹，引高屏溪水灌溉）。至於嘉南大圳是日治時期八田與一興建的喔！",
        trapTip: "三大水圳配對必考：台北瑠公、彰化八堡、高雄曹公；別把日治時期的嘉南大圳混進去！"
      },
      {
        id: "es51e2-social-09",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "一府二鹿三艋舺與郊商貿易",
        difficulty: 1,
        sourceLabel: "108課綱五上期末精選（翰林社會）",
        sourceUrl: "",
        stem: "清代俗諺「一府、二鹿、三艋舺」形容台灣三大繁榮的商業港口，其中「府、鹿、艋舺」依序是指今天的哪三個地方？",
        options: [
          "台南、彰化鹿港、台北萬華",
          "台中、新竹、基隆",
          "高雄、屏東、花蓮",
          "台南、淡水、高雄打狗"
        ],
        answerIndex: 0,
        explanation: "一府＝台灣府城（今台南）、二鹿＝彰化鹿港、三艋舺＝台北萬華。這句俗諺也正好反映出清代台灣漢人開發「由南向北」發展的歷史軌跡！",
        trapTip: "記住「一府二鹿三艋舺」是從南往北排：台南 ➔ 鹿港 ➔ 萬華，當時商人們還會組成「郊」做對渡貿易！"
      },
      {
        id: "es51e2-social-10",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "清末開港通商與出口三寶",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "1860 年代清末開港通商（開放淡水、基隆、安平、打狗四港）後，台灣哪三項商品成為外銷世界各地的主要經濟作物，並帶動北台灣快速繁榮？",
        options: [
          "鹿皮、稻米、鐵器",
          "茶葉、蔗糖、樟腦",
          "鳳梨、香蕉、電腦",
          "石油、黃金、絲綢"
        ],
        answerIndex: 1,
        explanation: "清末開港通商後，外銷三寶是「茶葉、蔗糖、樟腦」。其中茶葉和樟腦主要產於台灣中北部的丘陵與山地，經由淡水港大量出口，讓北台灣的經濟地位迅速超越南部！",
        trapTip: "對比記起來：清初輸往大陸主要是「米、糖」；清末開港外銷世界變成「茶、糖、樟腦」（北台灣靠茶和樟腦大起飛）！"
      },
      {
        id: "es51e2-social-11",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "清末西方傳教士的醫療與教育貢獻",
        difficulty: 2,
        sourceLabel: "108課綱五上期末精選（翰林社會）",
        sourceUrl: "",
        stem: "清末開港後，來自加拿大的「馬偕」牧師在北台灣淡水地區免費幫民眾拔牙、創辦「滬尾偕醫館」與「牛津學堂（理學堂大書院）」，並娶台灣女子為妻。他對台灣最主要的貢獻是哪一方面？",
        options: [
          "帶領軍隊趕走荷蘭人",
          "開鑿彰化八堡圳灌溉農田",
          "興建台灣第一條縱貫鐵路",
          "引進現代西式醫療與新式學校教育（含女子教育）"
        ],
        answerIndex: 3,
        explanation: "馬偕在北台灣（淡水）行醫拔牙、蓋滬尾偕醫館、創辦牛津學堂與淡水女學堂；而在南台灣（台南）則有馬雅各行醫、巴克禮創辦《台灣府城教會報》，他們共同引進了現代醫療與教育！",
        trapTip: "記住傳教士南北雙傑：北部「馬偕（淡水拔牙、牛津學堂）」，南部「馬雅各（台南行醫）與巴克禮（教會報）」！"
      },
      {
        id: "es51e2-social-12",
        stage: "es",
        grade: 5,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "es-5-1-social-u4",
        publisher: "hanlin",
        conceptTag: "清末沈葆楨與劉銘傳的現代化建設",
        difficulty: 2,
        sourceLabel: "勝利國小五上期末參考（翰林社會）",
        sourceUrl: "",
        stem: "中法戰爭後，清廷體認到台灣海防非常重要，於 1885 年宣布台灣正式「建省」，並任命誰擔任台灣首任巡撫，推動興建台灣第一條鐵路、郵政與電報等現代化建設？",
        options: [
          "鄭成功",
          "施世榜",
          "沈葆楨",
          "劉銘傳"
        ],
        answerIndex: 3,
        explanation: "台灣建省後的首任台灣巡撫是「劉銘傳」，他積極推動鐵路（基隆到台北、新竹）、郵政總局、電報線與電燈等現代化設施。而「沈葆楨」是在更早的牡丹社事件後來台，興建台南億載金城並解除渡台禁令喔！",
        trapTip: "別把沈葆楨和劉銘傳搞混！口訣：牡丹社➔沈葆楨（蓋億載金城）；中法戰爭➔台灣建省➔劉銘傳（蓋鐵路、郵政、電報）！"
      }
    ]
  };

  global.EXAM_BANK_ES = EXAM_BANK_ES;
})(typeof window !== "undefined" ? window : globalThis);
