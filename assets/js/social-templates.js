/* Case-study interactions. The page reads fine without them. */
(function () {
  "use strict";
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = "IntersectionObserver" in window;
  function seen(el, fn, t) {
    if (!io) return fn();
    var o = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { fn(); o.disconnect(); }
    }, { threshold: t || 0.3 });
    o.observe(el);
  }

  var flow = document.querySelector("[data-inview]");
  if (flow) seen(flow, function () { flow.classList.add("is-seen"); });

  document.querySelectorAll("[data-count]").forEach(function (el) {
    if (calm) return;
    var text = el.textContent, n = parseInt(text.replace(/\D/g, ""), 10);
    seen(el, function () {
      var t0 = null;
      requestAnimationFrame(function step(ts) {
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1100);
        el.textContent = text.replace(/\d+/, Math.round(n * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      });
    }, 0.6);
  });

  /* Format switcher: cycles by itself until someone picks one */
  var box = document.querySelector("[data-switch]");
  if (box) {
    var frame = box.querySelector(".sm-frame"), stage = box.querySelector(".sm-stage"),
        tabs = box.querySelectorAll("[data-fmt]"), slides = box.querySelectorAll(".sm-fmt"),
        note = box.querySelector("[data-note-out]"), now = 0, timer = null, taken = calm;
    box.classList.add("is-live");
    slides.forEach(function (s) { s.querySelector("img").loading = "eager"; });
    var show = function (i) {
      now = i;
      var t = tabs[i], w = +t.getAttribute("data-w"), h = +t.getAttribute("data-h");
      var k = Math.min((stage.clientWidth - 32) / w, (stage.clientHeight - 32) / h);
      frame.style.width = w * k + "px";
      frame.style.height = h * k + "px";
      tabs.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i ? "true" : "false"); });
      slides.forEach(function (s, n) { s.classList.toggle("is-on", n === i); });
      note.textContent = t.getAttribute("data-note");
    };
    var stop = function () { clearInterval(timer); timer = null; };
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { taken = true; stop(); show(i); });
    });
    window.addEventListener("resize", function () { show(now); });
    show(0);
    if (io) new IntersectionObserver(function (es) {
      stop();
      if (es[0].isIntersecting && !taken) timer = setInterval(function () { show((now + 1) % tabs.length); }, 2600);
    }, { threshold: 0.5 }).observe(stage);
  }

  if (calm || !window.matchMedia("(hover: hover)").matches) return;

  var hero = document.querySelector("[data-parallax]");
  if (hero) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--mx", 0); hero.style.setProperty("--my", 0);
    });
  }
  document.querySelectorAll("[data-tilt]").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + "deg");
    });
    el.addEventListener("pointerleave", function () {
      el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
    });
  });
  document.querySelectorAll("[data-spot]").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--x", e.clientX - r.left + "px");
      el.style.setProperty("--y", e.clientY - r.top + "px");
    });
  });
})();
