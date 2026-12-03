/**
 * Quiz It Right — Coordinator Admin Panel (Question Bank & Settings)
 */

import { QUESTIONS } from "./data.js";
import { resetAllData } from "./storage.js";
import { getLang } from "./i18n.js";
import { showToast } from "./ui.js";

export function renderAdmin() {
  const lang = getLang();

  // Render Question Bank
  const qListEl = document.getElementById("admin-question-list");
  const countChip = document.getElementById("question-count-chip");
  if (countChip) {
    countChip.textContent =
      lang === "ms" ? `${QUESTIONS.length} Soalan` : `${QUESTIONS.length} Questions`;
  }

  if (qListEl) {
    qListEl.innerHTML = QUESTIONS.map((q, idx) => {
      const cat = q.category[lang] || q.category.en;
      const text = q.question[lang] || q.question.en;
      const ans = (q.options[lang] || q.options.en)[q.answer];
      return `
        <div class="bank-item">
          <div>
            <span class="bank-cat">${idx + 1}. ${cat}</span>
            <div>${text}</div>
          </div>
          <span class="bank-ans">✓ ${ans}</span>
        </div>
      `;
    }).join("");
  }

  // Bind reset button once
  const resetBtn = document.getElementById("reset-defaults-btn");
  if (resetBtn && !resetBtn.dataset.bound) {
    resetBtn.dataset.bound = "true";
    resetBtn.addEventListener("click", () => {
      resetAllData();
      renderAdmin();
      showToast(lang === "ms" ? "Tetapan berjaya ditetapkan semula" : "Custom settings reset");
    });
  }
}
