#!/usr/bin/env node
/*
 * measure.mjs: read spacing off an image instead of guessing it. Same numbers for the reference
 * and the build, so you can compare them line by line.
 *
 *   node measure.mjs .page-build/ref/ref.png --band 3              a band from ref.json (design px)
 *   node measure.mjs .page-build/ref/ref.png --y 1200-2100         an image-px range of the reference
 *   node measure.mjs --page index.html --selector .features     the same section of the build at 1920
 *
 * Prints the stacked blocks (text lines, images, cards) top to bottom with their height, left/right
 * edges, the gap to the next block, and the columns inside each block with the gaps between them.
 *   node measure.mjs --fit "Comprehensive, evidence-based=729" "and nutrition=310" --fonts fonts/fonts.css
 *       --family "Host Grotesk" [--weight 400] [--tracking -0.02em]
 *       Font size from line WIDTH: give a line of the reference with its width in design px (one
 *       line, as it breaks there). Prints the size that sets it that wide in your chosen face.
 *       Ink heights read type ~10% small; widths don't. Use it for every heading role.
 *
 * Values are in design px, snapped to the 4px scale in brackets. Low-res references are ±1 image px
 * (×scale): trust the ratios more than the last few px.
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { parseArgs, launch, workbench, dataUrl, bufToDataUrl, serve } from "./lib.mjs";

const args = parseArgs();
if (args.fit) {
  // --fit is a flag here; the pairs are the positional args (parseArgs puts the first after --fit).
  const pairs = [args.fit, ...args._].filter((x) => typeof x === "string" && x.includes("="));
  const css = args.fonts ? readFileSync(args.fonts, "utf8").replace(/url\(["']?([^"')]+)["']?\)/g, (m, u) => /^data:|^https?:/.test(u) ? m : `url(data:font/woff2;base64,${readFileSync(join(dirname(args.fonts), u)).toString("base64")})`) : "";
  const b = await launch();
  const p = await b.newPage();
  await p.setContent(`<style>${css}</style><div id="t"></div>`);
  const fam = args.family || "sans-serif", weight = args.weight || 400, tracking = args.tracking || "normal";
  console.log(`# --fit ${fam} ${weight}, tracking ${tracking}`);
  console.log("size px  rem      target  line");
  for (const pair of pairs) {
    const i = pair.lastIndexOf("="), text = pair.slice(0, i), target = parseFloat(pair.slice(i + 1));
    const w = await p.evaluate(async ({ text, fam, weight, tracking }) => {
      const s = document.createElement("span");
      s.style.cssText = `font-family:"${fam}";font-weight:${weight};font-size:100px;letter-spacing:${tracking};white-space:nowrap`;
      s.textContent = text; document.body.append(s);
      await document.fonts.load(`${weight} 100px "${fam}"`); await document.fonts.ready;
      return s.getBoundingClientRect().width;
    }, { text, fam, weight, tracking });
    const px = (100 * target) / w;
    console.log(`${px.toFixed(1).padStart(7)}  ${(Math.round(px) / 16).toFixed(4).padEnd(7)}  ${String(target).padStart(6)}  ${text}`);
  }
  console.log("Round to whole px (rem = px / 16). One size per role: if two lines of one role disagree, take the median.");
  await b.close();
  process.exit(0);
}
const designWidth = parseInt(args["design-width"] || "1920", 10);
let src, y0 = 0, y1 = null, label;
const browser = await launch();
if (args.page) {
  const ctx = await browser.newContext({ viewport: { width: designWidth, height: 950 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  const srv = await serve(args.page);
  await p.goto(srv.url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const el = p.locator(args.selector || "main > section").first();
  src = bufToDataUrl(await el.screenshot());
  label = `${args.page} ${args.selector} at ${designWidth}`;
  srv.close();
} else {
  const file = args._[0];
  if (!file) { console.error("Usage: measure.mjs <image> --band N | --y a-b   or   measure.mjs --page <file|url> --selector .x"); process.exit(2); }
  src = dataUrl(file);
  if (args.band) {
    const meta = JSON.parse(readFileSync(join(dirname(file), "ref.json"), "utf8"));
    const b = meta.bands[parseInt(args.band, 10) - 1];
    y0 = b.y; y1 = b.y + b.h;
  } else if (args.y) [y0, y1] = String(args.y).split("-").map(Number);
  label = `${file} ${args.band ? "band " + args.band : args.y || "whole"}`;
}
const page = await workbench(browser);
const r = await page.evaluate(async ({ src, y0, y1, designWidth }) => {
  const img = await loadImg(src);
  const W = img.naturalWidth, H = (y1 ?? img.naturalHeight) - y0;
  const k = designWidth / W; // image px -> design px (1 for build shots at design width)
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, y0, W, H, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data;
  const at = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
  // Background: the most common colour along the left and right edges.
  const counts = new Map();
  for (let y = 0; y < H; y++) for (const x of [1, W - 2]) { const p = at(x, y).map((v) => v >> 3); const key = p.join(","); counts.set(key, (counts.get(key) || 0) + 1); }
  const bg = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(",").map((v) => v * 8 + 4);
  const ink = (x, y) => dist(at(x, y), bg) > 48;
  const rowInk = Array.from({ length: H }, (_, y) => { let n = 0; for (let x = 0; x < W; x++) if (ink(x, y)) n++; return n; });
  const minGap = Math.max(1, Math.round(6 / k)); // rows closer than ~6 design px are one block (a text line's leading)
  const blocks = [];
  for (let y = 0; y < H; y++) {
    if (!rowInk[y]) continue;
    const last = blocks[blocks.length - 1];
    if (last && y - last.end <= minGap) last.end = y; else blocks.push({ start: y, end: y });
  }
  const snap = (v) => Math.round(v / 4) * 4;
  const out = blocks.filter((b) => b.end - b.start >= 1 || rowInk[b.start] > W * 0.02).map((b, i, arr) => {
    let L = W, R = 0;
    const col = new Array(W).fill(0);
    for (let y = b.start; y <= b.end; y++) for (let x = 0; x < W; x++) if (ink(x, y)) { col[x] = 1; if (x < L) L = x; if (x > R) R = x; }
    const cols = []; const colGap = Math.max(2, Math.round(14 / k));
    for (let x = 0; x < W; x++) { if (!col[x]) continue; const lc = cols[cols.length - 1]; if (lc && x - lc.e <= colGap) lc.e = x; else cols.push({ s: x, e: x }); }
    const next = arr[i + 1];
    return {
      y: Math.round(b.start * k), h: Math.round((b.end - b.start + 1) * k), left: Math.round(L * k), right: Math.round((W - R - 1) * k),
      gap: next ? Math.round((next.start - b.end - 1) * k) : null,
      cols: cols.length > 1 && cols.length <= 8 ? cols.map((q) => Math.round((q.e - q.s + 1) * k)) : null,
      colGaps: cols.length > 1 && cols.length <= 8 ? cols.slice(1).map((q, j) => Math.round((q.s - cols[j].e - 1) * k)) : null,
    };
  });
  return { k, bg, out, snap: null };
}, { src, y0, y1, designWidth });
await browser.close();
const s = (v) => `${v}[${Math.round(v / 4) * 4}]`;
console.log(`# ${label}  (x${r.k.toFixed(2)} to design px, bg rgb(${r.bg.join(",")}))`);
console.log("block  y      h       left   right  gap-below  columns (w | gaps)");
r.out.slice(0, 40).forEach((b, i) => console.log(`${String(i + 1).padStart(2)}  ${String(b.y).padStart(6)} ${s(b.h).padStart(9)} ${String(b.left).padStart(6)} ${String(b.right).padStart(6)}  ${(b.gap == null ? "-" : s(b.gap)).padStart(9)}  ${b.cols ? b.cols.join(",") + " | " + b.colGaps.join(",") : ""}`));
if (r.out.length > 40) console.log(`... ${r.out.length - 40} more: measure a smaller range`);
