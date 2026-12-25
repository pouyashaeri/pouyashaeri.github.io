document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const scrollToEl = (el, offset) =>
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset + offset, behavior: "smooth" });

  // Dark / light theme
  const themeSwitch = $("#theme-switch");
  const metaTheme = $("meta[name=theme-color]");
  const applyTheme = (dark) => {
    document.body.classList.toggle("dark-mode", dark);
    themeSwitch.checked = dark;
    metaTheme.setAttribute("content", dark ? "#121212" : "#ffffff");
  };
  // Default theme from the visitor's local clock (dark 7 pm - 7 am); a saved choice wins
  const saved = localStorage.getItem("theme");
  const hour = new Date().getHours();
  applyTheme(saved ? saved === "dark" : hour >= 19 || hour < 7);
  themeSwitch.addEventListener("change", () => {
    applyTheme(themeSwitch.checked);
    localStorage.setItem("theme", themeSwitch.checked ? "dark" : "light");
  });

  // Active nav link
  $$(".navbar-nav .nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      $$(".navbar-nav .nav-link").forEach((n) => n.classList.remove("active"));
      link.classList.add("active");
    })
  );

  // Burger menu (phones)
  const burger = $("#burger");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest("#burger, #mobile-menu")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Mobile navbar smooth scroll
  $$('.mobile-navbar a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const href = a.getAttribute("href");
      if (href === "#top") return window.scrollTo({ top: 0, behavior: "smooth" });
      const target = $(href);
      if (target) scrollToEl(target, -60);
    })
  );

  // See more / less projects
  const moreBtn = $("#see-more-btn");
  const moreSection = $("#more-projects");
  if (moreBtn && moreSection) {
    moreBtn.addEventListener("click", () => {
      const open = moreSection.classList.toggle("show");
      moreBtn.textContent = open ? "See Less Projects" : "See More Projects";
      if (open) scrollToEl(moreSection, -100);
    });
  }

  // Typed tagline
  const sentences = [
    "Hi, I'm Pouya Shaeri.",
    "Computer vision and physics-informed learning.",
    "Urban climate, sensing and software.",
    "Multimodal ML for environmental problems.",
    "Building edge-to-cloud IoT at NSF NCAR.",
  ];
  const typed = $("#typed-text");
  let si = 0, ci = 0, typing = true;
  (function loop() {
    const cur = sentences[si];
    if (typing) {
      if (ci < cur.length) { typed.textContent += cur.charAt(ci++); return setTimeout(loop, 50); }
      typing = false; return setTimeout(loop, 1500);
    }
    if (ci > 0) { typed.textContent = cur.substring(0, --ci); return setTimeout(loop, 30); }
    typing = true; si = (si + 1) % sentences.length; setTimeout(loop, 500);
  })();

  // Profile picture animates on hover
  const pic = $("#profile-pic");
  pic.addEventListener("mouseenter", () => { pic.src = "Pictures/PouyaShaeri.gif"; pic.classList.add("hover-animate"); });
  pic.addEventListener("mouseleave", () => { pic.src = "Pictures/PouyaShaeri.jpg"; pic.classList.remove("hover-animate"); });
});
