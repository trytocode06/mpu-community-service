/**
 * Quiz It Right — Core Quiz Engine (Standard, 60-Second Mode, & Eco Champion)
 */

import { QUESTIONS, MODES, POINTS_PER_QUESTION, TIMED_MODE_DURATION } from "./data.js";
import { t, getLang } from "./i18n.js";

let currentMode = "standard";
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let answeredCurrent = false;
let userAnswers = [];

let timerInterval = null;
let secondsLeft = TIMED_MODE_DURATION;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function setQuizMode(mode) {
  if (MODES[mode]) {
    currentMode = mode;
  }
}

export function getQuizMode() {
  return currentMode;
}

function isTimedMode() {
  return currentMode === "timed";
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

export function cleanupQuiz() {
  stopTimer();
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerUI() {
  const wrap = document.getElementById("quiz-timer-wrap");
  const textEl = document.getElementById("quiz-timer-text");
  const fillEl = document.getElementById("quiz-timer-fill");
  if (!wrap || !textEl || !fillEl) return;

  if (!isTimedMode()) {
    wrap.classList.add("hidden");
    return;
  }

  wrap.classList.remove("hidden");
  textEl.textContent = formatTime(secondsLeft);

  const pct = Math.max(0, Math.min(100, (secondsLeft / TIMED_MODE_DURATION) * 100));
  fillEl.style.width = `${pct}%`;

  textEl.classList.remove("warning", "danger");
  fillEl.classList.remove("warning", "danger");

  if (secondsLeft <= 10) {
    textEl.classList.add("danger");
    fillEl.classList.add("danger");
  } else if (secondsLeft <= 20) {
    textEl.classList.add("warning");
    fillEl.classList.add("warning");
  }
}

function startTimer() {
  stopTimer();
  secondsLeft = TIMED_MODE_DURATION;
  updateTimerUI();

  timerInterval = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
      secondsLeft = 0;
      updateTimerUI();
      stopTimer();
      finishQuiz(true);
      return;
    }
    updateTimerUI();
  }, 1000);
}

export function startQuiz() {
  stopTimer();
  const modeCfg = MODES[currentMode] || MODES.standard;
  const shuffled = shuffle(QUESTIONS);

  if (isTimedMode()) {
    activeQuestions = shuffled;
  } else {
    activeQuestions = shuffled.slice(0, modeCfg.count);
  }

  currentIndex = 0;
  score = 0;
  answeredCurrent = false;
  userAnswers = [];

  if (isTimedMode()) {
    startTimer();
  } else {
    updateTimerUI();
  }

  renderQuestion();
}

export function renderQuestion() {
  const lang = getLang();
  const q = activeQuestions[currentIndex];
  if (!q) return;

  answeredCurrent = false;

  const total = activeQuestions.length;
  const counterEl = document.getElementById("quiz-counter");
  const scoreEl = document.getElementById("quiz-live-score");
  const fillEl = document.getElementById("quiz-progress-fill");
  const catEl = document.getElementById("question-category");
  const qEl = document.getElementById("question-text");
  const optionsEl = document.getElementById("options-container");
  const feedbackBox = document.getElementById("feedback-box");
  const nextBtn = document.getElementById("next-question-btn");

  const currentPoints = score * POINTS_PER_QUESTION;

  if (isTimedMode()) {
    counterEl.textContent =
      lang === "ms"
        ? `Soalan ${currentIndex + 1} · ${t("timedModeTag")}`
        : `Question ${currentIndex + 1} · ${t("timedModeTag")}`;
    const timePct = Math.max(0, Math.min(100, (secondsLeft / TIMED_MODE_DURATION) * 100));
    fillEl.style.width = `${timePct}%`;
  } else {
    counterEl.textContent =
      lang === "ms"
        ? `Soalan ${currentIndex + 1} / ${total}`
        : `Question ${currentIndex + 1} / ${total}`;
    fillEl.style.width = `${((currentIndex + 1) / total) * 100}%`;
  }

  scoreEl.textContent =
    lang === "ms"
      ? `Markah: ${currentPoints} mata`
      : `Score: ${currentPoints} pts`;

  catEl.textContent = q.category[lang] || q.category.en;
  qEl.textContent = q.question[lang] || q.question.en;

  feedbackBox.classList.add("hidden");
  nextBtn.classList.add("hidden");

  optionsEl.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  const opts = q.options[lang] || q.options.en;

  opts.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${optText}</span>`;
    btn.addEventListener("click", () => handleSelectOption(idx));
    optionsEl.appendChild(btn);
  });
}

function handleSelectOption(selectedIndex) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const lang = getLang();
  const q = activeQuestions[currentIndex];
  const isCorrect = selectedIndex === q.answer;

  if (isCorrect) {
    score += 1;
  }

  userAnswers.push({
    question: q,
    selectedIndex,
    isCorrect
  });

  const currentPoints = score * POINTS_PER_QUESTION;
  document.getElementById("quiz-live-score").textContent =
    lang === "ms"
      ? `Markah: ${currentPoints} mata`
      : `Score: ${currentPoints} pts`;

  const optionBtns = document.querySelectorAll("#options-container .option-btn");
  optionBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  const feedbackBox = document.getElementById("feedback-box");
  const feedbackIcon = document.getElementById("feedback-icon");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackExp = document.getElementById("feedback-explanation");

  feedbackBox.classList.remove("hidden", "is-wrong");
  if (isCorrect) {
    feedbackIcon.textContent = "✅";
    feedbackTitle.textContent =
      lang === "ms"
        ? `Betul! (+${POINTS_PER_QUESTION} mata)`
        : `Correct! (+${POINTS_PER_QUESTION} pts)`;
  } else {
    feedbackBox.classList.add("is-wrong");
    feedbackIcon.textContent = "💡";
    feedbackTitle.textContent =
      lang === "ms" ? "Kurang Tepat — Ini Tipnya:" : "Not Quite — Here's Why:";
  }
  feedbackExp.textContent = q.explanation[lang] || q.explanation.en;

  const nextBtn = document.getElementById("next-question-btn");
  nextBtn.classList.remove("hidden");

  if (!isTimedMode() && currentIndex === activeQuestions.length - 1) {
    nextBtn.textContent = lang === "ms" ? "Lihat Keputusan →" : "See Results →";
  } else {
    nextBtn.textContent = lang === "ms" ? "Soalan Seterusnya →" : "Next Question →";
  }
}

export function nextQuestion() {
  if (isTimedMode()) {
    currentIndex += 1;
    // If the player completes all 20 questions before 60s expires, reshuffle and continue
    if (currentIndex >= activeQuestions.length) {
      activeQuestions = activeQuestions.concat(shuffle(QUESTIONS));
    }
    renderQuestion();
    return;
  }

  if (currentIndex < activeQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    finishQuiz(false);
  }
}

function finishQuiz(timedOut = false) {
  stopTimer();
  const lang = getLang();
  const answeredCount = userAnswers.length;
  const totalQuestions = isTimedMode() ? answeredCount : activeQuestions.length;
  const totalPoints = score * POINTS_PER_QUESTION;
  const maxPoints = totalQuestions * POINTS_PER_QUESTION;
  const pct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  // Switch screen
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById("summary-screen").classList.add("active");

  const titleEl = document.getElementById("summary-title");
  const subEl = document.getElementById("summary-subtitle");
  if (titleEl) {
    titleEl.textContent = timedOut ? t("timeUpTitle") : t("quizCompleteTitle");
  }
  if (subEl) {
    subEl.textContent = isTimedMode() ? t("timedCompleteSub") : t("standardCompleteSub");
  }

  document.getElementById("summary-score").textContent = `${totalPoints} ${t("pointsUnit")}`;

  const pointsPillEl = document.getElementById("summary-points-pill");
  if (pointsPillEl) {
    if (isTimedMode()) {
      pointsPillEl.textContent = t("pointsBreakdownTimed")
        .replace("{pts}", String(totalPoints))
        .replace("{correct}", String(score))
        .replace("{total}", String(answeredCount));
    } else {
      pointsPillEl.textContent = t("pointsBreakdownFixed")
        .replace("{pts}", String(totalPoints))
        .replace("{max}", String(maxPoints));
    }
  }

  const trophyEl = document.getElementById("summary-trophy");
  const badgeEl = document.getElementById("summary-badge");
  if (pct >= 80 && totalQuestions > 0) {
    trophyEl.textContent = "🏆";
    badgeEl.textContent = t("badgePerfect");
  } else if (pct >= 50 && totalQuestions > 0) {
    trophyEl.textContent = "🌟";
    badgeEl.textContent = t("badgeGood");
  } else {
    trophyEl.textContent = "🌱";
    badgeEl.textContent = t("badgeTry");
  }

  const wrongCount = Math.max(0, totalQuestions - score);
  document.getElementById("summary-breakdown").innerHTML = `
    <div class="breakdown-stat">
      <strong>${score}</strong>
      <span>${lang === "ms" ? "Jawapan Betul" : "Correct Answers"}</span>
    </div>
    <div class="breakdown-stat">
      <strong>${wrongCount}</strong>
      <span>${lang === "ms" ? "Perlu Semakan" : "To Review"}</span>
    </div>
    <div class="breakdown-stat">
      <strong>${pct}%</strong>
      <span>${lang === "ms" ? "Ketepatan" : "Accuracy"}</span>
    </div>
  `;

  const reviewEl = document.getElementById("summary-review");
  if (userAnswers.length === 0) {
    reviewEl.innerHTML = `<div class="review-item"><div class="review-a">${
      lang === "ms"
        ? "Tiada soalan sempat dijawab sebelum masa tamat. Cuba lagi!"
        : "No questions were answered before time ran out. Try again!"
    }</div></div>`;
  } else {
    reviewEl.innerHTML = userAnswers
      .map((item, i) => {
        const qText = item.question.question[lang] || item.question.question.en;
        const opts = item.question.options[lang] || item.question.options.en;
        const correctText = opts[item.question.answer];
        const yourText = opts[item.selectedIndex];
        return `
          <div class="review-item ${item.isCorrect ? "ok" : "bad"}">
            <div class="review-q">${i + 1}. ${qText}</div>
            <div class="review-a">
              ${item.isCorrect ? "✅" : "❌"} ${lang === "ms" ? "Jawapan anda:" : "Your answer:"} <strong>${yourText}</strong>
              ${!item.isCorrect ? ` • ${lang === "ms" ? "Jawapan tepat:" : "Correct:"} <strong>${correctText}</strong>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }
}

export function rerenderActiveQuizIfOpen() {
  if (document.getElementById("quiz-screen").classList.contains("active") && !answeredCurrent) {
    renderQuestion();
  }
}
