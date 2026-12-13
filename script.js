document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. LIGHT / DARK MODE TOGGLE (DENGAN LOCALSTORAGE)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  const savedTheme = localStorage.getItem("aeo-cv-theme") || "light";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("aeo-cv-theme", theme);
    if (theme === "dark") {
      themeIcon.className = "fa-solid fa-sun";
      themeLabel.textContent = "Light Mode";
    } else {
      themeIcon.className = "fa-solid fa-moon";
      themeLabel.textContent = "Dark Mode";
    }
  }

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
  });

  /* ========================================================================
     2. STICKY NAVBAR, MOBILE HAMBURGER MENU & ACTIVE LINK SCROLLSPY
     ======================================================================== */
  const hamburgerBtn = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    hamburgerBtn.classList.toggle("is-active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is