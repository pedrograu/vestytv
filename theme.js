// The pages are dark until someone uses the button; then in the theme they chose, kept only in this browser.
(() => {
  const root = document.documentElement;
  let light = false;
  const show = () => {
    root.classList.toggle("light", light);
    document.querySelector('meta[name="theme-color"]').content = light ? "#ffffff" : "#0D0F17";
    document.querySelector(".theme")?.setAttribute("aria-label", `Switch to the ${light ? "dark" : "light"} theme`);
  };
  // The browser may not let the page keep anything: the button then works until the page closes.
  const read = () => {
    try { const kept = localStorage.getItem("theme"); if (kept) light = kept === "light"; } catch {}
    show();
  };
  read();
  root.classList.add("themes");
  document.addEventListener("DOMContentLoaded", show);
  // Chosen on the other page: in another tab, or before coming back to this one.
  addEventListener("storage", read);
  addEventListener("pageshow", read);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme")) return;
    light = !light;
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
    show();
  });
})();
