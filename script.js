(() => {
  "use strict";

  const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

  // 25 則完全不重複的師者暗黑心靈雞湯 / 幹話天機（職場、教室、對學生）
  const ORACLE_QUOTES = [
    {
      day: 1,
      tag: "【十二月開局天機】",
      quote: "十二月的第一天請記住：薪水不是買斷你的靈魂，只是租借你每天八小時的耐心；到期不續約，下班就該斷網。",
      subnote: "今日宜：把「收到」打得像「已閱」，準時關掉電腦。"
    },
    {
      day: 2,
      tag: "【教室生存法則】",
      quote: "當全班突然安靜得像圖書館，先別感動——不是他們頓悟了，而是有人正在桌下偷吃東西或把聯絡簿藏起來。",
      subnote: "今日宜：眼神掃射最後一排，保持神祕微笑。"
    },
    {
      day: 3,
      tag: "【學生馴服術】",
      quote: "學生說「老師這題會考嗎？」的時候，其實是在問「我現在可以開始放空了嗎？」。請慈祥地回答：人生處處都是考題。",
      subnote: "今日宜：用玄學回答科學問題，深藏功與名。"
    },
    {
      day: 4,
      tag: "【職場渡劫】",
      quote: "行政會議的本質，就是把十分鐘能寫完的公文，拉長成一小時的集體靈魂出竅。帶支筆去，看起來像在抄筆記其實在畫曼陀羅。",
      subnote: "今日宜：坐角落、點頭如搗蒜、心裡默念寒假倒數。"
    },
    {
      day: 5,
      tag: "【週末前夕天機】",
      quote: "批改作業就像開盲盒：你永遠不知道會開出天才的火花，還是開出連 AI 都翻譯不出的甲骨文。",
      subnote: "今日宜：看不懂的字就畫一個大大的問號，讓學生自己猜。"
    },
    {
      day: 6,
      tag: "【假日護體】",
      quote: "假日看到家長傳來的「老師不好意思打擾一下」，請先深呼吸——通常後面那句話會比鬼故事還精彩。",
      subnote: "今日宜：開啟勿擾模式，週一早上再慈悲回覆。"
    },
    {
      day: 7,
      tag: "【新週醒腦】",
      quote: "黑咖啡救不了你的週一，能救你的只有「再撐三週就跨年了」這個微弱卻堅定的幻覺。",
      subnote: "今日宜：把咖啡當作神聖藥水，小口啜飲以維持法力。"
    },
    {
      day: 8,
      tag: "【教室修羅場】",
      quote: "當你講完重點五遍，還是有人舉手問「老師剛剛要翻第幾頁？」——恭喜你，你的修養又成功往聖人邁進了 0.1 公分。",
      subnote: "今日宜：把頁數寫在黑板正中央，字體放大到外太空都看得到。"
    },
    {
      day: 9,
      tag: "【職場暗黑學】",
      quote: "不要跟同事比誰比較累，因為大家都很累；要比就比誰的桌面上藏了最多零食，還能面不改色地說「我今天沒食慾」。",
      subnote: "今日宜：補充糖分，血糖穩定則天下太平。"
    },
    {
      day: 10,
      tag: "【學生語錄翻譯】",
      quote: "「老師我昨天有寫，只是忘記帶來」翻譯成白話文就是：「我昨天連書包都沒打開，但我很尊重你的想像力。」",
      subnote: "今日宜：微笑點頭，請他下課用背的寫一遍。"
    },
    {
      day: 11,
      tag: "【喉嚨保衛戰】",
      quote: "當教師久了就會明白，最頂級的威嚴不是吼得最大聲，而是你突然不說話、雙手抱胸盯著講台下，空氣自己就會凝固。",
      subnote: "今日宜：省下聲帶，用眼神發射雷射光。"
    },
    {
      day: 12,
      tag: "【年末表單地獄】",
      quote: "為什麼期末總有填不完的問卷與報表？因為上天怕老師太閒，會不小心把課本內容背得太熟。",
      subnote: "今日宜：善用複製貼上，那是人類文明最偉大的發明。"
    },
    {
      day: 13,
      tag: "【週日沉思】",
      quote: "週日晚上感到焦慮是正常的，這代表你還有良心；至於那些完全不焦慮的人，通常是因為已經看破紅塵。",
      subnote: "今日宜：早點睡，夢裡沒有早自習也沒有點名表。"
    },
    {
      day: 14,
      tag: "【課堂即興演藝】",
      quote: "老師其實是沒有奧斯卡獎的實力派演員：明明氣到快升天，下一秒還要微笑說「這位同學的想法很有創意喔」。",
      subnote: "今日宜：領完今天的微薄片酬，記得給自己掌聲。"
    },
    {
      day: 15,
      tag: "【期中末檢討】",
      quote: "看著考卷上的離譜答案不要生氣，往好處想：至少他們沒有抄隔壁同學的，展現了可貴的原創精神。",
      subnote: "今日宜：把好笑的答案截圖存檔，留作退休回憶錄。"
    },
    {
      day: 16,
      tag: "【職場真諦】",
      quote: "能用一封簡訊解決的事，就不要打電話；能用貼圖回覆的事，就不要打字；能明天再煩惱的事，今天就先放生。",
      subnote: "今日宜：善用「👌」與「收到謝謝」，優雅又省力。"
    },
    {
      day: 17,
      tag: "【教室奇蹟】",
      quote: "永遠不要低估學生在下課前三十秒爆發出來的收拾書包速度——那種效率如果拿來寫功課，人類早就移民火星了。",
      subnote: "今日宜：準時下課就是最高美德，別拖堂也別跟鐘聲作對。"
    },
    {
      day: 18,
      tag: "【師生博弈】",
      quote: "當學生一臉真誠地誇你「老師你今天好漂亮／好帥」，請提高警覺：九成機率是作業沒交，一成機率是想借衛生紙。",
      subnote: "今日宜：欣然接受讚美，然後冷靜收齊作業。"
    },
    {
      day: 19,
      tag: "【期末倒數】",
      quote: "生活就像排課表，總有幾個連堂讓你懷疑人生，但也總有幾節空堂，能讓你躲在辦公室假裝自己是隱形人。",
      subnote: "今日宜：珍惜每一節沒人找你的空堂。"
    },
    {
      day: 20,
      tag: "【冬季悟道】",
      quote: "別再問「我教的東西他們到底有沒有聽進去」，就像你也不知道自己每天吃的維他命到底吸收了多少，總之吃心安的。",
      subnote: "今日宜：盡力即可，剩下的交給時間與奇蹟。"
    },
    {
      day: 21,
      tag: "【週一渡劫】",
      quote: "如果學生今天特別亢奮，不要懷疑自己的管教能力——只是聖誕節快到了，他們體內的糖分與多巴胺提前暴走。",
      subnote: "今日宜：順水推舟，把能量引導去擦黑板或搬作業。"
    },
    {
      day: 22,
      tag: "【辦公室哲學】",
      quote: "抽屜裡的喉糖、桌面上的保溫杯、電腦旁的止痛藥，這三樣合稱「師者聖遺物」，缺一不可。",
      subnote: "今日宜：檢查聖遺物庫存，隨時準備補貨。"
    },
    {
      day: 23,
      tag: "【教室溫暖暗黑湯】",
      quote: "有時候你覺得自己像在對牛彈琴，但別灰心——說不定哪天有隻牛突然開竅，還會回頭感謝你當年沒拿琴砸牠。",
      subnote: "今日宜：繼續彈你的琴，姿態要優雅。"
    },
    {
      day: 24,
      tag: "【平安夜前哨】",
      quote: "平安夜的願望不用太奢華：只求明天全班都帶齊文具、沒有突發狀況、印表機不要卡紙、家長群組風平浪靜。",
      subnote: "今日宜：今晚吃頓好的，明天迎接本年度最終天機。"
    },
    {
      day: 25,
      tag: "【🎄 12/25 終極壓軸盛大天機 🎄】",
      quote: "聖誕快樂，偉大的渡劫師！這一年你忍住了無數次想把粉筆折斷的衝動、消化了無數張莫名其妙的表單、接住了幾十個小怪獸的情緒——你沒把誰送走，自己也沒登出職場，這本身就是今年最盛大的聖誕奇蹟！從今天起，把別人的期待還給別人，把溫柔留給自己。願你明年薪水多一點、鳥事少一點、學生聰明一點，平安順遂，永遠發光！",
      subnote: "✨ 終極天機諭令：今日免一切內耗！請立刻買杯最貴的飲料慰勞自己，Merry Christmas！"
    }
  ];

  // 聖誕鈴鐺由上到下的分層配置（共 24 格，第 25 格為下方鈴舌壓軸）
  const BELL_ROWS = [
    [1, 2],
    [3, 4, 5, 6],
    [7, 8, 9, 10, 11],
    [12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24]
  ];

  // 狀態與 DOM
  const now = new Date();
  const targetYear = now.getFullYear();
  const storageKey = `teacher_advent_opened_${targetYear}`;
  let openedDays = loadOpenedDays();
  let soundEnabled = true;
  let audioCtx = null;
  let toastTimer = null;

  const todayTextEl = document.getElementById("today-text");
  const bellGridEl = document.getElementById("bell-grid");
  const clapperWrapperEl = document.getElementById("clapper-wrapper");
  const soundToggleBtn = document.getElementById("sound-toggle");
  const soundIconEl = document.getElementById("sound-icon");
  const soundLabelEl = document.getElementById("sound-label");
  const toastEl = document.getElementById("oracle-toast");

  const modalEl = document.getElementById("oracle-modal");
  const backdropEl = document.getElementById("oracle-backdrop");
  const cardEl = document.getElementById("oracle-card");
  const closeBtn = document.getElementById("oracle-close");
  const sealEl = document.getElementById("oracle-seal");
  const modalDateEl = document.getElementById("modal-date");
  const modalWeekdayEl = document.getElementById("modal-weekday");
  const modalTagEl = document.getElementById("modal-tag");
  const modalQuoteEl = document.getElementById("modal-quote");
  const modalSubnoteEl = document.getElementById("modal-subnote");

  function loadOpenedDays() {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveOpenedDays() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...openedDays]));
    } catch {
      // 忽略無痕模式寫入限制
    }
  }

  function getWeekdayName(year, day) {
    const d = new Date(year, 11, day);
    return WEEKDAYS[d.getDay()];
  }

  // 嚴格依據電腦系統日曆判斷是否已到可開啟日期
  function isDayUnlocked(day) {
    const unlockAt = new Date(targetYear, 11, day, 0, 0, 0, 0);
    return now.getTime() >= unlockAt.getTime();
  }

  function isTodayDecDay(day) {
    return (
      now.getFullYear() === targetYear &&
      now.getMonth() === 11 &&
      now.getDate() === day
    );
  }

  function updateTodayBadge() {
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const w = WEEKDAYS[now.getDay()];
    todayTextEl.textContent = `電腦日曆：${targetYear}/${m}/${d} ${w}`;
  }

  // 建立單一日期門片
  function createDoorElement(day, isClapper = false) {
    const unlocked = isDayUnlocked(day);
    const opened = openedDays.has(day);
    const today = isTodayDecDay(day);
    const weekday = getWeekdayName(targetYear, day);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door-card";
    if (isClapper) btn.classList.add("is-clapper");
    btn.classList.add(unlocked ? "is-unlocked" : "is-locked");
    if (opened) btn.classList.add("is-opened");
    if (today) btn.classList.add("is-today");

    btn.dataset.day = String(day);
    btn.setAttribute(
      "aria-label",
      `12月${day}日 ${weekday}，${unlocked ? "已可開啟" : "尚未到開啟時間"}`
    );

    const crownTag = isClapper
      ? `<span class="clapper-crown-tag">✦ 壓軸盛典 ✦</span>`
      : "";

    const statusText = !unlocked
      ? "🔒 未到時辰"
      : opened
      ? "📜 已窺天機"
      : today
      ? "✨ 今日必開"
      : "✨ 可啟天機";

    btn.innerHTML = `
      ${crownTag}
      <span class="door-date-label ${unlocked ? "foil-gold-text" : "foil-silver-text"}">12/${day}</span>
      <span class="door-num">${day}</span>
      <span class="door-weekday ${unlocked ? "foil-gold-text" : "foil-silver-text"}">${weekday}</span>
      <span class="door-status">${statusText}</span>
    `;

    btn.addEventListener("click", () => handleDoorClick(day, btn));
    return btn;
  }

  function renderBellCalendar() {
    bellGridEl.innerHTML = "";
    BELL_ROWS.forEach((rowDays) => {
      const rowEl = document.createElement("div");
      rowEl.className = "bell-row";
      rowDays.forEach((day) => {
        rowEl.appendChild(createDoorElement(day, false));
      });
      bellGridEl.appendChild(rowEl);
    });

    clapperWrapperEl.innerHTML = "";
    clapperWrapperEl.appendChild(createDoorElement(25, true));
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function handleDoorClick(day, btn) {
    if (!isDayUnlocked(day)) {
      btn.classList.remove("shake");
      void btn.offsetWidth;
      btn.classList.add("shake");
      playLockedSound();
      const weekday = getWeekdayName(targetYear, day);
      showToast(`🔒 天機未到！請於 12/${day}（${weekday}）再來開啟`);
      return;
    }

    // 標記為已開啟並重繪狀態
    if (!openedDays.has(day)) {
      openedDays.add(day);
      saveOpenedDays();
      btn.classList.add("is-opened");
      const statusEl = btn.querySelector(".door-status");
      if (statusEl) statusEl.textContent = "📜 已窺天機";
    }

    // 播放耶誕音效
    if (day === 25) {
      playGrandChristmasFanfare();
      triggerSparkleBurst(2.2);
    } else {
      playChristmasBellChime();
      triggerSparkleBurst(1.2);
    }

    openOracleModal(day);
  }

  function openOracleModal(day) {
    const entry = ORACLE_QUOTES.find((q) => q.day === day);
    if (!entry) return;

    const weekday = getWeekdayName(targetYear, day);
    cardEl.classList.toggle("is-finale", day === 25);
    sealEl.textContent = day === 25 ? "✦ 12/25 終極天機大揭曉 ✦" : "✦ 天機已啟 ✦";
    modalDateEl.textContent = `12/${day}`;
    modalWeekdayEl.textContent = weekday;
    modalTagEl.textContent = entry.tag;
    modalQuoteEl.textContent = `「${entry.quote}」`;
    modalSubnoteEl.textContent = entry.subnote;

    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
  }

  function closeOracleModal() {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
  }

  // ===== Web Audio API 悠揚耶誕音樂盒 & 教堂殘響合成器 =====
  let masterBus = null;

  function ensureAudioContext() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();
      masterBus = createConcertHallBus(audioCtx);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // 建立音樂廳殘響匯流排（讓音符如絲絨般悠揚延展，不乾澀機械）
  function createConcertHallBus(ctx) {
    const input = ctx.createGain();
    const dryGain = ctx.createGain();
    const wetGain = ctx.createGain();
    const convolver = ctx.createConvolver();
    const warmthFilter = ctx.createBiquadFilter();

    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 3200;
    warmthFilter.Q.value = 0.5;

    // 合成 2.8 秒立體聲自然殘響脈衝響應
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 2.8);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, 2.6);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
    }
    convolver.buffer = impulse;

    dryGain.gain.value = 0.72;
    wetGain.gain.value = 0.48;

    input.connect(warmthFilter);
    warmthFilter.connect(dryGain);
    warmthFilter.connect(convolver);
    convolver.connect(wetGain);
    dryGain.connect(ctx.destination);
    wetGain.connect(ctx.destination);

    return input;
  }

  // 柔和鋼片琴／水晶音樂盒音色（雙音微調合唱 + 柔和泛音 + 自然尾韻）
  function playBellNote(ctx, freq, startTime, duration, volume = 0.13) {
    const dest = masterBus || ctx.destination;
    const noteGain = ctx.createGain();

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const harmGain = ctx.createGain();

    oscA.type = "sine";
    oscA.frequency.setValueAtTime(freq, startTime);

    // 微微失諧 (+2.5 cents) 營造溫暖合唱感
    oscB.type = "sine";
    oscB.frequency.setValueAtTime(freq * 1.0015, startTime);

    // 柔和八度泛音，迅速淡出保留溫潤感
    oscHarm.type = "sine";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);
    harmGain.gain.setValueAtTime(0.0001, startTime);
    harmGain.gain.linearRampToValueAtTime(0.18, startTime + 0.03);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.6, duration * 0.45));

    // 柔和起音 (35ms) + 悠長自然衰減
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + duration * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.35);

    oscA.connect(noteGain);
    oscB.connect(noteGain);
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(dest);

    const stopAt = startTime + duration * 1.45;
    oscA.start(startTime);
    oscB.start(startTime);
    oscHarm.start(startTime);
    oscA.stop(stopAt);
    oscB.stop(stopAt);
    oscHarm.stop(stopAt);
  }

  // 溫暖弦樂／天使合唱襯底和弦
  function playWarmPadChord(ctx, freqs, startTime, duration, volume = 0.045) {
    const dest = masterBus || ctx.destination;
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const padGain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);

      padGain.gain.setValueAtTime(0.0001, startTime);
      padGain.gain.linearRampToValueAtTime(volume, startTime + 0.32);
      padGain.gain.setValueAtTime(volume * 0.85, startTime + duration * 0.65);
      padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.8);

      osc.connect(padGain);
      padGain.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.9);
    });
  }

  // 開啟每日日曆：悠揚抒情版《平安夜》鋼片琴 + 豎琴琶音與溫暖和弦
  function playChristmasBellChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime + 0.03;

    // 溫暖 Cmaj7 和弦襯底
    playWarmPadChord(ctx, [261.63, 329.63, 392.0, 493.88], t, 2.8, 0.036);
    playWarmPadChord(ctx, [196.0, 293.66, 392.0, 493.88], t + 2.3, 2.4, 0.034);

    // 輕柔豎琴上行琶音前奏 + 《平安夜》悠揚樂句（帶自然呼吸感與漸慢）
    const melody = [
      // 豎琴夢幻前奏
      [523.25, 0.0, 0.9, 0.06],
      [659.25, 0.11, 0.9, 0.07],
      [783.99, 0.22, 1.0, 0.08],
      [987.77, 0.34, 1.2, 0.08],
      // Silent Night 主旋律 (G4 - A4 - G4 - E4 ...)
      [783.99, 0.62, 1.1, 0.13],
      [880.0, 1.15, 0.55, 0.11],
      [783.99, 1.46, 0.85, 0.12],
      [659.25, 1.92, 1.65, 0.13],
      // 第二句微幅漸慢收尾
      [783.99, 2.68, 1.1, 0.12],
      [880.0, 3.24, 0.58, 0.11],
      [783.99, 3.58, 0.9, 0.12],
      [659.25, 4.08, 2.1, 0.13]
    ];
    melody.forEach(([freq, offset, dur, vol]) => {
      playBellNote(ctx, freq, t + offset, dur, vol);
    });
  }

  // 12/25 最盛大的悠揚耶誕交響音樂盒（We Wish You a Merry Christmas 抒情華麗版）
  function playGrandChristmasFanfare() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime + 0.03;

    // 豐滿和弦進程：C -> F -> G7 -> Cmaj9
    playWarmPadChord(ctx, [261.63, 329.63, 392.0], t + 0.2, 1.8, 0.042);
    playWarmPadChord(ctx, [349.23, 440.0, 523.25], t + 1.8, 1.6, 0.042);
    playWarmPadChord(ctx, [196.0, 293.66, 392.0, 493.88], t + 3.2, 1.5, 0.042);
    playWarmPadChord(ctx, [261.63, 329.63, 392.0, 587.33], t + 4.5, 2.6, 0.048);

    const notes = [
      // 金色豎琴開場琶音
      [523.25, 0.0, 0.9, 0.07],
      [659.25, 0.09, 0.9, 0.08],
      [783.99, 0.18, 1.0, 0.08],
      [1046.5, 0.28, 1.2, 0.09],
      // 悠揚主旋律
      [392.0, 0.55, 0.65, 0.11],
      [523.25, 0.92, 0.75, 0.13],
      [523.25, 1.32, 0.45, 0.11],
      [587.33, 1.56, 0.45, 0.12],
      [523.25, 1.80, 0.45, 0.12],
      [493.88, 2.04, 0.45, 0.11],
      [440.0, 2.28, 0.85, 0.13],
      [440.0, 2.74, 0.75, 0.12],
      [587.33, 3.16, 0.75, 0.13],
      [587.33, 3.56, 0.45, 0.11],
      [659.25, 3.80, 0.45, 0.12],
      [587.33, 4.04, 0.45, 0.12],
      [523.25, 4.28, 0.45, 0.12],
      [493.88, 4.52, 0.95, 0.12],
      // 華麗漸慢大結局
      [392.0, 5.02, 0.75, 0.12],
      [659.25, 5.42, 1.1, 0.13],
      [783.99, 5.82, 1.8, 0.14],
      [1046.5, 5.95, 2.4, 0.14]
    ];
    notes.forEach(([freq, offset, dur, vol]) => {
      playBellNote(ctx, freq, t + offset, dur, vol);
    });
  }

  // 未解鎖時的低沉鎖定提示音
  function playLockedSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(110, t + 0.18);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  // ===== 金銀閃耀星塵畫布 =====
  const canvas = document.getElementById("sparkle-canvas");
  const ctx2d = canvas.getContext("2d");
  const particles = [];
  let burstBoost = 0;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle(isBurst = false) {
    const isGold = Math.random() > 0.38;
    return {
      x: isBurst ? canvas.width * 0.5 + (Math.random() - 0.5) * 260 : Math.random() * canvas.width,
      y: isBurst ? canvas.height * 0.45 + (Math.random() - 0.5) * 200 : Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (isBurst ? 3.2 : 0.35),
      vy: isBurst ? (Math.random() - 0.7) * 3.4 : -0.15 - Math.random() * 0.45,
      size: Math.random() * 2.5 + 0.8,
      alpha: Math.random() * 0.7 + 0.25,
      twinkleSpeed: 0.02 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
      color: isGold ? "255, 224, 120" : "226, 232, 240"
    };
  }

  function initParticles() {
    particles.length = 0;
    const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 14000));
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(false));
    }
  }

  function triggerSparkleBurst(multiplier = 1) {
    burstBoost = multiplier;
    const extra = Math.round(28 * multiplier);
    for (let i = 0; i < extra; i++) {
      particles.push(createParticle(true));
    }
    if (particles.length > 180) {
      particles.splice(0, particles.length - 140);
    }
  }

  function animateParticles() {
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    if (burstBoost > 0) burstBoost = Math.max(0, burstBoost - 0.02);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.phase += p.twinkleSpeed;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      const glow = 0.45 + 0.55 * Math.sin(p.phase);
      const a = Math.min(1, p.alpha * glow + burstBoost * 0.12);

      ctx2d.beginPath();
      ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx2d.fillStyle = `rgba(${p.color}, ${a.toFixed(3)})`;
      ctx2d.shadowBlur = p.size * 5;
      ctx2d.shadowColor = `rgba(${p.color}, 0.85)`;
      ctx2d.fill();
    }

    requestAnimationFrame(animateParticles);
  }

  // 事件綁定
  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundIconEl.textContent = soundEnabled ? "🔔" : "🔕";
    soundLabelEl.textContent = soundEnabled ? "音效：開啟" : "音效：靜音";
    if (soundEnabled) {
      const ctx = ensureAudioContext();
      if (ctx) playBellNote(ctx, 880, ctx.currentTime, 0.35, 0.12);
    }
  });

  closeBtn.addEventListener("click", closeOracleModal);
  backdropEl.addEventListener("click", closeOracleModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl.classList.contains("is-open")) {
      closeOracleModal();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  // 初始化
  updateTodayBadge();
  renderBellCalendar();
  resizeCanvas();
  initParticles();
  animateParticles();
})();
