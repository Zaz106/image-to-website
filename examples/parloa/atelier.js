// Atelier behaviours: swipe-row dots, mobile menu, reveal on scroll. No dependencies.
// Load with <script src="atelier.js" defer></script>. Each part is opt-in by data attribute.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Swipe rows: [data-swipe] with a sibling [data-dots].
  document.querySelectorAll("[data-swipe]").forEach((row) => {
    const dots = row.parentElement.querySelector("[data-dots]");
    if (!dots) return;
    const cards = [...row.children];
    dots.setAttribute("role", "group");
    dots.setAttribute("aria-label", "Choose slide");
    const btns = cards.map((card, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Slide ${i + 1} of ${cards.length}`);
      b.addEventListener("click", () => card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest", inline: i === 0 ? "start" : i === cards.length - 1 ? "end" : "center" }));
      dots.append(b);
      return b;
    });
    const set = (i) => btns.forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
    set(0);
    let t;
    row.addEventListener("scroll", () => {
      cancelAnimationFrame(t);
      t = requestAnimationFrame(() => {
        const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
        let best = 0, d = Infinity;
        cards.forEach((c, k) => { const r = c.getBoundingClientRect(); const x = Math.abs(r.left + r.width / 2 - mid); if (x < d) { d = x; best = k; } });
        if (row.scrollLeft < 4) best = 0;
        if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) best = cards.length - 1;
        set(best);
      });
    }, { passive: true });
  });

  // Menu: header button[aria-controls][aria-expanded] toggles the panel; Escape and links close it.
  document.querySelectorAll("button[data-menu][aria-controls]").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    const toggle = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      panel.toggleAttribute("data-open", open);
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) panel.querySelector("a, button")?.focus();
    };
    btn.addEventListener("click", () => toggle(btn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { toggle(false); btn.focus(); } });
    panel.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
    matchMedia("(min-width: 1025px)").addEventListener("change", (m) => m.matches && toggle(false));
  });

  // Reveal: [data-reveal] fades up once when it enters. Stagger with style="--i:1".
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("isIn"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
  }
})();
