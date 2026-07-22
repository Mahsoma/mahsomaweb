/* ============================================
   Farmcy — Main Application Controller
   ============================================ */

const AppController = (() => {
  let currentScreen = 'home';
  let capturedImage = null;

  const ANALYZING_STEPS = [
    { text: 'قراءة بيانات البشرة...', icon: '📸' },
    { text: 'تحليل المشاكل الجلدية...', icon: '🔬' },
    { text: 'مطابقة المكونات الفعالة...', icon: '💊' },
    { text: 'بناء الروتين المخصص...', icon: '📋' },
    { text: 'إعداد التقرير النهائي...', icon: '✨' }
  ];

  function init() {
    // Initialize all controllers
    SplashController.init();
    CameraController.init();
    ConcernsController.init();
    ReportController.init();

    // Bind navigation events
    const scanCta = document.getElementById('scan-cta');
    if (scanCta) scanCta.addEventListener('click', openCamera);

    // Show home screen
    showScreen('home');
  }

  function onSplashComplete() {
    showScreen('home');
  }

  function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });

    // Show target screen
    const target = document.getElementById(`${screenId}-screen`);
    if (target) {
      target.classList.add('active');
      currentScreen = screenId;

      // Scroll to top
      target.scrollTop = 0;
    }
  }

  function navigateTo(screenId, data = {}) {
    if (data.capturedImage) {
      capturedImage = data.capturedImage;
    }
    showScreen(screenId);
  }

  function openCamera() {
    showScreen('camera');
    CameraController.startCamera();
  }

  async function startAnalysis(selectedConcerns) {
    // Show analyzing screen
    showScreen('analyzing');
    renderAnalyzingSteps();

    // Simulate analysis progress
    await runAnalysisAnimation();

    // Run actual analysis
    const result = AnalysisEngine.analyze(selectedConcerns);

    // Show report
    ReportController.render(result);
    showScreen('report');
  }

  function renderAnalyzingSteps() {
    const stepsContainer = document.getElementById('analyzing-steps');
    if (!stepsContainer) return;

    stepsContainer.innerHTML = ANALYZING_STEPS.map((step, i) => `
      <div class="analyzing-step" id="analyze-step-${i}">
        <div class="analyzing-step-icon">${step.icon}</div>
        <span>${step.text}</span>
      </div>
    `).join('');
  }

  function runAnalysisAnimation() {
    return new Promise((resolve) => {
      const totalDuration = 3000;
      const stepDelay = totalDuration / ANALYZING_STEPS.length;

      ANALYZING_STEPS.forEach((_, i) => {
        setTimeout(() => {
          // Set previous steps as done
          for (let j = 0; j < i; j++) {
            const prevStep = document.getElementById(`analyze-step-${j}`);
            if (prevStep) {
              prevStep.classList.remove('active');
              prevStep.classList.add('done');
              const icon = prevStep.querySelector('.analyzing-step-icon');
              if (icon) icon.textContent = '✓';
            }
          }
          // Set current step as active
          const currentStep = document.getElementById(`analyze-step-${i}`);
          if (currentStep) currentStep.classList.add('active');
        }, i * stepDelay);
      });

      // Complete last step and resolve
      setTimeout(() => {
        const lastIdx = ANALYZING_STEPS.length - 1;
        const lastStep = document.getElementById(`analyze-step-${lastIdx}`);
        if (lastStep) {
          lastStep.classList.remove('active');
          lastStep.classList.add('done');
          const icon = lastStep.querySelector('.analyzing-step-icon');
          if (icon) icon.textContent = '✓';
        }
      }, totalDuration - 200);

      setTimeout(resolve, totalDuration + 300);
    });
  }

  return { init, onSplashComplete, navigateTo, showScreen, startAnalysis };
})();

// ─── Boot ───
document.addEventListener('DOMContentLoaded', () => {
  AppController.init();
});
