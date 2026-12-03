/**
 * Quiz It Right — Main Application Entry Point
 */

import { initI18n, setLang, getLang } from "./i18n.js";
import { showScreen, showToast } from "./ui.js";
import { setQuizMode, startQuiz, nextQuestion, rerenderActiveQuizIfOpen, cleanupQuiz } from "./quiz.js";
import { initSortGame } from "./sort.js";
import { initIntro } from "./intro.js";
import { renderAdmin } from "./admin.js";

document.addEventListener("DOMContentLoaded", () => {
  initI18n();
  initIntro();
  initSortGame();
  renderAdmin();

  // Top nav pills
  document.querySelectorAll(".nav-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      cleanupQuiz();
      const target = pill.dataset.nav;
      if (target === "admin") renderAdmin();
      showScreen(target);
    });
  });

  // Brand logo returns to Intro screen
  document.getElementById("brand-home-btn")?.addEventListener("click", () => {
    cleanupQuiz();
    showScreen("intro");
  });

  // Back to Home from Quiz Setup
  document.getElementById("back-to-intro-btn")?.addEventListener("click", () => {
    cleanupQuiz();
    showScreen("intro");
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.dataset.lang);
      rerenderActiveQuizIfOpen();
      initSortGame();
      renderAdmin();
      showToast(getLang() === "ms" ? "Bahasa ditukar ke Bahasa Melayu" : "Language switched to English");
    });
  });

  // Mode selection cards on Start screen
  const modeCards = document.querySelectorAll(".mode-card");
  modeCards.forEach((card) => {
    card.addEventListener("click", () => {
      modeCards.forEach((c) => {
        c.classList.remove("selected");
        c.setAttribute("aria-pressed", "false");
      });
      card.classList.add("selected");
      card.setAttribute("aria-pressed", "true");
      setQuizMode(card.dataset.mode);
    });
  });

  // Start Quiz button (launches immediately without name entry)
  document.getElementById("start-quiz-btn")?.addEventListener("click", () => {
    showScreen("quiz");
    startQuiz();
  });

  // Secondary buttons on Start screen
  document.getElementById("goto-sort-from-start")?.addEventListener("click", () => {
    initSortGame();
    showScreen("sort");
  });

  document.getElementById("goto-guide-from-start")?.addEventListener("click", () => {
    showScreen("guide");
  });

  // Quiz controls
  document.getElementById("next-question-btn")?.addEventListener("click", () => {
    nextQuestion();
  });

  document.getElementById("quit-quiz-btn")?.addEventListener("click", () => {
    cleanupQuiz();
    showScreen("start");
  });

  // Summary screen actions
  document.getElementById("play-again-btn")?.addEventListener("click", () => {
    cleanupQuiz();
    showScreen("quiz");
    startQuiz();
  });

  document.getElementById("back-start-btn")?.addEventListener("click", () => {
    cleanupQuiz();
    showScreen("start");
  });

  // Sort screen back button
  document.getElementById("sort-back-btn")?.addEventListener("click", () => {
    showScreen("start");
  });

  // Guide screen buttons
  document.getElementById("guide-start-quiz-btn")?.addEventListener("click", () => {
    showScreen("start");
  });

  document.getElementById("guide-back-btn")?.addEventListener("click", () => {
    showScreen("intro");
  });
});
