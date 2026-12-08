// HAMBURGER MENU 
const navbar = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");

function setMenu(buka) {
  navbar.classList.toggle("nav--open", buka);
  navToggle.setAttribute("aria-expanded", String(buka));
  navToggle.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
}

if (navbar && navToggle) {
  navToggle.addEventListener("click", () => {
    setMenu(!navbar.classList.contains("nav--open"));
  });

  navbar.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window.matchMedia("(min-width: 48rem)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}