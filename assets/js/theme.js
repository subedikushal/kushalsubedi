// Light/dark toggle. Without a saved choice the site follows the system theme.
(function () {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  if (!button) return;

  function saved() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }

  function active() {
    const t = root.getAttribute("data-theme");
    return t ? t : (system.matches ? "dark" : "light");
  }

  function sync() {
    const now = active();
    root.setAttribute("data-theme-active", now);
    const next = now === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", "Switch to " + next + " theme");
    button.setAttribute("title", "Switch to " + next + " theme");
    document.dispatchEvent(new Event("themechange"));
  }

  button.addEventListener("click", function () {
    const next = active() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });

  system.addEventListener?.("change", function () { if (!saved()) sync(); });
  sync();
})();
