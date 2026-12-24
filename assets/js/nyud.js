/* NYUD case study: floating hero bottle, pinned story visual that flips per scene (desktop). */
(function () {
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var phone = window.matchMedia("(max-width: 860px)");
  var header = document.querySelector(".site-header");
  var page = document.body;
  function setHdr() { if (header) page.style.setProperty("--hdr", header.offsetHeight + "px"); }
  setHdr(); window.addEventListener("resize", setHdr);
  if (header && "ResizeObserver" in window) new ResizeObserver(function () { setHdr(); window.dispatchEvent(new Event("ny:layout")); }).observe(header);

  var dots = document.querySelectorAll(".ny-dots li");
  var dotNow = -1;
  function dot(i) { if (i === dotNow) return; dotNow = i; dots.forEach(function (d, k) { d.classList.toggle("is-on", k === i); }); }

  /* Swap one item for another with a turn on the vertical axis, like turning a box in your hand */
  function swap(list, next, cur) {
    if (next === cur) return cur;
    list.forEach(function (el, k) {
      el.classList.remove("is-out");
      if (k === cur) { el.classList.remove("is-on"); el.classList.add("is-out"); }
      if (k === next) el.classList.add("is-on");
    });
    return next;
  }

  /* ---------- Hero: just the bottle; track it only for the progress dots ---------- */
  var hero = document.querySelector("[data-hero]");
  var inHero = true, curVis = 0;
  function onScroll() {
    if (!hero) return;
    inHero = hero.getBoundingClientRect().bottom > window.innerHeight * 0.5;
    dot(inHero ? 0 : curVis + 1);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  onScroll();

  /* Dots show only while the story is pinned, not over the links and footer below it */
  var pagerOn = false;
  function syncDots() {
    var any = document.querySelector(".ny-hero.is-live, .ny-story.is-live");
    var d = document.querySelector(".ny-dots"); if (d) d.classList.toggle("is-hidden", !any || pagerOn);
  }
  var pager = document.querySelector(".ny-page .pager");
  if (pager && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { pagerOn = es[0].isIntersecting; syncDots(); }).observe(pager);
  }

  /* Only the section on screen animates */
  if ("IntersectionObserver" in window) {
    var live = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("is-live", e.isIntersecting); });
      syncDots();
    });
    document.querySelectorAll(".ny-hero, .ny-story").forEach(function (el) { live.observe(el); });
  }

  /* Story pictures load just before they are needed, and never on phones (they are hidden there) */
  var deferred = false;
  function loadVisuals() {
    if (deferred) return; deferred = true;
    document.querySelectorAll(".ny-story__stage [data-srcset]").forEach(function (el) { el.srcset = el.getAttribute("data-srcset"); el.removeAttribute("data-srcset"); });
    document.querySelectorAll(".ny-story__stage [data-src]").forEach(function (el) { el.src = el.getAttribute("data-src"); el.removeAttribute("data-src"); });
  }
  if (!phone.matches) {
    var storyEl = document.querySelector("[data-story]");
    if (storyEl && "IntersectionObserver" in window) {
      var near = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { loadVisuals(); near.disconnect(); } }, { rootMargin: "0px 0px 120% 0px" });
      near.observe(storyEl);
    } else { loadVisuals(); }
    window.addEventListener("load", function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(loadVisuals); });
  }

  /* ---------- Story: the visual flips when a scene crosses the middle ---------- */
  var vis = Array.prototype.slice.call(document.querySelectorAll("[data-vis]"));
  var bots = Array.prototype.slice.call(document.querySelectorAll("[data-bot]"));
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  if (bots[0]) bots[0].classList.add("is-on");
  function activate(i) {
    curVis = swap(vis, i, curVis);
    scenes.forEach(function (sc, k) { sc.classList.toggle("is-active", k === i); });
    bots.forEach(function (b, k) { b.classList.toggle("is-on", k === i); });
    if (!inHero) dot(i + 1);
  }
  if ("IntersectionObserver" in window) {
    var mobile = window.matchMedia("(max-width: 860px)");
    var mid = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) activate(+e.target.getAttribute("data-scene"));
      });
    }, { rootMargin: mobile.matches ? "-62% 0px -30% 0px" : "-50% 0px -50% 0px" });
    var reveal = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); reveal.unobserve(e.target); } });
    }, { threshold: 0.2 });
    scenes.forEach(function (s) { mid.observe(s); reveal.observe(s); });
  } else {
    scenes.forEach(function (s) { s.classList.add("is-in"); });
  }
})();
