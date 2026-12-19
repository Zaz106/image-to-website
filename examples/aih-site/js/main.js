// Arden Institute of Health — progressive enhancement. Everything still works without JS.
(() => {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduce ? "auto" : "smooth";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("[data-menu]"), nav = $("#nav");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    $(".sr-only", menuBtn).textContent = open ? "Close menu" : "Open menu";
    if (open) $("a", nav)?.focus();
  };
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); } });
  matchMedia("(min-width: 1025px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ---------- Drag-to-scroll for mouse users ---------- */
  const draggable = (track) => {
    let down = false, moved = false, x0 = 0, l0 = 0;
    track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; x0 = e.clientX; l0 = track.scrollLeft; });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = l0 - dx;
    });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; requestAnimationFrame(() => track.classList.remove("is-dragging")); });
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  };

  /* ---------- Course carousel: the centred card is active ---------- */
  const courseTrack = $("[data-course-track]");
  if (courseTrack) {
    const cards = $$(".course", courseTrack);
    let active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      cards.forEach((c, k) => c.classList.toggle("is-active", k === i));
      $("[data-course-prev]").disabled = i === 0;
      $("[data-course-next]").disabled = i === cards.length - 1;
    };
    const centred = () => {
      const mid = courseTrack.getBoundingClientRect().left + courseTrack.clientWidth / 2;
      let best = 0, dist = Infinity;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < dist) { dist = d; best = i; } });
      return best;
    };
    const goTo = (i, smooth = true) => {
      const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
      courseTrack.scrollTo({ left: c.offsetLeft - (courseTrack.clientWidth - c.offsetWidth) / 2, behavior: smooth ? behavior : "auto" });
    };
    courseTrack.addEventListener("scroll", () => requestAnimationFrame(() => setActive(centred())), { passive: true });
    $("[data-course-prev]").addEventListener("click", () => goTo(active - 1));
    $("[data-course-next]").addEventListener("click", () => goTo(active + 1));
    courseTrack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(active + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active - 1); }
    });
    cards.forEach((c, i) => c.addEventListener("click", (e) => { if (i !== active && !e.target.closest("a")) goTo(i); }));
    draggable(courseTrack);
    const start = 2; // open on "Plant-Based Diets", like the design
    requestAnimationFrame(() => { goTo(start, false); setActive(start); });
    window.addEventListener("resize", () => goTo(active, false));
  }

  /* ---------- Tabs (with prev/next and arrow keys) ---------- */
  const tabsRoot = $("[data-tabs]");
  if (tabsRoot) {
    const tabs = $$('[role="tab"]', tabsRoot);
    const panels = $$('[role="tabpanel"]', tabsRoot);
    const img = $("[data-tab-img]", tabsRoot);
    const thumbs = $$(".thumbs li", tabsRoot);
    const sources = [1, 2, 3, 4].map((n) => `img/mentor-${n}-1000.webp`);
    let cur = 0;
    const select = (i, focus = false) => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { const on = k === cur; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== cur; });
      thumbs.forEach((t, k) => t.classList.toggle("is-current", k === cur));
      if (img) {
        img.classList.add("is-swapping");
        setTimeout(() => { img.src = sources[cur]; img.classList.remove("is-swapping"); }, reduce ? 0 : 200);
      }
      if (focus) tabs[cur].focus();
    };
    $("[data-tab-prev]", tabsRoot).addEventListener("click", () => select(cur - 1));
    $("[data-tab-next]", tabsRoot).addEventListener("click", () => select(cur + 1));
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); select(cur + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select(cur - 1, true); }
      });
    });
    thumbs.forEach((t) => t.classList.toggle("is-current", t === thumbs[0]));
  }

  /* ---------- Statement progress bar follows scroll ---------- */
  const statement = $(".statement");
  if (statement) {
    const bar = $(".statement-bar", statement);
    const upd = () => {
      const r = statement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      bar.style.setProperty("--p", `${Math.round(p * 100)}%`);
    };
    addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true }); upd();
  }

  /* ---------- Testimonials track ---------- */
  const voiceTrack = $("[data-voice-track]");
  if (voiceTrack) {
    const prog = $("[data-voice-progress]");
    const prev = $("[data-voice-prev]"), next = $("[data-voice-next]");
    const step = () => (voiceTrack.firstElementChild.getBoundingClientRect().width + 16);
    const sync = () => {
      const max = voiceTrack.scrollWidth - voiceTrack.clientWidth;
      const vis = voiceTrack.clientWidth / voiceTrack.scrollWidth;
      prog.style.width = `${Math.max(12, (vis + (1 - vis) * (max ? voiceTrack.scrollLeft / max : 1)) * 100)}%`;
      prev.disabled = voiceTrack.scrollLeft <= 2;
      next.disabled = voiceTrack.scrollLeft >= max - 2;
    };
    prev.addEventListener("click", () => voiceTrack.scrollBy({ left: -step(), behavior }));
    next.addEventListener("click", () => voiceTrack.scrollBy({ left: step(), behavior }));
    voiceTrack.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    voiceTrack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); voiceTrack.scrollBy({ left: step(), behavior }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); voiceTrack.scrollBy({ left: -step(), behavior }); }
    });
    addEventListener("resize", sync); sync();
    draggable(voiceTrack);

    // Sound toggles (one unmuted at a time) — wire to real <video> elements when footage exists
    const sounds = $$(".sound", voiceTrack);
    sounds.forEach((b) => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      sounds.forEach((o) => {
        const isMe = o === b && on;
        o.setAttribute("aria-pressed", String(isMe));
        $("use", o).setAttribute("href", isMe ? "#i-sound" : "#i-muted");
        o.setAttribute("aria-label", o.getAttribute("aria-label").replace(/^(Unmute|Mute)/, isMe ? "Mute" : "Unmute"));
      });
    }));
  }

  /* ---------- FAQ: keep one item open ---------- */
  const faqItems = $$(".faq-list details");
  faqItems.forEach((d) => d.addEventListener("toggle", () => { if (d.open) faqItems.forEach((o) => o !== d && (o.open = false)); }));

  /* ---------- Hero counters ---------- */
  if (!reduce) {
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count, t0 = performance.now(), dur = 1200;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".courses-title, .difference .h2, .diff-grid, .statement-text, .about-grid, .voices-title, .faq-grid, .cta-main").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

  const y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();
})();
