// Daftar level materi yang tersedia
const topics = [
  {
    id: "level1",
    title: "Level 1: Perkalian 1 Digit",
    desc: "Perkalian bersusun 2 digit × 1 digit (tanpa & dengan simpanan)",
    file: "data/level-1-perkalian-1digit.json",
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48">
        <rect x="8" y="8" width="48" height="48" rx="10" fill="#2563eb"/>
        <text x="24" y="26" font-family="Courier, monospace" font-size="16" font-weight="bold" fill="#ffffff">14</text>
        <text x="14" y="42" font-family="Courier, monospace" font-size="14" font-weight="bold" fill="#fbbf24">×</text>
        <text x="24" y="42" font-family="Courier, monospace" font-size="16" font-weight="bold" fill="#fbbf24">3</text>
        <line x1="12" y1="46" x2="42" y2="46" stroke="#ffffff" stroke-width="2"/>
        <circle cx="50" cy="18" r="6" fill="#fbbf24"/>
        <text x="48" y="21" font-size="8" font-weight="bold" fill="#1e293b">1</text>
      </svg>
    `
  },
  {
    id: "level2",
    title: "Level 2: Perkalian 2 Digit",
    desc: "Tahapan perkalian 2 digit × 2 digit & penjumlahan nilai tempat",
    file: "data/level-2-perkalian-2digit.json",
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48">
        <rect x="8" y="8" width="48" height="48" rx="10" fill="#d97706"/>
        <text x="22" y="24" font-family="Courier, monospace" font-size="15" font-weight="bold" fill="#ffffff">23</text>
        <text x="12" y="38" font-family="Courier, monospace" font-size="13" font-weight="bold" fill="#fef08a">×</text>
        <text x="22" y="38" font-family="Courier, monospace" font-size="15" font-weight="bold" fill="#fef08a">14</text>
        <line x1="12" y1="42" x2="44" y2="42" stroke="#ffffff" stroke-width="2"/>
        <path d="M 46 22 L 52 26 L 46 30" fill="none" stroke="#fef08a" stroke-width="2"/>
        <path d="M 12 48 L 44 48" stroke="#34d399" stroke-width="2" stroke-dasharray="2,2"/>
      </svg>
    `
  },
  {
    id: "level3",
    title: "Level 3: Pembagian Porogapit",
    desc: "4 langkah pembagian bersusun dari dasar hingga sisa sementara",
    file: "data/level-3-pembagian-porogapit.json",
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48">
        <rect x="8" y="8" width="48" height="48" rx="10" fill="#059669"/>
        <text x="14" y="36" font-family="Courier, monospace" font-size="14" font-weight="bold" fill="#fef08a">4</text>
        <path d="M 22 40 L 22 24 L 50 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
        <text x="28" y="38" font-family="Courier, monospace" font-size="15" font-weight="bold" fill="#ffffff">84</text>
        <text x="28" y="20" font-family="Courier, monospace" font-size="14" font-weight="bold" fill="#34d399">21</text>
      </svg>
    `
  }
];

const MASCOT_SVGS = {
  learn: `
    <svg viewBox="0 0 100 100" class="mascot-status-svg">
      <defs>
        <linearGradient id="kikoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3b82f6" /><stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect x="25" y="15" width="50" height="44" rx="14" fill="url(#kikoGrad)" stroke="#60a5fa" stroke-width="2"/>
      <rect x="31" y="21" width="38" height="22" rx="8" fill="#0f172a"/>
      <circle cx="42" cy="32" r="5" fill="#60a5fa"/><circle cx="42" cy="32" r="1.5" fill="#ffffff"/>
      <circle cx="58" cy="32" r="5" fill="#60a5fa"/><circle cx="58" cy="32" r="1.5" fill="#ffffff"/>
      <path d="M 45 44 Q 50 48 55 44" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="47" y="5" width="6" height="12" rx="3" fill="#fbbf24"/>
      <circle cx="50" cy="4" r="5" fill="#ef4444"/>
      <rect x="32" y="58" width="36" height="24" rx="8" fill="#2563eb"/>
      <circle cx="50" cy="70" r="4" fill="#fbbf24"/>
      <rect x="18" y="52" width="7" height="16" rx="3.5" fill="#fbbf24"/>
      <polygon points="18,68 21.5,76 25,68" fill="#f97316"/>
    </svg>
  `,
  quiz: `
    <svg viewBox="0 0 100 100" class="mascot-status-svg">
      <defs>
        <linearGradient id="kikoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3b82f6" /><stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect x="47" y="8" width="6" height="10" rx="3" fill="#fbbf24"/>
      <circle cx="50" cy="5" r="6" fill="#fbbf24"/>
      <rect x="25" y="16" width="50" height="44" rx="14" fill="url(#kikoGrad)" stroke="#60a5fa" stroke-width="2"/>
      <rect x="31" y="22" width="38" height="22" rx="8" fill="#0f172a"/>
      <path d="M 37 28 Q 42 26 45 29" stroke="#60a5fa" stroke-width="2" fill="none"/>
      <path d="M 55 29 Q 58 26 63 28" stroke="#60a5fa" stroke-width="2" fill="none"/>
      <circle cx="42" cy="33" r="4.5" fill="#60a5fa"/><circle cx="58" cy="33" r="4.5" fill="#60a5fa"/>
      <path d="M 46 45 Q 50 43 54 45" stroke="#ffffff" stroke-width="2" fill="none"/>
      <rect x="32" y="58" width="36" height="22" rx="8" fill="#2563eb"/>
      <path d="M 36 62 Q 44 56 46 54" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="76" y="24" font-size="18" font-weight="bold" fill="#f59e0b">?</text>
    </svg>
  `,
  win: `
    <svg viewBox="0 0 100 100" class="mascot-status-svg">
      <defs>
        <linearGradient id="kikoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10b981" /><stop offset="100%" stop-color="#059669" />
        </linearGradient>
      </defs>
      <rect x="25" y="14" width="50" height="44" rx="14" fill="url(#kikoGrad)" stroke="#34d399" stroke-width="2"/>
      <rect x="31" y="20" width="38" height="22" rx="8" fill="#0f172a"/>
      <path d="M 37 32 Q 42 27 47 32" stroke="#60a5fa" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M 53 32 Q 58 27 63 32" stroke="#60a5fa" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M 43 42 Q 50 51 57 42" stroke="#ffffff" stroke-width="3" fill="#ef4444" stroke-linecap="round"/>
      <path d="M 40 64 L 60 64 L 56 74 L 44 74 Z" fill="#fbbf24"/>
      <rect x="47" y="74" width="6" height="8" fill="#f59e0b"/>
      <rect x="42" y="80" width="16" height="4" rx="2" fill="#d97706"/>
      <path d="M 38 65 Q 32 68 34 72 Q 38 74 40 72" stroke="#fbbf24" stroke-width="2.5" fill="none"/>
      <path d="M 62 65 Q 68 68 66 72 Q 62 74 60 72" stroke="#fbbf24" stroke-width="2.5" fill="none"/>
      <polygon points="18,20 20,24 24,24 21,27 22,31 18,29 14,31 15,27 12,24 16,24" fill="#fbbf24"/>
      <polygon points="82,24 84,28 88,28 85,31 86,35 82,33 78,35 79,31 76,28 80,28" fill="#fbbf24"/>
    </svg>
  `,
  fail: `
    <svg viewBox="0 0 100 100" class="mascot-status-svg">
      <defs>
        <linearGradient id="kikoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ef4444" /><stop offset="100%" stop-color="#b91c1c" />
        </linearGradient>
      </defs>
      <rect x="25" y="15" width="50" height="44" rx="14" fill="url(#kikoGrad)" stroke="#fca5a5" stroke-width="2"/>
      <rect x="31" y="21" width="38" height="22" rx="8" fill="#0f172a"/>
      <circle cx="42" cy="32" r="4.5" fill="#fca5a5"/><circle cx="58" cy="32" r="4.5" fill="#fca5a5"/>
      <path d="M 45 44 Q 50 41 55 44" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="32" y="58" width="36" height="24" rx="8" fill="#dc2626"/>
      <path d="M 28 64 Q 20 54 26 50" stroke="#fca5a5" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M 72 64 Q 80 54 74 50" stroke="#fca5a5" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `
};

const HINT_COST = 50;

let audioCtx = null;

function playSound(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    function tone(freq, startOffset, duration, waveType = "sine", volume = 0.12) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(volume, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    }

    if (type === "correct") {
      tone(523.25, 0, 0.12, "sine", 0.12);   // C5
      tone(659.25, 0.1, 0.18, "sine", 0.12); // E5
    } else if (type === "wrong") {
      tone(220, 0, 0.16, "triangle", 0.14);   // A3
      tone(174.61, 0.12, 0.22, "triangle", 0.14); // F3
    } else if (type === "hint") {
      tone(440, 0, 0.1, "sine", 0.1);
      tone(587.33, 0.08, 0.12, "sine", 0.1);
    } else if (type === "win") {
      // Fanfare lulus level (semua benar / 100%)
      tone(523.25, 0, 0.12, "sine", 0.13);     // C5
      tone(659.25, 0.12, 0.12, "sine", 0.13);  // E5
      tone(783.99, 0.24, 0.14, "sine", 0.14);  // G5
      tone(1046.5, 0.38, 0.36, "sine", 0.16);  // C6
    } else if (type === "fail") {
      // Nada belum lulus level (ada jawaban yang salah)
      tone(293.66, 0, 0.18, "triangle", 0.13);    // D4
      tone(246.94, 0.16, 0.18, "triangle", 0.13); // B3
      tone(196.0, 0.32, 0.36, "triangle", 0.14);  // G3
    }
  } catch (e) {}
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let sessionData = [];
let currentIndex = 0;
let activeTopicIndex = 0;
let currentCorrectIndex = 0;

let correctAnswers = 0;
let totalQuestions = 0;

let xp = Number(localStorage.getItem("totalXP")) || 0;
let streak = Number(localStorage.getItem("dailyStreak")) || 0;
let lastStudyDate = localStorage.getItem("lastStudyDate") || "";
let completedLevels = JSON.parse(localStorage.getItem("completedLevels")) || [];

const homeBtn = document.getElementById("homeBtn");
const progressWrapper = document.getElementById("progressWrapper");
const progressBar = document.getElementById("progressBar");
const streakBadge = document.getElementById("streakBadge");
const xpBadge = document.getElementById("xpBadge");

const homeArea = document.getElementById("homeArea");
const topicList = document.getElementById("topicList");
const resetBtn = document.getElementById("resetBtn");

const studyArea = document.getElementById("studyArea");
const mascotStatusContainer = document.getElementById("mascotStatusContainer");
const cardArea = document.getElementById("cardArea");
const cardType = document.getElementById("cardType");
const cardTitle = document.getElementById("cardTitle");
const cardText = document.getElementById("cardText");
const cardVisual = document.getElementById("cardVisual");
const actionsArea = document.getElementById("actionsArea");
const feedbackArea = document.getElementById("feedbackArea");
const feedbackText = document.getElementById("feedbackText");
const nextBtn = document.getElementById("nextBtn");

function updateStatsUI() {
  xpBadge.textContent = `⭐ ${xp} XP`;
  streakBadge.textContent = `🔥 ${streak}`;
}

function updateStreak() {
  const today = new Date().toISOString().split("T")[0];
  if (lastStudyDate === today) return;

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = yesterdayDate.toISOString().split("T")[0];

  streak = lastStudyDate === yesterday ? streak + 1 : 1;
  lastStudyDate = today;
  localStorage.setItem("dailyStreak", streak);
  localStorage.setItem("lastStudyDate", lastStudyDate);
  updateStatsUI();
}

function isTopicUnlocked(index) {
  if (index === 0) return true;
  const prevTopicId = topics[index - 1].id;
  return completedLevels.includes(prevTopicId);
}

function renderHome() {
  homeArea.classList.remove("hidden");
  studyArea.classList.add("hidden");
  homeBtn.classList.add("hidden");
  progressWrapper.classList.add("hidden");

  topicList.innerHTML = "";
  topics.forEach((topic, index) => {
    const unlocked = isTopicUnlocked(index);
    const completed = completedLevels.includes(topic.id);

    const card = document.createElement("button");
    card.className = "topic-card";
    card.setAttribute("data-id", topic.id);
    if (!unlocked) card.classList.add("locked");

    let statusBadge = "";
    if (completed) {
      statusBadge = `<span class="topic-status done">✅ Selesai</span>`;
    } else if (!unlocked) {
      statusBadge = `<span class="topic-status lock">🔒 Terkunci</span>`;
    }

    card.innerHTML = `
      <div class="topic-card-img">
        ${topic.svg}
      </div>
      <div class="topic-card-content">
        <div class="topic-header">
          <h2>${topic.title}</h2>
          ${statusBadge}
        </div>
        <span>${unlocked ? topic.desc : `Wajib benar semua di ${topics[index - 1].title} untuk membuka`}</span>
      </div>
    `;

    card.disabled = !unlocked;
    if (unlocked) {
      card.addEventListener("click", () => startTopic(index));
    }

    topicList.appendChild(card);
  });
}

async function startTopic(index) {
  const topic = topics[index];
  try {
    const response = await fetch(topic.file);
    sessionData = await response.json();
    currentIndex = 0;
    activeTopicIndex = index;

    correctAnswers = 0;
    totalQuestions = sessionData.filter((item) => item.type === "quiz").length;

    homeArea.classList.add("hidden");
    studyArea.classList.remove("hidden");
    homeBtn.classList.remove("hidden");
    progressWrapper.classList.remove("hidden");

    renderCard();
  } catch (error) {
    alert(`Gagal memuat ${topic.file}. Pastikan file sudah ada.`);
    console.error(error);
  }
}

function renderVisual(visual) {
  if (!visual) {
    cardVisual.classList.add("hidden");
    cardVisual.innerHTML = "";
    return;
  }

  cardVisual.classList.remove("hidden");

  if (visual.kind === "mul") {
    const carryHTML = visual.carry
      ? `<div class="mul-carry">${visual.carry}</div>`
      : "";
    cardVisual.innerHTML = `
      <div class="mul-box">
        ${carryHTML}
        <div class="mul-row"><span>${visual.top}</span></div>
        <div class="mul-row"><span>${visual.bottom}</span><span class="mul-op">×</span></div>
        <div class="mul-line"><span class="mul-result">${visual.result ?? "?"}</span></div>
      </div>
    `;
  } else if (visual.kind === "div") {
    const stepsHTML = visual.steps
      ? `<div class="div-steps">${visual.steps
          .map((s, i) => `<div class="${i % 2 === 0 ? "div-step-line" : ""}">${s}</div>`)
          .join("")}</div>`
      : "";

    cardVisual.innerHTML = `
      <div class="div-box">
        <div class="div-divisor">${visual.divisor}</div>
        <div class="div-right">
          <div class="div-quotient">${visual.quotient ?? ""}</div>
          <div class="div-dividend">${visual.dividend}</div>
          ${stepsHTML}
        </div>
      </div>
    `;
  }
}

function useFiftyFifty(hintBtn, correctIndex) {
  if (xp < HINT_COST) return;

  playSound("hint");
  xp -= HINT_COST;
  localStorage.setItem("totalXP", xp);
  updateStatsUI();

  const optionBtns = Array.from(actionsArea.querySelectorAll(".btn-option"));
  const wrongIndices = optionBtns
    .map((_, idx) => idx)
    .filter((idx) => idx !== correctIndex);

  shuffleArray(wrongIndices);
  wrongIndices.slice(0, 2).forEach((idx) => {
    optionBtns[idx].disabled = true;
    optionBtns[idx].classList.add("eliminated");
  });

  hintBtn.disabled = true;
  hintBtn.textContent = "Bantuan 50:50 digunakan";
}

function renderCard() {
  feedbackArea.classList.add("hidden");
  feedbackArea.classList.remove("correct", "wrong");
  cardArea.classList.remove("shake");
  actionsArea.innerHTML = "";

  const progressPercent = (currentIndex / sessionData.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  if (currentIndex >= sessionData.length) {
    showFinishScreen();
    return;
  }

  const item = sessionData[currentIndex];
  cardTitle.textContent = item.title;
  cardText.textContent = item.text;
  renderVisual(item.visual);

  if (item.type === "learn") {
    mascotStatusContainer.innerHTML = MASCOT_SVGS.learn;
    cardType.textContent = "MATERI";
    cardType.classList.remove("quiz");

    const btnContinue = document.createElement("button");
    btnContinue.className = "btn btn-primary";
    btnContinue.textContent = "Paham, Lanjut";
    btnContinue.addEventListener("click", () => {
      currentIndex++;
      renderCard();
    });

    actionsArea.appendChild(btnContinue);
  } else {
    mascotStatusContainer.innerHTML = MASCOT_SVGS.quiz;
    cardType.textContent = "KUIS";
    cardType.classList.add("quiz");

    const shuffledOptions = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.correctIndex
    }));
    shuffleArray(shuffledOptions);

    currentCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    const btnHint = document.createElement("button");
    btnHint.className = "btn btn-hint";
    btnHint.textContent = `💡 50:50 Hapus 2 Jawaban (${HINT_COST} XP)`;
    btnHint.disabled = xp < HINT_COST;
    btnHint.addEventListener("click", () => useFiftyFifty(btnHint, currentCorrectIndex));
    actionsArea.appendChild(btnHint);

    shuffledOptions.forEach((opt, index) => {
      const btnOption = document.createElement("button");
      btnOption.className = "btn btn-option";
      btnOption.textContent = opt.text;
      btnOption.addEventListener("click", () => checkAnswer(index, btnOption, btnHint));
      actionsArea.appendChild(btnOption);
    });
  }
}

function checkAnswer(selectedIndex, clickedBtn, hintBtn) {
  const item = sessionData[currentIndex];
  const allOptionBtns = actionsArea.querySelectorAll(".btn-option");

  allOptionBtns.forEach((btn) => (btn.disabled = true));
  if (hintBtn) hintBtn.disabled = true;
  feedbackArea.classList.remove("hidden");

  if (selectedIndex === currentCorrectIndex) {
    playSound("correct");
    clickedBtn.classList.add("correct");
    correctAnswers++;
    xp += 10;
    localStorage.setItem("totalXP", xp);
    updateStatsUI();

    feedbackArea.classList.add("correct");
    feedbackText.textContent = "Benar! +10 XP. Mantap!";
  } else {
    playSound("wrong");
    clickedBtn.classList.add("wrong");
    allOptionBtns[currentCorrectIndex].classList.add("correct");
    cardArea.classList.add("shake");

    feedbackArea.classList.add("wrong");
    feedbackText.textContent = `Kurang tepat. ${item.explanation}`;
  }
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  renderCard();
});

homeBtn.addEventListener("click", renderHome);

resetBtn.addEventListener("click", () => {
  const yakin = confirm("Hapus semua XP, Streak, dan progres level yang tersimpan?");
  if (!yakin) return;

  xp = 0;
  streak = 0;
  lastStudyDate = "";
  completedLevels = [];

  localStorage.removeItem("totalXP");
  localStorage.removeItem("dailyStreak");
  localStorage.removeItem("lastStudyDate");
  localStorage.removeItem("completedLevels");

  updateStatsUI();
  renderHome();
});

function showFinishScreen() {
  progressBar.style.width = "100%";
  renderVisual(null);

  const isPerfect = correctAnswers === totalQuestions;
  const nextTopic = topics[activeTopicIndex + 1];

  if (isPerfect) {
    playSound("win"); // Suara fanfare lulus semua benar
    mascotStatusContainer.innerHTML = MASCOT_SVGS.win;
    updateStreak();

    const currentTopicId = topics[activeTopicIndex].id;
    if (!completedLevels.includes(currentTopicId)) {
      completedLevels.push(currentTopicId);
      localStorage.setItem("completedLevels", JSON.stringify(completedLevels));
    }

    cardType.textContent = "SEMPURNA";
    cardType.classList.remove("quiz");
    cardTitle.textContent = "Level Lulus! 🎉";

    if (nextTopic) {
      cardText.textContent = `Skor: ${correctAnswers}/${totalQuestions} benar semua!\n${nextTopic.title} sekarang sudah terbuka.\nTotal XP: ${xp} XP | Streak: 🔥 ${streak} hari.`;

      const btnNextLevel = document.createElement("button");
      btnNextLevel.className = "btn btn-primary";
      btnNextLevel.textContent = `Lanjut ke ${nextTopic.title}`;
      btnNextLevel.addEventListener("click", () => startTopic(activeTopicIndex + 1));
      actionsArea.appendChild(btnNextLevel);
    } else {
      cardText.textContent = `Skor: ${correctAnswers}/${totalQuestions} benar semua!\nSelamat, semua level sudah kamu taklukkan.\nTotal XP: ${xp} XP | Streak: 🔥 ${streak} hari.`;
    }
  } else {
    playSound("fail"); // Suara khusus belum benar semua
    mascotStatusContainer.innerHTML = MASCOT_SVGS.fail;
    cardType.textContent = "COBA LAGI";
    cardType.classList.add("quiz");
    cardTitle.textContent = "Belum Berhasil!";
    cardText.textContent = `Skor kamu: ${correctAnswers}/${totalQuestions} benar.\nKamu harus menjawab benar semua tanpa salah untuk membuka level berikutnya.`;

    const btnRetry = document.createElement("button");
    btnRetry.className = "btn btn-primary";
    btnRetry.textContent = "Ulangi Level Ini";
    btnRetry.addEventListener("click", () => startTopic(activeTopicIndex));
    actionsArea.appendChild(btnRetry);
  }

  const btnHome = document.createElement("button");
  btnHome.className = "btn";
  btnHome.style.textAlign = "center";
  btnHome.textContent = "Kembali ke Menu Level";
  btnHome.addEventListener("click", renderHome);
  actionsArea.appendChild(btnHome);
}

updateStatsUI();
renderHome();
