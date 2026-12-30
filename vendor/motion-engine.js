/* ==========================================================================
   motion-engine.js — Motor offline de inercia, dock suave y cursor CUR-2
   v3.0: mira de escuadras de corte arquitectonicas (sin mix-blend-mode),
   seguimiento agil lerp 0.38, desactivado en movil/touch y ?studio=1.
   ========================================================================== */
(function () {
  "use strict";

  const reducedQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  const state = {
    speed: 1.05,
    dockZoom: 1.10,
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
    const lerp = Math.min(0.30, 0.14 * state.speed);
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
    if (e.target && e.target.closest(".cal-panel, .modal-box, .visor-body, textarea")) return;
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

  function initOpticalLensCursor() {
    if (state.reduced) return;
    if (window.innerWidth <= 768) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("studio") === "1") return;

    let cursor = document.getElementById("cur-crop");
    if (!cursor) {
      cursor = document.createElement("div");
      cursor.id = "cur-crop";
      cursor.className = "cur-crop";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML =
        "<span class='cur-dot'></span>" +
        "<span class='cur-corner cur-tl'></span>" +
        "<span class='cur-corner cur-tr'></span>" +
        "<span class='cur-corner cur-bl'></span>" +
        "<span class='cur-corner cur-br'></span>" +
        "<span class='cur-label'></span>";
      document.body.appendChild(cursor);
    }
    const labelEl = cursor.querySelector(".cur-label");

    document.body.classList.add("has-cur-crop");

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let curRaf = null;

    function tick() {
      curX += (targetX - curX) * 0.38;
      curY += (targetY - curY) * 0.38;
      cursor.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0)";
      if (Math.abs(targetX - curX) > 0.25 || Math.abs(targetY - curY) > 0.25) {
        curRaf = window.requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        cursor.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0)";
        curRaf = null;
      }
    }

    function updateStateFromTarget(el) {
      if (!el || !el.closest) {
        cursor.classList.remove("is-active");
        labelEl.textContent = "";
        return;
      }
      const labeled = el.closest("[data-lens-label]");
      if (labeled) {
        cursor.classList.add("is-active");
        labelEl.textContent = labeled.getAttribute("data-lens-label") || "";
        return;
      }
      const interactive = el.closest("a, button");
      if (interactive) {
        cursor.classList.add("is-active");
        labelEl.textContent = "";
      } else {
        cursor.classList.remove("is-active");
        labelEl.textContent = "";
      }
    }

    document.addEventListener("mousemove", function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
        cursor.classList.add("is-visible");
      }
      updateStateFromTarget(e.target);
      if (!curRaf) curRaf = window.requestAnimationFrame(tick);
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      visible = false;
      cursor.classList.remove("is-visible", "is-active");
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth <= 768) {
        document.body.classList.remove("has-cur-crop");
        cursor.classList.remove("is-visible");
      }
    }, { passive: true });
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
      if (!isNaN(n)) state.dockZoom = Math.max(1.04, Math.min(1.25, n));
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
          const zoom = Math.max(1.06, Math.min(1.12, state.dockZoom));
          items.forEach(function (other, j) {
            other.classList.remove("is-focus", "is-near", "is-dim");
            if (j === idx) {
              other.classList.add("is-focus");
              other.style.transform = "translateY(-5px) scale(" + zoom.toFixed(2) + ")";
              other.style.zIndex = "8";
            } else {
              other.classList.add("is-dim");
              other.style.transform = "";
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
    initOpticalLensCursor: initOpticalLensCursor,
    applySpeedVar: applySpeedVar
  };

  applySpeedVar();
  if (state.reduced) document.documentElement.classList.add("reduced-motion");
})();
