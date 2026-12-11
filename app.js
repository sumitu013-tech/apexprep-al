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

const GLOBAL_BENCHMARKS = [
  { name: "Aarav Sharma", city: "Patna, Bihar", exam: "SSC CGL / CHSL", xp: 2450 },
  { name: "Priya Verma", city: "Prayagraj, UP", exam: "SSC CGL / CHSL", xp: 1820 },
  { name: "Rohan Das", city: "Kolkata, WB", exam: "RRB NTPC / Group D", xp: 1340 },
  { name: "Ananya Singh", city: "Ranchi, Jharkhand", exam: "Banking (IBPS / SBI)", xp: 890 },
  { name: "Vikash Kumar", city: "Jaipur, Rajasthan", exam: "SSC CGL / CHSL", xp: 520 },
  { name: "Neha Gupta", city: "Bhopal, MP", exam: "State Police / SSC GD", xp: 260 },
  { name: "Aman Yadav", city: "Lucknow, UP", exam: "RRB NTPC / Group D", xp: 110 },
  { name: "Pooja Kumari", city: "Gaya, Bihar", exam: "Foundation (School / Beginner)", xp: 40 }
];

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

function computeGlobalRank() {
  if (state.xp >= 2450) return 1;
  if (state.xp === 0) return 48920;
  return Math.max(2, Math.round(48920 / (1 + state.xp / 18)));
}

const UI_TEXT = {
  hinglish: {
    dayBadge: (d) => `Day ${d} Release • 2 Topics / Subject`,
    revLabel: "Revision",
    lockStatus: "Exam-Specific Syllabus Lock",
    nextDayBtn: "+ Next Day Drop",
    pathTitle: (s) => `${s} — ${state.profile.exam} Path`,
    ready: "Start",
    done: "Mastered",
    lockedDay: (d) => `Releases Day ${d}`,
    lockedPrev: (n) => `Complete Topic #${n} first`,
    backMap: "← Back to Syllabus",
    conceptTitle: "1. Deep Concept & Rule",
    exampleTitle: "2. Step-by-Step Solved Example",
    trapTitle: "3. Exam Trap (Yahan Galti Hoti Hai)",
    startDrillBtn: (n) => `Start ${n} Practice Questions →`,
    drillProgress: (curr, total) => `Practice Question ${curr} of ${total}`,
    wrongHint: "Galat answer! Upar 'Lesson Dekhein' par click karke rule aur solved example dubara dekhein.",
    nextQBtn: "Next Practice Question →",
    unlockNextTierBtn: "Unlock Next Level (Tier) →",
    masterTopicBtn: "Complete Topic & Unlock Next →",
    revTitle: (i, t) => `DAILY REVISION (${i}/${t})`,
    revNext: "Agla Sawal →",
    revFinish: "Revision Complete"
  },
  hindi: {
    dayBadge: (d) => `दिन ${d} रिलीज़ • 2 टॉपिक / विषय`,
    revLabel: "रिवीजन",
    lockStatus: "परीक्षा-आधारित पाठ्यक्रम लॉक",
    nextDayBtn: "+ अगला दिन (2 नए टॉपिक)",
    pathTitle: (s) => `${s} — ${state.profile.exam} पाठ्यक्रम`,
    ready: "शुरू करें",
    done: "पूर्ण",
    lockedDay: (d) => `दिन ${d} को उपलब्ध होगा`,
    lockedPrev: (n) => `पहले टॉपिक #${n} पूरा करें`,
    backMap: "← वापस जाएं",
    conceptTitle: "1. विस्तृत अवधारणा और नियम",
    exampleTitle: "2. चरण-दर-चरण हल उदाहरण",
    trapTitle: "3. परीक्षा चेतावनी (जहाँ गलती होती है)",
    startDrillBtn: (n) => `${n} अभ्यास प्रश्न शुरू करें →`,
    drillProgress: (curr, total) => `अभ्यास प्रश्न ${curr} / ${total}`,
    wrongHint: "गलत उत्तर! नियम और हल किया गया उदाहरण ध्यान से देखें और पुनः प्रयास करें।",
    nextQBtn: "अगला अभ्यास प्रश्न →",
    unlockNextTierBtn: "अगला स्तर (Level) खोलें →",
    masterTopicBtn: "टॉपिक पूर्ण करें और अगला खोलें →",
    revTitle: (i, t) => `दैनिक रिवीजन (${i}/${t})`,
    revNext: "अगला प्रश्न →",
    revFinish: "रिवीजन समाप्त करें"
  },
  english: {
    dayBadge: (d) => `Day ${d} Release • 2 Modules / Subject`,
    revLabel: "Revision",
    lockStatus: "Exam-Adaptive Syllabus Lock",
    nextDayBtn: "+ Release Next Day",
    pathTitle: (s) => `${s} — ${state.profile.exam} Syllabus`,
    ready: "Start",
    done: "Mastered",
    lockedDay: (d) => `Unlocks on Day ${d}`,
    lockedPrev: (n) => `Complete Module #${n} first`,
    backMap: "← Back to Syllabus",
    conceptTitle: "1. Core Concept & Rule",
    exampleTitle: "2. Step-by-Step Solved Example",
    trapTitle: "3. Exam Trap Warning",
    startDrillBtn: (n) => `Start ${n} Practice Drills →`,
    drillProgress: (curr, total) => `Practice Question ${curr} of ${total}`,
    wrongHint: "Incorrect choice. Review the concept and worked example above, then retry.",
    nextQBtn: "Next Practice Question →",
    unlockNextTierBtn: "Proceed to Next Tier →",
    masterTopicBtn: "Master Module & Unlock Next →",
    revTitle: (i, t) => `CUMULATIVE REVISION (${i}/${t})`,
    revNext: "Next Question →",
    revFinish: "Complete Revision"
  }
};

const SUBJECT_LABELS = {
  hinglish: { Maths: "Maths", Reasoning: "Reasoning", English: "English", Hindi: "Hindi", GK: "GK & GS" },
  hindi: { Maths: "गणित (Maths)", Reasoning: "तर्कशक्ति (Reasoning)", English: "अंग्रेज़ी (English)", Hindi: "सामान्य हिंदी", GK: "सामान्य ज्ञान (GK)" },
  english: { Maths: "Mathematics", Reasoning: "Reasoning", English: "English", Hindi: "Hindi", GK: "General Studies" }
};

function t(key, ...args) {
  const val = UI_TEXT[state.lang][key];
  return typeof val === "function" ? val(...args) : val;
}

function getTopicContent(topic) {
  return topic.content[state.lang] || topic.content.hinglish;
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
  const rank = computeGlobalRank();
  document.getElementById("day-badge").innerText = t("dayBadge", state.currentDay);
  document.getElementById("global-rank-display").innerText = `#${rank.toLocaleString()}`;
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
  const rank = computeGlobalRank();
  document.getElementById("p-stat-rank").innerText = `#${rank.toLocaleString()}`;
  document.getElementById("p-stat-xp").innerText = state.xp;
  document.getElementById("p-stat-done").innerText = state.completedIds.length;

  document.getElementById("input-name").value = state.profile.name || "";
  document.getElementById("input-city").value = state.profile.city || "";
  document.getElementById("input-exam").value = state.profile.exam || "SSC CGL / CHSL";
  document.getElementById("profile-modal").classList.remove("hidden");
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
  playSound("levelup");
  renderHeader();
  renderTabs();
  renderTopicList();
  closeProfileModal();
}

function shareApp() {
  playSound("click");
  const rank = computeGlobalRank();
  const userName = state.profile.name || "A friend";
  const shareText = `🏆 ${userName} is ranked #${rank.toLocaleString()} globally on ApexPrep AI (${state.xp} XP) for ${state.profile.exam}!\n\nJoin using Referral Code: ${state.profile.refCode}`;

  if (!state.profile.sharedBonusClaimed) {
    state.profile.sharedBonusClaimed = true;
    state.xp += 100;
    saveState();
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

function openLeaderboard() {
  playSound("click");
  activeTopic = null;
  const main = document.getElementById("main-view");
  const myRank = computeGlobalRank();
  const myName = state.profile.name || "You (Create Profile)";
  const myCity = state.profile.city || "India";

  const allRows = [
    ...GLOBAL_BENCHMARKS.map(b => ({ ...b, isMe: false })),
    { name: myName, city: myCity, exam: state.profile.exam, xp: state.xp, isMe: true, rank: myRank }
  ].sort((a, b) => b.xp - a.xp);

  let html = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button>
      <button class="btn-secondary" style="color:#34d399; border-color:rgba(16,185,129,0.4);" onclick="shareApp()">📤 Share Rank</button>
    </div>

    <div class="capsule-box" style="border-left-color:#fbbf24; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <h4 style="color:#fbbf24;">YOUR GLOBAL RANKING</h4>
        <p style="font-size:18px; font-weight:800;">#${myRank.toLocaleString()} <span style="font-size:12px; font-weight:400; color:#94a3b8;">out of 48,920 aspirants</span></p>
      </div>
      <button class="btn-secondary" onclick="openProfileModal()">Edit Profile</button>
    </div>

    <div class="section-title" style="margin-top:14px;">TOP GLOBAL ASPIRANTS (LIVE XP)</div>
  `;

  allRows.forEach((row, idx) => {
    const rankNum = row.isMe ? `#${myRank.toLocaleString()}` : `#${idx + 1}`;
    html += `
      <div class="lb-row ${row.isMe ? "me" : ""}">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="lb-rank">${rankNum}</span>
          <div>
            <div style="font-size:13px; font-weight:700;">${row.name} ${row.isMe ? "(You)" : ""}</div>
            <div style="font-size:11px; color:#94a3b8;">${row.city} • ${row.exam}</div>
          </div>
        </div>
        <div style="font-weight:700; font-size:13px; color:#10b981;">${row.xp} XP</div>
      </div>
    `;
  });

  main.innerHTML = html;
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
  `;

  if (list.length === 0) {
    html += `<div class="capsule-box"><p>Is subject ke ${state.profile.exam} modules agle batch mein add ho rahe hain.</p></div>`;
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
    let subText = !isReleased ? t("lockedDay", topic.day) : !prevDone ? t("lockedPrev", index) : `${effectiveTiers.length} Tiers • ${totalDrills} Drills (${state.profile.exam})`;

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
      <div class="topic-card ${statusClass}" ${clickAttr}>
        <div style="padding-right:10px;">
          <div class="meta-row">
            <span class="badge">Day ${topic.day}</span>
            <span class="badge">${effectiveTiers.length} Tiers • ${totalDrills} Qs</span>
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
let showingDrill = false;
let drillIndex = 0;
let currentShuffledOptions = [];

function openTopic(topicId) {
  playSound("click");
  activeTopic = TOPICS_DATA.find(t => t.id === topicId);
  tierIndex = 0;
  showingDrill = false;
  drillIndex = 0;
  renderTierView();
}

function startTierDrills() {
  playSound("click");
  showingDrill = true;
  drillIndex = 0;
  prepareDrillOptions();
  renderTierView();
}

function prepareDrillOptions() {
  const tiers = getEffectiveTiers(activeTopic);
  const qObj = tiers[tierIndex].practice[drillIndex];
  currentShuffledOptions = shuffleArray(qObj.options);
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
    main.innerHTML = `
      <div style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
        <button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button>
        <div>${tierPills}</div>
      </div>

      <h2 style="font-size:16px; color:#60a5fa; margin-bottom:4px;">${tier.tierName}</h2>
      <div style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">${loc.title}</div>

      <div class="capsule-box">
        <h4>${t("conceptTitle")}</h4>
        <p>${tier.lesson.concept.replace(/\n/g, "<br>")}</p>
      </div>

      <div class="capsule-box" style="border-left-color:#10b981;">
        <h4 style="color:#34d399;">${t("exampleTitle")}</h4>
        <p>${tier.lesson.solvedExample.replace(/\n/g, "<br>")}</p>
      </div>

      <div class="capsule-box warning">
        <h4>${t("trapTitle")}</h4>
        <p>${tier.lesson.trap}</p>
      </div>

      <button class="btn-primary" onclick="startTierDrills()">${t("startDrillBtn", tier.practice.length)}</button>
    `;
  } else {
    const qObj = tier.practice[drillIndex];
    main.innerHTML = `
      <div style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
        <button class="btn-secondary" onclick="playSound('click'); showingDrill=false; renderTierView();">← Lesson Dekhein</button>
        <div>${tierPills}</div>
      </div>

      <span class="badge" style="color:#fbbf24; border-color:rgba(245,158,11,0.4);">
        ${tier.tierName} • ${t("drillProgress", drillIndex + 1, tier.practice.length)}
      </span>

      <h2 style="font-size:16px; margin:12px 0; line-height:1.5;">${qObj.q}</h2>

      ${currentShuffledOptions.map(opt => `
        <button class="option-btn" onclick="checkDrillAnswer('${opt.replace(/'/g, "\\'")}')">${opt}</button>
      `).join("")}

      <div id="drill-feedback"></div>
    `;
  }
}

function checkDrillAnswer(selected) {
  const tiers = getEffectiveTiers(activeTopic);
  const tier = tiers[tierIndex];
  const qObj = tier.practice[drillIndex];
  const fb = document.getElementById("drill-feedback");

  if (selected === qObj.ans) {
    state.xp += 10;
    saveState();
    renderHeader();

    let nextButtonHtml = "";
    if (drillIndex + 1 < tier.practice.length) {
      playSound("success");
      nextButtonHtml = `<button class="btn-primary" onclick="nextDrill()">${t("nextQBtn")}</button>`;
    } else if (tierIndex + 1 < tiers.length) {
      playSound("levelup");
      nextButtonHtml = `<button class="btn-primary" style="background:#10b981;" onclick="nextTier()">${t("unlockNextTierBtn")}</button>`;
    } else {
      playSound("levelup");
      if (!state.completedIds.includes(activeTopic.id)) {
        state.completedIds.push(activeTopic.id);
        state.xp += 40;
        saveState();
        renderHeader();
      }
      nextButtonHtml = `<button class="btn-primary" style="background:#10b981;" onclick="playSound('click'); renderTopicList()">${t("masterTopicBtn")}</button>`;
    }

    fb.innerHTML = `
      <div class="success-box">
        <b>Correct! (+10 XP • Rank #${computeGlobalRank().toLocaleString()})</b><br>${qObj.exp.replace(/\n/g, "<br>")}
        ${nextButtonHtml}
      </div>
    `;
  } else {
    playSound("error");
    fb.innerHTML = `<div class="hint-box">${t("wrongHint")}</div>`;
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
  showingDrill = false;
  drillIndex = 0;
  renderTierView();
}

// ================= DAILY REVISION ENGINE =================
let revPool = [];
let revIndex = 0;

function openRevision() {
  const examTopics = getExamFilteredTopics().filter(t => state.completedIds.includes(t.id));
  if (examTopics.length === 0) {
    playSound("error");
    alert(state.lang === "hindi" ? "पहले अपने चुने हुए परीक्षा पाठ्यक्रम से कम से कम 1 टॉपिक पूरा करें।" : `Complete at least 1 ${state.profile.exam} topic first to unlock Daily Revision.`);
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
  const opts = shuffleArray(item.options);

  main.innerHTML = `
    <div style="margin-bottom:14px;">
      <button class="btn-secondary" onclick="playSound('click'); renderTopicList()">${t("backMap")}</button>
    </div>
    <span class="badge" style="color:#60a5fa;">${t("revTitle", revIndex + 1, revPool.length)} • ${item.tierName}</span>
    <div style="font-size:12px; color:var(--text-muted); margin-top:6px;">${item.title}</div>
    <h2 style="font-size:16px; margin:10px 0 12px; line-height:1.5;">${item.q}</h2>
    ${opts.map(opt => `
      <button class="option-btn" onclick="checkRevAnswer('${opt.replace(/'/g, "\\'")}')">${opt}</button>
    `).join("")}
    <div id="rev-feedback"></div>
  `;
}

function checkRevAnswer(selected) {
  const item = revPool[revIndex];
  const fb = document.getElementById("rev-feedback");

  if (selected === item.ans) {
    playSound("success");
    state.xp += 10;
    saveState();
    renderHeader();
    const nextBtn = revIndex + 1 < revPool.length
      ? `<button class="btn-primary" onclick="playSound('click'); revIndex++; renderRevisionCard();">${t("revNext")}</button>`
      : `<button class="btn-primary" onclick="playSound('levelup'); renderTopicList()">${t("revFinish")}</button>`;

    fb.innerHTML = `<div class="success-box"><b>+10 XP</b><br>${item.exp.replace(/\n/g, "<br>")}${nextBtn}</div>`;
  } else {
    playSound("error");
    fb.innerHTML = `<div class="hint-box"><b>Solution:</b> ${item.exp.replace(/\n/g, "<br>")}</div>`;
  }
}

function closeScratchpad() { document.getElementById("scratchpad-modal").classList.add("hidden"); }
function clearCanvas() {
  const canvas = document.getElementById("draw-canvas");
  canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
}

init();// === Growth & Retention Features ===
(function initStreak() {
  const today = new Date().toISOString().slice(0,10);
  let streak = JSON.parse(localStorage.getItem('apex_streak') || '{""count"":0,""last"":""""}');
  if (streak.last !== today) {
    const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
    streak.count = (streak.last === yesterday) ? streak.count + 1 : 1;
    streak.last = today;
    localStorage.setItem('apex_streak', JSON.stringify(streak));
  }
  const badge = document.getElementById('streakBadge');
  if (badge) badge.textContent = '&#128293; Streak: ' + streak.count + ' Days';
})();

function shareWhatsApp(subject, score, accuracy) {
  const msg = 'Maine ApexPrep AI par ' + subject + ' test mein ' + score + ' score aur ' + accuracy + '% accuracy layi hai! Kya tum mera record tod sakte ho? Free mein try karo: https://sumitu013-tech.github.io/apexprep-ai/';
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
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

async function syncUserToCloud() {
  if (!db) return;
  try {
    await db.collection('users').doc(state.profile.refCode).set({
      name: state.profile.name,
      city: state.profile.city,
      exam: state.profile.exam,
      xp: state.xp,
      streak: JSON.parse(localStorage.getItem('apex_streak')||'{"count":0}').count,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (e) { /* offline fallback: ignore */ }
}

async function showLiveLeaderboard() {
  const modal = document.getElementById('leaderboardModal');
  if (modal) modal.style.display = 'block';
  const list = document.getElementById('leaderboardList');
  if (!list) return;
  if (!db) { list.innerHTML = '<div>Offline: leaderboard unavailable</div>'; return; }
  try {
    const snap = await db.collection('users').orderBy('xp','desc').limit(10).get();
    list.innerHTML = '';
    let i = 1;
    snap.forEach(doc => {
      const d = doc.data();
      const row = document.createElement('div');
      row.textContent = i + '. ' + (d.name||'User') + ' � ' + (d.xp||0) + ' XP';
      list.appendChild(row);
      i++;
    });
  } catch (e) { list.innerHTML = '<div>Could not load leaderboard</div>'; }
}
// Wire rank badge click to live leaderboard
document.addEventListener('DOMContentLoaded', function() {
  const rankBadge = document.getElementById('rankBadge') || document.querySelector('[id*="rank" i]');
  if (rankBadge) rankBadge.addEventListener('click', showLiveLeaderboard);
});


refreshLiveRank();
