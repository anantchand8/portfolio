/* NYUD case study: pinned hero product swap, pinned story visual that flips per scene. */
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

  /* ---------- Hero: bottle, then purple, cherry and green boxes ---------- */
  var hero = document.querySelector("[data-hero]");
  var items = hero ? Array.prototype.slice.call(hero.querySelectorAll(".ny-product__item")) : [];
  var heroStep = 0, inHero = true, curVis = 0;
  function onScroll() {
    if (!hero || phone.matches) return;
    var r = hero.getBoundingClientRect();
    var span = hero.offsetHeight - window.innerHeight;
    var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    var step = p >= 0.5 ? 1 : 0;
    hero.classList.toggle("is-box", step === 1);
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

  /* One scroll moves one step: bottle, then the box, then the story comes straight up */
  if (hero && !calm && !phone.matches) {
    var busy = false, touchY = null;
    var stopCache = null;
    window.addEventListener("resize", function () { stopCache = null; });
    window.addEventListener("ny:layout", function () { stopCache = null; });
    function stops() {
      if (stopCache) return stopCache;
      var top = hero.offsetTop - (header ? header.offsetHeight : 0);
      var span = hero.offsetHeight - (window.innerHeight - (header ? header.offsetHeight : 0));
      var story = document.querySelector("[data-story]");
      var end = story ? story.offsetTop - (header ? header.offsetHeight : 0) : top + hero.offsetHeight;
      stopCache = [Math.max(0, top), Math.max(0, top + span), Math.max(0, end)];
      return stopCache;
    }
    function glide(to) {
      busy = true;
      var from = window.scrollY, d = to - from, t0 = null, ms = 720;
      function f(ts) {
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        window.scrollTo(0, from + d * e);
        if (k < 1) requestAnimationFrame(f); else setTimeout(function () { busy = false; }, 120);
      }
      requestAnimationFrame(f);
    }
    function target(dir) {
      var s = stops(), y = window.scrollY;
      if (y > s[2] + 2) return null;               /* already past the hero: scroll normally */
      if (dir > 0) { for (var i = 0; i < s.length; i++) if (s[i] > y + 2) return s[i]; return null; }
      if (y <= s[0] + 2) return null;
      for (var j = s.length - 1; j >= 0; j--) if (s[j] < y - 2) return s[j];
      return null;
    }
    /* A trackpad sends a stream of wheel events per swipe, plus momentum after it.
       One swipe = one step: after a step, wait for the stream to go quiet before the next. */
    var lastWheel = 0, armed = true;
    function onWheel(e) {
      if (e.ctrlKey) return;
      var now = performance.now();
      var gap = now - lastWheel;
      lastWheel = now;
      if (!armed && !busy && gap > 220) armed = true;
      if (Math.abs(e.deltaY) < 1) return;
      var to = target(e.deltaY > 0 ? 1 : -1);
      if (to === null) {
        if (busy || !armed) e.preventDefault(); /* swallow momentum that belongs to the step */
        return;
      }
      e.preventDefault();
      if (busy || !armed) return;
      armed = false;
      glide(to);
    }
    window.addEventListener("touchstart", function (e) { touchY = e.touches[0].clientY; }, { passive: true });
    function onTouchMove(e) {
      if (touchY === null) return;
      var dy = touchY - e.touches[0].clientY;
      if (Math.abs(dy) < 8) return;
      var to = target(dy > 0 ? 1 : -1);
      if (to === null) return;
      e.preventDefault();
      if (!busy) { glide(to); touchY = null; }
    }
    /* Non-passive listeners make every scroll wait for script, so they only exist near the hero */
    var hooked = false;
    function hook() {
      var near = window.scrollY <= stops()[2] + 40;
      if (near && !hooked) { window.addEventListener("wheel", onWheel, { passive: false }); window.addEventListener("touchmove", onTouchMove, { passive: false }); hooked = true; }
      else if (!near && hooked) { window.removeEventListener("wheel", onWheel); window.removeEventListener("touchmove", onTouchMove); hooked = false; }
    }
    hook();
    window.addEventListener("scroll", hook, { passive: true });
    window.addEventListener("touchend", function () { touchY = null; }, { passive: true });
  }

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
