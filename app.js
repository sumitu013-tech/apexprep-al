if (Array.isArray(TOPICS_DATA)) {
  const subjectChapters = [
    ...(Array.isArray(window.MATHS_CHAPTERS) ? window.MATHS_CHAPTERS : []),
    ...(Array.isArray(window.REASONING_CHAPTERS) ? window.REASONING_CHAPTERS : []),
    ...(Array.isArray(window.ENGLISH_CHAPTERS) ? window.ENGLISH_CHAPTERS : []),
  ];
  const seenIds = new Set(subjectChapters.map(ch => ch && ch.id).filter(Boolean));
  const mergedTopics = [...subjectChapters, ...TOPICS_DATA.filter(tp => !seenIds.has(tp.id))];
  TOPICS_DATA.length = 0;
  TOPICS_DATA.push(...mergedTopics);
}

let state = JSON.parse(localStorage.getItem("apexprep_state_v6")) || {
  currentDay: 1,
  activeSubject: "Maths",
  xp: 0,
  completedIds: [],
  lang: "hinglish",
  soundOn: true,
  profile: {
    name: "",
    city: "",
    exam: "SSC CGL / CHSL",
    refCode: "APEX" + Math.floor(1000 + Math.random() * 9000),
    sharedBonusClaimed: false
  }
};


function getActiveExamConfig() {
  return EXAM_CONFIG[state.profile.exam] || EXAM_CONFIG["SSC CGL / CHSL"];
}

function getExamFilteredTopics(subjectId = null) {
  const userExam = state.profile.exam;
  return TOPICS_DATA.filter(topic => {
    const matchesSubject = subjectId ? topic.subject === subjectId : true;
    const matchesExam = !topic.exams || topic.exams.includes(userExam);
    return matchesSubject && matchesExam;
  });
}

function getEffectiveTiers(topic) {
  const loc = getTopicContent(topic);
  const maxTier = getActiveExamConfig().maxTier || 3;
  return loc.tiers.slice(0, maxTier);
}



const UI_TEXT = {
  hinglish: {
    dayBadge: (d) => `Day ${d} Release \u2022 2 Complete Chapters / Subject`,
    revLabel: "Revision",
    lockStatus: "Exam-Specific Syllabus Lock",
    nextDayBtn: "+ Next Day Drop",
    pathTitle: (s) => `${s} — ${state.profile.exam} Path`,
    ready: "Start",
    done: "Mastered",
    lockedDay: (d) => `Releases Day ${d}`,
    lockedPrev: (n) => `Complete Chapter #${n} first`,
    backMap: "↝ Back to Syllabus",
    conceptTitle: "\u{1F4CC} Rules & Formulas",
    exampleTitle: "\u270D\uFE0F Step-by-Step Solved Examples",
    trapTitle: "\u26A0\uFE0F Exam Traps & Shortcuts",
    startDrillBtn: (n) => `Start ${n} Practice Questions →`,
    drillProgress: (curr, total) => `Practice Question ${curr} of ${total}`,
    wrongHint: "Galat answer! Upar 'Lesson Dekhein' par click karke rule aur solved example dubara dekhein.",
    nextQBtn: "Agla Question →",
    unlockNextTierBtn: "Unlock Next Level (Tier) →",
    masterTopicBtn: "Complete Chapter & Unlock Next \u2192",
    revTitle: (i, t) => `DAILY REVISION (${i}/${t})`,
    revNext: "Agla Sawal →",
    revFinish: "Revision Complete"
  },
  hindi: {
    dayBadge: (d) => `दिन ${d} रिलीज़ • 2 अध्याय / विषय`,
    revLabel: "रिवीजन",
    lockStatus: "परीक्षा-आधारित पाठ्यक्रम लॉक",
    nextDayBtn: "+ अगला दिन (2 नए अध्याय)",
    pathTitle: (s) => `${s} — ${state.profile.exam} पाठ्यक्रम`,
    ready: "शुरू करें",
    done: "पूर्ण",
    lockedDay: (d) => `दिन ${d} को उपलब्ध होगा`,
    lockedPrev: (n) => `पहले अध्याय #${n} पूरा करें`,
    backMap: "↝ वापस जाएं",
    conceptTitle: "1. विस्तृत अवधारणा और नियम",
    exampleTitle: "2. चरण-दर-चरण हल उदाहरण",
    trapTitle: "3. परीक्षा चेतावनी (जहां गलती होती है)",
    startDrillBtn: (n) => `${n} अभ्यास प्रश्न शुरू करें →`,
    drillProgress: (curr, total) => `अभ्यास प्रश्न ${curr} / ${total}`,
    wrongHint: "गलत उत्तर! नियम और हल किया गया उदाहरण ध्यान से देखें और पढ़ना अभ्यास करें।",
    nextQBtn: "अगला अभ्यास प्रश्न →",
    unlockNextTierBtn: "अगला स्तर (Level) खोलें →",
    masterTopicBtn: "अध्याय पूर्ण करें और अगला खोलें →",
    revTitle: (i, t) => `दैनिक रिवीजन (${i}/${t})`,
    revNext: "अगला प्रश्न →",
    revFinish: "रिवीजन समाप्त करें"
  },
  english: {
    dayBadge: (d) => `Day ${d} Release \u2022 2 Complete Chapters / Subject`,
    revLabel: "Revision",
    lockStatus: "Exam-Adaptive Syllabus Lock",
    nextDayBtn: "+ Release Next Day",
    pathTitle: (s) => `${s} — ${state.profile.exam} Syllabus`,
    ready: "Start",
    done: "Mastered",
    lockedDay: (d) => `Unlocks on Day ${d}`,
    lockedPrev: (n) => `Complete Chapter #${n} first`,
    backMap: "↝ Back to Syllabus",
    conceptTitle: "\u{1F4CC} Rules & Formulas",
    exampleTitle: "\u270D\uFE0F Step-by-Step Solved Examples",
    trapTitle: "\u26A0\uFE0F Exam Traps & Shortcuts",
    startDrillBtn: (n) => `Start ${n} Practice Drills →`,
    drillProgress: (curr, total) => `Practice Question ${curr} of ${total}`,
    wrongHint: "Incorrect choice. Review the concept and worked example above, then retry.",
    nextQBtn: "Next Question →",
    unlockNextTierBtn: "Proceed to Next Tier →",
    masterTopicBtn: "Complete Chapter & Unlock Next \u2192",
    revTitle: (i, t) => `CUMULATIVE REVISION (${i}/${t})`,
    revNext: "Next Question →",
    revFinish: "Complete Revision"
  }
};

// Complete Chapter Mastery: Hindi labels use \u escapes (file-safe) so
// "Topic/Module" wording is fully replaced by Chapter/?????? at runtime.
UI_TEXT.hindi.dayBadge = (d) => `\u0926\u093f\u0928 ${d} \u0930\u093f\u0932\u0940\u091c\u093c \u2022 2 \u0905\u0927\u094d\u092f\u093e\u092f / \u0935\u093f\u0937\u092f`;
UI_TEXT.hindi.lockedPrev = (n) => `\u092a\u0939\u0932\u0947 \u0905\u0927\u094d\u092f\u093e\u092f #${n} \u092a\u0942\u0930\u093e \u0915\u0930\u0947\u0902`;
UI_TEXT.hindi.masterTopicBtn = "\u0905\u0927\u094d\u092f\u093e\u092f \u092a\u0942\u0930\u093e \u0915\u0930\u0947\u0902 \u0914\u0930 \u0905\u0917\u0932\u093e \u0916\u094b\u0932\u0947\u0902 \u2192";
UI_TEXT.hindi.conceptTitle = "\u{1F4CC} \u0928\u093f\u092f\u092e \u0914\u0930 \u092b\u0949\u0930\u094d\u092e\u0942\u0932\u0947";
UI_TEXT.hindi.exampleTitle = "\u270D\uFE0F \u091a\u0930\u0923-\u0926\u0930-\u091a\u0930\u0923 \u0939\u0932 \u0909\u0926\u093e\u0939\u0930\u0923";
UI_TEXT.hindi.trapTitle = "\u26A0\uFE0F \u092a\u0930\u0940\u0915\u094d\u0937\u093e \u091f\u094d\u0930\u0948\u092a \u0914\u0930 \u0936\u0949\u0930\u094d\u091f\u0915\u091f";

const SUBJECT_LABELS = {
  hinglish: { Maths: "Maths", Reasoning: "Reasoning", English: "English", Hindi: "Hindi", GK: "GK & GS" },
  hindi: { Maths: "गणित (Maths)", Reasoning: "तर्कशक्ति (Reasoning)", English: "अंग्रेज़ी (English)", Hindi: "सामान्य हिंदी", GK: "सामान्य ज्ञान (GK)" },
  english: { Maths: "Mathematics", Reasoning: "Reasoning", English: "English", Hindi: "Hindi", GK: "General Studies" }
};

function t(key, ...args) {
  const val = UI_TEXT[state.lang][key];
  return typeof val === "function" ? val(...args) : val;
}

function normalizeChapterTitle(title) {
  if (!title) return title;
  return title
    .replace(/Topic\s*#/gi, "Chapter #")
    .replace(/Module\s*#/gi, "Chapter #")
    .replace(/\u091f\u0949\u092a\u093f\u0915\s*#/g, "\u0905\u0927\u094d\u092f\u093e\u092f #");
}

function getTopicContent(topic) {
  const loc = topic.content[state.lang] || topic.content.hinglish;
  return { ...loc, title: normalizeChapterTitle(loc.title) };
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ================= SOUND ENGINE =================
let audioCtx = null;
function playSound(type) {
  if (!state.soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === "click") {
      osc.type = "sine"; osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.045);
      gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.start(now); osc.stop(now + 0.05);
    } else if (type === "success") {
      osc.type = "triangle"; osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.12, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now); osc.stop(now + 0.23);
    } else if (type === "error") {
      osc.type = "sawtooth"; osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(140, now + 0.16);
      gain.gain.setValueAtTime(0.09, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.start(now); osc.stop(now + 0.18);
    } else if (type === "levelup") {
      osc.type = "triangle"; osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.14, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now); osc.stop(now + 0.36);
    }
  } catch (e) {}
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  saveState();
  renderHeader();
  if (state.soundOn) playSound("click");
}

function changeLanguage(newLang) {
  state.lang = newLang;
  saveState();
  playSound("click");
  renderHeader();
  renderTabs();
  if (activeTopic) renderTierView();
  else renderTopicList();
}

function saveState() {
  localStorage.setItem("apexprep_state_v6", JSON.stringify(state));
}

function init() {
  ensureValidSubjectForExam();
  renderHeader();
  renderTabs();
  renderTopicList();
  if (!state.profile.name) {
    setTimeout(() => openProfileModal(), 350);
  } else {
    syncUserToCloud();
    refreshLiveRank();
  }
}

function ensureValidSubjectForExam() {
  const allowed = getActiveExamConfig().allowedSubjects;
  if (!allowed.includes(state.activeSubject)) {
    state.activeSubject = allowed[0];
    saveState();
  }
}

function renderHeader() {
  document.getElementById("day-badge").innerText = t("dayBadge", state.currentDay);
  document.getElementById("global-rank-display").innerText = "#--";
  document.getElementById("xp-count").innerText = state.xp;
  document.getElementById("rev-label").innerText = t("revLabel");
  document.getElementById("rev-count").innerText = state.completedIds.length;
  document.getElementById("lang-select").value = state.lang;
  document.getElementById("sound-btn").innerText = state.soundOn ? "🔊" : "🔇";
  document.getElementById("lock-status").innerText = t("lockStatus");
  document.getElementById("next-day-btn").innerText = t("nextDayBtn");

  const displayName = state.profile.name || "Guest Aspirant";
  document.getElementById("drawer-name").innerText = displayName;
  document.getElementById("drawer-avatar").innerText = displayName.charAt(0).toUpperCase();
  document.getElementById("drawer-exam").innerText = `${state.profile.exam} • Change Exam`;
  document.getElementById("ref-code-display").innerText = state.profile.refCode;
  refreshLiveRank();
}

// ================= MENU, PROFILE & SHARE ENGINE =================
function toggleMenu() {
  playSound("click");
  renderHeader();
  document.getElementById("menu-drawer").classList.remove("hidden");
}

function closeMenu() {
  document.getElementById("menu-drawer").classList.add("hidden");
}

function closeMenuOnOverlay(e) {
  if (e.target.id === "menu-drawer") closeMenu();
}

function openProfileModal() {
  playSound("click");
  document.getElementById("p-stat-rank").innerText = "#--";
  document.getElementById("p-stat-xp").innerText = state.xp;
  document.getElementById("p-stat-done").innerText = state.completedIds.length;

  document.getElementById("input-name").value = state.profile.name || "";
  document.getElementById("input-city").value = state.profile.city || "";
  document.getElementById("input-exam").value = state.profile.exam || "SSC CGL / CHSL";
  document.getElementById("profile-modal").classList.remove("hidden");
  refreshLiveRank();
}

function closeProfileModal() {
  playSound("click");
  document.getElementById("profile-modal").classList.add("hidden");
}

function saveProfile() {
  const nameVal = document.getElementById("input-name").value.trim();
  const cityVal = document.getElementById("input-city").value.trim();
  const examVal = document.getElementById("input-exam").value;

  if (!nameVal) {
    playSound("error");
    alert("Please enter your name to set up your exam syllabus and Global Rank profile.");
    return;
  }

  state.profile.name = nameVal;
  state.profile.city = cityVal || "India";
  state.profile.exam = examVal;
  ensureValidSubjectForExam();
  saveState();
  syncUserToCloud();
  refreshLiveRank();
  playSound("levelup");
  renderHeader();
  renderTabs();
  renderTopicList();
  closeProfileModal();
}

async function shareApp() {
  playSound("click");
  const rank = await getLiveRank();
  const userName = state.profile.name || "A friend";
  const shareText = `🝆 ${userName} is ranked #${rank || '--'} globally on ApexPrep AI (${state.xp} XP) for ${state.profile.exam}!\n\nJoin using Referral Code: ${state.profile.refCode}`;

  if (!state.profile.sharedBonusClaimed) {
    state.profile.sharedBonusClaimed = true;
    state.xp += 100;
    saveState();
    syncUserToCloud();
    refreshLiveRank();
    renderHeader();
  }

  if (navigator.share) {
    navigator.share({ title: "ApexPrep AI — Global Rank Challenge", text: shareText }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(shareText);
    alert(`✅ Share message & Referral Code (${state.profile.refCode}) copied! (+100 XP Bonus unlocked)`);
  } else {
    alert(shareText);
  }
}

// ================= SUBJECTS & EXAM-ADAPTIVE 3-TIER ENGINE =================
function renderTabs() {
  const nav = document.getElementById("subject-tabs");
  const allowed = getActiveExamConfig().allowedSubjects;
  const visibleSubjects = SUBJECTS.filter(s => allowed.includes(s.id));

  nav.innerHTML = visibleSubjects.map(sub => `
    <button class="tab-btn ${state.activeSubject === sub.id ? "active" : ""}" onclick="selectSubject('${sub.id}')">
      ${SUBJECT_LABELS[state.lang][sub.id]}
    </button>
  `).join("");
}

function selectSubject(subId) {
  playSound("click");
  activeTopic = null;
  partIndex = 0;
  state.activeSubject = subId;
  saveState();
  renderTabs();
  renderTopicList();
}

function releaseNextDay() {
  playSound("levelup");
  state.currentDay += 1;
  saveState();
  renderHeader();
  if (!activeTopic) renderTopicList();
}

function renderTopicList() {
  activeTopic = null;
  const main = document.getElementById("main-view");
  const examCfg = getActiveExamConfig();
  const list = getExamFilteredTopics(state.activeSubject);

  let html = `
    <div style="background:rgba(59,130,246,0.1); border:1px solid rgba(59,130,246,0.3); border-radius:9px; padding:10px 12px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <div style="font-size:12px; font-weight:700; color:#60a5fa;">🎯 Target: ${state.profile.exam}</div>
        <div style="font-size:11px; color:#94a3b8; margin-top:2px;">${examCfg.tagline}</div>
      </div>
      <button class="btn-secondary" style="font-size:11px; padding:5px 9px;" onclick="openProfileModal()">Change Exam</button>
    </div>
    <div class="section-title">${t("pathTitle", SUBJECT_LABELS[state.lang][state.activeSubject])}</div>
    <div class="chapters-progress">\u{1F4DA} Complete Chapters: ${state.completedIds.filter(id => list.some(x => x.id === id)).length} / ${list.length} mastered \u2022 4 Parts per chapter</div>
    <div style="margin-bottom:14px;">📝 Mock Test</button></div>
  `;

  if (list.length === 0) {
    html += `<div class="capsule-box"><p>Is subject ke ${state.profile.exam} complete chapters agle batch mein add ho rahe hain.</p></div>`;
    main.innerHTML = html;
    return;
  }

  list.forEach((topic, index) => {
    const loc = getTopicContent(topic);
    const effectiveTiers = getEffectiveTiers(topic);
    const totalDrills = effectiveTiers.reduce((sum, tr) => sum + tr.practice.length, 0);
    const isCompleted = state.completedIds.includes(topic.id);
    const isReleased = topic.day <= state.currentDay;
    const prevTopic = index === 0 ? null : list[index - 1];
    const prevDone = index === 0 ? true : state.completedIds.includes(prevTopic.id);

    let statusClass = "locked";
    let pillClass = "status-lock";
    let pillText = state.lang === "hindi" ? "लॉक" : "LOCKED";
    let subText = !isReleased ? t("lockedDay", topic.day) : !prevDone ? t("lockedPrev", index) : `4 Parts \u2022 ${totalDrills} Practice Qs (${state.profile.exam})`;

    if (isCompleted) {
      statusClass = "completed";
      pillClass = "status-done";
      pillText = t("done");
    } else if (isReleased && prevDone) {
      statusClass = "unlocked";
      pillClass = "status-ready";
      pillText = t("ready");
    }

    const clickAttr = (isCompleted || (isReleased && prevDone)) ? `onclick="openTopic('${topic.id}')"` : `onclick="playSound('error')"`;

    html += `
      <div class="topic-card chapter-card ${statusClass}" ${clickAttr}>
        <div style="padding-right:10px;">
          <div class="meta-row">
            <span class="badge">Chapter #${index + 1}</span>
            <span class="badge">Day ${topic.day}</span>
            <span class="badge">4 Parts \u2022 ${totalDrills} Qs</span>
          </div>
          <div class="topic-title">${loc.title}</div>
          <div class="topic-sub">${subText}</div>
        </div>
        <span class="status-pill ${pillClass}">${pillText}</span>
      </div>
    `;
  });

  main.innerHTML = html;
}

let activeTopic = null;
let tierIndex = 0;
let partIndex = 0;
let showingDrill = false;
let drillIndex = 0;
let drillOrder = [];
let drillAnswered = false;
let currentShuffledOptions = [];
let infiniteMode = false;
let infiniteQuestions = [];
let infiniteSubject = "";

function openTopic(topicId) {
  playSound("click");
  activeTopic = TOPICS_DATA.find(t => t.id === topicId);
  tierIndex = 0;
  partIndex = 0;
  showingDrill = false;
  infiniteMode = false;
  infiniteQuestions = [];
  drillIndex = 0;
  renderTierView();
}

function startTierDrills() {
  playSound("click");
  infiniteMode = false;
  infiniteQuestions = [];
  showingDrill = true;
  const practice = getActivePracticeList();
  drillOrder = shuffleArray(practice.map((_, i) => i));
  drillIndex = 0;
  drillAnswered = false;
  prepareDrillOptions();
  renderTierView();
}

function startInfinitePractice() {
  if (!window.generateInfiniteMathAndReasoning) {
    alert("Infinite Practice generator load nahi hua. Page refresh karke dobara try karein.");
    return;
  }
  playSound("click");
  infiniteSubject = activeTopic ? activeTopic.subject : state.activeSubject;
  infiniteQuestions = window.generateInfiniteMathAndReasoning(infiniteSubject, 10);
  infiniteMode = true;
  showingDrill = true;
  drillOrder = shuffleArray(infiniteQuestions.map((_, i) => i));
  drillIndex = 0;
  drillAnswered = false;
  prepareDrillOptions();
  renderTierView();
}

function getActivePracticeList() {
  if (infiniteMode) return infiniteQuestions;
  const tiers = getEffectiveTiers(activeTopic);
  return (tiers[tierIndex] && tiers[tierIndex].practice) || [];
}

function getCurrentQuestion() {
  const practice = getActivePracticeList();
  const qi = (drillOrder && drillOrder.length === practice.length && typeof drillOrder[drillIndex] === "number")
    ? drillOrder[drillIndex]
    : drillIndex;
  return practice[qi];
}

function prepareDrillOptions() {
  const qObj = getCurrentQuestion();
  drillAnswered = false;
  currentShuffledOptions = qObj ? shuffleArray(qObj.options.map((text, origIndex) => ({ text, origIndex }))) : [];
}

const CHAPTER_PARTS = [
  { title: "Part 1: Zero Basics", desc: "Zero se shuruaat: basic meaning, pehchan aur sabse chhote fundamental rules." },
  { title: "Part 2: Core Types & Rules", desc: "Exam mein aane wale saare types aur unke core rules, formulas ke saath ek jagah." },
  { title: "Part 3: Exam Traps & Shortcuts", desc: "Wahan galti hoti hai jahan sabse zyada marks katte hain \u2014 saare traps aur fast shortcuts ek saath." },
  { title: "Part 4: SSC/Railway Mains PYQs", desc: "SSC / Railway Mains level ke PYQ-pattern sawal \u2014 speed aur accuracy ki asli practice." }
];

function getChapterParts(topic) {
  const tiers = getEffectiveTiers(topic);
  const lastIdx = tiers.length - 1;
  const t0 = tiers[0];
  const t1 = tiers[1] || t0;
  const t2 = tiers[2] || t1;
  const tLast = tiers[lastIdx];
  const allTraps = tiers.map(tr => (tr.lesson && tr.lesson.trap) || "").filter(Boolean).join("\n\n");
  const mk = (i, tierIdx, src) => ({
    index: i,
    title: CHAPTER_PARTS[i].title,
    desc: CHAPTER_PARTS[i].desc,
    tierIndex: tierIdx,
    tierName: src ? src.tierName : "",
    concept: (src && src.lesson && src.lesson.concept) || "",
    solvedExample: (src && src.lesson && src.lesson.solvedExample) || "",
    formula: (src && src.lesson && src.lesson.formula) || "",
    trap: (src && src.lesson && (src.lesson.trap || src.lesson.formula)) || "",
    practice: src ? src.practice : []
  });
  const parts = [
    mk(0, 0, t0),
    mk(1, Math.min(1, lastIdx), t1),
    mk(2, Math.min(2, lastIdx), t2),
    mk(3, lastIdx, tLast)
  ];
  if (parts[2]) parts[2].trap = allTraps || parts[2].trap;
  return parts;
}

function getChapterNumber(topic) {
  const list = getExamFilteredTopics(topic.subject);
  const idx = list.findIndex(x => x.id === topic.id);
  if (idx >= 0) return idx + 1;
  const m = ((topic.content.hinglish && topic.content.hinglish.title) || "").match(/#(\d+)/);
  return m ? parseInt(m[1], 10) : 1;
}

// Long-form lesson formatter: turns plain-text lesson lines into book/PDF style blocks.
// - "Example/Problem/उदाहरण/प्रश्न" lines -> bold headings
// - consecutive bullet lines -> real <ul> list
// - "Step n:/चरण n:" lines -> separate step blocks, each step on its own line
// - **bold** markers and Step/Example prefixes -> <b>
function formatLessonText(text) {
  const raw = String(text || "");
  const headingRe = /^((?:Example|Problem|Sawal|Question)\s*\d*\s*:|\u0909\u0926\u093e\u0939\u0930\u0923\s*\d*\s*:|\u092a\u094d\u0930\u0936\u094d\u0928\s*:)/i;
  const stepRe = /^(Step|\u091a\u0930\u0923)\s*\d+\s*:/i;
  const stepPrefixRe = /^((?:Step|\u091a\u0930\u0923)\s*\d+\s*:)/i;
  let html = "";
  let inList = false;
  const closeList = () => { if (inList) { html += "</ul>"; inList = false; } };
  const inline = (s) => {
    let t = escapeHtml(s);
    t = t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    t = t.replace(stepPrefixRe, "<b>$1</b>");
    const hm = t.match(headingRe);
    if (hm && !t.startsWith("<b>")) t = t.replace(hm[0], "<b>" + hm[0] + "</b>");
    return t;
  };
  raw.split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) { closeList(); return; }
    const bulletMatch = trimmed.match(/^(?:\u2022|\u26a0\ufe0f|[-*])\s+(.*)$/);
    const body = bulletMatch ? bulletMatch[1] : trimmed;
    if (headingRe.test(body)) {
      closeList();
      html += `<div class="lesson-heading">${inline(body)}</div>`;
    } else if (stepRe.test(body)) {
      closeList();
      html += `<div class="lesson-step">${inline(body)}</div>`;
    } else if (bulletMatch) {
      if (!inList) { html += `<ul class="lesson-list">`; inList = true; }
      html += `<li>${inline(body)}</li>`;
    } else {
      closeList();
      html += `<p class="lesson-para">${inline(body)}</p>`;
    }
  });
  closeList();
  return html;
}

function selectPart(idx) {
  playSound("click");
  partIndex = idx;
  const parts = getChapterParts(activeTopic);
  tierIndex = parts[idx].tierIndex;
  showingDrill = false;
  infiniteMode = false;
  infiniteQuestions = [];
  drillIndex = 0;
  renderTierView();
}

function renderTierView() {
  const main = document.getElementById("main-view");
  const loc = getTopicContent(activeTopic);
  const tiers = getEffectiveTiers(activeTopic);
  const tier = tiers[tierIndex];

  const tierPills = tiers.map((tr, idx) => {
    const activeStyle = idx === tierIndex
      ? "background:#3b82f6; color:#fff; border-color:#3b82f6;"
      : idx < tierIndex
      ? "background:rgba(16,185,129,0.2); color:#34d399; border-color:#10b981;"
      : "opacity:0.45;";
    return `<span class="badge" style="${activeStyle}">Tier ${idx + 1}</span>`;
  }).join(" ");

  if (!showingDrill) {
    const parts = getChapterParts(activeTopic);
    const part = parts[partIndex] || parts[0];
    const partPills = parts.map((p, idx) => `<button class="part-pill ${idx === partIndex ? "active" : ""}" onclick="selectPart(${idx})">${p.title}</button>`).join("");
    const chapterNo = getChapterNumber(activeTopic);
    main.innerHTML = `
      <div class="chapter-topbar">
        <button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button>
        <button class="save-pdf-btn" onclick="openChapterPDF()">\u{1F4C4} Save Chapter PDF</button>
      </div>

      <div class="part-pills">${partPills}</div>

      <div class="meta-row">
        <span class="badge">Chapter #${chapterNo}</span>
        <span class="badge">${activeTopic.subject}</span>
        <span class="badge">${state.profile.exam}</span>
      </div>
      <h2 class="chapter-title">${loc.title}</h2>
      <div class="chapter-sub">${part.title} \u2022 ${part.tierName}</div>

      <div class="part-heading">${part.title}<span class="part-tier">${part.tierName}</span></div>
      <div class="part-desc">${part.desc}</div>

      <div class="capsule-box rules-box">
        <h4>${t("conceptTitle")}</h4>
        <div class="chapter-text lesson-body">${formatLessonText(part.concept)}</div>
        ${part.formula ? `<div class="chapter-text lesson-body" style="margin-top:12px;">${formatLessonText(part.formula)}</div>` : ""}
      </div>

      <div class="capsule-box traps-box warning">
        <h4>${t("trapTitle")}</h4>
        <div class="chapter-text lesson-body">${formatLessonText(part.trap)}</div>
      </div>

      <div class="capsule-box examples-box">
        <h4>${t("exampleTitle")}</h4>
        <div class="chapter-text lesson-body">${formatLessonText(part.solvedExample)}</div>
      </div>

      <button class="btn-primary" onclick="startTierDrills()">${partIndex === 3 ? `\u{1F4DD} Start SSC/Railway Mains PYQs (${part.practice.length}) \u2192` : t("startDrillBtn", part.practice.length)}</button>
      ${(activeTopic.subject === "Maths" || activeTopic.subject === "Reasoning") ? `<button class="btn-primary" style="background:#7c3aed; margin-top:10px;" onclick="startInfinitePractice()">♾️ Infinite Practice (New Numbers)</button>` : ""}
    `;
  } else {
    const qObj = getCurrentQuestion();
    main.innerHTML = `
      <div style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
        <button class="btn-secondary" onclick="playSound('click'); showingDrill=false; infiniteMode=false; renderTierView();">\u2190 Lesson Dekhein</button>
        <div>${tierPills}</div>
      </div>

      <span class="badge" style="color:#fbbf24; border-color:rgba(245,158,11,0.4);">
        ${infiniteMode ? `\u221e Infinite Practice \u2022 ${infiniteSubject}` : `${CHAPTER_PARTS[partIndex].title} \u2022 ${tier.tierName}`} \u2022 ${t("drillProgress", drillIndex + 1, getActivePracticeList().length)}
      </span>

      <h2 style="font-size:16px; margin:12px 0; line-height:1.5;">${qObj.q}</h2>

      ${currentShuffledOptions.map(opt => `
        <button class="option-btn" onclick="checkDrillAnswer(${opt.origIndex})">${opt.text}</button>
      `).join("")}

      <div id="drill-feedback"></div>
    `;
  }
}

// ---------- Answer matching (supports BOTH ans formats) ----------
// q.ans may be a NUMBER index (0-3) or the correct option TEXT.
// Text comparison is done after decoding any literal \uXXXX sequences,
// NFC unicode normalization, trim, and whitespace collapsing.
function normalizeAnsText(s) {
  return String(s == null ? "" : s)
    .replace(/\\u\{([0-9a-fA-F]+)\}/g, (m, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch (e) { return m; } })
    .replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .normalize("NFC").trim().replace(/\s+/g, " ");
}
function getCorrectOptionIndex(qObj) {
  if (!qObj || !Array.isArray(qObj.options) || !qObj.options.length) return -1;
  const ans = qObj.ans;
  if (typeof ans === "number" && Number.isInteger(ans) && ans >= 0 && ans < qObj.options.length) return ans;
  const target = normalizeAnsText(ans);
  const byText = qObj.options.findIndex(o => normalizeAnsText(o) === target);
  if (byText >= 0) return byText;
  if (typeof ans === "string" && /^\d+$/.test(ans.trim())) {
    const n = parseInt(ans.trim(), 10);
    if (n >= 0 && n < qObj.options.length) return n;
  }
  return -1;
}
function getCorrectAnswerText(qObj) {
  const i = getCorrectOptionIndex(qObj);
  return i >= 0 ? qObj.options[i] : "";
}
function isCorrectOption(qObj, selectedText, selectedIndex) {
  const correctIndex = getCorrectOptionIndex(qObj);
  if (correctIndex < 0) return false;
  if (typeof selectedIndex === "number" && selectedIndex === correctIndex) return true;
  const candText = (typeof selectedText === "string" && selectedText !== "") ? selectedText
    : (typeof selectedIndex === "number" && selectedIndex >= 0 ? qObj.options[selectedIndex] : selectedText);
  return normalizeAnsText(candText) === normalizeAnsText(qObj.options[correctIndex]);
}
function correctAnswerLabel() {
  if (state.lang === "hindi") return "\u0938\u0939\u0940 \u0909\u0924\u094d\u0924\u0930:";
  if (state.lang === "english") return "Correct Answer:";
  return "Sahi Jawab:";
}
function buildNextDrillButton() {
  if (drillIndex + 1 < getActivePracticeList().length) {
    return `<button class="btn-primary" onclick="nextDrill()">${t("nextQBtn")}</button>`;
  }
  if (infiniteMode) {
    return `<button class="btn-primary" style="background:#7c3aed;" onclick="startInfinitePractice()">♾️ Infinite Practice (New Numbers)</button> <button class="btn-secondary" onclick="playSound('click'); infiniteMode=false; showingDrill=false; renderTierView();">\u2190 Lesson Dekhein</button>`;
  }
  if (partIndex < 3) {
    return `<button class="btn-primary" style="background:#10b981;" onclick="selectPart(${partIndex + 1})">${CHAPTER_PARTS[partIndex + 1].title} \u2192</button>`;
  }
  return `<button class="btn-primary" style="background:#10b981;" onclick="playSound('click'); renderTopicList()">${t("masterTopicBtn")}</button>`;
}

function checkDrillAnswer(selected, selectedText) {
  if (drillAnswered) return;
  const qObj = getCurrentQuestion();
  if (!qObj) return;
  const fb = document.getElementById("drill-feedback");
  const selIndex = typeof selected === "number" ? selected : -1;
  const selText = typeof selected === "string" ? selected : selectedText;
  const isCorrect = isCorrectOption(qObj, selText, selIndex);
  drillAnswered = true;
  const isLastQuestion = drillIndex + 1 >= getActivePracticeList().length;
  const nextButtonHtml = buildNextDrillButton();
  const correctText = getCorrectAnswerText(qObj);
  if (isCorrect) {
    state.xp += 10;
    saveState();
    syncUserToCloud();
    refreshLiveRank();
    renderHeader();
    if (!infiniteMode && isLastQuestion && partIndex === 3 && !state.completedIds.includes(activeTopic.id)) {
      state.completedIds.push(activeTopic.id);
      state.xp += 40;
      saveState();
      syncUserToCloud();
      refreshLiveRank();
      renderHeader();
    }
    playSound(isLastQuestion ? "levelup" : "success");
    fb.innerHTML = `
      <div class="success-box">
        <b>Correct! (+10 XP)</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b>
        <div style="margin-top:8px;">${formatLessonText(qObj.exp)}</div>
        ${nextButtonHtml}
      </div>
    `;
  } else {
    playSound("error");
    fb.innerHTML = `
      <div class="hint-box">
        <b>${t("wrongHint")}</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b>
        <div style="margin-top:8px;">${formatLessonText(qObj.exp)}</div>
        ${nextButtonHtml}
      </div>
    `;
  }
}

function nextDrill() {
  playSound("click");
  drillIndex++;
  prepareDrillOptions();
  renderTierView();
}

function nextTier() {
  playSound("click");
  tierIndex++;
  const parts = getChapterParts(activeTopic);
  const foundPart = parts.findIndex(p => p.tierIndex === tierIndex);
  if (foundPart >= 0) partIndex = foundPart;
  showingDrill = false;
  drillIndex = 0;
  renderTierView();
}

// ================= SAVE CHAPTER PDF (PRINTABLE NOTES) =================
function escapeHtml(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildChapterPDFHtml(topic) {
  const loc = getTopicContent(topic);
  const parts = getChapterParts(topic);
  const chapterNo = getChapterNumber(topic);
  const tiers = getEffectiveTiers(topic);
  const lastTier = tiers[tiers.length - 1];
  const pyqHtml = lastTier.practice.map((q, i) => `<li><b>Q${i + 1}. ${escapeHtml(q.q)}</b><br><span class="opts">${q.options.map(o => escapeHtml(o)).join(" &nbsp;|&nbsp; ")}</span><br><span class="ans">Ans: ${escapeHtml(getCorrectAnswerText(q))}</span><div class="exp">${formatLessonText(q.exp)}</div></li>`).join("");
  const sectionsHtml = parts.map(part => `
    <section class="part${part.index > 0 ? " part-break" : ""}">
      <h2>${escapeHtml(part.title)}</h2>
      <p class="tier-line">${escapeHtml(part.tierName)}</p>
      <p class="desc">${escapeHtml(part.desc)}</p>
      <div class="box rules"><h3>\u{1F4CC} Rules &amp; Formulas</h3><div class="chapter-text lesson-body">${formatLessonText(part.concept)}${part.formula ? formatLessonText(part.formula) : ""}</div></div>
      <div class="box traps"><h3>\u26A0\uFE0F Exam Traps &amp; Shortcuts</h3><div class="chapter-text lesson-body">${formatLessonText(part.trap)}</div></div>
      <div class="box examples"><h3>\u270D\uFE0F Step-by-Step Solved Examples</h3><div class="chapter-text lesson-body">${formatLessonText(part.solvedExample)}</div></div>
      ${part.index === 3 ? `<div class="box pyq"><h3>\u{1F4DD} SSC/Railway Mains PYQs (Practice Set)</h3><ol class="pyq-list">${pyqHtml}</ol></div>` : ""}
    </section>`).join("");
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<title>${escapeHtml(loc.title)} \u2014 ApexPrep AI Complete Chapter Notes</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, Helvetica, sans-serif; color: #111827; line-height: 1.6; margin: 0 auto; max-width: 820px; padding: 24px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .cover { border-bottom: 3px solid #2563eb; padding-bottom: 14px; margin-bottom: 8px; }
  .brand { font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #2563eb; text-transform: uppercase; }
  h1 { font-size: 24px; line-height: 1.35; margin: 6px 0 8px; }
  .meta { font-size: 13px; color: #475569; line-height: 1.7; }
  .part-list { font-size: 13px; color: #334155; margin: 10px 0 0; padding-left: 18px; line-height: 1.7; }
  h2 { font-size: 19px; color: #1d4ed8; margin: 0 0 2px; }
  .tier-line { font-size: 12px; color: #64748b; margin: 0 0 4px; }
  .desc { font-size: 13px; color: #475569; margin: 0 0 12px; }
  .box { border: 1px solid #dbe4f0; border-left: 5px solid #2563eb; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; background: #f8fafc; }
  .box h3 { font-size: 14px; margin: 0 0 8px; }
  .box.rules { border-left-color: #2563eb; background: #eff6ff; } .box.rules h3 { color: #1d4ed8; }
  .box.traps { border-left-color: #e11d48; background: #fff1f2; } .box.traps h3 { color: #be123c; }
  .box.examples { border-left-color: #059669; background: #ecfdf5; } .box.examples h3 { color: #047857; }
  .box.pyq { border-left-color: #d97706; background: #fffbeb; } .box.pyq h3 { color: #b45309; }
  .chapter-text { line-height: 1.8; font-size: 14px; }
  .lesson-body > :first-child { margin-top: 0; }
  .lesson-para { margin: 0 0 10px; }
  .lesson-heading { font-size: 15px; font-weight: 800; color: #1d4ed8; margin: 16px 0 7px; line-height: 1.5; }
  .box.examples .lesson-heading { color: #047857; } .box.traps .lesson-heading { color: #be123c; }
  .lesson-list { margin: 6px 0 12px; padding-left: 22px; }
  .lesson-list li { margin: 0 0 7px; line-height: 1.8; }
  .lesson-step { border-left: 3px solid #2563eb; background: #ffffff; border-radius: 4px; padding: 7px 10px; margin: 0 0 7px; line-height: 1.8; }
  .box.examples .lesson-step { border-left-color: #059669; } .box.traps .lesson-step { border-left-color: #e11d48; }
  .lesson-step b, .lesson-heading b { font-weight: 800; }
  .pyq-list li { margin-bottom: 12px; font-size: 14px; line-height: 1.65; }
  .pyq-list .ans { color: #059669; font-weight: 700; }
  .pyq-list .exp { color: #334155; margin-top: 2px; }
  .part-break { page-break-before: always; }
  section.part { margin-top: 24px; }
  .footer { margin-top: 28px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #64748b; }
  @media print { body { padding: 0; } }
</style></head>
<body>
  <div class="cover">
    <div class="brand">ApexPrep AI \u2014 Complete Chapter Mastery</div>
    <h1>Chapter #${chapterNo}: ${escapeHtml(loc.title)}</h1>
    <div class="meta">Subject: ${escapeHtml(topic.subject)} &nbsp;\u2022&nbsp; Target Exam: ${escapeHtml(state.profile.exam)} &nbsp;\u2022&nbsp; Generated: ${escapeHtml(new Date().toLocaleDateString())}</div>
    <ol class="part-list"><li>Part 1: Zero Basics</li><li>Part 2: Core Types &amp; Rules</li><li>Part 3: Exam Traps &amp; Shortcuts</li><li>Part 4: SSC/Railway Mains PYQs</li></ol>
  </div>
  ${sectionsHtml}
  <div class="footer">ApexPrep AI \u2022 Complete Chapter Mastery \u2022 ${escapeHtml(loc.title)}</div>
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 350); };<\/script>
</body></html>`;
}

function openChapterPDF() {
  if (!activeTopic) return;
  playSound("click");
  const chapterNo = getChapterNumber(activeTopic);
  const html = buildChapterPDFHtml(activeTopic);
  try {
    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      return;
    }
    throw new Error("popup blocked");
  } catch (e) {
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Chapter-${chapterNo}-${activeTopic.subject}-Complete-Notes.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    alert("Browser ne popup block kiya, isliye complete notes file download ho gayi. File kholkar Print > Save as PDF karein.");
  }
}

function saveChapterPDF() { openChapterPDF(); }

// ================= DAILY REVISION ENGINE =================
let revPool = [];
let revIndex = 0;

function openRevision() {
  const examTopics = getExamFilteredTopics().filter(t => state.completedIds.includes(t.id));
  if (examTopics.length === 0) {
    playSound("error");
    alert(state.lang === "hindi" ? "पहले अपने चुने हुए परीक्षा पाठ्यक्रम से कम से कम 1 अध्याय पूरा करें।" : `Complete at least 1 ${state.profile.exam} chapter first to unlock Daily Revision.`);
    return;
  }
  playSound("click");
  activeTopic = null;
  revPool = [];
  examTopics.forEach(topic => {
    const loc = getTopicContent(topic);
    getEffectiveTiers(topic).forEach(tr => {
      tr.practice.forEach(p => {
        revPool.push({ subject: topic.subject, title: loc.title, tierName: tr.tierName, ...p });
      });
    });
  });
  revPool = shuffleArray(revPool).slice(0, 6);
  revIndex = 0;
  renderRevisionCard();
}

function renderRevisionCard() {
  const main = document.getElementById("main-view");
  const item = revPool[revIndex];
  const opts = shuffleArray(item.options.map((text, origIndex) => ({ text, origIndex })));

  main.innerHTML = `
    <div style="margin-bottom:14px;">
      <button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button>
    </div>
    <span class="badge" style="color:#60a5fa;">${t("revTitle", revIndex + 1, revPool.length)} • ${item.tierName}</span>
    <div style="font-size:12px; color:var(--text-muted); margin-top:6px;">${item.title}</div>
    <h2 style="font-size:16px; margin:10px 0 12px; line-height:1.5;">${item.q}</h2>
    ${opts.map(opt => `
      <button class="option-btn" onclick="checkRevAnswer(${opt.origIndex})">${opt.text}</button>
    `).join("")}
    <div id="rev-feedback"></div>
  `;
}

function checkRevAnswer(selected, selectedText) {
  const item = revPool[revIndex];
  const fb = document.getElementById("rev-feedback");
  if (!fb || fb.dataset.answered) return;
  fb.dataset.answered = "1";
  const selIndex = typeof selected === "number" ? selected : -1;
  const selText = typeof selected === "string" ? selected : selectedText;
  const nextBtn = revIndex + 1 < revPool.length
    ? `<button class="btn-primary" onclick="playSound('click'); revIndex++; renderRevisionCard();">${t("revNext")}</button>`
    : `<button class="btn-primary" onclick="playSound('levelup'); renderTopicList()">${t("revFinish")}</button>`;
  const correctText = getCorrectAnswerText(item);
  if (isCorrectOption(item, selText, selIndex)) {
    playSound("success");
    state.xp += 10;
    saveState();
    syncUserToCloud();
    refreshLiveRank();
    renderHeader();
    fb.innerHTML = `<div class="success-box"><b>+10 XP</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b><div style="margin-top:8px;">${formatLessonText(item.exp)}</div>${nextBtn}</div>`;
  } else {
    playSound("error");
    fb.innerHTML = `<div class="hint-box"><b>${t("wrongHint")}</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b><div style="margin-top:8px;">${formatLessonText(item.exp)}</div>${nextBtn}</div>`;
  }
}

let mockQuestions = [];
let mockIndex = 0;
let mockScore = 0;
let mockSubject = "";

function openMockHome() {
  playSound("click");
  const main = document.getElementById("main-view");
  main.innerHTML = `
    <div style="margin-bottom:14px;"><button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button></div>
    <span class="badge" style="color:#a78bfa; border-color:#7c3aed;">📝 MOCK TEST • ${escapeHtml(state.activeSubject)}</span>
    <div class="capsule-box" style="margin-top:12px;">
      <h4>📝 Mock Test — ${escapeHtml(state.activeSubject)}</h4>
      <p class="chapter-text">10 sawalon ka test. Har sahi jawab par +10 XP. Neeche se apna mode chunein — Infinite Practice (New Numbers) mein har baar bilkul naye sawal generate honge, purane repeat nahi honge.</p>
    </div>
    <button class="btn-primary" onclick="startMockTest()">Start Mock Test (10 Sawal) →</button>
    ${(state.activeSubject === "Maths" || state.activeSubject === "Reasoning") ? `<button class="btn-primary" style="background:#7c3aed; margin-top:10px;" onclick="startInfiniteMock()">♾️ Infinite Practice (New Numbers)</button>` : ""}
  `;
}

function startMockTest() {
  const pool = [];
  getExamFilteredTopics(state.activeSubject).forEach(topic => {
    getEffectiveTiers(topic).forEach(tr => {
      tr.practice.forEach(p => pool.push({ subject: topic.subject, tierName: tr.tierName, ...p }));
    });
  });
  if (!pool.length) {
    alert("Is subject mein Mock Test ke liye sawal available nahi hain.");
    return;
  }
  playSound("click");
  mockSubject = state.activeSubject;
  mockQuestions = shuffleArray(pool).slice(0, 10);
  mockIndex = 0;
  mockScore = 0;
  renderMockCard();
}

function startInfiniteMock() {
  if (!window.generateInfiniteMathAndReasoning) {
    alert("Infinite Practice generator load nahi hua. Page refresh karke dobara try karein.");
    return;
  }
  playSound("click");
  mockSubject = state.activeSubject;
  mockQuestions = window.generateInfiniteMathAndReasoning(mockSubject, 10);
  mockIndex = 0;
  mockScore = 0;
  renderMockCard();
}

function renderMockCard() {
  const main = document.getElementById("main-view");
  const item = mockQuestions[mockIndex];
  if (!item) { renderMockResult(); return; }
  const opts = shuffleArray(item.options.map((text, origIndex) => ({ text, origIndex })));
  main.innerHTML = `
    <div style="margin-bottom:14px;"><button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button></div>
    <span class="badge" style="color:#a78bfa; border-color:#7c3aed;">📝 MOCK TEST • ${escapeHtml(mockSubject)} • Sawal ${mockIndex + 1}/${mockQuestions.length} • Score: ${mockScore}</span>
    <h2 style="font-size:16px; margin:12px 0; line-height:1.5;">${escapeHtml(item.q)}</h2>
    ${opts.map(opt => `
      <button class="option-btn" onclick="checkMockAnswer(${opt.origIndex})">${escapeHtml(opt.text)}</button>
    `).join("")}
    <div id="mock-feedback"></div>
  `;
}

function checkMockAnswer(selected, selectedText) {
  const item = mockQuestions[mockIndex];
  const fb = document.getElementById("mock-feedback");
  if (!item || !fb || fb.dataset.answered) return;
  fb.dataset.answered = "1";
  const selIndex = typeof selected === "number" ? selected : -1;
  const selText = typeof selected === "string" ? selected : selectedText;
  const correctText = getCorrectAnswerText(item);
  const isLast = mockIndex + 1 >= mockQuestions.length;
  const nextBtn = isLast
    ? `<button class="btn-primary" onclick="playSound('levelup'); renderMockResult();">Result Dekhein →</button>`
    : `<button class="btn-primary" onclick="playSound('click'); mockIndex++; renderMockCard();">${t("nextQBtn")}</button>`;
  if (isCorrectOption(item, selText, selIndex)) {
    mockScore++;
    state.xp += 10;
    saveState();
    syncUserToCloud();
    refreshLiveRank();
    renderHeader();
    playSound("success");
    fb.innerHTML = `<div class="success-box"><b>Correct! (+10 XP)</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b><div style="margin-top:8px;">${formatLessonText(item.exp)}</div>${nextBtn}</div>`;
  } else {
    playSound("error");
    fb.innerHTML = `<div class="hint-box"><b>${t("wrongHint")}</b><br><b>${correctAnswerLabel()} ${escapeHtml(correctText)}</b><div style="margin-top:8px;">${formatLessonText(item.exp)}</div>${nextBtn}</div>`;
  }
}

function renderMockResult() {
  const total = mockQuestions.length || 0;
  const pct = total ? Math.round((mockScore / total) * 100) : 0;
  const main = document.getElementById("main-view");
  main.innerHTML = `
    <div style="margin-bottom:14px;"><button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button></div>
    <span class="badge" style="color:#a78bfa; border-color:#7c3aed;">📝 MOCK RESULT • ${escapeHtml(mockSubject)}</span>
    <h2 style="font-size:16px; margin:12px 0; line-height:1.5;">Score: ${mockScore} / ${total} (${pct}%)</h2>
    <div class="capsule-box"><p class="chapter-text">${pct >= 70 ? "Badhaai ho! Performance strong hai — isi streak ko banaye rakhein." : "Practice jaari rakhein: har sawal ke neeche Kaise aur Kyun steps padhein, phir Infinite Practice (New Numbers) se naye sawal solve karein."}</p></div>
    ${(mockSubject === "Maths" || mockSubject === "Reasoning") ? `<button class="btn-primary" style="background:#7c3aed;" onclick="startInfiniteMock()">♾️ Infinite Practice (New Numbers)</button>` : ""}
    <button class="btn-primary" style="margin-top:10px;" onclick="startMockTest()">Naya Mock Test (Existing Sawal) →</button>
  `;
}

function closeScratchpad() { document.getElementById("scratchpad-modal").classList.add("hidden"); }
function clearCanvas() {
  const canvas = document.getElementById("draw-canvas");
  canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
}

// === Firebase Firestore Integration ===
const firebaseConfig = {
  apiKey: "AIzaSyCUug7qpVtZb_VJ-GuR37KHhydMA44G_3A",
  authDomain: "apexprep-ai.firebaseapp.com",
  projectId: "apexprep-ai",
  storageBucket: "apexprep-ai.firebasestorage.app",
  messagingSenderId: "469929666129",
  appId: "1:469929666129:web:45544aeb0a9395717eba70",
  measurementId: "G-3QPLVW6FVK"
};
let db = null;
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (e) { db = null; }

init();// === Growth & Retention Features ===
(function initStreak() {
  const today = new Date().toISOString().slice(0,10);
  let streak = JSON.parse(localStorage.getItem('apex_streak') || '{"count":0,"last":""}');
  if (streak.last !== today) {
    const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
    streak.count = (streak.last === yesterday) ? streak.count + 1 : 1;
    streak.last = today;
    localStorage.setItem('apex_streak', JSON.stringify(streak));
    if (db && state.profile.refCode) {
      db.collection('users').doc(state.profile.refCode).update({ streak: streak.count, streakDate: today }).catch(() => {});
    }
  }
  const badge = document.getElementById('streakBadge');
  if (badge) badge.textContent = '🔥 Streak: ' + streak.count + ' Days';
})();

function shareWhatsApp(subject, score, accuracy) {
  const msg = 'Maine ApexPrep AI par ' + subject + ' test mein ' + score + ' score aur ' + accuracy + '% accuracy layi hai! Kya tum mera record tod sakte ho? Free mein try karo: https://sumitu013-tech.github.io/apexprep-ai/';
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}
async function syncUserToCloud() {
  if (!db || !state.profile.name) return;
  try {
    const streak = JSON.parse(localStorage.getItem('apex_streak') || '{"count":0}');
    await db.collection('users').doc(state.profile.refCode).set({
      name: state.profile.name,
      city: state.profile.city,
      exam: state.profile.exam,
      xp: state.xp,
      streak: streak.count,
      streakDate: new Date().toISOString().slice(0, 10),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (e) { /* offline fallback: ignore */ }
}

async function getLiveRank() {
  if (!db || !state.profile.name) return null;
  try {
    const snap = await db.collection('users').get();
    const users = [];
    snap.forEach(doc => {
      const d = doc.data();
      users.push({ id: doc.id, xp: d.xp || 0 });
    });
    users.sort((a, b) => b.xp - a.xp);
    const me = users.find(u => u.id === state.profile.refCode);
    return me ? users.indexOf(me) + 1 : null;
  } catch (e) { return null; }
}

async function refreshLiveRank() {
  const rank = await getLiveRank();
  const el = document.getElementById("global-rank-display");
  if (el) el.innerText = rank ? `#${rank}` : "#--";
  const pstat = document.getElementById("p-stat-rank");
  if (pstat) pstat.innerText = rank ? `#${rank}` : "#--";
}

function closeLeaderboardModal() {
  playSound("click");
  document.getElementById("leaderboardModal").classList.add("hidden");
}

async function openLeaderboardModal() {
  playSound("click");
  const modal = document.getElementById("leaderboardModal");
  const list = document.getElementById("leaderboardList");
  if (modal) modal.classList.remove("hidden");
  if (!list) return;
  list.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:14px;">Loading...</div>';
  if (!db) {
    list.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:14px;">Offline: leaderboard unavailable</div>';
    return;
  }
  try {
    const snap = await db.collection('users').orderBy('xp', 'desc').limit(10).get();
    list.innerHTML = '';
    if (snap.empty) {
      list.innerHTML = '<div style="text-align:center; color:var(--text-muted); padding:14px;">No rankings yet</div>';
      return;
    }
    let i = 1;
    snap.forEach(doc => {
      const d = doc.data();
      const row = document.createElement('div');
      row.className = 'lb-row';
      row.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="lb-rank">#${i}</span>
          <div>
            <div style="font-size:13px; font-weight:700;">${d.name || 'User'}</div>
            <div style="font-size:11px; color:#94a3b8;">${d.city || 'India'} • ${d.exam || '—'}</div>
          </div>
        </div>
        <div style="font-weight:700; font-size:13px; color:#10b981;">${d.xp || 0} XP</div>
      `;
      list.appendChild(row);
      i++;
    });
  } catch (e) {
    list.innerHTML = '<div style="text-align:center; color:var(--rose); padding:14px;">Could not load leaderboard</div>';
  }
}
