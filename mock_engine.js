(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fyShuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }
  function normText(s) {
    return String(s == null ? "" : s)
      .replace(/\\u\{([0-9a-fA-F]+)\}/g, function (m, h) { try { return String.fromCodePoint(parseInt(h, 16)); } catch (e) { return m; } })
      .replace(/\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
      .normalize("NFC").trim().replace(/\s+/g, " ");
  }
  function resolveCorrectIndex(item) {
    if (!item || !Array.isArray(item.options) || !item.options.length) return -1;
    const ans = item.ans;
    if (typeof ans === "number" && Number.isInteger(ans) && ans >= 0 && ans < item.options.length) return ans;
    const target = normText(ans);
    const byText = item.options.findIndex(function (o) { return normText(o) === target; });
    if (byText >= 0) return byText;
    if (typeof ans === "string" && /^\d+$/.test(ans.trim())) {
      const n = parseInt(ans.trim(), 10);
      if (n >= 0 && n < item.options.length) return n;
    }
    return -1;
  }
  function fmtTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function fmtScore(n) {
    return String(Math.round(n * 100) / 100);
  }

  function collectPools() {
    const bySubject = { Maths: [], Reasoning: [], English: [], GK: [] };
    const seenTopics = new Set();
    const seenQ = new Set();
    const sources = [];
    if (Array.isArray(window.MATHS_CHAPTERS)) sources.push(window.MATHS_CHAPTERS);
    if (Array.isArray(window.REASONING_CHAPTERS)) sources.push(window.REASONING_CHAPTERS);
    if (Array.isArray(window.ENGLISH_CHAPTERS)) sources.push(window.ENGLISH_CHAPTERS);
    if (typeof TOPICS_DATA !== "undefined" && Array.isArray(TOPICS_DATA)) sources.push(TOPICS_DATA);
    sources.forEach(function (topics) {
      topics.forEach(function (topic) {
        if (!topic || !topic.id || seenTopics.has(topic.id)) return;
        seenTopics.add(topic.id);
        const subj = bySubject.hasOwnProperty(topic.subject) ? topic.subject : null;
        if (!subj || !topic.content) return;
        const loc = topic.content.hinglish || topic.content.english || topic.content.hindi;
        if (!loc || !Array.isArray(loc.tiers)) return;
        loc.tiers.forEach(function (tier) {
          (tier.practice || []).forEach(function (p) {
            if (!p || !p.q || !Array.isArray(p.options) || p.options.length !== 4) return;
            const key = normText(p.q);
            if (seenQ.has(key)) return;
            seenQ.add(key);
            bySubject[subj].push({ q: p.q, options: p.options, ans: p.ans, exp: p.exp || "", subject: subj, source: topic.id });
          });
        });
      });
    });
    if (typeof window.generateInfiniteMathAndReasoning === "function") {
      [["Maths", 24], ["Reasoning", 24]].forEach(function (pair) {
        let generated = [];
        try { generated = window.generateInfiniteMathAndReasoning(pair[0], pair[1]) || []; } catch (e) { generated = []; }
        generated.forEach(function (p) {
          if (!p || !p.q || !Array.isArray(p.options) || p.options.length !== 4) return;
          const key = normText(p.q);
          if (seenQ.has(key)) return;
          seenQ.add(key);
          bySubject[pair[0]].push({ q: p.q, options: p.options, ans: p.ans, exp: p.exp || "", subject: pair[0], source: "dynamic_generator" });
        });
      });
    }
    return bySubject;
  }

  function prepareOne(item) {
    const correctOrig = resolveCorrectIndex(item);
    const options = fyShuffle(item.options.map(function (text, origIndex) { return { text: text, origIndex: origIndex }; }));
    return {
      q: item.q,
      exp: item.exp || "",
      subject: item.subject,
      source: item.source || "",
      options: options,
      correctOrig: correctOrig,
      correctText: correctOrig >= 0 ? item.options[correctOrig] : ""
    };
  }

  function prepareQuestions(kind, subject) {
    const pools = collectPools();
    const picked = [];
    const usedQ = new Set();
    function takeFrom(list, n) {
      const shuffled = fyShuffle(list);
      for (let i = 0; i < shuffled.length && n > 0; i++) {
        const key = normText(shuffled[i].q);
        if (usedQ.has(key)) continue;
        usedQ.add(key);
        picked.push(shuffled[i]);
        n--;
      }
      return n;
    }
    let total, duration;
    if (kind === "subject") {
      total = 15;
      duration = 12 * 60;
      takeFrom(pools[subject] || [], total);
    } else {
      total = 20;
      duration = 15 * 60;
      const quotas = { Maths: 6, Reasoning: 6, English: 4, GK: 4 };
      Object.keys(quotas).forEach(function (s) { takeFrom(pools[s] || [], quotas[s]); });
      if (picked.length < total) {
        const combined = fyShuffle([].concat(pools.Maths || [], pools.Reasoning || [], pools.English || [], pools.GK || []));
        for (let i = 0; i < combined.length && picked.length < total; i++) {
          const key = normText(combined[i].q);
          if (usedQ.has(key)) continue;
          usedQ.add(key);
          picked.push(combined[i]);
        }
      }
    }
    return {
      kind: kind === "subject" ? "subject" : "mixed",
      subject: subject || "",
      duration: duration,
      questions: fyShuffle(picked).map(prepareOne)
    };
  }

  function computeResult(questions, answers) {
    let correct = 0, wrong = 0, skipped = 0;
    questions.forEach(function (q, i) {
      const a = answers ? answers[i] : null;
      if (a === null || a === undefined) skipped++;
      else if (a === q.correctOrig) correct++;
      else wrong++;
    });
    const attempted = correct + wrong;
    return {
      correct: correct,
      wrong: wrong,
      skipped: skipped,
      attempted: attempted,
      score: correct * 2 - wrong * 0.5,
      maxScore: questions.length * 2,
      accuracy: attempted ? Math.round((correct / attempted) * 1000) / 10 : 0
    };
  }

  let lobbySel = { kind: "mixed", subject: "Maths" };
  let test = null;
  let timerId = null;

  const SUBJECT_CHIPS = [
    { value: "Maths", label: "Maths" },
    { value: "Reasoning", label: "Reasoning" },
    { value: "English", label: "English" },
    { value: "GK", label: "GK & GS" }
  ];

  function openMockLobby() {
    const overlay = $("mock-lobby-overlay");
    if (!overlay) return;
    const mixed = lobbySel.kind === "mixed";
    overlay.innerHTML =
      '<div class="mock-lobby-wrap">' +
        '<div class="mock-lobby-card">' +
          '<button class="mock-close-x" onclick="tcsCloseLobby()">&times;</button>' +
          '<div class="mock-lobby-title">🎯 Timed Mock Test</div>' +
          '<div class="mock-lobby-sub">Real Exam Simulator &bull; +2.0 sahi jawab par &bull; -0.50 galat jawab par &bull; Submit par +50 XP</div>' +
          '<div class="mock-type-card' + (mixed ? " selected" : "") + '" onclick="tcsSelectKind(\'mixed\')">' +
            '<div class="mock-type-name">Full Mixed Mini-Mock</div>' +
            '<div class="mock-type-meta">20 Questions &bull; 15 Minutes &bull; Maths + Reasoning + English + GK/GS</div>' +
          '</div>' +
          '<div class="mock-type-card' + (!mixed ? " selected" : "") + '" onclick="tcsSelectKind(\'subject\')">' +
            '<div class="mock-type-name">Subject-Wise Speed Mock</div>' +
            '<div class="mock-type-meta">15 Questions &bull; 12 Minutes &bull; Maths / Reasoning / English / GK &amp; GS</div>' +
          '</div>' +
          '<div class="mock-subject-row">' +
            SUBJECT_CHIPS.map(function (c) {
              return '<button class="mock-subject-chip' + (lobbySel.subject === c.value ? " selected" : "") + '" onclick="tcsSelectSubject(\'' + c.value + '\')">' + esc(c.label) + '</button>';
            }).join("") +
          '</div>' +
          '<div class="mock-lobby-info">' + (mixed ? "Mixed test me subjects quota-wise mix honge — har baar Fisher-Yates shuffle se bilkul naye sawal set banta hai." : "Subject-wise test me " + esc(lobbySel.subject === "GK" ? "GK & GS" : lobbySel.subject) + " ke sawal (existing chapters + generator) shuffle hokar aayenge.") + '</div>' +
          '<button class="mock-start-btn" onclick="tcsStartFromLobby()">Start Mock Test &rarr;</button>' +
        '</div>' +
      '</div>';
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function tcsCloseLobby() {
    const overlay = $("mock-lobby-overlay");
    if (overlay) overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }
  function tcsSelectKind(kind) {
    lobbySel.kind = kind;
    openMockLobby();
  }
  function tcsSelectSubject(subject) {
    lobbySel.subject = subject;
    if (lobbySel.kind !== "subject") lobbySel.kind = "subject";
    openMockLobby();
  }
  function tcsStartFromLobby() {
    startTimedMock(lobbySel.kind, lobbySel.subject);
  }

  function startTimedMock(kind, subject) {
    const prepared = prepareQuestions(kind, subject);
    if (!prepared.questions.length) {
      alert("Mock Test ke liye sawal load nahi hue. Page refresh karke dobara try karein.");
      return;
    }
    if (timerId) { clearInterval(timerId); timerId = null; }
    test = {
      kind: prepared.kind,
      subject: prepared.subject,
      duration: prepared.duration,
      questions: prepared.questions,
      current: 0,
      answers: prepared.questions.map(function () { return null; }),
      marked: prepared.questions.map(function () { return false; }),
      visited: prepared.questions.map(function () { return false; }),
      secondsLeft: prepared.duration,
      submitted: false
    };
    test.visited[0] = true;
    tcsCloseLobby();
    const overlay = $("mock-exam-overlay");
    if (!overlay) return;
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const title = test.kind === "subject"
      ? ("Subject Mock &bull; " + esc(test.subject === "GK" ? "GK & GS" : test.subject))
      : "Full Mixed Mini-Mock";
    overlay.innerHTML =
      '<div class="mock-exam-shell">' +
        '<div class="mock-topbar">' +
          '<div class="mock-topbar-title">🎯 Live Mock Test &mdash; ' + title + '</div>' +
          '<div id="mock-timer" class="mock-timer">Time Left: ' + fmtTime(test.secondsLeft) + '</div>' +
          '<button class="mock-submit-top" onclick="tcsAskSubmit()">Submit Test</button>' +
        '</div>' +
        '<div class="mock-main">' +
          '<div id="mock-qarea" class="mock-qarea"></div>' +
          '<aside id="mock-palette" class="mock-palette"></aside>' +
        '</div>' +
        '<div id="mock-confirm-wrap"></div>' +
      '</div>';
    renderQuestion();
    renderPalette();
    timerId = setInterval(function () {
      if (!test || test.submitted) return;
      test.secondsLeft--;
      updateTimer();
      if (test.secondsLeft <= 0) submitMockTest(true);
    }, 1000);
  }

  function updateTimer() {
    const el = $("mock-timer");
    if (!el || !test) return;
    el.textContent = "Time Left: " + fmtTime(test.secondsLeft);
    el.className = "mock-timer" + (test.secondsLeft <= 60 ? " danger" : (test.secondsLeft <= 300 ? " amber" : ""));
  }

  function statusOf(i) {
    if (test.marked[i]) return "marked";
    if (test.answers[i] !== null && test.answers[i] !== undefined) return "answered";
    if (test.visited[i]) return "notanswered";
    return "notvisited";
  }

  function renderPalette() {
    const wrap = $("mock-palette");
    if (!wrap || !test) return;
    const counts = { answered: 0, marked: 0, notanswered: 0, notvisited: 0 };
    test.questions.forEach(function (q, i) { counts[statusOf(i)]++; });
    const btns = test.questions.map(function (q, i) {
      const st = statusOf(i);
      return '<button class="mock-pal-btn ' + st + (i === test.current ? " current" : "") + '" onclick="tcsJump(' + i + ')">' + (i + 1) + '</button>';
    }).join("");
    wrap.innerHTML =
      '<div class="mock-pal-head">Question Palette</div>' +
      '<div class="mock-legend">' +
        '<span><i class="dot answered"></i>Answered (' + counts.answered + ')</span>' +
        '<span><i class="dot marked"></i>Marked (' + counts.marked + ')</span>' +
        '<span><i class="dot notanswered"></i>Not Answered (' + counts.notanswered + ')</span>' +
        '<span><i class="dot notvisited"></i>Not Visited (' + counts.notvisited + ')</span>' +
      '</div>' +
      '<div class="mock-pal-grid">' + btns + '</div>' +
      '<button class="mock-submit-pal" onclick="tcsAskSubmit()">Submit Test</button>';
  }

  function formatExp(exp) {
    if (typeof formatLessonText === "function") {
      try { return formatLessonText(exp); } catch (e) {}
    }
    return esc(exp).replace(/\n/g, "<br>");
  }

  function renderQuestion() {
    const wrap = $("mock-qarea");
    if (!wrap || !test) return;
    const i = test.current;
    const q = test.questions[i];
    test.visited[i] = true;
    const letters = ["A", "B", "C", "D"];
    const optsHtml = q.options.map(function (opt, idx) {
      const sel = test.answers[i] === opt.origIndex;
      return '<button class="mock-opt' + (sel ? " selected" : "") + '" onclick="tcsSelectOption(' + opt.origIndex + ')">' +
        '<span class="mock-opt-letter">' + letters[idx] + '</span><span>' + esc(opt.text) + '</span></button>';
    }).join("");
    wrap.innerHTML =
      '<div class="mock-qmeta">' +
        '<span class="mock-q-badge">Question ' + (i + 1) + ' of ' + test.questions.length + '</span>' +
        '<span class="mock-q-subject">' + esc(q.subject) + '</span>' +
        '<span class="mock-mark-plus">+2.0</span>' +
        '<span class="mock-mark-minus">-0.50</span>' +
        (test.marked[i] ? '<span class="mock-marked-tag">Marked for Review</span>' : '') +
      '</div>' +
      '<div class="mock-qtext">' + esc(q.q) + '</div>' +
      '<div class="mock-opts">' + optsHtml + '</div>' +
      '<div class="mock-actions">' +
        '<button class="mock-btn-clear" onclick="tcsClearResponse()">Clear Response</button>' +
        '<button class="mock-btn-mark" onclick="tcsMarkNext()">Mark for Review &amp; Next</button>' +
        '<button class="mock-btn-next" onclick="tcsSaveNext()">Save &amp; Next &rarr;</button>' +
      '</div>';
  }

  function gotoQuestion(i) {
    test.current = Math.max(0, Math.min(test.questions.length - 1, i));
    test.visited[test.current] = true;
    renderQuestion();
    renderPalette();
  }
  function tcsJump(i) { if (test && !test.submitted) gotoQuestion(i); }
  function tcsSelectOption(origIndex) {
    if (!test || test.submitted) return;
    test.answers[test.current] = origIndex;
    renderQuestion();
    renderPalette();
  }
  function tcsClearResponse() {
    if (!test || test.submitted) return;
    test.answers[test.current] = null;
    renderQuestion();
    renderPalette();
  }
  function tcsMarkNext() {
    if (!test || test.submitted) return;
    test.marked[test.current] = true;
    if (test.current < test.questions.length - 1) gotoQuestion(test.current + 1);
    else { renderQuestion(); renderPalette(); }
  }
  function tcsSaveNext() {
    if (!test || test.submitted) return;
    if (test.current < test.questions.length - 1) gotoQuestion(test.current + 1);
    else tcsAskSubmit();
  }

  function tcsAskSubmit() {
    if (!test || test.submitted) return;
    const wrap = $("mock-confirm-wrap");
    if (!wrap) return;
    const counts = { answered: 0, marked: 0, notanswered: 0, notvisited: 0 };
    test.questions.forEach(function (q, i) { counts[statusOf(i)]++; });
    wrap.innerHTML =
      '<div class="mock-confirm"><div class="mock-confirm-card">' +
        '<div class="mock-confirm-title">Submit Test?</div>' +
        '<div class="mock-confirm-text">Answered: ' + (test.questions.length - counts.notanswered - counts.notvisited) + ' &bull; Marked: ' + counts.marked + ' &bull; Not Answered: ' + counts.notanswered + ' &bull; Not Visited: ' + counts.notvisited + '</div>' +
        '<div class="mock-confirm-text">Time left: ' + fmtTime(test.secondsLeft) + '. Submit karne ke baad jawab nahi badlenge.</div>' +
        '<div class="mock-confirm-actions">' +
          '<button class="mock-btn-clear" onclick="tcsCancelSubmit()">Cancel</button>' +
          '<button class="mock-btn-submit-red" onclick="tcsConfirmSubmit()">Submit Now</button>' +
        '</div>' +
      '</div></div>';
  }
  function tcsCancelSubmit() {
    const wrap = $("mock-confirm-wrap");
    if (wrap) wrap.innerHTML = "";
  }
  function tcsConfirmSubmit() {
    tcsCancelSubmit();
    submitMockTest(false);
  }

  function submitMockTest(auto) {
    if (!test || test.submitted) return;
    test.submitted = true;
    if (timerId) { clearInterval(timerId); timerId = null; }
    const result = computeResult(test.questions, test.answers);
    try {
      if (typeof state !== "undefined" && typeof saveState === "function") {
        state.xp = (state.xp || 0) + 50;
        saveState();
        if (typeof syncUserToCloud === "function") syncUserToCloud();
        if (typeof refreshLiveRank === "function") refreshLiveRank();
        if (typeof renderHeader === "function") renderHeader();
      }
    } catch (e) {}
    renderResult(result, auto);
  }

  function renderResult(result, auto) {
    const overlay = $("mock-exam-overlay");
    if (!overlay || !test) return;
    const items = [];
    test.questions.forEach(function (q, i) {
      const a = test.answers[i];
      if (a !== null && a !== undefined && a === q.correctOrig) return;
      const yourText = (a === null || a === undefined) ? "Not Answered (Skipped)" : (q.options.find(function (o) { return o.origIndex === a; }) || {}).text;
      const status = (a === null || a === undefined) ? "SKIPPED" : "WRONG";
      items.push(
        '<div class="mock-solution-item">' +
          '<div class="mock-sol-head">Q' + (i + 1) + ' &bull; ' + esc(q.subject) + ' &bull; <span class="mock-sol-status ' + status.toLowerCase() + '">' + status + '</span></div>' +
          '<div class="mock-sol-q">' + esc(q.q) + '</div>' +
          '<div class="mock-sol-line">Your Answer: <b>' + esc(yourText == null ? "-" : yourText) + '</b></div>' +
          '<div class="mock-sol-line correct">Correct Answer: <b>' + esc(q.correctText) + '</b></div>' +
          '<div class="mock-sol-exp">' + formatExp(q.exp) + '</div>' +
        '</div>'
      );
    });
    overlay.innerHTML =
      '<div class="mock-result-shell">' +
        '<div class="mock-topbar"><div class="mock-topbar-title">🎯 Live Mock Test &mdash; Scorecard</div>' +
        (auto ? '<div class="mock-auto-badge">Auto-Submitted (Time Up)</div>' : '<div class="mock-auto-badge green">Submitted</div>') +
        '<button class="mock-submit-top" onclick="tcsCloseExam()">Close</button></div>' +
        '<div class="mock-scorecards">' +
          '<div class="mock-score-main"><div class="mock-score-label">Total Score</div><div class="mock-score-value">' + fmtScore(result.score) + ' <span>/ ' + fmtScore(result.maxScore) + '</span></div><div class="mock-xp-badge">+50 XP Earned</div></div>' +
          '<div class="mock-stat-grid">' +
            '<div class="mock-stat"><span>Accuracy</span><b>' + result.accuracy + '%</b></div>' +
            '<div class="mock-stat"><span>Attempted</span><b>' + result.attempted + '</b></div>' +
            '<div class="mock-stat"><span>Correct</span><b class="ok">' + result.correct + '</b></div>' +
            '<div class="mock-stat"><span>Wrong</span><b class="bad">' + result.wrong + '</b></div>' +
            '<div class="mock-stat"><span>Skipped</span><b>' + result.skipped + '</b></div>' +
            '<div class="mock-stat"><span>Marked</span><b class="marked-t">' + test.marked.filter(Boolean).length + '</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="mock-result-actions">' +
          '<button class="mock-btn-new" onclick="tcsBackToLobby()">New Mock Test</button>' +
          '<button class="mock-btn-clear" onclick="tcsCloseExam()">Back to App</button>' +
        '</div>' +
        '<div class="mock-solutions-head">🔍 Detailed Solutions &amp; Mistake Analysis</div>' +
        (items.length ? '<div class="mock-solutions">' + items.join("") + '</div>' : '<div class="mock-solutions"><div class="mock-solution-item">Koi galati nahi! Sabhi attempted sawal sahi hue 🎉</div></div>') +
      '</div>';
    overlay.scrollTop = 0;
  }

  function tcsCloseExam() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (test) test.submitted = true;
    const overlay = $("mock-exam-overlay");
    if (overlay) overlay.classList.add("hidden");
    document.body.style.overflow = "";
    try { if (typeof renderTopicList === "function") renderTopicList(); } catch (e) {}
  }
  function tcsBackToLobby() {
    const overlay = $("mock-exam-overlay");
    if (overlay) overlay.classList.add("hidden");
    openMockLobby();
  }

  window.openMockLobby = openMockLobby;
  window.tcsCloseLobby = tcsCloseLobby;
  window.tcsSelectKind = tcsSelectKind;
  window.tcsSelectSubject = tcsSelectSubject;
  window.tcsStartFromLobby = tcsStartFromLobby;
  window.startTimedMock = startTimedMock;
  window.tcsSelectOption = tcsSelectOption;
  window.tcsClearResponse = tcsClearResponse;
  window.tcsMarkNext = tcsMarkNext;
  window.tcsSaveNext = tcsSaveNext;
  window.tcsJump = tcsJump;
  window.tcsAskSubmit = tcsAskSubmit;
  window.tcsCancelSubmit = tcsCancelSubmit;
  window.tcsConfirmSubmit = tcsConfirmSubmit;
  window.tcsCloseExam = tcsCloseExam;
  window.tcsBackToLobby = tcsBackToLobby;
  window.__mockEngineTest = {
    prepareQuestions: prepareQuestions,
    computeResult: computeResult,
    resolveCorrectIndex: resolveCorrectIndex,
    fyShuffle: fyShuffle,
    fmtTime: fmtTime
  };
})();
