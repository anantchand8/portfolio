(function () {
  var stage = document.querySelector(".dk-stage");
  var steps = document.querySelectorAll(".dk-step");
  if (!stage || !steps.length) return;
  var count = stage.querySelector("[data-count]");
  var current = "1";
  function show(n) {
    if (n === current) return;
    current = n;
    stage.classList.remove("is-flip"); void stage.offsetWidth; stage.classList.add("is-flip");
    stage.setAttribute("data-scene", n);
    if (count) count.textContent = ("0" + n).slice(-2);
    steps.forEach(function (s) { s.classList.toggle("is-active", s.getAttribute("data-step") === n); });
  }
  steps[0].classList.add("is-active");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) show(e.target.getAttribute("data-step")); });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
  steps.forEach(function (s) { io.observe(s); });
})();
(function () {
  var tilt = document.querySelector(".dk-tilt"); if (!tilt) return;
  var stage = tilt.querySelector(".dk-stage");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  tilt.classList.add("is-idle");
  var t = null;
  function move(x, y) {
    var r = tilt.getBoundingClientRect();
    var dx = (x - (r.left + r.width / 2)) / r.width, dy = (y - (r.top + r.height / 2)) / r.height;
    tilt.classList.remove("is-idle");
    stage.style.transform = "rotateX(" + (-dy * 10).toFixed(2) + "deg) rotateY(" + (dx * 12).toFixed(2) + "deg)";
    clearTimeout(t); t = setTimeout(function () { stage.style.transform = ""; tilt.classList.add("is-idle"); }, 1600);
  }
  tilt.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") move(e.clientX, e.clientY); });
  tilt.addEventListener("pointerleave", function () { clearTimeout(t); stage.style.transform = ""; tilt.classList.add("is-idle"); });
})();
