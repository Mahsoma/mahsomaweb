/* ============================================
   Farmcy — Splash Screen Controller
   ============================================ */

const SplashController = (() => {
  let splashEl = null;
  const SPLASH_DURATION = 2600;

  function init() {
    splashEl = document.getElementById('splash-screen');
    if (!splashEl) return;

    // Start fade-out after duration
    setTimeout(() => {
      hide();
    }, SPLASH_DURATION);
  }

  function hide() {
    if (!splashEl) return;
    splashEl.classList.add('fade-out');

    // Remove from DOM after animation
    splashEl.addEventListener('transitionend', () => {
      splashEl.remove();
      // Notify app that splash is done
      if (typeof AppController !== 'undefined') {
        AppController.onSplashComplete();
      }
    }, { once: true });
  }

  return { init, hide };
})();
