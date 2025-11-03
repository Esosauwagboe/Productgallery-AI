(function () {
  const toggle = document.getElementById("theme-toggle");
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      toggle.textContent = "☀️";
      toggle.setAttribute("aria-pressed", "true");
    } else {
      document.documentElement.removeAttribute("data-theme");
      toggle.textContent = "🌙";
      toggle.setAttribute("aria-pressed", "false");
    }
  }

  // Initialize theme
  if (stored === "dark" || (!stored && prefersDark)) applyTheme("dark");
  else applyTheme("light");

  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  // Keyboard accessibility: Enter/Space to focus buy button
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const btn = card.querySelector(".buy");
        if (btn) btn.focus();
        e.preventDefault();
      }
    });
  });

  // Set footer year
  document.getElementById("year").textContent = new Date().getFullYear();
})();
