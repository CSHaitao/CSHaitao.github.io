/* Homepage interactions: scroll-reveal + hero role rotator */
(function () {
  "use strict";

  // ---- Scroll reveal -----------------------------------------------------
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    var reduce = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    els.forEach(function (el) { io.observe(el); });
  }

  // ---- Hero role rotator (typing effect) ---------------------------------
  function initRotator() {
    var el = document.getElementById("hero-rotator");
    if (!el) return;

    var phrases;
    try { phrases = JSON.parse(el.getAttribute("data-phrases")); }
    catch (e) { phrases = []; }
    if (!phrases || !phrases.length) return;

    var reduce = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = phrases[0]; return; }

    var i = 0, j = 0, deleting = false;

    function tick() {
      var word = phrases[i];
      el.textContent = word.substring(0, j);

      var delay = deleting ? 45 : 95;

      if (!deleting && j === word.length) {
        delay = 1500; deleting = true;
      } else if (deleting && j === 0) {
        deleting = false;
        i = (i + 1) % phrases.length;
        delay = 350;
      } else {
        j += deleting ? -1 : 1;
      }
      setTimeout(tick, delay);
    }
    tick();
  }

  // ---- Cursor-follow spotlight -------------------------------------------
  function initGlow() {
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;
    var glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    var raf = null, x = 0, y = 0;
    function paint() {
      glow.style.setProperty("--mx", x + "px");
      glow.style.setProperty("--my", y + "px");
      raf = null;
    }
    window.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    }, { passive: true });
  }

  function init() { initReveal(); initRotator(); initGlow(); }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
