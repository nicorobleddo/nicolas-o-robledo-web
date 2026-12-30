/* ==========================================================================
   audio-engine.js — Motor micro-foley offline (Web Audio API, sin MP3)
   Transientes amortiguados (< 56 ms, filtro lowpass <= 950 Hz).
   Silencioso por defecto y mudo al pasear el mouse (solo clics intencionales).
   ========================================================================== */
(function () {
  "use strict";

  let ctx = null;
  let enabled = false;
  let volume = 0.7;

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

  function playFoley(freqStart, freqEnd, durationMs, gainPeak, type, cutoffHz) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    try {
      if (ac.state === "suspended") ac.resume().catch(function () {});
      const now = ac.currentTime;
      const dur = Math.max(0.016, Math.min(0.06, durationMs / 1000));

      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = type || "sine";
      osc.frequency.setValueAtTime(Math.min(900, freqStart), now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(55, Math.min(900, freqEnd)), now + dur);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(950, cutoffHz || 780), now);
      filter.Q.setValueAtTime(0.65, now);

      const safeVol = Math.max(0.05, Math.min(1.4, volume));
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak * safeVol, now + 0.003);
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
        ensureContext();
        playFoley(220, 150, 26, 0.016, "sine", 720);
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
      playFoley(240, 130, 22, 0.015, "triangle", 760);
    },
    flip: function () {
      playFoley(240, 130, 22, 0.014, "triangle", 740);
    },
    click: function () {
      playFoley(310, 140, 28, 0.018, "triangle", 860);
    },
    open: function () {
      playFoley(310, 140, 28, 0.018, "triangle", 860);
    },
    polar: function () {
      playFoley(135, 88, 55, 0.020, "sine", 420);
    },
    close: function () {
      playFoley(220, 110, 30, 0.014, "sine", 620);
    }
  };
})();
