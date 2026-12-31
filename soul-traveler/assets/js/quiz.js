// SOUL TRAVELER — 靈魂指南針測驗
(function () {
  "use strict";

  const QUESTIONS = [
    {
      q: "最近的你，心裡最常出現的念頭是？",
      options: [
        { t: "好多事情卡住了，我需要看清方向", s: "clear" },
        { t: "好吵，我只想要一點安靜", s: "calm" },
        { t: "提不起勁，好像有什麼熄滅了", s: "fire" },
        { t: "好累，只想什麼都不做", s: "rest" },
      ],
    },
    {
      q: "如果有一整天完全屬於自己，你最想做什麼？",
      options: [
        { t: "列清單、整理思緒、規劃下一步", s: "clear" },
        { t: "找一個安靜角落，泡茶或靜坐", s: "calm" },
        { t: "做一件讓自己熱血沸騰的事", s: "fire" },
        { t: "睡到自然醒，徹底放空", s: "rest" },
      ],
    },
    {
      q: "哪一句話，最貼近你現在的生活？",
      options: [
        { t: "機會很多，但我沒抓對方向", s: "clear" },
        { t: "外界太吵，我快守不住自己的節奏", s: "calm" },
        { t: "以前很有熱情，現在卻很冷淡", s: "fire" },
        { t: "身體和心，都在喊累", s: "rest" },
      ],
    },
    {
      q: "你希望香氣陪你找回什麼？",
      options: [
        { t: "清醒的專注力", s: "clear" },
        { t: "安定下來的踏實感", s: "calm" },
        { t: "重新燃起的動力", s: "fire" },
        { t: "深層放鬆的空間", s: "rest" },
      ],
    },
    {
      q: "深夜時分，你的腦袋通常在想：",
      options: [
        { t: "明天的待辦與計畫", s: "clear" },
        { t: "怎麼不讓自己被外界影響", s: "calm" },
        { t: "好久沒有這麼想做一件事了", s: "fire" },
        { t: "什麼都別想，只想睡", s: "rest" },
      ],
    },
  ];

  const RESULTS = {
    clear: {
      name: "聚財之眼",
      sub: "清晰・CLEAR",
      desc: "當思緒清晰，資源自然開始流動。你現在需要的，是一個能幫你看清方向、重新聚焦的狀態。",
      color: "var(--c-clear)",
      href: "states.html#clear",
      icon: "clear",
    },
    calm: {
      name: "靜域之心",
      sub: "安定・CALM",
      desc: "在喧囂之中，建立一個屬於自己的安靜空間。你現在需要的，是回到自己的中心，讓思緒沉澱下來。",
      color: "var(--c-calm)",
      href: "states.html#calm",
      icon: "calm",
    },
    fire: {
      name: "回火之心",
      sub: "復燃・FIRE",
      desc: "有些火並沒有熄滅，只是暫時沉睡。你現在需要的，是重新找回熱度，點燃行動的動能。",
      color: "var(--c-fire)",
      href: "states.html#fire",
      icon: "fire",
    },
    rest: {
      name: "靜息之森",
      sub: "休息・REST",
      desc: "有時候，身體只需要一片森林。你現在需要的，是允許自己停下來，深層放鬆與修復。",
      color: "var(--c-rest)",
      href: "states.html#rest",
      icon: "rest",
    },
  };

  const scores = { clear: 0, calm: 0, fire: 0, rest: 0 };
  let step = 0;

  const els = {
    progress: document.getElementById("quiz-progress-bar"),
    stepLabel: document.getElementById("quiz-step-label"),
    question: document.getElementById("quiz-question"),
    options: document.getElementById("quiz-options"),
    panel: document.getElementById("quiz-panel"),
    result: document.getElementById("quiz-result"),
  };

  function renderQuestion() {
    const total = QUESTIONS.length;
    const current = QUESTIONS[step];
    els.progress.style.width = ((step) / total * 100) + "%";
    els.stepLabel.textContent = `${String(step + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    els.question.textContent = current.q;
    els.options.innerHTML = "";
    current.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt.t;
      btn.addEventListener("click", () => selectOption(opt.s));
      els.options.appendChild(btn);
    });
  }

  function selectOption(state) {
    scores[state]++;
    step++;
    if (step < QUESTIONS.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    els.progress.style.width = "100%";
    const winner = Object.keys(scores).reduce((a, b) => (scores[b] > scores[a] ? b : a));
    const r = RESULTS[winner];
    els.panel.hidden = true;
    els.result.hidden = false;
    els.result.innerHTML = `
      <div class="scene">${getIconSVG(r.icon)}</div>
      <h3 style="color:${r.color}">${r.name}</h3>
      <p class="state-sub-title" style="color:${r.color}">${r.sub}</p>
      <p class="desc">${r.desc}</p>
      <a class="btn-cta" href="${r.href}">探索這個狀態</a>
      <button class="quiz-retry" type="button" id="quiz-retry-btn">重新測一次</button>
    `;
    document.getElementById("quiz-retry-btn").addEventListener("click", resetQuiz);
    els.result.querySelectorAll(".fade-in-element").forEach((el) => el.classList.add("visible"));
  }

  function resetQuiz() {
    step = 0;
    scores.clear = 0; scores.calm = 0; scores.fire = 0; scores.rest = 0;
    els.result.hidden = true;
    els.panel.hidden = false;
    renderQuestion();
  }

  function getIconSVG(name) {
    const icons = {
      clear: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="60" cy="60" r="38" stroke="var(--c-clear)" stroke-width="1.2" opacity="0.5"/><path d="M30 60C30 44 44 30 60 30C76 30 90 44 90 60C90 76 76 90 60 90" stroke="var(--c-clear)" stroke-width="1.4"/><circle cx="60" cy="60" r="9" fill="var(--c-clear)"/><g stroke="var(--c-clear)" stroke-width="1"><line x1="60" y1="8" x2="60" y2="20"/><line x1="60" y1="100" x2="60" y2="112"/><line x1="8" y1="60" x2="20" y2="60"/><line x1="100" y1="60" x2="112" y2="60"/></g></svg>`,
      calm: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M78 36C78 54 63 66 48 62C56 78 76 84 92 74C86 92 66 102 48 94C26 84 18 58 30 38C40 22 60 18 78 36Z" fill="var(--c-calm)" opacity="0.85"/><line x1="20" y1="96" x2="100" y2="96" stroke="var(--c-calm)" stroke-width="1" opacity="0.4"/></svg>`,
      fire: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M60 18C64 34 76 40 76 56C76 68 68 76 60 76C52 76 44 68 44 56C44 48 48 44 50 38C44 46 38 54 38 66C38 84 48 98 60 98C76 98 86 82 86 66C86 44 70 30 60 18Z" fill="var(--c-fire)" opacity="0.9"/></svg>`,
      rest: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="78" cy="42" r="20" fill="var(--c-rest)" opacity="0.15"/><path d="M78 24C68 24 60 32 60 42C60 52 68 60 78 60C81 60 84 59 87 58C83 65 75 70 66 70C52 70 41 59 41 45C41 33 49 23 60 20C66 18 72 20 78 24Z" fill="var(--c-rest)"/><path d="M22 92C22 80 42 70 60 70C78 70 98 80 98 92" stroke="var(--c-rest)" stroke-width="1" opacity="0.4"/></svg>`,
    };
    return icons[name] || "";
  }

  if (els.options) {
    renderQuestion();
  }
})();
