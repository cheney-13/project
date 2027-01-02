const STORAGE_PREFIX = "jgQuiz4_history_";
const TOTAL_QUESTIONS = 20;
const LEVEL_LABELS = { normal: "一般", advanced: "進階" };

const root = document.getElementById("app-root");

const state = {
  screen: "home", // home | quiz | result | history
  subjectKey: null,
  level: null,
  questions: [],
  index: 0,
  score: 0,
  answered: false,
  selectedOption: null,
  wrongAnswers: []
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function historyKey(subjectKey, level) {
  return `${STORAGE_PREFIX}${subjectKey}_${level}`;
}

function getHistory(subjectKey, level) {
  try {
    const raw = localStorage.getItem(historyKey(subjectKey, level));
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveHistoryEntry(subjectKey, level, entry) {
  const list = getHistory(subjectKey, level);
  list.unshift(entry);
  localStorage.setItem(historyKey(subjectKey, level), JSON.stringify(list));
}

function formatDate(d) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function goHome() {
  state.screen = "home";
  render();
}

function startQuiz(subjectKey, level) {
  const bank = QUESTION_BANKS[subjectKey].levels[level];
  const picked = shuffle(bank).slice(0, TOTAL_QUESTIONS);
  state.screen = "quiz";
  state.subjectKey = subjectKey;
  state.level = level;
  state.questions = picked;
  state.index = 0;
  state.score = 0;
  state.answered = false;
  state.selectedOption = null;
  state.wrongAnswers = [];
  render();
}

function showHistory(subjectKey) {
  state.screen = "history";
  state.subjectKey = subjectKey;
  render();
}

function selectOption(optIndex, isCorrect) {
  if (state.answered) return;
  state.answered = true;
  state.selectedOption = optIndex;
  if (isCorrect) {
    state.score += 1;
  } else {
    const q = state.questions[state.index];
    state.wrongAnswers.push(q);
  }
  render();
}

function nextQuestion() {
  if (state.index < state.questions.length - 1) {
    state.index += 1;
    state.answered = false;
    state.selectedOption = null;
    render();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const entry = {
    date: new Date().toISOString(),
    score: state.score,
    total: state.questions.length
  };
  saveHistoryEntry(state.subjectKey, state.level, entry);
  state.screen = "result";
  render();
}

function clearHistory(subjectKey) {
  if (!confirm("確定要清除這個科目「一般」與「進階」的所有測驗紀錄嗎？此動作無法復原。")) return;
  localStorage.removeItem(historyKey(subjectKey, "normal"));
  localStorage.removeItem(historyKey(subjectKey, "advanced"));
  render();
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c === null || c === undefined) return;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  });
  return node;
}

function renderHome() {
  const subjectCards = Object.entries(QUESTION_BANKS).map(([key, bank]) => {
    const levelButtons = Object.keys(LEVEL_LABELS).map((level) => {
      const hist = getHistory(key, level);
      const lastScore = hist.length ? `最近：${hist[0].score}/${hist[0].total}` : "尚未測驗";
      return el("button", { class: "level-btn", onclick: () => startQuiz(key, level) }, [
        el("div", { class: "level-name" }, LEVEL_LABELS[level]),
        el("div", { class: "level-sub" }, lastScore)
      ]);
    });

    return el("div", { class: "subject-card" }, [
      el("div", { class: "subject-head" }, [
        el("span", { class: "emoji" }, bank.emoji),
        el("span", { class: "meta" }, [
          el("div", { class: "title" }, `${bank.name}　期末總複習測驗券`),
          el("div", { class: "sub" }, `範圍：${bank.range}`)
        ])
      ]),
      el("div", { class: "level-row" }, levelButtons),
      el("button", { class: "link-btn", onclick: () => showHistory(key) }, `查看「${bank.name}」歷史紀錄 →`)
    ]);
  });

  return el("div", {}, [
    el("div", { class: "card" }, [
      el("div", { class: "q-meta" }, `每次從題庫隨機抽出 ${TOTAL_QUESTIONS} 題，可選擇「一般」或「進階」難度`),
      el("div", { class: "subject-grid" }, subjectCards)
    ])
  ]);
}

function renderQuiz() {
  const q = state.questions[state.index];
  const bank = QUESTION_BANKS[state.subjectKey];
  const progressPct = Math.round(((state.index + (state.answered ? 1 : 0)) / state.questions.length) * 100);

  const topActions = el("div", { class: "top-actions" }, [
    el("button", { class: "link-btn", onclick: goHome }, "← 回首頁"),
    el("span", { class: "q-meta" }, `${bank.emoji} ${bank.name}　${LEVEL_LABELS[state.level]}難度　${bank.range}`)
  ]);

  const progress = el("div", { class: "progress-wrap" }, [
    el("div", { class: "progress-track" }, [
      el("div", { class: "progress-fill", style: `width:${progressPct}%` })
    ]),
    el("div", { class: "progress-label" }, `${state.index + 1} / ${state.questions.length}`)
  ]);

  let optionsNode;
  if (q.type === "tf") {
    optionsNode = el("div", { class: "tf-row" }, [
      buildOption("對 / 是", 0, q.answer === true),
      buildOption("錯 / 否", 1, q.answer === false)
    ]);
  } else {
    optionsNode = el("div", { class: "options" },
      q.options.map((opt, i) => buildOption(opt, i, i === q.answer))
    );
  }

  const cardChildren = [
    el("div", { class: "q-meta" }, `第 ${state.index + 1} 題　｜　${q.type === "tf" ? "是非題" : "選擇題"}`),
    el("div", { class: "q-text" }, q.q),
    optionsNode
  ];

  if (state.answered) {
    const correct = (q.type === "tf")
      ? (state.selectedOption === 0) === (q.answer === true)
      : state.selectedOption === q.answer;

    const fb = el("div", { class: `feedback ${correct ? "correct" : "wrong"}` }, [
      el("div", { class: "label" }, correct ? "✅ 答對了！" : "❌ 答錯了"),
      correct ? null : el("div", {}, q.explain)
    ]);
    cardChildren.push(fb);
    cardChildren.push(
      el("div", { class: "row-between" }, [
        el("span", {}),
        el("button", { class: "btn", onclick: nextQuestion },
          state.index < state.questions.length - 1 ? "下一題 →" : "查看成績 →")
      ])
    );
  }

  function buildOption(label, i, isCorrectOpt) {
    const attrs = { class: "option-btn" };
    if (state.answered) {
      attrs.disabled = "disabled";
      if (isCorrectOpt) attrs.class += " correct";
      else if (i === state.selectedOption) attrs.class += " wrong";
    } else {
      attrs.onclick = () => selectOption(i, isCorrectOpt);
    }
    return el("button", attrs, label);
  }

  return el("div", {}, [
    topActions,
    el("div", { class: "card" }, [progress, ...cardChildren])
  ]);
}

function renderResult() {
  const bank = QUESTION_BANKS[state.subjectKey];
  const pct = Math.round((state.score / state.questions.length) * 100);
  const wrongList = state.wrongAnswers.length
    ? el("ul", { class: "history-list" }, state.wrongAnswers.map((q) =>
        el("li", { style: "flex-direction:column;align-items:flex-start;gap:4px;" }, [
          el("div", { style: "font-weight:600;" }, q.q),
          el("div", { style: "color:var(--muted);font-size:12px;" }, q.explain)
        ])
      ))
    : el("div", { class: "empty-hint" }, "全部答對，太厲害了！");

  return el("div", {}, [
    el("div", { class: "card" }, [
      el("div", { class: "q-meta" }, `${bank.emoji} ${bank.name}　${LEVEL_LABELS[state.level]}難度　｜　測驗結果`),
      el("div", { class: "score-big" }, `${state.score} / ${state.questions.length}`),
      el("div", { class: "score-sub" }, `答對率 ${pct}%　｜　測驗時間：${formatDate(new Date())}`),
      el("div", { class: "row-between" }, [
        el("button", { class: "btn secondary", onclick: goHome }, "回首頁"),
        el("button", { class: "btn", onclick: () => startQuiz(state.subjectKey, state.level) }, "再測一次")
      ])
    ]),
    el("div", { class: "card" }, [
      el("div", { class: "q-meta" }, "本次答錯題目回顧"),
      wrongList
    ])
  ]);
}

function renderHistory() {
  const bank = QUESTION_BANKS[state.subjectKey];

  const levelSections = Object.keys(LEVEL_LABELS).map((level) => {
    const list = getHistory(state.subjectKey, level);
    const listNode = list.length
      ? el("ul", { class: "history-list" }, list.map((entry) => {
          const pct = Math.round((entry.score / entry.total) * 100);
          return el("li", {}, [
            el("span", { class: "date" }, formatDate(new Date(entry.date))),
            el("span", { class: `score ${pct >= 80 ? "good" : pct < 60 ? "bad" : ""}` }, `${entry.score} / ${entry.total}（${pct}%）`)
          ]);
        }))
      : el("div", { class: "empty-hint" }, "目前還沒有測驗紀錄");

    return el("div", { style: "margin-bottom:16px;" }, [
      el("div", { class: "q-meta" }, `${LEVEL_LABELS[level]}難度`),
      listNode,
      el("button", { class: "btn secondary block", style: "margin-top:8px;", onclick: () => startQuiz(state.subjectKey, level) }, `開始「${LEVEL_LABELS[level]}」測驗`)
    ]);
  });

  return el("div", {}, [
    el("div", { class: "top-actions" }, [
      el("button", { class: "link-btn", onclick: goHome }, "← 回首頁"),
      el("span", { class: "q-meta" }, `${bank.emoji} ${bank.name}　歷史紀錄`)
    ]),
    el("div", { class: "card" }, [
      ...levelSections,
      el("button", { class: "link-btn", onclick: () => clearHistory(state.subjectKey) }, "清除這個科目的所有紀錄")
    ])
  ]);
}

function render() {
  root.innerHTML = "";
  let view;
  if (state.screen === "home") view = renderHome();
  else if (state.screen === "quiz") view = renderQuiz();
  else if (state.screen === "result") view = renderResult();
  else if (state.screen === "history") view = renderHistory();
  root.appendChild(view);
}

render();
