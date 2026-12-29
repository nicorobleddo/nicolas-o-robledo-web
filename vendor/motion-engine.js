/* ==========================================================================
   motion-engine.js — Motor offline de inercia, dock interactivo y calibración
   Sin CDNs ni dependencias externas. Respeta prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";

  const reducedQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  const state = {
    speed: 1.0,
    dockZoom: 1.38,
    paused: false,
    reduced: !!reducedQuery.matches
  };

  let scrollTargetY = 0;
  let scrollCurrentY = 0;
  let rafId = null;
  let wheelActive = false;

  function applySpeedVar() {
    const safeSpeed = Math.max(0.5, Math.min(2.0, state.speed));
    document.documentElement.style.setProperty("--motion-scale", String(1 / safeSpeed));
    document.documentElement.style.setProperty("--dock-zoom", String(state.dockZoom));
  }

  function stepSmoothScroll() {
    if (state.paused || state.reduced || !wheelActive) {
      rafId = null;
      return;
    }
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    scrollTargetY = Math.max(0, Math.min(maxScroll, scrollTargetY));
    const lerp = Math.min(0.28, 0.12 * state.speed);
    const diff = scrollTargetY - scrollCurrentY;
    if (Math.abs(diff) < 0.6) {
      scrollCurrentY = scrollTargetY;
      window.scrollTo(0, scrollCurrentY);
      wheelActive = false;
      rafId = null;
      return;
    }
    scrollCurrentY += diff * lerp;
    window.scrollTo(0, scrollCurrentY);
    rafId = window.requestAnimationFrame(stepSmoothScroll);
  }

  function onWheel(e) {
    if (state.paused || state.reduced) return;
    const activeView = document.querySelector(".view-trabajo.is-active, .view-servicios.is-active");
    if (!activeView) return;
    if (e.ctrlKey || e.metaKey) return;
    if (e.target && e.target.closest(".cal-panel, .modal-box, .visor-body")) return;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (maxScroll <= 4) return;
    e.preventDefault();
    if (!wheelActive) {
      scrollCurrentY = window.scrollY;
      scrollTargetY = window.scrollY;
      wheelActive = true;
    }
    scrollTargetY += e.deltaY;
    if (!rafId) rafId = window.requestAnimationFrame(stepSmoothScroll);
  }

  window.addEventListener("wheel", onWheel, { passive: false });
  if (reducedQuery.addEventListener) {
    reducedQuery.addEventListener("change", function (ev) {
      state.reduced = !!ev.matches;
      document.documentElement.classList.toggle("reduced-motion", state.reduced);
    });
  }

  window.MotionEngine = {
    isReduced: function () { return state.reduced; },
    setPaused: function (val) {
      state.paused = !!val;
      if (state.paused) {
        wheelActive = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    },
    setSpeed: function (val) {
      const n = parseFloat(val);
      if (!isNaN(n)) state.speed = Math.max(0.6, Math.min(1.6, n));
      applySpeedVar();
    },
    setDockZoom: function (val) {
      const n = parseFloat(val);
      if (!isNaN(n)) state.dockZoom = Math.max(1.15, Math.min(1.55, n));
      applySpeedVar();
    },
    getState: function () {
      return {
        speed: state.speed,
        dockZoom: state.dockZoom,
        reduced: state.reduced,
        paused: state.paused
      };
    },
    syncScrollTop: function () {
      scrollCurrentY = 0;
      scrollTargetY = 0;
      wheelActive = false;
      window.scrollTo(0, 0);
    },
    initDockPhysics: function (dockEl, onHoverCallback) {
      if (!dockEl) return;
      const items = Array.from(dockEl.querySelectorAll(".dock-item"));
      items.forEach(function (item, idx) {
        item.addEventListener("mouseenter", function () {
          if (state.reduced || window.innerWidth <= 640) {
            dockEl.classList.remove("has-hover");
            return;
          }
          dockEl.classList.add("has-hover");
          items.forEach(function (other, j) {
            const dist = Math.abs(j - idx);
            other.classList.remove("is-focus", "is-near", "is-dim");
            if (dist === 0) {
              other.classList.add("is-focus");
              other.style.transform = "translateY(-10px) scale(" + state.dockZoom + ")";
              other.style.zIndex = "12";
            } else if (dist === 1) {
              other.classList.add("is-near");
              const push = j < idx ? -10 : 10;
              other.style.transform = "translateX(" + push + "px) scale(1.04)";
              other.style.zIndex = "6";
            } else {
              other.classList.add("is-dim");
              const pushFar = j < idx ? -14 : 14;
              other.style.transform = "translateX(" + pushFar + "px) scale(0.97)";
              other.style.zIndex = "1";
            }
          });
          if (typeof onHoverCallback === "function") onHoverCallback(item, idx, true);
        });
        item.addEventListener("mouseleave", function () {
          if (state.reduced || window.innerWidth <= 640) {
            dockEl.classList.remove("has-hover");
            return;
          }
          if (typeof onHoverCallback === "function") onHoverCallback(item, idx, false);
        });
      });

      dockEl.addEventListener("mouseleave", function () {
        dockEl.classList.remove("has-hover");
        items.forEach(function (other) {
          other.classList.remove("is-focus", "is-near", "is-dim");
          other.style.transform = "";
          other.style.zIndex = "";
        });
      });
    },
    applySpeedVar: applySpeedVar
  };

  applySpeedVar();
  if (state.reduced) document.documentElement.classList.add("reduced-motion");
})();
