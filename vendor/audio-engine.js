/* ==========================================================================
   audio-engine.js — Motor sintético offline (Web Audio API, sin MP3 externos)
   Impulsos sobrios de 18–60 ms filtrados por debajo de 2.2 kHz.
   Apagado por defecto hasta que el usuario activa "Audio: On".
   ========================================================================== */
(function () {
  "use strict";

  let ctx = null;
  let enabled = false;
  let lastHoverAt = 0;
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

  function playTone(freqStart, freqEnd, durationMs, gainPeak, type) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    try {
      if (ac.state === "suspended") ac.resume().catch(function () {});
      const now = ac.currentTime;
      const dur = Math.max(0.018, Math.min(0.065, durationMs / 1000));

      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(Math.min(2000, freqStart), now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, Math.min(2000, freqEnd)), now + dur);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2150, now);
      filter.Q.setValueAtTime(0.8, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainPeak * Math.max(0.05, Math.min(1.5, volume)), now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);

      osc.start(now);
      osc.stop(now + dur + 0.005);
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
        playTone(420, 560, 42, 0.035, "sine");
      }
      return enabled;
    },
    toggle: function () {
      return window.AudioEngine.setEnabled(!enabled);
    },
    hover: function () {
      const t = performance.now();
      if (t - lastHoverAt < 55) return;
      lastHoverAt = t;
      playTone(320, 260, 20, 0.016, "triangle");
    },
    click: function () {
      playTone(540, 280, 34, 0.038, "triangle");
    },
    flip: function () {
      playTone(210, 440, 56, 0.028, "sine");
    },
    close: function () {
      playTone(380, 190, 46, 0.028, "sine");
    }
  };
})();
