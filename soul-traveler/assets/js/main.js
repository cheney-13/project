// SOUL TRAVELER — 共用互動腳本
(function () {
  "use strict";

  /* 導覽列：捲動方向偵測（往下捲隱藏、往上捲顯示） */
  const nav = document.getElementById("smart-nav");
  const hamburger = document.getElementById("hamburger-menu");
  const navLinks = document.getElementById("nav-links");

  if (nav) {
    let lastY = window.scrollY;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y > lastY && y > 120 && !(navLinks && navLinks.classList.contains("active"))) {
            nav.classList.add("nav-up");
          } else {
            nav.classList.remove("nav-up");
          }
          lastY = y;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const open = hamburger.classList.toggle("open");
      navLinks.classList.toggle("active", open);
      hamburger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("active");
      });
    });
  }

  /* 滾動淡入 */
  const fadeEls = document.querySelectorAll(".fade-in-element");
  if ("IntersectionObserver" in window && fadeEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    fadeEls.forEach((el) => io.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add("visible"));
  }
})();
