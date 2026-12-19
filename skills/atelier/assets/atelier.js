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

  // Drag to scroll with a mouse ([data-drag]), arrows ([data-prev]/[data-next] in the same .swipeWrap),
  // and arrow keys when the track has focus. Touch keeps native swiping.
  document.querySelectorAll("[data-swipe]").forEach((row) => {
    const wrap = row.closest(".swipeWrap") || row.parentElement;
    const prev = wrap.querySelector("[data-prev]"), next = wrap.querySelector("[data-next]");
    const step = () => (row.children[0]?.getBoundingClientRect().width || row.clientWidth * 0.8) + parseFloat(getComputedStyle(row).columnGap || 0);
    const go = (dir) => row.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
    const sync = () => {
      const max = row.scrollWidth - row.clientWidth - 2;
      if (prev) prev.disabled = row.scrollLeft <= 2;
      if (next) next.disabled = row.scrollLeft >= max;
    };
    prev?.addEventListener("click", () => go(-1));
    next?.addEventListener("click", () => go(1));
    row.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
    if (!row.hasAttribute("tabindex")) row.tabIndex = 0;
    row.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } });
    if (!row.hasAttribute("data-drag")) return;
    let x0 = 0, s0 = 0, moved = false, id = null;
    row.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      id = e.pointerId; x0 = e.clientX; s0 = row.scrollLeft; moved = false;
    });
    row.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; row.classList.add("isDragging"); row.setPointerCapture(id); }
      if (moved) row.scrollLeft = s0 - dx;
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      if (!moved) return;
      row.classList.remove("isDragging");
      // Snap to the nearest card after the drag (scroll-snap is off while dragging).
      const cards = [...row.children], left = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).scrollPaddingLeft || 0);
      const near = cards.reduce((a, c) => (Math.abs(c.getBoundingClientRect().left - left) < Math.abs(a.getBoundingClientRect().left - left) ? c : a), cards[0]);
      row.scrollBy({ left: near.getBoundingClientRect().left - left, behavior: reduce ? "auto" : "smooth" });
    };
    row.addEventListener("pointerup", end);
    row.addEventListener("pointercancel", end);
    // A drag must not click the card link underneath.
    row.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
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
