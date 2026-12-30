/* ==========================================================================
   audio-engine.js — Motor micro-foley offline (Web Audio API, sin MP3)
   v3.0 (AUD-FIX): desbloqueo inmediato en primer pointerdown/click,
   clic seco audible tipo obturador (gainPeak 0.10-0.14, 24-45 ms,
   lowpass <= 1400 Hz) y pulso grave suave en transicion polar.
   Mudo por defecto y silencioso al pasear el mouse.
   ========================================================================== */
(function () {
  "use strict";

  let ctx = null;
  let enabled = false;
  let volume = 0.85;
  let unlocked = false;

  function ensureContext() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function unlockOnGesture() {
    if (unlocked) return;
    const ac = ensureContext();
    if (!ac) return;
    try {
      if (ac.state === "suspended") {
        ac.resume().catch(function () {});
      }
      unlocked = ac.state === "running";
    } catch (e) {}
  }

  document.addEventListener("pointerdown", unlockOnGesture, { passive: true });
  document.addEventListener("click", unlockOnGesture, { passive: true });

  function playFoley(freqStart, freqEnd, durationMs, gainPeak, type, cutoffHz) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    try {
      if (ac.state === "suspended") {
        ac.resume().catch(function () {});
      }
      const now = ac.currentTime;
      const dur = Math.max(0.024, Math.min(0.045, durationMs / 1000));
      const fStart = Math.max(55, Math.min(1400, freqStart));
      const fEnd = Math.max(48, Math.min(1400, freqEnd));

      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(fStart, now);
      osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.max(220, Math.min(1400, cutoffHz || 1100)), now);
      filter.Q.setValueAtTime(0.7, now);

      const safeVol = Math.max(0.05, Math.min(1.2, volume));
      const peak = Math.max(0.02, Math.min(0.16, gainPeak * safeVol));
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);

      osc.start(now);
      osc.stop(now + dur + 0.008);
    } catch (e) {}
  }

  window.AudioEngine = {
    isEnabled: function () { return enabled; },
    setVolume: function (v) {
      const n = parseFloat(v);
      if (!isNaN(n)) volume = Math.max(0, Math.min(1, n));
      return volume;
    },
    getVolume: function () { return volume; },
    setEnabled: function (val) {
      enabled = !!val;
      if (enabled) {
        unlockOnGesture();
        playFoley(680, 220, 28, 0.11, "triangle", 1250);
      }
      return enabled;
    },
    toggle: function () {
      return window.AudioEngine.setEnabled(!enabled);
    },
    hover: function () {
      // Silencioso intencionalmente: cero ruido al pasear el mouse.
    },
    tab: function () {
      playFoley(760, 240, 24, 0.10, "triangle", 1300);
    },
    flip: function () {
      playFoley(620, 210, 26, 0.10, "triangle", 1200);
    },
    click: function () {
      playFoley(840, 260, 30, 0.12, "triangle", 1380);
    },
    open: function () {
      playFoley(880, 280, 34, 0.13, "triangle", 1400);
    },
    polar: function () {
      playFoley(115, 68, 42, 0.12, "sine", 420);
    },
    close: function () {
      playFoley(460, 150, 30, 0.10, "sine", 920);
    }
  };
})();
