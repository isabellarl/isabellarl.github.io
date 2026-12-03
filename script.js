(function () {
  // Relógio de Campinas
  var clock = document.getElementById("clock");
  function tick() {
    try {
      clock.textContent = new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo"
      }).format(new Date());
    } catch (e) {}
  }
  tick();
  setInterval(tick, 30000);

  document.getElementById("year").textContent = new Date().getFullYear();

  // Lupa que inspeciona o hero
  var hero = document.getElementById("hero");
  var lens = document.getElementById("lens");
  var layer = document.getElementById("lensLayer");
  var title = hero.querySelector(".hero__title");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var x = 0, y = 0, tx = 0, ty = 0, usingMouse = false, t0 = performance.now();

  function radius() { return lens.offsetWidth / 2; }

  function place() {
    lens.style.transform = "translate(" + x + "px," + y + "px)";
    layer.style.clipPath = "circle(" + (radius() - 1) + "px at " + x + "px " + y + "px)";
  }

  function wander(now) {
    var hr = hero.getBoundingClientRect();
    var tr = title.getBoundingClientRect();
    var cx = tr.left - hr.left + tr.width / 2, cy = tr.top - hr.top + tr.height / 2;
    var s = (now - t0) / 1000;
    tx = cx + tr.width * 0.36 * Math.sin(s * 0.45);
    ty = cy + tr.height * 0.38 * Math.sin(s * 0.7 + 1);
  }

  function loop(now) {
    if (!usingMouse) wander(now);
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    place();
    requestAnimationFrame(loop);
  }

  if (reduce) {
    x = hero.clientWidth * 0.62; y = hero.clientHeight * 0.4; place();
  } else {
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = hero.getBoundingClientRect();
      usingMouse = true;
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", function () { usingMouse = false; t0 = performance.now() - 2000; });
    x = hero.clientWidth * 0.6; y = hero.clientHeight * 0.4;
    requestAnimationFrame(loop);
  }

  // Revelar ao rolar
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
