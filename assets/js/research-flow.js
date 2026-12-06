/* Soft water ripples. Animate only while a ripple is visible. */
(() => {
  'use strict';
  const canvas = document.getElementById('research-flow');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const duration = 2200;
  const waveDelay = 160;
  const lifetime = duration + waveDelay * 2;
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastFrame = 0;
  let lastEmission = -Infinity;
  let lastPoint = null;
  let resizeTimer = 0;
  let ripples = [];
  const enabled = () => finePointer.matches && !reducedMotion.matches && !document.hidden;

  function clear() {
    context.clearRect(0, 0, width, height);
  }

  function reset() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    lastEmission = -Infinity;
    lastPoint = null;
    ripples = [];
    clear();
  }

  function draw(now) {
    clear();
    ripples = ripples.filter(ripple => now - ripple.born < lifetime);
    for (const ripple of ripples) {
      for (let wave = 0; wave < 3; wave += 1) {
        const progress = (now - ripple.born - wave * waveDelay) / duration;
        if (progress <= 0 || progress >= 1) continue;
        const radius = 8 + 180 * (1 - (1 - progress) ** 1.35);
        const fadeIn = Math.min(progress / 0.08, 1);
        const opacity = fadeIn * (1 - progress) ** 1.8 * (0.24 - wave * 0.035) * ripple.strength;
        context.strokeStyle = `rgba(76, 121, 129, ${opacity})`;
        context.lineWidth = wave === 0 ? 0.9 : 0.65;
        context.beginPath();
        // Slightly irregular ellipses keep the water from looking like a target icon.
        for (let step = 0; step <= 80; step += 1) {
          const angle = step / 80 * Math.PI * 2;
          const contour = radius * (1 + 0.016 * Math.sin(angle * 3 + ripple.seed + progress));
          const localX = Math.cos(angle) * contour;
          const localY = Math.sin(angle) * contour * 0.7;
          const x = ripple.x + localX * 0.985 + localY * 0.174;
          const y = ripple.y - localX * 0.174 + localY * 0.985;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
        context.stroke();
      }
    }
  }

  function tick(now) {
    frame = 0;
    if (!enabled()) {
      reset();
      return;
    }
    if (now - lastFrame >= 1000 / 30) {
      lastFrame = now;
      draw(now);
    }
    if (ripples.length) frame = window.requestAnimationFrame(tick);
  }

  function emit(event, isClick) {
    if (!enabled() || event.pointerType === 'touch') return;
    const now = window.performance.now();
    const distance = lastPoint ? Math.hypot(event.clientX - lastPoint.x, event.clientY - lastPoint.y) : Infinity;
    if (!isClick && (now - lastEmission < 220 || distance < 64)) return;
    ripples.push({ x: event.clientX, y: event.clientY, born: now, seed: (event.clientX + event.clientY) * 0.01, strength: isClick ? 1 : 0.8 });
    // Cap the number of waves during fast movements and repeated clicks.
    if (ripples.length > 7) ripples.shift();
    lastPoint = { x: event.clientX, y: event.clientY };
    lastEmission = now;
    if (!frame) frame = window.requestAnimationFrame(tick);
  }

  function resize() {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    reset();
  }

  window.addEventListener('pointermove', event => emit(event, false), { passive: true });
  window.addEventListener('pointerdown', event => {
    if (event.button === 0) emit(event, true);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { lastPoint = null; });
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', reset);
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 100);
  }, { passive: true });
  reducedMotion.addEventListener('change', reset);
  finePointer.addEventListener('change', reset);
  resize();
})();
