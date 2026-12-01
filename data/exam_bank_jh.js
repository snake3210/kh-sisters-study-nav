/**
 * 國中一年級上學期・第二次段考（exam2）免登入速讀重點卡與段考題庫
 * 適用基準：高雄市立左營國中（108課綱｜國文翰林、英語翰林、數學南一、自然生物南一、社會康軒）
 * 掛載全域物件：window.EXAM_BANK_JH
 *
 * 涵蓋 11 個 exam2 核心單元（嚴格對應 data/curriculum.js 單元 ID）與 60 題經逐題驗算之段考級選擇題。
 */
(function (global) {
  "use strict";

  var EXAM_BANK_JH = {
    meta: {
      stage: "jh",
      grade: 7,
      semester: 1,
      examPeriod: "exam2",
      schoolRef: "高雄市立左營國中（國一上第二次段考）",
      updatedAt: "2026-12-01",
      sources: [
        {
          title: "108 課綱國民中學部定領域課程綱要（國語文、英語文、數學、自然科學、社會）",
          url: "https://teach.k12ea.gov.tw/"
        },
        {
          title: "高雄市立左營國中官方網站（教科書選用與定期評量公告參考）",
          url: "https://www.tyjh.kh.edu.tw/"
        },
        {
          title: "Tcool 中小學題庫網（高雄市國中公開段考命題趨勢參考）",
          url: "https://www.tcool.cc/"
        },
        {
          title: "LIS 情境科學教材（108 課綱國中生物免登入開放教材）",
          url: "https://lis.org.tw/"
        },
        {
          title: "全國法規資料庫《性別平等教育法》與中央氣象署公開氣候資料",
          url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0080067"
        }
      ]
    },

    // =========================================================================
    // 一、11 個 exam2 單元免登入速讀重點卡
    // =========================================================================
    studyNotes: {
      "jh-7-1-chinese-u4": {
        unitId: "jh-7-1-chinese-u4",
        summary: "掌握《論語》語錄體特色與通假字，讀懂孔子與曾子談「學思並重、自省修身、持之以恆、孝敬為本」的核心精神。",
        keyPoints: [
          "《論語》由孔子弟子及再傳弟子記錄整理，並非孔子親作，屬「語錄體」；與《大學》、《中庸》、《孟子》合稱「四書」。",
          "曾子「吾日三省吾身」三核心：替人辦事要盡「忠」、交友要守「信」、老師傳授的學業要「習」（複習實踐）。",
          "「譬如為山，未成一簣，止，吾止也」以堆土成山對比平地起土，強調學習成敗操之在己，不可功虧一簣。",
          "子游問孝指出「不敬，何以別乎」，點出孝順的本質在於發自內心的「敬」，而不僅止於衣食奉養。",
          "「學而不思則罔，思而不學則殆」與「溫故而知新」強調求學必須思考與複習並重。"
        ],
        commonTraps: [
          "「不亦說乎」的「說」通「悅」，讀音為「ㄩㄝˋ」（喜悅），不可讀成 ㄕㄨㄛ。",
          "「吾日三省吾身」的「三」是虛數（指多次），「省」讀 ㄒㄧㄥˇ（反省）；「傳不習乎」的「傳」讀 ㄓㄨㄢˋ，名詞，指老師傳授的學業。",
          "「簣」讀 ㄎㄨㄟˋ，指盛土的竹筐，成語「功虧一簣」由此而來，常考字形與字音改錯。"
        ],
        quickFormulas: [
          "四書口訣：大（大學）、中（中庸）、論（論語）、孟（孟子）。",
          "三省核心：謀人「忠」、交友「信」、師傳「習」。",
          "通假必背：說＝悅（ㄩㄝˋ）、女＝汝（ㄖㄨˇ，你）、識＝誌（ㄓˋ，記住）。"
        ],
        openResources: [
          {
            title: "YouTube 免登入速讀：國一上翰林《論語選》文意與段考重點",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E8%AB%96%E8%AA%9E%E9%81%B8+%E7%BF%B0%E6%9E%97+%E6%AE%B5%E8%80%83%E9%87%8D%E9%BB%9E",
            type: "video",
            noLogin: true
          },
          {
            title: "教育部國語辭典簡編本（免登入秒查古文形音義與通假）",
            url: "https://dict.concised.moe.edu.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-chinese-u5": {
        unitId: "jh-7-1-chinese-u5",
        summary: "從朱自清〈背影〉學會倒敘、細節描寫與倒反抒情，並從王溢嘉〈音樂家與職籃巨星〉掌握夾敘夾議與舉例論證。",
        keyPoints: [
          "〈背影〉採「倒敘法」開頭破題，透過四次描寫「背影」與四次「流淚」貫串全文，文末以父親來信首尾呼應。",
          "〈背影〉最經典的動作描寫為買橘子時「攀、縮、微傾」，以平實白描展現深沉內斂的父愛。",
          "作者自稱「聰明過分」、「太聰明了」是「倒反（反諷）」修辭，表達對當時年少輕狂、嫌棄父親的深深愧疚。",
          "〈音樂家與職籃巨星〉屬「夾敘夾議」的議論文，並舉「天分高的鋼琴家魯賓斯坦」與「早年身材受限的職籃巨星麥可·喬丹」為證，強調成功關鍵在於「苦練」。"
        ],
        commonTraps: [
          "〈背影〉中「大去之期不遠」的「大去」是死亡的委婉詞（婉曲修辭），不是指遠行或出差。",
          "「心無旁騖」的「騖」音 ㄨˋ（不可寫成「驚」或「鶩」），指專心一意；「臨渴掘井／臨陣磨槍」比喻事到臨頭才準備，與「未雨綢繆」意思相反。",
          "〈音樂家與職籃巨星〉並非否定天分，而是反對「唯天才論」，主張天分仍須靠後天苦練才能發光。"
        ],
        quickFormulas: [
          "〈背影〉四淚記憶：慘淡悲淚 ➔ 買橘感動淚 ➔ 離別惆悵淚 ➔ 讀信思親淚。",
          "〈音樂家與職籃巨星〉論證公式：天分型（魯賓斯坦）＋逆境型（麥可·喬丹）＝苦練是成功不二法門。"
        ],
        openResources: [
          {
            title: "YouTube 免登入速讀：國一上翰林〈背影〉＆〈音樂家與職籃巨星〉解析",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E8%83%8C%E5%BD%B1+%E9%9F%B3%E6%A8%82%E5%AE%B6%E8%88%87%E8%81%B7%E7%B1%83%E5%B7%A8%E6%98%9F+%E7%BF%B0%E6%9E%97",
            type: "video",
            noLogin: true
          },
          {
            title: "教育部成語典（免登入查詢課文成語典故與正誤用法）",
            url: "https://dict.idioms.moe.edu.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-english-u2": {
        unitId: "jh-7-1-english-u2",
        summary: "精準駕馭祈使句（含 Don't / Let's）、受格代名詞、地方介系詞與 There is / There are 存在句型。",
        keyPoints: [
          "祈使句省略主詞 you，以「原形動詞」開頭；若接形容詞或名詞，必須加原形 Be 動詞（如 Be quiet. / Don't be late.）。",
          "Let's + 原形動詞表示「我們一起…吧」，其否定形為「Let's not + 原形動詞」（如 Let's not run here.）。",
          "動詞與介系詞後面一律使用「受格代名詞」（me, you, him, her, it, us, them），不可用主格或所有格。",
          "常見地方介系詞：in（裡面）、on（表面）、under（正下方）、next to（緊鄰）、in front of（前面）、behind（後面）、between A and B（在兩者之間）。",
          "There is / There are 表示「某地有…」，單複數依緊接在後的名詞決定（就近原則），絕不可寫成 There have。"
        ],
        commonTraps: [
          "Please 放句首時後面「不可加逗點」（Please open the door.）；放句尾時前面「必須加逗點」（Open the door, please.）。",
          "稱呼語（人名）放在句首或句尾都必須用逗點隔開，且後方動詞仍須維持原形（Tom, open the door. 不可加 s）。",
          "There is a pen and two books on the desk. 因第一個名詞 a pen 為單數，故用 There is；且英文「某地有…」絕對不能用 There have / There has。"
        ],
        quickFormulas: [
          "祈使句公式：原形V / Don't + 原形V / Be + Adj / Don't be + Adj / Let's (not) + 原形V。",
          "受格口訣：動介後面放受格（like him / look at us / between you and me）。",
          "存在句口訣：某地有東西用 There is/are，看最近的名詞定單複！"
        ],
        openResources: [
          {
            title: "YouTube 免登入文法課：國一上英文 祈使句・地方介系詞・There is/are",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E8%8B%B1%E6%96%87+%E7%A5%88%E4%BD%BF%E5%8F%A5+There+is+are+%E4%BB%8B%E7%B3%BB%E8%A9%9E",
            type: "video",
            noLogin: true
          },
          {
            title: "劍橋英漢辭典（免登入查單字發音、詞性與例句）",
            url: "https://dictionary.cambridge.org/zht/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-english-u3": {
        unitId: "jh-7-1-english-u3",
        summary: "熟練 What day / What time 問答、時間介系詞 at/on/in 區分，以及現在進行式 Be + V-ing 拼字與問答。",
        keyPoints: [
          "詢問星期用「What day is today?（It's Tuesday.）」；詢問幾點鐘用「What time is it?（It's seven thirty.）」。",
          "時間介系詞精準分工：at＋明確時刻（at 7:30, at noon）、on＋星期／特定日期／特定日的早午晚（on Monday, on Sunday morning）、in＋年／月／季節／泛指早午晚（in the morning）。",
          "現在進行式結構為「主詞 + am/is/are + V-ing」，表示說話當下正在進行的動作，常與 now, right now, Look!, Listen! 連用。",
          "動詞加 -ing 四大拼字規則：直接加 -ing（playing）、字尾不發音 e 去 e 加 -ing（writing, dancing）、短母音＋單子音重複字尾加 -ing（running, swimming, sitting）、ie 改 y 加 -ing（lying）。"
        ],
        commonTraps: [
          "「在星期日早上」因指定了星期日，介系詞必須用 on（on Sunday morning），不能受 morning 誤導而選 in。",
          "現在進行式最常漏寫 Be 動詞（誤寫成 He playing），或簡答時誤用助動詞 do/don't（Are they studying? No, they aren't.）。",
          "字尾為 y 的動詞直接加 -ing（studying, playing），不可去 y；字尾非重音或長母音不重複字尾（eating, reading）。"
        ],
        quickFormulas: [
          "時間介系詞金字塔：at 點鐘 ＜ on 星期與特定日 ＜ in 月年季與早午晚。",
          "現在進行式公式：Be (am/is/are) + V-ing；疑問把 Be 移句首，否定在 Be 後加 not。"
        ],
        openResources: [
          {
            title: "YouTube 免登入文法課：國一上英文 時間介系詞 at/on/in 與現在進行式",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E8%8B%B1%E6%96%87+%E7%8F%BE%E5%9C%A8%E9%80%B2%E8%A1%8C%E5%BC%8F+%E6%99%82%E9%96%93%E4%BB%8B%E7%B3%BB%E8%A9%9E",
            type: "video",
            noLogin: true
          },
          {
            title: "Tcool 中小學題庫網（免登入瀏覽國一英語段考卷）",
            url: "https://www.tcool.cc/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-math-u2": {
        unitId: "jh-7-1-math-u2",
        summary: "精熟倍數判別法與標準分解式，秒殺最大公因數（分裝切割）與最小公倍數（週期拼磚）應用題。",
        keyPoints: [
          "倍數判別法：2 看個位偶數、3 與 9 看各位數字和、4 看末兩位、5 看個位 0 或 5、11 看「奇數位和與偶數位和之差為 0 或 11 的倍數」。",
          "質數是正因數恰有 1 與自己的大於 1 整數（2 是最小且唯一的偶數質數；1 不是質數也不是合數）。",
          "標準分解式將質因數由小到大排列並寫成次方連乘；若 N = p^a × q^b，則正因數總個數為 (a+1)(b+1)。",
          "由標準分解式求 G.C.D. 取「共同質因數的較小次方」；求 L.C.M. 取「所有質因數的較大次方」。",
          "應用題判讀：「平分／分裝／裁切最大正方形」找最大公因數（餘數先減、不足數先加）；「拼大正方形／同時出發再相遇」找最小公倍數。"
        ],
        commonTraps: [
          "誤以為「1 是質數」或「互質的兩數一定都是質數」（反例：8 與 9 皆為合數，但最大公因數為 1，仍互質）。",
          "拼正方形磁磚求片數時，誤將長與寬的倍數「相加」而非「相乘」（正確：長放幾塊 × 寬放幾塊）。",
          "餘數分裝題算出最大公因數後，忘記檢查「人數（除數）必須大於餘數」。"
        ],
        quickFormulas: [
          "G.C.D.（最大公因數）：找「共有」質因數，取「較小」指數。",
          "L.C.M.（最小公倍數）：找「所有」質因數，取「較大」指數。",
          "正因數個數公式：N = p^a × q^b × r^c ➔ 個數＝(a＋1)(b＋1)(c＋1)。"
        ],
        openResources: [
          {
            title: "YouTube 免登入教學：國一上南一數學 標準分解式・最大公因數・最小公倍數",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E6%95%B8%E5%AD%B8+%E6%A8%99%E6%BA%96%E5%88%86%E8%A7%A3%E5%BC%8F+%E6%9C%80%E5%A4%A7%E5%85%AC%E5%9B%A0%E6%95%B8+%E6%9C%80%E5%B0%8F%E5%85%AC%E5%80%8D%E6%95%B8",
            type: "video",
            noLogin: true
          },
          {
            title: "Tcool 中小學題庫網（國一上數學二段歷屆試題參考）",
            url: "https://www.tcool.cc/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-math-u2b": {
        unitId: "jh-7-1-math-u2b",
        summary: "零失誤處理負分數四則混合計算、帶分數拆項簡算與同底數指數律，守住二段計算大魔王關卡。",
        keyPoints: [
          "負分數加減：去括號牢記「負負得正」，同分母分數優先用結合律配對湊整數，大幅降低通分計算量。",
          "負分數乘除：先判斷整體正負號（奇數個負號為負、偶數個負號為正），帶分數務必先化為假分數，除法改乘倒數並先約分。",
          "基本指數律（a ≠ 0）：a^m × a^n = a^(m+n)、a^m ÷ a^n = a^(m-n)、(a^m)^n = a^(m×n)、(a×b)^n = a^n × b^n。",
          "零次方規則：任何非零數的 0 次方恆等於 1（如 (-5/8)⁰ = 1，但 0⁰ 無意義）。"
        ],
        commonTraps: [
          "帶分數的負號屬於整個帶分數！例如 －2又1/4 ＝ －(2 ＋ 1/4) ＝ －9/4，絕非 －2 ＋ 1/4。",
          "混淆 (a^m)^n 與 a^(m^n)：前者指數相乘 (3²)⁴ = 3⁸，後者先算上方次方 3^(2⁴) = 3¹⁶。",
          "混淆 －(－1/2)² 與 (－1/2)²：偶數次方先將括號內變正，再受括號外負號影響，故 －(－1/2)² = －1/4。"
        ],
        quickFormulas: [
          "乘除四步驟：定正負 ➔ 帶化假 ➔ 除改乘倒數 ➔ 約分再相乘。",
          "指數律四核心：乘相加、除相減、次方再次方用相乘、非零零次方等於 1。"
        ],
        openResources: [
          {
            title: "YouTube 免登入教學：國一上南一數學 負分數四則運算與指數律",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E6%95%B8%E5%AD%B8+%E8%B2%A0%E5%88%86%E6%95%B8%E5%9B%9B%E5%89%87%E9%81%8B%E7%AE%97+%E6%8C%87%E6%95%B8%E5%BE%8B",
            type: "video",
            noLogin: true
          },
          {
            title: "Tcool 中小學題庫網（南一版國一數學二段練習）",
            url: "https://www.tcool.cc/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-science-u3": {
        unitId: "jh-7-1-science-u3",
        summary: "釐清碘液／本氏液檢測條件、酵素低溫抑制與高溫變性差異，以及光合作用光反應、碳反應與實驗步驟。",
        keyPoints: [
          "產生熱量的養分：醣類（4 大卡/g）、蛋白質（4 大卡/g）、脂質（9 大卡/g）；水、礦物質、維生素不產生熱量。",
          "澱粉檢測用「碘液」（常溫下由黃褐色變藍黑色）；葡萄糖檢測用「本氏液」（必隔水加熱，依濃度由藍→綠→黃→橙→紅）。",
          "酵素主要成分為蛋白質，具專一性與重複使用性，活性受溫度與酸鹼度（pH）影響：低溫僅暫停活性（回溫可恢復），高溫會永久變性失活。",
          "光合作用分為「光反應」（葉綠體利用光能分解水，釋放氧氣）與「碳反應」（利用光反應能量將二氧化碳合成葡萄糖並產生水）。",
          "光合作用實驗四步：沸水軟化 ➔ 酒精隔水加熱去葉綠素（防起火）➔ 清水漂洗 ➔ 滴碘液測澱粉。"
        ],
        commonTraps: [
          "本氏液一定要「隔水加熱」才會變色；碘液「不需要加熱」，別把兩個條件搞混！",
          "酒精隔水加熱的原因是「酒精易燃，直接加熱會起火」，不是為了提高沸點。",
          "植物活細胞「24 小時（白天與晚上）都在進行呼吸作用」，只是白天光合作用速率大於呼吸作用，淨效果表現為吸 CO₂、放 O₂。"
        ],
        quickFormulas: [
          "熱量速算：總大卡＝醣類(g)×4 ＋ 蛋白質(g)×4 ＋ 脂質(g)×9。",
          "本氏液變色順序（糖濃度由低到高）：藍（無）➔ 綠 ➔ 黃 ➔ 橙 ➔ 紅（極高）。",
          "酵素溫度口訣：低溫睡著叫得醒，高溫煮熟救不回！"
        ],
        openResources: [
          {
            title: "LIS 情境科學教材（免登入免費看：酵素與光合作用科學史）",
            url: "https://lis.org.tw/",
            type: "video",
            noLogin: true
          },
          {
            title: "YouTube 免登入總複習：國一上生物 養分檢測・酵素・光合作用",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E7%94%9F%E7%89%A9+%E9%A4%8A%E5%88%86+%E9%85%B5%E7%B4%A0+%E5%85%89%E5%90%88%E4%BD%9C%E7%94%A8+%E6%AE%B5%E8%80%83",
            type: "video",
            noLogin: true
          }
        ]
      },

      "jh-7-1-science-u4": {
        unitId: "jh-7-1-science-u4",
        summary: "串聯人體消化器官分工、植物維管束運輸與年輪成因，以及心臟四腔室與體／肺循環的充減氧血路徑。",
        keyPoints: [
          "養分開始分解部位：澱粉在「口腔」（唾液）、蛋白質在「胃」（胃液）、脂質在「小腸」（胰液＋膽汁乳化）；「小腸絨毛」是養分吸收主場所。",
          "肝臟製造膽汁並儲存在膽囊，經導管注入小腸；膽汁「不含消化酵素」，僅負責將大油滴乳化成小油滴。",
          "雙子葉莖維管束排列為「內木外韌」，中間為形成層；木質部單向由下往上送水與礦物質，韌皮部雙向運送養分。",
          "血管比較：動脈管壁最厚有脈搏、靜脈管壁較薄具瓣膜防倒流（抽血處）、微血管僅一層細胞厚負責物質交換。",
          "肺循環：右心室 → 肺動脈（減氧血）→ 肺部微血管（變充氧血）→ 肺靜脈（充氧血）→ 左心房；體循環：左心室 → 主動脈 → 全身微血管 → 上下大靜脈 → 右心房。"
        ],
        commonTraps: [
          "「肺動脈」流的是減氧血、「肺靜脈」流的是充氧血！動靜脈是依血流方向（離開心臟＝動脈、回到心臟＝靜脈）定義，並非依含氧量。",
          "環狀剝皮切斷的是樹皮內的「韌皮部」，真正死因是根部拿不到葉片送來的養分而餓死，最後才無法吸水。",
          "食物「不會」經過肝臟與胰臟！肝臟與胰臟屬消化腺，是靠導管將消化液送到小腸。"
        ],
        quickFormulas: [
          "養分首站口訣：口澱、胃蛋、小腸脂（小腸全能都可消）。",
          "維管束口訣：內木外韌（木送水單向上、韌送養分可雙向）。",
          "心臟血流口訣：房進室出、左充右減（肺動脈減、肺靜脈充是唯一例外）。"
        ],
        openResources: [
          {
            title: "LIS 情境科學教材（免登入免費看：人體消化與血液循環）",
            url: "https://lis.org.tw/",
            type: "video",
            noLogin: true
          },
          {
            title: "YouTube 免登入總複習：國一上生物 消化系統・植物運輸・心臟體肺循環",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E7%94%9F%E7%89%A9+%E6%B6%88%E5%8C%96+%E7%B6%AD%E7%AE%A1%E6%9D%9F+%E9%AB%94%E5%BE%AA%E7%92%B0+%E8%82%BA%E5%BE%AA%E7%92%B0",
            type: "video",
            noLogin: true
          }
        ]
      },

      "jh-7-1-social-hist-u2": {
        unitId: "jh-7-1-social-hist-u2",
        summary: "看懂清初消極防台政策如何形塑羅漢腳與械鬥社會，以及三大水圳、郊商貿易與宗族土著化的演變。",
        keyPoints: [
          "清初「為防台而治台」三大消極政策：渡台禁令（須請照且禁攜眷）、劃界封山（設土牛溝防漢番衝突）、班兵制度（三年輪調）。",
          "渡台禁令造成男多女少、無業遊民「羅漢腳」充斥，俗諺稱「有唐山公，無唐山媽」。",
          "農業水利三大名圳：台北「瑠公圳」、彰化「八堡圳」、高雄鳳山「曹公圳」，帶動米糖出口中國大陸。",
          "重要港口出現同業商業組織「郊（郊商）」，促成「一府（台南）、二鹿（彰化鹿港）、三艋舺（台北萬華）」繁榮。",
          "清代社會「三年一小反、五年一大亂」（三大民變：朱一貴、林爽文、戴潮春）與分類械鬥頻傳；中後期宗族由祭祀「唐山祖」轉向「開台祖」，象徵定居土著化。"
        ],
        commonTraps: [
          "「郊」是清代台灣與中國大陸貿易的本國商業同業組織，不可與清末開港後的外商「洋行」混淆。",
          "三大水圳地理位置與人物常混淆：瑠公圳（台北／郭錫瑠）、八堡圳（彰化／施世榜）、曹公圳（高雄鳳山／曹謹，為官修水利）。",
          "「唐山祖」代表早期移墾社會（同姓集資聯防），「開台祖」代表中後期已落地生根、血緣親近的土著化社會，順序不可顛倒。"
        ],
        quickFormulas: [
          "清初三政策：渡台禁令（防反清）＋劃界封山（防漢番衝突）＋班兵制（防兵變）。",
          "三大水圳北中南：北瑠公（台北）、中八堡（彰化）、南曹公（高雄鳳山）。",
          "清代三大民變時序：康熙朱一貴 ➔ 乾隆林爽文（規模最大）➔ 同治戴潮春（歷時最久）。"
        ],
        openResources: [
          {
            title: "YouTube 免登入歷史課：國一上康軒 清帝國治台政策・農商社會與族群互動",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E6%AD%B7%E5%8F%B2+%E6%B8%85%E5%B8%9D%E5%9C%8B%E6%B2%BB%E5%8F%B0+%E5%BA%B7%E8%BB%92",
            type: "video",
            noLogin: true
          },
          {
            title: "Tcool 中小學題庫網（國一上歷史二段考古題參考）",
            url: "https://www.tcool.cc/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-social-geo-u2": {
        unitId: "jh-7-1-social-geo-u2",
        summary: "讀懂台灣季風＋地形造就的「北溼南乾」氣候圖，並掌握荒溪型河川成因與台灣多雨卻缺水的核心邏輯。",
        keyPoints: [
          "台灣北回歸線通過嘉義與花蓮，北部屬副熱帶季風氣候、南部屬熱帶季風氣候；夏季高溫多雨，冬季南北溫差與雨量差異明顯。",
          "冬季吹東北季風：基隆、宜蘭位於迎風坡多地形雨（全年有雨）；西南部（如高雄）位於中央山脈背風側，乾燥晴朗。",
          "夏季吹西南季風，加上 5–6 月「梅雨」（滯留鋒面）與 7–9 月「颱風」，使西南部形成明顯「夏雨冬乾」。",
          "台灣河川因中央山脈偏東、島窄山高，呈現「流短、坡陡、流急、含沙量大、流量季節變化大」特色，西南部尤多「荒溪型河川」。",
          "台灣年雨量達世界平均近 3 倍卻列為缺水區，主因為：地狹人稠（人均雨量低）、坡陡流急入海快、降雨時空分布不均。"
        ],
        commonTraps: [
          "氣候圖判讀：先看「冬季（11–2月）柱狀雨量」，若冬季雨量高則是北部／東北部（基隆、宜蘭）；若夏季極高、冬季幾乎貼底則是南部（高雄、台南）。",
          "台灣「不是」因年雨量太少才缺水，而是留不住水、季節集中且人口密度極高。",
          "5–6 月梅雨屬於「鋒面雨（滯留鋒）」，7–9 月颱風屬於「氣旋雨」，夏季午後雷陣雨則是「對流雨」，四種降雨成因常考配對。"
        ],
        quickFormulas: [
          "季風降雨口訣：冬東北（北迎多雨、南背乾）；夏西南＋梅雨颱風（全台夏多雨）。",
          "缺水三原因：人太多（人均低）＋坡太陡（留不住）＋雨太集中（時空不均）。"
        ],
        openResources: [
          {
            title: "YouTube 免登入地理課：國一上康軒 台灣氣候圖判讀與水文河川",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E5%9C%B0%E7%90%86+%E5%8F%B0%E7%81%A3%E6%B0%A3%E5%80%99+%E6%B0%B4%E6%96%87+%E5%BA%B7%E8%BB%92",
            type: "video",
            noLogin: true
          },
          {
            title: "交通部中央氣象署（免登入查閱高雄／基隆氣候統計資料）",
            url: "https://www.cwa.gov.tw/",
            type: "note",
            noLogin: true
          }
        ]
      },

      "jh-7-1-social-civ-u2": {
        unitId: "jh-7-1-social-civ-u2",
        summary: "分辨性別刻板印象與性平法防治機制，並落實友善校園、學生自治、校規正當程序與班會會議規範。",
        keyPoints: [
          "區分「生理性別」（天生生理特徵）與「社會性別」（社會文化塑造的角色期待）；過度僵化的性別框架即為「性別刻板印象」，進而衍生偏見與歧視。",
          "我國《性別平等教育法》保障校園內所有性別學生（不分男女與多元性別）免於性騷擾、性侵害與性霸凌；遇害應勇敢拒絕、保全證據並向導師、輔導室或性平會申訴。",
          "校園公共生活強調「學習權／受教權」與「學生自治」，學生可透過班會、學生會、服儀委員會等合法管道參與校務。",
          "校規制定須符合民主程序、比例原則與法律規定，不得侵犯學生基本人權；學生自治決議同樣不得牴觸法律與校方合法授權範圍。",
          "會議規範核心流程：提案（動議）➔ 附議 ➔ 討論 ➔ 表決，並恪守「服從多數、尊重少數」的民主原則。"
        ],
        commonTraps: [
          "《性別平等教育法》保護「所有性別」學生，並非只保護女生；只要造成當事人感到冒犯、不舒服或貶抑（含言語嘲笑性別氣質），就可能構成性騷擾或性霸凌。",
          "學生自治不是「無限上綱、想廢考就廢考」，必須在法令與學校合理規範下行使權利並承擔責任。",
          "班會流程中，提案人提出意見稱為「提案／動議」，另一人舉手贊成將該案列入討論稱為「附議」，別將兩者混為一談。"
        ],
        quickFormulas: [
          "性別觀念三階：刻板印象（腦中標籤）➔ 偏見（負面態度）➔ 歧視（差別對待行為）。",
          "班會民主四步驟：提案 ➔ 附議 ➔ 討論 ➔ 表決（服從多數、尊重少數）。"
        ],
        openResources: [
          {
            title: "YouTube 免登入公民課：國一上康軒 性別平權・友善校園與學生自治",
            url: "https://www.youtube.com/results?search_query=%E5%9C%8B%E4%B8%80%E4%B8%8A+%E5%85%AC%E6%B0%91+%E6%80%A7%E5%88%A5%E5%B9%B3%E6%AC%8A+%E5%AD%B8%E7%94%9F%E8%87%AA%E6%B2%BB+%E5%BA%B7%E8%BB%92",
            type: "video",
            noLogin: true
          },
          {
            title: "全國法規資料庫：《性別平等教育法》全文（免登入查閱）",
            url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0080067",
            type: "note",
            noLogin: true
          }
        ]
      }
    },

    // =========================================================================
    // 二、國一上第二次段考結構化題庫（共 60 題，5 科各 12 題，均勻覆蓋 11 單元）
    // =========================================================================
    questions: [
      // ==================== 國文科（翰林版・12 題） ====================
      {
        id: "jh71e2-chinese-01",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "《論語》國學常識與語錄體",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈論語選〉",
        sourceUrl: "",
        stem: "下列關於《論語》這部經典的介紹，何者「完全正確」？",
        options: [
          "由孔子晚年親自執筆撰寫而成，屬編年體史書",
          "由孔子弟子及再傳弟子記錄整理，屬「語錄體」，為「四書」之一",
          "內容專談軍事戰略與治國法條，被列為「五經」之首",
          "全書以韻文寫成，特別重視平仄格律與偶數句押韻"
        ],
        answerIndex: 1,
        explanation: "《論語》記錄孔子與弟子的言行對話，由弟子及再傳弟子輯錄而成（非孔子親作），文體為「語錄體」；與《大學》、《中庸》、《孟子》合稱「四書」。選項 A 誤稱孔子親作與編年體（《春秋》才是編年體）；選項 C 誤列五經；選項 D 誤作韻文。",
        trapTip: "段考高頻陷阱：孔子「沒有」親自寫《論語》！作者是孔子弟子與再傳弟子。"
      },
      {
        id: "jh71e2-chinese-02",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "通假字與古文字音義（說、三、簣、傳）",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上〈論語選〉",
        sourceUrl: "",
        stem: "下列《論語》文句中「」內的字音或字義說明，何者「正確」？",
        options: [
          "學而時習之，不亦「說」乎：通「悅」，讀音 ㄩㄝˋ，指喜悅",
          "吾日「三」省吾身：實指每天早上、中午、晚上各反省一次",
          "譬如為山，未成一「簣」：讀音 ㄍㄨㄟˋ，指堆疊山頂的大石塊",
          "「傳」不習乎：讀音 ㄔㄨㄢˊ，動詞，指將知識廣為流傳"
        ],
        answerIndex: 0,
        explanation: "「不亦說乎」的「說」是通假字，通「悅」（ㄩㄝˋ，喜悅），故 A 正確。B 的「三」為虛數，代表多次；C 的「簣」讀 ㄎㄨㄟˋ，指盛土的竹筐；D 的「傳」讀 ㄓㄨㄢˋ，詞性為名詞，指老師傳授的學業。",
        trapTip: "「傳不習乎」的「傳」考題常故意標 ㄔㄨㄢˊ 當陷阱，務必記住此處是名詞讀 ㄓㄨㄢˋ！"
      },
      {
        id: "jh71e2-chinese-03",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "曾子「吾日三省吾身」文意應用",
        difficulty: 1,
        sourceLabel: "108課綱素養題・翰林七上〈論語選〉",
        sourceUrl: "",
        stem: "曾子說：「吾日三省吾身：為人謀而不忠乎？與朋友交而不信乎？傳不習乎？」下列哪一位同學的生活表現，最全面呼應了曾子反省的三項準則？",
        options: [
          "阿豪每天只專心寫自己的數學題，絕不參與班級公共事務",
          "小穎答應組員要整理報告卻臨時爽約，事後只說下次會改進",
          "小宇替班級規劃園遊會全力以赴、對同學承諾說到做到，且每晚複習課堂所學",
          "小哲每天照鏡子檢查服裝儀容三次，確保自己外型最體面"
        ],
        answerIndex: 2,
        explanation: "曾子三省對應「忠（替人辦事盡心竭力）、信（與朋友交往守信用）、習（複習並實踐老師傳授的學業）」。選項 C 完整對應替班級盡責（忠）、守承諾（信）與複習所學（習），最為契合。",
        trapTip: "看清題幹「三項準則」：忠（對事盡力）、信（對友誠信）、習（對學溫習），缺一不可。"
      },
      {
        id: "jh71e2-chinese-04",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "「譬如為山」對比與主旨",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈論語選〉",
        sourceUrl: "",
        stem: "孔子說：「譬如為山，未成一簣，止，吾止也；譬如平地，雖覆一簣，進，吾往也。」孔子藉這段話最主要想啟示後人什麼道理？",
        options: [
          "做學問必須選擇平坦的環境，不可在山區進行",
          "做事起步時最困難，一旦只差最後一步就應該先停下來休息",
          "只要天分足夠，最後一筐土自然會由別人幫忙補齊",
          "成敗進退的關鍵全在於自己的意志，求學應持之以恆、不可半途而廢"
        ],
        answerIndex: 3,
        explanation: "「為山，未成一簣」比喻只差最後一步卻停止，是自己放棄（功虧一簣）；「平地，雖覆一簣」比喻剛倒下第一筐土卻願意前進，是自己爭取進步。兩相對比強調進退成敗操之在己，貴在持之以恆。",
        trapTip: "「吾止也」、「吾往也」的「吾」皆強調主動權在「自己」，是解讀本則的題眼。"
      },
      {
        id: "jh71e2-chinese-05",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "子游問孝「能養」與「敬」",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈論語選〉",
        sourceUrl: "",
        stem: "子游問孝，子曰：「今之孝者，是謂能養。至於犬馬，皆能有養；不敬，何以別乎？」孔子在回答中提及「犬馬」的用意為何？",
        options: [
          "教導弟子應以愛護動物的方式來照顧家中寵物",
          "說明古代社會認為飼養犬馬比奉養父母更花費心力",
          "藉由對比點出：若只提供物質溫飽而缺乏發自內心的「敬意」，就與飼養犬馬無異",
          "主張孝順父母只要保持內心尊敬即可，完全不需要給予生活奉養"
        ],
        answerIndex: 2,
        explanation: "孔子並非否定「能養（物質奉養）」，而是針對當時人誤把「只給吃住」當成孝順的偏差，舉犬馬同樣受人餵養為對比，反問「不敬，何以別乎」，凸顯「敬」才是孝道的靈魂。",
        trapTip: "別誤選 D！孔子強調的是「養」加上「敬」，不是「只要敬、不必養」。"
      },
      {
        id: "jh71e2-chinese-06",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u4",
        publisher: "hanlin",
        conceptTag: "「學而不思則罔，思而不學則殆」素養閱讀",
        difficulty: 3,
        sourceLabel: "108課綱課外延伸素養・《論語・為政》",
        sourceUrl: "",
        stem: "孔子曾說：「學而不思則罔，思而不學則殆。」（註：罔，迷惑無所得；殆，危疑不安。）這句話最適合用來提醒下列哪兩種學習盲點？",
        options: [
          "只死背書卻不思考容易迷惑茫然；只空想卻不踏實學習則容易陷入危疑空泛",
          "只愛聽音樂卻不運動會體力不佳；只顧交朋友卻不讀書會成績退步",
          "溫習舊課會忘記新知識；只學新課會讓基礎過於牢靠",
          "思考太多會浪費背書時間，因此求學階段應該先多背、不要發問"
        ],
        answerIndex: 0,
        explanation: "「學而不思則罔」指一味讀書死記卻不思考消化，會迷惘無所得；「思而不學則殆」指只憑空胡思亂想而不向師長或典籍踏實求學，見解缺乏根據會危疑不安。核心即「學思並重」。",
        trapTip: "文言對偶句可拆成兩半對照：前半「學不思→罔」、後半「思不學→殆」，就能秒殺答案。"
      },
      {
        id: "jh71e2-chinese-07",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "〈背影〉倒敘法與首尾呼應結構",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈背影〉",
        sourceUrl: "",
        stem: "朱自清〈背影〉開頭寫道：「我與父親不相見已二年餘了，我最不能忘記的是他的背影。」接著才回憶當年浦口車站送別的往事，文末再從父親來信中映現背影。此種敘事順序與結構屬於何者？",
        options: [
          "順敘法，依照事件發生先後從頭說起，文末戛然而止",
          "論說文三段論，先提反面論點再以數據駁斥",
          "補敘法，在故事結束後補充不相關的地理背景知識",
          "倒敘法，開頭直接破題點出主旨，並與結尾形成首尾呼應"
        ],
        answerIndex: 3,
        explanation: "〈背影〉先從「現在」的心情寫起（最不能忘記背影），再拉回「過去」浦口車站送行回憶，屬典型「倒敘法」；文末讀父親來信淚光中再見背影，形成緊密的「首尾呼應」。",
        trapTip: "判斷倒敘法訣竅：文章開頭先寫「結果或此刻感受」，再回頭追述「那年冬天／從前」的往事。"
      },
      {
        id: "jh71e2-chinese-08",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "〈背影〉倒反修辭與情感轉折",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上〈背影〉",
        sourceUrl: "",
        stem: "〈背影〉一文中，作者兩度寫到「我那時真是聰明過分」、「唉，我現在想想，那時真是太聰明了！」。這兩句話運用了哪種修辭，且傳達作者什麼心境？",
        options: [
          "誇飾修辭，炫耀自己二十歲就極富人生智慧與交涉能力",
          "譬喻修辭，將自己的頭腦比喻為父親般精明幹練",
          "倒反（反諷）修辭，表面自誇聰明，實則強烈自責當時幼稚無知、不懂體諒父愛",
          "排比修辭，讚美父親與茶房議價時非常細心精明"
        ],
        answerIndex: 2,
        explanation: "當時作者暗笑父親「迂」、嫌父親說話不漂亮，事後回想才深深懊悔自己年少無知、自以為是，因此用「聰明過分」、「太聰明了」說反話自嘲，屬典型「倒反」修辭。",
        trapTip: "看到作者表面誇自己「太聰明了」卻帶著「唉」字嘆息，必是「倒反」修辭！"
      },
      {
        id: "jh71e2-chinese-09",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "〈背影〉動作細節描寫與情感分析",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈背影〉",
        sourceUrl: "",
        stem: "〈背影〉描寫父親過鐵道買橘子時：「他用兩手攀著上面，兩腳再向上縮；他肥胖的身子向左微傾，顯出努力的樣子。」這段細膩的動作刻畫在全文中產生何種效果？",
        options: [
          "以平實精準的動詞呈現父親行動不便仍竭力照料兒子的艱辛，讓父愛具體動人",
          "運用大量華麗詞藻與神話典故，營造浪漫奇幻的氛圍",
          "藉此諷刺父親身材過胖、平常缺乏體能鍛鍊",
          "暗示作者對車站月臺設計過高感到十分憤怒"
        ],
        answerIndex: 0,
        explanation: "朱自清善用白描手法，不喊口號，單憑「攀、縮、微傾」三個極具畫面感的動作，便讓讀者看見父親年邁臃腫卻執意為兒子買橘子的深情，瞬間擊中作者內心而落淚。",
        trapTip: "〈背影〉的語言風格是「樸實真摯、白描細膩」，凡選項出現「華麗藻飾、奇幻、諷刺父親」皆直接刪去。"
      },
      {
        id: "jh71e2-chinese-10",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "〈音樂家與職籃巨星〉論點與正反事例",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上〈音樂家與職籃巨星〉",
        sourceUrl: "",
        stem: "王溢嘉在〈音樂家與職籃巨星〉一文中，分別列舉「三歲即展現音樂神童天分的鋼琴家魯賓斯坦」與「早年因身高受限被降入二軍的麥可·喬丹」。作者同時選擇這兩個例子的主要用意為何？",
        options: [
          "證明只有從小身高突出的天才，長大後才能在體壇或藝壇成名",
          "說明音樂家比運動員更需要先天條件，後天努力對音樂家幫助不大",
          "透過先天條件優越與處於劣勢的雙重事例，共同印證「持續苦練」才是成功的決定關鍵",
          "鼓勵青少年放棄學業，專心投入鋼琴或籃球職業訓練"
        ],
        answerIndex: 2,
        explanation: "魯賓斯坦雖是天才仍每天心無旁騖練琴六到八小時；喬丹早年身高不足卻比別人更早到、更晚走，把苦練化為習慣，身高暴漲後更一飛沖天。一優一劣兩例並舉，最具說服力地證明「苦練才是成功之鑰」。",
        trapTip: "雙例題必看「共同交集」：魯賓斯坦（天分高）與喬丹（起點低）的唯一共同點就是「長期苦練」。"
      },
      {
        id: "jh71e2-chinese-11",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "字音字形與課文成語辨析",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上第6–7課",
        sourceUrl: "",
        stem: "下列各句「」中的字音、字形或詞語運用，何者「完全正確」？",
        options: [
          "他在鋼琴前總是「心無旁騖（ㄨˋ）」，意指專心一致、沒有雜念",
          "小傑平時從不複習，考前一晚才熬夜抱佛腳，真是懂得「未雨綢繆」",
          "父親在信中寫道「大去之期不遠」，表示他即將遠赴外地旅遊",
          "這座未經雕琢的「璞（ㄆㄨˊ）玉」，比喻已經功成名就、技藝出神入化的大師"
        ],
        answerIndex: 0,
        explanation: "「心無旁騖」讀 ㄨˋ，指心思專注無雜念，A 完全正確。B 考前抱佛腳應改用「臨陣磨槍」或「臨渴掘井」（未雨綢繆指事先預防）；C「大去」是死亡的委婉說法；D「璞玉」指未經琢磨的玉石，比喻尚未經過訓練磨鍊的潛力資質。",
        trapTip: "「騖（ㄨˋ）」是馬字底（奔馳），「鶩（ㄨˋ）」是鳥字底（鴨子，如趨之若鶩），兩字寫法切勿混淆！"
      },
      {
        id: "jh71e2-chinese-12",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "chinese",
        unitId: "jh-7-1-chinese-u5",
        publisher: "hanlin",
        conceptTag: "兩課比較閱讀素養（記敘抒情 vs. 夾敘夾議）",
        difficulty: 3,
        sourceLabel: "108課綱比較閱讀素養・翰林七上二段",
        sourceUrl: "",
        stem: "比較朱自清〈背影〉與王溢嘉〈音樂家與職籃巨星〉兩篇課文的文體與寫作策略，下列分析何者「正確」？",
        options: [
          "兩篇皆為純粹的議論文，且都大量引用先秦儒家經典作為論據",
          "〈背影〉以「背影」貫串親情與細節描寫，屬抒情記敘文；〈音樂家與職籃巨星〉則採「夾敘夾議」，藉名人故事闡發苦練哲理",
          "〈背影〉採用順敘法記錄十年成長史；〈音樂家與職籃巨星〉採用倒敘法抒發父子離別愁緒",
          "兩篇文章皆主張「只要擁有天生才華，便不必在意後天的辛苦付出」"
        ],
        answerIndex: 1,
        explanation: "〈背影〉是經典抒情記敘文（以倒敘法與背影意象寫父愛）；〈音樂家與職籃巨星〉則在敘述兩位名人故事（敘）的過程中穿插道理推論（議），屬「夾敘夾議」的議論文，故 B 精準正確。",
        trapTip: "比較閱讀題要逐一核對兩篇的「文體、敘事法、主旨」，只要後半句張冠李戴就是錯選項。"
      },

      // ==================== 英語科（翰林版・12 題） ====================
      {
        id: "jh71e2-english-01",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "否定祈使句（Don't be + 形容詞）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上 Unit 3",
        sourceUrl: "",
        stem: "______ noisy in the library, Amy. Everyone is reading quietly here.",
        options: [
          "Don't",
          "Not be",
          "Don't be",
          "No be"
        ],
        answerIndex: 2,
        explanation: "noisy 是形容詞「吵鬧的」，英文句子不能沒有動詞，因此否定祈使句須在 Don't 後面補上原形 Be 動詞，寫成「Don't be noisy...」（不要吵鬧）。",
        trapTip: "祈使句看到形容詞（quiet, late, sad, noisy）或名詞（a bad boy），一定要記得加「Be / Don't be」！"
      },
      {
        id: "jh71e2-english-02",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "Let's 否定祈使句（Let's not + V）",
        difficulty: 1,
        sourceLabel: "左營區國中二段模擬・翰林七上 Unit 3",
        sourceUrl: "",
        stem: "It's raining heavily outside. ______ go to the park today; let's watch a movie at home instead.",
        options: [
          "Let's not",
          "Don't let's to",
          "Let's don't to",
          "Not let's"
        ],
        answerIndex: 0,
        explanation: "「Let's + 原形動詞」的標準否定句型為「Let's not + 原形動詞」（我們不要…吧），後方直接接原形動詞 go，不可加 to。",
        trapTip: "國中段考標準答案一律選「Let's not + 原形動詞」，切勿在動詞前多加 to。"
      },
      {
        id: "jh71e2-english-03",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "受格代名詞（動詞後接受格）",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・翰林七上 Unit 3–4",
        sourceUrl: "",
        stem: "Mr. Chen is our new math teacher. We all like ______ very much, and he often helps ______ with our homework.",
        options: [
          "he; we",
          "his; our",
          "him; we",
          "him; us"
        ],
        answerIndex: 3,
        explanation: "第一格位於及物動詞 like 後方，需用受格代名詞 him（指 Mr. Chen）；第二格位於動詞 helps 後方，需用受格代名詞 us（指我們）。主格 he/we 與所有格 his/our 皆不合文法。",
        trapTip: "記住口訣「動介後面放受格」：看到動詞（like, help, look at）或介系詞（for, with, between）後面立刻找 me/him/her/us/them！"
      },
      {
        id: "jh71e2-english-04",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "地方介系詞（between A and B）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上 Unit 4",
        sourceUrl: "",
        stem: "Look at the city map. The bookstore is ______ the bank and the post office.",
        options: [
          "in",
          "on",
          "between",
          "under"
        ],
        answerIndex: 2,
        explanation: "表示「在兩者（A 與 B）之間」的固定地方介系詞片語為「between A and B」。題幹出現「the bank and the post office」，故選 between。",
        trapTip: "看到兩個地點用「and」連接，優先檢查是否符合「between A and B」句型！"
      },
      {
        id: "jh71e2-english-05",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "There is / There are 單複數就近原則",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上 Unit 4",
        sourceUrl: "",
        stem: "______ a big park and two convenience stores near my house, so our neighborhood is very convenient.",
        options: [
          "There is",
          "There are",
          "There have",
          "There has"
        ],
        answerIndex: 0,
        explanation: "「某地有…」用 There is / There are（絕不可用 There have / There has）。當後方並列多個名詞時採「就近原則」，因緊接的第一個名詞「a big park」為單數，故選 There is。",
        trapTip: "看到 There have / There has 直接劃掉！再看緊跟在空格後的第一個名詞是單數還是複數。"
      },
      {
        id: "jh71e2-english-06",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u2",
        publisher: "hanlin",
        conceptTag: "祈使句稱呼語與 Please 標點陷阱",
        difficulty: 3,
        sourceLabel: "高雄國中二段高頻陷阱題・翰林七上 Unit 3",
        sourceUrl: "",
        stem: "下列哪一個祈使句的文法與標點符號「完全正確」？",
        options: [
          "Tom, opens the window, please.",
          "Please, open the window, Tom.",
          "Tom, please open the window.",
          "Don't runs in the hallway, please."
        ],
        answerIndex: 2,
        explanation: "A 的動詞誤加 s（祈使句一律用原形 open）；B 的 Please 放句首時後方不可加逗點；D 的 Don't 後面須接原形 run；僅 C（Tom, please open the window.）稱呼語加逗點且原形動詞完全正確。",
        trapTip: "Please 標點鐵則：放句首「不逗」（Please open...），放句尾「必逗」（Open..., please.）。"
      },
      {
        id: "jh71e2-english-07",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "詢問星期（What day vs. What time）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上 Unit 4",
        sourceUrl: "",
        stem: "A: ______ is the school sports day?\nB: It's on Friday.",
        options: [
          "What time",
          "What day",
          "Where",
          "Who"
        ],
        answerIndex: 1,
        explanation: "答句回答的是星期幾（on Friday），因此問句須用「What day」詢問星期；What time 是問幾點鐘、Where 問地點、Who 問人。",
        trapTip: "看到答句是 Monday～Sunday 選 What day；看到幾點幾分（7:30）才選 What time。"
      },
      {
        id: "jh71e2-english-08",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "時間介系詞 at / on / in 精準辨析",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上 Unit 4",
        sourceUrl: "",
        stem: "My sister usually plays badminton ______ 7:30 ______ Sunday mornings.",
        options: [
          "at; in",
          "on; in",
          "in; on",
          "at; on"
        ],
        answerIndex: 3,
        explanation: "明確時刻（7:30）用介系詞 at；而「星期日的早上（Sunday mornings）」因前面有限定特定星期幾，介系詞必須用 on（不可用 in），故選 at; on。",
        trapTip: "段考必考陷阱：in the morning（泛指早上）用 in，但一旦加上星期幾（on Sunday morning），介系詞馬上變 on！"
      },
      {
        id: "jh71e2-english-09",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "現在進行式結構（Be + V-ing）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・翰林七上 Unit 4–5",
        sourceUrl: "",
        stem: "Listen! Your brother ______ the guitar in his room now.",
        options: [
          "play",
          "plays",
          "is playing",
          "are playing"
        ],
        answerIndex: 2,
        explanation: "句首的「Listen!」與句尾的「now」皆為現在進行式的關鍵線索，表示動作此刻正在發生；主詞 Your brother 為第三人稱單數，故搭配 Be 動詞 is ＋ playing。",
        trapTip: "看到 Look! / Listen! / now / right now，立刻啟動現在進行式「am/is/are + V-ing」！"
      },
      {
        id: "jh71e2-english-10",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "現在分詞 V-ing 四大拼字規則",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・翰林七上",
        sourceUrl: "",
        stem: "下列哪一組動詞改成現在分詞（V-ing）的拼字「全部正確」？",
        options: [
          "write → writing；swim → swimming；run → running",
          "make → makeing；sit → siting；dance → dancing",
          "come → comming；shop → shopping；eat → eatting",
          "ride → riding；jog → joging；study → studing"
        ],
        answerIndex: 0,
        explanation: "A 組：write 去 e 加 ing（writing）、swim 與 run 皆屬短母音＋單子音須重複字尾（swimming, running），全部正確！B 錯在 makeing（應為 making）與 siting（應為 sitting）；C 錯在 comming（coming）與 eatting（eating）；D 錯在 joging（jogging）與 studing（studying）。",
        trapTip: "eat 是長母音不可重複 t（eating）；study 直接加 ing 不可去 y（studying）。"
      },
      {
        id: "jh71e2-english-11",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "現在進行式疑問句與否定簡答",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・翰林七上",
        sourceUrl: "",
        stem: "A: Are Jenny and Kevin studying for the math test?\nB: No, ______. They are playing basketball at the park.",
        options: [
          "they don't",
          "they aren't",
          "they isn't",
          "we aren't"
        ],
        answerIndex: 1,
        explanation: "問句是以 Be 動詞「Are」開頭的現在進行式疑問句，簡答時必須同樣以 Be 動詞回應；主詞 Jenny and Kevin 為複數第三人稱，以代名詞 they 代替，否定簡答為「No, they aren't.」。",
        trapTip: "Be 動詞問就用 Be 動詞答！切勿受中文語感影響誤選 they don't。"
      },
      {
        id: "jh71e2-english-12",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "english",
        unitId: "jh-7-1-english-u3",
        publisher: "hanlin",
        conceptTag: "情境公告閱讀理解與時間判讀",
        difficulty: 3,
        sourceLabel: "108課綱閱讀素養題・翰林七上二段",
        sourceUrl: "",
        stem: "請閱讀以下社團公告並選出正確敘述：\n「English Club meets at 4:15 p.m. on Tuesdays and Thursdays. Right now it is 4:20 p.m. on Tuesday, and the club members are practicing a short play in Room 203.」",
        options: [
          "The English Club only meets once a week.",
          "The club meeting starts at four fifty in the afternoon.",
          "The club members are practicing a play in Room 203 now.",
          "Today is Thursday, and the club meeting is already over."
        ],
        answerIndex: 2,
        explanation: "文中明確寫出「Right now it is 4:20 p.m. on Tuesday, and the club members are practicing a short play in Room 203.」，故 C 正確。A 錯在每週二與四共聚會兩次；B 的 4:15 是 four fifteen，不是 four fifty（4:50）；D 與文中的 Tuesday 及正在練習不符。",
        trapTip: "英文數字 fifteen（15）與 fifty（50）是聽力與閱讀最愛考的混淆雙胞胎！"
      },

      // ==================== 數學科（南一版・12 題） ====================
      {
        id: "jh71e2-math-01",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "倍數判別法（3與11的倍數）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-1",
        sourceUrl: "",
        stem: "已知五位數 43□62 同時是 3 的倍數，也是 11 的倍數，則 □ 中應填入哪一個數字？",
        options: [
          "0",
          "3",
          "6",
          "9"
        ],
        answerIndex: 1,
        explanation: "先用 11 的倍數判別法：奇數位數字和＝4＋□＋2＝6＋□，偶數位數字和＝3＋6＝9。兩者差為 (6＋□)－9＝□－3，需為 0 或 11 的倍數，因 0 ≤ □ ≤ 9，唯一解為 □＝3。再驗算 3 的倍數：4＋3＋3＋6＋2＝18（為 3 的倍數，且 43362＝3×14454＝11×3942），故 □＝3。",
        trapTip: "同時考 3 與 11 的倍數時，先用「11 的倍數」通常就能鎖定唯一數字，再用 3 的倍數驗算最快！"
      },
      {
        id: "jh71e2-math-02",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "質因數分解與標準分解式",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-1",
        sourceUrl: "",
        stem: "將 360 寫成標準分解式為 2^a × 3^b × 5^c，則 a ＋ b ＋ c 的值為何？",
        options: [
          "5",
          "6",
          "7",
          "8"
        ],
        answerIndex: 1,
        explanation: "將 360 做質因數分解：360 ＝ 36 × 10 ＝ (4 × 9) × (2 × 5) ＝ 2³ × 3² × 5¹。對照 2^a × 3^b × 5^c，得 a＝3、b＝2、c＝1，因此 a ＋ b ＋ c ＝ 3 ＋ 2 ＋ 1 ＝ 6。",
        trapTip: "別漏算 5 的次方！標準分解式中沒寫指數的質因數其實是「1 次方」，不是 0 次方。"
      },
      {
        id: "jh71e2-math-03",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "由標準分解式求最大公因數與最小公倍數",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・南一七上 2-2",
        sourceUrl: "",
        stem: "已知甲數 ＝ 2³ × 3² × 5，乙數 ＝ 2² × 3³ × 7，則甲數與乙數的最大公因數與最小公倍數分別為何？",
        options: [
          "最大公因數為 2² × 3²，最小公倍數為 2³ × 3³ × 5 × 7",
          "最大公因數為 2³ × 3³，最小公倍數為 2² × 3² × 5 × 7",
          "最大公因數為 2² × 3² × 5 × 7，最小公倍數為 2³ × 3³",
          "最大公因數為 2 × 3，最小公倍數為 2⁵ × 3⁵ × 5 × 7"
        ],
        answerIndex: 0,
        explanation: "求最大公因數（G.C.D.）：只取「共同」質因數（2 與 3），並取「較小」次方，得 2² × 3²。求最小公倍數（L.C.M.）：取「所有」出現過的質因數（2、3、5、7），並取「較大」次方，得 2³ × 3³ × 5 × 7。",
        trapTip: "牢記「公因數看共有取小、公倍數看全部取大」，絕不可把兩數的指數相加！"
      },
      {
        id: "jh71e2-math-04",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "最大公因數應用（餘數與不足數分裝）",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-2",
        sourceUrl: "",
        stem: "班級園遊會準備了 75 顆蘋果與 99 顆橘子要平分給若干位同學，結果蘋果剩下 3 顆、橘子不夠 9 顆，請問最多可以分給幾位同學？",
        options: [
          "18 位",
          "24 位",
          "36 位",
          "48 位"
        ],
        answerIndex: 2,
        explanation: "蘋果剩下 3 顆 ➔ 剛好分完的數量為 75 － 3 ＝ 72 顆；橘子不夠 9 顆 ➔ 補齊後剛好分完的數量為 99 ＋ 9 ＝ 108 顆。同學人數必同時整除 72 與 108，求最大公因數 (72, 108) ＝ (2³×3², 2²×3³) ＝ 2²×3² ＝ 36。驗算：75÷36＝2 餘 3，99÷36＝2 餘 27（差 9 顆可每人 3 顆），完全符合！",
        trapTip: "分裝題口訣：「剩下用減、不夠用加」，算出公因數後別忘了檢查人數要大於餘數與不足數。"
      },
      {
        id: "jh71e2-math-05",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "最小公倍數應用（拼正方形磁磚）",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・南一七上 2-2",
        sourceUrl: "",
        stem: "有一批長 18 公分、寬 12 公分的長方形磁磚，欲將它們同方向不重疊地拼成一個實心正方形，請問拼成的最小正方形邊長與所需磁磚片數各為何？",
        options: [
          "邊長 36 公分，需要 5 片",
          "邊長 6 公分，需要 6 片",
          "邊長 72 公分，需要 12 片",
          "邊長 36 公分，需要 6 片"
        ],
        answerIndex: 3,
        explanation: "由小長方形「拼出」大正方形要找最小公倍數：[18, 12] ＝ 36，故最小正方形邊長為 36 公分。長邊可排 36 ÷ 18 ＝ 2 片，寬邊可排 36 ÷ 12 ＝ 3 片，總片數為 2 × 3 ＝ 6 片。",
        trapTip: "超級常見粗心錯誤：把長邊 2 片與寬邊 3 片「相加」誤算成 5 片！面積排列必須「相乘（2×3＝6）」。"
      },
      {
        id: "jh71e2-math-06",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2",
        publisher: "nani",
        conceptTag: "質數、互質與正因數個數觀念",
        difficulty: 3,
        sourceLabel: "108課綱觀念判斷題・南一七上 2-1～2-2",
        sourceUrl: "",
        stem: "下列關於質數、互質與正因數的敘述，何者「正確」？",
        options: [
          "1 是最小的質數，2 是唯一的偶數質數",
          "若兩個正整數互質，則這兩個數一定都是質數",
          "因為 72 ＝ 2³ × 3²，所以 72 共有 (3＋1)×(2＋1) ＝ 12 個正因數",
          "任意兩個連續正整數的最大公因數有時會等於 2"
        ],
        answerIndex: 2,
        explanation: "72 ＝ 2³ × 3²，其正因數為 2^x × 3^y（x 可選 0,1,2,3 共 4 種；y 可選 0,1,2 共 3 種），共 4 × 3 ＝ 12 個，C 正確。A 錯在 1 不是質數也不是合數；B 錯在互質只需最大公因數為 1（如 8 與 9 皆為合數卻互質）；D 錯在任意兩連續正整數必互質，最大公因數恆為 1。",
        trapTip: "記住兩個必考反例：「1 非質非合」、「8 與 9 都是合數但互質」，觀念題就能穩拿分！"
      },
      {
        id: "jh71e2-math-07",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "負分數加減與去括號法則",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-3",
        sourceUrl: "",
        stem: "計算 (－5/6) － (－1/4) ＋ (－1/3) 的結果為何？",
        options: [
          "－11/12",
          "－7/12",
          "－1/12",
          "－17/12"
        ],
        answerIndex: 0,
        explanation: "先去括號變號：－5/6 ＋ 1/4 － 1/3。通分至最小公倍數 12：＝ －10/12 ＋ 3/12 － 4/12 ＝ (－10 ＋ 3 － 4)/12 ＝ －11/12。",
        trapTip: "「減去負分數」要立刻變成「加上正分數」（－(－1/4) ＝ ＋1/4），一步步寫清符號最不易出錯。"
      },
      {
        id: "jh71e2-math-08",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "帶分數結合律簡算",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・南一七上 2-3",
        sourceUrl: "",
        stem: "計算 (－19又5/7) ＋ 13又2/9 ＋ (－10又2/7) 的值為何？",
        options: [
          "－17又2/9",
          "－16又2/9",
          "－16又7/9",
          "－17又7/9"
        ],
        answerIndex: 2,
        explanation: "利用加法交換律與結合律，先合併同分母（分母為 7）：(－19又5/7) ＋ (－10又2/7) ＝ －(19 ＋ 10 ＋ 5/7 ＋ 2/7) ＝ －(29 ＋ 1) ＝ －30。接著計算 －30 ＋ 13又2/9 ＝ －(30 － 13又2/9) ＝ －(29又9/9 － 13又2/9) ＝ －16又7/9。",
        trapTip: "計算 30 － 13又2/9 時要借 1 化成 29又9/9 再減，千萬別直接算成 17又2/9！"
      },
      {
        id: "jh71e2-math-09",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "負分數乘除、帶分數化假分數與倒數",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-4",
        sourceUrl: "",
        stem: "計算 (－2又1/4) ÷ (－3/8) × (－2/3) 的結果為何？",
        options: [
          "4",
          "－4",
          "－9/4",
          "9/4"
        ],
        answerIndex: 1,
        explanation: "1. 先定正負：共有 3 個負號（奇數個），結果為負。\n2. 帶分數化假分數：2又1/4 ＝ 9/4。\n3. 除法改乘倒數：－(9/4 × 8/3 × 2/3) ＝ －[(9×8×2)/(4×3×3)] ＝ －(144/36) ＝ －4。",
        trapTip: "乘除連算切記「由左而右」或全部改乘法後再約分，不可先偷算後面的 (－3/8)×(－2/3)！"
      },
      {
        id: "jh71e2-math-10",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "同底數指數律與零次方",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上 2-4",
        sourceUrl: "",
        stem: "計算 [(－2/3)⁵ × (－2/3)⁴] ÷ (－2/3)⁷ ＋ (－5/8)⁰ 的結果為何？",
        options: [
          "5/9",
          "4/9",
          "－5/9",
          "13/9"
        ],
        answerIndex: 3,
        explanation: "利用同底數指數律：[(－2/3)⁵ × (－2/3)⁴] ÷ (－2/3)⁷ ＝ (－2/3)^(5＋4－7) ＝ (－2/3)² ＝ 4/9。又任何非零數的 0 次方皆為 1，故 (－5/8)⁰ ＝ 1。合計 4/9 ＋ 1 ＝ 13/9。",
        trapTip: "看到負數的 0 次方 (－5/8)⁰ 別被負號嚇到！括號包住底數，整個數的 0 次方等於 ＋1，不是 －1 或 0。"
      },
      {
        id: "jh71e2-math-11",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "負數次方符號與四則運算順序",
        difficulty: 3,
        sourceLabel: "左營區國中二段進階題・南一七上 2-4",
        sourceUrl: "",
        stem: "計算 －(－1/2)³ － (－1/2)² × 4 的結果為何？",
        options: [
          "－9/8",
          "－7/8",
          "7/8",
          "9/8"
        ],
        answerIndex: 1,
        explanation: "先算次方：\n(－1/2)³ ＝ －1/8，因此 －(－1/2)³ ＝ －(－1/8) ＝ ＋1/8。\n(－1/2)² ＝ ＋1/4，先乘除得 (1/4) × 4 ＝ 1。\n最後相減：1/8 － 1 ＝ －7/8。",
        trapTip: "括號外的負號要在「次方算完之後」才變號！先算 (－1/2)³＝－1/8，再乘外面的負號變 ＋1/8。"
      },
      {
        id: "jh71e2-math-12",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "math",
        unitId: "jh-7-1-math-u2b",
        publisher: "nani",
        conceptTag: "指數律比較大小（(a^m)^n vs. a^(m^n)）",
        difficulty: 3,
        sourceLabel: "高雄國中二段壓軸題・南一七上 2-4",
        sourceUrl: "",
        stem: "已知 a ＝ (3²)⁴、b ＝ 3^(2⁴)、c ＝ 3² × 3⁴，則 a、b、c 三數的大小關係為何？",
        options: [
          "a ＝ b ＞ c",
          "b ＞ c ＞ a",
          "a ＞ b ＞ c",
          "b ＞ a ＞ c"
        ],
        answerIndex: 3,
        explanation: "化為同底數 3 比較指數：\n• a ＝ (3²)⁴ ＝ 3^(2×4) ＝ 3⁸\n• b ＝ 3^(2⁴) ＝ 3¹⁶（先算指數上的 2⁴ ＝ 16）\n• c ＝ 3² × 3⁴ ＝ 3^(2＋4) ＝ 3⁶\n因底數 3 ＞ 1，指數愈大其值愈大：3¹⁶ ＞ 3⁸ ＞ 3⁶，故 b ＞ a ＞ c。",
        trapTip: "有無括號差很大！(3²)⁴ 是指數相乘變 3⁸；沒有括號的 3^(2⁴) 要從上往下算 2⁴＝16，變成 3¹⁶！"
      },

      // ==================== 自然生物科（南一版・12 題） ====================
      {
        id: "jh71e2-science-01",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "養分檢測（碘液與本氏液）",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・南一七上第3章",
        sourceUrl: "",
        stem: "小晴想檢測某杯透明果汁中是否含有澱粉與葡萄糖，關於碘液與本氏液的檢測方式與結果判讀，下列敘述何者「正確」？",
        options: [
          "滴入碘液後須隔水加熱，若含有澱粉會由藍黑色變為黃褐色",
          "加入本氏液後必須隔水加熱，若葡萄糖濃度很高時常呈現橙色或紅色",
          "本氏液在常溫下即可讓葡萄糖溶液瞬間變為藍黑色",
          "碘液與本氏液皆是用來檢測脂質與礦物質的專用試劑"
        ],
        answerIndex: 1,
        explanation: "本氏液（原為淡藍色）測葡萄糖必須「隔水加熱」，隨糖濃度由低到高呈現藍→綠→黃→橙→紅，故 B 正確。碘液（原為黃褐色）測澱粉在常溫下直接變藍黑色，不須加熱，故 A、C、D 皆誤。",
        trapTip: "背熟「本氏液測葡萄糖要加熱（藍綠黃橙紅）；碘液測澱粉不加熱（黃褐變藍黑）」。"
      },
      {
        id: "jh71e2-science-02",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "食物熱量與營養標示計算",
        difficulty: 2,
        sourceLabel: "108課綱生活素養題・南一七上第3章",
        sourceUrl: "",
        stem: "某包點心的營養標示顯示每份含有：醣類 20 公克、蛋白質 5 公克、脂質 10 公克、鈉 200 毫克、水 15 公克。已知 1 公克醣類或蛋白質約產生 4 大卡熱量，1 公克脂質約產生 9 大卡熱量，則吃下一份此點心共可獲得多少大卡熱量？",
        options: [
          "140 大卡",
          "190 大卡",
          "210 大卡",
          "250 大卡"
        ],
        answerIndex: 1,
        explanation: "僅醣類、蛋白質、脂質能產生熱量，礦物質（鈉）與水皆為 0 大卡。\n• 醣類：20 × 4 ＝ 80 大卡\n• 蛋白質：5 × 4 ＝ 20 大卡\n• 脂質：10 × 9 ＝ 90 大卡\n總熱量 ＝ 80 ＋ 20 ＋ 90 ＝ 190 大卡。",
        trapTip: "營養標示裡的水、鈉（礦物質）、維生素都不提供熱量，千萬別被多餘數據干擾！"
      },
      {
        id: "jh71e2-science-03",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "酵素低溫抑制 vs. 高溫變性實驗",
        difficulty: 2,
        sourceLabel: "左營區國中二段經典實驗題・南一七上第3章",
        sourceUrl: "",
        stem: "實驗課將甲、乙兩支裝有相同新鮮唾液的試管分別處理：甲試管放入 0℃ 冰水中 10 分鐘，乙試管放入 100℃ 沸水中煮沸 10 分鐘。接著將兩試管皆放回 37℃ 溫水中，各自加入等量澱粉液反應 15 分鐘後，以本氏液隔水加熱檢測。預期顏色結果為何？",
        options: [
          "甲、乙兩試管都變為橙紅色",
          "甲、乙兩試管都維持原來的淡藍色",
          "甲試管維持淡藍色，乙試管變色（綠至橙紅色）",
          "甲試管變色（綠至橙紅色），乙試管維持原來的淡藍色"
        ],
        answerIndex: 3,
        explanation: "甲試管經 0℃ 低溫處理時，唾液澱粉酶只是活性暫時降低，結構未被破壞，回到 37℃ 後活性恢復，可將澱粉分解成麥芽糖，使本氏液變色；乙試管經 100℃ 煮沸後，蛋白質結構永久變性失活，降溫也無法恢復，無糖產生，本氏液維持淡藍色。",
        trapTip: "最愛考實驗結論：「低溫回溫能復活，高溫煮沸永失活」！"
      },
      {
        id: "jh71e2-science-04",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "光合作用光反應與碳反應",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上第3章",
        sourceUrl: "",
        stem: "關於綠色植物進行光合作用的「光反應」與「碳反應」，下列敘述何者「正確」？",
        options: [
          "光反應在葉綠體中利用光能分解水分子，並釋放出氧氣",
          "光反應直接吸收二氧化碳，並於此階段就完成葡萄糖合成",
          "碳反應只能在完全沒有陽光的深夜進行，白天光線太強會立刻停止",
          "光合作用所需的二氧化碳主要是由根部吸收，再經木質部運至葉片"
        ],
        answerIndex: 0,
        explanation: "光反應由葉綠素吸收光能將水分解並釋放氧氣，同時提供能量給碳反應；碳反應利用能量將「由氣孔進入」的二氧化碳合成葡萄糖與水，在白天光反應進行時即可同步進行，並非只在晚上進行。故僅 A 正確。",
        trapTip: "「碳反應」舊稱暗反應，許多同學誤以為「只在黑暗中進行」，其實它在白天有光時最活躍！"
      },
      {
        id: "jh71e2-science-05",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "光合作用實驗（酒精隔水加熱目的）",
        difficulty: 2,
        sourceLabel: "高雄國中二段必考實驗・南一七上第3章",
        sourceUrl: "",
        stem: "進行「光與光合作用」實驗時，將照光後的葉片依序經「沸水煮軟 → 放入酒精中隔水加熱 → 清水漂洗 → 滴加碘液」。關於「將葉片放入酒精中隔水加熱」的目的與原因，下列何者正確？",
        options: [
          "為了將葉片中的澱粉洗掉；隔水加熱是為了讓酒精快速燃燒升溫",
          "為了檢測葉片是否產生葡萄糖；隔水加熱能讓葉片直接變成紅褐色",
          "為了軟化葉片角質層；隔水加熱是為了讓水的沸點降到 50℃ 以下",
          "為了溶出葉綠素以免干擾碘液呈色觀察；因酒精易燃故採隔水加熱確保安全"
        ],
        answerIndex: 3,
        explanation: "葉綠素可溶於酒精但不溶於水，因此在酒精中加熱可溶出葉綠素使葉片褪為黃白色，便於後續滴加碘液觀察是否變藍黑色；由於酒精極易燃燒，直接以火焰加熱會起火，故必須「隔水加熱」。",
        trapTip: "實驗四步驟目的必背：沸水＝軟化細胞、酒精隔水＝溶葉綠素＋防起火、清水＝洗去酒精、碘液＝測澱粉。"
      },
      {
        id: "jh71e2-science-06",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u3",
        publisher: "nani",
        conceptTag: "葉片構造與植物24小時呼吸作用",
        difficulty: 3,
        sourceLabel: "108課綱迷思診斷題・南一七上第3章",
        sourceUrl: "",
        stem: "下列關於植物葉片構造與生理作用的敘述，何者「錯誤」？",
        options: [
          "保衛細胞呈半月形且含有葉綠體，可調節氣孔的開啟與關閉",
          "葉片表皮細胞外常覆有蠟質角質層，能減少植物體內水分過度散失",
          "葉肉組織細胞含有大量葉綠體，是植物進行光合作用的主要部位",
          "綠色植物在白天只進行光合作用，等到太陽下山無光時才開始進行呼吸作用"
        ],
        answerIndex: 3,
        explanation: "所有活細胞都需要持續能量來維持生命，因此植物不論白天或黑夜「24 小時都在進行呼吸作用」！白天因光合作用速率大於呼吸作用，整體才表現出吸收二氧化碳、釋放氧氣。故 D 敘述錯誤。",
        trapTip: "看到選項寫「植物白天『只』行光合作用、晚上才行呼吸作用」，100% 是錯誤陷阱！"
      },
      {
        id: "jh71e2-science-07",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "三類養分在消化道最先分解的部位",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・南一七上第3–4章",
        sourceUrl: "",
        stem: "小涵早餐吃了吐司（含澱粉）與煎蛋（含蛋白質與脂質）。這三種養分在人體消化道中「最先開始」被消化酵素分解的部位，依序（澱粉、蛋白質、脂質）為何？",
        options: [
          "口腔、胃、小腸",
          "口腔、食道、胃",
          "胃、小腸、大腸",
          "口腔、小腸、小腸"
        ],
        answerIndex: 0,
        explanation: "• 澱粉：最先在「口腔」被唾液澱粉酶初步分解。\n• 蛋白質：最先在「胃」被胃液中的蛋白酶初步分解。\n• 脂質：最先在「小腸」受膽汁乳化並由胰液酵素分解。\n故依序為「口腔、胃、小腸」。",
        trapTip: "記住口訣「口澱、胃蛋、小腸脂」；食道與大腸皆不分泌消化液！"
      },
      {
        id: "jh71e2-science-08",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "膽汁功能（乳化無酵素）與消化腺",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・南一七上第3章",
        sourceUrl: "",
        stem: "關於人體消化系統中肝臟、膽囊、胰臟與小腸的功能敘述，下列何者「正確」？",
        options: [
          "膽汁是由膽囊製造分泌的，含有強力酵素能直接將脂質分解為脂肪酸",
          "膽汁由肝臟製造並暫存於膽囊，雖不含消化酵素，但能將脂質乳化成微小油滴",
          "吃下的食物會依序通過口腔、胃、肝臟、胰臟，最後進入小腸被吸收",
          "大腸內壁佈滿絨毛，是人體吸收葡萄糖與胺基酸最主要的場所"
        ],
        answerIndex: 1,
        explanation: "膽汁由「肝臟」製造、儲存在「膽囊」，經導管注入小腸，完全不含消化酵素，僅做物理性「乳化脂質」增加接觸面積，故 B 正確。C 錯在肝臟與胰臟為消化腺，食物不會進入；D 錯在絨毛位於「小腸」，大腸主責吸收剩餘水分與形成糞便。",
        trapTip: "兩大消化鐵律：「膽汁肝造囊存無酵素」、「食物絕不經過肝與胰」。"
      },
      {
        id: "jh71e2-science-09",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "植物維管束與環狀剝皮死因",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上第4章",
        sourceUrl: "",
        stem: "若對一棵木本雙子葉大樹的樹幹進行完全的「環狀剝皮」（剝除整圈樹皮，僅傷及外側韌皮部而未傷及內部木質部），一段時間後整棵樹仍會死亡，其最根本的連鎖原因為何？",
        options: [
          "韌皮部被切斷，葉片製造的養分無法向下送至根部，根部餓死後便無法再吸收水分",
          "木質部立刻中斷，水分當天就無法送到葉片導致立即枯萎",
          "形成層立即停止分裂，導致葉片上的氣孔永遠打不開",
          "樹皮失去保護後，所有水分會經由木質部向下倒流回土壤"
        ],
        answerIndex: 0,
        explanation: "雙子葉木本莖為「內木外韌」，環狀剝皮去除樹皮時會切斷「韌皮部」。雖然初期木質部仍能往上送水，但葉片光合作用產生的養分無法向下運送給根部，根部細胞耗盡養分而餓死，最終失去吸水能力導致全株死亡。",
        trapTip: "環狀剝皮因果鏈：斷韌皮部 ➔ 養分下不去（傷口上方腫大）➔ 根餓死 ➔ 無法吸水 ➔ 樹死！"
      },
      {
        id: "jh71e2-science-10",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "木質部、韌皮部與年輪形成",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・南一七上第4章",
        sourceUrl: "",
        stem: "關於雙子葉木本植物莖的維管束與年輪敘述，下列何者「正確」？",
        options: [
          "木質部負責由葉片向根部雙向運送養分",
          "韌皮部負責由根部單向向上運送水分與礦物質",
          "年輪是由形成層隨季節分裂產生的木質部細胞大小與顏色深淺交替所形成",
          "春夏季節雨量充沛溫暖，形成層長出的木質部細胞特別小且顏色深"
        ],
        answerIndex: 2,
        explanation: "雙子葉木本莖中的「形成層」向內分裂出新的木質部：春夏溫暖多雨時木質部細胞大而色淺，秋冬寒冷乾燥時細胞小而色深，一淺一深即構成一年份的年輪，故 C 正確。A、B 將木質部（單向送水）與韌皮部（雙向送養分）功能顛倒；D 將春夏與秋冬特徵寫反。",
        trapTip: "記住「年輪都是木質部」：春夏長得好（細胞大、色淺），秋冬長得慢（細胞小、色深）。"
      },
      {
        id: "jh71e2-science-11",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "動脈、靜脈與微血管結構比較",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・南一七上第4章",
        sourceUrl: "",
        stem: "醫院檢驗師幫民眾抽血檢查，而中醫師則習慣按壓手腕量測脈搏。關於人體動脈、靜脈與微血管的比較，下列何者「正確」？",
        options: [
          "動脈管壁最薄，便於紅血球直接穿出血管交換養分",
          "微血管流速最快且血壓最高，因此能觸摸到強烈的脈搏",
          "靜脈內常有瓣膜可防止血液倒流，且血壓較低，是抽血與靜脈注射的常見血管",
          "人體所有動脈內流動的都是充氧血，所有靜脈內流動的都是減氧血"
        ],
        answerIndex: 2,
        explanation: "靜脈負責將血液送回心臟，血壓較低、管壁較動脈薄且常具「瓣膜」防倒流，適合抽血與打點滴，故 C 正確。A 錯在動脈管壁最厚有彈性（管壁最薄僅一層細胞是微血管）；B 錯在微血管流速最慢利於物質交換；D 錯在肺動脈為減氧血、肺靜脈為充氧血。",
        trapTip: "抽血找「靜脈（有瓣膜、血壓低）」、摸脈搏找「動脈（彈性厚壁）」、換氣找「微血管（最薄最慢）」。"
      },
      {
        id: "jh71e2-science-12",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "science",
        unitId: "jh-7-1-science-u4",
        publisher: "nani",
        conceptTag: "心臟四腔室與肺循環路徑（肺動脈例外）",
        difficulty: 3,
        sourceLabel: "高雄國中二段壓軸題・南一七上第4章",
        sourceUrl: "",
        stem: "當血液離開心臟的「右心室」進行肺循環並回到心臟時，其完整路徑與血氧狀態變化何者「正確」？",
        options: [
          "右心室 → 肺動脈（減氧血）→ 肺部微血管（換氣變充氧血）→ 肺靜脈（充氧血）→ 左心房",
          "右心室 → 主動脈（充氧血）→ 肺部微血管（變減氧血）→ 大靜脈 → 左心房",
          "右心室 → 肺靜脈（減氧血）→ 肺部微血管（變充氧血）→ 肺動脈 → 右心房",
          "右心室 → 肺動脈（充氧血）→ 肺部微血管（變減氧血）→ 肺靜脈 → 左心室"
        ],
        answerIndex: 0,
        explanation: "肺循環起點為「右心室」（含全身送回的減氧血）➔ 壓入「肺動脈」（流減氧血）➔ 經「肺部微血管」排出 CO₂、吸收 O₂ 變為充氧血 ➔ 經「肺靜脈」（流充氧血）➔ 回到「左心房」，完成肺循環。",
        trapTip: "肺循環最大陷阱：「肺動脈＝減氧血、肺靜脈＝充氧血」，且永遠是「心室出發、心房回來」！"
      },

      // ==================== 社會科（康軒版・12 題：歷史4＋地理4＋公民4） ====================
      {
        id: "jh71e2-social-01",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-hist-u2",
        publisher: "kangxuan",
        conceptTag: "清初渡台禁令與羅漢腳社會",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・康軒七上歷史第3章",
        sourceUrl: "",
        stem: "清帝國將台灣納入版圖初期，採取「為防台而治台」的消極方針，頒布「渡台禁令」，規定渡台漢人必須申請照單且嚴禁攜帶家眷。此項政策最直接造成早期台灣社會出現哪一種現象？",
        options: [
          "台灣成為當時全中國女性人口比例最高的地區",
          "西方各國商人獲准在淡水與基隆自由設立洋行通商",
          "從此不再有任何漢人渡海來台，台灣稻米產量大減",
          "大量無妻室、無固定職業者（俗稱「羅漢腳」）流竄，男女比例嚴重失衡"
        ],
        answerIndex: 3,
        explanation: "清初渡台禁令禁止攜眷（尤限客籍人士），導致來台者多為單身男性，形成男女比例懸殊與大量無家室遊民「羅漢腳」，並流傳「有唐山公，無唐山媽」俗諺，使治安較不穩定。",
        trapTip: "看到「禁攜眷」直接聯想兩大結果：「男女失衡（有唐山公無唐山媽）」與「羅漢腳充斥」。"
      },
      {
        id: "jh71e2-social-02",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-hist-u2",
        publisher: "kangxuan",
        conceptTag: "清代三大水圳地理分布（含高雄曹公圳）",
        difficulty: 2,
        sourceLabel: "高雄在地連結考題・康軒七上歷史第3章",
        sourceUrl: "",
        stem: "清帝國時期台灣興建許多大型水圳，大幅提升稻米與甘蔗產量，其中最著名的三大水圳由北而南分布於台灣各地。下列水圳與所在地區的配對，何者「完全正確」？",
        options: [
          "瑠公圳—台北地區；八堡圳—彰化地區；曹公圳—高雄鳳山地區",
          "瑠公圳—彰化地區；八堡圳—高雄地區；曹公圳—台北地區",
          "瑠公圳—台南地區；八堡圳—宜蘭地區；曹公圳—新竹地區",
          "瑠公圳—高雄地區；八堡圳—台南地區；曹公圳—台北地區"
        ],
        answerIndex: 0,
        explanation: "清代台灣三大水圳由北而南分別為：台北盆地的「瑠公圳」（郭錫瑠民間集資）、彰化平原的「八堡圳」（施世榜民間集資）、以及高雄鳳山地區的「曹公圳」（鳳山知縣曹謹官民合建）。",
        trapTip: "善用口訣「北瑠公、中八堡、南曹公（高雄鳳山）」秒殺配對題！曹公圳更是三大名圳中唯一由官府主導興建。"
      },
      {
        id: "jh71e2-social-03",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-hist-u2",
        publisher: "kangxuan",
        conceptTag: "郊商組織與「一府二鹿三艋舺」",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・康軒七上歷史第3章",
        sourceUrl: "",
        stem: "清代前期台灣以米、糖銷往中國大陸，換取布匹與日用品，港口商人為避免惡性競爭並共同維護商船安全，成立商業同業組織，造就「一府、二鹿、三艋舺」的繁榮。該商業組織名稱及三港口依序對應今日何地？",
        options: [
          "洋行；台南安平、彰化鹿港、台北萬華",
          "郊（郊商）；台南、彰化鹿港、台北萬華",
          "行會；高雄左營、嘉義布袋、基隆和平島",
          "公行；台北淡水、台南府城、彰化鹿港"
        ],
        answerIndex: 1,
        explanation: "清代前期台灣與中國大陸貿易的本國商人同業組織稱為「郊」（依貿易地區如北郊、南郊或依商品如糖郊、米郊劃分）。「一府」為台南府城、「二鹿」為彰化鹿港、「三艋舺」為台北萬華（反映開發由南向北推進）。",
        trapTip: "千萬別選「洋行」！洋行是清末開港通商後「外國商人」設立的商行；清代前期本國對陸貿易組織叫「郊」。"
      },
      {
        id: "jh71e2-social-04",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-hist-u2",
        publisher: "kangxuan",
        conceptTag: "唐山祖到開台祖（移墾社會走向土著化）",
        difficulty: 3,
        sourceLabel: "108課綱歷史變遷題・康軒七上歷史第4章",
        sourceUrl: "",
        stem: "清代台灣早期因族群競爭與械鬥頻傳，漢人移民常依同姓集資成立宗族組織以互助自保。隨著世代在台灣定居繁衍，到了清代中後期，宗族組織的祭祀對象呈現出哪一種重要的社會轉變？",
        options: [
          "由祭祀來台第一代祖先的「開台祖」，改為集資祭祀原鄉共同祖先的「唐山祖」",
          "因劃界封山取消，漢人宗族全面改為祭祀平埔族祖靈",
          "完全廢除民間宗族祭祀，改由清廷班兵統一負責地方祭典",
          "由集資祭祀原鄉祖先的「唐山祖」，逐漸轉變為祭祀有實際血緣關係的「開台祖」"
        ],
        answerIndex: 3,
        explanation: "清初移墾社會人地生疏，常以同姓（未必有近親血緣）集資祭祀中國原鄉祖先，稱「唐山祖」；清代中後期漢人已在台開枝散葉數代，宗族改以共同來台的第一代祖先「開台祖」為祭祀核心，反映台灣社會由「移墾」邁向「在地土著化」。",
        trapTip: "時間軸記法：先懷念唐山（早期唐山祖）➔ 後落地生根（中後期開台祖）！"
      },
      {
        id: "jh71e2-social-05",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-geo-u2",
        publisher: "kangxuan",
        conceptTag: "冬季東北季風與北溼南乾成因",
        difficulty: 1,
        sourceLabel: "高雄在地連結考題・康軒七上地理第3章",
        sourceUrl: "",
        stem: "住在高雄的小芸在 12 月搭高鐵北上基隆探親，出發時高雄陽光普照又乾燥，一到基隆卻陰雨綿綿又溼冷。造成台灣冬季「北溼南乾」現象的最主要原因為何？",
        options: [
          "冬季盛行西南季風，基隆位於背風側因此連日降雨",
          "冬季盛行東北季風，東北部迎風坡受地形抬升多地形雨，西南部則位於山脈背風側而乾燥少雨",
          "冬季梅雨滯留鋒面長期停留在高雄外海，阻擋了降雨",
          "基隆緯度低於高雄，冬季午後對流雨特別旺盛"
        ],
        answerIndex: 1,
        explanation: "台灣冬季吹東北季風，挾帶海面水氣吹向台灣東北部（基隆、宜蘭），遇雪山與中央山脈抬升形成豐沛「地形雨」；越過山脈到達西南部（高雄、台南）時水氣已乾、空氣下沉增溫，故呈現晴朗乾燥。",
        trapTip: "關鍵配對：冬季＝東北季風＝北（迎風溼冷）、南（背風乾暖）。"
      },
      {
        id: "jh71e2-social-06",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-geo-u2",
        publisher: "kangxuan",
        conceptTag: "氣候資料判讀（夏雨冬乾 vs. 全年有雨）",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・康軒七上地理第3章",
        sourceUrl: "",
        stem: "某氣象測站的氣候資料顯示：年均溫約 25℃，最冷月均溫約 19℃；降雨高度集中於 5～9 月，11 月至隔年 3 月雨量極為稀少，屬典型的「夏雨冬乾」。該測站最可能位於哪一個城市？",
        options: [
          "基隆",
          "宜蘭",
          "高雄",
          "台北"
        ],
        answerIndex: 2,
        explanation: "北回歸線以南的高雄屬熱帶季風氣候，冬季溫暖（最冷月均溫接近 19℃），且位於東北季風背風側，呈現極鮮明的「夏雨冬乾」。基隆、宜蘭與台北冬季受東北季風迎風影響，皆屬「全年有雨」。",
        trapTip: "判讀台灣氣候圖兩步驟：看冬雨「乾不乾」定南北（冬乾＝南部），看最冷月「高不高」驗證緯度！"
      },
      {
        id: "jh71e2-social-07",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-geo-u2",
        publisher: "kangxuan",
        conceptTag: "荒溪型河川特徵與成因",
        difficulty: 2,
        sourceLabel: "高雄國中二段常考題型・康軒七上地理第4章",
        sourceUrl: "",
        stem: "台灣西南部河川（如高屏溪、曾文溪）多屬「荒溪型河川」，夏季暴雨時河水滾滾暴漲，冬季河床卻大片裸露乾涸。造成這種水文特徵最主要的兩大原因為何？",
        options: [
          "河川流路長達數千公里，加上冬季高山融雪不足",
          "西南部河川全數向東注入太平洋，導致河道過度寬廣",
          "台灣年降水量遠低於世界平均，全年都屬於乾燥沙漠氣候",
          "山高坡陡、流短水急，加上西南部降雨高度集中於夏季（乾溼季分明）"
        ],
        answerIndex: 3,
        explanation: "台灣地形山高坡陡、島嶼狹窄，河川本就流短水急蓄水不易；再加上西南部氣候「夏雨冬乾」極為顯著，造成河川豐水期與枯水期流量差距懸殊，成為典型的「荒溪型河川」。",
        trapTip: "看到「荒溪型河川」立刻找兩大關鍵字：「坡陡流短」＋「乾溼季分明（夏雨冬乾）」。"
      },
      {
        id: "jh71e2-social-08",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-geo-u2",
        publisher: "kangxuan",
        conceptTag: "台灣「多雨卻缺水」原因分析",
        difficulty: 3,
        sourceLabel: "108課綱環境議題素養・康軒七上地理第4章",
        sourceUrl: "",
        stem: "台灣年平均降水量約 2,500 毫米，是世界平均值的近 3 倍，但仍名列世界缺水地區之一。下列哪一項「並非」造成台灣水資源難以有效利用的主要原因？",
        options: [
          "地狹人稠、人口密度極高，平均每人可分配到的降雨量遠低於世界平均",
          "山勢陡峭、河川短促湍急，大部分雨水迅速奔流入海不易留存",
          "降水時空分布不均，過度集中在夏季梅雨與颱風期間",
          "台灣氣候嚴寒且完全沒有興建水庫，河川長年結冰無法取水"
        ],
        answerIndex: 3,
        explanation: "台灣屬熱帶與副熱帶季風氣候，河川並不會長年結冰，且台灣興建了眾多水庫（如曾文水庫、翡翠水庫、石門水庫等）來調節供水，故 D 明顯錯誤。A、B、C 則是台灣多雨卻缺水的三大核心成因。",
        trapTip: "注意題幹問的是「並非」（選錯誤的敘述），閱讀反向題時務必先圈出關鍵字！"
      },
      {
        id: "jh71e2-social-09",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-civ-u2",
        publisher: "kangxuan",
        conceptTag: "性別刻板印象與性別偏見",
        difficulty: 1,
        sourceLabel: "高雄國中二段常考題型・康軒七上公民第3章",
        sourceUrl: "",
        stem: "班上籌備運動會時，有同學說：「男生力氣大應該去搬重物，女生比較細心畫海報就好，女生搬東西看起來太粗魯了。」這段話最主要反映了下列哪一種觀念問題？",
        options: [
          "性別刻板印象與性別偏見",
          "客觀尊重生理性別的自然差異",
          "依法落實校園實質性別平等的措施",
          "發揮學生自治精神與多數決原則"
        ],
        answerIndex: 0,
        explanation: "將「搬重物」硬性綁定男性、「細心畫海報」綁定女性，甚至評價女生搬重物「太粗魯」，是以僵化的社會性別框架限制個人特質並帶有負面評價，屬於典型的「性別刻板印象與性別偏見」。",
        trapTip: "生理性別是指天生構造（如懷孕哺乳）；社會文化強加的「男生應該…、女生應該…」皆屬性別刻板印象！"
      },
      {
        id: "jh71e2-social-10",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-civ-u2",
        publisher: "kangxuan",
        conceptTag: "《性別平等教育法》與校園性騷擾／性霸凌防治",
        difficulty: 2,
        sourceLabel: "108課綱校園情境題・康軒七上公民第3章",
        sourceUrl: "",
        stem: "七年級的小傑在學校走廊屢次被同學嘲笑氣質「不夠像男生」，甚至被故意拉扯衣物嬉鬧，使他感到極度屈辱與恐懼。依我國《性別平等教育法》的精神，下列處置觀念何者「最正確」？",
        options: [
          "只要對方宣稱是在開玩笑且沒有造成流血外傷，就不構成性騷擾或性霸凌",
          "小傑應勇敢表達拒絕、保留相關證據，並向導師、輔導室或學校性別平等教育委員會求助申訴",
          "為了避免影響班級名譽，師長應要求雙方私下忍讓和解，不必依法通報",
          "《性別平等教育法》只保護女學生，男學生無法提出性平事件申訴"
        ],
        answerIndex: 1,
        explanation: "嘲笑他人性別氣質與非自願肢體拉扯，使當事人感到冒犯貶抑，已涉及校園性霸凌／性騷擾。依《性別平等教育法》，所有性別學生皆受平等保障，學校有法定通報與調查義務，當事人應勇敢拒絕、留證並循校內性平管道求助，故 B 正確。",
        trapTip: "性平法兩大常考重點：「保護不分男女與多元性別」、「是否構成性騷擾看當事人主觀不適與客觀合理標準，不是看加害人說『我只是開玩笑』」。"
      },
      {
        id: "jh71e2-social-11",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-civ-u2",
        publisher: "kangxuan",
        conceptTag: "學生自治與校規正當程序",
        difficulty: 2,
        sourceLabel: "左營區國中二段模擬・康軒七上公民第4章",
        sourceUrl: "",
        stem: "關於國中校園的「學生自治」與「校規制定」，下列哪一項敘述「最符合」民主與法治原則？",
        options: [
          "學生自治代表學生會可以投票廢除全校段考並自行決定放假，學校無權干預",
          "校規與服儀規範應經民主程序廣納學生、家長與教師意見，且不得牴觸法律與侵害基本人權",
          "國中生尚未滿 18 歲，因此不享有受教權，也無權對校園事務表達意見",
          "班規由班長一人直接公告實施最有效率，不需要經過班會討論表決"
        ],
        answerIndex: 1,
        explanation: "現代友善校園保障學生受教權與參與權，校規與服儀規定須符合正當程序、比例原則並邀集學生代表討論，且不可牴觸法律；同時，學生自治亦須在法令與學校合法範圍內運作，不可逾越權限廢除段考或放假，故 B 正確。",
        trapTip: "學生自治的邊界：「有參與表意權，但決議不可牴觸法律與教育法令」。"
      },
      {
        id: "jh71e2-social-12",
        stage: "jh",
        grade: 7,
        semester: 1,
        examPeriod: "exam2",
        subject: "social",
        unitId: "jh-7-1-social-civ-u2",
        publisher: "kangxuan",
        conceptTag: "班會會議規範（提案、附議、討論、表決）",
        difficulty: 3,
        sourceLabel: "108課綱民主程序素養題・康軒七上公民第4章",
        sourceUrl: "",
        stem: "七年三班召開班會討論園遊會攤位項目，甲同學提案販售冷飲，乙同學隨即舉手贊成將此案列入討論，全班討論後表決通過販售冷飲，並同時採納少數同學「自備環保杯折價 5 元」的建議。下列分析何者「正確」？",
        options: [
          "乙同學舉手贊成列入討論的動作稱為「提案」，表決後少數意見一律作廢",
          "只要有一位同學反對，全班就必須停止表決且永遠不能通過任何提案",
          "班會主席為了節省時間，應直接裁決自己喜歡的攤位並省略討論程序",
          "乙同學的動作稱為「附議」，而表決並兼顧少數合理建議，具體展現了「服從多數、尊重少數」的民主精神"
        ],
        answerIndex: 3,
        explanation: "會議規範中，甲同學提出議題為「提案（動議）」，乙同學附和贊成使之成案進入討論稱為「附議」；經過充分討論後採多數決表決，並吸納少數人的良善建議，正是「服從多數、尊重少數」的民主典範。",
        trapTip: "分清會議四步順序：提案 ➔ 附議（至少一人贊成成案）➔ 討論 ➔ 表決！"
      }
    ]
  };

  global.EXAM_BANK_JH = EXAM_BANK_JH;
})(typeof window !== "undefined" ? window : globalThis);
