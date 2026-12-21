/* Progressive enhancement only. The site works fully with JS disabled. */
(function () {
  "use strict";

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mark the current page in the nav without hand-editing every file.
  var here = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "");
  document.querySelectorAll(".nav a").forEach(function (a) {
    var full = a.querySelector(".nav-l");
    a.setAttribute("data-text", (full || a).textContent.trim());   // reserves the bold width
    var there = new URL(a.getAttribute("href"), location.href).pathname
      .replace(/index\.html$/, "")
      .replace(/\/$/, "");
    if (there === here) a.setAttribute("aria-current", "page");
  });

  /* ---------------------------------------------------------
     Text size. One labelled button, three choices, remembered.
     --------------------------------------------------------- */
  var SIZES = ["Default", "Large", "Larger"];
  var root = document.documentElement;
  var saved = 0;
  try { saved = parseInt(localStorage.getItem("textSize"), 10) || 0; } catch (e) {}

  var header = document.querySelector(".site-header__inner");
  var tsBtn;

  function applySize(step) {
    saved = step;
    if (step > 0) root.setAttribute("data-text-size", String(step));
    else root.removeAttribute("data-text-size");
    try { localStorage.setItem("textSize", String(step)); } catch (e) {}
    if (!tsBtn) return;
    tsBtn.querySelector(".ts__state").textContent = SIZES[step];
    tsBtn.setAttribute("aria-label", "Text size: " + SIZES[step] + ". Tap for " + SIZES[(step + 1) % SIZES.length]);
  }

  if (header) {
    var wrap = document.createElement("div");
    wrap.className = "ts";
    wrap.innerHTML =
      '<button type="button" class="ts__btn">' +
        '<span class="ts__aa" aria-hidden="true"><small>A</small>A</span>' +
        '<span class="ts__label">Text size</span>' +
        '<span class="ts__state"></span>' +
      "</button>";
    header.appendChild(wrap);
    tsBtn = wrap.querySelector(".ts__btn");
    tsBtn.addEventListener("click", function () {
      applySize((saved + 1) % SIZES.length);   // Default → Large → Larger → Default
    });
  }
  applySize(saved);

  /* ---------------------------------------------------------
     The sky: a fixed star field behind every page.
     --------------------------------------------------------- */
  var sky = document.createElement("div");
  sky.className = "sky";
  sky.setAttribute("aria-hidden", "true");
  document.body.appendChild(sky);

  function scatter(target, count, minBase) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var s = document.createElement("span");
      s.className = "star";
      s.style.setProperty("--size", (Math.random() < 0.84 ? 1 : 2) + "px");
      s.style.setProperty("--base", (minBase + Math.random() * 0.45).toFixed(2));
      s.style.setProperty("--dur", (4 + Math.random() * 7).toFixed(1) + "s");
      s.style.setProperty("--delay", "-" + (Math.random() * 9).toFixed(1) + "s");
      s.style.left = (Math.random() * 100).toFixed(2) + "%";
      s.style.top = (Math.random() * 100).toFixed(2) + "%";
      frag.appendChild(s);
    }
    target.appendChild(frag);
  }
  scatter(sky, window.innerWidth < 640 ? 42 : 90, 0.2);
  var field = document.querySelector("[data-stars]");
  if (field) scatter(field, window.innerWidth < 640 ? 22 : 44, 0.25);

  /* ---------------------------------------------------------
     Shooting stars. A bright head with a tail that trails
     behind it along the line it travels - not a blob.
     --------------------------------------------------------- */
  function meteor(container, x, y, opts) {
    opts = opts || {};
    var m = document.createElement("span");
    m.className = "meteor";
    m.setAttribute("aria-hidden", "true");
    var angle = opts.angle != null ? opts.angle : 22 + Math.random() * 20;   // degrees, down and to the right
    m.style.left = x + "px";
    m.style.top = y + "px";
    m.style.setProperty("--a", angle + "deg");
    m.style.setProperty("--len", (opts.len || 90 + Math.random() * 70) + "px");
    m.style.setProperty("--dist", (opts.dist || 160 + Math.random() * 120) + "px");
    m.style.setProperty("--dur", (opts.dur || 750 + Math.random() * 400) + "ms");
    container.appendChild(m);
    m.addEventListener("animationend", function () { m.remove(); });
  }

  if (!calm) {
    // Now and then across the whole sky. Rare on purpose.
    (function scheduleFall() {
      var wait = 16000 + Math.random() * 26000;
      setTimeout(function () {
        if (!document.hidden) meteor(sky,
          window.innerWidth * (0.15 + Math.random() * 0.6),
          window.innerHeight * (0.05 + Math.random() * 0.35));
        scheduleFall();
      }, wait);
    })();

    // On the first fold only: click empty space and a star falls from that spot.
    var hero = document.querySelector(".hero");
    if (hero) {
      var last = 0;
      hero.addEventListener("pointerdown", function (e) {
        if (e.target.closest("a, button, h1, p, .orbit-chip")) return;
        var now = Date.now();
        if (now - last < 350) return;
        last = now;
        var box = hero.getBoundingClientRect();
        meteor(hero, e.clientX - box.left, e.clientY - box.top, { len: 70 + Math.random() * 40, dist: 120 + Math.random() * 60 });
      });
    }
  }

  /* ---------------------------------------------------------
     About: the character looks at your cursor.
     --------------------------------------------------------- */
  var face = document.querySelector("[data-face]");
  if (face) {
    var head = face.querySelector("[data-head]");
    var eyes = face.querySelectorAll("[data-pupil]");
    var lids = face.querySelectorAll("[data-lid]");
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    function look(px, py) {
      var r = face.getBoundingClientRect();
      var dx = px - (r.left + r.width / 2);
      var dy = py - (r.top + r.height * 0.42);
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var k = Math.min(1, d / 420);
      tx = (dx / d) * k;
      ty = (dy / d) * k;
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step() {
      raf = 0;
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      eyes.forEach(function (p) { p.setAttribute("transform", "translate(" + (cx * 5.5).toFixed(2) + " " + (cy * 4.5).toFixed(2) + ")"); });
      if (head && !calm) head.setAttribute("transform", "translate(" + (cx * 7).toFixed(2) + " " + (cy * 5).toFixed(2) + ") rotate(" + (cx * 4).toFixed(2) + " 150 170)");
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(step);
    }
    window.addEventListener("pointermove", function (e) { look(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("pointerdown", function (e) { look(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      var t = e.touches && e.touches[0];
      if (t) look(t.clientX, t.clientY);
    }, { passive: true });

    if (!calm) {
      (function blink() {
        setTimeout(function () {
          lids.forEach(function (l) { l.classList.add("is-blink"); });
          setTimeout(function () { lids.forEach(function (l) { l.classList.remove("is-blink"); }); }, 140);
          blink();
        }, 2600 + Math.random() * 3600);
      })();
    }
  }

  /* ---------------------------------------------------------
     Clicking a project's picture opens the project.
     --------------------------------------------------------- */
  document.querySelectorAll(".card, .mini").forEach(function (c) {
    var link = c.querySelector(".card__title a, h3 a");
    var vis = c.querySelector(".card__visual, .shot");
    if (!link || !vis) return;
    vis.classList.add("is-link");
    vis.setAttribute("title", "Open: " + link.textContent.trim());
    vis.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input, textarea")) return;
      window.location.href = link.href;
    });
  });

  /* ---------------------------------------------------------
     Slides and mockups pop in, and pop again when tapped.
     --------------------------------------------------------- */
  var pops = document.querySelectorAll(".slides li, .cs-section .shot, .gq-stage, .compare__col, .ad-stage, .dk-journey li");
  if (!calm && pops.length && "IntersectionObserver" in window) {
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-popped");
        pio.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    pops.forEach(function (el) {
      el.classList.add("popin");
      pio.observe(el);
      el.addEventListener("pointerdown", function () {
        el.classList.remove("is-pressed"); void el.offsetWidth; el.classList.add("is-pressed");
      });
    });
  }

  /* ---------------------------------------------------------
     Sparkler: hover (or tap) a big number and it fizzes.
     --------------------------------------------------------- */
  if (!calm) {
    var sparkColors = ["#FFD27A", "#FFF3C4", "#FF9068", "#7BE3A3", "#8FD0FF"];
    document.querySelectorAll(".stat-row li").forEach(function (card) {
      var big = card.querySelector(".stat-row__big") || card;
      var timer = null;
      function spark(n) {
        var cr = card.getBoundingClientRect(), br = big.getBoundingClientRect();
        for (var i = 0; i < n; i++) {
          var s = document.createElement("i");
          s.className = "spark" + (Math.random() < .45 ? " spark--line" : "");
          var x = br.left - cr.left + Math.random() * Math.min(br.width, 220);
          var y = br.top - cr.top + br.height * (.25 + Math.random() * .5);
          var a = Math.random() * Math.PI * 2, d = 24 + Math.random() * 46;
          s.style.left = x + "px"; s.style.top = y + "px";
          s.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "px");
          s.style.setProperty("--dy", (Math.sin(a) * d + 10).toFixed(1) + "px");
          s.style.setProperty("--r", (a * 57.3 + 90).toFixed(0) + "deg");
          s.style.setProperty("--c", sparkColors[(Math.random() * sparkColors.length) | 0]);
          card.appendChild(s);
          setTimeout(function (el) { el.remove(); }, 800, s);
        }
      }
      card.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        spark(10); clearInterval(timer); timer = setInterval(function () { spark(4); }, 70);
      });
      card.addEventListener("pointerleave", function () { clearInterval(timer); timer = null; });
      card.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") spark(28); });
    });
  }

  /* ---------------------------------------------------------
     Faster page changes: fetch a page as soon as the visitor
     shows intent (hover or touch), so the click feels instant.
     --------------------------------------------------------- */
  (function () {
    var done = {};
    var conn = navigator.connection;
    if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return;
    function warm(a) {
      var url = a.href.split("#")[0];
      if (done[url] || a.origin !== location.origin || url === location.href.split("#")[0]) return;
      if (!/\.html$|\/$/.test(a.pathname)) return;
      done[url] = 1;
      var l = document.createElement("link"); l.rel = "prefetch"; l.href = url; document.head.appendChild(l);
    }
    ["pointerenter", "touchstart", "focusin"].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var a = e.target && e.target.closest && e.target.closest("a[href]");
        if (a) warm(a);
      }, { capture: true, passive: true });
    });
  })();

  /* ---------------------------------------------------------
     Gentle reveal on scroll.
     --------------------------------------------------------- */
  var targets = document.querySelectorAll(".reveal");
  if (calm || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  targets.forEach(function (el) { io.observe(el); });
})();

/* ---------------------------------------------------------
   Home: card metrics count up once when they come into view,
   and roll again with a pop on hover. Plus the AI filter.
   --------------------------------------------------------- */
(function () {
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var metrics = document.querySelectorAll(".card__metric strong");
  function parse(el) {
    var t = el.getAttribute("data-final") || el.textContent.trim();
    el.setAttribute("data-final", t);
    var m = t.match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!m) return null;
    var dec = (m[2].split(".")[1] || "").length;
    return { pre: m[1], n: parseFloat(m[2].replace(/,/g, "")), dec: dec, suf: m[3], text: t };
  }
  function roll(el, ms) {
    var d = parse(el); if (!d) return;
    if (el._raf) cancelAnimationFrame(el._raf);
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? d.pre + (d.n * e).toFixed(d.dec) + d.suf : d.text;
      if (k < 1) el._raf = requestAnimationFrame(step); else el._raf = null;
    }
    el._raf = requestAnimationFrame(step);
  }
  if (!calm && metrics.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        roll(e.target, 750); io.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    metrics.forEach(function (el) {
      var d = parse(el); if (!d) return;
      io.observe(el);
      var card = el.closest(".card");
      card.addEventListener("pointerenter", function (ev) {
        if (ev.pointerType !== "mouse" || el._raf) return;
        roll(el, 450);
        el.classList.remove("is-popping"); void el.offsetWidth; el.classList.add("is-popping");
      });
    });
  }

  var btn = document.querySelector("[data-ai-filter]");
  var tl = document.querySelector(".timeline-work");
  if (btn && tl) {
    var count = document.querySelector("[data-work-count]");
    btn.addEventListener("click", function () {
      var on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      tl.classList.toggle("is-ai", on);
      var shown = 0;
      tl.querySelectorAll(".year-group").forEach(function (g) {
        var n = on ? g.querySelectorAll(".card[data-ai]").length : g.querySelectorAll(".card").length;
        g.classList.toggle("is-empty", n === 0); shown += n;
      });
      tl.querySelectorAll(".card").forEach(function (c) { c.classList.add("is-in"); });
      if (count) count.textContent = shown;
    });
  }
})();
