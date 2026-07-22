/* ============================================
   Farmcy — Report Renderer
   ============================================ */

const ReportController = (() => {
  let reportData = null;

  function init() {
    const backBtn = document.getElementById('report-back');
    if (backBtn) backBtn.addEventListener('click', goBack);

    const newBtn = document.getElementById('btn-new-analysis');
    if (newBtn) newBtn.addEventListener('click', newAnalysis);

    const printBtn = document.getElementById('report-print');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    const shareBtn = document.getElementById('report-share');
    if (shareBtn) shareBtn.addEventListener('click', shareReport);
  }

  function render(data) {
    reportData = data;

    // ─── Summary Header ───
    const skinTypeEl = document.getElementById('report-skin-type');
    if (skinTypeEl) skinTypeEl.textContent = data.skinType;

    // Concern tags
    const tagsEl = document.getElementById('report-concern-tags');
    if (tagsEl) {
      tagsEl.innerHTML = data.concerns.map(name =>
        `<span class="report-concern-tag">${name}</span>`
      ).join('');
    }

    // ─── Causes Section ───
    const causesEl = document.getElementById('report-causes');
    if (causesEl) {
      causesEl.innerHTML = data.causes.map(cause => `
        <div class="cause-item">
          <div class="cause-bullet"></div>
          <p>${cause}</p>
        </div>
      `).join('');
    }

    // ─── Ingredients Section ───
    const ingredientsEl = document.getElementById('report-ingredients');
    if (ingredientsEl) {
      ingredientsEl.innerHTML = data.ingredients.map(ing => `
        <div class="ingredient-card">
          <div class="ingredient-icon">${ing.icon}</div>
          <div class="ingredient-name">${ing.nameAr}</div>
          <div class="ingredient-name-en">${ing.nameEn}</div>
          <div class="ingredient-benefit">${ing.benefit}</div>
        </div>
      `).join('');
    }

    // ─── Morning Routine ───
    const morningEl = document.getElementById('report-routine-morning');
    if (morningEl) {
      morningEl.innerHTML = data.routineMorning.map((step, i) => `
        <div class="routine-step">
          <span class="step-number">${i + 1}</span>
          <div class="step-content">
            <div class="step-name">${step.step}</div>
            <div class="step-detail">${step.detail}</div>
          </div>
        </div>
      `).join('');
    }

    // ─── Evening Routine ───
    const eveningEl = document.getElementById('report-routine-evening');
    if (eveningEl) {
      eveningEl.innerHTML = data.routineEvening.map((step, i) => `
        <div class="routine-step">
          <span class="step-number">${i + 1}</span>
          <div class="step-content">
            <div class="step-name">${step.step}</div>
            <div class="step-detail">${step.detail}</div>
          </div>
        </div>
      `).join('');
    }

    // ─── Pharmacist Notes ───
    const notesEl = document.getElementById('report-notes');
    if (notesEl) {
      notesEl.innerHTML = data.pharmacistNotes.map(note => `
        <div class="note-item">
          <span class="note-icon">⚠️</span>
          <p>${note}</p>
        </div>
      `).join('');
    }

    // ─── Timestamp ───
    const timestampEl = document.getElementById('report-timestamp');
    if (timestampEl) timestampEl.textContent = data.timestamp;

    // Animate sections into view
    requestAnimationFrame(() => {
      animateSections();
    });
  }

  function animateSections() {
    const sections = document.querySelectorAll('.report-section');
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.classList.add('visible');
      }, 200 + (index * 150));
    });
  }

  function resetSections() {
    const sections = document.querySelectorAll('.report-section');
    sections.forEach(section => section.classList.remove('visible'));
  }

  function goBack() {
    resetSections();
    if (typeof AppController !== 'undefined') {
      AppController.navigateTo('home');
    }
  }

  function newAnalysis() {
    resetSections();
    if (typeof ConcernsController !== 'undefined') {
      ConcernsController.reset();
    }
    if (typeof AppController !== 'undefined') {
      AppController.navigateTo('home');
    }
  }

  async function shareReport() {
    if (!reportData) return;

    const shareText = generateShareText(reportData);

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'تقرير تحليل البشرة — Farmcy',
          text: shareText,
        });
      } catch (e) {
        // User cancelled or error
        copyToClipboard(shareText);
      }
    } else {
      copyToClipboard(shareText);
    }
  }

  function generateShareText(data) {
    let text = `📋 تقرير تحليل البشرة — Farmcy\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    text += `🧬 نوع البشرة: ${data.skinType}\n`;
    text += `📌 المشاكل: ${data.concerns.join('، ')}\n\n`;

    text += `💊 المكونات الموصى بها:\n`;
    data.ingredients.forEach(ing => {
      text += `  • ${ing.nameAr} (${ing.nameEn})\n`;
    });

    text += `\n☀️ الروتين الصباحي:\n`;
    data.routineMorning.forEach((s, i) => {
      text += `  ${i + 1}. ${s.step}: ${s.detail}\n`;
    });

    text += `\n🌙 الروتين المسائي:\n`;
    data.routineEvening.forEach((s, i) => {
      text += `  ${i + 1}. ${s.step}: ${s.detail}\n`;
    });

    text += `\n⚠️ ملاحظات للصيدلي:\n`;
    data.pharmacistNotes.forEach(note => {
      text += `  • ${note}\n`;
    });

    text += `\n━━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `تم إنشاء التقرير بواسطة Farmcy 🤍`;
    return text;
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('✅ تم نسخ التقرير إلى الحافظة');
    }).catch(() => {
      showToast('❌ لم نتمكن من نسخ التقرير');
    });
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
      background: rgba(0,0,0,0.85); color: white; padding: 12px 24px;
      border-radius: 12px; font-size: 14px; z-index: 3000;
      backdrop-filter: blur(8px); font-family: var(--font-ar);
      animation: fadeInUp 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease-in forwards';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  return { init, render, resetSections };
})();
