/* ==========================================================================
   audio-engine.js — Motor micro-foley offline (Web Audio API, sin MP3)
   v3.1 (BUG-AUD): doble capa acustica (cuerpo tonal + transiente seco de 8 ms
   tipo obturador mecanico), ganancia claramente audible en notebook speakers
   (gainPeak 0.26-0.36) y desbloqueo inmediato en primer gesto.
   Mudo por defecto y silencioso al pasear el mouse.
   ========================================================================== */
(function () {
  "use strict";

  let ctx = null;
  let enabled = false;
  let volume = 1.0;
  let unlocked = false;
  let noiseBuf = null;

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

  function getNoiseBuffer(ac) {
    if (noiseBuf) return noiseBuf;
    try {
      const len = Math.max(128, Math.floor(ac.sampleRate * 0.012));
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      noiseBuf = buf;
      return buf;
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

  function playFoley(freqStart, freqEnd, durationMs, gainPeak, type, cutoffHz, withTransient) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    try {
      if (ac.state === "suspended") {
        ac.resume().catch(function () {});
      }
      const now = ac.currentTime;
      const dur = Math.max(0.024, Math.min(0.065, durationMs / 1000));
      const fStart = Math.max(55, Math.min(1800, freqStart));
      const fEnd = Math.max(48, Math.min(1800, freqEnd));

      const safeVol = Math.max(0.05, Math.min(1.25, volume));
      const peak = Math.max(0.04, Math.min(0.45, gainPeak * safeVol));

      // Capa 1: cuerpo tonal calido
      const osc = ac.createOscillator();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(fStart, now);
      osc.frequency.exponentialRampToValueAtTime(fEnd, now + dur);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.max(240, Math.min(2000, cutoffHz || 1400)), now);
      filter.Q.setValueAtTime(0.85, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);

      osc.start(now);
      osc.stop(now + dur + 0.01);

      // Capa 2: transiente seco de 8 ms tipo obturador
      if (withTransient !== false) {
        const nb = getNoiseBuffer(ac);
        if (nb) {
          const src = ac.createBufferSource();
          src.buffer = nb;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(1500, now);
          bp.Q.setValueAtTime(1.1, now);
          const ng = ac.createGain();
          ng.gain.setValueAtTime(peak * 0.36, now);
          ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.009);
          src.connect(bp);
          bp.connect(ng);
          ng.connect(ac.destination);
          src.start(now);
          src.stop(now + 0.012);
        }
      }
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
        playFoley(720, 230, 32, 0.30, "triangle", 1500, true);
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
      playFoley(820, 260, 28, 0.28, "triangle", 1600, true);
    },
    flip: function () {
      playFoley(660, 210, 30, 0.28, "triangle", 1450, true);
    },
    click: function () {
      playFoley(880, 280, 34, 0.34, "triangle", 1700, true);
    },
    open: function () {
      playFoley(940, 300, 38, 0.36, "triangle", 1800, true);
    },
    polar: function () {
      playFoley(130, 68, 55, 0.34, "sine", 480, false);
    },
    close: function () {
      playFoley(520, 160, 32, 0.26, "sine", 1100, true);
    }
  };
})();
