/* Calder: two page behaviours behaviours.js doesn't cover. */
const still = matchMedia("(prefers-reduced-motion: reduce)");

// The glass stack: one layer open at a time. It moves on by itself while on screen, the bar shows
// how far, and the bar is also the pause button. Opening a layer by hand stops the tour.
document.querySelectorAll("[data-layers]").forEach((box) => {
  const STEP = 6000;
  const items = [...box.querySelectorAll(".layer")], pics = [...box.querySelectorAll(".stageImg")];
  const bar = box.querySelector("[data-layers-toggle]"), fill = box.querySelector(".stageFill");
  let cur = items.findIndex((i) => i.classList.contains("isOpen"));
  // The first frame is the reference's: the bar starts part-filled.
  let t = STEP * 0.81, last = 0, seen = false, paused = still.matches;
  const paint = () => { fill.style.transform = `translateX(${(t / STEP - 1) * 100}%)`; };
  const label = () => { bar.setAttribute("aria-pressed", String(paused)); bar.setAttribute("aria-label", paused ? "Play the tour" : "Pause the tour"); };
  function open(n) {
    cur = (n + items.length) % items.length;
    items.forEach((it, i) => {
      const on = i === cur;
      it.classList.toggle("isOpen", on);
      it.querySelector(".layerBtn").setAttribute("aria-expanded", String(on));
      it.querySelector(".layerCard").hidden = !on;
      pics[i].classList.toggle("isActive", on);
    });
  }
  items.forEach((it, i) => it.querySelector(".layerBtn").addEventListener("click", () => { open(i); paused = true; t = STEP; paint(); label(); }));
  bar.addEventListener("click", () => { paused = !paused; if (!paused && t >= STEP) t = 0; label(); });
  function tick(now) {
    const dt = Math.min(100, now - last); last = now;
    if (!paused && !still.matches && !box.querySelector(".layers").matches(":hover, :focus-within")) {
      t += dt;
      if (t >= STEP) { t = 0; open(cur + 1); }
      paint();
    }
    if (seen) requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(tick); } }, { threshold: 0.35 }).observe(box);
  label();
});

// Practice areas: an endless row, the middle card large. Arrows, dots, drag, swipe, arrow keys.
document.querySelectorAll("[data-teams]").forEach((wrap) => {
  const view = wrap.querySelector(".teamsView"), cards = [...wrap.querySelectorAll("[data-team]")], dots = wrap.querySelector(".teamsDots");
  const n = cards.length, half = Math.floor(n / 2);
  let cur = Number(wrap.dataset.start || 0);
  const css = () => { const s = getComputedStyle(view); return { near: parseFloat(s.getPropertyValue("--near")), step: parseFloat(s.getPropertyValue("--step")) }; };
  const btns = cards.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", `Show ${c.querySelector(".teamLabel").textContent}`);
    b.addEventListener("click", () => go(i)); dots.append(b); return b;
  });
  const slot = (i) => ((((i - cur) % n) + n + half) % n) - half; // -3 .. 3
  function draw() {
    const { near, step } = css();
    cards.forEach((c, i) => {
      const s = slot(i), x = s === 0 ? 0 : Math.sign(s) * (near + (Math.abs(s) - 1) * step), before = Number(c.dataset.slot ?? s);
      // A card that wraps from one end to the other jumps while hidden instead of crossing the screen.
      if (Math.abs(before - s) > half) { c.style.transition = "none"; c.style.setProperty("--x", x); c.offsetWidth; c.style.transition = ""; }
      c.dataset.slot = s; c.style.setProperty("--x", x);
      c.classList.toggle("isActive", s === 0); c.classList.toggle("isFar", Math.abs(s) === half && innerWidth < 1800);
      s === 0 ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current");
      c.querySelector(".teamText").inert = s !== 0;
      btns[i].setAttribute("aria-current", String(s === 0));
    });
  }
  function go(i) { cur = ((i % n) + n) % n; draw(); }
  wrap.querySelector("[data-prev]").addEventListener("click", () => go(cur - 1));
  wrap.querySelector("[data-next]").addEventListener("click", () => go(cur + 1));
  cards.forEach((c, i) => c.querySelector(".teamPick").addEventListener("click", () => { if (!moved) go(i); }));
  wrap.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
  let x0 = null, moved = false;
  view.addEventListener("pointerdown", (e) => { if (e.button) return; x0 = e.clientX; moved = false; });
  addEventListener("pointermove", (e) => {
    if (x0 === null) return;
    const d = e.clientX - x0;
    if (!moved && Math.abs(d) < 6) return;
    moved = true; view.classList.add("isDragging"); view.style.setProperty("--drag", `${d}px`);
  });
  const end = (e) => {
    if (x0 === null) return;
    const d = e.clientX - x0; x0 = null;
    view.classList.remove("isDragging"); view.style.setProperty("--drag", "0px");
    if (moved && Math.abs(d) > 40) go(cur - Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / (cards[0].offsetWidth * 0.8))));
    setTimeout(() => { moved = false; });
  };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
  view.addEventListener("dragstart", (e) => e.preventDefault());
  addEventListener("resize", draw);
  draw();
});
