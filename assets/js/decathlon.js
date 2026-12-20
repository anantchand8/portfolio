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
