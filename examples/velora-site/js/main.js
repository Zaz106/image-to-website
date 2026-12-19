// Velora landing page — progressive enhancement only; the page works without JS.
(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.getElementById("primary-nav");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
    if (open) nav.querySelector("a")?.focus();
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1025px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------- Swipe-row dots (features row on small screens) ---------- */
  document.querySelectorAll("[data-carousel]").forEach((row) => {
    const dots = row.parentElement.querySelector("[data-dots]");
    if (!dots) return;
    const items = [...row.children];
    dots.innerHTML = items.map(() => "<span></span>").join("");
    const marks = [...dots.children];
    const update = () => {
      const left = row.scrollLeft;
      let idx = 0, best = Infinity;
      items.forEach((it, i) => { const d = Math.abs(it.offsetLeft - row.offsetLeft - left - parseFloat(getComputedStyle(row).paddingLeft)); if (d < best) { best = d; idx = i; } });
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) idx = items.length - 1;
      marks.forEach((m, i) => m.classList.toggle("is-active", i === idx));
    };
    row.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });

  /* ---------- Story track: arrows + mouse drag ---------- */
  const track = document.getElementById("story-track");
  if (track) {
    const prev = document.querySelector('[data-scroll="-1"]');
    const next = document.querySelector('[data-scroll="1"]');
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 12;
    const behavior = reduceMotion ? "auto" : "smooth";
    const sync = () => {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior }));
    track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    window.addEventListener("resize", sync);
    sync();

    let startX = 0, startLeft = 0, moved = false, down = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        // let snap settle on the nearest card
        requestAnimationFrame(() => track.classList.remove("is-dragging"));
      }
    });
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior }); }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(".section .h2, .feature-card, .platform-panel, .stats-strip, .cert-grid, .badges, .results-head, .results-stats");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

  /* ---------- Counting conversation figure ---------- */
  const counter = document.querySelector("[data-count]");
  if (counter && !reduceMotion && "IntersectionObserver" in window) {
    const target = Number(counter.dataset.count);
    const fmt = new Intl.NumberFormat("en-US");
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1400, from = target * 0.985;
      const tick = (t) => {
        const p = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - p, 3);
        counter.textContent = fmt.format(Math.round(from + (target - from) * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(counter);
  }

  /* ---------- Newsletter form ---------- */
  const form = document.querySelector("[data-newsletter]");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type=email]");
    const msg = form.querySelector(".form-msg");
    const ok = input.checkValidity() && input.value.trim() !== "";
    input.setAttribute("aria-invalid", String(!ok));
    msg.className = "form-msg " + (ok ? "is-ok" : "is-error");
    msg.textContent = ok ? "Thanks — you're subscribed." : "Please enter a valid email address.";
    if (ok) form.reset(); else input.focus();
  });

  /* ---------- Footer year ---------- */
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
