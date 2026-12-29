// The theme is the device's until someone uses the button; then that choice, kept only in this browser.
// This preview keeps its own choice, apart from the live page's.
// It turns on or off the parts of the page made for one theme: the light styles and the theme colours.
(() => {
  const root = document.documentElement, device = matchMedia("(prefers-color-scheme: light)");
  const parts = [...document.querySelectorAll('[media*="prefers-color-scheme"]')].map((el) => [el, el.getAttribute("media")]);
  let choice = null;
  const isLight = () => (choice ? choice === "light" : device.matches);
  const show = () => {
    for (const [el, media] of parts) el.setAttribute("media", !choice ? media : media.includes(choice) ? "all" : "not all");
    document.querySelector(".theme")?.setAttribute("aria-label", `Switch to the ${isLight() ? "dark" : "light"} theme`);
  };
  // The browser may not let the page keep anything: the button then works until the page closes.
  const read = () => {
    try { const kept = localStorage.getItem("theme-preview"); if (kept === "light" || kept === "dark") choice = kept; } catch {}
    show();
  };
  read();
  root.classList.add("themes");
  document.addEventListener("DOMContentLoaded", show);
  device.addEventListener?.("change", show);
  // Chosen on the other page: in another tab, or before coming back to this one.
  addEventListener("storage", read);
  addEventListener("pageshow", read);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme")) return;
    choice = isLight() ? "dark" : "light";
    try { localStorage.setItem("theme-preview", choice); } catch {}
    show();
    // The phone pictures measure their frames again.
    dispatchEvent(new Event("resize"));
  });
})();
