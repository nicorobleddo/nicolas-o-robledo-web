/* Generado por Studio Web v2.0 — Nicolás O. Robledo */
(function () {
  "use strict";
  const ROLE_TO_CSS = { bg: "--t3-bg", band: "--t3-band", card: "--t3-card", cardAlt: "--t3-card-alt", cardDark: "--t3-card-dark", cardDarkFg: "--t3-card-dark-fg", border: "--t3-border", heading: "--t3-heading", text: "--t3-text", muted: "--t3-muted", accent: "--t3-accent", accentFg: "--t3-accent-fg", signal: "--t3-signal", stateBg: "--t3-state-bg", stateFg: "--t3-state-fg" };
  window.NOR_TOKENS_DEFAULT = {
  "global": {
    "bg": "#FFFFFF",
    "band": "#F5F4F0",
    "card": "#FFFFFF",
    "cardAlt": "#F2F1EC",
    "cardDark": "#101E18",
    "cardDarkFg": "#FCFBFA",
    "border": "#DCDAD3",
    "heading": "#101E18",
    "text": "#1F3D30",
    "muted": "#5A635E",
    "accent": "#2C5A46",
    "accentFg": "#FFFFFF",
    "signal": "#F96401",
    "stateBg": "#FAF9F6",
    "stateFg": "#101E18"
  },
  "sections": {
    "inicio": {},
    "trabajo": {
      "bg": "#FAF9F6",
      "card": "#FFFFFF",
      "heading": "#101E18",
      "signal": "#F96401"
    },
    "servicios": {
      "bg": "#FAF9F6",
      "card": "#FFFFFF",
      "heading": "#101E18",
      "signal": "#F96401"
    },
    "info": {
      "bg": "#101E18",
      "band": "#172922",
      "card": "#172922",
      "cardAlt": "#1E332B",
      "cardDark": "#0B1511",
      "cardDarkFg": "#FCFBFA",
      "border": "#2A3E35",
      "heading": "#F96401",
      "text": "#F96401",
      "muted": "#E27D3B",
      "accent": "#FCFBFA",
      "accentFg": "#101E18",
      "signal": "#6EE7A8",
      "stateBg": "#FCFBFA",
      "stateFg": "#101E18"
    }
  },
  "photo": {
    "mode": "color",
    "contrast": 1.03
  },
  "typo": {
    "bodySize": 16,
    "radius": 0
  },
  "audio": {
    "volume": 1
  },
  "motion": {
    "speed": 1.05,
    "dockZoom": 1.14
  },
  "overrides": {
    "qp-label": {
      "mobile": {
        "textAlign": "left"
      }
    },
    "info-bio-main": {
      "mobile": {
        "fontSize": "17px",
        "color": "#F96401"
      }
    },
    "info-work-row": {
      "mobile": {
        "color": "#F96401"
      }
    },
    "info-services-link": {
      "mobile": {
        "color": "#F96401"
      }
    },
    "srv-headline": {
      "mobile": {
        "fontSize": "20px"
      }
    },
    "srv-sub": {
      "mobile": {
        "fontSize": "12px"
      }
    },
    "srv-card-desc-0": {
      "mobile": {
        "fontSize": "15px"
      }
    }
  }
};
  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function buildVarsCss(map) { const out = []; Object.keys(ROLE_TO_CSS).forEach(function (k) { if (map && typeof map[k] === "string" && map[k].trim()) out.push("  " + ROLE_TO_CSS[k] + ": " + map[k].trim() + ";"); }); return out.join("\n"); }
  let styleEl = null;
  let headObserver = null;
  function ensureLastInHead() { if (!document.head) return; if (!styleEl) { styleEl = document.getElementById("nor-t3-live"); if (!styleEl) { styleEl = document.createElement("style"); styleEl.id = "nor-t3-live"; } } if (document.head.lastElementChild !== styleEl) document.head.appendChild(styleEl); }
  function initObserver() { if (headObserver || !document.head || typeof MutationObserver === "undefined") return; headObserver = new MutationObserver(function () { if (styleEl && document.head.lastElementChild !== styleEl) document.head.appendChild(styleEl); }); headObserver.observe(document.head, { childList: true }); }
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
    const overrides = t.overrides && typeof t.overrides === "object" ? deepClone(t.overrides) : {};

    window.NOR_TOKENS = {
      global: globalRoles,
      sections: deepClone(sections),
      photo: photo,
      typo: typo,
      audio: audio,
      motion: motion,
      overrides: overrides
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

    function buildOverrideDecls(obj, includeOffset) {
      const d = [];
      if (!obj || typeof obj !== "object") return "";
      if (typeof obj.color === "string" && obj.color.trim()) d.push("  color: " + obj.color.trim() + " !important;");
      if (typeof obj.bg === "string" && obj.bg.trim()) d.push("  background-color: " + obj.bg.trim() + " !important;");
      if (typeof obj.borderColor === "string" && obj.borderColor.trim()) d.push("  border-color: " + obj.borderColor.trim() + " !important;");
      if (typeof obj.fontSize === "string" && obj.fontSize.trim()) d.push("  font-size: " + obj.fontSize.trim() + " !important;");
      if (obj.fontWeight !== undefined && obj.fontWeight !== null && String(obj.fontWeight).trim()) d.push("  font-weight: " + String(obj.fontWeight).trim() + " !important;");
      if (typeof obj.textAlign === "string" && obj.textAlign.trim()) d.push("  text-align: " + obj.textAlign.trim() + " !important;");
      if (typeof obj.marginTop === "string" && obj.marginTop.trim()) d.push("  margin-top: " + obj.marginTop.trim() + " !important;");
      if (typeof obj.marginBottom === "string" && obj.marginBottom.trim()) d.push("  margin-bottom: " + obj.marginBottom.trim() + " !important;");
      if (obj.order !== undefined && obj.order !== null && obj.order !== "") d.push("  order: " + Number(obj.order) + " !important;");
      if (typeof obj.maxHeight === "string" && obj.maxHeight.trim()) d.push("  max-height: " + obj.maxHeight.trim() + " !important;");
      if (includeOffset && (obj.offsetX !== undefined || obj.offsetY !== undefined)) {
        const ox = Number(obj.offsetX) || 0;
        const oy = Number(obj.offsetY) || 0;
        if (ox !== 0 || oy !== 0) d.push("  transform: translate3d(" + ox + "px, " + oy + "px, 0) !important;");
      }
      return d.join("\n");
    }
    Object.keys(overrides).forEach(function (id) {
      if (!/^[a-zA-Z0-9_-]+$/.test(id)) return;
      const ov = overrides[id];
      if (!ov || typeof ov !== "object") return;
      const legacyCss = buildOverrideDecls(ov, false);
      if (legacyCss) {
        lines.push("[data-design-id=\"" + id + "\"] {\n" + legacyCss + "\n}");
      }
      if (ov.both && typeof ov.both === "object") {
        const bothCss = buildOverrideDecls(ov.both, true);
        if (bothCss) {
          lines.push("[data-design-id=\"" + id + "\"] {\n" + bothCss + "\n}");
        }
      }
      if (ov.desktop && typeof ov.desktop === "object") {
        const deskCss = buildOverrideDecls(ov.desktop, true);
        if (deskCss) {
          lines.push("@media (min-width: 641px) {\n  [data-design-id=\"" + id + "\"] {\n" + deskCss + "\n  }\n}");
        }
      }
      if (ov.offsetX !== undefined || ov.offsetY !== undefined) {
        const ox = Number(ov.offsetX) || 0;
        const oy = Number(ov.offsetY) || 0;
        if (ox !== 0 || oy !== 0) {
          lines.push("@media (min-width: 641px) {\n  [data-design-id=\"" + id + "\"] {\n    transform: translate3d(" + ox + "px, " + oy + "px, 0) !important;\n  }\n}");
        }
      }
      if (ov.mobile && typeof ov.mobile === "object") {
        const mobCss = buildOverrideDecls(ov.mobile, true);
        if (mobCss) {
          lines.push("@media (max-width: 640px) {\n  [data-design-id=\"" + id + "\"] {\n" + mobCss + "\n  }\n}");
        }
      }
    });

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
  if (document.head) { window.NOR_applyTokens(window.NOR_TOKENS); } else { document.addEventListener("DOMContentLoaded", function () { window.NOR_applyTokens(window.NOR_TOKENS); }, { once: true }); }
})();
