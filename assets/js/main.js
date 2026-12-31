/*
 * Portfolio renderer — reads inline JSON (or an optional data/portfolio.json
 * if served) and populates the DOM via lightweight data attributes.
 *
 * Supported attributes:
 *   data-bind="path.to.value"        -> sets textContent (use "." for the current item itself)
 *   data-bind-html="path"            -> sets innerHTML (used for inline SVG from content.js)
 *   data-bind-attr="attr:path"       -> sets an attribute from the data (comma-separate for multiple)
 *   data-bind-css-var="--name:path"  -> sets a CSS custom property from the data
 *   data-bind-mailto="true"          -> prefixes href with mailto:
 *   data-if="path"                   -> removes the element entirely if the value is falsy / empty array
 *   data-list="path"                 -> repeats a <template id="..."> for each item
 *   data-template="template-id"      -> template to clone for each list item
 */
(function () {
  "use strict";

  const GLOBAL_NAME = "PORTFOLIO";       // set by content.js
  const INLINE_ID = "portfolio-data";    // legacy inline JSON block (optional)
  const FALLBACK_URL = "data/portfolio.json"; // legacy JSON file (optional)

  // --- utils ---------------------------------------------------------------
  function getPath(obj, path) {
    if (path === "." || path == null) return obj;
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function setText(el, value) {
    el.textContent = value == null ? "" : String(value);
  }

  function applyAttrs(el, scope) {
    const spec = el.getAttribute("data-bind-attr");
    if (!spec) return;
    spec.split(",").forEach(function (pair) {
      const [attr, path] = pair.split(":").map(function (s) { return s.trim(); });
      if (!attr || !path) return;
      let value = getPath(scope, path);
      if (value == null) return;
      if (attr === "href" && el.getAttribute("data-bind-mailto") === "true") {
        value = "mailto:" + value;
      }
      el.setAttribute(attr, value);
    });
  }

  function applyCssVars(el, scope) {
    const spec = el.getAttribute("data-bind-css-var");
    if (!spec) return;
    spec.split(",").forEach(function (pair) {
      const [name, path] = pair.split(":").map(function (s) { return s.trim(); });
      if (!name || !path) return;
      const v = getPath(scope, path);
      if (v == null) return;
      el.style.setProperty(name, String(v));
    });
  }

  function renderNode(node, scope) {
    // data-if removes the element entirely when its value is falsy or an empty array.
    // Lets individual project cards opt out of sections (e.g. no terminal block).
    if (node.hasAttribute && node.hasAttribute("data-if")) {
      const val = getPath(scope, node.getAttribute("data-if"));
      const isEmpty = val == null || val === false || val === "" ||
                      (Array.isArray(val) && val.length === 0);
      if (isEmpty) { node.remove(); return; }
    }
    if (node.hasAttribute && node.hasAttribute("data-bind") && !node.hasAttribute("data-list")) {
      setText(node, getPath(scope, node.getAttribute("data-bind")));
    }
    // data-bind-html injects pre-authored markup (used for inline SVG diagrams in content.js).
    if (node.hasAttribute && node.hasAttribute("data-bind-html")) {
      const htmlVal = getPath(scope, node.getAttribute("data-bind-html"));
      if (htmlVal != null) node.innerHTML = String(htmlVal);
    }
    if (node.hasAttribute && node.hasAttribute("data-bind-attr")) {
      applyAttrs(node, scope);
    }
    if (node.hasAttribute && node.hasAttribute("data-bind-css-var")) {
      applyCssVars(node, scope);
    }

    if (node.hasAttribute && node.hasAttribute("data-list")) {
      const listPath = node.getAttribute("data-list");
      const tplId = node.getAttribute("data-template");
      const items = getPath(scope, listPath);
      node.innerHTML = "";
      if (!Array.isArray(items) || !tplId) return;
      const tpl = document.getElementById(tplId);
      if (!tpl) return;
      items.forEach(function (item) {
        const frag = tpl.content.cloneNode(true);
        Array.from(frag.children).forEach(function (child) {
          walk(child, item);
          node.appendChild(child);
        });
      });
      return;
    }

    Array.from(node.children || []).forEach(function (child) { walk(child, scope); });
  }

  function walk(node, scope) {
    if (node.nodeType !== 1) return;
    renderNode(node, scope);
  }

  // --- theme ---------------------------------------------------------------
  // localStorage can throw SecurityError on file:// in some environments.
  function safeGetItem(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function safeSetItem(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* ignore */ } }

  function initTheme() {
    // Default to a modern dark theme. User can always toggle to light — the
    // choice is remembered via localStorage (safe-guarded for file://).
    const saved = safeGetItem("theme");
    const theme = saved || "dark";
    document.documentElement.setAttribute("data-theme", theme);

    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    const setIcon = function (t) { btn.textContent = t === "dark" ? "☀️" : "🌙"; };
    setIcon(theme);
    btn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      safeSetItem("theme", next);
      setIcon(next);
    });
  }

  // --- data loading --------------------------------------------------------
  async function loadData() {
    // 1) Preferred: window.PORTFOLIO from content.js (plain JS object).
    if (window[GLOBAL_NAME] && typeof window[GLOBAL_NAME] === "object") {
      return window[GLOBAL_NAME];
    }

    // 2) Fallback: inline <script type="application/json"> block (if present).
    const inline = document.getElementById(INLINE_ID);
    if (inline && inline.textContent.trim()) {
      try { return JSON.parse(inline.textContent); }
      catch (err) { console.error("Inline portfolio data is not valid JSON:", err); throw err; }
    }

    // 3) Fallback: fetch data/portfolio.json (requires a web server).
    const res = await fetch(FALLBACK_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status + " loading " + FALLBACK_URL);
    return res.json();
  }

  // --- boot ----------------------------------------------------------------
  async function boot() {
    initTheme();
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    let data;
    try {
      data = await loadData();
    } catch (err) {
      console.error("Failed to load portfolio data:", err);
      const main = document.getElementById("main");
      if (main) {
        main.insertAdjacentHTML(
          "afterbegin",
          '<p style="padding:1rem;color:#b91c1c">Could not load portfolio data. Check <code>content.js</code> for a syntax error (missing comma, unmatched quote, etc.) and reload.</p>'
        );
      }
      return;
    }

    if (data.site && data.site.title) document.title = data.site.title;
    if (data.site && data.site.favicon) {
      const link = document.querySelector('link[rel="icon"]');
      if (link) link.setAttribute("href", data.site.favicon);
    }

    walk(document.body, data);
    initCarousels();
  }

  // --- carousels -----------------------------------------------------------
  // Any element with [data-carousel] becomes an auto-rotating slider with a
  // seamless infinite loop. Expects:
  //   .carousel-track   — flex row of slides
  //   .carousel-dots    — (optional) container for pagination dots
  //   .carousel-arrow.prev/.next — (optional) manual controls
  //
  // Infinite loop is achieved by cloning the first + last real slides and
  // silently snapping back to the matching real slide after each transition
  // crosses a clone. Focus-within pauses it (so screen-reader users can read)
  // and visibilitychange pauses it when the tab is hidden; mouse hover does
  // NOT pause it — the motion keeps looping.
  function initCarousels() {
    const carousels = document.querySelectorAll("[data-carousel]");
    carousels.forEach(function (root) {
      const track = root.querySelector(".carousel-track");
      if (!track) return;
      const realSlides = Array.from(track.children);
      const realLen = realSlides.length;
      if (realLen === 0) return;

      const dotsWrap = root.querySelector(".carousel-dots");
      const prevBtn = root.querySelector(".carousel-arrow.prev");
      const nextBtn = root.querySelector(".carousel-arrow.next");
      const intervalMs = parseInt(root.getAttribute("data-interval"), 10) || 4500;

      let pos = 0;          // visual index within the (possibly cloned) track
      let logical = 0;      // 0..realLen-1 — the real slide currently on screen
      let timer = null;
      let animating = false;

      // Clone both edges so going past either end is seamless.
      // Track layout becomes: [cloneOfLast] [real 0..N-1] [cloneOfFirst]
      // Starting pos = 1 means the first real slide is on screen.
      if (realLen > 1) {
        const headClone = realSlides[realLen - 1].cloneNode(true);
        const tailClone = realSlides[0].cloneNode(true);
        headClone.setAttribute("aria-hidden", "true");
        headClone.setAttribute("data-clone", "head");
        tailClone.setAttribute("aria-hidden", "true");
        tailClone.setAttribute("data-clone", "tail");
        track.insertBefore(headClone, track.firstChild);
        track.appendChild(tailClone);
        pos = 1;
      }

      function setTransform(p, animate) {
        if (!animate) {
          track.style.transition = "none";
          track.style.transform = "translateX(" + (-p * 100) + "%)";
          // force reflow so the no-transition style is committed before re-enable
          void track.offsetWidth;
          track.style.transition = "";
        } else {
          track.style.transition = "";
          track.style.transform = "translateX(" + (-p * 100) + "%)";
        }
      }

      function updateUi() {
        realSlides.forEach(function (s, si) {
          s.setAttribute("aria-hidden", si === logical ? "false" : "true");
        });
        if (dotsWrap) {
          Array.from(dotsWrap.children).forEach(function (d, di) {
            const active = di === logical;
            d.classList.toggle("active", active);
            d.setAttribute("aria-selected", active ? "true" : "false");
          });
        }
      }

      function slide(direction) {
        if (realLen <= 1 || animating) return;
        animating = true;
        pos += direction;
        logical = ((logical + direction) % realLen + realLen) % realLen;
        setTransform(pos, true);
        updateUi();
      }
      function next() { slide(1); }
      function prev() { slide(-1); }

      function jumpTo(targetLogical) {
        if (realLen <= 1) return;
        logical = ((targetLogical % realLen) + realLen) % realLen;
        pos = logical + 1;
        setTransform(pos, false);
        updateUi();
      }

      // After each animation, if we landed on a clone, snap silently to its
      // real counterpart so the next move continues smoothly in the same direction.
      track.addEventListener("transitionend", function () {
        animating = false;
        if (pos === realLen + 1) { pos = 1;        setTransform(pos, false); }
        else if (pos === 0)      { pos = realLen;  setTransform(pos, false); }
      });

      // Build dots (one per real slide)
      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        realSlides.forEach(function (_, i) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "carousel-dot";
          b.setAttribute("role", "tab");
          b.setAttribute("aria-label", "Go to slide " + (i + 1));
          b.addEventListener("click", function () { jumpTo(i); restart(); });
          dotsWrap.appendChild(b);
        });
      }

      function start() { if (realLen > 1 && !timer) timer = setInterval(next, intervalMs); }
      function stop()  { if (timer) { clearInterval(timer); timer = null; } }
      function restart() { stop(); start(); }

      if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
      if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });
      // Keyboard focus pauses (so a sighted keyboard user can read), tab-hidden pauses.
      root.addEventListener("focusin", stop);
      root.addEventListener("focusout", start);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) stop(); else start();
      });

      if (realLen > 1) setTransform(pos, false);
      updateUi();
      start();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
