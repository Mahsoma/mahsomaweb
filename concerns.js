/* ============================================
   Farmcy — Skin Concerns Selection Controller
   ============================================ */

const ConcernsController = (() => {
  const selectedConcerns = new Set();
  let analyzeBtn = null;
  let countEl = null;

  const CONCERNS_DATA = [
    {
      id: 'acne',
      nameAr: 'حب الشباب والشوائب',
      nameEn: 'Acne & Blemishes',
      icon: '🫧',
    },
    {
      id: 'pigmentation',
      nameAr: 'التصبغات وتوحيد اللون',
      nameEn: 'Pigmentation & Tone',
      icon: '☀️',
    },
    {
      id: 'aging',
      nameAr: 'التقدم بالعمر والملمس',
      nameEn: 'Aging & Texture',
      icon: '✨',
    },
    {
      id: 'barrier',
      nameAr: 'حاجز البشرة والحساسية',
      nameEn: 'Barrier & Sensitivity',
      icon: '🛡️',
    },
    {
      id: 'hydration',
      nameAr: 'توازن الرطوبة والدهون',
      nameEn: 'Hydration & Sebum',
      icon: '💧',
    },
    {
      id: 'undereye',
      nameAr: 'مشاكل حول العين',
      nameEn: 'Under-Eye Concerns',
      icon: '👁️',
    }
  ];

  function init() {
    renderCards();
    analyzeBtn = document.getElementById('btn-start-analysis');
    countEl = document.getElementById('selected-count');

    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', onAnalyze);
    }
  }

  function renderCards() {
    const grid = document.getElementById('concerns-grid');
    if (!grid) return;

    grid.innerHTML = CONCERNS_DATA.map((concern, idx) => `
      <div class="concern-card animate-fade-in-up delay-${idx + 1}"
           data-concern="${concern.id}"
           id="concern-${concern.id}"
           role="button"
           tabindex="0"
           aria-pressed="false">
        <span class="concern-icon">${concern.icon}</span>
        <span class="concern-name">${concern.nameAr}</span>
        <span class="concern-name-en">${concern.nameEn}</span>
      </div>
    `).join('');

    // Add click listeners
    grid.querySelectorAll('.concern-card').forEach(card => {
      card.addEventListener('click', () => toggleConcern(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleConcern(card);
        }
      });
    });
  }

  function toggleConcern(card) {
    const concernId = card.dataset.concern;

    if (selectedConcerns.has(concernId)) {
      selectedConcerns.delete(concernId);
      card.classList.remove('selected');
      card.setAttribute('aria-pressed', 'false');
    } else {
      selectedConcerns.add(concernId);
      card.classList.add('selected');
      card.setAttribute('aria-pressed', 'true');
    }

    updateAnalyzeButton();
  }

  function updateAnalyzeButton() {
    const count = selectedConcerns.size;

    if (analyzeBtn) {
      if (count > 0) {
        analyzeBtn.classList.add('enabled');
      } else {
        analyzeBtn.classList.remove('enabled');
      }
    }

    if (countEl) {
      countEl.textContent = count > 0 ? `(${count} ${count === 1 ? 'مشكلة' : 'مشاكل'} محددة)` : '';
    }
  }

  function onAnalyze() {
    if (selectedConcerns.size === 0) return;

    const selected = Array.from(selectedConcerns);
    if (typeof AppController !== 'undefined') {
      AppController.startAnalysis(selected);
    }
  }

  function reset() {
    selectedConcerns.clear();
    document.querySelectorAll('.concern-card').forEach(card => {
      card.classList.remove('selected');
      card.setAttribute('aria-pressed', 'false');
    });
    updateAnalyzeButton();
  }

  function getSelectedConcerns() {
    return Array.from(selectedConcerns);
  }

  function getConcernData(id) {
    return CONCERNS_DATA.find(c => c.id === id);
  }

  return { init, reset, getSelectedConcerns, getConcernData, CONCERNS_DATA };
})();
