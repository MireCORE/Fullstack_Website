// Runs before first paint (loaded as an external file because the CSP forbids inline scripts).
// It applies the saved theme immediately so the page never flashes the wrong colours.
(function () {
  try {
    var stored = localStorage.getItem("pft_theme");
    var theme = stored === "light" || stored === "dark" ? stored : "system";
    var dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (dark) document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch { /* storage unavailable */ }
})();
