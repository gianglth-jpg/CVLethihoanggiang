const root = document.documentElement;
const THEME_KEY = "cv-theme";

document.getElementById("btnTheme").addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, root.classList.contains("dark") ? "dark" : "light");
});

document.getElementById("btnPrint").addEventListener("click", () => {
  window.print();
});

(() => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark") root.classList.add("dark");
})();

/* ===== Lightbox cho ảnh (inline, banner, sidebar) ===== */
const dlg = document.getElementById("lightbox");
const imgEl = document.getElementById("lightbox-img");
const capEl = document.getElementById("lightbox-cap");

function setupZoom(selector){
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener("click", () => {
      const fig = el.closest("figure");
      const caption = fig?.querySelector("figcaption")?.textContent || el.getAttribute("alt") || "";
      imgEl.src = el.src;
      imgEl.alt = el.alt || "Xem ảnh";
      capEl.textContent = caption;
      dlg.showModal();
    });
  });
}

setupZoom(".inline-photo img");
setupZoom(".banner-photo img");
setupZoom(".side-photos img");

document.getElementById("closeLightbox").addEventListener("click", ()=> dlg.close());
