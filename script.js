document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. DARK / LIGHT NOC MODE TOGGLE (DENGAN LOCALSTORAGE)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  const savedTheme = localStorage.getItem("noc-cv-theme") || "light";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("noc-cv-theme", theme);
    if (theme === "dark") {
      themeIcon.className = "fa-solid fa-sun";
      themeLabel.textContent = "Day NOC";
    } else {
      themeIcon.className = "fa-solid fa-moon";
      themeLabel.textContent = "Night NOC";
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
      navMenu.classList.remove("is-open");
      hamburgerBtn.classList.remove("is-active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });

  /* ========================================================================
     3. EFEK TYPING DI HERO SECTION
     ======================================================================== */
  const typingTarget = document.getElementById("typing-text");
  const roles = [
    "Telecom Network Engineer",
    "Aspiring HSE Officer (Pertamina / ExxonMobil)",
    "FTTH & Fiber Optic Specialist",
    "Cisco CCNA Certified Student",
    "IoT & Embedded Systems Builder"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypingEffect() {
    const currentText = roles[roleIndex];
    if (!isDeleting) {
      typingTarget.textContent = currentText.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(runTypingEffect, 1700);
        return;
      }
    } else {
      typingTarget.textContent = currentText.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    const speed = isDeleting ? 42 : 78;
    setTimeout(runTypingEffect, speed);
  }

  runTypingEffect();

  /* ========================================================================
     4. SCROLL REVEAL & ANIMASI PROGRESS BAR SKILL
     ======================================================================== */
  const revealElements = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-fill");

  const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -24px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        // Jika kartu berisi progress bar skill, jalankan animasi lebar bar
        const nestedBars = entry.target.querySelectorAll(".progress-fill");
        nestedBars.forEach((bar) => {
          const targetWidth = bar.getAttribute("data-progress");
          bar.style.width = `${targetWidth}%`;
        });

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => revealObserver.observe(el));

  // Fallback jika IntersectionObserver tidak tersedia
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-progress")}%`;
    });
  }

  /* ========================================================================
     5. FILTER TAHUN KEPANITIAAN & KEGIATAN (SEMUA / 2025 / 2024)
     ======================================================================== */
  const committeeFilterButtons = document.querySelectorAll(".committee-filter-btn");
  const committeeYearGroups = document.querySelectorAll(".committee-year-group");

  committeeFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      committeeFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedYear = btn.getAttribute("data-year");
      committeeYearGroups.forEach((group) => {
        const groupYear = group.getAttribute("data-year-group");
        if (selectedYear === "all" || groupYear === selectedYear) {
          group.classList.remove("is-hidden");
          group.querySelectorAll(".reveal").forEach((card) => {
            card.classList.add("is-visible");
          });
        } else {
          group.classList.add("is-hidden");
        }
      });
    });
  });

  /* ========================================================================
     6. FILTER KATEGORI PROYEK
     ======================================================================== */
  const projectFilterButtons = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  projectFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      projectFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("is-hidden");
          card.classList.add("is-visible");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  /* ========================================================================
     7. FORM KONTAK MEMBUKA APLIKASI EMAIL (MAILTO)
     ======================================================================== */
  const mailtoForm = document.getElementById("mailto-form");
  mailtoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const senderName = document.getElementById("sender-name").value.trim();
    const subjectInput = document.getElementById("email-subject").value.trim();
    const messageInput = document.getElementById("email-message").value.trim();

    const recipient = "raraazahra.102@gmail.com";
    const subject = encodeURIComponent(`[Digital CV] ${subjectInput} - ${senderName}`);
    const body = encodeURIComponent(
      `Halo Azzahra Eka Oktaviana,\n\nSaya ${senderName}.\n\n${messageInput}\n\nSalam hormat,\n${senderName}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });

  /* ========================================================================
     8. ANIMASI NODE DAN GARIS JARINGAN (HERO CANVAS)
     ======================================================================== */
  const canvas = document.getElementById("network-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationFrameId;

  function resizeCanvas() {
    const hero = document.querySelector(".hero-section");
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    const count = Math.min(48, Math.floor((canvas.width * canvas.height) / 22000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 2 + 1.5
      });
    }
  }

  function drawNetwork() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    const nodeColor = isDark ? "rgba(255, 42, 133, 0.72)" : "rgba(225, 29, 116, 0.52)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 135) {
          const alpha = (1 - dist / 135) * (isDark ? 0.35 : 0.22);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = isDark
            ? `rgba(255, 42, 133, ${alpha})`
            : `rgba(225, 29, 116, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(drawNetwork);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  resizeCanvas();
  if (!prefersReducedMotion) {
    drawNetwork();
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrameId);
    resizeCanvas();
    if (!prefersReducedMotion) {
      drawNetwork();
    }
  });

  /* ========================================================================
     9. TAHUN OTOMATIS DI FOOTER
     ======================================================================== */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});