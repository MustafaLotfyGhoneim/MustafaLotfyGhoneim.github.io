/* =====================================================================
   Mustafa Lotfy — Portfolio interactions
   Vanilla JS, no dependencies.
   ===================================================================== */
(function () {
  "use strict";

  const $  = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const themeToggle = $("#themeToggle");
  const THEME_KEY = "ml-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const icon = themeToggle.querySelector("i");
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  const saved = localStorage.getItem(THEME_KEY);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(saved || (prefersLight ? "light" : "dark"));

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------- Sticky nav shadow ---------- */
  const nav = $("#nav");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 500);
  };

  /* ---------- Mobile menu ---------- */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  function closeMenu() {
    navLinks.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.querySelector("i").className = "fa-solid fa-bars";
  }
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- Active section in nav ---------- */
  const sections = $$("main section[id]");
  const navMap = {};
  $$("#navLinks a").forEach((a) => (navMap[a.getAttribute("href").slice(1)] = a));

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          $$("#navLinks a").forEach((a) => a.classList.remove("active"));
          const link = navMap[e.target.id];
          if (link) link.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => activeObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Count-up stats ---------- */
  const counters = $$(".stat__num[data-count]");
  const countObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) { el.textContent = target; obs.unobserve(el); return; }
        let cur = 0;
        const step = Math.max(1, Math.round(target / 30));
        const tick = () => {
          cur = Math.min(target, cur + step);
          el.textContent = cur;
          if (cur < target) requestAnimationFrame(tick);
        };
        tick();
        obs.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => countObserver.observe(c));

  /* ---------- Certificate modal ---------- */
  const modal = $("#certModal");
  const modalImg = $("#modalImg");
  const modalTitle = $("#modalTitle");
  const modalOrg = $("#modalOrg");
  const modalDate = $("#modalDate");
  let lastFocused = null;

  function openModal(btn) {
    lastFocused = btn;
    modalImg.src = btn.dataset.img;
    modalImg.alt = btn.dataset.title;
    modalTitle.textContent = btn.dataset.title;
    modalOrg.textContent = btn.dataset.org;
    modalDate.textContent = btn.dataset.date;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  $$(".cert[data-img]").forEach((btn) => btn.addEventListener("click", () => openModal(btn)));
  $$("#certModal [data-close]").forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* ---------- Contact form (frontend-only -> opens mail client) ---------- */
  const form = $("#contactForm");
  const note = $("#formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cf-name").value.trim();
    const email = $("#cf-email").value.trim();
    const message = $("#cf-message").value.trim();

    if (!name || !email || !message) {
      note.style.color = "#ef4444";
      note.textContent = "Please fill in all fields.";
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      note.style.color = "#ef4444";
      note.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:mustafalotfyg@gmail.com?subject=${subject}&body=${body}`;

    note.style.color = "";
    note.textContent = "Opening your email app…";
    form.reset();
  });

  /* ---------- Back to top ---------- */
  const toTop = $("#toTop");
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  /* ---------- Year + scroll init ---------- */
  $("#year").textContent = new Date().getFullYear();
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
