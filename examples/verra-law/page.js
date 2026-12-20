// Verra page behaviours: pinned hero grow, line reveals, parallax, header state, menu.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ----- line reveal: split [data-lines] into masked lines, slide them up when seen
  const splitLines = (el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.textContent = "";
    const words = text.split(" ").map((w) => {
      const s = document.createElement("span");
      s.textContent = w;
      s.style.display = "inline-block";
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
      el.appendChild(document.createTextNode(" "));
      return s;
    });
    const lines = [];
    let top = null;
    words.forEach((w) => {
      if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; }
      lines[lines.length - 1].push(w.textContent + " ");
    });
    el.textContent = "";
    lines.forEach((ws, i) => {
      const line = document.createElement("span");
      line.className = "line";
      line.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.style.setProperty("--i", i);
      inner.textContent = ws.join("").trimEnd();
      line.appendChild(inner);
      el.appendChild(line);
    });
  };
  const lineEls = [...document.querySelectorAll("[data-lines]")];
  const doSplit = () => lineEls.forEach((el) => {
    if (!el.dataset.text) el.dataset.text = el.textContent;
    else el.textContent = el.dataset.text;
    splitLines(el);
  });
  const fontsReady = document.fonts
    ? Promise.all([document.fonts.load('300 1em "Literata"'), document.fonts.load('400 1em "Literata"'), document.fonts.load('300 1em "Hanken Grotesk"')]).catch(() => {}).then(() => document.fonts.ready)
    : Promise.resolve();
  fontsReady.then(() => {
    doSplit();
    if (reduce) { lineEls.forEach((el) => el.classList.add("isIn")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("isIn"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    lineEls.forEach((el) => io.observe(el));
    let w = innerWidth;
    addEventListener("resize", () => {
      if (innerWidth === w) return; w = innerWidth;
      const seen = lineEls.map((el) => el.classList.contains("isIn"));
      doSplit();
      lineEls.forEach((el, i) => seen[i] && el.classList.add("isIn"));
    });
  });

  // ----- scroll-linked: hero grow, header state, parallax
  const header = document.querySelector("[data-header]");
  const hero = document.querySelector("[data-hero]");
  const media = hero && hero.querySelector("[data-hero-media]");
  const title = hero && hero.querySelector(".heroTitle");
  const frames = [...document.querySelectorAll("[data-parallax]")];
  const drifts = [...document.querySelectorAll("[data-drift]")];

  const update = () => {
    const vh = innerHeight;
    if (hero) {
      const r = hero.getBoundingClientRect();
      const total = r.height - vh;
      const p = reduce ? 1 : clamp(-r.top / (total * 0.85));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; // ease in-out
      media.style.setProperty("--p", e.toFixed(4));
      title.style.setProperty("--p", clamp((e - 0.35) / 0.4).toFixed(3));
    }
    header.classList.toggle("isScrolled", scrollY > 8);
    if (reduce || innerWidth <= 767) {
      frames.forEach((f) => (f.style.transform = ""));
      return;
    }
    frames.forEach((f) => {
      const k = parseFloat(f.dataset.parallax) || 0;
      if (!k) return;
      const r = f.parentElement.getBoundingClientRect();
      const d = r.top + r.height / 2 - vh / 2;
      f.style.transform = `translate3d(0, ${(d * k).toFixed(1)}px, 0)`;
    });
    drifts.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const t = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      img.style.transform = `translate3d(0, ${(-t * r.height * 0.06).toFixed(1)}px, 0)`;
    });
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();

  // ----- menu
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("menu");
  const label = toggle.querySelector(".menuLabel");
  menu.querySelectorAll(".menuList li").forEach((li, i) => li.querySelector("a").style.setProperty("--i", i));
  let closeTimer;
  const open = () => {
    clearTimeout(closeTimer);
    menu.hidden = false;
    menu.classList.remove("isClosing");
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("isOpen")));
    toggle.setAttribute("aria-expanded", "true");
    label.textContent = "close";
    document.body.classList.add("menuOpen");
  };
  const close = (focusBack = true) => {
    menu.classList.remove("isOpen");
    menu.classList.add("isClosing");
    toggle.setAttribute("aria-expanded", "false");
    label.textContent = "Menu";
    document.body.classList.remove("menuOpen");
    closeTimer = setTimeout(() => { menu.hidden = true; menu.classList.remove("isClosing"); }, reduce ? 0 : 520);
    if (focusBack) toggle.focus();
  };
  toggle.addEventListener("click", () => (toggle.getAttribute("aria-expanded") === "true" ? close() : open()));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) close(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") close(); });
})();
