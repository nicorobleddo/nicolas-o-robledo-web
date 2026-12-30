/* ==========================================================================
   tokens_diseno.js — Motor de tokens semánticos v2.0 (WCAG 2.1 AA en vivo)
   Inyecta <style id="nor-t3-live"> siempre como último hijo de <head>
   mediante MutationObserver para que el Inspector controle TODA la página.
   ========================================================================== */
(function () {
  "use strict";

  const ROLE_TO_CSS = {
    bg: "--t3-bg",
    band: "--t3-band",
    card: "--t3-card",
    cardAlt: "--t3-card-alt",
    cardDark: "--t3-card-dark",
    cardDarkFg: "--t3-card-dark-fg",
    border: "--t3-border",
    text: "--t3-text",
    muted: "--t3-muted",
    accent: "--t3-accent",
    accentFg: "--t3-accent-fg",
    stateBg: "--t3-state-bg",
    stateFg: "--t3-state-fg"
  };

  window.NOR_TOKENS_DEFAULT = {
    global: {
      bg: "#FFFFFF",
      band: "#F0F5F0",
      card: "#FFFFFF",
      cardAlt: "#F0EFEA",
      cardDark: "#101E18",
      cardDarkFg: "#FCFBFA",
      border: "#DCDAD3",
      text: "#1F3D30",
      muted: "#6E6E6A",
      accent: "#2C5A46",
      accentFg: "#FFFFFF",
      stateBg: "#FAF9F6",
      stateFg: "#121211"
    },
    sections: {
      inicio: {},
      trabajo: {},
      servicios: {},
      info: {
        bg: "#101E18",
        band: "#1A1A18",
        card: "#1A1A18",
        cardAlt: "#222220",
        cardDark: "#0B0B0A",
        cardDarkFg: "#F5EBCC",
        border: "#2E2E2B",
        text: "#F96401",
        muted: "#E26A1B",
        accent: "#FAF9F6",
        accentFg: "#121211",
        stateBg: "#FAF9F6",
        stateFg: "#121211"
      }
    },
    photo: {
      mode: "color",
      contrast: 1.03
    },
    typo: {
      bodySize: 16,
      radius: 0
    },
    audio: {
      volume: 0.85
    },
    motion: {
      speed: 1.05,
      dockZoom: 1.12
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildVarsCss(map) {
    const out = [];
    Object.keys(ROLE_TO_CSS).forEach(function (key) {
      if (map && typeof map[key] === "string" && map[key].trim()) {
        out.push("  " + ROLE_TO_CSS[key] + ": " + map[key].trim() + ";");
      }
    });
    return out.join("\n");
  }

  let styleEl = null;
  let headObserver = null;

  function ensureLastInHead() {
    if (!document.head) return;
    if (!styleEl) {
      styleEl = document.getElementById("nor-t3-live");
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "nor-t3-live";
      }
    }
    if (document.head.lastElementChild !== styleEl) {
      document.head.appendChild(styleEl);
    }
  }

  function initObserver() {
    if (headObserver || !document.head || typeof MutationObserver === "undefined") return;
    headObserver = new MutationObserver(function () {
      if (styleEl && document.head.lastElementChild !== styleEl) {
        document.head.appendChild(styleEl);
      }
    });
    headObserver.observe(document.head, { childList: true });
  }

  window.NOR_TOKENS = deepClone(window.NOR_TOKENS_DEFAULT);

  window.NOR_applyTokens = function (tokensObj) {
    const base = deepClone(window.NOR_TOKENS_DEFAULT);
    const t = tokensObj && typeof tokensObj === "object" ? tokensObj : base;
    const globalRoles = Object.assign({}, base.global, t.global || {});
    const sections = t.sections && typeof t.sections === "object" ? t.sections : base.sections;
    const photo = Object.assign({}, base.photo, t.photo || {});
    const typo = Object.assign({}, base.typo, t.typo || {});
    const audio = Object.assign({}, base.audio, t.audio || {});
    const motion = Object.assign({}, base.motion, t.motion || {});

    window.NOR_TOKENS = {
      global: globalRoles,
      sections: deepClone(sections),
      photo: photo,
      typo: typo,
      audio: audio,
      motion: motion
    };

    const bodySize = Math.max(13, Math.min(18, Number(typo.bodySize) || 15));
    const radius = Math.max(0, Math.min(16, Number(typo.radius) || 0));
    const contrast = Math.max(0.95, Math.min(1.28, Number(photo.contrast) || 1.06));
    const speed = Math.max(0.6, Math.min(1.6, Number(motion.speed) || 1.0));
    const dockZoom = Math.max(1.04, Math.min(1.25, Number(motion.dockZoom) || 1.10));

    const lines = [];
    lines.push(":root {");
    lines.push(buildVarsCss(globalRoles));
    lines.push("  --t3-body-size: " + bodySize + "px;");
    lines.push("  --t3-radius: " + radius + "px;");
    lines.push("  --t3-photo-contrast: " + contrast + ";");
    lines.push("  --motion-scale: " + (1 / speed).toFixed(3) + ";");
    lines.push("  --dock-zoom: " + dockZoom.toFixed(2) + ";");
    lines.push("}");

    Object.keys(sections).forEach(function (secId) {
      const ov = sections[secId];
      if (!ov || typeof ov !== "object" || Object.keys(ov).length === 0) return;
      lines.push("body[data-section=\"" + secId + "\"] {");
      lines.push(buildVarsCss(ov));
      lines.push("}");
    });

    lines.push("body[data-photo-mode=\"bw\"] img.nor-photo { filter: grayscale(100%) contrast(var(--t3-photo-contrast)); }");
    lines.push("body[data-photo-mode=\"hover-color\"] img.nor-photo { filter: grayscale(100%) contrast(var(--t3-photo-contrast)); }");
    lines.push("body[data-photo-mode=\"hover-color\"] .dock-item.is-focus img.nor-photo, body[data-photo-mode=\"hover-color\"] .work-card:hover img.nor-photo { filter: grayscale(0%) contrast(1.02); }");
    lines.push("body[data-photo-mode=\"color\"] img.nor-photo { filter: grayscale(0%) contrast(var(--t3-photo-contrast)); }");

    ensureLastInHead();
    if (styleEl) styleEl.textContent = lines.join("\n");
    initObserver();

    if (document.body) {
      document.body.dataset.photoMode = photo.mode || "hover-color";
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        document.body.dataset.photoMode = photo.mode || "hover-color";
      }, { once: true });
    }

    if (window.MotionEngine) {
      window.MotionEngine.setSpeed(speed);
      window.MotionEngine.setDockZoom(dockZoom);
    }
    if (window.AudioEngine && typeof window.AudioEngine.setVolume === "function") {
      window.AudioEngine.setVolume(audio.volume);
    }
  };

  if (document.head) {
    window.NOR_applyTokens(window.NOR_TOKENS);
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      window.NOR_applyTokens(window.NOR_TOKENS);
    }, { once: true });
  }
})();
