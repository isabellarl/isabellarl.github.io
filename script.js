(function () {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Tema claro e escuro (segue o dispositivo até a pessoa escolher)
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var meta = document.querySelector('meta[name="theme-color"]');
  var media = window.matchMedia("(prefers-color-scheme: light)");
  function salvo() { try { return localStorage.getItem("tema"); } catch (e) { return null; } }
  function aplicar(t) {
    root.setAttribute("data-theme", t);
    var outro = t === "claro" ? "escuro" : "claro";
    toggle.querySelector(".theme-toggle__text").textContent = "tema " + outro;
    toggle.setAttribute("aria-label", "Mudar para o tema " + outro);
    if (meta) meta.setAttribute("content", t === "claro" ? "#f6f2ec" : "#0b1a33");
  }
  aplicar(root.getAttribute("data-theme") || "escuro");
  toggle.addEventListener("click", function () {
    var t = root.getAttribute("data-theme") === "claro" ? "escuro" : "claro";
    try { localStorage.setItem("tema", t); } catch (e) {}
    aplicar(t);
  });
  var seguir = function (e) { if (!salvo()) aplicar(e.matches ? "claro" : "escuro"); };
  if (media.addEventListener) media.addEventListener("change", seguir); else media.addListener(seguir);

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

  // Mascote
  var mascot = document.getElementById("mascot");
  var bubble = document.getElementById("mascotBubble");
  var falas = [
    "Oi!",
    "Eu sou a Isa, QA.",
    "Achei um bug!",
    "Esse bug já voltou? Bora achar a causa raiz.",
    "Critério de aceite revisado.",
    "Rodando a regressão...",
    "Smoke passou. Pode subir.",
    "Me chama no LinkedIn!"
  ];
  var fala = 0, timer;
  function falar(texto) {
    bubble.textContent = texto;
    bubble.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { bubble.classList.remove("is-on"); }, 3200);
  }
  mascot.addEventListener("click", function () {
    fala = (fala + 1) % falas.length;
    falar(falas[fala]);
    mascot.classList.remove("is-jumping");
    void mascot.offsetWidth;
    mascot.classList.add("is-jumping");
  });
  mascot.addEventListener("animationend", function (e) {
    if (e.animationName === "mascot-jump") mascot.classList.remove("is-jumping");
  });
  setTimeout(function () {
    falar(falas[0]);
    mascot.classList.add("is-jumping");
  }, 400);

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
