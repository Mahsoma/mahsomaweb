/* ============================================
   Farmcy — Camera Controller
   ============================================ */

const CameraController = (() => {
  let videoEl = null;
  let canvasEl = null;
  let capturedImgEl = null;
  let stream = null;
  let scanLineEl = null;
  let captureBtn = null;
  let controlsEl = null;
  let postCaptureEl = null;
  let capturedImageData = null;

  function init() {
    videoEl = document.getElementById('camera-feed');
    canvasEl = document.getElementById('camera-canvas');
    capturedImgEl = document.getElementById('camera-captured');
    scanLineEl = document.getElementById('scan-line');
    captureBtn = document.getElementById('btn-capture');
    controlsEl = document.querySelector('.camera-controls');
    postCaptureEl = document.querySelector('.post-capture-controls');

    // Event listeners
    if (captureBtn) captureBtn.addEventListener('click', capturePhoto);
    
    const retakeBtn = document.getElementById('btn-retake');
    if (retakeBtn) retakeBtn.addEventListener('click', retakePhoto);

    const analyzeBtn = document.getElementById('btn-camera-analyze');
    if (analyzeBtn) analyzeBtn.addEventListener('click', onAnalyze);

    const closeBtn = document.getElementById('camera-close');
    if (closeBtn) closeBtn.addEventListener('click', closeCamera);
  }

  async function startCamera() {
    try {
      // Reset UI
      resetUI();

      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      videoEl.srcObject = stream;
      await videoEl.play();

      // Activate scan line
      if (scanLineEl) {
        setTimeout(() => scanLineEl.classList.add('active'), 500);
      }

    } catch (err) {
      console.error('Camera access error:', err);
      alert('لم نتمكن من الوصول إلى الكاميرا. تأكد من منح الإذن.');
      closeCamera();
    }
  }

  function capturePhoto() {
    if (!videoEl || !canvasEl) return;

    const ctx = canvasEl.getContext('2d');
    canvasEl.width = videoEl.videoWidth;
    canvasEl.height = videoEl.videoHeight;

    // Draw the current frame
    ctx.save();
    ctx.scale(-1, 1); // Mirror
    ctx.drawImage(videoEl, -canvasEl.width, 0, canvasEl.width, canvasEl.height);
    ctx.restore();

    capturedImageData = canvasEl.toDataURL('image/jpeg', 0.9);
    capturedImgEl.src = capturedImageData;

    // Show captured image, hide video
    videoEl.classList.add('hidden');
    capturedImgEl.classList.add('show');

    // Stop scan line
    if (scanLineEl) scanLineEl.classList.remove('active');

    // Show post-capture controls
    controlsEl.style.display = 'none';
    postCaptureEl.classList.add('show');

    // Flash effect
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: absolute; inset: 0; background: white; z-index: 10;
      animation: fadeIn 0.1s ease-out forwards, fadeOut 0.3s 0.1s ease-in forwards;
    `;
    const container = document.querySelector('.camera-container');
    container.appendChild(flash);
    setTimeout(() => flash.remove(), 500);
  }

  function retakePhoto() {
    capturedImageData = null;
    capturedImgEl.src = '';
    capturedImgEl.classList.remove('show');
    videoEl.classList.remove('hidden');
    controlsEl.style.display = 'flex';
    postCaptureEl.classList.remove('show');

    if (scanLineEl) scanLineEl.classList.add('active');
  }

  function onAnalyze() {
    // Go to concern selection with captured image
    stopStream();
    if (typeof AppController !== 'undefined') {
      AppController.navigateTo('home', { capturedImage: capturedImageData });
    }
  }

  function closeCamera() {
    stopStream();
    resetUI();
    if (typeof AppController !== 'undefined') {
      AppController.navigateTo('home');
    }
  }

  function stopStream() {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      stream = null;
    }
    if (videoEl) videoEl.srcObject = null;
  }

  function resetUI() {
    if (capturedImgEl) {
      capturedImgEl.classList.remove('show');
      capturedImgEl.src = '';
    }
    if (videoEl) videoEl.classList.remove('hidden');
    if (controlsEl) controlsEl.style.display = 'flex';
    if (postCaptureEl) postCaptureEl.classList.remove('show');
    if (scanLineEl) scanLineEl.classList.remove('active');
    capturedImageData = null;
  }

  function getCapturedImage() {
    return capturedImageData;
  }

  return { init, startCamera, closeCamera, stopStream, getCapturedImage };
})();

// Add fadeOut keyframe dynamically
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `@keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }`;
document.head.appendChild(fadeOutStyle);
