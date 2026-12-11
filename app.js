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
    dayBadge: (d) => `Day ${d} Release • 2 Topics / Subject`,
    revLabel: "Revision",
    lockStatus: "Exam-Specific Syllabus Lock",
    nextDayBtn: "+ Next Day Drop",
    pathTitle: (s) => `${s} — ${state.profile.exam} Path`,
    ready: "Start",
    done: "Mastered",
    lockedDay: (d) => `Releases Day ${d}`,
    lockedPrev: (n) => `Complete Topic #${n} first`,
    backMap: "↝ Back to Syllabus",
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
    lockStatus: "परीकढ़षा-आधारित पाठढ़यकढ़रम लॉक",
    nextDayBtn: "+ अगला दिन (2 नझ टॉपिक)",
    pathTitle: (s) => `${s} — ${state.profile.exam} पाठढ़यकढ़रम`,
    ready: "शढ़रू करें",
    done: "पूरढ़ण",
    lockedDay: (d) => `दिन ${d} को उपलबढ़ध होगा`,
    lockedPrev: (n) => `पहले टॉपिक #${n} पूरा करें`,
    backMap: "↝ वापस जाझं",
    conceptTitle: "1. विसढ़तृत अवधारणा और नियम",
    exampleTitle: "2. चरण-दर-चरण हल उदाहरण",
    trapTitle: "3. परीकढ़षा चेतावनी (जहाझ गलती होती है)",
    startDrillBtn: (n) => `${n} अभढ़यास पढ़रशढ़न शढ़रू करें →`,
    drillProgress: (curr, total) => `अभढ़यास पढ़रशढ़न ${curr} / ${total}`,
    wrongHint: "गलत उतढ़तर! नियम और हल किया गया उदाहरण धढ़यान से देखें और पढ़नः पढ़रयास करें।",
    nextQBtn: "अगला अभढ़यास पढ़रशढ़न →",
    unlockNextTierBtn: "अगला सढ़तर (Level) खोलें →",
    masterTopicBtn: "टॉपिक पूरढ़ण करें और अगला खोलें →",
    revTitle: (i, t) => `दैनिक रिवीजन (${i}/${t})`,
    revNext: "अगला पढ़रशढ़न →",
    revFinish: "रिवीजन समापढ़त करें"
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
    backMap: "↝ Back to Syllabus",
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
  hindi: { Maths: "गणित (Maths)", Reasoning: "तरढ़कशकढ़ति (Reasoning)", English: "अंगढ़रेज़ी (English)", Hindi: "सामानढ़य हिंदी", GK: "सामानढ़य जढ़ञान (GK)" },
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
        <button class="btn-secondary" onclick="playSound('click'); showingDrill=false; renderTierView();">↝ Lesson Dekhein</button>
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
    syncUserToCloud();
    refreshLiveRank();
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
        syncUserToCloud();
        refreshLiveRank();
        renderHeader();
      }
      nextButtonHtml = `<button class="btn-primary" style="background:#10b981;" onclick="playSound('click'); renderTopicList()">${t("masterTopicBtn")}</button>`;
    }

    fb.innerHTML = `
      <div class="success-box">
        <b>Correct! (+10 XP)</b><br>${qObj.exp.replace(/\n/g, "<br>")}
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
    alert(state.lang === "hindi" ? "पहले अपने चढ़ने हढ़झ परीकढ़षा पाठढ़यकढ़रम से कम से कम 1 टॉपिक पूरा करें।" : `Complete at least 1 ${state.profile.exam} topic first to unlock Daily Revision.`);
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
    syncUserToCloud();
    refreshLiveRank();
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
  let streak = JSON.parse(localStorage.getItem('apex_streak') || '{""count"":0,""last"":""""}');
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
  if (badge) badge.textContent = '&#128293; Streak: ' + streak.count + ' Days';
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
            <div style="font-size:11px; color:#94a3b8;">${d.city || 'India'} � ${d.exam || '�'}</div>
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
