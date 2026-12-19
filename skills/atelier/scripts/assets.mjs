#!/usr/bin/env node
/*
 * assets.mjs: real images and logos for the page, compressed to WebP. Never draw stand-ins.
 *
 *   node assets.mjs image "<query>" [--orientation landscape|portrait|square] [--out .atelier/candidates]
 *       Searches Pexels (PEXELS_API_KEY), Unsplash (UNSPLASH_ACCESS_KEY), then the keyless
 *       Openverse and Wikimedia Commons. Writes candidates.png (numbered thumbnails: open it once)
 *       and candidates.json.
 *   node assets.mjs sheet pexels:<id> commons:<File.jpg> <url> ...
 *       The same contact sheet from your own web-search finds (when the APIs give nothing).
 *   node assets.mjs pick <n> --to img/hero.webp [--width 2400] [--quality 0.8] [--from .atelier/candidates]
 *       Downloads candidate n, resizes to --width (and a half-size -1x copy for srcset), optionally
 *       crops to --aspect 16/9 around --focus 0.5,0.4 (x,y of the subject, 0-1),
 *       encodes WebP, appends the credit to CREDITS.md next to the file.
 *   node assets.mjs webp <file|url|commons:File_name.jpg> --to img/name.webp [--width 1600]
 *       Compress an asset the user gave you, the site already has, or you found with web search.
 *   node assets.mjs logo "<brand>" --to img/logos/brand.svg [--site https://brand.com]
 *       Wordmark from Wikimedia Commons, else the brand's own site header, else Simple Icons.
 *       Prints NONE when nothing is found: then set the name as text, never invent a mark.
 *
 *   node assets.mjs icon "<brand>" --to img/social/brand.svg
 *       Monochrome glyph for social links and small icon rows (Simple Icons, CC0 + trademarks).
 *
 *   node assets.mjs font "<Family>" --weights 400,500 [--to fonts/]
 *       Self-hosts a Google Fonts family: downloads the latin woff2 files and writes fonts/fonts.css
 *       (@font-face, font-display: swap). Prints the <link rel=preload> line for the display face.
 *
 * Behind a corporate proxy on Node 22+, run with NODE_USE_ENV_PROXY=1.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { createHash } from "node:crypto";
import { parseArgs, launch, workbench, bufToDataUrl, fromDataUrl } from "./lib.mjs";

const UA = "AtelierSkill/0.2 (+https://github.com/Zaz106/atelier)";
const args = parseArgs();
const [cmd, a1] = args._;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const get = async (url, headers = {}, tries = 3) => {
  for (let k = 0; ; k++) {
    const r = await fetch(url, { headers: { "User-Agent": UA, ...headers }, redirect: "follow", signal: AbortSignal.timeout(20000) });
    if (r.ok) return r;
    // Rate limits (Wikimedia, Openverse): wait as told, up to ~20s, then give up on this source.
    if (r.status === 429 && k < tries - 1) { await sleep(Math.min(20, parseInt(r.headers.get("retry-after") || "0", 10) || 3 * (k + 1)) * 1000); continue; }
    throw new Error(`${r.status} ${url.slice(0, 80)}`);
  }
};
const json = async (url, headers) => { const d = await (await get(url, headers)).json(); if (d.error) throw new Error(d.error.info || d.error.code); return d; };
const buf = async (url, headers) => Buffer.from(await (await get(url, headers)).arrayBuffer());
const mimeOf = (b) => (b[0] === 0x89 ? "image/png" : b[0] === 0xff ? "image/jpeg" : b.slice(0, 4).toString() === "RIFF" ? "image/webp" : /<svg/i.test(b.slice(0, 400).toString()) ? "image/svg+xml" : "image/jpeg");

// ---------- search ----------
async function searchImages(q, orientation) {
  const out = [];
  const tryP = async (name, fn) => { try { const r = await fn(); out.push(...r); if (r.length) console.error(`${name}: ${r.length}`); } catch (e) { console.error(`${name}: ${e.message}`); } };
  if (process.env.PEXELS_API_KEY) await tryP("pexels", async () => {
    const d = await json(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=12&size=large${orientation ? `&orientation=${orientation}` : ""}`, { Authorization: process.env.PEXELS_API_KEY });
    return d.photos.map((p) => ({ src: "pexels", w: p.width, h: p.height, thumb: p.src.medium, full: p.src.original, credit: `Photo by ${p.photographer} on Pexels (${p.url})` }));
  });
  if (process.env.UNSPLASH_ACCESS_KEY) await tryP("unsplash", async () => {
    const d = await json(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=12${orientation ? `&orientation=${orientation === "square" ? "squarish" : orientation}` : ""}`, { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` });
    return d.results.map((p) => ({ src: "unsplash", w: p.width, h: p.height, thumb: p.urls.small, full: `${p.urls.raw}&w=2880&fm=jpg&q=85`, ping: p.links.download_location, credit: `Photo by ${p.user.name} on Unsplash (${p.links.html})` }));
  });
  if (out.length < 8) await tryP("openverse", async () => {
    const ar = orientation === "landscape" ? "&aspect_ratio=wide" : orientation === "portrait" ? "&aspect_ratio=tall" : orientation === "square" ? "&aspect_ratio=square" : "";
    const d = await json(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=16&size=large${ar}&license_type=commercial,modification`);
    return d.results.filter((r) => r.url).map((r) => ({ src: `openverse/${r.source}`, w: r.width, h: r.height, thumb: r.thumbnail, full: r.url, credit: `${r.title || "Image"} by ${r.creator || "unknown"}, ${r.license.toUpperCase()} ${r.license_version || ""} (${r.foreign_landing_url})` }));
  });
  if (out.length < 8) await tryP("wikimedia", async () => {
    const d = await json(`https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=16&gsrsearch=${encodeURIComponent(q + " filetype:bitmap")}&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=400`);
    return Object.values(d.query?.pages || {}).map((p) => p.imageinfo?.[0]).filter((i) => i && i.width >= 1200).map((i) => ({ src: "wikimedia", w: i.width, h: i.height, thumb: i.thumburl, full: i.url, credit: `${i.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, "") || "Wikimedia Commons"}, ${i.extmetadata?.LicenseShortName?.value || ""} (${i.descriptionurl})` }));
  });
  const want = orientation === "landscape" ? (c) => c.w / c.h > 1.2 : orientation === "portrait" ? (c) => c.h / c.w > 1.1 : () => true;
  return out.filter((c) => c.w >= 1000 && want(c)).slice(0, 12);
}

// A reference found by web search: pexels:<id> (from a pexels.com/photo/...-<id>/ URL),
// commons:File_name.jpg, an https URL, or a local file.
const pexelsUrl = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
function resolveRef(ref, w = 2400) {
  if (ref.startsWith("pexels:")) return { url: pexelsUrl(ref.slice(7), w), thumb: pexelsUrl(ref.slice(7), 400), credit: `Pexels photo ${ref.slice(7)} (https://www.pexels.com/photo/${ref.slice(7)}/)` };
  if (ref.startsWith("commons:")) { const u = commonsPath(ref.slice(8).replace(/^File:/, "")); return { url: u, thumb: u, credit: `Wikimedia Commons ${ref.slice(8)}` }; }
  return { url: ref, thumb: ref, credit: ref };
}
async function load(ref, w) { const r = resolveRef(ref, w); return /^https?:/.test(r.url) ? buf(r.url) : readFileSync(r.url); }

// ---------- canvas helpers (Chromium does the decoding and WebP encoding) ----------
async function withBench(fn) { const b = await launch(); try { return await fn(await workbench(b)); } finally { await b.close(); } }

// aspect "16/9" crops around focus "x,y" (0-1, default centre) before resizing.
async function encodeWebp(page, src, width, quality, aspect, focus) {
  return page.evaluate(async ({ src, width, quality, aspect, focus }) => {
    const i = await loadImg(src);
    let sx = 0, sy = 0, sw = i.naturalWidth, sh = i.naturalHeight;
    if (aspect) {
      const [fx, fy] = (focus || "0.5,0.5").split(",").map(Number);
      if (sw / sh > aspect) { const nw = sh * aspect; sx = Math.max(0, Math.min(sw - nw, fx * sw - nw / 2)); sw = nw; }
      else { const nh = sw / aspect; sy = Math.max(0, Math.min(sh - nh, fy * sh - nh / 2)); sh = nh; }
    }
    const w = Math.round(Math.min(width, sw)), h = Math.round(sh * (w / sw));
    const enc = (W, H) => { const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(i, sx, sy, sw, sh, 0, 0, W, H); return c.toDataURL("image/webp", quality); };
    return { full: enc(w, h), half: enc(Math.round(w / 2), Math.round(h / 2)), w, h };
  }, { src, width, quality, aspect, focus });
}

async function sheet(page, cands) {
  return page.evaluate(async (cands) => {
    const T = 240, cols = 4, rows = Math.ceil(cands.length / cols);
    const c = document.createElement("canvas"); c.width = cols * (T + 8) + 8; c.height = rows * (T * 0.7 + 28) + 8;
    const g = c.getContext("2d"); g.fillStyle = "#eee"; g.fillRect(0, 0, c.width, c.height); g.font = "bold 13px sans-serif";
    for (let k = 0; k < cands.length; k++) {
      const x = 8 + (k % cols) * (T + 8), y = 8 + Math.floor(k / cols) * (T * 0.7 + 28);
      // Letterbox, don't crop: the agent must see the real orientation before picking.
      try { const i = await loadImg(cands[k].data); const s = Math.min(T / i.naturalWidth, (T * 0.7) / i.naturalHeight); const dw = i.naturalWidth * s, dh = i.naturalHeight * s; g.drawImage(i, x + (T - dw) / 2, y + (T * 0.7 - dh) / 2, dw, dh); cands[k].ratio = (i.naturalWidth / i.naturalHeight).toFixed(2); } catch {}
      g.fillStyle = "#111"; g.fillText(`${k + 1}  ${cands[k].ratio ? cands[k].ratio + ":1  " : ""}${cands[k].src}`.slice(0, 36), x, y + T * 0.7 + 16);
    }
    return c.toDataURL("image/png");
  }, cands);
}

// One line per file in CREDITS.md next to the asset; re-running replaces the line.
const credit = (to, line) => {
  const f = join(dirname(to), "CREDITS.md");
  const keep = existsSync(f) ? readFileSync(f, "utf8").split("\n").filter((l) => l && !l.startsWith(`- ${basename(to)}:`)) : [];
  writeFileSync(f, [...keep, `- ${basename(to)}: ${line}`].join("\n") + "\n");
};

// ---------- logos ----------
const commonsPath = (name) => { const n = name.replace(/ /g, "_"); const h = createHash("md5").update(n).digest("hex"); return `https://upload.wikimedia.org/wikipedia/commons/${h[0]}/${h.slice(0, 2)}/${encodeURIComponent(n)}`; };
async function findLogo(brand, site) {
  const tries = [];
  // 1. Wikimedia Commons wordmarks (search, then the usual file names directly).
  tries.push(async () => {
    const d = await json(`https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(`${brand} logo filetype:drawing`)}&prop=imageinfo&iiprop=url|mime`);
    const hit = Object.values(d.query?.pages || {}).map((p) => ({ t: p.title, i: p.imageinfo?.[0] })).filter((x) => x.i?.mime === "image/svg+xml" && x.t.toLowerCase().includes(brand.toLowerCase().split(/[ .]/)[0]))[0];
    if (!hit) throw new Error("no svg");
    return { data: await buf(hit.i.url), from: `Wikimedia Commons ${hit.t}` };
  });
  for (const n of [`${brand} logo.svg`, `${brand} Logo.svg`, `${brand}_logo.svg`, `Logo ${brand}.svg`]) tries.push(async () => ({ data: await buf(commonsPath(n)), from: `Wikimedia Commons File:${n}` }));
  // 2. The brand's own site: an <img>/<svg> in the header whose alt/class/src says logo.
  if (site) tries.push(async () => {
    const html = (await (await get(site)).text()).slice(0, 400000);
    const svg = html.match(/<a[^>]*(?:logo|home)[^>]*>\s*(<svg[\s\S]*?<\/svg>)/i)?.[1];
    if (svg) return { data: Buffer.from(svg), from: `${site} header` };
    const src = html.match(/<img[^>]+(?:alt="[^"]*logo[^"]*"|class="[^"]*logo[^"]*")[^>]*src="([^"]+)"/i)?.[1] || html.match(/<img[^>]+src="([^"]*logo[^"]*\.(?:svg|png|webp))"/i)?.[1];
    if (!src) throw new Error("no logo in header");
    return { data: await buf(new URL(src, site).href), from: `${site} (${src.slice(0, 60)})` };
  });
  // 3. Simple Icons (monochrome brand marks; fine for small rows of icons, weaker for wordmarks).
  tries.push(async () => {
    const slug = brand.toLowerCase().replace(/\+/g, "plus").replace(/\./g, "dot").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
    return { data: await buf(`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${slug}.svg`), from: `Simple Icons ${slug} (CC0; brand trademarks apply)` };
  });
  for (const t of tries) { try { const r = await t(); if (r.data.length > 100) return r; } catch {} }
  return null;
}

// ---------- commands ----------
if (cmd === "image") {
  if (!a1) { console.error('Usage: assets.mjs image "<query>" [--orientation landscape]'); process.exit(2); }
  const out = args.out || ".atelier/candidates";
  mkdirSync(out, { recursive: true });
  const cands = await searchImages(a1, args.orientation);
  if (!cands.length) {
    console.log(`NONE from the image APIs. Use your web search instead: "<subject, setting, light> site:pexels.com" (or unsplash.com, commons.wikimedia.org),\nthen: node assets.mjs sheet pexels:<id> pexels:<id> ... (ids are the number at the end of each pexels.com/photo/ URL)`);
    process.exit(1);
  }
  const withData = [];
  for (const c of cands) { try { const b = await buf(c.thumb); withData.push({ ...c, data: bufToDataUrl(b, mimeOf(b)) }); } catch {} }
  const png = await withBench((p) => sheet(p, withData));
  writeFileSync(join(out, "candidates.png"), fromDataUrl(png));
  writeFileSync(join(out, "candidates.json"), JSON.stringify({ query: a1, items: withData.map(({ data, ...c }) => c) }, null, 2));
  console.log(`${withData.length} candidates for "${a1}": open ${out}/candidates.png, then: node assets.mjs pick <n> --to img/<name>.webp`);
} else if (cmd === "sheet") {
  // Candidates from web-search results: assets.mjs sheet pexels:123 commons:File.jpg https://...
  const out = args.out || ".atelier/candidates";
  mkdirSync(out, { recursive: true });
  const items = [];
  for (const ref of args._.slice(1)) {
    try { const r = resolveRef(ref); const b = /^https?:/.test(r.thumb) ? await buf(r.thumb) : readFileSync(r.thumb); items.push({ src: ref, w: 0, h: 0, ref, full: r.url, credit: r.credit, data: bufToDataUrl(b, mimeOf(b)) }); } catch (e) { console.error(`${ref}: ${e.message}`); }
  }
  if (!items.length) { console.log("NONE: none of those loaded."); process.exit(1); }
  writeFileSync(join(out, "candidates.png"), fromDataUrl(await withBench((p) => sheet(p, items))));
  writeFileSync(join(out, "candidates.json"), JSON.stringify({ items: items.map(({ data, ...c }) => c) }, null, 2));
  console.log(`${items.length} candidates: open ${out}/candidates.png, then: node assets.mjs pick <n> --to img/<name>.webp`);
} else if (cmd === "pick" || cmd === "webp") {
  const to = args.to;
  if (!to || !a1) { console.error("Usage: assets.mjs pick <n> --to img/x.webp | assets.mjs webp <file|url> --to img/x.webp"); process.exit(2); }
  let data, line;
  if (cmd === "pick") {
    const list = JSON.parse(readFileSync(join(args.from || ".atelier/candidates", "candidates.json"), "utf8")).items;
    const c = list[parseInt(a1, 10) - 1];
    if (!c) { console.error(`No candidate ${a1}`); process.exit(2); }
    data = c.ref ? await load(c.ref, parseInt(args.width || "2400", 10)) : await buf(c.full);
    if (c.ping && process.env.UNSPLASH_ACCESS_KEY) get(c.ping, { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }).catch(() => {});
    line = c.credit;
  } else {
    // commons:File_name.jpg fetches a Wikimedia Commons original without the (often busy) search API.
    data = await load(a1, parseInt(args.width || "2400", 10) * (args.aspect ? 2 : 1)); // crops need headroom
    line = resolveRef(a1).credit;
  }
  mkdirSync(dirname(to), { recursive: true });
  const aspect = args.aspect ? String(args.aspect).split("/").reduce((a, b) => a / b) : null;
  const r = await withBench((p) => encodeWebp(p, bufToDataUrl(data, mimeOf(data)), parseInt(args.width || "2400", 10), parseFloat(args.quality || "0.8"), aspect, args.focus));
  const half = to.replace(/\.webp$/, "-1x.webp");
  writeFileSync(to, fromDataUrl(r.full));
  writeFileSync(half, fromDataUrl(r.half));
  credit(to, line);
  const kb = (f) => Math.round(readFileSync(f).length / 1024);
  console.log(`${to} ${r.w}x${r.h} ${kb(to)}KB, ${half} ${kb(half)}KB\n<img src="${to}" srcset="${half} ${Math.round(r.w / 2)}w, ${to} ${r.w}w" sizes="100vw" width="${r.w}" height="${r.h}" alt="">`);
} else if (cmd === "logo") {
  if (!a1 || !args.to) { console.error('Usage: assets.mjs logo "<brand>" --to img/logos/x.svg [--site https://brand.com]'); process.exit(2); }
  const r = await findLogo(a1, args.site);
  if (!r) { console.log(`NONE: no logo found for "${a1}". Set the name as text in the row's style; don't draw a mark.`); process.exit(1); }
  const isSvg = /<svg/i.test(r.data.slice(0, 2000).toString());
  const to = isSvg ? args.to : args.to.replace(/\.svg$/, ".webp");
  mkdirSync(dirname(to), { recursive: true });
  if (isSvg) writeFileSync(to, r.data);
  else { const e = await withBench((p) => encodeWebp(p, bufToDataUrl(r.data, mimeOf(r.data)), 600, 0.9, null, null)); writeFileSync(to, fromDataUrl(e.full)); }
  credit(to, r.from);
  console.log(`${to} from ${r.from}`);
} else if (cmd === "icon") {
  // Monochrome glyph (social links, app badges): Simple Icons only, never a full-colour logo.
  // Simple Icons dropped some brands (LinkedIn in v10): fall back to the last version that had them.
  if (!a1 || !args.to) { console.error('Usage: assets.mjs icon "<brand>" --to img/social/x.svg'); process.exit(2); }
  const slug = a1.toLowerCase().replace(/\+/g, "plus").replace(/\./g, "dot").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
  let r = null;
  for (const v of ["latest", "9"]) { try { const d = await buf(`https://cdn.jsdelivr.net/npm/simple-icons@${v}/icons/${slug}.svg`); if (/<svg/i.test(d.toString())) { r = { data: d, from: `Simple Icons@${v} ${slug} (CC0; brand trademarks apply)` }; break; } } catch {} }
  if (!r) { console.log(`NONE: no icon for "${a1}". Use the name as a text link.`); process.exit(1); }
  mkdirSync(dirname(args.to), { recursive: true });
  // fill="currentColor" so the glyph takes the link colour when inlined, or use it as a CSS mask.
  writeFileSync(args.to, r.data.toString().replace("<svg ", '<svg fill="currentColor" '));
  credit(args.to, r.from);
  console.log(`${args.to} from ${r.from}`);
} else if (cmd === "font") {
  if (!a1) { console.error('Usage: assets.mjs font "<Family>" --weights 400,500 [--italic] [--to fonts/]'); process.exit(2); }
  const dir = args.to || "fonts";
  const weights = String(args.weights || "400").split(",");
  const axis = args.italic ? `ital,wght@${weights.map((w) => `0,${w}`).concat(weights.map((w) => `1,${w}`)).join(";")}` : `wght@${weights.join(";")}`;
  // A modern browser UA makes Google serve woff2.
  const css = await (await get(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(a1).replace(/%20/g, "+")}:${axis}&display=swap`, { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" })).text();
  mkdirSync(dir, { recursive: true });
  const faces = [];
  const slug = a1.toLowerCase().replace(/\s+/g, "-");
  for (const m of css.matchAll(/\/\* ([\w-]+) \*\/\s*@font-face \{([^}]+)\}/g)) {
    if (m[1] !== "latin") continue; // latin covers English and most of Western Europe; add latin-ext if the copy needs it
    const body = m[2];
    const w = body.match(/font-weight: (\d+)/)[1], st = body.match(/font-style: (\w+)/)[1];
    const url = body.match(/url\((https:[^)]+\.woff2)\)/)[1];
    const file = `${slug}-${w}${st === "italic" ? "i" : ""}.woff2`;
    writeFileSync(join(dir, file), await buf(url));
    faces.push(`@font-face { font-family: "${a1}"; font-style: ${st}; font-weight: ${w}; font-display: swap; src: url("${file}") format("woff2"); }`);
  }
  if (!faces.length) { console.log(`NONE: "${a1}" isn't on Google Fonts (or the weights don't exist). Pick the closest free match (references/assets.md).`); process.exit(1); }
  const cssFile = join(dir, "fonts.css");
  const prev = existsSync(cssFile) ? readFileSync(cssFile, "utf8").split("\n").filter((l) => l && !l.includes(`"${a1}"`)) : [];
  writeFileSync(cssFile, [...prev, ...faces].join("\n") + "\n");
  console.log(`${faces.length} faces of ${a1} -> ${cssFile}\n<link rel="preload" href="${join(dir, `${slug}-${weights[0]}.woff2`)}" as="font" type="font/woff2" crossorigin>`);
} else {
  console.error(readFileSync(new URL(import.meta.url)).toString().split("*/")[0]);
  process.exit(2);
}
