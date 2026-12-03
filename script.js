(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var icon = document.getElementById("theme-icon");
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}

  function applyTheme(theme) {
    if (theme === "dark" || theme === "light") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    var isDark = theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    icon.textContent = isDark ? "☀" : "☾";
  }

  applyTheme(stored);

  toggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    var isDark = current === "dark" || (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var next = isDark ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    applyTheme(next);
  });

  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  navToggle.addEventListener("click", function () {
    nav.classList.toggle("is-open");
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
