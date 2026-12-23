/* NYUD case study: pinned hero product swap, pinned story visual that flips per scene. */
(function () {
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  var page = document.body;
  function setHdr() { if (header) page.style.setProperty("--hdr", header.offsetHeight + "px"); }
  setHdr(); window.addEventListener("resize", setHdr);

  var dots = document.querySelectorAll(".ny-dots li");
  function dot(i) { dots.forEach(function (d, k) { d.classList.toggle("is-on", k === i); }); }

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

  /* ---------- Hero: bottle, then purple, cherry and green boxes ---------- */
  var hero = document.querySelector("[data-hero]");
  var items = hero ? Array.prototype.slice.call(hero.querySelectorAll(".ny-product__item")) : [];
  var heroStep = 0, inHero = true, curVis = 0;
  function onScroll() {
    if (!hero) return;
    var r = hero.getBoundingClientRect();
    var span = hero.offsetHeight - window.innerHeight;
    var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    var step = Math.min(items.length - 1, Math.floor(p * items.length * 0.999));
    heroStep = swap(items, step, heroStep);
    var nowIn = r.bottom > window.innerHeight * 0.5;
    inHero = nowIn;
    dot(inHero ? 0 : curVis + 1);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  onScroll();

  /* Subtle tilt toward the cursor on the hero product (mouse only) */
  var prod = hero && hero.querySelector("[data-product]");
  if (prod && !calm && window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      prod.style.transform = "translateX(-50%) rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
    });
    hero.addEventListener("pointerleave", function () { prod.style.transform = ""; });
  }

  /* ---------- Story: the visual flips when a scene crosses the middle ---------- */
  var vis = Array.prototype.slice.call(document.querySelectorAll("[data-vis]"));
  var bots = Array.prototype.slice.call(document.querySelectorAll("[data-bot]"));
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  if (bots[0]) bots[0].classList.add("is-on");
  function activate(i) {
    curVis = swap(vis, i, curVis);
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
